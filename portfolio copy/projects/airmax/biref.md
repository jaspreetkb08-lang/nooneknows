# Project Brief: AirPods Max — Antigravity Product Slider
> Vanilla HTML + CSS + JavaScript · No frameworks · Single page

---

## 🎯 What You're Building

An **AirPods Max product showcase** with a full-screen image slider, rebuilt with a **deep-space antigravity theme** where headphones float weightlessly, text drifts in from below, and a fully custom cursor system (trail, ripple, magnetic) brings the page to life.

---

## 📸 Original Layout (from screenshot)

```
┌─────────────────────────────────────────────────────────┐
│  🍎 AirPods Max          [slide 2 of 3 partially visible]│
│                                                          │
│  Apple AirPods Max              ┌──────────────────┐    │
│  Wireless Over-Ear              │                  │    │
│  Headphones.                    │  [Headphone img] │    │
│                                 │   (large, right) │    │
│  Active Noise Cancelling...     └──────────────────┘    │
│                                                          │
│  $779.99                                                 │
│  [ig] [fb] [tw]                                         │
│                                                          │
│              ●  ○  ○   ← slide dots                     │
│[ig]                                                      │
│[fb]  ← side bar                                          │
│[tw]                                                      │
└─────────────────────────────────────────────────────────┘
```

- **Background**: Muted sage green (changes per slide)
- **Left half**: Logo, product name, description, price, social icons
- **Right half**: Large product photo
- **Bottom center**: 3 navigation dots
- **Left edge**: Vertical social icon strip

---

## 🌌 Antigravity Theme Transformation

| Element | Original | Antigravity Version |
|---|---|---|
| Background | Flat muted color | Deep space: `#05070f` base + star field canvas |
| Slide color | Pastel tint | Glowing nebula cloud in accent color (radial, ~12% opacity) |
| Product image | Static | Drifts and tilts in a looping float animation |
| Slide transition | Instant swap | Content floats UP from below + fades in (staggered) |
| Typography | Clean sans-serif | `Orbitron` (headings) + `Exo 2` (body) from Google Fonts |
| Cursor | Default browser | Custom dot + ring + trail + ripple + magnetic |
| Depth | Flat | Vignette overlay, drop-shadow glow on product |

---

## 🎨 Color System

Each slide has a unique accent color applied via CSS custom property `--accent-color`.

```
Slide 1 — Green:  #5EBD8E
Slide 2 — Blue:   #4A90D9
Slide 3 — Pink:   #D4788A
```

`--accent-color` drives: nebula tint · cursor ring · price text · dot glow · image drop-shadow · text glow.

Set on `<html>` element in JS when changing slides:
```js
document.documentElement.style.setProperty('--accent-color', slide.dataset.color);
```

---

## 🗂️ File Structure

```
project/
├── index.html
├── style.css
├── main.js
└── assets/
    ├── logo.svg
    ├── green.png
    ├── blue.png
    ├── pink.png
    ├── instagram-icon.svg
    ├── facebook-icon.svg
    └── twitter-icon.svg
```

**Hotlink assets directly** (no download needed):
```
https://www.yudiz.com/codepen/headphone-slider/logo.svg
https://www.yudiz.com/codepen/headphone-slider/green.png
https://www.yudiz.com/codepen/headphone-slider/blue.png
https://www.yudiz.com/codepen/headphone-slider/pink.png
https://www.yudiz.com/codepen/headphone-slider/instagram-icon.svg
https://www.yudiz.com/codepen/headphone-slider/facebook-icon.svg
https://www.yudiz.com/codepen/headphone-slider/twitter-icon.svg
```

---

