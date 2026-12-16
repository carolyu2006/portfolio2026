<template>
<AppHeader />

        <ProjectStory class="case-intertabs">
            <template #cover>
              <img class="hero-image" src="/assets/images/projects/intertabs/cover2.webp" alt="interTabs">
            </template>
            <template #intro>
              <div class="project-header-container">
                  <div class="project-header">
                      <p class="project-year">2025</p>
                      <h1>interTabs</h1>
                      <h3>Save a window of tabs as a session, let AI label it and reopen it in one click.</h3>
                      <h3 class="project-award">HOF Hack 2025 · 1st Place · Best UI/UX · Best Beginner Hack</h3>
                  </div>
                  <ProjectWebsiteLink href="https://www.intertabs.com/" />
              </div>

              <div class="key-info">
                  <div class="key-info-item">
                      <h3>Timeline</h3>
                      <p>May – Aug 2025</p>
                  </div>
                  <div class="key-info-item">
                      <h3>Team</h3>
                      <p>4 members</p>
                  </div>
                  <div class="key-info-item">
                      <h3>Role</h3>
                      <p>Lead Designer & Frontend Developer</p>

                  </div>
                  <div class="key-info-item">
                      <h3>Skills</h3>
                      <p>Figma, HTML, CSS, JavaScript, Adobe After Effects</p>
                  </div>
              </div>
            </template>

            <!-- Overview -->
            <section>
                <h2>OVERVIEW</h2>
                <div class="intertabs-overview-pair">
                    <p class="story overview-summary">I built interTabs with three teammates at HOF Hack 2025. We wanted to make it easy to put a project away without losing the tabs we’d need later. I led the design of the Chrome extension and built the landing page. We later launched on the Chrome Web Store through <a href="https://interfinity.tech/" target="_blank" rel="noopener noreferrer">interfinity Limited</a>.</p>
                    <a href="https://devpost.com/software/intertabs" target="_blank" rel="noopener noreferrer">
                        <img src="/assets/images/projects/intertabs/hofHack.webp" alt="HOF Hack awards on Devpost">
                    </a>
                </div>
                <ProjectContribution :items="[
                  ['Interface Design', 'Prototyped the extension and website in Figma.'],
                  ['Frontend Development', 'Built the landing page.'],
                  ['Marketing', 'Created launch graphics and product videos.'],
                  ['Design Research', 'Interviewed 20+ people about how they use tabs.'],
                ]" />
            </section>
            <section>
                <h2 data-short="Demo">VIDEO DEMO</h2>
                <iframe loading="lazy" src="https://www.youtube.com/embed/2bHR0zIa2yA" title="interTabs product demo" frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen>
                </iframe>
            </section>

            <section>
                <h2>RESEARCH</h2>
                <p class="story">How do you close a window today and pick up exactly where you left off tomorrow?</p>
                <div class="it-research">
                    <div>
                        <span class="it-label">20+ interviews</span>
                        <h3>Why tabs stay open</h3>
                        <p>I spoke with browser users about how they switch between projects. Keeping tabs open gave people a way back to unfinished work. As the tabs piled up, that same habit made it harder to find anything.</p>
                    </div>
                    <img src="/assets/images/projects/intertabs/problem.webp" alt="Several crowded browser windows with tabs reduced to tiny icons">
                </div>
                <div class="it-quotes">
                    <div v-for="([title, quote], i) in findings" :key="title">
                        <span class="it-label">0{{ i + 1 }}</span>
                        <h3>{{ title }}</h3>
                        <blockquote>“{{ quote }}”</blockquote>
                    </div>
                </div>
            </section>

            <section id="features">
                <h2>SOLUTION</h2>
                <p class="story">I designed the extension around a session, a group of tabs you can name, close and reopen together.</p>
                <div class="it-features">
                    <figure v-for="([id, title, text, alt], i) in features" :id="id" :key="id">
                        <img :src="`/assets/images/projects/intertabs/${id}.webp`" :alt="alt" loading="lazy">
                        <figcaption>
                            <span class="it-label">0{{ i + 1 }} / 04</span>
                            <h3>{{ title }}</h3>
                            <p>{{ text }}</p>
                        </figcaption>
                    </figure>
                </div>
            </section>

            <!-- Impact -->
            <section>
                <h2>IMPACT</h2>
                <p class="story">Featured across launch platforms.</p>
                <div class="impact-badges">
                    <a href="https://fazier.com/launches/intertabs" target="_blank" rel="noopener noreferrer"
                        class="impact-badge" aria-label="interTabs on Fazier – #1 Product of the Day">
                        <img src="/assets/images/projects/intertabs/embed_image.svg" alt="Fazier #1 Product of the Day">
                    </a>
                    <a href="https://www.producthunt.com/products/intertabs?utm_source=badge-featured&utm_medium=badge&utm_source=badge-intertabs"
                        target="_blank" rel="noopener noreferrer" class="impact-badge"
                        aria-label="interTabs on Product Hunt">
                        <img src="/assets/images/projects/intertabs/featured.svg" alt="Featured on Product Hunt">
                    </a>
                    <a href="https://startupfa.me/s/intertabs?utm_source=intertabs.com" target="_blank"
                        rel="noopener noreferrer" class="impact-badge" aria-label="interTabs on Startup Fame">
                        <img src="/assets/images/projects/intertabs/light.webp" alt="interTabs on Startup Fame">
                    </a>
                </div>
                <div class="impact-feedback">
                    <div class="impact-feedback-item">
                        <img src="/assets/images/projects/intertabs/feedback1.webp" alt="User feedback – MCP Explorer">
                    </div>
                    <div class="impact-feedback-item">
                        <img src="/assets/images/projects/intertabs/feedback5.webp" alt="User feedback – Subhadip Saha">
                    </div>
                    <div class="impact-feedback-item">
                        <img src="/assets/images/projects/intertabs/feedback6.webp"
                            alt="User feedback – Iyobosa Rehoboth">
                    </div>
                    <div class="impact-feedback-item">
                        <img src="/assets/images/projects/intertabs/feedback8.webp"
                            alt="User feedback – contactnucandleco">
                    </div>
                    <div class="impact-feedback-item">
                        <img src="/assets/images/projects/intertabs/feedback2.webp" alt="User feedback – Yongjie Xie">
                    </div>
                    <div class="impact-feedback-item">
                        <img src="/assets/images/projects/intertabs/feedback3.webp" alt="User feedback – Victor Reztune">
                    </div>
                    <div class="impact-feedback-item">
                        <img src="/assets/images/projects/intertabs/feedback4 copy.webp"
                            alt="User feedback – Aerosend ai">
                    </div>
                    <div class="impact-feedback-item">
                        <img src="/assets/images/projects/intertabs/feedback4.webp" alt="User feedback – Aifindbag Team">
                    </div>
                </div>
            </section>


            <!-- Process -->
            <section class="process-section">
                <h2>PROCESS</h2>

                <div class="it-step">
                    <span class="it-label">01 · Market research</span>
                    <h3>How much work does organizing take?</h3>
                    <p>I compared how other extensions save and retrieve tabs. I wanted someone in the middle of a task to be able to save a window without first setting up folders or rules.</p>
                </div>
                <img class="content-wide it-market-research" src="/assets/images/projects/intertabs/research1.webp" alt="Comparison of three tab managers and their strengths and weaknesses">

                <div class="it-step">
                    <span class="it-label">02 · Prototyping</span>
                    <h3>Testing the flow in a real browser</h3>
                    <p>I moved between Figma and the working extension to check how quickly I could scan session names, find a group and reopen its tabs.</p>
                </div>
                <div class="process-layout">
                    <div class="process-figma">
                        <img src="/assets/images/projects/intertabs/process-fgma.webp"
                            alt="interTabs Figma exploration and design process">
                    </div>

                    <div class="process-supporting-images">
                        <img src="/assets/images/projects/intertabs/process.webp"
                            alt="interTabs extension testing on laptop">
                        <img src="/assets/images/projects/intertabs/process2.webp"
                            alt="interTabs interface review in Figma">
                    </div>
                </div>

                <div class="it-step">
                    <span class="it-label">03 · Visual design</span>
                    <h3>A folder you can recognize at a glance</h3>
                    <p>I carried the folder shape from the logo into the session list. Color helps distinguish groups in both light and dark mode.</p>
                </div>
                <img class="content-wide" src="/assets/images/projects/intertabs/logodesign.webp" alt="Folder logo and color variations">

                <div class="visual-design-container">
                    <img src="/assets/images/projects/intertabs/color_l.webp" alt="Light theme palette">
                    <img src="/assets/images/projects/intertabs/color_d.webp" alt="Dark theme palette">

                    <img src="/assets/images/projects/intertabs/intertabs_l.webp" alt="Light mode interface">
                    <img src="/assets/images/projects/intertabs/intertabs_d.webp" alt="Dark mode interface">
                </div>

                <div class="it-step">
                    <span class="it-label">04 · Design decisions</span>
                    <h3>What earned a place in the popup?</h3>
                    <p>I kept three actions close at hand. Save a group, edit its suggested name, or reopen it. I cut custom AI grouping rules and save-before-close reminders because both asked people to stop and manage the extension.</p>
                </div>
            </section>
            <section id="takeaways">
                <h2>TAKEAWAYS</h2>
                <div class="takeaway-grid">
                    <div class="takeaway-card">
                        <span class="takeaway-num">01</span><h3>Design for the return</h3>
                        <p>Saving a window is only half the job. The real test is whether someone can recognize it a week later.</p>
                    </div>
                    <div class="takeaway-card">
                        <span class="takeaway-num">02</span><h3>Let people correct the AI</h3>
                        <p>A suggested name saves a decision when it fits. Keeping edit one click away matters just as much when it doesn’t.</p>
                    </div>
                </div>
            </section>
        </ProjectStory>
  <SiteFooter />
