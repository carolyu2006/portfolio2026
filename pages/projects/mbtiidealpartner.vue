<template>
<AppHeader />

        <ProjectStory class="case-mbtiidealpartner">
            <template #cover>
              <img class="hero-image" src="/assets/images/projects/mbti/cover.webp" alt="MBTI Ideal Partner">
            </template>
            <template #intro>
              <div class="project-header-container">
                  <div class="project-header">
                      <p class="project-year">2025</p>
                      <h1>MBTI Ideal Partner</h1>
                      <h3>A WeChat Mini Program that helps users find their ideal MBTI partner.</h3>
                  </div>
                  <ProjectWebsiteLink href="/assets/images/projects/mbti/qrcode.webp" label="Open WeChat QR code">
                      <img class="qrcode-image" src="/assets/images/projects/mbti/qrcode.webp" alt="Scan in WeChat to try MBTI Ideal Partner">
                  </ProjectWebsiteLink>
              </div>

              <div class="key-info">
                  <div class="key-info-item">
                      <h3>Timeline</h3>
                      <p>Feb – Jul 2025</p>
                  </div>
                  <div class="key-info-item">
                      <h3>Team</h3>
                      <p>1 Artist/Developer, 2 Consultants, 1 Marketing</p>
                  </div>
                  <div class="key-info-item">
                      <h3>Role</h3>
                      <p>Project Manager, Development Lead, and Design Lead</p>
                  </div>
                  <div class="key-info-item">
                      <h3>Skills</h3>
                      <p>Figma, WXML, WXSS, JavaScript, Adobe Illustrator</p>
                  </div>
              </div>
            </template>

            <!-- Overview -->
            <section>
                <h2>OVERVIEW</h2>
                <div class="mbti-overview">
                    <p class="story overview-summary">This WeChat Mini Program helps people discover their ideal MBTI match. A short, illustrated quiz turns each choice into a step toward a character reveal. The result gives friends a playful way to compare matches and share their personality types. It reached <span class="kw">2,000+ users and 500+ likes</span>.</p>
                    <figure class="mbti-demo">
                        <video src="/assets/images/projects/mbti/video.mp4"
                            aria-label="MBTI matchmaking flow" autoplay muted loop playsinline></video>
                        <figcaption>The quiz and character reveal in action</figcaption>
                    </figure>
                </div>
                <ProjectContribution :items="[
                  ['Leadership', 'Led the team from research to launch.'],
                  ['Design', 'Visuals, characters and UI.'],
                  ['Development', 'Front end and CSS animation.'],
                  ['Concept & UX', 'Concept, psychology and flow.'],
                ]" />
            </section>

            <!-- VISUAL Design -->
            <section>
                <h2>Character design</h2>
                <img class="project-wide-image" src="/assets/images/projects/mbti/avatarDesign.webp"
                    alt="character design" style="background-color: #FFF9E3;">
                <div class="visual-design-container mbti">
                    <img src="/assets/images/projects/mbti/avatarDesignFinal.webp" alt="character design"
                        style="background-color: #FFF9E3;">
                    <div>
                        <img src="/assets/images/projects/mbti/visualDesign.webp" alt="character design">
                        <img src="/assets/images/projects/mbti/colorDesign.webp" alt="character design">
                    </div>
                </div>

            </section>

            <section>
                <h2 data-short="Interaction">Interaction &amp; development</h2>
                <div class="mbti-interaction-notes">
                    <p class="story">CSS animations guide each step of the quiz and lead into the character reveal.</p>
                    <img src="/assets/images/projects/mbti/ui.webp" alt="MBTI quiz interface screens">
                    <img src="/assets/images/projects/mbti/dev.webp" alt="Development of the quiz interactions">
                </div>
            </section>

            <!-- <section class="notes-container" style="background-color: #ffedef;">
                <h2>Notes from Carol</h2>
                <p>Leading this project and conteibuting from every parts, from concept, design, development, user testing, and marketing. I strongly connected to each part, and noticed how </p>
            </section> -->

            <!-- Impact -->
            <section>
                <h2>IMPACT</h2>
                <p class="story"><span class="kw">2,000+ users</span> found their ideal MBTI partner on WeChat.</p>
            </section>

            <section id="takeaways">
                <h2>TAKEAWAYS</h2>
                <div class="takeaway-grid">
                    <div class="takeaway-card">
                        <span class="takeaway-num">01</span><h3>Interaction makes it shareable</h3>
                        <p>Game-like steps made people finish and share.</p>
                    </div>
                    <div class="takeaway-card">
                        <span class="takeaway-num">02</span><h3>Owning every part</h3>
                        <p>Leading every part showed how decisions connect.</p>
                    </div>
                </div>
            </section>
        </ProjectStory>
  <SiteFooter />
</template>

<script setup>
useHead({
  title: 'MBTI Ideal Partner',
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
.mbti-overview {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 280px);
    align-items: start;
    gap: clamp(20px, 4vw, 48px);
}

.mbti-interaction-notes img {
    display: block;
    width: 100%;
    height: auto;
    margin-top: 16px;
}

.mbti-demo {
    margin: 0;
}

.mbti-demo video {
    display: block;
    width: 100%;
    height: auto;
}

.mbti-demo figcaption {
    margin-top: 8px;
    font: 14px/1.4 var(--font-mono);
}

@media (max-width: 760px) {
    .mbti-overview {
        grid-template-columns: minmax(0, 1fr);
    }

    .mbti-demo {
        width: min(100%, 280px);
        justify-self: center;
    }
}
</style>
