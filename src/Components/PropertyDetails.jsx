import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { FaArrowLeft, FaCheck, FaRegHeart } from 'react-icons/fa';
import { IoBedOutline, IoLocationOutline } from 'react-icons/io5';
import { PiBathtubLight } from 'react-icons/pi';
import { BiArea } from 'react-icons/bi';
import { formatPropertyPrice } from '../data/properties';
import { usePropertyCart } from './PropertyCartContext';
import { useSiteData } from './SiteDataContext';

const WHATSAPP_NUMBER = '918084872966';

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

export default function PropertyDetails() {
  const { id } = useParams();
  const { properties } = useSiteData();
  const property = properties.find((item) => item.id === Number(id));
  const { addProperty, hasProperty } = usePropertyCart();
  const [selectedImage, setSelectedImage] = useState(0);

  if (!property) return <Navigate to="/properties" replace />;

  const galleryImages = property.images.slice(0, 3);

  const requestQuote = (selectedProperty) => {
    openWhatsApp(
      `Hello, I'd like to get a quote for ${selectedProperty.address}.\n` +
      `Price: ${formatPropertyPrice(selectedProperty)}${selectedProperty.status === 'For Rent' ? ' / month' : ''}`,
    );
  };

  return (
    <main className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Link to="/properties" className="mb-6 inline-flex items-center gap-2 font-medium text-sky-950 hover:text-orange-600">
          <FaArrowLeft aria-hidden="true" /> Back to properties
        </Link>

        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          <section aria-label="Property photos">
            <div className="overflow-hidden rounded-2xl bg-gray-200">
              <img
                src={galleryImages[selectedImage]}
                alt={`${property.address}, photo ${selectedImage + 1}`}
                className="h-[320px] w-full object-cover sm:h-[500px]"
              />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {galleryImages.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  aria-label={`Show property photo ${index + 1}`}
                  aria-pressed={selectedImage === index}
                  className={`overflow-hidden rounded-lg border-2 ${selectedImage === index ? 'border-orange-500' : 'border-transparent'}`}
                >
                  <img src={image} alt="" className="h-20 w-full object-cover sm:h-28" />
                </button>
              ))}
            </div>
          </section>

          <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <span className={`inline-flex rounded-full px-4 py-1 text-sm font-semibold text-white ${property.status === 'For Rent' ? 'bg-blue-600' : 'bg-orange-500'}`}>
              {property.status}
            </span>
            <p className="mt-5 text-3xl font-bold text-gray-900">
              {formatPropertyPrice(property)}
              {property.status === 'For Rent' && <span className="ml-1 text-base font-normal text-gray-500">/ month</span>}
            </p>
            <h1 className="mt-3 text-2xl font-bold text-gray-900">{property.address}</h1>
            <p className="mt-2 flex items-center gap-2 text-gray-600">
              <IoLocationOutline className="text-orange-500" /> {property.location}
            </p>

            <div className="my-6 grid grid-cols-3 gap-3 border-y border-gray-200 py-5 text-center text-sm text-gray-700">
              <span className="flex flex-col items-center gap-1"><IoBedOutline className="text-xl text-orange-500" />{property.beds} beds</span>
              <span className="flex flex-col items-center gap-1"><PiBathtubLight className="text-xl text-orange-500" />{property.bathrooms} baths</span>
              <span className="flex flex-col items-center gap-1"><BiArea className="text-xl text-orange-500" />{property.sqft.toLocaleString()} sqft</span>
            </div>

            <button
              type="button"
              onClick={() => addProperty(property.id)}
              disabled={hasProperty(property.id)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-sky-950 px-5 py-3 font-semibold text-white transition-colors hover:bg-sky-800 disabled:bg-green-700"
            >
              {hasProperty(property.id) ? <FaCheck aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
              {hasProperty(property.id) ? 'Property saved' : 'Save property'}
            </button>

            <button
              type="button"
              onClick={() => requestQuote(property)}
              className="mt-3 w-full rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
            >
              Get a quote
            </button>
          </aside>
        </div>

        <section className="mt-12 grid gap-8 rounded-2xl bg-white p-6 shadow-sm sm:p-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">About this property</h2>
            <p className="mt-4 leading-7 text-gray-600">{property.description}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Property highlights</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {property.amenities.map((amenity) => (
                <li key={amenity} className="flex items-center gap-2 text-gray-700">
                  <FaCheck className="text-orange-500" aria-hidden="true" /> {amenity}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-14" aria-labelledby="related-properties-title">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-semibold uppercase tracking-wider text-orange-500">Find your next home</p>
              <h2 id="related-properties-title" className="mt-2 text-3xl font-bold text-gray-900">More properties</h2>
            </div>
            <Link to="/properties" className="font-semibold text-sky-950 hover:text-orange-600">View all properties</Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {properties
              .filter((item) => item.id !== property.id)
              .slice(0, 3)
              .map((item) => (
                <article key={item.id} className="overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-lg">
                  <Link to={`/properties/${item.id}`} className="block h-56 overflow-hidden">
                    <img src={item.image} alt={item.address} className="h-full w-full object-cover transition-transform duration-300 hover:scale-105" />
                  </Link>
                  <div className="p-5">
                    <p className="text-sm text-gray-500">{item.location}</p>
                    <Link to={`/properties/${item.id}`} className="mt-1 block text-lg font-semibold text-gray-900 hover:text-orange-500">
                      {item.address}
                    </Link>
                    <p className="mt-3 text-xl font-bold text-gray-900">
                      {formatPropertyPrice(item)}
                      {item.status === 'For Rent' && <span className="ml-1 text-sm font-normal text-gray-500">/ month</span>}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1"><IoBedOutline className="text-orange-500" />{item.beds} beds</span>
                      <span className="flex items-center gap-1"><PiBathtubLight className="text-orange-500" />{item.bathrooms} baths</span>
                      <span className="flex items-center gap-1"><BiArea className="text-orange-500" />{item.sqft.toLocaleString()} sqft</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => requestQuote(item)}
                      className="mt-4 w-full rounded-lg border border-orange-500 px-4 py-2 font-semibold text-orange-600 transition-colors hover:bg-orange-500 hover:text-white"
                    >
                      Get a quote
                    </button>
                  </div>
                </article>
              ))}
          </div>
        </section>
      </div>
    </main>
  );
}
