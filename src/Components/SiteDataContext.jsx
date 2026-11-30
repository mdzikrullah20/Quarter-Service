import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { properties as defaultProperties } from '../data/properties';
import { supabase } from '../lib/supabase';

const SiteDataContext = createContext(null);

function mapProperty(row) {
  return {
    ...row,
    bathrooms: row.bathrooms,
    image: row.images?.[0] || '',
    images: row.images || [],
    amenities: row.amenities || [],
  };
}

export function SiteDataProvider({ children }) {
  const [properties, setProperties] = useState(defaultProperties);
  const [sections, setSections] = useState({});
  const [sectionsLoaded, setSectionsLoaded] = useState(false);
  const [loadError, setLoadError] = useState('');

  const refreshProperties = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .eq('is_published', true)
      .order('id');
    if (error) throw error;
    setProperties(data.map(mapProperty));
  }, []);

  const refreshSections = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('cms_sections')
      .select('slug, content')
      .eq('is_published', true);
    if (error) throw error;
    setSections(Object.fromEntries(data.map((section) => [section.slug, section.content])));
    setSectionsLoaded(true);
  }, []);

  const refresh = useCallback(async () => {
    if (!supabase) return;
    try {
      await Promise.all([refreshProperties(), refreshSections()]);
      setLoadError('');
    } catch (error) {
      setLoadError(`Could not load site content: ${error.message}`);
    }
  }, [refreshProperties, refreshSections]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const getSection = useCallback((slug, fallback = {}) => {
    if (sectionsLoaded && !Object.prototype.hasOwnProperty.call(sections, slug)) {
      return { ...fallback, enabled: false };
    }
    return { ...fallback, ...(sections[slug] || {}) };
  }, [sections, sectionsLoaded]);

  const value = useMemo(() => ({
    properties,
    sections,
    loadError,
    getSection,
    refresh,
    refreshProperties,
    refreshSections,
  }), [properties, sections, loadError, getSection, refresh, refreshProperties, refreshSections]);

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

// The provider and its companion hook intentionally share this context module.
// eslint-disable-next-line react-refresh/only-export-components
export function useSiteData() {
  const context = useContext(SiteDataContext);
  if (!context) throw new Error('useSiteData must be used within SiteDataProvider.');
  return context;
}