## 🏗️ HTML Structure (`index.html`)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AirPods Max — Antigravity</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Exo+2:wght@300;400;600&display=swap">
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <!-- Custom cursor -->
  <div class="cursor-dot"  aria-hidden="true"></div>
  <div class="cursor-ring" aria-hidden="true"></div>

  <!-- Star field -->
  <canvas id="stars" aria-hidden="true"></canvas>

  <!-- Slider -->
  <section class="slider" role="region" aria-label="Product Slider">

    <!-- SLIDE 1: Green -->
    <div class="slide active" data-color="#5EBD8E" data-index="0">
      <div class="slide-content">
        <div class="logo">
          <img src="https://www.yudiz.com/codepen/headphone-slider/logo.svg" alt="Apple">
          <span>AirPods Max</span>
        </div>
        <h2 class="product-title">Apple AirPods Max Wireless Over-Ear Headphones.</h2>
        <p class="product-desc">Active Noise Cancelling, Transparency Mode, Spatial Audio, Digital Crown for Volume Control. Bluetooth Headphones for iPhone</p>
        <h3 class="product-price">$779.99</h3>
        <div class="social-icons">
          <a href="#" aria-label="Instagram" class="magnetic"><img src="https://www.yudiz.com/codepen/headphone-slider/instagram-icon.svg" alt=""></a>
          <a href="#" aria-label="Facebook"  class="magnetic"><img src="https://www.yudiz.com/codepen/headphone-slider/facebook-icon.svg"  alt=""></a>
          <a href="#" aria-label="Twitter"   class="magnetic"><img src="https://www.yudiz.com/codepen/headphone-slider/twiter-icon.svg"    alt=""></a>
        </div>
      </div>
      <div class="slide-image">
        <img src="https://www.yudiz.com/codepen/headphone-slider/green.png" alt="AirPods Max in Green" class="floating-product">
      </div>
    </div>

    <!-- SLIDE 2: Blue -->
    <div class="slide" data-color="#4A90D9" data-index="1">
      <!-- same structure, swap green.png → blue.png -->
    </div>

    <!-- SLIDE 3: Pink -->
    <div class="slide" data-color="#D4788A" data-index="2">
      <!-- same structure, swap green.png → pink.png -->
    </div>

    <!-- Dots -->
    <div class="slider-nav" role="tablist" aria-label="Slide navigation">
      <button class="dot active" role="tab" aria-selected="true"  aria-label="Slide 1"></button>
      <button class="dot"        role="tab" aria-selected="false" aria-label="Slide 2"></button>
      <button class="dot"        role="tab" aria-selected="false" aria-label="Slide 3"></button>
    </div>

    <!-- Side social bar -->
    <nav class="side-social" aria-label="Social links">
      <a href="#" aria-label="Instagram" class="magnetic"><img src="https://www.yudiz.com/codepen/headphone-slider/instagram-icon.svg" alt=""></a>
      <a href="#" aria-label="Facebook"  class="magnetic"><img src="https://www.yudiz.com/codepen/headphone-slider/facebook-icon.svg"  alt=""></a>
      <a href="#" aria-label="Twitter"   class="magnetic"><img src="https://www.yudiz.com/codepen/headphone-slider/twiter-icon.svg"    alt=""></a>
    </nav>

  </section>

  <script src="main.js"></script>
</body>
</html>
```

---

## 🎨 CSS (`style.css`) — Full Breakdown

### Google Fonts + Reset
```css
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Exo+2:wght@300;400;600&display=swap');

*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  cursor: none;
}

:root {
  --accent-color: #5EBD8E; /* updated by JS per slide */
}

body {
  overflow: hidden;
  width: 100vw;
  height: 100vh;
  background: #05070f;
  font-family: 'Exo 2', sans-serif;
  color: #fff;
}
```

### Star Canvas
```css
#stars {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}
```

### Space Vignette
```css
body::after {
  content: '';
  position: fixed;
  inset: 0;
  background: radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.7) 100%);
  pointer-events: none;
  z-index: 2;
}
```

### Slider Container
```css
.slider {
  position: relative;
  width: 100vw;
  height: 100vh;
  z-index: 1;
}
```

### Individual Slides
```css
.slide {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  padding: 0 8vw;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.6s ease;
}

.slide.active {
  opacity: 1;
  pointer-events: all;
}

/* Nebula tint overlay */
.slide::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 80% 70% at 65% 45%, var(--accent-color), transparent);
  opacity: 0.12;
  pointer-events: none;
  z-index: 0;
  transition: opacity 0.6s ease;
}

.slide-content,
.slide-image {
  position: relative;
  z-index: 1;
}
```

### Text Content
```css
.logo {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 2rem;
  opacity: 0.85;
}

.logo img { width: 22px; filter: invert(1); }
.logo span { font-family: 'Exo 2', sans-serif; font-size: 0.9rem; letter-spacing: 0.12em; }

.product-title {
  font-family: 'Orbitron', sans-serif;
  font-size: clamp(1.6rem, 3vw, 2.8rem);
  font-weight: 900;
  line-height: 1.2;
  margin-bottom: 1.2rem;
  text-shadow: 0 0 50px var(--accent-color);
}

