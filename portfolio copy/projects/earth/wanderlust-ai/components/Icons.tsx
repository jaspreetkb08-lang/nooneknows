import {
  MapPin,
  Calendar,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudSun,
  Thermometer,
  Camera,
  Coffee,
  Compass,
  Utensils,
  ShieldCheck,
  Info,
  Search,
  ArrowRight,
  Wind,
  Droplets,
  Clock,
  Map as MapIcon,
  MessageCircle,
  Send,
  X,
  Minimize2,
  User,
  Bot,
  Banknote,
  Coins,
  Repeat,
  LogOut
} from 'lucide-react';

export const Icons = {
  MapPin,
  Calendar,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudSun,
  Thermometer,
  Camera,
  Coffee,
  Compass,
  Utensils,
  ShieldCheck,
  Info,
  Search,
  ArrowRight,
  Wind,
  Droplets,
  Clock,
  Map: MapIcon,
  MessageCircle,
  Send,
  X,
  Minimize2,
  User,
  Bot,
  Banknote,
  Coins,
  Repeat,
  LogOut
};

export const WeatherIcon = ({ type, className }: { type: string, className?: string }) => {
  const props = { className: className || "w-6 h-6" };
  switch (type) {
    case 'sunny': return <Icons.Sun {...props} className={`${props.className} text-yellow-500`} />;
    case 'cloudy': return <Icons.Cloud {...props} className={`${props.className} text-gray-400`} />;
    case 'rainy': return <Icons.CloudRain {...props} className={`${props.className} text-blue-400`} />;
    case 'snowy': return <Icons.CloudSnow {...props} className={`${props.className} text-blue-200`} />;
    case 'stormy': return <Icons.CloudLightning {...props} className={`${props.className} text-purple-500`} />;
    case 'partly-cloudy': return <Icons.CloudSun {...props} className={`${props.className} text-orange-300`} />;
    default: return <Icons.Sun {...props} />;
  }
};