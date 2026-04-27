<template>
  <section class="services" id="services">
    <v-container>
      <div class="text-center mb-12" data-aos="fade-up">
        <p class="overline">Our Services</p>
        <h2 class="section-title">What We Offer</h2>
        <p class="section-subtitle">
          Comprehensive technology solutions for a smarter, greener, and safer future.
        </p>
      </div>

      <v-row>
        <v-col
          v-for="(s, idx) in services"
          :key="s.title"
          cols="12" sm="6" lg="3"
          data-aos="fade-up"
          :data-aos-delay="idx * 80"
        >
          <router-link :to="s.to" class="card-link">
            <div class="card">
              <div class="card-icon">
                <v-icon size="24" color="#D4A843">{{ s.icon }}</v-icon>
              </div>
              <h3>{{ s.title }}</h3>
              <p>{{ s.description }}</p>
              <div class="tags">
                <span v-for="tag in s.tags" :key="tag">{{ tag }}</span>
              </div>
              <div class="arrow">
                Learn more <v-icon size="14" color="#D4A843">mdi-arrow-right</v-icon>
              </div>
            </div>
          </router-link>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
const services = [
  { icon: 'mdi-solar-panel', title: 'Solar Power', description: 'Tailored solar installations for maximum efficiency and ROI. Rooftop to farm-scale systems.', tags: ['On-Grid', 'Off-Grid', 'Hybrid', 'Farm'], to: '/services/solar' },
  { icon: 'mdi-ev-station', title: 'EV Products', description: 'Electric vehicles combining sustainable engineering with everyday functionality.', tags: ['EV Scooter', 'Garbage EV', 'Golf Cart'], to: '/services/ev' },
  { icon: 'mdi-cctv', title: 'CCTV Security', description: 'AI-powered surveillance systems for homes, offices, and industrial premises.', tags: ['AI Dome', 'Face ID', 'Solar Cam', 'WiFi'], to: '/services/cctv' },
  { icon: 'mdi-quadcopter', title: 'Drone Solutions', description: 'Specialized drones for crop spraying and high-rise cleaning at scale.', tags: ['4-Wing', '6-Wing', '8-Wing'], to: '/services/drones' },
]
</script>

<style scoped>
.services { padding: 100px 0; background: #FFF; }
.overline {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: #D4A843;
  margin-bottom: 0.75rem;
}
.card-link { text-decoration: none; display: block; height: 100%; }
.card {
  height: 100%;
  padding: 32px 24px;
  border: 1px solid #E5E7EB;
  border-radius: 4px;
  background: #FFF;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
  text-align: center;
}
.card:hover { border-color: #D4A843; box-shadow: 0 8px 32px rgba(0,0,0,0.05); }
.card-icon {
  width: 48px; height: 48px;
  border-radius: 4px;
  background: #F9FAFB;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
}
.card h3 {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  color: #111827;
  margin-bottom: 8px;
}
.card p { font-size: 0.85rem; color: #6B7280; line-height: 1.7; margin-bottom: 16px; }
.tags { display: flex; flex-wrap: wrap; gap: 5px; justify-content: center; margin-bottom: 20px; }
.tags span {
  font-size: 0.7rem; font-weight: 500;
  padding: 3px 10px; border-radius: 4px;
  background: #F9FAFB; color: #6B7280; border: 1px solid #E5E7EB;
}
.arrow { font-size: 0.8rem; font-weight: 600; color: #D4A843; display: flex; align-items: center; gap: 4px; justify-content: center; }
.card:hover .arrow { gap: 8px; }
</style>
