import { useState, useEffect } from 'react';
import { CiCalendarDate } from "react-icons/ci";
import { MdOutlineKeyboardArrowLeft, MdChevronRight } from "react-icons/md";
import { FaUserTie } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useSiteData } from "./SiteDataContext";
import { defaultLatestNews } from "../data/latestNews";

export default function Latest() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const { getSection, properties } = useSiteData();
  const content = getSection('latest-news', {
    title: 'Latest News Feeds',
    items: defaultLatestNews,
  });
  const data = content.items;

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlay || data.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % data.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoPlay, data.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % data.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + data.length) % data.length);
  };

  if (content.enabled === false || data.length === 0) return null;

  return (
    <div className="w-full bg-white py-12">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-10">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
          {content.title}
        </h2>

        {/* The animated accent line */}
        <div className="h-[2px] mt-4 bg-gradient-to-r from-orange-500 to-transparent w-32"></div>
      </div>

      {/* Slider Section */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-8">
        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-0 sm:-left-4 top-1/2 -translate-y-1/2 z-20 bg-white hover:bg-orange-500 hover:text-white transition-all duration-300 rounded-full p-2 shadow-lg"
          aria-label="Previous slide"
        >
          <MdOutlineKeyboardArrowLeft className="text-3xl sm:text-4xl" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-0 sm:-right-4 top-1/2 -translate-y-1/2 z-20 bg-white hover:bg-orange-500 hover:text-white transition-all duration-300 rounded-full p-2 shadow-lg"
          aria-label="Next slide"
        >
          <MdChevronRight className="text-3xl sm:text-4xl" />
        </button>

        {/* Cards Container */}
        <div className="overflow-hidden">
          {/* Mobile View - Single Card with Smooth Transition */}
          <div className="block lg:hidden">
            <div className="relative w-full">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {data.map((item, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-2">
                    <NewsCard
                      data={item}
                      property={properties.length ? properties[index % properties.length] : null}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop View - Three Cards with Smooth Transition */}
          <div className="hidden lg:block">
            <div className="relative w-full overflow-hidden">
              <div 
                className="flex transition-transform duration-700 ease-in-out"
                style={{ 
                  transform: `translateX(-${currentIndex * (100 / 3)}%)`,
                }}
              >
                {[...data, ...data].map((item, index) => (
                  <div key={index} className="w-1/3 flex-shrink-0 px-3">
                    <NewsCard
                      data={item}
                      property={properties.length ? properties[(index % data.length) % properties.length] : null}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {data.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? "w-8 bg-orange-500" : "w-2 bg-gray-300"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Auto-play toggle */}
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            className="text-sm text-gray-600 hover:text-orange-500 transition-colors"
          >
            {/* {isAutoPlay ? "⏸ Pause Auto-play" : "▶ Start Auto-play"} */}
          </button>
        </div>
      </div>
    </div>
  );
}

function NewsCard({ data, property }) {
  return (
    <Link
      to={property ? `/properties/${property.id}` : "/properties"}
      aria-label={`View property details for ${property?.address || data.title}`}
      className="block w-full overflow-hidden rounded-lg bg-white shadow-lg transition-shadow duration-300 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
    >
      {/* Image Container */}
      <div className="h-64 w-full overflow-hidden">
        <img
          src={data.image}
          alt={data.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>

      {/* Content Container */}
      <div className="p-6">
        {/* Meta Info */}
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-2 hover:text-red-600 transition-colors cursor-pointer">
            <FaUserTie className="text-red-500" />
            <span className="font-semibold">Admin</span>
          </div>
          <span className="font-semibold hover:text-red-600 transition-colors cursor-pointer">
            {data.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg sm:text-xl font-bold mb-4 hover:text-red-600 transition-colors cursor-pointer line-clamp-2">
          {data.title}
        </h3>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <CiCalendarDate className="text-lg" />
            <span>{data.date}</span>
          </div>
          <span className="text-sm font-bold text-red-600 transition-colors">
            READ MORE
          </span>
        </div>
      </div>
    </Link>
  );
}