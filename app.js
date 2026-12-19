/* YouVGo v4 — Calm Layout × Warm Coastal Character × Tactile Joy */
(() => {
  const { YvData: D, YvAudio: A } = window;

  const ICONS = {
    plus: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    spark: `<svg class="ico" viewBox="0 0 24 24" fill="none"><path d="M12 3.2l2.3 6.5 6.5 2.3-6.5 2.3L12 20.8l-2.3-6.5L3.2 12l6.5-2.3L12 3.2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    sparkFill: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.2l2.3 6.5 6.5 2.3-6.5 2.3L12 20.8l-2.3-6.5L3.2 12l6.5-2.3L12 3.2Z"/></svg>`,
    chat: `<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 11.8a7.4 7.4 0 1 1 3 6L4 19.3l1.2-3.3a7.2 7.2 0 0 1-.7-4.2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    save: `<svg viewBox="0 0 24 24" fill="none"><path d="M6.5 4.5h11v15l-5.5-3.6-5.5 3.6v-15Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    saveFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 4.5h11v15l-5.5-3.6-5.5 3.6v-15Z"/></svg>`,
    x: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`,
    undo: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 14L4 9l5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    check: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.8 4.8L19 7.8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    back: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    up: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><path d="M7 5.5v13l11-6.5-11-6.5Z"/></svg>`,
    bell: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 2H5l1.5-2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 18.5a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    share: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M12 4v11M8 8l4-4 4 4M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    more: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8"/><path d="M16 16l4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  };

  const SOLO_STICKERS = ['MAIN CHARACTER', 'PURE PEACE', 'NEED THIS PIN', 'QUIET GOLD'];
  const GROUP_STICKERS = ['SQUAD GOALS', 'FULL TANK', 'TEXTING THE GC', 'SHOTGUN!'];
  const OVERCHARGE_LINES = ['Fuelled!', 'Instant classic', 'Hall of fame', 'That one hit'];
  const SAVE_LINES = ['Tucked into your escape list', 'Future-you says thanks', 'Locked for the weekend'];
  const SHARE_LINES = ['Sent with group-chat energy', 'Link armed & ready', 'Drop it in the GC'];
  const INSPIRE_LINES = [
    'Left the laptop in Chennai. Zero regrets.',
    'Found a road with more palms than cars.',
    'Chai tastes 40% better 60 km from home.',
    'Came for sunrise, stayed for the silence.',
    'No itinerary beat every spreadsheet I made.',
  ];
  const STAMP_MEMORIES = {
    'st-ecr': '05:10 AM. Zero cars on ECR.',
    'st-bsn': 'First iced tonic off Elliot’s.',
    'st-ver': 'DigiLocker cleared · Aadhaar never kept.',
    'st-str': '7 days moving beyond your pin code.',
    'st-mys': 'You uncovered Pulicat before the crowd.',
    'st-mat': 'First mutual boarding match locked.',
    'st-chk': 'Dropped a live pin for the next crew.',
    'st-pol': 'Every squad needs a tie-breaker.',
    'st-yel': '14 hairpin bends & zero signal.',
  };
  const ZONE_POVS = {
    'zone-ecr': 'Most alive at 05:30 AM sharp.',
    'zone-besant': 'Peak sea-breeze window: 17:45.',
    'zone-pulicat': 'Go before the flamingos lift off.',
    'zone-mahabs': 'Skip the main lot — walk 6 min south.',
    'zone-yelagiri': 'Pack a hoodie after 19:00.',
    'zone-tada': 'Grip shoes > pretty sneakers.',
  };
  const MOODS = [
    'Chai before traffic',
    'Salt breeze window is open',
    'Plan tomorrow’s disappearing act',
    'Weekend escape mode: warm',
  ];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function defaultGreeting() {
    const h = new Date().getHours();
    if (h >= 4 && h < 9) return 'Chai before traffic · Chennai';
    if (h >= 9 && h < 16) return 'Pick your escape route · Chennai';
    if (h >= 16 && h < 19) return 'Salt breeze window is open';
    return 'Plan tomorrow’s disappearing act';
  }

  function smartReply(input, fallback) {
    const t = input.toLowerCase();
    if (/coffee|chai|food|eat|breakfast|cafe/.test(t)) return 'Say less — filter coffee stop locked right after Kovalam.';
    if (/time|when|morning|am|pm|early/.test(t)) return 'Thiruvanmiyur toll at 05:15 sharp. First one buys vada.';
    if (/bike|ride|helmet|drive|car/.test(t)) return 'Full tank, spare bungee cords, and extra visor cloth packed.';
    if (/cost|money|budget|split|rs|₹/.test(t)) return 'Keeping it clean under ₹2,400 each — all tracked in Trips.';
    if (/where|pin|map|loc/.test(t)) return 'Dropped the exact coastal pin inside the Trips plan tab.';
    return fallback;
  }

  const state = {
    tab: 'home',
    mode: 'all',
    theme: 'dark',
    exploreView: 'map',
    matchMode: 'twins',
    quizStep: 0,
    quizPicks: [],
    quizDone: false,
    revealedIds: {},
    pickedSeat: null,
    rideSeats: [
      { id: 's1', role: 'Host / Driver', who: 'You', filled: true, initial: true },
      { id: 's2', role: 'Navigator', who: 'Karthik M.', filled: true, initial: true },
      { id: 's3', role: 'Photographer', who: null, filled: false },
      { id: 's4', role: 'Playlist / Chai', who: null, filled: false },
    ],
    searchQuery: '',
    tripView: 'plan',
    selectedZoneId: 'zone-pulicat',
    mysteryRevealed: false,
    hasUnreadNotif: true,
    pendingRequest: { id: 'req-1', name: 'Siddharth R.', route: 'Mahabs · Sun dawn', note: 'Hey! Got space for 1 more bike?' },
    xp: D.user.xp,
    level: D.user.level,
    zonesUnlocked: D.user.zonesUnlocked,
    matchIndex: 0,
    aiPick: D.trip.aiPrompts[0].id,
    moodIdx: -1,
    packed: { Helmet: true, 'Power bank': false, 'Cash ₹500': false },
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

  /* ---------------- Haptics, Compass Spin & Rolling Counters ---------------- */
  function haptic(pattern = 10) {
    try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (_) {}
  }

  function animateXpValue(from, to) {
    const el = $('#stageXpVal');
    if (!el) return;
    const t0 = performance.now(), dur = 420;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (to - from) * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function bindTilt(el) {
    if (!el) return;
    el.classList.add('tilt-card');
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(700px) rotateY(${px * 7}deg) rotateX(${-py * 6}deg) scale(1.01)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  }

  /* ---------------- Dynamic Island + Stage XP Bounce ---------------- */
  let islT = null;
  function toast(msg, ms = 1750) {
    const el = $('#dynamicIsland');
    $('#islandText').textContent = msg;
    el.classList.add('expanded');
    clearTimeout(islT);
    islT = setTimeout(() => el.classList.remove('expanded'), ms);
  }

  /* ---------------- Expressive Multi-Shape Confetti Canvas ---------------- */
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
  function burst(cx, cy, count = 20) {
    const r = $('#phoneScreen').getBoundingClientRect();
    burstLocal(cx - r.left, cy - r.top, count);
  }
  function burstLocal(x, y, count = 22) {
    sizeFx();
    const colors = ['#20DFC2', '#FF9252', '#FFFFFF', '#FFE074'];
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = 2.0 + Math.random() * 5.2;
      pts.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 1.6,
        g: 0.14,
        l: 1,
        d: 0.02 + Math.random() * 0.02,
        sz: 3.4 + Math.random() * 3.8,
        c: colors[i % colors.length],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.25,
        rect: i % 2 === 0,
      });
    }
    if (!running) { running = true; requestAnimationFrame(stepFx); }
  }
  function stepFx() {
    const r = $('#phoneScreen').getBoundingClientRect();
    fxc.clearRect(0, 0, r.width, r.height);
    pts = pts.filter((p) => p.l > 0.03);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= 0.98; p.l -= p.d; p.rot += p.vr;
      fxc.save();
      fxc.globalAlpha = Math.max(0, p.l);
      fxc.translate(p.x, p.y); fxc.rotate(p.rot);
      fxc.fillStyle = p.c;
      if (p.rect) fxc.fillRect(-p.sz / 2, -p.sz / 3, p.sz, p.sz * 0.58);
      else { fxc.beginPath(); fxc.arc(0, 0, p.sz * 0.45, 0, Math.PI * 2); fxc.fill(); }
      fxc.restore();
    }
    if (pts.length) requestAnimationFrame(stepFx);
    else { running = false; fxc.clearRect(0, 0, r.width, r.height); }
  }

  function xpPop(cx, cy, text) {
    const el = document.createElement('div');
    el.className = 'xp-pop'; el.textContent = text;
    el.style.left = `${cx}px`; el.style.top = `${cy}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 860);
  }
  function stickerPop(cx, cy, text) {
    const el = document.createElement('div');
    el.className = 'tap-sticker'; el.textContent = text;
    el.style.left = `${cx}px`; el.style.top = `${cy}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }
  function nudge() {
    const s = $('#phoneScreen');
    s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake');
  }

  function addXp(amount, label, cx = null, cy = null) {
    const prev = rank();
    const prevXp = state.xp;
    state.xp += amount;
    const cur = rank();
    state.level = cur.level;
    haptic(amount >= 20 ? [14, 24, 18] : 10);

    // Live rolling counter + bump on top bar XP pill + compass spin!
    const pill = $('#stageXpPill');
    animateXpValue(prevXp, state.xp);
    pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
    setTimeout(() => pill.classList.remove('bump'), 360);
    const cm = $('#compassMark');
    if (cm) { cm.classList.remove('spin'); void cm.offsetWidth; cm.classList.add('spin'); }

    if (cx !== null && cy !== null) xpPop(cx, cy, `+${amount} XP`);
    toast(`${label} · +${amount} XP`);
    if (cur.level > prev.level) {
      setTimeout(() => {
        A.levelUp(); haptic([20, 30, 28, 30, 40]);
        const b = $('#levelupBanner');
        $('#levelupTitle').textContent = cur.title;
        b.classList.remove('hidden');
        const r = $('#phoneScreen').getBoundingClientRect();
        burstLocal(r.width / 2, 110, 32);
        setTimeout(() => b.classList.add('hidden'), 3000);
      }, 320);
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
    const c = $('#rubberSlam'), ring = $('.stamp-ring-fx', el);
    c.style.animation = 'none'; ring.style.animation = 'none';
    void c.offsetWidth;
    c.style.animation = ''; ring.style.animation = '';
    A.stamp(); nudge();
    const r = $('#phoneScreen').getBoundingClientRect();
    burstLocal(r.width / 2, r.height / 2, 32);
    setTimeout(() => el.classList.add('hidden'), 1200);
  }

  function segHtml(items, active, dataAttr) {
    const idx = Math.max(0, items.findIndex((i) => i.id === active));
    return `
      <div class="seg" style="--cols:${items.length}">
        <div class="seg-thumb" style="transform:translateX(${idx * 100}%)"></div>
        ${items.map((it) => `<button class="${it.id === active ? 'active' : ''}" data-${dataAttr}="${it.id}" type="button">${it.label}</button>`).join('')}
      </div>
    `;
  }

  function head(titleHtml, opts = {}) {
    const withCompose = opts.compose !== false;
    const withBell = !!opts.bell;
    const withMore = !!opts.more;
    const sub = opts.sub || '';
    const streak = opts.streak ? `<span class="streak-tag">${D.user.streak}d</span>` : '';
    return `
      <header class="app-head">
        <div>
          <h1 class="app-title">${titleHtml}${streak}</h1>
          ${sub ? `<span class="title-sub ${opts.moodTap ? 'tap-mood js-mood-tap' : ''}">${esc(sub)}</span>` : ''}
        </div>
        <div class="head-actions">
          ${withBell ? `<button class="circle-btn js-bell" type="button" style="position:relative" aria-label="Notifications">${ICONS.bell}${state.hasUnreadNotif ? '<i class="notif-dot"></i>' : ''}</button>` : ''}
          ${withMore ? `<button class="circle-btn js-prof-menu" type="button" aria-label="Account and verification">${ICONS.more}</button>` : ''}
          <button class="sos-pill js-sos" type="button">SOS</button>
          ${withCompose ? `<button class="btn-lip compose-btn js-compose" type="button" aria-label="New check-in">${ICONS.plus}</button>` : ''}
        </div>
      </header>
    `;
  }
  function bindHead(root) {
    $('.js-sos', root)?.addEventListener('click', openSos);
    $('.js-compose', root)?.addEventListener('click', () => { A.snap(); openComposer(); });
    $('.js-bell', root)?.addEventListener('click', () => { A.tick(); openNotifs(); });
    $('.js-prof-menu', root)?.addEventListener('click', () => { A.tick(); openProfileMenu(); });
    $('.js-mood-tap', root)?.addEventListener('click', () => {
      A.tick(); haptic(8);
      state.moodIdx = (state.moodIdx + 1) % MOODS.length;
      renderHome();
    });
  }

  /* ---------------- 1. HOME ---------------- */
  function renderHome() {
    const root = $('#view-home');
    const list = state.mode === 'all' ? state.posts : state.posts.filter((p) => p.mode === state.mode);
    const circ = 2 * Math.PI * 12.5;

    root.innerHTML = `
      ${head('You<i>V</i>Go', { compose: true, bell: true, streak: true, moodTap: true, sub: state.moodIdx >= 0 ? MOODS[state.moodIdx] : defaultGreeting() })}

      <div class="dep-row">
        ${state.departures.map((d) => `
          <button class="dep-item" data-dep="${d.id}" type="button">
            <span class="dep-ring ${d.live ? 'live' : ''}">
              <span class="dep-pic" style="background-image:url('${d.image}'), ${d.fallbackGrad}"></span>
              ${d.live ? `<i class="dep-live-badge"></i>` : ''}
            </span>
            <span class="dep-name">${esc(d.label.split(' ')[0])}</span>
          </button>
        `).join('')}
      </div>

      ${segHtml([{ id: 'all', label: 'All' }, { id: 'solo', label: 'Solo' }, { id: 'group', label: 'Group' }], state.mode, 'm')}

      <button class="drop-strip ${state.mysteryRevealed ? 'revealed' : ''} js-open-drop" type="button">
        <span class="drop-left">
          <span class="drop-gem">${state.mysteryRevealed ? '✓' : '?'}</span>
          <span>
            <strong>${state.mysteryRevealed ? esc(D.mysterySpot.title) : 'Today’s Secret Spot'}</strong>
            <small>${state.mysteryRevealed ? 'Added to your Passport' : 'Scratch to reveal · +50 XP'}</small>
          </span>
        </span>
        <span class="drop-cta">${state.mysteryRevealed ? 'View' : 'Open →'}</span>
      </button>

      ${list.map((p) => `
        <article class="post" data-id="${p.id}">
          <div class="post-photo js-photo" data-id="${p.id}" style="background-image:url('${p.image}'), ${p.fallbackGrad}"></div>
          <div class="post-meta">
            <div class="post-author">${esc(p.author)} <span>· ${esc(p.route.replace('MAA → ', ''))}</span></div>
            <span class="post-dist">${esc(p.distance)}</span>
          </div>
          <p class="post-cap">${esc(p.caption)}</p>
          <div class="post-actions">
            <div class="post-act-group">
              <button class="spark-btn js-spark ${p.hyped ? 'active' : ''} ${p.overhyped ? 'maxed' : ''}" data-id="${p.id}" type="button" aria-label="Cheer or hold to charge">
                <span class="ring-wrap">
                  <svg class="ring" viewBox="0 0 28 28">
                    <circle cx="14" cy="14" r="12.5" fill="none" stroke="currentColor" stroke-width="1.6" opacity="0.16"/>
                    <circle class="js-prg" cx="14" cy="14" r="12.5" fill="none" stroke="currentColor" stroke-width="2.2"
                            stroke-dasharray="${circ}" stroke-dashoffset="${p.overhyped ? 0 : circ}" stroke-linecap="round"/>
                  </svg>
                  ${p.hyped ? ICONS.sparkFill : ICONS.spark}
                </span>
                <span class="js-cnt">${p.hypes}</span>
              </button>
              <button class="plain-act js-cm" data-id="${p.id}" type="button">${ICONS.chat}<span>${p.comments.length}</span></button>
            </div>
            <div style="display:flex; align-items:center; gap:2px;">
              <button class="plain-act js-share" data-id="${p.id}" type="button" aria-label="Share">${ICONS.share}</button>
              <button class="plain-act js-sv ${p.saved ? 'saved' : ''}" data-id="${p.id}" type="button" aria-label="Save">
                ${p.saved ? ICONS.saveFill : ICONS.save}
              </button>
              <button class="plain-act js-rep" data-author="${esc(p.author)}" type="button" aria-label="Report or block">${ICONS.more}</button>
            </div>
          </div>
        </article>
      `).join('')}
    `;

    bindHead(root);
    $$('.dep-item', root).forEach((b) => b.addEventListener('click', () => { A.snap(); openStory(b.dataset.dep); }));
    $$('[data-m]', root).forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.m === state.mode) return;
      state.mode = b.dataset.m;
      document.documentElement.setAttribute('data-mode', state.mode === 'group' ? 'group' : 'solo');
      A.snap(); renderHome();
    }));
    $('.js-open-drop', root).addEventListener('click', () => { A.snap(); openDailyDrop(); });

    // Double-tap ANYWHERE on a photo -> playful sticker right at your finger!
    $$('.js-photo', root).forEach((ph) => {
      let last = 0;
      ph.addEventListener('click', (e) => {
        const now = performance.now();
        if (now - last < 330) {
          const p = state.posts.find((x) => x.id === ph.dataset.id);
          if (!p) return;
          const word = pick(p.mode === 'group' ? GROUP_STICKERS : SOLO_STICKERS);
          stickerPop(e.clientX, e.clientY, word);
          A.stamp(); burst(e.clientX, e.clientY, 22);
          if (!p.hyped) {
            p.hyped = true; p.hypes += 1;
            const b = $(`.js-spark[data-id="${p.id}"]`, root);
            if (b) { b.classList.add('active', 'bounce'); $('.js-cnt', b).textContent = p.hypes; setTimeout(() => b.classList.remove('bounce'), 380); }
            addXp(10, 'Stamped!', e.clientX, e.clientY - 26);
          }
        }
        last = now;
      });
    });

    // Tap or hold-to-charge spark!
    $$('.js-spark', root).forEach((btn) => {
      const id = btn.dataset.id, prg = $('.js-prg', btn);
      let raf = null, t0 = 0, down = false, lastTick = 0;
      const reset = () => {
        if (raf) cancelAnimationFrame(raf); raf = null; down = false;
        btn.classList.remove('charging');
        const p = state.posts.find((x) => x.id === id);
        prg.style.strokeDashoffset = p && p.overhyped ? '0' : String(circ);
      };
      const tick = (cx, cy) => {
        const pct = Math.min(1, (performance.now() - t0) / 560);
        prg.style.strokeDashoffset = String(circ * (1 - pct));
        if (performance.now() - lastTick > 105) { A.chargeTick(pct); lastTick = performance.now(); }
        if (pct >= 1) {
          reset();
          const p = state.posts.find((x) => x.id === id);
          if (p) {
            p.hyped = true; p.overhyped = true; p.hypes += 5;
            btn.classList.add('active', 'maxed', 'bounce');
            $('.js-cnt', btn).textContent = p.hypes;
            prg.style.strokeDashoffset = '0';
            A.overhype(); nudge(); burst(cx, cy, 32);
            stickerPop(cx, cy - 34, pick(OVERCHARGE_LINES));
            addXp(20, pick(OVERCHARGE_LINES));
          }
          return;
        }
        if (down) raf = requestAnimationFrame(() => tick(cx, cy));
      };
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault(); A.unlock();
        const p = state.posts.find((x) => x.id === id);
        if (!p || p.overhyped) return;
        down = true; t0 = performance.now(); lastTick = 0; btn.classList.add('charging');
        const cx = e.clientX, cy = e.clientY;
        raf = requestAnimationFrame(() => tick(cx, cy));
      });
      const up = (e) => {
        if (!down) return;
        const dt = performance.now() - t0; reset();
        if (dt < 540) {
          const p = state.posts.find((x) => x.id === id); if (!p) return;
          p.hyped = !p.hyped; p.hypes += p.hyped ? 1 : -1;
          btn.classList.toggle('active', p.hyped);
          btn.classList.remove('bounce'); void btn.offsetWidth; btn.classList.add('bounce');
          $('.js-cnt', btn).textContent = p.hypes;
          if (p.hyped) { A.hype(); burst(e.clientX, e.clientY, 16); addXp(5, 'Cheered!', e.clientX, e.clientY - 18); }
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
      if (p.saved) { A.snap(); burst(e.clientX, e.clientY, 12); addXp(5, pick(SAVE_LINES), e.clientX, e.clientY - 16); } else A.tick();
    }));
    $$('.js-share', root).forEach((b) => b.addEventListener('click', (e) => {
      A.snap(); burst(e.clientX, e.clientY, 8); toast(pick(SHARE_LINES));
    }));
    $$('.js-rep', root).forEach((b) => b.addEventListener('click', () => {
      A.tick(); openModerationSheet(b.dataset.author);
    }));
  }

  /* ---------------- Focused Scratch-to-Reveal Sheet ---------------- */
  function openDailyDrop() {
    const ov = $('#dropOverlay');
    ov.classList.remove('overlay-center');
    ov.innerHTML = `
      <div class="sheet">
        <div class="grab"></div>
        <div class="sheet-head"><h3>Secret Spot</h3><button class="circle-btn js-cl" type="button">${ICONS.x}</button></div>
        <div class="drop-scratch-box">
          <div class="drop-img" style="background-image:url('${D.mysterySpot.image}'), ${D.mysterySpot.fallbackGrad}"></div>
          <div class="drop-caption"><strong>${esc(D.mysterySpot.title)}</strong><span>${esc(D.mysterySpot.region)} · ${esc(D.mysterySpot.bestTime)}</span></div>
          <canvas class="scratch-cv ${state.mysteryRevealed ? 'done' : ''}" id="dropCv"></canvas>
        </div>
        <button class="btn-lip cta js-rev" type="button">${state.mysteryRevealed ? 'Sweet, done' : 'Reveal now (+50 XP)'}</button>
      </div>
    `;
    ov.classList.remove('hidden');
    const close = () => { ov.classList.add('hidden'); renderHome(); };
    $('.js-cl', ov).addEventListener('click', close);

    const reveal = () => {
      if (state.mysteryRevealed) { close(); return; }
      state.mysteryRevealed = true;
      $('#dropCv')?.classList.add('done');
      $('.js-rev', ov).textContent = 'Sweet, done';
      A.reveal(); nudge();
      const r = $('#phoneScreen').getBoundingClientRect();
      burstLocal(r.width / 2, r.height * 0.62, 34);
      unlockStamp('st-mys');
      const z = state.zones.find((x) => x.id === 'zone-pulicat');
      if (z && !z.unlocked) { z.unlocked = true; state.zonesUnlocked += 1; }
      addXp(D.mysterySpot.xp, 'Secret spot!');
    };
    $('.js-rev', ov).addEventListener('click', reveal);

    if (!state.mysteryRevealed) {
      const cv = $('#dropCv', ov), rc = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(280, Math.round(rc.width)), h = Math.max(200, Math.round(rc.height));
      cv.width = w * dpr; cv.height = h * dpr;
      const ctx = cv.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#123834'); g.addColorStop(0.5, '#1d5650'); g.addColorStop(1, '#2d4b3a');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#20DFC2'; ctx.font = '800 18px "Bricolage Grotesque", sans-serif';
      ctx.textAlign = 'center'; ctx.fillText('Rub to uncover', w / 2, h / 2 - 4);
      ctx.fillStyle = 'rgba(255,255,255,0.72)'; ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Hidden lagoon · 62 km away', w / 2, h / 2 + 18);

      let down = false, n = 0;
      const rub = (cx, cy) => {
        const b = cv.getBoundingClientRect();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath(); ctx.arc(cx - b.left, cy - b.top, 28, 0, Math.PI * 2); ctx.fill();
        A.scratch();
        if (Math.random() > 0.55) burst(cx, cy, 2);
        if (++n % 8 === 0) {
          const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
          let g0 = 0, t = 0;
          for (let i = 3; i < d.length; i += 180) { t++; if (d[i] < 120) g0++; }
          if (t && g0 / t > 0.3) reveal();
        }
      };
      cv.addEventListener('pointerdown', (e) => { e.preventDefault(); A.unlock(); down = true; cv.setPointerCapture(e.pointerId); rub(e.clientX, e.clientY); });
      cv.addEventListener('pointermove', (e) => { if (down && !state.mysteryRevealed) rub(e.clientX, e.clientY); });
      cv.addEventListener('pointerup', () => { down = false; });
      cv.addEventListener('pointercancel', () => { down = false; });
    }
  }

  /* ---------------- 2. EXPLORE ---------------- */
  function renderExplore() {
    const root = $('#view-explore');
    root.innerHTML = `
      ${head('Explore', { compose: false })}
      <div class="search-bar">
        ${ICONS.search}
        <input id="exSearch" type="search" value="${esc(state.searchQuery)}" placeholder="Search places, people, posts (try “pondi”)" />
      </div>
      <div id="exSearchResults"></div>
      ${segHtml([{ id: 'map', label: 'Coast Map' }, { id: 'match', label: 'Crew Match' }], state.exploreView, 'ex')}
      <div id="exBody"></div>
    `;
    bindHead(root);

    const inp = $('#exSearch', root);
    const drawSearch = () => {
      const q = state.searchQuery.trim().toLowerCase();
      const box = $('#exSearchResults', root);
      if (!q) { box.innerHTML = ''; return; }
      const alias = q.includes('pondi') ? 'pondy' : q;
      const hits = [];
      state.zones.forEach((z) => {
        if (z.name.toLowerCase().includes(q) || z.vibe.toLowerCase().includes(q)) hits.push({ label: z.name, sub: `${z.km} · Place`, tag: 'Place', kind: 'zone', id: z.id });
      });
      state.posts.forEach((p) => {
        if (p.route.toLowerCase().includes(alias) || p.caption.toLowerCase().includes(q) || p.author.toLowerCase().includes(q)) {
          hits.push({ label: p.route.replace('MAA → ', ''), sub: `by ${p.author}`, tag: 'Post', kind: 'post' });
        }
      });
      D.matches.forEach((m) => {
        if (m.name.toLowerCase().includes(q) || m.route.toLowerCase().includes(alias)) hits.push({ label: `${m.name}, ${m.age}`, sub: m.route, tag: 'Traveller', kind: 'match' });
      });
      box.innerHTML = `<div class="search-results">${
        hits.length ? hits.slice(0, 4).map((h) => `<button class="search-hit" data-hk="${h.kind}" data-hid="${h.id || ''}" type="button"><div><strong>${esc(h.label)}</strong><small style="display:block">${esc(h.sub)}</small></div><span class="search-tag">${h.tag}</span></button>`).join('')
        : `<div class="search-hit" style="cursor:default"><span>Nothing near Chennai for “${esc(state.searchQuery)}” — try “pondi” or “tada”.</span></div>`
      }</div>`;
      $$('.search-hit[data-hk]', box).forEach((el) => el.addEventListener('click', () => {
        const k = el.dataset.hk;
        state.searchQuery = '';
        if (k === 'zone') { state.selectedZoneId = el.dataset.hid; state.exploreView = 'map'; renderExplore(); }
        else if (k === 'match') { state.exploreView = 'match'; renderExplore(); }
        else switchTab('home');
      }));
    };
    inp.addEventListener('input', (e) => { state.searchQuery = e.target.value; drawSearch(); });
    drawSearch();

    $$('[data-ex]', root).forEach((b) => b.addEventListener('click', () => { state.exploreView = b.dataset.ex; A.snap(); renderExplore(); }));
    if (state.exploreView === 'map') renderMap($('#exBody', root));
    else renderMatch($('#exBody', root));
  }

  function renderMap(box) {
    const active = state.zones.find((z) => z.id === state.selectedZoneId) || state.zones[0];
    box.innerHTML = `
      <div class="map-canvas">
        <svg class="map-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M62 0 C59 20, 70 38, 67 56 C65 74, 70 88, 64 100 L100 100 L100 0 Z" fill="var(--accent-soft)" />
          <path d="M62 0 C59 20, 70 38, 67 56 C65 74, 70 88, 64 100" fill="none" stroke="var(--accent)" stroke-width="0.7" opacity="0.7"/>
          <path d="M63 44 Q68 53 68 62 T62 79" fill="none" stroke="var(--pop)" stroke-width="0.5" stroke-dasharray="1.6 1.6" opacity="0.65"/>
        </svg>
        ${state.zones.map((z) => `
          <button class="map-dot ${z.unlocked ? '' : 'locked'} ${z.id === active.id ? 'selected' : ''}"
                  style="left:${z.x}%; top:${z.y}%" data-z="${z.id}" type="button" aria-label="${esc(z.name)}"><i></i></button>
        `).join('')}
        <span class="map-attrib">© OpenStreetMap · OpenFreeMap</span>
      </div>
      <div class="map-card">
        <div>
          <h4>${esc(active.name)}</h4>
          <p>${active.km} · ${active.unlocked ? `${active.travelers} going nearby` : 'Unexplored — unlock it!'}</p>
          <span class="zone-pov">${esc(ZONE_POVS[active.id] || 'Worth the early alarm.')}</span>
        </div>
        ${active.unlocked
          ? `<button class="btn-lip pill-lip js-zgo" type="button">Check in</button>`
          : `<button class="btn-lip pill-lip js-zun" data-z="${active.id}" type="button" style="background:var(--pop); box-shadow:0 4px 0 var(--pop-deep);">Unlock +30</button>`}
      </div>
      <button class="partner-card js-partner" type="button">
        <div><strong>Curated Stay · White Town Loft</strong><small>Partner link · No checkout in v1</small></div>
        <span class="search-tag">Sponsored</span>
      </button>
    `;
    $('.js-partner', box)?.addEventListener('click', () => { A.tick(); toast('Tracked affiliate click (v1)'); });
    $$('.map-dot', box).forEach((d) => d.addEventListener('click', () => { state.selectedZoneId = d.dataset.z; A.tick(); renderMap(box); }));
    $('.js-zgo', box)?.addEventListener('click', () => openComposer(active.name));
    $('.js-zun', box)?.addEventListener('click', (e) => {
      const z = state.zones.find((x) => x.id === e.target.dataset.z);
      if (z && !z.unlocked) {
        z.unlocked = true; state.zonesUnlocked += 1;
        A.reveal(); burst(e.clientX, e.clientY, 24);
        addXp(30, `Unlocked ${z.short}!`, e.clientX, e.clientY - 14);
        renderMap(box);
      }
    });
  }

  const SUNDAY_QUIZ = [
    {
      q: 'Your ideal Sunday starts with…',
      a: { label: '05:00 AM sunrise', sub: 'Empty roads & salt air', tag: 'Early riser' },
      b: { label: '08:00 AM slow café', sub: 'Cold brew & zero rush', tag: 'Slow morning' },
    },
    {
      q: 'How are we getting there?',
      a: { label: 'Motorbike wind', sub: 'Helmet & ECR highway', tag: 'Two-wheel crew' },
      b: { label: 'Window-seat playlist', sub: 'Aux cord & road snacks', tag: 'Road-trip van' },
    },
    {
      q: 'The trip plan looks like…',
      a: { label: 'Zero itinerary', sub: 'Pull over where it feels right', tag: 'Spontaneous' },
      b: { label: 'Loose checklist', sub: '3 anchors & free afternoons', tag: 'Balanced plan' },
    },
  ];
  const TWIN_COUNTS = [24, 11, 5, 3];
  const SEAT_CANDIDATES = {
    s3: [
      { name: 'Ananya I.', meta: '35mm film · Adyar · 94%', tag: 'Photo' },
      { name: 'Kabir S.', meta: 'Drone & stills · OMR · 88%', tag: 'Drone' },
    ],
    s4: [
      { name: 'Meera R.', meta: 'Indies & filter coffee · 91%', tag: 'Vibes' },
      { name: 'Diya S.', meta: 'Acoustic & bakery maps · 89%', tag: 'Chai' },
    ],
  };

  function renderMatch(box) {
    // 1. Sub-mode header (shown after quiz or anytime to jump to 4-Seat Ride)
    const pills = `
      <div class="match-sub-row">
        <div class="match-pills">
          <button class="mp-btn ${state.matchMode === 'twins' ? 'active' : ''}" data-mm="twins" type="button">Route Sync</button>
          <button class="mp-btn ${state.matchMode === 'ride' ? 'active' : ''}" data-mm="ride" type="button">4-Seat Ride</button>
        </div>
        ${state.matchMode === 'twins' && state.quizDone
          ? `<button class="quiz-skip js-rq" style="margin:0" type="button">Redo vibe</button>`
          : `<span style="font-size:11px; font-weight:700; color:var(--accent)">${TWIN_COUNTS[Math.min(state.quizStep, 3)]} match</span>`}
      </div>
    `;

    if (state.matchMode === 'ride') {
      renderRidePuzzle(box, pills);
      return;
    }

    // 2. Step 1: 3-Tap "Pick Your Sunday" Micro-Scenario Quiz
    if (!state.quizDone) {
      const q = SUNDAY_QUIZ[state.quizStep];
      box.innerHTML = `
        ${pills}
        <div class="quiz-wrap">
          <div class="quiz-top">
            <span class="twin-counter pop">${TWIN_COUNTS[state.quizStep]} nearby</span>
            <div class="quiz-dots">${SUNDAY_QUIZ.map((_, i) => `<i class="${i <= state.quizStep ? 'on' : ''}"></i>`).join('')}</div>
          </div>
          <h3 class="quiz-q">${esc(q.q)}</h3>
          <div class="quiz-choices">
            <button class="choice-card js-qch" data-tag="${esc(q.a.tag)}" type="button">
              <strong>${esc(q.a.label)}</strong><small>${esc(q.a.sub)}</small>
            </button>
            <button class="choice-card js-qch" data-tag="${esc(q.b.tag)}" type="button">
              <strong>${esc(q.b.label)}</strong><small>${esc(q.b.sub)}</small>
            </button>
          </div>
          <button class="quiz-skip js-qskip" type="button">Skip to Route Sync →</button>
        </div>
      `;
      bindMatchPills(box);
      $('.js-qskip', box).addEventListener('click', () => { state.quizDone = true; A.tick(); renderMatch(box); });
      $$('.js-qch', box).forEach((b) => b.addEventListener('click', (e) => {
        state.quizPicks.push(b.dataset.tag);
        haptic(12); A.hype(); burst(e.clientX, e.clientY, 14);
        if (state.quizStep < SUNDAY_QUIZ.length - 1) {
          state.quizStep += 1;
        } else {
          state.quizDone = true;
          addXp(15, '3 Trip Twins found!');
        }
        renderMatch(box);
      }));
      return;
    }

    // 3. Step 2: Route Sync + Vibe-First Hold-to-Unblur Card
    const m = D.matches[state.matchIndex % D.matches.length];
    const isRev = !!state.revealedIds[m.id];
    const sharedTags = [...new Set([...state.quizPicks.slice(0, 2), ...m.mutual])].slice(0, 3);
    const origin = m.name === 'Ananya' ? 'Thiruvanmiyur' : m.name === 'Meera' ? 'OMR' : 'Nungambakkam';
    const dest = m.route.includes('PONDY') ? 'Pondy' : m.route.includes('COVELONG') ? 'Covelong' : 'Yelagiri';

    box.innerHTML = `
      ${pills}
      <article class="sync-card">
        <div class="sync-photo-box ${isRev ? 'unblurred' : ''}" id="syncPhotoBox">
          <div class="sync-photo" style="background-image:url('${m.image}'), ${m.fallbackGrad}"></div>
          <div class="sync-top">
            <span class="overlap-badge">${m.compat}% route overlap</span>
            <span class="overlap-badge" style="color:#fff">Verified</span>
          </div>
          <div class="frosted-pitch">
            <p>“${esc(m.bio)}”</p>
            <span class="frosted-name">${isRev ? `${esc(m.name)}, ${m.age} · ${esc(m.city)}` : `${esc(m.rank)} · Hold below to unblur`}</span>
          </div>
        </div>

        <div class="route-svg-wrap">
          <div class="route-labels">
            <span>You: Adyar → <b>${dest}</b></span>
            <span>${esc(m.name)}: ${origin} → <b>${dest}</b></span>
          </div>
          <svg viewBox="0 0 300 42" width="100%" height="42" aria-hidden="true">
            <path id="rtA" d="M12 10 Q150 ${isRev ? 21 : 6} 288 21" fill="none" stroke="var(--accent)" stroke-width="${isRev ? 2.6 : 1.8}" ${isRev ? '' : 'stroke-dasharray="5 5"'}/>
            <path id="rtB" d="M12 32 Q150 ${isRev ? 21 : 36} 288 21" fill="none" stroke="${isRev ? 'var(--accent)' : 'var(--pop)'}" stroke-width="${isRev ? 2.6 : 1.8}" ${isRev ? '' : 'stroke-dasharray="5 5"'}/>
            <circle cx="12" cy="10" r="4" fill="var(--accent)"/>
            <circle cx="12" cy="32" r="4" fill="${isRev ? 'var(--accent)' : 'var(--pop)'}"/>
            <circle cx="288" cy="21" r="6" fill="var(--accent)"/>
          </svg>
        </div>

        <div class="sync-body">
          <div class="sync-shared">
            ${sharedTags.map((t) => `<span class="shared-pill">${esc(t)}</span>`).join('')}
          </div>
          <button class="hold-sync-btn ${isRev ? 'done' : ''}" id="holdSyncBtn" type="button">
            <div class="hold-sync-fill" id="holdSyncFill"></div>
            <span>${isRev ? `Routes synced with ${esc(m.name)} — Say hey →` : 'Hold to unblur & sync routes'}</span>
          </button>
          <div class="sync-foot-btns">
            <button class="quiz-skip js-snext" style="margin:0" type="button">Skip → next twin</button>
            <button class="quiz-skip js-sprev" style="margin:0" type="button">← Previous</button>
          </div>
        </div>
      </article>
    `;

    bindMatchPills(box);
    $('.js-rq', box)?.addEventListener('click', () => { state.quizDone = false; state.quizStep = 0; state.quizPicks = []; A.tick(); renderMatch(box); });
    $('.js-snext', box).addEventListener('click', () => { state.matchIndex = (state.matchIndex + 1) % D.matches.length; A.swipe(1); renderMatch(box); });
    $('.js-sprev', box).addEventListener('click', () => { state.matchIndex = (state.matchIndex - 1 + D.matches.length) % D.matches.length; A.swipe(-1); renderMatch(box); });

    const btn = $('#holdSyncBtn', box);
    const fill = $('#holdSyncFill', box);
    const photo = $('.sync-photo', box);
    const pbox = $('#syncPhotoBox', box);

    if (isRev) {
      btn.addEventListener('click', () => openMatchModal(m));
      return;
    }

    let raf = null, t0 = 0, down = false, lastTick = 0;
    const cancel = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = null; down = false;
      btn.classList.remove('charging');
      fill.style.width = '0%';
      if (!state.revealedIds[m.id]) photo.style.filter = 'blur(22px) saturate(1.1)';
    };
    const step = (cx, cy) => {
      const pct = Math.min(1, (performance.now() - t0) / 680);
      fill.style.width = `${pct * 100}%`;
      photo.style.filter = `blur(${Math.round(22 * (1 - pct))}px) saturate(${1.1 - pct * 0.05})`;
      if (performance.now() - lastTick > 110) { A.chargeTick(pct); lastTick = performance.now(); }
      if (pct >= 1) {
        down = false; cancelAnimationFrame(raf); raf = null;
        state.revealedIds[m.id] = true;
        pbox.classList.add('unblurred');
        A.reveal(); haptic([16, 28, 22]); nudge();
        burst(cx, cy, 30);
        if (m.willMatch) {
          renderMatch(box);
          setTimeout(() => openMatchModal(m), 380);
        } else {
          addXp(15, `Route invite sent to ${m.name}`);
          renderMatch(box);
        }
        return;
      }
      if (down) raf = requestAnimationFrame(() => step(cx, cy));
    };
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault(); A.unlock();
      down = true; t0 = performance.now(); lastTick = 0; btn.classList.add('charging');
      const cx = e.clientX, cy = e.clientY;
      raf = requestAnimationFrame(() => step(cx, cy));
    });
    btn.addEventListener('pointerup', cancel);
    btn.addEventListener('pointercancel', cancel);
    btn.addEventListener('pointerleave', cancel);
  }

  function renderRidePuzzle(box, pills) {
    const filled = state.rideSeats.filter((s) => s.filled).length;
    const isFull = filled === state.rideSeats.length;
    const activeSeat = state.rideSeats.find((s) => s.id === state.pickedSeat && !s.filled);
    const cands = activeSeat ? (SEAT_CANDIDATES[activeSeat.id] || []) : [];

    box.innerHTML = `
      ${pills}
      <div class="ride-card">
        <div class="ride-head">
          <h4>Pondy Dawn Ride</h4>
          <small>${filled}/4 seats filled</small>
        </div>
        <div class="seat-grid">
          ${state.rideSeats.map((s) => `
            <button class="seat-slot ${s.filled ? (s.initial ? '' : 'filled-new') : 'open'} ${state.pickedSeat === s.id ? 'picked' : ''}"
                    data-seat="${s.id}" type="button">
              <span class="seat-role">${esc(s.role)}</span>
              <span class="seat-who">${s.filled ? esc(s.who) : '+ Fill seat'}</span>
            </button>
          `).join('')}
        </div>

        ${activeSeat ? `
          <div style="margin-top:4px;">
            <span style="font-size:11.5px; color:var(--ink-2); font-weight:600;">Pick a ${esc(activeSeat.role.toLowerCase())}</span>
            ${cands.map((c) => `
              <div class="seat-pick-row">
                <div><strong>${esc(c.name)}</strong><small>${esc(c.meta)}</small></div>
                <button class="btn-lip pill-lip js-seat-assign" data-name="${esc(c.name)}" type="button" style="padding:7px 12px; font-size:11.5px;">Seat</button>
              </div>
            `).join('')}
          </div>
        ` : isFull
          ? `<div class="squad-full-banner">Squad full — ready to roll Saturday 05:15!</div>`
          : `<p style="margin:2px 0 0; font-size:12px; color:var(--ink-2); text-align:center;">Tap a dashed open seat to build your crew.</p>`}
      </div>
    `;

    bindMatchPills(box);
    $$('[data-seat]', box).forEach((b) => b.addEventListener('click', () => {
      const s = state.rideSeats.find((x) => x.id === b.dataset.seat);
      if (!s || s.filled) { A.tick(); toast(`${s.who} · Locked in`); return; }
      state.pickedSeat = s.id; A.snap(); renderRidePuzzle(box, pills);
    }));
    $$('.js-seat-assign', box).forEach((b) => b.addEventListener('click', (e) => {
      const s = state.rideSeats.find((x) => x.id === state.pickedSeat);
      if (!s) return;
      s.filled = true; s.who = b.dataset.name; state.pickedSeat = null;
      A.stamp(); haptic([14, 24, 16]); burst(e.clientX, e.clientY, 22);
      const nowFull = state.rideSeats.every((x) => x.filled);
      addXp(nowFull ? 40 : 25, nowFull ? 'Squad full!' : `${s.who} seated!`);
      if (nowFull) unlockStamp('st-mat');
      renderMatch(box);
    }));
  }

  function bindMatchPills(box) {
    $$('[data-mm]', box).forEach((b) => b.addEventListener('click', () => {
      state.matchMode = b.dataset.mm; A.snap(); renderMatch(box);
    }));
  }

  /* ---------------- 3. TRIPS ---------------- */
  function renderTrips() {
    const root = $('#view-trips');
    const t = state.trip;
    const total = Math.max(1, t.poll.totalVotes);
    const activeAi = t.aiPrompts.find((x) => x.id === state.aiPick) || t.aiPrompts[0];

    let body = '';
    if (state.tripView === 'plan') {
      const packKeys = Object.keys(state.packed);
      const packedDone = packKeys.filter((k) => state.packed[k]).length;
      body = `
        <div class="weather-strip">
          <div><strong>27°C</strong> · Salt breeze &amp; clear coast</div>
          <span>Light jacket</span>
        </div>
        ${t.itinerary.map((it) => `
          <div class="itin-row">
            <span class="itin-time">${esc(it.day)} · ${esc(it.time)}</span>
            <span>${esc(it.title)}</span>
          </div>
        `).join('')}
        <div class="pack-row">
          ${packKeys.map((k) => `<button class="pack-chip ${state.packed[k] ? 'packed' : ''}" data-pk="${esc(k)}" type="button">${state.packed[k] ? '✓ ' : ''}${esc(k)}</button>`).join('')}
          <span style="margin-left:auto; align-self:center; font-size:11px; color:var(--ink-3); font-weight:600;">${packedDone}/${packKeys.length} ready</span>
        </div>
      `;
    } else if (state.tripView === 'poll') {
      body = `
        <p style="margin:0 0 12px; font-family:var(--font-display); font-size:16px; font-weight:700;">${esc(t.poll.question)}</p>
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
            <small>${ex.settled ? 'All good with ' + ex.to : `${ex.youOwe} to ${ex.to}`}</small>
          </div>
          ${ex.settled ? `<span class="done-tag">Settled ✓</span>` : `<button class="btn-lip pill-lip js-set" data-e="${ex.id}" type="button">Settle</button>`}
        </div>
      `).join('');
    } else {
      body = `
        <div class="guide-chips">
          ${t.aiPrompts.map((p) => `<button class="g-chip ${p.id === activeAi.id ? 'active' : ''}" data-ai="${p.id}" type="button">${esc(p.label)}</button>`).join('')}
        </div>
        <div class="guide-card">
          ${esc(activeAi.reply)}
          <div style="margin-top:14px;"><button class="btn-lip pill-lip js-add-ai" data-ai="${activeAi.id}" type="button">Add to plan</button></div>
        </div>
      `;
    }

    root.innerHTML = `
      ${head('Trips', { compose: true })}
      <div class="trip-summary">
        <div class="trip-route-line"><h2>MAA → PND</h2><span class="trip-badge">${esc(t.countdown)}</span></div>
        <div class="trip-sub-row">
          <div class="mini-stack">${t.crew.map((c) => `<div>${c.initials}</div>`).join('')}</div>
          <small>${esc(t.dates)} · ${esc(t.budget)}</small>
        </div>
        <div class="trip-links">
          <button class="mini-link js-open-sq" type="button">Group chat</button>
          <button class="mini-link js-open-gal" type="button">Gallery (4)</button>
        </div>
      </div>
      ${segHtml([{ id: 'plan', label: 'Plan' }, { id: 'poll', label: 'Poll' }, { id: 'split', label: 'Split' }, { id: 'guide', label: 'Guide' }], state.tripView, 'tv')}
      ${body}
    `;

    bindHead(root);
    bindTilt($('.trip-summary', root));
    $('.js-open-sq', root)?.addEventListener('click', () => { A.snap(); switchTab('chat'); openThread('c-squad'); });
    $('.js-open-gal', root)?.addEventListener('click', () => { A.tick(); openGallery(); });
    $$('[data-pk]', root).forEach((b) => b.addEventListener('click', (e) => {
      const k = b.dataset.pk;
      state.packed[k] = !state.packed[k];
      haptic(10);
      if (state.packed[k]) { A.hype(); burst(e.clientX, e.clientY, 10); toast(`${k} packed!`); }
      else A.tick();
      renderTrips();
    }));
    $$('[data-tv]', root).forEach((b) => b.addEventListener('click', () => { state.tripView = b.dataset.tv; A.snap(); renderTrips(); }));
    $$('[data-p]', root).forEach((b) => b.addEventListener('click', (e) => {
      const id = b.dataset.p; if (t.poll.votedId === id) return;
      if (t.poll.votedId) { const prev = t.poll.options.find((x) => x.id === t.poll.votedId); if (prev) prev.votes = Math.max(0, prev.votes - 1); t.poll.totalVotes--; }
      const opt = t.poll.options.find((x) => x.id === id); if (opt) opt.votes++;
      t.poll.votedId = id; t.poll.totalVotes++;
      A.hype(); burst(e.clientX, e.clientY, 18); unlockStamp('st-pol');
      addXp(10, 'Vote locked!', e.clientX, e.clientY - 14); renderTrips();
    }));
    $$('.js-set', root).forEach((b) => b.addEventListener('click', (e) => {
      const ex = t.expenses.find((x) => x.id === b.dataset.e); if (!ex) return;
      ex.settled = true; A.stamp(); burst(e.clientX, e.clientY, 18);
      addXp(15, 'Settled!', e.clientX, e.clientY - 14); renderTrips();
    }));
    $$('[data-ai]', root).forEach((b) => {
      if (b.classList.contains('js-add-ai')) {
        b.addEventListener('click', (e) => {
          const p = t.aiPrompts.find((x) => x.id === b.dataset.ai);
          if (p && !t.itinerary.some((i) => i.title === p.itineraryAdd.title)) {
            t.itinerary.push(p.itineraryAdd);
            A.hype(); burst(e.clientX, e.clientY, 16);
            addXp(15, 'Added to Plan!', e.clientX, e.clientY - 14);
            state.tripView = 'plan'; renderTrips();
          } else {
            A.tick(); toast('Already in Plan');
          }
        });
        return;
      }
      b.addEventListener('click', () => { state.aiPick = b.dataset.ai; A.tick(); renderTrips(); });
    });
  }

  /* ---------------- 4. CHAT ---------------- */
  function renderChat() {
    const root = $('#view-chat');
    const req = state.pendingRequest;
    root.innerHTML = `
      ${head('Chat', { compose: false })}
      ${req ? `
        <div class="req-card">
          <div>
            <strong>${esc(req.name)} · Travel request</strong>
            <small>${esc(req.route)} — “${esc(req.note)}”</small>
          </div>
          <button class="btn-lip pill-lip js-acc-req" type="button" style="padding:7px 12px; font-size:11.5px;">Accept</button>
        </div>
      ` : ''}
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
    $('.js-acc-req', root)?.addEventListener('click', (e) => {
      state.chats.unshift({ id: 'c-req', name: req.name, sub: req.note, time: 'now', unread: 1, initials: 'SR', group: false, messages: [{ from: 'them', text: req.note }], replies: ['Awesome, see you at the toll!'] });
      state.pendingRequest = null;
      A.hype(); burst(e.clientX, e.clientY, 14); toast('Request accepted'); syncBadge(); renderChat();
    });
    $$('[data-c]', root).forEach((b) => b.addEventListener('click', () => { A.snap(); openThread(b.dataset.c); }));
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
      <div class="thread-head"><button class="circle-btn js-cl" type="button">${ICONS.back}</button><strong style="font-family:var(--font-display); font-size:17px">${esc(c.name)}</strong></div>
      <div class="thread-msgs"></div>
      <div class="composer-bar"><input id="tIn" type="text" placeholder="Say hey…" /><button class="btn-lip compose-btn" id="tSend" type="button">${ICONS.up}</button></div>
    `;
    ov.classList.remove('hidden'); draw();
    const send = (txt) => {
      const v = txt.trim(); if (!v) return;
      c.messages.push({ from: 'me', text: v }); c.sub = v; c.time = 'now';
      A.snap(); draw();
      const box = $('.thread-msgs', ov);
      const typing = document.createElement('div');
      typing.className = 'bubble b-them';
      typing.innerHTML = `<span class="typing-dots"><i></i><i></i><i></i></span>`;
      box.appendChild(typing); box.scrollTop = box.scrollHeight;
      setTimeout(() => {
        typing.remove();
        const fallback = pick(c.replies) || 'Count me in!';
        const rep = smartReply(v, fallback);
        c.messages.push({ from: 'them', text: rep }); c.sub = rep; draw(); A.hype();
      }, 900);
    };
    $('.js-cl', ov).addEventListener('click', () => { ov.classList.add('hidden'); renderChat(); });
    $('#tSend', ov).addEventListener('click', () => { const i = $('#tIn', ov); send(i.value); i.value = ''; });
    $('#tIn', ov).addEventListener('keydown', (e) => { if (e.key === 'Enter') { send(e.target.value); e.target.value = ''; } });
    if (auto) send(auto);
  }

  /* ---------------- 5. PASSPORT ---------------- */
  function renderProfile() {
    const root = $('#view-profile');
    const r = rank(), unlocked = state.stamps.filter((s) => s.unlocked).length;
    const circ = 2 * Math.PI * 41, off = circ * (1 - xpPct() / 100);

    root.innerHTML = `
      ${head('Profile', { compose: false, more: true })}
      <div class="profile-hero">
        <div class="xp-ring">
          <svg viewBox="0 0 92 92">
            <circle cx="46" cy="46" r="41" fill="none" stroke="var(--line)" stroke-width="5"/>
            <circle cx="46" cy="46" r="41" fill="none" stroke="var(--accent)" stroke-width="5"
                    stroke-dasharray="${circ}" stroke-dashoffset="${off}" stroke-linecap="round"/>
          </svg>
          <div class="xp-ring-in">${esc(D.user.avatarInitials)}</div>
        </div>
        <h2>${esc(D.user.name)}</h2>
        <p>Level ${r.level} · ${esc(r.title)} · 4.9 positive reviews</p>
        <span class="v-pill">DigiLocker Verified</span>
      </div>

      <div class="stat-trio">
        <div><strong>${state.xp}</strong><span>XP</span></div>
        <div><strong>${unlocked}/${state.stamps.length}</strong><span>Stamps</span></div>
        <div><strong>${state.zonesUnlocked}</strong><span>Zones</span></div>
      </div>

      ${(() => {
        const nxt = nextRank();
        const left = Math.max(0, nxt.minXp - state.xp);
        return left > 0
          ? `<p class="next-goal"><strong>${left} XP</strong> to ${esc(nxt.title)} — ${Math.ceil(left / 40)} check-ins away.</p>`
          : `<p class="next-goal">Top rank unlocked — <strong>Legend of TN</strong>.</p>`;
      })()}

      <h4 class="stamp-sec-title">Tap a stamp for its memory</h4>
      <div class="stamp-grid">
        ${state.stamps.map((s) => `
          <button class="st-item ${s.unlocked ? 'on' : ''}" data-stid="${s.id}" data-st="${esc(s.title)}" data-on="${s.unlocked}" type="button">
            <span class="st-disc">${s.unlocked ? esc(s.code.split('-')[0]) : '?'}</span>
            <span>${esc(s.title.split(' ')[0])}</span>
          </button>
        `).join('')}
      </div>
    `;
    bindHead(root);
    bindTilt($('.profile-hero', root));
    $$('.st-item', root).forEach((el) => {
      el.addEventListener('click', (e) => {
        if (el.dataset.on === 'true') {
          el.classList.remove('spin'); void el.offsetWidth; el.classList.add('spin');
          A.hype(); haptic(12); burst(e.clientX, e.clientY, 12);
          toast(STAMP_MEMORIES[el.dataset.stid] || `${el.dataset.st} · Unlocked`, 2400);
        } else {
          A.tick();
          toast(STAMP_MEMORIES[el.dataset.stid] || 'Explore to unlock this stamp', 2200);
        }
      });
    });
  }

  /* ---------------- Overlays ---------------- */
  function openStory(id) {
    const d = state.departures.find((x) => x.id === id); if (!d) return;
    const ov = $('#storyOverlay');
    let kind = 'story';
    const draw = () => {
      ov.innerHTML = `
        <div class="story-view" style="background-image:url('${d.image}'), ${d.fallbackGrad}">
          <div>
            <div class="story-line"><i></i></div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-family:var(--font-display); font-size:16px">${esc(d.host)} · ${kind === 'reel' ? 'Reel 0:18' : 'Story'}</strong>
              <div style="display:flex; gap:6px;">
                <button class="mini-link js-sk" type="button" style="background:rgba(0,0,0,0.45); color:#fff; border-color:rgba(255,255,255,0.25); padding:5px 10px;">${kind === 'story' ? 'Reel' : 'Story'}</button>
                <button class="circle-btn js-cl" type="button" style="background:rgba(0,0,0,0.4); color:#fff; border-color:transparent">${ICONS.x}</button>
              </div>
            </div>
          </div>
          <div>
            <h2 style="margin:0 0 6px; font-family:var(--font-display); font-size:32px; font-weight:800; letter-spacing:-0.03em">${esc(d.label)}</h2>
            <p style="margin:0 0 14px; font-size:13.5px; opacity:0.88">${esc(d.note)}</p>
            <div class="react-row">
              <button class="react-pill js-rk" data-w="HYPE!" type="button">Hype</button>
              <button class="react-pill js-rk" data-w="PINNED" type="button">Pin it</button>
              <button class="react-pill js-rk" data-w="ME TOO!" type="button">Me too</button>
            </div>
            <button class="btn-lip cta js-req" type="button">Request seat (+15 XP)</button>
          </div>
        </div>
      `;
      $('.js-cl', ov).addEventListener('click', () => ov.classList.add('hidden'));
      $('.js-sk', ov).addEventListener('click', () => { kind = kind === 'story' ? 'reel' : 'story'; A.tick(); draw(); });
      $$('.js-rk', ov).forEach((rb) => rb.addEventListener('click', (e) => {
        haptic(12); A.hype(); burst(e.clientX, e.clientY, 16); stickerPop(e.clientX, e.clientY - 26, rb.dataset.w);
      }));
      $('.js-req', ov).addEventListener('click', (e) => { A.hype(); burst(e.clientX, e.clientY, 22); addXp(15, 'Seat requested!'); ov.classList.add('hidden'); });
    };
    draw();
    ov.classList.remove('hidden');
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
        <h3>You’re matched!</h3>
        <p>You and ${esc(m.name)} are both eyeing ${esc(m.route)}</p>
        <p class="match-pov">“${esc(m.bio)}”</p>
        ${m.icebreakers.slice(0, 2).map((ic) => `<button class="ice-btn" data-ice="${esc(ic)}" type="button">${esc(ic)}</button>`).join('')}
        <button class="plain-act js-cl" type="button" style="margin:8px auto 0;">Keep swiping</button>
      </div>
    `;
    ov.classList.remove('hidden');
    A.match();
    const r = $('#phoneScreen').getBoundingClientRect();
    burstLocal(r.width / 2, r.height * 0.44, 36);
    unlockStamp('st-mat'); addXp(75, `Matched ${m.name}!`);
    const cid = `c-match-${m.id}`;
    if (!state.chats.some((c) => c.id === cid)) {
      state.chats.unshift({ id: cid, name: m.name, sub: `Matched · ${m.route}`, time: 'now', unread: 1, initials: m.initials, group: false, messages: [{ from: 'them', text: `Hey! Stoked for ${m.route}!` }], replies: ['Count me in!'] });
      syncBadge();
    }
    $('.js-cl', ov).addEventListener('click', () => ov.classList.add('hidden'));
    $$('[data-ice]', ov).forEach((b) => b.addEventListener('click', () => { ov.classList.add('hidden'); switchTab('chat'); openThread(cid, b.dataset.ice); }));
  }

  function openComposer(preset = 'Mahabalipuram') {
    const ov = $('#composerOverlay');
    const spots = ['Mahabalipuram', 'Besant Nagar', 'Pulicat', 'Pondicherry'];
    const vibes = ['COAST', 'DAWN', 'CAFE', 'CAMP'];
    let spot = spots.find((s) => preset.includes(s)) || spots[0], mode = 'solo', vibe = 'COAST';

    ov.classList.remove('overlay-center');
    ov.innerHTML = `
      <div class="sheet">
        <div class="grab"></div>
        <div class="sheet-head"><h3>Drop a check-in</h3><button class="circle-btn js-cl" type="button">${ICONS.x}</button></div>
        <div class="guide-chips">${spots.map((s) => `<button class="g-chip ${s === spot ? 'active' : ''}" data-sp="${s}" type="button">${s}</button>`).join('')}</div>
        <div class="guide-chips">${vibes.map((v) => `<button class="g-chip ${v === vibe ? 'active' : ''}" data-vb="${v}" type="button">${v}</button>`).join('')}</div>
        ${segHtml([{ id: 'solo', label: 'Solo' }, { id: 'group', label: 'Group' }], mode, 'cm')}
        <div class="inspire-row"><span style="font-size:11.5px; color:var(--ink-2); font-weight:600;">Field note</span><button class="inspire-btn js-inspire" type="button">Inspire me</button></div>
        <textarea class="field-ta" id="cNote">Early coastal light before the city woke up.</textarea>
        <button class="btn-lip cta" id="cGo" type="button">Post &amp; Stamp (+40 XP)</button>
      </div>
    `;
    ov.classList.remove('hidden');
    $('.js-cl', ov).addEventListener('click', () => ov.classList.add('hidden'));
    $('.js-inspire', ov).addEventListener('click', () => {
      $('#cNote', ov).value = pick(INSPIRE_LINES);
      A.snap(); haptic(10);
    });
    $$('[data-sp]', ov).forEach((b) => b.addEventListener('click', () => { spot = b.dataset.sp; $$('[data-sp]', ov).forEach((x) => x.classList.toggle('active', x === b)); A.tick(); haptic(8); }));
    $$('[data-vb]', ov).forEach((b) => b.addEventListener('click', () => { vibe = b.dataset.vb; $$('[data-vb]', ov).forEach((x) => x.classList.toggle('active', x === b)); A.tick(); haptic(8); }));
    $$('[data-cm]', ov).forEach((b) => b.addEventListener('click', () => {
      mode = b.dataset.cm;
      const th = $('.seg-thumb', ov);
      if (th) th.style.transform = `translateX(${mode === 'group' ? 100 : 0}%)`;
      $$('[data-cm]', ov).forEach((x) => x.classList.toggle('active', x === b));
      A.snap(); haptic(10);
    }));
    $('#cGo', ov).addEventListener('click', () => {
      state.posts.unshift({
        id: 'p-' + Date.now(), mode, author: D.user.name, route: `MAA → ${spot}`, distance: 'Just now',
        caption: $('#cNote', ov).value.trim() || 'Checked in live.',
        image: spot === 'Pondicherry' ? './assets/post_pondy.jpg' : spot === 'Pulicat' ? './assets/mystery_pulicat.jpg' : spot === 'Besant Nagar' ? './assets/post_cafe.jpg' : './assets/post_ecr.jpg',
        fallbackGrad: 'linear-gradient(135deg,#123834,#1b2b2b)',
        hypes: 1, hyped: true, overhyped: false, saved: false, stampCount: 1, comments: [],
      });
      ov.classList.add('hidden');
      unlockStamp('st-chk');
      stampFeedback(spot, `${vibe} STAMP`);
      addXp(40, `Stamped ${spot}!`);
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
            ${p.comments.length ? p.comments.map((c) => `<div style="padding:10px 0; border-bottom:1px solid var(--line); font-size:13px;"><strong>${esc(c.author)}</strong> <span style="color:var(--ink-2)">${esc(c.text)}</span></div>`).join('') : `<p style="font-size:13px; color:var(--ink-2)">Start the thread!</p>`}
          </div>
          <div class="composer-bar" style="border-top:none; padding-top:0"><input id="cmIn" type="text" placeholder="Drop a note…" /><button class="btn-lip compose-btn" id="cmGo" type="button">${ICONS.up}</button></div>
        </div>
      `;
      $('.js-cl', ov).addEventListener('click', () => ov.classList.add('hidden'));
      $('#cmGo', ov).addEventListener('click', () => {
        const v = $('#cmIn', ov).value.trim(); if (!v) return;
        p.comments.push({ author: 'You', text: v, time: 'now' });
        A.hype(); draw(); renderHome();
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
          <button class="sos-hold ${state.sosTriggered ? 'active' : ''}" id="sHold" type="button"><div class="sos-fill" id="sFill"></div><span>${state.sosTriggered ? 'Alert preview active · Tap to reset' : 'Hold to preview SOS'}</span></button>
          <div class="sos-row"><span>Live location share</span><button class="sw ${state.sosSharing ? 'on' : ''}" id="sSh" type="button"><i></i></button></div>
          ${state.sosSharing ? `<div class="sos-row"><span style="font-size:12px; color:var(--ink-2)">Private tracking link · no-store</span><span class="search-tag">Active</span></div>` : ''}
          <div class="sos-row"><span>Check-in timer</span><button class="sw ${state.sosTimer ? 'on' : ''}" id="sTm" type="button"><i></i></button></div>
          <div class="sos-row"><span>Emergency contacts</span><small style="color:var(--ink-2)">Amma · Karthik</small></div>
          <div class="sos-row" style="border-bottom:none"><span>Emergency hotline</span><strong style="color:var(--sos)">112</strong></div>
          <p class="util-note">Sends push + SMS + 112 dialer together. Never blocked by maintenance mode or remote config.</p>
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

  /* ---------------- Utility Sheets (Spec Completeness without Clutter) ---------------- */
  function openUtil(title, bodyHtml, onBind = null) {
    const ov = $('#utilOverlay');
    ov.classList.remove('overlay-center');
    ov.innerHTML = `<div class="sheet"><div class="grab"></div><div class="sheet-head"><h3>${title}</h3><button class="circle-btn js-cl" type="button">${ICONS.x}</button></div>${bodyHtml}</div>`;
    ov.classList.remove('hidden');
    $('.js-cl', ov).addEventListener('click', () => ov.classList.add('hidden'));
    if (onBind) onBind(ov);
  }

  function openNotifs() {
    state.hasUnreadNotif = false;
    openUtil('Notifications', `
      <div class="util-row"><div>Ananya matched your route<small>MAA → PND · 4m ago</small></div><span class="search-tag">Match</span></div>
      <div class="util-row"><div>Karthik voted on Sunday sunrise<small>Pondy Dawn Ride · 22m ago</small></div></div>
      <div class="util-row"><div>Daily Secret Spot is ready<small>Pulicat region · +50 XP</small></div></div>
    `, () => renderHome());
  }

  function openModerationSheet(author) {
    openUtil(`Options · ${esc(author)}`, `
      <button class="util-row js-act" data-msg="Report sent to moderation queue" type="button"><div>Report content<small>Reviewed in admin panel</small></div></button>
      <button class="util-row js-act" data-msg="Blocked ${esc(author)}" type="button"><div>Block traveller<small>Hides posts, matches &amp; chats</small></div></button>
    `, (ov) => {
      $$('.js-act', ov).forEach((b) => b.addEventListener('click', () => { A.tick(); toast(b.dataset.msg); ov.classList.add('hidden'); }));
    });
  }

  function openGallery() {
    openUtil('Shared Gallery', `
      <div class="gal-grid">
        <div class="gal-tile" style="background-image:url('./assets/post_ecr.jpg')"></div>
        <div class="gal-tile" style="background-image:url('./assets/post_pondy.jpg')"></div>
        <div class="gal-tile" style="background-image:url('./assets/post_camp.jpg')"></div>
        <div class="gal-tile" style="background-image:url('./assets/post_cafe.jpg')"></div>
      </div>
      <p class="util-note">Private to trip members · EXIF GPS stripped on upload.</p>
    `);
  }

  function openAuthPreview() {
    openUtil('Sign in &amp; 18+ Gate', `
      <p class="util-note" style="margin-top:0; margin-bottom:14px;">Known the Unknown — Chennai launch, 18+ verified community. Own NestJS auth with rotating sessions.</p>
      <button class="btn-lip cta js-auth-go" type="button" style="margin-bottom:9px;">Continue with Phone OTP</button>
      <button class="mini-link js-auth-go" type="button" style="width:100%; padding:12px; margin-bottom:8px;">Continue with Google</button>
      <button class="mini-link js-auth-go" type="button" style="width:100%; padding:12px;">Continue with Email OTP</button>
      <p class="util-note">By continuing you confirm you are 18+ and accept DPDP 2023 per-purpose consent.</p>
    `, (ov) => {
      $$('.js-auth-go', ov).forEach((b) => b.addEventListener('click', () => { A.hype(); toast('Session restored'); ov.classList.add('hidden'); }));
    });
  }

  function openProfileMenu() {
    openUtil('Account &amp; Trust', `
      <button class="util-row js-m-auth" type="button"><div>Sign in &amp; 18+ Onboarding<small>Phone OTP, Email OTP, Google</small></div><span>→</span></button>
      <button class="util-row js-m-kyc" type="button"><div>DigiLocker Verification<small>Aadhaar never stored · selfie purged</small></div><span class="search-tag">Verified</span></button>
      <button class="util-row js-m-rev" type="button"><div>Positive-Only Reviews (6)<small>4.9★ · No public safety score</small></div><span>→</span></button>
      <button class="util-row js-m-priv" type="button"><div>Privacy &amp; Data Deletion<small>DPDP 2023 export &amp; purge</small></div><span>→</span></button>
    `, (ov) => {
      $('.js-m-auth', ov).addEventListener('click', openAuthPreview);
      $('.js-m-kyc', ov).addEventListener('click', () => { A.tick(); toast('Verified via DigiLocker + liveness'); });
      $('.js-m-rev', ov).addEventListener('click', () => openUtil('Reviews', `<div class="util-row"><div>“Always on time &amp; super chill rider.”<small>Karthik M. · Pondy Ride</small></div></div><div class="util-row"><div>“Best sunrise coffee picks in Chennai.”<small>Diya S. · Besant Dusk</small></div></div><p class="util-note">Double-blind after trips · positive-only public display.</p>`));
      $('.js-m-priv', ov).addEventListener('click', () => { A.tick(); toast('DPDP export & deletion ready'); });
    });
  }

  function openEnergyPicker() {
    openUtil('What’s your travel energy?', `
      <p class="util-note" style="margin-top:-6px; margin-bottom:14px;">Pick a mood — we’ll point you to your next best move.</p>
      <div class="mood-grid">
        <button class="mood-tile" data-go="drop" type="button"><strong>Quiet coast</strong><small>Hidden lagoon before 7 AM</small></button>
        <button class="mood-tile" data-go="match" type="button"><strong>New crew</strong><small>Meet verified riders</small></button>
        <button class="mood-tile" data-go="trips" type="button"><strong>Weekend plan</strong><small>Pondy poll &amp; packing</small></button>
        <button class="mood-tile" data-go="checkin" type="button"><strong>Drop a pin</strong><small>Stamp where you are now</small></button>
      </div>
    `, (ov) => {
      $$('.mood-tile', ov).forEach((b) => b.addEventListener('click', (e) => {
        ov.classList.add('hidden');
        addXp(10, 'Energy set!', e.clientX, e.clientY - 12);
        const go = b.dataset.go;
        if (go === 'drop') openDailyDrop();
        else if (go === 'match') { state.exploreView = 'match'; switchTab('explore'); }
        else if (go === 'trips') { state.tripView = 'plan'; switchTab('trips'); }
        else openComposer();
      }));
    });
  }

  /* ---------------- Nav & Boot ---------------- */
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

    $$('.tab-btn').forEach((b) => b.addEventListener('click', () => {
      A.unlock(); haptic(8);
      if (b.dataset.nav === state.tab) {
        A.tick();
        $('#appScroll').scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      A.snap();
      switchTab(b.dataset.nav);
    }));

    // Living journey scroll progress line
    $('#appScroll').addEventListener('scroll', (e) => {
      const el = e.target;
      const max = Math.max(1, el.scrollHeight - el.clientHeight);
      const pct = el.scrollHeight <= el.clientHeight + 8 ? 0 : Math.min(100, (el.scrollTop / max) * 100);
      $('#scrollProgress').style.width = `${pct}%`;
    });
    $$('[data-jump]').forEach((b) => b.addEventListener('click', () => {
      A.unlock(); A.snap();
      const j = b.dataset.jump;
      if (j === 'auth') openAuthPreview();
      if (j === 'drop') openDailyDrop();
      if (j === 'match') { state.exploreView = 'match'; switchTab('explore'); }
      if (j === 'checkin') openComposer();
    }));

    $('#themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', state.theme);
      $('#iconSun').classList.toggle('hidden', state.theme === 'light');
      $('#iconMoon').classList.toggle('hidden', state.theme === 'dark');
      A.snap();
    });

    $('#soundToggleBtn').addEventListener('click', () => {
      const on = !A.isEnabled();
      A.setEnabled(on);
      $('#soundIconOn').classList.toggle('hidden', !on);
      $('#soundIconOff').classList.toggle('hidden', on);
      if (on) A.hype();
    });

    $('#stageXpPill')?.addEventListener('click', () => { A.unlock(); A.snap(); openEnergyPicker(); });
    $('#compassMark')?.addEventListener('click', () => { A.unlock(); A.snap(); openEnergyPicker(); });

    ['#dropOverlay', '#storyOverlay', '#matchOverlay', '#composerOverlay', '#commentsOverlay', '#sosOverlay', '#utilOverlay'].forEach((id) => {
      $(id).addEventListener('click', (e) => { if (e.target.id === id.slice(1)) $(id).classList.add('hidden'); });
    });

    window.addEventListener('resize', sizeFx);
    sizeFx();
    syncBadge();
    switchTab('home');
  }

  init();
})();
