/* =====================================================================
   FOREVER WITH YOU — Romantic Music Player & Real-Time Visualizer
   Uses local tracks in assets/music/ | NEVER autoplays before gesture
   ===================================================================== */

window.FWYMusic = (() => {
  'use strict';

  const TRACKS = [
    {
      title: 'Kadhe Matha Rekhe',
      artist: 'Durnibar Saha',
      src: 'assets/music/tomar_kadhe.mpeg',
      cover: 'assets/images/3.jpeg',
      mood: 'Love deeep',
      durationLabel: '0:54',
    },
    {
      title: 'Tomar Sathe Amara Pirit',
      artist: 'tomar sathe amar pirit hoto',
      src: 'assets/music/amarpirit.mpeg',
      cover: 'assets/images/1.jpeg',
      mood: 'Love deeep',
      durationLabel: '0:54',
    },
    {
      title: 'Midnight Rose Nocturne',
      artist: 'Forever With You Sessions',
      src: 'assets/music/midnight-rose.wav',
      cover: 'assets/images/memory-blossom-night.jpg',
      mood: 'Tender Piano',
      durationLabel: '0:32',
    },
    {
      title: 'Starlight Over Velvet',
      artist: 'Forever With You Sessions',
      src: 'assets/music/starlight-velvet.wav',
      cover: 'assets/images/memory-stargazing.jpg',
      mood: 'Dreamy Ambient',
      durationLabel: '0:32',
    },
    {
      title: 'Candlelight Whisper',
      artist: 'Forever With You Sessions',
      src: 'assets/music/candlelight-whisper.wav',
      cover: 'assets/images/memory-candlelight-cafe.jpg',
      mood: 'Warm Chords',
      durationLabel: '0:32',
    },
    {
      title: 'Saiyara love',
      artist: 'Forever With You Saiyara',
      src: 'assets/music/saiyara.mpeg',
      cover: 'assets/images/4.jpeg',
      mood: 'Moree Chords',
      durationLabel: '0:43',
    },
    {
      title: 'Shorolotar Protima',
      artist: 'shorolotar protima khslid',
      src: 'assets/music/sprotima.mpeg',
      cover: 'assets/images/2.jpeg',
      mood: 'Love deeep',
      durationLabel: '0:54',
    },
    
  ];

  const audio = new Audio();
  audio.preload = 'metadata';
  audio.loop = true;
  audio.volume = 0.65;

  let currentIndex = 0;
  let isPlaying = false;
  let isMuted = false;
  let isLooping = true;
  let hasInteracted = false;

  // Web Audio Analyser (gracefully falls back if blocked by file:// CORS rules)
  let audioCtx = null;
  let analyser = null;
  let freqData = null;

  const els = {};

  function cacheElements() {
    els.cover = document.getElementById('music-cover');
    els.miniCover = document.getElementById('mini-cover');
    els.title = document.getElementById('music-title');
    els.artist = document.getElementById('music-artist');
    els.mood = document.getElementById('music-mood');
    els.miniTitle = document.getElementById('mini-title');
    els.miniArtist = document.getElementById('mini-artist');
    els.miniProgress = document.getElementById('mini-progress-fill');
    els.vinyl = document.getElementById('vinyl-disc');
    els.vinylGlow = document.getElementById('vinyl-glow');
    els.seek = document.getElementById('music-seek');
    els.curTime = document.getElementById('music-current-time');
    els.durTime = document.getElementById('music-duration');
    els.error = document.getElementById('music-error');
    els.volume = document.getElementById('music-volume');
    els.playlist = document.getElementById('playlist-list');
    els.canvas = document.getElementById('visualizer-canvas');

    els.playBtn = document.getElementById('music-play-btn');
    els.prevBtn = document.getElementById('music-prev-btn');
    els.nextBtn = document.getElementById('music-next-btn');
    els.loopBtn = document.getElementById('music-loop-btn');
    els.muteBtn = document.getElementById('music-mute-btn');

    els.miniPlayBtn = document.getElementById('mini-play-btn');
    els.miniPrevBtn = document.getElementById('mini-prev-btn');
    els.miniNextBtn = document.getElementById('mini-next-btn');

    els.welcomeMusicBtn = document.getElementById('welcome-music-btn');
    els.welcomeMusicLabel = document.getElementById('welcome-music-label');
    els.navMusicBtn = document.getElementById('nav-music-btn');
    els.navMusicLabel = document.getElementById('nav-music-label');
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function initAnalyser() {
    if (audioCtx || window.location.protocol === 'file:') return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.82;
      const source = audioCtx.createMediaElementSource(audio);
      source.connect(analyser);
      analyser.connect(audioCtx.destination);
      freqData = new Uint8Array(analyser.frequencyBinCount);
    } catch {
      analyser = null;
    }
  }

  function loadTrack(index, autoplayAfterLoad = false) {
    currentIndex = ((index % TRACKS.length) + TRACKS.length) % TRACKS.length;
    const track = TRACKS[currentIndex];

    audio.src = track.src;
    if (els.cover) els.cover.src = track.cover;
    if (els.miniCover) els.miniCover.src = track.cover;
    if (els.title) els.title.textContent = track.title;
    if (els.artist) els.artist.textContent = track.artist;
    if (els.mood) els.mood.textContent = track.mood;
    if (els.miniTitle) els.miniTitle.textContent = track.title;
    if (els.miniArtist) els.miniArtist.textContent = track.artist;
    if (els.curTime) els.curTime.textContent = '0:00';
    if (els.durTime) els.durTime.textContent = track.durationLabel;
    if (els.seek) {
      els.seek.value = '0';
      els.seek.style.background = 'rgba(255,255,255,0.14)';
    }
    if (els.miniProgress) els.miniProgress.style.width = '0%';
    if (els.error) {
      els.error.textContent = '';
      els.error.classList.add('hidden');
    }

    renderPlaylist();

    if (autoplayAfterLoad && hasInteracted) {
      play();
    }
  }

  function updateUIState() {
    // Vinyl & mini disc spin
    els.vinyl?.classList.toggle('paused', !isPlaying);
    els.miniCover?.classList.toggle('paused', !isPlaying);
    els.vinylGlow?.classList.toggle('is-active', isPlaying);

    // Main player icons
    els.playBtn?.querySelector('.icon-play')?.classList.toggle('hidden', isPlaying);
    els.playBtn?.querySelector('.icon-pause')?.classList.toggle('hidden', !isPlaying);
    els.playBtn?.setAttribute('aria-label', isPlaying ? 'Pause music' : 'Play music');

    // Mini player icons
    els.miniPlayBtn?.querySelector('.mini-icon-play')?.classList.toggle('hidden', isPlaying);
    els.miniPlayBtn?.querySelector('.mini-icon-pause')?.classList.toggle('hidden', !isPlaying);

    // Welcome & Nav music toggles
    els.welcomeMusicBtn?.classList.toggle('is-playing', isPlaying);
    els.welcomeMusicBtn?.querySelector('.music-icon-off')?.classList.toggle('hidden', isPlaying);
    els.welcomeMusicBtn?.querySelector('.music-icon-on')?.classList.toggle('hidden', !isPlaying);
    if (els.welcomeMusicLabel) els.welcomeMusicLabel.textContent = isPlaying ? 'Music On' : 'Play Music';

    els.navMusicBtn?.classList.toggle('is-playing', isPlaying);
    if (els.navMusicLabel) els.navMusicLabel.textContent = isPlaying ? 'Playing' : 'Music';

    // Mute icons
    const silent = isMuted || audio.volume === 0;
    els.muteBtn?.querySelector('.icon-vol-on')?.classList.toggle('hidden', silent);
    els.muteBtn?.querySelector('.icon-vol-off')?.classList.toggle('hidden', !silent);

    // Loop toggle
    els.loopBtn?.classList.toggle('active', isLooping);

    renderPlaylist();
  }

  async function play() {
    hasInteracted = true;
    try {
      initAnalyser();
      if (audioCtx && audioCtx.state === 'suspended') {
        await audioCtx.resume().catch(() => {});
      }
      await audio.play();
      isPlaying = true;
      if (els.error) els.error.classList.add('hidden');
    } catch {
      isPlaying = false;
      if (els.error) {
        els.error.textContent = 'Tap play again to start the melody.';
        els.error.classList.remove('hidden');
      }
    }
    updateUIState();
  }

  function pause() {
    audio.pause();
    isPlaying = false;
    updateUIState();
  }

  function togglePlay() {
    if (isPlaying) pause();
    else play();
  }

  function nextTrack() {
    hasInteracted = true;
    loadTrack(currentIndex + 1, isPlaying);
  }

  function prevTrack() {
    hasInteracted = true;
    loadTrack(currentIndex - 1, isPlaying);
  }

  function renderPlaylist() {
    if (!els.playlist) return;
    els.playlist.innerHTML = '';

    TRACKS.forEach((track, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `playlist-row${idx === currentIndex ? ' active' : ''}`;
      btn.setAttribute('role', 'listitem');
      btn.innerHTML = `
        <div class="playlist-row-left">
          <span class="playlist-num">${idx === currentIndex && isPlaying ? '♪' : idx + 1}</span>
          <div>
            <p class="playlist-name">${track.title}</p>
            <p class="playlist-sub">${track.artist}</p>
          </div>
        </div>
        <span class="playlist-len">${track.durationLabel}</span>
      `;
      btn.addEventListener('click', () => {
        hasInteracted = true;
        if (idx === currentIndex) {
          togglePlay();
        } else {
          loadTrack(idx, true);
        }
      });
      els.playlist.appendChild(btn);
    });
  }

  function initVisualizer() {
    const canvas = els.canvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let tick = 0;
    const bars = 36;
    const gap = 4;

    function draw() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (analyser && freqData && isPlaying) {
        analyser.getByteFrequencyData(freqData);
      }

      const barW = (w - gap * (bars - 1)) / bars;
      tick += 0.06;

      for (let i = 0; i < bars; i++) {
        let mag = 0.08;
        if (isPlaying) {
          if (analyser && freqData) {
            const bin = Math.floor((i / bars) * (freqData.length * 0.85));
            mag = Math.max(0.14, freqData[bin] / 255);
          } else {
            // Musical smooth fallback animation for file:// local playback
            mag =
              0.24 +
              0.38 * Math.abs(Math.sin(tick * 1.4 + i * 0.36)) +
              0.18 * Math.abs(Math.cos(tick * 0.85 - i * 0.2));
          }
        } else {
          mag = 0.06 + 0.04 * Math.sin(tick * 0.4 + i * 0.45);
        }

        const barH = Math.max(5, mag * (h - 10));
        const x = i * (barW + gap);
        const y = (h - barH) / 2;

        const grad = ctx.createLinearGradient(0, y, 0, y + barH);
        grad.addColorStop(0, '#f9a8d4');
        grad.addColorStop(0.5, '#ec4899');
        grad.addColorStop(1, '#a855f7');

        ctx.fillStyle = grad;
        ctx.globalAlpha = isPlaying ? 0.92 : 0.35;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(x, y, barW, barH, barW / 2);
        } else {
          ctx.rect(x, y, barW, barH);
        }
        ctx.fill();
      }

      requestAnimationFrame(draw);
    }

    draw();
  }

  function bindEvents() {
    els.playBtn?.addEventListener('click', togglePlay);
    els.prevBtn?.addEventListener('click', prevTrack);
    els.nextBtn?.addEventListener('click', nextTrack);

    els.miniPlayBtn?.addEventListener('click', togglePlay);
    els.miniPrevBtn?.addEventListener('click', prevTrack);
    els.miniNextBtn?.addEventListener('click', nextTrack);

    els.welcomeMusicBtn?.addEventListener('click', togglePlay);
    els.navMusicBtn?.addEventListener('click', togglePlay);

    els.loopBtn?.addEventListener('click', () => {
      isLooping = !isLooping;
      audio.loop = isLooping;
      updateUIState();
    });

    els.muteBtn?.addEventListener('click', () => {
      isMuted = !isMuted;
      audio.muted = isMuted;
      updateUIState();
    });

    els.volume?.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      audio.volume = Math.max(0, Math.min(1, val));
      isMuted = audio.volume === 0;
      audio.muted = isMuted;
      updateUIState();
    });

    els.seek?.addEventListener('input', (e) => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = (Number(e.target.value) / 100) * audio.duration;
      }
    });

    audio.addEventListener('timeupdate', () => {
      if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
      const pct = (audio.currentTime / audio.duration) * 100;
      if (els.curTime) els.curTime.textContent = formatTime(audio.currentTime);
      if (els.seek) {
        els.seek.value = String(pct);
        els.seek.style.background = `linear-gradient(to right, #f472b6 ${pct}%, rgba(255,255,255,0.14) ${pct}%)`;
      }
      if (els.miniProgress) els.miniProgress.style.width = `${pct}%`;
    });

    audio.addEventListener('loadedmetadata', () => {
      if (els.durTime && Number.isFinite(audio.duration)) {
        els.durTime.textContent = formatTime(audio.duration);
      }
    });

    audio.addEventListener('ended', () => {
      if (!isLooping) {
        loadTrack(currentIndex + 1, true);
      }
    });

    audio.addEventListener('error', () => {
      isPlaying = false;
      if (els.error) {
        els.error.textContent = 'Audio file could not be loaded from assets/music/.';
        els.error.classList.remove('hidden');
      }
      updateUIState();
    });
  }

  function init() {
    cacheElements();
    loadTrack(0, false);
    bindEvents();
    updateUIState();
    initVisualizer();
  }

  return { init, play, pause, togglePlay, nextTrack, prevTrack };
})();
