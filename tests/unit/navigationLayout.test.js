import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, nextTick } from 'vue'
import { createRouter, createMemoryHistory } from 'vue-router'

// Mock virtual search index for unit tests
vi.mock('virtual:search-index', () => ({
  default: [
    {
      id: '/classes/local-date/overview',
      route: '/classes/local-date/overview',
      title: 'LocalDate Overview',
      description: 'Calendar date without time or timezone.',
      module: 'LocalDate',
      section: 'classes',
      keywords: 'LocalDate date',
      headings: 'Overview',
      content: 'LocalDate represents a calendar date.'
    }
  ]
}))

import { normalizePath } from '../../src/router/index.js'
import { headerNav } from '../../src/config/navigation.js'
import { useSearch } from '../../src/composables/useSearch.js'
import DocsLayout from '../../src/layouts/DocsLayout.vue'
import PlaygroundView from '../../src/views/PlaygroundView.vue'
import AppHeader from '../../src/components/layout/AppHeader.vue'

describe('QA fixes - routing, layout, search, and mobile nav', () => {
  it('normalizes trailing slashes without breaking root', () => {
    expect(normalizePath('/')).toBe('/')
    expect(normalizePath('/classes/local-date/overview/')).toBe('/classes/local-date/overview')
    expect(normalizePath('/playgrounds///')).toBe('/playgrounds')
    expect(normalizePath('/use-cases')).toBe('/use-cases')
  })

  it('uses Reference label in top header nav instead of Cheat Sheet', () => {
    const refLink = headerNav.find((i) => i.match === '/reference')
    expect(refLink).toBeTruthy()
    expect(refLink.label).toBe('Reference')
  })

  it('shares search query state across separate useSearch() calls', () => {
    const a = useSearch()
    const b = useSearch()
    a.query.value = 'LocalDate'
    expect(b.query.value).toBe('LocalDate')
    expect(b.results.value.length).toBeGreaterThan(0)
    a.closeSearch()
    expect(b.query.value).toBe('')
  })

  it('keeps LeftSidebar and AppFooter mounted while switching child routes inside DocsLayout', async () => {
    const ChildA = defineComponent({ template: '<div class="child-a">Page A</div>' })
    const ChildB = defineComponent({ template: '<div class="child-b">Page B</div>' })

    const testRouter = createRouter({
      history: createMemoryHistory(),
      routes: [
        {
          path: '/',
          component: DocsLayout,
          meta: { hasSidebar: true },
          children: [
            { path: 'classes/local-date/overview', component: ChildA },
            { path: 'playgrounds', component: ChildB }
          ]
        }
      ]
    })

    await testRouter.push('/classes/local-date/overview')
    await testRouter.isReady()

    const wrapper = mount(
      { template: '<router-view />' },
      { global: { plugins: [testRouter] } }
    )

    const sidebarElBefore = wrapper.find('.left-sidebar').element
    const footerElBefore = wrapper.find('.app-footer').element
    const filterInput = wrapper.find('.sidebar-filter')
    await filterInput.setValue('LocalDate')

    await testRouter.push('/playgrounds')
    await nextTick()

    expect(wrapper.find('.child-b').exists()).toBe(true)
    expect(wrapper.find('.left-sidebar').element).toBe(sidebarElBefore)
    expect(wrapper.find('.app-footer').element).toBe(footerElBefore)
    expect(wrapper.find('.sidebar-filter').element.value).toBe('LocalDate')
  })

  it('updates document.title dynamically for individual playground tools and unknown slugs', async () => {
    const testRouter = createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/playgrounds/:tool', component: PlaygroundView }]
    })

    await testRouter.push('/playgrounds/date-formatter')
    await testRouter.isReady()
    mount(PlaygroundView, { global: { plugins: [testRouter] } })
    expect(document.title).toBe('Date Formatter — Java 8 DateTime Docs')

    await testRouter.push('/playgrounds/does-not-exist')
    await nextTick()
    expect(document.title).toBe('Playground Not Found — Java 8 DateTime Docs')
  })

  it('shows fallback mobile navigation drawer on routes without LeftSidebar (Home / 404)', async () => {
    const testRouter = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/', component: { template: '<div />' }, meta: { hasSidebar: false } },
        { path: '/guide/introduction', component: { template: '<div />' }, meta: { hasSidebar: true } }
      ]
    })

    await testRouter.push('/')
    await testRouter.isReady()

    const wrapper = mount(AppHeader, { global: { plugins: [testRouter] } })
    await wrapper.find('.mobile-menu-btn').trigger('click')
    await nextTick()

    expect(document.body.querySelector('.mobile-nav-drawer')).not.toBeNull()

    await testRouter.push('/guide/introduction')
    await nextTick()
    expect(document.body.querySelector('.mobile-nav-drawer')).toBeNull()
    wrapper.unmount()
  })
})
