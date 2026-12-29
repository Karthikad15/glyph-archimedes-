window.GA = window.GA || {};

window.GA.TutorialLevel = {
  id: -1,
  name: 'Tutorial: Codex of Archimedes',
  difficulty: 'TRAINING',
  subtitle: 'Click the Pipe Junction, activate the Pump, and collect the Crystal!',
  playerStart: { x: 70, y: 540 },
  portal: { x: 1080, y: 480, w: 54, h: 80 },
  solids: [
    { x: 0, y: 600, w: 360, h: 120 },
    { x: 360, y: 670, w: 280, h: 50 },
    { x: 640, y: 560, w: 560, h: 160 },
    { x: 860, y: 340, w: 340, h: 90 },
    { x: -20, y: 0, w: 20, h: 720 },
    { x: 1200, y: 0, w: 20, h: 720 }
  ],
  waterZones: [
    { x: 360, y: 575, w: 280, h: 95 },
    { x: 640, y: 530, w: 180, h: 30 }
  ],
  blocks: [
    { x: 220, y: 540, w: 52, h: 52, material: 'wood' },
    { x: 740, y: 500, w: 48, h: 48, material: 'stone' }
  ],
  plates: [
    { x: 800, y: 550, w: 70, targetId: 'tutGate' }
  ],
  gates: [
    { id: 'tutGate', x: 880, y: 430, w: 28, h: 130, openOffsetY: -125 }
  ],
  screws: [
    { id: 'tutScrew', x: 605, y: 420, w: 42, h: 150, active: false, sourceIdx: 0, targetIdx: 1, transferRate: 28, minSourceH: 30, maxTargetH: 130 }
  ],
  pipes: [
    { id: 'tutPipe', x1: 645, y1: 435, x2: 730, y2: 530, connected: false }
  ],
  crystals: [
    { x: 990, y: 500 }
  ]
};

