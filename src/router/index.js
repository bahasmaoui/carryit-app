import { createRouter, createWebHashHistory } from 'vue-router'
import { useTripStore } from '../stores/trip'

const routes = [
  { path: '/',         redirect: '/match' },
  { path: '/onboard',  component: () => import('../screens/OnboardScreen.vue') },
  { path: '/trip/new', component: () => import('../screens/TripSetupScreen.vue') },
  { path: '/match',    component: () => import('../screens/MatchScreen.vue') },
  { path: '/pack',     component: () => import('../screens/PackScreen.vue') },
  { path: '/profile',  component: () => import('../screens/ProfileScreen.vue') },
  { path: '/post',     component: () => import('../screens/PostParcelFlow.vue') },
  { path: '/checkout', component: () => import('../screens/CheckoutScreen.vue') },
  { path: '/success',  component: () => import('../screens/SuccessScreen.vue') },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
