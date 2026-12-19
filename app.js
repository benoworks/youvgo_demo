/* YouVGo — Minimal Interactive UI Engine (v3) */
(() => {
  const { YvData: D, YvAudio: A } = window;

  const ICONS = {
    plus: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    spark: `<svg class="ico" viewBox="0 0 24 24" fill="none"><path d="M12 3.5l2.1 6.4 6.4 2.1-6.4 2.1L12 20.5l-2.1-6.4L3.5 12l6.4-2.1L12 3.5Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/></svg>`,
    sparkFill: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.5l2.1 6.4 6.4 2.1-6.4 2.1L12 20.5l-2.1-6.4L3.5 12l6.4-2.1L12 3.5Z"/></svg>`,
    chat: `<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 11.8a7.4 7.4 0 1 1 3 6L4 19.3l1.2-3.3a7.2 7.2 0 0 1-.7-4.2Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/></svg>`,
    save: `<svg viewBox="0 0 24 24" fill="none"><path d="M6.5 4.5h11v15l-5.5-3.6-5.5 3.6v-15Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/></svg>`,
    saveFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 4.5h11v15l-5.5-3.6-5.5 3.6v-15Z"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
    undo: `<svg viewBox="0 0 24 24" fill="none"><path d="M9 14L4 9l5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.8 4.8L19 7.8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    back: `<svg viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    up: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><path d="M7 5.5v13l11-6.5-11-6.5Z"/></svg>`,
  };

  const state = {
    tab: 'home',
    mode: 'all',
    theme: 'dark',
    exploreView: 'map',
    tripView: 'poll',
    selectedZoneId: 'zone-pulicat',
    mysteryRevealed: false,
    xp: D.user.xp,
    level: D.user.level,
    zonesUnlocked: D.user.zonesUnlocked,
    matchIndex: 0,
    aiPick: D.trip.aiPrompts[0].id,
    sosSharing: false,
    sosTimer: false,
    sosTriggered: false,
    posts: D.posts.map((p) => ({ ...p, comments: [...p.comments] })),
    departures: [...D.departures],
    zones: D.radarZones.map((z) => ({ ...z })),
    stamps: D.stamps.map((s) => ({ ...s })),
    chats: D.chats.map((c) => ({ ...c, messages: [...c.messages] })),
    trip: {
      ...D.trip,
      poll: { ...D.trip.poll, options: D.trip.poll.options.map((o) => ({ ...o })) },
      expenses: D.trip.expenses.map((e) => ({ ...e })),
      itinerary: D.trip.itinerary.map((i) => ({ ...i })),
    },
  };

  const order = ['home', 'explore', 'trips', 'chat', 'profile'];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function rank() {
    let best = D.user.ranks[0];
    for (const r of D.user.ranks) if (state.xp >= r.minXp) best = r;
    return best;
  }
  function nextRank() {
    return D.user.ranks.find((r) => r.minXp > state.xp) || D.user.ranks[D.user.ranks.length - 1];
  }
  function xpPct() {
    const c = rank(), n = nextRank();
    return c.level === n.level ? 100 : Math.min(100, Math.round(((state.xp - c.minXp) / (n.minXp - c.minXp)) * 100));
  }

  /* ---------------- Dynamic Island ---------------- */
  let islT = null;
  function toast(msg, ms = 1700) {
    const el = $('#dynamicIsland');
    $('#islandText').textContent = msg;
    el.classList.add('expanded');
    clearTimeout(islT);
    islT = setTimeout(() => el.classList.remove('expanded'), ms);
  }

  /* ---------------- Subtle Particle Pop ---------------- */
  const fx = $('#fxCanvas');
  const fxc = fx.getContext('2d');
  let pts = [], running = false;

  function sizeFx() {
    const r = $('#phoneScreen').getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fx.width = Math.max(1, Math.round(r.width * dpr));
    fx.height = Math.max(1, Math.round(r.height * dpr));
    fxc.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function burst(cx, cy, count = 14) {
    const r = $('#phoneScreen').getBoundingClientRect();
    burstLocal(cx - r.left, cy - r.top, count);
  }
  function burstLocal(x, y, count = 16) {
    sizeFx();
    const col = state.mode === 'group' ? '#f59e0b' : '#14b8a6';
    const colors = [col, '#ffffff', '#99f6e4'];
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = 1.6 + Math.random() * 3.8;
      pts.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 0.9, g: 0.11, l: 1, d: 0.025 + Math.random() * 0.02, sz: 2.5 + Math.random() * 2.5, c: colors[i % colors.length] });
    }
    if (!running) { running = true; requestAnimationFrame(stepFx); }
  }
  function stepFx() {
    const r = $('#phoneScreen').getBoundingClientRect();
    fxc.clearRect(0, 0, r.width, r.height);
    pts = pts.filter((p) => p.l > 0.03);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.l -= p.d;
      fxc.globalAlpha = Math.max(0, p.l);
      fxc.fillStyle = p.c;
      fxc.beginPath(); fxc.arc(p.x, p.y, p.sz * 0.5, 0, Math.PI * 2); fxc.fill();
    }
    fxc.globalAlpha = 1;
    if (pts.length) requestAnimationFrame(stepFx);
    else { running = false; fxc.clearRect(0, 0, r.width, r.height); }
  }

  function xpPop(cx, cy, text) {
    const el = document.createElement('div');
    el.className = 'xp-pop'; el.textContent = text;
    el.style.left = `${cx}px`; el.style.top = `${cy}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 820);
  }
  function nudge() {
    const s = $('#phoneScreen');
    s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake');
  }

  function addXp(amount, label, cx = null, cy = null) {
    const prev = rank();
    state.xp += amount;
    const cur = rank();
    state.level = cur.level;
    if (cx !== null && cy !== null) xpPop(cx, cy, `+${amount}`);
    toast(`${label} · +${amount} XP`);
    if (cur.level > prev.level) {
      setTimeout(() => {
        A.levelUp();
        const b = $('#levelupBanner');
        $('#levelupTitle').textContent = cur.title;
        b.classList.remove('hidden');
        setTimeout(() => b.classList.add('hidden'), 2800);
      }, 300);
    }
  }
  function unlockStamp(id) {
    const s = state.stamps.find((x) => x.id === id);
    if (!s || s.unlocked) return false;
    s.unlocked = true;
    return true;
  }
  function syncBadge() {
    const unread = state.chats.reduce((a, c) => a + (c.unread || 0), 0);
    $('#chatBadge').classList.toggle('hidden', unread <= 0);
  }
  function stampFeedback(word, sub) {
    const el = $('#stampSlamLayer');
    $('#stampWord').textContent = word;
    $('#stampSub').textContent = sub;
    el.classList.remove('hidden');
    const c = $('#rubberSlam');
    c.style.animation = 'none'; void c.offsetWidth; c.style.animation = '';
    A.stamp(); nudge();
    const r = $('#phoneScreen').getBoundingClientRect();
    burstLocal(r.width / 2, r.height / 2, 20);
    setTimeout(() => el.classList.add('hidden'), 1100);
  }

  /* ---------------- Shared Top Header ---------------- */
  function head(title, withCompose = true) {
    return `
      <header class="app-head">
        <h1 class="app-title">${title}</h1>
        <div class="head-actions">
          <button class="sos-dot-btn js-sos" type="button">SOS</button>
          ${withCompose ? `<button class="circle-btn circle-btn-solid js-compose" type="button" aria-label="New check-in">${ICONS.plus}</button>` : ''}
        </div>
      </header>
    `;
  }
  function bindHead(root) {
    $('.js-sos', root)?.addEventListener('click', openSos);
    $('.js-compose', root)?.addEventListener('click', () => { A.tick(); openComposer(); });
  }

  /* ---------------- 1. HOME (Pure & Uncluttered) ---------------- */
  function renderHome() {
    const root = $('#view-home');
    const list = state.mode === 'all' ? state.posts : state.posts.filter((p) => p.mode === state.mode);
    const circ = 2 * Math.PI * 12.5;

    root.innerHTML = `
      ${head('YouVGo', true)}

      <div class="dep-row">
        ${state.departures.map((d) => `
          <button class="dep-item" data-dep="${d.id}" type="button">
            <span class="dep-ring ${d.live ? 'live' : ''}">
              <span class="dep-pic" style="display:block; background-image:url('${d.image}'), ${d.fallbackGrad}"></span>
            </span>
            <span class="dep-name">${esc(d.label.split(' ')[0])}</span>
          </button>
        `).join('')}
      </div>

      <div class="seg" style="--cols:3">
        <button class="${state.mode === 'all' ? 'active' : ''}" data-m="all" type="button">All</button>
        <button class="${state.mode === 'solo' ? 'active' : ''}" data-m="solo" type="button">Solo</button>
        <button class="${state.mode === 'group' ? 'active' : ''}" data-m="group" type="button">Group</button>
      </div>

      <button class="drop-strip js-open-drop" type="button">
        <span class="drop-strip-left">
          <span class="drop-dot ${state.mysteryRevealed ? 'done' : ''}"></span>
          <span>
            <strong>${state.mysteryRevealed ? esc(D.mysterySpot.title) : 'Today’s Secret Spot'}</strong>
            <small>${state.mysteryRevealed ? 'Saved to your Passport' : 'Tap to scratch & unlock'}</small>
          </span>
        </span>
        <span class="drop-arrow">→</span>
      </button>

      ${list.map((p) => `
        <article class="post" data-id="${p.id}">
          <div class="post-photo js-photo" data-id="${p.id}" style="background-image:url('${p.image}'), ${p.fallbackGrad}">
            <span class="tap-seal" id="seal-${p.id}">Stamped</span>
          </div>
          <div class="post-meta">
            <div class="post-author">${esc(p.author)} <span>· ${esc(p.route.replace('MAA → ', ''))}</span></div>
            <div class="post-dist">${esc(p.distance)}</div>
          </div>
          <p class="post-cap">${esc(p.caption)}</p>
          <div class="post-actions">
            <div class="post-act-group">
              <button class="spark-btn js-spark ${p.hyped ? 'active' : ''}" data-id="${p.id}" type="button" aria-label="Cheer or hold to seal">
                <span class="ring-wrap">
                  <svg class="ring" viewBox="0 0 28 28">
                    <circle cx="14" cy="14" r="12.5" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.14"/>
                    <circle class="js-prg" cx="14" cy="14" r="12.5" fill="none" stroke="var(--accent)" stroke-width="2"
                            stroke-dasharray="${circ}" stroke-dashoffset="${p.overhyped ? 0 : circ}" stroke-linecap="round"/>
                  </svg>
                  ${p.hyped ? ICONS.sparkFill : ICONS.spark}
                </span>
                <span class="js-cnt">${p.hypes}</span>
              </button>
              <button class="plain-act js-cm" data-id="${p.id}" type="button">${ICONS.chat}<span>${p.comments.length}</span></button>
            </div>
            <button class="plain-act js-sv ${p.saved ? 'saved' : ''}" data-id="${p.id}" type="button" aria-label="Save">
              ${p.saved ? ICONS.saveFill : ICONS.save}
            </button>
          </div>
        </article>
      `).join('')}
    `;

    bindHead(root);
    $$('.dep-item', root).forEach((b) => b.addEventListener('click', () => { A.tick(); openStory(b.dataset.dep); }));
    $$('[data-m]', root).forEach((b) => b.addEventListener('click', () => {
      state.mode = b.dataset.m;
      document.documentElement.setAttribute('data-mode', state.mode === 'group' ? 'group' : 'solo');
      A.tick(); renderHome();
    }));
    $('.js-open-drop', root).addEventListener('click', () => { A.snap(); openDailyDrop(); });

    // Double-tap photo to stamp
    $$('.js-photo', root).forEach((ph) => {
      let last = 0;
      ph.addEventListener('click', (e) => {
        const now = performance.now();
        if (now - last < 320) {
          const p = state.posts.find((x) => x.id === ph.dataset.id);
          if (!p) return;
          const s = $(`#seal-${p.id}`);
          s.classList.remove('show'); void s.offsetWidth; s.classList.add('show');
          A.stamp(); burst(e.clientX, e.clientY, 14);
          if (!p.hyped) {
            p.hyped = true; p.hypes += 1;
            const b = $(`.js-spark[data-id="${p.id}"]`, root);
            if (b) { b.classList.add('active'); $('.js-cnt', b).textContent = p.hypes; }
            addXp(10, 'Stamped', e.clientX, e.clientY - 12);
          }
        }
        last = now;
      });
    });

    // Tap or hold-to-seal spark button
    $$('.js-spark', root).forEach((btn) => {
      const id = btn.dataset.id;
      const prg = $('.js-prg', btn);
      let raf = null, t0 = 0, down = false;
      const reset = () => {
        if (raf) cancelAnimationFrame(raf); raf = null; down = false;
        const p = state.posts.find((x) => x.id === id);
        prg.style.strokeDashoffset = p && p.overhyped ? '0' : String(circ);
      };
      const tick = (cx, cy) => {
        const pct = Math.min(1, (performance.now() - t0) / 620);
        prg.style.strokeDashoffset = String(circ * (1 - pct));
        if (pct >= 1) {
          reset();
          const p = state.posts.find((x) => x.id === id);
          if (p) {
            p.hyped = true; p.overhyped = true; p.hypes += 5;
            btn.classList.add('active');
            $('.js-cnt', btn).textContent = p.hypes;
            prg.style.strokeDashoffset = '0';
            A.overhype(); nudge(); burst(cx, cy, 22);
            addXp(20, 'Sealed', cx, cy - 14);
          }
          return;
        }
        if (down) raf = requestAnimationFrame(() => tick(cx, cy));
      };
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault(); A.unlock();
        const p = state.posts.find((x) => x.id === id);
        if (!p || p.overhyped) return;
        down = true; t0 = performance.now();
        const cx = e.clientX, cy = e.clientY;
        raf = requestAnimationFrame(() => tick(cx, cy));
      });
      const up = (e) => {
        if (!down) return;
        const dt = performance.now() - t0; reset();
        if (dt < 590) {
          const p = state.posts.find((x) => x.id === id); if (!p) return;
          p.hyped = !p.hyped; p.hypes += p.hyped ? 1 : -1;
          btn.classList.toggle('active', p.hyped);
          $('.js-cnt', btn).textContent = p.hypes;
          if (p.hyped) { A.hype(); burst(e.clientX, e.clientY, 10); addXp(5, 'Cheered', e.clientX, e.clientY - 12); }
          else A.tick();
        }
      };
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', reset);
      btn.addEventListener('pointerleave', reset);
    });

    $$('.js-cm', root).forEach((b) => b.addEventListener('click', () => { A.tick(); openComments(b.dataset.id); }));
    $$('.js-sv', root).forEach((b) => b.addEventListener('click', (e) => {
      const p = state.posts.find((x) => x.id === b.dataset.id); if (!p) return;
      p.saved = !p.saved;
      b.classList.toggle('saved', p.saved);
      b.innerHTML = p.saved ? ICONS.saveFill : ICONS.save;
      if (p.saved) { A.snap(); addXp(5, 'Saved', e.clientX, e.clientY - 12); } else A.tick();
    }));
  }

  /* ---------------- Focused Scratch-to-Reveal Sheet ---------------- */
  function openDailyDrop() {
    const ov = $('#dropOverlay');
    ov.classList.remove('overlay-center');
    ov.innerHTML = `
      <div class="sheet">
        <div class="grab"></div>
        <div class="sheet-head">
          <h3>Today’s Secret Spot</h3>
          <button class="circle-btn js-cl" type="button">${ICONS.x}</button>
        </div>
        <div class="drop-scratch-box">
          <div class="drop-img" style="background-image:url('${D.mysterySpot.image}'), ${D.mysterySpot.fallbackGrad}"></div>
          <div class="drop-caption">
            <strong>${esc(D.mysterySpot.title)}</strong>
            <span>${esc(D.mysterySpot.region)} · ${esc(D.mysterySpot.bestTime)}</span>
          </div>
          <canvas class="scratch-cv ${state.mysteryRevealed ? 'done' : ''}" id="dropCv"></canvas>
        </div>
        <button class="cta js-rev" type="button">${state.mysteryRevealed ? 'Done' : 'Quick reveal (+50 XP)'}</button>
      </div>
    `;
    ov.classList.remove('hidden');

    const close = () => { ov.classList.add('hidden'); renderHome(); };
    $('.js-cl', ov).addEventListener('click', close);

    const reveal = () => {
      if (state.mysteryRevealed) { close(); return; }
      state.mysteryRevealed = true;
      $('#dropCv')?.classList.add('done');
      $('.js-rev', ov).textContent = 'Done';
      A.reveal();
      const r = $('#phoneScreen').getBoundingClientRect();
      burstLocal(r.width / 2, r.height * 0.62, 24);
      unlockStamp('st-mys');
      const z = state.zones.find((x) => x.id === 'zone-pulicat');
      if (z && !z.unlocked) { z.unlocked = true; state.zonesUnlocked += 1; }
      addXp(D.mysterySpot.xp, 'Secret spot unlocked');
    };
    $('.js-rev', ov).addEventListener('click', reveal);

    if (!state.mysteryRevealed) {
      const cv = $('#dropCv', ov);
      const rc = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(280, Math.round(rc.width)), h = Math.max(200, Math.round(rc.height));
      cv.width = w * dpr; cv.height = h * dpr;
      const ctx = cv.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = state.theme === 'dark' ? '#1c1c1f' : '#e5e5e8';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = state.theme === 'dark' ? '#f5f5f7' : '#111113';
      ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Drag to uncover', w / 2, h / 2);

      let down = false, n = 0;
      const rub = (cx, cy) => {
        const b = cv.getBoundingClientRect();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath(); ctx.arc(cx - b.left, cy - b.top, 28, 0, Math.PI * 2); ctx.fill();
        A.scratch();
        if (++n % 9 === 0) {
          const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
          let g = 0, t = 0;
          for (let i = 3; i < d.length; i += 180) { t++; if (d[i] < 120) g++; }
          if (t && g / t > 0.3) reveal();
        }
      };
      cv.addEventListener('pointerdown', (e) => { e.preventDefault(); A.unlock(); down = true; cv.setPointerCapture(e.pointerId); rub(e.clientX, e.clientY); });
      cv.addEventListener('pointermove', (e) => { if (down && !state.mysteryRevealed) rub(e.clientX, e.clientY); });
      cv.addEventListener('pointerup', () => { down = false; });
      cv.addEventListener('pointercancel', () => { down = false; });
    }
  }

  /* ---------------- 2. EXPLORE (Map + Match) ---------------- */
  function renderExplore() {
    const root = $('#view-explore');
    root.innerHTML = `
      ${head('Explore', false)}
      <div class="seg" style="--cols:2">
        <button class="${state.exploreView === 'map' ? 'active' : ''}" data-ex="map" type="button">Map</button>
        <button class="${state.exploreView === 'match' ? 'active' : ''}" data-ex="match" type="button">Match</button>
      </div>
      <div id="exBody"></div>
    `;
    bindHead(root);
    $$('[data-ex]', root).forEach((b) => b.addEventListener('click', () => { state.exploreView = b.dataset.ex; A.tick(); renderExplore(); }));
    if (state.exploreView === 'map') renderMap($('#exBody', root));
    else renderMatch($('#exBody', root));
  }

  function renderMap(box) {
    const active = state.zones.find((z) => z.id === state.selectedZoneId) || state.zones[0];
    box.innerHTML = `
      <div class="map-canvas">
        <svg class="map-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M62 0 C59 20, 70 38, 67 56 C65 74, 70 88, 64 100 L100 100 L100 0 Z" fill="var(--accent-soft)" />
          <path d="M62 0 C59 20, 70 38, 67 56 C65 74, 70 88, 64 100" fill="none" stroke="var(--accent)" stroke-width="0.5" opacity="0.55"/>
          <path d="M63 44 Q68 53 68 62 T62 79" fill="none" stroke="var(--ink-3)" stroke-width="0.4" stroke-dasharray="1.6 1.6" opacity="0.5"/>
        </svg>
        ${state.zones.map((z) => `
          <button class="map-dot ${z.unlocked ? '' : 'locked'} ${z.id === active.id ? 'selected' : ''}"
                  style="left:${z.x}%; top:${z.y}%" data-z="${z.id}" type="button" aria-label="${esc(z.name)}"><i></i></button>
        `).join('')}
      </div>
      <div class="map-card">
        <div>
          <h4>${esc(active.name)}</h4>
          <p>${active.km} · ${active.unlocked ? `${active.travelers} nearby` : 'Unexplored zone'}</p>
        </div>
        ${active.unlocked
          ? `<button class="pill-btn js-zgo" type="button">Check in</button>`
          : `<button class="pill-btn js-zun" data-z="${active.id}" type="button">Discover</button>`}
      </div>
    `;
    $$('.map-dot', box).forEach((d) => d.addEventListener('click', () => { state.selectedZoneId = d.dataset.z; A.tick(); renderMap(box); }));
    $('.js-zgo', box)?.addEventListener('click', () => openComposer(active.name));
    $('.js-zun', box)?.addEventListener('click', (e) => {
      const z = state.zones.find((x) => x.id === e.target.dataset.z);
      if (z && !z.unlocked) {
        z.unlocked = true; state.zonesUnlocked += 1;
        A.reveal(); burst(e.clientX, e.clientY, 18);
        addXp(30, `Discovered ${z.short}`, e.clientX, e.clientY - 12);
        renderMap(box);
      }
    });
  }

  function renderMatch(box) {
    const rem = D.matches.slice(state.matchIndex);
    if (!rem.length) {
      box.innerHTML = `<div class="deck"><div class="deck-done"><div><h3 style="margin:0 0 8px; font-size:20px;">All caught up</h3><p style="margin:0 0 18px; font-size:13px; color:var(--ink-2)">New travellers drop tomorrow.</p><button class="pill-btn js-re" type="button">Replay</button></div></div></div>`;
      $('.js-re', box).addEventListener('click', () => { state.matchIndex = 0; A.tick(); renderMatch(box); });
      return;
    }
    box.innerHTML = `
      <div class="deck">
        ${rem.slice(0, 2).reverse().map((m, i, arr) => {
          const top = i === arr.length - 1;
          return `
            <article class="swipe-card ${top ? 'js-top' : ''}" style="transform:translateY(${top ? 0 : 10}px) scale(${top ? 1 : 0.96}); opacity:${top ? 1 : 0.55}">
              <div class="swipe-img" style="background-image:url('${m.image}'), ${m.fallbackGrad}"></div>
              <div class="swipe-badge sb-yes">Join</div>
              <div class="swipe-badge sb-no">Skip</div>
              <div class="swipe-meta">
                <h3>${esc(m.name)}, ${m.age}</h3>
                <p>${m.compat}% match · ${esc(m.route)}</p>
              </div>
            </article>
          `;
        }).join('')}
      </div>
      <div class="deck-btns">
        <button class="d-btn d-btn-sm js-undo" type="button" aria-label="Undo">${ICONS.undo}</button>
        <button class="d-btn js-no" type="button" aria-label="Skip">${ICONS.x}</button>
        <button class="d-btn d-btn-main js-yes" type="button" aria-label="Join">${ICONS.check}</button>
      </div>
    `;
    const top = $('.js-top', box);
    if (top) attachSwipe(top, rem[0], box);
    $('.js-no', box).addEventListener('click', () => fling(top, -1, rem[0], box));
    $('.js-yes', box).addEventListener('click', () => fling(top, 1, rem[0], box));
    $('.js-undo', box).addEventListener('click', () => { if (state.matchIndex > 0) { state.matchIndex--; A.swipe(-1); renderMatch(box); } });
  }

  function attachSwipe(card, m, box) {
    let drag = false, sx = 0, dx = 0;
    const yes = $('.sb-yes', card), no = $('.sb-no', card);
    card.addEventListener('pointerdown', (e) => { A.unlock(); drag = true; sx = e.clientX; card.classList.add('dragging'); card.setPointerCapture(e.pointerId); });
    card.addEventListener('pointermove', (e) => {
      if (!drag) return;
      dx = e.clientX - sx;
      card.style.transform = `translate(${dx}px, ${Math.abs(dx) * 0.04}px) rotate(${dx * 0.05}deg)`;
      const p = Math.min(1, Math.abs(dx) / 80);
      yes.style.opacity = dx > 14 ? p : 0;
      no.style.opacity = dx < -14 ? p : 0;
    });
    const end = () => {
      if (!drag) return; drag = false; card.classList.remove('dragging');
      if (Math.abs(dx) > 80) fling(card, dx > 0 ? 1 : -1, m, box);
      else { card.style.transform = ''; yes.style.opacity = 0; no.style.opacity = 0; }
      dx = 0;
    };
    card.addEventListener('pointerup', end);
    card.addEventListener('pointercancel', end);
  }

  function fling(card, dir, m, box) {
    if (!card) return;
    card.style.transition = 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease';
    card.style.transform = `translate(${dir * 420}px, 30px) rotate(${dir * 18}deg)`;
    card.style.opacity = '0';
    A.swipe(dir);
    setTimeout(() => {
      state.matchIndex++;
      if (dir > 0 && m.willMatch) openMatchModal(m);
      else if (dir > 0) addXp(10, `Invited ${m.name}`);
      renderMatch(box);
    }, 230);
  }

  /* ---------------- 3. TRIPS (Calm 1-Module Switcher) ---------------- */
  function renderTrips() {
    const root = $('#view-trips');
    const t = state.trip;
    const total = Math.max(1, t.poll.totalVotes);
    const activeAi = t.aiPrompts.find((x) => x.id === state.aiPick) || t.aiPrompts[0];

    let body = '';
    if (state.tripView === 'poll') {
      body = `
        <p style="margin:0 0 12px; font-size:14px; font-weight:600;">${esc(t.poll.question)}</p>
        ${t.poll.options.map((o) => {
          const pct = Math.round((o.votes / total) * 100);
          return `
            <button class="poll-item ${t.poll.votedId === o.id ? 'voted' : ''}" data-p="${o.id}" type="button">
              <div class="poll-bg" style="width:${t.poll.votedId ? pct : 0}%"></div>
              <span>${esc(o.label)}</span>
              <span class="poll-pct">${t.poll.votedId ? pct + '%' : ''}</span>
            </button>
          `;
        }).join('')}
      `;
    } else if (state.tripView === 'split') {
      body = t.expenses.map((ex) => `
        <div class="split-row">
          <div>
            <strong>${esc(ex.item)}</strong>
            <small>${ex.settled ? 'Settled with ' + ex.to : `${ex.youOwe} to ${ex.to}`}</small>
          </div>
          ${ex.settled ? `<span class="done-tag">Settled</span>` : `<button class="pill-btn js-set" data-e="${ex.id}" type="button">Settle</button>`}
        </div>
      `).join('');
    } else {
      body = `
        <div class="guide-chips">
          ${t.aiPrompts.map((p) => `<button class="g-chip ${p.id === activeAi.id ? 'active' : ''}" data-ai="${p.id}" type="button">${esc(p.label)}</button>`).join('')}
        </div>
        <div class="guide-card">
          ${esc(activeAi.reply)}
          <div style="margin-top:14px;">
            <button class="pill-btn js-add-ai" data-ai="${activeAi.id}" type="button">Add to plan</button>
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      ${head('Trips', true)}
      <div class="trip-summary">
        <div class="trip-route-line">
          <h2>MAA → PND</h2>
          <span>${esc(t.countdown)}</span>
        </div>
        <div class="trip-sub-row">
          <div class="mini-stack">${t.crew.map((c) => `<div>${c.initials}</div>`).join('')}</div>
          <small>${esc(t.dates)} · ${esc(t.budget)}</small>
        </div>
      </div>

      <div class="seg" style="--cols:3">
        <button class="${state.tripView === 'poll' ? 'active' : ''}" data-tv="poll" type="button">Poll</button>
        <button class="${state.tripView === 'split' ? 'active' : ''}" data-tv="split" type="button">Split</button>
        <button class="${state.tripView === 'guide' ? 'active' : ''}" data-tv="guide" type="button">Guide</button>
      </div>

      ${body}
    `;

    bindHead(root);
    $$('[data-tv]', root).forEach((b) => b.addEventListener('click', () => { state.tripView = b.dataset.tv; A.tick(); renderTrips(); }));
    $$('[data-p]', root).forEach((b) => b.addEventListener('click', (e) => {
      const id = b.dataset.p; if (t.poll.votedId === id) return;
      if (t.poll.votedId) { const prev = t.poll.options.find((x) => x.id === t.poll.votedId); if (prev) prev.votes = Math.max(0, prev.votes - 1); t.poll.totalVotes--; }
      const opt = t.poll.options.find((x) => x.id === id); if (opt) opt.votes++;
      t.poll.votedId = id; t.poll.totalVotes++;
      A.hype(); burst(e.clientX, e.clientY, 12); unlockStamp('st-pol');
      addXp(10, 'Voted', e.clientX, e.clientY - 12); renderTrips();
    }));
    $$('.js-set', root).forEach((b) => b.addEventListener('click', (e) => {
      const ex = t.expenses.find((x) => x.id === b.dataset.e); if (!ex) return;
      ex.settled = true; A.stamp(); burst(e.clientX, e.clientY, 12);
      addXp(15, 'Settled', e.clientX, e.clientY - 12); renderTrips();
    }));
    $$('[data-ai]', root).forEach((b) => {
      if (b.classList.contains('js-add-ai')) {
        b.addEventListener('click', (e) => {
          A.snap(); burst(e.clientX, e.clientY, 10);
          addXp(15, 'Added to trip', e.clientX, e.clientY - 12);
        });
        return;
      }
      b.addEventListener('click', () => { state.aiPick = b.dataset.ai; A.tick(); renderTrips(); });
    });
  }

  /* ---------------- 4. CHAT ---------------- */
  function renderChat() {
    const root = $('#view-chat');
    root.innerHTML = `
      ${head('Chat', false)}
      ${state.chats.map((c) => `
        <button class="chat-row" data-c="${c.id}" type="button">
          <div class="chat-av">${esc(c.initials)}</div>
          <div class="chat-mid">
            <div class="chat-mid-top"><strong>${esc(c.name)}</strong><span>${esc(c.time)}</span></div>
            <p>${esc(c.sub)}</p>
          </div>
          ${c.unread > 0 ? `<span class="unread-pip"></span>` : ''}
        </button>
      `).join('')}
    `;
    bindHead(root);
    $$('[data-c]', root).forEach((b) => b.addEventListener('click', () => { A.tick(); openThread(b.dataset.c); }));
  }

  function openThread(id, auto = null) {
    const c = state.chats.find((x) => x.id === id); if (!c) return;
    c.unread = 0; syncBadge();
    const ov = $('#chatThreadOverlay');
    const draw = () => {
      $('.thread-msgs', ov).innerHTML = c.messages.map((m) => {
        if (m.voice) return `<div class="bubble b-them"><div class="voice-row js-vn">${ICONS.play}<div class="wave"><i style="height:5px"></i><i style="height:12px"></i><i style="height:8px"></i><i style="height:13px"></i><i style="height:7px"></i></div><span style="font-size:11px; color:var(--ink-2)">${esc(m.dur)}</span></div></div>`;
        if (m.pin) return `<div class="bubble b-them"><strong>${esc(m.pin)}</strong></div>`;
        return `<div class="bubble ${m.from === 'me' ? 'b-me' : 'b-them'}">${esc(m.text)}</div>`;
      }).join('');
      const el = $('.thread-msgs', ov); el.scrollTop = el.scrollHeight;
      $$('.js-vn', ov).forEach((v) => v.addEventListener('click', () => { v.classList.toggle('playing'); A.tick(); setTimeout(() => v.classList.remove('playing'), 2000); }));
    };
    ov.innerHTML = `
      <div class="thread-head">
        <button class="circle-btn js-cl" type="button">${ICONS.back}</button>
        <strong style="font-size:15px">${esc(c.name)}</strong>
      </div>
      <div class="thread-msgs"></div>
      <div class="composer-bar">
        <input id="tIn" type="text" placeholder="Message" />
        <button class="circle-btn circle-btn-solid" id="tSend" type="button">${ICONS.up}</button>
      </div>
    `;
    ov.classList.remove('hidden'); draw();
    const send = (txt) => {
      const v = txt.trim(); if (!v) return;
      c.messages.push({ from: 'me', text: v }); c.sub = v; c.time = 'now';
      A.snap(); draw();
      setTimeout(() => {
        const rep = c.replies[Math.floor(Math.random() * c.replies.length)] || 'Sounds good!';
        c.messages.push({ from: 'them', text: rep }); c.sub = rep; draw(); A.tick();
      }, 850);
    };
    $('.js-cl', ov).addEventListener('click', () => { ov.classList.add('hidden'); renderChat(); });
    $('#tSend', ov).addEventListener('click', () => { const i = $('#tIn', ov); send(i.value); i.value = ''; });
    $('#tIn', ov).addEventListener('keydown', (e) => { if (e.key === 'Enter') { send(e.target.value); e.target.value = ''; } });
    if (auto) send(auto);
  }

  /* ---------------- 5. PASSPORT (Minimal Profile) ---------------- */
  function renderProfile() {
    const root = $('#view-profile');
    const r = rank();
    const unlocked = state.stamps.filter((s) => s.unlocked).length;
    const circ = 2 * Math.PI * 39;
    const off = circ * (1 - xpPct() / 100);

    root.innerHTML = `
      ${head('Passport', false)}
      <div class="profile-hero">
        <div class="xp-ring">
          <svg viewBox="0 0 88 88">
            <circle cx="44" cy="44" r="39" fill="none" stroke="var(--line)" stroke-width="4"/>
            <circle cx="44" cy="44" r="39" fill="none" stroke="var(--accent)" stroke-width="4"
                    stroke-dasharray="${circ}" stroke-dashoffset="${off}" stroke-linecap="round"/>
          </svg>
          <div class="xp-ring-in">${esc(D.user.avatarInitials)}</div>
        </div>
        <h2>${esc(D.user.name)}</h2>
        <p>Level ${r.level} · ${esc(r.title)}</p>
        <span class="v-pill">Verified Traveller</span>
      </div>

      <div class="stat-trio">
        <div><strong>${state.xp}</strong><span>XP</span></div>
        <div><strong>${unlocked}</strong><span>Stamps</span></div>
        <div><strong>${state.zonesUnlocked}</strong><span>Zones</span></div>
      </div>

      <h4 class="stamp-sec-title">Stamps</h4>
      <div class="stamp-grid">
        ${state.stamps.map((s) => `
          <div class="st-item ${s.unlocked ? 'on' : ''}">
            <div class="st-disc">${s.unlocked ? esc(s.code.split('-')[0]) : '—'}</div>
            <span>${esc(s.title.split(' ')[0])}</span>
          </div>
        `).join('')}
      </div>
    `;
    bindHead(root);
  }

  /* ---------------- Overlays ---------------- */
  function openStory(id) {
    const d = state.departures.find((x) => x.id === id); if (!d) return;
    const ov = $('#storyOverlay');
    ov.innerHTML = `
      <div class="story-view" style="background-image:url('${d.image}'), ${d.fallbackGrad}">
        <div>
          <div class="story-line"><i></i></div>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong>${esc(d.host)}</strong>
            <button class="circle-btn js-cl" type="button" style="background:rgba(0,0,0,0.4); color:#fff; border-color:transparent">${ICONS.x}</button>
          </div>
        </div>
        <div>
          <h2 style="margin:0 0 6px; font-size:28px; letter-spacing:-0.03em">${esc(d.label)}</h2>
          <p style="margin:0 0 18px; font-size:13.5px; opacity:0.86">${esc(d.note)}</p>
          <button class="cta js-req" type="button" style="background:#fff; color:#111">Request seat</button>
        </div>
      </div>
    `;
    ov.classList.remove('hidden');
    $('.js-cl', ov).addEventListener('click', () => ov.classList.add('hidden'));
    $('.js-req', ov).addEventListener('click', (e) => { A.hype(); burst(e.clientX, e.clientY, 16); addXp(15, 'Seat requested'); ov.classList.add('hidden'); });
  }

  function openMatchModal(m) {
    const ov = $('#matchOverlay');
    ov.classList.add('overlay-center');
    ov.innerHTML = `
      <div class="match-box">
        <div class="match-avatars">
          <div class="m-av">${D.user.avatarInitials}</div>
          <div class="m-av" style="background-image:url('${m.image}'), ${m.fallbackGrad}"></div>
        </div>
        <h3>It’s a match</h3>
        <p>You and ${esc(m.name)} share ${esc(m.route)}</p>
        ${m.icebreakers.slice(0, 2).map((ic) => `<button class="ice-btn" data-ice="${esc(ic)}" type="button">${esc(ic)}</button>`).join('')}
        <button class="plain-act js-cl" type="button" style="margin:8px auto 0; font-size:13px;">Keep swiping</button>
      </div>
    `;
    ov.classList.remove('hidden');
    A.match(); unlockStamp('st-mat'); addXp(75, `Matched ${m.name}`);
    const cid = `c-match-${m.id}`;
    if (!state.chats.some((c) => c.id === cid)) {
      state.chats.unshift({ id: cid, name: m.name, sub: `Matched · ${m.route}`, time: 'now', unread: 1, initials: m.initials, group: false, messages: [{ from: 'them', text: `Hey! Down for ${m.route}?` }], replies: ['Count me in!'] });
      syncBadge();
    }
    $('.js-cl', ov).addEventListener('click', () => ov.classList.add('hidden'));
    $$('[data-ice]', ov).forEach((b) => b.addEventListener('click', () => { ov.classList.add('hidden'); switchTab('chat'); openThread(cid, b.dataset.ice); }));
  }

  function openComposer(preset = 'Mahabalipuram') {
    const ov = $('#composerOverlay');
    const spots = ['Mahabalipuram', 'Besant Nagar', 'Pulicat', 'Pondicherry'];
    let spot = spots.find((s) => preset.includes(s)) || spots[0];
    let mode = 'solo';

    ov.classList.remove('overlay-center');
    ov.innerHTML = `
      <div class="sheet">
        <div class="grab"></div>
        <div class="sheet-head"><h3>Check in</h3><button class="circle-btn js-cl" type="button">${ICONS.x}</button></div>
        <div class="guide-chips">
          ${spots.map((s) => `<button class="g-chip ${s === spot ? 'active' : ''}" data-sp="${s}" type="button">${s}</button>`).join('')}
        </div>
        <div class="seg" style="--cols:2; margin-top:4px; margin-bottom:0;">
          <button class="active" data-cm="solo" type="button">Solo</button>
          <button data-cm="group" type="button">Group</button>
        </div>
        <textarea class="field-ta" id="cNote" placeholder="Short note…">Early coastal light before the city woke up.</textarea>
        <button class="cta" id="cGo" type="button">Post &amp; Stamp</button>
      </div>
    `;
    ov.classList.remove('hidden');
    $('.js-cl', ov).addEventListener('click', () => ov.classList.add('hidden'));
    $$('[data-sp]', ov).forEach((b) => b.addEventListener('click', () => { spot = b.dataset.sp; $$('[data-sp]', ov).forEach((x) => x.classList.toggle('active', x === b)); A.tick(); }));
    $$('[data-cm]', ov).forEach((b) => b.addEventListener('click', () => { mode = b.dataset.cm; $$('[data-cm]', ov).forEach((x) => x.classList.toggle('active', x === b)); A.tick(); }));
    $('#cGo', ov).addEventListener('click', () => {
      state.posts.unshift({
        id: 'p-' + Date.now(), mode, author: D.user.name, route: `MAA → ${spot}`, distance: 'Now',
        caption: $('#cNote', ov).value.trim() || 'Checked in live.',
        image: spot === 'Pondicherry' ? './assets/post_pondy.jpg' : spot === 'Pulicat' ? './assets/mystery_pulicat.jpg' : spot === 'Besant Nagar' ? './assets/post_cafe.jpg' : './assets/post_ecr.jpg',
        fallbackGrad: 'linear-gradient(135deg,#18181b,#27272a)',
        hypes: 1, hyped: true, overhyped: false, saved: false, stampCount: 1, comments: [],
      });
      ov.classList.add('hidden');
      unlockStamp('st-chk');
      stampFeedback('Checked In', spot);
      addXp(40, `Stamped ${spot}`);
      state.mode = 'all'; switchTab('home');
    });
  }

  function openComments(id) {
    const p = state.posts.find((x) => x.id === id); if (!p) return;
    const ov = $('#commentsOverlay');
    ov.classList.remove('overlay-center');
    const draw = () => {
      ov.innerHTML = `
        <div class="sheet">
          <div class="grab"></div>
          <div class="sheet-head"><h3>Notes</h3><button class="circle-btn js-cl" type="button">${ICONS.x}</button></div>
          <div style="margin-bottom:14px;">
            ${p.comments.length ? p.comments.map((c) => `<div style="padding:10px 0; border-bottom:1px solid var(--line); font-size:13px;"><strong>${esc(c.author)}</strong> <span style="color:var(--ink-2)">${esc(c.text)}</span></div>`).join('') : `<p style="font-size:13px; color:var(--ink-2)">No notes yet.</p>`}
          </div>
          <div class="composer-bar" style="border-top:none; padding-top:0">
            <input id="cmIn" type="text" placeholder="Add a note…" />
            <button class="circle-btn circle-btn-solid" id="cmGo" type="button">${ICONS.up}</button>
          </div>
        </div>
      `;
      $('.js-cl', ov).addEventListener('click', () => ov.classList.add('hidden'));
      $('#cmGo', ov).addEventListener('click', () => {
        const v = $('#cmIn', ov).value.trim(); if (!v) return;
        p.comments.push({ author: 'You', text: v, time: 'now' });
        A.snap(); draw(); renderHome();
      });
    };
    draw(); ov.classList.remove('hidden');
  }

  function openSos() {
    A.sos();
    const ov = $('#sosOverlay');
    ov.classList.remove('overlay-center');
    const draw = () => {
      ov.innerHTML = `
        <div class="sheet">
          <div class="grab"></div>
          <div class="sheet-head"><h3>Safety</h3><button class="circle-btn js-cl" type="button">${ICONS.x}</button></div>
          <button class="sos-hold ${state.sosTriggered ? 'active' : ''}" id="sHold" type="button">
            <div class="sos-fill" id="sFill"></div>
            <span>${state.sosTriggered ? 'Alert preview active · Tap to reset' : 'Hold to preview SOS'}</span>
          </button>
          <div class="sos-row"><span>Live location share</span><button class="sw ${state.sosSharing ? 'on' : ''}" id="sSh" type="button"><i></i></button></div>
          <div class="sos-row"><span>Check-in timer</span><button class="sw ${state.sosTimer ? 'on' : ''}" id="sTm" type="button"><i></i></button></div>
          <div class="sos-row" style="border-bottom:none"><span>Emergency hotline</span><strong style="color:var(--sos)">112</strong></div>
        </div>
      `;
      $('.js-cl', ov).addEventListener('click', () => ov.classList.add('hidden'));
      $('#sSh', ov).addEventListener('click', () => { state.sosSharing = !state.sosSharing; A.tick(); draw(); });
      $('#sTm', ov).addEventListener('click', () => { state.sosTimer = !state.sosTimer; A.tick(); draw(); });
      const hb = $('#sHold', ov), fl = $('#sFill', ov);
      let raf = null, t0 = 0;
      const stop = () => { if (raf) cancelAnimationFrame(raf); raf = null; fl.style.width = '0%'; };
      hb.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (state.sosTriggered) { state.sosTriggered = false; draw(); return; }
        t0 = performance.now();
        const step = () => {
          const pct = Math.min(1, (performance.now() - t0) / 1000);
          fl.style.width = `${pct * 100}%`;
          if (pct >= 1) { state.sosTriggered = true; A.sos(); draw(); return; }
          raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      });
      hb.addEventListener('pointerup', stop);
      hb.addEventListener('pointerleave', stop);
    };
    draw(); ov.classList.remove('hidden');
  }

  /* ---------------- Navigation & Boot ---------------- */
  function switchTab(name) {
    state.tab = name;
    $('#dockIndicator').style.transform = `translateX(${order.indexOf(name) * 100}%)`;
    $$('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.nav === name));
    $$('.view').forEach((v) => v.classList.toggle('active', v.dataset.tab === name));
    $('#appScroll').scrollTop = 0;
    if (name === 'home') renderHome();
    if (name === 'explore') renderExplore();
    if (name === 'trips') renderTrips();
    if (name === 'chat') renderChat();
    if (name === 'profile') renderProfile();
  }

  function init() {
    const tick = () => {
      const n = new Date();
      $('#statusTime').textContent = `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`;
    };
    tick(); setInterval(tick, 30000);

    $$('.tab-btn').forEach((b) => b.addEventListener('click', () => { A.unlock(); A.tick(); switchTab(b.dataset.nav); }));
    $$('[data-jump]').forEach((b) => b.addEventListener('click', () => {
      A.unlock(); A.tick();
      const j = b.dataset.jump;
      if (j === 'drop') openDailyDrop();
      if (j === 'match') { state.exploreView = 'match'; switchTab('explore'); }
      if (j === 'checkin') openComposer();
      if (j === 'passport') switchTab('profile');
    }));

    $('#themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', state.theme);
      $('#iconSun').classList.toggle('hidden', state.theme === 'light');
      $('#iconMoon').classList.toggle('hidden', state.theme === 'dark');
      A.tick();
    });

    $('#soundToggleBtn').addEventListener('click', () => {
      const on = !A.isEnabled();
      A.setEnabled(on);
      $('#soundIconOn').classList.toggle('hidden', !on);
      $('#soundIconOff').classList.toggle('hidden', on);
      if (on) A.tick();
    });

    ['#dropOverlay', '#storyOverlay', '#matchOverlay', '#composerOverlay', '#commentsOverlay', '#sosOverlay'].forEach((id) => {
      $(id).addEventListener('click', (e) => { if (e.target.id === id.slice(1)) $(id).classList.add('hidden'); });
    });

    window.addEventListener('resize', sizeFx);
    sizeFx();
    syncBadge();
    switchTab('home');
  }

  init();
})();
