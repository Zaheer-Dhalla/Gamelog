<template>
  <section class="gallery-container" aria-roledescription="carousel" aria-label="Featured Games">
    <div class="gallery-viewport">
      <div
        class="gallery-track"
        :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
      >
        <div
          v-for="(image, index) in images"
          :key="index"
          class="gallery-slide"
          :class="{ 'active-slide': currentIndex === index }"
        >
          <img
            :src="image.itemImageSrc"
            :alt="image.alt"
            class="gallery-img"
            loading="lazy"
          />
          <div class="slide-overlay">
            <div class="overlay-content">
              <span class="slide-category">Featured Title</span>
              <h3 class="slide-title">{{ image.title }}</h3>
            </div>
          </div>
        </div>
      </div>

      <div class="gallery-controls">
        <button
          @click="prev"
          class="nav-btn prev"
          aria-label="Previous slide"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <button
          @click="next"
          class="nav-btn next"
          aria-label="Next slide"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>

      <div class="gallery-footer">
        <div class="gallery-indicators">
          <button
            v-for="(_, index) in images"
            :key="index"
            @click="goTo(index)"
            :class="['indicator', { active: currentIndex === index }]"
            :aria-label="`Go to slide ${index + 1}`"
          />
        </div>
      </div>

      <button
        @click="toggleAutoPlay"
        class="pause-play-btn"
        :aria-label="isAutoPlaying ? 'Pause gallery' : 'Play gallery'"
      >
        <span v-if="isAutoPlaying">Pause</span>
        <span v-else>Play</span>
      </button>

      <div class="sr-only" aria-live="polite">
        Slide {{ currentIndex + 1 }} of {{ images.length }}
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import ds3 from '@/assets/photos/landing-gallery/ds3.jpg';
import ratchet from '@/assets/photos/landing-gallery/ratchet.jpg';
import hollowKnight from '@/assets/photos/landing-gallery/silksong.png';
import ssUltimate from '@/assets/photos/landing-gallery/ssUltimate.png';

const images = ref([
  {
    itemImageSrc: ds3,
    alt: 'Dark Souls 3',
    title: 'Dark Souls 3'
  },
  {
    itemImageSrc: ratchet,
    alt: 'Ratchet & Clank',
    title: 'Ratchet & Clank'
  },
  {
    itemImageSrc: hollowKnight,
    alt: 'Hollow Knight',
    title: 'Hollow Knight'
  },
  {
    itemImageSrc: ssUltimate,
    alt: 'Super Smash Ultimate',
    title: 'Super Smash Ultimate'
  }
]);

const currentIndex = ref(0);
const isAutoPlaying = ref(true);
let timer: ReturnType<typeof setInterval> | null = null;

function next() {
  currentIndex.value = (currentIndex.value + 1) % images.value.length;
}

function prev() {
  currentIndex.value = (currentIndex.value - 1 + images.value.length) % images.value.length;
}

function goTo(index: number) {
  currentIndex.value = index;
}

function toggleAutoPlay() {
  isAutoPlaying.value = !isAutoPlaying.value;
  if (isAutoPlaying.value) {
    startTimer();
  } else {
    stopTimer();
  }
}

function startTimer() {
  stopTimer();
  timer = setInterval(next, 5000);
}

function stopTimer() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}

onMounted(() => {
  startTimer();
});

onUnmounted(() => {
  stopTimer();
});
</script>

<style scoped>
.gallery-container {
  width: 100%;
  position: relative;
  /* Larger, more immersive height */
  height: 440px;
  border-radius: 24px;
  overflow: hidden;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
  transition: transform 0.4s cubic-bezier(0.2, 0, 0.2, 1);
}

.gallery-viewport {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.gallery-track {
  display: flex;
  width: 100%;
  height: 100%;
  transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform;
}

.gallery-slide {
  min-width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.gallery-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 1.2s cubic-bezier(0.2, 0, 0.2, 1);
}

/* Cinematic zoom effect for the active slide */
.active-slide .gallery-img {
  transform: scale(1.08);
}

.slide-overlay {
  position: absolute;
  inset: 0;
  padding: 2.5rem;
  display: flex;
  align-items: flex-end;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.8) 0%,
    rgba(0, 0, 0, 0.3) 30%,
    transparent 100%
  );
  pointer-events: none;
}

.overlay-content {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.3s;
  opacity: 0;
}

.slide-category {
  display: block;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 0.5rem;
}

.slide-title {
  font-size: 2rem;
  font-weight: 800;
  color: white;
  margin: 0;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.gallery-controls {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  transform: translateY(-50%);
  display: flex;
  justify-content: space-between;
  padding: 0 1.5rem;
  z-index: 10;
  pointer-events: none;
}

.nav-btn {
  pointer-events: auto;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(8px);
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.gallery-footer {
  position: absolute;
  bottom: 2rem;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  z-index: 10;
}

.nav-btn:hover {
  background: rgba(0, 0, 0, 0.6);
  border-color: rgba(255, 255, 255, 0.5);
  transform: scale(1.05);
}

.pause-play-btn {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  padding: 0.4rem 0.8rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: white;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  cursor: pointer;
  z-index: 11;
  transition: all 0.2s ease;
}

.pause-play-btn:hover {
  background: rgba(0, 0, 0, 0.6);
  border-color: rgba(255, 255, 255, 0.5);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.gallery-indicators {
  display: flex;
  gap: 0.75rem;
}

.indicator {
  width: 32px;
  height: 4px;
  border-radius: 2px;
  border: none;
  background: rgba(255, 255, 255, 0.3);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.indicator.active {
  background: white;
  width: 48px;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .gallery-container {
    height: 400px;
  }
  .slide-title {
    font-size: 1.5rem;
  }
  .nav-btn {
    display: none;
  }
  .gallery-nav {
    justify-content: center;
  }
}
</style>
