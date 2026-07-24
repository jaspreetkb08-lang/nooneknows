import React, { useState, useEffect, useRef } from 'react';
import { fetchTravelData, getApiKey, saveApiKey } from './services/geminiService';
import { DestinationData, SearchState } from './types';
import WeatherWidget from './components/WeatherWidget';
import Attractions from './components/Attractions';
import Itinerary from './components/Itinerary';
import CountryEffect from './components/CountryEffect';
import ChatWidget from './components/ChatWidget';
import CurrencyWidget from './components/CurrencyWidget';
import { Icons } from './components/Icons';

const SUGGESTED_DESTINATIONS = [
  "Paris, France", "Tokyo, Japan", "Kyoto, Japan", "New York, USA", "San Francisco, USA",
  "Vancouver, Canada", "Toronto, Canada", "Banff, Canada", "Rome, Italy", "Venice, Italy",
  "London, UK", "Edinburgh, UK", "Barcelona, Spain", "Madrid, Spain",
  "Berlin, Germany", "Munich, Germany", "Amsterdam, Netherlands", "Sydney, Australia",
  "Melbourne, Australia", "Rio de Janeiro, Brazil", "Bangkok, Thailand", "Phuket, Thailand",
  "Bali, Indonesia", "Dubai, UAE", "Cape Town, South Africa", "Cairo, Egypt",
  "Reykjavik, Iceland", "Santorini, Greece", "Zurich, Switzerland", "Singapore",
  "Istanbul, Turkey", "Seoul, South Korea", "Mumbai, India", "Mexico City, Mexico"
];

type TabType = 'overview' | 'itinerary' | 'weather' | 'map' | 'currency';

