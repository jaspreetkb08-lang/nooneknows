import { GoogleGenAI, Type } from "@google/genai";
import { DestinationData } from "../types";

// Curated stock landscape photography for top popular travel destinations
const CURATED_IMAGES: Record<string, string> = {
  "paris": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200&auto=format&fit=crop",
  "tokyo": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1200&auto=format&fit=crop",
  "kyoto": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop",
  "new york": "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=1200&auto=format&fit=crop",
  "san francisco": "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?q=80&w=1200&auto=format&fit=crop",
  "london": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1200&auto=format&fit=crop",
  "rome": "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1200&auto=format&fit=crop",
  "venice": "https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=1200&auto=format&fit=crop",
  "barcelona": "https://images.unsplash.com/photo-1583422409516-2915077804a8?q=80&w=1200&auto=format&fit=crop",
  "madrid": "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=1200&auto=format&fit=crop",
  "sydney": "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=1200&auto=format&fit=crop",
  "melbourne": "https://images.unsplash.com/photo-1514395462725-fb4566210144?q=80&w=1200&auto=format&fit=crop",
  "rio de janeiro": "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=1200&auto=format&fit=crop",
  "bangkok": "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=1200&auto=format&fit=crop",
  "phuket": "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=1200&auto=format&fit=crop",
  "bali": "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
  "dubai": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop",
  "cape town": "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=1200&auto=format&fit=crop",
  "cairo": "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=1200&auto=format&fit=crop",
  "reykjavik": "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?q=80&w=1200&auto=format&fit=crop",
  "santorini": "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200&auto=format&fit=crop",
  "zurich": "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?q=80&w=1200&auto=format&fit=crop",
  "singapore": "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1200&auto=format&fit=crop",
  "istanbul": "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=1200&auto=format&fit=crop",
  "seoul": "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=1200&auto=format&fit=crop",
  "mumbai": "https://images.unsplash.com/photo-1562240020-ce31ccb0fa7d?q=80&w=1200&auto=format&fit=crop",
  "mexico city": "https://images.unsplash.com/photo-1512813583145-ac554ac82e8a?q=80&w=1200&auto=format&fit=crop",
  "amsterdam": "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
  "berlin": "https://images.unsplash.com/photo-1560969184-10fe8719e047?q=80&w=1200&auto=format&fit=crop",
  "vancouver": "https://images.unsplash.com/photo-1559511260-66a654ae982a?q=80&w=1200&auto=format&fit=crop",
  "toronto": "https://images.unsplash.com/photo-1517935706615-2717063c2225?q=80&w=1200&auto=format&fit=crop",
  "banff": "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?q=80&w=1200&auto=format&fit=crop",
  "edinburgh": "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=1200&auto=format&fit=crop",
  "munich": "https://images.unsplash.com/photo-1595853035070-59a39fe84de3?q=80&w=1200&auto=format&fit=crop"
};

// Initialize Gemini Client safely with dynamic localStorage checking
export const getApiKey = (): string => {
  if (typeof window !== 'undefined' && window.localStorage) {
    const stored = window.localStorage.getItem('VITE_GEMINI_API_KEY');
    if (stored && stored.trim() !== '') return stored.trim();
  }
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_GEMINI_API_KEY) {
    return import.meta.env.VITE_GEMINI_API_KEY;
  }
  if (typeof process !== 'undefined' && process.env && process.env.VITE_GEMINI_API_KEY) {
    return process.env.VITE_GEMINI_API_KEY;
  }
  return '';
};

// Local cache for the SDK client
let cachedApiKey = getApiKey();
let aiClient = new GoogleGenAI({ apiKey: cachedApiKey });

export const getAiClient = (): GoogleGenAI => {
  const currentKey = getApiKey();
  if (currentKey !== cachedApiKey) {
    cachedApiKey = currentKey;
    aiClient = new GoogleGenAI({ apiKey: cachedApiKey });
  }
  return aiClient;
};

export const saveApiKey = (key: string): void => {
  if (typeof window !== 'undefined' && window.localStorage) {
    const cleanKey = key.trim();
    if (cleanKey) {
      window.localStorage.setItem('VITE_GEMINI_API_KEY', cleanKey);
    } else {
      window.localStorage.removeItem('VITE_GEMINI_API_KEY');
    }
  }
};

