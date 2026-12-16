<template>
  <AppHeader />
  <ProjectStory class="case-mixed-reality-coffee-chat">
    <template #cover>
      <video
        class="hero-image"
        src="/assets/images/projects/coffee-chat/demo.mp4"
        poster="/assets/images/covers/mixed-reality-coffee-chat.webp"
        aria-label="Setting up a coffee chat using hand gestures in mixed reality"
        autoplay muted loop playsinline controls
      ></video>
    </template>
    <template #intro>
      <div class="project-header-container">
        <div class="project-header">
          <p class="project-year">2026</p>
          <h1>Mixed Reality Coffee Chat</h1>
          <h3>How can you remember what you wanted to ask while staying present with the person across the table?</h3>
        </div>
      </div>

              <div class="key-info">
                  <div class="key-info-item"><h3>Timeline</h3><p>2026</p></div>
                  <div class="key-info-item"><h3>Team</h3><p>Solo</p></div>
                  <div class="key-info-item"><h3>Role</h3><p>Interaction Designer</p></div>
                  <div class="key-info-item"><h3>Skills</h3><p>Mixed Reality, Spatial UI, Hand Gesture Prototyping</p></div>
              </div>
    </template>

    <section>
      <h2>OVERVIEW</h2>
      <p class="story overview-summary">This mixed-reality guide helps people <span class="kw">review their questions at a glance</span> during a coffee chat. Before meeting someone, you set a time limit and describe what you hope to learn. During the conversation, a timeline and suggested questions help you decide when to follow up or move on.</p>
      <ProjectContribution :items="[
        ['Spatial Layout', 'Prototyped the placement of conversation cues.'],
        ['Guest Profile', 'Kept guest details within view.'],
        ['Timeline', 'Positioned the timeline alongside the profile.'],
        ['Question Prompts', 'Placed suggested questions near the speaker’s sightline.'],
      ]" />
    </section>
    <section id="takeaways">
      <h2>TAKEAWAYS</h2>
      <div class="takeaway-grid">
        <div class="takeaway-card">
          <span class="takeaway-num">01</span><h3>Plan before the conversation</h3>
          <p>Setting a goal and a time limit gives the chat a clear starting point.</p>
        </div>
        <div class="takeaway-card">
          <span class="takeaway-num">02</span><h3>Keep prompts glanceable</h3>
          <p>A compact profile, timeline and question list give you a quick reference during the conversation.</p>
        </div>
      </div>
    </section>
  </ProjectStory>
  <SiteFooter />
</template>

<script setup>
useHead({
  title: 'Mixed Reality Coffee Chat',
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
.hero-image {
  aspect-ratio: 16 / 9;
}
</style>
