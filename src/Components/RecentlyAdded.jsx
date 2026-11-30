import { Link } from 'react-router-dom';
import { IoBedOutline } from 'react-icons/io5';
import { PiBathtubLight } from 'react-icons/pi';
import { BiArea } from 'react-icons/bi';
import { FaArrowRight, FaCheck, FaRegHeart } from 'react-icons/fa';
import { formatPropertyPrice } from '../data/properties';
import { usePropertyCart } from './PropertyCartContext';
import { useSiteData } from './SiteDataContext';

export default function RecentlyAdded() {
  const { addProperty, hasProperty } = usePropertyCart();
  const { properties, getSection } = useSiteData();
  const content = getSection('recently-added', {
    title: 'Recently Added',
    description: 'Explore homes and apartments for sale or rent, and save the properties you like.',
  });
  if (content.enabled === false) return null;

  return (
    <section className="w-full bg-gray-50 px-4 py-16 sm:px-8" aria-labelledby="recently-added-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-12">
          <h2 id="recently-added-title" className="text-4xl font-bold text-gray-900 sm:text-5xl">
            {content.title}
          </h2>
          <div className="mt-4 h-[2px] w-32 bg-gradient-to-r from-orange-500 to-transparent" />
          <p className="mt-4 max-w-2xl text-gray-600">
            {content.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <article key={property.id} className="group overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-xl">
              <Link to={`/properties/${property.id}`} className="relative block h-64 overflow-hidden" aria-label={`View ${property.address}`}>
                <img
                  src={property.image}
                  alt={property.address}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className={`absolute right-4 top-4 rounded-full px-4 py-1 text-sm font-semibold text-white ${property.status === 'For Rent' ? 'bg-blue-600' : 'bg-orange-500'}`}>
                  {property.status}
                </span>
              </Link>

              <div className="p-5">
                <p className="mb-2 text-sm text-gray-500">{property.location}</p>
                <Link to={`/properties/${property.id}`} className="mb-3 block text-lg font-semibold text-gray-800 transition-colors hover:text-orange-500">
                  {property.address}
                </Link>
                <p className="mb-4 text-2xl font-bold text-gray-900">
                  {formatPropertyPrice(property)}
                  {property.status === 'For Rent' && <span className="ml-1 text-sm font-normal text-gray-500">/ month</span>}
                </p>

                <div className="flex items-center justify-between border-t border-gray-200 py-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1"><IoBedOutline className="h-5 w-5 text-orange-500" />{property.beds} beds</span>
                  <span className="flex items-center gap-1"><PiBathtubLight className="h-5 w-5 text-orange-500" />{property.bathrooms} baths</span>
                  <span className="flex items-center gap-1"><BiArea className="h-5 w-5 text-orange-500" />{property.sqft.toLocaleString()} sqft</span>
                </div>

                <div className="flex gap-3">
                  <Link
                    to={`/properties/${property.id}`}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-sky-950 px-3 py-3 font-semibold text-sky-950 transition-colors hover:bg-sky-50"
                  >
                    View details <FaArrowRight aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => addProperty(property.id)}
                    disabled={hasProperty(property.id)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-orange-500 px-3 py-3 font-semibold text-white transition-colors hover:bg-orange-600 disabled:cursor-default disabled:bg-green-700"
                  >
                    {hasProperty(property.id) ? <FaCheck aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
                    {hasProperty(property.id) ? 'Saved' : 'Save property'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
