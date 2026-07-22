import { createRouter, createWebHistory } from 'vue-router'

const navHeight = 80

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/view/layout/HomeLayout.vue'),
      children: [
        {
          path: '/',
          name: 'home',
          component: () => import('@/view/content/HomeView.vue'),
        },
      ],
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: navHeight,
      }
    }
    return savedPosition || { top: 0 }
  },
})

export default router
