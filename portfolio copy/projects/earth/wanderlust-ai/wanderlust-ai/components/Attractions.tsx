import React from 'react';
import { Attraction } from '../types';
import { Icons } from './Icons';

interface AttractionsProps {
  attractions: Attraction[];
  themeColor: string;
}

const Attractions: React.FC<AttractionsProps> = ({ attractions, themeColor }) => {
  return (
    <div className="bg-gray-800/40 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-white/10 h-full">
      <h3 className="text-xl font-serif font-bold text-white mb-6 flex items-center gap-2">
        <Icons.Camera className="text-gray-300" />
        Top 5 Local Attractions
      </h3>
      <div className="space-y-4">
        {attractions.map((place, idx) => (
          <div 
            key={idx} 
            className="group relative flex items-start p-3 rounded-2xl hover:bg-white/5 transition-all duration-300 cursor-default border border-transparent hover:border-white/5"
          >
            <div 
              className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shadow-md mr-4 group-hover:scale-110 transition-transform"
              style={{ backgroundColor: themeColor }}
            >
              {idx + 1}
            </div>
            <div className="flex-grow">
              <h4 className="font-bold text-gray-100 group-hover:text-white">{place.name}</h4>
              <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-gray-700/50 text-gray-300 mb-1 border border-white/5">
                {place.type}
              </span>
              <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300">{place.benefit}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Attractions;