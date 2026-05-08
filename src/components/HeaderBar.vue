<template>
    <Menubar :model="items" class="menubar">
        <template #start>
            <!-- PUT APP NAME AND APP LOGO HERE -->
        </template>
        <template #end>
            <Button v-slot="slotProps" asChild :to="'/signup'">
                <button style="color: 'black'"
                    v-bind="slotProps"
                    class="sign-up rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 border-none px-6 py-3 font-bold hover:ring-2 cursor-pointer ring-offset-2 ring-offset-surface-0 dark:ring-offset-surface-900 ring-primary transition-all">
                    SIGN UP / LOGIN
                </button>
            </Button>
        </template>
    </Menubar>
</template>

<script setup lang="ts">
import Menubar from 'primevue/menubar'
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
