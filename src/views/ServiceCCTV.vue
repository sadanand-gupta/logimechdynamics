<template>
  <div>
    <!-- Hero -->
    <section class="service-hero">
      <div class="service-hero-bg" style="background: linear-gradient(135deg, #C62828 0%, #F44336 50%, #EF5350 100%);"></div>
      <v-container class="position-relative" style="z-index:2">
        <v-row align="center" class="min-h-hero">
          <v-col cols="12" lg="7" class="text-center text-lg-left">
            <v-chip color="white" variant="outlined" class="mb-4">
              <v-icon start size="16">mdi-cctv</v-icon>
              CCTV Solutions
            </v-chip>
            <h1 class="text-white mb-4" style="font-family:'Poppins',sans-serif;font-size:3rem;font-weight:800;line-height:1.15;">
              Secure Your Space,<br>
              <span style="color:#1A1A2E;">24/7 Protection</span>
            </h1>
            <p class="text-white mb-6" style="opacity:0.9;font-size:1.1rem;max-width:520px;line-height:1.8;">
              Intelligent AI-powered surveillance systems for homes, offices, and industrial premises. From basic monitoring to advanced facial recognition — we have it all.
            </p>
            <div class="d-flex flex-wrap ga-3 justify-center justify-lg-start">
              <v-btn color="white" size="x-large" class="text-none font-weight-bold text-red-darken-3" href="https://wa.me/919361266030?text=Hi%2C%20I%20need%20CCTV%20installation" target="_blank">
                <v-icon start>mdi-whatsapp</v-icon>
                Get CCTV Quote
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
          <h2 class="section-title">Our CCTV Products</h2>
          <p class="section-subtitle">Advanced surveillance for every security need</p>
        </div>

        <v-row>
          <v-col v-for="(cam, idx) in cameras" :key="cam.title" cols="12" sm="6" md="4" lg="3" data-aos="fade-up" :data-aos-delay="idx * 80">
            <v-card class="h-100 pa-5 text-center hover-lift" rounded="xl" elevation="0" style="border:1px solid #eee;">
              <v-avatar color="red" size="56" variant="tonal" class="mb-3">
                <v-icon size="28">{{ cam.icon }}</v-icon>
              </v-avatar>
              <h4 class="font-weight-bold mb-2">{{ cam.title }}</h4>
              <p class="text-grey-darken-1 text-body-2" style="line-height:1.7">{{ cam.description }}</p>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Features -->
    <section class="py-16" style="background:#f8f9fa;">
      <v-container>
        <div class="text-center mb-10" data-aos="fade-up">
          <h2 class="section-title">Why Choose Our CCTV?</h2>
        </div>
        <v-row>
          <v-col v-for="(f, idx) in features" :key="f.title" cols="12" sm="6" md="4" data-aos="fade-up" :data-aos-delay="idx * 80">
            <div class="d-flex ga-3 mb-6">
              <v-avatar color="red" size="40" variant="tonal">
                <v-icon size="20">{{ f.icon }}</v-icon>
              </v-avatar>
              <div>
                <h4 class="font-weight-bold mb-1 text-body-1">{{ f.title }}</h4>
                <p class="text-grey text-body-2">{{ f.text }}</p>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- CTA -->
    <section class="py-12" style="background:linear-gradient(135deg, #C62828, #F44336);">
      <v-container class="text-center">
        <h2 class="text-white mb-3" style="font-family:'Poppins',sans-serif;font-size:2rem;font-weight:800;">Protect What Matters Most</h2>
        <p class="text-white mb-6" style="opacity:0.9;max-width:500px;margin:0 auto;">Book a FREE security assessment for your home or office.</p>
        <v-btn color="white" size="x-large" class="text-none font-weight-bold text-red-darken-3" href="https://wa.me/919361266030?text=Hi%2C%20I%20need%20a%20CCTV%20security%20assessment" target="_blank">
          <v-icon start>mdi-shield-check</v-icon>
          Free Security Assessment
        </v-btn>
      </v-container>
    </section>
  </div>
</template>

<script setup>
const cameras = [
  { icon: 'mdi-video-3d', title: 'AI Dome Camera', description: 'Smart AI-powered dome cameras with motion detection and object tracking.' },
  { icon: 'mdi-face-recognition', title: 'Facial Recognition', description: 'Advanced face detection for access control and intruder identification.' },
  { icon: 'mdi-solar-panel', title: 'Solar Camera', description: 'Wire-free solar-powered cameras for remote locations and farms.' },
  { icon: 'mdi-wifi', title: 'WiFi Camera', description: 'Easy wireless installation with cloud storage and mobile viewing.' },
  { icon: 'mdi-signal-off', title: 'Wireless System', description: 'No wiring needed. Perfect for rental properties and quick installations.' },
  { icon: 'mdi-doorbell-video', title: 'Doorbell Pro', description: 'Video doorbell with two-way audio, night vision, and phone alerts.' },
]

const features = [
  { icon: 'mdi-eye', title: 'Night Vision', text: 'Crystal-clear footage in complete darkness up to 30 meters.' },
  { icon: 'mdi-cellphone', title: 'Mobile Access', text: 'View live footage from anywhere using your smartphone.' },
  { icon: 'mdi-robot', title: 'AI Detection', text: 'Smart alerts for humans, vehicles, and suspicious activity.' },
  { icon: 'mdi-cloud', title: 'Cloud Storage', text: 'Secure cloud backup with 30-day recording history.' },
  { icon: 'mdi-weather-hurricane', title: 'Weatherproof', text: 'IP67-rated cameras built for Indian weather conditions.' },
  { icon: 'mdi-tools', title: 'Expert Installation', text: 'Professional setup with cable management and testing.' },
]
</script>

<style scoped>
.service-hero { position: relative; overflow: hidden; }
.service-hero-bg { position: absolute; inset: 0; }
.min-h-hero { min-height: 60vh; padding-top: 120px; padding-bottom: 60px; }
</style>
