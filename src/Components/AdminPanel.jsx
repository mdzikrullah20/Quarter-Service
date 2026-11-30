import { createElement, useCallback, useEffect, useState } from 'react';
import { FaBuilding, FaCog, FaFileAlt, FaGlobe, FaUsers } from 'react-icons/fa';
import { supabase } from '../lib/supabase';
import { useSiteData } from './SiteDataContext';

const tabs = [
  { id: 'overview', label: 'Overview', icon: FaBuilding },
  { id: 'properties', label: 'Properties', icon: FaBuilding },
  { id: 'sections', label: 'Page sections', icon: FaFileAlt },
  { id: 'seo', label: 'SEO settings', icon: FaGlobe },
  { id: 'users', label: 'User accounts', icon: FaUsers },
];

const fieldClass = 'mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-100';
const buttonClass = 'rounded-lg bg-sky-950 px-4 py-2 font-semibold text-white hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-60';

export default function AdminPanel() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [roleLoading, setRoleLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const { properties, loadError } = useSiteData();

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return undefined;
    }

    let active = true;
    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active) return;
      if (sessionError) setError(sessionError.message);
      setSession(data.session);
      setAuthLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setIsAdmin(false);
      setError('');
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!supabase || !session) {
      setIsAdmin(false);
      return undefined;
    }

    let active = true;
    setRoleLoading(true);
    supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', session.user.id)
      .maybeSingle()
      .then(({ data, error: roleError }) => {
        if (!active) return;
        if (roleError) setError(roleError.message);
        setIsAdmin(data?.role === 'admin');
        setRoleLoading(false);
      });

    return () => {
      active = false;
    };
  }, [session]);

  const signOut = async () => {
    const { error: signOutError } = await supabase.auth.signOut();
    if (signOutError) setError(signOutError.message);
  };

  if (!supabase) {
    return (
      <AdminShell>
        <h1 className="text-3xl font-bold text-gray-900">Admin setup required</h1>
        <p className="mt-4 max-w-2xl text-gray-600">
          Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to your local environment, apply the database migration, then create and promote your first admin account.
        </p>
        <SetupInstructions />
      </AdminShell>
    );
  }

  if (authLoading || roleLoading) {
    return <AdminShell><p className="text-gray-600">Checking administrator access…</p></AdminShell>;
  }

  if (!session) {
    return <AdminLogin error={error} setError={setError} />;
  }

  if (!isAdmin) {
    return (
      <AdminShell>
        <h1 className="text-3xl font-bold text-gray-900">Administrator access required</h1>
        <p className="mt-3 text-gray-600">This account is not assigned the admin role.</p>
        {error && <ErrorMessage>{error}</ErrorMessage>}
        {loadError && <ErrorMessage>{loadError}</ErrorMessage>}
        <button type="button" onClick={signOut} className={`${buttonClass} mt-6`}>Sign out</button>
      </AdminShell>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-semibold uppercase tracking-wider text-orange-600">Quarter Service</p>
            <h1 className="mt-1 text-3xl font-bold text-gray-900">Admin dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{session.user.email}</span>
            <button type="button" onClick={signOut} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-white">Sign out</button>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[230px_1fr]">
          <aside className="h-fit rounded-xl bg-white p-3 shadow-sm">
            <nav aria-label="Admin sections" className="flex gap-2 overflow-x-auto lg:flex-col">
              {tabs.map(({ id, label, icon }) => (
                <button key={id} type="button" onClick={() => { setActiveTab(id); setError(''); setNotice(''); }}
                  className={`flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-left font-medium ${activeTab === id ? 'bg-sky-950 text-white' : 'text-gray-700 hover:bg-slate-100'}`}>
                  {createElement(icon, { 'aria-hidden': true })} {label}
                </button>
              ))}
            </nav>
          </aside>

          <section className="min-w-0 rounded-xl bg-white p-5 shadow-sm sm:p-8">
            {error && <ErrorMessage>{error}</ErrorMessage>}
            {notice && <p role="status" className="mb-5 rounded-lg bg-green-50 p-3 text-sm text-green-800">{notice}</p>}
            {activeTab === 'overview' && <Overview properties={properties} />}
            {activeTab === 'properties' && <PropertyManager setError={setError} setNotice={setNotice} />}
            {activeTab === 'sections' && <SectionManager setError={setError} setNotice={setNotice} />}
            {activeTab === 'seo' && <SeoManager setError={setError} setNotice={setNotice} />}
            {activeTab === 'users' && <UserManager setError={setError} setNotice={setNotice} />}
          </section>
        </div>
      </div>
    </div>
  );
}

