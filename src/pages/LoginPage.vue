<template>
    <div>
        <div class="input-container bg-surface-0 dark:bg-surface-900 p-8 md:p-12 shadow-sm rounded-2xl w-full max-w-md mx-auto flex flex-col gap-8">
            <div class="flex flex-col items-center gap-4">
                <div class="flex flex-col items-center gap-2">
                    <div class="text-surface-900 dark:text-surface-0 text-2xl font-semibold leading-tight text-center">Welcome Back</div>
                    <div class="text-center">
                        <span class="text-surface-700 dark:text-surface-200 leading-normal">Don't have an account?</span>
                        <RouterLink to="/signup" class="text-primary font-medium ml-1 cursor-pointer hover:text-primary-emphasis">Create today!</RouterLink>
                    </div>
                </div>
            </div>
            <div class="flex flex-col gap-6">
                <div class="flex flex-col gap-2">
                    <label for="user" class="text-surface-900 dark:text-surface-0 font-medium leading-normal">Email Address OR Username</label>
                    <InputText id="user" v-model="user" type="text" placeholder="Email or Username" class="w-full px-3 py-2 shadow-sm rounded-lg" />
                </div>
                <div class="flex flex-col gap-2">
                    <label for="password1" class="text-surface-900 dark:text-surface-0 font-medium leading-normal">Password</label>

                    <Password id="password1" v-model="password" placeholder="Password" :toggleMask="true" :feedback="false" input-class="w-full!" />
                </div>
                <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                    <div class="flex items-center gap-2">
                        <Checkbox id="rememberme1" v-model="checked1" :binary="true" />
                        <label for="rememberme1" class="text-surface-900 dark:text-surface-0 leading-normal">Remember me</label>
                    </div>
                    <a class="text-primary font-medium cursor-pointer hover:text-primary-emphasis">Forgot your password?</a>
                </div>
            </div>
            <Button label="Sign In" icon="pi pi-user" class="w-full py-2 rounded-lg flex justify-center items-center gap-2">
                <template #icon>
                    <i class="pi pi-user text-base! leading-normal!" />
                </template>
            </Button>
        </div>
    </div>
</template>
<script lang="ts" setup>
import Button from 'primevue/button';
import Checkbox from 'primevue/checkbox';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';

import { ref } from 'vue';
const user = ref('');
const password = ref('');
const checked1 = ref(true);
</script>
<style scoped>
    .input-container {
        background-color:#e9ccff;
    }
</style>