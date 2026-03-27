import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/menu/test-cafe'
  },
  {
    path: '/menu/:slug',
    name: 'menu',
    component: () => import('@/pages/MenuPage.vue'),
    props: true
  },
  {
    path: '/menu/:slug/item/:itemId',
    name: 'menu-item',
    component: () => import('@/pages/MenuItemPage.vue'),
    props: true
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFoundPage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
