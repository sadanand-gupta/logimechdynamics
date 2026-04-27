<template>
  <section class="testimonials">
    <v-container>
      <div class="text-center mb-12" data-aos="fade-up">
        <p class="overline">Testimonials</p>
        <h2 class="section-title">What Our Clients Say</h2>
        <p class="section-subtitle">
          Real reviews from verified customers across Tamil Nadu and beyond.
        </p>
      </div>

      <v-row>
        <v-col
          v-for="(r, idx) in reviews"
          :key="r.name"
          cols="12" md="4"
          data-aos="fade-up"
          :data-aos-delay="idx * 80"
        >
          <div class="review-card">
            <div class="stars">
              <v-icon v-for="s in 5" :key="s" size="15" :color="s <= r.rating ? '#D4A843' : '#E5E7EB'">mdi-star</v-icon>
            </div>
            <p class="review-text">"{{ r.text }}"</p>
            <div class="review-author">
              <div class="avatar">{{ r.initials }}</div>
              <div>
                <div class="author-name">{{ r.name }}</div>
                <div class="author-meta">{{ r.location }} &middot; {{ r.service }}</div>
              </div>
            </div>
          </div>
        </v-col>
      </v-row>

      <div class="text-center mt-10" data-aos="fade-up" data-aos-delay="300">
        <div class="rating-bar">
          <div class="d-flex ga-1 align-center justify-center">
            <v-icon v-for="s in 5" :key="s" size="16" color="#D4A843">mdi-star</v-icon>
            <span class="rating-num">4.9/5</span>
            <span class="rating-txt">based on 50+ Google reviews</span>
          </div>
        </div>
      </div>
    </v-container>
  </section>
</template>

<script setup>
const reviews = [
  { name: 'Rajesh Kumar', initials: 'RK', location: 'Chennai', service: 'Solar', rating: 5, text: 'Excellent solar installation! The 5kW system was installed professionally. My electricity bill dropped from ₹4,500 to ₹800/month. Highly recommend.' },
  { name: 'Priya Shankar', initials: 'PS', location: 'Coimbatore', service: 'CCTV', rating: 5, text: 'Installed 16 AI cameras for our office. The facial recognition is incredible and night vision is crystal clear. Support team responds within hours.' },
  { name: 'Mohammed Irfan', initials: 'MI', location: 'Madurai', service: 'EV Solutions', rating: 5, text: 'Bought 3 EV garbage collection vehicles for our municipality. Zero emissions and very low maintenance. Full training and ongoing support provided.' },
]
</script>

<style scoped>
.testimonials { padding: 100px 0; background: #FFF; }
.overline { font-size: 0.72rem; font-weight: 600; letter-spacing: 2.5px; text-transform: uppercase; color: #D4A843; margin-bottom: 0.75rem; }
.review-card {
  padding: 32px 28px; border: 1px solid #E5E7EB; border-radius: 4px;
  height: 100%; transition: border-color 0.3s;
}
.review-card:hover { border-color: #D4A843; }
.stars { display: flex; gap: 2px; margin-bottom: 16px; }
.review-text { font-size: 0.9rem; color: #374151; line-height: 1.8; margin-bottom: 24px; }
.review-author { display: flex; align-items: center; gap: 12px; }
.avatar {
  width: 40px; height: 40px; border-radius: 4px; background: #111827;
  color: #D4A843; font-weight: 700; font-size: 0.8rem;
  display: flex; align-items: center; justify-content: center;
}
.author-name { font-weight: 600; font-size: 0.88rem; color: #111827; }
.author-meta { font-size: 0.75rem; color: #6B7280; }
.rating-bar { display: inline-flex; padding: 12px 28px; border: 1px solid #E5E7EB; border-radius: 4px; background: #F9FAFB; }
.rating-num { font-weight: 700; font-size: 0.88rem; color: #111827; margin-left: 8px; }
.rating-txt { font-size: 0.8rem; color: #6B7280; margin-left: 8px; }
</style>
