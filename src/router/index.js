import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/place/:slug',
      name: 'place',
      component: () => import('../views/PlaceView.vue'),
      props: true
    }
  ]
})

export default router