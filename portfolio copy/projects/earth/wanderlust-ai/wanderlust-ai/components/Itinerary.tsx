import React, { useState } from 'react';
import { DayItinerary } from '../types';
import { Icons } from './Icons';

interface ItineraryProps {
  itinerary: DayItinerary[];
  themeColor: string;
}

const Itinerary: React.FC<ItineraryProps> = ({ itinerary, themeColor }) => {
  const [selectedDay, setSelectedDay] = useState(0);

  if (!itinerary || itinerary.length === 0) {
    return (
      <div className="bg-gray-800/40 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-white/10 flex items-center justify-center min-h-[300px]">
        <div className="text-center text-gray-400">
           <Icons.Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
           <p>No itinerary available for this trip.</p>
        </div>
      </div>
    );
  }

  // Safety check for index out of bounds
  const currentDay = itinerary[selectedDay] || itinerary[0];

  return (
    <div className="bg-gray-800/40 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-white/10 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-serif font-bold text-white flex items-center gap-2">
          <Icons.Clock className="text-gray-300" />
          {itinerary.length > 1 ? `Itinerary: Day ${currentDay.day}` : 'Itinerary'}
        </h3>
      </div>

      {/* Day Selector */}
      {itinerary.length > 1 && (
        <div className="flex overflow-x-auto gap-2 mb-6 scrollbar-hide pb-2">
          {itinerary.map((day, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedDay(idx)}
              className={`
                px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap
                ${selectedDay === idx 
                  ? 'bg-white text-gray-900 shadow-lg scale-105' 
                  : 'bg-gray-700/50 text-gray-400 hover:bg-gray-700 hover:text-white'}
              `}
            >
              Day {day.day}
            </button>
          ))}
        </div>
      )}

      {/* Daily Theme */}
      <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/5">
        <span className="text-xs uppercase tracking-wider text-gray-400 font-bold">Today's Focus</span>
        <h4 className="text-lg font-bold text-white mt-1">{currentDay.theme}</h4>
      </div>

      {/* Timeline */}
      <div className="relative pl-4 border-l-2 border-gray-700 space-y-8 flex-grow">
        {currentDay.schedule.map((item, idx) => (
          <div key={idx} className="relative animate-fade-in" style={{ animationDelay: `${idx * 100}ms` }}>
            <div 
              className="absolute -left-[21px] top-1 w-4 h-4 rounded-full border-2 border-gray-900 shadow-sm transition-transform hover:scale-125"
              style={{ backgroundColor: themeColor }}
            />
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
              <span className="text-sm font-mono font-bold text-gray-500 w-16">{item.time}</span>
              <div className="flex-1">
                <h4 className="font-bold text-white text-lg leading-tight">{item.activity}</h4>
                {item.location && (
                  <div className="flex items-center text-gray-400 text-sm mt-2 bg-gray-900/50 w-fit px-2 py-1 rounded-md border border-white/5">
                    <Icons.MapPin className="w-3 h-3 mr-1.5 text-blue-400" />
                    {item.location}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Itinerary;