const destinationSchema = {
  type: Type.OBJECT,
  properties: {
    destination: { type: Type.STRING, description: "The full name of the city/place." },
    country: { type: Type.STRING, description: "The country name." },
    greeting: { type: Type.STRING, description: "The common local greeting word or phrase in the local language (e.g., Namaste, Konnichiwa, Bonjour)." },
    localLanguage: { type: Type.STRING, description: "The name of the primary local language." },
    themeColor: { type: Type.STRING, description: "A valid hex color code that represents the vibe of the country." },
    vibe: { type: Type.STRING, description: "A short keyword describing the atmosphere." },
    mapDescription: { type: Type.STRING, description: "A detailed paragraph describing the geographical location and area context without using URLs." },
    coordinates: {
      type: Type.OBJECT,
      properties: {
        lat: { type: Type.NUMBER },
        lng: { type: Type.NUMBER }
      }
    },
    currency: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING, description: "The name of the currency (e.g. Euro, Yen)." },
        code: { type: Type.STRING, description: "The 3-letter currency code (e.g. EUR, JPY)." },
        symbol: { type: Type.STRING, description: "The symbol of the currency." },
        rateToUSD: { type: Type.NUMBER, description: "Approximate exchange rate: 1 USD equals how much local currency?" }
      }
    },
    currentWeather: {
      type: Type.OBJECT,
      properties: {
        date: { type: Type.STRING },
        dayName: { type: Type.STRING },
        temp: { type: Type.NUMBER },
        condition: { type: Type.STRING },
        icon: { type: Type.STRING, enum: ['sunny', 'cloudy', 'rainy', 'snowy', 'stormy', 'partly-cloudy'] }
      }
    },
    forecast: {
      type: Type.ARRAY,
      description: "A 7-day weather forecast.",
      items: {
        type: Type.OBJECT,
        properties: {
          date: { type: Type.STRING },
          dayName: { type: Type.STRING },
          temp: { type: Type.NUMBER },
          condition: { type: Type.STRING },
          icon: { type: Type.STRING, enum: ['sunny', 'cloudy', 'rainy', 'snowy', 'stormy', 'partly-cloudy'] }
        }
      }
    },
    attractions: {
      type: Type.ARRAY,
      description: "Top 5 local attractions.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          benefit: { type: Type.STRING, description: "Short benefit or reason to visit." },
          type: { type: Type.STRING, description: "Category like 'Historic', 'Nature', 'Food'" }
        }
      }
    },
    workshops: {
      type: Type.ARRAY,
      description: "Local fun workshops or unique activities.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING }
        }
      }
    },
    itinerary: {
      type: Type.ARRAY,
      description: "Day-by-day itinerary.",
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.NUMBER },
          theme: { type: Type.STRING, description: "Theme for the day (e.g., Historical Tour, Food Walk)." },
          schedule: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                time: { type: Type.STRING },
                activity: { type: Type.STRING },
                location: { type: Type.STRING }
              }
            }
          }
        }
      }
    },
    tips: {
      type: Type.OBJECT,
      properties: {
        travel: { type: Type.STRING },
        food: { type: Type.STRING },
        safety: { type: Type.STRING },
        culture: { type: Type.STRING }
      }
    }
  }
};

interface GeocodeResult {
  lat: number;
  lng: number;
  country: string;
}

