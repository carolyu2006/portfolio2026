<template>
  <AppHeader />
  <main class="about">
    <section class="ab-hero" aria-labelledby="about-name">
      <div class="ab-portrait">
        <img src="/assets/images/about/profile.webp" width="962" height="1385" alt="Carol Yu">
        <img class="ab-flower" src="/assets/images/about/interest/flower.webp" alt="">
      </div>
      <div>
        <p class="ab-route">Beijing → New York</p>
        <h1 id="about-name">Hi, I’m Carol Yu.</h1>
        <p class="ab-lede">I’m Carol, a <strong>Design Engineer</strong> exploring how technology can bring convenience and joy to everyday life.</p>
        <p class="ab-copy">
          I’m curious about what new technologies will let us build and how those products might change everyday life. I also think about the challenges society might face in the future and where technology could help.
        </p>
        <p class="ab-copy">
          I study Interactive Media Arts at NYU Tisch and minor in Business of Entertainment, Media &amp; Technology (BEMT).
        </p>
        <a class="ab-email" href="mailto:carol.yu@nyu.edu">carol.yu@nyu.edu <span aria-hidden="true">↗</span></a>
        <p><a class="ab-email" href="/carol-yu-cv.pdf">View CV (PDF) <span aria-hidden="true">↗</span></a></p>
      </div>
    </section>

    <section ref="expSection" class="ab-experience" aria-labelledby="ab-work">
      <h2 id="ab-work">Experiences</h2>
      <div class="ab-peek" :style="{ transform: `translateY(${peekY}px)` }" aria-hidden="true"
           @mouseenter="keepPeek" @mouseleave="hidePeek">
        <component :is="job.link ? 'a' : 'div'" v-for="(job, i) in shownExperiences" :key="job.company"
                   class="ab-peek-set" :class="{ active: peek === i, tall: job.tall, ring: job.ring, trio: (job.images || []).length === 3 }" tabindex="-1"
                   v-bind="job.link ? { href: job.link, target: '_blank', rel: 'noopener' } : {}">
          <img v-for="src in job.images || []" :key="src" :src="src" alt=""
               loading="lazy" decoding="async">
        </component>
      </div>
      <ul @mouseleave="hidePeek">
        <li v-for="(job, i) in shownExperiences" :key="job.company" @mouseenter="showPeek(i, $event)">
          <h3>
            <a v-if="job.link" :href="job.link" target="_blank" rel="noopener">{{ job.company }} <span aria-hidden="true">↗</span></a>
            <template v-else>{{ job.company }}</template>
          </h3>
          <span>{{ job.period }}</span>
          <p>{{ job.role }}</p>
          <p class="ab-detail">{{ job.description }}</p>
        </li>
      </ul>
    </section>

    <section id="outside-design" class="ab-outside" aria-labelledby="ab-outside">
      <h2 id="ab-outside">Outside Design</h2>
      <div ref="gallery" class="ab-gallery" @pointerdown="grab" @pointermove="swipe"
           @pointerup="release" @pointercancel="release" @lostpointercapture="release">
        <div ref="track" class="ab-track">
          <div v-for="copy in 3" :key="copy" class="ab-strip" :aria-hidden="copy !== 2">
            <img v-for="(file, i) in sequence" :key="i" :class="typeof file === 'string' ? file : 'photo'"
                 :src="`/assets/images/about/interest/${file}.webp`" :alt="outside[file - 1] || ''"
                 draggable="false" decoding="async">
          </div>
        </div>
      </div>
    </section>

  </main>
  <SiteFooter />
</template>

