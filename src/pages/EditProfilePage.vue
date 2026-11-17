<template>
    <div class="page-wrapper">
        <form @submit.prevent="saveProfile" class="input-container p-8 md:p-12 shadow-sm rounded-2xl w-full max-w-md mx-auto flex flex-col gap-8">
            <div class="flex flex-col items-center gap-4">
                <div class="flex flex-col items-center gap-2">
                    <div class="text-2xl font-semibold leading-tight text-center">Edit Your Profile</div>
                </div>
            </div>

            <div class="flex flex-col gap-6">
                <!-- Avatar Section -->
                <div class="flex flex-col items-center gap-4">
                    <div class="avatar-preview-container">
                        <img v-if="avatarUrl" :src="avatarUrl" :alt="username" class="avatar-preview-img" />
                        <div v-else class="avatar-preview-placeholder">
                            {{ username.charAt(0).toUpperCase() }}
                        </div>
                    </div>
                    <div class="flex flex-col gap-2 w-full">
                        <label class="font-medium leading-normal text-center">Choose Your Avatar</label>
                        <div class="avatar-options-grid">
                            <div
                                v-for="option in avatarOptions"
                                :key="option.url"
                                class="avatar-option"
                                :class="{ 'is-selected': avatarUrl === option.url }"
                                @click="selectAvatar(option.url)"
                                :title="option.name"
                            >
                                <img :src="option.url" :alt="option.name" />
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Username Section -->
                <div class="flex flex-col gap-2">
                    <label for="username" class="font-medium leading-normal">Username</label>
                    <InputText id="username" v-model="username" type="text" placeholder="Username" class="w-full px-3 py-2 shadow-sm rounded-lg" />
                </div>

                <div class="menu-divider"></div>

                <!-- Password Section -->
                <div class="flex flex-col gap-4">
                    <p class="text-sm text-gray-500 italic">Leave password fields blank if you don't want to change it.</p>
                    <div class="flex flex-col gap-2">
                        <label for="password1" class="font-medium leading-normal">New Password</label>
                        <Password id="password1" v-model="password1" placeholder="New Password" :toggleMask="true" :feedback="false" input-class="w-full!" />
                    </div>
                    <div class="flex flex-col gap-2">
                        <label for="password2" class="font-medium leading-normal">Confirm New Password</label>
                        <Password id="password2" v-model="password2" placeholder="Confirm New Password" :toggleMask="true" :feedback="false" input-class="w-full!" />
                    </div>
                </div>
            </div>

            <p class="error-message">{{ errorMessage }}</p>

            <div class="flex flex-col gap-3">
                <Button type="submit" :disabled="loading" label="Save Changes" :loading="loading" class="w-full py-2 rounded-lg flex justify-center items-center gap-2">
                    <template #icon>
                        <i class="pi pi-save text-base! leading-normal!" />
                    </template>
                </Button>
                <Button type="button" label="Cancel" severity="secondary" variant="text" @click="cancelEdit" class="w-full py-2 rounded-lg" />
            </div>
        </form>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import { supabase } from '@/supabase';
import { authStore } from '@/store/auth';
import { getErrorMessage } from '@/utils/errors';
import DOMPurify from 'dompurify';

const router = useRouter();

const username = ref('');
const password1 = ref('');
const password2 = ref('');
const avatarUrl = ref('');
const loading = ref(false);
const errorMessage = ref('');

// Sanitize function to prevent XSS from avatar URLs
const sanitizeAvatarUrl = (url: string): string => {
  return DOMPurify.sanitize(url);
};

