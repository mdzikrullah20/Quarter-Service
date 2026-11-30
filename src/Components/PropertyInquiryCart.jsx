import { Link } from 'react-router-dom';
import { FaArrowLeft, FaTrash } from 'react-icons/fa';
import { formatPropertyPrice } from '../data/properties';
import { usePropertyCart } from './PropertyCartContext';
import { useSiteData } from './SiteDataContext';

const WHATSAPP_NUMBER = '918084872966';

export default function PropertyInquiryCart() {
  const { propertyIds, removeProperty } = usePropertyCart();
  const { properties } = useSiteData();
  const selectedProperties = propertyIds
    .map((id) => properties.find((property) => property.id === id))
    .filter(Boolean);

  const sendInquiry = () => {
    const lines = selectedProperties.map((property) =>
      `- ${property.address}: ${formatPropertyPrice(property)}${property.status === 'For Rent' ? ' / month' : ''}`,
    );
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello, I'd like more information about these properties:\n${lines.join('\n')}`)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="min-h-[60vh] bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <Link to="/properties" className="mb-6 inline-flex items-center gap-2 font-medium text-sky-950 hover:text-orange-600">
          <FaArrowLeft aria-hidden="true" /> Browse properties
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Saved properties</h1>
        <p className="mt-2 text-gray-600">Keep the homes and apartments you like together, then contact our property team.</p>

        {selectedProperties.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-white p-8 text-center shadow-sm">
            <p className="text-lg text-gray-700">You haven’t saved any properties yet.</p>
            <Link to="/properties" className="mt-5 inline-flex rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600">
              Explore properties
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-8 space-y-4">
              {selectedProperties.map((property) => (
                <article key={property.id} className="flex flex-col gap-5 rounded-xl bg-white p-4 shadow-sm sm:flex-row sm:items-center">
                  <Link to={`/properties/${property.id}`} className="h-40 shrink-0 overflow-hidden rounded-lg sm:w-56">
                    <img src={property.image} alt={property.address} className="h-full w-full object-cover" />
                  </Link>
                  <div className="flex-1">
                    <p className="text-sm text-gray-500">{property.status} · {property.location}</p>
                    <Link to={`/properties/${property.id}`} className="mt-1 block text-lg font-semibold text-gray-900 hover:text-orange-500">
                      {property.address}
                    </Link>
                    <p className="mt-2 font-bold text-gray-900">
                      {formatPropertyPrice(property)}
                      {property.status === 'For Rent' && <span className="ml-1 text-sm font-normal text-gray-500">/ month</span>}
                    </p>
                  </div>
                  <button type="button" onClick={() => removeProperty(property.id)} className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:border-red-300 hover:text-red-600 sm:self-center">
                    <FaTrash aria-hidden="true" /> Remove
                  </button>
                </article>
              ))}
            </div>
            <button type="button" onClick={sendInquiry} className="mt-8 w-full rounded-lg bg-orange-500 px-5 py-4 font-semibold text-white hover:bg-orange-600 sm:w-auto">
              Send inquiry on WhatsApp
            </button>
            <Link to="/property-inquiry" className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-sky-950 px-5 py-4 font-semibold text-white hover:bg-sky-800 sm:ml-3 sm:mt-8 sm:w-auto">
              Add contact details
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
