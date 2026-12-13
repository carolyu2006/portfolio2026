<template>
  <AppHeader />
  <main class="play-page" :class="{ 'is-focus': focusIndex >= 0, 'is-xr': xrOpen }">
    <!-- First person: you stand in the middle and the pieces float on a ring around you. -->
    <section
      class="orbit-stage"
      :style="{ perspective: `${P}px` }"
      aria-label="My play pieces float around you. Drag to look around; pick one to bring it close."
      @pointerdown="onPointerDown"
      @wheel.prevent="onWheel"
      @click="onStageClick"
    >
      <div ref="cameraEl" class="orbit-camera">
        <!-- A café built from the Calm Room of my Foveated Spatial Audio study (same Unity materials and light); the pieces float in it like XR panels. -->
        <PlayRoom class="play-room-wrap" />
        <!-- The ring of pieces: scrolling turns only this; dragging turns your whole view. -->
        <div ref="ringEl" class="orbit-ring">
        <button
          v-for="(item, i) in items"
          :key="item.id"
          type="button"
          class="orbit-card"
          :class="{ 'is-focus': focusIndex === i, 'is-dim': focusIndex >= 0 && focusIndex !== i }"
          :style="cardStyle(i)"
          :tabindex="xrOpen ? 0 : -1"
          :aria-hidden="!xrOpen"
          :aria-label="`${item.title}, ${item.kind}`"
          @click.stop="onCardClick(i)"
          @focus="faceCard(i)"
          @mouseenter="onHover(i, true)"
          @mouseleave="onHover(i, false)"
        >
          <span class="orbit-card__media">
            <video
              v-if="item.video"
              :ref="(el) => (videoEls[i] = el)"
              :src="item.video"
              :poster="item.image ? thumb(item.image) : undefined"
              autoplay muted loop playsinline preload="auto"
            ></video>
            <img
              v-else
              :src="thumb(item.image)"
              alt=""
              decoding="async"
              draggable="false"
            >
          </span>
        </button>
        </div>
      </div>
    </section>

    <div class="orbit-vignette" aria-hidden="true"></div>
    <h1 class="visually-hidden">Play</h1>


    <p class="orbit-hint" aria-hidden="true">{{ xrOpen ? 'Drag to look around · Scroll to turn the pieces · Click one to zoom in' : 'Drag to look around' }}</p>

    <button type="button" class="orbit-xr" :class="{ 'is-on': xrOpen }" :aria-pressed="xrOpen" @click="setXR(!xrOpen)">
      <span class="orbit-xr__dot" aria-hidden="true"></span>
      {{ xrOpen ? 'Close XR' : 'Open XR' }}
    </button>

    <!-- Zoomed: the piece, large, over the dimmed café; click outside or press Esc to close. -->
    <Transition name="orbit-zoom">
      <div v-if="focusItem" class="orbit-zoom" @click="closeFocus">
        <div class="orbit-zoom__frame" :style="{ '--r': zoomRatio }" @click.stop>
          <video
            v-if="focusItem.video"
            :key="focusItem.video"
            :src="focusItem.video"
            :poster="focusItem.image ? thumb(focusItem.image) : undefined"
            autoplay muted loop playsinline
          ></video>
          <img v-else :key="focusItem.image" :src="focusItem.image" :alt="focusItem.title" draggable="false">
        </div>
        <button type="button" class="orbit-zoom__close" aria-label="Close" @click.stop="closeFocus">×</button>
      </div>
    </Transition>

    <!-- Focus: just the piece, plus its link when it has one. -->
    <a
      v-if="focusItem?.href"
      :key="focusItem.href"
      class="orbit-open"
      :href="focusItem.href"
      target="_blank"
      rel="noopener noreferrer"
    >Open it ↗</a>
  </main>
</template>

<script setup>
const p = '/assets/images/play';
// Small copies (960px wide) of the play images, so 30-odd pieces fit in GPU memory.
const thumb = (src) => src.replace('/play/', '/play/thumbs/');