<script setup>
const experiences = [
  {
    company: 'NYU Immersive Computing Lab',
    link: 'https://www.immersivecomputinglab.org/',
    images: ['/assets/images/experience/nyu-lab-site.webp'],
    period: '2026 – Present',
    role: 'Undergraduate Researcher',
    description: 'I run mixed reality perception studies and help develop VR experiments on spatial hearing.'
  },
  {
    company: 'ByteDance',
    tall: true, // portrait photos: shown larger and overlapping
    images: ['/assets/images/experience/bytedance-office.webp', '/assets/images/experience/bytedance-badge.webp'],
    period: 'May – Aug 2026',
    role: 'AI Product Design Intern',
    description: 'I designed tools for teams to generate ad videos, build web pages, and keep AI-generated visuals on brand.'
  },
  {
    company: 'PaiBox',
    ring: true,
    images: ['/assets/images/experience/PaiBox-back.webp', '/assets/images/experience/paibox-app.webp'],
    period: 'Feb – May 2026',
    role: 'Product Design Intern',
    description: 'I designed how vendors manage their stores and how customers get help from an AI assistant.'
  },
  {
    company: 'Nook',
    link: 'https://nook.carolyuuu.com/',
    images: ['/assets/images/experience/nook-app-3.webp', '/assets/images/experience/nook-app-1.webp', '/assets/images/experience/nook-app-2.webp'],
    period: 'Jan – May 2026',
    role: 'Product Design Intern',
    description: 'I designed a way for teens to turn personal goals into daily challenges with AI.'
  },
  {
    company: 'Tech X Academy',
    images: ['/assets/images/experience/xa-behind1.webp', '/assets/images/experience/xa-behind2.webp'],
    period: 'Apr – Aug 2025',
    role: 'Academic Lead in HCI',
    description: 'I led the human-computer interaction track, planning lessons and guiding students through their projects.'
  },
  {
    // Hidden for now: set hidden to false (and fill in the role, dates and description) to show it.
    company: 'CSSA',
    hidden: true,
    period: '',
    role: '',
    description: '',
    images: ['/assets/images/experience/cssa-stage.webp', '/assets/images/experience/cssa-portrait.webp']
  },
  {
    company: 'Freelance',
    images: ['/assets/images/experience/freelance-cover.webp', '/assets/images/experience/sweetdreams-behind.webp', '/assets/images/experience/gds-behind.webp'],
    period: '2025',
    role: 'Designer & Front-End Developer',
    description: 'I designed and built websites for Sweet Dreams 4 All, a non-profit, and Global Delta Securities, a financial services firm.'
  }
];

const outside = [
  'Portrait photography, a side business and hobby of mine.',
  'Band guitarist. The experience of performing on stage is irreplaceable.',
  'Painting. I journal in oil and watercolor.',
  'Hacker. I love hackathons and designathons.',
  'Amateur music composer and guitarist.',
  'Art galleries, a habit from my mom.',
  'Ocean lover. I visit the beach at least twice a year.',
  'Coffee shop lover. I work in a different café every day.',
  'Jazz bars, a habit I picked up in New York.',
  'City walks and parks.'
];

const shownExperiences = experiences.filter(job => !job.hidden);

// Experience hover preview: images glide along the left column next to the hovered role.
const expSection = ref(null);
const peek = ref(-1);
const peekY = ref(0);
let hideTimer = 0;
// A short grace period lets the mouse travel from a row over to its preview to click it.
function hidePeek() {
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => { peek.value = -1; }, 500);
}
function keepPeek() {
  clearTimeout(hideTimer);
}
function showPeek(i, e) {
  clearTimeout(hideTimer);
  if (!shownExperiences[i].images) { peek.value = -1; return; }
  const section = expSection.value.getBoundingClientRect();
  const row = e.currentTarget.getBoundingClientRect();
  const height = 240; // matches .ab-peek height
  const centered = row.top - section.top + row.height / 2 - height / 2;
  peekY.value = Math.max(110, Math.min(centered, section.height - height - 40));
  peek.value = i;
}

const sequence = [1, 2, 3, 'leaf', 'flower', 4, 5, 6, 'leaf', 7, 8, 9, 10, 'flower'];
const gallery = ref(null);
const track = ref(null);
const scrollSpeed = 180; // pixels per second
let width = 0, offset = 0, drag = null;
let frame = 0, resize, visibility;

// Keep the middle copy in view so both directions loop without a jump.
function draw() {
  if (!width) return;
  const x = ((offset % width) + width) % width;
  track.value.style.transform = `translate3d(${-width - x}px, 0, 0)`;
}

function measure() {
  const strip = track.value.firstElementChild;
  const rect = strip.getBoundingClientRect();
  if (!rect.width) return;
  offset = width ? offset * rect.width / width : 0;
  width = rect.width;
  draw();
}

function grab(e) {
  if (e.button !== 0 || !e.isPrimary) return;
  gallery.value.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX, start: offset };
}
function swipe(e) {
  if (drag?.id !== e.pointerId) return;
  offset = drag.start + drag.x - e.clientX;
  draw();
}
function release(e) {
  if (drag?.id !== e.pointerId) return;
  drag = null; // Moving again the moment it is let go.
}

onMounted(() => {
  measure();
  resize = new ResizeObserver(measure);
  resize.observe(track.value.firstElementChild);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let last = 0;
  function animate(now) {
    if (!drag) {
      offset += Math.min(50, now - last) * scrollSpeed / 1000;
      draw();
    }
    last = now;
    frame = requestAnimationFrame(animate);
  }
  visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) {
      last = performance.now();
      frame = requestAnimationFrame(animate);
    }
  });
  visibility.observe(gallery.value);
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  resize?.disconnect();
  visibility?.disconnect();
});

useHead({
  title: 'About — Carol Yu',
  link: [
    { rel: 'icon', type: 'image/png', href: '/assets/images/main/logo.svg' },
    { rel: 'stylesheet', href: '/css/styles.css' },
    { rel: 'stylesheet', href: '/css/about.css' }
  ]
});
</script>
