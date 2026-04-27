<template>
  <div>
    <!-- Hero -->
    <section class="service-hero">
      <div class="service-hero-bg" style="background: linear-gradient(135deg, #0D47A1 0%, #1565C0 50%, #42A5F5 100%);"></div>
      <v-container class="position-relative" style="z-index:2">
        <v-row align="center" class="min-h-hero">
          <v-col cols="12" lg="7" class="text-center text-lg-left">
            <v-chip color="white" variant="outlined" class="mb-4">
              <v-icon start size="16">mdi-quadcopter</v-icon>
              Drone Solutions
            </v-chip>
            <h1 class="text-white mb-4" style="font-family:'Poppins',sans-serif;font-size:3rem;font-weight:800;line-height:1.15;">
              Aerial Innovation,<br>
              <span style="color:#FFC107;">Ground-Level Impact</span>
            </h1>
            <p class="text-white mb-6" style="opacity:0.9;font-size:1.1rem;max-width:520px;line-height:1.8;">
              Specialized drones for crop spraying and high-rise cleaning. Advanced aerial technology for agriculture, maintenance, and industrial applications.
            </p>
            <div class="d-flex flex-wrap ga-3 justify-center justify-lg-start">
              <v-btn color="white" size="x-large" class="text-none font-weight-bold text-blue-darken-3" href="https://wa.me/919361266030?text=Hi%2C%20I%27m%20interested%20in%20drone%20services" target="_blank">
                <v-icon start>mdi-whatsapp</v-icon>
                Enquire Now
              </v-btn>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Drone Models -->
    <section class="py-16">
      <v-container>
        <div class="text-center mb-10" data-aos="fade-up">
          <h2 class="section-title">Our Drone Fleet</h2>
          <p class="section-subtitle">Multi-rotor drones built for precision and reliability</p>
        </div>

        <v-row>
          <v-col v-for="(drone, idx) in drones" :key="drone.title" cols="12" sm="6" lg="3" data-aos="fade-up" :data-aos-delay="idx * 100">
            <v-card class="h-100 hover-lift overflow-hidden" rounded="xl" elevation="0" style="border:1px solid #eee;">
              <div class="pa-8 text-center" :style="{ background: drone.gradient }">
                <v-icon size="64" color="white" style="opacity:0.5">mdi-quadcopter</v-icon>
              </div>
              <v-card-text class="pa-5 text-center">
                <h3 class="text-h6 font-weight-bold mb-1">{{ drone.title }}</h3>
                <v-chip size="x-small" color="blue" variant="tonal" class="mb-3">{{ drone.tag }}</v-chip>
                <p class="text-grey-darken-1 text-body-2" style="line-height:1.7">{{ drone.description }}</p>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Applications -->
    <section class="py-16" style="background:#f8f9fa;">
      <v-container>
        <div class="text-center mb-10" data-aos="fade-up">
          <h2 class="section-title">Drone Applications</h2>
        </div>
        <v-row>
          <v-col v-for="(app, idx) in applications" :key="app.title" cols="12" sm="6" md="4" data-aos="fade-up" :data-aos-delay="idx * 80">
            <div class="d-flex ga-3 mb-6">
              <v-avatar color="blue" size="44" variant="tonal">
                <v-icon size="22">{{ app.icon }}</v-icon>
              </v-avatar>
              <div>
                <h4 class="font-weight-bold mb-1 text-body-1">{{ app.title }}</h4>
                <p class="text-grey text-body-2" style="line-height:1.7">{{ app.text }}</p>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- CTA -->
    <section class="py-12" style="background:linear-gradient(135deg, #0D47A1, #1565C0);">
      <v-container class="text-center">
        <h2 class="text-white mb-3" style="font-family:'Poppins',sans-serif;font-size:2rem;font-weight:800;">Ready to Leverage Drone Technology?</h2>
        <p class="text-white mb-6" style="opacity:0.9;max-width:500px;margin:0 auto;">Whether it's crop spraying or building maintenance, our drones deliver precision at scale.</p>
        <v-btn color="secondary" size="x-large" class="text-none font-weight-bold" href="https://wa.me/919361266030" target="_blank">
          <v-icon start>mdi-whatsapp</v-icon>
          Get a Quote
        </v-btn>
      </v-container>
    </section>
  </div>
</template>

<script setup>
const drones = [
  { title: '4-Wing Drone', tag: 'Agile & Fast', description: 'Lightweight and highly maneuverable. Perfect for small area crop spraying and inspection tasks.', gradient: 'linear-gradient(135deg, #42A5F5, #90CAF9)' },
  { title: '6-Wing Drone', tag: 'Stable & Reliable', description: 'Enhanced stability for medium-area coverage. Great balance of payload and flight time.', gradient: 'linear-gradient(135deg, #1565C0, #42A5F5)' },
  { title: '8-Wing Drone', tag: 'Heavy-Duty Power', description: 'Maximum payload capacity for large-scale operations. Covers up to 50 acres per day.', gradient: 'linear-gradient(135deg, #0D47A1, #1565C0)' },
  { title: 'Drone Battery', tag: 'Lithium Power', description: 'High-capacity lithium batteries with fast charging. Extended flight times for uninterrupted operations.', gradient: 'linear-gradient(135deg, #283593, #3F51B5)' },
]

const applications = [
  { icon: 'mdi-sprout', title: 'Crop Spraying', text: 'Precision pesticide and fertilizer spraying. 80% reduction in chemical usage.' },
  { icon: 'mdi-office-building', title: 'High-Rise Cleaning', text: 'Safe exterior cleaning of tall buildings without scaffolding.' },
  { icon: 'mdi-map-search', title: 'Land Surveying', text: 'Aerial mapping and surveying for construction and agriculture.' },
  { icon: 'mdi-camera', title: 'Aerial Photography', text: 'High-resolution aerial photos and videos for events and projects.' },
  { icon: 'mdi-magnify', title: 'Infrastructure Inspection', text: 'Solar panel, tower, and pipeline inspection without manual climbing.' },
  { icon: 'mdi-seed', title: 'Seed Planting', text: 'Automated seed dispersal for reforestation and large-scale farming.' },
]
</script>

<style scoped>
.service-hero { position: relative; overflow: hidden; }
.service-hero-bg { position: absolute; inset: 0; }
.min-h-hero { min-height: 60vh; padding-top: 120px; padding-bottom: 60px; }
</style>
