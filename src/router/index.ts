import { createRouter, createWebHistory } from 'vue-router'
import i18n from '@/locales'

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
          name: 'Home',
          component: () => import('@/view/content/HomeView.vue'),
        },
        {
          path: '/project-detail/:id',
          name: 'ProjectDetail',
          component: () => import('@/view/content/ProjectDetail.vue'),
          meta: {
            title: 'nav.projectDetail',
          },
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

router.afterEach((to) => {
  const titleKey = to.meta.title as string
  if (titleKey) {
    document.title = `${i18n.global.t(titleKey)} | LyriCode`
  } else {
    document.title = 'LyriCode'
  }
})

export default router
