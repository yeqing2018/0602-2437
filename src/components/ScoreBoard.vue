<script setup lang="ts">
import { HOLES } from '../data/holes'

interface Props {
  currentHoleIndex: number
  holeName: string
  par: number
  putts: number
  totalPutts: number
  totalPar: number
  scoreVsPar: number
}

const props = defineProps<Props>()

function getScoreColor(putts: number, par: number) {
  if (putts === 0) return 'text-gray-400'
  if (putts < par) return 'text-green-400'
  if (putts === par) return 'text-white'
  if (putts === par + 1) return 'text-yellow-400'
  return 'text-red-400'
}
</script>

<template>
  <div class="scoreboard mb-6 bg-gradient-to-r from-stone-800/90 to-stone-900/90 backdrop-blur-sm rounded-xl p-4 border border-amber-700/50 shadow-xl">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-6">
        <div class="text-center">
          <div class="text-amber-400 text-xs uppercase tracking-wider mb-1">球洞</div>
          <div class="text-white text-2xl font-bold">
            {{ props.currentHoleIndex + 1 }}
            <span class="text-sm text-amber-300 font-normal">/ {{ HOLES.length }}</span>
          </div>
          <div class="text-green-300 text-xs mt-0.5">{{ props.holeName }}</div>
        </div>

        <div class="h-12 w-px bg-amber-700/50"></div>

        <div class="text-center">
          <div class="text-amber-400 text-xs uppercase tracking-wider mb-1">标准杆</div>
          <div class="text-white text-2xl font-bold">
            <span class="text-lg">Par</span> {{ props.par }}
          </div>
        </div>

        <div class="h-12 w-px bg-amber-700/50"></div>

        <div class="text-center">
          <div class="text-amber-400 text-xs uppercase tracking-wider mb-1">已推杆</div>
          <div class="text-2xl font-bold" :class="getScoreColor(props.putts, props.par)">
            {{ props.putts }}
            <span v-if="props.putts > 0" class="text-sm font-normal">
              ({{ props.putts - props.par >= 0 ? '+' : '' }}{{ props.putts - props.par }})
            </span>
          </div>
        </div>
      </div>

      <div class="flex items-center gap-6">
        <div class="h-12 w-px bg-amber-700/50"></div>

        <div class="text-center">
          <div class="text-amber-400 text-xs uppercase tracking-wider mb-1">总杆数</div>
          <div class="text-white text-2xl font-bold">{{ props.totalPutts }}</div>
        </div>

        <div class="text-center">
          <div class="text-amber-400 text-xs uppercase tracking-wider mb-1">总成绩</div>
          <div class="text-2xl font-bold" :class="getScoreColor(props.totalPutts, props.totalPar)">
            <span v-if="props.scoreVsPar === 0">E</span>
            <span v-else>
              {{ props.scoreVsPar > 0 ? '+' : '' }}{{ props.scoreVsPar }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
