<template>
<AppHeader />

        <div class="content">
            <!-- Cover, at the very top of the page. -->
            <img class="hero-image" src="/assets/images/projects/intertabs/cover2.webp" alt="interTabs">

            <div class="project-header-container">
                <div class="project-header">
                    <p class="project-year">2025</p>
                    <h1>interTabs</h1>
                    <h3>An AI-powered Chrome extension that manages your tabs.</h3>
                    <h3 class="project-award">1st Place & Best UI/UX at HOF Hack 2025</h3>
                </div>
                <div class="button-container">
                    <a class="icon-link" href="https://www.intertabs.com/" target="_blank" rel="noopener"
                        aria-label="View official website" title="View official website">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M14 4h6v6" />
                            <path d="M20 4 10 14" />
                            <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                        </svg>
                    </a>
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
                    <p>MAY 2025 - AUG 2025</p>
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


            <!-- Overview -->
            <section>
                <h2>OVERVIEW</h2>
                <p class="story overview-intro">Built at HOF Hack 2025 by a team of 4, winning <span class="kw">1st Place, Best UI/UX and Best Beginner Hack</span>. <br>Later launched on the Chrome Web Store by
                    <a href="https://interfinity.tech/" target="_blank"
                        style="color: var(--kw); font-size: 18px; font-family: var(--font-display); font-weight: 600;">interfinity
                        Limited</a>.
                </p>
                

                <div class="overview-container">
                    <div class="overview-card-container">
                        <div class="overview-card">
                            <div class="overview-card-title">
                                <h4>01</h4>
                                <h3>Design & Prototype</h3>
                            </div>
                            <p>Extension and website UI.</p>
                        </div>
                        <div class="overview-card">
                            <div class="overview-card-title">
                                <h4>02</h4>
                                <h3> Frontend Dev</h3>
                            </div>
                            <p>Built the landing page.</p>
                        </div>
                        <div class="overview-card">
                            <div class="overview-card-title">
                                <h4>03</h4>
                                <h3>Marketing</h3>

                            </div>
                            <p>Launch materials and product videos.</p>
                        </div>
                        <div class="overview-card">
                            <div class="overview-card-title">
                                <h4>04</h4>
                                <h3>Design Research</h3>
                            </div>
                            <p>User needs and pain points.</p>
                        </div>
                    </div>
                    <div class="overview-image-container"
                        onclick="window.open('https://devpost.com/software/intertabs', '_blank')">
                        <img class="overview-image" src="/assets/images/projects/intertabs/hofHack.webp" alt="overview">
                    </div>
                </div>

            </section>
            <!-- Problem statement -->
            <div class="problem-statement-container">
                <div class="problem-statement">
                    <span class="statement-label">Research question</span>
                    <h3>How can we help browser users to manage tabs more efficiently?</h3>
                    <p class="statement-note"><b>Target audience:</b> students, office workers, researchers.</p>
                </div>
            </div>

            <!-- Problem research -->
            <section>
                <h2>PROBLEMS</h2>
                <p class="story">I <span class="kw">interviewed 20+ browser users</span>. Three problems feed each other:</p>
                <div class="analysis-block"
                    style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start;">
                    <div class="analysis-items-grid">
                        <div class="analysis-item analysis-item-bad">
                            <h3>Can’t Find the Tab</h3>
                            <p>“The biggest problem is that there are too many tabs and I can’t find the one I need.”
                            </p>
                        </div>
                        <div class="analysis-item analysis-item-bad">
                            <h3>Afraid to Close Tabs</h3>
                            <p>“Tabs need to be reused for certain projects or classes, so we don’t want to close them.
                                But they just pile up.”</p>
                        </div>
                        <div class="analysis-item analysis-item-bad">
                            <h3>Slowing Everything Down</h3>
                            <p>“There are so many tabs open, slowing down both me and the computer.”</p>
                        </div>
                    </div>
                    <div class="analysis-images single" style="margin-bottom: 0;">
                        <img src="/assets/images/projects/intertabs/problem.webp" alt="Tab overload problem">
                    </div>
                </div>
            </section>
            <!-- Features -->
            <section id="features">
                <h2>SOLUTION</h2>
                <div class="features-container-wrapper">
                    <div class="features-container">
                        <div class="feature-item" id="feature2">
                            <img src="/assets/images/projects/intertabs/feature2.webp" alt="overview">
                        </div>
                        <div class="feature-description">
                            <h3>Save Tabs as Sessions </h3>
                            <p>Save open tabs as a Session and reopen it anytime, so you never have to close tabs you’ll need later.</p>
                        </div>
                    </div>

                    <div class="features-container">
                        <div class="feature-item" id="feature4">
                            <img src="/assets/images/projects/intertabs/feature4.webp" alt="overview">
                        </div>
                        <div class="feature-description">
                            <h3>Smart Labeling </h3>
                            <p>AI names each Session from its content, so the right tab is easy to find. Edit anytime.</p>
                        </div>
                    </div>
                    <div class="features-container">
                        <div class="feature-item" id="feature5">
                            <img src="/assets/images/projects/intertabs/feature5.webp" alt="overview">
                        </div>
                        <div class="feature-description">
                            <h3>Start New Sessions with AI </h3>
                            <p>AI sorts a crowded window into groups, before tab overload slows you and your device down.</p>
                        </div>
                    </div>
                    <div class="features-container">
                        <div class="feature-item" id="feature6">
                            <img src="/assets/images/projects/intertabs/feature6.webp" alt="overview">
                        </div>
                        <div class="feature-description">
                            <h3>One-click Organize </h3>
                            <p>Every open tab into Sessions in one click, simpler than other tab managers.</p>
                        </div>
                    </div>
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
                <br>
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
                <br>

                <h3>MARKET RESEARCH</h3>
                <p>No existing extension sorted tabs simply and smartly.</p>
                <img class="project-wide-image" src="/assets/images/projects/intertabs/research1.webp"
                    alt="design research" style="background-color: #f8f8f8;">
                <br>
                <br>

                <div class="problem-statement-container">
                    <div class="problem-statement">
                        <span class="statement-label">Key finding</span>
                        <h3>A simple tool that groups tabs the way each user needs.</h3>
                    </div>
                </div>
                <br>

                <br>
                <h3>Prototype, test, iterate.</h3>
                <p>From Figma to real-world testing, I iterated on structure, flow and visuals.</p>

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
                <br>

                <h3>VISUAL DESIGN</h3>
                <img class="content-wide" src="/assets/images/projects/intertabs/logodesign.webp" alt="visual design">

                <div class="visual-design-container">
                    <img src="/assets/images/projects/intertabs/color_l.webp" alt="visual design">
                    <img src="/assets/images/projects/intertabs/color_d.webp" alt="visual design">

                    <img src="/assets/images/projects/intertabs/intertabs_l.webp" alt="visual design">
                    <img src="/assets/images/projects/intertabs/intertabs_d.webp" alt="visual design">
                </div>

                <br>
                <h2>DESIGN DECISIONS</h2>
                <p class="story">What to build, and what to cut.</p>

                <div class="card-row">
                    <div class="overview-card">
                        <div class="overview-card-title"><h4>01</h4><h3>Information Architecture</h3></div>
                        <p>Tabs in groups, not one flat list.</p>
                    </div>
                    <div class="overview-card">
                        <div class="overview-card-title"><h4>02</h4><h3>Reducing Switching Cost</h3></div>
                        <p>Find the right tab at a glance.</p>
                    </div>
                    <div class="overview-card">
                        <div class="overview-card-title"><h4>03</h4><h3>Lightweight &amp; Non-Intrusive</h3></div>
                        <p>No visual noise, no extra prompts.</p>
                    </div>
                </div>
                <br>

                <p><b style="margin-right: 10px;">What got cut:</b> custom AI grouping rules and save-before-close reminders. Both added friction.</p>

            </section>
            <section>
                <h2>VIDEO DEMO</h2>
                <iframe src="https://www.youtube.com/embed/2bHR0zIa2yA" title="YouTube video player" frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen>
                </iframe>
            </section>

            <section id="takeaways">
                <h2>TAKEAWAYS</h2>
                <div class="takeaway-grid">
                    <div class="takeaway-card">
                        <span class="takeaway-num">01</span><h3>The core tradeoff</h3>
                        <p>A simple tool used daily beats a full-featured one that feels like a chore.</p>
                    </div>
                    <div class="takeaway-card">
                        <span class="takeaway-num">02</span><h3>Design value = faster decisions</h3>
                        <p>Every choice had to help the user decide less.</p>
                    </div>
                </div>
            </section>
        </div>
  <SiteFooter />
</template>

<script setup>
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