function AdminShell({ children }) {
  return <main className="min-h-screen bg-slate-100 px-4 py-12 sm:px-6"><div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">{children}</div></main>;
}

function SetupInstructions() {
  return (
    <ol className="mt-6 list-decimal space-y-2 pl-5 text-sm text-gray-700">
      <li>Copy <code>.env.example</code> to <code>.env.local</code> and add your Supabase project URL and anon key.</li>
      <li>Apply <code>supabase/migrations/20261130223000_admin_cms.sql</code> to your project.</li>
      <li>Create the first account in Supabase Auth and grant its UUID the <code>admin</code> role in <code>user_roles</code>.</li>
      <li>Deploy the <code>admin-users</code> Edge Function with the server-only service role secret configured.</li>
    </ol>
  );
}

function AdminLogin({ error, setError }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const login = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    const { error: loginError } = await supabase.auth.signInWithPassword({ email, password });
    if (loginError) setError(loginError.message);
    setBusy(false);
  };

  return (
    <AdminShell>
      <p className="font-semibold uppercase tracking-wider text-orange-600">Quarter Service</p>
      <h1 className="mt-2 text-3xl font-bold text-gray-900">Administrator sign in</h1>
      <p className="mt-2 text-gray-600">Use an account that has been granted the admin role.</p>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <form onSubmit={login} className="mt-6 max-w-lg space-y-4">
        <label className="block text-sm font-medium text-gray-700">Email<input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} className={fieldClass} /></label>
        <label className="block text-sm font-medium text-gray-700">Password<input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className={fieldClass} /></label>
        <button disabled={busy} className={buttonClass}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </AdminShell>
  );
}

function Overview({ properties }) {
  const cards = [
    { label: 'Published properties', value: properties.length },
    { label: 'Website sections', value: 'Manage' },
    { label: 'SEO pages', value: 'Manage' },
    { label: 'User accounts', value: 'Manage' },
  ];
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900">Overview</h2>
      <p className="mt-2 text-gray-600">Manage listings, page content, search metadata, and user accounts.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => <div key={card.label} className="rounded-xl border border-gray-200 p-5"><p className="text-sm text-gray-500">{card.label}</p><p className="mt-2 text-2xl font-bold text-sky-950">{card.value}</p></div>)}
      </div>
      <div className="mt-8 rounded-xl bg-orange-50 p-5 text-sm leading-6 text-orange-900">
        Property and SEO changes are reflected on the public site. Page-section data is available to templates through the site content provider; the editor saves structured JSON for each section.
      </div>
    </div>
  );
}

const emptyProperty = {
  address: '', location: '', price: '', status: 'For Rent', beds: '2', bathrooms: '1',
  sqft: '', imagesText: '', description: '', amenitiesText: '', is_published: true,
};

