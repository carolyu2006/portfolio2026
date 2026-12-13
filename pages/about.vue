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
        <p class="ab-lede">I’m a product designer and creative technologist studying Interactive Media Arts at NYU Tisch.</p>
        <p class="ab-copy">
          I like building things people can try together, from party games that turn phones into controllers to mixed reality workspaces where AI assistants perch on your hand.
        </p>
        <p class="ab-copy">
          Alongside my BFA, I’m pursuing minors in Game Design, Social Entrepreneurship, and the Business of Entertainment, Media &amp; Technology.
        </p>
        <a class="ab-email" href="mailto:carol.yu@nyu.edu">carol.yu@nyu.edu <span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <section class="ab-experience" aria-labelledby="ab-work">
      <h2 id="ab-work">Experiences</h2>
      <ul>
        <li v-for="job in experiences" :key="job.company">
          <h3>{{ job.company }}</h3>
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
    period: '2026 – Present',
    role: 'Undergraduate Researcher',
    description: 'I run mixed reality perception studies and help develop VR experiments on spatial hearing.'
  },
  {
    company: 'ByteDance',
    period: 'May – Aug 2026',
    role: 'AI Product Design Intern',
    description: 'I designed tools for teams to generate ad videos, build web pages, and keep AI-generated visuals on brand.'
  },
  {
    company: 'PaiBox',
    period: 'Feb – May 2026',
    role: 'Product Design Intern',
    description: 'I designed how vendors manage their stores and how customers get help from an AI assistant.'
  },
  {
    company: 'Nook',
    period: 'Jan – May 2026',
    role: 'Product Design Intern',
    description: 'I designed a way for teens to turn personal goals into daily challenges with AI.'
  },
  {
    company: 'Tech X Academy',
    period: 'Apr – Aug 2025',
    role: 'Academic Lead in HCI',
    description: 'I led the human-computer interaction track, planning lessons and guiding students through their projects.'
  },
  {
    company: 'Freelance',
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
