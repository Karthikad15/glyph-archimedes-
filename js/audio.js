window.GA = window.GA || {};

window.GA.Audio = (function () {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', gainVal = 0.12, slideTo = null) {
    if (muted) return;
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

    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  return {
    toggleMute() {
      muted = !muted;
      return muted;
    },
    isMuted() {
      return muted;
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
    playPortal() {
      playTone(440, 0.35, 'sine', 0.12, 880);
      setTimeout(() => playTone(660, 0.4, 'triangle', 0.1, 1320), 100);
    },
    playReset() {
      playTone(300, 0.15, 'triangle', 0.08, 160);
    }
  };
})();