function PropertyManager({ setError, setNotice }) {
  const { refreshProperties } = useSiteData();
  const [items, setItems] = useState([]);
  const [draft, setDraft] = useState(emptyProperty);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const { data, error } = await supabase.from('properties').select('*').order('id');
    if (error) throw error;
    setItems(data);
  };

  useEffect(() => {
    load().catch((error) => setError(error.message));
  }, [setError]);

  const beginEdit = (item) => {
    setEditingId(item.id);
    setDraft({
      ...item,
      imagesText: (item.images || []).join('\n'),
      amenitiesText: (item.amenities || []).join('\n'),
    });
    setNotice('');
  };

  const save = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');
    const record = {
      address: draft.address.trim(),
      location: draft.location.trim(),
      price: Number(draft.price),
      status: draft.status,
      beds: Number(draft.beds),
      bathrooms: Number(draft.bathrooms),
      sqft: Number(draft.sqft),
      images: draft.imagesText.split('\n').map((url) => url.trim()).filter(Boolean),
      description: draft.description.trim(),
      amenities: draft.amenitiesText.split('\n').map((item) => item.trim()).filter(Boolean),
      is_published: draft.is_published,
      updated_at: new Date().toISOString(),
    };
    const query = editingId
      ? supabase.from('properties').update(record).eq('id', editingId)
      : supabase.from('properties').insert(record);
    const { error } = await query;
    if (error) setError(error.message);
    else {
      setNotice(editingId ? 'Property updated.' : 'Property created.');
      setDraft(emptyProperty);
      setEditingId(null);
      try {
        await load();
        await refreshProperties();
      } catch (loadError) {
        setError(loadError.message);
      }
    }
    setBusy(false);
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this property? This cannot be undone.')) return;
    const { error } = await supabase.from('properties').delete().eq('id', id);
    if (error) setError(error.message);
    else {
      setNotice('Property deleted.');
      try {
        await load();
        await refreshProperties();
      } catch (loadError) {
        setError(loadError.message);
      }
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="text-2xl font-bold text-gray-900">Properties</h2><p className="mt-1 text-sm text-gray-600">Create, edit, publish, and delete property listings.</p></div>
        <button type="button" onClick={() => { setDraft(emptyProperty); setEditingId(null); }} className={buttonClass}>New property</button>
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <div className="space-y-3">
          {items.map((item) => (
            <article key={item.id} className="flex items-start gap-3 rounded-lg border border-gray-200 p-3">
              {item.images?.[0] && <img src={item.images[0]} alt="" className="h-20 w-24 rounded-md object-cover" />}
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-gray-900">{item.address}</p>
                <p className="text-sm text-gray-500">{item.status} · ${Number(item.price).toLocaleString()} · {item.is_published ? 'Published' : 'Draft'}</p>
                <div className="mt-2 flex gap-3 text-sm">
                  <button type="button" onClick={() => beginEdit(item)} className="font-semibold text-blue-700">Edit</button>
                  <button type="button" onClick={() => remove(item.id)} className="font-semibold text-red-600">Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <form onSubmit={save} className="space-y-3 rounded-xl bg-slate-50 p-4">
          <h3 className="font-bold text-gray-900">{editingId ? 'Edit property' : 'Add property'}</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium">Address<input required value={draft.address} onChange={(event) => setDraft({ ...draft, address: event.target.value })} className={fieldClass} /></label>
            <label className="text-sm font-medium">Location<input required value={draft.location} onChange={(event) => setDraft({ ...draft, location: event.target.value })} className={fieldClass} /></label>
            <label className="text-sm font-medium">Price (USD)<input required type="number" min="0" value={draft.price} onChange={(event) => setDraft({ ...draft, price: event.target.value })} className={fieldClass} /></label>
            <label className="text-sm font-medium">Listing type<select value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value })} className={fieldClass}><option>For Rent</option><option>For Sale</option></select></label>
            <label className="text-sm font-medium">Bedrooms<input type="number" min="0" value={draft.beds} onChange={(event) => setDraft({ ...draft, beds: event.target.value })} className={fieldClass} /></label>
            <label className="text-sm font-medium">Bathrooms<input type="number" min="0" value={draft.bathrooms} onChange={(event) => setDraft({ ...draft, bathrooms: event.target.value })} className={fieldClass} /></label>
            <label className="text-sm font-medium">Area (sqft)<input type="number" min="0" value={draft.sqft} onChange={(event) => setDraft({ ...draft, sqft: event.target.value })} className={fieldClass} /></label>
          </div>
          <label className="block text-sm font-medium">Image URLs (one per line)<textarea rows="3" value={draft.imagesText} onChange={(event) => setDraft({ ...draft, imagesText: event.target.value })} className={fieldClass} /></label>
          <label className="block text-sm font-medium">Description<textarea rows="3" value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} className={fieldClass} /></label>
          <label className="block text-sm font-medium">Amenities (one per line)<textarea rows="3" value={draft.amenitiesText} onChange={(event) => setDraft({ ...draft, amenitiesText: event.target.value })} className={fieldClass} /></label>
          <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" checked={draft.is_published} onChange={(event) => setDraft({ ...draft, is_published: event.target.checked })} /> Published</label>
          <div className="flex gap-2"><button disabled={busy} className={buttonClass}>{busy ? 'Saving…' : 'Save property'}</button>{editingId && <button type="button" onClick={() => { setDraft(emptyProperty); setEditingId(null); }} className="rounded-lg border border-gray-300 px-4 py-2">Cancel</button>}</div>
        </form>
      </div>
    </div>
  );
}

