<template>
  <AppHeader class="home-header" />
  <div class="home">
    <PortraitHero />

    <!-- Work: the sidebar sticks beside the grid while it scrolls, then leaves
         with it when the footer arrives. -->
    <div class="home-body">
    <DeepWater />
    <aside class="home-sidebar">
      <nav class="home-filters" aria-label="Filter projects">
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          :class="{ 'is-active': selected === category }"
          :aria-pressed="selected === category"
          @click="selected = category"
        >
          <span>{{ category }}</span>
          <span class="home-filter-count">{{ countFor(category) }}</span>
        </button>
      </nav>
      <div ref="sidebarPads" class="sidebar-pads" aria-hidden="true"><i></i><i></i></div>
    </aside>

    <main class="home-main">
      <section id="work" class="home-grid" aria-label="Projects">
        <a
          v-for="project in visibleProjects"
          :key="project.title"
          class="home-card"
          :href="project.href"
          :target="project.external ? '_blank' : undefined"
          :rel="project.external ? 'noopener noreferrer' : undefined"
          @click="onCardClick($event, project)"
        >
          <svg v-for="corner in ['start', 'end']" :key="corner"
            class="home-corner" :class="'home-corner--' + corner"
            width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            <path d="M1 28 V1 H28" pathLength="1" />
          </svg>
          <div class="home-card-media">
            <video
              v-if="project.video"
              :src="project.video"
              :poster="project.image"
              muted
              loop
              playsinline
              preload="metadata"
              aria-hidden="true"
            ></video>
            <img v-else :src="project.image" :alt="`${project.title} cover`" loading="lazy" decoding="async">
          </div>
          <div class="home-card-overlay">
            <h2>{{ project.title }}<span v-if="project.external" aria-label="opens another site"> ↗</span></h2>
            <span class="home-card-year">{{ project.year }}</span>
          </div>
        </a>
      </section>

    </main>
    </div>
  </div>

  <SiteFooter />

  <!-- Pop-open project: the case study in a panel over the grid. -->
  <Transition name="project-pop" :css="animatePop">
    <div
      v-if="openProject"
      class="project-pop"
      role="dialog"
      aria-modal="true"
      :aria-label="openProject.title"
      @click.self="closeProject"
    >
      <div class="project-pop-panel" :class="{ 'is-video': openProject.videoOnly }">
        <button ref="closeButton" type="button" class="project-pop-close" @click="closeProject">Close</button>
        <!-- Video-only projects open their video, zoomed up, instead of a page. -->
        <video
          v-if="openProject.videoOnly"
          class="project-pop-video"
          :src="openProject.video"
          :poster="openProject.image"
          autoplay
          loop
          playsinline
          controls
        ></video>
        <iframe
          v-else
          :key="openProject.href"
          class="project-pop-frame"
          :src="`${openProject.href}?embed=1`"
          :title="openProject.title"
        ></iframe>
      </div>
    </div>
  </Transition>
</template>

<script setup>
const covers = '/assets/images/covers';

