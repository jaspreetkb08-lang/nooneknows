import React, { useState } from 'react';
import { GENRES } from '../constants';

interface GenreSelectorProps {
  onComplete: (selectedGenres: string[]) => void;
}

const GenreSelector: React.FC<GenreSelectorProps> = ({ onComplete }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleGenre = (genre: string) => {
    setSelected(prev => 
      prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]
    );
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-stone-950 animate-fade-in bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')]">
      <div className="max-w-2xl w-full text-center space-y-10">
        <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-amber-500 tracking-tight">
            Curate Your Library
            </h1>
            <p className="text-stone-400 text-lg font-light tracking-wide">
            Select at least 3 genres to begin your literary journey.
            </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {GENRES.map(genre => (
            <button
              key={genre}
              onClick={() => toggleGenre(genre)}
              className={`px-6 py-3 rounded-md text-base font-serif tracking-wide transition-all duration-300 border
                ${selected.includes(genre) 
                  ? 'bg-amber-700 border-amber-600 text-stone-100 shadow-[0_0_15px_rgba(217,119,6,0.3)] transform -translate-y-1' 
                  : 'bg-stone-900 border-stone-800 text-stone-400 hover:border-amber-900 hover:text-stone-200'
                }`}
            >
              {genre}
            </button>
          ))}
        </div>

        <div className="pt-8">
            <button
            onClick={() => onComplete(selected)}
            disabled={selected.length < 3}
            className={`w-full md:w-auto px-16 py-4 rounded-sm font-serif font-bold text-xl uppercase tracking-widest transition-all duration-500
                ${selected.length < 3
                ? 'bg-stone-900 text-stone-700 cursor-not-allowed border border-stone-800'
                : 'bg-stone-200 text-stone-900 hover:bg-amber-500 hover:text-white shadow-xl hover:shadow-amber-900/20'
                }`}
            >
            Enter Library
            </button>
        </div>
      </div>
    </div>
  );
};

export default GenreSelector;