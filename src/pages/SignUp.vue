<template>
    <div>
        <div class="input-container bg-surface-0 dark:bg-surface-900 p-8 md:p-12 shadow-sm rounded-2xl w-full max-w-md mx-auto flex flex-col gap-8">
            <div class="flex flex-col items-center gap-4">
                <div class="flex flex-col items-center gap-2">
                    <div class="text-surface-900 dark:text-surface-0 text-2xl font-semibold leading-tight text-center">Create Your Account</div>
                </div>
            </div>
            <div class="flex flex-col gap-6">
                <div class="flex flex-col gap-2">
                    <label for="username" class="text-surface-900 dark:text-surface-0 font-medium leading-normal">Username</label>
                    <InputText id="username" v-model="username" type="text" placeholder="Username" class="w-full px-3 py-2 shadow-sm rounded-lg" />
                </div>
                <div class="flex flex-col gap-2">
                    <label for="email1" class="text-surface-900 dark:text-surface-0 font-medium leading-normal">Email Address</label>
                    <InputText id="email" v-model="email" type="text" placeholder="Email address" class="w-full px-3 py-2 shadow-sm rounded-lg" />
                </div>
                <div class="flex flex-col gap-2">
                    <label for="password1" class="text-surface-900 dark:text-surface-0 font-medium leading-normal">Password</label>
                    <Password id="password1" v-model="password1" placeholder="Password" :toggleMask="true" :feedback="false" input-class="w-full!" />
                </div>
                <div class="flex flex-col gap-2">
                    <label for="password2" class="text-surface-900 dark:text-surface-0 font-medium leading-normal">Re-type Password</label>
                    <Password id="password2" v-model="password2" placeholder="Re-type Password" :toggleMask="true" :feedback="false" input-class="w-full!" />
                </div>
            </div>
            <Button label="Create Account" icon="pi pi-user" class="w-full py-2 rounded-lg flex justify-center items-center gap-2">
                <template #icon>
                    <i class="pi pi-user text-base! leading-normal!" />
                </template>
            </Button>
        </div>
    </div>
</template>
<script lang="ts" setup>
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';

import { ref } from 'vue';
const username = ref('');
const email = ref('');
const password1 = ref('');
const password2 = ref('');

</script>
<style scoped>
    .input-container {
        background-color:#e9ccff;
    }
</style>