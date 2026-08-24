<template>
  <HeaderBar/>
  <div class="landing-wrapper">
    <main class="main-content">
      <section class="hero-section">
        <div class="hero-content">
          <h1 class="hero-title">
            Track your <span class="highlight">gaming journey</span>, <br/>
            curate your library.
          </h1>
          <p class="hero-subtitle">
            A simplistic way to organize your favorite games, rate your experiences,
            and keep a personal record of everything you've played.
          </p>
          <div class="hero-actions">
            <RouterLink to="/signup" class="btn-primary">Get Started</RouterLink>
            <RouterLink to="/login" class="btn-secondary">Sign In</RouterLink>
          </div>
        </div>

        <div class="gallery-container">
          <LandingGallery class="gallery-grid"/>
        </div>
      </section>
    </main>

    <footer class="footer-section">
      <p>© {{ new Date().getFullYear() }} Game Network. Built for gamers.</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import HeaderBar from '@/components/HeaderBar.vue';
import LandingGallery from '@/components/LandingGallery.vue';
</script>

<style scoped>
.landing-wrapper {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 64px);
  background: var(--color-background-soft);
  color: var(--color-text);
  overflow: hidden;
}

.main-content {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 2rem;
  overflow: hidden;
}

.hero-section {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 4rem;
  align-items: center;
  max-width: 1300px;
  width: 100%;
}

.hero-content {
  animation: fadeInUp 0.8s ease-out;
  text-align: left;
}

.hero-title {
  font-size: 3.2rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  letter-spacing: -0.02em;
}

.highlight {
  color: var(--container-bg);
}

.hero-subtitle {
  font-size: 1.1rem;
  color: var(--color-text-muted);
  margin-bottom: 2.5rem;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-start;
}

.btn-primary {
  background: var(--container-bg);
  color: white;
  padding: 0.75rem 2rem;
  border-radius: 9999px;
  font-weight: 600;
  transition: transform 0.2s, opacity 0.2s;
  text-decoration: none;
}

.btn-secondary {
  background: transparent;
  color: var(--color-text);
  padding: 0.75rem 2rem;
  border-radius: 9999px;
  border: 1px solid var(--color-border);
  font-weight: 600;
  transition: background 0.2s;
  text-decoration: none;
}

.btn-primary:hover {
  transform: translateY(-2px);
  opacity: 0.9;
}

.btn-secondary:hover {
  background: var(--color-background-mute);
}

.gallery-container {
  width: 100%;
  max-width: 800px;
  position: relative;
  margin: 0 auto;
}

.gallery-grid {
  width: 100%;
}

.footer-section {
  padding: 1rem 2rem;
  text-align: center;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: 0.75rem;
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

@media (max-width: 1024px) {
  .hero-section {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }

  .hero-content {
    text-align: center;
  }

  .hero-actions {
    justify-content: center;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .landing-wrapper {
    height: auto;
    overflow: auto;
  }

  .main-content {
    padding: 4rem 2rem;
  }
}
</style>