const games = [
  { title: 'Super Maricat', kind: 'Game', image: `${p}/super-maricat.webp` },
  { title: 'Maricat', kind: 'Game', href: 'https://youtu.be/O5TcwrCu_Dw', video: `${p}/maricat.mp4` },
  { title: 'Space Shooter', kind: 'Game', image: `${p}/space-shooter.webp` },
  { title: 'Zelda', kind: 'Game', href: 'https://youtu.be/2VhsPX2RgJA', video: `${p}/zelda.mp4` },
  { title: 'Game Maze', kind: 'Game', href: 'https://youtu.be/Mgj6xAEFDHo', video: `${p}/game_maze.mp4` },
  { title: 'Heartbreak Dodge', kind: 'Game', image: `${p}/heartbreak-dodge.webp` },
  { title: 'Fly Swatter Arena', kind: 'Game', image: `${p}/fly-swatter-arena.webp` },
  { title: 'Maze', kind: 'Game', image: `${p}/maze.webp` }
].map((it) => ({ ...it, cat: 'games' }));

// Art splits into things that move and things that hold still.
const art = [
  { title: 'ITP Spring Show Poster', kind: 'Poster', image: `${p}/springshowposter.webp` },
  { title: 'Cooking Animation', kind: 'Animation', video: `${p}/cook-animation.mp4` },
  { title: 'The False Turn', kind: 'Moving image', video: `${p}/TheFalseTurn.mp4` },
  { title: 'Echoes of Our Step', kind: 'Moving image', image: `${p}/EchoesOfOurStep.webp`, video: `${p}/EchoesOfOurStep.mp4` },
  { title: 'The Invisible Loop', kind: 'Moving image', image: `${p}/TheInvisibleLoop.webp`, video: `${p}/TheInvisibleLoop.mp4` },
  { title: 'Model Me', kind: '3D', image: `${p}/modelMe.webp` },
  { title: 'Model Me II', kind: '3D', image: `${p}/modelMe2.webp` },
  { title: 'XA', kind: 'Moving image', video: `${p}/xa.mp4` },
  { title: 'Band Composition', kind: 'Animation', video: `${p}/band-comp.mp4` },
  { title: 'Visual Study', kind: 'Illustration', image: `${p}/art2.webp` },
  { title: 'Visual Study II', kind: 'Illustration', image: `${p}/art1.webp` },
  { title: 'Visual Study III', kind: 'Illustration', image: `${p}/art3.webp` },
  { title: 'Self Portrait', kind: 'Painting', image: `${p}/selfportrait-blue.webp` },
  { title: 'City Through the Window', kind: 'Painting', image: `${p}/city-through-the-window.webp` },
  { title: 'Sunlit Garden', kind: 'Painting', image: `${p}/sunlit-garden.webp` },
  { title: 'Portrait with Pink Flowers', kind: 'Painting', image: `${p}/portrait-with-pink-flowers.webp` },
  { title: 'Design Study', kind: 'Graphic design', image: `${p}/design1.webp` }
].map((it) => ({ ...it, cat: it.video ? 'motion' : 'stills' }));

const web = [
  { title: 'Pixel Me', kind: 'Web toy', href: 'https://pixel-me-taupe.vercel.app/', video: `${p}/pixelme.mp4` },
  { title: 'Pet Ur Friends', kind: 'Chrome extension', href: 'https://chromewebstore.google.com/detail/pet-ur-friend/onddalpajmjpenfeoppfpcincflmbghb', image: `${p}/PetUrFriends.webp`, video: `${p}/PetUrFriends.mp4` },
  { title: 'Animal Clock', kind: 'Web toy', href: 'https://animal-clock-git-main-carol-projects.vercel.app/', video: `${p}/clock.mp4` },
  { title: 'Dream or Dime', kind: 'Experiment', href: 'https://youtu.be/auyys1KmkXU', image: `${p}/DreamOrDime.webp` },
  { title: 'In History', kind: 'Experiment', href: 'https://youtu.be/e9QJO8i3q8s', image: `${p}/InHistory.webp`, video: `${p}/InHistory.mp4` },
  { title: 'Music Looper', kind: 'Experiment', href: 'https://youtu.be/Bqjvh_u7IWU', image: `${p}/MusicLooper.webp` },
  { title: 'Mixed Reality Coffee Chat', kind: 'Experiment', video: `${p}/mr-coffeechat.mp4` },
  { title: 'Neo Assistant', kind: 'Concept', image: `${p}/NeoAssistant.webp` },
  { title: 'App Design', kind: 'UI', image: `${p}/app4.webp` }
].map((it) => ({ ...it, cat: 'web' }));

