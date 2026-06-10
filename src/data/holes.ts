import type { Hole } from '../types/game'

export const CANVAS_WIDTH = 900
export const CANVAS_HEIGHT = 600

export const HOLES: Hole[] = [
  {
    id: 1,
    name: '一杆进洞',
    par: 1,
    ballStart: { x: 450, y: 500 },
    holePosition: { x: 450, y: 100 },
    slopes: [
      { centerX: 450, centerY: 300, radius: 300, direction: 0, angle: 0.005 }
    ],
    obstacles: []
  },
  {
    id: 2,
    name: '练习洞',
    par: 2,
    ballStart: { x: 150, y: 300 },
    holePosition: { x: 750, y: 300 },
    slopes: [
      { centerX: 450, centerY: 300, radius: 200, direction: 0, angle: 0.01 }
    ],
    obstacles: []
  },
  {
    id: 3,
    name: '左斜坡',
    par: 2,
    ballStart: { x: 150, y: 150 },
    holePosition: { x: 750, y: 450 },
    slopes: [
      { centerX: 450, centerY: 300, radius: 400, direction: Math.PI / 4, angle: 0.025 }
    ],
    obstacles: [
      { x: 350, y: 100, width: 80, height: 50, type: 'sand' }
    ]
  },
  {
    id: 4,
    name: '双丘挑战',
    par: 3,
    ballStart: { x: 100, y: 500 },
    holePosition: { x: 800, y: 100 },
    slopes: [
      { centerX: 300, centerY: 350, radius: 180, direction: -Math.PI / 3, angle: 0.03 },
      { centerX: 600, centerY: 250, radius: 180, direction: Math.PI / 6, angle: 0.035 }
    ],
    obstacles: [
      { x: 420, y: 260, width: 100, height: 60, type: 'sand' },
      { x: 200, y: 180, width: 60, height: 40, type: 'sand' }
    ]
  },
  {
    id: 5,
    name: '蛇形果岭',
    par: 3,
    ballStart: { x: 120, y: 80 },
    holePosition: { x: 780, y: 520 },
    slopes: [
      { centerX: 250, centerY: 200, radius: 140, direction: Math.PI / 3, angle: 0.028 },
      { centerX: 500, centerY: 350, radius: 160, direction: -Math.PI / 4, angle: 0.032 },
      { centerX: 700, centerY: 450, radius: 150, direction: Math.PI / 6, angle: 0.025 }
    ],
    obstacles: [
      { x: 350, y: 380, width: 70, height: 50, type: 'sand' },
      { x: 600, y: 150, width: 80, height: 45, type: 'sand' }
    ]
  },
  {
    id: 6,
    name: '大师级',
    par: 3,
    ballStart: { x: 80, y: 300 },
    holePosition: { x: 820, y: 300 },
    slopes: [
      { centerX: 250, centerY: 200, radius: 130, direction: Math.PI / 2, angle: 0.035 },
      { centerX: 450, centerY: 400, radius: 150, direction: -Math.PI / 2, angle: 0.04 },
      { centerX: 650, centerY: 200, radius: 130, direction: Math.PI / 2, angle: 0.035 },
      { centerX: 450, centerY: 150, radius: 100, direction: 0, angle: 0.03 }
    ],
    obstacles: [
      { x: 330, y: 280, width: 60, height: 40, type: 'sand' },
      { x: 520, y: 280, width: 60, height: 40, type: 'sand' },
      { x: 180, y: 450, width: 70, height: 50, type: 'sand' },
      { x: 650, y: 450, width: 70, height: 50, type: 'sand' }
    ]
  }
]
