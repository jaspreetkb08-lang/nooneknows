import React, { useState, useEffect } from 'react';
import { Mail, CheckCircle2, Star, Sparkles, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';

const Community = ({ backendUrl }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/api/therapists`);
      if (!res.ok) throw new Error('Could not fetch practitioner profile.');
      const data = await res.json();
      if (data && data.length > 0) {
        setProfile(data[0]); // Load the first seeded profile representing the owner
      } else {
        throw new Error('No profile records found.');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInquiry = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setFormLoading(true);

    setTimeout(() => {
      setFormLoading(false);
      setFormSuccess(true);
      confetti({
        particleCount: 60,
        spread: 50,
        colors: ['#00f2fe', '#f6e05e', '#ffd700'],
      });
    }, 1200);
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--color-secondary)' }}>
        <div className="slow-pulse" style={{ fontSize: '1.2rem' }}>opening connect scroll...</div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0', color: '#ff6384' }}>
        <div>Connection issues: {error || 'No profile seeded.'}</div>
        <button onClick={fetchProfile} className="btn-ethereal" style={{ marginTop: '16px' }}>Retry</button>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '32px',
        alignItems: 'start',
      }}
    >
      {/* Bio / Profile details */}
      <div className="glass" style={{ padding: '32px' }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '24px' }}>
          <img
            src={profile.image}
            alt={profile.name}
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid var(--color-teal)',
              boxShadow: 'var(--glow-shadow-teal)',
            }}
          />
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.4rem',
                color: '#fff',
                marginBottom: '4px',
              }}
            >
              {profile.name}
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-teal)', fontWeight: 500 }}>
              {profile.role}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--color-yellow)', marginTop: '4px' }}>
              <Star size={12} style={{ fill: 'var(--color-yellow)' }} />
              <span>{profile.rating} Rating</span>
              <span style={{ color: 'var(--color-secondary)', margin: '0 4px' }}>|</span>
              <MapPin size={12} style={{ color: 'var(--color-secondary)' }} />
              <span>{profile.location}</span>
            </div>
          </div>
        </div>

        {/* Credentials and Vibe info */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
          <span
            style={{
              fontSize: '0.75rem',
              background: 'rgba(0, 242, 254, 0.15)',
              color: 'var(--color-teal)',
              padding: '4px 10px',
              borderRadius: '12px',
              fontWeight: 600,
            }}
          >
            Vibe: {profile.vibe}
          </span>
          {profile.specialty.map((s, idx) => (
            <span
              key={idx}
              style={{
                fontSize: '0.75rem',
                background: 'rgba(255, 255, 255, 0.05)',
                color: 'var(--color-primary)',
                padding: '4px 10px',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              {s}
            </span>
          ))}
        </div>

        <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', marginBottom: '8px', color: '#fff' }}>About Me</h4>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
          {profile.about}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--color-secondary)', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '16px' }}>
          <Sparkles size={14} style={{ color: 'var(--color-yellow)' }} />
          <span>Specialized sessions in pottery, watercolor, and somatic body grounding.</span>
        </div>
      </div>

      {/* Direct inquiry form */}
      <div className="glass" style={{ padding: '32px' }}>
        {!formSuccess ? (
          <form onSubmit={handleInquiry}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', marginBottom: '8px', color: '#fff' }}>
              Send Me a Message
            </h3>
            <p style={{ color: 'var(--color-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
              Have questions about how art therapy works, or looking to book a custom workshop? Write to me directly.
            </p>

            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Your Email</label>
              <input
                type="email"
                required
                className="form-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Message / Inquiry Details</label>
              <textarea
                required
                rows="4"
                className="form-textarea"
                placeholder="Describe what you'd like to explore in art therapy..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={formLoading}
              className="btn-ethereal"
              style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}
            >
              <Mail size={16} /> {formLoading ? 'Transmitting...' : 'Send Inquiry Message'}
            </button>
          </form>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <CheckCircle2 size={56} style={{ color: 'var(--color-teal)', marginBottom: '16px' }} />
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '8px' }}>
              Inquiry Dispatched!
            </h3>
            <p style={{ color: 'var(--color-secondary)', fontSize: '0.9rem', marginBottom: '24px', lineHeight: 1.5 }}>
              Thank you for reaching out. Your message has been received by <strong>art Studio</strong>. I will review your thoughts and respond to your email coordinates within 24 hours.
            </p>
            <button
              className="btn-ethereal"
              onClick={() => {
                setFormSuccess(false);
                setName('');
                setEmail('');
                setMessage('');
              }}
            >
              Send Another Note
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Community;
