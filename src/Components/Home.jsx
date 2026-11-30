import React from 'react'
import { LuBedDouble } from "react-icons/lu";
import { PiBathtubLight } from "react-icons/pi";
import { IoCarOutline } from "react-icons/io5";
import { FaVectorSquare } from "react-icons/fa";
import { useSiteData } from "./SiteDataContext";
export default function Home() {
  const { getSection } = useSiteData();
  const content = getSection('home', {
    backgroundImage: "https://images.unsplash.com/photo-1717674933777-dbf39a9c04af?q=80&w=1170&auto=format&fit=crop",
    title: "Let's Make Your Real Estate Goals a Reality",
    description: "With years of proven excellence in real estate sales, I help clients buy, sell, and invest with confidence. Every transaction is guided by market expertise, strategic planning, and a commitment to delivering outstanding results.",
    features: [
      'Trusted Real Estate Sales Expertise',
      'Personalized Buying & Selling Strategies',
      'Proven Record of High-Value Closings',
      'Client-Focused Negotiation Excellence',
    ],
    stats: [
      { value: '3', label: 'Bedrooms' },
      { value: '2', label: 'Bathrooms' },
      { value: '2', label: 'Car Parking' },
      { value: '3450', label: 'Square Ft' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop',
    ],
    mainImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=1000&fit=crop',
  });
  if (content.enabled === false) return null;

  const statIcons = [<LuBedDouble key="bed" />, <PiBathtubLight key="bath" />, <IoCarOutline key="car" />, <FaVectorSquare key="area" />];
  return (
    <>
    <div 
      id='home' 
      className='relative w-full h-80 flex justify-center items-start flex-col bg-white bg-cover bg-center bg-no-repeat '
      style={{
        backgroundImage: `url('${content.backgroundImage}')`
      }}
    >
    </div>
     <div id="about" className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white">
       <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="w-full lg:w-1/2 flex flex-col">
            {/* Heading */}
            <h1 className="font-bold text-gray-800 text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6">{content.title}</h1>

            {/* Description */}
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
              {content.description}
            </p>

            {/* Features List */}
            <ul className="flex flex-col gap-4 mb-8">
              {content.features.map((feature) => <li key={feature} className="flex items-start gap-3">
                <img
                  src="/arrow-circle.svg"
                  alt="Arrow icon"
                  className="w-6 h-6 flex-shrink-0 mt-0.5"
                />
                <p className="text-gray-600 text-sm sm:text-base">
                  {feature}
                </p>
              </li>)}
            </ul>

            {/* Property Stats */}
            <div className="flex flex-wrap gap-6 sm:gap-8 mb-6 pb-6 border-b border-gray-200">
              {content.stats.map((stat, index) => (
                <div key={stat.label} className={`flex min-w-[80px] flex-col items-center ${index > 0 ? 'border-l-2 border-gray-300 pl-6 sm:pl-8' : ''}`}>
                  <div className="mb-1 flex items-center gap-2 text-lg font-semibold text-gray-800">
                    <span>{stat.value}</span>
                    <span className="text-xl text-orange-500">{statIcons[index % statIcons.length]}</span>
                  </div>
                  <p className="text-xs text-gray-600 sm:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Small Images Gallery */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {content.gallery.map((image, index) => (
                <div key={image} className="aspect-[4/3] overflow-hidden rounded-lg shadow-md">
                  <img src={image} alt={`Property view ${index + 1}`} className="h-full w-full object-cover transition-transform duration-300 hover:scale-110" />
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <div className="w-full max-w-md lg:max-w-lg">
              <img
                src={content.mainImage}
                alt="Modern property"
                className="w-full h-auto object-contain rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}
