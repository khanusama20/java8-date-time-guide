import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import DocsLayout from '@/layouts/DocsLayout.vue'
import DocView from '@/views/DocView.vue'
import PlaygroundsIndexView from '@/views/PlaygroundsIndexView.vue'
import PlaygroundView from '@/views/PlaygroundView.vue'
import MethodCheatSheetView from '@/views/MethodCheatSheetView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

export function normalizePath(path) {
  if (!path || path === '/') return '/'
  return path.replace(/\/+$/, '') || '/'
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Java 8 Date & Time Documentation', hasSidebar: false }
    },
    {
      path: '/',
      component: DocsLayout,
      meta: { hasSidebar: true },
      children: [
        {
          path: 'playgrounds',
          name: 'playgrounds',
          component: PlaygroundsIndexView,
          meta: { title: 'Interactive Playgrounds — Java 8 DateTime Docs', hasSidebar: true }
        },
        {
          path: 'playgrounds/:tool',
          name: 'playground-tool',
          component: PlaygroundView,
          meta: { title: 'Playground — Java 8 DateTime Docs', hasSidebar: true }
        },
        {
          path: 'reference/method-cheat-sheet',
          name: 'cheat-sheet',
          component: MethodCheatSheetView,
          meta: { title: 'Method Cheat Sheet — Java 8 DateTime Docs', hasSidebar: true }
        },
        { path: 'guide/:slug(.*)', name: 'guide', component: DocView, meta: { hasSidebar: true, asyncDoc: true } },
        { path: 'classes/:module/:slug(.*)', name: 'classes', component: DocView, meta: { hasSidebar: true, asyncDoc: true } },
        { path: 'use-cases', name: 'use-cases-hub', component: DocView, meta: { hasSidebar: true, asyncDoc: true } },
        { path: 'use-cases/:slug(.*)', name: 'use-cases', component: DocView, meta: { hasSidebar: true, asyncDoc: true } },
        { path: 'reference/:slug(.*)', name: 'reference', component: DocView, meta: { hasSidebar: true, asyncDoc: true } }
      ]
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView,
      meta: { title: '404 — Java 8 DateTime Docs', hasSidebar: false }
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return { ...savedPosition, behavior: 'auto' }
    }
    // Same-page hash navigation scrolls smoothly
    if (to.hash && normalizePath(to.path) === normalizePath(from.path)) {
      return { el: to.hash, top: 76, behavior: 'smooth' }
    }
    // Cross-page hash navigation is handled by DocView after async Markdown renders
    if (to.hash && to.meta?.asyncDoc) {
      return false
    }
    if (to.hash) {
      return { el: to.hash, top: 76, behavior: 'auto' }
    }
    // Instant reset on cross-page navigation avoids sluggish scroll-while-swapping jitter
    return { top: 0, left: 0, behavior: 'auto' }
  }
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
