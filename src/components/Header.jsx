import React, { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import { PiList, PiX } from 'react-icons/pi';
import { getWhatsAppLink } from '../config';

const Header = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Sweets", path: "/sweets" },
    { label: "Powders", path: "/powders" },
    { label: "Snacks", path: "/snacks" },
    { label: "Peanut Butter", path: "/peanut-butter" },
    { label: "About", path: "/about" }
  ];

  return (
    <header className="w-full bg-[#fcfbf9]/95 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between px-6 md:px-8 py-4 border-b border-[#f0ebe1]">
      {/* Logo */}
      <div className="flex-shrink-0">
        <Link to="/" className="text-[#ae4424] text-[22px] font-semibold tracking-wide font-sans hover:opacity-90 transition-opacity">
          POSHANA
        </Link>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center space-x-10">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <div key={link.path} className="flex flex-col items-center">
              <Link 
                to={link.path} 
                className={`${
                  isActive ? 'text-[#ae4424]' : 'text-[#6b625d] hover:text-[#ae4424]'
                } font-medium text-[15px] pb-1 transition-colors duration-200`}
              >
                {link.label}
              </Link>
              {isActive ? (
                <div className="w-full h-[2px] bg-[#ae4424] rounded-full"></div>
              ) : (
                <div className="w-full h-[2px] bg-transparent"></div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Desktop CTA Button */}
      <div className="flex-shrink-0 hidden lg:block">
        <a 
          href={getWhatsAppLink("Hi, can I get the entire products and prices of products")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 px-4 py-2 bg-white border border-[#e6e2db] rounded-lg shadow-sm hover:shadow hover:bg-gray-50 transition-all duration-200"
        >
          <FaWhatsapp size={18} className="text-[#25D366]" />
          <span className="text-[#363230] font-medium text-[14px]">
            Order on WhatsApp
          </span>
        </a>
      </div>

      {/* Mobile Hamburger Button */}
      <button 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden text-[#363230] p-2 hover:bg-[#f0ebe1] rounded-lg transition-colors focus:outline-none"
        aria-label="Toggle Menu"
      >
        {isMobileMenuOpen ? <PiX size={24} /> : <PiList size={24} />}
      </button>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-[68px] left-0 w-full bg-[#fcfbf9]/98 backdrop-blur-md border-b border-[#f0ebe1] shadow-lg flex flex-col py-6 px-6 lg:hidden z-50">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-[16px] font-medium py-2 border-b border-[#f0ebe1]/40 transition-colors ${
                    isActive ? 'text-[#ae4424]' : 'text-[#6b625d]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            
            <a 
              href={getWhatsAppLink("Hi, can I get the entire products and prices of products")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full mt-4 py-3 bg-[#25D366] text-white rounded-xl shadow-sm hover:bg-[#20ba59] transition-all duration-200"
            >
              <FaWhatsapp size={20} />
              <span className="font-semibold text-[15px]">
                Order on WhatsApp
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
