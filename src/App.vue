<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import NavLink from './components/NavLink.vue'
import PageTransition from './components/PageTransition.vue'
import SideRays from './components/SideRays.vue'
import { name } from './content.js'

const route = useRoute()
const links = ['/about', '/projects', '/contact']

// Mobile menu: full-screen overlay behind the header's name and toggle button.
const open = ref(false)
watch(() => route.path, () => { open.value = false })
watch(open, v => { document.documentElement.style.overflow = v ? 'hidden' : '' })
const onKey = e => { if (e.key === 'Escape') open.value = false }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = '' })
</script>

<template>
  <header :class="{ home: route.path === '/' }">
    <RouterLink to="/" class="name display">{{ name }}</RouterLink>
    <nav class="side"><NavLink v-for="l in links" :key="l" :to="l" /></nav>
    <button class="menu-btn" :class="{ open }" type="button" :aria-expanded="open" aria-controls="menu"
      :aria-label="open ? 'Close menu' : 'Open menu'" @click="open = !open">
      <span></span><span></span>
    </button>
    <Transition name="menu">
      <nav v-if="open" id="menu" class="menu">
        <RouterLink to="/" class="nav">Home</RouterLink>
        <NavLink v-for="l in links" :key="l" :to="l" />
      </nav>
    </Transition>
  </header>
  <SideRays v-if="route.path !== '/'" />
  <RouterView />
  <PageTransition />
</template>

<style scoped>
header { position: relative; z-index: 2; flex-shrink: 0; display: flex; justify-content: space-between; align-items: center; height: 5rem; padding: 0 4rem; }
header.home { visibility: hidden; }
.name { position: relative; z-index: 1; font-size: 1.625rem; color: var(--txt-0); letter-spacing: -0.02em; }
/* stacked on the right edge, right of the About badge strap (at 78% width) */
.side { position: absolute; top: 1.5rem; right: 4rem; display: flex; flex-direction: column; align-items: flex-start; gap: .35rem; }
.side :deep(a) { font-size: 1.375rem; }

/* hamburger: two lines that cross into an X */
.menu-btn { display: none; position: relative; z-index: 1; width: 2.75rem; height: 2.75rem; padding: 0; background: none; border: 0; cursor: pointer; }
.menu-btn span { position: absolute; left: .5rem; right: .5rem; height: 2px; background: var(--txt-0); transition: transform .3s; }
.menu-btn span:first-child { transform: translateY(-4px); }
.menu-btn span:last-child { transform: translateY(4px); }
.menu-btn.open span:first-child { transform: rotate(45deg); }
.menu-btn.open span:last-child { transform: rotate(-45deg); }

.menu { position: fixed; inset: 0; display: flex; flex-direction: column; justify-content: center; gap: 1.25rem; padding: 0 1.5rem;
  background: rgba(18, 20, 22, .82);
  /* prefixed first: the CSS minifier keeps only the last of the pair */
  -webkit-backdrop-filter: blur(20px); backdrop-filter: blur(20px); }
.menu a { font-size: 2.5rem; color: var(--txt-2); }
.menu a.router-link-exact-active { color: var(--txt-0); text-decoration-color: currentColor; }
.menu-enter-active, .menu-leave-active { transition: opacity .25s; }
.menu-enter-from, .menu-leave-to { opacity: 0; }

@media (width <= 1080px) { header { padding: 0 1.5rem; } .side { right: 1.5rem; } }
@media (width <= 820px) { .side { display: none; } .menu-btn { display: block; } }
</style>
