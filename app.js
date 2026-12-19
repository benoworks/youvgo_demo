/* =====================================================================
   YouVGo — "Known the Unknown" (Editorial Concept v2 Engine)
   Zero emoji chrome · Bespoke SVG icons · Tactile physical micro-interactions
   ===================================================================== */

(() => {
  const { YvData: D, YvAudio: A } = window;

  const ICONS = {
    plus: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    spark: `<svg class="ring-icon" viewBox="0 0 24 24" fill="none"><path d="M12 3.5l2.2 6.3 6.3 2.2-6.3 2.2-2.2 6.3-2.2-6.3-6.3-2.2 6.3-2.2L12 3.5Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/></svg>`,
    comment: `<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 11.8a7.4 7.4 0 1 1 3 6L4 19.3l1.2-3.3a7.2 7.2 0 0 1-.7-4.2Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/></svg>`,
    bookmark: `<svg viewBox="0 0 24 24" fill="none"><path d="M6.5 4.5h11v15l-5.5-3.6-5.5 3.6v-15Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/></svg>`,
    bookmarkFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 4.5h11v15l-5.5-3.6-5.5 3.6v-15Z"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    undo: `<svg viewBox="0 0 24 24" fill="none"><path d="M9 14L4 9l5-5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.7"/><path d="M15.4 8.6l-1.9 5-4.9 1.8 1.9-5 4.9-1.8Z" fill="currentColor"/></svg>`,
    back: `<svg viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    up: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><path d="M7 5.5v13l11-6.5-11-6.5Z"/></svg>`,
  };

  const state = {
    tab: 'home',
    mode: 'all',
    theme: 'dark',
    exploreView: 'radar',
    radarFilter: 'All',
    selectedZoneId: 'zone-pulicat',
    mysteryRevealed: false,
    xp: D.user.xp,
    level: D.user.level,
    streak: D.user.streak,
    zonesUnlocked: D.user.zonesUnlocked,
    matchIndex: 0,
    aiActivePrompt: null,
    sosSharing: false,
    sosTimer: false,
    sosTriggered: false,
    posts: D.posts.map((p) => ({ ...p, comments: [...p.comments] })),
    departures: [...D.departures],
    radarZones: D.radarZones.map((z) => ({ ...z })),
    stamps: D.stamps.map((s) => ({ ...s })),
    chats: D.chats.map((c) => ({ ...c, messages: [...c.messages] })),
    trip: {
      ...D.trip,
      poll: { ...D.trip.poll, options: D.trip.poll.options.map((o) => ({ ...o })) },
      expenses: D.trip.expenses.map((e) => ({ ...e })),
      itinerary: D.trip.itinerary.map((i) => ({ ...i })),
    },
  };

  const tabOrder = ['home', 'explore', 'trips', 'chat', 'profile'];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function currentRank() {
    let best = D.user.ranks[0];
    for (const r of D.user.ranks) if (state.xp >= r.minXp) best = r;
    return best;
  }

  function nextRank() {
    return D.user.ranks.find((r) => r.minXp > state.xp) || D.user.ranks[D.user.ranks.length - 1];
  }

  function xpPct() {
    const cur = currentRank();
    const nxt = nextRank();
    if (cur.level === nxt.level) return 100;
    return Math.min(100, Math.round(((state.xp - cur.minXp) / (nxt.minXp - cur.minXp)) * 100));
  }

  function logActivity(text) {
    const ul = $('#pulseLog');
    if (!ul) return;
    const li = document.createElement('li');
    li.textContent = text;
    ul.prepend(li);
    while (ul.children.length > 4) ul.removeChild(ul.lastElementChild);
  }

  /* ---------------- Quiet Dynamic Island Notification ---------------- */
  let islandTimer = null;
  function showIsland(text, dur = 1900) {
    const isl = $('#dynamicIsland');
    $('#islandText').textContent = text;
    isl.classList.add('expanded');
    clearTimeout(islandTimer);
    islandTimer = setTimeout(() => isl.classList.remove('expanded'), dur);
  }

  /* ---------------- Refined Warm Particle Engine ---------------- */
  const fxCanvas = $('#fxCanvas');
  const fxCtx = fxCanvas.getContext('2d');
  let particles = [];
  let fxLoop = false;

  const WARM_PALETTE = ['#28BFA9', '#D6B267', '#E09152', '#F5F0E8'];

  function sizeFx() {
    const r = $('#phoneScreen').getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = Math.max(1, Math.round(r.width * dpr));
    fxCanvas.height = Math.max(1, Math.round(r.height * dpr));
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function burstClient(cx, cy, count = 18, palette = WARM_PALETTE) {
    const sr = $('#phoneScreen').getBoundingClientRect();
    burstLocal(cx - sr.left, cy - sr.top, count, palette);
  }

  function burstLocal(x, y, count = 18, palette = WARM_PALETTE) {
    sizeFx();
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = 1.6 + Math.random() * 4.4;
      particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 1.1,
        g: 0.11 + Math.random() * 0.06,
        life: 1,
        decay: 0.02 + Math.random() * 0.022,
        size: 2.2 + Math.random() * 3.1,
        color: palette[i % palette.length],
      });
    }
    if (!fxLoop) { fxLoop = true; requestAnimationFrame(tickFx); }
  }

  function tickFx() {
    const sr = $('#phoneScreen').getBoundingClientRect();
    fxCtx.clearRect(0, 0, sr.width, sr.height);
    particles = particles.filter((p) => p.life > 0.02);
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= 0.98; p.life -= p.decay;
      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, p.life);
      fxCtx.fillStyle = p.color;
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
      fxCtx.fill();
      fxCtx.restore();
    }
    if (particles.length > 0) requestAnimationFrame(tickFx);
    else { fxLoop = false; fxCtx.clearRect(0, 0, sr.width, sr.height); }
  }

  function whisperXp(cx, cy, label) {
    const el = document.createElement('div');
    el.className = 'xp-whisper';
    el.textContent = label;
    el.style.left = `${cx}px`;
    el.style.top = `${cy}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 920);
  }

  function shakeScreen() {
    const sc = $('#phoneScreen');
    sc.classList.remove('shake');
    void sc.offsetWidth;
    sc.classList.add('shake');
  }

  /* ---------------- XP, Ranks & Stamps ---------------- */
  function awardXp(amount, reason, cx = null, cy = null) {
    const prev = currentRank();
    state.xp += amount;
    const next = currentRank();
    state.level = next.level;

    if (cx !== null && cy !== null) whisperXp(cx, cy, `+${amount} XP`);
    showIsland(`${reason} · +${amount} XP`);
    logActivity(`${reason} (+${amount} XP)`);
    syncTelemetry();

    if (next.level > prev.level) {
      setTimeout(() => {
        A.levelUp();
        const b = $('#levelupBanner');
        $('#levelupTitle').textContent = next.title;
        b.classList.remove('hidden');
        const sr = $('#phoneScreen').getBoundingClientRect();
        burstLocal(sr.width / 2, 130, 28, ['#D6B267', '#28BFA9', '#F5F0E8']);
        logActivity(`Rank advanced → ${next.title}`);
        setTimeout(() => b.classList.add('hidden'), 3200);
      }, 360);
    }
  }

  function unlockStamp(id) {
    const st = state.stamps.find((s) => s.id === id);
    if (!st || st.unlocked) return false;
    st.unlocked = true;
    logActivity(`Passport inked: ${st.title}`);
    syncTelemetry();
    return true;
  }

  function syncTelemetry() {
    const r = currentRank();
    const n = state.stamps.filter((s) => s.unlocked).length;
    $('#railXp').textContent = `Lv. ${r.level} — ${state.xp} XP`;
    $('#railXpFill').style.width = `${xpPct()}%`;
    $('#railStreak').textContent = `${String(state.streak).padStart(2, '0')} days`;
    $('#railStamps').textContent = `${n} of ${state.stamps.length}`;
    $('#railZones').textContent = `${state.zonesUnlocked} of ${D.user.totalZones}`;

    const unread = state.chats.reduce((a, c) => a + (c.unread || 0), 0);
    const badge = $('#chatBadge');
    badge.textContent = unread;
    badge.classList.toggle('hidden', unread <= 0);

    $$('.js-lvl-btn').forEach((el) => {
      el.innerHTML = `<i></i>Lv.${r.level}`;
    });
  }

  function triggerStampSlam(word, sub, caption = '+40 XP · Added to Passport') {
    const layer = $('#stampSlamLayer');
    $('#stampWord').textContent = word;
    $('#stampSub').textContent = sub;
    $('#stampXpTag').textContent = caption;
    layer.classList.remove('hidden');

    const slam = $('#rubberSlam');
    const pulse = $('.stamp-ring-pulse', layer);
    slam.style.animation = 'none';
    pulse.style.animation = 'none';
    void slam.offsetWidth;
    slam.style.animation = '';
    pulse.style.animation = '';

    A.stamp();
    shakeScreen();
    const sr = $('#phoneScreen').getBoundingClientRect();
    burstLocal(sr.width / 2, sr.height / 2, 26);
    setTimeout(() => layer.classList.add('hidden'), 1450);
  }

  /* ---------------- Shared Top Header ---------------- */
  function topHeaderHtml(titleHtml, showCompose = true) {
    const r = currentRank();
    return `
      <header class="app-top">
        <div class="top-brand">
          <div class="top-wordmark">${titleHtml}</div>
          <span class="top-city">MAA</span>
        </div>
        <div class="top-tools">
          <button class="lvl-chip js-lvl-btn" type="button" title="Open Passport"><i></i>Lv.${r.level}</button>
          <button class="sos-pill js-open-sos" type="button">SOS</button>
          ${showCompose ? `<button class="compose-fab js-open-composer" type="button" aria-label="New check-in">${ICONS.plus}</button>` : ''}
        </div>
      </header>
    `;
  }

  /* ---------------- VIEW 1: JOURNAL (HOME) ---------------- */
  function renderHome() {
    const root = $('#view-home');
    const posts = state.mode === 'all' ? state.posts : state.posts.filter((p) => p.mode === state.mode);

    root.innerHTML = `
      ${topHeaderHtml('You<em>V</em>Go', true)}

      <div class="eyebrow-row">
        <span class="live-tag">Departing soon</span>
        <span class="mono-kicker">${state.streak} day streak</span>
      </div>

      <div class="dep-strip">
        ${state.departures.map((d) => `
          <button class="dep-slip" type="button" data-dep="${d.id}"
                  style="background-image:url('${d.image}'), ${d.fallbackGrad}">
            <span class="slip-code">${d.live ? '<i class="slip-live-dot"></i>' : ''}${esc(d.code)}</span>
            <div>
              <div class="slip-title">${esc(d.label)}</div>
              <div class="slip-sub">${esc(d.slots)}</div>
            </div>
          </button>
        `).join('')}
      </div>

      <div class="mode-tabs" role="tablist">
        <button class="mode-tab ${state.mode === 'all' ? 'active' : ''}" data-mode="all" type="button">Everything</button>
        <button class="mode-tab ${state.mode === 'solo' ? 'active' : ''}" data-mode="solo" type="button">Solo</button>
        <button class="mode-tab ${state.mode === 'group' ? 'active' : ''}" data-mode="group" type="button">Group</button>
      </div>

      <!-- Daily Field Note — Archival Scratch Foil Reveal -->
      <article class="field-drop" id="mysteryCard">
        <div class="field-stage">
          <div class="field-photo" style="background-image:url('${D.mysterySpot.image}'), ${D.mysterySpot.fallbackGrad}"></div>
          <div class="field-copy">
            <span class="mono-kicker">Field Note № 047 · ${esc(D.mysterySpot.bestTime)}</span>
            <h3>${esc(D.mysterySpot.title)}</h3>
            <p>${esc(D.mysterySpot.coords)}</p>
          </div>
          <canvas class="scratch-canvas ${state.mysteryRevealed ? 'done' : ''}" id="scratchCanvas"></canvas>
        </div>
        <div class="field-bar">
          <span>${state.mysteryRevealed ? 'Unlocked and inked to your Passport.' : D.mysterySpot.hint}</span>
          ${state.mysteryRevealed
            ? `<button class="text-link-btn js-reset-mystery" type="button">Re-coat foil</button>`
            : `<button class="text-link-btn js-quick-reveal" type="button">Reveal +${D.mysterySpot.xp}</button>`}
        </div>
      </article>

      <!-- Full-Bleed Journal Cards -->
      ${posts.map(journalCardHtml).join('')}
    `;

    bindCommonTop(root);
    bindHome(root);
    if (!state.mysteryRevealed) initScratchFoil();
  }

  function journalCardHtml(p) {
    const modeColor = p.mode === 'group' ? 'var(--ochre)' : 'var(--jade)';
    const circ = 2 * Math.PI * 11.5;
    return `
      <article class="journal-card ${p.overhyped ? 'sealed' : ''}" data-post-id="${p.id}" style="--post-accent:${modeColor}">
        <div class="j-photo-wrap js-j-photo" data-post-id="${p.id}" style="background-image:url('${p.image}'), ${p.fallbackGrad}">
          <div class="j-top-meta">
            <span class="j-route-badge">${esc(p.route)} · ${esc(p.distance)}</span>
            <span class="j-mode-badge">${esc(p.mode)}</span>
          </div>
          <div class="photo-ink-stamp" id="pstamp-${p.id}">
            <span>YOUVGO SEAL</span>
            <strong>Stamped</strong>
            <span>${esc(p.distance)}</span>
          </div>
          <div class="j-bottom-meta">
            <div class="j-author-row">
              <div class="j-avatar" style="background:${p.avatarGrad}">
                ${esc(p.initials)}
                ${p.verified ? `<span class="j-v-tick">✓</span>` : ''}
              </div>
              <div>
                <div class="j-author-name">${esc(p.author)}</div>
                <div class="j-author-sub">${esc(p.rank)} · ${esc(p.timeAgo)}</div>
              </div>
            </div>
            <div class="j-coords">${esc(p.weather)}<br/>${esc(p.coords.split('·')[0].trim())}</div>
          </div>
        </div>

        <div class="j-body">
          <p class="j-caption">${esc(p.caption)}</p>
        </div>

        <div class="stub-perf"><i></i></div>

        <div class="j-footer">
          <button class="seal-btn js-seal-btn ${p.hyped ? 'active' : ''}" data-post-id="${p.id}" type="button">
            <span class="seal-ring">
              <svg class="ring-svg" viewBox="0 0 26 26">
                <circle cx="13" cy="13" r="11.5" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.16"/>
                <circle class="js-ring-prog" cx="13" cy="13" r="11.5" fill="none" stroke="var(--accent)" stroke-width="2"
                        stroke-dasharray="${circ}" stroke-dashoffset="${p.overhyped ? 0 : circ}" stroke-linecap="round"/>
              </svg>
              ${ICONS.spark}
            </span>
            <span class="seal-count js-seal-num">${p.hypes}</span>
            ${p.overhyped ? `<span class="seal-hint" style="color:var(--accent)">SEALED</span>` : `<span class="seal-hint">HOLD</span>`}
          </button>

          <div class="j-right-tools">
            <button class="quiet-act js-open-comments" data-post-id="${p.id}" type="button">
              ${ICONS.comment}<span>${p.comments.length}</span>
            </button>
            <button class="quiet-act js-save-post ${p.saved ? 'saved' : ''}" data-post-id="${p.id}" type="button">
              ${p.saved ? ICONS.bookmarkFill : ICONS.bookmark}<span>${p.stampCount}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function bindHome(root) {
    $$('.dep-slip', root).forEach((el) => {
      el.addEventListener('click', () => { A.snap(); openDeparture(el.dataset.dep); });
    });

    $$('[data-mode]', root).forEach((tab) => {
      tab.addEventListener('click', () => {
        const next = tab.dataset.mode;
        if (next === state.mode) return;
        state.mode = next;
        document.documentElement.setAttribute('data-mode', next === 'group' ? 'group' : 'solo');
        A.tick();
        logActivity(`Journal view: ${next}`);
        renderHome();
      });
    });

    $('.js-quick-reveal', root)?.addEventListener('click', () => finishMysteryReveal());
    $('.js-reset-mystery', root)?.addEventListener('click', () => { state.mysteryRevealed = false; renderHome(); });

    // Double-tap circular rubber stamp on photo
    $$('.js-j-photo', root).forEach((ph) => {
      let last = 0;
      ph.addEventListener('click', (e) => {
        const now = performance.now();
        if (now - last < 330) {
          const id = ph.dataset.postId;
          const post = state.posts.find((x) => x.id === id);
          if (!post) return;
          const st = $(`#pstamp-${id}`);
          st.classList.remove('slam'); void st.offsetWidth; st.classList.add('slam');
          A.stamp();
          burstClient(e.clientX, e.clientY, 18);
          if (!post.hyped) {
            post.hyped = true;
            post.hypes += 1;
            const b = $(`.js-seal-btn[data-post-id="${id}"]`, root);
            if (b) { b.classList.add('active'); $('.js-seal-num', b).textContent = post.hypes; }
            awardXp(10, 'Photo stamped', e.clientX, e.clientY - 14);
          } else {
            showIsland('Already stamped');
          }
        }
        last = now;
      });
    });

    // Tap OR Hold-to-Seal with silky SVG progress ring
    const circ = 2 * Math.PI * 11.5;
    $$('.js-seal-btn', root).forEach((btn) => {
      const id = btn.dataset.postId;
      const prog = $('.js-ring-prog', btn);
      let raf = null, t0 = 0, holding = false, lastTick = 0;

      const cancel = () => {
        if (raf) cancelAnimationFrame(raf);
        raf = null; holding = false;
        const p = state.posts.find((x) => x.id === id);
        prog.style.strokeDashoffset = p && p.overhyped ? '0' : String(circ);
      };

      const step = (cx, cy) => {
        const pct = Math.min(1, (performance.now() - t0) / 650);
        prog.style.strokeDashoffset = String(circ * (1 - pct));
        if (performance.now() - lastTick > 115) { A.chargeTick(pct); lastTick = performance.now(); }
        if (pct >= 1) {
          cancel();
          const post = state.posts.find((x) => x.id === id);
          if (post) {
            post.hyped = true;
            post.overhyped = true;
            post.hypes += 5;
            btn.classList.add('active');
            btn.closest('.journal-card').classList.add('sealed');
            $('.js-seal-num', btn).textContent = post.hypes;
            const h = $('.seal-hint', btn);
            if (h) { h.textContent = 'SEALED'; h.style.color = 'var(--accent)'; }
            prog.style.strokeDashoffset = '0';
            A.overhype();
            shakeScreen();
            burstClient(cx, cy, 26);
            awardXp(20, 'Golden seal applied', cx, cy - 16);
          }
          return;
        }
        if (holding) raf = requestAnimationFrame(() => step(cx, cy));
      };

      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault(); A.unlock();
        const post = state.posts.find((x) => x.id === id);
        if (!post || post.overhyped) return;
        holding = true; t0 = performance.now(); lastTick = 0;
        const cx = e.clientX, cy = e.clientY;
        raf = requestAnimationFrame(() => step(cx, cy));
      });

      const release = (e) => {
        if (!holding) return;
        const dt = performance.now() - t0;
        cancel();
        if (dt < 620) {
          const post = state.posts.find((x) => x.id === id);
          if (!post) return;
          post.hyped = !post.hyped;
          post.hypes += post.hyped ? 1 : -1;
          btn.classList.toggle('active', post.hyped);
          $('.js-seal-num', btn).textContent = post.hypes;
          if (post.hyped) {
            A.hype();
            burstClient(e.clientX, e.clientY, 12);
            awardXp(5, 'Route cheered', e.clientX, e.clientY - 12);
          } else {
            A.tick();
          }
        }
      };

      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointercancel', cancel);
      btn.addEventListener('pointerleave', cancel);
    });

    $$('.js-save-post', root).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const post = state.posts.find((x) => x.id === btn.dataset.postId);
        if (!post) return;
        post.saved = !post.saved;
        post.stampCount += post.saved ? 1 : -1;
        btn.classList.toggle('saved', post.saved);
        btn.innerHTML = `${post.saved ? ICONS.bookmarkFill : ICONS.bookmark}<span>${post.stampCount}</span>`;
        if (post.saved) {
          A.snap();
          burstClient(e.clientX, e.clientY, 10, ['#D6B267', '#E09152']);
          awardXp(5, 'Saved to archive', e.clientX, e.clientY - 12);
        } else A.tick();
      });
    });

    $$('.js-open-comments', root).forEach((btn) => {
      btn.addEventListener('click', () => { A.tick(); openComments(btn.dataset.postId); });
    });
  }

  /* ---------------- Textured Archival Scratch-Foil Canvas ---------------- */
  function initScratchFoil() {
    const canvas = $('#scratchCanvas');
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(300, Math.round(rect.width));
    const h = Math.max(170, Math.round(rect.height));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Brushed warm matte brass-slate foil (no sci-fi neon!)
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#2a2824');
    g.addColorStop(0.5, '#3b3730');
    g.addColorStop(1, '#23211d');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Fine topographic contour lines on the foil
    ctx.strokeStyle = 'rgba(214, 178, 103, 0.16)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.52, 42 + i * 28, 22 + i * 16, -0.18, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = '#f5f0e8';
    ctx.font = '400 26px "Instrument Serif", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Scratch to uncover today’s drop', w / 2, h / 2 + 2);
    ctx.fillStyle = '#d6b267';
    ctx.font = '500 9px "JetBrains Mono", monospace';
    ctx.fillText('FIELD NOTE 047  ·  NORTH OF CHENNAI', w / 2, h / 2 + 22);

    let down = false, strokes = 0;
    const rub = (cx, cy) => {
      const r = canvas.getBoundingClientRect();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(cx - r.left, cy - r.top, 25, 0, Math.PI * 2);
      ctx.fill();
      A.scratch();
      strokes += 1;
      if (strokes % 9 === 0) {
        const px = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let gone = 0, tot = 0;
        for (let i = 3; i < px.length; i += 160) { tot += 1; if (px[i] < 120) gone += 1; }
        if (tot > 0 && gone / tot > 0.34) finishMysteryReveal();
      }
    };

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault(); A.unlock(); down = true; canvas.setPointerCapture(e.pointerId); rub(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointermove', (e) => { if (down && !state.mysteryRevealed) rub(e.clientX, e.clientY); });
    canvas.addEventListener('pointerup', () => { down = false; });
    canvas.addEventListener('pointercancel', () => { down = false; });
  }

  function finishMysteryReveal() {
    if (state.mysteryRevealed) return;
    state.mysteryRevealed = true;
    $('#scratchCanvas')?.classList.add('done');
    const c = $('#mysteryCard');
    if (c) {
      const r = c.getBoundingClientRect();
      burstClient(r.left + r.width / 2, r.top + r.height / 2, 28);
    }
    A.reveal();
    const got = unlockStamp('st-mys');
    const z = state.radarZones.find((x) => x.id === 'zone-pulicat');
    if (z && !z.unlocked) { z.unlocked = true; state.zonesUnlocked += 1; }
    awardXp(D.mysterySpot.xp, got ? 'Field note & stamp unlocked' : 'Field note revealed');
    setTimeout(() => renderHome(), 460);
  }

  /* ---------------- VIEW 2: EXPLORE (Cartographic Atlas + Crew Match) ---------------- */
  function renderExplore() {
    const root = $('#view-explore');
    root.innerHTML = `
      ${topHeaderHtml('<em>Ex</em>plore', false)}
      <div class="mode-tabs">
        <button class="mode-tab ${state.exploreView === 'radar' ? 'active' : ''}" data-ex="radar" type="button">Coast Atlas</button>
        <button class="mode-tab ${state.exploreView === 'match' ? 'active' : ''}" data-ex="match" type="button">Crew Match</button>
      </div>
      <div id="exBody"></div>
    `;
    bindCommonTop(root);
    $$('[data-ex]', root).forEach((b) => {
      b.addEventListener('click', () => { state.exploreView = b.dataset.ex; A.tick(); renderExplore(); });
    });
    if (state.exploreView === 'radar') renderAtlas($('#exBody', root));
    else renderCrewDeck($('#exBody', root));
  }

  function renderAtlas(container) {
    const cats = ['All', 'Beaches', 'Road Trips', 'Cafes', 'Dawn Treks'];
    const zones = state.radarFilter === 'All' ? state.radarZones : state.radarZones.filter((z) => z.category === state.radarFilter);
    const active = state.radarZones.find((z) => z.id === state.selectedZoneId) || state.radarZones[0];

    container.innerHTML = `
      <div class="chip-scroll">
        ${cats.map((c) => `<button class="clean-chip ${state.radarFilter === c ? 'active' : ''}" data-cat="${c}" type="button">${c}</button>`).join('')}
      </div>

      <div class="atlas-card">
        <svg class="atlas-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <!-- Ocean tint -->
          <path d="M62 0 C59 20, 70 38, 67 56 C65 74, 70 88, 64 100 L100 100 L100 0 Z" fill="rgba(40,191,169,0.09)" />
          <!-- Topographic land contours -->
          <path d="M0 32 Q22 24 38 40 T58 76" fill="none" stroke="rgba(214,178,103,0.14)" stroke-width="0.4"/>
          <path d="M0 50 Q18 46 34 62 T54 96" fill="none" stroke="rgba(214,178,103,0.12)" stroke-width="0.4"/>
          <path d="M6 12 Q28 18 46 10 T60 32" fill="none" stroke="rgba(214,178,103,0.12)" stroke-width="0.4"/>
          <!-- Coastline crisp ink -->
          <path d="M62 0 C59 20, 70 38, 67 56 C65 74, 70 88, 64 100" fill="none" stroke="rgba(40,191,169,0.52)" stroke-width="0.65"/>
          <!-- Route arcs -->
          <path d="M63 44 Q68 53 68 62 T62 79" fill="none" stroke="rgba(224,145,82,0.65)" stroke-width="0.55" stroke-dasharray="1.8 1.5"/>
          <path d="M63 44 Q42 40 24 52" fill="none" stroke="rgba(214,178,103,0.4)" stroke-width="0.45" stroke-dasharray="1.4 1.6"/>
        </svg>

        <div class="atlas-overlay-meta">
          <span class="j-route-badge">Tamil Nadu · ${state.zonesUnlocked}/${D.user.totalZones} Mapped</span>
          <span class="j-route-badge">OSM · OpenFreeMap</span>
        </div>

        ${zones.map((z) => `
          <button class="atlas-pin ${z.unlocked ? '' : 'locked'} ${z.id === active.id ? 'selected' : ''}"
                  style="left:${z.x}%; top:${z.y}%" data-zone="${z.id}" type="button">
            <span class="pin-core"></span>
            <span class="pin-tag">${esc(z.short)}</span>
          </button>
        `).join('')}
      </div>

      <div class="zone-sheet-inline">
        <div>
          <h4>${esc(active.name)}</h4>
          <p>${esc(active.vibe)}</p>
          <span class="mono-kicker">${active.km} · ${active.travelers} nearby · ${active.unlocked ? 'Mapped' : 'Unexplored'}</span>
        </div>
        ${active.unlocked
          ? `<button class="pill-action js-z-check" type="button">Check in</button>`
          : `<button class="pill-action js-z-unlock" data-zone="${active.id}" type="button">Map +30 XP</button>`}
      </div>
    `;

    $$('[data-cat]', container).forEach((b) => {
      b.addEventListener('click', () => { state.radarFilter = b.dataset.cat; A.tick(); renderAtlas(container); });
    });
    $$('[data-zone]', container).forEach((b) => {
      b.addEventListener('click', (e) => {
        if (b.classList.contains('js-z-unlock')) {
          const z = state.radarZones.find((x) => x.id === b.dataset.zone);
          if (z && !z.unlocked) {
            z.unlocked = true; state.zonesUnlocked += 1;
            A.reveal(); burstClient(e.clientX, e.clientY, 20);
            awardXp(30, `Mapped ${z.short}`, e.clientX, e.clientY - 12);
            renderAtlas(container);
          }
          return;
        }
        state.selectedZoneId = b.dataset.zone; A.tick(); renderAtlas(container);
      });
    });
    $('.js-z-check', container)?.addEventListener('click', () => openComposer(active.name));
  }

  function renderCrewDeck(container) {
    const rem = D.matches.slice(state.matchIndex);
    if (rem.length === 0) {
      container.innerHTML = `
        <div class="deck-wrap">
          <div class="deck-empty">
            <div>
              <h3 style="margin:0; font-family:var(--font-serif); font-size:32px; font-weight:400;">All caught up.</h3>
              <p style="font-size:12px; color:var(--ink-2); margin:8px 0 18px;">New verified Chennai travellers arrive tomorrow at 07:00.</p>
              <button class="cta-solid js-replay-deck" type="button">Replay deck</button>
            </div>
          </div>
        </div>
      `;
      $('.js-replay-deck', container).addEventListener('click', () => { state.matchIndex = 0; A.snap(); renderCrewDeck(container); });
      return;
    }

    container.innerHTML = `
      <div class="deck-wrap">
        ${rem.slice(0, 2).reverse().map((m, idx, arr) => {
          const top = idx === arr.length - 1;
          return `
            <article class="crew-card ${top ? 'js-top-crew' : ''}"
                     style="transform:translateY(${top ? 0 : 12}px) scale(${top ? 1 : 0.95}); opacity:${top ? 1 : 0.6};">
              <div class="crew-photo" style="background-image:url('${m.image}'), ${m.fallbackGrad}"></div>
              <div class="swipe-seal swipe-seal-join">JOIN</div>
              <div class="swipe-seal swipe-seal-skip">SKIP</div>
              <div class="crew-top">
                <span class="compat-chip"><em>${m.compat}%</em> match</span>
                <span class="compat-chip">Verified · ${esc(m.rank)}</span>
              </div>
              <div class="crew-info">
                <h3>${esc(m.name)}, ${m.age}</h3>
                <div class="crew-route">${esc(m.route)}</div>
                <p class="crew-bio">${esc(m.bio)}</p>
                <div class="crew-tags">${m.mutual.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
      <div class="deck-actions">
        <button class="deck-circle deck-circle-sm js-deck-undo" type="button" aria-label="Rewind">${ICONS.undo}</button>
        <button class="deck-circle js-deck-skip" type="button" aria-label="Skip">${ICONS.x}</button>
        <button class="deck-circle deck-circle-main js-deck-join" type="button" aria-label="Join crew">${ICONS.compass}</button>
      </div>
    `;

    const card = $('.js-top-crew', container);
    if (card) attachSwipe(card, rem[0], container);
    $('.js-deck-skip', container).addEventListener('click', () => flingCard(card, -1, rem[0], container));
    $('.js-deck-join', container).addEventListener('click', () => flingCard(card, 1, rem[0], container));
    $('.js-deck-undo', container).addEventListener('click', () => {
      if (state.matchIndex > 0) { state.matchIndex -= 1; A.swipe(-1); showIsland('Rewound ticket'); renderCrewDeck(container); }
    });
  }

  function attachSwipe(card, m, container) {
    let drag = false, sx = 0, dx = 0;
    const jSeal = $('.swipe-seal-join', card);
    const sSeal = $('.swipe-seal-skip', card);

    card.addEventListener('pointerdown', (e) => {
      A.unlock(); drag = true; sx = e.clientX; card.classList.add('dragging'); card.setPointerCapture(e.pointerId);
    });
    card.addEventListener('pointermove', (e) => {
      if (!drag) return;
      dx = e.clientX - sx;
      card.style.transform = `translate(${dx}px, ${Math.abs(dx) * 0.05}px) rotate(${dx * 0.055}deg)`;
      const p = Math.min(1, Math.abs(dx) / 86);
      jSeal.style.opacity = dx > 14 ? p : 0;
      sSeal.style.opacity = dx < -14 ? p : 0;
    });
    const end = () => {
      if (!drag) return; drag = false; card.classList.remove('dragging');
      if (Math.abs(dx) > 84) flingCard(card, dx > 0 ? 1 : -1, m, container);
      else { card.style.transform = ''; jSeal.style.opacity = 0; sSeal.style.opacity = 0; }
      dx = 0;
    };
    card.addEventListener('pointerup', end);
    card.addEventListener('pointercancel', end);
  }

  function flingCard(card, dir, m, container) {
    if (!card) return;
    card.style.transition = 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease';
    card.style.transform = `translate(${dir * 420}px, 34px) rotate(${dir * 20}deg)`;
    card.style.opacity = '0';
    A.swipe(dir);
    setTimeout(() => {
      state.matchIndex += 1;
      if (dir > 0 && m.willMatch) openMatchModal(m);
      else if (dir > 0) awardXp(10, `Invite sent to ${m.name}`);
      renderCrewDeck(container);
    }, 250);
  }

  /* ---------------- VIEW 3: TRIPS (Flighty Pass & Concierge) ---------------- */
  function renderTrips() {
    const root = $('#view-trips');
    const t = state.trip;
    const total = Math.max(1, t.poll.totalVotes);
    const activeAi = t.aiPrompts.find((p) => p.id === state.aiActivePrompt);

    root.innerHTML = `
      ${topHeaderHtml('<em>Tr</em>ips', true)}

      <div class="flight-pass">
        <div class="eyebrow-row" style="margin:0">
          <span class="mono-kicker">${esc(t.dates)}</span>
          <span class="live-tag">T−${esc(t.countdown)}</span>
        </div>
        <div class="flight-codes">
          <div><div class="airport-code">MAA</div><div class="airport-sub">Chennai</div></div>
          <div class="flight-arc"><span>162 KM</span></div>
          <div style="text-align:right"><div class="airport-code">PND</div><div class="airport-sub">Pondicherry</div></div>
        </div>
        <div class="flight-meta-row">
          <div class="avatar-pile">
            ${t.crew.map((c) => `<div style="background:${c.color}">${c.initials}</div>`).join('')}
          </div>
          <span class="mono-kicker">${esc(t.budget)}</span>
        </div>
      </div>

      <section class="desk-section" style="border-top:none; padding-top:4px;">
        <div class="desk-head"><h4>${esc(t.poll.question)}</h4><span class="mono-kicker">${t.poll.totalVotes} votes</span></div>
        ${t.poll.options.map((o) => {
          const pct = Math.round((o.votes / total) * 100);
          return `
            <button class="poll-line ${t.poll.votedId === o.id ? 'voted' : ''}" data-poll="${o.id}" type="button">
              <div class="poll-fill" style="width:${t.poll.votedId ? pct : 0}%"></div>
              <span>${esc(o.label)}</span>
              <span class="poll-val">${t.poll.votedId ? pct + '%' : 'Vote'}</span>
            </button>
          `;
        }).join('')}
      </section>

      <section class="desk-section">
        <div class="desk-head"><h4>Split Ledger</h4><span class="mono-kicker">Balances only</span></div>
        ${t.expenses.map((ex) => `
          <div class="ledger-item">
            <div>
              <strong>${esc(ex.item)}</strong>
              <small>${ex.settled ? 'Settled with ' + ex.to : 'You owe ' + ex.youOwe + ' to ' + ex.to}</small>
            </div>
            ${ex.settled
              ? `<span class="settled-stamp">SETTLED</span>`
              : `<button class="text-link-btn js-settle" data-exp="${ex.id}" type="button">Mark settled</button>`}
          </div>
        `).join('')}
      </section>

      <section class="desk-section">
        <div class="desk-head"><h4>Travel Guide</h4><span class="mono-kicker">AI Concierge</span></div>
        <div class="chip-scroll" style="padding-bottom:0">
          ${t.aiPrompts.map((p) => `<button class="clean-chip ${state.aiActivePrompt === p.id ? 'active' : ''}" data-ai="${p.id}" type="button">${esc(p.label)}</button>`).join('')}
        </div>
        ${activeAi ? `
          <div class="guide-note">
            ${esc(activeAi.reply)}
            <div style="margin-top:10px;">
              <button class="text-link-btn js-ai-add" data-ai="${activeAi.id}" type="button">Add to itinerary</button>
            </div>
          </div>
        ` : ''}
      </section>

      <section class="desk-section">
        <div class="desk-head"><h4>Itinerary</h4><span class="mono-kicker">${t.itinerary.length} stops</span></div>
        ${t.itinerary.map((it) => `
          <div class="itin-item">
            <span class="itin-t">${esc(it.day)} · ${esc(it.time)}</span>
            <span>${esc(it.title)}</span>
          </div>
        `).join('')}
      </section>
    `;

    bindCommonTop(root);
    $$('[data-poll]', root).forEach((b) => {
      b.addEventListener('click', (e) => {
        const oid = b.dataset.poll;
        if (t.poll.votedId === oid) return;
        if (t.poll.votedId) {
          const prev = t.poll.options.find((x) => x.id === t.poll.votedId);
          if (prev) prev.votes = Math.max(0, prev.votes - 1);
          t.poll.totalVotes -= 1;
        }
        const opt = t.poll.options.find((x) => x.id === oid);
        if (opt) opt.votes += 1;
        t.poll.votedId = oid; t.poll.totalVotes += 1;
        A.hype(); burstClient(e.clientX, e.clientY, 14);
        unlockStamp('st-pol');
        awardXp(10, 'Vote recorded', e.clientX, e.clientY - 12);
        renderTrips();
      });
    });

    $$('.js-settle', root).forEach((b) => {
      b.addEventListener('click', (e) => {
        const ex = t.expenses.find((x) => x.id === b.dataset.exp);
        if (!ex || ex.settled) return;
        ex.settled = true;
        A.stamp(); burstClient(e.clientX, e.clientY, 14);
        awardXp(15, 'Ledger settled', e.clientX, e.clientY - 12);
        renderTrips();
      });
    });

    $$('[data-ai]', root).forEach((b) => {
      if (b.classList.contains('js-ai-add')) {
        b.addEventListener('click', (e) => {
          const p = t.aiPrompts.find((x) => x.id === b.dataset.ai);
          if (!p) return;
          if (!t.itinerary.some((i) => i.title === p.itineraryAdd.title)) {
            t.itinerary.push(p.itineraryAdd);
            A.snap(); burstClient(e.clientX, e.clientY, 12);
            awardXp(15, 'Added to itinerary', e.clientX, e.clientY - 12);
            renderTrips();
          } else showIsland('Already added');
        });
        return;
      }
      b.addEventListener('click', () => { state.aiActivePrompt = b.dataset.ai; A.tick(); renderTrips(); });
    });
  }

  /* ---------------- VIEW 4: CHAT ---------------- */
  function renderChat() {
    const root = $('#view-chat');
    root.innerHTML = `
      ${topHeaderHtml('<em>Ch</em>at', false)}
      <div class="eyebrow-row"><span class="mono-kicker">Crew &amp; Direct</span><span class="mono-kicker">${state.chats.length} threads</span></div>
      ${state.chats.map((c) => `
        <button class="thread-row" data-chat="${c.id}" type="button">
          <div class="j-avatar" style="width:42px; height:42px; background:${c.grad}; border:none;">${esc(c.initials)}</div>
          <div class="thread-body">
            <div class="thread-top"><strong>${esc(c.name)}</strong><span>${esc(c.time)}</span></div>
            <div class="thread-sub">${esc(c.sub)}</div>
          </div>
          ${c.unread > 0 ? `<span class="thread-badge">${c.unread}</span>` : ''}
        </button>
      `).join('')}
    `;
    bindCommonTop(root);
    $$('[data-chat]', root).forEach((b) => {
      b.addEventListener('click', () => { A.tick(); openChatThread(b.dataset.chat); });
    });
  }

  function openChatThread(id, autoMsg = null) {
    const chat = state.chats.find((c) => c.id === id);
    if (!chat) return;
    chat.unread = 0;
    syncTelemetry();

    const ov = $('#chatThreadOverlay');
    const drawMsgs = () => {
      $('.chat-msgs', ov).innerHTML = chat.messages.map((m) => {
        if (m.voice) return `
          <div class="msg msg-them">
            <span class="msg-who">${esc(m.sender || '')}</span>
            <div class="voice-note js-vn">
              ${ICONS.play}
              <div class="wave"><i style="height:5px"></i><i style="height:12px"></i><i style="height:8px"></i><i style="height:14px"></i><i style="height:7px"></i><i style="height:11px"></i></div>
              <span class="mono-kicker">${esc(m.dur)}</span>
            </div>
          </div>`;
        if (m.pin) return `<div class="msg msg-them"><span class="msg-who">${esc(m.sender || '')} · Shared Pin</span><strong>${esc(m.pin)}</strong></div>`;
        return `<div class="msg ${m.from === 'me' ? 'msg-me' : 'msg-them'}">${m.from === 'them' && m.sender ? `<span class="msg-who">${esc(m.sender)}</span>` : ''}${esc(m.text)}</div>`;
      }).join('');
      const box = $('.chat-msgs', ov);
      box.scrollTop = box.scrollHeight;
      $$('.js-vn', ov).forEach((v) => v.addEventListener('click', () => { v.classList.toggle('playing'); A.tick(); setTimeout(() => v.classList.remove('playing'), 2200); }));
    };

    ov.innerHTML = `
      <div class="chat-head">
        <button class="icon-close js-close-th" type="button">${ICONS.back}</button>
        <div class="j-avatar" style="width:34px; height:34px; background:${chat.grad}; border:none;">${esc(chat.initials)}</div>
        <div><strong style="font-size:13.5px">${esc(chat.name)}</strong><div class="mono-kicker">${chat.group ? '4 verified members' : 'Active now'}</div></div>
      </div>
      <div class="chat-msgs"></div>
      <div class="chat-input-bar">
        <input id="cInp" type="text" placeholder="Write a message…" />
        <button class="compose-fab" id="cSend" type="button" style="width:38px; height:38px;">${ICONS.up}</button>
      </div>
    `;
    ov.classList.remove('hidden');
    drawMsgs();

    const send = (text) => {
      const clean = text.trim(); if (!clean) return;
      chat.messages.push({ from: 'me', text: clean });
      chat.sub = `You: ${clean}`; chat.time = 'now';
      A.snap(); drawMsgs(); awardXp(5, 'Message sent');
      setTimeout(() => {
        const rep = chat.replies[Math.floor(Math.random() * chat.replies.length)] || 'See you out there.';
        chat.messages.push({ from: 'them', sender: chat.name.split(' ')[0], text: rep });
        chat.sub = rep; drawMsgs(); A.tick();
      }, 900);
    };

    $('.js-close-th', ov).addEventListener('click', () => { ov.classList.add('hidden'); renderChat(); });
    $('#cSend', ov).addEventListener('click', () => { const i = $('#cInp', ov); send(i.value); i.value = ''; });
    $('#cInp', ov).addEventListener('keydown', (e) => { if (e.key === 'Enter') { send(e.target.value); e.target.value = ''; } });
    if (autoMsg) send(autoMsg);
  }

  /* ---------------- VIEW 5: PASSPORT ---------------- */
  function renderProfile() {
    const root = $('#view-profile');
    const r = currentRank();
    const circ = 2 * Math.PI * 30;
    const off = circ * (1 - xpPct() / 100);
    const unlockedCount = state.stamps.filter((s) => s.unlocked).length;

    root.innerHTML = `
      ${topHeaderHtml('<em>Pass</em>port', false)}

      <div class="passport-cover" id="passportCard">
        <div class="passport-foil"></div>
        <div class="p-head">
          <span class="mono-kicker" style="color:rgba(245,240,232,0.58)">YouVGo · India Booklet</span>
          <span class="p-verified">DigiLocker Verified</span>
        </div>
        <div class="p-main">
          <div class="xp-arc-wrap">
            <svg viewBox="0 0 68 68">
              <circle cx="34" cy="34" r="30" fill="none" stroke="rgba(245,240,232,0.12)" stroke-width="3.2"/>
              <circle cx="34" cy="34" r="30" fill="none" stroke="#D6B267" stroke-width="3.2"
                      stroke-dasharray="${circ}" stroke-dashoffset="${off}" stroke-linecap="round"/>
            </svg>
            <div class="xp-arc-core">${esc(D.user.avatarInitials[0])}</div>
          </div>
          <div class="p-id">
            <h3>${esc(D.user.name)}</h3>
            <p>${esc(D.user.handle)} · ${esc(D.user.city)}</p>
            <span class="p-rank">Level ${r.level} · ${esc(r.title)}</span>
          </div>
        </div>
        <div class="p-stats">
          <div><strong>${state.xp}</strong><span>EXPLORER XP</span></div>
          <div><strong>${unlockedCount}/${state.stamps.length}</strong><span>INK STAMPS</span></div>
          <div><strong>${state.zonesUnlocked}/${D.user.totalZones}</strong><span>COAST ZONES</span></div>
        </div>
      </div>

      <div class="eyebrow-row">
        <span class="mono-kicker">Stamp Collection</span>
        <span class="mono-kicker">${unlockedCount} of ${state.stamps.length}</span>
      </div>

      <div class="ink-stamp-grid">
        ${state.stamps.map((s, i) => `
          <div class="ink-stamp ${i % 3 === 1 ? 'shape-rect' : ''} ${s.unlocked ? 'unlocked' : ''}"
               style="--st-c:${i % 2 === 0 ? 'var(--jade)' : 'var(--brass)'}; --st-rot:${(i % 3 - 1) * 4}deg">
            <span class="st-code">${s.unlocked ? esc(s.code) : 'OPEN'}</span>
            <strong>${esc(s.title.split(' ').slice(0, 2).join(' '))}</strong>
            <small>${esc(s.sub)}</small>
          </div>
        `).join('')}
      </div>
      <p class="mono-kicker" style="text-align:center; margin-top:16px; opacity:0.8">
        Verified identity, positive reviews &amp; stamps — no public safety scores.
      </p>
    `;

    bindCommonTop(root);
    const card = $('#passportCard', root);
    card.addEventListener('pointermove', (e) => {
      const cr = card.getBoundingClientRect();
      const px = (e.clientX - cr.left) / cr.width - 0.5;
      const py = (e.clientY - cr.top) / cr.height - 0.5;
      card.style.transform = `perspective(650px) rotateY(${px * 10}deg) rotateX(${-py * 8}deg)`;
      card.style.setProperty('--foil-x', `${px * 76}%`);
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; card.style.setProperty('--foil-x', '-20%'); });
  }

  /* ---------------- Overlays ---------------- */
  function openDeparture(depId) {
    const d = state.departures.find((x) => x.id === depId); if (!d) return;
    const ov = $('#storyOverlay');
    ov.innerHTML = `
      <div class="story-full" style="background-image:url('${d.image}'), ${d.fallbackGrad}">
        <div>
          <div class="story-bar"><i></i></div>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <strong style="font-size:14px">${esc(d.host)}</strong>
              <div class="mono-kicker" style="color:rgba(245,240,232,0.75)">${esc(d.code)} · ${esc(d.sub)}</div>
            </div>
            <button class="icon-close js-cl" type="button" style="color:#fff; border-color:rgba(255,255,255,0.28);">${ICONS.x}</button>
          </div>
        </div>
        <div>
          <h2 style="margin:0 0 8px; font-family:var(--font-serif); font-weight:400; font-size:36px; line-height:1;">${esc(d.label)}</h2>
          <p style="margin:0 0 18px; font-size:13px; line-height:1.5; color:rgba(245,240,232,0.88);">${esc(d.note)}</p>
          <button class="cta-solid js-req" type="button" style="background:#f5f0e8; color:#111110;">Request a seat (+15 XP)</button>
        </div>
      </div>
    `;
    ov.classList.remove('hidden');
    $('.js-cl', ov).addEventListener('click', () => ov.classList.add('hidden'));
    $('.js-req', ov).addEventListener('click', (e) => {
      A.hype(); burstClient(e.clientX, e.clientY, 20);
      awardXp(15, `Seat requested: ${d.code}`);
      ov.classList.add('hidden');
    });
  }

  function openMatchModal(m) {
    const ov = $('#matchOverlay');
    ov.classList.add('overlay-center');
    ov.innerHTML = `
      <div class="match-wrap">
        <span class="mono-kicker" style="color:var(--jade)">Boarding Match · ${m.compat}% aligned</span>
        <h2>Paths crossed.</h2>
        <div class="stub-pair">
          <div class="pass-stub pass-stub-l">
            <div class="stub-img" style="background:linear-gradient(135deg,#28BFA9,#D6B267)">${D.user.avatarInitials[0]}</div>
            <strong>You</strong>
            <small>MAA · VERIFIED</small>
          </div>
          <div class="pass-stub pass-stub-r">
            <div class="stub-img" style="background-image:url('${m.image}'), ${m.fallbackGrad}"></div>
            <strong>${esc(m.name)}</strong>
            <small>${esc(m.rank.toUpperCase())}</small>
          </div>
        </div>
        <span class="mono-kicker" style="color:rgba(245,240,232,0.6)">Start with a note</span>
        <div class="ice-stack">
          ${m.icebreakers.map((ic) => `<button class="ice-row" data-ice="${esc(ic)}" type="button">${esc(ic)}</button>`).join('')}
        </div>
        <button class="cta-ghost js-cl" type="button" style="color:rgba(245,240,232,0.8); border-color:rgba(245,240,232,0.2);">Continue exploring</button>
      </div>
    `;
    ov.classList.remove('hidden');
    A.match();
    const sr = $('#phoneScreen').getBoundingClientRect();
    burstLocal(sr.width / 2, sr.height * 0.42, 32);
    unlockStamp('st-mat');
    awardXp(75, `Matched with ${m.name}`);

    const chatId = `c-match-${m.id}`;
    if (!state.chats.some((c) => c.id === chatId)) {
      state.chats.unshift({
        id: chatId, name: m.name, sub: `Matched · ${m.route}`, time: 'now', unread: 1,
        initials: m.initials, grad: m.fallbackGrad, group: false,
        messages: [{ from: 'them', sender: m.name, text: `Hey — glad we matched for ${m.route}.` }],
        replies: ['That sounds ideal. Let’s pin a meetup time.', 'Count me in for this weekend.'],
      });
      syncTelemetry();
    }
    $('.js-cl', ov).addEventListener('click', () => ov.classList.add('hidden'));
    $$('[data-ice]', ov).forEach((b) => {
      b.addEventListener('click', () => { ov.classList.add('hidden'); switchTab('chat'); openChatThread(chatId, b.dataset.ice); });
    });
  }

  function openComposer(preset = 'Mahabalipuram Sunrise') {
    const ov = $('#composerOverlay');
    const spots = ['Mahabalipuram Sunrise', 'Besant Nagar Dusk', 'Pulicat Lagoon', 'Pondy White Town'];
    let spot = spots.includes(preset) ? preset : spots[0];
    let mode = 'solo';

    ov.classList.remove('overlay-center');
    ov.innerHTML = `
      <div class="sheet">
        <div class="sheet-grab"></div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <h3 style="margin:0; font-family:var(--font-serif); font-weight:400; font-size:28px;">Stamp a Check-In</h3>
          <button class="icon-close js-cl" type="button">${ICONS.x}</button>
        </div>
        <span class="mono-kicker">Location</span>
        <div class="chip-scroll" style="margin-top:7px;">
          ${spots.map((s) => `<button class="clean-chip ${s === spot ? 'active' : ''}" data-spot="${s}" type="button">${s}</button>`).join('')}
        </div>
        <span class="mono-kicker">Style</span>
        <div style="display:flex; gap:8px; margin:7px 0 14px;">
          <button class="clean-chip active" data-cm="solo" type="button" style="flex:1; padding:9px;">Solo</button>
          <button class="clean-chip" data-cm="group" type="button" style="flex:1; padding:9px;">Group</button>
        </div>
        <span class="mono-kicker">Field Note</span>
        <textarea class="compose-box" id="cNote" style="margin-top:7px;">First light over the sea before the road woke up. Pinning this pull-off for the next dawn crew.</textarea>
        <div style="margin-top:16px;"><button class="cta-solid" id="cSubmit" type="button">Post &amp; Stamp Passport (+40 XP)</button></div>
      </div>
    `;
    ov.classList.remove('hidden');
    $('.js-cl', ov).addEventListener('click', () => ov.classList.add('hidden'));
    $$('[data-spot]', ov).forEach((b) => b.addEventListener('click', () => {
      spot = b.dataset.spot; $$('[data-spot]', ov).forEach((x) => x.classList.toggle('active', x === b)); A.tick();
    }));
    $$('[data-cm]', ov).forEach((b) => b.addEventListener('click', () => {
      mode = b.dataset.cm; $$('[data-cm]', ov).forEach((x) => x.classList.toggle('active', x === b)); A.tick();
    }));
    $('#cSubmit', ov).addEventListener('click', () => {
      const note = $('#cNote', ov).value.trim() || 'Checked in live with YouVGo.';
      const tag = spot.split(' ')[0].toUpperCase().slice(0, 6);
      state.posts.unshift({
        id: 'p-' + Date.now(), mode, author: D.user.name, handle: D.user.handle,
        initials: D.user.avatarInitials, avatarGrad: 'linear-gradient(135deg,#28BFA9,#D6B267)',
        verified: true, rank: currentRank().title, route: `MAA → ${tag}`, distance: 'LIVE',
        coords: '12.97° N · 80.25° E', timeAgo: 'just now', weather: '28°C · Clear',
        caption: note, tags: ['#StampedLive'],
        image: spot.includes('Pondy') ? './assets/post_pondy.jpg' : spot.includes('Pulicat') ? './assets/mystery_pulicat.jpg' : spot.includes('Besant') ? './assets/post_cafe.jpg' : './assets/post_ecr.jpg',
        fallbackGrad: 'linear-gradient(135deg,#1b2421,#3a3026)',
        hypes: 1, hyped: true, overhyped: false, saved: false, stampCount: 1, comments: [],
      });
      ov.classList.add('hidden');
      const got = unlockStamp('st-chk');
      triggerStampSlam('Checked In', `${tag} · LIVE`, got ? '+40 XP · New stamp inked' : '+40 XP · Added to Journal');
      awardXp(40, `Stamped ${tag}`);
      state.mode = 'all';
      switchTab('home');
      $('#appScroll').scrollTop = 0;
    });
  }

  function openComments(postId) {
    const post = state.posts.find((p) => p.id === postId); if (!post) return;
    const ov = $('#commentsOverlay');
    ov.classList.remove('overlay-center');
    const draw = () => {
      ov.innerHTML = `
        <div class="sheet">
          <div class="sheet-grab"></div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <h3 style="margin:0; font-family:var(--font-serif); font-weight:400; font-size:26px;">Field Notes (${post.comments.length})</h3>
            <button class="icon-close js-cl" type="button">${ICONS.x}</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:14px;">
            ${post.comments.length === 0 ? `<p class="mono-kicker">No notes yet. Add the first route tip.</p>` : ''}
            ${post.comments.map((c) => `
              <div style="padding:10px 0; border-bottom:1px solid var(--hairline);">
                <strong style="font-size:12px">${esc(c.author)}</strong>
                <span class="mono-kicker" style="margin-left:6px">${esc(c.time)}</span>
                <div style="font-size:12.5px; margin-top:2px; color:var(--ink-2)">${esc(c.text)}</div>
              </div>`).join('')}
          </div>
          <div class="chat-input-bar" style="border-top:none; padding-top:0">
            <input id="cmIn" type="text" placeholder="Add a route note…" />
            <button class="compose-fab" id="cmGo" type="button" style="width:38px; height:38px;">${ICONS.up}</button>
          </div>
        </div>
      `;
      $('.js-cl', ov).addEventListener('click', () => ov.classList.add('hidden'));
      $('#cmGo', ov).addEventListener('click', () => {
        const val = $('#cmIn', ov).value.trim(); if (!val) return;
        post.comments.push({ author: 'You', text: val, time: 'now' });
        A.snap(); awardXp(5, 'Added field note'); draw(); renderHome();
      });
    };
    draw();
    ov.classList.remove('hidden');
  }

  /* ---------------- Calm Isolated SOS Utility ---------------- */
  function openSos() {
    A.sos();
    const ov = $('#sosOverlay');
    ov.classList.remove('overlay-center');
    const draw = () => {
      ov.innerHTML = `
        <div class="sheet sos-panel">
          <div class="sheet-grab" style="background:rgba(255,255,255,0.2)"></div>
          <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px;">
            <div>
              <span class="mono-kicker" style="color:#ff7b78">Safety Center · Always Available</span>
              <h3 style="margin:3px 0 0; font-family:var(--font-serif); font-weight:400; font-size:30px; color:#fff;">Emergency &amp; Live Share</h3>
            </div>
            <button class="icon-close js-cl" type="button" style="color:#fff; border-color:rgba(255,255,255,0.2);">${ICONS.x}</button>
          </div>
          <p style="font-size:12px; color:rgba(245,240,232,0.72); line-height:1.5; margin:0 0 16px;">
            Red is reserved strictly for safety. Zero gamification, zero XP, zero pop-ups. SOS stays accessible even during maintenance or offline mode.
          </p>
          <button class="sos-hold ${state.sosTriggered ? 'active' : ''}" id="sHold" type="button">
            <div class="sos-hold-bar" id="sBar"></div>
            <span>${state.sosTriggered ? 'SOS PREVIEW ACTIVE — TAP TO RESET' : 'HOLD 1.1s TO PREVIEW SOS ALERT'}</span>
          </button>
          <div style="margin-top:10px;">
            <div class="sos-line">
              <div><strong>Live Location Share</strong><div class="mono-kicker" style="color:rgba(245,240,232,0.52)">${state.sosSharing ? 'Active · 2 trusted contacts' : 'Opt-in · encrypted trail'}</div></div>
              <button class="sos-switch ${state.sosSharing ? 'on' : ''}" id="sShare" type="button"><i></i></button>
            </div>
            <div class="sos-line">
              <div><strong>Safety Check-in Timer</strong><div class="mono-kicker" style="color:rgba(245,240,232,0.52)">${state.sosTimer ? 'Alert at 21:30 if silent' : 'Off · recommended for solo rides'}</div></div>
              <button class="sos-switch ${state.sosTimer ? 'on' : ''}" id="sTimer" type="button"><i></i></button>
            </div>
            <div class="sos-line" style="border-bottom:none">
              <div><strong>National Emergency</strong><div class="mono-kicker" style="color:rgba(245,240,232,0.52)">Direct dial ready</div></div>
              <span class="mono-kicker" style="color:#ff7b78; font-size:13px;">112</span>
            </div>
          </div>
        </div>
      `;
      $('.js-cl', ov).addEventListener('click', () => ov.classList.add('hidden'));
      $('#sShare', ov).addEventListener('click', () => { state.sosSharing = !state.sosSharing; A.tick(); draw(); });
      $('#sTimer', ov).addEventListener('click', () => { state.sosTimer = !state.sosTimer; A.tick(); draw(); });
      const hb = $('#sHold', ov), bar = $('#sBar', ov);
      let raf = null, t0 = 0;
      const stop = () => { if (raf) cancelAnimationFrame(raf); raf = null; bar.style.width = '0%'; };
      hb.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (state.sosTriggered) { state.sosTriggered = false; draw(); return; }
        t0 = performance.now();
        const step = () => {
          const p = Math.min(1, (performance.now() - t0) / 1100);
          bar.style.width = `${p * 100}%`;
          if (p >= 1) { state.sosTriggered = true; A.sos(); logActivity('Safety SOS preview triggered'); draw(); return; }
          raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      });
      hb.addEventListener('pointerup', stop);
      hb.addEventListener('pointerleave', stop);
    };
    draw();
    ov.classList.remove('hidden');
  }

  /* ---------------- Navigation & Boot ---------------- */
  function bindCommonTop(root) {
    $('.js-lvl-btn', root)?.addEventListener('click', () => switchTab('profile'));
    $('.js-open-composer', root)?.addEventListener('click', () => { A.snap(); openComposer(); });
    $('.js-open-sos', root)?.addEventListener('click', () => openSos());
  }

  function switchTab(name) {
    state.tab = name;
    $('#dockIndicator').style.transform = `translateX(${tabOrder.indexOf(name) * 100}%)`;
    $$('.dock-btn').forEach((b) => b.classList.toggle('active', b.dataset.nav === name));
    $$('.tab-view').forEach((v) => v.classList.toggle('active', v.dataset.tab === name));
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

    $$('.dock-btn').forEach((b) => b.addEventListener('click', () => { A.unlock(); A.tick(); switchTab(b.dataset.nav); }));

    $('#themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', state.theme);
      $('#themeToggleLabel').textContent = state.theme === 'dark' ? 'Archival Linen' : 'Night Film';
      A.tick();
      logActivity(`Palette: ${state.theme === 'dark' ? 'Night Film' : 'Archival Linen'}`);
    });

    $('#soundToggleBtn').addEventListener('click', () => {
      const on = !A.isEnabled();
      A.setEnabled(on);
      $('#soundIconOn').classList.toggle('hidden', !on);
      $('#soundIconOff').classList.toggle('hidden', on);
      if (on) A.tick();
    });

    $$('.chapter-btn').forEach((b) => b.addEventListener('click', () => {
      A.unlock(); A.tick();
      const j = b.dataset.jump;
      if (j === 'mystery') {
        state.mysteryRevealed = false; switchTab('home');
        setTimeout(() => $('#mysteryCard')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
      } else if (j === 'match') { state.exploreView = 'match'; switchTab('explore'); }
      else if (j === 'checkin') openComposer();
      else if (j === 'radar') { state.exploreView = 'radar'; switchTab('explore'); }
      else if (j === 'trips') switchTab('trips');
      else if (j === 'passport') switchTab('profile');
      else if (j === 'sos') openSos();
    }));

    ['#composerOverlay', '#commentsOverlay', '#sosOverlay', '#storyOverlay', '#matchOverlay'].forEach((id) => {
      $(id).addEventListener('click', (e) => { if (e.target.id === id.slice(1)) $(id).classList.add('hidden'); });
    });

    window.addEventListener('resize', sizeFx);
    sizeFx();
    syncTelemetry();
    switchTab('home');
  }

  init();
})();
