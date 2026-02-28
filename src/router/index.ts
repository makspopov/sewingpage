import { createRouter, createWebHistory } from 'vue-router'
import AboutView from '../views/AboutView.vue'
import OrderView from '../views/OrderView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{
    path: '/',
    name: 'about',
    component: AboutView
  },
  {
    path: '/order',
    name: 'order',
    component: OrderView
  }]
})

export default router
