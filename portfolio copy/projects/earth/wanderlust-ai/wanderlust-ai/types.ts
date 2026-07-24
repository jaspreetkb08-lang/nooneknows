export interface WeatherDay {
  date: string;
  dayName: string;
  temp: number;
  condition: string;
  icon: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'stormy' | 'partly-cloudy';
}

export interface Attraction {
  name: string;
  benefit: string;
  type: string;
}

export interface Activity {
  name: string;
  description: string;
}

export interface ItineraryItem {
  time: string;
  activity: string;
  location?: string;
}

export interface DayItinerary {
  day: number;
  theme: string;
  schedule: ItineraryItem[];
}

export interface LocalTips {
  travel: string;
  food: string;
  safety: string;
  culture: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface CurrencyInfo {
  name: string;
  code: string;
  symbol: string;
  rateToUSD: number; // e.g. 1 USD = X Local Currency
}

export interface DestinationData {
  destination: string;
  country: string;
  greeting: string;
  localLanguage: string;
  themeColor: string; // Hex code
  vibe: string;
  mapDescription: string;
  coordinates: Coordinates;
  imageUrl?: string; // Base64 image
  currentWeather: WeatherDay;
  forecast: WeatherDay[];
  attractions: Attraction[];
  workshops: Activity[];
  itinerary: DayItinerary[];
  tips: LocalTips;
  currency: CurrencyInfo;
}

export interface SearchState {
  query: string;
  days: number;
  isLoading: boolean;
  error: string | null;
  data: DestinationData | null;
}