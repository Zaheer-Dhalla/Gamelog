<template>
  <div class="discover-games-view">
    <header class="rec-header">
      <h1 class="rec-title">Find Your Next Adventure</h1>
      <p class="rec-subtitle">Hand-picked recommendations based on your interests and trending titles.</p>
    </header>

    <!-- <div v-if="loading" class="loading-state">
      <p>Discovering great games...</p>
    </div>

    <div v-else class="games-grid">
      <GameCard
        v-for="game in recommendedGames"
        :key="game.id"
        :game="game"
        @edit="handleSelectGame"
      />
    </div> -->
  </div>
</template> 

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { supabase } from '@/supabase';
// import GameCard from '@/components/GameCard.vue';
import DOMPurify from 'dompurify';
import type { Game } from '../types/game';

// const emit = defineEmits(['select']);
const loading = ref(true);
const recommendedGames = ref<Game[]>([]);

async function fetchRecommendations() {
  try {
    const { data, error } = await supabase.functions.invoke('search-games', {
      body: { recommendations: true }
    });

    if (error) throw error;

    // Sanitize recommendations to prevent XSS from external API data
    recommendedGames.value = (data.results || []).map((game: Game) => ({
      ...game,
      name: DOMPurify.sanitize(game.name),
      released: DOMPurify.sanitize(game.released),
    }));
  } catch (error) {
    console.error('Error fetching recommendations via Edge Function:', error);
  } finally {
    loading.value = false;
  }
}

// function handleSelectGame(game: any) {
//   emit('select', game);
// }

onMounted(fetchRecommendations);
</script>

<style scoped>
.discover-games-view {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

.rec-header {
  text-align: center;
  max-width: 700px;
  margin: 0 auto;
}

.rec-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--color-heading);
  margin-bottom: 1rem;
  letter-spacing: -0.03em;
}

.rec-subtitle {
  font-size: 1.125rem;
  color: var(--color-text-muted);
  line-height: 1.6;
}

.games-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  justify-items: center;
}

.loading-state {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 40vh;
  font-size: 1.25rem;
  color: var(--color-text-muted);
}

@media (max-width: 640px) {
  .rec-title {
    font-size: 2rem;
  }
}
</style>
