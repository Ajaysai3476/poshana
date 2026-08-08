import React, { useEffect } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import aboutCommunityImg from '../../assets/images/about_community.jpg';
import { PiLeaf, PiPlant, PiBowlFood, PiPackage } from 'react-icons/pi';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow py-16 px-6 md:px-8 max-w-[1200px] mx-auto w-full">
        {/* 1. Hero Title & Subtitle */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-[#1a1715] text-[32px] md:text-[40px] font-bold tracking-tight mb-4 leading-tight">
            Crafted with Heritage, Nourished by Nature.
          </h1>
          <p className="text-[#6b625d] text-[15px] leading-relaxed">
            Poshana is more than just a brand; it's a journey back to the roots of authentic Indian nutrition.
          </p>
        </div>

        {/* 2. Our Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
          <div className="lg:col-span-5 flex flex-col">
            <span className="bg-[#e6f3f0] text-[#2F5D50] text-[11px] font-bold tracking-wider px-3 py-1 rounded-full uppercase self-start mb-4">
              Our Story
            </span>
            <h2 className="text-[#1a1715] text-[26px] md:text-[30px] font-bold tracking-tight mb-6">
              Returning to Roots
            </h2>
            <p className="text-[#6b625d] text-[14px] md:text-[15px] leading-relaxed mb-4">
              Poshana began with a simple yet profound mission: to bring back the time-honored recipes of our ancestors—rich laddus, flavorful podis, and wholesome snacks—into modern homes.
            </p>
            <p className="text-[#6b625d] text-[14px] md:text-[15px] leading-relaxed">
              We believe in 100% natural ingredients, zero preservatives, and traditional hand-crafted methods. Every bite is a testament to the purity and care of generations past, crafted for today's mindful lifestyle.
            </p>
          </div>
          
          <div className="lg:col-span-7 rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-[#e6e2db]/40">
            <img 
              src={aboutCommunityImg} 
              alt="Handcrafting laddus traditionally" 
              className="w-full h-auto object-cover max-h-[480px]"
            />
          </div>
        </div>

        {/* 3. Vision Section */}
        <div className="bg-[#FDF4F0] rounded-2xl p-8 md:p-12 text-center mb-24 border border-[#F6E2DA]/40">
          <div className="w-10 h-10 bg-[#e6f3f0] text-[#2F5D50] rounded-full flex items-center justify-center mx-auto mb-4">
            <PiLeaf size={20} />
          </div>
          <h2 className="text-[#1a1715] text-[20px] font-semibold mb-3">
            Nourishing the World
          </h2>
          <p className="text-[#6b625d] text-[14px] md:text-[15px] leading-relaxed max-w-2xl mx-auto">
            Our vision is to share the wisdom of Indian superfoods globally, empowering healthier lifestyles while actively supporting local farmers and championing sustainable agricultural practices.
          </p>
        </div>

        {/* 4. The Poshana Promise Section */}
        <div className="text-center mb-16">
          <h2 className="text-[#1a1715] text-[28px] font-bold tracking-tight mb-2">
            The Poshana Promise
          </h2>
          <p className="text-[#6b625d] text-[14px]">
            Uncompromising quality in every small batch.
          </p>
        </div>

        {/* Promise Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl border border-[#e6e2db]/50 p-8 flex flex-col items-center text-center shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-md transition-all duration-300">
            <div className="w-12 h-12 bg-[#FDF4F0] text-[#ae4424] rounded-full flex items-center justify-center mb-6">
              <PiPlant size={24} />
            </div>
            <h3 className="text-[#1a1715] font-semibold text-[16px] mb-2">
              100% Natural
            </h3>
            <p className="text-[#6b625d] text-[13px] leading-relaxed">
              Sourced directly from nature. No artificial flavors, colors, or preservatives ever.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl border border-[#e6e2db]/50 p-8 flex flex-col items-center text-center shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-md transition-all duration-300">
            <div className="w-12 h-12 bg-[#FDF4F0] text-[#ae4424] rounded-full flex items-center justify-center mb-6">
              <PiBowlFood size={24} />
            </div>
            <h3 className="text-[#1a1715] font-semibold text-[16px] mb-2">
              Hand-Pounded
            </h3>
            <p className="text-[#6b625d] text-[13px] leading-relaxed">
              Traditional stone-grinding and hand-pounding methods to retain essential nutrients and authentic flavor profiles.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl border border-[#e6e2db]/50 p-8 flex flex-col items-center text-center shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-md transition-all duration-300">
            <div className="w-12 h-12 bg-[#FDF4F0] text-[#ae4424] rounded-full flex items-center justify-center mb-6">
              <PiPackage size={24} />
            </div>
            <h3 className="text-[#1a1715] font-semibold text-[16px] mb-2">
              Small-Batch
            </h3>
            <p className="text-[#6b625d] text-[13px] leading-relaxed">
              Crafted in limited quantities to ensure maximum freshness and meticulous attention to detail.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
