<template>
  <div class="profile-menu-container">
    <!-- Trigger: Profile Avatar -->
    <button
      class="avatar-trigger"
      @click="toggleMenu"
      aria-haspopup="menu"
      :aria-expanded="isOpen"
      aria-label="User profile menu"
      @keydown.esc="closeMenu"
    >
      <div class="avatar-circle">
        <img v-if="avatarUrl" :src="avatarUrl" :alt="username" class="avatar-img" />
        <span v-else class="avatar-initial">{{ username.charAt(0).toUpperCase() }}</span>
      </div>
      <div class="status-indicator"></div>
    </button>

    <!-- Dropdown Menu -->
    <transition name="menu-fade">
      <div
        v-if="isOpen"
        class="menu-dropdown"
        role="menu"
        @click.self="closeMenu"
      >
        <div class="menu-header">
          <div class="menu-user-info">
            <div class="menu-avatar-small">
              <img v-if="avatarUrl" :src="avatarUrl" :alt="safeUsername" class="avatar-img" />
              <span v-else class="avatar-initial">{{ safeUsername.charAt(0).toUpperCase() }}</span>
            </div>
            <div class="menu-text">
              <p class="menu-username">{{ safeUsername }}</p>
              <p class="menu-email">{{ safeEmail }}</p>
            </div>
          </div>
        </div>

        <div class="menu-divider"></div>

        <div class="menu-items">
          <button class="menu-item" role="menuitem" @click="handleAction('edit')">
            <span class="item-icon">⚙️</span>
            <span class="item-label">Edit Profile</span>
          </button>

          <button class="menu-item logout" role="menuitem" @click="handleAction('logout')">
            <span class="item-icon">⏻</span>
            <span class="item-label">Log out</span>
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import DOMPurify from 'dompurify';

interface Props {
  username: string;
  email: string;
  avatarUrl?: string;
}

const props = defineProps<Props>();
const emit = defineEmits(['action']);

// Sanitize function to prevent XSS from user data
const sanitizeDisplayText = (text: string): string => {
  return DOMPurify.sanitize(text);
};

const isOpen = ref(false);
const avatarUrl = computed(() => {
  // Sanitize avatar URL
  return props.avatarUrl ? DOMPurify.sanitize(props.avatarUrl) : '';
});

const safeUsername = computed(() => {
  return sanitizeDisplayText(props.username);
});

const safeEmail = computed(() => {
  return sanitizeDisplayText(props.email);
});

function toggleMenu() {
  isOpen.value = !isOpen.value;
}

function closeMenu() {
  isOpen.value = false;
}

function handleAction(action: 'edit' | 'logout') {
  emit('action', action);
  closeMenu();
}

// Close menu when clicking outside
function handleClickOutside(event: MouseEvent) {
  if ((event.target as HTMLElement).closest('.profile-menu-container')) return;
  closeMenu();
}

onMounted(() => {
  window.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  window.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped>
  .profile-menu-container {
    position: relative;
    display: inline-block;
  }

  .avatar-trigger {
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    position: relative;
    transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    outline: none;
  }

  .avatar-trigger:hover {
    transform: scale(1.05);
  }

  .avatar-trigger:active {
    transform: scale(0.95);
  }

  .avatar-circle {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    padding: 2px;
    background: linear-gradient(135deg, var(--container-bg), #a855f7);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transition: box-shadow 0.2s ease;
  }

  .avatar-trigger:hover .avatar-circle {
    box-shadow: 0 0 12px rgba(168, 85, 247, 0.4);
  }

  .avatar-img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    background: var(--color-background);
    border: 2px solid var(--color-background);
  }

  .avatar-initial {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 1.25rem;
    /* color: white; */
    text-transform: uppercase;
    border-radius: 50%;
    /* background: var(--color-background); */
    border: 2px solid var(--color-background);
  }

  .status-indicator {
    position: absolute;
    bottom: 2px;
    right: 2px;
    width: 10px;
    height: 10px;
    background: #10b981;
    border: 2px solid var(--color-background);
    border-radius: 50%;
  }

  .menu-dropdown {
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    min-width: 220px;
    background: rgba(255, 255, 255, 1);
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 16px;
    box-shadow:
      0 10px 25px rgba(0, 0, 0, 0.1),
      inset 0 1px 0 rgba(255, 255, 255, 0.4);
    z-index: 1000;
    overflow: hidden;
  }

  /* Dark mode overrides */
  :deep(.dark) .menu-dropdown {
    background: rgba(15, 23, 42, 0.8);
    border-color: rgba(255, 255, 255, 0.1);
    box-shadow:
      0 10px 25px rgba(0, 0, 0, 0.4),
      inset 0 1px 0 rgba(255, 255, 255, 0.05);
  }

  .menu-header {
    padding: 1.25rem 1rem;
    background: linear-gradient(to bottom, rgba(0,0,0,0.03), transparent);
    text-align: left;
  }

  .menu-user-info {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .menu-avatar-small {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    overflow: hidden;
    flex-shrink: 0;
    border: 1px solid var(--color-border);
  }

  .menu-avatar-small .avatar-img,
  .menu-avatar-small .avatar-initial {
    width: 100%;
    height: 100%;
  }

  .menu-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .menu-username {
    font-weight: 700;
    font-size: 0.9375rem;
    color: var(--color-heading);
    margin: 0;
  }

  .menu-email {
    font-size: 0.75rem;
    color: var(--color-text-muted);
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .menu-divider {
    height: 1px;
    background: var(--color-border);
    margin: 0;
  }

  .menu-items {
    padding: 0.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .menu-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
    padding: 0.75rem 0.75rem;
    border-radius: 10px;
    border: none;
    background: transparent;
    color: var(--color-text);
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    text-align: left;
  }

  .menu-item:hover {
    background: var(--color-background-mute);
    color: var(--color-heading);
    transform: translateX(4px);
  }

  .menu-item:active {
    transform: scale(0.98) translateX(4px);
  }

  .item-icon {
    font-size: 1rem;
    width: 20px;
    text-align: center;
  }

  .menu-item.logout {
    color: #ef4444;
  }

  .menu-item.logout:hover {
    background: rgba(239, 68, 68, 0.1);
    color: #b91c1c;
  }

  /* Animations */
  .menu-fade-enter-active,
  .menu-fade-leave-active {
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .menu-fade-enter-from,
  .menu-fade-leave-to {
    opacity: 0;
    transform: scale(0.9) translateY(-10px);
  }
</style>
