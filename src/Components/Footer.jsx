import React, { useState } from 'react';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { IoIosArrowForward, IoMdClose } from 'react-icons/io';
import { BiMessageRoundedDots } from 'react-icons/bi';
import { Link } from 'react-router-dom';
import { useSiteData } from './SiteDataContext';
import { getServicePath } from '../data/servicePages';
import { useQuoteRequest } from './QuoteRequestContext';

export default function Footer() {
  const { getSection } = useSiteData();
  const { openQuoteRequest } = useQuoteRequest();
  const content = getSection('footer', {
    aboutHeading: 'About Us',
    aboutText: 'We are a real estate company dedicated to helping you find your dream home. With over 1 million+ properties, we make it easy to buy, sell, or rent.',
    phone: '+91 8084872966',
    email: 'info@quarter.com',
    address: '15/A, Nest Tower, NYC, USA',
    quickLinksHeading: 'Quick Links',
    quickLinks: [
      { label: 'About Us', path: '/about' },
      { label: 'Properties', path: '/properties' },
      { label: 'Services', path: '/services' },
      { label: 'News & Blog', path: '/news' },
      { label: 'Reviews', path: '/reviews' },
      { label: 'Contact Us', path: '/contact' },
    ],
    servicesHeading: 'Our Services',
    services: [
      { label: 'Buy a Home', path: '/services/buy-a-home' },
      { label: 'Rent a Home', path: '/services/rent-a-home' },
      { label: 'Sell a Home', path: '/services/sell-a-home' },
      { label: 'Property Management', path: '/services/property-management' },
      { label: 'Home Valuation', path: '/services/home-valuation' },
    ],
    newsletterHeading: 'Newsletter',
    newsletterText: 'Subscribe to our newsletter to get the latest updates and offers.',
    newsletterPlaceholder: 'Your email address',
    newsletterButton: 'Subscribe Now',
    followHeading: 'Follow Us',
    copyright: '© 2024 Real Estate. All rights reserved.',
    policies: [
      { label: 'Privacy Policy', path: '/privacy-policy' },
      { label: 'Terms of Service', path: '/terms-of-service' },
      { label: 'Cookie Policy', path: '/cookie-policy' },
    ],
  });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState('');
  const [isSubscribePopupOpen, setIsSubscribePopupOpen] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setSubscribedEmail(newsletterEmail.trim());
    setNewsletterEmail('');
    setIsSubscribePopupOpen(true);
  };

  if (content.enabled === false) return null;

  return (
    <>
      {/* Floating WhatsApp Button */}
      <a
        href='https://wa.me/918084872966'
        target='_blank'
        rel='noopener noreferrer'
        className='fixed bottom-20 sm:bottom-24 right-4 sm:right-8 bg-green-500 hover:bg-green-600 text-white p-3 sm:p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 z-50'
        aria-label='Chat on WhatsApp'
      >
        <FaWhatsapp className='text-xl sm:text-2xl' />
      </a>

      {/* Get Best Quote Button */}
      <button
        type='button'
        onClick={() => openQuoteRequest()}
        aria-label='Get best quote'
        className='fixed bottom-4 sm:bottom-8 right-4 sm:right-8 bg-orange-500 hover:bg-orange-600 text-white px-3 py-3 sm:px-4 sm:py-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 z-50'
      >
        <BiMessageRoundedDots className='text-xl sm:text-2xl' />
      </button>

      <footer className='w-full bg-gray-900 text-gray-300'>
        {/* Main Footer Content */}
        <div className='max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16'>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
            {/* About Section */}
            <div>
              <h3 className='text-white text-lg sm:text-xl font-bold mb-4 sm:mb-6'>{content.aboutHeading}</h3>
              <p className='text-gray-400 text-sm leading-relaxed mb-4 sm:mb-6'>
                {content.aboutText}
              </p>
              <div className='space-y-3'>
                <div className='flex items-center gap-3'>
                  <MdPhone className='text-orange-500 text-xl flex-shrink-0' />
                  <span className='text-sm'>{content.phone}</span>
                </div>
                <div className='flex items-center gap-3'>
                  <MdEmail className='text-orange-500 text-xl flex-shrink-0' />
                  <span className='text-sm'>{content.email}</span>
                </div>
                <div className='flex items-start gap-3'>
                  <MdLocationOn className='text-orange-500 text-xl flex-shrink-0 mt-1' />
                  <span className='text-sm'>{content.address}</span>
                </div>
              </div>
            </div>
            {/* Quick Links */}
            <div className=''>
              <h3 className='text-white text-lg sm:text-xl font-bold mb-4 sm:mb-6'>{content.quickLinksHeading}</h3>
              <ul className='space-y-3'>
                {content.quickLinks.map((item) => <li key={item.label}>
                  <Link to={item.label.toLowerCase() === 'services' && item.path === '/' ? '/services' : item.path} className='group flex items-center gap-2 text-sm transition-colors hover:text-orange-500'>
                    <IoIosArrowForward className='text-xs text-orange-500' />{item.label}
                  </Link>
                </li>)}
              </ul>
            </div>
            {/* Services */}
            <div>
              <h3 className='text-white text-lg sm:text-xl font-bold mb-4 sm:mb-6'>{content.servicesHeading}</h3>
              <ul className='space-y-3'>
                {content.services.map((item) => <li key={item.label}>
                  <Link to={item.path === '/' ? getServicePath(item.label) : item.path} className='group flex items-center gap-2 text-sm transition-colors hover:text-orange-500'>
                    <IoIosArrowForward className='text-xs text-orange-500' />{item.label}
                  </Link>
                </li>)}
              </ul>
            </div>
                  {/* Newsletter */}
            <div>
              <h3 className='text-white text-lg sm:text-xl font-bold mb-4 sm:mb-6'>{content.newsletterHeading}</h3>
              <p className='text-gray-400 text-sm mb-4'>
                {content.newsletterText}
              </p>
              <form onSubmit={handleNewsletterSubmit} className='space-y-3'>
                <input
                  type='email'
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={content.newsletterPlaceholder}
                  aria-label={content.newsletterPlaceholder}
                  className='w-full px-4 py-2.5 sm:py-3 text-sm bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-orange-500 transition-colors text-white'
                />
                <button type='submit' className='w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 sm:py-3 text-sm rounded-lg transition-colors'>
                  {content.newsletterButton}
                </button>           
              </form>
              
              {/* Social Media */}
              <div className='mt-6'>
                <h4 className='text-white text-sm font-semibold mb-4'>{content.followHeading}</h4>
                <div className='flex gap-3'>
                  <a href='/' className='bg-gray-800 hover:bg-orange-500 p-2.5 sm:p-3 rounded-lg transition-colors'>
                    <FaFacebookF className='text-base sm:text-lg' />
                  </a>
                  <a href='/' className='bg-gray-800 hover:bg-orange-500 p-2.5 sm:p-3 rounded-lg transition-colors'>
                    <FaTwitter className='text-base sm:text-lg' />
                  </a>
                  <a href='/' className='bg-gray-800 hover:bg-orange-500 p-2.5 sm:p-3 rounded-lg transition-colors'>
                    <FaInstagram className='text-base sm:text-lg' />
                  </a>
                  <a href='/' className='bg-gray-800 hover:bg-orange-500 p-2.5 sm:p-3 rounded-lg transition-colors'>
                    <FaLinkedin className='text-base sm:text-lg' />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className='border-t border-gray-800'>
          <div className='max-w-7xl mx-auto px-4 sm:px-8 py-6'>
            <div className='flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400'>
              <p className='text-xs sm:text-sm text-center md:text-left'>{content.copyright}</p>
              <div className='flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm'>
                {content.policies.map((item) => {
                  const policyPath = {
                    'Privacy Policy': '/privacy-policy',
                    'Terms of Service': '/terms-of-service',
                    'Cookie Policy': '/cookie-policy',
                  }[item.label] || item.path;

                  return <Link key={item.label} to={policyPath} className='transition-colors hover:text-orange-500'>{item.label}</Link>;
                })}
              </div>
            </div>
          </div>
        </div>
      </footer>

      {isSubscribePopupOpen && (
        <div
          className='fixed inset-0 z-[70] flex items-center justify-center bg-black/50 px-4'
          onClick={() => setIsSubscribePopupOpen(false)}
        >
          <div
            role='dialog'
            aria-modal='true'
            aria-labelledby='newsletter-success-title'
            onClick={(e) => e.stopPropagation()}
            className='relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl'
          >
            <button
              type='button'
              onClick={() => setIsSubscribePopupOpen(false)}
              aria-label='Close subscription confirmation'
              className='absolute right-4 top-4 text-gray-500 transition-colors hover:text-gray-800'
            >
              <IoMdClose className='text-2xl' />
            </button>
            <h2 id='newsletter-success-title' className='text-2xl font-bold text-gray-900'>
              Thanks for subscribing!
            </h2>
            <p className='mt-3 text-gray-600'>
              {subscribedEmail
                ? `We received your subscription request for ${subscribedEmail}.`
                : 'Thanks for joining our newsletter.'}
            </p>
            <button
              type='button'
              onClick={() => setIsSubscribePopupOpen(false)}
              className='mt-6 rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-600'
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}