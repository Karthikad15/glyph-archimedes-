window.GA = window.GA || {};

window.GA.Controls = (function () {
  const input = {
    left: false,
    right: false,
    jump: false
  };

  const pointer = {
    x: -1,
    y: -1,
    inside: false
  };

  let canvasRef = null;
  let baseWidth = 1200;
  let baseHeight = 720;
  let onResetCallback = null;
  let onMuteCallback = null;
  let onClickCallback = null;
  let isPlayingCheck = () => false;

  function toLogicalCoords(clientX, clientY) {
    if (!canvasRef) return { x: -1, y: -1 };
    const rect = canvasRef.getBoundingClientRect();
    const scaleX = baseWidth / rect.width;
    const scaleY = baseHeight / rect.height;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  }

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

  function handleMouseMove(e) {
    const pos = toLogicalCoords(e.clientX, e.clientY);
    pointer.x = pos.x;
    pointer.y = pos.y;
    pointer.inside = true;
  }

  function handleMouseLeave() {
    pointer.inside = false;
  }

  function handleMouseDown(e) {
    if (!isPlayingCheck()) return;
    const pos = toLogicalCoords(e.clientX, e.clientY);
    if (onClickCallback) {
      onClickCallback(pos.x, pos.y);
    }
  }

  function init(options = {}) {
    canvasRef = options.canvas || null;
    baseWidth = options.baseWidth || 1200;
    baseHeight = options.baseHeight || 720;
    isPlayingCheck = options.isPlaying || (() => false);
    onResetCallback = options.onReset || null;
    onMuteCallback = options.onMute || null;
    onClickCallback = options.onClick || null;

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    if (canvasRef) {
      canvasRef.addEventListener('mousemove', handleMouseMove);
      canvasRef.addEventListener('mouseleave', handleMouseLeave);
      canvasRef.addEventListener('mousedown', handleMouseDown);
    }
  }

  function resetInput() {
    input.left = false;
    input.right = false;
    input.jump = false;
  }

  return {
    init,
    input,
    pointer,
    resetInput
  };
})();
