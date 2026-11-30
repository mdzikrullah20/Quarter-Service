import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { MdEmail, MdLocationOn, MdPhone } from 'react-icons/md';
import { useSiteData } from './SiteDataContext';

const fieldClass = 'mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100';

export default function Contact() {
  const { getSection } = useSiteData();
  const content = getSection('contact', {
    title: 'Get in touch',
    description: 'Tell us how we can help with your next move. Our real estate team is ready to answer your questions.',
    phone: '+91 8084872966',
    email: 'info@quarter.com',
    address: '15/A, Nest Tower, NYC, USA',
    whatsappNumber: '918084872966',
  });
  const [whatsappHref, setWhatsappHref] = useState('');
  if (content.enabled === false) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      `Hello, my name is ${formData.get('name')}.`,
      `Email: ${formData.get('email')}`,
      `Phone: ${formData.get('phone')}`,
      `I need help with: ${formData.get('topic')}`,
      `Message: ${formData.get('message')}`,
    ].join('\n');
    const phoneNumber = String(content.whatsappNumber || '918084872966').replace(/\D/g, '');
    const href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    setWhatsappHref(href);
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="bg-gray-50">
      <header className="bg-sky-950 px-4 py-16 text-center text-white sm:py-20">
        <p className="font-semibold uppercase tracking-[0.2em] text-orange-400">We’re here to help</p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{content.title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">{content.description}</p>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-16">
        <section className="rounded-2xl bg-sky-950 p-7 text-white sm:p-9" aria-labelledby="contact-details-title">
          <h2 id="contact-details-title" className="text-2xl font-bold">Contact details</h2>
          <p className="mt-3 leading-relaxed text-blue-100">Reach out directly or send us a message using the form. We’ll be happy to help.</p>

          <div className="mt-8 space-y-6">
            <a href={`tel:${String(content.phone).replace(/[^\d+]/g, '')}`} className="flex items-start gap-4 rounded-xl bg-white/10 p-4 transition hover:bg-white/15">
              <span className="rounded-lg bg-orange-500 p-3"><MdPhone className="text-xl" aria-hidden="true" /></span>
              <span><span className="block text-sm text-blue-100">Call us</span><span className="mt-1 block font-semibold">{content.phone}</span></span>
            </a>
            <a href={`mailto:${String(content.email)}`} className="flex items-start gap-4 rounded-xl bg-white/10 p-4 transition hover:bg-white/15">
              <span className="rounded-lg bg-orange-500 p-3"><MdEmail className="text-xl" aria-hidden="true" /></span>
              <span><span className="block text-sm text-blue-100">Email us</span><span className="mt-1 block break-all font-semibold">{content.email}</span></span>
            </a>
            <div className="flex items-start gap-4 rounded-xl bg-white/10 p-4">
              <span className="rounded-lg bg-orange-500 p-3"><MdLocationOn className="text-xl" aria-hidden="true" /></span>
              <span><span className="block text-sm text-blue-100">Visit us</span><span className="mt-1 block font-semibold">{content.address}</span></span>
            </div>
          </div>

          <a
            href={`https://wa.me/${String(content.whatsappNumber || '918084872966').replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 font-semibold text-green-300 hover:text-green-200"
          >
            <FaWhatsapp className="text-2xl" aria-hidden="true" /> Chat with us on WhatsApp
          </a>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-9" aria-labelledby="contact-form-title">
          <h2 id="contact-form-title" className="text-2xl font-bold text-gray-900">Send us a message</h2>
          <p className="mt-2 text-gray-600">Fill in the details below and we’ll prepare your message in WhatsApp.</p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-gray-700">
                Your name
                <input name="name" required autoComplete="name" className={fieldClass} placeholder="Enter your name" />
              </label>
              <label className="block text-sm font-semibold text-gray-700">
                Email address
                <input name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="you@example.com" />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-gray-700">
                Phone number
                <input name="phone" type="tel" required autoComplete="tel" className={fieldClass} placeholder="Your phone number" />
              </label>
              <label className="block text-sm font-semibold text-gray-700">
                What can we help with?
                <select name="topic" required defaultValue="" className={fieldClass}>
                  <option value="" disabled>Select a topic</option>
                  <option value="Buying a property">Buying a property</option>
                  <option value="Renting a property">Renting a property</option>
                  <option value="Selling a property">Selling a property</option>
                  <option value="Property management">Property management</option>
                  <option value="Something else">Something else</option>
                </select>
              </label>
            </div>

            <label className="block text-sm font-semibold text-gray-700">
              Message
              <textarea name="message" required rows="5" className={fieldClass} placeholder="Tell us a little about what you need..." />
            </label>

            <button type="submit" className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-orange-500 px-6 py-3.5 font-bold text-white transition hover:bg-orange-600 sm:w-auto">
              <FaWhatsapp aria-hidden="true" /> Send message on WhatsApp
            </button>

            {whatsappHref && (
              <p role="status" className="rounded-lg bg-green-50 p-4 text-sm leading-relaxed text-green-800">
                Your message is ready. Select Send in WhatsApp to complete your enquiry. If WhatsApp didn’t open,{' '}
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold underline">open your message here</a>.
              </p>
            )}
          </form>
        </section>
      </div>
    </main>
  );
}
