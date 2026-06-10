import { reactive, computed } from 'vue'
import type { GameState, Ball, Putter, Point } from '../types/game'
import { HOLES } from '../data/holes'

const BALL_RADIUS = 10

function createInitialBall(startPos: Point): Ball {
  return {
    x: startPos.x,
    y: startPos.y,
    vx: 0,
    vy: 0,
    radius: BALL_RADIUS,
    isMoving: false,
    rotation: 0
  }
}

function createInitialPutter(): Putter {
  return {
    power: 50,
    angle: 0,
    isAiming: true
  }
}

export function useGameState() {
  const state = reactive<GameState>({
    currentHoleIndex: 0,
    puttsPerHole: [],
    totalPutts: 0,
    ball: createInitialBall(HOLES[0].ballStart),
    putter: createInitialPutter(),
    phase: 'aiming',
    trail: [],
    showTrail: true
  })

  const currentHole = computed(() => HOLES[state.currentHoleIndex])
  const currentPutts = computed(() => state.puttsPerHole[state.currentHoleIndex] || 0)
  const isLastHole = computed(() => state.currentHoleIndex >= HOLES.length - 1)
  const totalPar = computed(() => HOLES.reduce((sum, h) => sum + h.par, 0))
  const scoreVsPar = computed(() => state.totalPutts - totalPar.value)

  function resetHole() {
    const hole = currentHole.value
    const previousPutts = state.puttsPerHole[state.currentHoleIndex] || 0
    if (previousPutts > 0) {
      state.puttsPerHole[state.currentHoleIndex] = 0
      state.totalPutts -= previousPutts
    }
    state.ball = createInitialBall(hole.ballStart)
    state.putter = createInitialPutter()
    state.phase = 'aiming'
    state.trail = []

    const dx = hole.holePosition.x - hole.ballStart.x
    const dy = hole.holePosition.y - hole.ballStart.y
    state.putter.angle = Math.atan2(dy, dx)
  }

  function startGame() {
    state.currentHoleIndex = 0
    state.puttsPerHole = new Array(HOLES.length).fill(0)
    state.totalPutts = 0
    resetHole()
  }

  function incrementPutts() {
    state.puttsPerHole[state.currentHoleIndex]++
    state.totalPutts++
  }

  function setPhase(phase: GameState['phase']) {
    state.phase = phase
  }

  function nextHole() {
    if (state.currentHoleIndex < HOLES.length - 1) {
      state.currentHoleIndex++
      resetHole()
    } else {
      state.phase = 'gameComplete'
    }
  }

  function setPutterPower(power: number) {
    state.putter.power = Math.max(0, Math.min(100, power))
  }

  function setPutterAngle(angle: number) {
    state.putter.angle = angle
  }

  function addTrailPoint(point: Point) {
    if (!state.showTrail) return
    state.trail.push({ ...point })
    if (state.trail.length > 150) {
      state.trail.shift()
    }
  }

  function clearTrail() {
    state.trail = []
  }

  function toggleTrail() {
    state.showTrail = !state.showTrail
    if (!state.showTrail) {
      state.trail = []
    }
  }

  return {
    state,
    currentHole,
    currentPutts,
    isLastHole,
    totalPar,
    scoreVsPar,
    resetHole,
    startGame,
    incrementPutts,
    setPhase,
    nextHole,
    setPutterPower,
    setPutterAngle,
    addTrailPoint,
    clearTrail,
    toggleTrail
  }
}
