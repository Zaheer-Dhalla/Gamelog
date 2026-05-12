<template>
    <Menubar :model="items" class="menubar">
        <template #start>
            <!-- PUT APP NAME AND APP LOGO HERE -->
        </template>
        <template #end>
            <Button label="Login" severity="contrast" raised to="/loginPage"/>
            <Button label="SIGN UP" severity="secondary" raised to="/signupPage"/>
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
    background-color: #10b981
}

:deep(.p-menubar-item-label) {
    color: #2c3e50;
}

:deep(.p-menubar-item-icon) {
    color: white;
}
</style>
