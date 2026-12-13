<template>
<AppHeader />

        <div class="content">
            <!-- Cover, at the very top of the page. -->
            <img class="hero-image" src="/assets/images/covers/cosmasense.webp" alt="Cosma Sense" width="1500" height="840">

            <div class="project-header-container">
                <div class="project-header">
                    <p class="project-year">2026</p>
                    <h1>Cosma Sense</h1>
                    <h3>An AI file search for macOS: find any file by describing what you remember.</h3>
                </div>
            </div>

            <div class="key-info">
                <div class="key-info-item">
                    <h3>Role</h3>
                    <p>Product Designer</p>
                </div>
                <div class="key-info-item">
                    <h3>Platform</h3>
                    <p>macOS app</p>
                </div>
                <div class="key-info-item">
                    <h3>Type</h3>
                    <p>AI semantic search</p>
                </div>
                <div class="key-info-item">
                    <h3>Site</h3>
                    <p><a href="https://cosmasense.tech/" target="_blank" rel="noopener noreferrer">cosmasense.tech</a></p>
                </div>
                <div class="key-info-item">
                    <h3>Code</h3>
                    <p><a href="https://github.com/cosmasense/cosma" target="_blank" rel="noopener noreferrer">github.com/cosmasense</a></p>
                </div>
            </div>


            <!-- Overview -->
            <section>
                <h2>OVERVIEW</h2>
                <p class="story overview-intro">Using modern technology to reshape how you work with your files. Drop in a folder and <span class="kw">search it by what you remember</span>, across <span class="kw">every file type</span>.</p>
            </section>

            <!-- Features: the four demos from cosmasense.tech. -->
            <section>
                <h2>FEATURES</h2>
                <div class="cosma-features">
                    <figure v-for="(feature, i) in features" :key="feature.video" class="cosma-feature">
                        <video :src="feature.video" autoplay muted loop playsinline preload="metadata" :aria-label="feature.title"></video>
                        <figcaption>
                            <span class="cosma-feature-num">{{ String(i + 1).padStart(2, '0') }}</span>
                            <h3>{{ feature.title }}</h3>
                            <p>{{ feature.text }}</p>
                        </figcaption>
                    </figure>
                </div>
            </section>
        </div>
  <SiteFooter />
</template>

<script setup>
// The demo videos are played from the product site itself.
const features = [
  {
    title: 'Drop a folder. See everything inside.',
    text: 'AI reads the folder and writes summaries and previews you can scroll through.',
    video: 'https://cosmasense.tech/videos/cosma1.mp4'
  },
  {
    title: 'Search by what you remember.',
    text: 'Type "the receipt from last night" or "the file with the blue logo" and find it.',
    video: 'https://cosmasense.tech/videos/cosma2.mp4'
  },
  {
    title: 'Work across every file type.',
    text: 'Images, PDFs, audio, video and documents, all in one place.',
    video: 'https://cosmasense.tech/videos/cosma3.mp4'
  },
  {
    title: 'Every search becomes a clear flow.',
    text: 'Drag results straight into emails, uploads or other apps.',
    video: 'https://cosmasense.tech/videos/cosma4.mp4'
  }
];

useHead({
  title: 'Cosma Sense',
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
.key-info a {
  font: inherit;
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* Two square demos per row, each with a typed caption. */
.cosma-features {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 48px 32px;
  margin-top: 24px;
}

.cosma-feature {
  margin: 0;
}

.cosma-feature video {
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 10px;
  background: var(--color-surface);
}

.cosma-feature figcaption {
  margin-top: 14px;
}

.cosma-feature-num {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--color-gray);
}

.cosma-feature h3 {
  margin: 4px 0 6px;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.01em;
  text-transform: uppercase;
}

.cosma-feature p {
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 1.6;
  color: var(--color-gray);
}

@media (max-width: 768px) {
  .cosma-features {
    grid-template-columns: minmax(0, 1fr);
    gap: 36px;
  }
}
</style>