const items = [...web, ...games, ...art.filter((it) => it.cat === 'motion'), ...art.filter((it) => it.cat === 'stills')].map((it, i) => ({ ...it, id: i }));

const categories = [
  { id: 'all', label: 'All play' },
  { id: 'web', label: 'Experiments' },
  { id: 'games', label: 'Games' },
  { id: 'motion', label: 'Moving image' },
  { id: 'stills', label: 'Stills & 3D' }
];

// ---- Geometry (world px; your eye is the origin, -z is straight ahead).
// Each piece keeps its original proportions (width / height of its file).
// Every card has the same area as a 720 × 405 frame, so wide and tall
// pieces carry the same weight; they float at FLOAT_SCALE and grow in focus.
const RATIO = {
  'DreamOrDime.webp': 2500 / 1400, 'EchoesOfOurStep.webp': 2500 / 1400, 'InHistory.webp': 2500 / 1400,
  'MusicLooper.webp': 2500 / 1400, 'NeoAssistant.webp': 2500 / 1400, 'PetUrFriends.webp': 2500 / 1400,
  'TheInvisibleLoop.webp': 2500 / 1400, 'TheFalseTurn.mp4': 536 / 720, 'app4.webp': 1444 / 1488,
  'art1.webp': 410 / 600, 'art2.webp': 424 / 600, 'art3.webp': 425 / 600, 'band-comp.mp4': 1502 / 1078,
  'clock.mp4': 1280 / 720, 'cook-animation.mp4': 2388 / 1332, 'design1.webp': 1828 / 1284,
  'fly-swatter-arena.webp': 3119 / 1265, 'game_maze.mp4': 1080 / 598,
  'heartbreak-dodge.webp': 3112 / 1342, 'maricat.mp4': 1080 / 602, 'maze.webp': 3113 / 1334,
  'modelMe.webp': 3024 / 4032, 'modelMe2.webp': 4430 / 3322, 'mr-coffeechat.mp4': 1920 / 1080,
  'pixelme.mp4': 1280 / 898, 'selfportrait-blue.webp': 3632 / 4878,
  'city-through-the-window.webp': 4026 / 3125, 'sunlit-garden.webp': 3561 / 2836,
  'portrait-with-pink-flowers.webp': 4659 / 3496,
  'space-shooter.webp': 3116 / 1291, 'springshowposter.webp': 960 / 1440,
  'super-maricat.webp': 3114 / 833, 'xa.mp4': 1280 / 720, 'zelda.mp4': 1280 / 1042
};
const CARD_AREA = 720 * 405;
const sizeOf = (it) => {
  const file = (it.image || it.video).split('/').pop();
  const ratio = RATIO[file] ?? 16 / 9;
  const w = Math.sqrt(CARD_AREA * ratio);
  return { w, h: w / ratio };
};

// Deal the categories out in turn, so the ring is mixed, then lay the pieces
// edge to edge in bands with one small,
// even gap between neighbours. Nothing moves; you turn to look.
// Two bands, just above and just below eye level, meeting at one gap.
const RING_R = 340;
const GAP = 14; // world px between neighbours, in a band and between bands
const byCat = categories.slice(1).map((c) => items.filter((it) => it.cat === c.id));
const ring = [];
for (let n = 0; ring.length < items.length; n++) byCat.forEach((list) => { if (list[n]) ring.push(list[n]); });

