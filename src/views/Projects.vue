<script setup>
import { projects } from '../content.js'
</script>

<template>
  <main class="page wide">
    <h1>Projects<span class="count">[{{ projects.length }}]</span></h1>
    <div class="grid">
      <component
        :is="p.url ? 'a' : 'div'"
        v-for="p in projects"
        :key="p.name"
        class="card"
        :href="p.url"
        :target="p.url && '_blank'"
        :rel="p.url && 'noopener'"
      >
        <h2>{{ p.name }}<span v-if="p.url" class="go"> ↗</span></h2>
        <p class="sub">{{ p.desc }}</p>
        <small>{{ p.tech }}</small>
      </component>
    </div>
  </main>
</template>

<style scoped>
.wide { max-width: none; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(25rem, 1fr)); gap: 2rem; }
.card { position: relative; padding: 1.25rem; background: var(--bg-2); }
.card::after { content: ''; position: absolute; inset: 0; border: 2px solid var(--bg-3); opacity: 0; transition: all .1s; pointer-events: none; }
.card:hover::after { opacity: 1; inset: -.5rem; }
h2 { font-size: 1.375rem; color: var(--txt); margin: 0 0 .25rem; }
.go { color: var(--txt-3); }
p { margin: .5rem 0; font-size: 1rem; line-height: 1.5; }
small { color: var(--txt-3); font-size: .875rem; }
@media (width <= 850px) { .grid { grid-template-columns: auto; } }
</style>
