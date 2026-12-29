window.GA = window.GA || {};

(function () {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  // UI elements
  const hud = document.getElementById('hud');
  const controlsHint = document.getElementById('controls-hint');
  const hudChamberName = document.getElementById('hud-chamber-name');
  const hudDifficulty = document.getElementById('hud-difficulty');
  const hudCrystals = document.getElementById('hud-crystals');
  const hudWaterFill = document.getElementById('hud-water-fill');
  const objectivesPanel = document.getElementById('objectives-panel');
  const objectivesList = document.getElementById('objectives-list');
  const pauseScreen = document.getElementById('pause-screen');
  const btnHint = document.getElementById('btn-hint');
  const btnPause = document.getElementById('btn-pause');
  const btnResume = document.getElementById('btn-resume');
  const btnPauseRestart = document.getElementById('btn-pause-restart');
  const btnPauseMenu = document.getElementById('btn-pause-menu');

  const titleScreen = document.getElementById('title-screen');
  const chamberSelect = document.getElementById('chamber-select');
  const chamberList = document.getElementById('chamber-list');
  const chamberComplete = document.getElementById('chamber-complete');
  const victoryScreen = document.getElementById('victory-screen');
  const tutorialScreen = document.getElementById('tutorial-screen');
  const relicScreen = document.getElementById('relic-screen');
  const settingsScreen = document.getElementById('settings-screen');
  const creditsScreen = document.getElementById('credits-screen');
  const showcaseBanner = document.getElementById('showcase-banner');
  const showcaseLabel = document.getElementById('showcase-label');
  const mechanismConsole = document.getElementById('mechanism-console');
  const consoleItems = document.getElementById('console-items');

  const btnStart = document.getElementById('btn-start');
  const btnShowcase = document.getElementById('btn-showcase');
  const btnExitShowcase = document.getElementById('btn-exit-showcase');
  const btnSelectTitle = document.getElementById('btn-select-title');
  const btnTutorial = document.getElementById('btn-tutorial');
  const btnCloseTutorial = document.getElementById('btn-close-tutorial');
  const btnRelics = document.getElementById('btn-relics');
  const btnCloseRelics = document.getElementById('btn-close-relics');
  const btnSettings = document.getElementById('btn-settings');
  const btnCloseSettings = document.getElementById('btn-close-settings');
  const btnSettingAudio = document.getElementById('btn-setting-audio');
  const btnSettingReset = document.getElementById('btn-setting-reset');
  const btnCredits = document.getElementById('btn-credits');
  const btnCloseCredits = document.getElementById('btn-close-credits');
  const btnCloseChambers = document.getElementById('btn-close-chambers');
  const btnChambers = document.getElementById('btn-chambers');
  const btnMenuHud = document.getElementById('btn-menu-hud');
  const btnReset = document.getElementById('btn-reset');
  const btnMute = document.getElementById('btn-mute');
  const btnNextChamber = document.getElementById('btn-next-chamber');
  const btnPlayAgain = document.getElementById('btn-play-again');
  const btnVictoryMenu = document.getElementById('btn-victory-menu');

  const BASE_WIDTH = 1200;
  const BASE_HEIGHT = 720;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = BASE_WIDTH * dpr;
    canvas.height = BASE_HEIGHT * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  let state = 'TITLE'; // TITLE, PLAYING, SHOWCASE, COMPLETE, VICTORY
  let currentLevelIdx = 0;
  let showcaseTimer = 0;
  const STORAGE_KEY = 'glyph_archimedes_progress_v1';

  function getProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { completed: [] };
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    } catch {
      return { completed: [] };
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
  }

  function markChamberCompleted(idx) {
    const prog = getProgress();
    if (!prog.completed.includes(idx)) {
      prog.completed.push(idx);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
  }
  let player = null;
  let solids = [];
  let waterZones = [];
  let blocks = [];
  let plates = [];
  let gates = [];
  let crystals = [];
  let screws = [];
  let sandBlockages = [];
  let pipes = [];
  let diverters = [];
  let portal = null;
  let lastTime = 0;
  let elapsed = 0;
  let hoveredObj = null;
  let hoveredLabel = '';
  let feedbackMsg = '';
  let feedbackTimer = 0;

  function showFeedback(msg) {
    feedbackMsg = msg;
    feedbackTimer = 1.6;
  }

  function loadLevel(idx) {
    currentLevelIdx = idx;
    const lvl = idx === -1 ? window.GA.TutorialLevel : window.GA.Levels[idx];
    const E = window.GA.Entities;

    player = new E.Player(lvl.playerStart.x, lvl.playerStart.y);
    solids = lvl.solids.map(s => ({ ...s }));
    waterZones = lvl.waterZones.map(w => ({ ...w }));
    blocks = lvl.blocks.map(b => new E.Block(b.x, b.y, b.w, b.h, b.material));
    plates = lvl.plates.map(p => new E.PressurePlate(p.x, p.y, p.w, p.targetId));
    gates = lvl.gates.map(g => new E.BronzeGate(g.id, g.x, g.y, g.w, g.h, g.openOffsetY));
    crystals = lvl.crystals.map(c => new E.Crystal(c.x, c.y));
    screws = (lvl.screws || []).map(sc => new E.ArchimedesScrew(sc));
    sandBlockages = (lvl.sandBlockages || []).map(sb => new E.SandBlockage(sb));
    pipes = (lvl.pipes || []).map(p => new E.WaterPipe(p));
    diverters = (lvl.diverters || []).map(d => new E.HydraulicDiverter(d));
    portal = { ...lvl.portal };

    hudChamberName.textContent = lvl.name;
    if (hudDifficulty) hudDifficulty.textContent = lvl.difficulty || 'INITIATE';
    updateCrystalHUD();
    updateObjectivesHUD();
    updateWaterProgressHUD();
  }

  function updateWaterProgressHUD() {
    if (!hudWaterFill) return;
    if (screws.length === 0) {
      hudWaterFill.style.width = '100%';
      return;
    }
    const sc = screws[0];
    const dst = waterZones[sc.targetIdx];
    const pct = dst ? Math.min(100, Math.round((dst.h / sc.maxTargetH) * 100)) : 0;
    hudWaterFill.style.width = `${pct}%`;
  }

  function updateObjectivesHUD() {
    if (!objectivesList) return;
    const items = [];
    const col = crystals.filter(c => c.collected).length;
    items.push({ text: `Collect Cyan Crystals (${col}/${crystals.length})`, done: col === crystals.length });

    if (sandBlockages.length > 0) {
      const cleared = sandBlockages.every(sb => sb.cleared);
      items.push({ text: 'Clear Sand Blockage', done: cleared });
    }
    if (gates.length > 0) {
      const open = gates.every(g => g.openProgress > 0.5);
      items.push({ text: 'Open Bronze Gate', done: open });
    }
    items.push({ text: 'Enter Awakened Portal', done: false });

    objectivesList.innerHTML = '';
    items.forEach(it => {
      const div = document.createElement('div');
      div.className = `obj-row${it.done ? ' done' : ''}`;
      div.innerHTML = `<span>${it.done ? '✓' : '○'}</span><span>${it.text}</span>`;
      objectivesList.appendChild(div);
    });
  }

  function hideAllOverlays() {
    titleScreen.classList.add('hidden');
    chamberSelect.classList.add('hidden');
    chamberComplete.classList.add('hidden');
    victoryScreen.classList.add('hidden');
    tutorialScreen.classList.add('hidden');
    relicScreen.classList.add('hidden');
    settingsScreen.classList.add('hidden');
    creditsScreen.classList.add('hidden');
    showcaseBanner.classList.add('hidden');
    pauseScreen.classList.add('hidden');
  }

  function showMainMenu() {
    hideAllOverlays();
    hud.classList.add('hidden');
    controlsHint.classList.add('hidden');
    mechanismConsole.classList.add('hidden');
    objectivesPanel.classList.add('hidden');
    titleScreen.classList.remove('hidden');
    state = 'TITLE';
  }

  function showPlayingUI() {
    hideAllOverlays();
    hud.classList.remove('hidden');
    controlsHint.classList.remove('hidden');
    mechanismConsole.classList.remove('hidden');
    objectivesPanel.classList.remove('hidden');
    state = 'PLAYING';
    updateMechanismConsole();
    updateObjectivesHUD();
  }

  function updateMechanismConsole() {
    if (!consoleItems) return;
    const rows = [];

    screws.forEach((sc, idx) => {
      rows.push({
        label: `Pump ${idx + 1}`,
        status: sc.active ? 'ACTIVE' : 'IDLE',
        cls: sc.active ? 'on' : 'off',
        onClick: () => {
          sc.active = !sc.active;
          window.GA.Audio.playGate();
          showFeedback(sc.active ? 'Archimedes Screw Activated!' : 'Archimedes Screw Deactivated');
          updateMechanismConsole();
        }
      });
    });

    pipes.forEach((p, idx) => {
      rows.push({
        label: `Pipe ${idx + 1}`,
        status: p.flowing ? 'FLOWING' : p.connected ? 'READY' : 'OPEN',
        cls: p.flowing ? 'on' : p.connected ? 'off' : 'warn',
        onClick: () => {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          updateMechanismConsole();
        }
      });
    });

    diverters.forEach((d, idx) => {
      rows.push({
        label: `Diverter ${idx + 1}`,
        status: `ROUTE ${d.route}`,
        cls: 'on',
        onClick: () => {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          updateMechanismConsole();
        }
      });
    });

    gates.forEach((g, idx) => {
      const isOpen = g.openProgress > 0.5;
      rows.push({
        label: `Bronze Gate ${idx + 1}`,
        status: isOpen ? 'OPEN' : 'SEALED',
        cls: isOpen ? 'on' : 'off',
        onClick: () => showFeedback(isOpen ? 'Gate is Open' : 'Weight a Pressure Plate to Open')
      });
    });

    if (rows.length === 0) {
      mechanismConsole.classList.add('hidden');
      return;
    }
    mechanismConsole.classList.remove('hidden');
    consoleItems.innerHTML = '';
    rows.forEach(r => {
      const div = document.createElement('div');
      div.className = 'console-row';
      div.innerHTML = `<span>${r.label}</span><span class="console-led ${r.cls}">${r.status}</span>`;
      div.addEventListener('click', r.onClick);
      consoleItems.appendChild(div);
    });
  }

  function buildRelicGallery() {
    const prog = getProgress();
    const relicGrid = document.getElementById('relic-grid');
    const summary = document.getElementById('progress-summary');
    summary.textContent = `${prog.completed.length} / ${window.GA.Levels.length} Chambers Harmonized`;
    relicGrid.innerHTML = '';
    window.GA.Levels.forEach((lvl, idx) => {
      const unlocked = prog.completed.includes(idx);
      const card = document.createElement('div');
      card.className = 'chamber-card';
      card.innerHTML = `<div class="num">${unlocked ? '◆ RELIC AWAKENED' : '◇ SEALED'}</div><div class="name">${lvl.name}</div>`;
      relicGrid.appendChild(card);
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    });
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
        if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    });
      chamberList.appendChild(card);
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    });
  }

  // Initialize modular controls
  window.GA.Controls.init({
    canvas,
    baseWidth: BASE_WIDTH,
    baseHeight: BASE_HEIGHT,
    isPlaying: () => state === 'PLAYING',
    onReset: () => {
      window.GA.Audio.playReset();
      loadLevel(currentLevelIdx);
      showFeedback('Chamber Reset');
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    },
    onMute: () => {
      const muted = window.GA.Audio.toggleMute();
      btnMute.textContent = muted ? '🔇' : '🔊';
      showFeedback(muted ? 'Audio Muted' : 'Audio Enabled');
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    },
    onClick: (mx, my) => {
      const point = { x: mx, y: my, w: 1, h: 1 };
      for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
        const sc = screws[i];
        if (window.GA.Physics.aabbOverlap(point, sc)) {
          sc.active = !sc.active;
          window.GA.Audio.playGate();
          showFeedback(sc.active ? 'Archimedes Screw Activated!' : 'Archimedes Screw Deactivated');
          return;
          if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
        if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];
        if (window.GA.Physics.aabbOverlap(point, b)) {
          const dir = (b.x + b.w / 2) >= (player.x + player.w / 2) ? 1 : -1;
          b.vx += dir * 240;
          b.vy -= 60;
          window.GA.Audio.playPlate();
          showFeedback(`Nudged ${b.material === 'wood' ? 'Aether-Wood' : b.material === 'bronze' ? 'Bronze' : 'Stone'} Block`);
          return;
          if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
        if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
      // Click-to-step: move player toward clicked X
      if (Math.abs(mx - (player.x + player.w / 2)) > 20) {
        player.vx = mx > player.x ? player.speed * 0.85 : -player.speed * 0.85;
        player.facing = mx > player.x ? 1 : -1;
        if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
  });

  btnStart.addEventListener('click', () => {
    loadLevel(0);
    showPlayingUI();
  });

  btnShowcase.addEventListener('click', () => {
    hideAllOverlays();
    hud.classList.add('hidden');
    controlsHint.classList.add('hidden');
    showcaseBanner.classList.remove('hidden');
    loadLevel(0);
    showcaseLabel.textContent = `SHOWCASE MODE — ${window.GA.Levels[0].name}`;
    showcaseTimer = 0;
    state = 'SHOWCASE';
  });

  btnHint.addEventListener('click', () => {
    if (state === 'PLAYING') {
      showFeedback(window.GA.Levels[currentLevelIdx].subtitle);
    }
  });

  btnPause.addEventListener('click', () => {
    if (state === 'PLAYING') {
      pauseScreen.classList.remove('hidden');
      state = 'PAUSED';
    }
  });

  btnResume.addEventListener('click', () => {
    if (state === 'PAUSED') {
      pauseScreen.classList.add('hidden');
      state = 'PLAYING';
    }
  });

  btnPauseRestart.addEventListener('click', () => {
    loadLevel(currentLevelIdx);
    showPlayingUI();
  });

  btnPauseMenu.addEventListener('click', showMainMenu);
  btnMenuHud.addEventListener('click', showMainMenu);
  btnVictoryMenu.addEventListener('click', showMainMenu);

  btnTutorial.addEventListener('click', () => {
    loadLevel(-1);
    showPlayingUI();
    showFeedback('Tutorial: Connect Pipe, Activate Pump & Open Gate!');
  });
  btnCloseTutorial.addEventListener('click', showMainMenu);

  btnRelics.addEventListener('click', () => {
    buildRelicGallery();
    titleScreen.classList.add('hidden');
    relicScreen.classList.remove('hidden');
  });
  btnCloseRelics.addEventListener('click', showMainMenu);

  btnSettings.addEventListener('click', () => {
    btnSettingAudio.textContent = window.GA.Audio.isMuted() ? 'Muted' : 'Enabled';
    titleScreen.classList.add('hidden');
    settingsScreen.classList.remove('hidden');
  });
  btnCloseSettings.addEventListener('click', showMainMenu);
  btnSettingAudio.addEventListener('click', () => {
    const muted = window.GA.Audio.toggleMute();
    btnSettingAudio.textContent = muted ? 'Muted' : 'Enabled';
    btnMute.textContent = muted ? '🔇' : '🔊';
  });
  btnSettingReset.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    btnSettingReset.textContent = 'Cleared!';
    setTimeout(() => { btnSettingReset.textContent = 'Clear Data'; }, 1200);
  });

  btnCredits.addEventListener('click', () => {
    titleScreen.classList.add('hidden');
    creditsScreen.classList.remove('hidden');
  });
  btnCloseCredits.addEventListener('click', showMainMenu);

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
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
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
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    } else {
      chamberComplete.classList.add('hidden');
      victoryScreen.classList.remove('hidden');
      state = 'VICTORY';
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
  });

  btnPlayAgain.addEventListener('click', () => {
    loadLevel(0);
    showPlayingUI();
  });

  function update(dt) {
    if (state === 'SHOWCASE') {
      showcaseTimer += dt;
      if (showcaseTimer > 4.5) {
        showcaseTimer = 0;
        const nextIdx = (currentLevelIdx + 1) % window.GA.Levels.length;
        loadLevel(nextIdx);
        showcaseLabel.textContent = `SHOWCASE MODE — ${window.GA.Levels[nextIdx].name}`;
        if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
      return;
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
    if (state !== 'PLAYING') return;

    if (feedbackTimer > 0) feedbackTimer -= dt;

    // Hover detection for interactive objects
    hoveredObj = null;
    hoveredLabel = '';
    const ptr = window.GA.Controls.pointer;
    if (ptr.inside) {
      const pRect = { x: ptr.x, y: ptr.y, w: 1, h: 1 };
      for (let i = 0; i < blocks.length; i++) {
        if (window.GA.Physics.aabbOverlap(pRect, blocks[i])) {
          hoveredObj = blocks[i];
          hoveredLabel = blocks[i].material === 'wood' ? 'Aether-Wood (Floats) — Click to Nudge' : 'Heavy Block (Sinks) — Click to Nudge';
          break;
          if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
        if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
      if (!hoveredObj) {
        for (let i = 0; i < plates.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, plates[i])) {
            hoveredObj = plates[i];
            hoveredLabel = plates[i].pressed ? 'Pressure Plate (Active)' : 'Pressure Plate (Weight Needed)';
            break;
            if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
          if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
        if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }

    // Active solids include closed gates and uncleared sand blockages
    const activeSolids = solids
      .concat(gates.filter(g => g.openProgress < 0.85))
      .concat(sandBlockages.filter(sb => !sb.cleared));

    for (let i = 0; i < sandBlockages.length; i++) {
      sandBlockages[i].update(dt);
    }

    for (let i = 0; i < diverters.length; i++) {
      diverters[i].update(dt);
    }
    // Update blocks, pipes & Archimedes screws
    const anyScrewActive = screws.some(sc => sc.active);
    const anySandBlocking = sandBlockages.some(sb => !sb.cleared);
    for (let i = 0; i < pipes.length; i++) {
      pipes[i].update(anyScrewActive, anySandBlocking);
    }
    for (let i = 0; i < screws.length; i++) {
      const pipeOk = pipes.length === 0 || pipes.every(p => p.connected);
      if (pipeOk) screws[i].update(waterZones, dt);
    }
    for (let i = 0; i < blocks.length; i++) {
      blocks[i].update(waterZones, activeSolids, dt);
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }

    // Update player
    player.update(window.GA.Controls.input, waterZones, activeSolids, blocks, dt);

    // Update pressure plates & gates
    for (let i = 0; i < plates.length; i++) {
      plates[i].update(player, blocks);
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
    for (let i = 0; i < gates.length; i++) {
      const g = gates[i];
      const isOpen = plates.some(p => p.targetId === g.id && p.pressed);
      g.update(isOpen, dt);
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }

    updateWaterProgressHUD();
    updateObjectivesHUD();
    for (let i = 0; i < crystals.length; i++) {
      const c = crystals[i];
      if (!c.collected && window.GA.Physics.aabbOverlap(player, c)) {
        c.collected = true;
        window.GA.Audio.playCrystal();
        updateCrystalHUD();
        showFeedback('Cyan Crystal Collected!');
        if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }

    // Check portal
    const allCollected = crystals.every(c => c.collected);
    if (allCollected && window.GA.Physics.aabbOverlap(player, portal)) {
      window.GA.Audio.playPortal();
      if (currentLevelIdx === -1) {
        showMainMenu();
        return;
      }
      markChamberCompleted(currentLevelIdx);
      if (currentLevelIdx + 1 >= window.GA.Levels.length) {
        hud.classList.add('hidden');
        controlsHint.classList.add('hidden');
        victoryScreen.classList.remove('hidden');
        state = 'VICTORY';
        if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    } else {
        document.getElementById('complete-title').textContent = `${window.GA.Levels[currentLevelIdx].name} Harmonized`;
        chamberComplete.classList.remove('hidden');
        state = 'COMPLETE';
        if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
  }

  function render() {
    const R = window.GA.Renderer;
    if (state === 'TITLE') {
      R.drawMainMenuScene(ctx, BASE_WIDTH, BASE_HEIGHT, elapsed);
      return;
      if (!hoveredObj) {
        for (let i = 0; i < diverters.length; i++) {
        const d = diverters[i];
        if (window.GA.Physics.aabbOverlap(point, d)) {
          d.route = d.route === 'A' ? 'B' : 'A';
          const sc = screws.find(s => s.id === d.screwId);
          if (sc) sc.targetIdx = d.route === 'A' ? d.targetA : d.targetB;
          window.GA.Audio.playGate();
          showFeedback(`Hydraulic Diverter: Route ${d.route}`);
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
    }
    R.drawBackground(ctx, BASE_WIDTH, BASE_HEIGHT, elapsed);

    const allCollected = crystals.every(c => c.collected);
    R.drawSolids(ctx, solids);
    R.drawPipes(ctx, pipes, elapsed);
    R.drawDiverters(ctx, diverters);
    R.drawSandBlockages(ctx, sandBlockages, elapsed);
    R.drawArchimedesScrews(ctx, screws);
    R.drawPlatesAndGates(ctx, plates, gates);
    R.drawPortal(ctx, portal, allCollected, elapsed);
    R.drawBlocks(ctx, blocks);
    R.drawCrystals(ctx, crystals, elapsed);
    R.drawPlayer(ctx, player);
    R.drawWater(ctx, waterZones, elapsed);
    R.drawWaterfalls(ctx, screws, elapsed);
    R.drawWaterEffects(ctx, 0.016);
    R.drawHighlight(ctx, hoveredObj, hoveredLabel, elapsed);
    R.drawActionFeedback(ctx, feedbackMsg, feedbackTimer);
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