// Fill the band with the least width so far, so the three come out even.
const bandItems = [[], []];
const bandWidth = [0, 0];
ring.forEach((it) => {
  const b = bandWidth.indexOf(Math.min(...bandWidth));
  bandItems[b].push(it);
  bandWidth[b] += sizeOf(it).w;
});
// One scale for every piece: the fullest band just closes the circle.
const circle = 2 * Math.PI * RING_R;
const FLOAT_SCALE = Math.min(...bandItems.map((list, b) => (circle - list.length * GAP) / bandWidth[b]));
const poseOf = {};
bandItems.forEach((list, b) => {
  const gap = (circle - bandWidth[b] * FLOAT_SCALE) / list.length;
  let along = b * 90; // offset the bands so their seams don't line up
  list.forEach((it, order) => {
    const w = sizeOf(it).w * FLOAT_SCALE;
    const h = sizeOf(it).h * FLOAT_SCALE;
    // Top band hangs from the gap, bottom band stands on it.
    const y = (b === 0 ? -1 : 1) * (GAP / 2 + h / 2);
    poseOf[it.id] = { angle: ((along + w / 2) / RING_R) * (180 / Math.PI), y, r: RING_R, band: b, order };
    along += w + gap;
  });
});


// ---- View state
const cameraEl = ref(null);
const videoEls = [];
const P = ref(800);
const view = reactive({ w: 1440, h: 900 });
const hovered = ref(-1);
const focusIndex = ref(-1);
const focusPose = reactive({ yaw: 0, pitch: 0, ring: 0 });
const ringEl = ref(null);
const focusItem = computed(() => (focusIndex.value >= 0 ? items[focusIndex.value] : null));
const zoomRatio = computed(() => {
  if (!focusItem.value) return 16 / 9;
  const { w, h } = sizeOf(focusItem.value);
  return w / h;
});

let yaw = 0;
let pitch = 0;
let targetYaw = 0;
let targetPitch = 0;
let ringTurn = 0; // extra turn of the pieces alone, from scrolling
let targetRing = 0;
let raf = 0;
let reduced = false;

const nearest = (target, ref) => target + 360 * Math.round((ref - target) / 360);

// Every card uses this one list of functions, so the fly-in can interpolate.
const tf = (a, b, x, y, z, s) =>
  `rotateY(${a}deg) rotateX(${b}deg) translate3d(${x}px, ${y}px, ${z}px) scale(${s}) translate(-50%, -50%)`;


const cardStyle = (i) => {
  const pose = poseOf[items[i].id];
  const { w, h } = sizeOf(items[i]);
  const box = { width: `${w}px`, height: `${h}px` };
  // Each piece fades in where it lives, a little further back and smaller, settling forward.
  // They ripple out from the middle of your view to both sides and round behind you;
  // the top row leads the bottom by a beat. Closing runs the same ripple, quicker.
  const away = Math.min(Math.abs(nearest(pose.angle + enterFrom.ring, -enterFrom.yaw) + enterFrom.yaw), 180) / 180;
  const delay = entering.value
    ? (xrOpen.value ? 0.05 + away * 0.75 + pose.band * 0.1 : away * 0.25)
    : 0;
  const motion = entering.value
    ? { transitionDelay: `${delay}s, ${delay}s`, transitionDuration: xrOpen.value ? '1.2s, 0.8s' : '0.6s, 0.4s' }
    : {};
  if (!xrOpen.value) {
    return {
      ...box,
      ...motion,
      opacity: 0,
      pointerEvents: 'none',
      transform: tf(pose.angle, 0, 0, pose.y * 1.06, -pose.r * 1.12, FLOAT_SCALE * 0.9)
    };
  }
  return { ...box, ...motion, transform: tf(pose.angle, 0, 0, pose.y, -pose.r, FLOAT_SCALE) };
};


