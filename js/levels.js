// 5 Handcrafted Puzzle-Platformer Chambers for GLYPH PYROMETER (G1266)
window.LEVELS = [
  {
    id: 1,
    name: 'SUNKEN MONOLITH COURT',
    difficulty: 'MEDIUM',
    width: 1600,
    height: 900,
    baseTemp: 420,
    spawn: { x: 90, y: 660 },
    portal: { x: 1440, y: 310, w: 64, h: 90 },
    platforms: [
      { x: 0, y: 740, w: 420, h: 160, type: 'sandstone' },
      { x: 420, y: 820, w: 500, h: 80, type: 'sandstone' },
      { x: 540, y: 640, w: 150, h: 28, type: 'crumbling' },
      { x: 920, y: 740, w: 680, h: 160, type: 'sandstone' },
      { x: 1080, y: 570, w: 180, h: 28, type: 'sandstone' },
      { x: 1320, y: 400, w: 280, h: 40, type: 'sandstone' },
      { x: 220, y: 560, w: 140, h: 28, type: 'sandstone' }
    ],
    lava: [
      { x: 420, y: 790, w: 500, h: 40 }
    ],
    obelisks: [
      { id: 'ob1', x: 280, y: 490, active: false, isCore: true },
      { id: 'ob2', x: 1160, y: 500, active: false, isCore: true }
    ],
    nodes: [
      { id: 'n1', x: 180, y: 700, color: 'cyan', rotation: 90, targetRotation: 0, railId: null },
      { id: 'n2', x: 1010, y: 700, color: 'orange', rotation: 180, targetRotation: 0, railId: null }
    ],
    obstacles: [
      { x1: 720, y1: 520, x2: 720, y2: 720, w: 28, h: 28, speed: 0.9, progress: 0 }
    ],
    rails: [
      { id: 'r1', expectedColor: 'cyan', x1: 480, y1: 680, x2: 830, y2: 680, w: 110, h: 22, obeliskId: 'ob1', speed: 0.45, progress: 0 },
      { id: 'r2', expectedColor: 'orange', x1: 1280, y1: 570, x2: 1280, y2: 400, w: 90, h: 22, obeliskId: 'ob2', speed: 0.5, progress: 0 }
    ],
    gates: [],
    beams: []
  },
  {
    id: 2,
    name: 'TWIN OBELISK CRUCIBLE',
    difficulty: 'MEDIUM',
    width: 1800,
    height: 950,
    baseTemp: 460,
    spawn: { x: 80, y: 690 },
    portal: { x: 1640, y: 260, w: 64, h: 90 },
    platforms: [
      { x: 0, y: 770, w: 320, h: 180, type: 'sandstone' },
      { x: 320, y: 860, w: 1160, h: 90, type: 'sandstone' },
      { x: 420, y: 660, w: 160, h: 28, type: 'sandstone' },
      { x: 740, y: 560, w: 180, h: 28, type: 'sandstone' },
      { x: 1080, y: 660, w: 180, h: 28, type: 'sandstone' },
      { x: 1480, y: 770, w: 320, h: 180, type: 'sandstone' },
      { x: 1480, y: 350, w: 320, h: 40, type: 'sandstone' },
      { x: 1120, y: 420, w: 150, h: 28, type: 'sandstone' }
    ],
    lava: [
      { x: 320, y: 825, w: 1160, h: 45 }
    ],
    obelisks: [
      { id: 'ob1', x: 490, y: 590, active: false, isCore: true },
      { id: 'ob2', x: 1160, y: 590, active: false, isCore: true }
    ],
    rails: [
      { x1: 600, y1: 660, x2: 720, y2: 560, w: 100, h: 22, obeliskId: 'ob1', speed: 0.55, progress: 0 },
      { x1: 1320, y1: 720, x2: 1320, y2: 350, w: 110, h: 22, obeliskId: 'ob2', speed: 0.45, progress: 0 }
    ],
    gates: [
      { x: 1480, y: 200, w: 26, h: 150, obeliskId: 'ob2', invert: false }
    ],
    beams: [
      { x: 820, y: 320, w: 18, h: 240, obeliskId: 'ob1', invert: false }
    ]
  },
  {
    id: 3,
    name: 'KILN GATE SANCTUM',
    difficulty: 'MEDIUM-HARD',
    width: 1900,
    height: 1000,
    baseTemp: 500,
    spawn: { x: 90, y: 740 },
    portal: { x: 1740, y: 210, w: 64, h: 90 },
    platforms: [
      { x: 0, y: 820, w: 360, h: 180, type: 'sandstone' },
      { x: 360, y: 910, w: 1180, h: 90, type: 'sandstone' },
      { x: 440, y: 700, w: 160, h: 28, type: 'sandstone' },
      { x: 700, y: 580, w: 180, h: 28, type: 'sandstone' },
      { x: 420, y: 420, w: 180, h: 28, type: 'sandstone' },
      { x: 1020, y: 700, w: 220, h: 28, type: 'sandstone' },
      { x: 1320, y: 540, w: 180, h: 28, type: 'sandstone' },
      { x: 1540, y: 820, w: 360, h: 180, type: 'sandstone' },
      { x: 1560, y: 300, w: 340, h: 40, type: 'sandstone' }
    ],
    lava: [
      { x: 360, y: 875, w: 1180, h: 45 }
    ],
    obelisks: [
      { id: 'ob1', x: 500, y: 350, active: false, isCore: true },
      { id: 'ob2', x: 1120, y: 630, active: false, isCore: true },
      { id: 'ob3', x: 1400, y: 470, active: false, isCore: true }
    ],
    rails: [
      { x1: 600, y1: 700, x2: 960, y2: 700, w: 110, h: 22, obeliskId: 'ob1', speed: 0.55, progress: 0 },
      { x1: 1480, y1: 540, x2: 1480, y2: 300, w: 96, h: 22, obeliskId: 'ob3', speed: 0.5, progress: 0 }
    ],
    gates: [
      { x: 1020, y: 550, w: 24, h: 150, obeliskId: 'ob1', invert: false },
      { x: 1560, y: 150, w: 26, h: 150, obeliskId: 'ob2', invert: false }
    ],
    beams: [
      { x: 780, y: 360, w: 18, h: 220, obeliskId: 'ob1', invert: false }
    ]
  },
  {
    id: 4,
    name: 'THE PYROMETER GAUNTLET',
    difficulty: 'HARD',
    width: 2100,
    height: 1050,
    baseTemp: 540,
    spawn: { x: 80, y: 780 },
    portal: { x: 1940, y: 180, w: 64, h: 90 },
    platforms: [
      { x: 0, y: 860, w: 280, h: 190, type: 'sandstone' },
      { x: 280, y: 950, w: 1540, h: 100, type: 'sandstone' },
      { x: 380, y: 740, w: 140, h: 28, type: 'sandstone' },
      { x: 640, y: 620, w: 140, h: 28, type: 'sandstone' },
      { x: 920, y: 500, w: 160, h: 28, type: 'sandstone' },
      { x: 1220, y: 640, w: 170, h: 28, type: 'sandstone' },
      { x: 1500, y: 500, w: 160, h: 28, type: 'sandstone' },
      { x: 1820, y: 860, w: 280, h: 190, type: 'sandstone' },
      { x: 1780, y: 270, w: 320, h: 40, type: 'sandstone' }
    ],
    lava: [
      { x: 280, y: 915, w: 1540, h: 45 }
    ],
    obelisks: [
      { id: 'ob1', x: 700, y: 550, active: false, isCore: true },
      { id: 'ob2', x: 1295, y: 570, active: false, isCore: true },
      { id: 'ob3', x: 1570, y: 430, active: false, isCore: true }
    ],
    rails: [
      { x1: 1080, y1: 500, x2: 1210, y2: 640, w: 96, h: 22, obeliskId: 'ob1', speed: 0.65, progress: 0 },
      { x1: 1660, y1: 500, x2: 1660, y2: 270, w: 96, h: 22, obeliskId: 'ob3', speed: 0.6, progress: 0 }
    ],
    gates: [
      { x: 1780, y: 120, w: 26, h: 150, obeliskId: 'ob2', invert: false }
    ],
    beams: [
      { x: 990, y: 280, w: 18, h: 220, obeliskId: 'ob1', invert: false },
      { x: 1380, y: 380, w: 18, h: 260, obeliskId: 'ob2', invert: false }
    ]
  },
  {
    id: 5,
    name: 'HEART OF THE SUN FORGE',
    difficulty: 'HARD',
    width: 2300,
    height: 1100,
    baseTemp: 580,
    spawn: { x: 90, y: 820 },
    portal: { x: 2140, y: 170, w: 64, h: 90 },
    platforms: [
      { x: 0, y: 900, w: 280, h: 200, type: 'sandstone' },
      { x: 280, y: 990, w: 1740, h: 110, type: 'sandstone' },
      { x: 360, y: 780, w: 140, h: 28, type: 'sandstone' },
      { x: 600, y: 650, w: 150, h: 28, type: 'sandstone' },
      { x: 340, y: 490, w: 150, h: 28, type: 'sandstone' },
      { x: 880, y: 540, w: 160, h: 28, type: 'sandstone' },
      { x: 1180, y: 680, w: 160, h: 28, type: 'sandstone' },
      { x: 1480, y: 520, w: 160, h: 28, type: 'sandstone' },
      { x: 1760, y: 380, w: 150, h: 28, type: 'sandstone' },
      { x: 2020, y: 900, w: 280, h: 200, type: 'sandstone' },
      { x: 1980, y: 260, w: 320, h: 40, type: 'sandstone' }
    ],
    lava: [
      { x: 280, y: 955, w: 1740, h: 45 }
    ],
    obelisks: [
      { id: 'ob1', x: 405, y: 420, active: false, isCore: true },
      { id: 'ob2', x: 950, y: 470, active: false, isCore: true },
      { id: 'ob3', x: 1250, y: 610, active: false, isCore: true },
      { id: 'ob4', x: 1825, y: 310, active: false, isCore: true }
    ],
    rails: [
      { x1: 750, y1: 650, x2: 880, y2: 540, w: 96, h: 22, obeliskId: 'ob1', speed: 0.7, progress: 0 },
      { x1: 1340, y1: 680, x2: 1480, y2: 520, w: 96, h: 22, obeliskId: 'ob3', speed: 0.65, progress: 0 },
      { x1: 1910, y1: 380, x2: 1910, y2: 260, w: 90, h: 22, obeliskId: 'ob4', speed: 0.65, progress: 0 }
    ],
    gates: [
      { x: 1180, y: 520, w: 24, h: 160, obeliskId: 'ob2', invert: false },
      { x: 1980, y: 110, w: 26, h: 150, obeliskId: 'ob4', invert: false }
    ],
    beams: [
      { x: 670, y: 410, w: 18, h: 240, obeliskId: 'ob1', invert: false },
      { x: 1550, y: 280, w: 18, h: 240, obeliskId: 'ob3', invert: false }
    ]
  }
];
