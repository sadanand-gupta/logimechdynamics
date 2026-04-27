<template>
  <section class="cta">
    <v-container>
      <div class="cta-inner text-center" data-aos="fade-up">
        <h2>Ready to Go <span class="accent">Solar</span>?</h2>
        <p>Get a FREE site survey and customized quote. Start saving on electricity bills today.</p>
        <div class="d-flex flex-wrap justify-center ga-3 mt-6">
          <v-btn
            size="large"
            class="text-none font-weight-bold"
            style="background:#D4A843;color:#111827"
            href="https://wa.me/919361266030?text=Hi%2C%20I%20want%20a%20FREE%20solar%20quote"
            target="_blank"
          >
            Get FREE Quote
            <v-icon end size="16">mdi-arrow-right</v-icon>
          </v-btn>
          <v-btn
            variant="outlined"
            color="white"
            size="large"
            class="text-none font-weight-medium"
            href="tel:+919361266030"
          >
            <v-icon start size="16">mdi-phone</v-icon>
            Call Now
          </v-btn>
        </div>
      </div>
    </v-container>
  </section>
</template>

<style scoped>
.cta { padding: 100px 0; background: #111827; }
.cta-inner { max-width: 560px; margin: 0 auto; }
.cta-inner h2 {
  font-family: 'Playfair Display', serif;
  font-size: 2.2rem; font-weight: 700; color: #FFF; margin-bottom: 12px;
}
.cta-inner h2 .accent { color: #D4A843; }
.cta-inner p { font-size: 1rem; color: rgba(255,255,255,0.5); line-height: 1.7; }
</style>
