window.GA = window.GA || {};

window.GA.Controls = (function () {
  const input = {
    left: false,
    right: false,
    jump: false
  };

  let onResetCallback = null;
  let onMuteCallback = null;
  let isPlayingCheck = () => false;

  function handleKeyDown(e) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = true;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = true;
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
      input.jump = true;
      if (isPlayingCheck()) e.preventDefault();
    }
    if (e.code === 'KeyR' && isPlayingCheck() && onResetCallback) {
      onResetCallback();
    }
    if (e.code === 'KeyM' && onMuteCallback) {
      onMuteCallback();
    }
  }

  function handleKeyUp(e) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = false;
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') input.jump = false;
  }

  function init(options = {}) {
    isPlayingCheck = options.isPlaying || (() => false);
    onResetCallback = options.onReset || null;
    onMuteCallback = options.onMute || null;

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
  }

  function resetInput() {
    input.left = false;
    input.right = false;
    input.jump = false;
  }

  return {
    init,
    input,
    resetInput
  };
})();
