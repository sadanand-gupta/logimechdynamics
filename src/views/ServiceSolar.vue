<template>
  <div>
    <!-- Hero Banner -->
    <section class="service-hero">
      <div class="service-hero-bg" style="background: linear-gradient(135deg, #FF6F00 0%, #FFA000 50%, #FFB300 100%);"></div>
      <v-container class="position-relative" style="z-index:2">
        <v-row align="center" class="min-h-hero">
          <v-col cols="12" lg="7" class="text-center text-lg-left">
            <v-chip color="white" variant="outlined" class="mb-4">
              <v-icon start size="16">mdi-solar-panel</v-icon>
              Solar Power Solutions
            </v-chip>
            <h1 class="text-white mb-4" style="font-family:'Poppins',sans-serif;font-size:3rem;font-weight:800;line-height:1.15;">
              Save Energy,<br>
              <span style="color:#1A1A2E;">Reduce Your Bills</span>
            </h1>
            <p class="text-white mb-6" style="opacity:0.9;font-size:1.1rem;max-width:520px;line-height:1.8;">
              Tailored solar installations for maximum efficiency and ROI. From rooftop residential systems to large-scale farm installations with complete warranty coverage and government subsidy assistance.
            </p>
            <div class="d-flex flex-wrap ga-3 justify-center justify-lg-start">
              <v-btn color="white" size="x-large" class="text-none font-weight-bold text-orange-darken-3" href="https://wa.me/919361266030?text=Hi%2C%20I%20want%20a%20solar%20quote" target="_blank">
                <v-icon start>mdi-whatsapp</v-icon>
                Get Solar Quote
              </v-btn>
              <v-btn variant="outlined" color="white" size="x-large" class="text-none font-weight-bold" href="tel:+919361266030">
                <v-icon start>mdi-phone</v-icon>
                Call Expert
              </v-btn>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Solar Systems -->
    <section class="py-16">
      <v-container>
        <div class="text-center mb-10" data-aos="fade-up">
          <h2 class="section-title">Our Solar Systems</h2>
          <p class="section-subtitle">Choose the right solar solution for your needs</p>
        </div>

        <v-row>
          <v-col v-for="(system, idx) in solarSystems" :key="system.title" cols="12" sm="6" lg="3" data-aos="fade-up" :data-aos-delay="idx * 100">
            <v-card class="h-100 pa-6 text-center hover-lift" rounded="xl" elevation="0" style="border:1px solid #eee;">
              <v-avatar :color="system.color" size="64" variant="tonal" class="mb-4">
                <v-icon size="32">{{ system.icon }}</v-icon>
              </v-avatar>
              <h3 class="text-h6 font-weight-bold mb-2">{{ system.title }}</h3>
              <p class="text-grey-darken-1 text-body-2 mb-4" style="line-height:1.7">{{ system.description }}</p>
              <v-chip size="small" :color="system.color" variant="tonal">{{ system.tag }}</v-chip>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Benefits -->
    <section class="py-16" style="background:#f8f9fa;">
      <v-container>
        <div class="text-center mb-10" data-aos="fade-up">
          <h2 class="section-title">Why Go Solar?</h2>
          <p class="section-subtitle">Solar energy is the smartest investment for your home and business</p>
        </div>

        <v-row>
          <v-col v-for="(benefit, idx) in benefits" :key="benefit.title" cols="12" sm="6" md="4" data-aos="fade-up" :data-aos-delay="idx * 80">
            <div class="d-flex ga-4 mb-6">
              <v-avatar color="orange" size="48" variant="tonal">
                <v-icon>{{ benefit.icon }}</v-icon>
              </v-avatar>
              <div>
                <h4 class="font-weight-bold mb-1">{{ benefit.title }}</h4>
                <p class="text-grey-darken-1 text-body-2" style="line-height:1.7">{{ benefit.text }}</p>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Pricing Ranges -->
    <section class="py-16">
      <v-container>
        <div class="text-center mb-10" data-aos="fade-up">
          <h2 class="section-title">Pricing Guide</h2>
          <p class="section-subtitle">Transparent pricing with government subsidy benefits</p>
        </div>

        <v-row justify="center">
          <v-col v-for="(plan, idx) in pricing" :key="plan.title" cols="12" sm="6" lg="3" data-aos="fade-up" :data-aos-delay="idx * 100">
            <v-card :class="['h-100 pa-6 text-center hover-lift', plan.popular ? 'popular-plan' : '']" rounded="xl" :elevation="plan.popular ? 8 : 0" :style="plan.popular ? '' : 'border:1px solid #eee'">
              <v-chip v-if="plan.popular" color="secondary" size="small" class="mb-3">Most Popular</v-chip>
              <h3 class="text-h6 font-weight-bold">{{ plan.title }}</h3>
              <div class="text-h4 font-weight-bold my-3" style="color:#FF6F00;">{{ plan.price }}</div>
              <p class="text-grey text-body-2 mb-4">{{ plan.description }}</p>
              <v-divider class="mb-4" />
              <div class="text-left">
                <div v-for="feature in plan.features" :key="feature" class="d-flex align-center ga-2 mb-2">
                  <v-icon size="16" color="green">mdi-check-circle</v-icon>
                  <span class="text-body-2">{{ feature }}</span>
                </div>
              </div>
              <v-btn :color="plan.popular ? 'secondary' : 'primary'" variant="flat" block class="text-none font-weight-bold mt-4" href="https://wa.me/919361266030" target="_blank">
                Get Quote
              </v-btn>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- CTA -->
    <section class="py-12" style="background:linear-gradient(135deg, #FF6F00, #FFA000);">
      <v-container class="text-center">
        <h2 class="text-white mb-3" style="font-family:'Poppins',sans-serif;font-size:2rem;font-weight:800;">Start Saving with Solar Today</h2>
        <p class="text-white mb-6" style="opacity:0.9;max-width:500px;margin:0 auto;">Book a FREE site survey. Our expert will assess your rooftop and provide a customized quote.</p>
        <v-btn color="white" size="x-large" class="text-none font-weight-bold text-orange-darken-3" href="https://wa.me/919361266030?text=Hi%2C%20I%20want%20a%20FREE%20solar%20site%20survey" target="_blank">
          <v-icon start>mdi-calendar-check</v-icon>
          Book FREE Survey
        </v-btn>
      </v-container>
    </section>
  </div>
