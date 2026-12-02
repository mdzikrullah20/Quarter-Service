import React, { useState } from 'react';
import { LuBedDouble } from 'react-icons/lu';
import { PiBathtubLight } from 'react-icons/pi';
import { IoLocationOutline } from 'react-icons/io5';
import { FaVectorSquare, FaWhatsapp } from 'react-icons/fa';
import { MdFavorite, MdFavoriteBorder } from 'react-icons/md';
import { Link } from 'react-router-dom';
import { formatPropertyPrice } from '../data/properties';
import { useSiteData } from './SiteDataContext';

export default function Property() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const { properties, getSection } = useSiteData();
  const content = getSection('properties-page', {
    title: 'Our Properties',
    description: 'Find Your Dream Home',
  });
  if (content.enabled === false) return null;

  const toggleFavorite = (id: number) => {
    // setFavorites(prev => 
    //   prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    // );
  };

  const handleWhatsAppClick = () => { 
    window.open('https://wa.me/918084872966', '_blank');
  };

  return (
    <div className="w-full bg-white">
      {/* Hero */}
      <div className='relative w-full h-80 flex justify-center items-center bg-cover bg-center' style={{ backgroundImage: "url('https://plus.unsplash.com/premium_photo-1754218806402-1af722866ef1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl lg:text-6xl font-bold mb-4">{content.title}</h1>
          <p className="text-xl">{content.description}</p>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto py-16 px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div key={property.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="relative overflow-hidden">
                <Link to={`/properties/${property.id}`} aria-label={`View ${property.address}`} className="block">
                  <img src={property.image} alt={property.address} className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300" />
                  <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-sm font-semibold text-white ${property.status === 'For Rent' ? 'bg-blue-600' : 'bg-orange-500'}`}>
                    {property.status}
                  </span>
                </Link>
                <button 
                  onClick={() => toggleFavorite(property.id)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors"
                  aria-label={`Save ${property.address}`}
                >
                  {favorites.includes(property.id) ? <MdFavorite className="text-xl text-red-500" /> : <MdFavoriteBorder className="text-xl text-gray-600" />}
                </button>
              </div>

              <Link to={`/properties/${property.id}`} className="block p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{property.address}</h3>
                <div className="flex items-center text-gray-600 mb-4"><IoLocationOutline className="mr-1" />{property.location}</div>
                
                <div className="flex items-center justify-between mb-4 pb-4 border-b text-sm">
                  <span className="flex items-center gap-1"><LuBedDouble className="text-orange-500" /> {property.beds}</span>
                  <span className="flex items-center gap-1"><PiBathtubLight className="text-orange-500" /> {property.bathrooms}</span>
                  <span className="flex items-center gap-1"><FaVectorSquare className="text-orange-500 text-xs" /> {property.sqft}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-orange-500">
                    {formatPropertyPrice(property)}
                    {property.status === 'For Rent' && <span className="ml-1 text-xs font-normal text-gray-500">/mo</span>}
                  </span>
                  <span className="rounded-lg bg-blue-900 px-4 py-2 font-semibold text-white transition-colors group-hover:bg-blue-800">Details</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        className='fixed bottom-20 sm:bottom-24 right-4 sm:right-8 bg-green-500 hover:bg-green-600 text-white p-3 sm:p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 z-50'
        aria-label='Chat on WhatsApp'
      >
        <FaWhatsapp className='text-xl sm:text-2xl' />
      </button>

      {/* CTA */}
      <div className="w-full py-20 px-4 bg-sky-950 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Need Help Finding a Property?</h2>
        <p className="text-white text-xl mb-8">Let our experts guide you</p>
        <button 
          onClick={handleWhatsAppClick}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg px-12 py-4 rounded-full transition-shadow shadow-lg hover:shadow-xl"
        >
          Contact Us
        </button>
      </div>
    </div>
  );
}