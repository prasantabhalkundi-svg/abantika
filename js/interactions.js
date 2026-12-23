/* =====================================================================
   FOREVER WITH YOU — Timeline, 20 Reasons, Love Letter, Secret & Proposal
   Pure Vanilla ES6 JavaScript | Zero Backend Required
   ===================================================================== */

window.FWYInteractions = (() => {
  'use strict';

  /* =========================================================
     NOTE ON CLIENT-SIDE PASSWORD:
     Change SECRET_PASSWORD below to personalize your unlock word.
     Please remember: client-side passwords are for fun romantic
     surprises only — anyone inspecting JS can see them.
     ========================================================= */
  const SECRET_PASSWORD = 'forever';

  const ICONS = {
    sparkles:
      '<svg viewBox="0 0 24 24"><path d="M12 3l1.9 5.8L20 10.7l-5.2 3.8 1.9 6L12 17l-4.7 3.5 1.9-6L4 10.7l6.1-1.9L12 3z"/></svg>',
    message:
      '<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    coffee:
      '<svg viewBox="0 0 24 24"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>',
    moon:
      '<svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    music:
      '<svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
  };

  const TIMELINE_EVENTS = [
    {
      date: 'Chapter I · The Day We Met',
      title: 'The First Time I Saw You',
      location: 'Where everything quietly shifted',
      tag: 'First Spark',
      icon: 'sparkles',
      image: 'assets/images/memory-twilight-walk.jpg',
      description:
        'Out of every ordinary second that day, time seemed to pause the moment you appeared. I had no idea yet how much your laugh would mean to me — I only knew I could not look away.',
    },
    {
      date: 'Chapter II · Our First Conversation',
      title: 'When Minutes Turned Into Hours',
      location: 'Unforgettable words',
      tag: 'Connection',
      icon: 'message',
      image: 'assets/images/memory-love-notes.jpg',
      description:
        'What began as a simple hello stretched into conversations I never wanted to end. Talking with you felt effortless — like hearing a favorite song I had somehow been waiting for all my life.',
    },
    {
      date: 'Chapter III · Special Moments',
      title: 'Candlelight, Coffee & Your Laugh',
      location: 'A cozy little corner',
      tag: 'Warmth',
      icon: 'coffee',
      image: 'assets/images/memory-candlelight-cafe.jpg',
      description:
        'Warm light on velvet shadows, soft smiles, and stories spilling comfortably into the evening. Sitting near you felt like discovering the calmest place in a busy world.',
    },
    {
      date: 'Chapter IV · Beautiful Memories',
      title: 'Under the Quiet Night Sky',
      location: 'Above the city glow',
      tag: 'Wonder',
      icon: 'moon',
      image: 'assets/images/memory-stargazing.jpg',
      description:
        'Even the quiet between us felt warm and full. Watching stars drift above twilight lights reminded me that beauty does not have to be loud — sometimes it is just sharing the view with the right person.',
    },
    {
      date: 'Chapter V · A Special Message',
      title: 'Every Chapter Still Ahead',
      location: 'Right here with you',
      tag: 'Always',
      icon: 'heart',
      image: 'assets/images/memory-ocean-sparklers.jpg',
      description:
        'Thank you for every smile, every thoughtful word, and every moment that felt softer simply because you were in it. My favorite chapters may still be the ones we have yet to write.',
    },
  ];

  const REASONS = [
    { num: 1, category: 'Heart', title: 'Your effortless warmth', message: 'You make everyone around you feel seen, safe, and welcomed without ever trying too hard.' },
    { num: 2, category: 'Little Things', title: 'The way your smile arrives', message: 'It reaches your eyes first and turns even a tired afternoon completely golden.' },
    { num: 3, category: 'Mind', title: 'How thoughtfully you listen', message: 'When someone speaks, you stay truly present and notice the little details others miss.' },
    { num: 4, category: 'Moments', title: 'Turning errands into stories', message: 'Somehow even the simplest walk or coffee stop becomes my favorite memory with you.' },
    { num: 5, category: 'Heart', title: 'Your gentle honesty', message: 'You carry yourself with grace and authenticity — never pretending to be anything other than wonderfully you.' },
    { num: 6, category: 'Little Things', title: 'Your contagious laugh', message: 'Hearing you laugh genuinely is better than any favorite song on a sunset drive.' },
    { num: 7, category: 'Mind', title: 'The way you notice beauty', message: 'You spot soft skies, tiny petals, and quiet corners that most people rush right past.' },
    { num: 8, category: 'Moments', title: 'Late-night conversations', message: 'Talking about dreams, silly stories, and random thoughts makes midnight feel far too short.' },
    { num: 9, category: 'Heart', title: 'Your quiet strength', message: 'Even on tough days, you move forward with resilience, patience, and inspiring softness.' },
    { num: 10, category: 'Little Things', title: 'Your unforgettable energy', message: 'You walk into a room and the whole atmosphere feels calmer, brighter, and kinder.' },
    { num: 11, category: 'Mind', title: 'Your genuine curiosity', message: 'The excitement in your voice when you discover something new fills the world with wonder.' },
    { num: 12, category: 'Moments', title: 'Comfortable silences', message: 'We never have to force words. Just sitting quietly near you already feels like home.' },
    { num: 13, category: 'Heart', title: 'How deeply you care', message: 'The loyalty and kindness you offer the people you love is rare, steady, and admirable.' },
    { num: 14, category: 'Little Things', title: 'Your sense of humor', message: 'Your playful timing and unexpected jokes can disarm even my most serious moods.' },
    { num: 15, category: 'Mind', title: 'The dreams you carry', message: 'Hearing about the future you imagine makes me want to cheer loudest from the front row.' },
    { num: 16, category: 'Moments', title: 'The glow of your messages', message: 'Seeing your name light up my screen still brings an instant little smile every time.' },
    { num: 17, category: 'Heart', title: 'Your grace & kindness', message: 'Not just in how lovely you look, but in how gently you treat every living soul.' },
    { num: 18, category: 'Little Things', title: 'Every endearing quirk', message: 'The tiny expressions, favorite phrases, and spontaneous ideas that make you irreplaceable.' },
    { num: 19, category: 'Mind', title: 'You inspire better days', message: 'Knowing you makes me want to be more patient, creative, present, and grateful.' },
    { num: 20, category: 'Moments', title: 'Simply being yourself', message: 'Out of all twenty reasons, my favorite is the simplest: you are unmistakably, magically you.' },
  ];

  const LOVE_LETTER_TEXT = `I started writing this letter three different times, because it is wonderfully difficult to fit what you mean to me onto a single page without sounding ordinary — and nothing about you has ever felt ordinary.

Somehow, amidst busy days and passing seasons, you became the quiet brightness I look forward to most. You live in the small smile I catch when a melody reminds me of you, in the instinct to share a painted sky, and in the gratitude of knowing our paths crossed in this very corner of time.

I admire your kindness when nobody is watching. I admire the sparkle in your eyes when you talk about things you love. Most of all, I admire the effortless warmth you carry — the rare kind that makes ordinary life feel softer, deeper, and worth savoring slowly.

You never need to be anything other than exactly who you are. Every version of you — laughing loudly, daydreaming softly, or taking one quiet step at a time — is already more than worthy of being deeply cherished.`;

  /* ---------- 1. TIMELINE + MODAL ---------- */
  function initTimeline() {
    const list = document.getElementById('timeline-list');
    const modal = document.getElementById('timeline-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    if (!list) return;

    const modalImg = document.getElementById('modal-image');
    const modalDate = document.getElementById('modal-date');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-description');
    const modalLoc = document.getElementById('modal-location');

    function openModal(ev) {
      if (!modal) return;
      modalImg.src = ev.image;
      modalImg.alt = ev.title;
      modalDate.textContent = ev.date;
      modalTitle.textContent = ev.title;
      modalDesc.textContent = ev.description;
      modalLoc.textContent = `✦ ${ev.location}`;
      modal.classList.remove('hidden');
      document.body.classList.add('modal-open');
      closeBtn?.focus();
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.add('hidden');
      document.body.classList.remove('modal-open');
    }

    list.innerHTML = '';
    TIMELINE_EVENTS.forEach((ev, idx) => {
      const row = document.createElement('div');
      row.className = `timeline-row${idx % 2 === 1 ? ' is-right' : ''}`;

      row.innerHTML = `
        <div class="timeline-node" aria-hidden="true">${ICONS[ev.icon] || ICONS.heart}</div>
        <article class="timeline-card glass-panel reveal" tabindex="0" role="button" aria-label="Read ${ev.title}">
          <div class="timeline-card-media">
            <img src="${ev.image}" alt="${ev.title}" loading="lazy">
            <span class="timeline-tag glass-pill">${ev.tag}</span>
          </div>
          <div class="timeline-card-body">
            <p class="timeline-date">${ev.date}</p>
            <h3 class="timeline-title">${ev.title}</h3>
            <p class="timeline-desc">${ev.description}</p>
            <div class="timeline-footer">
              <span>${ev.location}</span>
              <span class="timeline-readmore">Read more →</span>
            </div>
          </div>
        </article>
      `;

      const card = row.querySelector('.timeline-card');
      card.addEventListener('click', () => openModal(ev));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(ev);
        }
      });

      list.appendChild(row);
    });

    closeBtn?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
        closeModal();
      }
    });
  }

  /* ---------- 2. 20 REASONS (3D FLIP CARDS) ---------- */
  function initReasons() {
    const grid = document.getElementById('reasons-grid');
    const filters = document.getElementById('reasons-filters');
    const counter = document.getElementById('reasons-counter');
    const toggleAllBtn = document.getElementById('reasons-toggle-all');
    if (!grid) return;

    let activeCat = 'All';
    const flipped = new Set();

    function updateCounter() {
      if (counter) counter.textContent = `${flipped.size} / ${REASONS.length} revealed`;
      if (toggleAllBtn) {
        toggleAllBtn.textContent = flipped.size === REASONS.length ? 'Reset Cards' : 'Reveal All';
      }
    }

    function render() {
      const items =
        activeCat === 'All' ? REASONS : REASONS.filter((r) => r.category === activeCat);
      grid.innerHTML = '';

      items.forEach((reason) => {
        const card = document.createElement('div');
        card.className = `reason-card reveal${flipped.has(reason.num) ? ' is-flipped' : ''}`;

        card.innerHTML = `
          <button type="button" class="reason-card-btn" aria-pressed="${flipped.has(reason.num)}" aria-label="Reason ${reason.num}: ${reason.title}">
            <div class="reason-card-inner">
              <div class="reason-face reason-front">
                <div class="reason-top">
                  <span class="reason-num">${String(reason.num).padStart(2, '0')}</span>
                  <span class="reason-cat">${reason.category}</span>
                </div>
                <div>
                  <h3 class="reason-title">${reason.title}</h3>
                  <span class="reason-hint">${ICONS.heart} Tap to reveal</span>
                </div>
              </div>
              <div class="reason-face reason-back">
                <div class="reason-top">
                  <span class="reason-back-heart">${ICONS.heart}</span>
                  <span class="reason-back-label">No. ${reason.num}</span>
                </div>
                <p class="reason-message">“${reason.message}”</p>
                <span class="reason-close-hint">Tap to close</span>
              </div>
            </div>
          </button>
        `;

        const btn = card.querySelector('.reason-card-btn');
        btn.addEventListener('click', () => {
          const isNowFlipped = !flipped.has(reason.num);
          if (isNowFlipped) flipped.add(reason.num);
          else flipped.delete(reason.num);

          card.classList.toggle('is-flipped', isNowFlipped);
          btn.setAttribute('aria-pressed', String(isNowFlipped));
          updateCounter();
        });

        grid.appendChild(card);
      });

      updateCounter();
      window.FWYAnimations?.observeReveals();
    }

    filters?.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        activeCat = pill.dataset.category || 'All';
        filters.querySelectorAll('.filter-pill').forEach((p) => {
          const active = p === pill;
          p.classList.toggle('active', active);
          p.setAttribute('aria-selected', String(active));
        });
        render();
      });
    });

    toggleAllBtn?.addEventListener('click', () => {
      if (flipped.size === REASONS.length) {
        flipped.clear();
      } else {
        REASONS.forEach((r) => flipped.add(r.num));
      }
      render();
    });

    render();
  }

  /* ---------- 3. ANIMATED LOVE LETTER ---------- */
  function initLoveLetter() {
    const envWrap = document.getElementById('envelope-wrapper');
    const envBtn = document.getElementById('envelope-btn');
    const openCta = document.getElementById('open-envelope-cta');
    const letterCard = document.getElementById('letter-card');
    const typedBody = document.getElementById('letter-typed-body');
    const signoff = document.getElementById('letter-signoff');
    const foldBtn = document.getElementById('fold-letter-btn');
    const instantBtn = document.getElementById('instant-letter-btn');
    const heartsLayer = document.getElementById('letter-hearts-layer');
    if (!envWrap || !letterCard || !typedBody) return;

    let typeTimer = null;
    let heartTimer = null;

    function spawnLetterHeart() {
      if (!heartsLayer) return;
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.classList.add('floating-letter-heart');
      svg.style.left = `${8 + Math.random() * 84}%`;
      svg.style.width = `${12 + Math.random() * 14}px`;
      svg.style.height = svg.style.width;
      svg.innerHTML =
        '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>';
      heartsLayer.appendChild(svg);
      setTimeout(() => svg.remove(), 4200);
    }

    function finishTyping() {
      if (typeTimer) {
        clearInterval(typeTimer);
        typeTimer = null;
      }
      typedBody.textContent = LOVE_LETTER_TEXT;
      signoff?.classList.add('is-shown');
      instantBtn?.classList.add('hidden');
    }

    function startTyping() {
      signoff?.classList.remove('is-shown');
      instantBtn?.classList.remove('hidden');
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        finishTyping();
        return;
      }

      let index = 0;
      typedBody.innerHTML = '<span class="typing-caret"></span>';

      typeTimer = setInterval(() => {
        index = Math.min(LOVE_LETTER_TEXT.length, index + 2);
        const safeSlice = LOVE_LETTER_TEXT.slice(0, index);
        typedBody.textContent = safeSlice;
        if (index < LOVE_LETTER_TEXT.length) {
          const caret = document.createElement('span');
          caret.className = 'typing-caret';
          typedBody.appendChild(caret);
        } else {
          finishTyping();
        }
      }, 24);
    }

    function openEnvelope() {
      if (envWrap.classList.contains('is-opening')) return;
      envWrap.classList.add('is-opening');

      for (let i = 0; i < 6; i++) {
        setTimeout(spawnLetterHeart, i * 180);
      }

      setTimeout(() => {
        envWrap.classList.add('hidden');
        letterCard.classList.remove('hidden');
        startTyping();
        if (!heartTimer) {
          heartTimer = setInterval(spawnLetterHeart, 950);
        }
      }, 650);
    }

    function foldLetter() {
      if (typeTimer) clearInterval(typeTimer);
      if (heartTimer) {
        clearInterval(heartTimer);
        heartTimer = null;
      }
      letterCard.classList.add('hidden');
      envWrap.classList.remove('hidden', 'is-opening');
      signoff?.classList.remove('is-shown');
    }

    envBtn?.addEventListener('click', openEnvelope);
    openCta?.addEventListener('click', openEnvelope);
    foldBtn?.addEventListener('click', foldLetter);
    instantBtn?.addEventListener('click', finishTyping);
  }

  /* ---------- 4. SECRET MESSAGE VAULT ---------- */
  function initSecretMessage() {
    const lockedView = document.getElementById('secret-locked-view');
    const unlockedView = document.getElementById('secret-unlocked-view');
    const form = document.getElementById('secret-form');
    const input = document.getElementById('secret-password-input');
    const toggleBtn = document.getElementById('secret-toggle-pwd');
    const errorEl = document.getElementById('secret-error');
    const lockOrb = document.getElementById('lock-orb');
    const relockBtn = document.getElementById('secret-relock-btn');
    if (!form || !input) return;

    toggleBtn?.addEventListener('click', () => {
      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      toggleBtn.querySelector('.eye-show')?.classList.toggle('hidden', !showing);
      toggleBtn.querySelector('.eye-hide')?.classList.toggle('hidden', showing);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const entered = input.value.trim().toLowerCase();

      if (!entered) {
        errorEl.textContent = 'Please enter the secret word.';
        errorEl.classList.remove('hidden');
        return;
      }

      if (entered === SECRET_PASSWORD.toLowerCase()) {
        errorEl.classList.add('hidden');
        lockedView.classList.add('hidden');
        unlockedView.classList.remove('hidden');
        input.value = '';
        const rect = unlockedView.getBoundingClientRect();
        window.FWYAnimations?.triggerHeartExplosion(rect.left + rect.width / 2, rect.top + 120, 44);
        window.FWYToast?.('You unlocked the secret promise. 💌');
      } else {
        errorEl.textContent = 'Not quite that word, my dear — try the hint.';
        errorEl.classList.remove('hidden');
        lockOrb?.classList.remove('is-shake');
        void lockOrb?.offsetWidth; // trigger reflow for replay
        lockOrb?.classList.add('is-shake');
      }
    });

    relockBtn?.addEventListener('click', () => {
      unlockedView.classList.add('hidden');
      lockedView.classList.remove('hidden');
      errorEl.classList.add('hidden');
    });
  }

  /* ---------- 5. THE BIG QUESTION (Respectful Dual Choice) ---------- */
  function initBigQuestion() {
    const dots = document.querySelectorAll('.q-dot');
    const stages = {
      1: document.getElementById('q-step-1'),
      2: document.getElementById('q-step-2'),
      3: document.getElementById('q-step-3'),
      response: document.getElementById('q-response-view'),
    };
    const yesBtn = document.getElementById('btn-yes');
    const thinkBtn = document.getElementById('btn-think');
    const resTitle = document.getElementById('q-response-title');
    const resBody = document.getElementById('q-response-body');
    const noteForm = document.getElementById('q-note-form');
    const noteInput = document.getElementById('q-note-input');
    const savedNoteDisplay = document.getElementById('q-saved-note-display');
    const changeBtn = document.getElementById('q-change-btn');
    const celOverlay = document.getElementById('celebration-overlay');
    const celClose = document.getElementById('celebration-close-btn');

    let currentChoice = null;

    function showStage(key) {
      Object.values(stages).forEach((el) => el?.classList.remove('active'));
      stages[key]?.classList.add('active');
      dots.forEach((d) => {
        const active = Number(d.dataset.step) === Number(key);
        d.classList.toggle('active', active);
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => showStage(dot.dataset.step));
    });

    document.querySelectorAll('.q-next-btn').forEach((btn) => {
      btn.addEventListener('click', () => showStage(btn.dataset.next));
    });

    function saveAnswerLocally(choice, note = '') {
      try {
        localStorage.setItem(
          'fwy_response',
          JSON.stringify({ choice, note, savedAt: new Date().toISOString() })
        );
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
    }

    function showResponse(choice, savedNote = '') {
      currentChoice = choice;
      if (choice === 'yes') {
        resTitle.textContent = 'You just made my whole world glow. ❤️';
        resBody.textContent =
          'Thank you for saying yes. I promise to treasure every laugh, listen with an open heart, and create unforgettable memories together.';
      } else {
        resTitle.textContent = 'Take all the time your heart needs. 💕';
        resBody.textContent =
          'There is never any rush with something meaningful. Your comfort and honesty matter most, and I am genuinely grateful to know you.';
      }

      if (savedNote) {
        savedNoteDisplay.textContent = `Your saved note: “${savedNote}”`;
        savedNoteDisplay.classList.remove('hidden');
      } else {
        savedNoteDisplay.classList.add('hidden');
      }

      showStage('response');
    }

    yesBtn?.addEventListener('click', () => {
      saveAnswerLocally('yes');
      showResponse('yes');
      window.FWYAnimations?.triggerHeartExplosion(window.innerWidth / 2, window.innerHeight / 2, 88);
      setTimeout(() => {
        window.FWYAnimations?.triggerHeartExplosion(window.innerWidth * 0.3, window.innerHeight * 0.4, 42);
        window.FWYAnimations?.triggerHeartExplosion(window.innerWidth * 0.7, window.innerHeight * 0.4, 42);
      }, 360);
      celOverlay?.classList.remove('hidden');
      document.body.classList.add('modal-open');
      window.FWYToast?.('Thank you for saying YES! ❤️');
    });

    thinkBtn?.addEventListener('click', () => {
      saveAnswerLocally('think');
      showResponse('think');
      window.FWYToast?.('Your answer is completely respected. 💕');
    });

    celClose?.addEventListener('click', () => {
      celOverlay?.classList.add('hidden');
      document.body.classList.remove('modal-open');
    });

    celOverlay?.addEventListener('click', (e) => {
      if (e.target === celOverlay) {
        celOverlay.classList.add('hidden');
        document.body.classList.remove('modal-open');
      }
    });

    noteForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = noteInput.value.trim();
      if (!note) return;
      saveAnswerLocally(currentChoice || 'think', note);
      savedNoteDisplay.textContent = `Your saved note: “${note}”`;
      savedNoteDisplay.classList.remove('hidden');
      noteInput.value = '';
      window.FWYToast?.('Your sweet note was saved! 💌');
    });

    changeBtn?.addEventListener('click', () => showStage(3));

    return {
      reset: () => {
        currentChoice = null;
        showStage(1);
      },
    };
  }

  let proposalController = null;

  function init() {
    initTimeline();
    initReasons();
    initLoveLetter();
    initSecretMessage();
    proposalController = initBigQuestion();
  }

  function resetExperience() {
    proposalController?.reset();
    document.getElementById('fold-letter-btn')?.click();
    document.getElementById('secret-relock-btn')?.click();
  }

  return { init, resetExperience };
})();
