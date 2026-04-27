import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/services/solar', name: 'Solar', component: () => import('../views/ServiceSolar.vue') },
  { path: '/services/ev', name: 'EV', component: () => import('../views/ServiceEV.vue') },
  { path: '/services/cctv', name: 'CCTV', component: () => import('../views/ServiceCCTV.vue') },
  { path: '/services/drones', name: 'Drones', component: () => import('../views/ServiceDrones.vue') },
  { path: '/about', name: 'About', component: () => import('../views/About.vue') },
  { path: '/contact', name: 'Contact', component: () => import('../views/ContactPage.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  },
})

export default router
