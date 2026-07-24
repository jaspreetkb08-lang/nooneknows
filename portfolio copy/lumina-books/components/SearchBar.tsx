
import React, { useState, useEffect, useRef } from 'react';
import { searchBooksAndAuthors } from '../services/geminiService';
import { SearchResult } from '../types';

interface SearchBarProps {
  onSelect: (result: SearchResult) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSelect }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchResult[]>([]);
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
    // Shorter debounce for snappier feel
    const timer = setTimeout(async () => {
      if (query.length >= 2) {
        setLoading(true);
        setIsOpen(true);
        try {
            const results = await searchBooksAndAuthors(query);
            setSuggestions(results);
        } catch (e) {
            setSuggestions([]);
        } finally {
            setLoading(false);
        }
      } else {
        setSuggestions([]);
        setIsOpen(false);
        setLoading(false);
      }
    }, 400); 
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div ref={wrapperRef} className="relative w-full z-[100]">
      <div className="relative group">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for books, authors..."
          className="w-full bg-stone-900 border border-stone-800 text-stone-200 placeholder-stone-600 rounded-sm py-3 pl-10 pr-10 focus:outline-none focus:border-amber-700 focus:bg-stone-800 transition-all font-serif tracking-wide shadow-inner text-lg"
        />
        <svg className="absolute left-3.5 top-3.5 w-5 h-5 text-stone-600 group-focus-within:text-amber-700 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        
        {loading && (
             <div className="absolute right-3 top-3.5 w-5 h-5 border-2 border-stone-600 border-t-amber-500 rounded-full animate-spin"></div>
        )}
      </div>

      {isOpen && (
        <div className="absolute mt-2 w-full bg-stone-950 rounded-sm shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] border border-stone-800 overflow-hidden z-[110]">
          {loading && suggestions.length === 0 ? (
               <div className="p-4 text-center text-stone-500 text-sm font-serif italic animate-pulse">Consulting the archives...</div>
          ) : suggestions.length > 0 ? (
            suggestions.map((item, idx) => (
                <button
                key={idx}
                onClick={() => {
                    onSelect(item);
                    setQuery('');
                    setIsOpen(false);
                }}
                className="w-full text-left px-4 py-3 hover:bg-stone-900 transition-colors flex items-center gap-3 group border-b border-stone-800/50 last:border-0"
                >
                <div className={`w-10 h-10 flex-shrink-0 flex items-center justify-center text-sm font-serif font-bold border rounded-sm
                    ${item.type === 'author' 
                        ? 'border-amber-900/30 text-amber-500 bg-amber-900/10' 
                        : 'border-stone-800 text-stone-400 bg-stone-900'}
                `}>
                    {item.type === 'author' ? 'A' : 'B'}
                </div>
                <div>
                    <div className="font-serif font-bold text-stone-200 group-hover:text-amber-500 transition-colors text-lg">{item.label}</div>
                    {item.subLabel && <div className="text-sm text-stone-500 italic">by {item.subLabel}</div>}
                </div>
                </button>
            ))
          ) : (
            !loading && <div className="p-4 text-center text-stone-500 text-sm font-serif">No matches found in the library.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
