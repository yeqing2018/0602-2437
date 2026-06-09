<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { CANVAS_WIDTH, CANVAS_HEIGHT } from '../data/holes'
import { useGameState } from '../composables/useGameState'
import { usePhysics } from '../composables/usePhysics'
import {
  drawGrassPattern,
  drawSlopeIndicator,
  drawObstacle,
  drawHole,
  drawBall,
  drawAimLine,
  drawTrail
} from '../utils/canvas'
import ControlPanel from './ControlPanel.vue'
import ScoreBoard from './ScoreBoard.vue'
import GameOver from './GameOver.vue'

const HOLE_RADIUS = 14

const canvasRef = ref<HTMLCanvasElement | null>(null)
const animationId = ref<number | null>(null)
const isDragging = ref(false)

const {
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
} = useGameState()

const { updateBall, checkHoleCollision, applyPut } = usePhysics()

function render() {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  drawGrassPattern(ctx, CANVAS_WIDTH, CANVAS_HEIGHT)

  const hole = currentHole.value
  for (const slope of hole.slopes) {
    drawSlopeIndicator(
      ctx,
      slope.centerX,
      slope.centerY,
      slope.radius,
      slope.direction,
      slope.angle
    )
  }

  for (const obs of hole.obstacles) {
    drawObstacle(ctx, obs.x, obs.y, obs.width, obs.height, obs.type)
  }

  drawHole(ctx, hole.holePosition.x, hole.holePosition.y, HOLE_RADIUS)

  if (state.showTrail) {
    drawTrail(ctx, state.trail)
  }

  if (state.phase === 'aiming') {
    drawAimLine(
      ctx,
      state.ball.x,
      state.ball.y,
      state.putter.angle,
      state.putter.power
    )
  }

  drawBall(ctx, state.ball.x, state.ball.y, state.ball.radius, state.ball.rotation)
}

function gameLoop() {
  if (state.phase === 'rolling') {
    const steps = 3
    for (let i = 0; i < steps; i++) {
      const result = updateBall(
        state.ball,
        currentHole.value.slopes,
        currentHole.value.obstacles,
        1 / steps
      )
      Object.assign(state.ball, result.ball)

      if (state.showTrail && state.ball.isMoving) {
        addTrailPoint({ x: state.ball.x, y: state.ball.y })
      }

      const inHole = checkHoleCollision(
        state.ball,
        currentHole.value.holePosition,
        HOLE_RADIUS
      )

      if (inHole) {
        state.ball.isMoving = false
        setPhase('holeComplete')
        break
      }

      if (result.inWater) {
        incrementPutts()
        resetHole()
        break
      }

      if (result.stopped) {
        setPhase('aiming')
        clearTrail()
        break
      }
    }
  }

  render()
  animationId.value = requestAnimationFrame(gameLoop)
}

function handlePutt() {
  if (state.phase !== 'aiming') return
  incrementPutts()
  const newBall = applyPut(state.ball, state.putter.power, state.putter.angle)
  Object.assign(state.ball, newBall)
  setPhase('rolling')
}

function getCanvasCoords(e: MouseEvent | TouchEvent): { x: number; y: number } {
  const canvas = canvasRef.value
  if (!canvas) return { x: 0, y: 0 }
  const rect = canvas.getBoundingClientRect()
  const scaleX = CANVAS_WIDTH / rect.width
  const scaleY = CANVAS_HEIGHT / rect.height

  if ('touches' in e) {
    const touch = e.touches[0] || e.changedTouches[0]
    return {
      x: (touch.clientX - rect.left) * scaleX,
      y: (touch.clientY - rect.top) * scaleY
    }
  }
  return {
    x: (e.clientX - rect.left) * scaleX,
    y: (e.clientY - rect.top) * scaleY
  }
}

function handlePointerDown(e: MouseEvent | TouchEvent) {
  if (state.phase !== 'aiming') return
  isDragging.value = true
  updateAimFromPointer(e)
}

function handlePointerMove(e: MouseEvent | TouchEvent) {
  if (!isDragging.value || state.phase !== 'aiming') return
  updateAimFromPointer(e)
}

function handlePointerUp() {
  isDragging.value = false
}

function updateAimFromPointer(e: MouseEvent | TouchEvent) {
  const { x, y } = getCanvasCoords(e)
  const dx = x - state.ball.x
  const dy = y - state.ball.y
  const angle = Math.atan2(dy, dx)
  const distance = Math.sqrt(dx * dx + dy * dy)
  const power = Math.min(100, Math.max(5, (distance / 300) * 100))

  setPutterAngle(angle)
  setPutterPower(power)
}

