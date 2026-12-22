<template>
    <div v-if="isDataLoading" class="dashboard-loader">
      <div class="loader-spinner"></div>
    </div>
    <div v-else class="dashboard-wrapper">
      <div class="dashboard-header">
        <div class="greeting-section">
          <p class="user-greeting">Welcome back, {{ authStore.username }}</p>
          <div class="tab-switcher">
            <button
              :class="['tab-btn', { active: activeTab === 'my-games' }]"
              @click="activeTab = 'my-games'"
            >
              My Library
            </button>
            <button
              :class="['tab-btn', { active: activeTab === 'discover' }]"
              @click="activeTab = 'discover'"
            >
              Find Your Next Game
            </button>
          </div>
        </div>
      </div>

      <div class="search-section">
        <div class="search-wrapper">
          <InputText v-if="activeTab !== 'discover'" type="text" v-model="gameInput" placeholder="Search for a game to add to your library..." @input="searchGames" class="search-input"/>
          <div v-if="loading" class="search-results">
            <p class="p-2">Searching...</p>
          </div>
          <div v-else-if="games.length" class="search-results">
            <div v-for="game in games" :key="game.id" class="search-result-item" @click="selectGame(game)">
              <img :src="game.background_image" :alt="game.name" class="w-10 h-10 object-cover rounded" />
              <div class="search-item-text">
                <p class="font-bold text-sm">{{ game.name }}</p>
                <p class="text-xs">{{ game.released }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <MyGamesView
        v-if="activeTab === 'my-games'"
        :user-games="userGames"
        @edit="handleEditGame"
        @remove="handleRemoveGame"
        @update-order="updateGameOrder"
      />
      <DiscoverGamesView
        v-else
        @select="selectGame"
      />

      <GameRatingModal
        v-if="showModal && selectedGame"
        :game="selectedGame"
        :is-open="showModal"
        :initial-rating="(selectedGame as UserGame)?.personalRating"
        @close="showModal = false"
        @confirm="saveGameToDashboard"
      />
    </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { supabase } from '@/supabase';
import { authStore } from '@/store/auth';
import GameRatingModal from '@/components/GameRatingModal.vue';
import InputText from 'primevue/inputtext';
import MyGamesView from '@/components/MyGamesView.vue';
import DiscoverGamesView from '@/components/DiscoverGamesView.vue';
import DOMPurify from 'dompurify';
import type { Game, UserGame} from '../types/game';

const route = useRoute();

const gameInput = ref('');
const games = ref<Game[]>([]);
const loading = ref(false);
const showModal = ref(false);
const selectedGame = ref<UserGame | Game | null>(null);
const activeTab = ref('my-games');
const userGames = ref<UserGame[]>([]);
const isDataLoading = ref(true);

const CACHE_KEY = 'gamelog_user_games';

// Import secure storage utility
import { secureStorage } from '@/utils/secureStorage';


// Sync tab with URL query
watch(() => route.query.tab, (newTab) => {
  if (newTab === 'discover') {
    activeTab.value = 'discover';
  } else {
    activeTab.value = 'my-games';
  }
}, { immediate: true });

async function fetchUserGames() {
  const userId = authStore.userId;
  if (!userId) return;

  const cached = secureStorage.getItem(CACHE_KEY);
  let fromCache: UserGame[] | null = null;
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      fromCache = Array.isArray(parsed) ? parsed : null;
    } catch {
      // Corrupt cache — ignore it and fetch from Supabase instead.
    }
  }

  if (fromCache) {
    userGames.value = fromCache;
    return;
  }
  const { data: gamesData, error } = await supabase
    .from('user_games')
    .select('*')
    .eq('user_id', userId)
    .order('personal_rating', { ascending: false })
    .order('display_order', { ascending: true });

  if (!error && gamesData) {
    const games = gamesData.map(row => ({
      id: row.game_id,
      ...row.game_data,
      personalRating: row.personal_rating,
      display_order: row.display_order
    }));
    userGames.value = games;
    secureStorage.setItem(CACHE_KEY, games);
  }
}

