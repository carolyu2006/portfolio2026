<template>
<AppHeader />

        <ProjectStory class="case-paletteu">
            <template #cover>
              <video class="hero-image" src="/assets/images/projects/paletteu/cover.mp4" alt="Palette U" autoplay muted loop playsinline preload="metadata"></video>
            </template>
            <template #intro>
              <div class="project-header-container">
                  <div class="project-header">
                      <p class="project-year">2025</p>
                      <h1>Palette U</h1>
                      <h3>A website that stores your memories in a 3D memory palace.</h3>
                  </div>
                  <ProjectWebsiteLink href="https://palette-u.carolyuuu.com/" />
                  <div class="button-container"><a href="#demo">Watch demo ↓</a></div>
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
                      <p>UI/UX Designer & Project Manager & Full-Stack Developer & Marketing</p>
                  </div>
                  <div class="key-info-item">
                      <h3>Skills</h3>
                      <p>Three.js, HTML / CSS, JavaScript, Blender, Figma, Express.js, SQL</p>
                  </div>
              </div>
            </template>

            <!-- Overview -->
            <section>
                <h2>OVERVIEW</h2>
                <p class="story overview-summary">Palette U began as an NYU course project and grew into a <span class="kw">3D journal</span> where people revisit memories on virtual islands. Each island groups photos and journal entries around a person or place. To revisit a day with a friend, you can explore the memories you share even if you’ve forgotten the date.</p>
                <ProjectContribution :items="[
                  ['UI/UX Design & 3D Modeling', 'Website UI, logo, and 3D islands in Blender.'],
                  ['Frontend Development & Three.js', 'Three.js visuals and interaction.'],
                  ['Backend Development', 'Express.js and MySQL storage.'],
                  ['Research & Marketing', 'Research and promotion, 2000+ views.'],
                ]" />
            </section>


            <!-- Problem statement -->
            <div class="problem-statement-container">
                <div class="problem-statement">
                    <span class="statement-label">Research question</span>
                    <h3>How to store memories in a more convenient and meaningful way?</h3>
                    <p class="statement-note"><b>Target audience:</b> young people who like to journal.</p>
                </div>
            </div>

            <!-- Problem research -->
            <section>
                <h2>PROBLEMS</h2>
                <p class="story">Life moves fast, and the <span class="kw">moments that matter quietly fade</span>.</p>
                </br>
                <h3>User Research</h3>

                <p>I ran <b>20+ user interviews</b> on how people keep memories.</p>

                <div class="interview-insights-container">
                    <div class="interview-insight-card">
                        <h3>MEMORY IS RELATIONAL</h3>
                        <ul>
                            <li>Memories are most meaningful when tied to <b>people and relationships</b></li>
                            
                            <li>Small triggers (a song, a drink) spark a whole wave of nostalgia</li>
                        </ul>
                    </div>
                    <div class="interview-insight-card">
                        <h3>CONTEXT & ORGANIZATION MATTER</h3>
                        <ul>
                            <li>Users think in categories — <b>by person, place, or life stage</b></li>
                            <li>A timeline view helps users navigate rather than just scroll</li>
                            
                        </ul>
                    </div>
                    <div class="interview-insight-card">
                        <h3>FRICTION KILLS THE HABIT</h3>
                        <ul>
                            <li>People are too busy for lengthy journaling rituals</li>
                            
                            <li>Even a single random photo can revive a full memory</li>
                        </ul>
                    </div>
                </div>
            </section>

            <!-- User Research -->
            <!-- <section>
                <h2>USER RESEARCH</h2>
                <h3>
                    Researched on existing memory related apps 
                </h3>
                <img class="project-wide-image" src="/assets/images/projects/paletteu/research1.webp"
                    alt="design research" style="background-color: #f8f8f8;">
            </section> -->

            <section id="sec-market-research">
                <h2>RESEARCH</h2>
                <h3>Market research</h3>
                <p class="story">I compared how memory apps let people add a memory, organize it and find it again. What would those actions look like in a 3D world?</p>
                <img class="project-wide-image" src="/assets/images/projects/paletteu/research1.webp"
                    alt="Comparison of memory apps" style="background-color: #f8f8f8;">

                <div class="problem-statement-container" style="margin-block: 32px;">
                    <div class="problem-statement">
                        <span class="statement-label">Key finding</span>
                        <h3>A memory palace that’s effortless to fill and easy to explore.</h3>
                    </div>
                </div>

                <h3 id="sec-structure">Structure</h3>
                <p class="story">An island holds a collection of memories. Add a memory to an existing island or create a new one to explore.</p>
                <img class="content-wide" src="/assets/images/projects/paletteu/site_map.webp" alt="Palette U site map">
            </section>

            <!-- Visual Design -->
            <section>
                <h2 data-short="Visuals">VISUAL DESIGN</h2>
                <img class="content-wide" src="/assets/images/projects/paletteu/visual_design.webp" alt="visual design">

                <!-- <div class="visual-design-container">
                    <img class="content-wide" src="/assets/images/projects/paletteu/visual_design.webp" alt="visual design">
                </div> -->
            </section>
            <!-- Features -->
            <section id="features">
                <h2>FEATURES</h2>
                <div class="features-container-wrapper">
                    <div class="features-container-two">
                        <div class="feature-item">
                            <video class="feature-item-video" src="/assets/images/projects/paletteu/feature-memory.mp4"
                                alt="feature" autoplay muted loop></video>
                            <p>Add Memory</p>
                        </div>
                        <div class="feature-item">
                            <video class="feature-item-video" src="/assets/images/projects/paletteu/feature-view.mp4"
                                alt="feature" autoplay muted loop></video>
                            <p>View All Memories</p>
                        </div>
                    </div>
                    <div class="features-container-two">
                        <div class="feature-item">
                            <video class="feature-item-video"
                                src="/assets/images/projects/paletteu/feature-addIsland.mp4" alt="feature" autoplay
                                muted loop></video>
                            <p><b>Add Island</b> — make your own memory island.</p>
                        </div>
                        <div class="feature-item">
                            <video class="feature-item-video" src="/assets/images/projects/paletteu/feature-island.mp4"
                                alt="feature" autoplay muted loop></video>
                            <p><b>View Islands</b> — see what matters in your life.</p>
                        </div>
                    </div>
                    <div class="features-container-two">
                        <div class="feature-item">
                            <video class="feature-item-video"
                                src="/assets/images/projects/paletteu/feature-customize.mp4" alt="feature" autoplay
                                muted loop></video>
                            <p><b>Customize</b> — shape each memory your way.</p>
                        </div>
                        <div class="feature-item">
                            <video class="feature-item-video" src="/assets/images/projects/paletteu/feature-train.mp4"
                                alt="feature" autoplay muted loop></video>
                            <p><b>Memory Train</b> — random memories, brought back.</p>
                        </div>
                    </div>

                </div>
            </section>
            <!-- video -->
            <section id="demo">
                <h2 data-short="Demo">FINAL DEMO</h2>
                <iframe loading="lazy" src="https://www.youtube.com/embed/i4X9Y0rxINE" title="YouTube video player" frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen>
                </iframe>
            </section>

            <section id="takeaways">
                <h2>TAKEAWAYS</h2>
                <div class="takeaway-grid">
                    <div class="takeaway-card">
                        <span class="takeaway-num">01</span><h3>Lower the effort, keep the habit</h3>
                        <p>One photo and a line of text is enough to bring a memory back.</p>
                    </div>
                    <div class="takeaway-card">
                        <span class="takeaway-num">02</span><h3>Organize around people</h3>
                        <p>Islands group memories by people and places, the way users think.</p>
                    </div>
                </div>
            </section>
        </ProjectStory>
  <SiteFooter />
</template>

<script setup>
useHead({
  title: 'Palette U',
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
