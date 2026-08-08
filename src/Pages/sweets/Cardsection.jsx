import React from 'react';
import { getWhatsAppLink } from '../../config';
import ragiImg from '../../assets/images/ragi_laddu.png';
import dryfruitImg from '../../assets/images/dryfruit_laddu.png';
import foxtailImg from '../../assets/images/foxtail_laddu.png';
import sunnadaluImg from '../../assets/images/sunnadalu.png';
import sattuImg from '../../assets/images/sattu_laddu.png';

const sweetsData = [
  {
    id: 1,
    title: "Ragi Laddu",
    description: "Nutritious and delicious, made with pure finger millet.",
    image: ragiImg,
    badge: "New Arrival"
  },
  {
    id: 2,
    title: "Foxtail Millet Laddu",
    description: "Healthy Korra laddus for guilt-free snacking.",
    image: foxtailImg
  },
  {
    id: 3,
    title: "Dry Fruit Laddu",
    description: "Premium mix of nuts and dates, naturally sweet.",
    image: dryfruitImg,
    badge: "Best Seller"
  },
  {
    id: 4,
    title: "Sunnundalu",
    description: "Classic Andhra style roasted urad dal sweet.",
    image: sunnadaluImg
  },
  {
    id: 5,
    title: "Sattu Laddu",
    description: "Protein-rich roasted gram flour laddu.",
    image: sattuImg
  }
];

const ProductCard = ({ item }) => {
  const badgeColors = {
    "New Arrival": "bg-[#2F5D50] text-white",
    "Best Seller": "bg-[#B5551A] text-white"
  };

  const whatsappLink = getWhatsAppLink(`Hi, I would like to order: ${item.title} - ${item.description}`);

  return (
    <div className="bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col justify-between h-full group hover:shadow-md transition-all duration-300">
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-50">
        <img 
          src={item.image} 
          alt={item.title} 
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" 
        />
        {item.badge && (
          <span 
            className={`absolute top-3 left-3 ${badgeColors[item.badge] || 'bg-[#2F5D50] text-white'} text-[11px] font-bold tracking-wider px-2.5 py-1 rounded uppercase z-10 shadow-sm`}
          >
            {item.badge}
          </span>
        )}
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div className="mb-6">
          <h3 className="text-[#1a1715] font-semibold text-[18px] mb-2 group-hover:text-[#2F5D50] transition-colors">
            {item.title}
          </h3>
          <p className="text-[#6b625d] text-[14px] leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* CTA Button */}
        <div className="mt-auto">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${item.title} on WhatsApp`}
            className="w-full py-2.5 border border-[#2F5D50] text-[#2F5D50] hover:bg-[#2F5D50] hover:text-white transition-all duration-300 rounded-full flex items-center justify-center font-medium text-[14px] text-center focus:outline-none focus:ring-2 focus:ring-[#2F5D50] focus:ring-offset-2"
          >
            Order on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

const Cardsection = () => {
  if (!sweetsData || sweetsData.length === 0) {
    return (
      <div className="w-full text-center py-20 px-4">
        <p className="text-[#6b625d] text-lg font-medium">
          No products available right now. Please check back later!
        </p>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#FAF6F0] py-20 px-6 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sweetsData.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cardsection;
