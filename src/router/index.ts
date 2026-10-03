import { createRouter, createWebHistory } from 'vue-router';
import { authStore } from '@/store/auth';
import LandingPage from '@/pages/LandingPage.vue';
import SignUp from '@/pages/SignUp.vue';
import Login from '@/pages/LoginPage.vue';
import Dashboard from '@/pages/DashboardPage.vue';
import EditProfilePage from '@/pages/EditProfilePage.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: LandingPage },
    { path: '/signup', component: SignUp },
    { path: '/login', component: Login },
    { path: '/dashboard', component: Dashboard },
    { path: '/profile/edit', component: EditProfilePage },
  ]
});

// Navigation Guard
router.beforeEach(async(to) => {
  if (authStore.isInitializing) {
    await authStore.initialize();
  }

  const isLoggedIn = authStore.isLoggedIn;
  const protectedRoutes = ['/dashboard', '/profile/edit'];
  const authRoutes = ['/login', '/signup', '/'];

  if (protectedRoutes.includes(to.path) && !isLoggedIn) {
    return '/login';
  }

  if (authRoutes.includes(to.path) && isLoggedIn) {
    return '/dashboard';
  }
});

export default router;