/* ==========================================================================
   Portfolio — interactions
   Theme toggle · live clock · hero tilt · command palette ·
   show-more lists · experience collapse · contact form · reveal on scroll
   ========================================================================== */

(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------------- theme ---------------- */

  const THEME_KEY = 'portfolio-theme';

  function applyTheme(theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    $$('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
    });
  }

  function initTheme() {
    let stored = 'light';
    try { stored = localStorage.getItem(THEME_KEY) || 'light'; } catch (_) {}
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored === 'system' ? (prefersDark ? 'dark' : 'light') : stored;
    applyTheme(theme);

    $$('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
      });
    });
  }

  /* ---------------- live clock ---------------- */

  function initClock() {
    const timeEls = $$('[data-clock-time]');
    const tzEls = $$('[data-clock-tz]');
    if (!timeEls.length && !tzEls.length) return;

    let tzLabel = 'local time';
    try {
      const offsetMin = -new Date().getTimezoneOffset();
      const sign = offsetMin >= 0 ? '+' : '-';
      const abs = Math.abs(offsetMin);
      const hh = String(Math.floor(abs / 60)).padStart(2, '0');
      const mm = String(abs % 60).padStart(2, '0');
      tzLabel = `UTC${sign}${hh}:${mm}`;
    } catch (_) {}

    function tick() {
      const now = new Date();
      let h = now.getHours();
      const m = String(now.getMinutes()).padStart(2, '0');
      const suffix = h >= 12 ? 'PM' : 'AM';
      h = h % 12 || 12;
      const label = `${String(h).padStart(2, '0')}:${m} ${suffix}`;
      timeEls.forEach((el) => { el.textContent = label; });
      tzEls.forEach((el) => { el.textContent = tzLabel; });
    }
    tick();
    setInterval(tick, 15000);
  }

  /* ---------------- hero art: cursor tilt ---------------- */

  function initHero() {
    const art = $('[data-hero-art]');
    if (!art) return;
    const tilt = $('.hero-art-tilt', art) || art;

    const fine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (fine) {
      const strength = 9;
      window.addEventListener('pointermove', (e) => {
        const r = art.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (r.width * 0.75)));
        const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / (r.height * 0.75)));
        tilt.style.transform = `rotateY(${(dx * strength).toFixed(2)}deg) rotateX(${(-dy * strength).toFixed(2)}deg) translateZ(0)`;
      }, { passive: true });
      document.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
    }
  }

  /* ---------------- show more ---------------- */

  function initShowMore() {
    $$('[data-show-more]').forEach((btn) => {
      const target = $(btn.getAttribute('data-target'));
      if (!target) return;
      const more = btn.getAttribute('data-label-more') || 'Show more';
      const less = btn.getAttribute('data-label-less') || 'Show less';
      const extras = $$('.extra', target);
      const label = $('[data-show-more-label]', btn) || btn;
      const countWrap = btn.closest('[data-show-more-wrap]');

      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        extras.forEach((el) => el.classList.toggle('is-hidden', expanded));
        btn.setAttribute('aria-expanded', String(!expanded));
        label.textContent = expanded ? more : less;
        if (expanded && countWrap && countWrap.offsetParent === null) countWrap.classList.remove('is-hidden');
      });

      if (btn.getAttribute('aria-expanded') === 'true') {
        extras.forEach((el) => el.classList.remove('is-hidden'));
      }
    });
  }

  /* ---------------- experience collapse ---------------- */

  function initExperience() {
    $$('.xp-chev').forEach((btn) => {
      btn.addEventListener('click', () => {
        const xp = btn.closest('.xp');
        const body = $('.xp-body', xp);
        if (!body) return;
        const expanded = btn.getAttribute('aria-expanded') !== 'false';
        btn.setAttribute('aria-expanded', String(!expanded));
        body.hidden = expanded;
      });
    });
  }

  /* ---------------- contact form ---------------- */

  function initContact() {
    const form = $('[data-contact-form]');
    if (!form) return;
    const status = $('[data-form-status]', form.parentElement) || $('[data-form-status]');
    const topicInput = $('input[name="topic"]', form);

    $$('.chip', form).forEach((chip) => {
      chip.addEventListener('click', () => {
        const pressed = chip.getAttribute('aria-pressed') === 'true';
        $$('.chip', form).forEach((c) => c.setAttribute('aria-pressed', 'false'));
        chip.setAttribute('aria-pressed', String(!pressed));
        if (topicInput) topicInput.value = pressed ? '' : chip.textContent.trim();
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const message = String(data.get('message') || '').trim();
      const topic = topicInput && topicInput.value ? topicInput.value : '';

      if (!message) {
        showStatus(status, 'Please add a short message.', true);
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus(status, 'That email address doesn\u2019t look right. Mind checking it, or leave it blank?', true);
        return;
      }

      const submitBtn = $('button[type="submit"]', form);
      if (submitBtn) submitBtn.disabled = true;
      showStatus(status, 'Sending\u2026', false);

      const payload = {
        access_key: String(data.get('access_key') || ''),
        subject: topic ? `Portfolio contact: ${topic}` : 'Portfolio contact',
        name: name || 'Anonymous',
        message: topic ? `[${topic}] ${message}` : message,
        botcheck: data.get('botcheck') ? true : false,
      };
      if (email) payload.email = email;

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        const result = await res.json().catch(() => ({}));
        if (res.ok && result.success) {
          showStatus(status, 'Thanks! Your message was sent.', false);
          form.reset();
          $$('.chip', form).forEach((c) => c.setAttribute('aria-pressed', 'false'));
          if (topicInput) topicInput.value = '';
        } else {
          showStatus(status, 'Something went wrong sending that. Please try again, or reach me on Discord / GitHub.', true);
        }
      } catch (err) {
        showStatus(status, 'Something went wrong sending that. Please try again, or reach me on Discord / GitHub.', true);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  function showStatus(el, text, isError) {
    if (!el) return;
    el.textContent = text;
    el.hidden = false;
    el.setAttribute('role', isError ? 'alert' : 'status');
  }

  /* ---------------- github stars ---------------- */

  function initGithubStars() {
    const els = $$('[data-github-stars]');
    if (!els.length) return;
    const repo = els[0].getAttribute('data-repo');
    if (!repo || repo.startsWith('your')) { els.forEach((el) => el.classList.add('is-hidden')); return; }
    fetch(`https://api.github.com/repos/${repo}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('github'))))
      .then((data) => {
        const n = Number(data.stargazers_count) || 0;
        const label = n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(n);
        els.forEach((el) => { el.textContent = label; });
      })
      .catch(() => els.forEach((el) => el.classList.add('is-hidden')));
  }

  /* ---------------- command palette ---------------- */

  const ICONS = {
    section: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h16M4 15h16M9 4v16M15 4v16"/></svg>',
    post: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h11l3 3v13H5z"/><path d="M9 11h6M9 15h6"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.5 1.5"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.5-1.5"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    theme: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
  };

  function getPaletteItems() {
    const onIndex = document.body.getAttribute('data-page') === 'home';
    const prefix = onIndex ? '' : 'index.html';
    const items = [];

    $$('[data-cmdk-section]').forEach((el) => {
      const id = el.getAttribute('data-cmdk-section');
      const label = el.getAttribute('data-cmdk-label') || id;
      items.push({ group: 'Sections', label, hint: 'Section', icon: ICONS.section, href: `${prefix}#${id}` });
    });

    if (Array.isArray(window.POSTS)) {
      window.POSTS.slice(0, 12).forEach((post) => {
        items.push({
          group: 'Writing',
          label: post.title,
          hint: post.category,
          icon: ICONS.post,
          href: (post.url || `post.html?slug=${encodeURIComponent(post.slug)}`),
        });
      });
    }

    $$('[data-cmdk-link]').forEach((el) => {
      const label = el.getAttribute('data-cmdk-label') || el.textContent.trim();
      const href = el.getAttribute('href');
      const isMail = href && href.startsWith('mailto:');
      items.push({
        group: 'Elsewhere',
        label,
        hint: isMail ? 'Email' : 'External',
        icon: isMail ? ICONS.mail : ICONS.link,
        href,
        external: !isMail,
      });
    });

    return items;
  }

  function initPalette() {
    const root = $('[data-cmdk]');
    if (!root) return;
    const input = $('[data-cmdk-input]', root);
    const list = $('[data-cmdk-list]', root);
    const all = getPaletteItems();
    let filtered = all;
    let active = 0;
    let lastFocus = null;

    function render() {
      const groups = [];
      filtered.forEach((item, i) => {
        let g = groups.find((x) => x.name === item.group);
        if (!g) { g = { name: item.group, items: [] }; groups.push(g); }
        g.items.push({ ...item, index: i });
      });

      if (!groups.length) {
        list.innerHTML = '<div class="cmdk-empty">No results found.</div>';
        return;
      }
      if (active >= filtered.length) active = 0;

      list.innerHTML = groups.map((g) => (
        `<div class="cmdk-group-label">${g.name}</div>` +
        g.items.map((item) => (
          `<button type="button" class="cmdk-item${item.index === active ? ' is-active' : ''}" data-index="${item.index}" role="option" aria-selected="${item.index === active}">` +
            `${item.icon}<span>${escapeHtml(item.label)}</span><span class="cmdk-hint">${escapeHtml(item.hint || '')}</span>` +
          `</button>`
        )).join('')
      )).join('');
    }

    function filter(query) {
      const q = query.trim().toLowerCase();
      filtered = !q ? all : all.filter((item) =>
        item.label.toLowerCase().includes(q) || (item.hint || '').toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
      );
      active = 0;
      render();
    }

    function open() {
      lastFocus = document.activeElement;
      root.hidden = false;
      document.body.style.overflow = 'hidden';
      input.value = '';
      filter('');
      window.setTimeout(() => input.focus(), 10);
    }

    function close() {
      root.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    function go(item) {
      if (!item) return;
      close();
      if (item.external) window.open(item.href, '_blank', 'noopener');
      else window.location.href = item.href;
    }

    input.addEventListener('input', () => filter(input.value));

    list.addEventListener('mousemove', (e) => {
      const btn = e.target.closest('.cmdk-item');
      if (!btn) return;
      const idx = Number(btn.getAttribute('data-index'));
      if (idx !== active) { active = idx; render(); }
    });
    list.addEventListener('click', (e) => {
      const btn = e.target.closest('.cmdk-item');
      if (!btn) return;
      go(filtered[Number(btn.getAttribute('data-index'))]);
    });

    root.addEventListener('click', (e) => { if (e.target.closest('[data-cmdk-close]')) close(); });
    $$('[data-cmdk-open]').forEach((btn) => btn.addEventListener('click', open));

    document.addEventListener('keydown', (e) => {
      const isOpen = !root.hidden;
      const key = e.key.toLowerCase();
      if ((e.metaKey || e.ctrlKey) && key === 'k') {
        e.preventDefault();
        isOpen ? close() : open();
        return;
      }
      if (!isOpen) {
        if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
          e.preventDefault();
          open();
        }
        return;
      }
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowDown') {
        e.preventDefault();
        active = (active + 1) % Math.max(filtered.length, 1);
        render();
        const el = $('.cmdk-item.is-active', list);
        if (el) el.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        active = (active - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1);
        render();
        const el = $('.cmdk-item.is-active', list);
        if (el) el.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        go(filtered[active]);
      }
    });
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }


  /* ---------------- view counter (GoatCounter) ---------------- */

  function formatCount(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'k';
    return String(n);
  }

  function initViewCount() {
    const pill = $('[data-view-count]');
    if (!pill || !window.fetch) return;
    const num = $('[data-view-count-num]', pill);
    function refresh() {
      fetch('https://sharmao07.goatcounter.com/counter/TOTAL.json?t=' + Date.now(), { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
        .then((d) => {
          const n = parseInt(String(d.count != null ? d.count : d.count_unique).replace(/[^0-9]/g, ''), 10);
          if (isNaN(n)) return;
          num.textContent = formatCount(n);
          pill.title = 'Total views: ' + n.toLocaleString('en-US');
          pill.hidden = false;
        })
        .catch(() => { /* eye stays visible; count retries on next refresh */ });
    }
    refresh();
    setInterval(refresh, 60000);
  }

  /* ---------------- boot ---------------- */

  function boot() {
    initTheme();
    initClock();
    initHero();
    initShowMore();
    initExperience();
    initContact();
    initGithubStars();
    initPalette();
    initViewCount();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.Portfolio = {};
})();
