/* =====================================================================
   FOREVER WITH YOU — Canvas Particles, Heart Explosion & Custom Cursor
   Pure Vanilla ES6 JavaScript | Zero External Libraries
   ===================================================================== */

window.FWYAnimations = (() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HEART_COLORS = ['#f9a8d4', '#f472b6', '#e879f9', '#c084fc', '#f0c4a8', '#fde2e4'];

  /** Draw a smooth vector heart on a 2D canvas context */
  function drawHeart(ctx, x, y, size, rotation, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    const scale = size / 20;
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(-12, -4, -14, -14, -6, -15);
    ctx.bezierCurveTo(-2, -15.5, 0, -11, 0, -9);
    ctx.bezierCurveTo(0, -11, 2, -15.5, 6, -15);
    ctx.bezierCurveTo(14, -14, 12, -4, 0, 6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /** Ambient floating hearts + glowing rose-gold dust particles */
  function initAmbientParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 640;
    const count = isMobile ? 22 : 36;

    const particles = Array.from({ length: count }, (_, i) => {
      const isHeart = i % 3 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: isHeart ? 7 + Math.random() * 11 : 1.4 + Math.random() * 3.1,
        speedY: 0.2 + Math.random() * (isHeart ? 0.44 : 0.26),
        driftX: (Math.random() - 0.5) * 0.3,
        phase: Math.random() * Math.PI * 2,
        wobble: 0.008 + Math.random() * 0.015,
        rotation: (Math.random() - 0.5) * 0.6,
        alpha: isHeart ? 0.14 + Math.random() * 0.22 : 0.16 + Math.random() * 0.36,
        color: HEART_COLORS[i % HEART_COLORS.length],
        isHeart,
      };
    });

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    function frame() {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.phase += p.wobble;
        p.y -= p.speedY;
        p.x += p.driftX + Math.sin(p.phase) * 0.24;

        if (p.y < -30) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }
        if (p.x < -30) p.x = width + 20;
        if (p.x > width + 30) p.x = -20;

        if (p.isHeart) {
          drawHeart(
            ctx,
            p.x,
            p.y,
            p.size,
            p.rotation + Math.sin(p.phase) * 0.18,
            p.color,
            p.alpha
          );
        } else {
          ctx.save();
          ctx.globalAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.phase * 1.9));
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.8);
          grad.addColorStop(0, p.color);
          grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      requestAnimationFrame(frame);
    }

    frame();
  }

  /** Full-screen heart explosion animation triggered on "YES ❤️" or surprise reveal */
  const bursts = [];
  let celebrationRunning = false;

  function triggerHeartExplosion(originX, originY, amount = 72) {
    const canvas = document.getElementById('celebration-canvas');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const cx = originX ?? canvas.width / 2;
    const cy = originY ?? canvas.height / 2;

    for (let i = 0; i < amount; i++) {
      const angle = (Math.PI * 2 * i) / amount + (Math.random() - 0.5) * 0.35;
      const speed = 3 + Math.random() * 9.5;
      bursts.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (2 + Math.random() * 3.5),
        gravity: 0.14 + Math.random() * 0.08,
        size: 9 + Math.random() * 14,
        rotation: (Math.random() - 0.5) * 1.2,
        rotSpeed: (Math.random() - 0.5) * 0.12,
        alpha: 1,
        decay: 0.008 + Math.random() * 0.009,
        color: HEART_COLORS[i % HEART_COLORS.length],
        isSpark: i % 4 === 0,
      });
    }

    if (celebrationRunning) return;
    celebrationRunning = true;

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += b.gravity;
        b.vx *= 0.99;
        b.rotation += b.rotSpeed;
        b.alpha -= b.decay;

        if (b.alpha <= 0) {
          bursts.splice(i, 1);
          continue;
        }

        if (b.isSpark) {
          ctx.save();
          ctx.globalAlpha = b.alpha;
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.size * 0.28, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          drawHeart(ctx, b.x, b.y, b.size, b.rotation, b.color, b.alpha);
        }
      }

      if (bursts.length > 0) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        celebrationRunning = false;
      }
    }

    tick();
  }

  /** Custom desktop heart cursor with trailing rose-gold spark particles */
  function initCustomCursor() {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (!isFinePointer || isTouch || prefersReducedMotion) return;

    const cursor = document.getElementById('custom-cursor');
    const aura = document.getElementById('cursor-aura');
    const canvas = document.getElementById('celebration-canvas');
    if (!cursor || !aura) return;

    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let cursorX = -100;
    let cursorY = -100;
    let auraX = -100;
    let auraY = -100;
    let lastTrailTime = 0;

    window.addEventListener(
      'mousemove',
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        const target = e.target;
        const interactive = Boolean(
          target &&
            target.closest &&
            target.closest('a, button, input, textarea, [role="button"], .timeline-card, .gallery-item')
        );
        cursor.classList.toggle('is-hovering', interactive);
        aura.classList.toggle('is-hovering', interactive);

        // Emit delicate trailing sparkles
        const now = performance.now();
        if (canvas && now - lastTrailTime > 55) {
          lastTrailTime = now;
          bursts.push({
            x: mouseX,
            y: mouseY,
            vx: (Math.random() - 0.5) * 0.9,
            vy: -0.6 - Math.random() * 0.8,
            gravity: 0.015,
            size: 6 + Math.random() * 5,
            rotation: (Math.random() - 0.5) * 0.8,
            rotSpeed: (Math.random() - 0.5) * 0.04,
            alpha: 0.72,
            decay: 0.028,
            color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
            isSpark: Math.random() > 0.45,
          });
          if (!celebrationRunning) {
            triggerHeartExplosion(mouseX, mouseY, 0);
          }
        }
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      aura.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
      cursor.style.opacity = '1';
      aura.style.opacity = '1';
    });

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.28;
      cursorY += (mouseY - cursorY) * 0.28;
      auraX += (mouseX - auraX) * 0.14;
      auraY += (mouseY - auraY) * 0.14;

      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      aura.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    }

    animateCursor();
  }

  /** Scroll-triggered reveal observer */
  let revealObserver = null;

  function observeReveals() {
    const items = document.querySelectorAll('.reveal:not(.is-revealed)');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
      );
    }

    items.forEach((el) => revealObserver.observe(el));
  }

  /** Top scroll ribbon + glowing timeline progress spine */
  function initScrollProgress() {
    const bar = document.getElementById('scroll-progress-bar');
    const timelineWrap = document.getElementById('timeline-wrapper');
    const spineFill = document.getElementById('timeline-progress');

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (bar && docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        bar.style.width = `${pct}%`;
      }

      if (timelineWrap && spineFill) {
        const rect = timelineWrap.getBoundingClientRect();
        const triggerStart = window.innerHeight * 0.72;
        const progress = (triggerStart - rect.top) / Math.max(1, rect.height);
        const clamped = Math.min(1, Math.max(0, progress));
        spineFill.style.height = `${clamped * 100}%`;
      }
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  function init() {
    initAmbientParticles();
    initCustomCursor();
    observeReveals();
    initScrollProgress();
  }

  return {
    init,
    observeReveals,
    triggerHeartExplosion,
    drawHeart,
  };
})();
