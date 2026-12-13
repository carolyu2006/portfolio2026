<template>
<AppHeader />

        <div class="content">
            <!-- Cover, at the very top of the page. -->
            <img class="hero-image" :src="`${dir}/intro.webp`" alt="Agent Desk: project screens around you and a row of birds, one per project" width="2048" height="1148">

            <div class="project-header-container">
                <div class="project-header">
                    <p class="project-year">2026</p>
                    <h1>Agent Desk</h1>
                    <h3>A mixed-reality desk for working with AI agents.</h3>
                </div>
            </div>

            <div class="key-info">
                <div class="key-info-item">
                    <h3>Timeline</h3>
                    <p>Oct 2026 – Nov 2026</p>
                </div>
                <div class="key-info-item">
                    <h3>Platform</h3>
                    <p>Meta Quest 3S, passthrough, hand tracking</p>
                </div>
                <div class="key-info-item">
                    <h3>Type</h3>
                    <p>Mixed reality · AI agents</p>
                </div>
                <div class="key-info-item">
                    <h3>Built with</h3>
                    <p>Unity, Swift, Node.js, Ollama</p>
                </div>
            </div>


            <!-- Intro -->
            <section>
                <h2>INTRO</h2>
                <p class="story overview-intro">Today we open an app and work through its interface. With agents, we <span class="kw">state an intention</span> and the agent works <span class="kw">across many tools</span> to get the outcome. So what does work look like when agents do the clicking?</p>

                <div class="ad-shift">
                    <p><span class="ad-shift-label">From</span> App → Interface → User → Task</p>
                    <p><span class="ad-shift-label">Toward</span> User intention → Agent → Tools → Outcome</p>
                </div>

                <div class="takeaway-grid ad-three">
                    <div v-for="(shift, i) in shifts" :key="shift.title" class="takeaway-card">
                        <span class="takeaway-num">{{ String(i + 1).padStart(2, '0') }}</span>
                        <h3>{{ shift.title }}</h3>
                        <p>{{ shift.text }}</p>
                        <p class="ad-research">{{ shift.research }}</p>
                    </div>
                </div>
            </section>

            <!-- Demos -->
            <section>
                <h2>DEMOS</h2>
                <div class="ad-demos">
                    <figure v-for="(demo, i) in demos" :key="demo.clip" class="ad-clip">
                        <video :src="`${dir}/${demo.clip}.mp4`" :poster="`${dir}/${demo.clip}.webp`" controls muted loop playsinline preload="none" :aria-label="demo.title"></video>
                        <figcaption>
                            <span class="ad-clip-num">Demo {{ i + 1 }} · {{ demo.group }}</span>
                            <h3>{{ demo.title }}</h3>
                            <p>{{ demo.text }}</p>
                        </figcaption>
                    </figure>
                </div>
            </section>

            <!-- Details -->
            <section>
                <h2>AGENTS: ONE BIRD PER PROJECT</h2>
                <p class="story">Each project has its own colour and its own bird. The bird squashes and glows while it listens, rises as it works, and its eyes and bubble show whether it's done, needs you, or hit an error.</p>
                <div class="ad-grid">
                    <figure v-for="clip in agentClips" :key="clip.clip" class="ad-clip">
                        <video :src="`${dir}/${clip.clip}.mp4`" :poster="`${dir}/${clip.clip}.webp`" muted loop playsinline preload="none" data-autoplay :aria-label="clip.title"></video>
                        <figcaption>
                            <h3>{{ clip.title }}</h3>
                            <p>{{ clip.text }}</p>
                        </figcaption>
                    </figure>
                </div>
            </section>

            <section>
                <h2>INTERFACE: FOUR LAYERS AROUND YOU</h2>
                <p class="story">Every screen an agent opens lives in one of four layers, and stays in it even while you move it.</p>
                <div class="ad-grid">
                    <figure v-for="clip in layerClips" :key="clip.clip" class="ad-clip">
                        <video :src="`${dir}/${clip.clip}.mp4`" :poster="`${dir}/${clip.clip}.webp`" muted loop playsinline preload="none" data-autoplay :aria-label="clip.title"></video>
                        <figcaption>
                            <h3>{{ clip.title }}</h3>
                            <p>{{ clip.text }}</p>
                        </figcaption>
                    </figure>
                </div>
            </section>

            <section>
                <h2>INTERACTION: MOVE, SELECT, CARRY</h2>
                <p class="story">Touch says what and where; voice says why.</p>
                <div class="ad-grid">
                    <figure v-for="clip in interactionClips" :key="clip.clip" class="ad-clip">
                        <video :src="`${dir}/${clip.clip}.mp4`" :poster="`${dir}/${clip.clip}.webp`" muted loop playsinline preload="none" data-autoplay :aria-label="clip.title"></video>
                        <figcaption>
                            <h3>{{ clip.title }}</h3>
                            <p>{{ clip.text }}</p>
                        </figcaption>
                    </figure>
                </div>
            </section>

            <section>
                <h2>HOW IT'S BUILT</h2>
                <p class="story">The Quest finds the Mac on the same Wi-Fi by itself. The Mac plays the cloud computer: it runs the agents with a local model and streams the projects' screens to the headset, which plays the glasses and sends back your touches, voice and photos.</p>
            </section>

            <section id="takeaways">
                <h2>TAKEAWAYS</h2>
                <div class="takeaway-grid">
                    <div class="takeaway-card">
                        <span class="takeaway-num">01</span><h3>I sort everything by colour</h3>
                        <p>Calendars, notes, folders. So every project has its own colour, and its bird wears it.</p>
                    </div>
                    <div class="takeaway-card">
                        <span class="takeaway-num">02</span><h3>I keep a lot open at once</h3>
                        <p>So agents open their screens all around you, as many as you need at the same time.</p>
                    </div>
                </div>
            </section>

            <section>
                <h2>WHAT I'D EXPLORE NEXT</h2>
                <ul class="ad-next">
                    <li v-for="item in next" :key="item.title">
                        <h3>{{ item.title }}</h3>
                        <p>{{ item.text }}</p>
                    </li>
                </ul>
            </section>
        </div>
  <SiteFooter />
