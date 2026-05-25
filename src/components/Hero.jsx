import React from 'react';
import { ChevronRight, Heart, Star, Share2 } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative h-[480px] w-full bg-brand-dark rounded-[40px] overflow-hidden flex flex-col justify-center p-12 text-white">
      {/* Background Decorative Element */}
      <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gray-800 rounded-full flex items-center justify-center border-[20px] border-gray-700/30">
        <div className="w-[350px] h-[350px] rounded-full overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=600&fit=crop"
            alt="Ribeye Steak"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="relative z-10 max-w-sm">
        <h1 className="text-4xl font-black mb-4 leading-tight uppercase tracking-tight">
          Signature <br /> Ribeye Steak
        </h1>
        <p className="text-gray-400 text-sm mb-8 leading-relaxed">
          Experience the finest wagyu beef, aged to perfection and grilled over charcoal for an unforgettable smoky flavor.
        </p>

        <button className="flex items-center gap-2 px-6 py-3 bg-brand-orange text-black font-bold rounded-2xl hover:scale-105 transition-transform">
          ORDER NOW <span>🔔</span>
        </button>
      </div>

      {/* Floating Action Bar */}
      <div className="absolute bottom-8 right-1/4 -translate-x-1/2 bg-gray-800/80 backdrop-blur-md px-6 py-3 rounded-2xl flex items-center gap-8 text-gray-400 shadow-xl border border-gray-700/50">
        <div className="flex items-center gap-2 hover:text-white cursor-pointer transition-colors">
          <Heart size={18} />
          <span className="text-xs font-bold">14k</span>
        </div>
        <div className="flex items-center gap-2 hover:text-white cursor-pointer transition-colors border-x border-gray-700 px-8">
          <Star size={18} />
          <span className="text-xs font-bold">2k</span>
        </div>
        <div className="flex items-center gap-2 hover:text-white cursor-pointer transition-colors">
          <Share2 size={18} />
          <span className="text-xs font-bold">4k</span>
        </div>
      </div>

      {/* Navigation Arrow */}
      <div className="absolute top-1/2 right-4 -translate-y-1/2 w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center text-black shadow-lg cursor-pointer hover:scale-110 transition-transform z-20">
        <ChevronRight size={24} />
      </div>
    </div>
  );
};

export default Hero;
