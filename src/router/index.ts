import { createRouter, createWebHistory } from 'vue-router';
import { authStore } from '@/store/auth';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: () => import('@/pages/LandingPage.vue') },
    { path: '/signup', component: () => import('@/pages/SignUp.vue') },
    { path: '/login', component: () => import('@/pages/LoginPage.vue') },
    { path: '/dashboard', component: () => import('@/pages/DashboardPage.vue') },
    { path: '/profile/edit', component: () => import('@/pages/EditProfilePage.vue') },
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