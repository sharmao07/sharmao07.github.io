/* ==========================================================================
   Blog index + single post rendering (reads window.POSTS from posts.js)
   ========================================================================== */

(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const posts = Array.isArray(window.POSTS) ? window.POSTS.slice() : [];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function fmtDate(iso) {
    const d = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function fmtDateUpper(iso) { return fmtDate(iso).toUpperCase(); }

  function sortedPosts() {
    return posts.slice().sort((a, b) => ((b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)) || (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  }

  /* ------------------------------------------------------------------
     Blog index
     ------------------------------------------------------------------ */

  function initBlogIndex() {
    const featuredRoot = $('[data-featured]');
    const listRoot = $('[data-post-list]');
    const catsRoot = $('[data-cats]');
    const searchInput = $('[data-blog-search]');
    const emptyEl = $('[data-blog-empty]');
    const countEls = $$('[data-blognote-count]');
    if (!featuredRoot || !listRoot) return;

    const ordered = sortedPosts();
    const categories = ['All', ...Array.from(new Set(ordered.map((p) => p.category)))];
    let currentCat = 'All';
    let query = '';

    countEls.forEach((el) => { el.textContent = `${ordered.length} article${ordered.length === 1 ? '' : 's'}`; });

    if (catsRoot) {
      catsRoot.innerHTML = categories.map((cat) => {
        const n = cat === 'All' ? ordered.length : ordered.filter((p) => p.category === cat).length;
        return `<button type="button" data-cat="${esc(cat)}" aria-pressed="${cat === 'All'}">${esc(cat)} <sup>${n}</sup></button>`;
      }).join('');
      catsRoot.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-cat]');
        if (!btn) return;
        currentCat = btn.getAttribute('data-cat');
        $$('button[data-cat]', catsRoot).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        render();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => { query = searchInput.value; render(); });
    }

    function matches(post) {
      const q = query.trim().toLowerCase();
      const inCat = currentCat === 'All' || post.category === currentCat;
      const inQuery = !q || `${post.title} ${post.description} ${post.category}`.toLowerCase().includes(q);
      return inCat && inQuery;
    }

    function render() {
      const visible = ordered.filter(matches);
      const isDefaultView = currentCat === 'All' && !query.trim();
      const featured = isDefaultView ? ordered.find((p) => p.pinned) || ordered.find((p) => p.featured) || ordered[0] : null;
      const rest = featured ? visible.filter((p) => p !== featured) : visible;

      if (featured) {
        featuredRoot.hidden = false;
        featuredRoot.innerHTML = `
          <a class="featured-cover" href="${esc(featured.url || 'post.html?slug='+encodeURIComponent(featured.slug))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(featured.title)}">
            <img src="${esc(featured.cover)}" alt="" loading="lazy">
          </a>
          <div class="featured-body">
            <span class="eyebrow-accent">${featured.pinned ? '📌 Pinned' : 'Featured'}</span>
            <h2 class="featured-title"><a href="${esc(featured.url || 'post.html?slug='+encodeURIComponent(featured.slug))}" target="_blank" rel="noopener noreferrer">${esc(featured.title)}</a></h2>
            <p class="featured-desc">${esc(featured.description)}</p>
            <p class="post-meta">
              <span class="cat">${esc(featured.category)}</span><span class="sep">/</span>${fmtDateUpper(featured.date)}<span class="sep">/</span>
              <span class="read">${esc(featured.readTime)}</span>
            </p>
            <a class="featured-more" href="${esc(featured.url || 'post.html?slug='+encodeURIComponent(featured.slug))}" target="_blank" rel="noopener noreferrer">Read the article <span aria-hidden="true">→</span></a>
          </div>`;
      } else {
        featuredRoot.hidden = true;
        featuredRoot.innerHTML = '';
      }

      listRoot.innerHTML = rest.map((post) => `
        <article class="post-row">
          <a class="post-row-cover" href="${esc(post.url || 'post.html?slug='+encodeURIComponent(post.slug))}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">
            <img src="${esc(post.cover)}" alt="" loading="lazy">
          </a>
          <div>
            <p class="post-meta">
              ${post.pinned ? '<span class="pinned-badge">📌 Pinned</span><span class="sep">/</span>' : ''}<span class="cat">${esc(post.category)}</span><span class="sep">/</span>${fmtDateUpper(post.date)}<span class="sep">/</span>${esc(post.readTime.toUpperCase())}
            </p>
            <h3 class="post-row-title"><a href="${esc(post.url || 'post.html?slug='+encodeURIComponent(post.slug))}" target="_blank" rel="noopener noreferrer">${esc(post.title)}</a></h3>
            <p class="post-row-desc">${esc(post.description)}</p>
          </div>
        </article>`).join('');

      if (emptyEl) emptyEl.hidden = visible.length > 0;
    }

    render();
  }

  /* ------------------------------------------------------------------
     Single post
     ------------------------------------------------------------------ */

  function initPost() {
    const slug = new URLSearchParams(window.location.search).get('slug');
    const ordered = sortedPosts();
    const post = ordered.find((p) => p.slug === slug) || ordered[0];
    if (!post) { window.location.replace('blog.html'); return; }

    document.title = `${post.title} — sharma`;
    const set = (sel, value) => { const el = $(sel); if (el) el.textContent = value; };

    set('[data-post-category]', post.category);
    set('[data-post-readtime]', post.readTime);
    set('[data-post-title]', post.title);
    set('[data-post-desc]', post.description);
    set('[data-post-date]', fmtDate(post.date));
    const bylineAuthor = $('[data-post-author]');
    if (bylineAuthor) bylineAuthor.textContent = (window.SITE && window.SITE.name) || 'sharma';

    const heroImg = $('[data-post-hero]');
    if (heroImg) { heroImg.src = post.cover; heroImg.alt = ''; }

    const content = $('[data-post-content]');
    if (content) content.innerHTML = post.body;

    const tags = $('[data-post-tags]');
    if (tags) {
      tags.innerHTML = (post.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('');
    }

    /* prev / next */
    const idx = ordered.findIndex((p) => p.slug === post.slug);
    const newer = ordered[idx - 1];
    const older = ordered[idx + 1];
    const nav = $('[data-post-nav]');
    if (nav) {
      nav.innerHTML = [
        newer
          ? `<a class="prev" href="post.html?slug=${encodeURIComponent(newer.slug)}"><span>← Newer</span><span class="post-nav-title">${esc(newer.title)}</span></a>`
          : '<span class="post-nav-spacer"></span>',
        older
          ? `<a class="next" href="post.html?slug=${encodeURIComponent(older.slug)}"><span>Older →</span><span class="post-nav-title">${esc(older.title)}</span></a>`
          : '<span class="post-nav-spacer"></span>',
      ].join('');
    }

    /* copy page as markdown-ish text */
    const copyBtn = $('[data-copy-page]');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const label = $('[data-copy-label]', copyBtn);
        const text = [
          `# ${post.title}`,
          '',
          `> ${post.description}`,
          '',
          `Category: ${post.category} · Published ${fmtDate(post.date)} · ${post.readTime}`,
          '',
          (content ? content.innerText : ''),
        ].join('\n');
        let ok = false;
        try { await navigator.clipboard.writeText(text); ok = true; } catch (_) {
          try {
            const ta = document.createElement('textarea');
            ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); ok = true;
          } catch (_) {}
        }
        if (label) label.textContent = ok ? 'Copied' : 'Press ⌘C';
        copyBtn.classList.add('is-done');
        window.setTimeout(() => { if (label) label.textContent = 'Copy page'; }, 1800);
      });
    }

    const shareBtn = $('[data-share-page]');
    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        const url = window.location.href;
        if (navigator.share) {
          try { await navigator.share({ title: post.title, text: post.description, url }); return; } catch (_) {}
        }
        try { await navigator.clipboard.writeText(url); shareBtn.setAttribute('aria-label', 'Link copied'); } catch (_) {}
        window.setTimeout(() => shareBtn.setAttribute('aria-label', 'Share post'), 1500);
      });
    }
  }

  /* ------------------------------------------------------------------
     Home page: latest posts grid
     ------------------------------------------------------------------ */

  function initHomePosts() {
    const root = $('[data-home-posts]');
    if (!root) return;
    const latest = sortedPosts().slice(0, 6);
    root.innerHTML = latest.map((post) => `
      <article class="card">
        <a class="card-cover" href="${esc(post.url || 'post.html?slug='+encodeURIComponent(post.slug))}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">
          <img src="${esc(post.cover)}" alt="" width="1200" height="675">
        </a>
        <h3 class="card-title"><a href="${esc(post.url || 'post.html?slug='+encodeURIComponent(post.slug))}" target="_blank" rel="noopener noreferrer">${esc(post.title)}</a></h3>
        <p class="card-date">${post.pinned ? '<span class="pinned-badge">📌 Pinned</span> · ' : '' }${fmtDate(post.date)}</p>
      </article>`).join('');

    $$('[data-blog-count]').forEach((el) => { el.textContent = `(${posts.length})`; });
  }

  function boot() {
    const page = document.body.getAttribute('data-page');
    if (page === 'home') initHomePosts();
    if (page === 'blog') initBlogIndex();
    if (page === 'post') initPost();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
