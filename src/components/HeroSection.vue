<template>
  <section class="hero">
    <div class="hero-bg"></div>
    <v-container class="hero-inner">
      <div class="text-center hero-content">
        <p class="hero-label" data-aos="fade-up" data-aos-delay="100">
          ISO Certified &mdash; Trusted by 500+ Clients
        </p>

        <h1 class="hero-heading" data-aos="fade-up" data-aos-delay="200">
          Power Your <span class="accent">Future</span>,<br>
          Protecting Your Present
        </h1>

        <p class="hero-body mx-auto" data-aos="fade-up" data-aos-delay="300">
          Premier Solar, CCTV, EV &amp; Drone service experts. Certified
          installation with lifetime support across India.
        </p>

        <div class="d-flex flex-wrap ga-3 justify-center" data-aos="fade-up" data-aos-delay="400">
          <v-btn
            size="large"
            class="text-none font-weight-bold hero-cta"
            href="https://wa.me/919361266030?text=Hi%2C%20I%20want%20to%20book%20a%20FREE%20site%20survey"
            target="_blank"
          >
            Book FREE Site Survey
            <v-icon end size="18">mdi-arrow-right</v-icon>
          </v-btn>
          <v-btn
            variant="outlined"
            color="white"
            size="large"
            class="text-none font-weight-medium"
            to="/services/solar"
          >
            Explore Services
          </v-btn>
        </div>

        <div class="d-flex flex-wrap ga-8 justify-center mt-12" data-aos="fade-up" data-aos-delay="500">
          <div v-for="t in trust" :key="t" class="trust-pill">
            <v-icon size="15" color="#D4A843">mdi-check</v-icon>
            <span>{{ t }}</span>
          </div>
        </div>
      </div>
    </v-container>
  </section>
</template>

<script setup>
const trust = ['Certified Experts', 'Lifetime Support', '500+ Installations']
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
}
.hero-bg {
  position: absolute;
  inset: 0;
  background: #111827;
}
.hero-inner {
  position: relative;
  z-index: 2;
  padding-top: 140px;
  padding-bottom: 100px;
}
.hero-content {
  max-width: 720px;
  margin: 0 auto;
}
.hero-label {
  font-family: 'Inter', sans-serif;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: #D4A843;
  margin-bottom: 1.5rem;
}
.hero-heading {
  font-family: 'Playfair Display', serif;
  font-size: 3.6rem;
  font-weight: 700;
  color: #FFFFFF;
  line-height: 1.12;
  margin-bottom: 1.5rem;
}
.hero-heading .accent { color: #D4A843; }
.hero-body {
  font-size: 1.1rem;
  color: rgba(255,255,255,0.5);
  line-height: 1.8;
  margin-bottom: 2.5rem;
  max-width: 540px;
}
.hero-cta {
  background: #D4A843 !important;
  color: #111827 !important;
}
.trust-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  color: rgba(255,255,255,0.4);
}
@media (max-width: 960px) {
  .hero-heading { font-size: 2.4rem; }
  .hero-body { font-size: 1rem; }
  .hero-inner { padding-top: 120px; }
}
@media (max-width: 600px) {
  .hero-heading { font-size: 1.85rem; }
  .hero-body { font-size: 0.9rem; }
}
</style>