// ---- Looking around
let drag = null;
let dragged = false;
const onPointerDown = (e) => {
  if (e.button !== 0 || focusIndex.value >= 0) return;
  drag = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY };
  dragged = false;
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp, { once: true });
};
const onPointerMove = (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.lx;
  const dy = e.clientY - drag.ly;
  if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) dragged = true;
  const k = 90 / P.value;
  targetYaw -= dx * k;
  targetPitch = Math.max(-22, Math.min(22, targetPitch + dy * k * 0.7));
  drag.lx = e.clientX;
  drag.ly = e.clientY;
};
const onPointerUp = () => {
  drag = null;
  window.removeEventListener('pointermove', onPointerMove);
  setTimeout(() => { dragged = false; }, 0);
};
// Trackpads keep sending shrinking scroll events after your fingers lift.
// Once the deltas have shrunk three times in a row, that's momentum, not
// you: ignore it until a bigger push arrives.
let lastWheel = 0;
let shrinking = 0;
const onWheel = (e) => {
  if (focusIndex.value >= 0) return;
  const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  shrinking = Math.abs(d) < Math.abs(lastWheel) ? shrinking + 1 : 0;
  lastWheel = d;
  if (shrinking >= 3) return;
  targetRing += d * 0.06; // the pieces turn; the room stays put
};

const faceCard = (i) => {
  if (focusIndex.value >= 0) return;
  targetYaw = nearest(-poseOf[items[i].id].angle - targetRing, yaw);
  targetPitch = 0;
};
const onHover = (i, on) => {
  hovered.value = on ? i : (hovered.value === i ? -1 : hovered.value);
};

// ---- Focus mode
// A click zooms the piece up over the café; the rows stay where they are.
const onCardClick = (i) => {
  if (dragged) return;
  focusIndex.value = i;
};
// (Pulling a piece close to look at it; no longer on click.)
const focusCard = (i) => {
  if (dragged || focusIndex.value === i) return;
  if (focusIndex.value < 0) {
    // Stop turning, so the piece lands right where you are looking.
    targetYaw = yaw;
    targetPitch = pitch;
    focusPose.yaw = yaw;
    focusPose.pitch = pitch;
    targetRing = ringTurn;
    focusPose.ring = ringTurn;
  }
  focusIndex.value = i;
};
const closeFocus = () => { focusIndex.value = -1; };

// ---- XR on and off: the pieces leave, and the café stays.
const xrOpen = ref(false);
const entering = ref(false);
let enterTimer = 0;
let unmounted = false;
// Where you were looking when XR opened or closed, for the ripple.
const enterFrom = { yaw: 0, ring: 0 };
const setXR = (open) => {
  if (!open) closeFocus();
  enterFrom.yaw = targetYaw;
  enterFrom.ring = targetRing;
  entering.value = true;
  xrOpen.value = open;
  clearTimeout(enterTimer);
  enterTimer = setTimeout(() => { entering.value = false; }, 2200);
};
const onStageClick = () => {
  if (!dragged && focusIndex.value >= 0) closeFocus();
};
const step = (dir) => {
  focusIndex.value = (focusIndex.value + dir + items.length) % items.length;
};

const onKey = (e) => {
  if (focusIndex.value >= 0) {
    if (e.key === 'Escape') closeFocus();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
    return;
  }
  if (e.key === 'ArrowRight') targetYaw += 30;
  if (e.key === 'ArrowLeft') targetYaw -= 30;
};

function frame() {
  // No coasting: the view only moves while you drag, scroll or press a key.
  const k = reduced ? 1 : 0.2;
  yaw += (targetYaw - yaw) * k;
  pitch += (targetPitch - pitch) * k;
  ringTurn += (targetRing - ringTurn) * k;
  if (ringEl.value) ringEl.value.style.transform = `rotateY(${ringTurn}deg)`;
  if (cameraEl.value) {
    cameraEl.value.style.transform = `translateZ(${P.value}px) rotateX(${pitch}deg) rotateY(${yaw}deg)`;
  }
  raf = requestAnimationFrame(frame);
}

