<template>
  <!-- The site footer: "Say hello." beside a typed contact label. Shown on every
       page but /play, and hidden inside the home page's project panel
       (?embed=1), like the header. A div, not <footer>: styles.css still
       styles bare footer elements for the old footer. -->
  <div v-if="!isEmbed" class="site-footer" role="contentinfo">
    <div class="site-footer-hello">
      <p class="site-footer-kicker">Contact</p>
      <p class="site-footer-title">
        <a href="mailto:CAROL.YU@NYU.EDU">Say hello.</a>
      </p>
      <p class="site-footer-note">Always up for a coffee, a jam session or a new project.</p>
    </div>
    <PaperLabel
      class="site-footer-label"
      name="Find me"
      note="usually in a café somewhere in new york"
      :rows="rows"
    />
  </div>
</template>

<script setup>
const isEmbed = useRoute().query.embed === '1';

const rows = [
  { label: 'email', value: 'carol.yu@nyu.edu', href: 'mailto:CAROL.YU@NYU.EDU' },
  { label: 'linkedin', value: 'in/carolyuhf', href: 'https://www.linkedin.com/in/carolyuhf/' },
  { label: 'instagram', value: '@carolyuhf', href: 'https://www.instagram.com/carolyuhf/' },
  { label: 'github', value: 'carolyu2006', href: 'https://github.com/carolyu2006' }
];
</script>

<style scoped>
.site-footer {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(280px, 400px);
  gap: clamp(32px, 6vw, 96px);
  align-items: end;
  box-sizing: border-box;
  max-width: 1280px;
  margin: 0 auto;
  padding: clamp(64px, 10vh, 120px) var(--margin-x, 30px) clamp(72px, 12vh, 140px);
  border-top: 1px solid var(--color-line, #e1e1de);
  background: var(--color-background, #fff);
  color: var(--color-foreground, #333);
}

.site-footer p {
  margin: 0;
  color: var(--color-foreground, #333);
}

.site-footer-kicker {
  margin: 0 0 14px;
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-gray, #6f6f6f) !important;
}

.site-footer-title {
  font-family: var(--font-display);
  font-size: clamp(64px, 9vw, 160px);
  font-weight: 700;
  line-height: 0.86;
  text-transform: uppercase;
  white-space: nowrap;
}

.site-footer-title a {
  font: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  color: inherit;
  text-decoration: none;
  background: linear-gradient(var(--color-primary-light, #ece7df), var(--color-primary-light, #ece7df)) left bottom / 100% 0.12em no-repeat;
  transition: background-size 0.35s ease;
}

.site-footer-title a:hover {
  background-size: 100% 100%;
}

.site-footer-note {
  margin-top: 20px !important;
  font-family: var(--font-mono);
  font-size: 15px;
  color: var(--color-gray, #6f6f6f) !important;
}

.site-footer-label {
  rotate: -1.5deg;
  box-shadow: 0 1px 2px rgba(51, 51, 51, 0.08), 0 10px 26px rgba(51, 51, 51, 0.1);
}

@media (max-width: 860px) {
  .site-footer {
    grid-template-columns: 1fr;
    align-items: start;
  }

  .site-footer-label {
    max-width: 400px;
  }
}
</style>
