import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaWhatsapp } from 'react-icons/fa';
import { formatPropertyPrice } from '../data/properties';
import { usePropertyCart } from './PropertyCartContext';
import { useSiteData } from './SiteDataContext';

const WHATSAPP_NUMBER = '918084872966';
const inputClass = 'mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100';

export default function PropertyInquiry() {
  const { propertyIds } = usePropertyCart();
  const { properties } = useSiteData();
  const selectedProperties = propertyIds
    .map((id) => properties.find((property) => property.id === id))
    .filter(Boolean);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const submitInquiry = (event) => {
    event.preventDefault();
    const propertyLines = selectedProperties.map((property) =>
      `- ${property.address} (${property.status}): ${formatPropertyPrice(property)}${property.status === 'For Rent' ? ' / month' : ''}`,
    );
    const inquiry = [
      'Hello, I would like more information about these properties:',
      ...propertyLines,
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      message.trim() ? `Message: ${message.trim()}` : '',
    ].filter(Boolean).join('\n');

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(inquiry)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <main className="min-h-[65vh] bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <Link to="/saved-properties" className="mb-6 inline-flex items-center gap-2 font-medium text-sky-950 hover:text-orange-600">
          <FaArrowLeft aria-hidden="true" /> Back to saved properties
        </Link>
        <div className="mb-8">
          <p className="font-semibold uppercase tracking-wider text-orange-500">Talk to our property team</p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">Request property details</h1>
          <p className="mt-2 max-w-2xl text-gray-600">
            Share your contact details and our team will follow up about the properties you saved.
          </p>
        </div>

        {selectedProperties.length === 0 ? (
          <section className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">No properties saved yet</h2>
            <p className="mt-2 text-gray-600">Save a property before contacting our team.</p>
            <Link to="/properties" className="mt-5 inline-flex rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600">
              Explore properties
            </Link>
          </section>
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <form onSubmit={submitInquiry} className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Full name
                  <input autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} className={inputClass} />
                </label>
                <label className="block text-sm font-semibold text-gray-700">
                  Phone number
                  <input type="tel" autoComplete="tel" required value={phone} onChange={(event) => setPhone(event.target.value)} className={inputClass} />
                </label>
                <label className="block text-sm font-semibold text-gray-700 sm:col-span-2">
                  Email address
                  <input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className={inputClass} />
                </label>
                <label className="block text-sm font-semibold text-gray-700 sm:col-span-2">
                  Message <span className="font-normal text-gray-500">(optional)</span>
                  <textarea rows="4" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Tell us when you'd like to be contacted or ask a question." className={inputClass} />
                </label>
              </div>
              <p className="mt-5 text-sm leading-6 text-gray-500">
                This opens WhatsApp with a message to our property team. Your form details are not stored on this website.
              </p>
              <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-4 font-semibold text-white transition hover:bg-orange-600">
                <FaWhatsapp aria-hidden="true" /> Send property inquiry
              </button>
            </form>

            <aside className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-gray-900">Properties you saved ({selectedProperties.length})</h2>
              <ul className="mt-5 divide-y divide-gray-200">
                {selectedProperties.map((property) => (
                  <li key={property.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <img src={property.image} alt="" className="h-20 w-24 shrink-0 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <Link to={`/properties/${property.id}`} className="font-semibold text-gray-900 hover:text-orange-600">
                        {property.address}
                      </Link>
                      <p className="mt-1 text-sm text-gray-500">{property.status} · {property.location}</p>
                      <p className="mt-2 font-bold text-gray-900">
                        {formatPropertyPrice(property)}
                        {property.status === 'For Rent' && <span className="ml-1 text-sm font-normal text-gray-500">/ month</span>}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-gray-200 pt-4 text-sm leading-6 text-gray-500">
                Availability and listing details will be confirmed by our team.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
