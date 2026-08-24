<template>
    <header class="header-container">
        <div class="header-bar">
            <div class="logo-section">
                <RouterLink to="/" class="logo">
                    <span class="logo-icon">🎮</span>
                    <span class="logo-text">Game Network</span>
                </RouterLink>
            </div>

            <div class="nav-actions">
                <div v-if="!isLoggedIn" class="auth-buttons">
                    <RouterLink to="/login" class="btn-login">Login</RouterLink>
                    <RouterLink to="/signup" class="btn-signup">Sign Up</RouterLink>
                </div>
                <div v-else class="user-actions">
                    <Button severity="secondary" raised @click="logout" class="btn-logout">Log out</Button>
                </div>
            </div>
        </div>
    </header>
</template>

<script setup lang="ts">
import Button from 'primevue/button';
import { ref, onMounted } from 'vue';
import { supabase } from '@/supabase';
import { useRouter } from 'vue-router';

const router = useRouter();
const isLoggedIn = ref(false);

onMounted(async() => {
  const { data } = await supabase.auth.getSession();
  isLoggedIn.value = !!data.session;

  supabase.auth.onAuthStateChange((_event, session) => {
    isLoggedIn.value = !!session;
  });
});

async function logout() {
  await supabase.auth.signOut();
  router.push('/');
}
</script>

<style scoped>
.header-container {
    position: sticky;
    top: 0;
    z-index: 1000;
    padding: 1rem 2rem 0 2rem;
    pointer-events: none;
}

.header-bar {
    pointer-events: auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 64px;
    padding: 0 1.5rem;
    background: var(--color-background);
    border: 1px solid var(--color-border);
    border-radius: 16px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    backdrop-filter: blur(8px);
}

.logo-section {
    display: flex;
    align-items: center;
}

.logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
    color: var(--color-text);
    font-weight: 800;
    font-size: 1.25rem;
    transition: opacity 0.2s;
}

.logo:hover {
    opacity: 0.8;
}

.logo-icon {
    font-size: 1.5rem;
}

.logo-text {
    background: linear-gradient(to right, var(--container-bg), #a855f7);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.nav-actions {
    display: flex;
    align-items: center;
}

.auth-buttons {
    display: flex;
    gap: 1rem;
    align-items: center;
}

.btn-login {
    text-decoration: none;
    color: var(--color-text);
    font-weight: 500;
    font-size: 0.875rem;
    padding: 0.5rem 1rem;
    transition: color 0.2s;
}

.btn-login:hover {
    color: var(--container-bg);
}

.btn-signup {
    text-decoration: none;
    background: var(--container-bg);
    color: white;
    font-weight: 600;
    font-size: 0.875rem;
    padding: 0.5rem 1.25rem;
    border-radius: 9999px;
    transition: transform 0.2s, opacity 0.2s;
}

.btn-signup:hover {
    transform: translateY(-1px);
    opacity: 0.9;
}

.btn-logout {
    font-size: 0.875rem;
    padding: 0.4rem 1rem;
    border-radius: 9999px;
}
</style>