// 1. Dynamic Geocoding via OpenStreetMap's Nominatim
export const geocodeDestination = async (query: string): Promise<GeocodeResult> => {
  try {
    const cleanQuery = query.split(',')[0].trim();
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`;
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'WanderlustAI-Travel-App/1.0 (contact: travel@wanderlustai.io)'
      }
    });
    const data = await response.json();
    if (data && data[0]) {
      const lat = parseFloat(data[0].lat);
      const lng = parseFloat(data[0].lon);
      const displayName = data[0].display_name || "";
      
      const parts = displayName.split(',');
      const country = parts[parts.length - 1].trim();
      
      return { lat, lng, country };
    }
  } catch (error) {
    console.error("OSM Nominatim Geocoding error:", error);
  }

  // Robust Coordinate Fallback Dictionary
  const q = query.toLowerCase();
  if (q.includes('tokyo') || q.includes('japan')) return { lat: 35.6762, lng: 139.6503, country: "Japan" };
  if (q.includes('kyoto')) return { lat: 35.0116, lng: 135.7681, country: "Japan" };
  if (q.includes('paris') || q.includes('france')) return { lat: 48.8566, lng: 2.3522, country: "France" };
  if (q.includes('rome') || q.includes('italy')) return { lat: 41.9028, lng: 12.4964, country: "Italy" };
  if (q.includes('venice')) return { lat: 45.4408, lng: 12.3155, country: "Italy" };
  if (q.includes('london') || q.includes('uk')) return { lat: 51.5074, lng: -0.1278, country: "United Kingdom" };
  if (q.includes('new york') || q.includes('usa')) return { lat: 40.7128, lng: -74.0060, country: "United States" };
  if (q.includes('san francisco')) return { lat: 37.7749, lng: -122.4194, country: "United States" };
  if (q.includes('india') || q.includes('mumbai') || q.includes('delhi')) return { lat: 19.0760, lng: 72.8777, country: "India" };
  if (q.includes('canada') || q.includes('toronto')) return { lat: 43.6532, lng: -79.3832, country: "Canada" };
  if (q.includes('vancouver')) return { lat: 49.2827, lng: -123.1207, country: "Canada" };
  if (q.includes('sydney') || q.includes('australia')) return { lat: -33.8688, lng: 151.2093, country: "Australia" };
  if (q.includes('cairo') || q.includes('egypt')) return { lat: 30.0444, lng: 31.2357, country: "Egypt" };
  if (q.includes('dubai') || q.includes('uae')) return { lat: 25.2048, lng: 55.2708, country: "United Arab Emirates" };

  return { lat: 0, lng: 0, country: "Destination" };
};

// 2. Dynamic Image search via Wikimedia Commons
export const fetchWikimediaImage = async (query: string): Promise<string | null> => {
  try {
    const searchUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&prop=imageinfo&iiprop=url&format=json&origin=*&gsrlimit=10`;
    const response = await fetch(searchUrl);
    const data = await response.json();
    
    if (data && data.query && data.query.pages) {
      const pages = Object.values(data.query.pages) as any[];
      const validImages = [];
      
      for (const page of pages) {
        if (page.imageinfo && page.imageinfo[0] && page.imageinfo[0].url) {
          const url = page.imageinfo[0].url;
          const lowerUrl = url.toLowerCase();
          
          // Filter out typical icons, coats of arms, flags, or maps
          if (
            (lowerUrl.endsWith('.jpg') || lowerUrl.endsWith('.jpeg') || lowerUrl.endsWith('.png')) &&
            !lowerUrl.includes('flag') &&
            !lowerUrl.includes('map') &&
            !lowerUrl.includes('coat_of_arms') &&
            !lowerUrl.includes('shield') &&
            !lowerUrl.includes('logo') &&
            !lowerUrl.includes('seal') &&
            !lowerUrl.includes('icon') &&
            !lowerUrl.includes('silhouette') &&
            !lowerUrl.includes('diagram')
          ) {
            validImages.push(url);
          }
        }
      }
      
      if (validImages.length > 0) {
        return validImages[0];
      }
      
      // Fallback to first available file
      for (const page of pages) {
        if (page.imageinfo && page.imageinfo[0] && page.imageinfo[0].url) {
          return page.imageinfo[0].url;
        }
      }
    }
  } catch (error) {
    console.error("Wikimedia Commons query failed:", error);
  }
  return null;
};

// Dynamic Image resolution combining Curated stock & Wikimedia Commons
export const fetchDestinationImage = async (query: string): Promise<string> => {
  const q = query.toLowerCase();
  
  // 1. Curated HD Stock Images
  for (const [key, url] of Object.entries(CURATED_IMAGES)) {
    if (q.includes(key)) {
      return url;
    }
  }
  
  // 2. Wikipedia Commons Real Media Search
  const wikiUrl = await fetchWikimediaImage(query);
  if (wikiUrl) {
    return wikiUrl;
  }
  
  // 3. General Fallback Landscape
  return "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200&auto=format&fit=crop";
};

interface CountryDetails {
  currency: {
    name: string;
    code: string;
    symbol: string;
    rateToUSD: number;
  };
  greeting: string;
  language: string;
  themeColor: string;
}

