window.GA = window.GA || {};

window.GA.Audio = (function () {
  let ctx = null;
  let muted = false;
  let musicVol = 0.35;
  let sfxVol = 0.7;
  let musicStarted = false;
  let musicTimer = null;

  // Celestial D-minor / Dorian pentatonic notes (Hz)
  const SCALE = [293.66, 329.63, 349.23, 440.00, 523.25, 587.33, 659.25];
  let stepIdx = 0;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (ctx && !musicStarted) {
      musicStarted = true;
      startMusicLoop();
    }
    return ctx;
  }

  function startMusicLoop() {
    if (musicTimer) clearInterval(musicTimer);
    musicTimer = setInterval(() => {
      if (muted || musicVol <= 0.01 || !ctx || ctx.state !== 'running') return;
      const freq = SCALE[(stepIdx * 3 + (stepIdx % 2)) % SCALE.length];
      stepIdx++;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      const peak = 0.06 * musicVol;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.45);
    }, 900);
  }

  function playTone(freq, duration, type = 'sine', gainVal = 0.12, slideTo = null) {
    if (muted || sfxVol <= 0.01) return;
    const ac = ensureContext();
    if (!ac) return;

    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(gainVal * sfxVol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  return {
    unlock() {
      ensureContext();
    },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    isMuted() {
      return muted;
    },
    setMusicVolume(v) {
      musicVol = Math.max(0, Math.min(1, v));
    },
    getMusicVolume() {
      return musicVol;
    },
    setSfxVolume(v) {
      sfxVol = Math.max(0, Math.min(1, v));
    },
    getSfxVolume() {
      return sfxVol;
    },
    playJump() {
      playTone(240, 0.14, 'triangle', 0.1, 460);
    },
    playCrystal() {
      playTone(660, 0.18, 'sine', 0.14, 990);
      setTimeout(() => playTone(1180, 0.25, 'sine', 0.1), 70);
    },
    playSplash() {
      playTone(180, 0.16, 'sine', 0.08, 90);
    },
    playPlate() {
      playTone(320, 0.1, 'square', 0.06, 420);
    },
    playGate() {
      playTone(110, 0.28, 'sawtooth', 0.05, 145);
    },
    playGear() {
      playTone(150, 0.08, 'triangle', 0.04, 120);
    },
    playPortal() {
      playTone(440, 0.35, 'sine', 0.12, 880);
      setTimeout(() => playTone(660, 0.4, 'triangle', 0.1, 1320), 100);
    },
    playReset() {
      playTone(300, 0.15, 'triangle', 0.08, 160);
    }
  };
})();