function SectionManager({ setError, setNotice }) {
  const { refreshSections } = useSiteData();
  const [sections, setSections] = useState([]);
  const [selectedSlug, setSelectedSlug] = useState('');
  const [draft, setDraft] = useState({ slug: '', label: '', contentText: '{}', is_published: true });

  const load = async () => {
    const { data, error } = await supabase.from('cms_sections').select('*').order('label');
    if (error) throw error;
    setSections(data);
  };

  useEffect(() => {
    load().catch((error) => setError(error.message));
  }, [setError]);

  const selectSection = (section) => {
    setSelectedSlug(section.slug);
    setDraft({
      slug: section.slug,
      label: section.label,
      contentText: JSON.stringify(section.content ?? {}, null, 2),
      is_published: section.is_published,
    });
    setNotice('');
  };

  const save = async (event) => {
    event.preventDefault();
    let content;
    try {
      content = JSON.parse(draft.contentText);
      if (!content || Array.isArray(content) || typeof content !== 'object') {
        throw new Error('Section content must be a JSON object.');
      }
    } catch (error) {
      setError(`Invalid section JSON: ${error.message}`);
      return;
    }
    const record = {
      slug: draft.slug.trim(),
      label: draft.label.trim(),
      content,
      is_published: draft.is_published,
      updated_at: new Date().toISOString(),
    };
    const { error } = await supabase.from('cms_sections').upsert(record);
    if (error) setError(error.message);
    else {
      setSelectedSlug(record.slug);
      setNotice('Page section saved and published settings updated.');
      try {
        await load();
        await refreshSections();
      } catch (loadError) {
        setError(loadError.message);
      }
    }
  };

  const remove = async () => {
    if (!selectedSlug || !window.confirm(`Delete section "${draft.label}"? The public page will use its built-in defaults.`)) return;
    const { error } = await supabase.from('cms_sections').delete().eq('slug', selectedSlug);
    if (error) setError(error.message);
    else {
      setNotice('Section deleted.');
      setSelectedSlug('');
      setDraft({ slug: '', label: '', contentText: '{}', is_published: true });
      try {
        await load();
        await refreshSections();
      } catch (loadError) {
        setError(loadError.message);
      }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900">Page sections</h2>
      <p className="mt-1 text-sm text-gray-600">Edit structured section content. Content fields used by public templates override their built-in defaults.</p>
      <div className="mt-6 grid gap-6 lg:grid-cols-[220px_1fr]">
        <div className="space-y-2">
          {sections.map((section) => <button key={section.slug} type="button" onClick={() => selectSection(section)} className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${selectedSlug === section.slug ? 'bg-sky-950 text-white' : 'bg-slate-100 text-gray-800 hover:bg-slate-200'}`}>{section.label}</button>)}
          <button type="button" onClick={() => { setSelectedSlug(''); setDraft({ slug: '', label: '', contentText: '{}', is_published: true }); }} className="w-full rounded-lg border border-dashed border-gray-400 px-3 py-2 text-sm font-semibold text-gray-700">+ Add section</button>
        </div>
        <form onSubmit={save} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium">Section key<input required pattern="[a-z0-9-]+" disabled={Boolean(selectedSlug)} value={draft.slug} onChange={(event) => setDraft({ ...draft, slug: event.target.value })} placeholder="e.g. recentlyAdded" className={fieldClass} /></label>
            <label className="text-sm font-medium">Label<input required value={draft.label} onChange={(event) => setDraft({ ...draft, label: event.target.value })} className={fieldClass} /></label>
          </div>
          {sectionFieldGuide[draft.slug] && <p className="rounded-lg bg-blue-50 p-3 text-xs leading-5 text-blue-900"><strong>Supported fields:</strong> {sectionFieldGuide[draft.slug]}</p>}
          <label className="block text-sm font-medium">Section content (JSON)<textarea required rows="18" spellCheck="false" value={draft.contentText} onChange={(event) => setDraft({ ...draft, contentText: event.target.value })} className={`${fieldClass} font-mono`} /></label>
          <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" checked={draft.is_published} onChange={(event) => setDraft({ ...draft, is_published: event.target.checked })} /> Published</label>
          <div className="flex flex-wrap gap-2"><button className={buttonClass}>Save section</button>{selectedSlug && <button type="button" onClick={remove} className="rounded-lg border border-red-300 px-4 py-2 font-semibold text-red-700 hover:bg-red-50">Delete section</button>}</div>
        </form>
      </div>
    </div>
  );
}

const emptySeo = { path: '', title: '', description: '', canonical_url: '', og_image: '', is_published: true };
const sectionFieldGuide = {
  home: 'title, description, backgroundImage, mainImage, gallery (string[]), features (string[]), stats ({value,label}[]), enabled',
  'recently-added': 'title, description, enabled',
  'core-services': 'title, items ({id,title,description,icon}[]), enabled',
  statistics: 'backgroundImage, items ({end,label,suffix?}[]), enabled',
  'latest-news': 'title, items ({image,title,date,category}[]), enabled',
  about: 'heroTitle, heroSubtitle, heroImage, whoHeading, whoParagraphs (string[]), officeImage, valuesHeading, valuesIntro, values ({title,description}[]), missionHeading, missionImage, missionParagraphs (string[]), whyHeading, whyIntro, whyCards ({title,description}[]), ctaHeading, ctaDescription, ctaButton, enabled',
  'properties-page': 'title, description, enabled',
  news: 'title, subtitle, articlesTitle, featuredNews ({title,excerpt,image,date,author,category}), articles ({title,excerpt,image,date,author,category}[]), enabled',
  contact: 'title, description, phone, email, address, whatsappNumber, enabled',
  navigation: 'logoImage, contactEmail, contactLocation, searchPlaceholder, links ({label,path}[])',
  footer: 'aboutHeading, aboutText, phone, email, address, quickLinksHeading, quickLinks ({label,path}[]), servicesHeading, services ({label,path}[]), newsletterHeading, newsletterText, newsletterPlaceholder, newsletterButton, followHeading, copyright, policies ({label,path}[])',
};

function SeoManager({ setError, setNotice }) {
  const [records, setRecords] = useState([]);
  const [draft, setDraft] = useState(emptySeo);
  const [selectedPath, setSelectedPath] = useState('');
  const load = async () => {
    const { data, error } = await supabase.from('seo_settings').select('*').order('path');
    if (error) throw error;
    setRecords(data);
  };
  useEffect(() => {
    load().catch((error) => setError(error.message));
  }, [setError]);

  const save = async (event) => {
    event.preventDefault();
    const { error } = await supabase.from('seo_settings').upsert({ ...draft, path: draft.path.trim(), updated_at: new Date().toISOString() });
    if (error) setError(error.message);
    else {
      setSelectedPath(draft.path);
      setNotice('SEO settings saved.');
      try { await load(); } catch (loadError) { setError(loadError.message); }
    }
  };

  const remove = async () => {
    if (!selectedPath || !window.confirm(`Delete SEO settings for ${selectedPath}?`)) return;
    const { error } = await supabase.from('seo_settings').delete().eq('path', selectedPath);
    if (error) setError(error.message);
    else {
      setSelectedPath('');
      setDraft(emptySeo);
      setNotice('SEO settings deleted.');
      try { await load(); } catch (loadError) { setError(loadError.message); }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900">SEO settings</h2>
      <p className="mt-1 text-sm text-gray-600">Manage titles, descriptions, canonical links, and social preview images by route.</p>
      <div className="mt-6 grid gap-6 lg:grid-cols-[220px_1fr]">
        <div className="space-y-2">
          {records.map((record) => <button key={record.path} type="button" onClick={() => { setSelectedPath(record.path); setDraft(record); setNotice(''); }} className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${selectedPath === record.path ? 'bg-sky-950 text-white' : 'bg-slate-100 text-gray-800 hover:bg-slate-200'}`}>{record.path}</button>)}
          <button type="button" onClick={() => { setSelectedPath(''); setDraft(emptySeo); }} className="w-full rounded-lg border border-dashed border-gray-400 px-3 py-2 text-sm font-semibold text-gray-700">+ Add route</button>
        </div>
        <form onSubmit={save} className="space-y-4">
          <label className="block text-sm font-medium">Route path<input required disabled={Boolean(selectedPath)} value={draft.path} onChange={(event) => setDraft({ ...draft, path: event.target.value })} placeholder="/properties" className={fieldClass} /></label>
          <label className="block text-sm font-medium">Page title<input required maxLength="70" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} className={fieldClass} /></label>
          <label className="block text-sm font-medium">Meta description<textarea maxLength="320" rows="3" value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} className={fieldClass} /></label>
          <label className="block text-sm font-medium">Canonical URL<input type="url" value={draft.canonical_url} onChange={(event) => setDraft({ ...draft, canonical_url: event.target.value })} className={fieldClass} /></label>
          <label className="block text-sm font-medium">Social preview image URL<input type="url" value={draft.og_image} onChange={(event) => setDraft({ ...draft, og_image: event.target.value })} className={fieldClass} /></label>
          <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" checked={draft.is_published} onChange={(event) => setDraft({ ...draft, is_published: event.target.checked })} /> Published</label>
          <div className="flex gap-2"><button className={buttonClass}>Save SEO settings</button>{selectedPath && <button type="button" onClick={remove} className="rounded-lg border border-red-300 px-4 py-2 font-semibold text-red-700">Delete</button>}</div>
        </form>
      </div>
    </div>
  );
}

