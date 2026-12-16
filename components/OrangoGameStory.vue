<template>
  <AppHeader />
  <ProjectStory class="orango-game">
    <template #cover>
      <div v-if="portraitCover" class="orango-portrait-cover">
        <img :src="cover" alt="" fetchpriority="high" data-no-expand>
      </div>
      <img v-else class="hero-image" :src="cover" alt="">
    </template>
    <template #intro>
      <div class="project-header-container">
        <div class="project-header">
          <p class="project-year">2026</p>
          <h1>{{ title }}</h1>
          <h3>{{ subtitle }}</h3>
        </div>
        <ProjectWebsiteLink href="https://orango.games/" label="Play on Orango" />
      </div>
      <div class="key-info">
        <div v-for="(value,label) in details" :key="label" class="key-info-item">
          <h3>{{ label }}</h3><p>{{ value }}</p>
        </div>
      </div>
    </template>
    <section id="overview">
      <h2>Overview</h2>
      <p class="story overview-summary">{{ overview }}</p>
      <ProjectContribution :items="items" />
    </section>
    <section id="gameplay"><h2>Gameplay</h2><slot /></section>
    <section id="interface-design">
      <h2>Interface design</h2>
      <p class="story">{{ design }}</p>
      <div class="screen-set">
        <div v-for="[file,label,description,video] in screens" :key="file">
          <figure>
            <div class="screen-frame" :class="{ paired: $slots[file] }">
              <video v-if="video" :src="video" :poster="`/assets/images/projects/orango-games/${file}-laptop.jpg`"
                :aria-label="`${title} · ${label} · laptop screen`" autoplay muted loop playsinline controls preload="metadata"></video>
              <img v-else :src="`/assets/images/projects/orango-games/${file}-laptop.jpg`"
                :alt="`${title} · ${label} · laptop screen`" loading="lazy">
              <slot :name="file">
                <img :src="`/assets/images/projects/orango-games/${file}-phone.${phoneFormat}`"
                  :alt="`${title} · ${label} · phone screen`" loading="lazy">
              </slot>
            </div>
            <figcaption><strong>{{ label }}</strong>{{ description }}</figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section id="process"><h2>Process</h2><slot name="process" /></section>
    <section id="takeaway">
      <h2>TAKEAWAYS</h2>
      <div class="takeaway-grid">
        <div v-for="([title, text], index) in takeaways" :key="title" class="takeaway-card">
          <span class="takeaway-num">{{ String(index + 1).padStart(2, '0') }}</span><h3>{{ title }}</h3>
          <p>{{ text }}</p>
        </div>
      </div>
    </section>
  </ProjectStory>
  <SiteFooter />
</template>

<script setup>

const props = defineProps({
  details: Object, overview: String, items: Array, design: String, screens: Array, phoneFormat: { type: String, default: 'jpg' }, takeaways: Array,
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  cover: { type: String, required: true },
  portraitCover: Boolean
})

useHead({
  title: props.title,
  link: [
    { rel: 'icon', type: 'image/png', href: '/assets/images/main/logo.svg' },
    { rel: 'stylesheet', href: '/css/styles.css' },
    { rel: 'stylesheet', href: '/css/project.css' }
  ],
  script: [
    { src: '/js/script.js', body: true },
    { src: '/js/project.js', body: true }
  ]
})
</script>

<style scoped>
.orango-portrait-cover {
  width: 100%;
  aspect-ratio: 20 / 9;
  min-height: 14rem;
  display: grid;
  place-items: center;
  background: #24211d;
  overflow: hidden;
}
.orango-portrait-cover img { height: min(100%, 26rem); width: auto; max-width: 100%; object-fit: contain; }


.orango-game :deep(summary) { cursor: pointer; }
.orango-game :deep(.orango-roles) { width: 100%; max-width: 32rem; margin-top: 0.75rem; border-collapse: collapse; }
.orango-game :deep(.orango-roles :is(th, td)) { padding: 0.4rem 0.2rem; text-align: center; border-bottom: 1px solid #dedede; }
.orango-game :deep(figcaption) { margin:14px 0 0; font-size:15px; line-height:1.45; color:#595951; text-align:left; }
.orango-game .screen-set { width:100%; grid-template-columns:minmax(0,1fr); display:grid; gap:36px; margin-top:24px; }
.screen-set figure { margin:0; min-width:0; }
.screen-set .screen-frame { display:grid; grid-template-columns: minmax(0, 3.8fr) minmax(0, 1fr); align-items:center; gap:3%; background:#f6f3e8; padding:clamp(12px,2vw,26px); border-radius:12px; }
.screen-set .screen-frame :is(img, video) { width:100%; height:auto; max-height:440px; object-fit:contain; display:block; border-radius:6px; margin:0; }
.screen-set strong { display:block; margin-bottom:5px; font:600 19px/1.2 var(--font-display); color:var(--color-foreground); }
.orango-game :deep(.story + .story) { margin-top:16px; }
.screen-set .screen-frame > :is(img, video):first-child { aspect-ratio:auto 16/9; }
.screen-set .screen-frame > img:nth-child(2) { aspect-ratio:auto 375/810; }
@media(max-width:600px) {
  .screen-set .screen-frame { grid-template-columns:minmax(0,1fr); justify-items:center; gap:16px; }
  .screen-set .screen-frame > :nth-child(2) { width:min(60%, 200px); }
}
</style>
