import { Link, Navigate, useParams } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';
import { IoBedOutline } from 'react-icons/io5';
import { PiBathtubLight } from 'react-icons/pi';
import { BiArea } from 'react-icons/bi';
import { formatPropertyPrice } from '../data/properties';
import { useQuoteRequest } from './QuoteRequestContext';
import { useSiteData } from './SiteDataContext';
import { servicePages } from '../data/servicePages';

export default function ServiceDetails() {
  const { slug } = useParams();
  const service = servicePages[slug];
  const { openQuoteRequest } = useQuoteRequest();
  const { properties } = useSiteData();
  const listingStatus = slug === 'rent-a-home' ? 'For Rent' : 'For Sale';
  const featuredProperties = properties
    .filter((property) => property.status === listingStatus)
    .slice(0, 3);

  if (!service) return <Navigate to="/" replace />;

  return (
    <main className="min-h-screen bg-white">
      <header
        className="relative flex min-h-[360px] items-center justify-center bg-cover bg-center px-4 py-16 text-center text-white sm:min-h-[440px]"
        style={{ backgroundImage: `url("${service.image}")` }}
      >
        <div className="absolute inset-0 bg-slate-950/65" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="font-semibold uppercase tracking-[0.2em] text-orange-300">Our Services</p>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl lg:text-6xl">{service.title}</h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-100">{service.description}</p>
          {service.actionPath === '/contact' ? (
            <button
              type="button"
              onClick={() => openQuoteRequest(`I'm interested in your ${service.title} service.`)}
              className="mt-8 inline-flex rounded-lg bg-orange-500 px-7 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
            >
              {service.action}
            </button>
          ) : (
            <Link
              to={service.actionPath}
              className="mt-8 inline-flex rounded-lg bg-orange-500 px-7 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
            >
              {service.action}
            </Link>
          )}
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="font-semibold uppercase tracking-wider text-orange-500">How we help</p>
          <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
            Support at every step
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {service.offerings.map((offering) => (
            <article key={offering.title} className="rounded-xl bg-gray-50 p-6 sm:p-8">
              <FaCheckCircle aria-hidden="true" className="text-2xl text-orange-500" />
              <h3 className="mt-5 text-xl font-bold text-gray-900">{offering.title}</h3>
              <p className="mt-3 leading-7 text-gray-600">{offering.description}</p>
            </article>
          ))}
        </div>
      </section>

      {(slug === 'buy-a-home' || slug === 'rent-a-home') && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-semibold uppercase tracking-wider text-orange-500">Featured homes</p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
                {slug === 'rent-a-home' ? 'Homes available to rent' : 'Homes available to buy'}
              </h2>
            </div>
            <Link to="/properties" className="font-semibold text-sky-950 hover:text-orange-600">
              View all properties
            </Link>
          </div>

          {featuredProperties.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProperties.map((property) => (
                <Link
                  key={property.id}
                  to={`/properties/${property.id}`}
                  className="overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <img
                    src={property.image}
                    alt={property.address}
                    className="h-60 w-full object-cover"
                  />
                  <div className="p-5">
                    <p className="text-sm text-gray-500">{property.location}</p>
                    <h3 className="mt-2 text-lg font-bold text-gray-900">{property.address}</h3>
                    <p className="mt-3 text-xl font-bold text-orange-600">
                      {formatPropertyPrice(property)}
                      {property.status === 'For Rent' && <span className="ml-1 text-sm font-normal text-gray-500">/ month</span>}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1"><IoBedOutline className="text-orange-500" />{property.beds} beds</span>
                      <span className="flex items-center gap-1"><PiBathtubLight className="text-orange-500" />{property.bathrooms} baths</span>
                      <span className="flex items-center gap-1"><BiArea className="text-orange-500" />{property.sqft.toLocaleString()} sqft</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="rounded-xl bg-gray-50 p-6 text-gray-600">
              No homes are currently listed in this category. Please check back soon.
            </p>
          )}
        </section>
      )}

      <section className="bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <p className="font-semibold uppercase tracking-wider text-orange-500">The difference</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
              Why work with Quarter Service?
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {service.benefits.map((benefit) => (
              <article key={benefit.title} className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
                <FaCheckCircle aria-hidden="true" className="text-2xl text-orange-500" />
                <h3 className="mt-5 text-xl font-bold text-gray-900">{benefit.title}</h3>
                <p className="mt-3 leading-7 text-gray-600">{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sky-950 px-4 py-14 text-center text-white">
        <h2 className="text-3xl font-bold sm:text-4xl">Ready to get started?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-blue-100">
          Contact our team to discuss your needs and find the right next step.
        </p>
        <Link
          to="/contact"
          className="mt-7 inline-flex rounded-lg bg-orange-500 px-7 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
        >
          Contact Us
        </Link>
      </section>
    </main>
  );
}
