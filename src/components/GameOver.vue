<script setup lang="ts">
import { HOLES } from '../data/holes'
import { computed } from 'vue'

interface Props {
  totalPutts: number
  totalPar: number
  puttsPerHole: number[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  restart: []
}>()

const scoreVsPar = computed(() => props.totalPutts - props.totalPar)

function getScoreLabel() {
  const diff = scoreVsPar.value
  if (diff <= -3) return { text: '🏆 传奇表现！', color: 'text-yellow-400' }
  if (diff <= -1) return { text: '⭐ 出色发挥！', color: 'text-green-400' }
  if (diff === 0) return { text: '👍 标准完成', color: 'text-white' }
  if (diff <= 3) return { text: '💪 不错的成绩', color: 'text-blue-300' }
  return { text: '🎯 继续努力', color: 'text-amber-300' }
}

function getStars() {
  const diff = scoreVsPar.value
  if (diff <= -3) return 5
  if (diff <= -1) return 4
  if (diff <= 1) return 3
  if (diff <= 3) return 2
  return 1
}

function getHoleScoreColor(putts: number, par: number) {
  if (putts < par) return 'bg-green-600 text-white'
  if (putts === par) return 'bg-stone-600 text-white'
  if (putts === par + 1) return 'bg-yellow-600 text-white'
  return 'bg-red-600 text-white'
}
</script>

<template>
  <div class="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-md z-20">
    <div class="bg-gradient-to-br from-stone-800 via-stone-900 to-stone-800 rounded-3xl p-8 max-w-lg w-full mx-4 border-2 border-amber-500/50 shadow-2xl">
      <div class="text-center mb-6">
        <div class="text-6xl mb-2">🏌️</div>
        <h2 class="text-3xl font-bold text-white mb-2">全部完成！</h2>
        <p class="text-xl font-semibold" :class="getScoreLabel().color">
          {{ getScoreLabel().text }}
        </p>
        <div class="text-4xl my-4">
          <span v-for="i in 5" :key="i" :class="i <= getStars() ? 'opacity-100' : 'opacity-20'">⭐</span>
        </div>
      </div>

      <div class="bg-stone-950/50 rounded-2xl p-5 mb-6 border border-stone-700">
        <div class="grid grid-cols-2 gap-4 mb-4">
          <div class="text-center">
            <div class="text-amber-400 text-xs uppercase tracking-wider mb-1">总杆数</div>
            <div class="text-4xl font-bold text-white">{{ props.totalPutts }}</div>
          </div>
          <div class="text-center">
            <div class="text-amber-400 text-xs uppercase tracking-wider mb-1">标准杆</div>
            <div class="text-4xl font-bold text-white">{{ props.totalPar }}</div>
          </div>
        </div>
        <div class="text-center pt-4 border-t border-stone-700">
          <div class="text-amber-400 text-xs uppercase tracking-wider mb-1">总成绩</div>
          <div class="text-3xl font-bold" :class="scoreVsPar < 0 ? 'text-green-400' : scoreVsPar === 0 ? 'text-white' : 'text-red-400'">
            <span v-if="scoreVsPar === 0">Even (平标准杆)</span>
            <span v-else-if="scoreVsPar < 0">{{ scoreVsPar }} (低于标准杆)</span>
            <span v-else>+{{ scoreVsPar }} (高于标准杆)</span>
          </div>
        </div>
      </div>

      <div class="mb-6">
        <div class="text-amber-400 text-xs uppercase tracking-wider mb-3 text-center">各洞成绩</div>
        <div class="grid grid-cols-5 gap-2">
          <div
            v-for="(hole, idx) in HOLES"
            :key="hole.id"
            class="text-center"
          >
            <div class="text-xs text-stone-400 mb-1">H{{ idx + 1 }}</div>
            <div
              class="py-1.5 rounded-lg text-sm font-bold"
              :class="getHoleScoreColor(props.puttsPerHole[idx], hole.par)"
            >
              {{ props.puttsPerHole[idx] }}
            </div>
            <div class="text-xs text-stone-500 mt-0.5">Par{{ hole.par }}</div>
          </div>
        </div>
      </div>

      <button
        @click="emit('restart')"
        class="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white text-xl font-bold rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 border-2 border-green-300"
      >
        🔄 再来一局
      </button>
    </div>
  </div>
</template>