// Titles match each project page; `tags` drive the sidebar filters.
// `videoOnly` projects have no page: the card opens their video instead.
const projects = [
  { title: 'Agent Desk', kind: 'Mixed reality · AI agents', year: 2026, tags: ['XR', 'AI'], href: '/projects/agentdesk', image: `${covers}/agentdesk.webp`, video: `${covers}/agentdesk.mp4` },
  { title: 'AI Brand Kit', kind: 'AI agent · TikTok', year: 2026, tags: ['AI'], href: '/projects/ai-brand-kit', image: `${covers}/ai-brand-kit.webp`, video: `${covers}/ai-brand-kit.mp4` },
  { title: 'AIGC Video Automation', kind: 'AIGC video · TikTok', year: 2026, tags: ['AI'], href: '/projects/aigc-video-automation', image: `${covers}/aigc-video-automation.webp`, video: `${covers}/aigc-video-automation.mp4` },
  { title: 'Cosma Sense', kind: 'AI search app', year: 2026, tags: ['AI', 'Product'], href: '/projects/cosmasense', image: `${covers}/cosmasense.webp` },
  { title: 'WeChat Channels × AI', kind: 'AI product · Tencent challenge', year: 2026, tags: ['AI', 'Product'], href: '/projects/wechatchannels', image: `${covers}/wechat.webp`, video: `${covers}/wechat.mp4` },
  { title: 'Albert Plus', kind: 'Course planning · Tech@NYU', year: 2025, tags: ['Product'], href: '/projects/albertplus', image: `${covers}/albertplus.webp`, video: `${covers}/albertplus.mp4` },
  { title: 'interTabs', kind: 'Chrome extension · 1st Place', year: 2025, tags: ['AI', 'Product'], href: '/projects/intertabs', image: `${covers}/intertabs.webp` },
  { title: 'Palette U', kind: '3D memory web app', year: 2025, tags: ['Product'], href: '/projects/paletteu', image: `${covers}/paletteu.webp`, video: `${covers}/paletteu.mp4` },
  { title: 'Everstream', kind: '2D game · Unity', year: 2025, tags: ['Games'], href: '/projects/everstream', image: `${covers}/everstream.webp`, video: `${covers}/everstream.mp4` },
  { title: 'MBTI Ideal Partner', kind: 'WeChat Mini Program', year: 2025, tags: ['Product'], href: '/projects/mbtiidealpartner', image: `${covers}/mbti.webp`, video: `${covers}/mbti.mp4` },
  { title: 'Orango Branding', kind: 'Brand identity', year: 2026, tags: ['Branding'], href: '/projects/orangobranding', image: `${covers}/orango_branding.webp`, video: `${covers}/orango_branding.mp4` },
  { title: 'Mixed Reality Coffee Chat', kind: 'Mixed reality', year: 2026, tags: ['XR'], slug: 'mixed-reality-coffee-chat', videoOnly: true, href: `${covers}/mixed-reality-coffee-chat.mp4`, image: `${covers}/mixed-reality-coffee-chat.webp`, video: `${covers}/mixed-reality-coffee-chat.mp4` },
  { title: 'DREAMMAIL', kind: 'AR interface · MIT Reality Hack', year: 2026, tags: ['XR', 'AI'], href: '/projects/dreammail', image: `${covers}/dreamail.webp`, video: `${covers}/dreamail.mp4` }
];

const categories = ['All', 'AI', 'Product', 'XR', 'Games', 'Branding'];
const selected = ref('All');

const countFor = (category) => (category === 'All'
  ? projects.length
  : projects.filter((project) => project.tags.includes(category)).length);

const visibleProjects = computed(() => (selected.value === 'All'
  ? projects
  : projects.filter((project) => project.tags.includes(selected.value))));

// Cover videos play by themselves while they're on screen and pause when
// scrolled away, so only the visible ones are decoding. With reduced motion
// they stay on their poster.
let videoObserver = null;
const watchVideos = () => {
  if (!videoObserver) return;
  videoObserver.disconnect();
  document.querySelectorAll('.home-card-media video').forEach((video) => videoObserver.observe(video));
};
watch(visibleProjects, () => nextTick(watchVideos));

