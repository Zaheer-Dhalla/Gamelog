<template>
    <div class="card">
        <Galleria :value="images" :numVisible="5" containerStyle="max-width: 640px"
            :showThumbnails="false" :showIndicators="true" :circular="true"
            :autoPlay="true" :transitionInterval="8000" class='gallery'>
            <template #item="slotProps">
                <div class="gallery-container">
                    <Transition name="slide-left">
                    <img
                        :key="slotProps.item.itemImageSrc"
                        :src="slotProps.item.itemImageSrc"
                        :alt="slotProps.item.alt"
                        class="gallery-img"
                    />
                    </Transition>
                </div>
            </template>
        </Galleria>
    </div>
</template>

<script setup lang='ts'>
import Galleria from 'primevue/galleria'
import { ref } from "vue";
import ds3 from '@/assets/photos/landing-gallery/ds3.jpg'
import ratchet from '@/assets/photos/landing-gallery/ratchet.jpg'
import hollowKnight from '@/assets/photos/landing-gallery/silksong.png'
import ssUltimate from '@/assets/photos/landing-gallery/ssUltimate.png'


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
])

</script>

<style scoped>
.gallery-container {
  position: relative;
  width: 100%;
  height: 400px;   /* must be a fixed height */
  overflow: hidden;
}

.gallery-img {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.slide-left-enter-active, .slide-left-leave-active {
  transition: transform 1.5s ease, opacity 1.5s ease;
}

.slide-left-enter-from { transform: translateX(100%); opacity: 0; }
.slide-left-leave-to   { transform: translateX(-100%); opacity: 0; }

</style>