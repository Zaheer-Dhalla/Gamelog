<template>
  <!-- <HeaderBar /> -->
  <div class="landing-wrapper">
    <main class="main-content" role="main">
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-inner">
          <div class="hero-content">
            <p class="hero-badge" aria-hidden="true">
              <span class="badge-dot" aria-hidden="true"></span>
              Organize. Rate. Remember.
            </p>

            <h1 id="hero-title" class="hero-title">
              Track your gaming journey,<br />
              curate your library.
            </h1>

            <p class="hero-description">
              A minimalist way to organize your favorite games, rate your experiences,
              and keep a personal record of everything you've played.
            </p>

            <div class="hero-actions">
              <Button class="landing-btn" rounded raised severity="contrast" as="router-link" to="/signup" label="Get started free"/>
              <Button class="landing-btn" rounded raised severity="secondary" as="router-link" to="/login" label="Sign in"/>
            </div>

            <ul class="hero-features" aria-label="Key features">
              <li>
                <span class="feature-icon" aria-hidden="true">✦</span>
                <span>Personal ratings &amp; notes</span>
              </li>
              <li>
                <span class="feature-icon" aria-hidden="true">✦</span>
                <span>Clean, private library</span>
              </li>
              <li>
                <span class="feature-icon" aria-hidden="true">✦</span>
                <span>No ads, no tracking</span>
              </li>
            </ul>
          </div>

          <div class="hero-visual" aria-hidden="true">
            <LandingGallery class="gallery" />
          </div>
        </div>
      </section>
    </main>

    <footer class="footer" role="contentinfo">
      <p>&copy; {{ new Date().getFullYear() }} Gamelog. Built for gamers.</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import LandingGallery from '@/components/LandingGallery.vue';
import Button from 'primevue/button';
</script>

<style scoped>
.landing-wrapper {
  background: var(--container-bg);
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  color: var(--color-text);
}
.landing-btn {
  padding-inline: 25px;
}
.main-content {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem 1.5rem;
  max-width: 1440px;
  width: 100%;
  margin: 0 auto;
}

.hero {
  width: 100%;
}

.hero-inner {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 4rem;
  align-items: center;
  max-width: 1400px;
  margin: 0 auto;
}

.hero-content {
  animation: fadeInUp 0.7s ease-out;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 1.5rem;
  opacity: 0;
  animation: fadeInUp 0.7s ease-out 0.1s forwards;
}

.badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--container-bg);
  flex-shrink: 0;
}

.hero-title {
  font-size: clamp(2.5rem, 5vw, 3.75rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: var(--color-heading);
  margin-bottom: 1.25rem;
  opacity: 0;
  animation: fadeInUp 0.7s ease-out 0.2s forwards;
}

.hero-description {
  font-size: 1.125rem;
  line-height: 1.7;
  color: var(--color-text-muted);
  max-width: 480px;
  margin-bottom: 2rem;
  opacity: 0;
  animation: fadeInUp 0.7s ease-out 0.3s forwards;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 3rem;
  opacity: 0;
  animation: fadeInUp 0.7s ease-out 0.4s forwards;
}

.hero-features {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  list-style: none;
  padding: 0;
  margin: 0;
  opacity: 0;
  animation: fadeInUp 0.7s ease-out 0.5s forwards;
}

.hero-features li {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  padding: 0.5rem 0.875rem;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 9999px;
  transition: all 0.15s ease;
}

.hero-features li:hover {
  background: var(--color-background-mute);
  border-color: var(--color-border-hover);
  color: var(--color-text);
}

.feature-icon {
  font-size: 0.75rem;
  color: var(--container-bg);
  flex-shrink: 0;
}

.hero-visual {
  animation: fadeInUp 0.8s ease-out 0.2s forwards;
  opacity: 0;
}

.gallery {
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
}

.footer {
  padding: 2rem 1.5rem;
  text-align: center;
  border-top: 1px solid var(--color-border);
  background: var(--color-background-soft);
}

.footer p {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin: 0;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 1024px) {
  .hero-inner {
    grid-template-columns: 1fr;
    gap: 3rem;
    text-align: center;
  }

  .hero-content {
    max-width: 560px;
    margin: 0 auto;
  }

  .hero-description {
    margin-left: auto;
    margin-right: auto;
  }

  .hero-actions {
    justify-content: center;
  }

  .hero-features {
    justify-content: center;
  }

  .hero-visual {
    order: -1;
  }

  .main-content {
    padding: 3rem 1.5rem;
  }
}

@media (max-width: 640px) {
  .hero-title {
    font-size: clamp(2rem, 8vw, 2.75rem);
  }

  .hero-features {
    flex-direction: column;
    align-items: center;
  }

  .hero-features li {
    width: 100%;
    max-width: 280px;
    justify-content: center;
  }

}
</style>