// ---- Pop-open project panel ----------------------------------------------
// A card opens its case study in a panel over the grid; the address becomes
// /#/<project> so it can be shared, and Back, Esc, Close or the backdrop close
// it. External projects still open their own site.
const openProject = ref(null);
const closeButton = ref(null);
// Clicks animate the panel in; a shared link opening at page load shows it
// straight away (an enter animation started during the first render can stall).
const animatePop = ref(true);
const slugOf = (project) => project.slug || project.href.split('/').pop();
const projectFromHash = () => {
  const match = window.location.hash.match(/^#\/([\w-]+)$/);
  return match ? projects.find((p) => !p.external && slugOf(p) === match[1]) || null : null;
};
let pushedHash = false;

const lockPage = (locked) => {
  document.documentElement.style.overflow = locked ? 'hidden' : '';
};

const showProject = (project) => {
  openProject.value = project;
  lockPage(Boolean(project));
  if (project) nextTick(() => closeButton.value?.focus());
};

const onCardClick = (event, project) => {
  // Let new-tab clicks and external links behave as normal links.
  if (project.external || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
  event.preventDefault();
  history.pushState({ project: slugOf(project) }, '', `#/${slugOf(project)}`);
  pushedHash = true;
  showProject(project);
};

const closeProject = () => {
  if (!openProject.value) return;
  if (pushedHash) {
    history.back();
  } else {
    history.replaceState(null, '', window.location.pathname + window.location.search);
    showProject(null);
  }
};

const onPopState = () => {
  pushedHash = false;
  showProject(projectFromHash());
};

const onKeydown = (event) => {
  if (event.key === 'Escape') closeProject();
};

// Sidebar leaves: a swipe across one sets it spinning, harder the nearer the
// rim it passes and the faster it goes, and the spin slows to a stop.
// Scrolling turns them as before: 0.2° per pixel scrolled, tied to the
// scroll position, easing into place with a little springy overshoot.
const sidebarPads = ref(null);
let stopLeafSpin = null;
const spinLeaves = (root) => {
  const events = new AbortController();
  const leaves = [...root.children].map((el, i) => ({ el, base: [110, -45][i] ?? 0, angle: 0, spin: 0, last: null }));
  let frame = 0;
  let previous = 0;
  // The scroll turn, in degrees, follows its target on a spring.
  const scrollTurn = { at: window.scrollY * 0.2, velocity: 0, target: window.scrollY * 0.2 };
  const draw = (leaf) => { leaf.el.style.rotate = `${leaf.base + scrollTurn.at + leaf.angle * 180 / Math.PI}deg`; };
  const tick = (now) => {
    const dt = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    let moving = false;
    // Slightly under-damped, so it overshoots a touch and settles in ~0.7s.
    const pull = 60 * (scrollTurn.target - scrollTurn.at) - 9.3 * scrollTurn.velocity;
    scrollTurn.velocity += pull * dt;
    scrollTurn.at += scrollTurn.velocity * dt;
    if (Math.abs(scrollTurn.target - scrollTurn.at) > 0.05 || Math.abs(scrollTurn.velocity) > 0.05) moving = true;
    else { scrollTurn.at = scrollTurn.target; scrollTurn.velocity = 0; }
    leaves.forEach((leaf) => {
      leaf.angle += leaf.spin * dt;
      leaf.spin *= Math.exp(-2 * dt);
      if (Math.abs(leaf.spin) > 0.02) moving = true;
      else leaf.spin = 0;
      draw(leaf);
    });
    frame = moving ? requestAnimationFrame(tick) : 0;
  };
  leaves.forEach((leaf) => {
    draw(leaf);
    const { el } = leaf;
    el.addEventListener('pointerenter', (e) => { leaf.last = { x: e.clientX, y: e.clientY }; }, { signal: events.signal });
    el.addEventListener('pointerleave', () => { leaf.last = null; }, { signal: events.signal });
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const radius = el.offsetWidth / 2;
      const ox = e.clientX - (rect.left + rect.width / 2);
      const oy = e.clientY - (rect.top + rect.height / 2);
      const last = leaf.last ?? { x: e.clientX, y: e.clientY };
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      leaf.last = { x: e.clientX, y: e.clientY };
      // Torque: how far off centre the swipe passes, times how much of it is sideways to that.
      const torque = (ox * dy - oy * dx) / radius;
      leaf.spin = Math.max(-14, Math.min(14, leaf.spin + (torque / radius) * 6));
      if (!frame && leaf.spin) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }, { signal: events.signal });
  });
  const start = () => {
    if (!frame) {
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };
  window.addEventListener('scroll', () => {
    scrollTurn.target = window.scrollY * 0.2;
    start();
  }, { passive: true, signal: events.signal });
  return () => { events.abort(); cancelAnimationFrame(frame); };
};

onMounted(() => {
  const fromLink = projectFromHash();
  if (fromLink) {
    animatePop.value = false;
    showProject(fromLink);
    requestAnimationFrame(() => { animatePop.value = true; });
  }
  window.addEventListener('popstate', onPopState);
  window.addEventListener('keydown', onKeydown);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && sidebarPads.value) stopLeafSpin = spinLeaves(sidebarPads.value);
  if (!reduce && 'IntersectionObserver' in window) {
    videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) target.play().catch(() => {});
        else target.pause();
      });
    }, { threshold: 0.2 });
    watchVideos();
  }
});

onBeforeUnmount(() => {
  stopLeafSpin?.();
  videoObserver?.disconnect();
  window.removeEventListener('popstate', onPopState);
  window.removeEventListener('keydown', onKeydown);
  lockPage(false);
});

