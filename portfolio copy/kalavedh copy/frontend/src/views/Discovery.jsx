import React, { useState, useEffect } from 'react';
import { MapPin, Coffee, Eye, Star, Heart } from 'lucide-react';

const Discovery = ({ backendUrl }) => {
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchVenues();
  }, []);

  const fetchVenues = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/api/venues`);
      if (!res.ok) throw new Error('Could not fetch venues data.');
      const data = await res.json();
      setVenues(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--color-secondary)' }}>
        <div className="slow-pulse" style={{ fontSize: '1.2rem' }}>finding peaceful spots...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0', color: '#ff6384' }}>
        <div>Connection issues: {error}</div>
        <button onClick={fetchVenues} className="btn-ethereal" style={{ marginTop: '16px' }}>Retry</button>
      </div>
    );
  }

  return (
    <div>
      <p style={{ color: 'var(--color-secondary)', fontSize: '0.95rem', marginBottom: '28px' }}>
        We partner with quiet local cafes and modern art galleries to establish physical spaces where you can disconnect, paint, and heal.
      </p>

      <div
        className="stagger-in"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '32px',
        }}
      >
        {venues.map((venue) => (
          <div
            key={venue.id || venue._id}
            className="glass"
            style={{
              display: 'flex',
              flexDirection: 'row',
              flexWrap: 'wrap',
              overflow: 'hidden',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            {/* Visual Panel */}
            <div
              style={{
                flex: '1 1 300px',
                height: '300px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <img
                src={venue.image}
                alt={venue.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  background: 'rgba(7, 7, 13, 0.75)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(8px)',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'var(--color-teal)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Coffee size={12} /> {venue.type} Space
              </div>
            </div>

            {/* Description Details */}
            <div
              style={{
                flex: '1.5 1 360px',
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.6rem',
                      color: '#fff',
                    }}
                  >
                    {venue.name}
                  </h3>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      background: 'rgba(214, 188, 250, 0.15)',
                      color: 'var(--color-violet)',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontWeight: 600,
                    }}
                  >
                    {venue.vibe}
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.85rem',
                    color: 'var(--color-secondary)',
                    marginBottom: '16px',
                  }}
                >
                  <MapPin size={14} style={{ color: 'var(--color-teal)' }} />
                  <span>{venue.address}</span>
                </div>

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--color-primary)',
                    lineHeight: 1.6,
                    marginBottom: '24px',
                    opacity: 0.9,
                  }}
                >
                  {venue.description}
                </p>
              </div>

              {/* Host Sessions section */}
              <div
                style={{
                  borderTop: '1px solid rgba(255,255,255,0.06)',
                  paddingTop: '20px',
                }}
              >
                <h5
                  style={{
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    color: 'var(--color-secondary)',
                    marginBottom: '10px',
                    fontWeight: 600,
                  }}
                >
                  Therapeutic sessions hosted here:
                </h5>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {venue.sessions && venue.sessions.map((s, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '0.75rem',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255,255,255,0.07)',
                        padding: '6px 12px',
                        borderRadius: '14px',
                        color: 'var(--color-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <Star size={10} style={{ fill: 'var(--color-gold)', color: 'var(--color-gold)' }} />
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Discovery;
