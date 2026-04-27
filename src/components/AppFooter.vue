<template>
  <footer class="footer">
    <v-container>
      <v-row>
        <v-col cols="12" md="4" class="mb-6 mb-md-0">
          <div class="d-flex align-center ga-3 mb-4">
            <div class="logo-mark"><span>LM</span></div>
            <div>
              <div class="f-logo">LOGI MECH</div>
              <div class="f-logo-sub">DYNAMICS</div>
            </div>
          </div>
          <p class="f-desc">
            Premier Solar, CCTV, EV &amp; Drone service experts. ISO certified installation with lifetime support.
          </p>
        </v-col>

        <v-col cols="6" sm="3" md="2">
          <h4 class="f-heading">Services</h4>
          <router-link v-for="l in serviceLinks" :key="l.title" :to="l.to" class="f-link">{{ l.title }}</router-link>
        </v-col>

        <v-col cols="6" sm="3" md="2">
          <h4 class="f-heading">Company</h4>
          <router-link v-for="l in companyLinks" :key="l.title" :to="l.to" class="f-link">{{ l.title }}</router-link>
        </v-col>

        <v-col cols="12" sm="6" md="4">
          <h4 class="f-heading">Get in Touch</h4>
          <a href="tel:+919361266030" class="f-link d-flex align-center ga-2"><v-icon size="14" color="#D4A843">mdi-phone</v-icon>+91 93612 66030</a>
          <a href="mailto:info@logimechdynamics.com" class="f-link d-flex align-center ga-2"><v-icon size="14" color="#D4A843">mdi-email</v-icon>info@logimechdynamics.com</a>
          <span class="f-link d-flex align-center ga-2"><v-icon size="14" color="#D4A843">mdi-map-marker</v-icon>Tamil Nadu, India</span>
        </v-col>
      </v-row>

      <div class="f-bottom">
        <span>&copy; {{ currentYear }} Logi Mech Dynamics. All rights reserved.</span>
        <div class="d-flex ga-3">
          <router-link to="/" class="f-bottom-link">Terms</router-link>
          <router-link to="/" class="f-bottom-link">Privacy</router-link>
        </div>
      </div>
    </v-container>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()
const serviceLinks = [
  { title: 'Solar Power', to: '/services/solar' },
  { title: 'EV Solutions', to: '/services/ev' },
  { title: 'CCTV Security', to: '/services/cctv' },
  { title: 'Drone Services', to: '/services/drones' },
]
const companyLinks = [
  { title: 'About Us', to: '/about' },
  { title: 'Contact', to: '/contact' },
  { title: 'Gallery', to: '/#gallery' },
  { title: 'FAQ', to: '/#faq' },
]
</script>

<style scoped>
.footer { background: #111827; padding: 64px 0 0; }
.logo-mark {
  width: 36px; height: 36px; border-radius: 4px; border: 1px solid rgba(212,168,67,0.3);
  display: flex; align-items: center; justify-content: center;
}
.logo-mark span { font-family: 'Playfair Display', serif; font-weight: 700; font-size: 0.8rem; color: #D4A843; }
.f-logo { font-family: 'Inter', sans-serif; font-weight: 700; font-size: 0.85rem; letter-spacing: 2px; color: #FFF; line-height: 1.1; }
.f-logo-sub { font-size: 0.58rem; letter-spacing: 3.5px; color: #6B7280; }
.f-desc { font-size: 0.85rem; color: #6B7280; line-height: 1.8; max-width: 280px; }
.f-heading {
  font-family: 'Inter', sans-serif; font-weight: 600; font-size: 0.82rem;
  color: #FFF; margin-bottom: 16px; letter-spacing: 0.5px;
}
.f-link {
  display: block; font-size: 0.85rem; color: #6B7280; text-decoration: none;
  margin-bottom: 10px; transition: color 0.2s;
}
.f-link:hover { color: #D4A843; }
.f-bottom {
  display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;
  padding: 24px 0; margin-top: 48px; border-top: 1px solid rgba(255,255,255,0.06);
  font-size: 0.8rem; color: #6B7280;
}
.f-bottom-link { color: #6B7280; text-decoration: none; font-size: 0.8rem; }
.f-bottom-link:hover { color: #D4A843; }
</style>
