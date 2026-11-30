# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Supabase admin CMS

The `/admin` dashboard manages published properties, the JSON content for supported site sections, route-level SEO metadata, and Supabase Auth user accounts. Site content changes are read by the public pages from Supabase. Row-level security protects writes; the service-role key is used only by the `admin-users` Edge Function and must never be added to a `VITE_` variable or browser code.

### Configure the project

1. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from the Supabase project settings.
2. Link the Supabase CLI to the project and apply the database migration:

   ```powershell
   npx supabase login
   npx supabase link --project-ref <project-ref>
   npx supabase db push
   ```

3. Create the first account in Supabase Auth. Promote only that account to administrator by running this SQL in the Supabase SQL editor, replacing the email:

   ```sql
   insert into public.user_roles (user_id, role)
   select id, 'admin'
   from auth.users
   where email = 'admin@example.com'
   on conflict (user_id) do update set role = excluded.role;
   ```

4. Configure the Edge Function secrets and deploy it. Restrict `ADMIN_ALLOWED_ORIGIN` to the deployed site origin:

   ```powershell
   npx supabase secrets set SUPABASE_URL=<project-url> SUPABASE_ANON_KEY=<anon-key> SUPABASE_SERVICE_ROLE_KEY=<service-role-key> ADMIN_ALLOWED_ORIGIN=https://your-domain.example
   npx supabase functions deploy admin-users
   ```

5. Restart the Vite app, open `/admin`, and sign in with the promoted administrator account.

Invited users receive an email through the configured Supabase Auth mailer. Administrator accounts are intentionally managed directly in Supabase; the dashboard cannot suspend or delete administrator accounts. Section content is edited as JSON; the dashboard lists supported keys for each page section.

Public customer login and sign-up are not part of this real-estate site. Visitors can save properties and submit their contact details to the property team through WhatsApp at `/property-inquiry`; `/login` redirects to the home page. Administrator sign-in remains available at `/admin`.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript and enable type-aware lint rules. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
