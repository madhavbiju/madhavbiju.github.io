<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { mountSideRays, parseColor, ORIGINS } from './sideRays.js'
import { heatColors } from './heatColors.js'

const container = ref(null)
const canvas = ref(null)
let unmount, generation = 0

// Same scaling the React wrapper applies to its props.
const settings = {
  colorA: parseColor(heatColors[0]), // purple, the home page's outer band
  colorB: parseColor(heatColors[2]), // green, the home page's inner band
  blend: 0.6,
  frame: ORIGINS['top-left'],
  speed: 2.5 * 0.4,
  intensity: 3.5 * 0.75,
  spread: 3 * 0.225,
  density: 5,
  sharpness: 0.5,
  tilt: 0,
  falloff: 1.6,
  glow: 1 * 1.2,
  saturation: 1,
  dust: 0,
  followMouse: true,
  mouseInfluence: 0.5,
  intro: true,
  light: false,
  opacity: 1,
  maxRatio: 2,
}

// Remount on WebGL context restore, as the React version does.
function mount() {
  unmount?.()
  unmount = mountSideRays(container.value, canvas.value, settings, () => { generation++; mount() }, generation)
}

onMounted(mount)
onBeforeUnmount(() => unmount?.())
</script>

<template>
  <div ref="container" class="side-rays"><canvas ref="canvas" aria-hidden="true"></canvas></div>
</template>

<style scoped>
.side-rays { position: fixed; inset: 0; z-index: -1; overflow: hidden; pointer-events: none; }
canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
</style>
