<template>
    <div class="page-wrapper">
        <form @submit.prevent="login" class="input-container p-8 md:p-12 shadow-sm rounded-2xl w-full max-w-md mx-auto flex flex-col gap-8">
            <div class="flex flex-col items-center gap-4">
                <div class="flex flex-col items-center gap-2">
                    <div class="text-2xl font-semibold leading-tight text-center">Welcome Back</div>
                    <div class="text-center">
                        <span class="leading-normal">Don't have an account?</span>
                        <RouterLink to="/signup" class="font-medium ml-1 cursor-pointer">Create today!</RouterLink>
                    </div>
                </div>
            </div>
            <div class="flex flex-col gap-6">
                <div class="flex flex-col gap-2">
                    <label for="user" class="font-medium leading-normal">Email Address OR Username</label>
                    <InputText id="user" v-model="user" type="text" placeholder="Email or Username" class="w-full px-3 py-2 shadow-sm rounded-lg" />
                </div>
                <div class="flex flex-col gap-2">
                    <label for="password1" class="font-medium leading-normal">Password</label>

                    <Password id="password1" v-model="password" placeholder="Password" :toggleMask="true" :feedback="false" input-class="w-full!" />
                </div>
                <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                    <div class="flex items-center gap-2">
                        <Checkbox id="rememberme1" v-model="checked1" :binary="true" />
                        <label for="rememberme1" class="font-medium leading-normal">Remember me</label>
                    </div>
                    <a class="font-medium cursor-pointer">Forgot your password?</a>
                </div>
            </div>
            <Button type="submit" :loading="loading" label="Sign In" :disabled="!isDataEntered" icon="pi pi-user" class="w-full py-2 rounded-lg flex justify-center items-center gap-2">
                <template #icon>
                    <i class="pi pi-user text-base! leading-normal!" />
                </template>
            </Button>
            <p class="login-error">{{ loginError }}</p>
        </form>
    </div>
</template>
<script lang="ts" setup>
import Button from 'primevue/button';
import Checkbox from 'primevue/checkbox';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import { supabase } from '@/supabase';
import { useRouter } from 'vue-router';
import { ref, computed } from 'vue';
import { authStore } from '@/store/auth';
// import { getCSRFToken } from '@/utils/csrf';
import { sanitizeInput, validators } from '@/utils/validation';

const user = ref('');
const password = ref('');
const checked1 = ref(true);
const loading = ref(false);
const loginError = ref('');
const router = useRouter();
const isDataEntered = computed<boolean>(() =>
  !!user.value && !!password.value
);


function isValidEmail(email: string): boolean {  
  const result = validators.email(email);
  return result.isValid;
}
async function login() {
  loading.value = true;

  let loginEmail = user.value;

  // Sanitize username input before validation
  const sanitizedUsername = sanitizeInput(user.value);

  if (!isValidEmail(sanitizedUsername)) {
    const { data, error } = await supabase.rpc('get_email_by_username', { p_username: sanitizedUsername });

    if (error || !data) {
      loginError.value = 'No account found with that username';
      loading.value = false;
      return;
    }
    loginEmail = data;
  }

  // Get CSRF token for protection (MAYBE IMPLEMENT LATER???)
  //   const csrfToken = getCSRFToken();

  const { error: err } = await supabase.auth.signInWithPassword({
    email: loginEmail,
    password: password.value
  });

  if (err) {
    loading.value = false;
    loginError.value = 'Invalid credentials';
    throw(err);
  } else {
    await authStore.initialize();
    router.push('/dashboard');
  }
  loading.value = false;
}


</script>
<style scoped>
    .page-wrapper {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: var(--color-page-bg);
        padding: 1.5rem;
    }
    .input-container {
        background-color: var(--container-bg);
        color: var(--container-text);
    }
    .input-container a {
        color: var(--link-color);
    }
    .input-container a:hover {
        color: var(--link-hover-color);
    }
    .login-error {
        color: var(--color-error);
    }
</style>