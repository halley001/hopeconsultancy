/* Hope Consultancy – scroll animations
 * 1. Flight-path scroll progress (plane flies down the page, lands at the end)
 * 2. Departures board (split-flap destination names; rows open the booking form)
 * 3. Fade-up reveal for sections and cards
 * Only transform/opacity are animated. Content is never hidden before JS runs,
 * and visitors with "reduce motion" switched on get no automatic motion.
 */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = window.matchMedia('(min-width: 1240px)');
  const PLANE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>';

  /* ---------- 1. Flight-path scroll progress ---------- */
  const D = 'M24 0 C44 120 4 260 24 380 S44 640 24 760 S4 920 24 1000';
  const track = document.createElement('div');
  track.className = 'flight-track';
  track.setAttribute('aria-hidden', 'true');
  track.innerHTML =
    `<svg viewBox="0 0 48 1000" preserveAspectRatio="none">
       <path class="ft-bg" d="${D}"/>
       <path class="ft-done" d="${D}" pathLength="1"/>
     </svg>
     <span class="ft-dot ft-start"></span><span class="ft-dot ft-pin"></span>`;

  const bar = document.createElement('div');
  bar.className = 'flight-bar';
  bar.setAttribute('aria-hidden', 'true');
  bar.innerHTML = '<span class="flight-bar-fill"></span>';

  const plane = document.createElement('span');
  plane.className = 'ft-plane';
  plane.setAttribute('aria-hidden', 'true');
  plane.innerHTML = PLANE_SVG;

  document.body.append(track, bar, plane);

  const svg = track.querySelector('svg');
  const bgPath = track.querySelector('.ft-bg');
  const donePath = track.querySelector('.ft-done');
  const barFill = bar.querySelector('.flight-bar-fill');
  const header = document.querySelector('.site-header');
  const pathLen = bgPath.getTotalLength();
  let ticking = false;

  function updateFlight() {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    const landed = p > 0.985;
    track.classList.toggle('landed', landed);
    plane.classList.toggle('landed', landed);

    if (wide.matches) {
      donePath.style.strokeDashoffset = String(1 - p);
      const rect = svg.getBoundingClientRect();
      const sx = rect.width / 48, sy = rect.height / 1000;
      const at = Math.min(pathLen - 1, pathLen * p);
      const a = bgPath.getPointAtLength(at);
      const b = bgPath.getPointAtLength(at + 1);
      const x = rect.left + a.x * sx, y = rect.top + a.y * sy;
      const angle = Math.atan2((b.y - a.y) * sy, (b.x - a.x) * sx) * 180 / Math.PI;
      plane.style.transform = `translate(${x - 13}px, ${y - 13}px) rotate(${angle + 90}deg)`;
    } else {
      barFill.style.transform = `scaleX(${p})`;
      const top = header ? header.getBoundingClientRect().bottom : 64;
      const x = p * (window.innerWidth - 22);
      plane.style.transform = `translate(${x}px, ${top - 10}px) rotate(90deg)`;
    }
  }

  function requestFlight() {
    if (!ticking) { ticking = true; requestAnimationFrame(updateFlight); }
  }
  window.addEventListener('scroll', requestFlight, { passive: true });
  window.addEventListener('resize', requestFlight);
  wide.addEventListener('change', requestFlight);
  window.addEventListener('load', requestFlight);
  // Lazy images and the booking form change the page height; keep the plane in sync.
  if ('ResizeObserver' in window) new ResizeObserver(requestFlight).observe(document.body);
  updateFlight();

  /* ---------- 2. Departures board ---------- */
  const DEPARTURES = [
    { code: 'TR', key: 'turkey', service: 'visit' },
    { code: 'AE', key: 'dubai', service: 'tour' },
    { code: 'GB', key: 'uk', service: 'study' },
    { code: 'CA', key: 'canada', service: 'visit' },
    { code: 'LU', key: 'luxembourg', service: 'work' },
    { code: 'EU', key: 'schengen', service: 'work' },
    { code: 'BY', key: 'belarus', service: 'work' },
  ];
  const FLAP_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const wrap = document.getElementById('departures');
  let board = null, flipTimer = null, revealed = false;

  function renderBoard(animate) {
    clearInterval(flipTimer);
    const status = t('board.status');
    board.innerHTML =
      `<div class="board-head" aria-hidden="true"><span>✈ ${t('board.title')}</span><span>${status}</span></div>` +
      DEPARTURES.map((d, i) => {
        const name = t('board.' + d.key);
        const type = t('board.' + d.key + '.type');
        const flaps = [...name.toUpperCase()]
          .map((c) => `<span class="flap">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
        return `<button type="button" class="board-row" data-i="${i}" aria-label="${name}, ${type}. ${status}">
            <span class="board-code" aria-hidden="true">${d.code}</span>
            <span class="flaps" aria-hidden="true">${flaps}</span>
            <span class="board-type" aria-hidden="true">${type}</span>
            <span class="board-status" aria-hidden="true">${status} →</span>
          </button>`;
      }).join('');
    if (animate) flipBoard();
  }

  function flipBoard() {
    const cells = [];
    board.querySelectorAll('.board-row').forEach((row, r) => {
      row.querySelectorAll('.flap').forEach((cell, c) => {
        const target = cell.textContent;
        if (target.trim()) cells.push({ cell, target, left: 3 + c + r * 2 });
      });
    });
    board.classList.add('flipping');
    flipTimer = setInterval(() => {
      let busy = false;
      cells.forEach((f) => {
        if (f.left <= 0) return;
        f.left -= 1;
        f.cell.textContent = f.left ? FLAP_CHARS[(Math.random() * FLAP_CHARS.length) | 0] : f.target;
        busy = busy || f.left > 0;
      });
      if (!busy) { clearInterval(flipTimer); board.classList.remove('flipping'); }
    }, 55);
  }

  if (wrap && typeof t === 'function') {
    board = document.createElement('div');
    board.className = 'board';
    const hint = document.createElement('p');
    hint.className = 'board-hint muted small';
    hint.dataset.i18n = 'board.hint';
    hint.textContent = t('board.hint');
    wrap.querySelector('.destinations').hidden = true;
    wrap.querySelector('.dest-title').after(board, hint);
    renderBoard(false); // readable straight away; the flip is only decoration

    board.addEventListener('click', (e) => {
      const row = e.target.closest('.board-row');
      if (!row) return;
      const d = DEPARTURES[row.dataset.i];
      startBooking(d.service, t('board.' + d.key));
    });

    if (!reduceMotion && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((en) => en.isIntersecting)) {
          revealed = true;
          flipBoard();
          io.disconnect();
        }
      }, { threshold: 0.35 });
      io.observe(board);
    }

    document.addEventListener('langchange', () => renderBoard(revealed && !reduceMotion));
  }

  /* ---------- 3. Fade-up reveal ---------- */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const SEL = '.section h2, .card, .offer, .office-photo, .office, .form, .disclaimer, .dest-title, .board';
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    document.querySelectorAll(SEL).forEach((el) => {
      // Anything already on screen stays as it is, so nothing blinks on load.
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      const siblings = [...el.parentElement.children].filter((c) => c.matches(SEL));
      el.style.setProperty('--i', Math.min(siblings.indexOf(el), 5));
      el.classList.add('reveal');
      io.observe(el);
    });
  }
})();