useHead({
  title: 'Carol Yu — Product Designer',
  meta: [{ name: 'description', content: 'Selected work by Carol Yu, product designer and creative technologist.' }],
  link: [
    { rel: 'icon', type: 'image/png', href: '/assets/images/main/logo.svg' },
    { rel: 'stylesheet', href: '/css/styles.css' }
  ],
  script: [{ src: '/js/script.js', body: true }]
});
</script>

<style scoped>
/* Keep the nav in flow so the desk starts exactly at its lower edge. */
.home-header {
  position: sticky;
  top: 0;
}

.home {
  --header-height: 64px;
  --sidebar-width: 236px;
  --gutter: 24px;
}

/* ---- Work: sticky sidebar + grid ---------------------------------------- */
.home-body {
  /* Positioned and isolated so the deep water (DeepWater.vue) can sit
     behind the cards without falling behind the page. */
  position: relative;
  isolation: isolate;
  margin-top: 72px;
  display: grid;
  grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
  align-items: start;
}

.home-sidebar {
  position: sticky;
  top: var(--header-height);
  z-index: 2;
  box-sizing: border-box;
  height: min(100%, calc(100dvh - var(--header-height)));
  padding: 8px 22px 24px var(--margin-x);
  display: flex;
  flex-direction: column;
}

.sidebar-pads {
  display: none;
}

@media (min-width: 901px) {
  .sidebar-pads {
    display: flex;
    align-items: flex-end;
    margin-top: auto;
    margin-bottom: 16px;
    margin-left: calc(-1 * var(--margin-x) - 20px);
    padding-top: 24px;
    pointer-events: none;
  }

  /* Swipe across a leaf to spin it (see spinLeaves). Only the round leaf
     itself catches the pointer, not its square's corners. */
  .sidebar-pads i {
    flex: none;
    width: 104px;
    aspect-ratio: 1;
    background: url('/assets/images/main/lotus-leaf.svg') center / contain no-repeat;
    clip-path: circle(50%);
    pointer-events: auto;
    rotate: 110deg;
  }

  .sidebar-pads i + i {
    width: 62px;
    margin: 0 0 56px -14px;
    background-image: url('/assets/images/main/lotus-leaf-2.svg');
    rotate: -45deg;
  }
}

.home-filters {
  display: flex;
  flex-direction: column;
}

.home-filters button {
  position: relative;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  width: 100%;
  margin: 0;
  padding: 8px 0 8px 12px;
  border: 0;
  background: transparent;
  color: var(--color-gray);
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  text-align: left;
  cursor: pointer;
  transition: color 0.2s ease;
}

.home-filters button:hover {
  background: transparent;
  color: var(--color-foreground);
}

.home-filters button.is-active {
  color: var(--color-foreground);
  font-weight: 700;
  font-weight: 700;
}

.home-filters button.is-active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 9px;
  bottom: 9px;
  width: 3px;
  background: var(--color-foreground);
}

.home-filter-count {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 400;
  color: var(--color-gray-light);
}

.home-main {
  box-sizing: border-box;
  min-width: 0;
  padding: 0 var(--margin-x) 0 var(--gutter);
}

/* ---- Grid --------------------------------------------------------------- */
.home-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  /* Room for the hover lines that sit outside each card. */
  gap: 24px;
  padding-bottom: 80px;
}

/* Cards: a square cover, with the name and year set inside it at the
   bottom over a soft shade. */
.home-card {
  position: relative;
  display: block;
  border-radius: 0;
  background: var(--color-surface);
  color: #fff;
}

.home-card-media img,
.home-card-media video {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.home-card-media {
  overflow: hidden;
}

/* Trace each corner in a single stroke, then retrace it on exit. */
.home-corner {
  position: absolute;
  z-index: 2;
  pointer-events: none;
  fill: none;
  stroke: var(--color-foreground);
  stroke-width: 2;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 0.25s ease-in;
}

.home-corner--start {
  top: -8px;
  left: -8px;
}

.home-corner--end {
  bottom: -8px;
  right: -8px;
  transform: rotate(180deg);
}

.home-card:is(:hover, :focus-visible) .home-corner {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 0.4s cubic-bezier(0.2, 0.7, 0.2, 1);
}

@media (prefers-reduced-motion: reduce) {
  .home-card .home-corner,
  .home-card:is(:hover, :focus-visible) .home-corner {
    transition: none;
  }
}

.home-card-overlay {
  position: absolute;
  inset: auto 0 0 0;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  padding: 40px 16px 14px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.55));
  pointer-events: none;
}

