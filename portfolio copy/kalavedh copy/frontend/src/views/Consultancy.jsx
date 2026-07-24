import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, IndianRupee, Sparkles, CheckCircle2, User, ChevronRight, MessageSquare, Phone, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';

const Consultancy = ({ backendUrl }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Booking Flow Steps
  const [step, setStep] = useState(1); // 1: Focus, 2: Mode/Schedule, 3: Details & Save, 4: Success

  // Selection States
  const [selectedFocus, setSelectedFocus] = useState('');
  const [selectedMode, setSelectedMode] = useState('Online'); // 'Online' or 'In-Person'
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');

  // Client Details Form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [reflection, setReflection] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  // Dynamic Date Generator (Next 10 days excluding Sundays)
  const [availableDates, setAvailableDates] = useState([]);
  const slots = ['10:00 AM', '11:30 AM', '02:30 PM', '04:30 PM'];

  const specialtyDescriptions = {
    'Anxiety & Stress': 'Release mental weight using fluid watercolors, flow painting, and somatic breathing exercises.',
    'Trauma Integration': 'A grounded sensory space using touch and raw clay modeling to process somatic memories.',
    'Inner Child Discovery': 'Unlock intuitive play using oil pastels, collage elements, and spontaneous sketching.',
    'Grief Expression': 'Process loss and sorrow using high-contrast willow charcoal, erasers, and textured canvases.'
  };

  useEffect(() => {
    fetchProfile();
    generateDates();
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/api/therapists`);
      if (!res.ok) throw new Error('Could not contact the clinical database.');
      const data = await res.json();
      if (data && data.length > 0) {
        setProfile(data[0]);
        // Set default focus
        if (data[0].specialty && data[0].specialty.length > 0) {
          setSelectedFocus(data[0].specialty[0]);
        }
      } else {
        throw new Error('No practitioner profile found.');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const generateDates = () => {
    const list = [];
    let current = new Date();
    // Start generating from tomorrow
    for (let i = 0; i < 12; i++) {
      current.setDate(current.getDate() + 1);
      // Skip Sundays (Day 0)
      if (current.getDay() !== 0) {
        const dateStr = current.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        });
        list.push(dateStr);
      }
      if (list.length >= 8) break; // We want exactly 8 available days
    }
    setAvailableDates(list);
    if (list.length > 0) {
      setSelectedDate(list[0]);
    }
  };

  const handleBookSession = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      alert('Please fill out all required coordinates.');
      return;
    }
    setBookingLoading(true);

    try {
      const price = selectedMode === 'Online' ? 3500 : 4500;
      const venue = selectedMode === 'Online' ? 'Online Room (Zoom)' : 'art Studio (Delhi)';

      const res = await fetch(`${backendUrl}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionTitle: `1-on-1 Art Therapy: ${selectedFocus}`,
          sessionType: '1-on-1',
          venue: venue,
          date: selectedDate,
          time: selectedSlot || '02:30 PM',
          price: price,
          // Storing client metadata in notes if desired, but bookings schema matches this.
        }),
      });

      if (!res.ok) throw new Error('Booking could not be stored on the server.');

      // Success celebration!
      setStep(4);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#00f2fe', '#ffd700', '#2b6cb0']
      });
    } catch (err) {
      alert('Booking Error: ' + err.message);
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-secondary)' }}>
        <div className="slow-pulse" style={{ fontSize: '1.2rem' }}>tuning therapeutic channel...</div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0', color: '#ff6384' }}>
        <div>Connection issues: {error || 'No therapist profile records available.'}</div>
        <button onClick={fetchProfile} className="btn-ethereal" style={{ marginTop: '16px' }}>Retry</button>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Top wizard progress indicator */}
      {step < 4 && (
        <div
          className="glass"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '12px 24px',
            fontSize: '0.85rem',
            alignItems: 'center',
            background: 'rgba(5, 8, 27, 0.4)',
            borderColor: 'rgba(255, 255, 255, 0.05)'
          }}
        >
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <span style={{ color: step >= 1 ? 'var(--color-teal)' : 'var(--color-secondary)', fontWeight: step === 1 ? '600' : '400' }}>
              1. Choose Focus
            </span>
            <ChevronRight size={14} style={{ color: 'var(--color-secondary)' }} />
            <span style={{ color: step >= 2 ? 'var(--color-teal)' : 'var(--color-secondary)', fontWeight: step === 2 ? '600' : '400' }}>
              2. Schedule Session
            </span>
            <ChevronRight size={14} style={{ color: 'var(--color-secondary)' }} />
            <span style={{ color: step >= 3 ? 'var(--color-teal)' : 'var(--color-secondary)', fontWeight: step === 3 ? '600' : '400' }}>
              3. Client Reflection
            </span>
          </div>
          <div style={{ color: 'var(--color-yellow)', fontSize: '0.75rem', fontWeight: 600 }}>
            {selectedMode === 'Online' ? 'Online Mode • ₹3,500' : 'Studio Mode • ₹4,500'}
          </div>
        </div>
      )}

      {/* Main Grid: Info panel on left (steps 1-3), Booking selector on right */}
      {step < 4 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px',
            alignItems: 'start'
          }}
        >
          {/* LEFT COLUMN: Therapist Details & Booking Summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

            {/* Therapist mini card */}
            <div className="glass" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
                <img
                  src={profile.image}
                  alt={profile.name}
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid var(--color-teal)',
                    boxShadow: 'var(--glow-shadow-teal)',
                  }}
                />
                <div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: '#fff' }}>
                    {profile.name}
                  </h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--color-secondary)' }}>
                    {profile.role}
                  </p>
                </div>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-secondary)', lineHeight: 1.5, marginBottom: '12px' }}>
                "In my 1-on-1 sessions, we construct a personalized visual container to give form to the heavy or unmapped feelings in your nervous system."
              </p>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-teal)', display: 'flex', gap: '4px', alignItems: 'center' }}>
                <Sparkles size={12} />
                <span>Certified Clinical Expressive Art Therapist</span>
              </div>
            </div>

            {/* Session Summary Panel */}
            <div
              className="glass"
              style={{
                padding: '24px',
                background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.03), rgba(246, 224, 94, 0.03))',
                borderLeft: '4px solid var(--color-teal)'
              }}
            >
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', marginBottom: '16px', color: '#fff' }}>
                Your Session Blueprint
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.03)', paddingBottom: '6px' }}>
                  <span style={{ color: 'var(--color-secondary)' }}>Focus Area</span>
                  <span style={{ fontWeight: 600, color: 'var(--color-teal)' }}>{selectedFocus || 'Not selected'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.03)', paddingBottom: '6px' }}>
                  <span style={{ color: 'var(--color-secondary)' }}>Session Format</span>
                  <span style={{ fontWeight: 600 }}>{selectedMode} ({selectedMode === 'Online' ? 'Zoom Space' : 'Delhi Studio'})</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.03)', paddingBottom: '6px' }}>
                  <span style={{ color: 'var(--color-secondary)' }}>Date</span>
                  <span style={{ fontWeight: 600, color: 'var(--color-yellow)' }}>{selectedDate || 'Not selected'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.03)', paddingBottom: '6px' }}>
                  <span style={{ color: 'var(--color-secondary)' }}>Time Coordinates</span>
                  <span style={{ fontWeight: 600, color: 'var(--color-yellow)' }}>{selectedSlot || 'Select a time'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '6px', fontSize: '1.05rem', fontWeight: 600 }}>
                  <span>Price Quote</span>
                  <span style={{ color: '#fff' }}>{selectedMode === 'Online' ? '₹3,500' : '₹4,500'}</span>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Active Wizard Step */}
          <div className="glass" style={{ padding: '28px', minHeight: '380px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>

            {/* STEP 1: FOCUS AREA */}
            {step === 1 && (
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', marginBottom: '8px', color: '#fff' }}>
                  Select Session Focus
                </h3>
                <p style={{ color: 'var(--color-secondary)', fontSize: '0.85rem', marginBottom: '20px' }}>
                  Select the emotional focus or thematic container you wish to explore in this individual session.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {profile.specialty.map((spec) => {
                    const isSelected = selectedFocus === spec;
                    return (
                      <div
                        key={spec}
                        onClick={() => setSelectedFocus(spec)}
                        className="glass"
                        style={{
                          padding: '16px',
                          cursor: 'pointer',
                          background: isSelected ? 'rgba(0, 242, 254, 0.08)' : 'rgba(255,255,255,0.02)',
                          borderColor: isSelected ? 'var(--color-teal)' : 'rgba(255,255,255,0.08)',
                          boxShadow: isSelected ? 'var(--glow-shadow-teal)' : 'none',
                          transition: 'all 0.3s ease',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '4px'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: 600, fontSize: '0.9rem', color: isSelected ? 'var(--color-teal)' : '#fff' }}>
                            {spec}
                          </span>
                          {isSelected && <span style={{ fontSize: '0.75rem', background: 'rgba(0, 242, 254, 0.2)', color: 'var(--color-teal)', padding: '2px 8px', borderRadius: '8px', fontWeight: 600 }}>Active</span>}
                        </div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--color-secondary)', lineHeight: 1.4 }}>
                          {specialtyDescriptions[spec] || 'Personalized expression targeting your custom themes.'}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: FORMAT, DATE & TIME */}
            {step === 2 && (
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', marginBottom: '4px', color: '#fff' }}>
                  Select Format & Schedule
                </h3>
                <p style={{ color: 'var(--color-secondary)', fontSize: '0.85rem', marginBottom: '16px' }}>
                  Choose session mode and pick a date & time slot.
                </p>

                {/* Mode Toggles */}
                <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                  <button
                    type="button"
                    onClick={() => setSelectedMode('Online')}
                    className="glass"
                    style={{
                      flex: 1,
                      padding: '12px 8px',
                      cursor: 'pointer',
                      background: selectedMode === 'Online' ? 'rgba(0, 242, 254, 0.08)' : 'rgba(255,255,255,0.02)',
                      borderColor: selectedMode === 'Online' ? 'var(--color-teal)' : 'rgba(255,255,255,0.08)',
                      borderRadius: '12px',
                      color: selectedMode === 'Online' ? 'var(--color-teal)' : 'var(--color-secondary)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Online Zoom (₹3,500)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedMode('In-Person')}
                    className="glass"
                    style={{
                      flex: 1,
                      padding: '12px 8px',
                      cursor: 'pointer',
                      background: selectedMode === 'In-Person' ? 'rgba(0, 242, 254, 0.08)' : 'rgba(255,255,255,0.02)',
                      borderColor: selectedMode === 'In-Person' ? 'var(--color-teal)' : 'rgba(255,255,255,0.08)',
                      borderRadius: '12px',
                      color: selectedMode === 'In-Person' ? 'var(--color-teal)' : 'var(--color-secondary)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      transition: 'all 0.3s ease'
                    }}
                  >
                    In-Person Studio (₹4,500)
                  </button>
                </div>

                {/* Date Grid */}
                <label className="form-label">Available Dates</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '16px' }}>
                  {availableDates.map((d) => {
                    const isSel = selectedDate === d;
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setSelectedDate(d)}
                        style={{
                          background: isSel ? 'rgba(255, 215, 0, 0.15)' : 'rgba(255,255,255,0.03)',
                          border: isSel ? '1px solid var(--color-yellow)' : '1px solid rgba(255,255,255,0.06)',
                          color: isSel ? 'var(--color-yellow)' : 'var(--color-primary)',
                          borderRadius: '8px',
                          padding: '6px 4px',
                          fontSize: '0.7rem',
                          fontWeight: 500,
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>

                {/* Time Slots */}
                <label className="form-label">Available Time Slots</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                  {slots.map((sl) => {
                    const isSel = selectedSlot === sl;
                    return (
                      <button
                        key={sl}
                        type="button"
                        onClick={() => setSelectedSlot(sl)}
                        style={{
                          background: isSel ? 'rgba(0, 242, 254, 0.15)' : 'rgba(255,255,255,0.03)',
                          border: isSel ? '1px solid var(--color-teal)' : '1px solid rgba(255,255,255,0.06)',
                          color: isSel ? 'var(--color-teal)' : 'var(--color-primary)',
                          borderRadius: '8px',
                          padding: '10px 4px',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px'
                        }}
                      >
                        <Clock size={12} />
                        {sl}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3: DETAILS & REFLECTION */}
            {step === 3 && (
              <form onSubmit={handleBookSession} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: '#fff' }}>
                  Intake Reflection
                </h3>
                <p style={{ color: 'var(--color-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>
                  Provide your coordinates and share a brief reflection to prepare the space.
                </p>

                <div className="form-group" style={{ marginBottom: '10px' }}>
                  <label className="form-label" style={{ marginBottom: '4px' }}>Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="form-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div className="form-group" style={{ marginBottom: '10px' }}>
                    <label className="form-label" style={{ marginBottom: '4px' }}>Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="email@example.com"
                      className="form-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: '10px' }}>
                    <label className="form-label" style={{ marginBottom: '4px' }}>Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      className="form-input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '0' }}>
                  <label className="form-label" style={{ marginBottom: '4px' }}>What is calling you to art therapy today? (Optional)</label>
                  <textarea
                    rows="3"
                    className="form-textarea"
                    placeholder="E.g. processing recent exhaustion, exploring stress somatic dynamics, or looking for self-expression."
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                    style={{ fontSize: '0.8rem', padding: '10px 12px' }}
                  />
                </div>
              </form>
            )}

            {/* Bottom Actions for steps 1-3 */}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
              {step > 1 && (
                <button
                  type="button"
                  className="btn-ethereal"
                  style={{ background: 'transparent', borderColor: 'rgba(255,255,255,0.1)' }}
                  onClick={() => setStep(step - 1)}
                >
                  Back
                </button>
              )}
              {step < 3 ? (
                <button
                  type="button"
                  className="btn-ethereal"
                  disabled={step === 2 && !selectedSlot}
                  onClick={() => setStep(step + 1)}
                >
                  Continue <ChevronRight size={14} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleBookSession}
                  className="btn-ethereal"
                  disabled={bookingLoading || !name.trim() || !email.trim() || !phone.trim()}
                  style={{ background: 'rgba(0, 242, 254, 0.25)', borderColor: 'var(--color-teal)' }}
                >
                  {bookingLoading ? 'Requesting Space...' : 'Confirm Session Booking'}
                </button>
              )}
            </div>

          </div>
        </div>
      )}

      {/* STEP 4: SUCCESS CONFIRMATION */}
      {step === 4 && (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '20px 0' }}>
          <div
            className="glass"
            style={{
              width: '100%',
              maxWidth: '540px',
              padding: '40px',
              textAlign: 'center',
              boxShadow: 'var(--glow-shadow-teal)',
              border: '1px solid rgba(0, 242, 254, 0.3)'
            }}
          >
            <CheckCircle2 size={64} style={{ color: 'var(--color-teal)', marginBottom: '20px', filter: 'drop-shadow(0 0 10px rgba(0,242,254,0.4))' }} />

            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '12px', color: '#fff' }}>
              Sacred Space Reserved
            </h2>

            <p style={{ color: 'var(--color-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '24px' }}>
              Your 1-on-1 session for <strong>{selectedFocus}</strong> has been successfully booked with <strong>{profile.name}</strong> on <strong>{selectedDate}</strong> at <strong>{selectedSlot}</strong>.
            </p>

            <div
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '12px',
                padding: '16px',
                textAlign: 'left',
                fontSize: '0.85rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                marginBottom: '28px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={14} className="color-teal" style={{ color: 'var(--color-teal)' }} />
                <span>Format: <strong>{selectedMode === 'Online' ? 'Online Video Consultation' : 'In-Person Studio Experience'}</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={14} className="color-teal" style={{ color: 'var(--color-teal)' }} />
                <span>Duration: <strong>60 Minutes (includes somatic reflection)</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <IndianRupee size={14} className="color-teal" style={{ color: 'var(--color-teal)' }} />
                <span>Pricing: <strong>{selectedMode === 'Online' ? '₹3,500' : '₹4,500'} (payment info sent to {email})</strong></span>
              </div>
            </div>

            <p style={{ color: 'var(--color-secondary)', fontSize: '0.8rem', lineHeight: 1.5, marginBottom: '28px' }}>
              We have integrated this schedule with your <strong>Wellness Space</strong>. You can navigate there to review your booking log, or write a warm-up reflection inside the <strong>Wellness Journal</strong>.
            </p>

            <button
              className="btn-ethereal"
              onClick={() => {
                setStep(1);
                setName('');
                setEmail('');
                setPhone('');
                setReflection('');
                setSelectedSlot('');
              }}
            >
              Book Another Session
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Consultancy;