</template>

<script setup>
const solarSystems = [
  { icon: 'mdi-transmission-tower', title: 'On-Grid System', description: 'Connected to the electricity grid. Reduce your bills and sell excess power back. Best for homes with consistent grid supply.', tag: 'Save on Bills', color: 'orange' },
  { icon: 'mdi-battery-charging-high', title: 'Off-Grid System', description: 'Complete independence from the grid with battery backup. Ideal for remote areas, farms, and locations with frequent power cuts.', tag: 'Energy Freedom', color: 'green' },
  { icon: 'mdi-solar-panel-large', title: 'Hybrid System', description: 'Best of both worlds — grid connection plus battery backup. Maximum savings with power security during outages.', tag: 'Best of Both', color: 'blue' },
  { icon: 'mdi-sprout', title: 'Farm Solar', description: 'Large-scale solar for agricultural use. Power irrigation pumps, farm equipment, and cold storage with clean energy.', tag: 'Agriculture', color: 'teal' },
]

const benefits = [
  { icon: 'mdi-cash-minus', title: 'Reduce Bills by 90%', text: 'Slash your electricity bill from ₹4,500 to under ₹500/month.' },
  { icon: 'mdi-cash-plus', title: 'Government Subsidy', text: 'Get up to 40% subsidy under PM Surya Ghar scheme.' },
  { icon: 'mdi-leaf', title: 'Go Green', text: 'Reduce carbon footprint. 1 kW solar prevents 1.5 tons CO₂/year.' },
  { icon: 'mdi-home-plus', title: 'Increase Property Value', text: 'Solar-equipped homes sell for 4-6% more than non-solar homes.' },
  { icon: 'mdi-shield-check', title: '25-Year Warranty', text: 'Premium panels backed by 25-year performance warranty.' },
  { icon: 'mdi-chart-line', title: '5-Year ROI', text: 'Your investment pays for itself in 3-5 years, then generates free power.' },
]

const pricing = [
  { title: '1 kW', price: '₹45,000', description: 'Small homes & offices', features: ['4 panels', '~4 units/day', '10-year inverter warranty', 'Free installation', 'Net metering support'], popular: false },
  { title: '3 kW', price: '₹1,35,000', description: 'Medium homes', features: ['12 panels', '~12 units/day', '25-year panel warranty', 'Free 1-year maintenance', 'Subsidy assistance', 'Mobile monitoring'], popular: true },
  { title: '5 kW', price: '₹2,25,000', description: 'Large homes & shops', features: ['20 panels', '~20 units/day', '25-year panel warranty', 'Free 1-year maintenance', 'Subsidy assistance', 'Priority support'], popular: false },
  { title: '10 kW+', price: 'Custom', description: 'Commercial & farms', features: ['Custom design', '~40+ units/day', 'Project management', 'Dedicated support', 'EMI available', 'Bulk discount'], popular: false },
]
</script>

<style scoped>
.service-hero {
  position: relative;
  overflow: hidden;
}
.service-hero-bg {
  position: absolute;
  inset: 0;
}
.min-h-hero {
  min-height: 60vh;
  padding-top: 120px;
  padding-bottom: 60px;
}
.popular-plan {
  border: 2px solid #FF6F00 !important;
  position: relative;
}
</style>
