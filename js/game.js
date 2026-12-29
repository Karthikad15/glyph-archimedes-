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
  const mechanismConsole = document.getElementById('mechanism-console');
  const consoleItems = document.getElementById('console-items');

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
  const sliderMusic = document.getElementById('slider-music');
  const sliderSfx = document.getElementById('slider-sfx');
  const btnCredits = document.getElementById('btn-credits');
  const btnCloseCredits = document.getElementById('btn-close-credits');
  const btnCloseChambers = document.getElementById('btn-close-chambers');
  const btnChambers = document.getElementById('btn-chambers');
  const btnMenuHud = document.getElementById('btn-menu-hud');
  const btnHint = document.getElementById('btn-hint');
  const btnPause = document.getElementById('btn-pause');
  const btnResume = document.getElementById('btn-resume');
  const btnPauseRestart = document.getElementById('btn-pause-restart');
  const btnPauseMenu = document.getElementById('btn-pause-menu');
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

  let state = 'TITLE'; // TITLE, PLAYING, PAUSED, SHOWCASE, COMPLETE, AWAKENING, VICTORY
  let currentLevelIdx = 0;
  let showcaseTimer = 0;
  let awakeningTimer = 0;
  let completeTimer = 0;
  const STORAGE_KEY = 'glyph_archimedes_progress_v1';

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
  let sentries = [];
  let bridges = [];
  let windZones = [];
  let relic = null;
  let portal = null;

  let lastTime = 0;
  let elapsed = 0;
  let hoveredObj = null;
  let hoveredLabel = '';
  let feedbackMsg = '';
  let feedbackTimer = 0;

  function showFeedback(msg) {
    feedbackMsg = msg;
    feedbackTimer = 1.8;
  }

  const ROYAL_ACHIEVEMENTS = [
    { id: 'oasis_clear', name: 'Oasis Initiate', desc: 'Complete Chamber I' },
    { id: 'aqueduct_master', name: 'Aqueduct Engineer', desc: 'Complete Chamber II' },
    { id: 'citadel_clear', name: 'Citadel Pathfinder', desc: 'Complete Chamber III' },
    { id: 'labyrinth_clear', name: 'Labyrinth Survivor', desc: 'Complete Chamber IV' },
    { id: 'obelisk_awakened', name: 'Eternal Architect', desc: 'Awaken the Eternal Obelisk' },
    { id: 'relic_hunter', name: 'Royal Collector', desc: 'Find all 5 Hidden Relics' },
    { id: 'star_perfection', name: 'Celestial Perfection', desc: 'Earn 3 Stars in a chamber' }
  ];

  function getProgress() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
      return {
        completed: data.completed || [],
        relics: data.relics || [],
        stars: data.stars || {},
        achievements: data.achievements || []
      };
    } catch {
      return { completed: [], relics: [], stars: {}, achievements: [] };
    }
  }

  function saveProgress(prog) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
  }

  function markRelicCollected(relicId) {
    const prog = getProgress();
    if (!prog.relics.includes(relicId)) {
      prog.relics.push(relicId);
      if (prog.relics.length >= 5 && !prog.achievements.includes('relic_hunter')) {
        prog.achievements.push('relic_hunter');
      }
      saveProgress(prog);
    }
  }

  function markChamberCompleted(idx) {
    const prog = getProgress();
    if (!prog.completed.includes(idx)) prog.completed.push(idx);

    const earnedStars = (relic && relic.collected) ? 3 : 2;
    prog.stars[idx] = Math.max(prog.stars[idx] || 0, earnedStars);

    const achMap = ['oasis_clear', 'aqueduct_master', 'citadel_clear', 'labyrinth_clear', 'obelisk_awakened'];
    if (achMap[idx] && !prog.achievements.includes(achMap[idx])) {
      prog.achievements.push(achMap[idx]);
    }
    if (earnedStars === 3 && !prog.achievements.includes('star_perfection')) {
      prog.achievements.push('star_perfection');
    }
    saveProgress(prog);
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
    sentries = (lvl.sentries || []).map(s => new E.GuardianSentry(s));
    bridges = (lvl.bridges || []).map(b => new E.MovingBridge(b));
    windZones = (lvl.windZones || []).map(wz => ({ ...wz }));
    const prog = getProgress();
    relic = lvl.relic ? { ...lvl.relic, w: 28, h: 28, collected: prog.relics.includes(lvl.relic.id) } : null;
    portal = { ...lvl.portal };

    hudChamberName.textContent = lvl.name;
    if (hudDifficulty) hudDifficulty.textContent = lvl.difficulty || 'INITIATE';
    updateCrystalHUD();
    updateObjectivesHUD();
    updateWaterProgressHUD();
    updateMechanismConsole();
  }

  function updateCrystalHUD() {
    const collected = crystals.filter(c => c.collected).length;
    hudCrystals.textContent = `${collected} / ${crystals.length}`;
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
    objectivesPanel.classList.remove('hidden');
    state = 'PLAYING';
    updateMechanismConsole();
    updateObjectivesHUD();
  }

  function buildChamberSelect() {
    const prog = getProgress();
    chamberList.innerHTML = '';
    window.GA.Levels.forEach((lvl, idx) => {
      const unlocked = idx === 0 || prog.completed.includes(idx - 1);
      const card = document.createElement('div');
      card.className = 'chamber-card';
      if (!unlocked) card.style.opacity = '0.5';
      card.innerHTML = `<div class="num">${unlocked ? `CHAMBER ${idx + 1}` : `🔒 LOCKED`}</div><div class="name">${lvl.name.replace(/^[IVX]+\.\s*/, '')}</div>`;
      card.addEventListener('click', () => {
        if (!unlocked) {
          showFeedback('Complete the previous chamber first!');
          return;
        }
        loadLevel(idx);
        showPlayingUI();
      });
      chamberList.appendChild(card);
    });
  }

  function buildRelicGallery() {
    const prog = getProgress();
    const relicGrid = document.getElementById('relic-grid');
    const summary = document.getElementById('progress-summary');
    summary.textContent = `Relics: ${prog.relics.length}/5  •  Royal Achievements: ${prog.achievements.length}/7`;
    relicGrid.innerHTML = '';

    window.GA.Levels.forEach((lvl, idx) => {
      const unlocked = lvl.relic && prog.relics.includes(lvl.relic.id);
      const stars = prog.stars[idx] || 0;
      const starStr = '★'.repeat(stars) + '☆'.repeat(3 - stars);
      const card = document.createElement('div');
      card.className = 'chamber-card';
      card.innerHTML = `<div class="num">${unlocked ? '◆ RELIC FOUND' : '◇ HIDDEN RELIC'} (${starStr})</div><div class="name">${lvl.relic ? lvl.relic.name : lvl.name}</div>`;
      relicGrid.appendChild(card);
    });

    ROYAL_ACHIEVEMENTS.forEach(ach => {
      const earned = prog.achievements.includes(ach.id);
      const card = document.createElement('div');
      card.className = 'chamber-card';
      card.innerHTML = `<div class="num">${earned ? '👑 ROYAL ACHIEVEMENT' : '🔒 LOCKED'}</div><div class="name">${ach.name}</div>`;
      relicGrid.appendChild(card);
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
    },
    onMute: () => {
      const muted = window.GA.Audio.toggleMute();
      btnMute.textContent = muted ? '🔇' : '🔊';
      showFeedback(muted ? 'Audio Muted' : 'Audio Enabled');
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
          updateMechanismConsole();
          return;
        }
      }
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        if (window.GA.Physics.aabbOverlap(point, p)) {
          p.connected = !p.connected;
          window.GA.Audio.playPlate();
          showFeedback(p.connected ? 'Bronze Pipe Connected!' : 'Bronze Pipe Disconnected');
          updateMechanismConsole();
          return;
        }
      }
      for (let i = 0; i < sandBlockages.length; i++) {
        const sb = sandBlockages[i];
        if (!sb.cleared && window.GA.Physics.aabbOverlap(point, sb)) {
          sb.cleared = true;
          window.GA.Audio.playSplash();
          showFeedback('Sand Cleared! Route Opened');
          updateObjectivesHUD();
          return;
        }
      }
      for (let i = 0; i < screws.length; i++) {
        const sc = screws[i];
        if (window.GA.Physics.aabbOverlap(point, sc)) {
          sc.active = !sc.active;
          window.GA.Audio.playGate();
          showFeedback(sc.active ? 'Archimedes Screw Activated!' : 'Archimedes Screw Deactivated');
          updateMechanismConsole();
          return;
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
        }
      }
      if (Math.abs(mx - (player.x + player.w / 2)) > 20) {
        player.vx = mx > player.x ? player.speed * 0.85 : -player.speed * 0.85;
        player.facing = mx > player.x ? 1 : -1;
      }
    }
  });

  // Button listeners
  btnStart.addEventListener('click', () => {
    loadLevel(0);
    showPlayingUI();
  });

  btnShowcase.addEventListener('click', () => {
    hideAllOverlays();
    hud.classList.add('hidden');
    controlsHint.classList.add('hidden');
    mechanismConsole.classList.add('hidden');
    objectivesPanel.classList.add('hidden');
    showcaseBanner.classList.remove('hidden');
    loadLevel(0);
    showcaseLabel.textContent = `SHOWCASE MODE — ${window.GA.Levels[0].name}`;
    showcaseTimer = 0;
    state = 'SHOWCASE';
  });

  btnExitShowcase.addEventListener('click', showMainMenu);
  btnMenuHud.addEventListener('click', showMainMenu);
  btnVictoryMenu.addEventListener('click', showMainMenu);

  btnHint.addEventListener('click', () => {
    if (state === 'PLAYING') {
      const lvl = currentLevelIdx === -1 ? window.GA.TutorialLevel : window.GA.Levels[currentLevelIdx];
      showFeedback(lvl.subtitle);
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
  if (sliderMusic) {
    sliderMusic.addEventListener('input', (e) => {
      window.GA.Audio.setMusicVolume(Number(e.target.value) / 100);
    });
  }
  if (sliderSfx) {
    sliderSfx.addEventListener('input', (e) => {
      window.GA.Audio.setSfxVolume(Number(e.target.value) / 100);
    });
  }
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
      showFeedback('Chamber Reset');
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
    if (state === 'COMPLETE') {
      completeTimer += dt;
      if (completeTimer >= 3.0) {
        if (currentLevelIdx + 1 < window.GA.Levels.length) {
          loadLevel(currentLevelIdx + 1);
          showPlayingUI();
        }
      }
      return;
    }
    if (state === 'AWAKENING') {
      awakeningTimer += dt;
      if (awakeningTimer >= 3.5) {
        victoryScreen.classList.remove('hidden');
        state = 'VICTORY';
      }
      return;
    }
    if (state === 'SHOWCASE') {
      showcaseTimer += dt;
      if (showcaseTimer > 4.5) {
        showcaseTimer = 0;
        const nextIdx = (currentLevelIdx + 1) % window.GA.Levels.length;
        loadLevel(nextIdx);
        showcaseLabel.textContent = `SHOWCASE MODE — ${window.GA.Levels[nextIdx].name}`;
      }
      return;
    }
    if (state !== 'PLAYING') return;

    if (feedbackTimer > 0) feedbackTimer -= dt;

    // Hover detection
    hoveredObj = null;
    hoveredLabel = '';
    const ptr = window.GA.Controls.pointer;
    if (ptr.inside) {
      const pRect = { x: ptr.x, y: ptr.y, w: 1, h: 1 };
      for (let i = 0; i < diverters.length; i++) {
        if (window.GA.Physics.aabbOverlap(pRect, diverters[i])) {
          hoveredObj = diverters[i];
          hoveredLabel = `Hydraulic Diverter (Route ${diverters[i].route}) — Click to Switch`;
          break;
        }
      }
      if (!hoveredObj) {
        for (let i = 0; i < pipes.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, pipes[i])) {
            hoveredObj = pipes[i];
            hoveredLabel = pipes[i].connected ? 'Bronze Pipe Junction (Connected)' : 'Disconnected Pipe — Click to Connect';
            break;
          }
        }
      }
      if (!hoveredObj) {
        for (let i = 0; i < sandBlockages.length; i++) {
          if (!sandBlockages[i].cleared && window.GA.Physics.aabbOverlap(pRect, sandBlockages[i])) {
            hoveredObj = sandBlockages[i];
            hoveredLabel = 'Sand Blockage — Click to Clear';
            break;
          }
        }
      }
      if (!hoveredObj) {
        for (let i = 0; i < screws.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, screws[i])) {
            hoveredObj = screws[i];
            hoveredLabel = screws[i].active ? 'Archimedes Screw (ON) — Click to Stop' : 'Archimedes Screw (OFF) — Click to Pump';
            break;
          }
        }
      }
      if (!hoveredObj) {
        for (let i = 0; i < blocks.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, blocks[i])) {
            hoveredObj = blocks[i];
            hoveredLabel = blocks[i].material === 'wood' ? 'Aether-Wood (Floats) — Click to Nudge' : 'Heavy Block (Sinks) — Click to Nudge';
            break;
          }
        }
      }
      if (!hoveredObj) {
        for (let i = 0; i < plates.length; i++) {
          if (window.GA.Physics.aabbOverlap(pRect, plates[i])) {
            hoveredObj = plates[i];
            hoveredLabel = plates[i].pressed ? 'Pressure Plate (Active)' : 'Pressure Plate (Weight Needed)';
            break;
          }
        }
      }
    }

    const activeSolids = solids
      .concat(gates.filter(g => g.openProgress < 0.85))
      .concat(sandBlockages.filter(sb => !sb.cleared))
      .concat(bridges);

    for (let i = 0; i < sandBlockages.length; i++) {
      sandBlockages[i].update(dt);
    }
    for (let i = 0; i < diverters.length; i++) {
      diverters[i].update(dt);
    }
    for (let i = 0; i < bridges.length; i++) {
      bridges[i].update(dt);
    }
    for (let i = 0; i < sentries.length; i++) {
      sentries[i].update(dt, blocks);
    }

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
      window.GA.Physics.applyWind(blocks[i], windZones, dt);
      blocks[i].update(waterZones, activeSolids, dt);
    }

    window.GA.Physics.applyWind(player, windZones, dt);
    player.update(window.GA.Controls.input, waterZones, activeSolids, blocks, dt);

    // Check sentry collision (fair reset to chamber start with warning)
    for (let i = 0; i < sentries.length; i++) {
      if (window.GA.Physics.aabbOverlap(player, sentries[i])) {
        const lvl = currentLevelIdx === -1 ? window.GA.TutorialLevel : window.GA.Levels[currentLevelIdx];
        player.x = lvl.playerStart.x;
        player.y = lvl.playerStart.y;
        player.vx = 0;
        player.vy = 0;
        window.GA.Audio.playReset();
        showFeedback('Guardian Sentry! Avoid the Patrol');
        break;
      }
    }

    let plateChanged = false;
    for (let i = 0; i < plates.length; i++) {
      const prev = plates[i].pressed;
      plates[i].update(player, blocks);
      if (plates[i].pressed !== prev) plateChanged = true;
    }
    for (let i = 0; i < gates.length; i++) {
      const g = gates[i];
      const isOpen = plates.some(p => p.targetId === g.id && p.pressed);
      g.update(isOpen, dt);
    }
    if (plateChanged) {
      updateMechanismConsole();
      updateObjectivesHUD();
    }

    updateWaterProgressHUD();

    for (let i = 0; i < crystals.length; i++) {
      const c = crystals[i];
      if (!c.collected && window.GA.Physics.aabbOverlap(player, c)) {
        c.collected = true;
        window.GA.Audio.playCrystal();
        updateCrystalHUD();
        updateObjectivesHUD();
        showFeedback('Cyan Crystal Collected!');
      }
    }

    if (relic && !relic.collected && window.GA.Physics.aabbOverlap(player, relic)) {
      relic.collected = true;
      markRelicCollected(relic.id);
      window.GA.Audio.playPortal();
      showFeedback(`Hidden Relic Found: ${relic.name}!`);
    }

    const allCollected = crystals.every(c => c.collected);
    const allSandCleared = sandBlockages.every(sb => sb.cleared);
    const allGatesOpen = gates.every(g => g.openProgress > 0.5);
    const allObjectivesDone = allCollected && allSandCleared && allGatesOpen;

    if (window.GA.Physics.aabbOverlap(player, portal)) {
      if (!allObjectivesDone) {
        showFeedback('Complete all mandatory objectives first!');
        return;
      }
      window.GA.Audio.playPortal();
      if (currentLevelIdx === -1) {
        showMainMenu();
        return;
      }
      markChamberCompleted(currentLevelIdx);
      if (currentLevelIdx + 1 >= window.GA.Levels.length) {
        hud.classList.add('hidden');
        controlsHint.classList.add('hidden');
        mechanismConsole.classList.add('hidden');
        objectivesPanel.classList.add('hidden');
        awakeningTimer = 0;
        state = 'AWAKENING';
      } else {
        document.getElementById('complete-title').textContent = `${window.GA.Levels[currentLevelIdx].name} Harmonized`;
        chamberComplete.classList.remove('hidden');
        completeTimer = 0;
        state = 'COMPLETE';
      }
    }
  }

  function render() {
    const R = window.GA.Renderer;
    if (state === 'TITLE') {
      R.drawMainMenuScene(ctx, BASE_WIDTH, BASE_HEIGHT, elapsed);
      return;
    }
    if (state === 'COMPLETE') {
      completeTimer += dt;
      if (completeTimer >= 3.0) {
        if (currentLevelIdx + 1 < window.GA.Levels.length) {
          loadLevel(currentLevelIdx + 1);
          showPlayingUI();
        }
      }
      return;
    }
    if (state === 'AWAKENING') {
      R.drawObeliskAwakening(ctx, BASE_WIDTH, BASE_HEIGHT, awakeningTimer / 3.5, elapsed);
      return;
    }
    R.drawBackground(ctx, BASE_WIDTH, BASE_HEIGHT, elapsed);

    if (relic && !relic.collected && window.GA.Physics.aabbOverlap(player, relic)) {
      relic.collected = true;
      markRelicCollected(relic.id);
      window.GA.Audio.playPortal();
      showFeedback(`Hidden Relic Found: ${relic.name}!`);
    }

    const allCollected = crystals.every(c => c.collected);
    R.drawSolids(ctx, solids);
    R.drawWindZones(ctx, windZones, elapsed);
    R.drawMovingBridges(ctx, bridges);
    R.drawPipes(ctx, pipes, elapsed);
    R.drawDiverters(ctx, diverters);
    R.drawSandBlockages(ctx, sandBlockages, elapsed);
    R.drawArchimedesScrews(ctx, screws);
    R.drawPlatesAndGates(ctx, plates, gates);
    R.drawPortal(ctx, portal, allCollected, elapsed);
    R.drawBlocks(ctx, blocks);
    R.drawCrystals(ctx, crystals, elapsed);
    R.drawRelic(ctx, relic, elapsed);
    R.drawSentries(ctx, sentries, elapsed);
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

  loadLevel(0);
  requestAnimationFrame(loop);
})();
