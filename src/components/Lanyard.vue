<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { name, experience, site } from '../content.js'
import { heatColors } from './heatColors.js'
import photoUrl from '../assets/photo.webp'

// anchor: where the strap hangs, as a fraction of the layer's width.
// passThrough: only grab the pointer over the card (desktop, text underneath); off for touch overlays.
const props = defineProps({ anchor: { type: Number, default: 0.78 }, passThrough: { type: Boolean, default: true } })
const el = ref(null)
let unmount

// Badge art drawn to match the site (card is 1.6 x 2.25, so 1024 x 1440).
// The top ~10% is left clear for the lanyard slot.
function drawFace(back, photo) {
  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 1440
  const g = c.getContext('2d')
  g.fillStyle = '#191b1f'
  g.fillRect(0, 0, c.width, c.height)
  g.fillStyle = 'hsla(220, 15%, 50%, 0.25)'
  g.font = '28px "JetBrains Mono Variable", monospace'
  for (let y = 300; y < 1400; y += 44) for (let x = 40; x < 1000; x += 36) {
    const r = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453 % 1
    if (Math.abs(r) > 0.86) g.fillText(Math.abs(r) > 0.97 ? '+' : Math.abs(r) > 0.92 ? ':' : '.', x, y)
  }
  g.fillStyle = heatColors[2]
  g.fillRect(80, back ? 1222 : 1190, 120, 10)
  g.fillStyle = '#dae2f1'
  if (back) {
    g.font = '500 44px "JetBrains Mono Variable", monospace'
    g.fillText(site, 80, 1300)
    return c.toDataURL('image/png')
  }
  // photo area: the cut-out sits straight on the card, clipped at the bottom above the name
  const panel = { x: 80, y: 160, w: 864, h: 880 } // same left margin as the text below; mirrored on the right
  g.save()
  g.beginPath()
  g.rect(panel.x, panel.y, panel.w, panel.h)
  g.clip()
  if (photo) {
    const h = Math.round((photo.height / photo.width) * panel.w)
    g.drawImage(grayscale(photo, panel.w, h), panel.x, panel.y)
  }
  g.restore()
  g.fillStyle = '#dae2f1'
  // name on one line, sized to span the photo's width
  g.font = '720 100px "Syne Variable", sans-serif'
  const size = Math.min(130, 100 * panel.w / g.measureText(name).width)
  g.font = `720 ${size}px "Syne Variable", sans-serif`
  g.fillText(name, 76, 1150)
  g.fillStyle = '#7c879c'
  g.font = '400 44px "JetBrains Mono Variable", monospace'
  const [job] = experience // current job: first entry in Experience
  g.fillText(job.role, 80, 1270)
  g.fillText(job.org, 80, 1330)
  return c.toDataURL('image/png')
}

// High-contrast black and white by hand: canvas ctx.filter isn't supported in every browser (older Safari).
function grayscale(img, w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')
  g.drawImage(img, 0, 0, w, h)
  const data = g.getImageData(0, 0, w, h)
  const px = data.data
  for (let i = 0; i < px.length; i += 4) {
    const y = (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255
    // deeper blacks: gamma pulls the shadows down, then a contrast stretch around mid-grey
    const v = (y ** 1.2 - 0.5) * 1.12 + 0.5
    px[i] = px[i + 1] = px[i + 2] = Math.max(0, Math.min(1, v)) * 255
  }
  g.putImageData(data, 0, 0)
  return c
}

function loadImage(url) {
  const img = new Image()
  img.src = url
  return img.decode().then(() => img, () => null) // missing image: the card still draws
}

onMounted(async () => {
  const [{ mountLanyard }, photo] = await Promise.all([
    import('./lanyard.js'), // three.js stays out of the main bundle
    loadImage(photoUrl),
    document.fonts.load('720 132px "Syne Variable"'),
    document.fonts.load('400 44px "JetBrains Mono Variable"'),
  ])
  if (!el.value) return // left the page while fonts loaded
  unmount = mountLanyard(el.value, {
    frontImage: drawFace(false, photo),
    backImage: drawFace(true),
    imageFit: 'cover',
    cardColor: '#191b1f',
    orientation: 'portrait',
    finish: 'glossy',
    cornerRadius: 0.3,
    size: 0.6,
    anchor: props.anchor,
    strapLength: 0.5,
    strapImage: undefined,
    strapColor: heatColors[2], // heatwave green
    strapWidth: 0.65,
    metal: 'silver',
    gravity: 1,
    damping: 0.5,
    elasticity: 0.5,
    breeze: 0.5,
    interactive: true,
    intro: true,
    introAngle: 0.6, // starting swing in radians (~35°); React Bits starts sideways at ~1.57
    passThrough: props.passThrough,
  })
})
onBeforeUnmount(() => unmount?.())
</script>

<template>
  <div ref="el" class="lanyard" :style="{ pointerEvents: passThrough ? 'none' : 'auto' }"></div>
</template>

<style scoped>
.lanyard { position: relative; width: 100%; height: 100%; overflow: hidden; pointer-events: none; }
</style>
