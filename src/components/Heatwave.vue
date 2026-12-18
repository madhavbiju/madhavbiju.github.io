<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { mountHeatwave } from './heatwave.js'
import { heatColors } from './heatColors.js'

const container = ref(null)
const canvas = ref(null)
let unmount

const settings = {
  colors: heatColors,
  backgroundColor: 'transparent',
  source: 'bottom',
  originY: -0.07, // just below the screen, so the dark core around the origin is off-screen and rings rise from the edge (React Bits uses 0.08)
  tilt: 0,
  spacing: 1,
  spread: 1,
  stretch: 1,
  sharpness: 1,
  heat: 1,
  fill: 0.3,
  haze: 0.25,
  shimmer: 0,
  speed: 1,
  grain: 0.25,
  fade: 0,
  opacity: 1,
  intro: true,
  mouseInteraction: true,
  mouseStrength: 1,
  clickWave: true,
  paused: false,
}

// Remount on WebGL context restore, as the React version does.
function mount() {
  unmount?.()
  unmount = mountHeatwave(container.value, canvas.value, settings, mount)
}

onMounted(mount)
onBeforeUnmount(() => unmount?.())
</script>

<template>
  <div ref="container" class="heatwave"><canvas ref="canvas" aria-hidden="true"></canvas></div>
</template>

<style scoped>
.heatwave { position: fixed; inset: 0; z-index: -1; overflow: hidden; pointer-events: none; }
canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
</style>
