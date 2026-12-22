<template>
    <div class="page-wrapper">
        <form @submit.prevent="signUp" class="input-container p-8 md:p-12 shadow-sm rounded-2xl w-full max-w-md mx-auto flex flex-col gap-8">
            <div class="flex flex-col items-center gap-4">
                <div class="flex flex-col items-center gap-2">
                    <div class="text-2xl font-semibold leading-tight text-center">Create Your Account</div>
                </div>
            </div>
            <div class="flex flex-col gap-6">
                <div class="flex flex-col gap-2">
                    <label for="username" class="font-medium leading-normal">Username</label>
                    <InputText
        id="username"
        v-model="username"
        type="text"
        placeholder="Username"
        class="w-full px-3 py-2 shadow-sm rounded-lg"
        @input="username = sanitizeInput(username)"
      />
                </div>
                <div class="flex flex-col gap-2">
                    <label for="email" class="font-medium leading-normal">Email Address</label>
                    <InputText id="email" v-model="email" type="text" placeholder="Email address" class="w-full px-3 py-2 shadow-sm rounded-lg" />
                </div>
                <div class="flex flex-col gap-2">
                    <label for="password1" class="font-medium leading-normal">Password</label>
                    <Password id="password1" v-model="password1" placeholder="Password" :toggleMask="true" :feedback="false" input-class="w-full!" />
                </div>
                <div class="flex flex-col gap-2">
                    <label for="password2" class="font-medium leading-normal">Re-type Password</label>
                    <Password id="password2" v-model="password2" placeholder="Re-type Password" :toggleMask="true" :feedback="false" input-class="w-full!" />
                    <p class="failed-sign-up">{{ signUpError }}</p>
                </div>
            </div>

            <Button type="submit" :disabled="!isDataEntered" label="Create Account" :loading="loading" icon="pi pi-user" class="w-full py-2 rounded-lg flex justify-center items-center gap-2">
                <template #icon>
                    <i class="pi pi-user text-base! leading-normal!" />
                </template>
            </Button>
        </form>
    </div>
</template>
<script lang="ts" setup>
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import { supabase } from '@/supabase';
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
// import { getCSRFToken } from '@/utils/csrf';
import { sanitizeInput } from '@/utils/validation';

const router = useRouter();
const username = ref('');
const email = ref('');
const password1 = ref('');
const password2 = ref('');
const loading = ref(false);
const signUpError = ref('');


const isDataEntered = computed<boolean>(() =>
  !!username.value &&
  !!email.value &&
  !!password1.value &&
  !!password2.value &&
  password1.value === password2.value
);

async function validateFields(): Promise<boolean> {
  // Import validation functions
  const { validators, sanitizeInput } = await import('@/utils/validation').then(m => m);

  // Sanitize inputs before validation
  const sanitizedUsername = sanitizeInput(username.value);
  const sanitizedEmail = sanitizeInput(email.value);

  // Validate inputs
  const usernameValidation = validators.username(sanitizedUsername);
  const emailValidation = validators.email(sanitizedEmail);
  const passwordValidation = validators.password(password1.value);
  const passwordMatchValidation = validators.passwordMatch(password1.value, password2.value);

  if (!usernameValidation.isValid) {
    signUpError.value = usernameValidation.error!;
    return false;
  }

  if (!emailValidation.isValid) {
    signUpError.value = emailValidation.error!;
    return false;
  }

  if (!passwordValidation.isValid) {
    signUpError.value = passwordValidation.error!;
    return false;
  }

  if (!passwordMatchValidation.isValid) {
    signUpError.value = passwordMatchValidation.error!;
    return false;
  }

  // Update username with sanitized version if different
  if (sanitizedUsername !== username.value) {
    username.value = sanitizedUsername;
  }
  // Check if username is already taken (use sanitized username)
  const { data: existingUsername } = await supabase
    .from('profiles')
    .select('username')
    .eq('username', sanitizedUsername)
    .single();

  if (existingUsername) {
    signUpError.value = 'Username is already taken';
    return false;
  }

  // Check if email is already taken (use sanitized email)
  const { data: existingEmail } = await supabase
    .from('profiles')
    .select('email')
    .eq('email', sanitizedEmail)
    .single();

  if (existingEmail) {
    signUpError.value = 'An account with this email already exists';
    return false;
  }
  return true;
}


async function signUp() {
  loading.value = true;
  const isValid = await validateFields();
  if (!isValid) {
    loading.value = false;
    return;
  }

  // Get CSRF token for protection (MAYBE IMPLEMENT LATER ???)
  // const csrfToken = getCSRFToken();

  const { data, error: err } = await supabase.auth.signUp({
    email: email.value,
    password: password1.value,
    options: {
      data: { username: username.value }
    }
  });

  if (err) {
    if (err.message.includes('rate limit')) {
      signUpError.value = 'Too many attempts, please try again later';
    } else if (err.message.includes('User already registered')) {
      signUpError.value = 'An account with this email already exists';
    } else {
      signUpError.value = err.toString();
    }
    loading.value = false;
    return;
  }

  // insert into profiles table
  const { error: profileErr } = await supabase
    .from('profiles')
    .insert({
      id: data.user?.id,
      username: username.value,
      email: email.value
    });

  if (profileErr) {
    signUpError.value = 'Error saving profile: ' + profileErr.message;
    loading.value = false;
    return;
  }

  router.push('/login');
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
    .failed-sign-up {
        color: var(--color-error);
    }
</style>