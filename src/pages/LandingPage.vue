<template>
   <HeaderBar/>
      <div class='flex-container'>
        <div class="w-full max-w-2xl px-6 py-12 lg:p-12 xl:p-16 text-center lg:text-left text-on-purple">
          <h1 class="text-4xl xl:text-5xl font-bold mb-6 leading-tight!">
              <span class="block">Create the screens your visitors deserve to see</span>
          </h1>
          <p class="text-xl leading-normal mb-8 max-w-xl lg:max-w-none">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <div class="flex items-center gap-4 justify-center lg:justify-start pt-4">
              <Button severity="info" label="Get Started" type="button" />
          </div>
        </div>
    <LandingGallery class="w-full"/>
  </div>
  <div class="pt-10 text-on-purple">
    some text heresome text heresome text heresome text heresome text heresome text heresome text heresome text heresome text heresome text heresome text heresome text heresome text here
  </div>
  <!-- <RouterView/> -->
</template>

<script setup lang="ts">
// Import Components here
import HeaderBar from '@/components/HeaderBar.vue';
import LandingGallery from '@/components/LandingGallery.vue';
import Button from 'primevue/button';
</script>

<style scoped>
.flex-container {
  display: flex;
  align-items: center;
}

.text-on-purple {
  color: #000;
}

@media (max-width: 992px) {
  .flex-container {
    flex-direction: column;
    width: 100%;
    align-items: center;
  }
}
</style>
