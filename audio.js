/* Subtle, warm, physical micro-sound engine (Leica click + ink stamp + warm marimba chimes) */
window.YvAudio = (() => {
  let ctx = null;
  let enabled = true;
  let lastScratch = 0;

  function ensure() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, dur = 0.08, type = 'sine', gainVal = 0.055, slideTo = null, delay = 0) {
    const c = ensure();
    if (!c) return;
    const t0 = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(24, slideTo), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainVal, t0 + 0.009);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function noise(dur = 0.06, freq = 1400, gainVal = 0.032, q = 1.8) {
    const c = ensure();
    if (!c) return;
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = c.createBufferSource();
    src.buffer = buf;
    const f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = freq;
    f.Q.value = q;
    const g = c.createGain();
    g.gain.value = gainVal;
    src.connect(f);
    f.connect(g);
    g.connect(c.destination);
    src.start();
  }

  return {
    setEnabled(v) { enabled = !!v; },
    isEnabled() { return enabled; },
    unlock() { ensure(); },

    tick() {
      // Crisp mechanical camera detent
      noise(0.025, 2400, 0.028, 2.5);
      tone(520, 0.03, 'triangle', 0.03, 360);
    },

    snap() {
      tone(380, 0.04, 'triangle', 0.045, 590);
      noise(0.028, 1900, 0.02, 2.2);
    },

    hype() {
      // Warm woody chime
      tone(493.88, 0.14, 'sine', 0.065, 587.33, 0);
      tone(739.99, 0.18, 'sine', 0.048, 739.99, 0.045);
    },

    overhype() {
      // Rich warm chord bloom
      tone(392.0, 0.22, 'triangle', 0.06, 392.0, 0);
      tone(587.33, 0.26, 'sine', 0.06, 587.33, 0.04);
      tone(880.0, 0.34, 'sine', 0.06, 880.0, 0.08);
      noise(0.09, 2800, 0.026, 2.0);
    },

    chargeTick(pct) {
      tone(290 + pct * 380, 0.035, 'sine', 0.024);
    },

    scratch() {
      const now = performance.now();
      if (now - lastScratch < 70) return;
      lastScratch = now;
      noise(0.045, 2600 + Math.random() * 1100, 0.022, 1.5);
    },

    reveal() {
      // Soft shutter + warm major-9th swell
      noise(0.055, 1600, 0.04, 1.4);
      [392, 493.88, 587.33, 739.99, 880].forEach((n, i) => {
        tone(n, 0.38, 'sine', 0.048, n, 0.04 + i * 0.055);
      });
    },

    stamp() {
      // Tactile wooden ink-stamp thump on heavy cotton paper
      tone(118, 0.2, 'sine', 0.18, 42, 0);
      tone(195, 0.08, 'triangle', 0.09, 68, 0);
      noise(0.09, 680, 0.095, 1.1);
      tone(587.33, 0.22, 'sine', 0.042, 783.99, 0.14);
    },

    swipe(dir = 1) {
      noise(0.075, dir > 0 ? 1800 : 950, 0.026, 1.3);
      tone(dir > 0 ? 310 : 250, 0.09, 'sine', 0.032, dir > 0 ? 520 : 170);
    },

    match() {
      noise(0.11, 1900, 0.045, 1.6);
      [392, 493.88, 587.33, 739.99, 987.77].forEach((n, i) => {
        tone(n, 0.48, 'sine', 0.055, n, 0.06 + i * 0.065);
      });
    },

    levelUp() {
      [392, 493.88, 659.25, 783.99, 987.77].forEach((n, i) => {
        tone(n, 0.42, 'triangle', 0.055, n, i * 0.075);
      });
    },

    sos() {
      tone(440, 0.16, 'sine', 0.065, 392, 0);
    },
  };
})();
