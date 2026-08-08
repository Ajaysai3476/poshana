import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import heroImg from '../../assets/images/hero.png';

const HeroSection = () => {
  return (
    <section className="relative w-full h-[600px] lg:h-[700px] flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-white/40 z-10 backdrop-blur-[2px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-4 max-w-4xl mx-auto mt-[-50px]">
        <div className="bg-white/80 backdrop-blur-md rounded-full px-4 py-1.5 mb-6">
          <span className="text-[#363230] text-[11px] font-bold tracking-widest uppercase">
            100% Natural Ingredients
          </span>
        </div>
        
        <h1 className="text-[#3e3531] text-5xl md:text-6xl lg:text-[64px] font-['Dancing_Script'] font-semibold leading-[1.2] tracking-normal mb-6">
          <span className="text-[#ae4424]">Traditional Goodness</span> for<br className="hidden md:block" /> Modern Living
        </h1>
        
        <p className="text-[#363230] font-['Outfit'] font-light text-[16px] md:text-[18px] leading-[1.6] max-w-2xl mb-10">
          Experience the authentic taste of home with our handcrafted laddus, traditional<br className="hidden md:block" />
          podis, and wholesome snacks. Made with love, zero preservatives, and the<br className="hidden md:block" />
          finest ingredients.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button className="bg-[#ff7a59] text-white font-semibold text-[15px] px-8 py-3.5 rounded-lg shadow-[0_4px_14px_0_rgba(255,122,89,0.39)] hover:bg-[#ff6a45] hover:shadow-[0_6px_20px_rgba(255,122,89,0.23)] transition-all duration-200">
            Shop Now
          </button>
          
          <button className="bg-white text-[#363230] font-medium text-[15px] px-8 py-3.5 rounded-lg shadow-sm hover:shadow hover:bg-gray-50 border border-[#e6e2db] transition-all duration-200 flex items-center gap-2.5">
            <FaWhatsapp size={20} className="text-[#25D366]" />
            Order on WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