const COUNTRY_LOOKUP: Record<string, CountryDetails> = {
  "japan": {
    currency: { name: "Japanese Yen", code: "JPY", symbol: "¥", rateToUSD: 153.0 },
    greeting: "Konnichiwa", language: "Japanese", themeColor: "#f43f5e"
  },
  "france": {
    currency: { name: "Euro", code: "EUR", symbol: "€", rateToUSD: 0.92 },
    greeting: "Bonjour", language: "French", themeColor: "#3b82f6"
  },
  "germany": {
    currency: { name: "Euro", code: "EUR", symbol: "€", rateToUSD: 0.92 },
    greeting: "Hallo", language: "German", themeColor: "#f59e0b"
  },
  "italy": {
    currency: { name: "Euro", code: "EUR", symbol: "€", rateToUSD: 0.92 },
    greeting: "Ciao", language: "Italian", themeColor: "#10b981"
  },
  "spain": {
    currency: { name: "Euro", code: "EUR", symbol: "€", rateToUSD: 0.92 },
    greeting: "Hola", language: "Spanish", themeColor: "#f43f5e"
  },
  "united kingdom": {
    currency: { name: "British Pound", code: "GBP", symbol: "£", rateToUSD: 0.79 },
    greeting: "Hello", language: "English", themeColor: "#4f46e5"
  },
  "uk": {
    currency: { name: "British Pound", code: "GBP", symbol: "£", rateToUSD: 0.79 },
    greeting: "Hello", language: "English", themeColor: "#4f46e5"
  },
  "india": {
    currency: { name: "Indian Rupee", code: "INR", symbol: "₹", rateToUSD: 83.5 },
    greeting: "Namaste", language: "Hindi", themeColor: "#f97316"
  },
  "united states": {
    currency: { name: "US Dollar", code: "USD", symbol: "$", rateToUSD: 1.0 },
    greeting: "Hello", language: "English", themeColor: "#0284c7"
  },
  "usa": {
    currency: { name: "US Dollar", code: "USD", symbol: "$", rateToUSD: 1.0 },
    greeting: "Hello", language: "English", themeColor: "#0284c7"
  },
  "canada": {
    currency: { name: "Canadian Dollar", code: "CAD", symbol: "C$", rateToUSD: 1.36 },
    greeting: "Hello", language: "English/French", themeColor: "#ef4444"
  },
  "australia": {
    currency: { name: "Australian Dollar", code: "AUD", symbol: "A$", rateToUSD: 1.52 },
    greeting: "G'day", language: "English", themeColor: "#059669"
  },
  "china": {
    currency: { name: "Chinese Yuan", code: "CNY", symbol: "¥", rateToUSD: 7.23 },
    greeting: "Nǐ hǎo", language: "Chinese", themeColor: "#dc2626"
  },
  "singapore": {
    currency: { name: "Singapore Dollar", code: "SGD", symbol: "S$", rateToUSD: 1.36 },
    greeting: "Hello", language: "English/Malay", themeColor: "#e11d48"
  },
  "switzerland": {
    currency: { name: "Swiss Franc", code: "CHF", symbol: "CHF", rateToUSD: 0.91 },
    greeting: "Grüezi", language: "German/French", themeColor: "#be123c"
  },
  "south korea": {
    currency: { name: "South Korean Won", code: "KRW", symbol: "₩", rateToUSD: 1370.0 },
    greeting: "Annyeonghaseyo", language: "Korean", themeColor: "#2563eb"
  },
  "turkey": {
    currency: { name: "Turkish Lira", code: "TRY", symbol: "₺", rateToUSD: 32.2 },
    greeting: "Merhaba", language: "Turkish", themeColor: "#b91c1c"
  },
  "egypt": {
    currency: { name: "Egyptian Pound", code: "EGP", symbol: "E£", rateToUSD: 47.0 },
    greeting: "Marhaban", language: "Arabic", themeColor: "#d97706"
  },
  "brazil": {
    currency: { name: "Brazilian Real", code: "BRL", symbol: "R$", rateToUSD: 5.15 },
    greeting: "Olá", language: "Portuguese", themeColor: "#16a34a"
  },
  "mexico": {
    currency: { name: "Mexican Peso", code: "MXN", symbol: "$", rateToUSD: 17.0 },
    greeting: "Hola", language: "Spanish", themeColor: "#0d9488"
  },
  "sweden": {
    currency: { name: "Swedish Krona", code: "SEK", symbol: "kr", rateToUSD: 10.9 },
    greeting: "Hej", language: "Swedish", themeColor: "#0284c7"
  },
  "south africa": {
    currency: { name: "South African Rand", code: "ZAR", symbol: "R", rateToUSD: 18.9 },
    greeting: "Sawubona", language: "Zulu/English", themeColor: "#059669"
  },
  "united arab emirates": {
    currency: { name: "UAE Dirham", code: "AED", symbol: "د.إ", rateToUSD: 3.67 },
    greeting: "Marhaban", language: "Arabic", themeColor: "#4f46e5"
  },
  "uae": {
    currency: { name: "UAE Dirham", code: "AED", symbol: "د.إ", rateToUSD: 3.67 },
    greeting: "Marhaban", language: "Arabic", themeColor: "#4f46e5"
  },
  "saudi arabia": {
    currency: { name: "Saudi Riyal", code: "SAR", symbol: "﷼", rateToUSD: 3.75 },
    greeting: "As-salamu alaykum", language: "Arabic", themeColor: "#15803d"
  }
};

