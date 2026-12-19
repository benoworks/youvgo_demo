/* Web Audio API micro-sound engine — zero external assets, crisp tactile feedback */
window.YvAudio = (() => {
  let ctx = null;
  let enabled = true;
  let lastScratchTime = 0;

  function ensure() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, dur = 0.08, type = 'sine', gainVal = 0.08, slideTo = null, delay = 0) {
    const c = ensure();
    if (!c) return;
    const t0 = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainVal, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function noiseBurst(dur = 0.09, freq = 1200, gainVal = 0.05) {
    const c = ensure();
    if (!c) return;
    const bufferSize = Math.max(1, Math.floor(c.sampleRate * dur));
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const src = c.createBufferSource();
    src.buffer = buffer;
    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = 1.6;
    const g = c.createGain();
    g.gain.value = gainVal;
    src.connect(filter);
    filter.connect(g);
    g.connect(c.destination);
    src.start();
  }

  return {
    setEnabled(val) { enabled = !!val; },
    isEnabled() { return enabled; },
    unlock() { ensure(); },

    tick() {
      tone(620, 0.038, 'triangle', 0.05, 420);
    },

    snap() {
      tone(340, 0.045, 'triangle', 0.06, 560);
      tone(680, 0.04, 'sine', 0.03, 760, 0.025);
    },

    hype() {
      tone(523.25, 0.09, 'triangle', 0.075, 659.25, 0);
      tone(783.99, 0.14, 'sine', 0.07, 1046.5, 0.05);
    },

    overhype() {
      tone(440, 0.1, 'triangle', 0.09, 660, 0);
      tone(659.25, 0.14, 'triangle', 0.08, 880, 0.06);
      tone(1046.5, 0.24, 'sine', 0.09, 1318.5, 0.12);
      noiseBurst(0.12, 2600, 0.04);
    },

    chargeTick(pct) {
      tone(280 + pct * 520, 0.045, 'sine', 0.035);
    },

    scratch() {
      const now = performance.now();
      if (now - lastScratchTime < 65) return;
      lastScratchTime = now;
      noiseBurst(0.05, 2200 + Math.random() * 1400, 0.028);
    },

    reveal() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, idx) => tone(n, 0.28, 'sine', 0.075, n * 1.01, idx * 0.055));
      noiseBurst(0.14, 3400, 0.035);
    },

    stamp() {
      // Heavy rubber ink stamp thud + subtle paper slap
      tone(135, 0.19, 'sine', 0.2, 42, 0);
      tone(220, 0.08, 'triangle', 0.11, 70, 0);
      noiseBurst(0.11, 700, 0.11);
      // Confirm shimmer right after impact
      tone(784, 0.16, 'sine', 0.06, 1046.5, 0.16);
    },

    swipe(dir = 1) {
      tone(dir > 0 ? 320 : 280, 0.12, 'triangle', 0.06, dir > 0 ? 640 : 160);
      noiseBurst(0.08, dir > 0 ? 1800 : 900, 0.03);
    },

    match() {
      // Dramatic ticket-tear rip + celebratory chord
      noiseBurst(0.16, 2100, 0.07);
      const chord = [523.25, 659.25, 783.99, 987.77, 1318.5];
      chord.forEach((n, i) => tone(n, 0.42, 'triangle', 0.075, n, 0.08 + i * 0.06));
    },

    levelUp() {
      const fanfare = [392, 523.25, 659.25, 783.99, 1046.5];
      fanfare.forEach((n, i) => tone(n, 0.36, 'triangle', 0.085, n * 1.005, i * 0.075));
    },

    sos() {
      tone(520, 0.16, 'sine', 0.09, 440, 0);
    },
  };
})();
