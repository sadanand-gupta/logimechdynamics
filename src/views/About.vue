<template>
  <div>
    <!-- Hero -->
    <section class="about-hero">
      <div class="about-hero-bg"></div>
      <v-container class="position-relative" style="z-index:2">
        <v-row align="center" class="min-h-hero">
          <v-col cols="12" lg="8" class="text-center text-lg-left">
            <v-chip color="white" variant="outlined" class="mb-4">
              <v-icon start size="16">mdi-information</v-icon>
              About Us
            </v-chip>
            <h1 class="text-white mb-4" style="font-family:'Poppins',sans-serif;font-size:3rem;font-weight:800;line-height:1.15;">
              Powering India's
              <span style="color:#FFC107;">Green Revolution</span>
            </h1>
            <p class="text-white" style="opacity:0.9;font-size:1.1rem;max-width:600px;line-height:1.8;">
              Logi Mech Dynamics is a leading technology solutions provider, bringing innovation in Solar Energy, CCTV Surveillance, Electric Vehicles, and Drone Technology to homes and businesses across India.
            </p>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Story -->
    <section class="py-16">
      <v-container>
        <v-row align="center">
          <v-col cols="12" lg="6" data-aos="fade-right">
            <v-chip color="primary" variant="tonal" class="mb-3">Our Story</v-chip>
            <h2 class="section-title text-left mb-4">
              From Vision to <span class="gradient-text-secondary">Reality</span>
            </h2>
            <p class="text-grey-darken-1 mb-4" style="line-height:1.9;">
              Founded with a simple mission — to make cutting-edge technology accessible to every Indian household and business. We started with solar installations and quickly expanded into CCTV, EV solutions, and drone technology.
            </p>
            <p class="text-grey-darken-1 mb-4" style="line-height:1.9;">
              As an ISO certified company, we maintain the highest standards of quality and safety in every project. Our team of licensed, trained experts ensures compliance with all regulatory requirements while delivering solutions that exceed expectations.
            </p>
            <p class="text-grey-darken-1" style="line-height:1.9;">
              Today, we serve 8+ cities across Tamil Nadu and beyond, with 500+ successful installations and 1000+ happy clients. Our commitment to innovation, quality, and customer satisfaction drives everything we do.
            </p>
          </v-col>
          <v-col cols="12" lg="6" data-aos="fade-left">
            <v-row dense>
              <v-col v-for="(val, idx) in values" :key="val.title" cols="6" data-aos="zoom-in" :data-aos-delay="idx * 100">
                <v-card class="pa-5 text-center h-100 hover-lift" rounded="xl" elevation="0" style="border:1px solid #eee;">
                  <v-avatar :color="val.color" size="52" variant="tonal" class="mb-3">
                    <v-icon size="26">{{ val.icon }}</v-icon>
                  </v-avatar>
                  <h4 class="text-body-1 font-weight-bold mb-1">{{ val.title }}</h4>
                  <p class="text-grey text-body-2">{{ val.text }}</p>
                </v-card>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Mission & Vision -->
    <section class="py-16" style="background:#f8f9fa;">
      <v-container>
        <v-row>
          <v-col cols="12" md="6" data-aos="fade-right">
            <v-card class="pa-8 h-100" rounded="xl" elevation="2">
              <v-avatar color="primary" size="52" variant="tonal" class="mb-4">
                <v-icon size="28">mdi-bullseye-arrow</v-icon>
              </v-avatar>
              <h3 class="text-h5 font-weight-bold mb-3">Our Mission</h3>
              <p class="text-grey-darken-1" style="line-height:1.9;">
                To empower every Indian home and business with sustainable, smart technology solutions that save money, protect assets, and reduce environmental impact. We aim to make solar energy, smart security, electric mobility, and drone technology accessible and affordable for all.
              </p>
            </v-card>
          </v-col>
          <v-col cols="12" md="6" data-aos="fade-left">
            <v-card class="pa-8 h-100" rounded="xl" elevation="2">
              <v-avatar color="secondary" size="52" variant="tonal" class="mb-4">
                <v-icon size="28">mdi-eye</v-icon>
              </v-avatar>
              <h3 class="text-h5 font-weight-bold mb-3">Our Vision</h3>
              <p class="text-grey-darken-1" style="line-height:1.9;">
                To become India's most trusted technology solutions provider, leading the transition to clean energy, smart security, and sustainable mobility. We envision a future where every rooftop has solar panels, every home is secure, and every vehicle runs clean.
              </p>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Certifications -->
    <section class="py-16">
      <v-container>
        <div class="text-center mb-10" data-aos="fade-up">
          <h2 class="section-title">Certifications & Partners</h2>
          <p class="section-subtitle">Certified quality you can trust</p>
        </div>
        <v-row justify="center">
          <v-col v-for="(cert, idx) in certs" :key="cert.title" cols="6" sm="4" md="3" lg="2" data-aos="zoom-in" :data-aos-delay="idx * 80">
            <v-card class="pa-4 text-center h-100 hover-lift" rounded="xl" elevation="0" style="border:1px solid #eee;">
              <v-icon :color="cert.color" size="36" class="mb-2">{{ cert.icon }}</v-icon>
              <div class="text-caption font-weight-bold">{{ cert.title }}</div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- CTA -->
    <section class="py-12" style="background:linear-gradient(135deg, #0D47A1, #1565C0);">
      <v-container class="text-center">
        <h2 class="text-white mb-3" style="font-family:'Poppins',sans-serif;font-size:2rem;font-weight:800;">Let's Build the Future Together</h2>
        <p class="text-white mb-6" style="opacity:0.9;max-width:500px;margin:0 auto;">Ready to make the switch to smart, green technology? We're here to help.</p>
        <div class="d-flex flex-wrap justify-center ga-3">
          <v-btn color="secondary" size="x-large" class="text-none font-weight-bold" to="/contact">
            <v-icon start>mdi-email</v-icon>
            Contact Us
          </v-btn>
          <v-btn variant="outlined" color="white" size="x-large" class="text-none font-weight-bold" href="https://wa.me/919361266030" target="_blank">
            <v-icon start>mdi-whatsapp</v-icon>
            Chat on WhatsApp
          </v-btn>
        </div>
      </v-container>
    </section>
  </div>
</template>

<script setup>
const values = [
  { icon: 'mdi-lightbulb', title: 'Innovation', text: 'Cutting-edge tech', color: 'orange' },
  { icon: 'mdi-certificate', title: 'Quality', text: 'ISO certified', color: 'blue' },
  { icon: 'mdi-shield-check', title: 'Trust', text: '500+ installations', color: 'green' },
  { icon: 'mdi-heart', title: 'Support', text: 'Lifetime assistance', color: 'red' },
]

const certs = [
  { icon: 'mdi-certificate', title: 'ISO 9001:2015', color: 'blue' },
  { icon: 'mdi-shield-star', title: 'MNRE Certified', color: 'green' },
  { icon: 'mdi-check-decagram', title: 'BIS Standard', color: 'orange' },
  { icon: 'mdi-star-circle', title: 'CE Certified', color: 'purple' },
  { icon: 'mdi-file-certificate', title: 'IEC Standard', color: 'teal' },
  { icon: 'mdi-medal', title: 'MSME Registered', color: 'red' },
]
</script>

<style scoped>
.about-hero { position: relative; overflow: hidden; }
.about-hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #0A1628 0%, #0D47A1 40%, #1565C0 100%);
}
.min-h-hero { min-height: 50vh; padding-top: 120px; padding-bottom: 60px; }
</style>
