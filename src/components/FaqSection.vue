<template>
  <section class="faq" id="faq">
    <v-container>
      <div class="text-center mb-12" data-aos="fade-up">
        <p class="overline">FAQ</p>
        <h2 class="section-title">Frequently Asked Questions</h2>
        <p class="section-subtitle">
          Find answers to common questions about our services.
        </p>
      </div>

      <div class="faq-list mx-auto" style="max-width:720px">
        <v-expansion-panels variant="accordion">
          <v-expansion-panel
            v-for="(q, idx) in faqs"
            :key="idx"
            class="faq-panel"
            data-aos="fade-up"
            :data-aos-delay="idx * 60"
          >
            <v-expansion-panel-title class="faq-q">
              {{ q.question }}
            </v-expansion-panel-title>
            <v-expansion-panel-text class="faq-a">
              {{ q.answer }}
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>

        <div class="text-center mt-10" data-aos="fade-up">
          <p style="font-size:0.88rem;color:#6B7280;margin-bottom:16px">Can't find what you're looking for?</p>
          <v-btn
            size="large"
            class="text-none font-weight-bold"
            style="background:#111827;color:#FFF"
            href="https://wa.me/919361266030?text=Hi%2C%20I%20have%20a%20question"
            target="_blank"
          >
            <v-icon start size="18">mdi-whatsapp</v-icon>
            Ask Us on WhatsApp
          </v-btn>
        </div>
      </div>
    </v-container>
  </section>
</template>

<script setup>
const faqs = [
  { question: 'How long does a solar installation take?', answer: 'A typical residential solar installation (3-5 kW) takes 2-3 days. Larger commercial installations may take 5-7 days. We handle design, permits, installation, and net metering.' },
  { question: 'What warranty do you provide on solar panels?', answer: 'We provide a 25-year performance warranty on solar panels and a 5-year warranty on inverters. Our installation workmanship is covered for 10 years with free maintenance for the first year.' },
  { question: 'Are there government subsidies available for solar?', answer: 'Yes. Under the PM Surya Ghar scheme, you can get up to 40% subsidy on installations up to 3 kW, and 20% on 3-10 kW systems. We assist with the complete subsidy application.' },
  { question: 'Which cities and areas do you serve?', answer: 'We operate across 8+ cities in Tamil Nadu including Chennai, Coimbatore, Madurai, Salem, Trichy, Thanjavur, Erode, and Tirunelveli. We also serve select areas in Karnataka and Kerala.' },
  { question: 'How does CCTV installation work?', answer: 'We conduct a free site survey to assess your needs, recommend the best camera setup, and complete installation in 1-2 days with remote access setup for mobile viewing.' },
  { question: 'Do you provide EMI or financing options?', answer: 'Yes, we offer flexible EMI options starting from ₹999/month through our banking partners. No-cost EMI is available on select products and installations.' },
]
</script>

<style scoped>
.faq { padding: 100px 0; background: #F9FAFB; }
.overline { font-size: 0.72rem; font-weight: 600; letter-spacing: 2.5px; text-transform: uppercase; color: #D4A843; margin-bottom: 0.75rem; }
.faq-panel {
  border: 1px solid #E5E7EB !important;
  background: #FFF !important;
  margin-bottom: 8px !important;
  border-radius: 4px !important;
}
.faq-q {
  font-family: 'Inter', sans-serif !important;
  font-weight: 500 !important;
  font-size: 0.92rem !important;
  color: #111827 !important;
  padding: 18px 24px !important;
}
.faq-a {
  font-size: 0.88rem;
  color: #6B7280;
  line-height: 1.8;
}
</style>