</template>

<script setup>
const dir = '/assets/images/projects/agentdesk';

const shifts = [
  {
    title: 'Agents do the work for us',
    text: 'Agents work across apps for us, on a cloud computer. No laptop, no office: glasses could be all you need.',
    research: 'Directive task delegation rose from 27% to 39% in eight months (Anthropic Economic Index, 2025).'
  },
  {
    title: 'Agents open the screens we look at',
    text: 'Instead of one app we operate, each agent opens and updates its own screen, so every task stays in view.',
    research: 'Early users of multi-agent systems struggled with complexity, transparency and oversight (CHI 2025).'
  },
  {
    title: 'New ways to interact across the space',
    text: 'Show it with your hands, say why out loud, instead of copy, switch, paste and type.',
    research: 'Making the AI a second pointer instead of a chat box lowered task load in a 220-person study (CHI 2025).'
  }
];

const demos = [
  { clip: 'demo-1', group: 'Agents', title: 'Tell the main bird. It hands out the jobs.', text: 'Pinch with your left hand and speak to the main agent; let go to send.' },
  { clip: 'demo-2', group: 'Agents', title: 'Check in on everything at a glance.', text: 'Turn your palm up to gather the birds and see what is working, done or waiting.' },
  { clip: 'demo-3', group: 'Interface', title: 'A map on the table.', text: 'Open a map on the table, walk around it or spread your hands to zoom.' },
  { clip: 'demo-4', group: 'Interface', title: 'Your inbox comes to you.', text: 'Pick an email and speak a reply. The mail agent turns it into a draft.' },
  { clip: 'demo-5', group: 'Interaction', title: 'Circle it, carry it, say it.', text: 'Circle what you want to share with two fingers, then pick it up.' },
  { clip: 'demo-6', group: 'Interaction', title: 'Grab something from the real world.', text: 'Pinch with both hands and pull apart to frame an object as a photo.' }
];

const agentClips = [
  { clip: 'agent-states', title: 'Agent states', text: 'Idle, listening, working, done, needs you, error.' },
  { clip: 'talk-to-agent', title: 'Pinch to talk', text: 'Hold a project bird to talk to it directly.' },
  { clip: 'group-agents', title: 'Hand off to a group', text: 'The white bird splits a request between projects.' },
  { clip: 'palm-up', title: 'In the palm of your hand', text: 'Palm up and the birds perch on a little tree.' },
  { clip: 'new-bird', title: 'New birds from the sky', text: 'Pinch overhead and pull down to start a new task.' },
  { clip: 'agent-chat', title: 'Agent chat', text: 'Pinch and lift a bird to open its chat at eye level.' }
];

