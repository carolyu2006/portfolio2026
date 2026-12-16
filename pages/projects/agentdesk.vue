<template>
<AppHeader />

        <ProjectStory class="case-agentdesk">
            <template #cover>
              <img class="hero-image" :src="`${dir}/intro.webp`" alt="Agent Desk: project screens around you and a row of birds, one per project" width="2048" height="1148">
            </template>
            <template #intro>
              <div class="project-header-container">
                  <div class="project-header">
                      <p class="project-year">2026</p>
                      <h1>Agent Desk</h1>
                      <h3>A mixed-reality desk for working with AI agents.</h3>
                  </div>
                  <ProjectWebsiteLink href="https://agent-desk.carolyuuu.com/" />
              </div>

              <div class="key-info">
                  <div class="key-info-item"><h3>Timeline</h3><p>Oct – Nov 2026</p></div>
                  <div class="key-info-item"><h3>Team</h3><p>Solo</p></div>
                  <div class="key-info-item"><h3>Role</h3><p>Designer & Developer</p></div>
                  <div class="key-info-item"><h3>Skills</h3><p>Interaction Design, Unity, Swift, Node.js, Ollama</p></div>
              </div>
            </template>

            <!-- Overview -->
            <section>
                <h2>OVERVIEW</h2>
                <p class="story overview-summary">Agent Desk is a mixed-reality workspace where each AI agent appears as a small bird. When several agents work at once, their positions and movements show which tasks are underway and which need attention. You can bring the birds together in your palm to review a project.</p>
                <div class="ad-shift">
                    <p><span class="ad-shift-label">From</span> App → Interface → User → Task</p>
                    <p><span class="ad-shift-label">Toward</span> User intention → Agent → Tools → Outcome</p>
                </div>

                <ProjectContribution :items="[
                  ['Voice Commands', 'Assign tasks by speaking to an agent.'],
                  ['Hand Gestures', 'Group agents and pass information between them.'],
                  ['Spatial Design', 'Arrange agents around the workspace.'],
                  ['Prototyping', 'Build and test interactions in VR.'],
                ]" />

            </section>

            <section>
                <h2>RESEARCH</h2>
                <p class="story">When several agents work at once, how do I know which one needs me? I explored three parts of that question.</p>
                <article v-for="(shift, i) in shifts" :key="shift.id" class="ad-study">
                    <div>
                        <span class="takeaway-num">0{{ i + 1 }} · {{ shift.topic }}</span>
                        <h3>{{ shift.title }}</h3>
                        <p>{{ shift.text }}</p>
                        <p class="ad-source">{{ shift.research }}</p>
                    </div>
                    <figure>
                        <img :src="`${dir}/research-${shift.id}.svg`" :alt="shift.alt" width="480" height="144" data-no-expand>
                        <figcaption><span v-for="label in shift.labels" :key="label">{{ label }}</span></figcaption>
                    </figure>
                </article>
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
                <h2>DETAILS</h2>
                <h3 class="ad-subhead">Agents · One bird per project</h3>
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

                <h3 class="ad-subhead">Interface · Four layers around you</h3>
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

                <h3 class="ad-subhead">Interaction · Move, select, carry</h3>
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

            <section id="sec-how-it-s-built">
                <h2>PROCESS</h2>
                <p class="story overview-intro">I started by asking how to fit more windows into my workspace. As I built Agent Desk, my question changed. <span class="kw">When several agents are working at once, how do I know which one needs me?</span></p>

                <ol class="ad-next ad-process">
                    <li v-for="(stage, i) in stages" :key="stage.title">
                        <div class="ad-stage-image" :style="{ aspectRatio: stage.w + ' / ' + stage.h }">
                            <img :src="`${dir}/process-stages.jpg`" :alt="stage.alt" loading="lazy" data-no-expand
                                 :style="{ width: (1440 / stage.w * 100) + '%', left: (-stage.x / stage.w * 100) + '%', top: (-stage.y / stage.h * 100) + '%' }">
                        </div>
                        <div>
                            <h3>0{{ i + 1 }} · {{ stage.title }}</h3>
                            <p>{{ stage.text }}</p>
                        </div>
                    </li>
                </ol>

                <details class="ad-build">
                    <summary>How the prototype works</summary>
                    <p class="story">The Quest finds my Mac over Wi-Fi. The Mac stands in for a cloud computer, running the agents on a local model and streaming their screens to the headset. The Quest sends gestures, voice input and photos back to the Mac.</p>
                </details>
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

                <h3 class="ad-subhead">Next steps</h3>
                <ul class="ad-next">
                    <li v-for="item in next" :key="item.title">
                        <h3>{{ item.title }}</h3>
                        <p>{{ item.text }}</p>
                    </li>
                </ul>
            </section>
        </ProjectStory>
  <SiteFooter />
</template>

<script setup>
const dir = '/assets/images/projects/agentdesk';