export const getCountryDetails = (countryName: string): CountryDetails => {
  const name = countryName.toLowerCase();
  for (const [key, details] of Object.entries(COUNTRY_LOOKUP)) {
    if (name.includes(key)) {
      return details;
    }
  }
  return {
    currency: { name: "US Dollar", code: "USD", symbol: "$", rateToUSD: 1.0 },
    greeting: "Hello",
    language: "Local Language",
    themeColor: "#3b82f6"
  };
};

const getMockData = async (query: string, days: number): Promise<DestinationData> => {
  // 1. Geocode dynamically using OSM Nominatim
  const geo = await geocodeDestination(query);
  
  // 2. Fetch beautiful dynamic image of that place
  const imageUrl = await fetchDestinationImage(query);
  
  // 3. Resolve country details
  const countryDetails = getCountryDetails(geo.country);
  
  // 4. Generate dynamic weather based on latitude
  const baseTemp = Math.round(30 - Math.abs(geo.lat) * 0.4);
  const temp = Math.max(0, Math.min(baseTemp, 40));
  
  let condition = "Sunny";
  let icon: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'stormy' | 'partly-cloudy' = "sunny";
  if (Math.abs(geo.lat) > 50) {
    condition = "Cool & Crisp";
    icon = "cloudy";
  } else if (Math.abs(geo.lat) < 15) {
    condition = "Tropical & Humid";
    icon = "partly-cloudy";
  }

  const formattedCity = query.split(',')[0].trim().replace(/\b\w/g, c => c.toUpperCase());

  return {
    destination: formattedCity,
    country: geo.country,
    greeting: countryDetails.greeting,
    localLanguage: countryDetails.language,
    themeColor: countryDetails.themeColor,
    vibe: Math.abs(geo.lat) < 20 ? "Tropical" : Math.abs(geo.lat) > 45 ? "Historic" : "Vibrant",
    mapDescription: `Experience the breathtaking beauty of ${formattedCity}, situated in ${geo.country}. This interactive guidebook provides key insights, local currency details, real-time satellite maps, and tailored travel itineraries. (Mock Mode Active - Add a Gemini API Key to enable complete AI-generated custom plans)`,
    coordinates: { lat: geo.lat, lng: geo.lng },
    imageUrl: imageUrl,
    currentWeather: { date: "Today", dayName: "Mon", temp: temp, condition: condition, icon: icon },
    forecast: Array.from({ length: 7 }).map((_, i) => {
      const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      const offsetTemp = temp + (i % 3) - 1;
      return {
        date: `Day ${i+1}`,
        dayName: daysOfWeek[i % 7],
        temp: offsetTemp,
        condition: condition,
        icon: icon
      };
    }),
    attractions: [
      { name: `${formattedCity} City Center`, benefit: "Vibrant shopping and local architecture", type: "Culture" },
      { name: `Historical Landmarks`, benefit: "Explore rich history and ancient heritage sites", type: "Historic" },
      { name: `Scenic Viewpoint`, benefit: "Panoramic views of the surrounding landscape", type: "Nature" },
      { name: `Local Public Park`, benefit: "Relaxing nature strolls and peaceful gardens", type: "Nature" },
      { name: `Culinary Market`, benefit: "Sample authentic regional food and delicious street bites", type: "Food" }
    ],
    workshops: [
      { name: `Traditional Art & Craft Class`, description: `Learn time-honored artisanal techniques native to ${geo.country}` },
      { name: `Local Culinary Experience`, description: `Step-by-step masterclass preparing authentic recipes with local chefs` }
    ],
    itinerary: Array.from({ length: days }).map((_, i) => ({
      day: i + 1,
      theme: i === 0 ? "City Exploration & Introduction" : i === 1 ? "Cultural Landmarks & Local Flavors" : "Scenic Nature Day & Sightseeing",
      schedule: [
        { time: "09:00 AM", activity: `Morning sightseeing stroll through ${formattedCity} center`, location: "Town Square" },
        { time: "12:30 PM", activity: "Traditional lunch at a highly-rated local cafe", location: "Historic Quarter" },
        { time: "03:00 PM", activity: "Interactive visit to famous local museum and galleries", location: "Cultural Center" },
        { time: "07:00 PM", activity: "Delicious dinner featuring authentic regional delicacies", location: "Grand Market" }
      ]
    })),
    tips: {
      travel: "Leverage convenient local public transit; it's highly recommended and cost-effective.",
      food: `Be sure to try authentic street food and regional specialties of ${geo.country}.`,
      safety: "Keep your personal items secure and stay aware in busy sightseeing hubs.",
      culture: `Greet locals using their warm greeting "${countryDetails.greeting}" to show cultural respect.`
    },
    currency: countryDetails.currency
  };
};