.product-desc {
  font-family: 'Exo 2', sans-serif;
  font-weight: 300;
  font-size: clamp(0.8rem, 1.1vw, 0.95rem);
  color: rgba(255,255,255,0.6);
  line-height: 1.8;
  max-width: 380px;
  margin-bottom: 1.5rem;
}

.product-price {
  font-family: 'Orbitron', sans-serif;
  font-size: clamp(1.4rem, 2.2vw, 2rem);
  color: var(--accent-color);
  letter-spacing: 0.06em;
  margin-bottom: 1.8rem;
  text-shadow: 0 0 20px var(--accent-color);
}

.social-icons {
  display: flex;
  gap: 1rem;
}

.social-icons a img {
  width: 32px;
  height: 32px;
  filter: invert(1);
  opacity: 0.7;
  transition: opacity 0.2s, transform 0.3s ease;
}
```

### Float-In Entrance Animations (staggered)
```css
/* Reset all animated children when slide becomes active */
.slide.active .logo          { animation: float-in 0.7s 0.0s cubic-bezier(0.22,1,0.36,1) both; }
.slide.active .product-title { animation: float-in 0.7s 0.1s cubic-bezier(0.22,1,0.36,1) both; }
.slide.active .product-desc  { animation: float-in 0.7s 0.2s cubic-bezier(0.22,1,0.36,1) both; }
.slide.active .product-price { animation: float-in 0.7s 0.3s cubic-bezier(0.22,1,0.36,1) both; }
.slide.active .social-icons  { animation: float-in 0.7s 0.4s cubic-bezier(0.22,1,0.36,1) both; }
.slide.active .floating-product { animation: antigravity-drift 7s ease-in-out infinite, float-in 0.9s 0.2s cubic-bezier(0.22,1,0.36,1) both; }

