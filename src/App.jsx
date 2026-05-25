import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SpecialItems from './components/SpecialItems';
import RecentOrders from './components/RecentOrders';
import Hero from './components/Hero';
import Categories from './components/Categories';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-[1400px] aspect-[16/10] bg-white rounded-[50px] shadow-2xl flex overflow-hidden border-[12px] border-white/50">

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col p-10 gap-10 overflow-y-auto">
          <Header />

          <div className="grid grid-cols-12 gap-8 flex-1">
            {/* Left Column */}
            <div className="col-span-3">
              <SpecialItems />
              <RecentOrders />
            </div>

            {/* Right Column */}
            <div className="col-span-9 flex flex-col gap-8">
              <Hero />
              <div className="flex-1">
                <Categories />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar on the right to match design */}
        <Sidebar />
      </div>
    </div>
  );
}

export default App;
