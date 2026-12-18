<template>
  <AppHeader />
  <main class="research-page">
    <div class="research-inner">
      <h1 class="research-title">Research</h1>
      <section class="research-list" aria-labelledby="research-topics">
        <h2 id="research-topics" class="research-label">Featured topics</h2>
        <article v-for="item in items" :key="item.title" class="research-item">
          <div class="research-cover" :class="`research-cover--${item.cover}`" aria-hidden="true">
            <span v-if="item.cover === 'darpa'" class="research-cover-word">DARPA</span>
            <div v-else class="research-focus">
              <span v-for="ring in 4" :key="ring"></span>
            </div>
          </div>
          <div class="research-copy">
            <h3>{{ item.title }}</h3>
            <p class="research-label">[ {{ item.status }} ]</p>
            <p class="research-description">{{ item.description }}</p>
            <p class="research-description">{{ item.contribution }}</p>
          </div>
        </article>
      </section>
    </div>
  </main>
  <SiteFooter />
</template>
<script setup>
const items = [
  {
    title: 'Trust and Usability in Mixed Reality',
    status: 'Collecting data',
    cover: 'darpa',
    description: 'The NYU–SRI confidence study tests whether an intervention helps people maintain or regain confidence when a mixed reality interface behaves unreliably.',
    contribution: 'As a research assistant on the DARPA project, I recruit and schedule participants, run study sessions with Grace, and collect data.'
  },
  {
    title: 'Foveated Spatial Audio',
    status: 'Building the VR study environment',
    cover: 'audio',
    description: 'We’re testing whether a model that accounts for frequency and bandwidth can better predict when listeners can’t distinguish two sound locations. The goal is to render spatial audio more efficiently without a perceptible difference.',
    contribution: 'I’m working with Henry and the University of Zaragoza team to build the Unity scene for the VR study.'
  }
]
useHead({ title: 'Research — Carol Yu', link: [{ rel: 'stylesheet', href: '/css/styles.css' }] })
</script>
<style scoped>
.research-page {
  --research-ink: var(--color-foreground);
  --research-rule: var(--color-line);
  min-height: 100svh;
  box-sizing: border-box;
  padding: clamp(106px, 10vw, 152px) clamp(20px, 7.8vw, 120px) 100px;
  background: var(--color-white);
  color: var(--research-ink);
}

.research-inner {
  max-width: 1400px;
  margin-inline: auto;
}

.research-title,
.research-copy h3 {
  margin: 0;
  color: inherit;
  font-family: var(--font-display);
  font-weight: 700;
  text-transform: uppercase;
}

.research-title {
  padding-bottom: clamp(28px, 5vw, 70px);
  border-bottom: 1px solid var(--research-rule);
  font-size: clamp(64px, 12vw, 176px);
  line-height: .9;
}

.research-label {
  margin: 0;
  color: inherit;
  font: 400 0.875rem/1.4 var(--font-mono);
  letter-spacing: .07em;
  text-transform: uppercase;
}

.research-list > .research-label {
  padding-block: clamp(26px, 4vw, 56px);
}

.research-item {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  /* The cover and its text are centred on each other vertically. */
  align-items: center;
  gap: clamp(24px, 5vw, 76px);
  margin: 0;
}

.research-item + .research-item {
  margin-top: clamp(36px, 6vw, 88px);
  padding-top: clamp(36px, 6vw, 88px);
  border-top: 1px solid var(--research-rule);
}

.research-cover {
  display: grid;
  place-items: center;
  aspect-ratio: 2 / 1;
  overflow: hidden;
}

.research-cover--darpa {
  background: repeating-linear-gradient(0deg, transparent 0 23px, rgb(51 51 51 / 10%) 23px 24px), var(--color-surface);
  color: var(--color-black);
}

.research-cover-word {
  padding: .03em .24em .12em;
  background: var(--color-black);
  color: var(--color-white);
  font: 700 clamp(40px, 6vw, 96px)/1 var(--font-display);
  letter-spacing: .05em;
}

.research-cover--audio {
  background: var(--color-warm-accent);
  color: var(--color-black);
}

.research-focus {
  position: relative;
  display: grid;
  width: 39%;
  aspect-ratio: 1;
  place-items: center;
}

.research-focus span {
  position: absolute;
  width: 100%;
  aspect-ratio: 1;
  border: 1px solid currentColor;
  border-radius: 50%;
  opacity: .38;
}

.research-focus span:nth-child(2) { width: 74%; opacity: .55; }
.research-focus span:nth-child(3) { width: 48%; opacity: .75; }
.research-focus span:nth-child(4) { width: 10%; background: currentColor; opacity: 1; }

.research-copy h3 {
  margin-bottom: clamp(16px, 3vw, 34px);
  font-size: clamp(30px, 4vw, 58px);
  line-height: 1;
}

.research-description {
  max-width: 42ch;
  margin: 18px 0 0;
  color: var(--color-gray);
  font: 400 1rem/1.65 var(--font-mono);
}

@media (max-width: 700px) {
  .research-item {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 768px) {
  .research-page { padding-inline: var(--margin-x); }
}
</style>
