import { createContext, useCallback, useContext, useState } from 'react';
import { useSiteData } from './SiteDataContext';

const QuoteRequestContext = createContext(null);

export function QuoteRequestProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialMessage, setInitialMessage] = useState('');
  const { getSection } = useSiteData();
  const contact = getSection('contact', { whatsappNumber: '918084872966' });

  const openQuoteRequest = useCallback((message = '') => {
    setInitialMessage(message);
    setIsOpen(true);
  }, []);

  const closeQuoteRequest = useCallback(() => {
    setIsOpen(false);
    setInitialMessage('');
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      `Hello, my name is ${formData.get('name')}.`,
      `Email: ${formData.get('email')}`,
      `Phone: ${formData.get('phone')}`,
      `Property type: ${formData.get('propertyType')}`,
      `Message: ${formData.get('message')}`,
    ].join('\n');
    const whatsappNumber = String(contact.whatsappNumber || '918084872966').replace(/\D/g, '');
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    );
    closeQuoteRequest();
  };

  return (
    <QuoteRequestContext.Provider value={{ openQuoteRequest }}>
      {children}
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={closeQuoteRequest}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="request-quote-title"
            onClick={(event) => event.stopPropagation()}
            className="hide-scrollbar relative max-h-[calc(100vh-2rem)] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={closeQuoteRequest}
              aria-label="Close quote request"
              className="absolute right-4 top-4 text-2xl text-gray-500 hover:text-gray-800"
            >
              <span aria-hidden="true">&times;</span>
            </button>
            <h2 id="request-quote-title" className="pr-8 text-2xl font-bold text-gray-900">
              Request a Quote
            </h2>
            <p className="mt-2 text-gray-600">Share your details and we’ll help with your property needs.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <label className="block text-sm font-semibold text-gray-700">
                Your name
                <input name="name" required autoComplete="name" className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100" />
              </label>
              <label className="block text-sm font-semibold text-gray-700">
                Email address
                <input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100" />
              </label>
              <label className="block text-sm font-semibold text-gray-700">
                Phone number
                <input name="phone" type="tel" required autoComplete="tel" className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100" />
              </label>
              <label className="block text-sm font-semibold text-gray-700">
                Property type
                <select name="propertyType" required defaultValue="" className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100">
                  <option value="" disabled>Select a service</option>
                  <option value="Buy">Buy a home</option>
                  <option value="Rent">Rent a home</option>
                  <option value="Sell">Sell a home</option>
                  <option value="Property Management">Property management</option>
                  <option value="Home Valuation">Home valuation</option>
                </select>
              </label>
              <label className="block text-sm font-semibold text-gray-700">
                Message
                <textarea name="message" required rows="3" defaultValue={initialMessage} className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100" />
              </label>
              <button type="submit" className="w-full rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white transition-colors hover:bg-orange-600">
                Continue on WhatsApp
              </button>
            </form>
          </section>
        </div>
      )}
    </QuoteRequestContext.Provider>
  );
}

// The provider and its hook intentionally share this context module.
// eslint-disable-next-line react-refresh/only-export-components
export function useQuoteRequest() {
  const context = useContext(QuoteRequestContext);
  if (!context) throw new Error('useQuoteRequest must be used within QuoteRequestProvider.');
  return context;
}
