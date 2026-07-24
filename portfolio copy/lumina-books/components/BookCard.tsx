
import React, { useState, useEffect } from 'react';
import { Book } from '../types';

interface BookCardProps {
  book: Book;
  onClick: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onClick }) => {
  const [imgSrc, setImgSrc] = useState<string>(book.coverUrl || '');
  
  // Calculate if book is "New" (approx check current year logic)
  const isNew = book.releaseDate && (book.releaseDate.includes('2024') || book.releaseDate.includes('2025'));

  useEffect(() => {
    if (book.isbn) {
      // Try high res first, if it fails, the onError will trigger fallback
      setImgSrc(`https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`);
    } else {
      setImgSrc(book.coverUrl || '');
    }
  }, [book.isbn, book.coverUrl]);

  return (
    <div 
      className="group relative flex flex-col w-[160px] md:w-[190px] flex-shrink-0 cursor-pointer perspective-1000"
      onClick={() => onClick(book)}
    >
      <div className="relative aspect-[2/3] w-full rounded-r-md rounded-l-sm bg-stone-800 transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)] book-shadow overflow-hidden">
        <img 
          src={imgSrc} 
          alt={book.title} 
          className="h-full w-full object-cover rounded-r-md rounded-l-sm opacity-90 group-hover:opacity-100 transition-opacity"
          loading="lazy"
          onError={(e) => {
            // Fallback to placeholder if OpenLibrary fails
            e.currentTarget.onerror = null; 
            e.currentTarget.src = book.coverUrl || '';
          }}
        />
        
        {/* New Badge */}
        {isNew && (
            <div className="absolute top-2 right-2 bg-amber-600 text-white text-[0.6rem] font-bold px-2 py-0.5 rounded-sm shadow-md z-20">
                NEW
            </div>
        )}
        
        {/* Book spine effect on left */}
        <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-r from-white/20 to-transparent z-10 rounded-l-sm"></div>
        <div className="absolute top-0 bottom-0 left-0.5 w-0.5 bg-black/20 z-10"></div>

        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 rounded-r-md"></div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 rounded-r-md">
            <span className="text-xs font-serif italic text-amber-400">
                {book.rating} ★
            </span>
        </div>
      </div>
      
      <div className="mt-4 px-1">
        <h3 className="font-serif font-bold text-stone-200 leading-tight line-clamp-2 text-lg group-hover:text-amber-500 transition-colors">
            {book.title}
        </h3>
        <p className="text-sm text-stone-500 mt-1 truncate font-medium">{book.author}</p>
      </div>
    </div>
  );
};

export default BookCard;
