import React from 'react';
import { MoreVertical } from 'lucide-react';

const RecentOrders = () => {
  const orders = [
    {
      id: 1,
      name: 'Miso Glazed Salmon',
      price: '$32.00',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=50&h=50&fit=crop',
    },
    {
      id: 2,
      name: 'Burrata Salad',
      price: '$18.00',
      image: 'https://images.unsplash.com/photo-1608039858788-5878fe94726b?w=50&h=50&fit=crop',
    },
  ];

  return (
    <div className="flex flex-col gap-6 mt-10">
      <div className="flex items-center gap-2">
        <div className="w-6 h-1 bg-brand-orange rounded-full"></div>
        <h2 className="font-bold text-lg text-gray-800">Recent Orders</h2>
      </div>

      <div className="flex flex-col gap-4">
        {orders.map((order) => (
          <div key={order.id} className="flex items-center gap-4 group">
            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 shadow-sm border border-gray-100">
              <img src={order.image} alt={order.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-800 truncate">{order.name}</h3>
              <p className="text-xs text-gray-400 font-medium">{order.price}</p>
            </div>
            <button className="p-1 text-gray-300 hover:text-gray-600 transition-colors">
              <MoreVertical size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-2">
        <div className="w-8 h-1.5 bg-brand-orange rounded-full"></div>
        <div className="w-4 h-1.5 bg-gray-200 rounded-full"></div>
      </div>
    </div>
  );
};

export default RecentOrders;
