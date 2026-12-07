/* A–Z atlas — rendering, filtering, modal, keyboard. Vanilla JS. */
(function () {
  'use strict';

  const { entries, eras, meta } = window.AZ;
  const eraById = Object.fromEntries(eras.map(e => [e.id, e]));

  const $ = (sel) => document.querySelector(sel);
  const railEl = $('#rail');
  const legendEl = $('#legend');
  const filtersEl = $('#filters');
  const timelineEl = $('#timeline');
  const statusEl = $('#status');
  const emptyEl = $('#empty');
  const searchEl = $('#search');
  const modalEl = $('#modal');
  const progressEl = $('#progressBar');

  let eraFilter = 'all';
  let query = '';
  let lastFocus = null;

  const esc = (s) => String(s).replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  const hl = (text, q) => {
    const safe = esc(text);
    if (!q) return safe;
    return safe.replace(new RegExp('(' + escRe(esc(q)) + ')', 'gi'), '<mark>$1</mark>');
  };

  /* ---------- legend ---------- */
  legendEl.innerHTML = eras.map(e => `
    <span class="legend__item" role="listitem">
      <span class="legend__swatch" style="background:${e.color}"></span>${esc(e.label)}
    </span>`).join('');

  /* ---------- alphabet rail ---------- */
  railEl.innerHTML = entries.map(en => `
    <button class="rail__letter" data-letter="${en.letter}"
            aria-label="Jump to ${en.letter} — ${esc(en.title)}">${en.letter}</button>`).join('');

  railEl.addEventListener('click', (ev) => {
    const btn = ev.target.closest('.rail__letter');
    if (!btn) return;
    const el = document.getElementById('entry-' + btn.dataset.letter);
    if (!el || el.classList.contains('is-hidden')) {
      const first = timelineEl.querySelector('.entry:not(.is-hidden)');
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const top = el.getBoundingClientRect().top + window.scrollY - 128;
    window.scrollTo({ top, behavior: 'smooth' });
  });

  /* ---------- era chips ---------- */
  filtersEl.innerHTML = `<button class="chip is-active" data-era="all">All eras</button>` +
    eras.map(e => `<button class="chip" data-era="${e.id}">${esc(e.label)}</button>`).join('');

  filtersEl.addEventListener('click', (ev) => {
    const chip = ev.target.closest('.chip');
    if (!chip) return;
    eraFilter = chip.dataset.era;
    filtersEl.querySelectorAll('.chip').forEach(c => c.classList.toggle('is-active', c === chip));
    render();
  });

  /* ---------- timeline ---------- */
  function entryHTML(en) {
    const era = eraById[en.era] || { label: en.era, color: '#888' };
    return `
      <article class="entry" id="entry-${en.letter}" data-letter="${en.letter}" data-era="${en.era}">
        <div class="entry__hit"></div>
        <div class="entry__year"><b>${esc(en.yearLabel)}</b></div>
        <div class="entry__main">
          <div class="entry__top">
            <div class="entry__letter" aria-hidden="true">${en.letter}</div>
            <h2 class="entry__title">${hl(en.title, query)}</h2>
          </div>
          <p class="entry__summary">${hl(en.summary, query)}</p>
          <div class="entry__foot">
            <span class="entry__people">${hl(en.people, query)}</span>
            <span class="entry__era"><i style="background:${era.color}"></i>${esc(era.label)}</span>
            <button class="entry__open" data-open="${en.letter}">Read →</button>
          </div>
        </div>
      </article>`;
  }

  timelineEl.innerHTML = entries.map(entryHTML).join('');

  /* ---------- filtering ---------- */
  function matches(en) {
    if (eraFilter !== 'all' && en.era !== eraFilter) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return [en.letter, en.title, en.people, en.summary, en.impact, en.zh]
      .join(' ').toLowerCase().includes(q);
  }

  function render() {
    const q = query.trim();
    let shown = 0;
    entries.forEach(en => {
      const el = document.getElementById('entry-' + en.letter);
      const ok = matches(en);
      el.classList.toggle('is-hidden', !ok);
      if (ok) shown++;
      el.querySelector('.entry__title').innerHTML = hl(en.title, q);
      el.querySelector('.entry__summary').innerHTML = hl(en.summary, q);
      el.querySelector('.entry__people').innerHTML = hl(en.people, q);
    });

    document.querySelectorAll('.rail__letter').forEach(b => {
      const el = document.getElementById('entry-' + b.dataset.letter);
      b.classList.toggle('is-dim', el.classList.contains('is-hidden'));
    });

    emptyEl.hidden = shown !== 0;
    statusEl.textContent = q || eraFilter !== 'all'
      ? `${shown} of ${meta.count} entries`
      : `${meta.count} entries · ${meta.span}`;
  }

  searchEl.addEventListener('input', () => { query = searchEl.value; render(); });

  /* ---------- modal ---------- */
  function openModal(letter) {
    const en = entries.find(e => e.letter === letter);
    if (!en) return;
    const era = eraById[en.era] || { label: en.era };
    lastFocus = document.activeElement;
    $('#modalLetter').textContent = en.letter;
    $('#modalYear').textContent = en.yearLabel + ' · ' + era.label;
    $('#modalTitle').textContent = en.title;
    $('#modalPeople').textContent = en.people;
    $('#modalSummary').textContent = en.summary;
    $('#modalZh').textContent = en.zh;
    $('#modalImpact').textContent = 'Legacy — ' + en.impact;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    $('.modal__card').focus();
  }

  function closeModal() {
    if (modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  timelineEl.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-open]');
    const entry = ev.target.closest('.entry');
    if (btn) { openModal(btn.dataset.open); return; }
    if (entry) openModal(entry.dataset.letter);
  });

  modalEl.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-close]')) closeModal();
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') closeModal();
    if (ev.key === '/' && document.activeElement !== searchEl) {
      ev.preventDefault(); searchEl.focus(); searchEl.select();
    }
  });

  /* ---------- reveal + active letter + progress ---------- */
  const entryEls = Array.from(document.querySelectorAll('.entry'));

  // anything already on screen shows at once; the rest reveal on scroll
  entryEls.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) el.classList.add('is-in');
  });

  const io = new IntersectionObserver((records) => {
    records.forEach(r => { if (r.isIntersecting) r.target.classList.add('is-in'); });
  }, { threshold: 0.05 });
  entryEls.forEach(el => io.observe(el));

  // safety net: never leave content invisible (print, screenshots, odd browsers)
  setTimeout(() => entryEls.forEach(el => el.classList.add('is-in')), 1200);

  const activeIO = new IntersectionObserver((records) => {
    records.forEach(r => {
      if (!r.isIntersecting) return;
      const letter = r.target.dataset.letter;
      document.querySelectorAll('.rail__letter').forEach(b =>
        b.classList.toggle('is-active', b.dataset.letter === letter));
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  document.querySelectorAll('.entry').forEach(el => activeIO.observe(el));

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progressEl.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
      ticking = false;
    });
  }, { passive: true });

  /* ---------- deep links: #K opens K ---------- */
  function letterFromHash() {
    const h = decodeURIComponent(location.hash.replace('#', '')).trim().toUpperCase();
    return entries.some(e => e.letter === h) ? h : null;
  }

  const _openModal = openModal;
  const setHash = (h) => { try { history.replaceState(null, '', h); } catch (e) {} };

  openModal = function (letter) {
    _openModal(letter);
    setHash('#' + letter);
  };

  const _closeModal = closeModal;
  closeModal = function () {
    _closeModal();
    setHash(location.pathname);
  };

  window.addEventListener('hashchange', () => {
    const l = letterFromHash();
    if (l) openModal(l); else closeModal();
  });

  if (window.innerWidth < 560) searchEl.placeholder = 'Search…';

  render();
  const initial = letterFromHash();
  if (initial) requestAnimationFrame(() => openModal(initial));
})();
