import React from 'react';
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { useSiteData } from "./SiteDataContext";

function NavTop() {
  const { getSection } = useSiteData();
  const navigation = getSection('navigation', {
    contactEmail: 'info@quarter.com',
    contactLocation: '15/A, Nest Tower, NYC',
  });
  if (navigation.enabled === false) return null;

  return (
    <div className='w-full h-auto sm:h-10 bg-sky-950 flex flex-col sm:flex-row justify-between items-center px-4 sm:px-6 py-2 sm:py-0'>
      {/* Left Section - Contact Info */}
      <div className='flex flex-row items-center gap-4 sm:gap-6 cursor-pointer'>
        <div className='flex items-center gap-2'>
          <p className='text-orange-500 text-base'><MdEmail /></p>
          <p className='text-white hover:text-orange-500 transition-colors font-sans text-xs sm:text-sm'>
            {navigation.contactEmail}
          </p>
        </div>
        <div className='flex items-center gap-2'>
          <p className='text-orange-500 text-sm'><FaLocationDot /></p>
          <p className='text-white hover:text-orange-500 transition-colors font-sans text-xs sm:text-sm'>
            {navigation.contactLocation}
          </p>
        </div>
      </div>
    </div>
  );
}

export default NavTop;