onMounted(() => {
  startGame()
  gameLoop()

  const canvas = canvasRef.value
  if (canvas) {
    canvas.addEventListener('mousedown', handlePointerDown)
    canvas.addEventListener('mousemove', handlePointerMove)
    canvas.addEventListener('mouseup', handlePointerUp)
    canvas.addEventListener('mouseleave', handlePointerUp)
    canvas.addEventListener('touchstart', handlePointerDown)
    canvas.addEventListener('touchmove', handlePointerMove)
    canvas.addEventListener('touchend', handlePointerUp)
  }
})

onUnmounted(() => {
  if (animationId.value) {
    cancelAnimationFrame(animationId.value)
  }
  const canvas = canvasRef.value
  if (canvas) {
    canvas.removeEventListener('mousedown', handlePointerDown)
    canvas.removeEventListener('mousemove', handlePointerMove)
    canvas.removeEventListener('mouseup', handlePointerUp)
    canvas.removeEventListener('mouseleave', handlePointerUp)
    canvas.removeEventListener('touchstart', handlePointerDown)
    canvas.removeEventListener('touchmove', handlePointerMove)
    canvas.removeEventListener('touchend', handlePointerUp)
  }
})

watch(() => state.phase, (phase) => {
  if (phase === 'holeComplete') {
    setTimeout(() => {
      if (isLastHole.value) {
        setPhase('gameComplete')
      }
    }, 1500)
  }
})
</script>

<template>
  <div class="game-container relative w-full max-w-6xl mx-auto">
    <div class="game-header mb-6 text-center">
      <h1 class="text-4xl font-bold text-white mb-2 drop-shadow-lg" style="font-family: 'Georgia', serif;">
        ⛳ 高尔夫推杆大师
      </h1>
      <p class="text-green-200 text-sm">观察坡度，精准推杆，挑战最少杆数！</p>
    </div>

    <ScoreBoard
      :current-hole-index="state.currentHoleIndex"
      :hole-name="currentHole.name"
      :par="currentHole.par"
      :putts="currentPutts"
      :total-putts="state.totalPutts"
      :total-par="totalPar"
      :score-vs-par="scoreVsPar"
    />

    <div class="canvas-wrapper relative mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-amber-800"
         style="max-width: 900px;">
      <canvas
        ref="canvasRef"
        :width="CANVAS_WIDTH"
        :height="CANVAS_HEIGHT"
        class="w-full h-auto block cursor-crosshair"
      />

      <div v-if="state.phase === 'holeComplete'"
           class="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div class="bg-gradient-to-br from-green-600 to-green-800 px-10 py-6 rounded-2xl shadow-2xl border-2 border-yellow-400 animate-bounce">
          <p class="text-4xl font-bold text-white text-center">🎉 进洞！</p>
          <p class="text-xl text-yellow-300 text-center mt-2">
            本洞 {{ currentPutts }} 杆
            <span v-if="currentPutts <= currentHole.par" class="text-green-300">
              ({{ currentPutts === currentHole.par ? '标准杆' : '低于标准杆!' }})
            </span>
          </p>
        </div>
      </div>

      <GameOver
        v-if="state.phase === 'gameComplete'"
        :total-putts="state.totalPutts"
        :total-par="totalPar"
        :putts-per-hole="state.puttsPerHole"
        @restart="startGame"
      />
    </div>

    <ControlPanel
      v-if="state.phase === 'aiming' || state.phase === 'holeComplete'"
      :power="state.putter.power"
      :angle="state.putter.angle"
      :disabled="state.phase !== 'aiming'"
      :show-trail="state.showTrail"
      :is-last-hole="isLastHole"
      :hole-complete="state.phase === 'holeComplete'"
      @update:power="setPutterPower"
      @update:angle="setPutterAngle"
      @putt="handlePutt"
      @reset="resetHole"
      @next-hole="nextHole"
      @toggle-trail="toggleTrail"
    />

    <div class="mt-4 text-center text-green-200 text-xs opacity-70">
      💡 提示：在果岭上拖动鼠标/手指瞄准方向和力度，或使用下方控制面板精确调整
    </div>
  </div>
</template>

<style scoped>
.game-container {
  padding: 20px;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-bounce {
  animation: bounce 0.6s ease-in-out infinite;
}
</style>
