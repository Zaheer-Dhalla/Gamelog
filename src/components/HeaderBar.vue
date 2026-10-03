
        <template>
  <header class="header">
    <nav class="header-inner" aria-label="Main navigation">
      <RouterLink to="/" class="logo" aria-label="Gamelog home">
        <img src="@/assets/images/GamelogLogo.png" alt="Gamelog Logo" class="logo-img" />
        <span class="logo-text">Gamelog</span>
      </RouterLink>
      <div class="header-actions">
        <div v-if="!authStore.isLoggedIn" class="auth-group">
          <RouterLink to="/login" class="btn btn-ghost">Log in</RouterLink>
          <RouterLink to="/signup" class="btn btn-primary">Get started</RouterLink>
        </div>
        <div v-else class="user-group">
          <ProfileMenu
          :username="authStore.username"
          :email="authStore.email"
          :avatar-url="authStore.avatarUrl"
          @action="handleProfileAction"
        />
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { supabase } from '@/supabase';
import ProfileMenu from '@/components/ProfileMenu.vue';
import { authStore } from '@/store/auth';

const router = useRouter();

async function handleProfileAction(action: 'edit' | 'logout'): Promise<void> {
  if (action === 'logout') {
    await supabase.auth.signOut();
    router.push('/');
  } else if (action === 'edit') {
    router.push('/profile/edit');
  }
}
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--color-background);
  border-bottom: 1px solid var(--color-border);
  backdrop-filter: saturate(180%) blur(20px);
  background: color-mix(in srgb, var(--color-background) 85%, transparent);
}

.header-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 1.5rem;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: var(--color-heading);
  font-weight: 800;
  font-size: 1.5rem;
  letter-spacing: -0.03em;
  transition: opacity 0.2s ease;
}

.logo:hover {
  opacity: 0.7;
}

.logo:focus-visible {
  outline: 2px solid var(--container-bg);
  outline-offset: 4px;
  border-radius: 4px;
}

.logo-img {
  height: 40px;
  width: auto;
  object-fit: contain;
}

.logo-text {
  background: linear-gradient(135deg, var(--container-bg), #a855f7);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.auth-group,
.user-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1;
  padding: 0.6rem 1.25rem;
  border-radius: 9999px;
  text-decoration: none;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  background: transparent;
  color: var(--color-text);
}

.btn:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--container-bg);
}

.btn-ghost {
  border-color: var(--color-border);
  color: var(--color-text);
}

.btn-ghost:hover {
  background: var(--color-background-mute);
  border-color: var(--color-border-hover);
  color: var(--color-heading);
  transform: translateY(-1px);
}

.btn-primary {
  background: var(--container-bg);
  color: var(--container-text);
  border-color: var(--container-bg);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px color-mix(in srgb, var(--container-bg) 40%, transparent);
  filter: brightness(1.1);
}

.btn-primary:active {
  transform: translateY(0);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}
</style>