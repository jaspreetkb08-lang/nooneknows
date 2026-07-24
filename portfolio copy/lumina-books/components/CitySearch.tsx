
import React, { useState, useEffect, useRef } from 'react';
import { autocompleteCities } from '../services/geminiService';

interface CitySearchProps {
  onSelectCity: (city: string) => void;
}

const CitySearch: React.FC<CitySearchProps> = ({ onSelectCity }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length >= 2) {
        setLoading(true);
        setIsOpen(true);
        try {
            const results = await autocompleteCities(query);
            setSuggestions(results);
        } catch (e) {
            setSuggestions([]);
        } finally {
            setLoading(false);
        }
      } else {
        setSuggestions([]);
        setIsOpen(false);
      }
    }, 500); 
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div ref={wrapperRef} className="relative w-full z-20">
      <div className="relative group">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter city to find libraries..."
          className="w-full bg-stone-800 border border-stone-700 text-stone-200 placeholder-stone-500 rounded-sm py-2 pl-9 pr-4 focus:outline-none focus:border-amber-700 transition-all font-serif text-sm"
        />
        <svg className="absolute left-3 top-2.5 w-4 h-4 text-stone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        {loading && (
             <div className="absolute right-3 top-2.5 w-4 h-4 border-2 border-stone-600 border-t-amber-500 rounded-full animate-spin"></div>
        )}
      </div>

      {isOpen && suggestions.length > 0 && (
        <div className="absolute mt-1 w-full bg-stone-900 rounded-sm shadow-xl border border-stone-700 overflow-hidden z-30 max-h-48 overflow-y-auto custom-scrollbar">
            {suggestions.map((city, idx) => (
                <button
                key={idx}
                onClick={() => {
                    setQuery(city);
                    onSelectCity(city);
                    setIsOpen(false);
                }}
                className="w-full text-left px-4 py-2 hover:bg-stone-800 transition-colors text-stone-300 text-sm font-serif border-b border-stone-800 last:border-0"
                >
                    {city}
                </button>
            ))}
        </div>
      )}
    </div>
  );
};

export default CitySearch;
