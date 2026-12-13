<template>
  <AppHeader />

  <div class="content">
      <!-- Cover, at the very top of the page. -->
      <img class="hero-image" src="/assets/images/projects/ai-brand-kit/cover.webp" alt="AI Brand Kit cover">

    <section class="project-header-container">
      <div class="project-header">
        <p class="project-year">2026</p>
        <h1>AI Brand Kit</h1>
        <h3>Helping an AI agent create on-brand H5 pages for TikTok Life Services.</h3>
      </div>
    </section>

    <section class="key-info" aria-label="Project details">
      <div class="key-info-item"><h3>Timeline</h3><p>2026 June - August</p></div>
      <div class="key-info-item"><h3>Team</h3><p>1 Product Manager, 3 Developers, 3 Operations</p></div>
      <div class="key-info-item"><h3>Role</h3><p>AI Product Design Intern @TikTok</p></div>
      <div class="key-info-item"><h3>Skills</h3><p>Agent Design, Prompt Engineering</p></div>
    </section>



    <section id="overview">
      <h2>OVERVIEW</h2>
      <p class="story overview-intro">A <span class="kw">two-skill workflow</span> that takes an AI agent from a campaign brief to a <span class="kw">key visual and a full H5 page</span>.</p>
      <div class="overview-container">
        <div class="overview-card-container">
          <div class="overview-card"><div class="overview-card-title"><h4>01</h4><h3>Brand Knowledge</h3></div><p>Learn the brand’s look and assets.</p></div>
          <div class="overview-card"><div class="overview-card-title"><h4>02</h4><h3>Visual Generation</h3></div><p>On-brand header images, logo included.</p></div>
          <div class="overview-card"><div class="overview-card-title"><h4>03</h4><h3>H5 Page Generation</h3></div><p>Extend the header into a full page.</p></div>
          <div class="overview-card"><div class="overview-card-title"><h4>04</h4><h3>Python Scripts</h3></div><p>Cut-outs, blending and logo placement.</p></div>
        </div>
      </div>
    </section>

    <div id="hmw" class="problem-statement-container">
      <div class="problem-statement">
        <span class="statement-label">Research question</span>
        <h3>How might we help an AI agent make on-brand H5 pages without a designer on every campaign?</h3>
      </div>
    </div>

    <section id="problem">
      <h2>PROBLEM</h2>
      <p class="story">Agent-made pages were <span class="kw">fast</span> but often <span class="kw">off-brand</span>. The skills aim for:</p>
      <div class="impact-cards">
        <div>
          <h3>Wider Adoption</h3>
          <p>Ops teams make their own pages.</p>
        </div>
        <div>
          <h3>Higher Baseline</h3>
          <p>Brand rules live in the workflow.</p>
        </div>
        <div>
          <h3>Faster Turnaround</h3>
          <p>Brief to finished page in one pass.</p>
        </div>
      </div>
    </section>

    <section id="solution">
      <h2>SOLUTION</h2>

      <div class="skill-list">
        <article class="skill-block">
          <div class="skill-info">
            <h3 class="skill-title"><span class="skill-num">01</span>Header Image Generation</h3>
            <p class="skill-summary">Turns a campaign theme into a ready-to-use Life Services key visual.</p>
            <p class="skill-steps-label">SKILL.md steps</p>
            <ol class="skill-steps">
              <li>Classify the campaign theme</li>
              <li>Draft titles, pick one</li>
              <li>Prompt from the category template</li>
              <li>Generate, then add the logo</li>
            </ol>
          </div>
          <div class="skill-visuals skill-visuals-kv">
            <img src="/assets/images/projects/ai-brand-kit/kv-04.webp" alt="Travel campaign key visual">
            <img src="/assets/images/projects/ai-brand-kit/kv-05.webp" alt="Matcha campaign key visual">
            <img src="/assets/images/projects/ai-brand-kit/kv-06.webp" alt="Tea campaign key visual">
            <img src="/assets/images/projects/ai-brand-kit/kv-07.webp" alt="Late-night food campaign key visual">
            <img src="/assets/images/projects/ai-brand-kit/kv-08.webp" alt="Summer picnic campaign key visual">
            <img src="/assets/images/projects/ai-brand-kit/kv-09.webp" alt="Beauty campaign key visual">
          </div>
        </article>
        <article class="skill-block">
          <div class="skill-info">
            <h3 class="skill-title"><span class="skill-num">02</span>H5 Page Generation</h3>
            <p class="skill-summary">Extends the approved key visual into a complete, responsive H5 page.</p>
            <p class="skill-steps-label">SKILL.md steps</p>
            <ol class="skill-steps">
              <li>Analyze the key visual</li>
              <li>Build the brand kit</li>
              <li>Choose and order modules</li>
              <li>Build in HTML and CSS, then check</li>
            </ol>
          </div>
          <div class="skill-visuals skill-visuals-h5">
            <img src="/assets/images/projects/ai-brand-kit/h5-set.webp" alt="Four generated H5 campaign pages: restaurant discovery, summer water play, winter pet travel, and spring blossom">
          </div>
        </article>
      </div>
    </section>

    <section id="process" class="process-section">
      <h2>PROCESS</h2>
      <ol class="process-steps">
        <li class="process-step">
          <h3><span class="process-step-num">01</span>LoRA vs. Skill</h3>
          <p>I tested a LoRA against a skill. <strong>The skill won</strong> on quality and brand fit.</p>
        </li>

        <li class="process-step">
          <h3><span class="process-step-num">02</span>Header Image Skill</h3>
          <div class="process-split">
            <div class="process-split-text">
              <p>One prompt chain <strong>rarely met the bar</strong> and kept repeating itself.</p>
              <p>So I wrote <strong>prompt templates per category</strong>, and the skill picks the right one.</p>
            </div>
            <figure class="process-figure">
              <img src="/assets/images/projects/ai-brand-kit/prompt-canvas.webp" alt="Working canvas showing a logo reference and category reference images fanning out into prompt threads and their generated header images">
            </figure>
          </div>
        </li>


        <li class="process-step">
          <h3><span class="process-step-num">03</span>Problem Solving</h3>
          <p>Four recurring issues, each fixed with better references, scripts or an extra step.</p>
          <!-- Element repetition: hidden for now, no supporting image yet.
          <div class="issue-item">
            <h3>Element repetition</h3>
            <p>Decorative elements repeated excessively within one composition.</p>
          </div>
          -->
          <div class="issue-grid">
            <div class="issue-item">
              <img src="/assets/images/projects/ai-brand-kit/issue-logo.webp" alt="Problem and solution for the logo: inconsistent renders beside the reference sheet of approved heart-logo treatments">
              <h3>Logo distortion</h3>
              <p>Wrong shape, or more than one logo.</p>
            </div>
            <div class="issue-item">
              <img src="/assets/images/projects/ai-brand-kit/issue-title.webp" alt="Problem and solution for title placement: an overlapping title beside the script-blended version that reserves space at the top">
              <h3>Title collision</h3>
              <p>Titles ran into the logo space.</p>
            </div>
            <div class="issue-item">
              <img src="/assets/images/projects/ai-brand-kit/issue-typeface.webp" alt="Campaign titles before and after, three samples each side">
              <h3>Wrong typeface</h3>
              <p>Text came out in off-brand fonts.</p>
            </div>
            <div class="issue-item">
              <img src="/assets/images/projects/ai-brand-kit/issue-style.webp" alt="Nine header images before and after, showing the shift away from a cartoonish render">
              <h3>Over-stylization</h3>
              <p>Renders looked too cartoonish.</p>
            </div>
          </div>
        </li>

        <li class="process-step">
          <h3><span class="process-step-num">04</span>H5 Page Skill</h3>
          <p>I turned sample pages into <strong>section templates</strong>, then <strong>tested and revised</strong> the skill round by round with developers.</p>
        </li>
      </ol>
    </section>

    <section id="takeaways">
        <h2>TAKEAWAYS</h2>
        <div class="takeaway-grid">
            <div class="takeaway-card">
                <span class="takeaway-num">01</span><h3>From taste to rules</h3>
                <p>An agent can’t follow “make it look better.” It needs concrete rules.</p>
            </div>
            <div class="takeaway-card">
                <span class="takeaway-num">02</span><h3>What comes next</h3>
                <p>Grow the sample library and test with real requests.</p>
            </div>
        </div>
    </section>
  </div>
  <SiteFooter />
</template>

<script setup>
useHead({
  title: 'AI Brand Kit',
  link: [{ rel: 'icon', type: 'image/png', href: '/assets/images/main/logo.svg' }, { rel: 'stylesheet', href: '/css/styles.css' }, { rel: 'stylesheet', href: '/css/project.css' }],
  script: [{ src: '/js/script.js', body: true }, { src: '/js/project.js', body: true }]
});
</script>
