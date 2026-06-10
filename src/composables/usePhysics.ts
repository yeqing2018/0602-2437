import type { Ball, Slope, Obstacle, Point } from '../types/game'
import { CANVAS_WIDTH, CANVAS_HEIGHT } from '../data/holes'

const FRICTION = 0.992
const MIN_VELOCITY = 0.05
const GRAVITY_ACCEL = 0.15
const SAND_FRICTION = 0.94
const RESTITUTION = 0.6

export function usePhysics() {
  function getSlopeInfluence(
    x: number,
    y: number,
    slopes: Slope[]
  ): { ax: number; ay: number } {
    let ax = 0
    let ay = 0

    for (const slope of slopes) {
      const dx = x - slope.centerX
      const dy = y - slope.centerY
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist < slope.radius) {
        const influence = 1 - dist / slope.radius
        const accel = GRAVITY_ACCEL * slope.angle * influence
        ax += Math.cos(slope.direction) * accel
        ay += Math.sin(slope.direction) * accel
      }
    }

    return { ax, ay }
  }

  function isInSand(x: number, y: number, obstacles: Obstacle[]): boolean {
    for (const obs of obstacles) {
      if (obs.type === 'sand') {
        if (
          x >= obs.x &&
          x <= obs.x + obs.width &&
          y >= obs.y &&
          y <= obs.y + obs.height
        ) {
          return true
        }
      }
    }
    return false
  }

  function isInWater(x: number, y: number, obstacles: Obstacle[]): boolean {
    for (const obs of obstacles) {
      if (obs.type === 'water') {
        if (
          x >= obs.x &&
          x <= obs.x + obs.width &&
          y >= obs.y &&
          y <= obs.y + obs.height
        ) {
          return true
        }
      }
    }
    return false
  }

  function updateBall(
    ball: Ball,
    slopes: Slope[],
    obstacles: Obstacle[],
    dt: number = 1
  ): { ball: Ball; stopped: boolean; inWater: boolean } {
    if (!ball.isMoving) {
      return { ball, stopped: true, inWater: false }
    }

    let { x, y, vx, vy, radius, rotation } = ball

    const { ax, ay } = getSlopeInfluence(x, y, slopes)
    vx += ax * dt
    vy += ay * dt

    const inSand = isInSand(x, y, obstacles)
    const friction = inSand ? SAND_FRICTION : FRICTION
    vx *= Math.pow(friction, dt)
    vy *= Math.pow(friction, dt)

    x += vx * dt
    y += vy * dt

    if (x - radius < 0) {
      x = radius
      vx = -vx * RESTITUTION
    }
    if (x + radius > CANVAS_WIDTH) {
      x = CANVAS_WIDTH - radius
      vx = -vx * RESTITUTION
    }
    if (y - radius < 0) {
      y = radius
      vy = -vy * RESTITUTION
    }
    if (y + radius > CANVAS_HEIGHT) {
      y = CANVAS_HEIGHT - radius
      vy = -vy * RESTITUTION
    }

    for (const obs of obstacles) {
      if (obs.type === 'sand' || obs.type === 'water') continue
      const closestX = Math.max(obs.x, Math.min(x, obs.x + obs.width))
      const closestY = Math.max(obs.y, Math.min(y, obs.y + obs.height))
      const distX = x - closestX
      const distY = y - closestY
      const dist = Math.sqrt(distX * distX + distY * distY)

      if (dist < radius) {
        const nx = dist > 0 ? distX / dist : 1
        const ny = dist > 0 ? distY / dist : 0
        const overlap = radius - dist
        x += nx * overlap
        y += ny * overlap
        const dotProduct = vx * nx + vy * ny
        vx = (vx - 2 * dotProduct * nx) * RESTITUTION
        vy = (vy - 2 * dotProduct * ny) * RESTITUTION
      }
    }

    const speed = Math.sqrt(vx * vx + vy * vy)
    const stopped = speed < MIN_VELOCITY
    if (stopped) {
      vx = 0
      vy = 0
    }

    if (speed > 0.1) {
      rotation += speed * 0.05
    }

    const inWater = isInWater(x, y, obstacles)

    return {
      ball: {
        ...ball,
        x,
        y,
        vx,
        vy,
        rotation,
        isMoving: !stopped && !inWater
      },
      stopped,
      inWater
    }
  }

  function checkHoleCollision(
    ball: Ball,
    holePos: Point,
    holeRadius: number
  ): boolean {
    const dx = ball.x - holePos.x
    const dy = ball.y - holePos.y
    const dist = Math.sqrt(dx * dx + dy * dy)
    const speed = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy)

    if (dist < holeRadius + ball.radius * 0.3 && speed < 8) {
      return true
    }
    if (dist < holeRadius * 0.7) {
      return true
    }
    return false
  }

  function applyPut(ball: Ball, power: number, angle: number): Ball {
    const speed = power * 0.25
    return {
      ...ball,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      isMoving: true
    }
  }

  return {
    updateBall,
    checkHoleCollision,
    applyPut,
    getSlopeInfluence,
    isInSand,
    isInWater
  }
}
