import React from 'react';
import StatCard from './StatCard';
import vector1 from '../assets/vector1.png';
import vector2 from '../assets/vector2.png';

const Banner = ({ inProgressCount, resolvedCount }) => {
  const stats = [
    { id: 1, title: 'In-Progress', count: inProgressCount, gradient: 'from-indigo-600 to-purple-500', asset: vector1 },
    { id: 2, title: 'Resolved', count: resolvedCount, gradient: 'from-emerald-400 to-teal-600', asset: vector1 }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
        {stats.map((item) => (
          <StatCard 
            key={item.id} 
            title={item.title} 
            count={item.count} 
            gradientClass={item.gradient}
            asset={item.asset}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;