const App: React.FC = () => {

  const [searchState, setSearchState] = useState<SearchState>({
    query: '',
    days: 3,
    isLoading: false,
    error: null,
    data: null,
  });

  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionRef = useRef<HTMLUListElement>(null);

  const [showKeyModal, setShowKeyModal] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [isKeySaved, setIsKeySaved] = useState(false);

  useEffect(() => {
    const key = getApiKey();
    setApiKeyInput(key);
    setIsKeySaved(!!key && key !== 'PLACEHOLDER_API_KEY');
  }, []);


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchState(prev => ({ ...prev, query: value }));
    
    if (value.length > 0) {
      const filtered = SUGGESTED_DESTINATIONS.filter(c => 
        c.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 10)); // Limit to 10
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleDaysChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = parseInt(e.target.value);
    if (isNaN(val)) val = 1;
    if (val < 1) val = 1;
    if (val > 7) val = 7;
    setSearchState(prev => ({ ...prev, days: val }));
  }

  const handleSelectSuggestion = (destination: string) => {
    setSearchState(prev => ({ ...prev, query: destination }));
    setShowSuggestions(false);
  };

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchState.query.trim()) return;

    setSearchState(prev => ({ ...prev, isLoading: true, error: null }));
    setShowSuggestions(false);
    
    try {
      const data = await fetchTravelData(searchState.query, searchState.days);
      setSearchState(prev => ({ ...prev, isLoading: false, data }));
      setActiveTab('overview');
    } catch (error: any) {
      setSearchState(prev => ({ ...prev, isLoading: false, error: error.message }));
    }
  };

  const resetSearch = () => {
    setSearchState({ query: '', days: 3, isLoading: false, error: null, data: null });
  };



  const accentColor = searchState.data?.themeColor || '#3b82f6';

  // Tabs Configuration
  const tabs = [
    { id: 'overview', label: 'Overview', icon: Icons.Compass },
    { id: 'itinerary', label: 'Itinerary', icon: Icons.Calendar },
    { id: 'weather', label: 'Weather', icon: Icons.CloudSun },
    { id: 'currency', label: 'Currency', icon: Icons.Coins },
    { id: 'map', label: '3D Map', icon: Icons.Map },
  ];

  return (
    <div className="min-h-screen bg-[#0f172a] text-gray-100 font-sans pb-10 relative selection:bg-blue-500/30">
      
      {/* Background Country Effect */}
      {searchState.data && <CountryEffect country={searchState.data.country} />}
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-40 bg-[#0f172a]/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={resetSearch}>
          <div className="bg-white text-black p-2 rounded-lg shadow-lg">
             <Icons.Compass size={24} />
          </div>
          <span className="text-xl font-serif font-bold text-white tracking-wide hidden sm:block">Wanderlust AI</span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              const currentKey = getApiKey();
              setApiKeyInput(currentKey === 'PLACEHOLDER_API_KEY' ? '' : currentKey);
              setShowKeyModal(true);
            }}
            className={`flex items-center gap-2 text-sm font-bold px-3 py-1.5 rounded-full border transition-all active:scale-95 ${
              isKeySaved 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20' 
                : 'bg-gray-800/50 text-gray-300 border-white/5 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <Icons.Key size={14} className={isKeySaved ? 'animate-pulse' : ''} />
            <span>{isKeySaved ? 'AI Active' : 'AI Setup'}</span>
          </button>

          <div className="flex items-center gap-2 text-sm text-gray-400 bg-gray-800/50 px-3 py-1.5 rounded-full border border-white/5">
            <Icons.User size={14} />
            <span className="hidden sm:inline">Guest Traveler</span>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 pt-24 relative z-10">
        
        {/* Search Header */}
        {!searchState.data && !searchState.isLoading && (
          <div className="flex flex-col items-center justify-center min-h-[70vh] text-center animate-fade-in">
             <div className="mb-8 relative group">
                <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full group-hover:bg-blue-500/30 transition-all duration-700"></div>
                <h1 className="text-5xl md:text-7xl font-serif font-bold text-white relative z-10 mb-4 drop-shadow-xl">
                  Where to next?
                </h1>
             </div>
             <p className="text-gray-400 text-lg mb-8 max-w-xl leading-relaxed">
               Experience the world before you go. Detailed itineraries, real-time weather, and local insights powered by AI.
             </p>
             
             <form onSubmit={handleSearch} className="w-full max-w-2xl relative z-20">
               <div className="flex gap-2 p-2 bg-gray-800/50 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl hover:border-blue-500/50 transition-colors duration-300">
                 <div className="flex-1 relative">
                    <Icons.Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      value={searchState.query}
                      onChange={handleInputChange}
                      placeholder="Search destination (e.g., Kyoto, Japan)..."
                      className="w-full bg-transparent border-none text-white text-lg py-4 pl-12 pr-4 focus:ring-0 placeholder-gray-500"
                    />
                    {showSuggestions && suggestions.length > 0 && (
                      <ul ref={suggestionRef} className="absolute top-full left-0 right-0 mt-4 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl overflow-hidden animate-slide-up z-50">
                        {suggestions.map((s, i) => (
                          <li 
                            key={i}
                            onClick={() => handleSelectSuggestion(s)}
                            className="px-6 py-3 hover:bg-blue-600/20 hover:text-blue-300 cursor-pointer text-left text-gray-300 transition-colors border-b border-gray-800 last:border-none flex items-center gap-3"
                          >
                            <Icons.MapPin size={14} className="opacity-50" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    )}
                 </div>
                 <div className="w-px bg-gray-700 my-2"></div>
                 <div className="relative w-24 flex items-center">
                    <span className="absolute left-3 text-xs text-gray-500 font-bold uppercase top-1">Days</span>
                    <input 
                      type="number" 
                      min="1" 
                      max="7" 
                      value={searchState.days}
                      onChange={handleDaysChange}
                      className="w-full bg-transparent text-center font-bold text-white text-xl pt-4 pb-1 focus:outline-none"
                    />
                 </div>
                 <button 
                   type="submit"
                   className="bg-blue-600 hover:bg-blue-500 text-white px-8 rounded-xl font-bold transition-all shadow-lg hover:shadow-blue-500/25 active:scale-95 flex items-center gap-2"
                 >
                   Go <Icons.ArrowRight size={18} />
                 </button>
               </div>
             </form>
          </div>
        )}

        {/* Loading State */}
        {searchState.isLoading && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
             <div className="relative w-24 h-24 mb-8">
               <div className="absolute inset-0 border-4 border-gray-800 rounded-full"></div>
               <div className="absolute inset-0 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
               <Icons.Compass className="absolute inset-0 m-auto text-blue-500 animate-pulse" size={32} />
             </div>
             <h2 className="text-2xl font-bold text-white mb-2">Planning your trip to {searchState.query}...</h2>
             <p className="text-gray-400">Consulting local guides, checking weather satellites, and finding hidden gems.</p>
          </div>
        )}

        {/* Error State */}
        {searchState.error && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] animate-fade-in">
             <div className="bg-red-500/10 p-6 rounded-3xl border border-red-500/20 text-center max-w-lg">
               <Icons.CloudLightning size={48} className="text-red-400 mx-auto mb-4" />
               <h3 className="text-xl font-bold text-white mb-2">Oops! Flight Delayed.</h3>
               <p className="text-gray-300 mb-6">{searchState.error}</p>
               <button 
                 onClick={() => handleSearch()}
                 className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-2 rounded-xl transition-colors font-bold border border-white/10"
               >
                 Try Again
               </button>
             </div>
          </div>
        )}

        {/* Results View */}
        {searchState.data && !searchState.isLoading && (
          <div className="animate-slide-up pb-20">
            {/* Hero Header */}
            <div className="relative w-full h-[400px] rounded-3xl overflow-hidden mb-8 group shadow-2xl border border-white/5">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent z-10"></div>
              {searchState.data.imageUrl ? (
                <img 
                  src={searchState.data.imageUrl} 
                  alt={searchState.data.destination} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
                />
              ) : (
                <div 
                   className="w-full h-full flex items-center justify-center"
                   style={{ backgroundColor: accentColor }}
                >
                   <Icons.Camera size={64} className="text-white/20" />
                </div>
              )}
              
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-sm font-bold text-white mb-3 border border-white/10">
                       {searchState.data.greeting} 👋
                    </span>
                    <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-2 drop-shadow-lg">
                      {searchState.data.destination}
                    </h1>
                    <p className="text-xl text-gray-200 font-light flex items-center gap-2">
                       <Icons.MapPin size={18} /> {searchState.data.country}
                       <span className="mx-2 text-white/30">•</span>
                       <span className="capitalize">{searchState.data.vibe} Vibe</span>
                    </p>
                  </div>
                  <div className="flex gap-3">
                     <div className="bg-black/40 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-center min-w-[80px]">
                        <div className="text-xs text-gray-400 uppercase font-bold mb-1">Temp</div>
                        <div className="text-xl font-bold text-white">{searchState.data.currentWeather?.temp ?? '--'}°</div>
                     </div>
                     <div className="bg-black/40 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-center min-w-[80px]">
                        <div className="text-xs text-gray-400 uppercase font-bold mb-1">Currency</div>
                        <div className="text-xl font-bold text-white">{searchState.data.currency?.code ?? '---'}</div>
                     </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex overflow-x-auto pb-4 gap-2 mb-8 scrollbar-hide">
              {tabs.map((tab) => {
                 const isActive = activeTab === tab.id;
                 const Icon = tab.icon;
                 return (
                   <button
                     key={tab.id}
                     onClick={() => setActiveTab(tab.id as TabType)}
                     className={`
                       flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all whitespace-nowrap
                       ${isActive 
                         ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                         : 'bg-gray-800/50 text-gray-400 hover:bg-gray-800 hover:text-white border border-white/5'}
                     `}
                   >
                     <Icon size={18} />
                     {tab.label}
                   </button>
                 );
              })}
            </div>

            {/* Tab Content */}
            <div className="min-h-[500px]">
               {activeTab === 'overview' && (
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
                    <div className="md:col-span-2 space-y-6">
                       {/* Map Description */}
                       <div className="bg-gray-800/40 backdrop-blur-md p-6 rounded-3xl border border-white/10">
                          <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                             <Icons.Info className="text-gray-400" size={20} /> About the Area
                          </h3>
                          <p className="text-gray-300 leading-relaxed">
                            {searchState.data.mapDescription}
                          </p>
                       </div>

                       {/* Workshops / Activities */}
                       <div className="bg-gray-800/40 backdrop-blur-md p-6 rounded-3xl border border-white/10">
                          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                             <Icons.Compass className="text-purple-400" size={20} /> Local Experiences
                          </h3>
                          <div className="grid sm:grid-cols-2 gap-4">
                             {searchState.data.workshops?.map((w, i) => (
                               <div key={i} className="bg-gray-700/30 p-4 rounded-2xl hover:bg-gray-700/50 transition-colors border border-white/5">
                                  <h4 className="font-bold text-white mb-1">{w.name}</h4>
                                  <p className="text-sm text-gray-400">{w.description}</p>
                               </div>
                             ))}
                          </div>
                       </div>

                       {/* Tips Grid */}
                       <div className="grid sm:grid-cols-2 gap-4">
                          <div className="bg-gray-800/40 backdrop-blur-md p-5 rounded-3xl border border-white/10">
                             <div className="flex items-center gap-2 mb-2 text-yellow-400 font-bold">
                               <Icons.Utensils size={18} /> Food
                             </div>
                             <p className="text-sm text-gray-300">{searchState.data.tips?.food}</p>
                          </div>
                          <div className="bg-gray-800/40 backdrop-blur-md p-5 rounded-3xl border border-white/10">
                             <div className="flex items-center gap-2 mb-2 text-green-400 font-bold">
                               <Icons.ShieldCheck size={18} /> Safety
                             </div>
                             <p className="text-sm text-gray-300">{searchState.data.tips?.safety}</p>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-6">
                       <Attractions attractions={searchState.data.attractions || []} themeColor={accentColor} />
                    </div>
                 </div>
               )}

               {activeTab === 'itinerary' && searchState.data.itinerary && (
                 <div className="h-full animate-fade-in">
                    <Itinerary itinerary={searchState.data.itinerary} themeColor={accentColor} />
                 </div>
               )}

               {activeTab === 'weather' && searchState.data.currentWeather && (
                 <div className="max-w-3xl mx-auto animate-fade-in">
                    <WeatherWidget 
                      current={searchState.data.currentWeather} 
                      forecast={searchState.data.forecast || []} 
                      themeColor={accentColor} 
                    />
                 </div>
               )}

               {activeTab === 'currency' && searchState.data.currency && (
                  <div className="max-w-xl mx-auto animate-fade-in h-[500px]">
                    <CurrencyWidget currency={searchState.data.currency} themeColor={accentColor} />
                  </div>
               )}

               {activeTab === 'map' && searchState.data.coordinates && (
                 <div className="h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl border border-white/10 animate-fade-in relative bg-gray-900">
                    <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur text-white px-4 py-2 rounded-xl text-sm font-bold pointer-events-none">
                       Satellite View
                    </div>
                    {/* Using simple embed API which is more robust than complex internal params */}
                    <iframe
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                      src={`https://maps.google.com/maps?q=${searchState.data.coordinates.lat},${searchState.data.coordinates.lng}&t=k&z=15&ie=UTF8&iwloc=&output=embed`}
                    ></iframe>
                 </div>
               )}
            </div>

            {/* Chat Widget */}
            <ChatWidget 
               destination={searchState.data.destination}
               country={searchState.data.country}
               greeting={searchState.data.greeting}
               themeColor={accentColor}
            />
          </div>
        )}
      </div>

      {/* API Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-gray-900 border border-gray-700/80 w-full max-w-md rounded-3xl p-6 shadow-2xl animate-scale-in text-left">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Icons.Key className="text-blue-400" />
                Gemini AI Configuration
              </h3>
              <button 
                onClick={() => setShowKeyModal(false)}
                className="text-gray-400 hover:text-white hover:bg-gray-800 p-1.5 rounded-full transition-colors"
              >
                <Icons.X size={18} />
              </button>
            </div>
            
            <p className="text-gray-300 text-sm mb-4 leading-relaxed">
              Unlock the full potential of **Wanderlust AI**. Entering a Google Gemini API key activates real-time custom itineraries, dynamic travel tips, and the interactive Local AI Guide chatbot.
            </p>
            
            <div className="mb-4 p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 text-xs text-blue-300 space-y-2">
              <div className="flex gap-2">
                <Icons.Info size={16} className="flex-shrink-0" />
                <span>
                  <strong>Standard (Free) Mode Active:</strong> Out-of-the-box, the app uses keyless geocoding (OpenStreetMap) and dynamic photo matching (Wikimedia) to load maps and beautiful pictures for any city.
                </span>
              </div>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              saveApiKey(apiKeyInput);
              setIsKeySaved(!!apiKeyInput.trim());
              setShowKeyModal(false);
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-bold mb-2">Gemini API Key</label>
                  <input 
                    type="password"
                    value={apiKeyInput}
                    onChange={(e) => setApiKeyInput(e.target.value)}
                    placeholder="Enter your API Key (AIzaSy...)"
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                
                <div className="text-xs text-gray-500 flex justify-between items-center">
                  <span>Your key is stored securely in your browser's local storage.</span>
                  <a 
                    href="https://aistudio.google.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-400 hover:underline flex items-center gap-1 font-bold animate-pulse"
                  >
                    Get Key <Icons.ArrowRight size={12} />
                  </a>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      saveApiKey('');
                      setApiKeyInput('');
                      setIsKeySaved(false);
                      setShowKeyModal(false);
                    }}
                    className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 py-3 rounded-xl text-sm font-bold border border-white/5 transition-all"
                  >
                    Clear Key
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl text-sm font-bold shadow-lg hover:shadow-blue-500/20 transition-all"
                  >
                    Save & Activate
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;