// 5 Handcrafted Puzzle-Platformer Levels for GLYPH PYROMETER (G1266)
window.LEVELS = [
  {
    id: 1,
    name: 'THE FORGOTTEN COURT',
    difficulty: 'EASY',
    width: 1500,
    height: 850,
    baseTemp: 380,
    windMode: 'none',
    tutorialHint: 'DRAG NODES TO MATCHING RAILS • PRESS [Q] TO ROTATE • PRESS [E] AT OBELISK',
    spawn: { x: 80, y: 640 },
    portal: { x: 1340, y: 410, w: 64, h: 90 },
    platforms: [
      { x: 0, y: 720, w: 520, h: 130, type: 'sandstone' },
      { x: 580, y: 640, w: 260, h: 28, type: 'sandstone' },
      { x: 900, y: 560, w: 240, h: 28, type: 'sandstone' },
      { x: 1200, y: 500, w: 300, h: 350, type: 'sandstone' }
    ],
    lava: [
      { x: 520, y: 805, w: 680, h: 45 }
    ],
    obelisks: [
      { id: 'ob1', x: 1020, y: 490, active: false, isCore: true }
    ],
    nodes: [
      { id: 'n1', x: 220, y: 680, color: 'cyan', rotation: 90, targetRotation: 0, railId: null },
      { id: 'n2', x: 320, y: 680, color: 'orange', rotation: 180, targetRotation: 0, railId: null }
    ],
    obstacles: [],
    rails: [
      { id: 'r1', expectedColor: 'cyan', x1: 380, y1: 680, x2: 560, y2: 640, w: 100, h: 22, obeliskId: 'ob1', speed: 0.4, progress: 0 },
      { id: 'r2', expectedColor: 'orange', x1: 780, y1: 600, x2: 900, y2: 560, w: 100, h: 22, obeliskId: 'ob1', speed: 0.4, progress: 0 }
    ],
    gates: [],
    beams: []
  },
  {
    id: 2,
    name: 'THE SHIFTING OBELISKS',
    difficulty: 'MEDIUM',
    width: 1800,
    height: 950,
    baseTemp: 440,
    windMode: 'periodic',
    timeLimit: 120,
    spawn: { x: 80, y: 690 },
    portal: { x: 1640, y: 260, w: 64, h: 90 },
    platforms: [
      { x: 0, y: 770, w: 340, h: 180, type: 'sandstone' },
      { x: 340, y: 860, w: 1140, h: 90, type: 'sandstone' },
      { x: 420, y: 660, w: 160, h: 28, type: 'sandstone' },
      { x: 740, y: 560, w: 180, h: 28, type: 'sandstone' },
      { x: 1080, y: 660, w: 180, h: 28, type: 'sandstone' },
      { x: 1480, y: 770, w: 320, h: 180, type: 'sandstone' },
      { x: 1480, y: 350, w: 320, h: 40, type: 'sandstone' }
    ],
    lava: [
      { x: 340, y: 825, w: 1140, h: 45 }
    ],
    obelisks: [
      { id: 'ob1', x: 490, y: 590, active: false, isCore: true },
      { id: 'ob2', x: 1160, y: 590, active: false, isCore: true }
    ],
    nodes: [
      { id: 'n1', x: 160, y: 730, color: 'cyan', rotation: 90, targetRotation: 0, railId: null },
      { id: 'n2', x: 240, y: 730, color: 'orange', rotation: 180, targetRotation: 0, railId: null },
      { id: 'n3', x: 800, y: 520, color: 'gold', rotation: 270, targetRotation: 0, railId: null },
      { id: 'n4', x: 1120, y: 620, color: 'cyan', rotation: 90, targetRotation: 0, railId: null }
    ],
    obstacles: [
      { x1: 650, y1: 480, x2: 650, y2: 690, w: 26, h: 26, speed: 0.85, progress: 0 }
    ],
    rails: [
      { id: 'r1', expectedColor: 'cyan', x1: 600, y1: 660, x2: 720, y2: 560, w: 100, h: 22, obeliskId: 'ob1', speed: 0.55, progress: 0 },
      { id: 'r2', expectedColor: 'orange', x1: 940, y1: 600, x2: 1060, y2: 660, w: 100, h: 22, obeliskId: 'ob1', speed: 0.5, progress: 0 },
      { id: 'r3', expectedColor: 'gold', x1: 1320, y1: 720, x2: 1320, y2: 350, w: 110, h: 22, obeliskId: 'ob2', speed: 0.45, progress: 0 }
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
    name: 'THE CRACKING MONOLITH',
    difficulty: 'MEDIUM-HARD',
    width: 1950,
    height: 1000,
    baseTemp: 490,
    windMode: 'shifting',
    maxAdjustments: 18,
    spawn: { x: 90, y: 740 },
    portal: { x: 1790, y: 210, w: 64, h: 90 },
    platforms: [
      { x: 0, y: 820, w: 360, h: 180, type: 'sandstone' },
      { x: 360, y: 910, w: 1200, h: 90, type: 'sandstone' },
      { x: 440, y: 700, w: 150, h: 28, type: 'crumbling' },
      { x: 700, y: 580, w: 170, h: 28, type: 'sandstone' },
      { x: 420, y: 420, w: 170, h: 28, type: 'crumbling' },
      { x: 1020, y: 700, w: 210, h: 28, type: 'sandstone' },
      { x: 1320, y: 540, w: 170, h: 28, type: 'crumbling' },
      { x: 1560, y: 820, w: 390, h: 180, type: 'sandstone' },
      { x: 1580, y: 300, w: 370, h: 40, type: 'sandstone' }
    ],
    lava: [
      { x: 360, y: 875, w: 1200, h: 45 }
    ],
    obelisks: [
      { id: 'ob1', x: 500, y: 350, active: false, isCore: true },
      { id: 'ob2', x: 1120, y: 630, active: false, isCore: true },
      { id: 'ob3', x: 1400, y: 470, active: false, isCore: true }
    ],
    nodes: [
      { id: 'n1', x: 160, y: 780, color: 'cyan', rotation: 90, targetRotation: 0, railId: null },
      { id: 'n2', x: 240, y: 780, color: 'orange', rotation: 180, targetRotation: 0, railId: null },
      { id: 'n3', x: 750, y: 540, color: 'gold', rotation: 90, targetRotation: 0, railId: null },
      { id: 'n4', x: 1060, y: 660, color: 'cyan', rotation: 270, targetRotation: 0, railId: null },
      { id: 'n5', x: 1180, y: 660, color: 'orange', rotation: 90, targetRotation: 0, railId: null },
      { id: 'n6', x: 1360, y: 500, color: 'gold', rotation: 180, targetRotation: 0, railId: null }
    ],
    obstacles: [
      { x1: 880, y1: 420, x2: 880, y2: 680, w: 28, h: 28, speed: 0.95, progress: 0 }
    ],
    rails: [
      { id: 'r1', expectedColor: 'cyan', x1: 600, y1: 700, x2: 960, y2: 700, w: 110, h: 22, obeliskId: 'ob1', speed: 0.55, progress: 0 },
      { id: 'r2', expectedColor: 'gold', x1: 1490, y1: 540, x2: 1490, y2: 300, w: 96, h: 22, obeliskId: 'ob3', speed: 0.5, progress: 0 }
    ],
    gates: [
      { x: 1020, y: 550, w: 24, h: 150, obeliskId: 'ob1', invert: false },
      { x: 1580, y: 150, w: 26, h: 150, obeliskId: 'ob2', invert: false }
    ],
    beams: [
      { x: 780, y: 360, w: 18, h: 220, obeliskId: 'ob1', invert: false }
    ]
  },
  {
    id: 4,
    name: 'THE INFERNO CIRCUIT',
    difficulty: 'HARD',
    width: 2150,
    height: 1050,
    baseTemp: 550,
    windMode: 'shifting',
    timeLimit: 150,
    spawn: { x: 80, y: 780 },
    portal: { x: 1980, y: 180, w: 64, h: 90 },
    platforms: [
      { x: 0, y: 860, w: 280, h: 190, type: 'sandstone' },
      { x: 280, y: 950, w: 1560, h: 100, type: 'sandstone' },
      { x: 380, y: 740, w: 140, h: 28, type: 'crumbling' },
      { x: 640, y: 620, w: 140, h: 28, type: 'sandstone' },
      { x: 920, y: 500, w: 160, h: 28, type: 'crumbling' },
      { x: 1220, y: 640, w: 170, h: 28, type: 'sandstone' },
      { x: 1500, y: 500, w: 160, h: 28, type: 'crumbling' },
      { x: 1840, y: 860, w: 310, h: 190, type: 'sandstone' },
      { x: 1800, y: 270, w: 350, h: 40, type: 'sandstone' }
    ],
    lava: [
      { x: 280, y: 915, w: 1560, h: 45 }
    ],
    obelisks: [
      { id: 'ob1', x: 700, y: 550, active: false, isCore: true },
      { id: 'ob2', x: 1295, y: 570, active: false, isCore: true },
      { id: 'ob3', x: 1570, y: 430, active: false, isCore: true }
    ],
    nodes: [
      { id: 'n1', x: 140, y: 820, color: 'cyan', rotation: 90, targetRotation: 0, railId: null },
      { id: 'n2', x: 210, y: 820, color: 'orange', rotation: 180, targetRotation: 0, railId: null },
      { id: 'n3', x: 660, y: 580, color: 'gold', rotation: 270, targetRotation: 0, railId: null, malfunction: true },
      { id: 'n4', x: 740, y: 580, color: 'cyan', rotation: 90, targetRotation: 0, railId: null },
      { id: 'n5', x: 1240, y: 600, color: 'orange', rotation: 180, targetRotation: 0, railId: null, malfunction: true },
      { id: 'n6', x: 1340, y: 600, color: 'gold', rotation: 90, targetRotation: 0, railId: null },
      { id: 'n7', x: 1520, y: 460, color: 'cyan', rotation: 270, targetRotation: 0, railId: null },
      { id: 'n8', x: 1620, y: 460, color: 'orange', rotation: 90, targetRotation: 0, railId: null }
    ],
    obstacles: [
      { x1: 540, y1: 560, x2: 540, y2: 760, w: 28, h: 28, speed: 1.0, progress: 0 },
      { x1: 1120, y1: 440, x2: 1120, y2: 680, w: 28, h: 28, speed: 1.1, progress: 0.5 }
    ],
    rails: [
      { id: 'r1', expectedColor: 'cyan', x1: 1080, y1: 500, x2: 1210, y2: 640, w: 96, h: 22, obeliskId: 'ob1', speed: 0.65, progress: 0 },
      { id: 'r2', expectedColor: 'orange', x1: 1660, y1: 500, x2: 1660, y2: 270, w: 96, h: 22, obeliskId: 'ob3', speed: 0.6, progress: 0 }
    ],
    gates: [
      { x: 1800, y: 120, w: 26, h: 150, obeliskId: 'ob2', invert: false }
    ],
    beams: [
      { x: 990, y: 280, w: 18, h: 220, obeliskId: 'ob1', invert: false },
      { x: 1380, y: 380, w: 18, h: 260, obeliskId: 'ob2', invert: false }
    ]
  },
  {
    id: 5,
    name: 'THE FINAL PYROMETER',
    difficulty: 'VERY HARD',
    width: 2350,
    height: 1100,
    baseTemp: 600,
    windMode: 'rapid',
    maxAdjustments: 28,
    timeLimit: 180,
    spawn: { x: 90, y: 820 },
    portal: { x: 2180, y: 170, w: 64, h: 90 },
    platforms: [
      { x: 0, y: 900, w: 280, h: 200, type: 'sandstone' },
      { x: 280, y: 990, w: 1760, h: 110, type: 'sandstone' },
      { x: 360, y: 780, w: 140, h: 28, type: 'crumbling' },
      { x: 600, y: 650, w: 150, h: 28, type: 'sandstone' },
      { x: 340, y: 490, w: 150, h: 28, type: 'crumbling' },
      { x: 880, y: 540, w: 160, h: 28, type: 'sandstone' },
      { x: 1180, y: 680, w: 160, h: 28, type: 'crumbling' },
      { x: 1480, y: 520, w: 160, h: 28, type: 'sandstone' },
      { x: 1760, y: 380, w: 150, h: 28, type: 'crumbling' },
      { x: 2040, y: 900, w: 310, h: 200, type: 'sandstone' },
      { x: 2000, y: 260, w: 350, h: 40, type: 'sandstone' }
    ],
    lava: [
      { x: 280, y: 955, w: 1760, h: 45 }
    ],
    obelisks: [
      { id: 'ob1', x: 405, y: 420, active: false, isCore: true },
      { id: 'ob2', x: 950, y: 470, active: false, isCore: true },
      { id: 'ob3', x: 1250, y: 610, active: false, isCore: true },
      { id: 'ob4', x: 1825, y: 310, active: false, isCore: true }
    ],
    nodes: [
      { id: 'n1', x: 130, y: 860, color: 'cyan', rotation: 90, targetRotation: 0, railId: null },
      { id: 'n2', x: 210, y: 860, color: 'orange', rotation: 180, targetRotation: 0, railId: null },
      { id: 'n3', x: 630, y: 610, color: 'gold', rotation: 270, targetRotation: 0, railId: null },
      { id: 'n4', x: 710, y: 610, color: 'cyan', rotation: 90, targetRotation: 0, railId: null, malfunction: true },
      { id: 'n5', x: 910, y: 500, color: 'orange', rotation: 180, targetRotation: 0, railId: null },
      { id: 'n6', x: 1000, y: 500, color: 'gold', rotation: 90, targetRotation: 0, railId: null },
      { id: 'n7', x: 1210, y: 640, color: 'cyan', rotation: 270, targetRotation: 0, railId: null },
      { id: 'n8', x: 1300, y: 640, color: 'orange', rotation: 90, targetRotation: 0, railId: null, malfunction: true },
      { id: 'n9', x: 1510, y: 480, color: 'gold', rotation: 180, targetRotation: 0, railId: null },
      { id: 'n10', x: 1790, y: 340, color: 'cyan', rotation: 90, targetRotation: 0, railId: null }
    ],
    obstacles: [
      { x1: 520, y1: 520, x2: 520, y2: 760, w: 28, h: 28, speed: 1.15, progress: 0 },
      { x1: 1080, y1: 460, x2: 1080, y2: 700, w: 28, h: 28, speed: 1.2, progress: 0.4 },
      { x1: 1680, y1: 300, x2: 1680, y2: 540, w: 28, h: 28, speed: 1.25, progress: 0.8 }
    ],
    rails: [
      { id: 'r1', expectedColor: 'cyan', x1: 750, y1: 650, x2: 880, y2: 540, w: 96, h: 22, obeliskId: 'ob1', speed: 0.7, progress: 0 },
      { id: 'r2', expectedColor: 'orange', x1: 1340, y1: 680, x2: 1480, y2: 520, w: 96, h: 22, obeliskId: 'ob3', speed: 0.65, progress: 0 },
      { id: 'r3', expectedColor: 'gold', x1: 1910, y1: 380, x2: 1910, y2: 260, w: 90, h: 22, obeliskId: 'ob4', speed: 0.65, progress: 0 }
    ],
    gates: [
      { x: 1180, y: 520, w: 24, h: 160, obeliskId: 'ob2', invert: false },
      { x: 2000, y: 110, w: 26, h: 150, obeliskId: 'ob4', invert: false }
    ],
    beams: [
      { x: 670, y: 410, w: 18, h: 240, obeliskId: 'ob1', invert: false },
      { x: 1550, y: 280, w: 18, h: 240, obeliskId: 'ob3', invert: false }
    ]
  }
];

