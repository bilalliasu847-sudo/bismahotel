import React from 'react';
import { PlusCircle } from 'lucide-react';

const SpecialItems = () => {
  const specials = [
    {
      id: 1,
      name: 'Truffle Wagyu Burger',
      price: '$28.00',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    },
    {
      id: 2,
      name: 'Seared Scallops',
      price: '$24.00',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop',
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2">
        <div className="w-6 h-1 bg-brand-orange rounded-full"></div>
        <h2 className="font-bold text-lg text-gray-800">Chef's Specials</h2>
      </div>

      <div className="flex flex-col gap-6">
        {specials.map((item) => (
          <div key={item.id} className="relative group overflow-hidden rounded-3xl shadow-md bg-white">
            <img src={item.image} alt={item.name} className="w-full h-40 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4 text-white">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-xs text-gray-200">{item.price}</p>
            </div>
            <button className="absolute bottom-4 right-4 p-1.5 bg-brand-orange rounded-lg shadow-lg text-black hover:scale-110 transition-transform">
              <PlusCircle size={20} />
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-2">
        <div className="w-8 h-1.5 bg-brand-orange rounded-full"></div>
        <div className="w-4 h-1.5 bg-gray-200 rounded-full"></div>
        <div className="w-4 h-1.5 bg-gray-200 rounded-full"></div>
      </div>
    </div>
  );
};

export default SpecialItems;
