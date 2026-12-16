<template>
<AppHeader />


        <ProjectStory class="case-wechatchannels">
            <template #cover>
              <img class="hero-image" src="/assets/images/projects/wechat-videohao/cover.webp" alt="WeChat Channels AI case study cover">
            </template>
            <template #intro>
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
            </template>

            <section>
                <h2>OVERVIEW</h2>
                <p class="story overview-summary">This redesign of WeChat Channels explores how creators can guide a <span class="kw">One-Tap Video</span> edit. Creators can describe the story they want before the first cut, then ask for changes to individual clips. That gives them a way to fix a moment that feels off without rebuilding the whole video. I developed it for a Tencent interview and received an <span class="kw">offer from Tencent</span>.</p>
                <ProjectContribution :items="[
                  ['Workflow Mapping', 'Traced how creators edit videos.'],
                  ['Design Research', 'Identified where creators lost control of edits.'],
                  ['First Draft', 'Designed controls for guiding the initial cut.'],
                  ['Revision Tools', 'Let creators adjust individual AI editing choices.'],
                ]" />
            </section>

            <section class="wx-research">
                <h2 data-short="Research">PRODUCT RESEARCH</h2>
                <p class="story">I compared how three video editors let creators <span class="kw">guide the first cut</span> and <span class="kw">revise a single shot</span>.</p>
                <div class="problem-grid">
                    <div class="problem-item">
                        <img src="/assets/images/projects/wechat-videohao/web/f-original.webp" alt="Channels clip picker and template preview" loading="lazy">
                        <h3>WeChat Channels</h3>
                        <p>Creators choose the clips. A template sets the pace, and changing a transition takes a manual edit.</p>
                    </div>
                    <div class="problem-item">
                        <img src="/assets/images/projects/wechat-videohao/web/xhs.webp" alt="Xiaohongshu AI editing panel">
                        <h3>Xiaohongshu</h3>
                        <p>Creators can set a mood quickly, but have few ways to correct a shot the AI misinterprets.</p>
                    </div>
                    <div class="problem-item">
                        <img src="/assets/images/projects/wechat-videohao/web/capcut.webp" alt="CapCut instant AI video">
                        <h3>CapCut</h3>
                        <p>CapCut assembles a draft automatically. To refine it, creators have to find the right tool for each edit.</p>
                    </div>
                </div>
                <p class="story wx-finding">I kept the one-tap draft and added two ways to steer it. Creators can <span class="kw">show a reference</span> before generation and <span class="kw">describe a change</span> directly on a clip afterward.</p>
            </section>

            <section>
                <h2>SOLUTION</h2>
                <figure class="wx-flow">
                    <figcaption>How the draft takes shape</figcaption>
                    <div class="wx-row">
                        <strong>Original</strong>
                        <span>Select clips</span>
                        <span>Apply template</span>
                        <span>Edit manually</span>
                    </div>
                    <div class="wx-row wx-proposed">
                        <strong>Redesign</strong>
                        <span>Choose clips and describe the style</span>
                        <span>Review the AI’s suggested sequence</span>
                        <span>Request a change to a specific clip</span>
                    </div>
                </figure>
                <div class="solution-part" id="one-tap-video">
                    <span class="solution-part-num">Part 1</span>
                    <h3 class="solution-part-title">AI One-Tap Video</h3>
                    <p class="story">A creator can set the pace with a reference video or describe a mood in a few words. The AI uses that direction to suggest a sequence and flag missing shots.</p>
                </div>
                <div class="feature-blocks">
                    <div class="feature-block">
                        <span class="feature-label">Before · Original</span>
                        <h3>The template sets the pace</h3>
                        <p>The first preview shows how the footage fits the selected template.</p>
                        <img src="/assets/images/projects/wechat-videohao/web/comparison-original.webp" alt="Original Channels clip picker and template result" loading="lazy">
                    </div>
                    <div class="feature-block">
                        <span class="feature-label">After · Concept</span>
                        <h3>The creator sets the direction</h3>
                        <p>The generation screen brings the footage, prompt and style choices together.</p>
                        <div class="wx-comparison-after">
                            <img src="/assets/images/projects/wechat-videohao/web/comparison-new.webp" alt="Clip picker with the new AI button, and the generation screen" loading="lazy">
                        </div>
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

                <div class="solution-part" id="ai-editing">
                    <span class="solution-part-num">Part 2</span>
                    <h3 class="solution-part-title">AI Editing</h3>
                    <p class="story">A creator can select a shot and describe the change directly in the editor. The rest of the draft stays in place.</p>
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
                <h2 data-short="Prototype">FIGMA PROTOTYPE</h2>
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
        </ProjectStory>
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

<style scoped>

.wx-comparison-after {
  position: relative;
  margin-top: auto;
}
.wx-comparison-after::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  backdrop-filter: grayscale(1) brightness(.38);
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 200' preserveAspectRatio='none'%3E%3Cpath fill='white' fill-rule='evenodd' d='M0 0H320V200H0Z M90 18H140Q154 18 154 32V168Q154 182 140 182H90Q76 182 76 168V32Q76 18 90 18Z M180 18H230Q244 18 244 32V168Q244 182 230 182H180Q166 182 166 168V32Q166 18 180 18Z'/%3E%3C/svg%3E") center / 100% 100%;
}
.wx-comparison-after img {
  display: block;
}

.wx-research .problem-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 24px;
}

.wx-research .problem-item img {
  aspect-ratio: 4 / 3;
  object-fit: contain;
  background: var(--color-surface);
  box-sizing: border-box;
}

@media (max-width: 768px) {
  .wx-research .problem-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

.case-wechatchannels .wx-flow {
  width: 100%;
  margin: 8px 0 0;
  border-block: 1px solid var(--color-foreground);
}

.wx-flow figcaption {
  padding: 14px 0;
  font: 14px var(--font-mono);
  color: var(--color-gray);
}

.wx-row {
  display: grid;
  grid-template-columns: 15% repeat(3, minmax(0, 1fr));
  align-items: center;
  border-top: 1px solid var(--color-line);
  padding: 20px 0;
  font: 16px/1.45 var(--font-body);
}

.wx-row strong {
  font: 600 20px var(--font-display);
  text-transform: uppercase;
}

.wx-row span {
  position: relative;
  padding-right: 42px;
  text-wrap: balance;
}

.wx-row span:last-child { padding-right: 0; }

.wx-row span + span::before {
  content: '→' / '';
  position: absolute;
  left: -32px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-gray);
}

.wx-proposed {
  background: var(--color-surface);
  font-weight: 500;
}

.wx-proposed strong {
  border-left: 3px solid var(--color-foreground);
  padding-left: 10px;
}

.wx-research .wx-finding {
  margin: 28px 0 0;
  padding-left: 18px;
  border-left: 2px solid var(--color-foreground);
}

@media (max-width: 700px) {
  .case-wechatchannels .wx-flow {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .wx-flow figcaption { grid-column: 1 / -1; }

  .wx-row {
    grid-template-columns: 1fr;
    grid-template-rows: auto repeat(3, 1fr);
    gap: 28px;
    padding: 16px 12px;
    font-size: 15px;
  }

  .wx-row span { padding: 0; align-self: stretch; }
  .wx-row span + span::before {
    content: '↓' / '';
    left: 0;
    top: -15px;
  }
}
</style>
