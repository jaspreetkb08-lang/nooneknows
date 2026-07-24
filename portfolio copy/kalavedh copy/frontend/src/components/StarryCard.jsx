import React, { useEffect, useRef, useState } from 'react';

const StarryCard = ({ title, desc, icon: Icon, accent, onClick }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const mouseRef = useRef({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    // Brushstroke particles
    const strokes = [];
    const strokeCount = 18;

    class StrokeParticle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 2 + 1;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 0.4 + 0.15;
        this.length = Math.random() * 30 + 15;
        this.opacity = Math.random() * 0.35 + 0.15;
        // Map accent color to paint tones
        this.color = accent === 'var(--color-yellow)' 
          ? `rgba(246, 224, 94, ${this.opacity})` // Gold/Yellow
          : `rgba(0, 242, 254, ${this.opacity})`; // Teal/Cyan
      }

      update() {
        // Slow wavy drift matching Starry Night winds
        this.angle += (Math.random() - 0.5) * 0.1;
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;

        // Wrap boundaries
        if (this.x < -20) this.x = width + 20;
        if (this.x > width + 20) this.x = -20;
        if (this.y < -20) this.y = height + 20;
        if (this.y > height + 20) this.y = -20;

        // Swirl pull if mouse is inside
        if (mouseRef.current.x !== null && mouseRef.current.y !== null) {
          const dx = mouseRef.current.x - this.x;
          const dy = mouseRef.current.y - this.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 80) {
            // Pull into orbit around cursor
            const angleToMouse = Math.atan2(dy, dx);
            this.x += Math.cos(angleToMouse + Math.PI/2) * 1.5; // Orthogonal orbit
            this.y += Math.sin(angleToMouse + Math.PI/2) * 1.5;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        
        // Add soft starry neon bloom
        ctx.shadowBlur = 4;
        ctx.shadowColor = accent === 'var(--color-yellow)' ? '#f6e05e' : '#00f2fe';
        
        ctx.fill();
      }
    }

    // Initialize stroke paths
    for (let i = 0; i < strokeCount; i++) {
      strokes.push(new StrokeParticle());
    }

    const animate = () => {
      // Clear with deep semi-transparent blue to create trails (watercolor feel)
      ctx.fillStyle = isHovered ? 'rgba(6, 11, 45, 0.45)' : 'rgba(4, 7, 28, 0.55)';
      ctx.fillRect(0, 0, width, height);

      // Draw starry swirls
      strokes.forEach((s) => {
        s.update();
        s.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      if (canvasRef.current) {
        width = canvas.width = canvasRef.current.offsetWidth;
        height = canvas.height = canvasRef.current.offsetHeight;
      }
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [accent, isHovered]);

  const handleMouseMove = (e) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: null, y: null };
    setIsHovered(false);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        position: 'relative',
        borderRadius: '20px',
        overflow: 'hidden',
        minHeight: '175px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: 'pointer',
        border: `1px solid ${isHovered ? accent : 'rgba(255, 255, 255, 0.08)'}`,
        boxShadow: isHovered 
          ? `0 12px 32px rgba(3, 5, 21, 0.7), 0 0 20px ${accent}4D` 
          : '0 8px 30px rgba(3, 5, 21, 0.4)',
        transition: 'border-color 0.4s ease, box-shadow 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
    >
      {/* Background Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* HTML Content overlay */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '28px 24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          flex: 1,
          background: 'transparent',
          pointerEvents: 'none', // Ensure mouse events fall through to the container
        }}
      >
        <div>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
              color: accent,
              border: `1px solid rgba(255, 255, 255, 0.08)`,
            }}
          >
            <Icon size={20} />
          </div>
          <h3
            style={{
              fontSize: '1.05rem',
              fontWeight: 600,
              color: '#fff',
              marginBottom: '8px',
              textShadow: '0 2px 4px rgba(3, 5, 21, 0.8)',
            }}
          >
            {title}
          </h3>
          <p
            style={{
              fontSize: '0.78rem',
              color: 'var(--color-secondary)',
              lineHeight: 1.45,
              textShadow: '0 1px 3px rgba(3, 5, 21, 0.8)',
            }}
          >
            {desc}
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.75rem',
            color: accent,
            fontWeight: 600,
            marginTop: '16px',
            textShadow: '0 1px 2px rgba(3, 5, 21, 0.5)',
          }}
        >
          Enter Space <span style={{ transition: 'transform 0.3s ease', transform: isHovered ? 'translateX(4px)' : 'translateX(0)' }}>→</span>
        </div>
      </div>
    </div>
  );
};

export default StarryCard;
