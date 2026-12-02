import React, { useMemo, useState } from 'react';
import Logo from '../assets/Images/logo.png';
import { CgSearch } from "react-icons/cg";
import { FaRegHeart } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { Link, useNavigate } from "react-router-dom";
import { usePropertyCart } from "./PropertyCartContext";
import { useSiteData } from "./SiteDataContext";
import { useQuoteRequest } from "./QuoteRequestContext";
import { defaultLatestNews } from "../data/latestNews";

function Navbar() {
  const { propertyIds } = usePropertyCart();
  const { properties, sections, getSection } = useSiteData();
  const { openQuoteRequest } = useQuoteRequest();
  const navigate = useNavigate();
  const navigation = getSection('navigation', {
    logoImage: '',
    contactEmail: 'info@quarter.com',
    contactLocation: '15/A, Nest Tower, NYC',
    searchPlaceholder: 'Search for properties, news, pages...',
    links: [
      { label: 'Home', path: '/' },
      { label: 'About', path: '/about' },
      { label: 'Properties', path: '/properties' },
      { label: 'Services', path: '/services' },
      { label: 'News', path: '/news' },
      { label: 'Contact Us', path: '/contact' },
    ],
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const allData = useMemo(() => {
    const pageResults = navigation.links.map((item, index) => ({
      id: `page-${item.path}-${index}`,
      title: item.label,
      type: 'Page',
      subtitle: item.path,
      link: item.path,
    }));
    const propertyResults = properties.map((property) => ({
      id: `property-${property.id}`,
      title: property.address,
      type: property.status,
      subtitle: property.location,
      link: `/properties/${property.id}`,
      searchable: `${property.location} ${property.status} ${property.description} ${property.beds} beds ${property.bathrooms} baths ${property.sqft} sqft ${property.price} ${(property.amenities || []).join(' ')}`,
    }));
    const newsContent = sections.news || {};
    const latestNewsContent = sections['latest-news'] || {};
    const articleResults = [
      ...(newsContent.featuredNews ? [newsContent.featuredNews] : []),
      ...(newsContent.articles || []),
      ...(latestNewsContent.items || defaultLatestNews),
    ].map((article, index) => ({
      id: `article-${index}-${article.title}`,
      title: article.title,
      type: article.category || 'News',
      subtitle: article.date || '',
      link: '/news',
      searchable: `${article.excerpt || ''} ${article.category || ''}`,
    }));

    return [...pageResults, ...propertyResults, ...articleResults];
  }, [navigation.links, properties, sections]);

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];
    return allData
      .filter((item) => `${item.title} ${item.type} ${item.subtitle || ''} ${item.searchable || ''}`.toLowerCase().includes(query))
      .slice(0, 8);
  }, [allData, searchQuery]);

  if (navigation.enabled === false) return null;

  const clearSearch = () => {
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={navigation.logoImage || Logo} alt="Quarter Service" className="h-10 w-auto" />
          </Link>
    
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navigation.links.map((item) => <Link key={item.path} to={item.path} className="text-gray-700 transition hover:text-orange-500">{item.label}</Link>)}
          </div>

          {/* Icons and Mobile Menu Button */}
          <div className="flex items-center space-x-6">
            {/* Search Icon */}
            <button
              type="button"
              onClick={() => {
                if (isSearchOpen) clearSearch();
                else setIsSearchOpen(true);
              }}
              className="text-gray-700 hover:text-orange-500 transition text-xl"
              aria-label={isSearchOpen ? 'Close search' : 'Open search'}
              aria-expanded={isSearchOpen}
            >
              <CgSearch />
            </button>
            <Link to="/saved-properties" aria-label={`Saved properties (${propertyIds.length})`} title="Saved properties" className="relative hidden text-xl text-gray-700 transition hover:text-orange-500 md:block">
              <FaRegHeart />
              {propertyIds.length > 0 && <span className="absolute -right-3 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-xs font-bold text-white">{propertyIds.length}</span>}
            </Link>

                  <button
                    type="button"
                    onClick={() => openQuoteRequest()}
              className="hidden md:inline-flex items-center rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
            >
              Request Quote
                  </button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-gray-700 hover:text-orange-500 transition text-2xl"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="py-4 border-t">
            <div className="relative">
              <input
                type="text"
                placeholder={navigation.searchPlaceholder}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') clearSearch();
                  if (event.key === 'Enter' && searchResults[0]) {
                    navigate(searchResults[0].link);
                    clearSearch();
                  }
                }}
                aria-label="Search properties, news, and pages"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                autoFocus
              />
              <CgSearch className="absolute right-3 top-3 text-gray-400 text-xl" />
            </div>

            {/* Search Results */}
            {searchResults.length > 0 && (
              <div className="mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto">
                {searchResults.map((result) => (
                  <Link
                    key={result.id}
                    to={result.link}
                    onClick={clearSearch}
                    className="block px-4 py-3 hover:bg-gray-50 border-b last:border-b-0 transition"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-gray-800 font-medium">{result.title}</h4>
                        {result.subtitle && <p className="mt-1 text-xs text-gray-500">{result.subtitle}</p>}
                        <span className="text-xs text-gray-500 mt-1 inline-block">{result.type}</span>
                      </div>
                      <CgSearch className="text-gray-400 mt-1" />
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* No Results */}
            {searchQuery.trim() && searchResults.length === 0 && (
              <div className="mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-4 text-center text-gray-500">
                No results found for "{searchQuery}"
              </div>
            )}
          </div>
        )}

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4">
            <div className="flex flex-col space-y-3">
              {navigation.links.map((item) => <Link key={item.path} to={item.path} onClick={() => setIsMenuOpen(false)} className="px-2 py-1 text-gray-700 transition hover:text-orange-500">{item.label}</Link>)}
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  openQuoteRequest();
                }}
                className="mx-2 mt-1 rounded-lg bg-orange-500 px-4 py-3 text-center font-semibold text-white transition-colors hover:bg-orange-600"
              >
                Request Quote
              </button>
              <div className="border-t pt-3 flex space-x-4 px-2">
                <Link to="/saved-properties" aria-label={`Saved properties (${propertyIds.length})`} title="Saved properties" className="relative text-xl text-gray-700 transition hover:text-orange-500">
                  <FaRegHeart />
                  {propertyIds.length > 0 && <span className="absolute -right-3 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-xs font-bold text-white">{propertyIds.length}</span>}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;