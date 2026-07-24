
import React, { useState, useEffect } from 'react';
import { Book, LibraryLocation, BookStatus } from '../types';
import { findNearbyLibraries, findLibrariesByQuery } from '../services/geminiService';
import CitySearch from './CitySearch';

interface BookDetailProps {
  book: Book;
  onClose: () => void;
  onAuthorClick: (authorName: string) => void;
  status: BookStatus;
  onUpdateStatus: (status: BookStatus) => void;
}

const BookDetail: React.FC<BookDetailProps> = ({ book, onClose, onAuthorClick, status, onUpdateStatus }) => {
  const [activeTab, setActiveTab] = useState<'blurb' | 'reviews' | 'availability'>('blurb');
  const [libraries, setLibraries] = useState<LibraryLocation[]>([]);
  const [loadingLibs, setLoadingLibs] = useState(false);
  const [locPermission, setLocPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  
  // Try to use ISBN cover for high res in detail view
  const coverImg = book.isbn ? `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg` : book.coverUrl;

  // Initial load of nearby libraries if perm already granted
  useEffect(() => {
    if (activeTab === 'availability' && libraries.length === 0 && !selectedCity) {
      // Don't auto-fetch if we haven't asked user, or let them click the button
    }
  }, [activeTab]);

  const handleFindLibrariesNearby = () => {
    setLoadingLibs(true);
    setSelectedCity(null);
    if (!navigator.geolocation) {
        setLoadingLibs(false);
        return;
    }

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            setLocPermission('granted');
            const { latitude, longitude } = position.coords;
            const libs = await findNearbyLibraries(latitude, longitude, book.title);
            setLibraries(libs);
            setLoadingLibs(false);
        },
        (error) => {
            console.error(error);
            setLocPermission('denied');
            setLoadingLibs(false);
        }
    );
  };

  const handleCitySelect = async (city: string) => {
      setSelectedCity(city);
      setLoadingLibs(true);
      const libs = await findLibrariesByQuery(city);
      setLibraries(libs);
      setLoadingLibs(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in">
      <div className="bg-stone-900 w-full max-w-5xl h-[90vh] rounded-md overflow-hidden flex flex-col md:flex-row shadow-2xl border border-stone-800 relative">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-amber-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        {/* Left: Cover Image */}
        <div className="md:w-[40%] h-64 md:h-full relative bg-stone-950 flex flex-col items-center justify-center p-8">
           {/* Book Look */}
          <div className="relative w-full max-w-xs shadow-2xl book-shadow transform rotate-1 mb-6">
            <img 
                src={coverImg} 
                alt={book.title} 
                className="w-full h-auto object-cover rounded-r-md rounded-l-sm"
                onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = book.coverUrl || '';
                }}
            />
            <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-r from-white/20 to-transparent rounded-l-sm"></div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-3 w-full max-w-xs z-10">
                <button 
                    onClick={() => onUpdateStatus(status === 'shelf' ? null : 'shelf')}
                    className={`flex-1 py-3 px-4 rounded-sm font-serif font-bold text-sm uppercase tracking-wider border transition-all flex items-center justify-center gap-2
                    ${status === 'shelf' 
                        ? 'bg-amber-700 border-amber-600 text-white' 
                        : 'bg-stone-800 border-stone-700 text-stone-400 hover:bg-stone-700'}`}
                >
                    {status === 'shelf' ? (
                        <><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" /></svg> Shelved</>
                    ) : (
                        <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg> Want to Read</>
                    )}
                </button>

                <button 
                    onClick={() => onUpdateStatus(status === 'read' ? null : 'read')}
                    className={`flex-1 py-3 px-4 rounded-sm font-serif font-bold text-sm uppercase tracking-wider border transition-all flex items-center justify-center gap-2
                    ${status === 'read' 
                        ? 'bg-green-800 border-green-700 text-white' 
                        : 'bg-stone-800 border-stone-700 text-stone-400 hover:bg-stone-700'}`}
                >
                    {status === 'read' ? (
                        <><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg> Read</>
                    ) : (
                        <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> Mark Read</>
                    )}
                </button>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent md:hidden pointer-events-none" />
        </div>

        {/* Right: Content */}
        <div className="flex-1 flex flex-col h-full overflow-hidden bg-stone-900">
          {/* Header */}
          <div className="p-8 pb-4 border-b border-stone-800">
            <div className="flex items-center space-x-3 text-xs text-amber-600 font-bold uppercase tracking-widest mb-3">
                <span>{book.genre}</span>
                <span className="text-stone-700">|</span>
                <span>{book.releaseDate}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-100 mb-3 leading-none">
              {book.title}
            </h2>
            <button 
                onClick={() => onAuthorClick(book.author)}
                className="text-xl font-serif italic text-stone-400 hover:text-amber-500 transition-colors group"
            >
                by <span className="underline decoration-stone-700 group-hover:decoration-amber-500 underline-offset-4">{book.author}</span>
            </button>
            <div className="flex items-center gap-4 mt-6">
                 <div className="flex text-amber-500 gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <svg key={i} className={`w-5 h-5 ${i < Math.floor(book.rating) ? "fill-current" : "text-stone-700 fill-current"}`} viewBox="0 0 24 24">
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                        </svg>
                    ))}
                 </div>
                 <span className="text-stone-500 text-sm">({book.reviews?.length || 0} community reviews)</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-stone-800 px-8">
            {[
              { id: 'blurb', label: 'Synopsis' },
              { id: 'reviews', label: 'Reviews' },
              { id: 'availability', label: 'Get Copy' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-6 text-sm font-bold uppercase tracking-widest transition-colors relative
                  ${activeTab === tab.id ? 'text-amber-500' : 'text-stone-500 hover:text-stone-300'}
                `}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 inset-x-0 h-0.5 bg-amber-500" />
                )}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            {activeTab === 'blurb' && (
              <div className="prose prose-invert prose-lg max-w-none">
                <p className="text-stone-300 font-serif text-xl leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:text-amber-600 first-letter:float-left first-letter:mr-3 first-letter:mt-[-5px]">
                    {book.description}
                </p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {book.reviews?.length > 0 ? book.reviews.map((review, idx) => (
                  <div key={idx} className="bg-stone-800/30 p-6 rounded-sm border border-stone-800">
                    <div className="flex justify-between items-center mb-3">
                        <span className="font-bold text-stone-200 font-serif">{review.reviewerName}</span>
                        <span className="text-amber-600 text-sm font-bold">{review.rating} / 5</span>
                    </div>
                    <p className="text-stone-400 italic font-serif text-lg leading-relaxed">"{review.comment}"</p>
                  </div>
                )) : (
                    <p className="text-stone-500 italic">No reviews available yet.</p>
                )}
              </div>
            )}

            {activeTab === 'availability' && (
              <div className="space-y-8 animate-fade-in">
                
                {/* PDF Download Section */}
                <div className="space-y-4">
                    <h3 className="text-lg font-serif font-bold text-stone-200 border-b border-stone-800 pb-2">
                        Download / PDF
                    </h3>
                    <a 
                        href={`https://oceanofpdf.com/?s=${encodeURIComponent(book.title + " " + book.author)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-4 bg-stone-800/50 rounded-sm group cursor-pointer hover:bg-stone-800 hover:border-amber-900 border border-transparent transition-all"
                    >
                         <div className="flex items-center gap-3">
                            <div className="p-2 bg-red-900/20 text-red-500 rounded-sm">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                            </div>
                            <div>
                                <span className="text-stone-200 font-bold block">OceanOfPDF</span>
                                <span className="text-stone-500 text-xs">Search for PDF/ePub versions</span>
                            </div>
                         </div>
                         <span className="text-amber-600 text-sm font-bold group-hover:underline">Search Now &rarr;</span>
                    </a>
                </div>

                {/* Online Options */}
                <div className="space-y-4">
                    <h3 className="text-lg font-serif font-bold text-stone-200 border-b border-stone-800 pb-2">
                        Digital & Audio Stores
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {['Kindle Store', 'Audible', 'Google Play Books', 'Apple Books'].map(store => (
                            <div key={store} className="flex items-center justify-between p-4 bg-stone-800/50 rounded-sm group cursor-pointer hover:bg-stone-800 hover:border-amber-900 border border-transparent transition-all">
                                <span className="text-stone-300 font-medium">{store}</span>
                                <svg className="w-4 h-4 text-stone-600 group-hover:text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Library Finder */}
                <div className="space-y-4">
                    <div className="flex items-end justify-between border-b border-stone-800 pb-2">
                        <h3 className="text-lg font-serif font-bold text-stone-200">
                            Public Libraries {selectedCity && <span className="text-amber-500">in {selectedCity}</span>}
                        </h3>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="flex-1">
                            <CitySearch onSelectCity={handleCitySelect} />
                        </div>
                        <button 
                            onClick={handleFindLibrariesNearby}
                            className="bg-stone-800 hover:bg-stone-700 text-stone-300 px-4 py-2 rounded-sm border border-stone-700 text-sm font-serif whitespace-nowrap"
                        >
                            Use My GPS
                        </button>
                    </div>
                    
                    {locPermission === 'denied' && !selectedCity && (
                        <div className="bg-red-900/10 text-red-400 p-4 rounded-sm text-sm border border-red-900/30">
                            Location access denied. Please search by city instead.
                        </div>
                    )}

                    {loadingLibs ? (
                        <div className="flex flex-col items-center justify-center py-12 space-y-4">
                            <div className="w-8 h-8 border-2 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
                            <span className="text-sm text-stone-500 font-serif italic">Locating libraries...</span>
                        </div>
                    ) : libraries.length > 0 ? (
                        <div className="space-y-3">
                            {libraries.map((lib, idx) => (
                                <a 
                                    key={idx} 
                                    href={lib.uri} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="block p-4 bg-stone-800/50 rounded-sm hover:bg-stone-800 transition-colors group border border-transparent hover:border-amber-900/50"
                                >
                                    <div className="flex justify-between items-center">
                                        <span className="font-medium text-stone-200">{lib.name}</span>
                                        <svg className="w-4 h-4 text-stone-600 group-hover:text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                                    </div>
                                    <div className="mt-1 flex items-center text-xs text-stone-500 gap-2">
                                        <span className="w-2 h-2 rounded-full bg-green-500/50"></span>
                                        Open in Maps
                                    </div>
                                </a>
                            ))}
                        </div>
                    ) : (
                         <div className="text-stone-500 text-sm italic py-4">
                            {selectedCity 
                                ? "No libraries found in this city. Try a major city name." 
                                : "Search a city or use GPS to find libraries."}
                         </div>
                    )}
                </div>

              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
