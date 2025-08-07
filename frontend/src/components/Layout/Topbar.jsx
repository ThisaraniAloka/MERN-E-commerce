import React from 'react';
import { TbBrandMeta } from "react-icons/tb";
import { IoLogoInstagram } from "react-icons/io";
import { RiTwitterXLine } from "react-icons/ri";

const Topbar = () => {
  return (
    <div className="bg-rabbit-pink text-white">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center py-2 px-4">
        
        {/* Left: Social Icons */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#" className="hover:text-gray-300">
            <TbBrandMeta className="text-white w-5 h-5" />
          </a>
          <a href="#" className="hover:text-gray-300">
            <IoLogoInstagram className="text-white w-5 h-5" />
          </a>
          <a href="#" className="hover:text-gray-300">
            <RiTwitterXLine className="text-white w-5 h-5" />
          </a>
        </div>

        {/* Middle: Shipping Text */}
        <div className="text-sm font-medium text-white text-center flex-grow">
          We Ship Worldwide - Fast and reliable shipping!
        </div>

        {/* Right: Phone Number */}
        <div className='text-sm hidden md:block'>
          <a
            href="tel:+94716890854"
            className="text-white hover:text-gray-300 text-sm font-medium"
          >
            +94 716 890 854
          </a>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
