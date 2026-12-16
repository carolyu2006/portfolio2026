<template>
<AppHeader />

        <ProjectStory class="case-albertplus">
            <template #cover>
              <img class="hero-image" src="/assets/images/projects/albertplus/cover.webp" alt="Albert Plus">
            </template>
            <template #intro>
              <div class="project-header-container">
                  <div class="project-header">
                      <p class="project-year">2025</p>
                      <h1>Albert Plus</h1>
                      <h3>Redesigning NYU Albert so course search and planning happen in one flow.</h3>
                  </div>
                  <ProjectWebsiteLink href="https://www.figma.com/proto/7yjtGk13BUvr7oNGfl6HPI/Albert-Plus?page-id=1%3A83&node-id=371-5836&viewport=404%2C-2415%2C0.16&scaling=scale-down&content-scaling=fixed&starting-point-node-id=371%3A6071" label="View prototype" />
              </div>

              <div class="key-info">
                  <div class="key-info-item">
                      <h3>Timeline</h3>
                      <p>Sep – Dec 2025</p>
                  </div>
                  <div class="key-info-item">
                      <h3>Team</h3>
                      <p>Case study w/ Charles Zhang</p>
                      <p>Tech@NYU Dev Team</p>
                  </div>
                  <div class="key-info-item">
                      <h3>Role</h3>
                      <p>Designer & Frontend Developer</p>

                  </div>
                  <div class="key-info-item">
                      <h3>Skills</h3>
                      <p> Figma, Typescript, Next.js, Convex </p>
                  </div>
              </div>
            </template>

            <section>
                <h2>OVERVIEW</h2>
                <p class="story overview-summary">Albert Plus brings <span class="kw">course search, class details and scheduling</span> together for NYU students. As they browse, they can compare meeting times with the classes they’ve already picked. A scheduling conflict becomes visible while they still have other sections to choose from.</p>
                <ProjectContribution :items="[
                  ['Student Interviews', 'Spoke with 20+ NYU students.'],
                  ['Registration Research', 'Identified where students struggled to register.'],
                  ['Course Selection', 'Redesigned how students choose classes.'],
                  ['Frontend Development', 'Helped build the course selection interface.'],
                ]" />
            </section>

            <section>
                <h2>PROBLEMS</h2>
                <div class="problem-grid">
                    <div class="problem-item">
                        <img src="/assets/images/projects/albertplus/issue.webp" alt="Albert course search with 15+ filter dropdowns">
                        <h3>Search Is a Maze</h3>
                        <p>Fifteen dropdowns, then a plain text list.</p>
                    <a class="case-jump" href="#search">See the redesign · Search ↓</a>
                    </div>
                    <div class="problem-item">
                        <img src="/assets/images/projects/albertplus/issue2.webp" alt="Albert course detail in a pop-up">
                        <h3>Too Much Noise</h3>
                        <p>Dense text and pop-ups on every course.</p>
                    <a class="case-jump" href="#details">See the redesign · Course details ↓</a>
                    </div>
                </div>
                <p class="story problem-line"><strong>No Plan Ahead.</strong> No way to see what’s left to take.</p>
                    <a class="case-jump" href="#plan">See the redesign · Four-year plan ↓</a>
                <p class="story problem-line"><strong>No Calendar Preview.</strong> Clashes show up only after registering.</p>
            </section>

            <section>
                <h2 data-short="Research">PRODUCT RESEARCH</h2>
                <p class="story">Students built their own fixes. I studied the two most used.</p>
                <div class="problem-grid">
                    <div class="problem-item">
                        <img src="/assets/images/projects/albertplus/issue3.webp" alt="Einstein course search and course detail">
                        <h3>Einstein (NYU)</h3>
                        <p>Cleaner list and a built-in timetable, but loud cards and no conflict warnings.</p>
                    </div>
                    <div class="problem-item">
                        <img src="/assets/images/projects/albertplus/issue-5.webp" alt="Paper four-year plan">
                        <h3>Paper (Northwestern)</h3>
                        <p>Smart drag-and-drop planning, but dense screens that feel like two products.</p>
                    </div>
                </div>
                <p class="story">Students want <span class="kw">planning and scheduling together</span>. Neither tool connects them.</p>
            </section>

            <!-- Features -->
            <section id="features">
                <h2>SOLUTION</h2>
                <div class="features-container-wrapper">
                    <div class="features-container" id="search">
                        <div class="feature-item">
                            <video autoplay muted loop playsinline>
                                <source src="/assets/images/projects/albertplus/feature3.mp4" type="video/mp4">
                            </video>
                        </div>
                        <div class="feature-description">
                            <h3>Smart Course Search</h3>
                            <p>Browse by school and major, or search and filter.</p>
                        </div>
                    </div>

                    <div class="features-container" id="details">
                        <div class="feature-item">
                            <video autoplay muted loop playsinline>
                                <source src="/assets/images/projects/albertplus/feature2.mp4" type="video/mp4">
                            </video>
                        </div>
                        <div class="feature-description">
                            <h3>AI-powered course detail & Save courses</h3>
                            <p>All course info in one place, with an AI summary.</p>
                        </div>
                    </div>

                    <div class="features-container" id="schedule">
                        <div class="feature-item">
                            <video autoplay muted loop playsinline>
                                <source src="/assets/images/projects/albertplus/feature4.mp4" type="video/mp4">
                            </video>
                        </div>
                        <div class="feature-description">
                            <h3>Time Table Builder</h3>
                            <p>Build and compare schedules side by side.</p>
                        </div>
                    </div>

                    <div class="features-container" id="plan">
                        <div class="feature-item">
                            <video autoplay muted loop playsinline>
                                <source src="/assets/images/projects/albertplus/feature1.mp4" type="video/mp4">
                            </video>
                        </div>
                        <div class="feature-description">
                            <h3>4 Year Plan Builder</h3>
                            <p>Plan four years and check you’re on track to graduate.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section>

                <h2 data-short="Prototype">FIGMA PROTOTYPE</h2>
                <iframe style="border: 1px solid rgba(0, 0, 0, 0.1); width: 100%; height: 75vh;"
                    src="https://embed.figma.com/proto/7yjtGk13BUvr7oNGfl6HPI/Albert-Plus?page-id=1%3A83&node-id=371-5836&viewport=404%2C-2415%2C0.16&scaling=scale-down&content-scaling=fixed&starting-point-node-id=371%3A6071&embed-host=share"
                    loading="lazy" allowfullscreen></iframe>
            </section>

            <section id="takeaways">
                <h2>TAKEAWAYS</h2>
                <div class="takeaway-grid">
                    <div class="takeaway-card">
                        <span class="takeaway-num">01</span><h3>Fragmented flows are the real problem</h3>
                        <p>Albert has the features. They’re just split across pages.</p>
                    </div>
                    <div class="takeaway-card">
                        <span class="takeaway-num">02</span><h3>Design as flow reorganization</h3>
                        <p>Search and schedule side by side make decisions faster.</p>
                    </div>
                </div>
            </section>

        </ProjectStory>
  <SiteFooter />
</template>

<script setup>
useHead({
  title: 'Albert Plus',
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
