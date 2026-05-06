import { createRouter, createWebHashHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  { path: '/',         redirect: '/welcome' },
  { path: '/welcome',  name: 'welcome',  component: () => import('../screens/WelcomeScreen.vue') },
  { path: '/login',    name: 'login',    component: () => import('../screens/LoginScreen.vue') },
  { path: '/signup',   name: 'signup',   component: () => import('../screens/SignUpScreen.vue') },
  { path: '/admin',    name: 'admin',    component: () => import('../screens/AdminDashboard.vue') },
  { path: '/trip/new', name: 'trip-new', component: () => import('../screens/TripSetupScreen.vue') },
  { path: '/match',    name: 'match',    component: () => import('../screens/MatchScreen.vue') },
  { path: '/pack',     name: 'pack',     component: () => import('../screens/PackScreen.vue') },
  { path: '/profile',  name: 'profile',  component: () => import('../screens/ProfileScreen.vue') },
  { path: '/post',     name: 'post',     component: () => import('../screens/PostParcelFlow.vue') },
  { path: '/checkout', name: 'checkout', component: () => import('../screens/CheckoutScreen.vue') },
  { path: '/success',  name: 'success',  component: () => import('../screens/SuccessScreen.vue') },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

const AUTH_ROUTES = ['welcome', 'login', 'signup']

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (!auth.isLogged && !AUTH_ROUTES.includes(to.name)) return '/welcome'
  if (auth.isLogged && auth.isAdmin && to.name !== 'admin') return '/admin'
  if (auth.isLogged && !auth.isAdmin && AUTH_ROUTES.includes(to.name)) return '/match'
})

export default router