function UserManager({ setError, setNotice }) {
  const [users, setUsers] = useState([]);
  const [draft, setDraft] = useState({ email: '', fullName: '', phone: '' });
  const [busy, setBusy] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const load = useCallback(async (targetPage) => {
    const result = await callAdminUsers({ action: 'list', page: targetPage });
    setUsers(result.users);
    setPage(result.page);
    setHasMore(result.hasMore);
  }, []);
  useEffect(() => {
    load(1).catch((error) => setError(error.message));
  }, [load, setError]);

  const createUser = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const result = await callAdminUsers({ action: 'create', ...draft });
      setNotice(result.message);
      setDraft({ email: '', fullName: '', phone: '' });
      await load(1);
    } catch (error) {
      setError(error.message);
    }
    setBusy(false);
  };

  const updateUser = async (user, changes) => {
    setError('');
    try {
      const result = await callAdminUsers({ action: 'update', userId: user.id, ...changes });
      setNotice(result.message);
      await load(page);
    } catch (error) {
      setError(error.message);
    }
  };

  const deleteUser = async (user) => {
    if (!window.confirm(`Delete account ${user.email}? This permanently removes their Supabase Auth account.`)) return;
    setError('');
    try {
      const result = await callAdminUsers({ action: 'delete', userId: user.id });
      setNotice(result.message);
      await load(page);
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900">User accounts</h2>
      <p className="mt-1 text-sm text-gray-600">Invite users, update profile details, suspend access, or remove accounts.</p>
      <form onSubmit={createUser} className="mt-6 grid gap-3 rounded-xl bg-slate-50 p-4 md:grid-cols-4">
        <input required type="text" placeholder="Full name" value={draft.fullName} onChange={(event) => setDraft({ ...draft, fullName: event.target.value })} className={fieldClass} />
        <input required type="email" placeholder="Email" value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} className={fieldClass} />
        <input type="tel" placeholder="Phone (optional)" value={draft.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} className={fieldClass} />
        <button disabled={busy} className={buttonClass}>{busy ? 'Sending…' : 'Send invite'}</button>
      </form>
      <div className="mt-6 space-y-3">
        {users.map((user) => (
          <article key={user.id} className="flex flex-col gap-3 rounded-lg border border-gray-200 p-4 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-gray-900">{user.fullName || 'Unnamed account'}</p>
              <p className="break-all text-sm text-gray-600">{user.email} · {user.phone || 'No phone'} · Joined {new Date(user.createdAt).toLocaleDateString()}</p>
              <p className="text-xs text-gray-500">{user.bannedUntil ? `Suspended until ${new Date(user.bannedUntil).toLocaleDateString()}` : 'Active'}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => {
                const email = window.prompt('New email address', user.email || '');
                if (email && email !== user.email) updateUser(user, { email });
              }} className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold">Change email</button>
              <button type="button" onClick={() => {
                const fullName = window.prompt('Full name', user.fullName || '');
                const phone = window.prompt('Phone number', user.phone || '');
                if (fullName !== null && phone !== null) updateUser(user, { fullName, phone });
              }} className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold">Edit profile</button>
              <button type="button" onClick={() => updateUser(user, { ban: !user.bannedUntil })} className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold">{user.bannedUntil ? 'Restore access' : 'Suspend'}</button>
              <button type="button" onClick={() => deleteUser(user)} className="rounded-lg border border-red-300 px-3 py-2 text-sm font-semibold text-red-700">Delete</button>
            </div>
          </article>
        ))}
        {users.length === 0 && <p className="rounded-lg bg-slate-50 p-5 text-gray-600">No user accounts found.</p>}
      </div>
      <div className="mt-5 flex items-center justify-between">
        <button type="button" disabled={page <= 1} onClick={() => load(page - 1).catch((error) => setError(error.message))} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold disabled:opacity-50">Previous</button>
        <span className="text-sm text-gray-600">Page {page}</span>
        <button type="button" disabled={!hasMore} onClick={() => load(page + 1).catch((error) => setError(error.message))} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold disabled:opacity-50">Next</button>
      </div>
    </div>
  );
}

async function callAdminUsers(body) {
  const { data, error } = await supabase.functions.invoke('admin-users', { body });
  if (error) throw error;
  if (data?.error) throw new Error(data.error);
  return data;
}

function ErrorMessage({ children }) {
  return <p role="alert" className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-800">{children}</p>;
}
