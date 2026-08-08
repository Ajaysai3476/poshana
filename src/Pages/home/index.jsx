import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import HeroSection from './HeroSection';
import CategoriesSection from './CategoriesSection';

const Home = () => {
  return (
    <div className="w-full min-h-screen flex flex-col font-sans bg-[#fcfbf9]">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <CategoriesSection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
