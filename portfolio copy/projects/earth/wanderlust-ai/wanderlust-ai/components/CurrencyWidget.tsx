import React, { useState } from 'react';
import { CurrencyInfo } from '../types';
import { Icons } from './Icons';

interface CurrencyWidgetProps {
  currency: CurrencyInfo;
  themeColor: string;
}

const BASE_CURRENCIES: Record<string, { symbol: string; rateFromUsd: number }> = {
  USD: { symbol: '$', rateFromUsd: 1 },
  EUR: { symbol: '€', rateFromUsd: 0.92 },
  GBP: { symbol: '£', rateFromUsd: 0.79 },
  INR: { symbol: '₹', rateFromUsd: 83.50 },
  AUD: { symbol: 'A$', rateFromUsd: 1.52 },
  CAD: { symbol: 'C$', rateFromUsd: 1.36 },
  JPY: { symbol: '¥', rateFromUsd: 153.0 },
  CNY: { symbol: '¥', rateFromUsd: 7.23 },
  SGD: { symbol: 'S$', rateFromUsd: 1.36 },
  NZD: { symbol: 'NZ$', rateFromUsd: 1.66 },
  CHF: { symbol: 'CHF', rateFromUsd: 0.91 },
  HKD: { symbol: 'HK$', rateFromUsd: 7.82 },
  MXN: { symbol: '$', rateFromUsd: 17.0 },
  ZAR: { symbol: 'R', rateFromUsd: 18.9 },
  BRL: { symbol: 'R$', rateFromUsd: 5.15 },
  AED: { symbol: 'د.إ', rateFromUsd: 3.67 },
  SAR: { symbol: '﷼', rateFromUsd: 3.75 },
  SEK: { symbol: 'kr', rateFromUsd: 10.9 },
  KRW: { symbol: '₩', rateFromUsd: 1370.0 },
  TRY: { symbol: '₺', rateFromUsd: 32.2 }
};

const CurrencyWidget: React.FC<CurrencyWidgetProps> = ({ currency, themeColor }) => {
  const [amount, setAmount] = useState<number>(1);
  const [direction, setDirection] = useState<'homeToLocal' | 'localToHome'>('homeToLocal');
  const [homeCurrency, setHomeCurrency] = useState<string>('USD');

  // Safety check for exchange rate
  const localRateToUsd = currency?.rateToUSD || 1;
  const homeRateFromUsd = BASE_CURRENCIES[homeCurrency].rateFromUsd;
  
  // 1 Home = (1 / homeRateFromUsd) * localRateToUsd Local
  const conversionRate = localRateToUsd / homeRateFromUsd;
  
  const convertedValue = direction === 'homeToLocal' 
    ? (amount * conversionRate).toFixed(2)
    : (amount / conversionRate).toFixed(2);

  const toggleDirection = () => {
    setDirection(prev => prev === 'homeToLocal' ? 'localToHome' : 'homeToLocal');
  };

  if (!currency) return null;

  return (
    <div className="bg-gray-800/40 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-white/10 h-full relative overflow-hidden">
       {/* Decorative Background */}
       <div className="absolute top-0 right-0 p-8 opacity-5">
         <Icons.Coins size={120} className="text-white" />
       </div>

      <div className="flex justify-between items-center mb-6 relative z-10">
        <h3 className="text-xl font-serif font-bold text-white flex items-center gap-2">
          <Icons.Banknote className="text-gray-300" />
          Currency Exchange
        </h3>
        <select 
          value={homeCurrency}
          onChange={(e) => setHomeCurrency(e.target.value)}
          className="bg-gray-900/80 border border-gray-700 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 cursor-pointer hover:bg-gray-800 transition-colors"
        >
          {Object.keys(BASE_CURRENCIES).map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="relative z-10 space-y-6">
        {/* Info Card */}
        <div className="p-4 bg-gray-700/30 rounded-2xl border border-white/5 flex items-center justify-between">
           <div>
             <p className="text-gray-400 text-sm mb-1">Local Currency</p>
             <p className="text-2xl font-bold text-white">{currency.name}</p>
             <p className="text-sm font-mono text-gray-400">{currency.code} ({currency.symbol})</p>
           </div>
           <div className="text-right">
             <p className="text-gray-400 text-xs mb-1">Exchange Rate</p>
             <p className="text-lg font-bold text-blue-300">1 {homeCurrency} ≈ {conversionRate.toFixed(2)} {currency.code}</p>
           </div>
        </div>

        {/* Converter */}
        <div className="space-y-4">
           <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wide">Quick Converter</h4>
           
           <div className="flex flex-col gap-2 bg-gray-900/50 p-4 rounded-2xl border border-white/5">
              <div className="flex items-center gap-4">
                 <span className="w-12 text-sm font-bold text-gray-500">{direction === 'homeToLocal' ? homeCurrency : currency.code}</span>
                 <input 
                   type="number" 
                   value={amount}
                   onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                   className="flex-1 bg-transparent border-b border-gray-700 focus:border-blue-500 text-white text-xl font-mono py-1 focus:outline-none"
                 />
              </div>
              
              <div className="flex justify-center -my-3 relative z-20">
                <button 
                  onClick={toggleDirection}
                  className="bg-gray-700 hover:bg-gray-600 p-2 rounded-full border border-gray-600 transition-colors shadow-lg"
                >
                  <Icons.Repeat size={16} className="text-blue-300" />
                </button>
              </div>

              <div className="flex items-center gap-4">
                 <span className="w-12 text-sm font-bold text-gray-500">{direction === 'homeToLocal' ? currency.code : homeCurrency}</span>
                 <div className="flex-1 text-2xl font-bold text-white py-1 font-mono text-right">
                   {convertedValue}
                 </div>
              </div>
           </div>
           <p className="text-xs text-center text-gray-500 italic">
             *Rates are approximate and for reference only.
           </p>
        </div>
      </div>
    </div>
  );
};

export default CurrencyWidget;