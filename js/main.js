/* =====================================================================
   FOREVER WITH YOU — Application Bootstrap & Global Controls
   Pure Vanilla ES6 JavaScript | Works directly in VS Code Live Server
   ===================================================================== */

(() => {
  'use strict';

  /** Global gentle toast helper */
  window.FWYToast = function showToast(message, duration = 3600) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 320);
    }, duration);
  };

  function initWelcomeFlow() {
    const welcome = document.getElementById('welcome-screen');
    const mainExp = document.getElementById('main-experience');
    const openBtn = document.getElementById('open-surprise-btn');
    const restartBtn = document.getElementById('restart-btn');

    function openSurprise() {
      // Trigger celebratory burst right from the button
      const rect = openBtn?.getBoundingClientRect();
      window.FWYAnimations?.triggerHeartExplosion(
        rect ? rect.left + rect.width / 2 : window.innerWidth / 2,
        rect ? rect.top + rect.height / 2 : window.innerHeight / 2,
        52
      );

      // Start background romantic music ONLY after explicit user click
      window.FWYMusic?.play();

      welcome?.classList.add('is-opening');
      document.body.classList.remove('welcome-locked');
      mainExp?.setAttribute('aria-hidden', 'false');

      setTimeout(() => {
        welcome?.classList.add('hidden');
        mainExp?.classList.add('is-visible');
        window.FWYAnimations?.observeReveals();
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, 650);
    }

    function restartExperience() {
      window.FWYInteractions?.resetExperience();
      mainExp?.classList.remove('is-visible');
      welcome?.classList.remove('hidden', 'is-opening');
      document.body.classList.add('welcome-locked');
      mainExp?.setAttribute('aria-hidden', 'true');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    openBtn?.addEventListener('click', openSurprise);
    restartBtn?.addEventListener('click', restartExperience);
  }

  function initNavigation() {
    const header = document.getElementById('site-header');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    const desktopLinks = document.querySelectorAll('.desktop-nav a');

    window.addEventListener(
      'scroll',
      () => {
        header?.classList.toggle('scrolled', window.scrollY > 40);
      },
      { passive: true }
    );

    function toggleMobileMenu(forceState) {
      const open =
        typeof forceState === 'boolean' ? forceState : !mobileNav?.classList.contains('open');
      mobileNav?.classList.toggle('open', open);
      mobileBtn?.setAttribute('aria-expanded', String(open));
      mobileBtn?.querySelector('.menu-icon-open')?.classList.toggle('hidden', open);
      mobileBtn?.querySelector('.menu-icon-close')?.classList.toggle('hidden', !open);
    }

    mobileBtn?.addEventListener('click', () => toggleMobileMenu());
    mobileNav?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMobileMenu(false));
    });

    // Highlight active nav link as user scrolls
    const sections = ['story', 'reasons', 'letter', 'gallery', 'music', 'secret', 'question']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              desktopLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
              });
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px' }
      );
      sections.forEach((s) => navObserver.observe(s));
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    try {
      window.FWYAnimations?.init();
      window.FWYMusic?.init();
      window.FWYGallery?.init();
      window.FWYInteractions?.init();
      initWelcomeFlow();
      initNavigation();
    } catch (err) {
      console.error('[Forever With You] Initialization error:', err);
    }
  });
})();
