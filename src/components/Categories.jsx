import React from 'react';
import { Pizza, Utensils, Coffee, Cake, Salad, Beef } from 'lucide-react';

const Categories = () => {
  const categories = [
    { name: 'Italian', icon: <Pizza size={14} />, active: false },
    { name: 'French', icon: <Utensils size={14} />, active: false },
    { name: 'Japanese', icon: <Utensils size={14} />, active: true },
    { name: 'Mexican', icon: <Utensils size={14} />, active: false },
    { name: 'Vegan', icon: <Salad size={14} />, active: false },
    { name: 'Steakhouse', icon: <Beef size={14} />, active: false },
    { name: 'Café', icon: <Coffee size={14} />, active: false },
    { name: 'Dessert', icon: <Cake size={14} />, active: false },
  ];

  return (
    <div className="bg-brand-orange rounded-[40px] p-10 flex flex-col gap-6 h-full shadow-lg">
      <h2 className="font-bold text-lg text-black">Explore Categories</h2>

      <div className="flex flex-wrap gap-3">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 transition-all cursor-pointer ${
              cat.active
              ? 'bg-black text-white border-black shadow-md scale-105'
              : 'border-black/10 text-black/60 hover:border-black/30 hover:text-black'
            }`}
          >
            {cat.icon}
            <span className="text-xs font-bold">{cat.name}</span>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-auto">
        <div className="w-4 h-1.5 bg-black/20 rounded-full"></div>
        <div className="w-8 h-1.5 bg-black rounded-full"></div>
        <div className="w-4 h-1.5 bg-black/20 rounded-full"></div>
        <div className="w-4 h-1.5 bg-black/20 rounded-full"></div>
        <div className="w-4 h-1.5 bg-black/20 rounded-full"></div>
      </div>
    </div>
  );
};

export default Categories;