@keyframes float-in {
  from { opacity: 0; transform: translateY(55px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

### Antigravity Product Image
```css
.slide-image {
  display: flex;
  justify-content: center;
  align-items: center;
}

.floating-product {
  width: 88%;
  max-width: 540px;
  will-change: transform;
  filter: drop-shadow(0 40px 80px var(--accent-color));
  animation: antigravity-drift 7s ease-in-out infinite;
}

@keyframes antigravity-drift {
  0%   { transform: translateY(0px)   rotate(0deg)    scale(1); }
  20%  { transform: translateY(-18px) rotate(1.2deg)  scale(1.01); }
  45%  { transform: translateY(-28px) rotate(-0.6deg) scale(1.02); }
  70%  { transform: translateY(-15px) rotate(1.5deg)  scale(1.01); }
  100% { transform: translateY(0px)   rotate(0deg)    scale(1); }
}
```

### Slider Navigation Dots
```css
.slider-nav {
  position: absolute;
  bottom: 2.5rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 14px;
  z-index: 10;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255,255,255,0.25);
  border: none;
  outline: none;
  transition: background 0.3s, transform 0.3s, box-shadow 0.3s;
}

.dot.active {
  background: var(--accent-color);
  transform: scale(1.5);
  box-shadow: 0 0 12px var(--accent-color);
}
```

### Side Social Bar
```css
.side-social {
  position: absolute;
  left: 1.8rem;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  z-index: 10;
}

.side-social a img {
  width: 20px;
  filter: invert(1);
  opacity: 0.5;
  transition: opacity 0.2s;
  display: block;
}

.side-social a:hover img { opacity: 1; }
```

### Custom Cursor Styles
```css
/* Cursor elements */
.cursor-dot {
  position: fixed;
  width: 8px; height: 8px;
  background: #fff;
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
}

.cursor-ring {
  position: fixed;
  width: 40px; height: 40px;
  border: 1.5px solid var(--accent-color);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9998;
  transform: translate(-50%, -50%);
  will-change: transform, left, top;
  transition: border-color 0.4s ease, width 0.2s ease, height 0.2s ease, background 0.2s ease;
}

.cursor-ring.expand {
  width: 56px; height: 56px;
  background: rgba(255,255,255,0.04);
}

/* Trail particle */
.cursor-trail {
  position: fixed;
  width: 5px; height: 5px;
  background: var(--accent-color);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9997;
  transform: translate(-50%, -50%);
  transition: opacity 0.4s ease;
}

/* Click ripple */
.cursor-ripple {
  position: fixed;
  width: 14px; height: 14px;
  border: 1.5px solid var(--accent-color);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9996;
  transform: translate(-50%, -50%) scale(0);
  opacity: 1;
  animation: ripple-out 0.65s ease-out forwards;
}

@keyframes ripple-out {
  to {
    transform: translate(-50%, -50%) scale(7);
    opacity: 0;
  }
}
```

### Accessibility Override
```css
@media (prefers-reduced-motion: reduce) {
  .floating-product { animation: none !important; }
  .slide.active .logo,
  .slide.active .product-title,
  .slide.active .product-desc,
  .slide.active .product-price,
  .slide.active .social-icons,
  .slide.active .floating-product {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .cursor-dot,
  .cursor-ring { display: none !important; }
  *, *::before, *::after { cursor: auto !important; }
}
```

---

## ⚙️ JavaScript (`main.js`) — Full Breakdown

### Feature Detection
```js
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasPointer     = window.matchMedia('(pointer: fine)').matches;
```

### Star Field Canvas
```js
const canvas = document.getElementById('stars');
const ctx    = canvas.getContext('2d');
let stars    = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initStars(count = 280) {
  stars = Array.from({ length: count }, () => ({
    x:     Math.random() * canvas.width,
    y:     Math.random() * canvas.height,
    r:     Math.random() * 1.4 + 0.2,
    alpha: Math.random(),
    speed: Math.random() * 0.006 + 0.002,
    dir:   Math.random() > 0.5 ? 1 : -1,
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const s of stars) {
    s.alpha += s.speed * s.dir;
    if (s.alpha > 1 || s.alpha < 0.08) s.dir *= -1;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(drawStars);
}

window.addEventListener('resize', () => { resizeCanvas(); initStars(); });
resizeCanvas();
initStars();
if (!prefersReduced) drawStars();
```

### Slider
```js
const slides    = document.querySelectorAll('.slide');
const dots      = document.querySelectorAll('.dot');
let current     = 0;
let autoTimer   = null;

function setAccent(color) {
  document.documentElement.style.setProperty('--accent-color', color);
}

function goToSlide(index) {
  // Remove active from current
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  dots[current].setAttribute('aria-selected', 'false');

  current = (index + slides.length) % slides.length;

  // Force reflow on text children to restart float-in animation
  const children = slides[current].querySelectorAll(
    '.logo, .product-title, .product-desc, .product-price, .social-icons, .floating-product'
  );
  children.forEach(el => {
    el.style.animation = 'none';
    void el.offsetWidth; // trigger reflow
    el.style.animation = '';
  });

  slides[current].classList.add('active');
  dots[current].classList.add('active');
  dots[current].setAttribute('aria-selected', 'true');
  setAccent(slides[current].dataset.color);
}

function startAuto() {
  autoTimer = setInterval(() => goToSlide(current + 1), 4500);
}

function stopAuto() {
  clearInterval(autoTimer);
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    stopAuto();
    goToSlide(i);
    startAuto();
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { stopAuto(); goToSlide(current + 1); startAuto(); }
  if (e.key === 'ArrowLeft')  { stopAuto(); goToSlide(current - 1); startAuto(); }
});

// Init
setAccent(slides[0].dataset.color);
startAuto();
```

### Custom Cursor (pointer devices only)
```js
const cursorDot  = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

if (!hasPointer || prefersReduced) {
  cursorDot.style.display  = 'none';
  cursorRing.style.display = 'none';
} else {
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Dot snaps immediately
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';

    spawnTrail(mouseX, mouseY);
  });

  // Lerp ring toward cursor
  (function lerpLoop() {
    ringX += (mouseX - ringX) * 0.1;
    ringY += (mouseY - ringY) * 0.1;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top  = ringY + 'px';
    requestAnimationFrame(lerpLoop);
  })();
}
```

### Cursor Trail
```js
let lastTrail = 0;

function spawnTrail(x, y) {
  const now = Date.now();
  if (now - lastTrail < 45) return; // ~22 particles/sec max
  lastTrail = now;

  // Limit total particles in DOM
  const existing = document.querySelectorAll('.cursor-trail');
  if (existing.length >= 14) existing[0].remove();

  const p = document.createElement('div');
  p.className = 'cursor-trail';
  p.style.left    = x + 'px';
  p.style.top     = y + 'px';
  p.style.opacity = '0.65';
  document.body.appendChild(p);

  requestAnimationFrame(() => { p.style.opacity = '0'; });
  setTimeout(() => p.remove(), 500);
}
```

### Click Ripple
```js
document.addEventListener('mousedown', (e) => {
  if (!hasPointer || prefersReduced) return;
  const r = document.createElement('div');
  r.className   = 'cursor-ripple';
  r.style.left  = e.clientX + 'px';
  r.style.top   = e.clientY + 'px';
  document.body.appendChild(r);
  setTimeout(() => r.remove(), 700);
});
```

### Magnetic Hover
```js
document.querySelectorAll('.magnetic').forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width  / 2)) * 0.3;
    const dy = (e.clientY - (rect.top  + rect.height / 2)) * 0.3;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
    cursorRing?.classList.add('expand');
  });

  el.addEventListener('mouseleave', () => {
    el.style.transform = 'translate(0, 0)';
    cursorRing?.classList.remove('expand');
  });
});
```

---

## 📐 Measurements Reference

| Property | Value |
|---|---|
| Grid layout | `grid-template-columns: 1fr 1fr` |
| Section padding | `0 8vw` |
| Product image max-width | `540px` |
| Cursor dot | `8px` circle |
| Cursor ring | `40px` circle (56px on hover) |
| Slide auto-advance | `4500ms` |
| Trail throttle | `45ms` (~22/sec) |
| Max trail particles | `14` |
| Float-in animation duration | `0.7s` |
| Float-in stagger step | `0.1s` per element |
| Antigravity drift cycle | `7s` |

---

## ✅ Build Checklist

**Layout**
- [ ] Full-screen 2-column grid (text left, image right)
- [ ] Logo top-left within slide
- [ ] Side social bar, vertically centered on left edge
- [ ] Dot navigation centered at bottom

**3 Slides**
- [ ] Slide 1: Green (`#5EBD8E`, `green.png`)
- [ ] Slide 2: Blue (`#4A90D9`, `blue.png`)
- [ ] Slide 3: Pink (`#D4788A`, `pink.png`)
- [ ] `data-color` attribute drives `--accent-color` on slide change
- [ ] Reflow trick restarts float-in animation each time

**Antigravity Effects**
- [ ] Star field canvas (twinkling, 280 stars)
- [ ] Nebula overlay per slide (radial gradient, `~12%` opacity)
- [ ] Vignette `body::after`
- [ ] Product image `antigravity-drift` loop (drift + tilt + subtle scale)
- [ ] Text children `float-in` with staggered `animation-delay`
- [ ] `drop-shadow` on product image using `--accent-color`
- [ ] `text-shadow` glow on title and price

**Cursor System**
- [ ] Cursor dot snaps to `mousemove`
- [ ] Cursor ring lerps (smooth lag follow)
- [ ] Trail particles (throttled, fade out, DOM-limited)
- [ ] Click ripple on `mousedown`
- [ ] Magnetic effect on all `.magnetic` elements (ring expands on hover)
- [ ] Only activates when `pointer: fine` is true
- [ ] Fully disabled when `prefers-reduced-motion` is set

**Accessibility**
- [ ] `aria-label` on all icon `<a>` tags
- [ ] Dots have `role="tab"` and `aria-selected`
- [ ] Keyboard arrow key navigation
- [ ] `prefers-reduced-motion` CSS + JS guard

---

## 💡 Key Implementation Notes

1. **Restart animations on slide change** — Set `animation: none`, force a reflow with `void el.offsetWidth`, then clear the inline style. This re-triggers CSS animations without cloning elements.

2. **`--accent-color` is the single source of truth** — Cursor ring border, dot glow, price color, nebula tint, image shadow all derive from it. Updating one property transforms the whole page.

3. **`will-change: transform`** on `.floating-product` and `.cursor-ring` hints the browser to composite these on the GPU, keeping animations smooth.

4. **Trail particle cleanup** — Both a DOM count cap (`14 max`) and a `setTimeout` removal prevent unbounded DOM growth.

5. **Magnetic reset** — Set `el.style.transform = 'translate(0, 0)'` on `mouseleave`, not `''`, so the transition plays smoothly back to rest.