<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="$emit('close')" @keydown.esc="$emit('close')">
    <div
      class="modal-content"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      @keydown="handleKeyDown"
      tabindex="-1"
      ref="modalRef"
    >
      <button class="close-button" @click="$emit('close')" aria-label="Close modal">&times;</button>

      <div class="modal-header">
        <img :src="game.background_image" :alt="game.name" class="modal-image" />
        <h2 id="modal-title" class="modal-title">{{ game.name }}</h2>
        <p class="modal-subtitle">{{ game.released }}</p>
      </div>

      <div class="rating-section">
        <p class="rating-label">Rate this game:</p>
        <div class="star-rating" role="group" aria-label="Rate this game">
          <div
            v-for="star in 5"
            :key="star"
            class="star-container"
          >
            <!-- Left half of the star -->
            <button
              class="half-star left"
              :class="{ filled: rating >= star - 0.5 }"
              @click="setRating(star - 0.5)"
              :aria-label="`Set rating to ${star - 0.5} stars`"
              :aria-pressed="rating === star - 0.5"
            >★</button>
            <!-- Right half of the star -->
            <button
              class="half-star right"
              :class="{ filled: rating >= star }"
              @click="setRating(star)"
              :aria-label="`Set rating to ${star} stars`"
              :aria-pressed="rating === star"
            >★</button>
          </div>
        </div>
        <p class="current-rating">Rating: {{ rating }} / 5</p>
      </div>

      <div class="modal-actions">
        <button class="btn-cancel" @click="$emit('close')">Cancel</button>
        <button
          class="btn-confirm"
          :disabled="rating === 0"
          @click="confirmRating"
        >
          {{ props.initialRating ? 'Update Rating' : 'Add to Dashboard' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch, nextTick } from 'vue';

interface Game {
  id: number;
  name: string;
  background_image: string;
  released: string;
}

const props = defineProps<{
  game: Game;
  isOpen: boolean;
  initialRating?: number;
}>();

const emit = defineEmits(['close', 'confirm']);
const rating = ref(props.initialRating || 0);
const modalRef = ref<HTMLElement | null>(null);

watch(() => props.isOpen, async(open) => {
  if (open) {
    await nextTick();
    modalRef.value?.focus();
  }
}, { immediate: true });

function setRating(val: number) {
  rating.value = val;
}

function confirmRating() {
  emit('confirm', {
    ...props.game,
    personalRating: rating.value
  });
}

function handleKeyDown(e: KeyboardEvent) {
  if (e.key !== 'Tab') return;

  const focusableElements = modalRef.value?.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );

  if (!focusableElements || focusableElements.length === 0) return;

  const firstElement = focusableElements[0] as HTMLElement;
  const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

  if (e.shiftKey) {
    if (document.activeElement === firstElement) {
      lastElement.focus();
      e.preventDefault();
    }
  } else {
    if (document.activeElement === lastElement) {
      firstElement.focus();
      e.preventDefault();
    }
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
}

.modal-content {
  background: var(--color-background);
  color: var(--color-text);
  padding: 2rem;
  border-radius: 20px;
  max-width: 500px;
  width: 90%;
  position: relative;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
  text-align: center;
}

.close-button {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--color-text);
}

.modal-header {
  margin-bottom: 2rem;
}

.modal-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 1rem;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.modal-subtitle {
  color: var(--color-text-muted);
}

.rating-section {
  margin-bottom: 2rem;
}

.rating-label {
  font-weight: bold;
  margin-bottom: 1rem;
}

.star-rating {
  display: flex;
  justify-content: center;
  gap: 4px;
  margin-bottom: 0.5rem;
}

.star-container {
  position: relative;
  display: inline-block;
  font-size: 2.5rem;
  cursor: pointer;
  width: 1em;
  height: 1.3em;
  overflow: hidden;
}

.half-star {
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  font: inherit;
  cursor: pointer;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  color: #ccc;
  transition: color 0.2s;
  pointer-events: none;
}

.half-star.left {
  width: 50%;
  overflow: hidden;
  pointer-events: auto;
}

.half-star.right {
  clip-path: inset(0 0 0 50%);
  pointer-events: auto;
}

.half-star.filled {
  color: #fbbf24; /* gold-400 */
}

.current-rating {
  font-size: 0.9rem;
  color: var(--color-text-muted);
}

.modal-actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.btn-cancel {
  padding: 0.5rem 1.5rem;
  border: 1px solid var(--color-border);
  background: transparent;
  color: var(--color-text);
  border-radius: 8px;
  cursor: pointer;
}

.btn-confirm {
  padding: 0.5rem 1.5rem;
  background: #a855f7;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
}

.btn-confirm:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>
