<template>
    <HeaderBar/>
    <div class="flex items-center justify-between">
      <p class="user-greeting">Welcome back, {{ username }}</p>
      <div class="search-wrapper">
        <label>Search Game: </label>
        <InputText type="text" v-model="gameInput" placeholder="Search games..." @input="searchGames"/>
        <div v-if="loading" class="search-results">
          <p class="p-2">Searching...</p>
        </div>
        <div v-else-if="games.length" class="search-results">
          <div v-for="game in games" :key="game.id" class="search-result-item">
            <img :src="game.background_image" :alt="game.name" class="w-10 h-10 object-cover rounded" />
            <div>
              <p class="font-bold text-sm">{{ game.name }}</p>
              <p class="text-xs">{{ game.released }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="game-container">
    </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { supabase } from '@/supabase';
import HeaderBar from '@/components/HeaderBar.vue';
import InputText from 'primevue/inputtext';
interface Game {
  id: number;
  slug: string;
  name: string;
  released: string;
  updated: string;
  background_image: string;
  // saturated_color: string;
  // dominant_color: string;

  platforms: {
    platform: {
      id: number;
      name: string;
      image: string | null;
      image_background: string;
    };
  }[];
}

const gamesApi = import.meta.env.VITE_RAWG_API_KEY;
const username = ref('');
const gameInput = ref('');
const games = ref<Game[]>([]);
const loading = ref(false);
onMounted(async() => {
  const { data } = await supabase.auth.getUser();
  username.value = data.user?.user_metadata?.username;
});

let debounceTimer: ReturnType<typeof setTimeout>;

async function searchGames() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(async() => {
    if (!gameInput.value) {
      games.value = [];
      return;
    }

    loading.value = true;
    const response = await fetch(
      `https://api.rawg.io/api/games?key=${gamesApi}&search=${gameInput.value}&page_size=10`
    );
    const data = await response.json();
    games.value = data.results;
    loading.value = false;
  }, 1000);
}
</script>

<style>
  .game-container {
    border: 2px solid var(--color-border);
    border-radius: 15px;
    height: 500px;
    background: var(--container-bg);
    color: var(--container-text);
  }
  .user-greeting {
    font-size: x-large;
    color: var(--color-text-on-primary);
  }
  .search-wrapper {
    position: relative;
  }
  .search-wrapper label {
    color: var(--color-text-on-primary);
  }
  .search-results {
    position: absolute;
    top: 100%;
    right: 0;
    width: 300px;
    max-height: 400px;
    overflow-y: auto;
    background: var(--color-background);
    border: 1px solid var(--color-border);
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 100;
  }
  .search-result-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 12px;
    cursor: pointer;
    color: inherit;
  }
  .search-result-item:hover {
    background: var(--color-background-soft);
  }
  .search-result-item .text-xs {
    color: var(--color-text-muted);
  }
</style>