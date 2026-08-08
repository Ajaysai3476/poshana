import React, { useEffect } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Cardsection from './Cardsection';
import sweetsHeroBg from '../../assets/images/sweets.png';

const Sweets = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow">
        {/* 1. Hero Band */}
        <div 
          className="w-full relative bg-cover bg-center py-20 md:py-24 px-8 flex items-center justify-center border-b border-[#FAF3EA]"
          style={{ backgroundImage: `url(${sweetsHeroBg})` }}
        >
          {/* Soft washed-out cream overlay (80% opacity) */}
          <div className="absolute inset-0 bg-[#FAF6F0]/80 backdrop-blur-[2px]"></div>
          
          <div className="max-w-[600px] w-full text-center relative z-10">
            <h1 className="text-[#1a1715] text-[18px] md:text-[20px] font-bold tracking-wider uppercase mb-4">
              Traditional Sweets, Premium Quality
            </h1>
            <p className="text-[#6b625d] text-[14px] md:text-[15px] leading-relaxed font-normal">
              Discover the authentic taste of Poshana's handcrafted laddus and sweets, made with pure ingredients and traditional recipes.
            </p>
          </div>
        </div>

        {/* 2. Product Grid Section */}
        <Cardsection />
      </main>

      <Footer />
    </div>
  );
};

export default Sweets;
