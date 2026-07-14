import { createRouter, createWebHistory } from 'vue-router'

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
})

export default router
