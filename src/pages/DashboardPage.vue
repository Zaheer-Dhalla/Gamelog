<template>
    <HeaderBar/>
    <div class="dashboard-wrapper">
      <div class="dashboard-header">
        <p class="user-greeting">Welcome back, {{ username }}</p>
        <div class="search-wrapper">
          <label>Search Game: </label>
          <InputText type="text" v-model="gameInput" placeholder="Search games..." @input="searchGames" class="search-input"/>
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
      <div class="game-container">
        <template v-for="group in groupedGames" :key="group.rating">
          <div class="rating-divider">
            {{ group.rating }} Stars
          </div>
          <GameCard
            v-for="game in group.games"
            :key="game.id"
            :game="game"
            @edit="handleEditGame"
            @remove="handleRemoveGame"
          />
        </template>
      </div>
      <GameRatingModal
        v-if="showModal && selectedGame"
        :game="selectedGame"
        :is-open="showModal"
        :initial-rating="selectedGame?.personalRating"
        @close="showModal = false"
        @confirm="saveGameToDashboard"
      />
    </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue';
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

const username = ref('');
const gameInput = ref('');
const games = ref<Game[]>([]);
const userGames = ref<UserGame[]>([]);
const loading = ref(false);

const groupedGames = computed(() => {
  const groups: Record<number, UserGame[]> = {};
  userGames.value.forEach(game => {
    const groupRating = Math.floor(game.personalRating);
    if (!groups[groupRating]) {
      groups[groupRating] = [];
    }
    groups[groupRating].push(game);
  });

  return Object.entries(groups)
    .map(([rating, games]) => ({
      rating: parseInt(rating),
      games: [...games].sort((a, b) => b.personalRating - a.personalRating)
    }))
    .sort((a, b) => b.rating - a.rating);
});
const showModal = ref(false);
const selectedGame = ref<Game | null>(null);
onMounted(async() => {
  const { data: userData } = await supabase.auth.getUser();
  username.value = userData.user?.user_metadata?.username;

  const user = userData.user;
  if (!user) return;

  const { data: gamesData, error } = await supabase
    .from('user_games')
    .select('*')
    .eq('user_id', user.id);

  if (error) {
    return;
  } else if (gamesData) {
    userGames.value = gamesData.map(row => ({
      ...row.game_data,
      personalRating: row.personal_rating
    }));
  }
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
    const { data, error } = await supabase.functions.invoke('search-games', {
      body: { search: gameInput.value }
    });

    if (error) {
      loading.value = false;
      return;
    }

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

async function handleRemoveGame(gameId: number) {
  const { data: userData } = await supabase.auth.getUser();
  const userId = userData.user?.id;

  if (!userId) return;

  const { error } = await supabase
    .from('user_games')
    .delete()
    .eq('user_id', userId)
    .eq('game_id', gameId);

  if (error) {
    return;
  }

  userGames.value = userGames.value.filter(g => g.id !== gameId);
}

async function saveGameToDashboard(userGame: UserGame) {
  const { data: userData } = await supabase.auth.getUser();
  const userId = userData.user?.id;

  if (!userId) return;

  const { id, personalRating, ...gameData } = userGame;

  const { error } = await supabase
    .from('user_games')
    .upsert({
      user_id: userId,
      game_id: id,
      game_data: gameData,
      personal_rating: personalRating
    });

  if (error) {
    return;
  }

  // Update local state
  const index = userGames.value.findIndex(g => g.id === userGame.id);
  if (index !== -1) {
    userGames.value[index] = userGame;
  } else {
    userGames.value.push(userGame);
  }

  gameInput.value = '';
  games.value = [];
  showModal.value = false;
}
</script>

<style scoped>
  .dashboard-wrapper {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    background-color: var(--color-page-bg);
    min-height: 100vh;
  }

  .dashboard-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .user-greeting {
    font-size: 1.875rem;
    font-weight: 800;
    color: var(--color-heading);
    margin: 0;
  }

  .search-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .search-wrapper label {
    color: var(--color-text-muted);
    font-size: 0.875rem;
    font-weight: 500;
  }

  .search-input {
    border-radius: 10px !important;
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

  .game-container {
    border: 1px solid var(--color-border);
    border-radius: 16px;
    min-height: 60vh;
    background: var(--container-bg);
    color: var(--container-text);
    overflow-y: auto;
    padding: 2rem;
    transition: all 0.3s ease;
  }

  .rating-divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 2rem 0 1rem 0;
    color: var(--container-text);
    opacity: 0.7;
    font-size: 0.8125rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .rating-divider::after {
    content: "";
    flex: 1;
    height: 1px;
    background: color-mix(in srgb, var(--container-text) 20%, transparent);
  }

  .rating-divider:first-of-type {
    margin-top: 0;
  }
</style>