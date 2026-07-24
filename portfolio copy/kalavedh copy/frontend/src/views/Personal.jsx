import React, { useState, useEffect } from 'react';
import { Calendar, Heart, FileText, CheckCircle2, User, Smile } from 'lucide-react';
import confetti from 'canvas-confetti';

const Personal = ({ backendUrl }) => {
  const [bookings, setBookings] = useState([]);
  const [journal, setJournal] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // New Mood Log State
  const [selectedMood, setSelectedMood] = useState('Peaceful');
  const [notes, setNotes] = useState('');
  const [savingMood, setSavingMood] = useState(false);

  const moods = [
    { label: 'Peaceful', color: '#00f2fe', glow: 'rgba(0, 242, 254, 0.4)' },
    { label: 'Expressive', color: '#f6e05e', glow: 'rgba(246, 224, 94, 0.4)' },
    { label: 'Grounded', color: '#ffd700', glow: 'rgba(255, 215, 0, 0.4)' },
    { label: 'Tired', color: '#a0aec0', glow: 'rgba(160, 174, 192, 0.4)' },
    { label: 'Anxious', color: '#ed8936', glow: 'rgba(237, 137, 54, 0.4)' },
    { label: 'Restless', color: '#f56565', glow: 'rgba(245, 101, 101, 0.4)' },
  ];

  useEffect(() => {
    fetchPersonalData();
  }, []);

  const fetchPersonalData = async () => {
    setLoading(true);
    try {
      // Fetch Bookings
      const bookRes = await fetch(`${backendUrl}/api/bookings`);
      const bookingsData = await bookRes.ok ? await bookRes.json() : [];

      // Fetch Journal
      const journalRes = await fetch(`${backendUrl}/api/journal`);
      const journalData = await journalRes.ok ? await journalRes.json() : [];

      setBookings(bookingsData);
      setJournal(journalData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogMood = async (e) => {
    e.preventDefault();
    setSavingMood(true);
    try {
      const res = await fetch(`${backendUrl}/api/journal`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
          mood: selectedMood,
          notes: notes,
          drawing: '' // No drawing for text-only logs
        })
      });

      if (!res.ok) throw new Error('Failed to save mood log.');

      const newEntry = await res.json();
      setJournal((prev) => [newEntry, ...prev]);
      setNotes('');

      confetti({
        particleCount: 40,
        spread: 30,
        colors: ['#00f2fe', '#f6e05e']
      });
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setSavingMood(false);
    }
  };

  const mockConnections = [
    { name: 'art Studio', role: 'Lead practitioner', status: 'Practitioner' },
    { name: 'Rohan Deshmukh', role: 'Met in art session', status: 'Peer' },
    { name: 'Meera Sen', role: 'Met in art session', status: 'Peer' }
  ];

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--color-secondary)' }}>
        <div className="slow-pulse" style={{ fontSize: '1.2rem' }}>opening personal scroll...</div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

      {/* Overview stats or quote */}
      <div
        className="glass"
        style={{
          padding: '24px 32px',
          background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.08), rgba(246, 224, 94, 0.08))',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}
      >
        <div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', marginBottom: '4px' }}>
            Welcome to Your Wellness Space
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-secondary)' }}>
            "Every brushstroke is a word unspoken, and every shape is a feeling released."
          </p>
        </div>
        <div style={{ display: 'flex', gap: '24px' }}>
          <div style={{ textAlign: 'center' }}>
            <span style={{ display: 'block', fontSize: '1.8rem', fontWeight: 600, color: 'var(--color-teal)' }}>
              {bookings.length}
            </span>
            <span style={{ fontSize: '0.7rem', color: 'var(--color-secondary)', textTransform: 'uppercase' }}>Bookings</span>
          </div>
          <div style={{ textAlign: 'center' }}>
            <span style={{ display: 'block', fontSize: '1.8rem', fontWeight: 600, color: 'var(--color-yellow)' }}>
              {journal.length}
            </span>
            <span style={{ fontSize: '0.7rem', color: 'var(--color-secondary)', textTransform: 'uppercase' }}>Journal Logs</span>
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '32px',
          alignItems: 'start'
        }}
      >
        {/* LEFT PANEL: Mood Tracker & Bookings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

          {/* Mood Wheel Tracker */}
          <div className="glass" style={{ padding: '24px' }}>
            <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Smile size={18} style={{ color: 'var(--color-teal)' }} /> Log Daily Vibe
            </h4>

            <form onSubmit={handleLogMood}>
              {/* Mood selector buttons */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '20px' }}>
                {moods.map((m) => (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() => setSelectedMood(m.label)}
                    style={{
                      background: selectedMood === m.label ? m.color : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${selectedMood === m.label ? '#fff' : 'rgba(255,255,255,0.08)'}`,
                      color: selectedMood === m.label ? '#05081b' : 'var(--color-primary)',
                      borderRadius: '12px',
                      padding: '10px 6px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      boxShadow: selectedMood === m.label ? `0 0 15px ${m.glow}` : 'none',
                      transition: 'all 0.3s ease',
                      textAlign: 'center'
                    }}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="form-group">
                <textarea
                  placeholder="How are you feeling inside? Capture it in words..."
                  rows="3"
                  className="form-textarea"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={savingMood}
                className="btn-ethereal"
                style={{ width: '100%', justifyContent: 'center', padding: '10px' }}
              >
                {savingMood ? 'Preserving Vibe...' : 'Save Vibe Entry'}
              </button>
            </form>
          </div>

          {/* Bookings Tracker */}
          <div className="glass" style={{ padding: '24px' }}>
            <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={18} style={{ color: 'var(--color-teal)' }} /> Upcoming Sessions
            </h4>

            {bookings.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {bookings.map((booking) => (
                  <div
                    key={booking.id || booking._id}
                    style={{
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.05)',
                      borderRadius: '12px',
                      padding: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px'
                    }}
                  >
                    <div>
                      <h5 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#fff', marginBottom: '4px' }}>
                        {booking.sessionTitle}
                      </h5>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-secondary)', display: 'block' }}>
                        {booking.date} at {booking.time}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-teal)' }}>
                        Venue: {booking.venue}
                      </span>
                    </div>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        background: 'rgba(0, 242, 254, 0.15)',
                        color: 'var(--color-teal)',
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontWeight: 600,
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {booking.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '16px 0', color: 'var(--color-secondary)', fontSize: '0.85rem' }}>
                No registered sessions yet. Explore therapeutic circles!
              </div>
            )}
          </div>

          {/* Connections List */}
          <div className="glass" style={{ padding: '24px' }}>
            <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Heart size={18} style={{ color: 'var(--color-yellow)' }} /> Connected Hearts
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {mockConnections.map((conn, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.85rem',
                    padding: '8px 0',
                    borderBottom: idx < mockConnections.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.06)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-yellow)'
                      }}
                    >
                      <User size={16} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: '#fff' }}>{conn.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-secondary)' }}>{conn.role}</div>
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      color: conn.status === 'Practitioner' ? 'var(--color-teal)' : 'var(--color-secondary)',
                      background: conn.status === 'Practitioner' ? 'rgba(0, 242, 254, 0.15)' : 'rgba(255,255,255,0.05)',
                      padding: '2px 8px',
                      borderRadius: '8px',
                      fontWeight: 600
                    }}
                  >
                    {conn.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT PANEL: Wellness Journal Entries & Drawings */}
        <div className="glass" style={{ padding: '24px', minHeight: '400px' }}>
          <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileText size={18} style={{ color: 'var(--color-teal)' }} /> My Art & Journal Entries
          </h4>

          {journal.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {journal.map((entry) => (
                <div
                  key={entry.id || entry._id}
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                  }}
                >
                  {/* If drawing exists, show it with frame */}
                  {entry.drawing && (
                    <div
                      style={{
                        padding: '16px',
                        background: '#030515',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        position: 'relative'
                      }}
                    >
                      {/* Frame borders simulating a dark art frame */}
                      <div
                        style={{
                          border: '4px solid #161e4f',
                          boxShadow: '0 10px 20px rgba(0,0,0,0.6)',
                          background: '#000',
                          borderRadius: '4px',
                          overflow: 'hidden',
                          width: '100%',
                          maxWidth: '360px',
                        }}
                      >
                        <img
                          src={entry.drawing}
                          alt="Journal Art"
                          style={{
                            width: '100%',
                            display: 'block',
                            maxHeight: '200px',
                            objectFit: 'contain'
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Text journal details */}
                  <div style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--color-secondary)', fontWeight: 500 }}>
                        {entry.date}
                      </span>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          background: 'rgba(0, 242, 254, 0.15)',
                          color: 'var(--color-teal)',
                          padding: '3px 10px',
                          borderRadius: '12px',
                          fontWeight: 600
                        }}
                      >
                        Vibe: {entry.mood}
                      </span>
                    </div>

                    <p style={{ fontSize: '0.85rem', color: 'var(--color-primary)', lineHeight: 1.5, opacity: 0.9 }}>
                      {entry.notes || 'No description recorded. Visual meditation saved.'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-secondary)' }}>
              <p style={{ fontSize: '0.9rem', marginBottom: '8px' }}>Your journal is clean and silent.</p>
              <p style={{ fontSize: '0.75rem' }}>Use the Daily Art Prompt or log your vibe to start charting your healing path.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Personal;
