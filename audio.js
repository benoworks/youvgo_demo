/* Playful, crisp tactile sound engine — warm pops, rising charge, joyful chimes */
window.YvAudio = (() => {
  let ctx = null, enabled = true, lastScratch = 0;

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

  function tone(freq, dur = 0.08, type = 'sine', gain = 0.075, slideTo = null, delay = 0) {
    const c = ensure(); if (!c) return;
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(24, slideTo), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(c.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  }

  function noise(dur = 0.06, freq = 1800, gain = 0.04, q = 1.6) {
    const c = ensure(); if (!c) return;
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = c.createBufferSource(); s.buffer = buf;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    const g = c.createGain(); g.gain.value = gain;
    s.connect(f); f.connect(g); g.connect(c.destination); s.start();
  }

  return {
    setEnabled(v) { enabled = !!v; },
    isEnabled() { return enabled; },
    unlock() { ensure(); },
    tick() { tone(560, 0.036, 'triangle', 0.045, 420); },
    snap() { tone(420, 0.05, 'triangle', 0.055, 680); },
    hype() {
      // Bright satisfying pop-pluck!
      tone(523.25, 0.1, 'triangle', 0.08, 659.25, 0);
      tone(783.99, 0.16, 'sine', 0.075, 1046.5, 0.045);
    },
    overhype() {
      // Joyful chord burst!
      [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => tone(n, 0.24, 'triangle', 0.07, n * 1.01, i * 0.045));
      noise(0.1, 2800, 0.035);
    },
    chargeTick(pct) { tone(300 + pct * 520, 0.04, 'sine', 0.032); },
    scratch() {
      const now = performance.now();
      if (now - lastScratch < 60) return;
      lastScratch = now;
      noise(0.045, 2500 + Math.random() * 1400, 0.028);
    },
    reveal() {
      noise(0.06, 2200, 0.045);
      [523.25, 659.25, 783.99, 987.77, 1318.5].forEach((n, i) => tone(n, 0.34, 'sine', 0.065, n, 0.03 + i * 0.05));
    },
    stamp() {
      tone(130, 0.18, 'sine', 0.2, 46, 0);
      noise(0.09, 900, 0.09, 1.2);
      tone(659.25, 0.18, 'sine', 0.06, 880, 0.12);
    },
    swipe(dir = 1) {
      noise(0.07, dir > 0 ? 1900 : 1000, 0.03);
      tone(dir > 0 ? 340 : 280, 0.1, 'triangle', 0.045, dir > 0 ? 640 : 190);
    },
    match() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, i) => tone(n, 0.38, 'triangle', 0.07, n, i * 0.06));
    },
    levelUp() {
      [392, 523.25, 659.25, 783.99, 1046.5].forEach((n, i) => tone(n, 0.36, 'triangle', 0.075, n, i * 0.07));
    },
    sos() { tone(460, 0.16, 'sine', 0.07, 400); },
  };
})();
