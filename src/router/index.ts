import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '@/pages/LandingPage.vue';
import SignUp from '@/pages/SignUp.vue';
import Login from '@/pages/Login.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: LandingPage },
    { path: '/signup', component: SignUp },
    { path: '/login', component: Login },
  ]
})

export default router