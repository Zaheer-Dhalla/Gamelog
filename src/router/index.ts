import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '@/pages/LandingPage.vue';
import SignUp from '@/pages/SignUp.vue';
import Login from '@/pages/LoginPage.vue';
import Dashboard from '@/pages/DashboardPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: LandingPage },
    { path: '/signup', component: SignUp },
    { path: '/login', component: Login },
    { path: '/dashboard', component: Dashboard },
  ]
})

export default router