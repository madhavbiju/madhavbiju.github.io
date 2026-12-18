<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import NavLink from './components/NavLink.vue'
import PageTransition from './components/PageTransition.vue'
import SideRays from './components/SideRays.vue'
import { name } from './content.js'

const route = useRoute()
const links = ['/about', '/projects', '/contact']

// Mobile menu: a native modal <dialog>, so the browser traps focus, makes the page inert and closes on Escape.
const open = ref(false)
const menu = ref(null)
watch(open, v => (v ? menu.value.showModal() : menu.value.close()))
watch(() => route.path, () => { open.value = false })
</script>

<template>
  <header :class="{ home: route.path === '/' }">
    <RouterLink to="/" class="name display">{{ name }}</RouterLink>
    <nav class="side"><NavLink v-for="l in links" :key="l" :to="l" /></nav>
    <button class="menu-btn" type="button" :aria-expanded="open" aria-controls="menu" aria-label="Open menu" @click="open = true">
      <span></span><span></span>
    </button>
  </header>
  <dialog id="menu" ref="menu" class="menu" aria-label="Menu" @close="open = false">
    <div class="menu-head">
      <RouterLink to="/" class="name display" @click="open = false">{{ name }}</RouterLink>
      <button class="menu-btn close" type="button" aria-label="Close menu" @click="open = false"><span></span><span></span></button>
    </div>
    <!-- close before the page transition starts, so the blur isn't hidden behind the menu -->
    <nav @click="open = false">
      <NavLink to="/">Home</NavLink>
      <NavLink v-for="l in links" :key="l" :to="l" />
    </nav>
  </dialog>
  <SideRays v-if="route.path !== '/'" />
  <RouterView />
  <PageTransition />
</template>

<style scoped>
header { position: relative; z-index: 2; flex-shrink: 0; display: flex; justify-content: space-between; align-items: center; height: 5rem; padding: 0 4rem; }
header.home { visibility: hidden; }
.name { font-size: 1.625rem; color: var(--txt-0); letter-spacing: -0.02em; }
/* stacked on the right edge, right of the About badge strap (at 78% width) */
.side { position: absolute; top: 1.5rem; right: 4rem; display: flex; flex-direction: column; align-items: flex-start; gap: .35rem; }
.side :deep(a) { font-size: 1.375rem; }

/* hamburger: two lines; the close button inside the menu shows them crossed into an X */
.menu-btn { display: none; position: relative; width: 2.75rem; height: 2.75rem; padding: 0; background: none; border: 0; cursor: pointer; }
.menu-btn span { position: absolute; left: .5rem; right: .5rem; height: 2px; background: var(--txt-0); }
.menu-btn span:first-child { transform: translateY(-4px); }
.menu-btn span:last-child { transform: translateY(4px); }
.menu-btn.close { display: block; }
.menu-btn.close span:first-child { transform: rotate(45deg); }
.menu-btn.close span:last-child { transform: rotate(-45deg); }

/* full-screen frosted menu; undo the browser's default dialog box */
.menu { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0 1.5rem; border: 0;
  color: inherit; background: rgba(18, 20, 22, .82);
  /* prefixed first: the CSS minifier keeps only the last of the pair */
  -webkit-backdrop-filter: blur(20px); backdrop-filter: blur(20px); }
.menu[open] { display: flex; flex-direction: column; justify-content: center; animation: fade-in .25s; }
.menu::backdrop { background: transparent; }
.menu-head { position: absolute; top: 0; left: 1.5rem; right: 1.5rem; height: 5rem; display: flex; justify-content: space-between; align-items: center; }
.menu nav { display: flex; flex-direction: column; gap: 1.25rem; }
.menu nav a { font-size: 2.5rem; color: var(--txt-2); }
.menu nav a.router-link-exact-active { color: var(--txt-0); text-decoration-color: currentColor; }

@media (width <= 1080px) { header { padding: 0 1.5rem; } .side { right: 1.5rem; } }
@media (width <= 820px) { .side { display: none; } .menu-btn { display: block; } }
</style>
