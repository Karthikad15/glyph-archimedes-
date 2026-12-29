window.GA = window.GA || {};

(function () {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  // UI elements
  const hud = document.getElementById('hud');
  const controlsHint = document.getElementById('controls-hint');
  const hudChamberName = document.getElementById('hud-chamber-name');
  const hudCrystals = document.getElementById('hud-crystals');

  const titleScreen = document.getElementById('title-screen');
  const chamberSelect = document.getElementById('chamber-select');
  const chamberList = document.getElementById('chamber-list');
  const chamberComplete = document.getElementById('chamber-complete');
  const victoryScreen = document.getElementById('victory-screen');

  const btnStart = document.getElementById('btn-start');
  const btnSelectTitle = document.getElementById('btn-select-title');
  const btnCloseChambers = document.getElementById('btn-close-chambers');
  const btnChambers = document.getElementById('btn-chambers');
  const btnReset = document.getElementById('btn-reset');
  const btnMute = document.getElementById('btn-mute');
  const btnNextChamber = document.getElementById('btn-next-chamber');
  const btnPlayAgain = document.getElementById('btn-play-again');

  const input = { left: false, right: false, jump: false };

  let state = 'TITLE'; // TITLE, PLAYING, COMPLETE, VICTORY
  let currentLevelIdx = 0;
  let player = null;
  let solids = [];
  let waterZones = [];
  let blocks = [];
  let plates = [];
  let gates = [];
  let crystals = [];
  let portal = null;
  let lastTime = 0;
  let elapsed = 0;

  function loadLevel(idx) {
    currentLevelIdx = idx;
    const lvl = window.GA.Levels[idx];
    const E = window.GA.Entities;

    player = new E.Player(lvl.playerStart.x, lvl.playerStart.y);
    solids = lvl.solids.map(s => ({ ...s }));
    waterZones = lvl.waterZones.map(w => ({ ...w }));
    blocks = lvl.blocks.map(b => new E.Block(b.x, b.y, b.w, b.h, b.material));
    plates = lvl.plates.map(p => new E.PressurePlate(p.x, p.y, p.w, p.targetId));
    gates = lvl.gates.map(g => new E.BronzeGate(g.id, g.x, g.y, g.w, g.h, g.openOffsetY));
    crystals = lvl.crystals.map(c => new E.Crystal(c.x, c.y));
    portal = { ...lvl.portal };

    hudChamberName.textContent = lvl.name;
    updateCrystalHUD();
  }

  function updateCrystalHUD() {
    const collected = crystals.filter(c => c.collected).length;
    hudCrystals.textContent = `${collected} / ${crystals.length}`;
  }

  function showPlayingUI() {
    titleScreen.classList.add('hidden');
    chamberSelect.classList.add('hidden');
    chamberComplete.classList.add('hidden');
    victoryScreen.classList.add('hidden');
    hud.classList.remove('hidden');
    controlsHint.classList.remove('hidden');
    state = 'PLAYING';
  }

  function buildChamberSelect() {
    chamberList.innerHTML = '';
    window.GA.Levels.forEach((lvl, idx) => {
      const card = document.createElement('div');
      card.className = 'chamber-card';
      card.innerHTML = `<div class="num">CHAMBER ${idx + 1}</div><div class="name">${lvl.name.replace(/^[IVX]+\.\s*/, '')}</div>`;
      card.addEventListener('click', () => {
        loadLevel(idx);
        showPlayingUI();
      });
      chamberList.appendChild(card);
    });
  }

  // Event listeners
  window.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = true;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = true;
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
      input.jump = true;
      if (state === 'PLAYING') e.preventDefault();
    }
    if (e.code === 'KeyR' && state === 'PLAYING') {
      window.GA.Audio.playReset();
      loadLevel(currentLevelIdx);
    }
    if (e.code === 'KeyM') {
      const muted = window.GA.Audio.toggleMute();
      btnMute.textContent = muted ? '🔇' : '🔊';
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = false;
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') input.jump = false;
  });

  btnStart.addEventListener('click', () => {
    loadLevel(0);
    showPlayingUI();
  });

  btnSelectTitle.addEventListener('click', () => {
    buildChamberSelect();
    titleScreen.classList.add('hidden');
    chamberSelect.classList.remove('hidden');
  });

  btnChambers.addEventListener('click', () => {
    buildChamberSelect();
    chamberSelect.classList.remove('hidden');
  });

  btnCloseChambers.addEventListener('click', () => {
    chamberSelect.classList.add('hidden');
    if (state === 'TITLE') titleScreen.classList.remove('hidden');
  });

  btnReset.addEventListener('click', () => {
    if (state === 'PLAYING') {
      window.GA.Audio.playReset();
      loadLevel(currentLevelIdx);
    }
  });

  btnMute.addEventListener('click', () => {
    const muted = window.GA.Audio.toggleMute();
    btnMute.textContent = muted ? '🔇' : '🔊';
  });

  btnNextChamber.addEventListener('click', () => {
    if (currentLevelIdx + 1 < window.GA.Levels.length) {
      loadLevel(currentLevelIdx + 1);
      showPlayingUI();
    } else {
      chamberComplete.classList.add('hidden');
      victoryScreen.classList.remove('hidden');
      state = 'VICTORY';
    }
  });

  btnPlayAgain.addEventListener('click', () => {
    loadLevel(0);
    showPlayingUI();
  });

  function update(dt) {
    if (state !== 'PLAYING') return;

    // Active solids include closed/partially-open gates
    const activeSolids = solids.concat(gates.filter(g => g.openProgress < 0.85));

    // Update blocks
    for (let i = 0; i < blocks.length; i++) {
      blocks[i].update(waterZones, activeSolids, dt);
    }

    // Update player
    player.update(input, waterZones, activeSolids, blocks, dt);

    // Update pressure plates & gates
    for (let i = 0; i < plates.length; i++) {
      plates[i].update(player, blocks);
    }
    for (let i = 0; i < gates.length; i++) {
      const g = gates[i];
      const isOpen = plates.some(p => p.targetId === g.id && p.pressed);
      g.update(isOpen, dt);
    }

    // Collect crystals
    for (let i = 0; i < crystals.length; i++) {
      const c = crystals[i];
      if (!c.collected && window.GA.Physics.aabbOverlap(player, c)) {
        c.collected = true;
        window.GA.Audio.playCrystal();
        updateCrystalHUD();
      }
    }

    // Check portal
    const allCollected = crystals.every(c => c.collected);
    if (allCollected && window.GA.Physics.aabbOverlap(player, portal)) {
      window.GA.Audio.playPortal();
      if (currentLevelIdx + 1 >= window.GA.Levels.length) {
        hud.classList.add('hidden');
        controlsHint.classList.add('hidden');
        victoryScreen.classList.remove('hidden');
        state = 'VICTORY';
      } else {
        document.getElementById('complete-title').textContent = `${window.GA.Levels[currentLevelIdx].name} Harmonized`;
        chamberComplete.classList.remove('hidden');
        state = 'COMPLETE';
      }
    }
  }

  function render() {
    const R = window.GA.Renderer;
    R.drawBackground(ctx, canvas.width, canvas.height, elapsed);

    if (state === 'TITLE') return;

    const allCollected = crystals.every(c => c.collected);
    R.drawSolids(ctx, solids);
    R.drawPlatesAndGates(ctx, plates, gates);
    R.drawPortal(ctx, portal, allCollected, elapsed);
    R.drawBlocks(ctx, blocks);
    R.drawCrystals(ctx, crystals, elapsed);
    R.drawPlayer(ctx, player);
    R.drawWater(ctx, waterZones, elapsed);
  }

  function loop(timestamp) {
    const dt = Math.min(0.033, (timestamp - lastTime) / 1000 || 0.016);
    lastTime = timestamp;
    elapsed += dt;

    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // Initialize
  loadLevel(0);
  requestAnimationFrame(loop);
})();
