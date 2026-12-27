// தமிழ் இலக்கணக் கற்றல் தளம் — Shared UI & Progress Engine
(() => {
  'use strict';

  const PROGRESS_KEY = 'tamil_ilakkanam_completed_lessons';
  const THEME_KEY = 'theme';
  const FONT_KEY = 'tamil_ilakkanam_font_size';

  // ---------- Theme Toggle ----------
  const htmlEl = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');
  const savedTheme =
    localStorage.getItem(THEME_KEY) ||
    (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    if (themeToggle) {
      themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
      themeToggle.setAttribute('aria-label', theme === 'dark' ? 'ஒளிப் பயன்முறைக்கு மாற்று' : 'இருள் பயன்முறைக்கு மாற்று');
      themeToggle.setAttribute('title', theme === 'dark' ? 'ஒளிப் பயன்முறை' : 'இருள் பயன்முறை');
    }
  }
  applyTheme(savedTheme);
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      applyTheme(htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  // ---------- Font Size Switcher ----------
  const headerActions = document.querySelector('.header-actions');
  const sizes = ['sm', 'md', 'lg'];
  let currentFont = localStorage.getItem(FONT_KEY) || 'md';

  function applyFont(size) {
    if (!sizes.includes(size)) size = 'md';
    htmlEl.setAttribute('data-font-size', size);
    localStorage.setItem(FONT_KEY, size);
    currentFont = size;
  }
  applyFont(currentFont);

  if (headerActions && !headerActions.querySelector('.font-btn')) {
    const minus = document.createElement('button');
    minus.type = 'button';
    minus.className = 'font-btn';
    minus.textContent = 'அ-';
    minus.title = 'எழுத்து அளவைக் குறைக்க';
    minus.setAttribute('aria-label', 'எழுத்து அளவைக் குறைக்க');
    minus.addEventListener('click', () => {
      const idx = sizes.indexOf(currentFont);
      applyFont(sizes[Math.max(0, idx - 1)]);
    });

    const plus = document.createElement('button');
    plus.type = 'button';
    plus.className = 'font-btn';
    plus.textContent = 'அ+';
    plus.title = 'எழுத்து அளவைப் பெரிதாக்க';
    plus.setAttribute('aria-label', 'எழுத்து அளவைப் பெரிதாக்க');
    plus.addEventListener('click', () => {
      const idx = sizes.indexOf(currentFont);
      applyFont(sizes[Math.min(sizes.length - 1, idx + 1)]);
    });

    headerActions.insertBefore(plus, themeToggle || null);
    headerActions.insertBefore(minus, plus);
  }

  // ---------- Mobile Navigation ----------
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('#main-nav');
  if (navToggle && mainNav) {
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.textContent = isOpen ? '✕' : '☰';
    });
    document.querySelectorAll('#main-nav a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.textContent = '☰';
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Lesson Completion Progress API ----------
  function getCompleted() {
    try {
      const raw = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]');
      return Array.isArray(raw) ? raw.map(Number).filter(Boolean) : [];
    } catch (_) {
      return [];
    }
  }
  function saveCompleted(list) {
    const unique = [...new Set(list.map(Number).filter(Boolean))].sort((a, b) => a - b);
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(unique));
    } catch (_) {}
    return unique;
  }
  function isLessonDone(num) {
    return getCompleted().includes(Number(num));
  }
  function toggleLessonDone(num) {
    const n = Number(num);
    const list = getCompleted();
    const next = list.includes(n) ? list.filter(x => x !== n) : [...list, n];
    saveCompleted(next);
    return next.includes(n);
  }

  window.TamilGrammar = {
    getCompleted,
    isLessonDone,
    toggleLessonDone
  };

  // ---------- Auto-wire lesson completion buttons ----------
  document.querySelectorAll('[data-complete-lesson]').forEach(btn => {
    const num = Number(btn.dataset.completeLesson);
    function render() {
      const done = isLessonDone(num);
      btn.textContent = done ? '✔ முடித்த பாடம் (மாற்ற)' : '☐ பாடத்தை முடித்ததாகக் குறிக்கவும்';
      btn.classList.toggle('btn-primary', done);
      btn.classList.toggle('btn-outline', !done);
    }
    render();
    btn.addEventListener('click', () => {
      toggleLessonDone(num);
      render();
    });
  });

  // ---------- Auto-update home progress summary if present ----------
  const homeProgText = document.getElementById('home-progress-text');
  const homeProgFill = document.getElementById('home-progress-fill');
  if (homeProgText || homeProgFill) {
    const count = getCompleted().length;
    const pct = Math.min(100, Math.round((count / 80) * 100));
    if (homeProgText) homeProgText.textContent = `${count} / 80 பாடங்கள் (${pct}%) முடித்துள்ளீர்கள்`;
    if (homeProgFill) homeProgFill.style.width = `${pct}%`;
  }

  // ---------- Privacy-friendly Google Analytics 4 Loader ----------
  // Activates automatically once site-config.js has a real gaMeasurementId (G-XXXXXXXXXX)
  // Skips if gtag.js is already included statically in <head> (e.g. index.html).
  const gaId = window.SITE_CONFIG && typeof window.SITE_CONFIG.gaMeasurementId === 'string'
    ? window.SITE_CONFIG.gaMeasurementId.trim()
    : '';
  const hasStaticGtag = Boolean(document.querySelector('script[src*="googletagmanager.com/gtag/js"]'));
  if (!hasStaticGtag && /^G-[A-Z0-9]+$/i.test(gaId) && gaId !== 'G-XXXXXXXXXX') {
    const gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(gtagScript);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', gaId, { anonymize_ip: true });
  }
})();
