<template>
  <div v-if="authStore.isInitializing" class="app-loader">
    <div class="loader-spinner"></div>
  </div>
  <template v-else>
    <HeaderBar />
    <RouterView/>
  </template>
</template>

<script setup lang="ts">
import { authStore } from '@/store/auth';
import HeaderBar from '@/components/HeaderBar.vue';

</script>

<style scoped>
.app-loader {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-background);
  z-index: 9999;
}

.loader-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--color-border);
  border-top-color: var(--container-bg);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
