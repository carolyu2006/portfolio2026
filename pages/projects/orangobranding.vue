<template>
<AppHeader />

        <ProjectStory class="case-orangobranding">
            <template #cover>
              <img class="hero-image" src="/assets/images/projects/orango-branding/cover.webp" alt="Orango Branding">
            </template>
            <template #intro>
              <div class="project-header-container">
                  <div class="project-header">
                      <p class="project-year">2026</p>
                      <h1>Orango Branding</h1>
                      <h3>Brand identity, type and assets for Orango, a playful social gaming platform.</h3>
                  </div>
              </div>

              <div class="key-info">
                  <div class="key-info-item"><h3>Timeline</h3><p>2026</p></div>
                  <div class="key-info-item"><h3>Team</h3><p>Orango team</p></div>
                  <div class="key-info-item"><h3>Role</h3><p>Brand Designer</p></div>
                  <div class="key-info-item"><h3>Skills</h3><p>Brand Identity, Typography, Visual Design</p></div>
              </div>
            </template>

            <section id="overview">
                <h2>Overview</h2>
                <p class="story overview-summary">Orango’s <span class="kw">visual identity</span> connects the phone controllers and shared screen across a collection of party games. Players see the brand from two distances, up close in their hands and across the room. The same bold shapes, lettering and colors carry from small controls to full-screen game graphics.</p>
                <ProjectContribution :items="[
                  ['Logo Design', 'Created the Orango mark.'],
                  ['Color Palette', 'Selected the brand colors.'],
                  ['Typography', 'Chose typefaces for the game experience.'],
                  ['Graphic Assets', 'Designed graphics for phones and the shared screen.'],
                ]" />
            </section>

            <section id="brand-identity">
                <h2>Brand identity</h2>
                <div v-for="chapter in book" :key="chapter.title" class="brand-spread">
                <h3>{{ chapter.title }}</h3>
                <div class="brand-pages">
                    <img v-for="(file, i) in chapter.pages" :key="file"
                         :src="`/assets/images/projects/orango-branding/${file}.webp`"
                         :alt="`Orango · ${chapter.title}, page ${i + 1}`" loading="lazy">
                </div>
                </div>
            </section>
            <section id="orango-games">
                <h2>Orango games</h2>
                <p class="orango-links">
                    <NuxtLink to="/projects/unripe">Unripe</NuxtLink>
                    <NuxtLink to="/projects/go-with-the-crow">Go With The Crow</NuxtLink>
                    <NuxtLink to="/projects/ortris">Ortris</NuxtLink>
                </p>
            </section>
            <section id="takeaways">
                <h2>TAKEAWAYS</h2>
                <div class="takeaway-grid">
                    <div class="takeaway-card">
                        <span class="takeaway-num">01</span><h3>Simple shapes scale</h3>
                        <p>One friendly orange works as icon, wordmark and pattern.</p>
                    </div>
                    <div class="takeaway-card">
                        <span class="takeaway-num">02</span><h3>Design for the whole room</h3>
                        <p>The brand had to welcome everyone, not just gamers.</p>
                    </div>
                </div>
            </section>
        </ProjectStory>
  <SiteFooter />
</template>

<script setup>
const book = [
  { title: 'Brand concept', pages: ['0', '1-1', '1-2', '1-3', '1-4', '1-5', '1-6', '1-7'] },
  { title: 'Color', pages: ['2-1', '2-2', '2-3'] },
  { title: 'Logo', pages: ['3-1', '3-3', '3-4', '3-5'] },
  { title: 'Typefaces', pages: ['4-1', '4-2', '4-4', '4-5'] },
  { title: 'Assets', pages: ['5-1', '5-2', '5-3', '5-4', '5-5', '5-6', '5-7'] }
]

useHead({
  title: 'Orango Branding',
  link: [
    { rel: 'icon', type: 'image/png', href: '/assets/images/main/logo.svg' },
    { rel: 'stylesheet', href: '/css/styles.css' },
    { rel: 'stylesheet', href: '/css/project.css' }
  ],
  script: [
    { src: '/js/script.js', body: true },
    { src: '/js/project.js', body: true }
  ]
});
</script>

<style scoped>
.orango-links { display: flex; flex-wrap: wrap; gap: 0.5rem 1.25rem; }
.orango-links a { text-decoration: underline; text-underline-offset: 0.2em; }
.brand-spread + .brand-spread { margin-top: 2rem; }
</style>