const onResize = () => {
  view.w = window.innerWidth;
  view.h = window.innerHeight;
  P.value = Math.round(Math.max(420, Math.min(view.w * 0.42, 820)));
};

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Every video plays on its own, unless motion is turned down.
  videoEls.forEach((v) => (reduced ? v?.pause() : v?.play().catch(() => {})));
  onResize();
  window.addEventListener('resize', onResize);
  window.addEventListener('keydown', onKey);
  raf = requestAnimationFrame(frame);
  // Let the room show first, then bring the two rows in once their pictures are ready
  // (or after 1.5 s at most), so no blank panel shows up mid-entrance.
  const ready = Promise.all([...document.querySelectorAll('.orbit-card img')].map((img) => img.decode().catch(() => {})));
  const wait = new Promise((r) => setTimeout(r, 1500));
  const shown = new Promise((r) => setTimeout(r, reduced ? 0 : 450));
  Promise.all([shown, Promise.race([ready, wait])]).then(() => { if (!unmounted) setXR(true); });
});
onBeforeUnmount(() => {
  unmounted = true;
  cancelAnimationFrame(raf);
  clearTimeout(enterTimer);
  window.removeEventListener('resize', onResize);
  window.removeEventListener('keydown', onKey);
  window.removeEventListener('pointermove', onPointerMove);
});

useHead({
  title: 'Play — Carol Yu',
  meta: [{ name: 'description', content: 'Games, moving images, art and experiments by Carol Yu, floating around you.' }],
  link: [
    { rel: 'icon', type: 'image/png', href: '/assets/images/main/logo.svg' },
    { rel: 'stylesheet', href: '/css/styles.css' }
  ],
  script: [{ src: '/js/script.js', body: true }]
})
</script>

<style scoped>
:global(html:has(.play-page)),
:global(body:has(.play-page)) {
  overflow: hidden;
  background-color: #cdb79c;
}

.play-page {
  --bg: #f7f6f3;
  --ink: #2b2a28;
  --muted: #8d8a84;
  --line: rgba(43, 42, 40, 0.13);
  --dot: rgba(43, 42, 40, 0.3);
  --accent: #e2643a;
  position: relative;
  height: 100svh;
  overflow: hidden;
  background: #cdb79c;
  color: var(--ink);
}

.orbit-stage {
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  cursor: grab;
  touch-action: none;
  user-select: none;
}

.orbit-stage:active { cursor: grabbing; }
.is-focus .orbit-stage { cursor: zoom-out; }

.orbit-camera {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 0;
  height: 0;
  transform-style: preserve-3d;
}

.orbit-camera > * {
  position: absolute;
  left: 0;
  top: 0;
  transform-origin: 0 0;
}

/* ---- Pieces ---- */
.orbit-ring {
  transform-style: preserve-3d;
}

.orbit-ring > * {
  position: absolute;
  left: 0;
  top: 0;
  transform-origin: 0 0;
}

.orbit-card {
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease;
}

.orbit-card.is-focus { z-index: 2; cursor: default; }
.orbit-card.is-dim { pointer-events: none; }

/* While XR is on, the café sits a little darker behind the pieces, like a thin black layer over it. */
.play-room-wrap :deep(.play-room__face) { transition: filter 0.9s ease; }
.is-xr .play-room-wrap :deep(.play-room__face) { filter: brightness(0.8); }

/* Warm falloff toward the edges of your view. */
.orbit-vignette {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: radial-gradient(ellipse 75% 70% at 50% 50%, transparent 60%, rgba(60, 40, 20, 0.28));
}

.orbit-card__media {
  position: relative;
  flex: none;
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 30px;
  background: rgba(40, 32, 26, 0.35);
  /* a faint glass rim, like a panel floating in passthrough */
  box-shadow: 0 0 0 8px rgba(255, 246, 230, 0.22), 0 40px 70px -20px rgba(0, 0, 0, 0.45);
  transition: transform 0.4s ease, box-shadow 0.6s ease;
}

