/**
 * ATELIER — Luxury Handbag Scrollytelling
 * Scroll-linked image-sequence engine, cinematic copy reveals,
 * ambient glow transitions, and premium micro-interactions.
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================
     CONSTANTS & CONFIG
  ============================================ */
  const FRAME_COUNT   = 240;
  const SCROLL_HEIGHT = 500; // vh multiplier — must match CSS .scroll-container height

  /* ============================================
     DOM REFS
  ============================================ */
  const canvas       = document.getElementById('bagCanvas');
  const ctx          = canvas.getContext('2d');
  const loader       = document.getElementById('loader');
  const loaderBar    = document.getElementById('loaderBar');
  const loaderLabel  = document.getElementById('loaderLabel');
  const navbar       = document.getElementById('navbar');
  const progressBar  = document.getElementById('scrollProgressBar');
  const ambientGlow  = document.getElementById('ambientGlow');
  const copyBlocks   = document.querySelectorAll('.copy-block');

  /* ============================================
     STATE
  ============================================ */
  let images         = new Array(FRAME_COUNT);
  let loadedCount    = 0;
  let currentFrameIdx = 0;
  let lastScrollY    = 0;
  let rafPending     = false;
  let isReady        = false;

  /* ============================================
     CANVAS RESIZE
  ============================================ */
  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    drawFrame(currentFrameIdx);
  }

  window.addEventListener('resize', resizeCanvas);

  /* ============================================
     IMAGE PRELOADER WITH PROGRESSIVE PROGRESS
  ============================================ */
  function framePath(i) {
    return `images/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;
  }

  function preloadImages() {
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      images[i - 1] = img;

      img.onload = () => {
        loadedCount++;
        const pct = loadedCount / FRAME_COUNT;

        // Update loader bar
        loaderBar.style.width = `${Math.round(pct * 100)}%`;
        loaderLabel.textContent = `Loading experience… ${Math.round(pct * 100)}%`;

        // Draw first frame as soon as it arrives
        if (loadedCount === 1) {
          resizeCanvas();
          drawFrame(0);
        }

        // All loaded → hide loader, enable experience
        if (loadedCount === FRAME_COUNT) {
          isReady = true;
          setTimeout(() => {
            loader.classList.add('hidden');
            // Initial state after loader
            updateScroll(window.scrollY);
          }, 400);
        }
      };

      img.onerror = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          isReady = true;
          setTimeout(() => {
            loader.classList.add('hidden');
            updateScroll(window.scrollY);
          }, 400);
        }
      };

      img.src = framePath(i); // Set src last!
    }
  }

  /* ============================================
     CANVAS RENDERER — object-fit: contain + centred
  ============================================ */
  function drawFrame(idx) {
    const img = images[idx];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // ---- Contain mode: image fills viewport keeping aspect, never cropped ----
    const cW = canvas.width;
    const cH = canvas.height;
    const iW = img.naturalWidth;
    const iH = img.naturalHeight;

    const scale    = Math.min(cW / iW, cH / iH);
    const drawW    = iW * scale;
    const drawH    = iH * scale;
    const drawX    = (cW - drawW) / 2;
    const drawY    = (cH - drawH) / 2;

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }

  /* ============================================
     EASING HELPERS
  ============================================ */
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function mapRange(value, inMin, inMax, outMin, outMax) {
    return outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin);
  }

  /* ============================================
     COPY BLOCK REVEAL SYSTEM
     Each block has data-start / data-end (0–1).
     We compute local opacity + Y-slide within that window.
  ============================================ */
  function updateCopyBlocks(progress) {
    copyBlocks.forEach(block => {
      const start      = parseFloat(block.dataset.start);
      const end        = parseFloat(block.dataset.end);
      const range      = end - start;
      const fadeWindow = range * 0.22; // 22% of range used for fade in + fade out

      let opacity    = 0;
      let translateY = 0;

      if (progress >= start && progress <= end) {
        if (progress < start + fadeWindow) {
          // --- FADE IN ---
          const t = (progress - start) / fadeWindow;
          const e = easeInOutCubic(t);
          opacity    = e;
          translateY = 28 * (1 - e);          // rise up 28px on entry

        } else if (progress > end - fadeWindow) {
          // --- FADE OUT ---
          const t = (end - progress) / fadeWindow;
          const e = easeInOutCubic(t);
          opacity    = e;
          translateY = -28 * (1 - e);         // float up 28px on exit

        } else {
          // --- FULLY VISIBLE ---
          opacity    = 1;
          translateY = 0;
        }
      }

      block.style.opacity   = opacity;
      block.style.transform = `translateY(${translateY}px)`;
    });
  }

  /* ============================================
     AMBIENT GLOW — transitions from neutral to
     warm gold during hardware section (65–85%)
  ============================================ */
  function updateAmbientGlow(progress) {
    // Ramp glow intensity during hardware reveal
    const glowProgress = clamp(mapRange(progress, 0.6, 0.85, 0, 1), 0, 1);
    const alpha        = 0.04 + glowProgress * 0.14;
    const size         = 60 + glowProgress * 20; // 60–80vw

    ambientGlow.style.background = `radial-gradient(circle,
      rgba(212, 175, 106, ${alpha}) 0%,
      rgba(5, 5, 5, 0) 68%)`;
    ambientGlow.style.width  = `${size}vw`;
    ambientGlow.style.height = `${size}vw`;
  }

  /* ============================================
     FRAME MAPPING WITH SMOOTH INTERPOLATION
  ============================================ */
  function progressToFrame(progress) {
    // Map 0–1 scroll progress to 0–239 frame index
    const raw = progress * (FRAME_COUNT - 1);
    return Math.round(clamp(raw, 0, FRAME_COUNT - 1));
  }

  /* ============================================
     NAVBAR
  ============================================ */
  function updateNavbar(progress) {
    if (progress > 0.025) {
      navbar.classList.add('visible');
    } else {
      navbar.classList.remove('visible');
    }
  }

  /* ============================================
     SCROLL PROGRESS BAR
  ============================================ */
  function updateProgressBar(progress) {
    progressBar.style.width = `${progress * 100}%`;
  }

  /* ============================================
     MASTER UPDATE — called every rAF
  ============================================ */
  function updateScroll(scrollY) {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) return;

    const progress = clamp(scrollY / maxScroll, 0, 1);

    // Image sequence
    const frameIdx = progressToFrame(progress);
    if (frameIdx !== currentFrameIdx) {
      currentFrameIdx = frameIdx;
      drawFrame(currentFrameIdx);
    }

    updateCopyBlocks(progress);
    updateNavbar(progress);
    updateProgressBar(progress);
    updateAmbientGlow(progress);
  }

  /* ============================================
     SCROLL LISTENER — throttled via rAF
  ============================================ */
  function onScroll() {
    lastScrollY = window.scrollY;
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(() => {
        updateScroll(lastScrollY);
        rafPending = false;
      });
    }
  }

  /* ============================================
     SMOOTH SCROLL TO SECTION (nav links)
  ============================================ */
  function initNavLinks() {
    const links = document.querySelectorAll('.nav-link');
    const sectionMap = {
      '#overview':       0.00,
      '#craftsmanship':  0.15,
      '#materials':      0.40,
      '#hardware':       0.65,
      '#buy':            0.85,
    };

    links.forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const href = link.getAttribute('href');
        const pct  = sectionMap[href];
        if (pct === undefined) return;

        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const targetY   = pct * maxScroll;

        window.scrollTo({ top: targetY, behavior: 'smooth' });
      });
    });
  }

  /* ============================================
     NAV CTA — scroll to hero
  ============================================ */
  document.getElementById('navCtaBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ============================================
     CTA BUTTONS
  ============================================ */
  document.getElementById('discoverBtn')?.addEventListener('click', () => {
    // Placeholder — scroll back to top for demo
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ============================================
     PARALLAX CURSOR TILT (subtle canvas tilt)
  ============================================ */
  let cursorX = 0, cursorY = 0;
  let tiltX = 0, tiltY = 0;

  document.addEventListener('mousemove', e => {
    cursorX = (e.clientX / window.innerWidth  - 0.5) * 2; // -1 to 1
    cursorY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // Lerp canvas subtle parallax every frame
  function tick() {
    tiltX += (cursorX - tiltX) * 0.06;
    tiltY += (cursorY - tiltY) * 0.06;
    canvas.style.transform = `translate(${tiltX * 8}px, ${tiltY * 5}px) scale(1.02)`;
    requestAnimationFrame(tick);
  }

  /* ============================================
     INIT
  ============================================ */
  function init() {
    resizeCanvas();
    preloadImages();
    window.addEventListener('scroll', onScroll, { passive: true });
    initNavLinks();
    tick(); // start the cursor parallax loop
    // Kick first render
    updateScroll(window.scrollY);
  }

  init();
});
