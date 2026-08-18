import { createRouter, createWebHistory } from 'vue-router';
import { supabase } from '@/supabase';
import LandingPage from '@/pages/LandingPage.vue';
import SignUp from '@/pages/SignUp.vue';
import Login from '@/pages/LoginPage.vue';
import Dashboard from '@/pages/DashboardPage.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: LandingPage },
    { path: '/signup', component: SignUp },
    { path: '/login', component: Login },
    { path: '/dashboard', component: Dashboard },
  ]
});

// Navigation Guard
router.beforeEach(async(to) => {
  const { data } = await supabase.auth.getSession();
  const isLoggedIn = !!data.session;
  const protectedRoutes = ['/dashboard'];
  const authRoutes = ['/login', '/signup', '/'];

  if (protectedRoutes.includes(to.path) && !isLoggedIn) {
    return '/login';
  }

  if (authRoutes.includes(to.path) && isLoggedIn) {
    return '/dashboard';
  }
});

export default router;