onMounted(async() => {
  await fetchUserGames();
  isDataLoading.value = false;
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
    try {
      const { data, error } = await supabase.functions.invoke('search-games', {
        body: { search: gameInput.value }
      });

      if (error) {
        console.error('Edge Function error:', error);
        throw error;
      }

      // Sanitize search results to prevent XSS from external API data
      games.value = (data.results || []).map((game: Game) => ({
        ...game,
        name: DOMPurify.sanitize(game.name),
        released: DOMPurify.sanitize(game.released),
      }));
    } catch (error) {
      console.error('Error searching games via Edge Function:', error);
    } finally {
      loading.value = false;
    }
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

async function handleRemoveGame(gameId: number) {
  const { data: userData } = await supabase.auth.getUser();
  const userId = userData.user?.id;
  if (!userId) return;

  const { error } = await supabase
    .from('user_games')
    .delete()
    .eq('user_id', userId)
    .eq('game_id', gameId);

  if (!error) {
    userGames.value = userGames.value.filter(g => g.id !== gameId);
    secureStorage.setItem(CACHE_KEY, userGames.value);
  }
}

async function updateGameOrder(orderedGames: UserGame[]) {
  const { data: userData } = await supabase.auth.getUser();
  const userId = userData.user?.id;
  if (!userId) return;

  const updates = orderedGames.map((game, index) => {
    const { id, personalRating, ...gameData } = game;
    return {
      user_id: userId,
      game_id: id,
      game_data: gameData,
      personal_rating: personalRating,
      display_order: index
    };
  });

  const { error } = await supabase
    .from('user_games')
    .upsert(updates, { onConflict: 'user_id,game_id' });

  if (error) {
    console.error('Error updating game order:', error);
    return;
  }

  // Instead of re-sorting a copy and assigning it back, which can be unstable
  // if some display_orders are missing, we'll just update the specific games
  // and let the computed property in MyGamesView handle the sorting.

  const currentGames = [...userGames.value];

  orderedGames.forEach((game, index) => {
    const idx = currentGames.findIndex(g => g.id === game.id);
    if (idx !== -1) {
      currentGames[idx] = { ...game, display_order: index };
    }
  });

  // To ensure the UI reacts immediately and correctly, we sort based on
  // a strictly defined hierarchy: Rating DESC, then Order ASC.
  userGames.value = currentGames.sort((a, b) => {
    if (b.personalRating !== a.personalRating) {
      return b.personalRating - a.personalRating;
    }
    return (a.display_order) - (b.display_order);
  });

  secureStorage.setItem(CACHE_KEY, userGames.value);
}

async function saveGameToDashboard(userGame: UserGame) {
  const { data: userData } = await supabase.auth.getUser();
  const userId = userData.user?.id;
  if (!userId) {
    console.error('No user ID found for saving game');
    return;
  }

  const { id, personalRating = 0, ...gameData } = userGame;

  const { error } = await supabase
    .from('user_games')
    .upsert(
      {
        user_id: userId,
        game_id: id,
        game_data: gameData,
        personal_rating: personalRating
      },
      { onConflict: 'user_id,game_id' }
    );

  if (error) {
    console.error('Supabase upsert error:', error);
    return;
  }

  gameInput.value = '';
  games.value = [];
  showModal.value = false;

  const index = userGames.value.findIndex(g => g.id === userGame.id);
  if (index !== -1) {
    userGames.value[index] = userGame;
  } else {
    userGames.value.push(userGame);
  }
  secureStorage.setItem(CACHE_KEY, userGames.value);
}
</script>

<style scoped>
  .dashboard-wrapper {
    max-width: 1500px;
    margin: 0 auto;
    padding: 2rem 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    background-color: var(--color-page-bg);
    min-height: 100vh;
  }

  .dashboard-loader {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--color-background);
    z-index: 9999;
  }

  .loader-spinner {
    width: 40px;
    height: 40px;
    border: 3px solid var(--color-border);
    border-top-color: var(--container-bg);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .dashboard-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .greeting-section {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .user-greeting {
    font-size: 1.875rem;
    font-weight: 800;
    color: var(--color-heading);
    margin: 0;
  }

  .tab-switcher {
    display: flex;
    gap: 0.5rem;
    background: var(--color-background-soft);
    padding: 0.25rem;
    border-radius: 12px;
    width: fit-content;
    border: 1px solid var(--color-border);
  }

  .tab-btn {
    padding: 0.5rem 1rem;
    border-radius: 8px;
    font-size: 0.875rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    border: none;
    background: transparent;
    color: var(--color-text-muted);
  }

  .tab-btn.active {
    background: var(--container-bg);
    color: var(--container-text);
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }

  .search-section {
    display: flex;
    justify-content: center;
    margin-bottom: 1rem;
  }

  .search-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    max-width: 600px;
  }

  .search-input {
    width: 100%;
    padding: 0.75rem 1rem;
    font-size: 1rem;
    border-radius: 10px !important;
  }

  .search-results {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    width: 100%;
    max-height: 400px;
    overflow-y: auto;
    background: var(--color-background);
    border: 1px solid var(--color-border);
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    z-index: 100;
    margin-top: 0.5rem;
  }

  .search-result-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    cursor: pointer;
    color: var(--color-text);
    transition: background 0.15s ease;
  }

  .search-result-item:hover {
    background: var(--color-background-soft);
  }

  .search-item-text {
    display: flex;
    flex-direction: column;
  }

  .search-item-text .text-xs {
    color: var(--color-text-muted);
  }
</style>