// Sanitize all avatar options on initialization
const avatarOptions = [
  { name: 'Mario', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Mario&mouth=smile') },
  { name: 'Luigi', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Luigi&mouth=smile') },
  { name: 'Peach', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Peach&mouth=smile') },
  { name: 'Link', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Link&mouth=smile') },
  { name: 'Zelda', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Zelda&mouth=smile') },
  { name: 'Kratos', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Kratos&mouth=smile') },
  { name: 'Atreus', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Atreus&mouth=smile') },
  { name: 'Geralt', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Geralt&mouth=smile') },
  { name: 'Ciri', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Ciri&mouth=smile') },
  { name: 'Master Chief', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=MasterChief&mouth=smile') },
  { name: 'Cortana', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Cortana&mouth=smile') },
  { name: 'Sora', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Sora&mouth=smile') },
  { name: 'Cloud', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Cloud&mouth=smile') },
  { name: 'Tifa', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Tifa&mouth=smile') },
  { name: 'Samus', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Samus&mouth=smile') },
  { name: 'Kirby', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Kirby&mouth=smile') },
  { name: 'Pikachu', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Pikachu&mouth=smile') },
  { name: 'Steve', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Steve&mouth=smile') },
  { name: 'Alex', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Alex&mouth=smile') },
  { name: 'Ellie', url: sanitizeAvatarUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Ellie&mouth=smile') },
];

function selectAvatar(url: string) {
  avatarUrl.value = sanitizeAvatarUrl(url);
}

async function fetchProfile() {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('username, avatar_url')
      .eq('id', authStore.userId)
      .single();

    if (error) throw error;
    if (data) {
      username.value = data.username;
      avatarUrl.value = data.avatar_url || '';
    }
  } catch (err) {
    errorMessage.value = 'Error fetching profile: ' + getErrorMessage(err);
  }
}

async function saveProfile() {
  loading.value = true;
  errorMessage.value = '';

  try {
    const updates: Record<string, unknown> = {};

    // 1. Username Update
    if (username.value !== authStore.username) {
      updates.username = username.value;
    }

    // 2. Avatar Update
    if (avatarUrl.value) {
      updates.avatar_url = avatarUrl.value;
    }

    // Apply profile updates
    if (Object.keys(updates).length > 0) {
      const { error: profileErr } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', authStore.userId);

      if (profileErr) throw profileErr;
    }

    // 3. Password Update
    if (password1.value) {
      if (password1.value !== password2.value) {
        throw new Error('Passwords do not match');
      }
      if (password1.value.length < 6) {
        throw new Error('Password must be at least 6 characters');
      }

      const { error: authErr } = await supabase.auth.updateUser({
        password: password1.value
      });
      if (authErr) throw authErr;
    }

    // Update Store
    authStore.username = username.value;
    authStore.avatarUrl = avatarUrl.value;
    await authStore.refreshProfile();

    router.push('/dashboard');
  } catch (err) {
    errorMessage.value = getErrorMessage(err) || 'An unexpected error occurred';
  } finally {
    loading.value = false;
  }
}

function cancelEdit() {
  router.push('/dashboard');
}

onMounted(fetchProfile);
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

.avatar-preview-container {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    overflow: hidden;
    border: 3px solid var(--container-bg);
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    background: var(--color-background);
    display: flex;
    align-items: center;
    justify-content: center;
}

.avatar-preview-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.avatar-preview-placeholder {
    font-size: 2.5rem;
    font-weight: bold;
    color: var(--color-text-muted);
}

.menu-divider {
    height: 1px;
    background: var(--color-border);
    margin: 0;
}

.avatar-options-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 0.5rem;
    max-width: 300px;
    margin: 0 auto;
}

.avatar-option {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    overflow: hidden;
    cursor: pointer;
    border: 2px solid transparent;
    transition: all 0.2s ease;
    background: var(--color-background);
}

.avatar-option img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.avatar-option:hover {
    transform: scale(1.1);
    border-color: var(--color-primary);
}

.avatar-option.is-selected {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 2px var(--container-bg), 0 0 0 4px var(--color-primary);
}

.error-message {
    color: var(--color-error);
    text-align: center;
    font-size: 0.875rem;
}
</style>
