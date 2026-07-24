import React, { useMemo } from 'react';

interface CountryEffectProps {
  country: string;
}

const CountryEffect: React.FC<CountryEffectProps> = ({ country }) => {
  const getParticle = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('canada')) return '🍁';
    if (lower.includes('japan')) return '🌸';
    if (lower.includes('china')) return '🏮';
    if (lower.includes('us') || lower.includes('america') || lower.includes('usa')) return '🦅'; // Or 🗽
    if (lower.includes('uk') || lower.includes('britain') || lower.includes('london')) return '🌧️';
    if (lower.includes('france') || lower.includes('paris')) return '🥐';
    if (lower.includes('italy') || lower.includes('rome')) return '🍕';
    if (lower.includes('india')) return '🪔';
    if (lower.includes('egypt')) return '🐪';
    if (lower.includes('brazil')) return '🌿';
    if (lower.includes('australia')) return '🐨';
    if (lower.includes('mexico')) return '🌮';
    if (lower.includes('iceland') || lower.includes('greenland') || lower.includes('switzerland')) return '❄️';
    if (lower.includes('germany')) return '🍺';
    if (lower.includes('spain')) return '💃';
    return '✨'; // Default sparkle
  };

  const particleChar = getParticle(country);
  
  // Create static random values for particles so they don't re-render constantly
  const particles = useMemo(() => {
    return Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // %
      duration: 5 + Math.random() * 10, // seconds
      delay: Math.random() * 5, // seconds
      size: 1 + Math.random() * 1.5, // rem
      opacity: 0.3 + Math.random() * 0.5
    }));
  }, [country]);

  return (
    <div className="particle-container">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}rem`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: p.opacity,
          }}
        >
          {particleChar}
        </div>
      ))}
    </div>
  );
};

export default CountryEffect;