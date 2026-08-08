import React, { useEffect } from 'react';
import { getWhatsAppLink } from '../../config';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import podiHeroBg from '../../assets/images/podi.png';
import munagakuImg from '../../assets/images/munagaku_podi.png';
import putnalaImg from '../../assets/images/putnala_podi.png';
import karivepakuImg from '../../assets/images/karivepaku_podi.png';
import palliImg from '../../assets/images/palli_podi.jpg';

const powdersData = [
  {
    id: 1,
    title: "Munagaku Podi",
    description: "Nutritious Moringa leaf spice blend, perfect with hot rice and ghee.",
    image: munagakuImg,
    badge: "Healthy Choice"
  },
  {
    id: 2,
    title: "Karivepaku Podi",
    description: "Aromatic curry leaf powder packed with iron and traditional spices.",
    image: karivepakuImg
  },
  {
    id: 3,
    title: "Putnala Podi",
    description: "Classic roasted gram powder, mild and flavorful.",
    image: putnalaImg
  },
  {
    id: 4,
    title: "Palli Podi",
    description: "Rich and nutty peanut spice powder, ideal for idli, dosa, or rice.",
    image: palliImg,
    badge: "Best Seller"
  }
];

const Powders = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <div
          className="w-full relative bg-cover bg-center py-20 md:py-24 px-8 flex items-center justify-center border-b border-[#FAF3EA]"
          style={{ backgroundImage: `url(${podiHeroBg})` }}
        >
          <div className="absolute inset-0 bg-[#FAF6F0]/80 backdrop-blur-[2px]"></div>
          <div className="max-w-[600px] w-full text-center relative z-10">
            <h1 className="text-[#1a1715] text-[18px] md:text-[20px] font-bold tracking-wider uppercase mb-4">
              Traditional Podis & Powders
            </h1>
            <p className="text-[#6b625d] text-[14px] md:text-[15px] leading-relaxed font-normal">
              Aromatic and flavorful authentic spice blends made from premium ingredients, perfect to elevate your everyday meals.
            </p>
          </div>
        </div>

        <div className="w-full bg-[#FAF6F0] py-20 px-6 md:px-8">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {powdersData.map((item) => {
                const whatsappLink = getWhatsAppLink(`Hi, I would like to order: ${item.title} - ${item.description}`);
                return (
                  <div key={item.id} className="bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col justify-between h-full group hover:shadow-md transition-all duration-300">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-50">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                      {item.badge && (
                        <span className="absolute top-3 left-3 bg-[#2F5D50] text-white text-[11px] font-bold tracking-wider px-2.5 py-1 rounded uppercase z-10 shadow-sm">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div className="mb-6">
                        <h3 className="text-[#1a1715] font-semibold text-[18px] mb-2 group-hover:text-[#2F5D50] transition-colors">{item.title}</h3>
                        <p className="text-[#6b625d] text-[14px] leading-relaxed">{item.description}</p>
                      </div>
                      <div className="mt-auto">
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full py-2.5 border border-[#2F5D50] text-[#2F5D50] hover:bg-[#2F5D50] hover:text-white transition-all duration-300 rounded-full flex items-center justify-center font-medium text-[14px] text-center focus:outline-none">
                          Order on WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Powders;
