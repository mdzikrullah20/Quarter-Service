import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function setMeta(name, content, attribute = 'name') {
  let element = document.head.querySelector(`meta[${attribute}="${name}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content || '');
}

export default function SiteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!supabase) return undefined;
    const path = /^\/properties\/\d+\/?$/.test(pathname) ? '/properties' : pathname;
    let active = true;

    supabase
      .from('seo_settings')
      .select('title, description, canonical_url, og_image')
      .eq('path', path)
      .eq('is_published', true)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          console.error('Could not load SEO settings:', error.message);
          return;
        }
        if (!data) return;

        document.title = data.title;
        setMeta('description', data.description);
        setMeta('og:title', data.title, 'property');
        setMeta('og:description', data.description, 'property');
        if (data.og_image) setMeta('og:image', data.og_image, 'property');

        let canonical = document.head.querySelector('link[rel="canonical"]');
        if (!canonical) {
          canonical = document.createElement('link');
          canonical.setAttribute('rel', 'canonical');
          document.head.appendChild(canonical);
        }
        canonical.setAttribute('href', data.canonical_url || `${window.location.origin}${path}`);
      });

    return () => {
      active = false;
    };
  }, [pathname]);

  return null;
}
