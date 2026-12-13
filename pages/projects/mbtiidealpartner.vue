<template>
<AppHeader />

        <div class="content">
            <!-- Cover, at the very top of the page. -->
            <img class="hero-image" src="/assets/images/projects/mbti/cover.webp" alt="interTabs">

            <div class="project-header-container">
                <div class="project-header">
                    <p class="project-year">2025</p>
                    <h1>MBTI Ideal Partner</h1>
                    <h3>A WeChat Mini Program that helps users find their ideal MBTI partner.</h3>
                </div>
                <div class="button-container">
                    <button class="button">Try on Wechat</button>
                    <img class="qrcode-image" src="/assets/images/projects/mbti/qrcode.webp" alt="MBTI Ideal Partner">
                </div>
            </div>

            <div class="key-info">
                <div class="key-info-item">
                    <h3>Timeline</h3>
                    <p>FEB 2025 - JUL 2025</p>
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



            <!-- Overview -->
            <section>
                <h2>OVERVIEW</h2>
                <p class="story overview-intro">A WeChat Mini Program that finds your ideal MBTI partner through <span class="kw">playful code and art</span>. <span class="kw">2,000+ users, 500+ likes</span>.
                        </p>
                
                <div class="overview-container">

                    <div class="overview-content-container">
                        <div class="overview-content">

                            <div class="overview-card-container">

                                <div class="overview-card">
                                    <div class="overview-card-title">
                                        <h4>01</h4>
                                        <h3>Leadership</h3>
                                    </div>
                                    <p>Led the team from research to launch.</p>
                                </div>
                                <div class="overview-card">
                                    <div class="overview-card-title">
                                        <h4>02</h4>
                                        <h3>Design</h3>
                                    </div>
                                    <p>Visuals, characters and UI.</p>
                                </div>
                                <div class="overview-card">
                                    <div class="overview-card-title">
                                        <h4>03</h4>
                                        <h3>Development</h3>

                                    </div>
                                    <p>Front end and CSS animation.</p>
                                </div>
                                <div class="overview-card">
                                    <div class="overview-card-title">
                                        <h4>04</h4>
                                        <h3>Concept & UX</h3>
                                    </div>
                                    <p>Concept, psychology and flow.</p>
                                </div>
                            </div>
                            <div class="overview-image-container"
                                onclick="window.open('https://youtube.com/shorts/xU0D0vRQFwU', '_blank')">
                                <video class="overview-image" src="/assets/images/projects/mbti/video.mp4"
                                    alt="overview" autoplay muted loop></video>
                            </div>
                        </div>

                    </div>
                    <!-- <div class="overview-image-container"
                        onclick="window.open('https://youtube.com/shorts/xU0D0vRQFwU', '_blank')">
                        <video class="overview-image" src="/assets/images/projects/mbti/video.mp4" alt="overview"
                            autoplay muted loop></video>
                    </div> -->
                </div>

            </section>

            <!-- VISUAL Design -->
            <section>
                <h2>VISUAL DESIGN</h2>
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

            <!-- UIUX -->
            <section>
                <div class="visual-design-container">
                    <div>
                        <h2>FRONTEND DESIGN & DEV</h2>

                        <p>CSS animation keeps the flow playful and smooth.</p>
                        <br>
                        <img src="/assets/images/projects/mbti/dev.webp" alt="visual design">
                    </div>

                    <img src="/assets/images/projects/mbti/ui.webp" alt="visual design">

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
        </div>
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