window.GA.Levels = [
  {
    id: 0,
    name: 'I. Forgotten Oasis',
    difficulty: 'INITIATE',
    subtitle: 'Clear the sand blockage, connect the bronze pipe, and pump water to the upper tank.',
    playerStart: { x: 80, y: 540 },
    portal: { x: 1080, y: 420, w: 54, h: 80 },
    solids: [
      { x: 0, y: 600, w: 360, h: 120 },
      { x: 360, y: 670, w: 280, h: 50 }, // lower spring floor
      { x: 640, y: 560, w: 300, h: 160 }, // upper collection tank terrace
      { x: 940, y: 500, w: 260, h: 220 },
      { x: -20, y: 0, w: 20, h: 720 },
      { x: 1200, y: 0, w: 20, h: 720 }
    ],
    waterZones: [
      { x: 360, y: 575, w: 280, h: 95, flowDir: 1 }, // lower spring
      { x: 640, y: 530, w: 180, h: 30 }              // upper collection tank
    ],
    blocks: [
      { x: 230, y: 540, w: 56, h: 56, material: 'wood' }
    ],
    sandBlockages: [
      { id: 'oasisSand', x: 320, y: 530, w: 42, h: 70 }
    ],
    screws: [
      { id: 'oasisScrew', x: 605, y: 420, w: 42, h: 150, active: false, sourceIdx: 0, targetIdx: 1, transferRate: 26, minSourceH: 30, maxTargetH: 130 }
    ],
    pipes: [
      { id: 'oasisPipe', x1: 645, y1: 435, x2: 730, y2: 530, connected: false }
    ],
    plates: [],
    gates: [],
    crystals: [
      { x: 480, y: 510 },
      { x: 730, y: 470 },
      { x: 1020, y: 440 }
    ],
    relic: { id: 'relic_oasis', name: 'Sun-Dial of the Oasis', x: 140, y: 540 }
  },
  {
    id: 1,
    name: 'II. Golden Aqueducts',
    difficulty: 'APPRENTICE',
    subtitle: 'Route water through both aqueducts, sink the stone onto the plate, and open the bronze gate.',
    playerStart: { x: 70, y: 500 },
    portal: { x: 1090, y: 480, w: 54, h: 80 },
    solids: [
      { x: 0, y: 560, w: 320, h: 160 },
      { x: 320, y: 670, w: 320, h: 50 }, // deep aqueduct basin
      { x: 640, y: 560, w: 560, h: 160 },
      { x: 860, y: 340, w: 340, h: 90 }, // upper ceiling holding gate
      { x: -20, y: 0, w: 20, h: 720 },
      { x: 1200, y: 0, w: 20, h: 720 }
    ],
    waterZones: [
      { x: 320, y: 545, w: 320, h: 125, flowDir: 1 }, // lower aqueduct spring
      { x: 640, y: 530, w: 180, h: 30 },              // mid aqueduct channel
      { x: 840, y: 310, w: 140, h: 30 }               // upper temple reservoir
    ],
    screws: [
      { id: 'aqueductScrew1', x: 605, y: 420, w: 42, h: 150, active: false, sourceIdx: 0, targetIdx: 1, transferRate: 26, minSourceH: 30, maxTargetH: 130 },
      { id: 'aqueductScrew2', x: 795, y: 310, w: 42, h: 220, active: false, sourceIdx: 1, targetIdx: 2, transferRate: 22, minSourceH: 20, maxTargetH: 90 }
    ],
    pipes: [
      { id: 'aqueductPipe1', x1: 645, y1: 435, x2: 730, y2: 530, connected: false },
      { id: 'aqueductPipe2', x1: 835, y1: 325, x2: 910, y2: 340, connected: true }
    ],
    diverters: [
      { id: 'aqueductDiverter', x: 545, y: 518, w: 42, h: 42, route: 'A', screwId: 'aqueductScrew1', targetA: 1, targetB: 2 }
    ],
    blocks: [
      { x: 190, y: 500, w: 48, h: 48, material: 'stone' },
      { x: 260, y: 500, w: 52, h: 52, material: 'wood' }
    ],
    plates: [
      { x: 440, y: 660, w: 80, targetId: 'gate1' }
    ],
    gates: [
      { id: 'gate1', x: 880, y: 430, w: 28, h: 130, openOffsetY: -125 }
    ],
    crystals: [
      { x: 465, y: 470 },
      { x: 760, y: 500 },
      { x: 1010, y: 500 }
    ],
    relic: { id: 'relic_aqueduct', name: 'Golden Chalice of Flow', x: 900, y: 280 }
  },
  {
    id: 2,
    name: 'III. Guardian Citadel',
    difficulty: 'ADEPT',
    subtitle: 'Evade the Guardian Sentry, ride the moving bridge, and open the citadel gate.',
    playerStart: { x: 70, y: 580 },
    portal: { x: 1080, y: 170, w: 54, h: 80 },
    solids: [
      { x: 0, y: 640, w: 1200, h: 80 },
      { x: 240, y: 510, w: 220, h: 28 },
      { x: 700, y: 400, w: 180, h: 28 },
      { x: 860, y: 250, w: 340, h: 30 },
      { x: 860, y: 80, w: 340, h: 40 },
      { x: -20, y: 0, w: 20, h: 720 },
      { x: 1200, y: 0, w: 20, h: 720 }
    ],
    waterZones: [],
    bridges: [
      { x: 470, y: 450, w: 120, h: 22, x2: 580, speed: 70 }
    ],
    sentries: [
      { x: 520, y: 600, w: 32, h: 40, xMin: 440, xMax: 840, speed: 95 }
    ],
    blocks: [
      { x: 730, y: 340, w: 48, h: 48, material: 'bronze' }
    ],
    plates: [
      { x: 320, y: 630, w: 70, targetId: 'citadelGate' }
    ],
    gates: [
      { id: 'citadelGate', x: 880, y: 120, w: 28, h: 130, openOffsetY: -115 }
    ],
    crystals: [
      { x: 330, y: 455 },
      { x: 760, y: 345 },
      { x: 990, y: 195 }
    ],
    relic: { id: 'relic_citadel', name: 'Aegis of the Guardian', x: 1120, y: 580 }
  },
  {
    id: 3,
    name: 'IV. Shattered Labyrinth',
    difficulty: 'MASTER',
    subtitle: 'Connect the rotating pipe, ride the broken bridge, and harness the desert updraft.',
    playerStart: { x: 60, y: 480 },
    portal: { x: 1090, y: 240, w: 54, h: 80 },
    solids: [
      { x: 0, y: 540, w: 240, h: 180 },
      { x: 240, y: 660, w: 280, h: 60 },
      { x: 520, y: 520, w: 200, h: 200 },
      { x: 720, y: 660, w: 240, h: 60 },
      { x: 960, y: 320, w: 240, h: 400 },
      { x: 760, y: 410, w: 160, h: 26 },
      { x: -20, y: 0, w: 20, h: 720 },
      { x: 1200, y: 0, w: 20, h: 720 }
    ],
    waterZones: [
      { x: 240, y: 530, w: 280, h: 130, flowDir: 1 },
      { x: 720, y: 530, w: 240, h: 130 }
    ],
    windZones: [
      { x: 520, y: 310, w: 260, h: 180, forceX: 260, forceY: -180 }
    ],
    bridges: [
      { x: 540, y: 470, w: 110, h: 20, x2: 650, speed: 65 }
    ],
    screws: [
      { id: 'labyrinthScrew', x: 485, y: 400, w: 42, h: 140, active: false, sourceIdx: 0, targetIdx: 1, transferRate: 24, minSourceH: 30, maxTargetH: 150 }
    ],
    pipes: [
      { id: 'labyrinthPipe', x1: 525, y1: 415, x2: 720, y2: 530, connected: false }
    ],
    diverters: [
      { id: 'labyrinthDiverter', x: 430, y: 480, w: 42, h: 42, route: 'A', screwId: 'labyrinthScrew', targetA: 1, targetB: 0 }
    ],
    blocks: [
      { x: 150, y: 480, w: 54, h: 54, material: 'wood' },
      { x: 600, y: 460, w: 50, h: 50, material: 'wood' }
    ],
    plates: [],
    gates: [],
    crystals: [
      { x: 370, y: 460 },
      { x: 610, y: 450 },
      { x: 830, y: 350 }
    ],
    relic: { id: 'relic_labyrinth', name: 'Compass of the Ancients', x: 580, y: 460 }
  },
  {
    id: 4,
    name: 'V. Eternal Obelisk',
    difficulty: 'GRANDMASTER',
    subtitle: 'Harmonize weight, buoyancy, and bronze to awaken the Eternal Obelisk.',
    playerStart: { x: 60, y: 560 },
    portal: { x: 1085, y: 150, w: 58, h: 86 },
    solids: [
      { x: 0, y: 620, w: 300, h: 100 },
      { x: 300, y: 680, w: 340, h: 40 },
      { x: 640, y: 560, w: 200, h: 160 },
      { x: 840, y: 420, w: 180, h: 300 },
      { x: 1020, y: 236, w: 180, h: 484 },
      { x: 960, y: 70, w: 240, h: 40 },
      { x: -20, y: 0, w: 20, h: 720 },
      { x: 1200, y: 0, w: 20, h: 720 }
    ],
    waterZones: [
      { x: 300, y: 560, w: 340, h: 120 },
      { x: 640, y: 530, w: 200, h: 30 }
    ],
    screws: [
      { id: 'obeliskScrew', x: 605, y: 420, w: 42, h: 150, active: false, sourceIdx: 0, targetIdx: 1, transferRate: 24, minSourceH: 30, maxTargetH: 120 }
    ],
    pipes: [
      { id: 'obeliskPipe', x1: 645, y1: 435, x2: 730, y2: 530, connected: true }
    ],
    diverters: [
      { id: 'obeliskDiverter', x: 545, y: 518, w: 42, h: 42, route: 'A', screwId: 'obeliskScrew', targetA: 1, targetB: 0 }
    ],
    blocks: [
      { x: 140, y: 560, w: 48, h: 48, material: 'stone' },
      { x: 220, y: 560, w: 54, h: 54, material: 'wood' }
    ],
    sandBlockages: [
      { id: 'obeliskSand', x: 270, y: 550, w: 38, h: 70 }
    ],
    plates: [
      { x: 440, y: 670, w: 80, targetId: 'obeliskGate' }
    ],
    gates: [
      { id: 'obeliskGate', x: 1030, y: 110, w: 28, h: 126, openOffsetY: -120 }
    ],
    crystals: [
      { x: 465, y: 490 },
      { x: 730, y: 500 },
      { x: 915, y: 360 }
    ],
    relic: { id: 'relic_obelisk', name: 'Crown of Archimedes', x: 740, y: 500 }
  }
];
