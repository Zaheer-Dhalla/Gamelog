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
          <div v-for="game in games" :key="game.id" class="search-result-item" @click="selectGame(game)">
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
      <GameCard
        v-for="game in userGames"
        :key="game.id"
        :game="game"
        @edit="handleEditGame"
        @remove="handleRemoveGame"
      />
    </div>
    <GameRatingModal
      v-if="showModal && selectedGame"
      :game="selectedGame"
      :is-open="showModal"
      :initial-rating="selectedGame?.personalRating"
      @close="showModal = false"
      @confirm="saveGameToDashboard"
    />
  </template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { supabase } from '@/supabase';
import HeaderBar from '@/components/HeaderBar.vue';
import GameCard from '@/components/GameCard.vue';
import GameRatingModal from '@/components/GameRatingModal.vue';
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

interface UserGame extends Game {
  personalRating: number;
  // maybe add more personal fields later (comments, tags, etc)
}

const gamesApi = import.meta.env.VITE_RAWG_API_KEY;
const username = ref('');
const gameInput = ref('');
const games = ref<Game[]>([]);
const userGames = ref<UserGame[]>([]);
const loading = ref(false);
const showModal = ref(false);
const selectedGame = ref<Game | null>(null);
onMounted(async() => {
  const { data } = await supabase.auth.getUser();
  username.value = data.user?.user_metadata?.username;

  // Mock user games for demonstration
  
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

function selectGame(game: Game) {
  selectedGame.value = game;
  showModal.value = true;
}

function handleEditGame(game: UserGame) {
  selectedGame.value = game;
  showModal.value = true;
}

function handleRemoveGame(gameId: number) {
  userGames.value = userGames.value.filter(g => g.id !== gameId);
}

function saveGameToDashboard(userGame: UserGame) {
  // Update existing or add new
  const index = userGames.value.findIndex(g => g.id === userGame.id);
  if (index !== -1) {
    userGames.value[index] = userGame;
  } else {
    // Avoid duplicates (though not strictly possible with index check, it's safe)
    userGames.value.push(userGame);
  }
  gameInput.value = '';
  games.value = [];
  showModal.value = false;
}
</script>

<style>
  .game-container {
    border: 2px solid var(--color-border);
    border-radius: 15px;
    height: 500px;
    background: var(--container-bg);
    color: var(--container-text);
    overflow-y: auto;
    padding: 20px;
    margin-top: 10px;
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