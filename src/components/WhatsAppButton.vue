<template>
  <a
    href="https://wa.me/919361266030?text=Hi%2C%20I%27m%20interested%20in%20your%20services"
    target="_blank"
    rel="noopener"
    class="wa-btn"
  >
    <svg viewBox="0 0 32 32" width="26" height="26" fill="white">
      <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.914 15.914 0 0 0 16.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.32 22.616c-.39 1.1-1.932 2.014-3.17 2.28-.846.18-1.95.324-5.67-1.218-4.762-1.972-7.826-6.81-8.064-7.126-.23-.316-1.932-2.574-1.932-4.908s1.224-3.482 1.658-3.96c.434-.478.948-.598 1.264-.598.316 0 .632.002.908.016.292.016.684-.11 1.07.816.39.948 1.328 3.244 1.446 3.48.118.236.196.512.04.828-.158.316-.236.512-.472.79-.236.276-.496.618-.71.828-.236.236-.482.492-.206.964.276.472 1.226 2.024 2.634 3.278 1.81 1.612 3.336 2.112 3.808 2.348.472.236.748.196 1.024-.118.276-.316 1.184-1.382 1.502-1.858.316-.478.632-.394 1.066-.236.434.158 2.728 1.286 3.198 1.52.472.236.786.354.904.55.118.196.118 1.128-.272 2.228z"/>
    </svg>
  </a>
</template>

<style scoped>
.wa-btn {
  position: fixed; bottom: 24px; right: 24px; z-index: 9999;
  width: 52px; height: 52px; border-radius: 4px;
  background: #111827; display: flex; align-items: center; justify-content: center;
  box-shadow: 0 4px 16px rgba(0,0,0,0.2); transition: background 0.2s;
}
.wa-btn:hover { background: #D4A843; }
@media (max-width: 600px) { .wa-btn { bottom: 16px; right: 16px; width: 46px; height: 46px; } }
</style>
