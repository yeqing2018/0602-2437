<script setup lang="ts">
import GolfGame from '../components/GolfGame.vue'
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-sky-900 via-green-900 to-green-950">
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-0 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl"></div>
    </div>
    <div class="relative z-10">
      <GolfGame />
    </div>
  </div>
</template>
