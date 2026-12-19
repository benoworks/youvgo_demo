/* =====================================================================
   YouVGo — "Known the Unknown" Interactive Client Demo Engine
   Features:
   - XP / Level / Streak / Stamp Book live state
   - Web Audio micro-sounds + Canvas particle bursts + Screen shake
   - Dynamic Island non-blocking reward notifications
   - Home: Departure rail, Solo/Group mode theme flip, HTML5 canvas scratch-off
     "Unknown Spot" mystery card, Boarding-Pass tickets with Tap + Hold-to-Charge
     Hype button & Double-tap ink stamp on photos
   - Explore: Fog-of-war interactive Chennai radar map + Spring-physics Crew Match
     swipe deck with Boarding Match ticket-tear reveal
   - Trips: Live surging squad poll, Expense settle-up stamp, AI Copilot itinerary snap
   - Chat: Live crew threads, playable voice-note waveform, instant replies
   - Profile: 3D tilt holographic DigiLocker Verified card, live XP ring, Stamp book
   - Composer: Drop check-in with oversized ink Stamp Slam + new live ticket post
   - SOS: Dedicated calm pure-red safety sheet (zero gamification)
   ===================================================================== */

(() => {
  const { YvData: D, YvAudio: A } = window;

  const state = {
    tab: 'home',
    mode: 'all', // all | solo | group
    theme: 'dark',
    exploreView: 'radar', // radar | match
    radarFilter: 'All',
    selectedZoneId: 'zone-pulicat',
    mysteryRevealed: false,
    mysteryProgress: 0,
    xp: D.user.xp,
    level: D.user.level,
    streak: D.user.streak,
    zonesUnlocked: D.user.zonesUnlocked,
    matchIndex: 0,
    matchHistory: [],
    activeChatId: null,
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
      poll: {
        ...D.trip.poll,
        options: D.trip.poll.options.map((o) => ({ ...o })),
      },
      expenses: D.trip.expenses.map((e) => ({ ...e })),
      itinerary: D.trip.itinerary.map((i) => ({ ...i })),
    },
  };

  const tabOrder = ['home', 'explore', 'trips', 'chat', 'profile'];
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------------- Utilities ---------------- */
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function currentRank() {
    let best = D.user.ranks[0];
    for (const r of D.user.ranks) {
      if (state.xp >= r.minXp) best = r;
    }
    return best;
  }

  function nextRank() {
    return D.user.ranks.find((r) => r.minXp > state.xp) || D.user.ranks[D.user.ranks.length - 1];
  }

  function xpProgressPct() {
    const cur = currentRank();
    const nxt = nextRank();
    if (cur.level === nxt.level) return 100;
    return Math.min(100, Math.round(((state.xp - cur.minXp) / (nxt.minXp - cur.minXp)) * 100));
  }

  function logPulse(text) {
    const ul = $('#pulseLog');
    if (!ul) return;
    const li = document.createElement('li');
    li.className = 'pulse-item';
    li.innerHTML = `<span>✦</span>${escapeHtml(text)}`;
    ul.prepend(li);
    while (ul.children.length > 5) ul.removeChild(ul.lastElementChild);
  }

  /* ---------------- Dynamic Island Toast ---------------- */
  let islandTimer = null;
  function showIsland(text, icon = '✦', dur = 1900) {
    const island = $('#dynamicIsland');
    $('#islandIcon').textContent = icon;
    $('#islandText').textContent = text;
    island.classList.add('expanded');
    clearTimeout(islandTimer);
    islandTimer = setTimeout(() => island.classList.remove('expanded'), dur);
  }

  /* ---------------- Particle FX Canvas ---------------- */
  const fxCanvas = $('#fxCanvas');
  const fxCtx = fxCanvas.getContext('2d');
  let particles = [];
  let fxRunning = false;

  function sizeFx() {
    const screen = $('#phoneScreen');
    const r = screen.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = Math.max(1, Math.round(r.width * dpr));
    fxCanvas.height = Math.max(1, Math.round(r.height * dpr));
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function burstAtClient(cx, cy, count = 22, colors = ['#00F0C8', '#FFB020', '#A78BFA', '#38BDF8']) {
    const sr = $('#phoneScreen').getBoundingClientRect();
    burstLocal(cx - sr.left, cy - sr.top, count, colors);
  }

  function burstLocal(x, y, count = 22, colors = ['#00F0C8', '#FFB020', '#A78BFA', '#38BDF8']) {
    sizeFx();
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const spd = 2.2 + Math.random() * 5.2;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.4,
        g: 0.14 + Math.random() * 0.08,
        life: 1,
        decay: 0.018 + Math.random() * 0.02,
        size: 3 + Math.random() * 4.2,
        color: colors[i % colors.length],
        shape: i % 3 === 0 ? 'rect' : 'circle',
        rot: Math.random() * Math.PI,
      });
    }
    if (!fxRunning) {
      fxRunning = true;
      requestAnimationFrame(tickFx);
    }
  }

  function tickFx() {
    const sr = $('#phoneScreen').getBoundingClientRect();
    fxCtx.clearRect(0, 0, sr.width, sr.height);
    particles = particles.filter((p) => p.life > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.g;
      p.vx *= 0.985;
      p.life -= p.decay;
      p.rot += 0.12;
      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, p.life);
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.rot);
      fxCtx.fillStyle = p.color;
      if (p.shape === 'rect') {
        fxCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      } else {
        fxCtx.beginPath();
        fxCtx.arc(0, 0, p.size * 0.52, 0, Math.PI * 2);
        fxCtx.fill();
      }
      fxCtx.restore();
    }
    if (particles.length > 0) {
      requestAnimationFrame(tickFx);
    } else {
      fxRunning = false;
      fxCtx.clearRect(0, 0, sr.width, sr.height);
    }
  }

  function floatXp(cx, cy, label) {
    const el = document.createElement('div');
    el.className = 'xp-floater';
    el.textContent = label;
    el.style.left = `${cx}px`;
    el.style.top = `${cy}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 950);
  }

  function shakeScreen() {
    const sc = $('#phoneScreen');
    sc.classList.remove('shake');
    void sc.offsetWidth;
    sc.classList.add('shake');
  }

  /* ---------------- XP, Ranks & Stamps ---------------- */
  function awardXp(amount, reason, clientX = null, clientY = null) {
    const prevRank = currentRank();
    state.xp += amount;
    const newRank = currentRank();
    state.level = newRank.level;

    if (clientX !== null && clientY !== null) {
      floatXp(clientX, clientY, `+${amount} XP`);
    }
    showIsland(`+${amount} XP · ${reason}`, '✦', 1800);
    logPulse(`${reason} (+${amount} XP)`);
    syncTelemetry();

    if (newRank.level > prevRank.level) {
      setTimeout(() => {
        A.levelUp();
        const banner = $('#levelupBanner');
        $('#levelupTitle').textContent = `LVL ${newRank.level} · ${newRank.title.toUpperCase()}`;
        banner.classList.remove('hidden');
        const sr = $('#phoneScreen').getBoundingClientRect();
        burstLocal(sr.width / 2, 130, 38, ['#FFB020', '#00F0C8', '#A78BFA', '#38BDF8']);
        logPulse(`RANK UP → LVL ${newRank.level} ${newRank.title}!`);
        setTimeout(() => banner.classList.add('hidden'), 3200);
      }, 360);
    }
  }

  function unlockStamp(id) {
    const st = state.stamps.find((s) => s.id === id);
    if (!st || st.unlocked) return false;
    st.unlocked = true;
    logPulse(`Passport Stamp unlocked: ${st.title}`);
    syncTelemetry();
    return true;
  }

  function syncTelemetry() {
    const r = currentRank();
    const pct = xpProgressPct();
    const unlockedCount = state.stamps.filter((s) => s.unlocked).length;
    $('#railXp').textContent = `LVL ${r.level} · ${state.xp} XP`;
    $('#railXpFill').style.width = `${pct}%`;
    $('#railStreak').textContent = `${state.streak} DAYS 🔥`;
    $('#railStamps').textContent = `${unlockedCount} / ${state.stamps.length}`;
    $('#railZones').textContent = `${state.zonesUnlocked} / ${D.user.totalZones}`;

    const unread = state.chats.reduce((acc, c) => acc + (c.unread || 0), 0);
    const badge = $('#chatBadge');
    badge.textContent = unread;
    badge.classList.toggle('hidden', unread <= 0);

    $$('.js-xp-pill').forEach((el) => {
      el.innerHTML = `<span class="xp-dot">◆</span>L${r.level} · ${state.xp}`;
    });
  }

  function triggerStampSlam(word, sub, xpLabel = '+40 XP · STAMP UNLOCKED') {
    const layer = $('#stampSlamLayer');
    $('#stampWord').textContent = word;
    $('#stampSub').textContent = sub;
    $('#stampXpTag').textContent = xpLabel;
    layer.classList.remove('hidden');
    // Restart animations
    const ink = $('#stampInk');
    const sw = $('.stamp-shockwave', layer);
    ink.style.animation = 'none';
    sw.style.animation = 'none';
    void ink.offsetWidth;
    ink.style.animation = '';
    sw.style.animation = '';

    A.stamp();
    shakeScreen();
    const sr = $('#phoneScreen').getBoundingClientRect();
    burstLocal(sr.width / 2, sr.height / 2, 34);
    setTimeout(() => layer.classList.add('hidden'), 1450);
  }

  /* ---------------- Reusable Header ---------------- */
  function appHeaderHtml(title = 'YouVGo', showCreate = true) {
    const r = currentRank();
    return `
      <header class="app-header">
        <div class="brand-lockup">
          <div class="brand-word">${title}<span class="brand-dot">.</span></div>
        </div>
        <div class="header-actions">
          <button class="pill-xp js-xp-pill" type="button" data-go="profile" title="Open Passport">
            <span class="xp-dot">◆</span>L${r.level} · ${state.xp}
          </button>
          <button class="icon-btn icon-btn-sos js-open-sos" type="button" aria-label="Safety and SOS">SOS</button>
          ${showCreate ? `
          <button class="icon-btn icon-btn-create js-open-composer" type="button" aria-label="Drop check-in">
            <svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
          </button>` : ''}
        </div>
      </header>
    `;
  }

  /* ---------------- TAB 1: HOME ---------------- */
  function renderHome() {
    const root = $('#view-home');
    const modeIdx = state.mode === 'all' ? 0 : state.mode === 'solo' ? 1 : 2;
    const filteredPosts = state.mode === 'all'
      ? state.posts
      : state.posts.filter((p) => p.mode === state.mode);

    root.innerHTML = `
      ${appHeaderHtml('YouVGo', true)}

      <div class="sec-head">
        <div class="sec-head-live"><span class="live-blink"></span> WHO’S GOING NOW</div>
        <span class="mono-label">${state.streak}D STREAK 🔥</span>
      </div>

      <div class="dep-rail">
        ${state.departures.map((d) => `
          <button class="dep-chip" type="button" data-dep="${d.id}" style="--chip-color:${d.avatarColor}">
            <div class="dep-top">
              <span class="dep-code">${escapeHtml(d.code)}</span>
              <span class="dep-slots">${escapeHtml(d.slots)}</span>
            </div>
            <div class="dep-label">${escapeHtml(d.label)}</div>
            <div class="dep-sub">${escapeHtml(d.sub)}</div>
          </button>
        `).join('')}
      </div>

      <div class="mode-switch" role="tablist" aria-label="Feed mode">
        <div class="mode-pill" style="transform: translateX(${modeIdx * 100}%)"></div>
        <button class="mode-btn ${state.mode === 'all' ? 'active' : ''}" data-mode-pick="all" type="button">ALL FEED</button>
        <button class="mode-btn ${state.mode === 'solo' ? 'active' : ''}" data-mode-pick="solo" type="button">SOLO</button>
        <button class="mode-btn ${state.mode === 'group' ? 'active' : ''}" data-mode-pick="group" type="button">GROUP</button>
      </div>

      <!-- Daily Unknown Spot Mystery Scratch Card -->
      <article class="mystery-card" id="mysteryCard">
        <div class="mystery-head">
          <span class="mystery-badge">✦ ${state.mysteryRevealed ? 'SPOT UNLOCKED' : 'DAILY UNKNOWN DROP'}</span>
          <span class="mono-label">${D.mysterySpot.code} · +${D.mysterySpot.xp} XP</span>
        </div>
        <div class="mystery-stage">
          <div class="mystery-bg" style="background-image:url('${D.mysterySpot.image}'), ${D.mysterySpot.fallbackGrad}"></div>
          <div class="mystery-revealed-info">
            <h3>${escapeHtml(D.mysterySpot.title)}</h3>
            <p>${escapeHtml(D.mysterySpot.coords)} · ${escapeHtml(D.mysterySpot.bestTime)}</p>
          </div>
          <canvas class="scratch-canvas ${state.mysteryRevealed ? 'done' : ''}" id="scratchCanvas"></canvas>
        </div>
        <div class="mystery-foot">
          <span>${state.mysteryRevealed ? 'Stamped to your Passport!' : D.mysterySpot.hint}</span>
          ${state.mysteryRevealed
            ? `<button class="mini-action-btn js-reset-mystery" type="button">Re-coat</button>`
            : `<button class="mini-action-btn js-quick-reveal" type="button">Quick Reveal</button>`}
        </div>
      </article>

      <!-- Boarding-Pass Ticket Posts -->
      <div class="feed-list">
        ${filteredPosts.map(ticketCardHtml).join('')}
      </div>
    `;

    bindCommonHeader(root);
    bindHomeEvents(root);
    if (!state.mysteryRevealed) initScratchCanvas();
  }

  function ticketCardHtml(p) {
    const modeColor = p.mode === 'group' ? 'var(--accent-group)' : 'var(--accent-solo)';
    return `
      <article class="ticket-card ${p.overhyped ? 'overhyped' : ''}" data-post-id="${p.id}" style="--mode-accent:${modeColor}">
        <div class="ticket-top">
          <div class="ticket-author">
            <div class="avatar-hex" style="background:${p.avatarGrad}">
              ${escapeHtml(p.initials)}
              ${p.verified ? `<span class="verified-pip" title="DigiLocker Verified">✓</span>` : ''}
            </div>
            <div>
              <div class="author-name">${escapeHtml(p.author)}</div>
              <div class="author-sub">${escapeHtml(p.rank)} · ${escapeHtml(p.timeAgo)}</div>
            </div>
          </div>
          <div class="route-tag">${escapeHtml(p.route)}</div>
        </div>

        <div class="ticket-media js-ticket-media" data-post-id="${p.id}" style="background-image:url('${p.image}'), ${p.fallbackGrad}">
          <div class="media-top-pills">
            <span class="glass-pill glass-pill-mode">${escapeHtml(p.slotTag)}</span>
            <span class="glass-pill">${escapeHtml(p.distance)}</span>
          </div>
          <div class="photo-stamp" id="pstamp-${p.id}">VIBE CHECKED ✦</div>
          <div class="media-bottom-meta">
            <div>
              <div class="media-coords">${escapeHtml(p.coords)}</div>
              <div class="media-coords">${escapeHtml(p.weather)}</div>
            </div>
            <span class="media-double-hint">2× tap stamp</span>
          </div>
        </div>

        <div class="ticket-caption">${escapeHtml(p.caption)}</div>
        <div class="ticket-tags">
          ${p.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
        </div>

        <div class="ticket-perf"><div class="ticket-perf-line"></div></div>

        <div class="ticket-actions">
          <button class="hype-btn js-hype-btn ${p.hyped ? 'hyped' : ''} ${p.overhyped ? 'overhyped' : ''}" data-post-id="${p.id}" type="button">
            <span class="hype-charge-fill"></span>
            <span class="hype-txt">⚡ ${p.overhyped ? 'MAX' : 'HYPE'} ${p.hypes}</span>
            ${p.overhyped ? '' : `<span class="hype-label-hint">HOLD</span>`}
          </button>
          <div class="ticket-right-actions">
            <button class="act-pill js-comments-btn" data-post-id="${p.id}" type="button">
              💬 ${p.comments.length}
            </button>
            <button class="act-pill js-save-btn ${p.saved ? 'saved' : ''}" data-post-id="${p.id}" type="button">
              ${p.saved ? '★' : '☆'} ${p.stampCount}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function bindHomeEvents(root) {
    // Departure chips -> live story overlay
    $$('.dep-chip', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        A.snap();
        openDepartureStory(btn.dataset.dep);
      });
    });

    // Mode switch (SOLO / GROUP / ALL)
    $$('[data-mode-pick]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.modePick;
        if (next === state.mode) return;
        state.mode = next;
        document.documentElement.setAttribute('data-mode', next === 'group' ? 'group' : 'solo');
        A.snap();
        logPulse(`Mode switched → ${next.toUpperCase()} (${next === 'group' ? 'Solar Amber' : 'Electric Teal'})`);
        renderHome();
      });
    });

    // Quick reveal mystery spot
    const qRev = $('.js-quick-reveal', root);
    if (qRev) qRev.addEventListener('click', () => completeMysteryReveal());
    const rRev = $('.js-reset-mystery', root);
    if (rRev) rRev.addEventListener('click', () => {
      state.mysteryRevealed = false;
      renderHome();
    });

    // Double-tap stamp on ticket photo
    $$('.js-ticket-media', root).forEach((media) => {
      let lastTap = 0;
      media.addEventListener('click', (e) => {
        const now = performance.now();
        if (now - lastTap < 330) {
          const id = media.dataset.postId;
          const post = state.posts.find((p) => p.id === id);
          if (!post) return;
          const stEl = $(`#pstamp-${id}`);
          stEl.classList.remove('slam');
          void stEl.offsetWidth;
          stEl.classList.add('slam');
          A.stamp();
          burstAtClient(e.clientX, e.clientY, 24);
          if (!post.hyped) {
            post.hyped = true;
            post.hypes += 1;
            awardXp(10, 'Stamped photo!', e.clientX, e.clientY - 12);
            const btn = $(`.js-hype-btn[data-post-id="${id}"]`, root);
            if (btn) {
              btn.classList.add('hyped');
              $('.hype-txt', btn).textContent = `⚡ HYPE ${post.hypes}`;
            }
          } else {
            showIsland('Vibe Stamped!', '✦', 1200);
          }
        }
        lastTap = now;
      });
    });

    // Tap OR Hold-to-Charge Hype button!
    $$('.js-hype-btn', root).forEach((btn) => {
      const id = btn.dataset.postId;
      let holdTimer = null;
      let startTime = 0;
      let charging = false;
      let lastTick = 0;
      const fill = $('.hype-charge-fill', btn);

      const cancelHold = () => {
        if (holdTimer) cancelAnimationFrame(holdTimer);
        holdTimer = null;
        charging = false;
        fill.style.width = '0%';
      };

      const stepCharge = (clientX, clientY) => {
        const pct = Math.min(1, (performance.now() - startTime) / 680);
        fill.style.width = `${pct * 100}%`;
        if (performance.now() - lastTick > 110) {
          A.chargeTick(pct);
          lastTick = performance.now();
        }
        if (pct >= 1) {
          cancelHold();
          const post = state.posts.find((p) => p.id === id);
          if (post) {
            post.hyped = true;
            post.overhyped = true;
            post.hypes += 5;
            btn.classList.add('hyped', 'overhyped');
            btn.closest('.ticket-card').classList.add('overhyped');
            $('.hype-txt', btn).textContent = `⚡ MAX ${post.hypes}`;
            const hint = $('.hype-label-hint', btn);
            if (hint) hint.remove();
            A.overhype();
            shakeScreen();
            burstAtClient(clientX, clientY, 34, ['#00F0C8', '#FFB020', '#ffffff', '#A78BFA']);
            awardXp(20, 'OVERHYPED!', clientX, clientY - 18);
          }
          return;
        }
        if (charging) {
          holdTimer = requestAnimationFrame(() => stepCharge(clientX, clientY));
        }
      };

      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        A.unlock();
        const post = state.posts.find((p) => p.id === id);
        if (!post || post.overhyped) return;
        charging = true;
        startTime = performance.now();
        lastTick = 0;
        const cx = e.clientX;
        const cy = e.clientY;
        holdTimer = requestAnimationFrame(() => stepCharge(cx, cy));
      });

      const finish = (e) => {
        if (!charging) return;
        const elapsed = performance.now() - startTime;
        cancelHold();
        if (elapsed < 650) {
          const post = state.posts.find((p) => p.id === id);
          if (!post) return;
          post.hyped = !post.hyped;
          post.hypes += post.hyped ? 1 : -1;
          btn.classList.toggle('hyped', post.hyped);
          $('.hype-txt', btn).textContent = `⚡ HYPE ${post.hypes}`;
          if (post.hyped) {
            A.hype();
            burstAtClient(e.clientX, e.clientY, 16);
            awardXp(5, 'Hyped route', e.clientX, e.clientY - 14);
          } else {
            A.tick();
          }
        }
      };

      btn.addEventListener('pointerup', finish);
      btn.addEventListener('pointercancel', cancelHold);
      btn.addEventListener('pointerleave', cancelHold);
    });

    // Save to Passport
    $$('.js-save-btn', root).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const post = state.posts.find((p) => p.id === btn.dataset.postId);
        if (!post) return;
        post.saved = !post.saved;
        post.stampCount += post.saved ? 1 : -1;
        btn.classList.toggle('saved', post.saved);
        btn.innerHTML = `${post.saved ? '★' : '☆'} ${post.stampCount}`;
        if (post.saved) {
          A.snap();
          burstAtClient(e.clientX, e.clientY, 12, ['#FFB020', '#fff']);
          awardXp(5, 'Saved to Passport', e.clientX, e.clientY - 12);
        } else {
          A.tick();
        }
      });
    });

    // Comments sheet
    $$('.js-comments-btn', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        A.tick();
        openComments(btn.dataset.postId);
      });
    });
  }

  /* ---------------- Canvas Scratch-Off Mystery Card ---------------- */
  function initScratchCanvas() {
    const canvas = $('#scratchCanvas');
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(280, Math.round(rect.width));
    const h = Math.max(150, Math.round(rect.height));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Metallic radar-foil coating
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#1e2740');
    grad.addColorStop(0.45, '#303b5c');
    grad.addColorStop(0.55, '#4b5578');
    grad.addColorStop(1, '#1a2034');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle radar arcs on foil
    ctx.strokeStyle = 'rgba(0, 240, 200, 0.22)';
    ctx.lineWidth = 1;
    for (let r = 26; r < 160; r += 26) {
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = '#e5e9f5';
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH TO REVEAL', w / 2, h / 2 - 4);
    ctx.fillStyle = '#00f0c8';
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.fillText('HIDDEN SPOT · 62 KM FROM CHENNAI', w / 2, h / 2 + 16);

    let scratching = false;
    let strokes = 0;

    const scratchAt = (clientX, clientY) => {
      const cr = canvas.getBoundingClientRect();
      const x = clientX - cr.left;
      const y = clientY - cr.top;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();
      A.scratch();
      strokes += 1;
      if (strokes % 10 === 0) {
        const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let cleared = 0;
        const step = 40;
        let total = 0;
        for (let i = 3; i < img.length; i += step * 4) {
          total += 1;
          if (img[i] < 120) cleared += 1;
        }
        if (total > 0 && cleared / total > 0.34) {
          completeMysteryReveal();
        }
      }
    };

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      A.unlock();
      scratching = true;
      canvas.setPointerCapture(e.pointerId);
      scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!scratching || state.mysteryRevealed) return;
      scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointerup', () => { scratching = false; });
    canvas.addEventListener('pointercancel', () => { scratching = false; });
  }

  function completeMysteryReveal() {
    if (state.mysteryRevealed) return;
    state.mysteryRevealed = true;
    const canvas = $('#scratchCanvas');
    if (canvas) canvas.classList.add('done');

    const card = $('#mysteryCard');
    if (card) {
      const r = card.getBoundingClientRect();
      burstAtClient(r.left + r.width / 2, r.top + r.height / 2, 40, ['#A78BFA', '#00F0C8', '#FFB020', '#fff']);
    }
    A.reveal();
    const gotStamp = unlockStamp('st-mys');
    // Unlock Pulicat on Radar too!
    const puli = state.radarZones.find((z) => z.id === 'zone-pulicat');
    if (puli && !puli.unlocked) {
      puli.unlocked = true;
      state.zonesUnlocked += 1;
    }
    awardXp(D.mysterySpot.xp, gotStamp ? 'Mystery Spot + Stamp!' : 'Mystery Spot!');
    setTimeout(() => renderHome(), 480);
  }

  /* ---------------- TAB 2: EXPLORE (Live Radar + Crew Match) ---------------- */
  function renderExplore() {
    const root = $('#view-explore');
    root.innerHTML = `
      ${appHeaderHtml('Explore', false)}
      <div class="sub-switch">
        <button class="${state.exploreView === 'radar' ? 'active' : ''}" data-ex="radar" type="button">◎ LIVE RADAR</button>
        <button class="${state.exploreView === 'match' ? 'active' : ''}" data-ex="match" type="button">⇄ CREW MATCH</button>
      </div>
      <div id="exploreBody"></div>
    `;
    bindCommonHeader(root);
    $$('[data-ex]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.exploreView = btn.dataset.ex;
        A.snap();
        renderExplore();
      });
    });

    if (state.exploreView === 'radar') {
      renderRadar($('#exploreBody', root));
    } else {
      renderCrewMatch($('#exploreBody', root));
    }
  }

  function renderRadar(container) {
    const cats = ['All', 'Beaches', 'Road Trips', 'Cafes', 'Dawn Treks'];
    const zones = state.radarFilter === 'All'
      ? state.radarZones
      : state.radarZones.filter((z) => z.category === state.radarFilter);
    const activeZone = state.radarZones.find((z) => z.id === state.selectedZoneId) || state.radarZones[0];

    container.innerHTML = `
      <div class="chip-row">
        ${cats.map((c) => `
          <button class="filter-chip ${state.radarFilter === c ? 'active' : ''}" data-cat="${c}" type="button">${c}</button>
        `).join('')}
      </div>

      <div class="radar-map-card">
        <div class="radar-sweep"></div>
        <svg class="radar-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <!-- Coastline contour -->
          <path d="M58 0 C54 18, 65 36, 63 54 C61 72, 66 86, 60 100" fill="none" stroke="rgba(0,240,200,0.34)" stroke-width="0.7" />
          <path d="M62 0 C59 20, 70 38, 68 56 C66 74, 71 88, 65 100 L100 100 L100 0 Z" fill="rgba(56,189,248,0.08)" />
          <!-- Radar rings -->
          <circle cx="62" cy="48" r="14" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="0.35" stroke-dasharray="1.5 1.5"/>
          <circle cx="62" cy="48" r="28" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="0.35"/>
          <circle cx="62" cy="48" r="42" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="0.35"/>
          <!-- Route arcs -->
          <path d="M63 44 Q69 53 68 62 T62 79" fill="none" stroke="rgba(255,176,32,0.5)" stroke-width="0.6" stroke-dasharray="2 1.5"/>
          <path d="M63 44 Q42 40 24 52" fill="none" stroke="rgba(167,139,250,0.35)" stroke-width="0.5" stroke-dasharray="1.5 1.5"/>
        </svg>
        <div class="radar-corner">
          <span class="glass-pill">CHENNAI · ${state.zonesUnlocked}/${D.user.totalZones} LIT</span>
          <span class="glass-pill">© OSM · OpenFreeMap</span>
        </div>
        ${zones.map((z) => `
          <button class="radar-node ${z.unlocked ? '' : 'locked'} ${z.id === activeZone.id ? 'selected' : ''}"
                  style="left:${z.x}%; top:${z.y}%"
                  data-zone="${z.id}" type="button">
            <span class="radar-pin"></span>
            <span class="radar-label">${z.unlocked ? z.short : 'FOG · ' + z.short}</span>
          </button>
        `).join('')}
      </div>

      <div class="zone-detail-card">
        <div>
          <h4>${escapeHtml(activeZone.name)}</h4>
          <p>${escapeHtml(activeZone.vibe)}</p>
          <div class="zone-detail-meta">${activeZone.km} · ${activeZone.travelers} travellers active · ${activeZone.unlocked ? 'UNLOCKED' : 'UNDISCOVERED'}</div>
        </div>
        ${activeZone.unlocked
          ? `<button class="mini-action-btn js-zone-go" type="button">Check In</button>`
          : `<button class="mini-action-btn js-zone-unlock" data-zone="${activeZone.id}" type="button">Clear Fog +30</button>`}
      </div>
    `;

    $$('[data-cat]', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.radarFilter = btn.dataset.cat;
        A.tick();
        renderRadar(container);
      });
    });

    $$('[data-zone]', container).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (btn.classList.contains('js-zone-unlock')) {
          const z = state.radarZones.find((zz) => zz.id === btn.dataset.zone);
          if (z && !z.unlocked) {
            z.unlocked = true;
            state.zonesUnlocked += 1;
            A.reveal();
            burstAtClient(e.clientX, e.clientY, 28);
            awardXp(30, `Discovered ${z.short}!`, e.clientX, e.clientY - 12);
            renderRadar(container);
          }
          return;
        }
        state.selectedZoneId = btn.dataset.zone;
        A.tick();
        renderRadar(container);
      });
    });

    const goBtn = $('.js-zone-go', container);
    if (goBtn) goBtn.addEventListener('click', () => openComposer(activeZone.name));
  }

  function renderCrewMatch(container) {
    const remaining = D.matches.slice(state.matchIndex);
    if (remaining.length === 0) {
      container.innerHTML = `
        <div class="deck-area">
          <div class="deck-empty">
            <div>
              <div style="font-size:34px; margin-bottom:8px;">✦</div>
              <h3 style="margin:0; font-family:var(--font-display)">Deck cleared!</h3>
              <p style="font-size:12px; color:var(--text-secondary); margin:6px 0 14px;">Fresh verified Chennai travellers drop every morning at 07:00.</p>
              <button class="primary-btn js-reload-deck" type="button">Replay Demo Deck</button>
            </div>
          </div>
        </div>
      `;
      $('.js-reload-deck', container).addEventListener('click', () => {
        state.matchIndex = 0;
        state.matchHistory = [];
        A.snap();
        renderCrewMatch(container);
      });
      return;
    }

    container.innerHTML = `
      <div class="deck-area" id="deckArea">
        ${remaining.slice(0, 2).reverse().map((m, idx, arr) => {
          const isTop = idx === arr.length - 1;
          const scale = isTop ? 1 : 0.94;
          const ty = isTop ? 0 : 12;
          return `
            <article class="swipe-card ${isTop ? 'js-top-card' : ''}" data-match-id="${m.id}"
                     style="transform: translateY(${ty}px) scale(${scale}); opacity:${isTop ? 1 : 0.65};">
              <div class="swipe-photo" style="background-image:url('${m.image}'), ${m.fallbackGrad}"></div>
              <div class="swipe-stamp swipe-stamp-board">BOARD ✦</div>
              <div class="swipe-stamp swipe-stamp-pass">PASS</div>
              <div class="swipe-top">
                <span class="compat-pill">${m.compat}% VIBE</span>
                <span class="glass-pill">${m.verified ? '✓ DIGILOCKER' : ''} · ${escapeHtml(m.rank.toUpperCase())}</span>
              </div>
              <div class="swipe-info">
                <h3>${escapeHtml(m.name)}, ${m.age}</h3>
                <div class="swipe-route">${escapeHtml(m.route)}</div>
                <p class="swipe-bio">${escapeHtml(m.bio)}</p>
                <div class="mutual-pills">
                  ${m.mutual.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
      <div class="deck-controls">
        <button class="deck-btn deck-btn-undo js-undo-btn" type="button" title="Undo">↺</button>
        <button class="deck-btn js-pass-btn" type="button" title="Pass">✕</button>
        <button class="deck-btn deck-btn-board js-board-btn" type="button" title="Board Match">✦</button>
      </div>
    `;

    const topCard = $('.js-top-card', container);
    if (topCard) attachSwipePhysics(topCard, remaining[0], container);

    $('.js-pass-btn', container).addEventListener('click', () => forceSwipe(topCard, -1, remaining[0], container));
    $('.js-board-btn', container).addEventListener('click', () => forceSwipe(topCard, 1, remaining[0], container));
    $('.js-undo-btn', container).addEventListener('click', () => {
      if (state.matchIndex > 0) {
        state.matchIndex -= 1;
        A.swipe(-1);
        showIsland('Rewound last ticket', '↺', 1200);
        renderCrewMatch(container);
      }
    });
  }

  function attachSwipePhysics(card, match, container) {
    let dragging = false;
    let startX = 0;
    let dx = 0;
    const boardStamp = $('.swipe-stamp-board', card);
    const passStamp = $('.swipe-stamp-pass', card);

    card.addEventListener('pointerdown', (e) => {
      A.unlock();
      dragging = true;
      startX = e.clientX;
      card.classList.add('dragging');
      card.setPointerCapture(e.pointerId);
    });

    card.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      dx = e.clientX - startX;
      const rot = dx * 0.065;
      card.style.transform = `translate(${dx}px, ${Math.abs(dx) * 0.06}px) rotate(${rot}deg)`;
      const prog = Math.min(1, Math.abs(dx) / 90);
      boardStamp.style.opacity = dx > 16 ? prog : 0;
      passStamp.style.opacity = dx < -16 ? prog : 0;
    });

    const release = () => {
      if (!dragging) return;
      dragging = false;
      card.classList.remove('dragging');
      if (Math.abs(dx) > 84) {
        forceSwipe(card, dx > 0 ? 1 : -1, match, container);
      } else {
        card.style.transform = '';
        boardStamp.style.opacity = 0;
        passStamp.style.opacity = 0;
      }
      dx = 0;
    };
    card.addEventListener('pointerup', release);
    card.addEventListener('pointercancel', release);
  }

  function forceSwipe(card, dir, match, container) {
    if (!card) return;
    card.style.transition = 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease';
    card.style.transform = `translate(${dir * 420}px, 40px) rotate(${dir * 22}deg)`;
    card.style.opacity = '0';
    A.swipe(dir);

    setTimeout(() => {
      state.matchHistory.push(match.id);
      state.matchIndex += 1;
      if (dir > 0 && match.willMatch) {
        openMatchReveal(match);
      } else if (dir > 0) {
        awardXp(10, `Invite sent to ${match.name}`);
      }
      renderCrewMatch(container);
    }, 260);
  }

  /* ---------------- TAB 3: TRIPS (Squad Hub) ---------------- */
  function renderTrips() {
    const root = $('#view-trips');
    const t = state.trip;
    const totalV = Math.max(1, t.poll.totalVotes);
    const activeAi = t.aiPrompts.find((p) => p.id === state.aiActivePrompt);

    root.innerHTML = `
      ${appHeaderHtml('Trips', true)}

      <div class="trip-hero">
        <div class="trip-hero-top">
          <div>
            <span class="mono-label">${escapeHtml(t.route)} · ${escapeHtml(t.dates)}</span>
            <h2>${escapeHtml(t.title)}</h2>
          </div>
          <span class="countdown-chip">T−${escapeHtml(t.countdown)}</span>
        </div>
        <div class="trip-crew-row">
          <div class="avatar-stack">
            ${t.crew.map((c) => `<div style="background:${c.color}" title="${c.name}">${c.initials}</div>`).join('')}
          </div>
          <span class="mono-label">${escapeHtml(t.budget)}</span>
        </div>
      </div>

      <!-- Live Surging Squad Poll -->
      <div class="trip-card">
        <h4><span>${escapeHtml(t.poll.question)}</span><span class="mono-label">${t.poll.totalVotes} VOTES</span></h4>
        ${t.poll.options.map((o) => {
          const pct = Math.round((o.votes / totalV) * 100);
          return `
            <button class="poll-opt ${t.poll.votedId === o.id ? 'voted' : ''}" data-poll="${o.id}" type="button">
              <div class="poll-bar" style="width:${t.poll.votedId ? pct : 0}%"></div>
              <span>${escapeHtml(o.label)}</span>
              <span class="poll-pct">${t.poll.votedId ? pct + '%' : 'VOTE'}</span>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Balances & Settle-Up Stamp (No payment gateway in v1) -->
      <div class="trip-card">
        <h4><span>Split Balances</span><span class="mono-label">NO GATEWAY · v1</span></h4>
        ${t.expenses.map((ex) => `
          <div class="exp-row">
            <div>
              <strong>${escapeHtml(ex.item)}</strong>
              <small>${ex.settled ? 'Balanced with ' + ex.to : 'You owe ' + ex.youOwe + ' → ' + ex.to}</small>
            </div>
            ${ex.settled
              ? `<span class="settled-badge">SETTLED ✓</span>`
              : `<button class="mini-action-btn js-settle-btn" data-exp="${ex.id}" type="button">Mark Settled</button>`}
          </div>
        `).join('')}
      </div>

      <!-- AI Travel Assistant (VGo Copilot) -->
      <div class="trip-card">
        <h4><span>✦ VGo AI Copilot</span><span class="mono-label">GROUNDED · CHN/PND</span></h4>
        <div class="chip-row" style="padding-bottom:0">
          ${t.aiPrompts.map((p) => `
            <button class="filter-chip ${state.aiActivePrompt === p.id ? 'active' : ''}" data-ai="${p.id}" type="button">${escapeHtml(p.label)}</button>
          `).join('')}
        </div>
        ${activeAi ? `
          <div class="ai-reply-box">
            <div>${escapeHtml(activeAi.reply)}</div>
            <button class="mini-action-btn js-ai-add" data-ai="${activeAi.id}" type="button" style="margin-top:9px">+ Add to Itinerary</button>
          </div>
        ` : ''}
      </div>

      <!-- Day-by-Day Itinerary -->
      <div class="trip-card">
        <h4><span>Itinerary</span><span class="mono-label">${t.itinerary.length} STOPS</span></h4>
        ${t.itinerary.map((it) => `
          <div class="itin-row">
            <span class="itin-time">${escapeHtml(it.day)} · ${escapeHtml(it.time)}</span>
            <span>${escapeHtml(it.title)}</span>
          </div>
        `).join('')}
      </div>
    `;

    bindCommonHeader(root);

    $$('[data-poll]', root).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const oid = btn.dataset.poll;
        if (t.poll.votedId === oid) return;
        if (t.poll.votedId) {
          const prev = t.poll.options.find((o) => o.id === t.poll.votedId);
          if (prev) prev.votes = Math.max(0, prev.votes - 1);
          t.poll.totalVotes -= 1;
        }
        const opt = t.poll.options.find((o) => o.id === oid);
        if (opt) opt.votes += 1;
        t.poll.votedId = oid;
        t.poll.totalVotes += 1;
        A.hype();
        burstAtClient(e.clientX, e.clientY, 18);
        unlockStamp('st-pol');
        awardXp(10, 'Squad vote locked!', e.clientX, e.clientY - 12);
        renderTrips();
      });
    });

    $$('.js-settle-btn', root).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const ex = t.expenses.find((x) => x.id === btn.dataset.exp);
        if (!ex || ex.settled) return;
        ex.settled = true;
        A.stamp();
        burstAtClient(e.clientX, e.clientY, 22, ['#00F0C8', '#34D399', '#fff']);
        awardXp(15, 'Balance settled!', e.clientX, e.clientY - 12);
        renderTrips();
      });
    });

    $$('[data-ai]', root).forEach((btn) => {
      if (btn.classList.contains('js-ai-add')) {
        btn.addEventListener('click', (e) => {
          const p = t.aiPrompts.find((x) => x.id === btn.dataset.ai);
          if (!p) return;
          if (!t.itinerary.some((i) => i.title === p.itineraryAdd.title)) {
            t.itinerary.push(p.itineraryAdd);
            A.snap();
            burstAtClient(e.clientX, e.clientY, 18, ['#A78BFA', '#00F0C8']);
            awardXp(15, 'Added AI pick to trip!', e.clientX, e.clientY - 12);
            renderTrips();
          } else {
            showIsland('Already in itinerary', '✓', 1200);
          }
        });
        return;
      }
      btn.addEventListener('click', () => {
        state.aiActivePrompt = btn.dataset.ai;
        A.tick();
        renderTrips();
      });
    });
  }

  /* ---------------- TAB 4: CHAT ---------------- */
  function renderChat() {
    const root = $('#view-chat');
    root.innerHTML = `
      ${appHeaderHtml('Chat', false)}
      <div class="sec-head">
        <span class="mono-label">DIRECT &amp; SQUAD THREADS</span>
        <span class="mono-label">${state.chats.length} ACTIVE</span>
      </div>
      <div>
        ${state.chats.map((c) => `
          <button class="chat-item" data-chat="${c.id}" type="button">
            <div class="avatar-hex" style="background:${c.grad}; width:42px; height:42px; border-radius:14px;">${escapeHtml(c.initials)}</div>
            <div class="chat-item-body">
              <div class="chat-item-top">
                <strong>${escapeHtml(c.name)}</strong>
                <span>${escapeHtml(c.time)}</span>
              </div>
              <div class="chat-item-sub">${escapeHtml(c.sub)}</div>
            </div>
            ${c.unread > 0 ? `<span class="unread-dot">${c.unread}</span>` : ''}
          </button>
        `).join('')}
      </div>
    `;
    bindCommonHeader(root);
    $$('[data-chat]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        A.tick();
        openChatThread(btn.dataset.chat);
      });
    });
  }

  function openChatThread(chatId, autoMsg = null) {
    const chat = state.chats.find((c) => c.id === chatId);
    if (!chat) return;
    state.activeChatId = chatId;
    chat.unread = 0;
    syncTelemetry();

    const ov = $('#chatThreadOverlay');
    const renderMsgs = () => {
      $('.chat-msgs', ov).innerHTML = chat.messages.map((m) => {
        if (m.voice) {
          return `
            <div class="msg-bubble msg-them">
              ${m.sender ? `<span class="msg-sender">${escapeHtml(m.sender)}</span>` : ''}
              <div class="voice-pill js-voice-play">
                <span>▶</span>
                <div class="wave-bars">
                  <i style="height:6px"></i><i style="height:12px"></i><i style="height:9px"></i>
                  <i style="height:15px"></i><i style="height:8px"></i><i style="height:13px"></i>
                </div>
                <span class="mono-label">${escapeHtml(m.dur)}</span>
              </div>
            </div>
          `;
        }
        if (m.pin) {
          return `
            <div class="msg-bubble msg-them">
              <span class="msg-sender">${escapeHtml(m.sender)} · SHARED PIN</span>
              <div style="font-weight:700;">◎ ${escapeHtml(m.pin)}</div>
            </div>
          `;
        }
        return `
          <div class="msg-bubble ${m.from === 'me' ? 'msg-me' : 'msg-them'}">
            ${m.from === 'them' && m.sender ? `<span class="msg-sender">${escapeHtml(m.sender)}</span>` : ''}
            ${escapeHtml(m.text)}
          </div>
        `;
      }).join('');
      const box = $('.chat-msgs', ov);
      box.scrollTop = box.scrollHeight;
      $$('.js-voice-play', ov).forEach((vp) => {
        vp.addEventListener('click', () => {
          vp.classList.toggle('playing');
          A.tick();
          setTimeout(() => vp.classList.remove('playing'), 2400);
        });
      });
    };

    ov.innerHTML = `
      <div class="chat-head">
        <button class="icon-btn js-close-chat" type="button">←</button>
        <div class="avatar-hex" style="background:${chat.grad}">${escapeHtml(chat.initials)}</div>
        <div>
          <strong style="font-size:14px">${escapeHtml(chat.name)}</strong>
          <div class="mono-label">${chat.group ? '4 VERIFIED MEMBERS' : 'ACTIVE NOW'}</div>
        </div>
      </div>
      <div class="chat-msgs"></div>
      <div class="chat-compose">
        <input id="chatInput" type="text" placeholder="Message crew…" />
        <button class="icon-btn icon-btn-create" id="chatSendBtn" type="button">↑</button>
      </div>
    `;
    ov.classList.remove('hidden');
    renderMsgs();

    const send = (text) => {
      const clean = text.trim();
      if (!clean) return;
      chat.messages.push({ from: 'me', text: clean });
      chat.sub = `You: ${clean}`;
      chat.time = 'now';
      A.snap();
      renderMsgs();
      awardXp(5, 'Sent message');
      setTimeout(() => {
        const reply = chat.replies[Math.floor(Math.random() * chat.replies.length)] || 'Sounds epic — see you there!';
        chat.messages.push({ from: 'them', sender: chat.name.split(' ')[0], text: reply });
        chat.sub = reply;
        renderMsgs();
        A.tick();
      }, 900);
    };

    $('.js-close-chat', ov).addEventListener('click', () => {
      ov.classList.add('hidden');
      renderChat();
    });
    $('#chatSendBtn', ov).addEventListener('click', () => {
      const inp = $('#chatInput', ov);
      send(inp.value);
      inp.value = '';
    });
    $('#chatInput', ov).addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        send(e.target.value);
        e.target.value = '';
      }
    });

    if (autoMsg) send(autoMsg);
  }

  /* ---------------- TAB 5: PROFILE (Holographic Passport) ---------------- */
  function renderProfile() {
    const root = $('#view-profile');
    const r = currentRank();
    const pct = xpProgressPct();
    const circ = 2 * Math.PI * 31;
    const offset = circ * (1 - pct / 100);
    const unlockedCount = state.stamps.filter((s) => s.unlocked).length;

    root.innerHTML = `
      ${appHeaderHtml('Passport', false)}

      <div class="passport-card" id="passportCard">
        <div class="passport-foil"></div>
        <div class="passport-top">
          <span class="mono-label" style="color:rgba(244,247,252,0.7)">YOUVGO · IND PASSPORT</span>
          <span class="holo-shield">✓ VERIFIED</span>
        </div>
        <div class="passport-body">
          <div class="xp-ring-wrap">
            <svg viewBox="0 0 72 72">
              <circle cx="36" cy="36" r="31" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="5"/>
              <circle cx="36" cy="36" r="31" fill="none" stroke="#00F0C8" stroke-width="5"
                      stroke-dasharray="${circ}" stroke-dashoffset="${offset}" stroke-linecap="round"/>
            </svg>
            <div class="xp-ring-center">${escapeHtml(D.user.avatarInitials)}</div>
          </div>
          <div class="passport-identity">
            <h3>${escapeHtml(D.user.name)}</h3>
            <p>${escapeHtml(D.user.handle)} · ${escapeHtml(D.user.city)}</p>
            <span class="rank-tag">LVL ${r.level} · ${escapeHtml(r.title.toUpperCase())}</span>
          </div>
        </div>
        <div class="passport-stats">
          <div><strong>${state.xp}</strong><span>EXPLORER XP</span></div>
          <div><strong>${unlockedCount}/${state.stamps.length}</strong><span>STAMPS</span></div>
          <div><strong>${state.zonesUnlocked}/${D.user.totalZones}</strong><span>ZONES LIT</span></div>
        </div>
      </div>

      <div class="sec-head">
        <span class="mono-label">STAMP BOOK (${unlockedCount}/${state.stamps.length})</span>
        <span class="mono-label">POSITIVE-ONLY SIGNALS</span>
      </div>

      <div class="stamp-grid">
        ${state.stamps.map((s, i) => `
          <div class="stamp-tile ${s.unlocked ? 'unlocked' : ''}" style="--st-color:${s.color}; --st-rot:${(i % 2 === 0 ? -2.5 : 2.5)}deg">
            <span class="st-code">${s.unlocked ? s.code : 'LOCKED'}</span>
            <strong>${escapeHtml(s.title)}</strong>
            <small>${escapeHtml(s.sub)}</small>
          </div>
        `).join('')}
      </div>
      <p style="font-size:10.5px; color:var(--text-tertiary); text-align:center; margin:14px 4px 0;">
        No public safety scores — only verified identity, Explorer rank &amp; positive trip stamps.
      </p>
    `;

    bindCommonHeader(root);

    // 3D holographic tilt sheen!
    const card = $('#passportCard', root);
    card.addEventListener('pointermove', (e) => {
      const cr = card.getBoundingClientRect();
      const px = (e.clientX - cr.left) / cr.width - 0.5;
      const py = (e.clientY - cr.top) / cr.height - 0.5;
      card.style.transform = `perspective(600px) rotateY(${px * 12}deg) rotateX(${-py * 10}deg)`;
      card.style.setProperty('--foil-x', `${px * 80}%`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
      card.style.setProperty('--foil-x', '-18%');
    });
  }

  /* ---------------- Overlays ---------------- */
  function openDepartureStory(depId) {
    const dep = state.departures.find((d) => d.id === depId);
    if (!dep) return;
    const ov = $('#storyOverlay');
    ov.innerHTML = `
      <div class="story-card-full" style="background-image:url('${dep.image}'), ${dep.fallbackGrad}">
        <div>
          <div class="story-progress"><i></i></div>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div style="display:flex; align-items:center; gap:9px;">
              <div class="avatar-hex" style="background:${dep.avatarColor}">${dep.initials}</div>
              <div>
                <strong style="font-size:14px">${escapeHtml(dep.host)}</strong>
                <div class="mono-label" style="color:${dep.avatarColor}">${escapeHtml(dep.code)} · ${escapeHtml(dep.sub)}</div>
              </div>
            </div>
            <button class="icon-btn js-close-story" type="button" style="background:rgba(0,0,0,0.45); color:#fff; border-color:rgba(255,255,255,0.2);">✕</button>
          </div>
        </div>
        <div>
          <h2 style="margin:0 0 6px; font-family:var(--font-display); font-size:26px;">${escapeHtml(dep.label)}</h2>
          <p style="margin:0 0 14px; font-size:13.5px; line-height:1.45; color:rgba(255,255,255,0.9);">${escapeHtml(dep.note)}</p>
          <button class="primary-btn js-join-dep" type="button">Request Seat · +15 XP</button>
        </div>
      </div>
    `;
    ov.classList.remove('hidden');
    const close = () => ov.classList.add('hidden');
    $('.js-close-story', ov).addEventListener('click', close);
    $('.js-join-dep', ov).addEventListener('click', (e) => {
      A.hype();
      burstAtClient(e.clientX, e.clientY, 26);
      awardXp(15, `Joined ${dep.code} request!`);
      close();
    });
  }

  function openMatchReveal(match) {
    const ov = $('#matchOverlay');
    ov.classList.add('overlay-center');
    ov.innerHTML = `
      <div class="match-modal">
        <div class="match-kicker">BOARDING MATCH · ${match.compat}% VIBE</div>
        <h2>You’re both headed out!</h2>
        <div class="dual-tickets">
          <div class="mini-stub mini-stub-left">
            <div class="mini-stub-avatar" style="background:linear-gradient(135deg,#00F0C8,#38BDF8)">${D.user.avatarInitials}</div>
            <strong>You</strong>
            <small>MAA · VERIFIED</small>
          </div>
          <div class="mini-stub mini-stub-right">
            <div class="mini-stub-avatar" style="background-image:url('${match.image}'), ${match.fallbackGrad}"></div>
            <strong>${escapeHtml(match.name)}</strong>
            <small>${escapeHtml(match.rank.toUpperCase())}</small>
          </div>
        </div>
        <div class="mono-label" style="color:#94a3b8;">TAP AN ICEBREAKER TO START CHAT</div>
        <div class="icebreaker-list">
          ${match.icebreakers.map((ic) => `<button class="ice-btn" data-ice="${escapeHtml(ic)}" type="button">${escapeHtml(ic)}</button>`).join('')}
        </div>
        <button class="secondary-btn js-close-match" type="button" style="background:transparent; color:#cbd5e1; border-color:rgba(255,255,255,0.2);">Keep Swiping</button>
      </div>
    `;
    ov.classList.remove('hidden');
    A.match();
    const sr = $('#phoneScreen').getBoundingClientRect();
    burstLocal(sr.width / 2, sr.height * 0.42, 46, ['#00F0C8', '#FFB020', '#A78BFA', '#38BDF8', '#fff']);
    unlockStamp('st-mat');
    awardXp(75, `Boarding Match: ${match.name}!`);

    // Add to chats if not present
    const chatId = `c-match-${match.id}`;
    if (!state.chats.some((c) => c.id === chatId)) {
      state.chats.unshift({
        id: chatId,
        name: match.name,
        sub: `Matched! ${match.route}`,
        time: 'now',
        unread: 1,
        initials: match.initials,
        grad: match.fallbackGrad,
        group: false,
        messages: [{ from: 'them', sender: match.name, text: `Hey! Stoked we matched for ${match.route}!` }],
        replies: ['Count me in! Let’s pin a meetup spot.', 'Haha yes! This weekend is going to be epic.'],
      });
      syncTelemetry();
    }

    $('.js-close-match', ov).addEventListener('click', () => ov.classList.add('hidden'));
    $$('[data-ice]', ov).forEach((btn) => {
      btn.addEventListener('click', () => {
        ov.classList.add('hidden');
        switchTab('chat');
        openChatThread(chatId, btn.dataset.ice);
      });
    });
  }

  function openComposer(presetSpot = 'Mahabalipuram Sunrise') {
    const ov = $('#composerOverlay');
    const spots = ['Mahabalipuram Sunrise', 'Besant Nagar Dusk', 'Pulicat Lagoon', 'Pondy White Town'];
    let pickedSpot = spots.includes(presetSpot) ? presetSpot : spots[0];
    let pickedMode = 'solo';

    ov.classList.remove('overlay-center');
    ov.innerHTML = `
      <div class="sheet">
        <div class="sheet-grab"></div>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3 style="margin:0; font-family:var(--font-display); font-size:20px;">Drop a Live Check-In</h3>
          <button class="icon-btn js-close-comp" type="button">✕</button>
        </div>
        <span class="field-label">SPOT</span>
        <div class="chip-row" style="padding-bottom:0">
          ${spots.map((s) => `<button class="filter-chip ${s === pickedSpot ? 'active' : ''}" data-spot="${s}" type="button">${s}</button>`).join('')}
        </div>
        <span class="field-label">MODE</span>
        <div style="display:flex; gap:8px;">
          <button class="filter-chip active" data-cmode="solo" type="button" style="flex:1; padding:9px;">SOLO</button>
          <button class="filter-chip" data-cmode="group" type="button" style="flex:1; padding:9px;">GROUP</button>
        </div>
        <span class="field-label">VIBE NOTE</span>
        <textarea class="compose-textarea" id="compNote">Golden-hour breeze hit unreal today. Dropped the exact pin for the next dawn crew!</textarea>
        <div style="margin-top:14px;">
          <button class="primary-btn" id="compSubmitBtn" type="button">DROP &amp; STAMP (+40 XP)</button>
        </div>
      </div>
    `;
    ov.classList.remove('hidden');

    $('.js-close-comp', ov).addEventListener('click', () => ov.classList.add('hidden'));
    $$('[data-spot]', ov).forEach((b) => {
      b.addEventListener('click', () => {
        pickedSpot = b.dataset.spot;
        $$('[data-spot]', ov).forEach((x) => x.classList.toggle('active', x === b));
        A.tick();
      });
    });
    $$('[data-cmode]', ov).forEach((b) => {
      b.addEventListener('click', () => {
        pickedMode = b.dataset.cmode;
        $$('[data-cmode]', ov).forEach((x) => x.classList.toggle('active', x === b));
        A.tick();
      });
    });
    $('#compSubmitBtn', ov).addEventListener('click', () => {
      const note = $('#compNote', ov).value.trim() || 'Checked in live with YouVGo.';
      const shortRoute = pickedSpot.split(' ')[0].toUpperCase().slice(0, 6);
      state.posts.unshift({
        id: 'post-' + Date.now(),
        mode: pickedMode,
        author: D.user.name,
        handle: D.user.handle,
        initials: D.user.avatarInitials,
        avatarGrad: 'linear-gradient(135deg,#00F0C8,#38BDF8)',
        verified: true,
        rank: currentRank().title,
        route: `MAA → ${shortRoute}`,
        distance: 'JUST IN',
        coords: '12.9716° N · 80.2496° E',
        timeAgo: 'now',
        slotTag: pickedMode === 'group' ? 'NEW SQUAD DROP' : 'SOLO CHECK-IN',
        weather: '28°C · Live',
        caption: note,
        tags: ['#StampedLive', '#YouVGo', pickedMode === 'group' ? '#SquadRun' : '#SoloSafe'],
        image: pickedSpot.includes('Pondy') ? './assets/post_pondy.jpg'
          : pickedSpot.includes('Pulicat') ? './assets/mystery_pulicat.jpg'
          : pickedSpot.includes('Besant') ? './assets/post_cafe.jpg'
          : './assets/post_ecr.jpg',
        fallbackGrad: 'linear-gradient(135deg,#0b3b49,#1e293b,#d97736)',
        hypes: 1,
        hyped: true,
        overhyped: false,
        saved: false,
        stampCount: 1,
        comments: [],
      });
      ov.classList.add('hidden');
      const gotStamp = unlockStamp('st-chk');
      triggerStampSlam('CHECKED IN', `${shortRoute} · LIVE`, gotStamp ? '+40 XP · NEW STAMP!' : '+40 XP · POSTED!');
      awardXp(40, `Stamped ${shortRoute}!`);
      state.mode = 'all';
      switchTab('home');
      $('#appScroll').scrollTop = 0;
    });
  }

  function openComments(postId) {
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;
    const ov = $('#commentsOverlay');
    ov.classList.remove('overlay-center');
    const draw = () => {
      ov.innerHTML = `
        <div class="sheet">
          <div class="sheet-grab"></div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <h3 style="margin:0; font-family:var(--font-display); font-size:18px;">Route Notes (${post.comments.length})</h3>
            <button class="icon-btn js-close-cm" type="button">✕</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:14px;">
            ${post.comments.length === 0 ? `<p style="font-size:12px; color:var(--text-tertiary);">No notes yet — drop the first tip!</p>` : ''}
            ${post.comments.map((c) => `
              <div style="padding:9px 11px; border-radius:13px; background:var(--surface); border:1px solid var(--border);">
                <strong style="font-size:12px">${escapeHtml(c.author)}</strong>
                <span class="mono-label" style="margin-left:6px">${escapeHtml(c.time)}</span>
                <div style="font-size:12.5px; margin-top:2px;">${escapeHtml(c.text)}</div>
              </div>
            `).join('')}
          </div>
          <div class="chat-compose">
            <input id="cmInput" type="text" placeholder="Drop a tip or ask to join…" />
            <button class="icon-btn icon-btn-create" id="cmSendBtn" type="button">↑</button>
          </div>
        </div>
      `;
      $('.js-close-cm', ov).addEventListener('click', () => ov.classList.add('hidden'));
      $('#cmSendBtn', ov).addEventListener('click', () => {
        const val = $('#cmInput', ov).value.trim();
        if (!val) return;
        post.comments.push({ author: 'You', text: val, time: 'now' });
        A.snap();
        awardXp(5, 'Added route note');
        draw();
        renderHome();
      });
    };
    draw();
    ov.classList.remove('hidden');
  }

  /* ---------------- Calm Dedicated SOS Safety Sheet ---------------- */
  function openSosSheet() {
    A.sos();
    const ov = $('#sosOverlay');
    ov.classList.remove('overlay-center');
    const draw = () => {
      ov.innerHTML = `
        <div class="sheet sos-sheet">
          <div class="sheet-grab" style="background:rgba(255,255,255,0.22)"></div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <div>
              <div class="mono-label" style="color:#ff6b62">SAFETY CENTER · NEVER BLOCKED</div>
              <h3 style="margin:2px 0 0; font-family:var(--font-display); font-size:21px; color:#fff;">Emergency &amp; Live Share</h3>
            </div>
            <button class="icon-btn js-close-sos" type="button" style="background:rgba(255,255,255,0.08); color:#fff; border-color:rgba(255,255,255,0.16);">✕</button>
          </div>
          <p style="font-size:12px; color:#cbd5e1; margin:4px 0 14px; line-height:1.45;">
            Pure red is reserved strictly for safety. Zero animations, zero XP, zero distractions. Encrypted SOS trail stays active for 7 days.
          </p>

          <button class="sos-hold-btn ${state.sosTriggered ? 'triggered' : ''}" id="sosHoldBtn" type="button">
            <div class="sos-hold-fill" id="sosHoldFill"></div>
            <span>${state.sosTriggered ? 'SOS ALERT PREVIEW ACTIVE · TAP TO RESET' : 'HOLD 1.2s TO PREVIEW SOS ALERT'}</span>
          </button>

          <div class="sos-row">
            <div>
              <strong>Live Location Share</strong>
              <div class="mono-label" style="color:#94a3b8">${state.sosSharing ? 'Sharing with 2 trusted contacts · 2h' : 'Off · opt-in & time-limited'}</div>
            </div>
            <button class="toggle-sw ${state.sosSharing ? 'on' : ''}" id="sosShareToggle" type="button" aria-label="Toggle live share"><i></i></button>
          </div>

          <div class="sos-row">
            <div>
              <strong>Safety Check-in Timer</strong>
              <div class="mono-label" style="color:#94a3b8">${state.sosTimer ? 'Alert if silent at 21:30' : 'Off · set before solo rides'}</div>
            </div>
            <button class="toggle-sw ${state.sosTimer ? 'on' : ''}" id="sosTimerToggle" type="button" aria-label="Toggle check-in timer"><i></i></button>
          </div>

          <div class="sos-row">
            <div>
              <strong>Emergency Hotline (India)</strong>
              <div class="mono-label" style="color:#94a3b8">Direct 112 dialer ready</div>
            </div>
            <span class="mono-label" style="color:#ff6b62; font-size:12px;">112</span>
          </div>
        </div>
      `;
      $('.js-close-sos', ov).addEventListener('click', () => ov.classList.add('hidden'));
      $('#sosShareToggle', ov).addEventListener('click', () => {
        state.sosSharing = !state.sosSharing;
        A.tick();
        logPulse(`Safety: Live share ${state.sosSharing ? 'ON (2h)' : 'OFF'}`);
        draw();
      });
      $('#sosTimerToggle', ov).addEventListener('click', () => {
        state.sosTimer = !state.sosTimer;
        A.tick();
        draw();
      });

      const hb = $('#sosHoldBtn', ov);
      const hf = $('#sosHoldFill', ov);
      let raf = null;
      let t0 = 0;
      const stop = () => { if (raf) cancelAnimationFrame(raf); raf = null; hf.style.width = '0%'; };
      hb.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (state.sosTriggered) {
          state.sosTriggered = false;
          draw();
          return;
        }
        t0 = performance.now();
        const step = () => {
          const pct = Math.min(1, (performance.now() - t0) / 1100);
          hf.style.width = `${pct * 100}%`;
          if (pct >= 1) {
            state.sosTriggered = true;
            A.sos();
            logPulse('SOS Preview triggered (push + SMS + 112)');
            draw();
            return;
          }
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

  /* ---------------- Shared Header & Navigation ---------------- */
  function bindCommonHeader(root) {
    const xpBtn = $('.js-xp-pill', root);
    if (xpBtn) xpBtn.addEventListener('click', () => switchTab('profile'));
    const createBtn = $('.js-open-composer', root);
    if (createBtn) createBtn.addEventListener('click', () => { A.snap(); openComposer(); });
    const sosBtn = $('.js-open-sos', root);
    if (sosBtn) sosBtn.addEventListener('click', () => openSosSheet());
  }

  function switchTab(name) {
    state.tab = name;
    const idx = tabOrder.indexOf(name);
    $('#dockIndicator').style.transform = `translateX(${idx * 100}%)`;
    $$('.dock-btn').forEach((b) => b.classList.toggle('active', b.dataset.nav === name));
    $$('.tab-view').forEach((v) => v.classList.toggle('active', v.dataset.tab === name));
    $('#appScroll').scrollTop = 0;

    if (name === 'home') renderHome();
    if (name === 'explore') renderExplore();
    if (name === 'trips') renderTrips();
    if (name === 'chat') renderChat();
    if (name === 'profile') renderProfile();
  }

  /* ---------------- Global Wireup ---------------- */
  function init() {
    // Clock update
    const tickClock = () => {
      const now = new Date();
      $('#statusTime').textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    };
    tickClock();
    setInterval(tickClock, 30000);

    // Bottom Dock
    $$('.dock-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        A.unlock();
        A.tick();
        switchTab(btn.dataset.nav);
      });
    });

    // Presenter theme toggle
    $('#themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', state.theme);
      $('#themeToggleLabel').textContent = state.theme === 'dark'
        ? 'Switch to Sun-Zine Light'
        : 'Switch to Midnight Dark';
      A.snap();
      logPulse(`Theme → ${state.theme === 'dark' ? 'Midnight Passport' : 'Sun-Faded Zine'}`);
    });

    // Sound toggle
    $('#soundToggleBtn').addEventListener('click', () => {
      const next = !A.isEnabled();
      A.setEnabled(next);
      $('#soundToggleIcon').textContent = next ? '🔊' : '🔇';
      $('#soundToggleLabel').textContent = `Sound FX: ${next ? 'On' : 'Off'}`;
      if (next) A.snap();
    });

    // Quick-jump presenter buttons
    $$('.jump-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        A.unlock();
        A.snap();
        const j = btn.dataset.jump;
        if (j === 'mystery') {
          state.mysteryRevealed = false;
          switchTab('home');
          setTimeout(() => $('#mysteryCard')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
        } else if (j === 'match') {
          state.exploreView = 'match';
          switchTab('explore');
        } else if (j === 'checkin') {
          openComposer();
        } else if (j === 'radar') {
          state.exploreView = 'radar';
          switchTab('explore');
        } else if (j === 'trips') {
          switchTab('trips');
        } else if (j === 'passport') {
          switchTab('profile');
        } else if (j === 'sos') {
          openSosSheet();
        }
      });
    });

    // Click backdrop of overlays to close
    ['#composerOverlay', '#commentsOverlay', '#sosOverlay', '#storyOverlay', '#matchOverlay'].forEach((id) => {
      $(id).addEventListener('click', (e) => {
        if (e.target.id === id.slice(1)) $(id).classList.add('hidden');
      });
    });

    window.addEventListener('resize', sizeFx);
    sizeFx();
    syncTelemetry();
    switchTab('home');
  }

  init();
})();
