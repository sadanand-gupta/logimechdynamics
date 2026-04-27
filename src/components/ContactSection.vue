<template>
  <section class="contact" id="contact">
    <v-container>
      <div class="text-center mb-12" data-aos="fade-up">
        <p class="overline">Contact Us</p>
        <h2 class="section-title">Get in Touch</h2>
        <p class="section-subtitle">
          Ready to start your project? Fill out the form or reach us directly.
        </p>
      </div>

      <v-row justify="center">
        <v-col cols="12" lg="8" data-aos="fade-up" data-aos-delay="100">
          <div class="form-card">
            <v-form ref="contactForm" @submit.prevent="submitForm">
              <v-row dense>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="form.name" label="Your Name" :rules="[v => !!v || 'Required']" />
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="form.phone" label="Phone Number" :rules="[v => !!v || 'Required']" />
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="form.email" label="Email (Optional)" type="email" />
                </v-col>
                <v-col cols="12" sm="6">
                  <v-select v-model="form.service" label="Service Needed" :items="serviceOptions" :rules="[v => !!v || 'Required']" />
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="form.city" label="Your City" />
                </v-col>
                <v-col cols="12" sm="6">
                  <v-select v-model="form.budget" label="Budget Range" :items="budgetOptions" />
                </v-col>
                <v-col cols="12">
                  <v-textarea v-model="form.message" label="Your Message" rows="3" />
                </v-col>
              </v-row>
              <v-btn
                size="large" block type="submit" :loading="loading"
                class="text-none font-weight-bold mt-2"
                style="background:#111827;color:#FFF"
              >
                Send Message
                <v-icon end size="16">mdi-arrow-right</v-icon>
              </v-btn>
            </v-form>
          </div>
        </v-col>
      </v-row>

      <!-- Contact info row -->
      <v-row justify="center" class="mt-10">
        <v-col v-for="c in contactInfo" :key="c.title" cols="12" sm="4" data-aos="fade-up">
          <a :href="c.link" target="_blank" class="info-card">
            <v-icon size="20" color="#D4A843">{{ c.icon }}</v-icon>
            <div>
              <div class="info-label">{{ c.title }}</div>
              <div class="info-value">{{ c.value }}</div>
            </div>
          </a>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
import { ref } from 'vue'
const contactForm = ref(null)
const loading = ref(false)
const form = ref({ name: '', phone: '', email: '', service: '', city: '', budget: '', message: '' })
const serviceOptions = ['Solar Installation (On-Grid)', 'Solar Installation (Off-Grid)', 'Solar Installation (Hybrid)', 'CCTV / Surveillance', 'EV Products', 'Drone Services', 'Multiple Services', 'Other']
const budgetOptions = ['Under ₹50,000', '₹50,000 - ₹1,00,000', '₹1,00,000 - ₹3,00,000', '₹3,00,000 - ₹5,00,000', 'Above ₹5,00,000']
const contactInfo = [
  { title: 'Call Us', value: '+91 93612 66030', icon: 'mdi-phone', link: 'tel:+919361266030' },
  { title: 'WhatsApp', value: '+91 93612 66030', icon: 'mdi-whatsapp', link: 'https://wa.me/919361266030' },
  { title: 'Email', value: 'info@logimechdynamics.com', icon: 'mdi-email', link: 'mailto:info@logimechdynamics.com' },
]
const submitForm = async () => {
  const { valid } = await contactForm.value.validate()
  if (!valid) return
  loading.value = true
  const msg = `Hi! I'm ${form.value.name} from ${form.value.city || 'India'}.\nService: ${form.value.service}\nBudget: ${form.value.budget || 'N/A'}\nPhone: ${form.value.phone}\nEmail: ${form.value.email || 'N/A'}\nMessage: ${form.value.message || 'Please contact me'}`
  window.open(`https://wa.me/919361266030?text=${encodeURIComponent(msg)}`, '_blank')
  loading.value = false
}
</script>

<style scoped>
.contact { padding: 100px 0; background: #FFF; }
.overline { font-size: 0.72rem; font-weight: 600; letter-spacing: 2.5px; text-transform: uppercase; color: #D4A843; margin-bottom: 0.75rem; }
.form-card { padding: 40px 36px; border: 1px solid #E5E7EB; border-radius: 4px; background: #FFF; }
.info-card {
  display: flex; align-items: center; gap: 16px; padding: 20px 24px;
  border: 1px solid #E5E7EB; border-radius: 4px; text-decoration: none;
  transition: border-color 0.3s; text-align: left;
}
.info-card:hover { border-color: #D4A843; }
.info-label { font-size: 0.72rem; color: #6B7280; text-transform: uppercase; letter-spacing: 1px; font-weight: 500; }
.info-value { font-size: 0.88rem; color: #111827; font-weight: 600; margin-top: 2px; }
@media (max-width: 600px) { .form-card { padding: 28px 20px; } }
</style>
