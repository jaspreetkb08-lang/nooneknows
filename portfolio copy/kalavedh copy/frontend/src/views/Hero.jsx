import React from 'react';
import { Calendar, Compass, BookOpen, User, Paintbrush, Sparkles } from 'lucide-react';
import StarryCard from '../components/StarryCard';

const Hero = ({ onNavigate }) => {
  const navTiles = [
    {
      id: 'sessions',
      title: 'Explore Sessions',
      desc: 'Book digital sessions or physical events at partner museums and cafes.',
      icon: Calendar,
      accent: 'var(--color-teal)',
    },
    {
      id: 'consultancy',
      title: 'Book 1-on-1 Session',
      desc: 'Connect with a certified art therapist for a customized, deep-focus personal healing session.',
      icon: Sparkles,
      accent: 'var(--color-yellow)',
    },
    {
      id: 'prompt',
      title: 'Daily Art Prompt',
      desc: 'Experience our digital canvas sketchpad for visual meditation.',
      icon: Paintbrush,
      accent: 'var(--color-yellow)',
    },
    {
      id: 'journal',
      title: 'Wellness Space',
      desc: 'Track your bookings, logged moods, and review your saved drawings.',
      icon: BookOpen,
      accent: 'var(--color-teal)',
    },
    {
      id: 'community',
      title: 'Connect with Me',
      desc: 'Read my therapist profile bio and send direct session inquiries.',
      icon: User,
      accent: 'var(--color-yellow)',
    },
    {
      id: 'discovery',
      title: 'Discovery Venues',
      desc: 'Explore the cafes and galleries hosting physical art therapy workshops.',
      icon: Compass,
      accent: 'var(--color-teal)',
    },
  ];

  return (
    <div
      style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '100px 20px 60px 20px',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div
        className="stagger-in"
        style={{
          width: '100%',
          maxWidth: '920px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {/* Main Brand Title */}
        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: 'clamp(2.8rem, 7vw, 5rem)',
            fontWeight: 400,
            letterSpacing: '3px',
            background: 'linear-gradient(135deg, #ffffff 40%, var(--color-yellow) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 45px rgba(246, 224, 94, 0.25)',
            marginBottom: '16px',
            animation: 'slow-pulse 8s ease-in-out infinite',
          }}
        >
          K a l a á v e d h
        </h1>

        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 'clamp(0.95rem, 2.2vw, 1.25rem)',
            color: 'var(--color-secondary)',
            letterSpacing: '1px',
            fontWeight: 300,
            maxWidth: '680px',
            lineHeight: 1.6,
            marginBottom: '44px',
            textShadow: '0 2px 8px rgba(3, 5, 21, 0.8)',
          }}
        >
          An immersive art therapy sanctuary designed to help you disconnect, paint, and heal. Book personalized physical sessions or practice visual meditation in your private space.
        </p>

        {/* Dashboard Grid Options using Canvas as Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '20px',
            width: '100%',
          }}
        >
          {navTiles.map((tile) => (
            <StarryCard
              key={tile.id}
              title={tile.title}
              desc={tile.desc}
              icon={tile.icon}
              accent={tile.accent}
              onClick={() => onNavigate(tile.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;

