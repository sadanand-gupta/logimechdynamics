<template>
  <section class="gallery" id="gallery">
    <v-container>
      <div class="text-center mb-10" data-aos="fade-up">
        <p class="overline">Our Work</p>
        <h2 class="section-title">Project Gallery</h2>
        <p class="section-subtitle">Real installations, real results across India.</p>
      </div>

      <div class="d-flex justify-center flex-wrap ga-2 mb-10" data-aos="fade-up" data-aos-delay="80">
        <button
          v-for="f in filters"
          :key="f.value"
          :class="['filter-btn', { active: activeFilter === f.value }]"
          @click="activeFilter = f.value"
        >
          {{ f.label }}
        </button>
      </div>

      <v-row>
        <v-col
          v-for="(p, idx) in filteredProjects"
          :key="p.title"
          cols="12" sm="6" md="4"
          data-aos="fade-up"
          :data-aos-delay="idx * 60"
        >
          <div class="gallery-item" @click="openLightbox(idx)">
            <div class="gallery-bg" :style="{ background: p.bg }">
              <v-icon size="40" color="white" style="opacity:0.25">{{ p.icon }}</v-icon>
            </div>
            <div class="gallery-hover">
              <h4>{{ p.title }}</h4>
              <p>{{ p.location }}</p>
            </div>
          </div>
        </v-col>
      </v-row>
    </v-container>

    <v-dialog v-model="lightbox" max-width="640">
      <v-card v-if="selected" style="border-radius:4px">
        <div class="lb-img" :style="{ background: selected.bg }">
          <v-icon size="64" color="white" style="opacity:0.2">{{ selected.icon }}</v-icon>
          <v-btn icon variant="flat" color="white" size="x-small" style="position:absolute;top:12px;right:12px" @click="lightbox=false"><v-icon size="18">mdi-close</v-icon></v-btn>
        </div>
        <div class="pa-6">
          <h3 style="font-family:'Inter',sans-serif;font-weight:600;font-size:1rem;color:#111827">{{ selected.title }}</h3>
          <p style="font-size:0.82rem;color:#6B7280;margin-top:4px">{{ selected.location }}</p>
          <p style="font-size:0.88rem;color:#374151;margin-top:12px;line-height:1.7">{{ selected.description }}</p>
        </div>
      </v-card>
    </v-dialog>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
const activeFilter = ref('all')
const lightbox = ref(false)
const selectedIndex = ref(0)
const filters = [
  { label: 'All', value: 'all' },
  { label: 'Solar', value: 'solar' },
  { label: 'CCTV', value: 'cctv' },
  { label: 'EV', value: 'ev' },
  { label: 'Drones', value: 'drones' },
]
const projects = [
  { title: '5kW Rooftop Solar', location: 'Chennai, TN', category: 'solar', icon: 'mdi-solar-panel', bg: '#111827', description: '5kW on-grid rooftop solar. Estimated savings ₹8,000/month.' },
  { title: 'AI CCTV System', location: 'Coimbatore, TN', category: 'cctv', icon: 'mdi-cctv', bg: '#1F2937', description: '32-camera AI surveillance with facial recognition. 24/7 monitoring.' },
  { title: '10kW Farm Solar', location: 'Madurai, TN', category: 'solar', icon: 'mdi-solar-panel', bg: '#374151', description: '10kW off-grid solar for agricultural farm. Powering irrigation.' },
  { title: 'EV Charging Station', location: 'Bangalore, KA', category: 'ev', icon: 'mdi-ev-station', bg: '#111827', description: 'Multi-unit EV charging station for residential complex.' },
  { title: 'Drone Crop Spraying', location: 'Thanjavur, TN', category: 'drones', icon: 'mdi-quadcopter', bg: '#1F2937', description: '8-wing drone covering 50 acres. 80% reduction in pesticide use.' },
  { title: 'Solar + CCTV Combo', location: 'Salem, TN', category: 'solar', icon: 'mdi-home-lightning-bolt', bg: '#374151', description: 'Combined 3kW solar + 8-camera CCTV for residential villa.' },
]
const filteredProjects = computed(() => activeFilter.value === 'all' ? projects : projects.filter(p => p.category === activeFilter.value))
const selected = computed(() => filteredProjects.value[selectedIndex.value])
const openLightbox = (i) => { selectedIndex.value = i; lightbox.value = true }
</script>

<style scoped>
.gallery { padding: 100px 0; background: #F9FAFB; }
.overline { font-size: 0.72rem; font-weight: 600; letter-spacing: 2.5px; text-transform: uppercase; color: #D4A843; margin-bottom: 0.75rem; }
.filter-btn {
  font-family: 'Inter', sans-serif; font-size: 0.8rem; font-weight: 500;
  padding: 6px 18px; border-radius: 4px; border: 1px solid #E5E7EB;
  background: #FFF; color: #6B7280; cursor: pointer; transition: all 0.2s;
}
.filter-btn.active { background: #111827; color: #FFF; border-color: #111827; }
.filter-btn:hover:not(.active) { border-color: #D4A843; }
.gallery-item { position: relative; border-radius: 4px; overflow: hidden; cursor: pointer; aspect-ratio: 4/3; }
.gallery-bg { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; transition: transform 0.4s ease; }
.gallery-hover {
  position: absolute; inset: 0; background: rgba(17,24,39,0.75);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  opacity: 0; transition: opacity 0.3s;
}
.gallery-item:hover .gallery-hover { opacity: 1; }
.gallery-item:hover .gallery-bg { transform: scale(1.05); }
.gallery-hover h4 { font-family: 'Inter', sans-serif; font-weight: 600; color: #FFF; font-size: 0.95rem; }
.gallery-hover p { font-size: 0.78rem; color: rgba(255,255,255,0.5); margin-top: 4px; }
.lb-img { height: 260px; display: flex; align-items: center; justify-content: center; position: relative; }
</style>
