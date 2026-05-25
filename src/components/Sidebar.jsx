import React from 'react';
import { Home, User, Bell, Search, ShoppingBag, Heart, LogOut } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="w-20 h-full bg-white flex flex-col items-center py-8 gap-10 rounded-r-3xl shadow-lg">
      <div className="w-12 h-12 bg-brand-orange rounded-full flex items-center justify-center text-white font-bold text-xl mb-4">
        <span className="text-black">🍴</span>
      </div>

      <div className="flex flex-col gap-8 flex-1">
        <div className="p-3 bg-brand-dark rounded-xl text-white cursor-pointer shadow-md">
          <Home size={24} />
        </div>
        <div className="p-3 text-gray-400 hover:text-brand-dark cursor-pointer transition-colors">
          <User size={24} />
        </div>
        <div className="p-3 text-gray-400 hover:text-brand-dark cursor-pointer transition-colors relative">
          <Bell size={24} />
          <div className="absolute top-3 right-3 w-2 h-2 bg-brand-orange rounded-full border-2 border-white"></div>
        </div>
        <div className="p-3 text-gray-400 hover:text-brand-dark cursor-pointer transition-colors">
          <Search size={24} />
        </div>
        <div className="p-3 text-gray-400 hover:text-brand-dark cursor-pointer transition-colors">
          <ShoppingBag size={24} />
        </div>
        <div className="p-3 text-gray-400 hover:text-brand-dark cursor-pointer transition-colors">
          <Heart size={24} />
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-6 items-center">
        <div className="p-3 text-gray-400 hover:text-brand-dark cursor-pointer transition-colors">
          <LogOut size={24} />
        </div>
        <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" alt="User" />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
