<template>
  <AppHeader />

  <ProjectStory class="case-aigc-video-automation">
    <template #cover>
      <img class="hero-image" src="/assets/images/projects/aigc-video-automation/cover.webp" alt="AIGC e-commerce advertisement video examples">
    </template>
    <template #intro>
      <div class="project-header-container">
        <div class="project-header">
          <p class="project-year">2026</p>
          <h1>AIGC Video Automation</h1>
          <h3>Creating a reusable workflow for generating trend-led video ads.</h3>
        </div>
      </div>

      <div class="key-info">
        <div class="key-info-item"><h3>Timeline</h3><p>Jun – Aug 2026</p></div>
        <div class="key-info-item"><h3>Team</h3><p>2 Designers, 1 Product Manager, 1 Developer</p></div>
        <div class="key-info-item"><h3>Role</h3><p>AI Product Design Intern at TikTok</p></div>
        <div class="key-info-item"><h3>Skills</h3><p>AI Workflow, AIGC, Prompt Engineering, Video Strategy</p></div>
      </div>
    </template>

    <section class="aigc-overview">
      <h2>OVERVIEW</h2>

      <p class="story overview-summary">This TikTok workflow generates e-commerce ad videos with <span class="kw">no manual editing</span>. It takes product details, writes a short script, generates characters and scenes, and assembles the clips into a finished ad. The team can reuse a successful format with a different product or story.</p>
      <ProjectContribution :items="[
        ['Workflow Design', 'Mapped the steps in AI ad production.'],
        ['Automation', 'Built the video generation workflow.'],
        ['Creative Testing', 'Tested different ad formats.'],
        ['Performance Analysis', 'Compared new users acquired per video.'],
      ]" />
      <dl class="case-results">
        <div><dt>New users per video</dt><dd>400+</dd></div>
        <div><dt>Average ad spend per video</dt><dd>~7k</dd></div>
      </dl>
      <div class="aigc-player" role="group" aria-label="Video demos">
        <div
          class="solution-video-stage"
          @mouseenter="solutionControlsVisible = true"
          @mouseleave="solutionControlsVisible = solutionControlsPinned"
        >
          <video
            ref="solutionMainVideo"
            class="solution-mindmap-video"
            data-autoplay-demo
            data-no-expand
            :src="activeSolutionVideo.src"
            :poster="activeSolutionVideo.poster"
            :aria-label="`${activeSolutionVideo.title} video demo`"
            :controls="solutionControlsVisible"
            muted
            loop
            playsinline
            preload="none"
          ></video>
          <button type="button" class="solution-video-nav solution-video-nav--prev" aria-label="Previous video" @click="stepSolutionVideo(-1)">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 5 8 12l7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <button type="button" class="solution-video-nav solution-video-nav--next" aria-label="Next video" @click="stepSolutionVideo(1)">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 5 7 7-7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
        <ul class="aigc-player-options">
          <li v-for="(video, index) in solutionVideos" :key="video.src">
            <button
              type="button"
              class="aigc-player-option"
              :class="{ 'is-active': index === activeSolutionIndex }"
              :aria-pressed="index === activeSolutionIndex"
              @click="selectSolutionVideo(index)"
            >
              <img :src="video.poster" alt="" decoding="async">
              <span class="aigc-player-option-text">
                <span class="aigc-player-option-format">{{ video.format }}</span>
                <span class="aigc-player-option-title">{{ video.title }}</span>
                <span class="aigc-player-option-desc">{{ video.description }}</span>
              </span>
            </button>
          </li>
        </ul>
      </div>
    </section>

    <div class="problem-statement-container">
      <div class="problem-statement">
        <span class="statement-label">Goal</span>
        <h3>Ad videos that perform, from a workflow that can scale.</h3>
      </div>
    </div>

    <section id="features">
      <h2>SOLUTION</h2>
      <div class="solution-mindmap-layout">
        <div class="solution-mindmap">
          <h3 class="solution-mindmap-intro">One product brief in, several ad-video directions out.</h3>
          <img
            class="solution-mindmap-image"
            src="/assets/images/projects/aigc-video-automation/workflow-diagram.webp"
            alt="Creative generation workflow: product extraction, plot and script generation, character and scene assets, video clips, and final output."
            loading="lazy"
            decoding="async"
          >
        </div>
      </div>
    </section>

    <section>
      <h2>IMPACT</h2>
      <p class="story">The generated videos outperformed agency-made ads. TikTok is now <span class="kw">scaling the workflow</span>.</p>
    </section>

    <section id="takeaways">
        <h2>TAKEAWAYS</h2>
        <div class="takeaway-grid">
            <div class="takeaway-card">
                <span class="takeaway-num">01</span><h3>Explore formats before automating</h3>
                <p>Testing drama, remix, animation and IP routes showed what grabs attention.</p>
            </div>
            <div class="takeaway-card">
                <span class="takeaway-num">02</span><h3>Let performance shape the next template</h3>
                <p>The real output is a system that learns from what works.</p>
            </div>
        </div>
    </section>
  </ProjectStory>
  <SiteFooter />
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