/* Le Labo-style labels: soft, see-through white at rest, full white on hover. */
.home-card-overlay h2 {
  margin: 0;
  color: rgba(255, 255, 255, 0.6);
  transition: color 0.3s ease;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}

.home-card-year {
  flex-shrink: 0;
  color: rgba(255, 255, 255, 0.5);
  transition: color 0.3s ease;
  font-family: var(--font-mono);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.home-card:hover .home-card-overlay h2,
.home-card:hover .home-card-year,
.home-card:focus-visible .home-card-overlay h2,
.home-card:focus-visible .home-card-year {
  color: #fff;
}

.home-card:focus-visible {
  outline: 2px solid var(--color-foreground);
  outline-offset: 3px;
}

/* ---- Pop-open panel ------------------------------------------------------ */
.project-pop {
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(30, 30, 28, 0.28);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
}

.project-pop-panel {
  position: absolute;
  inset: 28px max(40px, calc((100vw - 1180px) / 2)) 28px;
  overflow: hidden;
  border-radius: 2px;
  background: var(--color-background);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.18);
}

/* A video-only project: the panel fits the 16:9 video, centred, on black. */
.project-pop-panel.is-video {
  inset: auto;
  top: 50%;
  left: 50%;
  translate: -50% -50%;
  width: min(calc(100vw - 80px), calc((100vh - 56px) * 16 / 9));
  aspect-ratio: 16 / 9;
  background: #000;
}

.project-pop-video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.project-pop-frame {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

.project-pop-close {
  position: absolute;
  top: 14px;
  right: 18px;
  z-index: 1;
  margin: 0;
  padding: 6px 10px;
  border: 0;
  border-radius: 0;
  background: rgba(255, 255, 255, 0.9);
  color: var(--color-foreground);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  cursor: pointer;
}

.project-pop-close:hover,
.project-pop-close:focus-visible {
  background: var(--color-foreground);
  color: var(--color-background);
}

.project-pop-enter-active,
.project-pop-leave-active {
  transition: opacity 0.25s ease;
}

.project-pop-enter-active .project-pop-panel,
.project-pop-leave-active .project-pop-panel {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.project-pop-enter-from,
.project-pop-leave-to {
  opacity: 0;
}

.project-pop-enter-from .project-pop-panel,
.project-pop-leave-to .project-pop-panel {
  transform: translateY(24px) scale(0.985);
}

/* The video zooms up from smaller instead of sliding in. */
.project-pop-enter-from .project-pop-panel.is-video,
.project-pop-leave-to .project-pop-panel.is-video {
  transform: scale(0.8);
}

/* ---- Tablet and phone --------------------------------------------------- */
@media (max-width: 900px) {
  .home-body {
    display: block;
  }

  .home-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .home {
    --header-height: 64px;
  }

  .home-sidebar {
    position: static;
    height: auto;
    padding: 0 16px;
  }

  .home-filters {
    flex-direction: row;
    gap: 18px;
    margin: 16px -16px 0;
    padding: 0 16px 6px;
    overflow-x: auto;
  }

  .home-filters button {
    flex: 0 0 auto;
    width: auto;
    gap: 6px;
    padding: 8px 0;
    white-space: nowrap;
  }

  .home-filters button.is-active::before {
    left: 0;
    right: 0;
    top: auto;
    bottom: 2px;
    width: auto;
    height: 3px;
  }

  .home-main {
    padding: 0 16px;
  }

  .home-filters {
    margin-bottom: 16px;
  }
}

@media (max-width: 560px) {
  .project-pop-panel {
    inset: 10px 8px 0;
    border-radius: 8px 8px 0 0;
  }

  .project-pop-panel.is-video {
    inset: auto;
    width: calc(100vw - 16px);
    border-radius: 2px;
  }

  .home-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .home-card-media img,
  .home-card-media video {
    aspect-ratio: 4 / 3;
  }
}
</style>