export const fetchTravelData = async (query: string, days: number = 1): Promise<DestinationData> => {
  const currentKey = getApiKey();
  if (!currentKey || currentKey === 'PLACEHOLDER_API_KEY') {
    console.warn("Using placeholder API key. Returning dynamic geocoded mock data.");
    return await getMockData(query, days);
  }

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const ai = getAiClient();

  try {
    // Parallelize Data, Image, and Geocoding calls for extreme speed and precision
    const [dataResponse, imageResponse, geoResult] = await Promise.all([
      ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are an expert travel agent. The user wants to visit "${query}" for ${days} days. 
        Today is ${today}. 
        Generate a detailed travel plan including real-time-like estimated weather for today and the next 7 days based on the season.
        Include top 5 attractions, local workshops, and a detailed ${days}-day itinerary (Day 1 to Day ${days}).
        Include cultural tips, local greeting, language, and currency details (including approximate exchange rate to USD).
        Ensure the themeColor matches the destination's vibe.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: destinationSchema,
        },
      }),
      ai.models.generateImages({
        model: 'imagen-3.0-generate-002',
        prompt: `A photorealistic, cinematic, wide-angle 4k header image of ${query}, capturing the essence of the location. High quality travel photography.`,
        config: {
          numberOfImages: 1,
          outputMimeType: "image/jpeg",
          aspectRatio: "16:9"
        }
      }).catch(e => {
        console.warn("Imagen generation failed, falling back to stock/Wikimedia:", e);
        return null;
      }),
      geocodeDestination(query).catch(() => null)
    ]);

    const text = dataResponse.text;
    if (!text) throw new Error("No data received from AI.");
    
    let cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();

    let data: DestinationData;
    try {
        data = JSON.parse(cleanText) as DestinationData;
    } catch (parseError) {
        console.error("JSON Parse Error:", parseError, text);
        throw new Error("Received malformed data from AI.");
    }

    // Merge high-precision geocoding details from OpenStreetMap Nominatim
    if (geoResult) {
      data.coordinates = { lat: geoResult.lat, lng: geoResult.lng };
      if (!data.country || data.country === 'Unknown Country' || data.country === 'Mock Country') {
        data.country = geoResult.country;
      }
    }

    // Extract Imagen photo
    let imageUrl = '';
    if (imageResponse && imageResponse.generatedImages && imageResponse.generatedImages[0]) {
       const img = imageResponse.generatedImages[0];
       if (img.image && img.image.imageBytes) {
          imageUrl = `data:image/jpeg;base64,${img.image.imageBytes}`;
       }
    }
    
    // Auto-fallback to Unsplash/Wikimedia photo if Imagen failed
    if (!imageUrl) {
      imageUrl = await fetchDestinationImage(query);
    }
    
    data.imageUrl = imageUrl;
    return data;

  } catch (error: any) {
    console.warn("Gemini API Error, falling back to dynamic mock data:", error);
    return await getMockData(query, days);
  }
};

export const createChatSession = (destination: string, country: string) => {
   const currentKey = getApiKey();
   if (!currentKey || currentKey === 'PLACEHOLDER_API_KEY') {
     return {
       sendMessage: async () => ({
         text: "Guide: You are currently running Wanderlust AI in Mock Mode. Please click the Settings icon in the navigation bar to add a valid Google Gemini API Key and unlock real-time guide chatting!"
       })
     } as any;
   }
   
   const ai = getAiClient();
   return ai.chats.create({
     model: 'gemini-2.5-flash',
     config: {
       systemInstruction: `You are a knowledgeable and friendly local travel guide for ${destination}, ${country}. 
       Keep your answers helpful, concise, and focused on travel advice for this specific location.
       Adopt a tone that fits the vibe of the place.
       Use the local cultural context where appropriate.`
     }
   });
};