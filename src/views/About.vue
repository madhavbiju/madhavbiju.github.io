<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import Lanyard from '../components/Lanyard.vue'
import { about, experience, education, skills } from '../content.js'

// Wide screens: the card always hangs beside the text. Narrow screens: a button drops it into an overlay.
const wideQuery = window.matchMedia('(width > 1100px)')
const wide = ref(wideQuery.matches)
const showCard = ref(false)
const onWide = e => { wide.value = e.matches; if (e.matches) showCard.value = false }
const onKey = e => { if (e.key === 'Escape') showCard.value = false }
watch(showCard, v => { document.documentElement.style.overflow = v ? 'hidden' : '' })
onMounted(() => { wideQuery.addEventListener('change', onWide); window.addEventListener('keydown', onKey) })
onBeforeUnmount(() => {
  wideQuery.removeEventListener('change', onWide)
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <main class="page">
    <div class="title">
      <h1>About</h1>
      <button v-if="!wide" class="card-btn" type="button" @click="showCard = true">View ID ↗</button>
    </div>
    <p v-for="(line, i) in about" :key="i">{{ line }}</p>

    <h2>Experience</h2>
    <ul>
      <li v-for="e in experience" :key="e.role">
        <span><span class="role">{{ e.role }}</span> <span class="org">· {{ e.org }}</span></span>
        <span class="when">{{ e.when }}</span>
      </li>
    </ul>

    <h2>Education</h2>
    <ul>
      <li v-for="e in education" :key="e.role">
        <span class="role">{{ e.role }}</span>
        <span class="org">{{ e.org }}</span>
        <span class="when">{{ e.when }}</span>
      </li>
    </ul>

    <h2>Stack</h2>
    <dl class="stack">
      <template v-for="g in skills" :key="g.label">
        <dt>{{ g.label }}</dt>
        <dd class="sub">{{ g.items.join(' / ') }}</dd>
      </template>
    </dl>
  </main>
  <!-- desktop: full-page layer so the swinging card is never clipped; it only grabs the pointer over the card -->
  <aside v-if="wide"><Lanyard /></aside>
  <!-- narrow screens: overlay with the card centred; the canvas takes every touch so the card can be dragged -->
  <Transition name="card">
    <aside v-if="!wide && showCard" class="overlay" role="dialog" aria-label="ID card">
      <Lanyard :anchor="0.5" :pass-through="false" />
      <button class="close" type="button" @click="showCard = false">Close ✕</button>
    </aside>
  </Transition>
</template>

<style scoped>
.page { max-width: 44rem; }
.title { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; }
.card-btn { font: inherit; font-size: 1.125rem; color: var(--txt-0); background: none; border: 0; padding: .25rem 0; cursor: pointer;
  text-decoration: underline transparent 2px; text-underline-offset: .25em; transition: text-decoration-color .2s; }
.card-btn:hover, .card-btn:focus-visible { text-decoration-color: currentColor; }
ul { list-style: none; padding: 0; font-size: 1.125rem; line-height: 1.6; }
/* one entry = role / organisation / dates, each on its own line */
li { margin: 0 0 1.25rem; }
li > span { display: block; }
.role { color: var(--txt-0); }
.org { color: var(--txt); }
.when { color: var(--txt-2); font-size: 1rem; }
.stack { display: grid; grid-template-columns: max-content 1fr; gap: .6rem 1.5rem; font-size: 1.125rem; line-height: 1.6; margin: 1rem 0; }
.stack dd { margin: 0; }
@media (width <= 600px) { .stack { grid-template-columns: 1fr; gap: .15rem; } .stack dd { margin-bottom: .75rem; } }
aside { position: fixed; inset: 0; z-index: 1; pointer-events: none; }
/* above the header (z 2) so the close button and strap aren't covered */
.overlay { z-index: 3; pointer-events: auto; background: rgba(18, 20, 22, .75); }
.close { position: absolute; left: 50%; bottom: 2rem; transform: translateX(-50%); font: inherit; font-size: 1.125rem;
  color: var(--txt-0); background: rgba(37, 39, 45, .9); border: 0; border-radius: 999px; padding: .6rem 1.25rem; cursor: pointer; }
.card-enter-active, .card-leave-active { transition: opacity .25s; }
.card-enter-from, .card-leave-to { opacity: 0; }
</style>
