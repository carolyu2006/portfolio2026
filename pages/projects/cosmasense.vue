<template>
<AppHeader />

        <ProjectStory class="case-cosmasense">
            <template #cover>
              <img class="hero-image" src="/assets/images/covers/cosmasense.webp" alt="Cosma Sense" width="1500" height="840">
            </template>
            <template #intro>
              <div class="project-header-container">
                  <div class="project-header">
                      <p class="project-year">2026</p>
                      <h1>Cosma Sense</h1>
                      <h3>An AI file search for macOS: find any file by describing what you remember.</h3>
                  </div>
                  <ProjectWebsiteLink href="https://cosmasense.tech/" />
              </div>

              <div class="key-info">
                  <div class="key-info-item"><h3>Timeline</h3><p>2026</p></div>
                  <div class="key-info-item"><h3>Team</h3><p><a href="https://ethanpan.me/" target="_blank" rel="noopener noreferrer">Ethan Pan</a> and 2 other developers</p></div>
                  <div class="key-info-item"><h3>Role</h3><p>Product Designer</p></div>
                  <div class="key-info-item"><h3>Skills</h3><p>Product Design, Design Research</p></div>
                  <div class="key-info-item">
                      <h3>Code</h3>
                      <p><a href="https://github.com/cosmasense/cosma" target="_blank" rel="noopener noreferrer">github.com/cosmasense</a></p>
                  </div>
              </div>
            </template>

            <!-- Overview -->
            <section>
                <h2>OVERVIEW</h2>
                <p class="story overview-summary">Cosma Sense is an <span class="kw">AI semantic search tool for macOS</span> that finds files from details people remember about their contents. For example, you might remember what someone said in a video but have no idea what the file was called. You can describe that moment and look through matches across video, audio and text.</p>
                <ProjectContribution :items="[
                  ['Brand Design', 'Created the visual identity.'],
                  ['Search Input', 'Designed how people describe a file from memory.'],
                  ['Result Previews', 'Showed file contents before opening.'],
                  ['File Selection', 'Highlighted clues that distinguish similar results.'],
                ]" />
                <p class="story">We experimented with AI models and used human-computer interaction (HCI) principles to explore how people describe, find, and recognize their files.</p>
            </section>

            <section>
                <h2>DESIGN RESEARCH</h2>
                <p class="story">What do you remember about a file when you forget its name? In a study of people looking for their own documents, participants recalled <span class="kw">visual details</span> more accurately than filenames.</p>
                <div class="case-findings">
                <figure class="recall-chart">
                    <figcaption>Share of recall attempts that were fully correct</figcaption>
                    <div v-for="item in recall" :key="item.label" class="recall-row">
                        <span>{{ item.label }}</span>
                        <span class="recall-track" aria-hidden="true"><span :style="{ width: item.percent + '%' }"></span></span>
                        <span>{{ item.percent }}%</span>
                    </div>
                    <a href="https://yannickprie.net/oldsite/ens/07-08/Code-traces/PDF/p102-blanc-brude.pdf#page=4" target="_blank" rel="noopener noreferrer">Blanc-Brude &amp; Scapin (2007), What Do People Recall About Their Documents? · Table 2</a>
                </figure>
                <div class="problem-grid">
                    <div class="problem-item">
                        <h3>Start with a clue</h3>
                        <p>“The PDF with the blue logo” gives Cosma two clues, a format and a visual detail. You can type both into a single search field.</p>
                    </div>
                    <div class="problem-item">
                        <h3>Recognize the right file</h3>
                        <p>Several PDFs might share that logo. Previews show the page layout, and short summaries help you tell a proposal from an invoice before opening either file.</p>
                    </div>
                </div>
                </div>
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
    <section id="takeaways">
      <h2>TAKEAWAYS</h2>
      <div class="takeaway-grid">
        <div class="takeaway-card">
          <span class="takeaway-num">01</span><h3>Search with the clues you remember</h3>
          <p>A single query can combine a file type with a visual clue, such as a PDF with a blue logo.</p>
        </div>
        <div class="takeaway-card">
          <span class="takeaway-num">02</span><h3>Help people recognize the result</h3>
          <p>Previews and summaries help distinguish files that match the same description.</p>
        </div>
      </div>
    </section>
        </ProjectStory>
  <SiteFooter />
</template>

<script setup>
// Selected attributes from Blanc-Brude & Scapin (2007), Table 2.
const recall = [
  { label: 'File type or format', percent: 93.3 },
  { label: 'Visual details', percent: 76.2 },
  { label: 'Filename', percent: 25 }
];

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


.key-info a,
.recall-chart a {
  font: inherit;
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.recall-chart {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 1.5;
}

.recall-chart figcaption {
  font-weight: 600;
  margin-bottom: 18px;
}

.recall-row {
  display: grid;
  grid-template-columns: min(19ch, 42%) 1fr 5ch;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.recall-row > :last-child {
  text-align: right;
}

.recall-track,
.recall-track span {
  display: block;
  height: 10px;
  border-radius: 5px;
  background: var(--color-surface);
}

.recall-track span {
  background: var(--color-foreground);
}

.recall-chart a {
  font-size: 12px;
  color: var(--color-gray);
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
