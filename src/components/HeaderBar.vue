<template>
    <Menubar :model="items" class="menubar">
        <template #start>
            <!-- PUT APP NAME AND APP LOGO HERE -->
        </template>
        <template #end>
             <Button asChild v-slot="slotProps" severity="secondary" raised>
                <RouterLink :class="slotProps.class" to="/login">Login</RouterLink>
             </Button>
             <Button asChild v-slot="slotProps" severity="contrast" raised>
                <RouterLink :class="slotProps.class" to="/signup">SIGN UP</RouterLink>
             </Button>
        </template>
    </Menubar>
</template>

<script setup lang="ts">
import Menubar from 'primevue/menubar';
import Button from 'primevue/button';
import {ref} from "vue";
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
