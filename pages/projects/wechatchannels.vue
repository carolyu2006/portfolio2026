<template>
<AppHeader />


        <div class="content">
            <!-- Cover, at the very top of the page. -->
            <img class="hero-image" src="/assets/images/projects/wechat-videohao/cover.webp" alt="WeChat Channels AI case study cover">

            <div class="project-header-container">
                <div class="project-header">
                    <p class="project-year">2026</p>
                    <h1>WeChat Channels × AI</h1>
                    <h3>An AI video co-creation concept for WeChat Channels that led to a Tencent offer.</h3>
                </div>
            </div>

            <div class="key-info">
                <div class="key-info-item">
                    <h3>Timeline</h3>
                    <p>Mar 2026</p>
                </div>
                <div class="key-info-item">
                    <h3>Team</h3>
                    <p>Solo</p>
                </div>
                <div class="key-info-item">
                    <h3>Role</h3>
                    <p>Product Designer</p>
                </div>
                <div class="key-info-item">
                    <h3>Skills</h3>
                    <p>Figma, AI Product Design</p>
                </div>
            </div>



            <section>
                <h2>OVERVIEW</h2>
                <p class="story">Channels’ <span class="kw">one-tap video</span> just drops clips into a template. For a Tencent interview task, I redesigned it so <span class="kw">AI creates with the user</span>. It led to an <span class="kw">offer from Tencent</span>.</p>
            </section>

            <section>
                <h2>PROBLEMS</h2>
                <p class="story problem-line"><strong>Mechanical.</strong> Fixed templates, no story between shots.</p>
                <p class="story problem-line"><strong>Not Really Creative.</strong> It only zooms and pans existing footage.</p>
                <p class="story problem-line"><strong>It Can’t See.</strong> Music and visuals often don’t match.</p>
                <p class="story problem-line"><strong>Editing Can’t Keep Up.</strong> Weak, manual per-clip editing.</p>
            </section>

            <section>
                <h2>PRODUCT RESEARCH</h2>
                <p class="story">The two AI video tools people around me use most.</p>
                <div class="problem-grid">
                    <div class="problem-item">
                        <img src="/assets/images/projects/wechat-videohao/web/xhs.webp" alt="Xiaohongshu AI editing panel">
                        <h3>Xiaohongshu</h3>
                        <p>Good at mood, but misreads footage and gives little control.</p>
                    </div>
                    <div class="problem-item">
                        <img src="/assets/images/projects/wechat-videohao/web/capcut.webp" alt="CapCut instant AI video">
                        <h3>CapCut</h3>
                        <p>Highly automated, but heavy and hard to learn.</p>
                    </div>
                </div>
                <p class="story">The gap: AI that is <span class="kw">powerful but easy</span> and lives <span class="kw">inside the flow</span> users already know.</p>
            </section>

            <section>
                <h2>SOLUTION</h2>
                <p class="story">Two parts: <span class="kw">AI One-Tap Video</span> to start, <span class="kw">AI Editing</span> to refine.</p>
                <div class="solution-part">
                    <span class="solution-part-num">Part 1</span>
                    <h3 class="solution-part-title">AI One-Tap Video</h3>
                    <p class="story">From stitching clips into a template to <span class="kw">creating with the user</span>.</p>
                </div>
                <div class="feature-blocks">
                    <div class="feature-block">
                        <span class="feature-label">Original</span>
                        <h3>Just Auto-Stitching, Not Creation</h3>
                        <p>Pick clips, apply a template, publish. Every video looks the same.</p>
                        <img src="/assets/images/projects/wechat-videohao/web/f-original.webp" alt="Original Channels clip picker and template result" loading="lazy">
                    </div>
                    <div class="feature-block">
                        <span class="feature-label">New Approach</span>
                        <h3>From Stitching to Creating</h3>
                        <p>AI reads the clips, writes a script and adds matching shots.</p>
                        <img src="/assets/images/projects/wechat-videohao/web/f-new.webp" alt="Clip picker with the new AI button, and the generation screen" loading="lazy">
                    </div>
                    <div class="feature-block">
                        <span class="feature-label">Feature 1</span>
                        <h3>Reference Video Fusion</h3>
                        <p>Pick a saved video and AI borrows its pacing and look.</p>
                        <img src="/assets/images/projects/wechat-videohao/web/f-reference.webp" alt="Choosing a saved video as a reference" loading="lazy">
                    </div>
                    <div class="feature-block">
                        <span class="feature-label">Features 2 &amp; 3</span>
                        <h3>Write a Prompt, Choose Tags</h3>
                        <p>Describe it, tap a style, and AI matches the look.</p>
                        <img src="/assets/images/projects/wechat-videohao/web/f-prompt.webp" alt="Prompt input and style tags" loading="lazy">
                    </div>
                    <div class="feature-block">
                        <span class="feature-label">Feature 4</span>
                        <h3>AI Interprets Clips and Suggests</h3>
                        <p>AI suggests what’s missing, in a simple chat.</p>
                        <img src="/assets/images/projects/wechat-videohao/web/f-chat.webp" alt="Channels AI suggesting footage and pacing" loading="lazy">
                    </div>
                    <div class="feature-block">
                        <span class="feature-label">Feature 5</span>
                        <h3>AIGC Supplementary Clips</h3>
                        <p>Need more footage? AI makes clips in the same style.</p>
                        <img src="/assets/images/projects/wechat-videohao/web/f-clips.webp" alt="Generating, choosing and previewing AI clips" loading="lazy">
                    </div>
                </div>

                <div class="solution-part">
                    <span class="solution-part-num">Part 2</span>
                    <h3 class="solution-part-title">AI Editing</h3>
                    <p class="story">Familiar editor, AI <span class="kw">where creators get stuck</span>.</p>
                </div>
                <div class="feature-blocks">
                    <div class="feature-block">
                        <span class="feature-label">Original Editor</span>
                        <h3>Adding AI, Keeping What Works</h3>
                        <p>Every tool stays; AI Editing comes first.</p>
                        <img src="/assets/images/projects/wechat-videohao/web/f-editor.webp" alt="Editor before and after adding AI Editing" loading="lazy">
                    </div>
                    <div class="feature-block">
                        <span class="feature-label">Clip-Level Editing</span>
                        <h3>Edit a Clip by Describing It</h3>
                        <p>Select a clip, describe the change, done.</p>
                        <img src="/assets/images/projects/wechat-videohao/web/f-clipedit.webp" alt="Selecting, describing and editing a clip" loading="lazy">
                    </div>
                    <div class="feature-block">
                        <span class="feature-label">AI Decorations</span>
                        <h3>Personalized Stickers, Generated</h3>
                        <p>Say the sticker you want; AI draws it in style.</p>
                        <img src="/assets/images/projects/wechat-videohao/web/f-sticker.webp" alt="Generating stickers by voice" loading="lazy">
                    </div>
                    <div class="feature-block">
                        <span class="feature-label">Editing Assistant</span>
                        <h3>Turn Complex Editing into Simple Expression</h3>
                        <p>Chat instead of digging through menus.</p>
                        <img src="/assets/images/projects/wechat-videohao/web/f-assistant.webp" alt="Chatting with the editing assistant" loading="lazy">
                    </div>
                </div>
            </section>

            <section>
                <h2>FIGMA PROTOTYPE</h2>
                <iframe class="figma-prototype"
                    src="https://embed.figma.com/proto/fvgooKpozMN5v0OeOpOQcc/%E5%BE%AE%E4%BF%A1%E8%A7%86%E9%A2%91%E5%8F%B7?node-id=34-64&viewport=-524%2C382%2C0.12&scaling=scale-down&content-scaling=fixed&starting-point-node-id=34%3A64&page-id=34%3A63&embed-host=share"
                    loading="lazy" allowfullscreen></iframe>
            </section>

            <section id="takeaways">
                <h2>TAKEAWAYS</h2>
                <div class="takeaway-grid">
                    <div class="takeaway-card">
                        <span class="takeaway-num">01</span><h3>Protect creative ownership</h3>
                        <p>AI helps; the creator keeps the final call.</p>
                    </div>
                    <div class="takeaway-card">
                        <span class="takeaway-num">02</span><h3>Fit the existing habit</h3>
                        <p>AI lives inside the flow, not beside it.</p>
                    </div>
                    <div class="takeaway-card">
                        <span class="takeaway-num">03</span><h3>Keep AI controllable</h3>
                        <p>Every AI change is visible and adjustable.</p>
                    </div>
                    <div class="takeaway-card">
                        <span class="takeaway-num">04</span><h3>Improve taste in context</h3>
                        <p>Next, AI should learn each community’s visual style.</p>
                    </div>
                </div>
            </section>
        </div>
  <SiteFooter />
</template>

<script setup>
useHead({
  title: 'WeChat Channels · AI',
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