const mediaBase = '/assets/images/projects/aigc-video-automation'

const solutionVideos = [
  {
    format: 'AI short drama',
    title: 'The Boardroom',
    description: 'A live-action-style business drama, with the product written into the plot.',
    src: `${mediaBase}/ai-drama-01.mp4`,
    poster: `${mediaBase}/ai-drama-01-poster.webp`
  },
  {
    format: '3D animation',
    title: 'Samoyed',
    description: 'A pet character carries the story, so the ad plays like a cartoon short.',
    src: `${mediaBase}/animation-01.mp4`,
    poster: `${mediaBase}/animation-01-poster.webp`
  },
  {
    format: '3D animation',
    title: 'Cat Romance',
    description: 'Two cat characters in a light romance, using a trending story format.',
    src: `${mediaBase}/animation-02.mp4`,
    poster: `${mediaBase}/animation-02-poster.webp`
  },
  {
    format: 'AI short drama',
    title: 'Revenge Story',
    description: 'A revenge-drama hook that holds attention before the product appears.',
    src: `${mediaBase}/ai-drama-02.mp4`,
    poster: `${mediaBase}/ai-drama-02-poster.webp`
  }
]

const activeSolutionIndex = ref(0)
const activeSolutionVideo = computed(() => solutionVideos[activeSolutionIndex.value])
const solutionMainVideo = ref(null)
const solutionVideoInView = ref(false)
// Controls ride on hover, except on touch devices where there is no hover to ride on.
const solutionControlsVisible = ref(false)
const solutionControlsPinned = ref(false)

const selectSolutionVideo = async (index) => {
  if (index === activeSolutionIndex.value) return
  activeSolutionIndex.value = index
  await nextTick()

  const video = solutionMainVideo.value
  if (!video) return
  video.load()
  if (solutionVideoInView.value) video.play().catch(() => {})
}

const stepSolutionVideo = (offset) => {
  const count = solutionVideos.length
  selectSolutionVideo((activeSolutionIndex.value + offset + count) % count)
}

const showDemoVideo = ref(false)
const demoVideo = ref(null)
const demoVideoContainer = ref(null)
let demoVideoObserver
let galleryVideoObserver

onMounted(() => {
  if (window.matchMedia('(hover: none)').matches) {
    solutionControlsPinned.value = true
    solutionControlsVisible.value = true
  }

  demoVideoObserver = new IntersectionObserver(async ([entry]) => {
    if (entry.isIntersecting) {
      showDemoVideo.value = true
      await nextTick()
      demoVideo.value?.play().catch(() => {})
    } else {
      demoVideo.value?.pause()
    }
  }, { threshold: 0.2 })

  if (demoVideoContainer.value) demoVideoObserver.observe(demoVideoContainer.value)

  galleryVideoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target
      if (video === solutionMainVideo.value) solutionVideoInView.value = entry.isIntersecting

      if (entry.isIntersecting) {
        if (!video.src && video.dataset.src) {
          video.src = video.dataset.src
          video.load()
        }
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    })
  }, { threshold: 0.2 })

  document.querySelectorAll('video[data-autoplay-demo]').forEach((video) => galleryVideoObserver.observe(video))

})

onBeforeUnmount(() => {
  demoVideoObserver?.disconnect()
  galleryVideoObserver?.disconnect()
})

useHead({
  title: 'AIGC Video Automation',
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