// Viewports into the original 1440 × 554 process sheet from the presentation.
const stages = [
  {
    title: 'Start on the Mac',
    alt: 'Agent chat and a website preview side by side on my Mac',
    text: 'I built a desktop prototype where agents could work across apps. I could swipe between projects, but checking on one task meant leaving the one in front of me.',
    x: 132, y: 0, w: 311, h: 178
  },
  {
    title: 'Move the screens into Quest',
    alt: 'Floating windows arranged around a virtual laptop in Quest',
    text: 'I brought the laptop windows into mixed reality and spread them around my desk. I could see more at once, but I still had to read each screen to know what was happening.',
    x: 577, y: 0, w: 285, h: 178
  },
  {
    title: 'Try physical icons',
    alt: 'Five tool icons on small cubes arranged along the desk',
    text: 'I gave each tool a cube I could reach for. The icon told me which tool it was. What I wanted to know was whether a project needed my attention.',
    x: 1009, y: 0, w: 285, h: 178
  },
  {
    title: 'Give each project a bird',
    alt: 'Six colored project birds surrounding the white main agent',
    text: 'I switched to one bird per project. Color tells me which project it belongs to, and its expression and movement tell me what it’s doing.',
    x: 310, y: 324, w: 388, h: 102
  },
  {
    title: 'Use the space between screens',
    alt: 'Email cards arranged in an arc in front of the viewer',
    text: 'Once screens had a place in the room, I could use my hands to show what I meant by “this.” I can circle a passage, carry it to a bird and say where to send it.',
    x: 801, y: 286, w: 270, h: 178
  }
];

const shifts = [
  {
    id: 'delegation', topic: 'Delegation',
    title: 'What can I hand off?',
    text: 'I wanted to give an agent a goal and let it handle the clicks across apps. In my prototype, I speak to the white bird on Quest. It passes the job to a project bird, and my Mac runs the tools that a cloud computer could run in the future.',
    labels: ['Glasses', 'Agents', 'Cloud computer'],
    alt: 'A request travels from the glasses to a bird agent and then to a remote computer.',
    research: 'The share of directive delegation rose from 27% to 39% in eight months (Anthropic Economic Index, 2025).'
  },
  {
    id: 'screens', topic: 'Oversight',
    title: 'Which task needs my attention?',
    text: 'Switching windows to check one task hides the others. I gave each agent a screen it can open and update. A map can stay on the table while a draft floats nearby. The bird’s expression tells me when to look closer.',
    labels: ['One app at a time', 'A screen per agent'],
    alt: 'A single window with a cursor becomes three screens arranged around the viewer.',
    research: 'Early users of multi-agent systems reported difficulty following what agents were doing and deciding when to intervene (CHI 2025).'
  },
  {
    id: 'gestures', topic: 'Spatial interaction',
    title: 'How do I show an agent what I mean?',
    text: 'When I say “summarize this,” the word “this” needs a target. I can circle a passage, carry it to a bird, and say what I want. I also explored drawing a line between screens to show where information should go.',
    labels: ['Circle text', 'Pass to a bird', 'Link screens'],
    alt: 'A selection circles text, a dotted arrow carries it to a bird, and a line connects two windows.',
    research: 'In a study with 220 participants, a second pointer for AI reduced workload compared with a chat interface (“Talk to the Hand,” CHI 2025).'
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
.hero-image {
  object-position: center 68%;
}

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

.case-agentdesk section > h3.ad-subhead {
  margin: 0 0 8px;
  font: 600 26px/1.15 var(--font-display);
}

.case-agentdesk section > div + h3.ad-subhead {
  margin-top: 44px;
}

.ad-study {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: clamp(24px, 4vw, 56px);
  width: 100%;
  border-top: 1px solid var(--color-line);
  margin-top: 24px;
  padding-top: 28px;
}
.ad-study h3 { margin: 6px 0 10px; font: 700 22px/1.24 var(--font-body); }
.ad-study p { margin: 0; line-height: 1.55; }
.content .ad-study .ad-source { margin-top: 12px; font: 14px/1.45 var(--font-body); color: var(--color-gray); }
.ad-study figure { margin: 0; padding: 18px 8px 20px; background: var(--color-surface); }
.ad-study figure img { display: block; width: 100%; height: auto; }
.ad-study figcaption { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; text-align: center; }
.ad-study figure figcaption span { font: 14px/1.25 var(--font-mono); color: var(--color-foreground); padding: 0 3px; text-wrap: balance; }
@media (max-width: 800px) {
  .ad-study { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .ad-study figure { width: 100%; max-width: 500px; box-sizing: border-box; justify-self: center; }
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

.ad-process,
.ad-build {
  width: 100%;
}

.ad-process li {
  align-items: center;
  gap: 36px;
  padding: 24px 0;
}

.ad-stage-image {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.ad-stage-image img {
  position: absolute;
  max-width: none;
  height: auto;
  display: block;
}

.ad-process li h3 {
  margin-bottom: 8px;
}

.ad-process li:last-child {
  border-bottom-style: solid;
}

.ad-process li p {
  font: 16px/1.65 var(--font-body);
}

.ad-build summary {
  padding: 14px 0;
  cursor: pointer;
  font: bold 14px/1.5 var(--font-mono);
}

.ad-build p.story {
  margin: 0;
  font-size: 16px;
}

@media (max-width: 900px) {
  .ad-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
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

  .ad-process li {
    gap: 16px;
  }
}
</style>
