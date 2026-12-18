<script setup>
import NavLink from '../components/NavLink.vue'
import Heatwave from '../components/Heatwave.vue'
import { name, intro } from '../content.js'
</script>

<template>
  <main>
    <Heatwave />
    <div class="intro">
      <h1 class="display">{{ name }}</h1>
      <p>{{ intro }}</p>
      <nav>
        <NavLink to="/about" />
        <NavLink to="/projects" />
        <NavLink to="/contact" />
      </nav>
    </div>
  </main>
</template>

<style scoped>
main { flex: 1; display: flex; justify-content: center; align-items: center; margin: 0 1.5rem; max-height: calc(100vh - 10rem); isolation: isolate; }
.intro { position: relative; max-width: 44rem; text-shadow: 0 1px 14px rgba(0, 0, 0, .55); }
/* soft dark glow behind the text only, so the heatwave stays vivid elsewhere */
.intro::before { content: ''; position: absolute; inset: -4rem -6rem; z-index: -1; pointer-events: none;
  background: radial-gradient(closest-side, rgba(18, 20, 22, .8), rgba(18, 20, 22, .45) 60%, transparent); }
h1 { margin: 0; font-size: clamp(2.75rem, 12vw, 5rem); line-height: 1.1; }
p { font-size: 1.25rem; color: var(--txt-0); }
nav { display: flex; gap: 2rem; }
nav :deep(a) { font-size: 1.5rem; }
/* slanted arrow after each link; inline-block keeps it out of the hover underline */
nav :deep(a)::after { content: '↗'; display: inline-block; margin-left: .35ch; transition: transform .2s; }
nav :deep(a:hover)::after, nav :deep(a:focus-visible)::after { transform: translate(.15em, -.15em); }
@media (width <= 720px) { nav { flex-direction: column; gap: 1rem; } }
</style>
