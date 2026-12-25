/* =====================================================================
   FOREVER WITH YOU — Masonry Memory Gallery & Fullscreen Lightbox
   Loads images directly from local assets/images/ folder
   ===================================================================== */

window.FWYGallery = (() => {
  'use strict';

  const MEMORIES = [
    
    {
      title: 'Twilight Promenade',
      caption: 'Rain-kissed cobblestones, warm rose-gold reflections, and nowhere else I would rather be.',
      src: 'assets/images/1.jpeg',
      category: 'Us',
      dateLabel: 'Golden Hour',
      aspect: 'portrait',
    },
    {
      title: 'Blush Roses & Candlelight',
      caption: 'Two glasses, soft laughter, and a night that glowed brighter than the fairy lights.',
      src: 'assets/images/2.jpeg',
      category: 'Dates',
      dateLabel: 'Evening Glow',
      aspect: 'square',
    },
    {
      title: 'Letters & Peonies',
      caption: 'Every unspoken thought kept in ink, kissed by sunset shadows and quiet affection.',
      src: 'assets/images/3.jpeg',
      category: 'Moments',
      dateLabel: 'Sweet Notes',
      aspect: 'portrait',
    },
    {
      title: 'Beneath a Million Stars',
      caption: 'A quiet hillside, glowing lanterns, and wishes drifting softly into the lavender dusk.',
      src: 'assets/images/5.jpeg',
      category: 'Nights',
      dateLabel: 'Midnight Sky',
      aspect: 'landscape',
    },
    {
      title: 'Sparklers by the Tide',
      caption: 'Fleeting embers reflecting on calm violet waves — a memory meant to glow forever.',
      src: 'assets/images/4.jpeg',
      category: 'Dreams',
      dateLabel: 'Twilight Coast',
      aspect: 'square',
    },
    {
      title: 'Lanterns & Cherry Blossoms',
      caption: 'Delicate petals drifting through midnight plum air, just soft enough to feel like a dream.',
      src: 'assets/images/6.jpeg',
      category: 'Nights',
      dateLabel: 'Spring Night',
      aspect: 'landscape',
    },
  ];

  let activeCategory = 'All';
  let filteredItems = [...MEMORIES];
  let lightboxIndex = -1;
  let touchStartX = 0;

  const els = {};

  function cacheElements() {
    els.grid = document.getElementById('gallery-grid');
    els.filters = document.getElementById('gallery-filters');
    els.lightbox = document.getElementById('lightbox');
    els.img = document.getElementById('lightbox-img');
    els.meta = document.getElementById('lightbox-meta');
    els.title = document.getElementById('lightbox-title');
    els.desc = document.getElementById('lightbox-desc');
    els.counter = document.getElementById('lightbox-counter');
    els.closeBtn = document.getElementById('lightbox-close');
    els.prevBtn = document.getElementById('lightbox-prev');
    els.nextBtn = document.getElementById('lightbox-next');
  }

  function renderGrid() {
    if (!els.grid) return;
    filteredItems =
      activeCategory === 'All'
        ? [...MEMORIES]
        : MEMORIES.filter((item) => item.category === activeCategory);

    els.grid.innerHTML = '';

    filteredItems.forEach((item, idx) => {
      const figure = document.createElement('figure');
      figure.className = 'gallery-item reveal';
      figure.setAttribute('tabindex', '0');
      figure.setAttribute('role', 'button');
      figure.setAttribute('aria-label', `Open ${item.title} in fullscreen preview`);

      figure.innerHTML = `
        <div class="gallery-media ${item.aspect}">
          <img src="${item.src}" alt="${item.title}" loading="lazy">
          <span class="gallery-zoom-icon glass-pill" aria-hidden="true">
            <svg class="icon-svg" viewBox="0 0 24 24">
              <polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/>
              <line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>
            </svg>
          </span>
          <figcaption class="gallery-caption">
            <span class="gallery-meta">${item.category} · ${item.dateLabel}</span>
            <h3 class="gallery-title">${item.title}</h3>
            <p class="gallery-desc">${item.caption}</p>
          </figcaption>
        </div>
      `;

      const open = () => openLightbox(idx);
      figure.addEventListener('click', open);
      figure.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });

      els.grid.appendChild(figure);
    });

    if (window.FWYAnimations) {
      window.FWYAnimations.observeReveals();
    }
  }

  function updateLightboxContent() {
    const item = filteredItems[lightboxIndex];
    if (!item) return;
    els.img.src = item.src;
    els.img.alt = item.title;
    els.meta.textContent = `${item.category} · ${item.dateLabel}`;
    els.title.textContent = item.title;
    els.desc.textContent = item.caption;
    els.counter.textContent = `${lightboxIndex + 1} / ${filteredItems.length}`;
  }

  function openLightbox(index) {
    if (!els.lightbox || !filteredItems.length) return;
    lightboxIndex = index;
    updateLightboxContent();
    els.lightbox.classList.remove('hidden');
    document.body.classList.add('modal-open');
    els.closeBtn?.focus();
  }

  function closeLightbox() {
    if (!els.lightbox) return;
    els.lightbox.classList.add('hidden');
    document.body.classList.remove('modal-open');
    lightboxIndex = -1;
  }

  function stepLightbox(delta) {
    if (lightboxIndex < 0 || !filteredItems.length) return;
    lightboxIndex = (lightboxIndex + delta + filteredItems.length) % filteredItems.length;
    updateLightboxContent();
  }

  function bindEvents() {
    if (els.filters) {
      els.filters.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCategory = btn.dataset.category || 'All';
          els.filters.querySelectorAll('.filter-pill').forEach((p) => {
            const active = p === btn;
            p.classList.toggle('active', active);
            p.setAttribute('aria-selected', String(active));
          });
          renderGrid();
        });
      });
    }

    els.closeBtn?.addEventListener('click', closeLightbox);
    els.prevBtn?.addEventListener('click', () => stepLightbox(-1));
    els.nextBtn?.addEventListener('click', () => stepLightbox(1));

    els.lightbox?.addEventListener('click', (e) => {
      if (e.target === els.lightbox) closeLightbox();
    });

    // Touch swipe support on mobile
    els.lightbox?.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );

    els.lightbox?.addEventListener(
      'touchend',
      (e) => {
        const diff = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 48) {
          stepLightbox(diff < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      if (lightboxIndex < 0) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    });
  }

  function init() {
    cacheElements();
    renderGrid();
    bindEvents();
  }

  return { init };
})();
