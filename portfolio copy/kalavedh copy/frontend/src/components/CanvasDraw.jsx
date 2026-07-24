import React, { useRef, useState, useEffect } from 'react';
import { RotateCcw, Trash2, Save, Sparkles, Paintbrush, Eraser } from 'lucide-react';
import confetti from 'canvas-confetti';

const CanvasDraw = ({ onSave }) => {
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#81e6d9'); // Default Teal
  const [brushSize, setBrushSize] = useState(5);
  const [opacity, setOpacity] = useState(0.8);
  const [tool, setTool] = useState('brush'); // 'brush' or 'eraser'
  const [history, setHistory] = useState([]);
  const [saving, setSaving] = useState(false);

  // Ethereal Palettes
  const palettes = [
    { name: 'Teal Flow', value: '#81e6d9' },
    { name: 'Space Violet', value: '#d6bcfa' },
    { name: 'Rose Nebula', value: '#fed7e2' },
    { name: 'Aura Gold', value: '#ffd700' },
    { name: 'Earth Clay', value: '#ed8936' },
    { name: 'Ivory Silence', value: '#f7fafc' },
    { name: 'Shadow Charcoal', value: '#4a5568' },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Responsive sizing matching container width
    const parent = canvas.parentElement;
    canvas.width = parent.clientWidth || 600;
    canvas.height = 400;

    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    contextRef.current = ctx;

    // Fill background with subtle dark canvas texture
    clearCanvas(true);

    // Save initial state
    saveState();

    const handleResize = () => {
      // Do not clear canvas on resize, just scale or preserve if possible
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const saveState = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const state = canvas.toDataURL();
    setHistory((prev) => [...prev, state].slice(-15)); // Cap history at 15 items
  };

  const undo = () => {
    if (history.length <= 1) return;
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (!canvas || !ctx) return;

    const newHistory = [...history];
    newHistory.pop(); // Remove current state
    const prevState = newHistory[newHistory.length - 1];

    const img = new Image();
    img.src = prevState;
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      setHistory(newHistory);
    };
  };

  const clearCanvas = (isInitial = false) => {
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Draw soft dark background to match drawing pad aesthetic
    ctx.fillStyle = '#0b0c1b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add subtle grid or paper texture
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 20) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    for (let i = 0; i < canvas.height; i += 20) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    if (!isInitial) {
      saveState();
    }
  };

  // Drawing mechanics
  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);

    // Apply tools
    if (tool === 'eraser') {
      ctx.strokeStyle = '#0b0c1b'; // Match background color
      ctx.globalAlpha = 1.0;
    } else {
      ctx.strokeStyle = color;
      ctx.globalAlpha = opacity;
    }
    ctx.lineWidth = brushSize;

    setIsDrawing(true);
    e.preventDefault();
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
    const y = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    e.preventDefault();
  };

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false);
      saveState();
    }
  };

  const handleSave = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setSaving(true);
    try {
      const dataUrl = canvas.toDataURL('image/png');
      await onSave(dataUrl);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#81e6d9', '#d6bcfa', '#ffd700'],
      });
    } catch (err) {
      console.error('Save failed:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Toolbox Panel */}
      <div
        className="glass"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          padding: '16px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Tool selectors */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setTool('brush')}
            className={`btn-ethereal ${tool === 'brush' ? 'active' : ''}`}
            style={{
              padding: '8px 16px',
              fontSize: '0.85rem',
              background: tool === 'brush' ? 'rgba(129, 230, 217, 0.25)' : 'transparent',
              borderColor: tool === 'brush' ? '#81e6d9' : 'rgba(255,255,255,0.1)',
            }}
          >
            <Paintbrush size={16} /> Brush
          </button>
          <button
            onClick={() => setTool('eraser')}
            className={`btn-ethereal ${tool === 'eraser' ? 'active' : ''}`}
            style={{
              padding: '8px 16px',
              fontSize: '0.85rem',
              background: tool === 'eraser' ? 'rgba(214, 188, 250, 0.25)' : 'transparent',
              borderColor: tool === 'eraser' ? '#d6bcfa' : 'rgba(255,255,255,0.1)',
            }}
          >
            <Eraser size={16} /> Eraser
          </button>
        </div>

        {/* Brush Size / Opacity Sliders */}
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-secondary)' }}>Size</span>
            <input
              type="range"
              min="1"
              max="40"
              value={brushSize}
              onChange={(e) => setBrushSize(parseInt(e.target.value))}
              style={{
                accentColor: '#81e6d9',
                cursor: 'pointer',
                width: '80px',
              }}
            />
            <span style={{ fontSize: '0.8rem', width: '20px' }}>{brushSize}px</span>
          </div>

          {tool !== 'eraser' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-secondary)' }}>Flow</span>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={opacity}
                onChange={(e) => setOpacity(parseFloat(e.target.value))}
                style={{
                  accentColor: '#81e6d9',
                  cursor: 'pointer',
                  width: '80px',
                }}
              />
              <span style={{ fontSize: '0.8rem', width: '30px' }}>{Math.round(opacity * 100)}%</span>
            </div>
          )}
        </div>

        {/* Undo/Clear buttons */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={undo}
            disabled={history.length <= 1}
            className="btn-ethereal"
            style={{ padding: '8px 12px', minWidth: 'auto' }}
            title="Undo"
          >
            <RotateCcw size={16} />
          </button>
          <button
            onClick={() => clearCanvas(false)}
            className="btn-ethereal"
            style={{ padding: '8px 12px', minWidth: 'auto' }}
            title="Clear canvas"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Palette Colors (only shown for brush tool) */}
      {tool === 'brush' && (
        <div
          style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            padding: '4px 0',
          }}
        >
          {palettes.map((p) => (
            <button
              key={p.value}
              onClick={() => setColor(p.value)}
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: p.value,
                border: color === p.value ? '2px solid #fff' : '1px solid rgba(255,255,255,0.2)',
                boxShadow: color === p.value ? `0 0 10px ${p.value}` : 'none',
                transform: color === p.value ? 'scale(1.15)' : 'scale(1)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              title={p.name}
            />
          ))}
        </div>
      )}

      {/* Canvas Area */}
      <div
        style={{
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: 'inset 0 0 20px rgba(0,0,0,0.8)',
          touchAction: 'none',
          position: 'relative',
        }}
      >
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          style={{
            display: 'block',
            cursor: tool === 'eraser' ? 'crosshair' : 'url(https://img.icons8.com/material-outlined/24/000000/paint-brush.png) 0 24, crosshair',
            width: '100%',
          }}
        />
      </div>

      {/* Action panel */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-ethereal"
          style={{
            background: 'linear-gradient(135deg, rgba(129, 230, 217, 0.45), rgba(214, 188, 250, 0.45))',
            borderColor: '#81e6d9',
            boxShadow: '0 4px 15px rgba(129, 230, 217, 0.2)',
          }}
        >
          {saving ? (
            'Preserving...'
          ) : (
            <>
              <Sparkles size={16} /> Save to My Journal
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default CanvasDraw;
