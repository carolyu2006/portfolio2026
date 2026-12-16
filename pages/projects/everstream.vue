<template>
<AppHeader />

        <ProjectStory class="case-everstream">
            <template #cover>
              <img class="hero-image" src="/assets/images/projects/everstream/cover.webp" alt="Everstream">
            </template>
            <template #intro>
              <div class="project-header-container">
                  <div class="project-header">
                      <p class="project-year">2025</p>
                      <h1>Everstream</h1>
                      <h3>A 2D game depicting the journey of the four seasons along a stream.</h3>
                  </div>
                  <div class="button-container">
                      <!-- <button class="button" onclick="window.location.href='https://youtu.be/i4X9Y0rxINE'"
                          target="_blank">View Video</button>
                      <button class="button" onclick="window.location.href='http://www.paletteu.com/'"
                          target="_blank">View Website</button> -->
                      <!-- <button class="button"
                          onclick="window.location.href='https://chromewebstore.google.com/detail/intertabs/ggofillocibganndbabgcplbefnhadao'"
                          target="_blank">Get Extension</button>
                      <button class="button" onclick="window.location.href='https://devpost.com/software/intertabs'"
                          target="_blank">Devpost</button> -->
                  </div>
              </div>

              <div class="key-info">
                  <div class="key-info-item">
                      <h3>Timeline</h3>
                      <p>Oct 2025 – Jan 2026</p>
                  </div>
                  <div class="key-info-item">
                      <h3>Team</h3>
                      <p>Personal Project</p>
                  </div>
                  <div class="key-info-item">
                      <h3>Role</h3>
                      <p>Game Designer & Developer & Music Artist</p>
                  </div>
                  <div class="key-info-item">
                      <h3>Skills</h3>
                      <p>Unity, C#, Figma, Adobe Illustrator, </p>
                  </div>
              </div>
            </template>

            <!-- Overview -->
            <section>
                <h2>OVERVIEW</h2>
                <p class="story overview-summary">Everstream is a 2D journey along a stream through four seasons, created for <span class="kw">NYU Game Center’s Game Development</span> course. The controls stay familiar as the scenery changes. Each season has its own palette and soundtrack, giving the same stretch of water a different mood as players move from spring to winter.</p>
                <ProjectContribution :items="[
                  ['Development', 'Unity and C#.'],
                  ['Music', 'Original music on guitar and GarageBand.'],
                  ['Art', 'Original art in Illustrator and Figma.'],
                  ['Game UI Design', 'Game UI in Figma.'],
                ]" />
                <div class="overview-container">
                    <div class="overview-image-container">
                        <img class="overview-image" src="/assets/images/projects/everstream/process.webp" alt="overview">
                    </div>
                </div>
            </section>

            <!-- video -->
            <section>
                <h2>FINAL DEMO</h2>
                <iframe loading="lazy" src="https://www.youtube.com/embed/MlhcxK95jvM" title="YouTube video player" frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen>
                </iframe>
            </section>
            <section>
                <h2>GAME UI</h2>
                <div class="two-column-container">
                    <img src="/assets/images/projects/everstream/ui1.webp" alt="Game UI">
                    <img src="/assets/images/projects/everstream/ui4.webp" alt="Game UI">
                </div>

                <div class="one-column-container">
                    <img src="/assets/images/projects/everstream/ui2.webp" alt="Game UI">
                </div>
            </section>
            <section>
                <h2>Four seasons</h2>
                <div v-for="(season, i) in seasons" :key="season" class="season">
                    <h3>{{ season }}</h3>
                    <div class="season-art">
                        <img v-for="suffix in ['', '_2', '_3']" :key="suffix"
                             :src="`${art}/${season.toLowerCase()}${suffix}.webp`" :alt="`${season} scenery ${suffix.slice(1) || 1}`" loading="lazy">
                    </div>
                    <div class="season-ui">
                        <figure v-for="item in seasonUI(i)" :key="item.file">
                            <img :src="`${art}/${item.file}.webp`" :alt="`${season} ${item.label}`" loading="lazy">
                            <figcaption>{{ item.label }}</figcaption>
                        </figure>
                    </div>
                </div>
            </section>

            <section id="takeaways">
                <h2>TAKEAWAYS</h2>
                <div class="takeaway-grid">
                    <div class="takeaway-card">
                        <span class="takeaway-num">01</span><h3>One system, four moods</h3>
                        <p>Same mechanics; each season has its own palette and music.</p>
                    </div>
                    <div class="takeaway-card">
                        <span class="takeaway-num">02</span><h3>Art, code and sound together</h3>
                        <p>Doing art, code and music myself kept the pace calm.</p>
                    </div>
                </div>
            </section>
        </ProjectStory>
  <SiteFooter />
</template>

<script setup>
const art = '/assets/images/projects/everstream'
const seasons = ['Spring', 'Summer', 'Autumn', 'Winter']
const seasonUI = i => [
  { file: 'menu-' + seasons[i].toLowerCase(), label: 'Menu' },
  { file: 'ui' + (5 + i), label: 'Win screen' },
  { file: 'color' + [1, 3, 2, 4][i], label: 'Color palette' }
]

useHead({
  title: 'Everstream',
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
