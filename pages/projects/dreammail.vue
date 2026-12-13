<template>
<AppHeader />

        <div class="content">
            <!-- Cover, at the very top of the page. -->
            <img class="hero-image" src="/assets/images/covers/dreamail.webp" alt="DREAMMAIL: emails as spheres floating around you" width="1920" height="1080">

            <div class="project-header-container">
                <div class="project-header">
                    <p class="project-year">2026</p>
                    <h1>DREAMMAIL</h1>
                    <h3>A spatial AR interface for everyday digital tools, powered by AI-driven interaction.</h3>
                </div>
            </div>

            <div class="key-info">
                <div class="key-info-item">
                    <h3>Event</h3>
                    <p>MIT Reality Hack 2026</p>
                </div>
                <div class="key-info-item">
                    <h3>Team</h3>
                    <p>Jean Chen, Christian Yang, Carol Yu, Vincent Qi</p>
                </div>
                <div class="key-info-item">
                    <h3>Platform</h3>
                    <p>Meta Quest, hand tracking</p>
                </div>
                <div class="key-info-item">
                    <h3>Built with</h3>
                    <p>Unity, C#, Gemini, Google Cloud, ElevenLabs, Figma</p>
                </div>
            </div>


            <!-- Overview -->
            <section>
                <h2>OVERVIEW</h2>
                <p class="story overview-intro">Email, reimagined in VR. Your inbox becomes <span class="kw">spheres you can grab, toss and sort</span>, with <span class="kw">AI summaries and voice replies</span>.</p>
            </section>

            <!-- The demo video. -->
            <section>
                <h2>DEMO</h2>
                <iframe
                    class="dreammail-video"
                    src="https://www.youtube-nocookie.com/embed/LISksWOkrKA?rel=0"
                    title="DREAMMAIL demo video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                ></iframe>
            </section>

            <!-- Features: the Devpost screenshots. -->
            <section class="full-width-images">
                <img v-for="shot in shots" :key="shot.src" :src="shot.src" :alt="`DREAMMAIL — ${shot.alt}`" width="1920" height="1080" loading="lazy" decoding="async">
            </section>
        </div>
  <SiteFooter />
</template>

<script setup>
const dir = '/assets/images/projects/dreammail';
const shots = [
  { src: `${dir}/2.webp`, alt: 'real-time 3D visualization' },
  { src: `${dir}/3.webp`, alt: 'AI summaries and audio' },
  { src: `${dir}/4.webp`, alt: 'voice-first AI email generation' },
  { src: `${dir}/5.webp`, alt: 'natural VR interactions' },
  { src: `${dir}/6.webp`, alt: 'intelligent categorization' }
];

useHead({
  title: 'DREAMMAIL',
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
/* The demo video, framed like the cover. */
.dreammail-video {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  margin-top: 20px;
  border: 0;
  border-radius: 10px;
  background: #000;
}
</style>
