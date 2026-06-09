export interface Point {
  x: number
  y: number
}

export interface Slope {
  centerX: number
  centerY: number
  radius: number
  direction: number
  angle: number
}

export interface Obstacle {
  x: number
  y: number
  width: number
  height: number
  type: 'sand' | 'water'
}

export interface Hole {
  id: number
  name: string
  par: number
  ballStart: Point
  holePosition: Point
  slopes: Slope[]
  obstacles: Obstacle[]
}

export interface Ball {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  isMoving: boolean
  rotation: number
}

export interface Putter {
  power: number
  angle: number
  isAiming: boolean
}

export type GamePhase = 'aiming' | 'putting' | 'rolling' | 'holeComplete' | 'gameComplete'

export interface GameState {
  currentHoleIndex: number
  puttsPerHole: number[]
  totalPutts: number
  ball: Ball
  putter: Putter
  phase: GamePhase
  trail: Point[]
  showTrail: boolean
}
