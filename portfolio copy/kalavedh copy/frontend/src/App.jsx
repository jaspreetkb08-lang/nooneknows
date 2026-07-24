import React, { useState } from 'react';
import { Sparkles, Calendar, Compass, BookOpen, Users, Paintbrush, Home } from 'lucide-react';
import StarField from './components/StarField';
import GlassModal from './components/GlassModal';
import CanvasDraw from './components/CanvasDraw';

// Views
import Hero from './views/Hero';
import Sessions from './views/Sessions';
import Discovery from './views/Discovery';
import Community from './views/Community';
import Personal from './views/Personal';
import Consultancy from './views/Consultancy';

const BACKEND_URL = 'http://localhost:5001';

function App() {
  const [activeModal, setActiveModal] = useState(null); // 'sessions', 'prompt', 'journal', 'community', 'discovery', null
  const [drawingNotes, setDrawingNotes] = useState('');
  const [drawingMood, setDrawingMood] = useState('Peaceful');

  // Triggered when drawings are saved from the sketchpad
  const handleSaveDrawing = async (dataUrl) => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/journal`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
          mood: drawingMood,
          notes: drawingNotes || 'Meditation Canvas sketch.',
          drawing: dataUrl, // base64 representation
        }),
      });

      if (!res.ok) throw new Error('Network save error');

      // Reset variables and close drawing modal
      setDrawingNotes('');
      setDrawingMood('Peaceful');
      setActiveModal(null);

      // Auto open journal so they can see their drawing framed!
      setTimeout(() => {
        setActiveModal('journal');
      }, 1000);

    } catch (err) {
      alert('Could not save drawing to server: ' + err.message);
    }
  };

  const navItems = [
    { id: 'sessions', label: 'Sessions', icon: Calendar },
    { id: 'consultancy', label: '1-on-1 Therapy', icon: Sparkles },
    { id: 'discovery', label: 'Discovery', icon: Compass },
    { id: 'community', label: 'Connect', icon: Users },
    { id: 'journal', label: 'Wellness Space', icon: BookOpen },
    { id: 'prompt', label: 'Sketchpad', icon: Paintbrush },
  ];

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>

      {/* 1. Moving Starry Night Video Background with Optimized Seamless Looping */}
      <div className="video-background-container">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          style={{ background: '#030515' }} // Baseline loop match
        >
          <source src="/starry_night.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay" />
      </div>

      {/* 2. Interactive Star Particle Canvas overlay */}
      <StarField />

      {/* 3. Floating Navigation bar */}
      <nav className="floating-nav">
        <div className="nav-logo" onClick={() => setActiveModal(null)}>
          <Sparkles size={16} /> art
        </div>
        <div className="nav-links">
          <button
            className={`nav-item ${activeModal === null ? 'active' : ''}`}
            onClick={() => setActiveModal(null)}
          >
            <Home size={15} /> Home
          </button>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeModal === item.id ? 'active' : ''}`}
              onClick={() => setActiveModal(item.id)}
            >
              <item.icon size={15} /> {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* 4. Central Hero Landing page */}
      <Hero onNavigate={(id) => setActiveModal(id)} />

      {/* 5. Modals with Bloom Transitions */}

      {/* A. SESSIONS MODAL */}
      <GlassModal
        isOpen={activeModal === 'sessions'}
        onClose={() => setActiveModal(null)}
        title="Art Therapy Sessions"
      >
        <Sessions backendUrl={BACKEND_URL} />
      </GlassModal>

      {/* F. CONSULTANCY MODAL */}
      <GlassModal
        isOpen={activeModal === 'consultancy'}
        onClose={() => setActiveModal(null)}
        title="1-on-1 Art Therapy"
      >
        <Consultancy backendUrl={BACKEND_URL} />
      </GlassModal>

      {/* B. DISCOVERY MODAL */}
      <GlassModal
        isOpen={activeModal === 'discovery'}
        onClose={() => setActiveModal(null)}
        title="Discovery Venues"
      >
        <Discovery backendUrl={BACKEND_URL} />
      </GlassModal>

      {/* C. COMMUNITY MODAL (CONNECT PAGE) */}
      <GlassModal
        isOpen={activeModal === 'community'}
        onClose={() => setActiveModal(null)}
        title="Connect with art"
      >
        <Community backendUrl={BACKEND_URL} />
      </GlassModal>

      {/* D. WELLNESS JOURNAL (PERSONAL SPACE) MODAL */}
      <GlassModal
        isOpen={activeModal === 'journal'}
        onClose={() => setActiveModal(null)}
        title="Your Personal Space"
      >
        <Personal backendUrl={BACKEND_URL} />
      </GlassModal>

      {/* E. DAILY ART PROMPT SKETCHPAD MODAL */}
      <GlassModal
        isOpen={activeModal === 'prompt'}
        onClose={() => setActiveModal(null)}
        title="Daily Visual Meditation"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Prompt card */}
          <div
            className="glass"
            style={{
              padding: '16px 24px',
              borderLeft: '4px solid var(--color-teal)',
              background: 'rgba(0, 242, 254, 0.04)',
            }}
          >
            <h4 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-teal)', marginBottom: '4px' }}>
              Today's Creative Spark: "Swirling Currents"
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-secondary)', lineHeight: 1.4 }}>
              Close your eyes, breathe deeply, and draw swirling circles representing wind and flow. Pick soft blues, purples, or gold to map the motion of your thoughts. Let go of drawing objects; paint pure feeling.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
            }}
          >
            {/* Draw Pad */}
            <div style={{ flex: '2' }}>
              <CanvasDraw onSave={handleSaveDrawing} />
            </div>

            {/* Note & Mood Logger alongside Canvas */}
            <div
              className="glass"
              style={{
                flex: '1',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: 'fit-content',
              }}
            >
              <div>
                <h5 style={{ fontWeight: 600, marginBottom: '12px', color: '#fff' }}>Describe Your Creation</h5>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label className="form-label">Current Mood Vibe</label>
                  <select
                    className="form-input"
                    value={drawingMood}
                    onChange={(e) => setDrawingMood(e.target.value)}
                    style={{ background: '#05081b' }}
                  >
                    <option value="Peaceful">Peaceful</option>
                    <option value="Expressive">Expressive</option>
                    <option value="Grounded">Grounded</option>
                    <option value="Tired">Tired</option>
                    <option value="Anxious">Anxious</option>
                    <option value="Restless">Restless</option>
                  </select>
                </div>

                <div className="form-group" style={{ marginBottom: '0' }}>
                  <label className="form-label">Reflections / Feelings</label>
                  <textarea
                    rows="5"
                    className="form-textarea"
                    placeholder="Record notes, feelings, or insights about your artwork..."
                    value={drawingNotes}
                    onChange={(e) => setDrawingNotes(e.target.value)}
                  />
                </div>
              </div>

              <div style={{ marginTop: '16px', fontSize: '0.75rem', color: 'var(--color-secondary)', lineHeight: 1.4 }}>
                💡 Click <strong>Save to My Journal</strong> on the left to capture your canvas and these reflections.
              </div>
            </div>
          </div>
        </div>
      </GlassModal>

    </div>
  );
}

export default App;
