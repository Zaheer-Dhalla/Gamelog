<template>
  <HeaderBar />
  <RouterView/>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { supabase } from '@/supabase';
import HeaderBar from '@/components/HeaderBar.vue';
const router = useRouter();

onMounted(() => {
  supabase.auth.onAuthStateChange((event) => {
    if (event === 'SIGNED_OUT') {
      if (router.currentRoute.value.path === '/dashboard') {
        router.push('/login');
      }
    }
  });
});
</script>

<style scoped>

</style>
