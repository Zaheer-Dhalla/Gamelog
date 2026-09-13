import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import PrimeVue from 'primevue/config';
import Aura from '@primevue/themes/aura';   // or Lara, Nora, Material
import { supabase } from '@/supabase';
import { authStore } from '@/store/auth';
import 'primeicons/primeicons.css';
import './assets/main.css';

const app = createApp(App);

app.use(PrimeVue, {
  theme: {
    preset: Aura    // swap for Lara, Nora, or Material
  }
});
app.use(router);

// Ensure auth is initialized before showing the app
if (authStore.isInitializing) {
  await authStore.initialize();
}

supabase.auth.onAuthStateChange((event, session) => {
  authStore.updateState(session);
  if (event === 'SIGNED_OUT') {
    if (router.currentRoute.value.path === '/dashboard') {
      router.push('/login');
    }
  }
});

app.mount('#app');