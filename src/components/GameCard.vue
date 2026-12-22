<template>
  <div
    class="game-card"
    @click="isExpanded = !isExpanded"
    role="button"
    tabindex="0"
    :aria-expanded="isExpanded"
    @keydown.enter="isExpanded = !isExpanded"
  >
    <!-- Header Section -->
    <div class="flex items-center gap-4 p-3">
      <div class="drag-handle cursor-grab active:cursor-grabbing p-1 opacity-40 hover:opacity-100 transition-opacity" @click.stop>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></svg>
      </div>
      <img :src="game.background_image" :alt="game.name" class="w-16 h-16 object-cover rounded-lg" />

      <span class="flex-1 font-bold text-lg truncate" :style="{ color: 'var(--container-text)' }">
        {{ sanitizeGameData(game).name }}
      </span>

      <div class="flex gap-1" :aria-label="`Rating: ${game.personalRating} out of 5 stars`" role="img">
        <div v-for="n in 5" :key="n" class="star-container-small" aria-hidden="true">
          <span class="star-half left" :class="{ filled: game.personalRating >= n - 0.5 }">★</span>
          <span class="star-half right" :class="{ filled: game.personalRating >= n }">★</span>
        </div>
      </div>
    </div>

    <!-- Expandable Section -->
    <div
      class="grid transition-all duration-300 ease-in-out"
      :class="isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
      :style="{ visibility: isExpanded ? 'visible' : 'hidden' }"
    >
      <div class="overflow-hidden">
        <div class="p-4 pt-0 border-t border-opacity-20 border-current" :style="{ color: 'var(--container-text)' }">
          <p class="text-sm mb-2"><strong>Released:</strong> {{ game.released }}</p>
          <div class="flex justify-between items-center gap-4">
            <div class="flex flex-wrap gap-2">
              <span
                v-for="p in game.platforms"
                :key="p.platform.id"
                class="platform-tag"
              >
                {{ p.platform.name }}
              </span>
            </div>
            <div class="flex gap-2">
              <button
                @click.stop="$emit('edit', game)"
                class="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
              >
                Edit Rating
              </button>
              <button
                @click.stop="$emit('remove', game.id)"
                class="px-3 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import DOMPurify from 'dompurify';

interface Game {
  id: number;
  slug: string;
  name: string;
  released: string;
  updated: string;
  background_image: string;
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
}

// Sanitize function to prevent XSS from external API data
const sanitizeGameData = (game: Game): Game => {
  return {
    ...game,
    name: DOMPurify.sanitize(game.name),
    slug: DOMPurify.sanitize(game.slug),
    released: DOMPurify.sanitize(game.released),
  };
};

defineProps<{
  game: UserGame;
}>();

defineEmits(['edit', 'remove']);

const isExpanded = ref(false);
</script>

<style scoped>
.game-card {
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
  margin-bottom: 1rem;
  user-select: none;
}

.game-card:hover {
  background: var(--color-background-mute);
}

.game-card:active {
  transform: scale(0.99);
}

.platform-tag {
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  border-radius: 0.25rem;
  background: var(--color-background-mute);
  color: var(--container-text);
  border: 1px solid var(--color-border);
}

.star-container-small {
  position: relative;
  display: inline-block;
  font-size: 1.25rem;
  width: 1em;
  height: 1.3em;
  overflow: hidden;
}

.star-half {
  position: absolute;
  inset: 0;
  color: #ccc;
  transition: color 0.2s;
}

.star-half.left {
  width: 50%;
  overflow: hidden;
}

.star-half.right {
  clip-path: inset(0 0 0 50%);
}

.star-half.filled {
  color: #f59e0b;
  text-shadow: 0 0 8px rgba(245, 158, 11, 0.4);
}
</style>
