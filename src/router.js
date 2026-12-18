import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import About from './views/About.vue'
import Projects from './views/Projects.vue'
import Contact from './views/Contact.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home, meta: { title: 'Madhav Biju' } },
    { path: '/about', component: About, meta: { title: 'About | Madhav Biju' } },
    { path: '/projects', component: Projects, meta: { title: 'Projects | Madhav Biju' } },
    { path: '/contact', component: Contact, meta: { title: 'Contact | Madhav Biju' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: (to, from, saved) => saved || { top: 0 }, // Back/Forward restore the old position
})

router.afterEach((to) => { document.title = to.meta.title })

export default router
