<template>
  <div>
    <!-- Hero -->
    <section class="contact-hero">
      <div class="contact-hero-bg"></div>
      <v-container class="position-relative" style="z-index:2">
        <v-row align="center" class="min-h-hero">
          <v-col cols="12" class="text-center">
            <v-chip color="white" variant="outlined" class="mb-4">
              <v-icon start size="16">mdi-email</v-icon>
              Contact Us
            </v-chip>
            <h1 class="text-white mb-4" style="font-family:'Poppins',sans-serif;font-size:3rem;font-weight:800;">
              Get in Touch
            </h1>
            <p class="text-white" style="opacity:0.9;font-size:1.1rem;max-width:500px;margin:0 auto;line-height:1.8;">
              Have a question or ready to start your project? Reach out to us through any channel below.
            </p>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Contact Cards -->
    <section class="py-8" style="margin-top:-60px;position:relative;z-index:3;">
      <v-container>
        <v-row justify="center">
          <v-col v-for="(info, idx) in contactCards" :key="info.title" cols="12" sm="6" md="3" data-aos="fade-up" :data-aos-delay="idx * 100">
            <v-card class="pa-6 text-center h-100 hover-lift" rounded="xl" elevation="4" :href="info.link" target="_blank" style="text-decoration:none;">
              <v-avatar :color="info.color" size="56" variant="tonal" class="mb-3">
                <v-icon size="28">{{ info.icon }}</v-icon>
              </v-avatar>
              <h4 class="font-weight-bold mb-1">{{ info.title }}</h4>
              <p class="text-grey-darken-1 font-weight-medium">{{ info.value }}</p>
              <p class="text-grey text-caption">{{ info.sub }}</p>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Full Contact Form -->
    <section class="py-16">
      <v-container>
        <v-row>
          <v-col cols="12" lg="7" data-aos="fade-right">
            <h2 class="section-title text-left mb-2">Send Us a Message</h2>
            <p class="text-grey mb-6">Fill out the form and we'll get back to you within 24 hours.</p>

            <v-card class="pa-6 pa-md-8" rounded="xl" elevation="2">
              <v-form ref="form" @submit.prevent="submitForm">
                <v-row dense>
                  <v-col cols="12" sm="6">
                    <v-text-field v-model="formData.name" label="Full Name *" prepend-inner-icon="mdi-account" :rules="[v => !!v || 'Required']" />
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field v-model="formData.phone" label="Phone Number *" prepend-inner-icon="mdi-phone" :rules="[v => !!v || 'Required']" />
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field v-model="formData.email" label="Email Address" prepend-inner-icon="mdi-email" type="email" />
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field v-model="formData.city" label="City / Location" prepend-inner-icon="mdi-map-marker" />
                  </v-col>
                  <v-col cols="12">
                    <v-select v-model="formData.service" label="Service Interested In *" prepend-inner-icon="mdi-cog" :items="['Solar Installation','CCTV Security','EV Products','Drone Services','Multiple Services','Other']" :rules="[v => !!v || 'Required']" />
                  </v-col>
                  <v-col cols="12">
                    <v-textarea v-model="formData.message" label="Your Message" prepend-inner-icon="mdi-message-text" rows="4" />
                  </v-col>
                </v-row>
                <v-btn color="primary" size="large" block type="submit" class="text-none font-weight-bold mt-2" :loading="loading">
                  <v-icon start>mdi-send</v-icon>
                  Send Message
                </v-btn>
              </v-form>
            </v-card>
          </v-col>

          <v-col cols="12" lg="5" data-aos="fade-left">
            <h2 class="section-title text-left mb-2">Business Hours</h2>
            <p class="text-grey mb-6">We're available during the following hours.</p>

            <v-card class="pa-6 mb-4" rounded="xl" elevation="0" style="border:1px solid #eee;">
              <div v-for="day in hours" :key="day.day" class="d-flex justify-space-between align-center py-2" :class="{ 'border-b': day.day !== 'Sunday' }">
                <span :class="day.today ? 'font-weight-bold text-primary' : 'text-grey-darken-2'">{{ day.day }}</span>
                <span :class="day.today ? 'font-weight-bold text-primary' : 'text-grey'">{{ day.time }}</span>
              </div>
            </v-card>

            <v-card color="secondary" class="pa-6 text-white" rounded="xl">
              <div class="d-flex align-center ga-3 mb-3">
                <v-icon size="32">mdi-clock-fast</v-icon>
                <h3 class="font-weight-bold">Quick Response</h3>
              </div>
              <p style="opacity:0.9;line-height:1.7;">
                Need an urgent response? WhatsApp us directly for the fastest reply. We typically respond within 30 minutes during business hours.
              </p>
              <v-btn variant="flat" color="white" class="text-none font-weight-bold mt-3 text-secondary" block href="https://wa.me/919361266030" target="_blank">
                <v-icon start>mdi-whatsapp</v-icon>
                WhatsApp Us Now
              </v-btn>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const form = ref(null)
const loading = ref(false)
const formData = ref({ name: '', phone: '', email: '', city: '', service: '', message: '' })

const contactCards = [
  { icon: 'mdi-phone', title: 'Call Us', value: '+91 93612 66030', sub: 'Mon-Sat, 9AM-7PM', color: 'primary', link: 'tel:+919361266030' },
  { icon: 'mdi-whatsapp', title: 'WhatsApp', value: '+91 93612 66030', sub: 'Quick replies', color: 'success', link: 'https://wa.me/919361266030' },
  { icon: 'mdi-email', title: 'Email', value: 'info@logimechdynamics.com', sub: 'Within 24 hours', color: 'secondary', link: 'mailto:info@logimechdynamics.com' },
  { icon: 'mdi-map-marker', title: 'Location', value: 'Tamil Nadu, India', sub: 'Multiple cities', color: 'error', link: 'https://maps.google.com' },
]

const today = new Date().getDay()
const hours = [
  { day: 'Monday', time: '9:00 AM - 7:00 PM', today: today === 1 },
  { day: 'Tuesday', time: '9:00 AM - 7:00 PM', today: today === 2 },
  { day: 'Wednesday', time: '9:00 AM - 7:00 PM', today: today === 3 },
  { day: 'Thursday', time: '9:00 AM - 7:00 PM', today: today === 4 },
  { day: 'Friday', time: '9:00 AM - 7:00 PM', today: today === 5 },
  { day: 'Saturday', time: '9:00 AM - 5:00 PM', today: today === 6 },
  { day: 'Sunday', time: 'Closed', today: today === 0 },
]

const submitForm = async () => {
  const { valid } = await form.value.validate()
  if (!valid) return
  loading.value = true
  const msg = `Hi! I'm ${formData.value.name} from ${formData.value.city || 'India'}.
Service: ${formData.value.service}
Phone: ${formData.value.phone}
Email: ${formData.value.email || 'N/A'}
Message: ${formData.value.message || 'Please contact me'}`
  window.open(`https://wa.me/919361266030?text=${encodeURIComponent(msg)}`, '_blank')
  loading.value = false
}
</script>

<style scoped>
.contact-hero { position: relative; overflow: hidden; }
.contact-hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #0A1628 0%, #0D47A1 40%, #1565C0 100%);
}
.min-h-hero { min-height: 45vh; padding-top: 120px; padding-bottom: 80px; }
.border-b { border-bottom: 1px solid #f0f0f0; }
</style>
