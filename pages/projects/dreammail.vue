<template>
<AppHeader />

        <ProjectStory class="case-dreammail">
            <template #cover>
              <img class="hero-image" src="/assets/images/covers/dreamail.webp" alt="DREAMMAIL: emails as spheres floating around you" width="1920" height="1080">
            </template>
            <template #intro>
              <div class="project-header-container">
                  <div class="project-header">
                      <p class="project-year">2026</p>
                      <h1>DREAMMAIL</h1>
                      <h3>A spatial AR interface for everyday digital tools, powered by AI-driven interaction.</h3>
                  </div>
              </div>

              <div class="key-info">
                  <div class="key-info-item"><h3>Timeline</h3><p>MIT Reality Hack 2026</p></div>
                  <div class="key-info-item"><h3>Team</h3><p>Jean Chen, Christian Yang, Carol Yu, Vincent Qi</p></div>
                  <div class="key-info-item"><h3>Role</h3><p>Designer & Developer</p></div>
                  <div class="key-info-item"><h3>Skills</h3><p>Unity, C#, Gemini, Google Cloud, ElevenLabs, Figma</p></div>
              </div>
            </template>

            <!-- Overview -->
            <section>
                <h2>OVERVIEW</h2>
                <p class="story overview-summary">Dreammail turns emails into <span class="kw">spheres you can grab, toss and sort</span> in VR, with AI summaries and voice replies. You can pick up a message to hear a summary, move it into a group or dictate a reply. Where you leave each sphere becomes a cue for finding that conversation again.</p>
                <ProjectContribution :items="[
                  ['Spatial Layout', 'Arranged messages in a VR inbox.'],
                  ['Gesture Design', 'Mapped hand movements to inbox actions.'],
                  ['Message Selection', 'Helped build interactions for picking up mail.'],
                  ['Organization', 'Designed how users sort messages by hand.'],
                ]" />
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
            <section>
                <h2>Spatial interactions</h2>
                <div class="mail-gallery">
                    <figure v-for="(shot, i) in shots" :key="shot.src">
                        <img :src="shot.src" :alt="shot.alt" width="1920" height="1080" loading="lazy" decoding="async">
                        <figcaption><span>0{{ i + 1 }}</span>{{ shot.caption }}</figcaption>
                    </figure>
                </div>
            </section>
    <section id="takeaways">
      <h2>TAKEAWAYS</h2>
      <div class="takeaway-grid">
        <div class="takeaway-card">
          <span class="takeaway-num">01</span><h3>Give sorting a physical action</h3>
          <p>Grabbing and tossing messages makes sorting part of the spatial interface.</p>
        </div>
        <div class="takeaway-card">
          <span class="takeaway-num">02</span><h3>Keep reading and replying in reach</h3>
          <p>AI summaries and voice replies let users handle messages from the VR desk.</p>
        </div>
      </div>
    </section>
        </ProjectStory>
  <SiteFooter />
</template>

<script setup>
const dir = '/assets/images/projects/dreammail';
const shots = [
  { src: `${dir}/2.webp`, caption: "See incoming emails as spheres around you.", alt: 'real-time 3D visualization' },
  { src: `${dir}/3.webp`, caption: "Listen to a short summary of a message.", alt: 'AI summaries and audio' },
  { src: `${dir}/4.webp`, caption: "Speak a reply and review the draft.", alt: 'voice-first AI email generation' },
  { src: `${dir}/5.webp`, caption: "Grab a message to bring it closer.", alt: 'natural VR interactions' },
  { src: `${dir}/6.webp`, caption: "Group related messages to organize the inbox.", alt: 'intelligent categorization' }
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
  background: #000;
}
</style>
