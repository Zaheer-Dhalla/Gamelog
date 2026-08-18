<template>
    <Menubar :model="items" class="menubar">
        <template #start>
            <!-- PUT APP NAME AND APP LOGO HERE -->
        </template>
        <template #end>
            <div v-if="!isLoggedIn">
                <Button asChild v-slot="slotProps" severity="secondary" raised>
                    <RouterLink :class="slotProps.class" to="/login">Login</RouterLink>
                </Button>
                <Button asChild v-slot="slotProps" severity="contrast" raised>
                    <RouterLink :class="slotProps.class" to="/signup">SIGN UP</RouterLink>
                </Button>
            </div>
        <div v-else>
            <Button severity="secondary" raised @click="logout">Log out</Button>
        </div>
        </template>
    </Menubar>
</template>

<script setup lang="ts">
import Menubar from 'primevue/menubar';
import Button from 'primevue/button';
import {ref, onMounted} from 'vue';
import { supabase } from '@/supabase';
import { useRouter } from 'vue-router';

const router = useRouter();
const isLoggedIn = ref(false);
const items = ref([
  {
    label: 'Home',
    icon: 'pi pi-home'
  },
  {
    label: 'Features',
    icon: 'pi pi-star'
  },
  {
    label: 'Projects',
    icon: 'pi pi-search',
  },
  {
    label: 'Contact',
    icon: 'pi pi-envelope'
  },
]);

onMounted(async() => {
  const { data } = await supabase.auth.getSession();
  isLoggedIn.value = !!data.session;

  // keep it reactive when session changes
  supabase.auth.onAuthStateChange((event, session) => {
    isLoggedIn.value = !!session;
  });
});

async function logout() {
  await supabase.auth.signOut();
  router.push('/');
}
</script>
<style scoped>
.menubar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20px;
    background-color: #0D9488;
}

:deep(.p-menubar-item-label) {
    color: white;
}

:deep(.p-menubar-item-icon) {
    color: white;
}

</style>
