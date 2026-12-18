<script setup>
// Blur page wipe, after React Bits' Shape Blur: a soft-edged blur spreads out from the click point
// until the page is frosted, the route swaps underneath, then the frost fades away.
// A soft green heatwave-coloured rim rides the spreading edge, like Shape Blur's chromatic split.
import { onMounted, onBeforeUnmount, ref, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { heatColors } from './heatColors.js'

const FEATHER = 260 // px of soft edge between blurred and sharp
const COVER_MS = 520
const FADE_MS = 450
const frost = ref(null)
const rim = ref(null)
const router = useRouter()
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
const origin = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
let raf = 0, running = null

const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

// Radius that clears the farthest corner from the origin, plus the soft edge.
function reach() {
  const dx = Math.max(origin.x, window.innerWidth - origin.x)
  const dy = Math.max(origin.y, window.innerHeight - origin.y)
  return Math.hypot(dx, dy) + FEATHER
}

const hex = (c, a) => c + Math.round(a * 255).toString(16).padStart(2, '0')

// Blur inside a circle of radius r around the origin, with a soft edge and a rim on it.
function paint(r) {
  const at = `circle at ${origin.x}px ${origin.y}px`
  const inner = Math.max(0, r - FEATHER)
  const mask = `radial-gradient(${at}, #000 ${inner}px, transparent ${r}px)`
  frost.value.style.maskImage = mask
  frost.value.style.webkitMaskImage = mask
  const mid = (inner + r) / 2
  rim.value.style.background = r <= 0 ? 'none' : `radial-gradient(${at},
    transparent ${mid - 110}px, ${hex(heatColors[3], 0.10)} ${mid - 45}px, ${hex(heatColors[2], 0.22)} ${mid}px,
    ${hex(heatColors[2], 0.12)} ${mid + 50}px, transparent ${mid + 120}px)`
}

// Opacity goes on the frost itself, not the wrapper: an ancestor with opacity < 1 would stop the blur.
function setOpacity(v) { frost.value.style.opacity = v; rim.value.style.opacity = v }

function cancel() { cancelAnimationFrame(raf); running = null }

// Runs frame(t) for t in 0..1 over ms; resolves true when finished, false if a newer run replaced it.
function run(ms, frame) {
  cancel()
  if (reduced.matches) { frame(1); return Promise.resolve(true) }
  const token = {}
  running = token
  return new Promise(resolve => {
    const start = performance.now()
    const step = now => {
      if (running !== token) return resolve(false)
      const t = Math.min(1, (now - start) / ms)
      frame(t)
      if (t < 1) raf = requestAnimationFrame(step)
      else { running = null; resolve(true) }
    }
    raf = requestAnimationFrame(step)
  })
}

const setBlocking = on => { frost.value.style.pointerEvents = on ? 'all' : 'none' }

function cover() {
  setBlocking(true)
  setOpacity(1)
  const end = reach()
  return run(COVER_MS, t => {
    paint(ease(t) * end)
    if (t === 1) rim.value.style.background = 'none'
  })
}

function reveal() {
  return run(FADE_MS, t => setOpacity(1 - ease(t))).then(done => {
    if (!done) return
    paint(0) // nothing masked in
    setOpacity(1)
    setBlocking(false)
  })
}

// Spread from where the user clicked; keyboard navigation keeps the last point (centre at first).
function onPointerDown(e) { origin.x = e.clientX; origin.y = e.clientY }

const offBefore = router.beforeEach((to, from) => {
  if (!from.matched.length) return // first load: reveal handles it
  return cover()
})
const offAfter = router.afterEach((to, from, failure) => {
  if (failure) return reveal()
  if (from.matched.length) nextTick(() => reveal())
})

onMounted(() => {
  window.addEventListener('pointerdown', onPointerDown, { capture: true, passive: true })
  paint(reach()) // start frosted, then fade in the page
  rim.value.style.background = 'none'
  requestAnimationFrame(() => reveal())
})
onBeforeUnmount(() => {
  cancel(); offBefore(); offAfter()
  window.removeEventListener('pointerdown', onPointerDown, { capture: true })
})
</script>

<template>
  <div class="page-transition" aria-hidden="true">
    <div ref="frost" class="frost"></div>
    <div ref="rim" class="rim"></div>
  </div>
</template>

<style>
.page-transition { position: fixed; inset: 0; z-index: 9999; pointer-events: none; }
.page-transition .frost {
  position: absolute; inset: 0;
  background: rgba(110, 140, 60, 0.18); /* heatwave green */
  /* prefixed first: the CSS minifier keeps only the last of the pair, and Chrome needs the standard one */
  -webkit-backdrop-filter: blur(28px) saturate(1.5);
  backdrop-filter: blur(28px) saturate(1.5);
}
/* no mix-blend-mode here: it makes the wrapper a backdrop root and the frost layer stops blurring the page */
.page-transition .rim { position: absolute; inset: 0; }
</style>
