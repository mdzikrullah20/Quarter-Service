import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': Deno.env.get('ADMIN_ALLOWED_ORIGIN') ?? '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function respond(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (request: Request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (request.method !== 'POST') return respond(405, { error: 'Method not allowed.' });

  const authorization = request.headers.get('Authorization');
  if (!authorization?.startsWith('Bearer ')) return respond(401, { error: 'Sign in required.' });

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    return respond(500, { error: 'User management is not configured on the server.' });
  }

  const token = authorization.slice('Bearer '.length);
  const authClient = createClient(supabaseUrl, anonKey);
  const { data: { user }, error: authError } = await authClient.auth.getUser(token);
  if (authError || !user) return respond(401, { error: 'Invalid or expired session.' });

  const adminClient = createClient(supabaseUrl, serviceRoleKey);
  const { data: role, error: roleError } = await adminClient
    .from('user_roles')
    .select('role')
    .eq('user_id', user.id)
    .maybeSingle();
  if (roleError) return respond(500, { error: 'Could not verify administrator access.' });
  if (role?.role !== 'admin') return respond(403, { error: 'Administrator access required.' });

  let requestBody: unknown;
  try {
    requestBody = await request.json();
  } catch {
    return respond(400, { error: 'Request body must be valid JSON.' });
  }
  if (!requestBody || typeof requestBody !== 'object' || Array.isArray(requestBody)) {
    return respond(400, { error: 'Request body must be a JSON object.' });
  }
  const payload = requestBody as Record<string, unknown>;

  const action = payload.action;
  if (action === 'list') {
    const requestedPage = Number(payload.page);
    const page = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
    const perPage = 50;
    const { data, error } = await adminClient.auth.admin.listUsers({ page, perPage });
    if (error) return respond(500, { error: error.message });
    return respond(200, {
      page,
      hasMore: data.users.length === perPage,
      users: data.users.map((account) => ({
        id: account.id,
        email: account.email,
        fullName: account.user_metadata?.full_name ?? '',
        phone: account.user_metadata?.phone ?? '',
        createdAt: account.created_at,
        lastSignInAt: account.last_sign_in_at,
        bannedUntil: account.banned_until ?? null,
      })),
    });
  }

  if (action === 'create') {
    const email = typeof payload.email === 'string' ? payload.email.trim() : '';
    const fullName = typeof payload.fullName === 'string' ? payload.fullName.trim() : '';
    const phone = typeof payload.phone === 'string' ? payload.phone.trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return respond(400, { error: 'Enter a valid email address.' });
    }

    const { data, error } = await adminClient.auth.admin.inviteUserByEmail(email, {
      data: { full_name: fullName, phone },
    });
    if (error) return respond(400, { error: error.message });

    const { error: roleInsertError } = await adminClient
      .from('user_roles')
      .insert({ user_id: data.user.id, role: 'user' });
    if (roleInsertError) {
      const { error: rollbackError } = await adminClient.auth.admin.deleteUser(data.user.id);
      if (rollbackError) return respond(500, { error: `Invitation was sent but account setup failed: ${roleInsertError.message}. Cleanup also failed: ${rollbackError.message}` });
      return respond(500, { error: `Account setup was rolled back because role setup failed: ${roleInsertError.message}` });
    }
    return respond(201, { message: 'User invitation sent.' });
  }

  if (action === 'update') {
    const userId = typeof payload.userId === 'string' ? payload.userId : '';
    const email = typeof payload.email === 'string' ? payload.email.trim() : '';
    const ban = payload.ban;
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId)) {
      return respond(400, { error: 'A valid user ID is required.' });
    }
    if (ban !== undefined && typeof ban !== 'boolean') return respond(400, { error: 'Ban status must be true or false.' });
    const { data: targetRole, error: targetRoleError } = await adminClient
      .from('user_roles')
      .select('role')
      .eq('user_id', userId)
      .maybeSingle();
    if (targetRoleError) return respond(500, { error: 'Could not verify the target account role.' });
    if (targetRole?.role === 'admin') return respond(400, { error: 'Administrator accounts must be managed directly in Supabase.' });

    const attributes: { email?: string; ban_duration?: string; user_metadata?: Record<string, string> } = {};
    if (email) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return respond(400, { error: 'Enter a valid email address.' });
      attributes.email = email;
    }
    if (typeof ban === 'boolean') attributes.ban_duration = ban ? '876000h' : 'none';
    const fullName = typeof payload.fullName === 'string' ? payload.fullName.trim() : undefined;
    const phone = typeof payload.phone === 'string' ? payload.phone.trim() : undefined;
    if (fullName !== undefined || phone !== undefined) {
      const { data: target, error: targetError } = await adminClient.auth.admin.getUserById(userId);
      if (targetError) return respond(400, { error: targetError.message });
      attributes.user_metadata = {
        ...(target.user.user_metadata ?? {}),
        ...(fullName !== undefined ? { full_name: fullName } : {}),
        ...(phone !== undefined ? { phone } : {}),
      };
    }
    if (Object.keys(attributes).length === 0) return respond(400, { error: 'No user changes were provided.' });

    const { error } = await adminClient.auth.admin.updateUserById(userId, attributes);
    if (error) return respond(400, { error: error.message });
    return respond(200, { message: 'User updated.' });
  }

  if (action === 'delete') {
    const userId = typeof payload.userId === 'string' ? payload.userId : '';
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId)) {
      return respond(400, { error: 'A valid user ID is required.' });
    }
    if (userId === user.id) return respond(400, { error: 'You cannot delete your own account from this panel.' });
    const { data: targetRole, error: targetRoleError } = await adminClient
      .from('user_roles')
      .select('role')
      .eq('user_id', userId)
      .maybeSingle();
    if (targetRoleError) return respond(500, { error: 'Could not verify the target account role.' });
    if (targetRole?.role === 'admin') return respond(400, { error: 'Administrator accounts must be managed directly in Supabase.' });
    const { error } = await adminClient.auth.admin.deleteUser(userId);
    if (error) return respond(400, { error: error.message });
    return respond(200, { message: 'User deleted.' });
  }

  return respond(400, { error: 'Unsupported user management action.' });
});
