<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { email, contactIntro, location, socials } from '../content.js'

// Local time where Madhav is, refreshed every 30s.
const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: location.timeZone, hour: '2-digit', minute: '2-digit' })
const time = ref(fmt.format(new Date()))
let timer
onMounted(() => { timer = setInterval(() => { time.value = fmt.format(new Date()) }, 30000) })
onBeforeUnmount(() => { clearInterval(timer); clearTimeout(resetTimer) })

const copied = ref('')
let resetTimer
async function copy() {
  try {
    await navigator.clipboard.writeText(email)
    copied.value = 'Copied ✓'
  } catch {
    copied.value = 'Copy failed' // the mailto link still works
  }
  clearTimeout(resetTimer) // a quick second click restarts the 1.8s, instead of an older timer cutting it short
  resetTimer = setTimeout(() => { copied.value = '' }, 1800)
}
</script>

<template>
  <main class="page">
    <h1>Contact</h1>
    <p class="intro">{{ contactIntro }}</p>

    <div class="mail">
      <a class="email display" :href="`mailto:${email}`">{{ email }}</a>
      <button class="copy" type="button" @click="copy">{{ copied || 'Copy' }}</button>
    </div>

    <p class="now"><span class="dot" aria-hidden="true"></span>{{ time }} in {{ location.place }}</p>

    <h2>Elsewhere</h2>
    <div class="grid">
      <a v-for="s in socials" :key="s.label" class="card" :href="s.url" target="_blank" rel="noopener">
        <span class="label">{{ s.label }} <span class="go" aria-hidden="true">↗</span></span>
        <span class="handle">{{ s.handle }}</span>
      </a>
    </div>
  </main>
</template>

<style scoped>
.intro { color: var(--txt-0); max-width: 36rem; }
.mail { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem 1.25rem; margin: 2rem 0 1rem; }
.email { font-size: clamp(1.5rem, 5vw, 2.5rem); color: var(--txt-0); overflow-wrap: anywhere;
  text-decoration: underline transparent 2px; text-underline-offset: .2em; transition: text-decoration-color .2s; }
.email:hover, .email:focus-visible { text-decoration-color: currentColor; }
.copy { font: inherit; font-size: 1rem; color: var(--txt-0); background: var(--bg-3); border: 0; border-radius: 999px;
  padding: .45rem 1rem; cursor: pointer; transition: background .2s; }
.copy:hover, .copy:focus-visible { background: #34363d; }
.now { display: flex; align-items: center; gap: .6rem; color: var(--txt-2); font-size: 1rem; }
.dot { width: .55rem; height: .55rem; border-radius: 50%; background: var(--green); box-shadow: 0 0 0 0 rgba(110, 140, 60, .6); animation: pulse 2s infinite; }
@keyframes pulse { 70% { box-shadow: 0 0 0 .5rem rgba(110, 140, 60, 0); } 100% { box-shadow: 0 0 0 0 rgba(110, 140, 60, 0); } }
.grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; }
@media (width <= 700px) { .grid { grid-template-columns: repeat(2, 1fr); gap: 1rem; } }
/* same hover outline as the project cards */
.card { position: relative; display: flex; flex-direction: column; gap: .35rem; padding: 1.1rem 1.25rem; background: var(--bg-2); }
.card::after { content: ''; position: absolute; inset: 0; border: 2px solid var(--bg-3); opacity: 0; transition: all .1s; pointer-events: none; }
.card:hover::after, .card:focus-visible::after { opacity: 1; inset: -.5rem; }
.label { color: var(--txt-0); font-size: 1.125rem; }
.go { display: inline-block; color: var(--txt-2); transition: transform .2s, color .2s; }
.card:hover .go { transform: translate(.15em, -.15em); color: var(--txt-0); }
.handle { color: var(--txt-2); font-size: .95rem; }
</style>
