
import React, { useState, useEffect } from 'react';
import GenreSelector from './components/GenreSelector';
import BookCard from './components/BookCard';
import BookDetail from './components/BookDetail';
import SearchBar from './components/SearchBar';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import { Book, AppView, SearchResult, BookStatus } from './types';
import { fetchRecommendations, fetchAuthorBooks, fetchBookDetails, fetchLatestBooks } from './services/geminiService';
import { MOCK_AUTHORS, TROPES } from './constants';
import { User } from './components/Login';

const ADMIN_EMAIL = "jaspreetkb08@gmail.com";

const App: React.FC = () => {
  // Auth State
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false); // Track admin role

  // App State
  const [view, setView] = useState<AppView>(AppView.ONBOARDING);
  const [activeTab, setActiveTab] = useState<'home' | 'latest' | 'authors' | 'library' | 'admin'>('home');
  const [userGenres, setUserGenres] = useState<string[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [viewTitle, setViewTitle] = useState("Recommended For You");
  const [viewSubtitle, setViewSubtitle] = useState("Curated based on your tastes");
  const [loading, setLoading] = useState(false);
  const [selectedAuthor, setSelectedAuthor] = useState<string | null>(null);
  const [activeTrope, setActiveTrope] = useState<string | null>(null);
  
  // Personal Library State
  const [library, setLibrary] = useState<{ [id: string]: { book: Book, status: BookStatus } }>({});

  // Auth Effect
  useEffect(() => {
    const checkAuth = () => {
        const storedUser = localStorage.getItem('lumina_user');
        if (storedUser) {
            try {
                const u = JSON.parse(storedUser);
                setUser(u);
                if (u.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
                    setIsAdmin(true);
                } else {
                    setIsAdmin(false);
                }
            } catch (e) {
                setUser(null);
                setIsAdmin(false);
            }
        } else {
            setUser(null);
            setIsAdmin(false);
        }
        setAuthLoading(false);
    };
    checkAuth();
  }, []);

  // Load library from local storage on mount
  useEffect(() => {
      if (!user) return; // Only load if user exists

      const saved = localStorage.getItem(`lumina_library_${user.uid}`);
      if (saved) {
          try {
            setLibrary(JSON.parse(saved));
          } catch (e) {
              console.error("Failed to load library", e);
          }
      }
      
      const savedGenres = localStorage.getItem(`lumina_genres_${user.uid}`);
      if (savedGenres) {
          setUserGenres(JSON.parse(savedGenres));
          // If not admin, normal load. If admin, we force dashboard below
          if (user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
             setView(AppView.HOME);
             loadRecommendations(JSON.parse(savedGenres));
          }
      } else if (user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        setView(AppView.ONBOARDING);
      }
  }, [user]);

  // If Admin changes to true, force dashboard
  useEffect(() => {
      if (isAdmin) {
          handleTabChange('admin');
      }
  }, [isAdmin]);

  // Persist library
  useEffect(() => {
      if (user) {
        localStorage.setItem(`lumina_library_${user.uid}`, JSON.stringify(library));
      }
  }, [library, user]);

  const handleLoginSuccess = (adminMode: boolean, loggedInUser: User) => {
      // Role logic is mainly handled by the useEffect onAuthStateChanged now for robustness
      // but we can set state immediately for speed
      if (loggedInUser.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
          setIsAdmin(true);
      } else {
          setIsAdmin(false);
      }
  };

  const handleSignOut = async () => {
      try {
          localStorage.removeItem('lumina_user');
          setUser(null);
          setIsAdmin(false);
          setView(AppView.ONBOARDING);
      } catch (e) {
          console.error("Sign out failed", e);
      }
  };

  const handleBookStatusUpdate = (book: Book, status: BookStatus) => {
      setLibrary(prev => {
          const next = { ...prev };
          if (!status) {
              delete next[book.id];
          } else {
              next[book.id] = { book, status };
          }
          return next;
      });
  };

  // Derive available tropes based on user genres
  const availableTropes = React.useMemo(() => {
    const tropes = new Set<string>();
    userGenres.forEach(g => {
        if (TROPES[g]) TROPES[g].forEach(t => tropes.add(t));
    });
    // Add some generics
    tropes.add("Best Sellers");
    tropes.add("Hidden Gems");
    tropes.add("BookTok Favorites");
    return Array.from(tropes);
  }, [userGenres]);

  const handleOnboardingComplete = async (genres: string[]) => {
    if (!user) return;
    setUserGenres(genres);
    localStorage.setItem(`lumina_genres_${user.uid}`, JSON.stringify(genres));
    setView(AppView.HOME);
    setActiveTab('home');
    await loadRecommendations(genres);
  };

  const loadRecommendations = async (criteria: string[], isTrope = false) => {
    setLoading(true);
    setBooks([]); // Clear current to show loading
    if (isTrope) {
        setViewTitle(criteria[0]);
        setViewSubtitle("Exploring specific themes & tropes");
    } else {
        setViewTitle("Your Bookshelf");
        setViewSubtitle("Hand-picked selections for you");
    }
    const recs = await fetchRecommendations(criteria, isTrope);
    setBooks(recs);
    setLoading(false);
  };

  const loadLatestBooks = async () => {
      setLoading(true);
      setBooks([]);
      setViewTitle("New Arrivals");
      setViewSubtitle("Hot off the press and trending now");
      const recs = await fetchLatestBooks();
      setBooks(recs);
      setLoading(false);
  }

  const handleTropeClick = (trope: string) => {
    setActiveTrope(trope);
    loadRecommendations([trope], true);
  };

  const handleAuthorSelect = async (authorName: string) => {
    setLoading(true);
    setSelectedBook(null);
    setSelectedAuthor(authorName);
    setView(AppView.AUTHOR_DETAILS); 
    
    // Switch to authors tab logically
    setActiveTab('authors');
    setViewTitle(authorName);
    setViewSubtitle("Bibliography & Popular Works");
    setBooks([]); // Clear books while loading
    
    const authorBooks = await fetchAuthorBooks(authorName);
    setBooks(authorBooks);
    setLoading(false);
  };

  const handleBookClick = (book: Book) => {
    setSelectedBook(book);
  };

  const handleSearchResult = async (result: SearchResult) => {
    if (result.type === 'author') {
      handleAuthorSelect(result.label);
    } else {
      setLoading(true);
      const details = await fetchBookDetails(result.label, result.subLabel);
      setLoading(false);
      if (details) {
        setSelectedBook(details);
      }
    }
  };

  const handleTabChange = (tab: 'home' | 'latest' | 'authors' | 'library' | 'admin') => {
      setActiveTab(tab);
      setView(AppView.HOME); // Default view reset
      
      if (tab === 'home') {
          setViewTitle(activeTrope || "Your Bookshelf");
          setViewSubtitle("Hand-picked selections for you");
          if (books.length === 0 || selectedAuthor || activeTab === 'latest' || activeTab === 'library' || activeTab === 'admin') {
              if (activeTrope) {
                  loadRecommendations([activeTrope], true);
              } else if (userGenres.length > 0) {
                  loadRecommendations(userGenres);
              }
          }
          setSelectedAuthor(null);
      } else if (tab === 'latest') {
           loadLatestBooks();
           setSelectedAuthor(null);
      } else if (tab === 'authors') {
          setViewTitle("Author Directory");
          setViewSubtitle("Giants of literature and modern bestsellers");
          setBooks([]); // Clear books to show author grid
          setSelectedAuthor(null);
      } else if (tab === 'library') {
          setViewTitle("My Library");
          setViewSubtitle("Your personal collection");
          setBooks([]); // Handled by render logic
          setSelectedAuthor(null);
      } else if (tab === 'admin') {
          setView(AppView.ADMIN_COMMUNITY);
          setViewTitle("Community Overview");
          setViewSubtitle("System status and user activities");
          setBooks([]);
          setSelectedAuthor(null);
      }
  };

  const libraryItems = Object.values(library) as { book: Book, status: BookStatus }[];
  const shelvedBooks = libraryItems.filter(item => item.status === 'shelf');
  const readBooks = libraryItems.filter(item => item.status === 'read');

  if (authLoading) {
      return (
          <div className="min-h-screen bg-stone-950 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
      );
  }

  if (!user) {
      return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // If user is logged in but not admin, and in onboarding state
  if (view === AppView.ONBOARDING && !isAdmin) {
    return <GenreSelector onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-stone-950 text-stone-200 font-sans selection:bg-amber-900 selection:text-white pb-20">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-stone-950/95 backdrop-blur-md border-b border-stone-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-24 flex items-center justify-between gap-6">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group flex-shrink-0" 
            onClick={() => handleTabChange(isAdmin ? 'admin' : 'home')}
          >
            <div className="relative w-12 h-12 flex items-center justify-center">
                 <div className={`absolute inset-0 bg-gradient-to-br ${isAdmin ? 'from-red-600 to-red-900' : 'from-amber-600 to-amber-900'} rounded-tr-2xl rounded-bl-2xl opacity-20 group-hover:opacity-30 transition-all duration-500`}></div>
                 <div className={`absolute inset-0 border border-stone-800 rounded-tr-2xl rounded-bl-2xl ${isAdmin ? 'group-hover:border-red-700/50' : 'group-hover:border-amber-700/50'} transition-colors duration-300`}></div>
                 
                 <svg className={`w-7 h-7 ${isAdmin ? 'text-red-500' : 'text-amber-500'} relative z-10 transform group-hover:scale-105 transition-transform duration-300`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                 </svg>
            </div>
            
            <div className="hidden md:flex flex-col justify-center">
                <span className={`font-serif font-bold text-2xl tracking-tighter text-stone-100 ${isAdmin ? 'group-hover:text-red-500' : 'group-hover:text-amber-500'} transition-colors leading-none`}>
                    Lumina
                </span>
                <span className="text-[0.6rem] uppercase tracking-[0.3em] text-stone-500 font-semibold ml-0.5 group-hover:tracking-[0.35em] transition-all">
                    {isAdmin ? 'Admin' : 'Library'}
                </span>
            </div>
          </div>

          {/* Center Tabs */}
          <div className="hidden md:flex items-center bg-stone-900/80 p-1.5 rounded-full border border-stone-800 shadow-inner">
             {isAdmin ? (
                 <button 
                    onClick={() => handleTabChange('admin')}
                    className={`px-5 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${activeTab === 'admin' ? 'bg-stone-800 text-red-500 shadow-md' : 'text-stone-500 hover:text-stone-300'}`}
                 >
                    Community Pulse
                 </button>
             ) : (
                 <>
                    <button 
                        onClick={() => handleTabChange('home')}
                        className={`px-5 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${activeTab === 'home' ? 'bg-stone-800 text-amber-500 shadow-md' : 'text-stone-500 hover:text-stone-300'}`}
                    >
                        Discovery
                    </button>
                    <button 
                        onClick={() => handleTabChange('latest')}
                        className={`px-5 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${activeTab === 'latest' ? 'bg-stone-800 text-amber-500 shadow-md' : 'text-stone-500 hover:text-stone-300'}`}
                    >
                        New Releases
                    </button>
                    <button 
                        onClick={() => handleTabChange('authors')}
                        className={`px-5 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${activeTab === 'authors' ? 'bg-stone-800 text-amber-500 shadow-md' : 'text-stone-500 hover:text-stone-300'}`}
                    >
                        Authors
                    </button>
                    <button 
                        onClick={() => handleTabChange('library')}
                        className={`px-5 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${activeTab === 'library' ? 'bg-stone-800 text-amber-500 shadow-md' : 'text-stone-500 hover:text-stone-300'}`}
                    >
                        My Library
                    </button>
                 </>
             )}
          </div>

          {/* Search & Sign Out */}
          <div className="flex-1 max-w-lg flex items-center justify-end gap-4">
            {!isAdmin && <SearchBar onSelect={handleSearchResult} />}
            
            <button 
                onClick={handleSignOut}
                className={`p-2 text-stone-500 transition-colors border border-transparent hover:border-stone-800 rounded-full ${isAdmin ? 'hover:text-red-600' : 'hover:text-amber-600'}`}
                title="Sign Out"
            >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Secondary Nav for Home: Tropes/Sub-genres (Only for regular users) */}
      {!isAdmin && activeTab === 'home' && (
        <div className="border-b border-stone-800 bg-stone-950/80 backdrop-blur-sm sticky top-24 z-30 shadow-md">
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 overflow-x-auto no-scrollbar flex items-center gap-3">
                <span className="text-xs font-serif text-stone-500 uppercase tracking-widest mr-2 flex-shrink-0">
                    Curated Collections:
                </span>
                <button
                    onClick={() => { setActiveTrope(null); loadRecommendations(userGenres); }}
                    className={`flex-shrink-0 px-5 py-2 rounded-sm text-sm border transition-all font-serif italic
                        ${!activeTrope 
                            ? 'bg-amber-950/30 border-amber-800 text-amber-500' 
                            : 'bg-stone-900 border-stone-800 text-stone-400 hover:border-stone-600'
                        }`}
                >
                    All Collections
                </button>
                {availableTropes.map(trope => (
                    <button
                        key={trope}
                        onClick={() => handleTropeClick(trope)}
                        className={`flex-shrink-0 px-5 py-2 rounded-sm text-sm border transition-all whitespace-nowrap font-serif italic
                            ${activeTrope === trope
                                ? 'bg-amber-950/30 border-amber-800 text-amber-500' 
                                : 'bg-stone-900 border-stone-800 text-stone-400 hover:border-stone-600 hover:text-stone-200'
                            }`}
                    >
                        {trope}
                    </button>
                ))}
            </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10 min-h-[60vh]">
        
        {/* Header Section */}
        <div className="mb-12 border-b border-stone-800 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 animate-fade-in">
            <div>
                <h1 className="text-4xl md:text-6xl font-serif font-bold text-stone-100 mb-3">{viewTitle}</h1>
                <p className={`text-stone-400 font-serif italic text-xl border-l-2 pl-4 ${isAdmin ? 'border-red-600' : 'border-amber-600'}`}>{viewSubtitle}</p>
            </div>
        </div>

        {/* Content Switch */}
        {view === AppView.ADMIN_COMMUNITY ? (
            <AdminDashboard />
        ) : loading ? (
             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
                {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className="animate-pulse space-y-4">
                        <div className="bg-stone-900 aspect-[2/3] rounded-md w-full border border-stone-800 relative overflow-hidden">
                             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-stone-800 to-transparent skew-x-12 animate-shimmer"></div>
                        </div>
                        <div className="h-4 bg-stone-900 rounded w-3/4"></div>
                        <div className="h-3 bg-stone-900 rounded w-1/2"></div>
                    </div>
                ))}
            </div>
        ) : (
            <>
                {(activeTab === 'home' || activeTab === 'latest') && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-8 gap-y-14">
                        {books.map((book, idx) => (
                            <BookCard key={`${book.id}-${idx}`} book={book} onClick={handleBookClick} />
                        ))}
                        {books.length === 0 && !loading && (
                            <div className="col-span-full py-20 text-center text-stone-500 font-serif italic text-xl">
                                The library shelves are empty for this selection. Try another genre.
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'library' && (
                     <div className="space-y-12">
                        {/* Want to Read */}
                        <section>
                            <h2 className="text-2xl font-serif font-bold text-amber-500 mb-6 border-b border-stone-800 pb-2">Want to Read</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-8 gap-y-14">
                                {shelvedBooks.map(({book}) => (
                                    <BookCard key={book.id} book={book} onClick={handleBookClick} />
                                ))}
                                {shelvedBooks.length === 0 && (
                                    <p className="text-stone-500 italic font-serif">Your shelf is empty.</p>
                                )}
                            </div>
                        </section>

                         {/* Read */}
                         <section>
                            <h2 className="text-2xl font-serif font-bold text-green-600 mb-6 border-b border-stone-800 pb-2">Finished Reading</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-8 gap-y-14">
                                {readBooks.map(({book}) => (
                                    <BookCard key={book.id} book={book} onClick={handleBookClick} />
                                ))}
                                {readBooks.length === 0 && (
                                    <p className="text-stone-500 italic font-serif">No completed books yet.</p>
                                )}
                            </div>
                        </section>
                     </div>
                )}

                {activeTab === 'authors' && books.length === 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {MOCK_AUTHORS.sort((a,b) => a.name.localeCompare(b.name)).map((author, idx) => (
                            <div 
                                key={idx}
                                onClick={() => handleAuthorSelect(author.name)}
                                className="group relative overflow-hidden rounded-sm aspect-[3/4] cursor-pointer shadow-xl border border-stone-800 bg-stone-900"
                            >
                                <img 
                                    src={author.image} 
                                    alt={author.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                                    loading="lazy"
                                    onError={(e) => {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src = "https://images.unsplash.com/photo-1455390582262-044cdead277a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"; 
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-90 transition-opacity" />
                                <div className="absolute bottom-0 inset-x-0 p-4 transform transition-transform group-hover:-translate-y-1">
                                    <h3 className="text-lg md:text-xl font-serif font-bold text-stone-200 group-hover:text-amber-400 transition-colors leading-none drop-shadow-md">
                                        {author.name}
                                    </h3>
                                    <div className="h-0.5 w-6 bg-amber-600 mt-2 transition-all duration-500 group-hover:w-full"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'authors' && books.length > 0 && (
                     <div className="animate-fade-in">
                         <div className="mb-8">
                            <button 
                                onClick={() => { setBooks([]); setViewTitle("Author Directory"); setViewSubtitle("Giants of literature and modern bestsellers"); setSelectedAuthor(null); }}
                                className="flex items-center gap-2 text-stone-400 hover:text-amber-500 transition-colors group font-serif text-lg border-b border-transparent hover:border-amber-500 pb-1 w-max"
                            >
                                <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                                Back to Author Directory
                            </button>
                         </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-8 gap-y-14">
                            {books.map((book, idx) => (
                                <BookCard key={`${book.id}-${idx}`} book={book} onClick={handleBookClick} />
                            ))}
                        </div>
                    </div>
                )}
            </>
        )}

      </main>

      {/* Book Detail Modal (Only for regular view, unless admin wants to see detail logic which we allow) */}
      {selectedBook && !isAdmin && (
        <BookDetail 
            book={selectedBook} 
            onClose={() => setSelectedBook(null)} 
            onAuthorClick={(name) => handleAuthorSelect(name)}
            status={library[selectedBook.id]?.status || null}
            onUpdateStatus={(status) => handleBookStatusUpdate(selectedBook, status)}
        />
      )}
    </div>
  );
};

export default App;
