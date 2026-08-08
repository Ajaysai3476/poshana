import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full bg-[#2a2421] pt-16 pb-2 px-8 md:px-12">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row justify-between gap-16">
        
        {/* Left Section - Brand */}
        <div className="max-w-md">
          <h2 className="text-[#e26943] text-[22px] font-semibold tracking-wide font-sans mb-5">
            POSHANA
          </h2>
          <p className="text-[#bbaea6] text-[15px] leading-[1.6]">
            Bringing the authentic taste of traditional Indian<br className="hidden sm:block" />
            heritage to modern homes, handcrafted with love<br className="hidden sm:block" />
            and nature's finest ingredients.
          </p>
        </div>

        {/* Right Section - Links */}
        <div className="flex flex-wrap sm:flex-nowrap gap-16 lg:gap-[120px]">
          
          {/* Shop Column */}
          <div className="flex flex-col">
            <h3 className="text-[#e8e4dc] text-[13px] font-semibold tracking-wider mb-6">SHOP</h3>
            <div className="flex flex-col gap-4">
              <Link to="/sweets" className="text-[#a8a19d] hover:text-[#e26943] text-[15px] transition-colors duration-200">
                Sweets
              </Link>
              <Link to="/powders" className="text-[#a8a19d] hover:text-[#e26943] text-[15px] transition-colors duration-200">
                Powders
              </Link>
              <Link to="/snacks" className="text-[#a8a19d] hover:text-[#e26943] text-[15px] transition-colors duration-200">
                Snacks
              </Link>
              <Link to="/peanut-butter" className="text-[#a8a19d] hover:text-[#e26943] text-[15px] transition-colors duration-200">
                Peanut Butter
              </Link>
            </div>
          </div>

          {/* Company Column */}
          <div className="flex flex-col">
            <h3 className="text-[#e8e4dc] text-[13px] font-semibold tracking-wider mb-6">COMPANY</h3>
            <div className="flex flex-col gap-4">
              <Link to="/about" className="text-[#a8a19d] hover:text-[#e26943] text-[15px] transition-colors duration-200">
                About
              </Link>
              <a href="#" className="text-[#a8a19d] hover:text-[#e26943] text-[15px] transition-colors duration-200">
                Contact
              </a>
            </div>
          </div>

          {/* Legal Column */}
          <div className="flex flex-col">
            <h3 className="text-[#e8e4dc] text-[13px] font-semibold tracking-wider mb-6">LEGAL</h3>
            <div className="flex flex-col gap-4">
              <a href="#" className="text-[#a8a19d] hover:text-[#e26943] text-[15px] transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-[#a8a19d] hover:text-[#e26943] text-[15px] transition-colors duration-200">
                Terms
              </a>
            </div>
          </div>

        </div>
      </div>
      
      {/* Bottom border shown in the image reference */}
      <div className="max-w-[1400px] mx-auto mt-16 border-t border-[#443a35]"></div>
      
      {/* Copyright text just to add a nice finishing touch */}
      <div className="max-w-[1400px] mx-auto py-6 text-center text-[#867b75] text-[13px]">
        &copy; {new Date().getFullYear()} Poshana. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
