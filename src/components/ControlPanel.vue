<script setup lang="ts">
interface Props {
  power: number
  angle: number
  disabled: boolean
  showTrail: boolean
  isLastHole: boolean
  holeComplete: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:power': [value: number]
  'update:angle': [value: number]
  putt: []
  reset: []
  'next-hole': []
  'toggle-trail': []
}>()

function angleToDegrees(rad: number) {
  let deg = (rad * 180) / Math.PI
  if (deg < 0) deg += 360
  return Math.round(deg)
}

function getPowerColor(power: number) {
  if (power < 30) return 'from-green-500 to-green-400'
  if (power < 60) return 'from-yellow-500 to-yellow-400'
  if (power < 85) return 'from-orange-500 to-orange-400'
  return 'from-red-500 to-red-400'
}

function getPowerLabel(power: number) {
  if (power < 30) return '轻推'
  if (power < 60) return '中力'
  if (power < 85) return '发力'
  return '全力'
}
</script>

<template>
  <div class="control-panel mt-6 bg-gradient-to-r from-stone-800/90 to-stone-900/90 backdrop-blur-sm rounded-xl p-6 border border-amber-700/50 shadow-xl">
    <div v-if="props.holeComplete" class="text-center">
      <button
        @click="emit('next-hole')"
        class="px-10 py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white text-xl font-bold rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 border-2 border-green-300"
      >
        {{ props.isLastHole ? '🏆 查看成绩' : '➡️ 下一洞' }}
      </button>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="power-control">
        <div class="flex justify-between items-center mb-3">
          <label class="text-amber-400 font-semibold uppercase text-sm tracking-wider">
            ⚡ 推杆力度
          </label>
          <span class="text-white font-bold text-lg">
            {{ Math.round(props.power) }}%
            <span class="text-xs ml-1 text-amber-300">({{ getPowerLabel(props.power) }})</span>
          </span>
        </div>
        <div class="relative h-8 bg-stone-700 rounded-full overflow-hidden border-2 border-stone-600">
          <div
            class="h-full rounded-full transition-all duration-100 bg-gradient-to-r"
            :class="getPowerColor(props.power)"
            :style="{ width: props.power + '%' }"
          ></div>
        </div>
        <input
          type="range"
          min="5"
          max="100"
          :value="props.power"
          :disabled="props.disabled"
          @input="emit('update:power', Number(($event.target as HTMLInputElement).value))"
          class="w-full mt-3 h-2 bg-stone-600 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      <div class="angle-control">
        <div class="flex justify-between items-center mb-3">
          <label class="text-amber-400 font-semibold uppercase text-sm tracking-wider">
            🎯 推杆方向
          </label>
          <span class="text-white font-bold text-lg">
            {{ angleToDegrees(props.angle) }}°
          </span>
        </div>
        <div class="relative h-8 bg-stone-700 rounded-full overflow-hidden border-2 border-stone-600 flex items-center justify-center">
          <div
            class="absolute h-full bg-gradient-to-r from-blue-500/60 to-cyan-400/60 transition-all duration-100"
            :style="{ width: (angleToDegrees(props.angle) / 360 * 100) + '%' }"
          ></div>
          <span class="relative text-white text-xs font-mono z-10">
            {{ props.angle < 0 ? '⬅️ 左' : '➡️ 右' }}
            {{ props.angle > -Math.PI / 2 && props.angle < Math.PI / 2 ? '→' : '←' }}
          </span>
        </div>
        <input
          type="range"
          min="-180"
          max="180"
          :value="angleToDegrees(props.angle) > 180 ? angleToDegrees(props.angle) - 360 : angleToDegrees(props.angle)"
          :disabled="props.disabled"
          @input="emit('update:angle', Number(($event.target as HTMLInputElement).value) * Math.PI / 180)"
          class="w-full mt-3 h-2 bg-stone-600 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      <div class="actions flex flex-col gap-3">
        <button
          @click="emit('putt')"
          :disabled="props.disabled"
          class="flex-1 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:from-stone-600 disabled:to-stone-700 disabled:cursor-not-allowed text-white text-xl font-bold rounded-xl shadow-lg transform hover:scale-105 disabled:scale-100 transition-all duration-200 border-2 border-amber-300 disabled:border-stone-500"
        >
          🏌️ 推杆！
        </button>
        <div class="flex gap-3">
          <button
            @click="emit('reset')"
            class="flex-1 py-2 bg-stone-600 hover:bg-stone-500 text-white text-sm font-semibold rounded-lg transition-colors duration-200 border border-stone-500"
          >
            🔄 重置本洞
          </button>
          <button
            @click="emit('toggle-trail')"
            :class="props.showTrail ? 'bg-blue-600 hover:bg-blue-500 border-blue-400' : 'bg-stone-600 hover:bg-stone-500 border-stone-500'"
            class="flex-1 py-2 text-white text-sm font-semibold rounded-lg transition-colors duration-200 border"
          >
            {{ props.showTrail ? '✨ 轨迹:开' : '⭕ 轨迹:关' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  cursor: pointer;
  border: 3px solid #fff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  transition: transform 0.15s;
}

.slider::-webkit-slider-thumb:hover {
  transform: scale(1.15);
}

.slider::-moz-range-thumb {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  cursor: pointer;
  border: 3px solid #fff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
}

.slider:disabled::-webkit-slider-thumb {
  background: linear-gradient(135deg, #78716c, #57534e);
  cursor: not-allowed;
}
</style>
