import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, IndianRupee, Sparkles, Filter, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

const Sessions = ({ backendUrl }) => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all'); // 'all', 'virtual', 'in-person'
  
  // Booking flow state
  const [selectedSession, setSelectedSession] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingName, setBookingName] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/api/sessions`);
      if (!res.ok) throw new Error('Could not fetch sessions data.');
      const data = await res.json();
      setSessions(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBookSession = async (e) => {
    e.preventDefault();
    if (!bookingName.trim()) return;
    setBookingLoading(true);

    try {
      const res = await fetch(`${backendUrl}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionTitle: selectedSession.title,
          sessionType: selectedSession.type,
          venue: selectedSession.venue,
          date: selectedSession.date,
          time: selectedSession.time,
          price: selectedSession.price
        })
      });

      if (!res.ok) throw new Error('Booking transaction failed.');
      
      // Success celebration!
      setBookingSuccess(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#81e6d9', '#d6bcfa', '#ffd700']
      });
    } catch (err) {
      alert('Error booking session: ' + err.message);
    } finally {
      setBookingLoading(false);
    }
  };

  const filteredSessions = sessions.filter(session => {
    if (filter === 'all') return true;
    if (filter === 'virtual') return session.type === 'Virtual';
    if (filter === 'in-person') return session.type === 'In-Person';
    return true;
  });

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--color-secondary)' }}>
        <div className="slow-pulse" style={{ fontSize: '1.2rem' }}>tuning therapeutic spaces...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0', color: '#ff6384' }}>
        <div>Connection issues: {error}</div>
        <button onClick={fetchSessions} className="btn-ethereal" style={{ marginTop: '16px' }}>Retry</button>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative' }}>
      {/* Session Booking Modal/Overlay within container */}
      {selectedSession && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            minHeight: '400px',
            background: 'rgba(7, 7, 13, 0.9)',
            zIndex: 10,
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            backdropFilter: 'blur(10px)',
          }}
        >
          <div
            className="glass"
            style={{
              width: '100%',
              maxWidth: '480px',
              padding: '32px',
              boxShadow: 'var(--glow-shadow-teal)',
              border: '1px solid rgba(129, 230, 217, 0.3)',
            }}
          >
            {!bookingSuccess ? (
              <form onSubmit={handleBookSession}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '8px', color: '#fff' }}>
                  Reserve Your Space
                </h3>
                <p style={{ color: 'var(--color-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
                  Confirming your spot for <strong>{selectedSession.title}</strong> ({selectedSession.type}).
                </p>

                <div
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    marginBottom: '20px',
                    fontSize: '0.85rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Calendar size={14} className="color-teal" style={{ color: 'var(--color-teal)' }} />
                    <span>{selectedSession.date}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Clock size={14} className="color-teal" style={{ color: 'var(--color-teal)' }} />
                    <span>{selectedSession.time} ({selectedSession.duration})</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MapPin size={14} className="color-teal" style={{ color: 'var(--color-teal)' }} />
                    <span>{selectedSession.venue}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <IndianRupee size={14} className="color-teal" style={{ color: 'var(--color-teal)' }} />
                    <span>₹{selectedSession.price}</span>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name to register"
                    className="form-input"
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                  />
                </div>

                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
                  <button
                    type="button"
                    className="btn-ethereal"
                    style={{ background: 'transparent', borderColor: 'rgba(255,255,255,0.1)' }}
                    onClick={() => setSelectedSession(null)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-ethereal"
                    disabled={bookingLoading}
                    style={{ background: 'rgba(129, 230, 217, 0.25)', borderColor: '#81e6d9' }}
                  >
                    {bookingLoading ? 'Reserving...' : 'Confirm Booking'}
                  </button>
                </div>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '16px 0' }}>
                <CheckCircle2 size={56} style={{ color: 'var(--color-teal)', marginBottom: '16px' }} />
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '8px' }}>
                  Seat Confirmed!
                </h3>
                <p style={{ color: 'var(--color-secondary)', fontSize: '0.9rem', marginBottom: '24px', lineHeight: 1.4 }}>
                  Your spot for <strong>{selectedSession.title}</strong> is reserved. We have added this to your Wellness Space, and sent calendar coordinates to your device.
                </p>
                <button
                  className="btn-ethereal"
                  onClick={() => {
                    setSelectedSession(null);
                    setBookingSuccess(false);
                    setBookingName('');
                  }}
                >
                  Return to Sessions
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '28px',
        }}
      >
        <p style={{ color: 'var(--color-secondary)', fontSize: '0.95rem' }}>
          Explore expressing deep emotions via painting, clay, and collage.
        </p>

        <div
          className="glass"
          style={{
            display: 'flex',
            padding: '4px',
            borderRadius: '24px',
            gap: '4px',
          }}
        >
          {[
            { id: 'all', label: 'All Formats' },
            { id: 'virtual', label: 'Online / Spatial' },
            { id: 'in-person', label: 'Cafe / Museum' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              style={{
                background: filter === tab.id ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                border: 'none',
                color: filter === tab.id ? 'var(--color-teal)' : 'var(--color-secondary)',
                padding: '6px 14px',
                borderRadius: '18px',
                fontSize: '0.8rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sessions Grid */}
      <div
        className="stagger-in"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px',
        }}
      >
        {filteredSessions.map((session) => (
          <div
            key={session.id || session._id}
            className="glass glass-hover"
            style={{
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {/* Image Banner */}
            <div style={{ height: '140px', overflow: 'hidden', position: 'relative' }}>
              <img
                src={session.image}
                alt={session.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: 'rgba(11, 12, 27, 0.75)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(8px)',
                  padding: '4px 10px',
                  borderRadius: '12px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'var(--color-teal)',
                }}
              >
                {session.vibe}
              </span>
            </div>

            {/* Content Details */}
            <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.15rem', fontWeight: 600, marginBottom: '8px' }}>
                {session.title}
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-secondary)', lineHeight: 1.4, flex: 1, marginBottom: '16px' }}>
                {session.description}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  fontSize: '0.8rem',
                  color: 'var(--color-primary)',
                  marginBottom: '20px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                  paddingTop: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Calendar size={13} style={{ color: 'var(--color-violet)' }} />
                  <span>{session.date}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Clock size={13} style={{ color: 'var(--color-violet)' }} />
                  <span>{session.time} ({session.duration})</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={13} style={{ color: 'var(--color-violet)' }} />
                  <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                    {session.venue}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff' }}>₹{session.price}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-secondary)' }}>/ session</span>
                </div>
                <button
                  onClick={() => setSelectedSession(session)}
                  className="btn-ethereal"
                  style={{ padding: '6px 14px', fontSize: '0.8rem' }}
                >
                  Reserve Spot
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sessions;
