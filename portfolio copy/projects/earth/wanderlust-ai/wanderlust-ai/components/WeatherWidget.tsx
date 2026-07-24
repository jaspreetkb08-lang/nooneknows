import React from 'react';
import { WeatherDay } from '../types';
import { Icons, WeatherIcon } from './Icons';

interface WeatherWidgetProps {
  current: WeatherDay;
  forecast: WeatherDay[];
  themeColor: string;
}

const WeatherWidget: React.FC<WeatherWidgetProps> = ({ current, forecast, themeColor }) => {
  return (
    <div className="bg-gray-800/40 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-white/10 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <Icons.Sun size={100} className="text-white" />
      </div>

      <div className="relative z-10">
        <h3 className="text-xl font-serif font-bold text-white mb-4 flex items-center gap-2">
          <Icons.CloudSun className="text-gray-300" />
          Weather Forecast
        </h3>

        {/* Current Weather */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-5xl font-bold text-white">{current.temp}°</p>
            <p className="text-lg text-gray-300 capitalize">{current.condition}</p>
            <p className="text-sm text-gray-500 mt-1">{current.date}</p>
          </div>
          <div className="transform scale-150 p-4">
            <WeatherIcon type={current.icon} className="w-16 h-16" />
          </div>
        </div>

        {/* Weekly Forecast */}
        <div className="space-y-3">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Next 7 Days</p>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {forecast.map((day, idx) => (
              <div key={idx} className="flex flex-col items-center p-2 rounded-xl bg-gray-700/30 hover:bg-gray-700/50 transition-colors border border-white/5">
                <span className="text-xs text-gray-400 font-medium mb-1">{day.dayName.slice(0, 3)}</span>
                <WeatherIcon type={day.icon} className="w-6 h-6 mb-1" />
                <span className="text-sm font-bold text-white">{day.temp}°</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;