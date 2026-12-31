import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import DocView from '@/views/DocView.vue'
import PlaygroundsIndexView from '@/views/PlaygroundsIndexView.vue'
import PlaygroundView from '@/views/PlaygroundView.vue'
import MethodCheatSheetView from '@/views/MethodCheatSheetView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { title: 'Java 8 Date & Time Documentation' } },
    { path: '/playgrounds', name: 'playgrounds', component: PlaygroundsIndexView, meta: { title: 'Interactive Playgrounds — Java 8 DateTime Docs' } },
    { path: '/playgrounds/:tool', name: 'playground-tool', component: PlaygroundView, meta: { title: 'Playground — Java 8 DateTime Docs' } },
    { path: '/reference/method-cheat-sheet', name: 'cheat-sheet', component: MethodCheatSheetView, meta: { title: 'Method Cheat Sheet — Java 8 DateTime Docs' } },
    { path: '/guide/:slug(.*)', name: 'guide', component: DocView },
    { path: '/classes/:module/:slug(.*)', name: 'classes', component: DocView },
    { path: '/use-cases', name: 'use-cases-hub', component: DocView },
    { path: '/use-cases/:slug(.*)', name: 'use-cases', component: DocView },
    { path: '/reference/:slug(.*)', name: 'reference', component: DocView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView, meta: { title: '404 — Java 8 DateTime Docs' } }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return { el: to.hash, top: 76, behavior: 'smooth' }
    }
    return { top: 0 }
  }
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
