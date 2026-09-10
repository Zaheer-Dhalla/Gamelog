<template>
  <div class="gallery-wrapper">
    <Galleria
      :value="images"
      :numVisible="5"
      :showThumbnails="false"
      :showIndicators="true"
      :circular="true"
      :autoPlay="true"
      :transitionInterval="8000"
      class="gallery"
      containerStyle="width: 100%;"
      contentStyle="height: 380px;"
    >
      <template #item="slotProps">
        <div class="gallery-slide">
          <img
            :key="slotProps.item.itemImageSrc"
            :src="slotProps.item.itemImageSrc"
            :alt="slotProps.item.alt"
            class="gallery-img"
            loading="lazy"
          />
          <div class="slide-overlay">
            <span class="slide-title">{{ slotProps.item.title }}</span>
          </div>
        </div>
      </template>

      <template #indicator="slotProps">
        <button
          :class="['indicator', { active: slotProps.index === slotProps.activeIndex }]"
          @click="slotProps.navigate(slotProps.index)"
          :aria-label="`View ${images[slotProps.index]?.title}`"
          :aria-current="slotProps.index === slotProps.activeIndex ? 'true' : 'false'"
        >
          <span class="indicator-dot" aria-hidden="true"></span>
        </button>
      </template>
    </Galleria>
  </div>
</template>

<script setup lang='ts'>
import Galleria from 'primevue/galleria';
import { ref } from 'vue';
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
</script>

<style scoped>
.gallery-wrapper {
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
}

.gallery :deep(.p-galleria) {
  background: transparent;
  border: none;
}

.gallery :deep(.p-galleria-content) {
  background: transparent;
}

.gallery :deep(.p-galleria-item) {
  background: transparent;
}

.gallery-slide {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.gallery-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.gallery :deep(.p-galleria-item-active) .gallery-img {
  transform: scale(1.02);
}

.slide-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 1.5rem;
  background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.7) 100%);
}

.slide-title {
  display: block;
  font-size: 1.125rem;
  font-weight: 600;
  color: white;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.gallery :deep(.p-galleria-indicators) {
  bottom: 1rem;
  padding: 0;
  gap: 0.5rem;
}

.indicator {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 8px;
  padding: 0;
  background: transparent;
  border: none;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.15s ease;
}

.indicator-dot {
  display: block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--color-text) 40%, transparent);
  transition: all 0.15s ease;
}

.indicator:hover .indicator-dot {
  background: var(--color-text);
  transform: scale(1.1);
}

.indicator.active .indicator-dot {
  background: var(--container-bg);
  width: 24px;
  border-radius: 9999px;
}

.indicator:focus-visible {
  outline: 2px solid var(--container-bg);
  outline-offset: 2px;
}
</style>