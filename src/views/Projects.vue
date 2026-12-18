<script setup>
// Edit src/projects.json to add, remove or reorder projects; the page renders them in file order.
import data from '../projects.json'

// `tech` may be written as one string or a list; normalise so a hand-edit typo can't break the page.
const projects = data.map(p => ({ ...p, tech: [].concat(p.tech ?? []) }))
</script>

<template>
  <main class="page wide">
    <h1>Projects<span class="count">[{{ projects.length }}]</span></h1>
    <div class="grid">
      <article v-for="p in projects" :key="p.name" class="card">
        <header>
          <h2>{{ p.name }}</h2>
          <span v-if="p.year" class="year">{{ p.year }}</span>
        </header>
        <p class="sub">{{ p.desc }}</p>
        <small v-if="p.tech.length">{{ p.tech.join(' · ') }}</small>
        <nav class="links">
          <a v-if="p.live" :href="p.live" target="_blank" rel="noopener">Live <span aria-hidden="true">↗</span></a>
          <a v-if="p.repo" :href="p.repo" target="_blank" rel="noopener">Code <span aria-hidden="true">↗</span></a>
        </nav>
      </article>
    </div>
  </main>
</template>

<style scoped>
.wide { max-width: none; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(25rem, 1fr)); gap: 2rem; }
.card { position: relative; display: flex; flex-direction: column; padding: 1.25rem; background: var(--bg-2); }
.card::after { content: ''; position: absolute; inset: 0; border: 2px solid var(--bg-3); opacity: 0; transition: all .1s; pointer-events: none; }
.card:hover::after, .card:focus-within::after { opacity: 1; inset: -.5rem; }
header { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; }
h2 { font-size: 1.375rem; color: var(--txt-0); margin: 0 0 .25rem; }
.year { color: var(--txt-2); font-size: .875rem; }
p { margin: .5rem 0; font-size: 1rem; line-height: 1.5; }
small { color: var(--txt-2); font-size: .875rem; }
/* links pinned to the card bottom so rows line up */
.links { display: flex; gap: 1.25rem; margin-top: auto; padding-top: 1rem; }
.links a { color: var(--txt); font-size: .95rem; text-decoration: underline transparent 2px; text-underline-offset: .25em; transition: text-decoration-color .2s, color .2s; }
.links a:hover, .links a:focus-visible { color: var(--txt-0); text-decoration-color: currentColor; }
.links a span { display: inline-block; transition: transform .2s; }
.links a:hover span { transform: translate(.15em, -.15em); }
@media (width <= 850px) { .grid { grid-template-columns: auto; } }
</style>
