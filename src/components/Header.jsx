import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

const Header = () => {
  return (
    <div className="flex items-center gap-4 w-full">
      <div className="relative flex-1 max-w-md">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Search size={20} className="text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full py-3 pl-12 pr-4 bg-white border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-brand-orange text-sm transition-all"
          placeholder="Search any dish..."
        />
      </div>
      <button className="p-3 bg-white rounded-2xl shadow-sm text-gray-400 hover:text-brand-dark transition-colors">
        <SlidersHorizontal size={20} />
      </button>
    </div>
  );
};

export default Header;
