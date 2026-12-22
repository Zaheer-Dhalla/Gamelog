<template>
  <div class="my-games-view">
    <div class="game-container">    <template v-for="group in groupedGames" :key="group.rating">
      <h3 class="rating-divider">
        {{ group.rating }} Stars
      </h3>
      <draggable
        v-model="group.games"
        item-key="id"
        handle=".drag-handle"
        animation="300"
        @change="onDragChange(group)"
      >
        <template #item="{ element: game }">
          <GameCard
            :game="game"
            @edit="handleEditGame"
            @remove="handleRemoveGame"
          />
        </template>
      </draggable>
    </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import GameCard from '@/components/GameCard.vue';
import draggable from 'vuedraggable';

interface Game {
  id: number;
  slug: string;
  name: string;
  released: string;
  updated: string;
  background_image: string;
  platforms: string[];
}

interface UserGame extends Game {
  personalRating: number;
}

const props = defineProps<{
  userGames: UserGame[]
}>();

const emit = defineEmits(['edit', 'remove', 'update-order']);

const groupedGames = computed(() => {
  const games: UserGame[] = Array.isArray(props.userGames) ? props.userGames : [];
  const groups: Record<number, UserGame[]> = {};
  games.forEach(game => {
    const groupRating = game.personalRating;
    if (!groups[groupRating]) {
      groups[groupRating] = [];
    }
    groups[groupRating].push(game);
  });

  return Object.entries(groups)
    .map(([rating, games]) => ({
      rating: Number(rating),
      games: games
    }))
    .sort((a, b) => b.rating - a.rating);
});

function onDragChange(group: { rating: number, games: UserGame[] }) {
  emit('update-order', group.games);
}function handleEditGame(game: UserGame) {
  emit('edit', game);
}

function handleRemoveGame(gameId: number) {
  emit('remove', gameId);
}
</script>

<style scoped>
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
