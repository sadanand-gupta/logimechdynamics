<template>
  <section class="stats">
    <v-container>
      <v-row>
        <v-col
          v-for="(s, idx) in stats"
          :key="s.label"
          cols="6" sm="3"
          data-aos="fade-up"
          :data-aos-delay="idx * 80"
        >
          <div class="stat text-center">
            <div class="stat-num">{{ animatedValues[idx] }}{{ s.suffix }}</div>
            <div class="stat-lbl">{{ s.label }}</div>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const stats = [
  { value: 500, suffix: '+', label: 'Installations' },
  { value: 8, suffix: '+', label: 'Cities Served' },
  { value: 1000, suffix: '+', label: 'Happy Clients' },
  { value: 4.9, suffix: '/5', label: 'Google Rating' },
]
const animatedValues = ref(stats.map(() => 0))
const animateCounters = () => {
  stats.forEach((s, i) => {
    const t = s.value; const d = t % 1 !== 0; const steps = 50; const inc = t / steps; let c = 0
    const iv = setInterval(() => {
      c += inc; if (c >= t) { c = t; clearInterval(iv) }
      animatedValues.value[i] = d ? c.toFixed(1) : Math.floor(c)
    }, 30)
  })
}
onMounted(() => {
  const ob = new IntersectionObserver(e => { if (e[0].isIntersecting) { animateCounters(); ob.disconnect() } }, { threshold: 0.3 })
  const el = document.querySelector('.stats'); if (el) ob.observe(el)
})
</script>

<style scoped>
.stats {
  padding: 72px 0;
  background: #F9FAFB;
  border-top: 1px solid #E5E7EB;
  border-bottom: 1px solid #E5E7EB;
}
.stat { padding: 16px; }
.stat-num {
  font-family: 'Playfair Display', serif;
  font-size: 2.6rem;
  font-weight: 700;
  color: #111827;
  line-height: 1;
}
.stat-lbl {
  font-size: 0.8rem; color: #6B7280;
  margin-top: 6px; font-weight: 500; letter-spacing: 0.5px;
}
@media (max-width: 600px) { .stat-num { font-size: 1.8rem; } .stats { padding: 48px 0; } }
</style>
