<template>
  <section class="about" id="about">
    <v-container>
      <v-row align="center">
        <v-col cols="12" lg="6" data-aos="fade-up">
          <div class="about-visual text-center">
            <div class="about-card">
              <v-icon size="64" color="#D4A843" style="opacity:0.2">mdi-solar-panel</v-icon>
              <div class="about-badge animate-float">
                <div class="badge-num">5+</div>
                <div class="badge-lbl">Years<br>Experience</div>
              </div>
            </div>
          </div>
        </v-col>

        <v-col cols="12" lg="6" data-aos="fade-up" data-aos-delay="100">
          <div class="about-content">
            <p class="overline">About Us</p>
            <h2 class="section-title text-left">
              Your Trusted Partner in Smart Technology
            </h2>
            <p class="body-text">
              Logi Mech Dynamics is a premier technology solutions provider specializing in Solar Power, CCTV Surveillance, Electric Vehicles, and Drone Technology. As an ISO certified company, we deliver solutions backed by certified installation and lifetime support.
            </p>
            <p class="body-text">
              Our mission is simple — power your future while protecting your present. From residential rooftops to large-scale farm installations, from AI-powered surveillance to agricultural drones, we bring innovation to every project.
            </p>

            <div class="features">
              <div v-for="f in features" :key="f" class="feature">
                <v-icon size="16" color="#D4A843">mdi-check</v-icon>
                <span>{{ f }}</span>
              </div>
            </div>

            <div class="d-flex flex-wrap ga-3 mt-8">
              <v-btn size="large" class="text-none font-weight-bold" style="background:#111827;color:#FFF" to="/about">
                Learn More
                <v-icon end size="16">mdi-arrow-right</v-icon>
              </v-btn>
              <v-btn variant="outlined" color="#111827" size="large" class="text-none font-weight-medium" href="tel:+919361266030">
                <v-icon start size="16">mdi-phone</v-icon>
                Call Us
              </v-btn>
            </div>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
const features = [
  'ISO Certified Company',
  'Licensed & Trained Installation Experts',
  'Comprehensive Warranty & Lifetime Support',
  'Cutting-Edge Technology & Innovation',
]
</script>

<style scoped>
.about { padding: 100px 0; background: #FFF; }
.overline {
  font-size: 0.72rem; font-weight: 600; letter-spacing: 2.5px;
  text-transform: uppercase; color: #D4A843; margin-bottom: 0.75rem;
}
.body-text { font-size: 0.92rem; color: #6B7280; line-height: 1.85; margin-bottom: 1rem; }
.features { display: flex; flex-direction: column; gap: 12px; margin-top: 24px; }
.feature {
  display: flex; align-items: center; gap: 10px;
  font-size: 0.88rem; font-weight: 500; color: #374151;
}
.about-visual { position: relative; padding: 24px; }
.about-card {
  width: 100%; aspect-ratio: 4/3;
  background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 4px;
  display: flex; align-items: center; justify-content: center; position: relative;
}
.about-badge {
  position: absolute; top: -16px; right: -16px;
  width: 80px; height: 80px; border-radius: 4px;
  background: #111827; display: flex; flex-direction: column;
  align-items: center; justify-content: center;
}
.badge-num { font-family: 'Playfair Display', serif; font-size: 1.6rem; font-weight: 700; color: #D4A843; line-height: 1; }
.badge-lbl { font-size: 0.6rem; color: rgba(255,255,255,0.5); text-align: center; text-transform: uppercase; letter-spacing: 1px; margin-top: 2px; }
@media (max-width: 960px) { .about-visual { max-width: 360px; margin: 0 auto 2rem; } }
</style>
