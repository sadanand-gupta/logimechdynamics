<template>
  <div>
    <v-app-bar
      :elevation="0"
      :color="scrolled ? 'white' : 'transparent'"
      :class="['main-nav', { scrolled }]"
      height="72"
      flat
    >
      <v-container class="d-flex align-center">
        <router-link to="/" class="d-flex align-center text-decoration-none ga-3">
          <div class="logo-mark">
            <span>LM</span>
          </div>
          <div class="d-none d-sm-block">
            <div :class="['logo-text', scrolled ? '' : 'light']">LOGI MECH</div>
            <div :class="['logo-sub', scrolled ? '' : 'light']">DYNAMICS</div>
          </div>
        </router-link>

        <v-spacer />

        <nav class="d-none d-lg-flex align-center ga-1">
          <v-btn
            v-for="item in navItems"
            :key="item.title"
            :to="item.to"
            variant="text"
            :color="scrolled ? 'primary' : 'white'"
            class="text-none font-weight-medium"
            size="small"
          >
            {{ item.title }}
          </v-btn>
          <v-btn
            color="#D4A843"
            variant="flat"
            class="ml-4 text-none font-weight-bold"
            style="color:#111827"
            size="small"
            href="https://wa.me/919361266030?text=Hi%2C%20I%20want%20to%20book%20a%20free%20site%20survey"
            target="_blank"
          >
            Book Free Survey
          </v-btn>
        </nav>

        <v-btn
          icon
          variant="text"
          :color="scrolled ? 'primary' : 'white'"
          class="d-lg-none"
          @click="drawer = !drawer"
        >
          <v-icon size="24">mdi-menu</v-icon>
        </v-btn>
      </v-container>
    </v-app-bar>

    <v-navigation-drawer v-model="drawer" location="right" temporary width="280">
      <div class="pa-5">
        <div class="d-flex align-center justify-space-between mb-6">
          <div class="d-flex align-center ga-3">
            <div class="logo-mark sm"><span>LM</span></div>
            <div>
              <div class="logo-text" style="font-size:0.8rem">LOGI MECH</div>
              <div class="logo-sub" style="font-size:0.55rem">DYNAMICS</div>
            </div>
          </div>
          <v-btn icon variant="text" size="small" @click="drawer = false">
            <v-icon size="20">mdi-close</v-icon>
          </v-btn>
        </div>
        <v-list nav density="compact" class="mx-n2">
          <v-list-item
            v-for="item in navItems"
            :key="item.title"
            :to="item.to"
            @click="drawer = false"
            class="mb-1"
          >
            <v-list-item-title class="font-weight-medium text-body-2">{{ item.title }}</v-list-item-title>
          </v-list-item>
        </v-list>
        <v-divider class="my-4" />
        <v-btn
          color="#D4A843"
          variant="flat"
          block
          class="text-none font-weight-bold"
          style="color:#111827"
          href="https://wa.me/919361266030?text=Hi%2C%20I%20want%20to%20book%20a%20free%20site%20survey"
          target="_blank"
        >
          Book Free Survey
        </v-btn>
      </div>
    </v-navigation-drawer>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
const drawer = ref(false)
const scrolled = ref(false)
const navItems = [
  { title: 'Home', to: '/' },
  { title: 'Solar', to: '/services/solar' },
  { title: 'EV Solutions', to: '/services/ev' },
  { title: 'CCTV', to: '/services/cctv' },
  { title: 'Drones', to: '/services/drones' },
  { title: 'About', to: '/about' },
  { title: 'Contact', to: '/contact' },
]
const handleScroll = () => { scrolled.value = window.scrollY > 50 }
onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style scoped>
.main-nav {
  z-index: 1000 !important;
  transition: all 0.4s ease !important;
}
.main-nav.scrolled {
  border-bottom: 1px solid #E5E7EB !important;
}
.logo-mark {
  width: 36px; height: 36px; background: #111827; border-radius: 4px;
  display: flex; align-items: center; justify-content: center;
}
.main-nav:not(.scrolled) .logo-mark { background: transparent; border: 1px solid rgba(212,168,67,0.4); }
.logo-mark.sm { width: 32px; height: 32px; }
.logo-mark span { font-family: 'Playfair Display', serif; font-weight: 700; font-size: 0.8rem; color: #D4A843; }
.logo-text {
  font-family: 'Inter', sans-serif; font-weight: 700; font-size: 0.85rem;
  letter-spacing: 2.5px; color: #111827; line-height: 1.1;
}
.logo-text.light { color: #FFF; }
.logo-sub { font-family: 'Inter', sans-serif; font-weight: 400; font-size: 0.58rem; letter-spacing: 3.5px; color: #6B7280; }
.logo-sub.light { color: rgba(255,255,255,0.5); }
</style>
