<template>
  <div>
    <!-- Hero -->
    <section class="service-hero">
      <div class="service-hero-bg" style="background: linear-gradient(135deg, #00C853 0%, #69F0AE 50%, #00E676 100%);"></div>
      <v-container class="position-relative" style="z-index:2">
        <v-row align="center" class="min-h-hero">
          <v-col cols="12" lg="7" class="text-center text-lg-left">
            <v-chip color="white" variant="outlined" class="mb-4">
              <v-icon start size="16">mdi-ev-station</v-icon>
              EV Products & Service
            </v-chip>
            <h1 class="text-white mb-4" style="font-family:'Poppins',sans-serif;font-size:3rem;font-weight:800;line-height:1.15;">
              Smart Ride,<br>
              <span style="color:#1A1A2E;">Zero Fuel</span>
            </h1>
            <p class="text-white mb-6" style="opacity:0.9;font-size:1.1rem;max-width:520px;line-height:1.8;">
              Electric vehicles combining sustainable engineering with everyday functionality. From personal scooters to municipal garbage collection vehicles and campus golf carts.
            </p>
            <div class="d-flex flex-wrap ga-3 justify-center justify-lg-start">
              <v-btn color="white" size="x-large" class="text-none font-weight-bold text-green-darken-3" href="https://wa.me/919361266030?text=Hi%2C%20I%27m%20interested%20in%20EV%20products" target="_blank">
                <v-icon start>mdi-whatsapp</v-icon>
                Enquire Now
              </v-btn>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Products -->
    <section class="py-16">
      <v-container>
        <div class="text-center mb-10" data-aos="fade-up">
          <h2 class="section-title">Our EV Products</h2>
          <p class="section-subtitle">Sustainable mobility solutions for every need</p>
        </div>

        <v-row>
          <v-col v-for="(product, idx) in products" :key="product.title" cols="12" md="4" data-aos="fade-up" :data-aos-delay="idx * 100">
            <v-card class="h-100 hover-lift overflow-hidden" rounded="xl" elevation="0" style="border:1px solid #eee;">
              <div class="pa-8 text-center" :style="{ background: product.gradient }">
                <v-icon size="80" color="white" style="opacity:0.5">{{ product.icon }}</v-icon>
              </div>
              <v-card-text class="pa-6">
                <h3 class="text-h6 font-weight-bold mb-2">{{ product.title }}</h3>
                <p class="text-grey-darken-1 mb-4" style="line-height:1.7">{{ product.description }}</p>
                <div v-for="spec in product.specs" :key="spec" class="d-flex align-center ga-2 mb-2">
                  <v-icon size="16" color="green">mdi-check-circle</v-icon>
                  <span class="text-body-2">{{ spec }}</span>
                </div>
                <v-btn color="green" variant="tonal" block class="text-none font-weight-bold mt-4" href="https://wa.me/919361266030" target="_blank">
                  Get Price Quote
                </v-btn>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- CTA -->
    <section class="py-12" style="background:linear-gradient(135deg, #00C853, #00E676);">
      <v-container class="text-center">
        <h2 class="text-white mb-3" style="font-family:'Poppins',sans-serif;font-size:2rem;font-weight:800;">Go Electric, Go Green</h2>
        <p class="text-white mb-6" style="opacity:0.9;max-width:500px;margin:0 auto;">Contact us for a test ride or bulk orders for your organization.</p>
        <v-btn color="white" size="x-large" class="text-none font-weight-bold text-green-darken-3" href="https://wa.me/919361266030" target="_blank">
          <v-icon start>mdi-whatsapp</v-icon>
          Contact Us
        </v-btn>
      </v-container>
    </section>
  </div>
</template>

<script setup>
const products = [
  {
    icon: 'mdi-scooter-electric',
    title: 'EV Scooter',
    description: 'Smart electric scooter for daily commuting. Zero fuel costs, zero emissions, maximum convenience.',
    gradient: 'linear-gradient(135deg, #00C853, #69F0AE)',
    specs: ['80-100 km range per charge', '3-4 hour fast charging', 'Lightweight & portable', 'Low maintenance cost', 'Digital display & GPS'],
  },
  {
    icon: 'mdi-dump-truck',
    title: 'EV Garbage Collection',
    description: 'Zero-emission waste collection vehicle for municipalities and residential complexes.',
    gradient: 'linear-gradient(135deg, #2E7D32, #66BB6A)',
    specs: ['500 kg load capacity', 'Quiet operation', 'Compact for narrow streets', 'Easy waste loading/unloading', 'Ideal for municipalities'],
  },
  {
    icon: 'mdi-golf-cart',
    title: 'Golf Cart / Campus EV',
    description: 'Electric golf carts and campus vehicles for resorts, colleges, and large residential complexes.',
    gradient: 'linear-gradient(135deg, #00897B, #4DB6AC)',
    specs: ['4-8 seater options', '60+ km range', 'Weather-resistant design', 'Custom branding available', 'Low running cost'],
  },
]
</script>

<style scoped>
.service-hero { position: relative; overflow: hidden; }
.service-hero-bg { position: absolute; inset: 0; }
.min-h-hero { min-height: 60vh; padding-top: 120px; padding-bottom: 60px; }
</style>