</template>

<script setup>
const findings = [
  ['Finding a tab', 'The biggest problem is that there are too many tabs and I can’t find the one I need.'],
  ['Closing a window', 'Tabs need to be reused for certain projects or classes, so we don’t want to close them. But they just pile up.'],
  ['Working with the clutter', 'There are so many tabs open, slowing down both me and the computer.']
]

const features = [
  ['feature2', 'Save a window', 'Keep a set of tabs together and reopen the whole session in one click.', 'Saving open tabs as a session in the extension popup'],
  ['feature4', 'Give it a name', 'AI suggests a name based on the tabs. Edit it to match how you remember the project.', 'Editing a suggested session name'],
  ['feature5', 'Start with a goal', 'Describe what you want to do, like “learn coding,” to start a new session with AI.', 'A new session prompt with a coding resource open behind it'],
  ['feature6', 'Sort an existing window', 'When several projects share one window, organize the open tabs into separate sessions in one click.', 'Open tabs organized into color-coded sessions']
]


useHead({
  title: 'interTabs',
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
.it-market-research { background-color: var(--color-surface); }
.it-research, .it-quotes, .it-features {
    display: grid;
    width: 100%;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 36px 28px;
    margin-top: 24px;
}
.it-research { align-items: center; }
.it-quotes { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.it-quotes > div, .it-step {
    border-top: 1px solid var(--color-line);
    padding-top: 16px;
}
.it-step { width: 100%; margin: 32px 0 12px; }
.it-step:first-of-type { margin-top: 4px; }
.it-label { font: 14px/1.4 var(--font-mono); color: var(--color-gray); }
.case-intertabs :is(.it-research,.it-features,.it-quotes,.it-step) h3 {
    font: 700 21px/1.25 var(--font-body);
    letter-spacing: -.015em;
    margin: 6px 0 8px;
    text-wrap: balance;
}
.case-intertabs :is(.it-research,.it-features,.it-quotes,.it-step) :is(p,blockquote) {
    margin: 0;
    max-width: 72ch;
    font: 16px/1.55 var(--font-body);
    color: #595959;
    text-wrap: pretty;
}
.it-research img, .it-features img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: contain;
}
.it-features { grid-template-columns: minmax(0, 1fr); }
.it-features figure {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(24px, 4vw, 48px);
    margin: 0;
}
.it-features img { aspect-ratio: 3/2; }
#feature2 img { background: linear-gradient(150deg, #FFEB99, #BBF6C6); }
#feature4 img { background: linear-gradient(150deg, #BBF6C6, #B2F5F5); }
#feature5 img { background: linear-gradient(150deg, #B2F5F5, #A8DAFF); }
#feature6 img { background: linear-gradient(150deg, #A8DAFF, #D4BDFF); }
@media (max-width: 760px) {
    .it-features figure { grid-template-columns: minmax(0, 1fr); gap: 16px; }
}
.intertabs-overview-pair a { color: inherit; text-underline-offset: 3px; }
@media (max-width: 760px) {
    .it-research, .it-quotes, .it-features { grid-template-columns: minmax(0, 1fr); gap: 22px; }
}

.intertabs-overview-pair {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 28%);
    align-items: start;
    gap: clamp(20px, 4vw, 48px);
}

.intertabs-overview-pair img {
    display: block;
    width: 100%;
    height: auto;
}

@media (max-width: 760px) {
    .intertabs-overview-pair {
        grid-template-columns: minmax(0, 1fr);
    }

    .intertabs-overview-pair img {
        max-width: 240px;
    }
}
</style>