const layerClips = [
  { clip: 'birds-in-view', title: 'In your view', text: 'The birds, along the bottom edge, follow your head.' },
  { clip: 'screens-around-you', title: 'Around you', text: 'Project screens on a circle round your seat.' },
  { clip: 'on-table', title: 'On the table', text: 'Things you handle, lying within reach.' },
  { clip: 'focus', title: 'Focus', text: 'One thing at a time, close enough to touch.' },
  { clip: 'horizontal-scroll', title: 'Horizontal display', text: 'Swipe sideways through email cards and replies.' },
  { clip: 'vertical-scroll', title: 'Vertical display', text: 'Swipe through a stack of reference images.' }
];

const interactionClips = [
  { clip: 'moving-screens', title: 'Moving screens', text: 'Drag the glow, push away with a palm, pull close with a fist.' },
  { clip: 'circle-text', title: 'Circle to select', text: 'Circle a passage, pinch it, carry it to a bird.' },
  { clip: 'frame-image', title: 'Frame an image', text: 'Frame a picture or object to capture it as a card.' }
];

const next = [
  { title: 'Quick check-ins', text: 'How can small, frequent actions like checking progress feel quick and natural?' },
  { title: 'Using the room', text: 'How can the workspace use physical surfaces and objects in the room?' },
  { title: 'XR interfaces', text: 'What should interfaces and buttons look like in XR?' },
  { title: 'Voice or hands', text: 'When do people prefer voice, gestures or both, and how does it change with the task?' },
  { title: 'Another form for agents', text: 'A simpler mark than the birds, easier to read at a glance and less distracting.' }
];

// The small loops play by themselves while on screen and pause when scrolled
// away; the demos have controls and wait for a press. Reduced motion keeps
// every clip on its still.
let observer = null;
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('video[data-autoplay]').forEach((video) => observer.observe(video));
});
onBeforeUnmount(() => observer?.disconnect());

useHead({
  title: 'Agent Desk',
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
/* From → Toward, typed like the details label. */
.ad-shift {
  margin: 28px 0 8px;
  border-top: 1px solid var(--color-foreground);
  border-bottom: 1px solid var(--color-foreground);
}

.ad-shift p {
  display: flex;
  gap: 16px;
  margin: 0;
  padding: 12px 0;
  font-family: var(--font-mono);
  font-size: 15px;
  line-height: 1.5;
}

.ad-shift p + p {
  border-top: 1px dashed var(--color-foreground);
}

.ad-shift-label {
  flex: 0 0 80px;
  text-transform: lowercase;
  color: var(--color-gray);
}

.ad-three {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.content .takeaway-card .ad-research {
  margin-top: auto;
  padding-top: 12px;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.5;
  color: var(--color-gray);
}

/* Demos: two per row; the smaller loops: three per row. */
.ad-demos,
.ad-grid {
  display: grid;
  gap: 40px 28px;
  margin-top: 24px;
}

.ad-demos {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.ad-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.ad-clip {
  margin: 0;
}

.ad-clip video {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 8px;
  background: var(--color-surface, #eee);
}

.ad-clip figcaption {
  margin-top: 12px;
}

.ad-clip-num {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--color-gray);
}

.ad-clip h3 {
  margin: 4px 0 6px;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.01em;
  line-height: 1.1;
  text-transform: uppercase;
}

.ad-clip p {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 1.55;
  color: var(--color-gray);
}

/* What next: a ruled list. */
.ad-next {
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--color-foreground);
}

.ad-next li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 24px;
  padding: 16px 0;
  border-bottom: 1px dashed var(--color-foreground);
}

.ad-next h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  text-transform: uppercase;
}

.ad-next p {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 1.55;
}

@media (max-width: 900px) {
  .ad-three,
  .ad-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .ad-three,
  .ad-demos,
  .ad-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .ad-shift p {
    flex-direction: column;
    gap: 2px;
    font-size: 14px;
  }

  .ad-shift-label {
    flex-basis: auto;
  }

  .ad-next li {
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
  }
}
</style>