.orbit-card:hover:not(.is-focus) .orbit-card__media { transform: translateY(-20px); }
.orbit-card.is-focus .orbit-card__media { border-radius: 14px; box-shadow: 0 60px 120px -30px rgba(0, 0, 0, 0.4); }
.orbit-card:focus-visible { outline: 8px solid var(--accent); outline-offset: 14px; border-radius: 30px; }

.orbit-card img,
.orbit-card video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}

/* ---- Overlay UI ---- */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.orbit-hint {
  position: absolute;
  right: var(--margin-x);
  bottom: 28px;
  z-index: 3;
  margin: 0;
  color: #fff;
  text-shadow: 0 1px 8px rgba(40, 26, 14, 0.55);
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  pointer-events: none;
  transition: opacity 0.4s ease;
}

.is-focus .orbit-hint { opacity: 0; }
.is-focus .orbit-xr { opacity: 0; pointer-events: none; }

.orbit-zoom {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 96px 0 110px;
  background: rgba(22, 15, 10, 0.62);
  cursor: zoom-out;
}

.orbit-zoom__frame {
  /* as large as fits between the header and the bottom buttons, at the piece's own proportions */
  width: min(88vw, 1200px, calc((100vh - 206px) * var(--r)));
  aspect-ratio: var(--r);
  overflow: hidden;
  border-radius: 14px;
  box-shadow: 0 60px 120px -30px rgba(0, 0, 0, 0.5);
  cursor: default;
}

.orbit-zoom__frame video,
.orbit-zoom__frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: #111;
}

.orbit-zoom__close {
  position: absolute;
  top: 84px;
  right: var(--margin-x);
  width: 44px;
  height: 44px;
  border: 1.5px solid #fff;
  border-radius: 50%;
  background: transparent;
  color: #fff;
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.orbit-zoom__close:hover { background: #fff; color: var(--color-foreground); }

.orbit-zoom-enter-active,
.orbit-zoom-leave-active { transition: opacity 0.35s ease; }
.orbit-zoom-enter-active .orbit-zoom__frame,
.orbit-zoom-leave-active .orbit-zoom__frame { transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1); }
.orbit-zoom-enter-from,
.orbit-zoom-leave-to { opacity: 0; }
.orbit-zoom-enter-from .orbit-zoom__frame,
.orbit-zoom-leave-to .orbit-zoom__frame { transform: scale(0.88); }

.orbit-xr {
  position: absolute;
  left: var(--margin-x);
  bottom: 22px;
  z-index: 4;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 11px 20px 11px 16px;
  border: 1.5px solid var(--color-foreground);
  background: #fff;
  color: var(--color-foreground);
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.orbit-xr:hover { background: var(--color-foreground); color: #fff; }

.orbit-xr__dot {
  width: 9px;
  height: 9px;
  border: 1.5px solid currentColor;
  border-radius: 50%;
}

.orbit-open {
  position: absolute;
  left: 50%;
  bottom: 30px;
  z-index: 6;
  padding: 12px 26px;
  border: 1.5px solid var(--color-foreground);
  background: var(--color-foreground);
  color: #f7f6f3;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 16px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  transform: translateX(-50%);
  transition: background-color 0.2s ease, color 0.2s ease;
  animation: open-in 0.5s 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.orbit-open:hover {
  background: #f7f6f3;
  color: var(--color-foreground);
}

@keyframes open-in {
  from { opacity: 0; transform: translate(-50%, 14px); }
}

@media (max-width: 700px) {
  .orbit-hint { left: auto; right: var(--margin-x); bottom: 80px; max-width: 60%; text-align: right; }
  .orbit-xr { bottom: 18px; }
  .is-focus .orbit-xr { opacity: 0; pointer-events: none; }
  .orbit-open { bottom: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .orbit-card { transition-duration: 0.01s; }
}
</style>
