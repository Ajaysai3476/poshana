import React from 'react';
import { Link } from 'react-router-dom';
import { PiArrowUpRightBold } from 'react-icons/pi';
import { TbCherry } from 'react-icons/tb';

import sweetsImg from '../../assets/images/sweets.png';
import podiImg from '../../assets/images/podi.png';
import snacksImg from '../../assets/images/murukku_boondi.png';
import peanutButterImg from '../../assets/images/peanut_butter.png';

const CategoriesSection = () => {
  return (
    <section className="w-full bg-[#fcfbf9] py-20 px-4 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-[#1a1715] text-[32px] md:text-[36px] font-semibold tracking-tight mb-4">
            Explore Our Range
          </h2>
          <p className="text-[#6b625d] text-[15px] max-w-md mx-auto leading-relaxed">
            Discover our carefully curated selection of traditional Indian delicacies,
            perfected for your modern lifestyle.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Card 1: Handcrafted Sweets (Wide) */}
          <Link to="/sweets" className="lg:col-span-8 relative block group overflow-hidden rounded-2xl h-[300px] shadow-sm cursor-pointer transition-all duration-300 hover:shadow-md">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${sweetsImg})` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 p-8 w-full flex flex-col justify-end">
              <h3 className="text-white text-2xl font-semibold mb-2 tracking-tight">Handcrafted Sweets</h3>
              <p className="text-white/90 text-[14px] leading-relaxed max-w-[85%] mb-4">
                Authentic laddus made with premium nuts, millets, and jaggery. No refined sugar.
              </p>
              <div className="self-start px-3 py-1 rounded-full border border-white/30 bg-white/10 backdrop-blur-md">
                <span className="text-white text-[11px] font-medium tracking-wide">Refined Sugar Free</span>
              </div>
            </div>
          </Link>

          {/* Card 2: Traditional Podis (Narrow with BG) */}
          <Link to="/powders" className="lg:col-span-4 relative block group overflow-hidden rounded-2xl h-[300px] shadow-sm cursor-pointer transition-all duration-300 hover:shadow-md">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${podiImg})` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            
            <div className="absolute top-6 right-6 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-[#ae4424] shadow-sm transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 z-10">
              <PiArrowUpRightBold size={18} />
            </div>

            <div className="absolute bottom-0 left-0 p-8 w-full flex flex-col justify-end">
              <h3 className="text-white text-[22px] font-semibold mb-2 tracking-tight">Traditional Podis</h3>
              <p className="text-white/95 text-[14px] leading-relaxed">
                Spicy, aromatic, and deeply comforting authentic spice blends.
              </p>
            </div>
          </Link>
          
          {/* Card 3: Wholesome Snacks (Narrow) */}
          <Link to="/snacks" className="lg:col-span-5 relative block group overflow-hidden rounded-2xl h-[300px] shadow-sm cursor-pointer transition-all duration-300 hover:shadow-md">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${snacksImg})` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 p-8 w-full flex flex-col justify-end">
              <h3 className="text-white text-[22px] font-semibold mb-2 tracking-tight">Wholesome Snacks</h3>
              <p className="text-white/90 text-[14px] leading-relaxed mb-4">
                Crunchy, savory treats perfect for your evening tea.
              </p>
            </div>
          </Link>

          {/* Card 4: Artisanal Peanut Butter (Wide with BG) */}
          <Link to="/peanut-butter" className="lg:col-span-7 relative block group overflow-hidden rounded-2xl h-[300px] shadow-sm cursor-pointer transition-all duration-300 hover:shadow-md">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${peanutButterImg})` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            
            <div className="absolute top-6 left-6 px-3 py-1 rounded-full border border-white/30 bg-white/10 backdrop-blur-md z-10">
              <span className="text-white text-[11px] font-medium tracking-wide">New Arrival</span>
            </div>
            <div className="absolute top-6 right-6 text-white/80 z-10">
              <TbCherry size={28} />
            </div>

            <div className="absolute bottom-0 left-0 p-8 w-full flex flex-col justify-end">
              <h3 className="text-white text-[22px] font-semibold mb-2 tracking-tight">Artisanal Peanut Butter</h3>
              <p className="text-white/95 text-[14px] leading-relaxed max-w-[90%]">
                100% roasted peanuts. Nothing else. Pure creamy goodness.
              </p>
            </div>
          </Link>

        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
