<template>
  <AppHeader />
  <main
    class="play-page"
    :class="{ 'is-focus': focusIndex >= 0, 'is-xr': xrOpen, 'is-on': power, 'is-ar': mode === 'ar', 'is-room': roomOn, 'is-built': roomBuilt, 'is-first': firstOpen }"
  >
    <!-- The page starts white with the big word; the scene then builds over it. -->
    <div class="play-head" :style="headLift ? { transform: `translateY(${-headLift}px)` } : undefined">
      <p class="play-word" aria-hidden="true">Playground</p>
      <div class="play-note">
        <p class="play-note__label">[ I love creating ]</p>
        <p>Games, moving images, art and experiments, floating around you as panels.</p>
      </div>
    </div>
    <!-- The café, on its own layer behind the pieces, so it can open out from
         the middle of your view without touching them. It turns with the same
         camera. A café built from the Calm Room of my Foveated Spatial Audio
         study (same Unity materials and light); the pieces float in it like XR panels. -->
    <div class="room-stage" :style="hydrated ? { perspective: `${P}px` } : undefined" aria-hidden="true">
      <div ref="roomCameraEl" class="orbit-camera">
        <PlayRoom class="play-room-wrap" />
      </div>
    </div>
    <!-- First person: you stand in the middle and the pieces float on a ring around you. -->
    <section
      class="orbit-stage"
      :style="hydrated ? { perspective: `${P}px` } : undefined"
      aria-label="My play pieces float around you. Drag to look around; pick one to bring it close."
      @pointerdown="onPointerDown"
      @wheel.prevent="onWheel"
      @click="onStageClick"
    >
      <div ref="cameraEl" class="orbit-camera">
        <!-- The ring of pieces: scrolling turns only this; dragging turns your whole view. -->
        <div ref="ringEl" class="orbit-ring">
        <button
          v-for="(item, i) in items"
          :key="item.id"
          type="button"
          class="orbit-card"
          :class="{ 'is-focus': focusIndex === i }"
          :aria-pressed="focusIndex === i"
          :style="cardStyle(i)"
          :tabindex="xrOpen ? 0 : -1"
          :aria-hidden="!xrOpen"
          :aria-label="`${item.title}, ${item.kind}`"
          @click.stop="onCardClick(i)"
          @focus="onCardFocus($event, i)"
        >
          <span class="orbit-card__media">
            <video
              v-if="item.video"
              :ref="(el) => (videoEls[i] = el)"
              :src="item.video"
              :poster="posterOf(item)"
              muted loop playsinline preload="none"
            ></video>
            <img
              v-else
              :src="focusIndex === i ? item.image : thumb(item.image)"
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

    <!-- AR, switched off: the pieces leave the room and lie flat in a grid on
         the page instead, to scroll through. -->
    <Transition name="play-grid" :duration="{ enter: 0, leave: 700 }">
      <section v-if="gridOn" ref="gridEl" class="play-grid" aria-label="Play pieces" @scroll="onGridScroll">
        <div class="play-grid__cols">
        <component
          :is="item.href ? 'a' : 'div'"
          v-for="(item, i) in items"
          :key="item.id"
          class="play-grid__item"
          :style="{ '--i': i }"
          :href="item.href"
          :target="item.href ? '_blank' : undefined"
          :rel="item.href ? 'noopener noreferrer' : undefined"
          :aria-label="item.title"
          @mouseenter="playGridVideo($event, true)"
          @mouseleave="playGridVideo($event, false)"
        >
          <span class="play-grid__media">
            <img v-if="item.image" :src="thumb(item.image)" :alt="item.title" loading="lazy" decoding="async">
            <video
              v-if="item.video"
              :class="{ 'is-over': item.image }"
              :src="item.video"
              :poster="item.image ? undefined : posterOf(item)"
              muted loop playsinline preload="none"
              aria-hidden="true"
            ></video>
          </span>
        </component>
        </div>
      </section>
    </Transition>
    <h1 class="visually-hidden">Play</h1>


    <p v-if="hint" class="orbit-hint" aria-hidden="true">{{ hint }}</p>

    <!-- Bottom right, two switches: what surrounds you (the VR café, or AR:
         the plain page), and whether the panels are showing. -->
    <div class="play-controls">
      <div class="play-control">
        <div class="play-mode" role="group" aria-label="VR or AR">
          <button type="button" :aria-pressed="mode === 'vr'" title="VR: stand in a café" @click="setMode('vr')">VR</button>
          <button type="button" :aria-pressed="mode === 'ar'" title="AR: no room, just the page" @click="setMode('ar')">AR</button>
        </div>
      </div>
      <div class="play-control">
        <button type="button" class="play-power" :aria-pressed="power" @click="togglePanels">
          <template v-if="mode === 'ar'">
            <svg v-if="power" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/></svg>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 7.5l6-1.5v11l-6 1.5z"/><path d="M15 6l6 1.5v11L15 17z"/><path d="M10.5 5h3v14h-3z"/></svg>
          </template>
          <template v-else>
            <svg v-if="power" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6 0 9.5 7 9.5 7a16.6 16.6 0 0 1-2.6 3.4M6.6 6.6A16.4 16.4 0 0 0 2.5 12S6 19 12 19a9.8 9.8 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"/><circle cx="12" cy="12" r="3"/></svg>
          </template>
          {{ mode === 'ar' ? (power ? 'Grid' : 'Float') : (power ? 'Hide' : 'Show') }}
        </button>
      </div>
    </div>

    <a
      v-if="focusItem?.href"
      :key="focusItem.href"
      class="orbit-open"
      :href="focusItem.href"
      target="_blank"
      rel="noopener noreferrer"
    >Open project ↗</a>
  </main>
</template>

<script setup>
const p = '/assets/images/play';
// Small copies (960px wide) of the play images, so 30-odd pieces fit in GPU memory.
const thumb = (src) => src.replace('/play/', '/play/thumbs/');
// A still to show before a video loads: its own image, or its first frame.
const posterOf = (it) => (it.image ? thumb(it.image) : it.video.replace('/play/', '/play/posters/').replace(/\.mp4$/, '.webp'));

const games = [
  // Orango party games (橘子方块 / 大橘未定): covers made with scripts/orango-covers
  { title: 'Ortris', kind: 'Party game', image: `${p}/orango-ortris.webp`, video: `${p}/orango-ortris.mp4` },
  { title: 'Unripe', kind: 'Party game', image: `${p}/orango-unripe.webp`, video: `${p}/orango-unripe.mp4` },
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
  { title: 'Michelle Pan Portfolio', kind: 'Website', image: `${p}/michelle-portfolio.webp`, video: `${p}/michelle-portfolio.mp4` },
  { title: 'Orango Game Gallery', kind: 'Website', image: `${p}/orango-game-gallery.webp`, video: `${p}/orango-game-gallery.mp4` },
  { title: 'Pixel Me', kind: 'Web toy', href: 'https://pixel-me-taupe.vercel.app/', video: `${p}/pixelme.mp4` },
  { title: 'Pet Ur Friends', kind: 'Chrome extension', href: 'https://chromewebstore.google.com/detail/pet-ur-friend/onddalpajmjpenfeoppfpcincflmbghb', image: `${p}/PetUrFriends.webp`, video: `${p}/PetUrFriends.mp4` },
  { title: 'Animal Clock', kind: 'Web toy', href: 'https://animal-clock-git-main-carol-projects.vercel.app/', video: `${p}/clock.mp4` },
  { title: 'Dream or Dime', kind: 'Experiment', href: 'https://youtu.be/auyys1KmkXU', image: `${p}/DreamOrDime.webp` },
  { title: 'In History', kind: 'Experiment', href: 'https://youtu.be/e9QJO8i3q8s', image: `${p}/InHistory.webp`, video: `${p}/InHistory.mp4` },
  { title: 'Music Looper', kind: 'Experiment', href: 'https://youtu.be/Bqjvh_u7IWU', image: `${p}/MusicLooper.webp` },
  { title: 'Mixed Reality Coffee Chat', href: '/projects/mixed-reality-coffee-chat', kind: 'Experiment', video: `${p}/mr-coffeechat.mp4` },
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
  'michelle-portfolio.webp': 1600 / 908, 'orango-game-gallery.webp': 1600 / 908,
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
const roomCameraEl = ref(null);
const videoEls = [];
const P = ref(800);
// Until the script runs, CSS holds the same view (perspective and camera),
// so the ring is already in place on the first frame, with no jump.
const hydrated = ref(false);
const view = reactive({ w: 1440, h: 900 });
const focusIndex = ref(-1);

const ringEl = ref(null);
const focusItem = computed(() => (focusIndex.value >= 0 ? items[focusIndex.value] : null));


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
    ? (xrOpen.value ? 0.08 + away * 1.0 + pose.band * 0.14 : away * 0.35)
    : 0;
  const motion = entering.value
    ? { transitionDelay: `${delay}s, ${delay}s`, transitionDuration: xrOpen.value ? '1.6s, 1.1s' : '0.85s, 0.55s' }
    : {};
  if (!xrOpen.value) {
    return {
      ...box,
      ...motion,
      opacity: 0,
      pointerEvents: 'none',
      transform: tf(pose.angle, 0, 0, pose.y * 1.06 + 60, -pose.r * 1.3, FLOAT_SCALE * 0.8)
    };
  }
  if (focusIndex.value === i) {
    // Cancel the ring and camera rotations in reverse order so the selected
    // piece faces the viewer. Use the nearest turn for a short flight.
    const front = nearest(-yaw - ringTurn, pose.angle);
    const depth = RING_R * .4;
    const fit = Math.min(view.w * .77 / w, view.h * .67 / h);
    return { ...box, transform: tf(front, -pitch, 0, 0, -depth, fit * depth / P.value) };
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
  if (!dragged && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) <= 6) return;
  dragged = true;
  const dx = e.clientX - drag.lx;
  const dy = e.clientY - drag.ly;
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

const closeFocus = () => {
  focusIndex.value = -1;
};

const onCardFocus = (event, i) => {
  // Only deliberate keyboard navigation should turn the room.
  if (drag || !event.currentTarget.matches(':focus-visible')) return;
  if (focusIndex.value !== i) closeFocus();
  targetYaw = nearest(-poseOf[items[i].id].angle - targetRing, yaw);
  targetPitch = 0;
};

const onCardClick = (i) => {
  if (dragged) return;
  if (focusIndex.value === i) return closeFocus();
  targetYaw = yaw;
  targetPitch = pitch;
  targetRing = ringTurn;

  focusIndex.value = i;
};

// ---- XR on and off: the pieces leave, and the café stays.
// The pieces are already there when the page opens (no entrance); their
// animations play only when the app is switched off and on.
const xrOpen = ref(true);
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
  enterTimer = setTimeout(() => { entering.value = false; }, 3000);
};
// ---- Two separate switches:
//   mode  — what surrounds you: the VR café, or AR (the plain page).
//   power — whether the panels (the pieces) are showing.
// VR + panels: the café with the pieces in it. VR, no panels: just the café.
// AR + panels: the pieces over the plain page. AR, no panels: a flat grid.
const power = ref(true);
const mode = ref('ar');
const roomOn = ref(false);     // the café is showing or building in
const roomBuilt = ref(false);  // the build has finished (masks and blur dropped)
let powerTimer = 0;
let introModeTimer = 0;
let piecesReady = Promise.resolve();
// The café opens out in a soft circle from the middle of your view (VR), and
// closes back into it (AR). CSS does the motion (--reach on .room-stage);
// once open, the mask is dropped.
// The first time, when the page opens, it is a little slower.
const OPEN_MS = 1600;
const FIRST_OPEN_MS = 2100;
const firstOpen = ref(true);
let roomTimer = 0;
const showRoom = (on) => {
  clearTimeout(roomTimer);
  if (on) {
    roomOn.value = true;
    roomTimer = setTimeout(() => {
      roomBuilt.value = true;
      firstOpen.value = false;
    }, reduced ? 0 : (firstOpen.value ? FIRST_OPEN_MS : OPEN_MS));
    return;
  }
  firstOpen.value = false;
  // Put the (fully open) mask back on first, then let it close.
  roomBuilt.value = false;
  // Once Vue has put it back, read a style so the browser applies it now,
  // then start closing straight away (no waiting on animation frames).
  nextTick(() => {
    if (unmounted || mode.value !== 'ar') return;
    const stage = document.querySelector('.room-stage');
    if (stage) getComputedStyle(stage).getPropertyValue('--reach');
    roomOn.value = false;
  });
};
// Show the panels: they ripple back in around you.
const turnOn = () => {
  clearTimeout(powerTimer);
  power.value = true;
  piecesReady.then(() => {
    if (unmounted || !power.value) return;
    setXR(true);
  });
};
// Hide the panels: they drift away; the surroundings stay as they are.
const turnOff = () => {
  clearTimeout(powerTimer);
  power.value = false;
  setXR(false);
};
// AR with the panels hidden shows them flat, as a grid. The title scrolls up
// with it; Float runs it quickly back to the top first, then the panels float.
const gridEl = ref(null);
const headLift = ref(0);
const onGridScroll = () => { headLift.value = gridEl.value?.scrollTop || 0; };
let gridRaf = 0;
// The grid clears first (power on removes it), then the panels float in.
const floatIn = () => {
  if (reduced) { turnOn(); return; }
  power.value = true;
  clearTimeout(powerTimer);
  powerTimer = setTimeout(turnOn, 320);
};
const floatFromGrid = () => {
  const el = gridEl.value;
  const from = el?.scrollTop || 0;
  if (!el || from < 2 || reduced) { floatIn(); return; }
  const ms = Math.min(450, 180 + from * 0.12);
  const start = performance.now();
  cancelAnimationFrame(gridRaf);
  const step = (now) => {
    const t = Math.min(1, (now - start) / ms);
    el.scrollTop = from * (1 - (1 - (1 - t) ** 3));
    if (t < 1) gridRaf = requestAnimationFrame(step);
    else floatIn();
  };
  gridRaf = requestAnimationFrame(step);
};
// The line at the bottom left says what you can do right now.
const hint = computed(() => {
  if (power.value) return 'Drag to look around · Scroll to browse · Click to enlarge';
  if (mode.value === 'vr') return 'Drag to look around';
  return '';
});
const gridOn = computed(() => !power.value && mode.value === 'ar');
watch(() => gridOn.value, (on) => { if (!on) headLift.value = 0; });
// Grid videos play while the pointer is over them.
const playGridVideo = (event, on) => {
  const video = event.currentTarget.querySelector('video');
  if (!video || reduced) return;
  if (on) video.play().catch(() => {});
  else video.pause();
};
<<<<<<< Updated upstream
const setMode = (next) => {
  clearTimeout(introModeTimer);
=======
const viewKey = 'playground-view';
const rememberView = (nextMode, panels) => {
  clearTimeout(introModeTimer);
  try {
    sessionStorage.setItem(viewKey, JSON.stringify({ mode: nextMode, panels }));
  } catch { /* Storage may be disabled. */ }
};
const readView = () => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(viewKey));
    if (['ar', 'vr'].includes(saved?.mode) && typeof saved.panels === 'boolean') return saved;
  } catch { /* Fall back to the default entrance. */ }
};
const togglePanels = () => {
  rememberView(mode.value, !power.value);
  if (power.value) turnOff();
  else if (gridOn.value) floatFromGrid();
  else turnOn();
};
const setMode = (next, remember = true) => {
  if (remember) rememberView(next, power.value);
>>>>>>> Stashed changes
  if (mode.value === next) return;
  mode.value = next;
  showRoom(next === 'vr');
};

const onStageClick = () => {
  if (!dragged && focusIndex.value >= 0) closeFocus();
};
const onKey = (e) => {
  if (focusIndex.value >= 0) {
    if (e.key === 'Escape') closeFocus();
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
  const view3d = `translateZ(${P.value}px) rotateX(${pitch}deg) rotateY(${yaw}deg)`;
  if (roomCameraEl.value) roomCameraEl.value.style.transform = view3d;
  if (cameraEl.value) {
    cameraEl.value.style.transform = view3d;
  }
  raf = requestAnimationFrame(frame);
}

const onResize = () => {
  closeFocus();
  view.w = window.innerWidth;
  view.h = window.innerHeight;
  P.value = Math.round(Math.max(420, Math.min(view.w * 0.42, 820)));
};

// Load the ring's videos VIDEO_SLOTS at a time, nearest the front first, so
// the first ones start quickly instead of all of them crawling in together.
const VIDEO_SLOTS = 3;
const loadRingVideos = () => {
  const queue = items
    .map((it, i) => ({ v: videoEls[i], away: Math.abs(nearest(poseOf[it.id].angle, 0)) }))
    .filter((q) => q.v)
    .sort((a, b) => a.away - b.away)
    .map((q) => q.v);
  const next = () => {
    const v = queue.shift();
    if (!v || unmounted) return;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      v.removeEventListener('canplaythrough', finish);
      v.removeEventListener('error', finish);
      clearTimeout(timer);
      next();
    };
    v.addEventListener('canplaythrough', finish);
    v.addEventListener('error', finish);
    const timer = setTimeout(finish, 6000); // a slow file doesn't hold up the rest
    v.preload = 'auto';
    v.play().catch(finish);
  };
  for (let n = 0; n < VIDEO_SLOTS; n++) next();
};

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Every video plays on its own, unless motion is turned down. They load a
  // few at a time, the ones in front of you first; until then each shows its poster.
  // (Phones open on the grid, where videos load only when touched.)
  const phone = window.matchMedia('(max-width: 640px)').matches;
  const saved = phone ? null : readView();
  if (!reduced && !phone) loadRingVideos();
  onResize();
  // Phones skip the 3D room: Play opens straight on the flat grid.
<<<<<<< Updated upstream
  if (window.matchMedia('(max-width: 640px)').matches) {
    mode.value = 'ar';
    power.value = false;
    xrOpen.value = false;
=======
  if (phone || saved) {
    mode.value = saved?.mode ?? 'ar';
    power.value = saved?.panels ?? false;
    xrOpen.value = power.value;
    roomOn.value = roomBuilt.value = mode.value === 'vr';
>>>>>>> Stashed changes
    firstOpen.value = false;
  }
  hydrated.value = true;
  window.addEventListener('resize', onResize);
  window.addEventListener('keydown', onKey);
  raf = requestAnimationFrame(frame);
  // The pieces come in once their pictures are ready (or after 1.5 s at
  // most), so no blank panel shows up mid-entrance.
  const posters = [...document.querySelectorAll('.orbit-card video[poster]')].map((v) => {
    const img = new Image();
    img.src = v.poster;
    return img;
  });
  const ready = Promise.all([...document.querySelectorAll('.orbit-card img'), ...posters].map((img) => img.decode().catch(() => {})));
  piecesReady = Promise.race([ready, new Promise((r) => setTimeout(r, 1500))]);
  // The page opens with the pieces over the white page; after a moment the
  // café builds in behind them (in VR).
<<<<<<< Updated upstream
  if (!window.matchMedia('(max-width: 640px)').matches) {
    introModeTimer = setTimeout(() => {
      if (!unmounted) setMode('vr');
=======
  if (!phone && !saved) {
    introModeTimer = setTimeout(() => {
      if (!unmounted) setMode('vr', false);
>>>>>>> Stashed changes
    }, reduced ? 0 : 1100);
  }
});
onBeforeUnmount(() => {
  unmounted = true;
  cancelAnimationFrame(raf);
  cancelAnimationFrame(gridRaf);
  clearTimeout(enterTimer);
  clearTimeout(roomTimer);
  clearTimeout(powerTimer);
  clearTimeout(introModeTimer);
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
  background-color: var(--color-white);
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
  background: var(--color-white);
  color: var(--ink);
}

/* The big word (the same size as the Research page title) with a short note
   beside it, centred together near the top. Both sit under the scene. */
.play-head {
  --head-top: clamp(84px, 7.4vw, 118px);
  position: absolute;
  top: var(--head-top);
  /* Same side margins as the grid, so the word lines up with its left edge
     and the note with its right edge. */
  left: clamp(20px, 7.8vw, 120px);
  right: clamp(20px, 7.8vw, 120px);
  z-index: 0;
  display: flex;
  /* The note is centred on the word, at the far right. */
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  pointer-events: none;
  user-select: none;
}

.play-note {
  flex: none;
  width: 260px;
  color: var(--color-gray);
  font: 400 13px/1.6 var(--font-mono);
}

/* Set on the paragraphs themselves, since the site's p rule would win. */
.play-note p {
  margin: 0;
  color: inherit;
  font: inherit;
}

.play-note__label {
  margin-bottom: 8px !important;
  color: var(--color-foreground);
  letter-spacing: .07em;
  text-transform: uppercase;
}

.play-word {
  margin: 0;
  color: var(--color-black);
  font: 700 clamp(64px, 12vw, 176px)/.9 var(--font-display);
  text-transform: uppercase;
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

/* First-frame view, the same as the script sets (P = 42vw, 420–820px). */
.orbit-stage,
.room-stage { perspective: clamp(420px, 42vw, 820px); }
.orbit-camera {
  transform: translateZ(clamp(420px, 42vw, 820px));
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
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease;
}

.orbit-card.is-focus { cursor: zoom-out; }

/* ---- The café opens out from the middle of your view in a soft circle,
   and closes back into it. The mask is dropped once it is fully open. */
@property --reach {
  syntax: '<length>';
  inherits: false;
  initial-value: 0px;
}
.room-stage {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  --reach: 0px;
  -webkit-mask-image: radial-gradient(circle at 50% 50%, #000 calc(var(--reach) - 18vmax), transparent var(--reach));
  mask-image: radial-gradient(circle at 50% 50%, #000 calc(var(--reach) - 18vmax), transparent var(--reach));
  transition: --reach 1.3s cubic-bezier(.2, .55, .3, 1);
}
.is-room .room-stage {
  --reach: 90vmax; /* just past the screen's corners (feather included) */
  transition: --reach 1.6s cubic-bezier(.2, .55, .3, 1);
}
.is-first.is-room .room-stage {
  transition: --reach 2.1s cubic-bezier(.65, 0, .35, 1);
}
.is-built .room-stage {
  -webkit-mask-image: none;
  mask-image: none;
}

/* Keep the café's warm palette and dim only the room behind the work. */
.play-room-wrap :deep(.play-room__face) {
  filter: contrast(.96) brightness(1.05);
  transition: filter 1.2s ease;
}
.is-xr .play-room-wrap :deep(.play-room__face) {
  filter: contrast(.96) brightness(.96);
}

/* ---- Grid (AR, switched off) ----
   Starts under the PLAY title and scrolls on its own; the cards come in one
   after another once the floating pieces have left. */
.play-grid {
  position: absolute;
  /* Starts under the site header and scrolls the whole area; the title is
     moved up in step with it (headLift). */
  inset: 52px 0 0;
  padding-top: calc(clamp(84px, 7.4vw, 118px) + clamp(64px, 12vw, 176px) * .9 + 40px - 52px) !important;
  z-index: 5;
  overflow-y: auto;
  overflow-x: hidden; /* cards slide in from the side */
  box-sizing: border-box;
  padding: 0 clamp(20px, 7.8vw, 120px) 110px;
}

/* Columns, so every piece keeps its own proportions. */
.play-grid__cols {
  columns: 4 200px;
  column-gap: 16px;
}

.play-grid__item {
  display: block;
  margin-bottom: 16px;
  break-inside: avoid;
  animation: play-grid-in .6s cubic-bezier(.22, 1, .36, 1) both;
  animation-delay: calc(350ms + var(--i) * 28ms);
}

.play-grid__media {
  position: relative;
  display: block;
  overflow: hidden;
  background: #f4f2ea;
}

.play-grid__media img,
.play-grid__media video {
  display: block;
  width: 100%;
  height: auto;
  transition: transform .5s cubic-bezier(.22, 1, .36, 1);
}

/* A piece with a still and a video shows the still until you hover it. */
.play-grid__media video.is-over {
  position: absolute;
  inset: 0;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity .3s ease;
}

.play-grid__item:hover video.is-over { opacity: 1; }
.play-grid__item:hover .play-grid__media > * { transform: scale(1.03); }

@keyframes play-grid-in {
  from { opacity: 0; transform: translateX(28px); }
}

/* Leaving (Float): the cards slide off sideways and fade one after another, quickly. */
.play-grid-leave-active { pointer-events: none; }
.play-grid-leave-active .play-grid__item {
  animation: play-grid-out .45s cubic-bezier(.4, 0, .2, 1) both;
  animation-delay: calc(min(var(--i), 20) * 12ms);
}
@keyframes play-grid-out {
  to { opacity: 0; transform: translateX(-20px) scale(.96); filter: blur(4px); }
}

@media (max-width: 880px) {
  .play-grid__cols { columns: 2; column-gap: 10px; }
  .play-grid__item { margin-bottom: 10px; }
  /* Phones: the note goes under the word. */
  .play-head { flex-direction: column; align-items: flex-start; gap: 14px; }
  .play-note { width: min(260px, 100%); font-size: 12px; padding-bottom: 0; }
  .play-grid { padding-top: calc(clamp(84px, 7.4vw, 118px) + 64px * .9 + 160px - 52px) !important; }
}

/* Warm falloff toward the edges of your view. */
.orbit-vignette {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: radial-gradient(ellipse 75% 70% at 50% 50%, transparent 60%, rgba(60, 40, 20, 0.12));
  opacity: 0;
  transition: opacity 1s ease;
}

.is-room .orbit-vignette { opacity: 1; }

.orbit-card__media {
  position: relative;
  flex: none;
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 2px;
  background: #f4f2ea;
  box-shadow: 0 0 0 6px #f4f2ea, 0 0 0 7px #272522, 0 22px 42px -14px #17141080;
  transition: transform 0.4s ease, box-shadow 0.6s ease;
}

.orbit-card:not(.is-focus) { cursor: zoom-in; }
.orbit-card.is-focus .orbit-card__media { border-radius: 2px; box-shadow: 0 60px 120px -30px rgba(0, 0, 0, 0.4); }
.orbit-card:focus-visible { outline: 8px solid var(--accent); outline-offset: 14px; border-radius: 2px; }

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
  left: var(--margin-x);
  bottom: 28px;
  z-index: 3;
  margin: 0;
  color: #201f1d;
  background: #f4f2ea;
  padding: 7px 10px;
  line-height: 1.35;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  pointer-events: none;
  transition: opacity 0.4s ease;
}

.play-controls {
  position: absolute;
  right: var(--margin-x);
  bottom: 22px;
  z-index: 7;
  display: flex;
  align-items: flex-end;
  gap: 10px;
}

.play-control {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
}


.play-mode {
  display: flex;
  border: 1.5px solid var(--color-foreground);
  background: #f4f2ea;
}

.play-mode button,
.play-power {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin: 0;
  padding: 11px 16px;
  border: 0;
  background: none;
  color: var(--color-foreground);
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.play-mode button + button { border-left: 1.5px solid var(--color-foreground); }
.play-mode button[aria-pressed='true'] { background: var(--color-foreground); color: #fff; }
.play-mode button[aria-pressed='false']:hover { background: rgba(43, 42, 40, 0.08); }

.play-power {
  border: 1.5px solid var(--color-foreground);
  background: #f4f2ea;
}

.play-power:hover { background: var(--color-foreground); color: #fff; }
.play-power svg { width: 16px; height: 16px; }

.orbit-open {
  position: absolute;
  left: 50%;
  bottom: 22px;
  z-index: 6;
  padding: 12px 26px;
  border: 1.5px solid var(--color-foreground);
  background: var(--color-foreground);
  color: #f7f6f3;
  font-family: var(--font-mono);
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

@media (max-width: 880px) {
  /* Phones: the controls take the bottom row, the open link and hint stack above. */
  .orbit-hint { left: var(--margin-x); right: auto; bottom: 112px; max-width: min(64%, 330px); font-size: 11px; }
  .play-controls { bottom: 18px; }
  .play-mode button, .play-power { padding: 10px 12px; font-size: 13px; }
  .orbit-open { left: var(--margin-x); bottom: 64px; transform: none; animation: none; padding: 10px 12px; font-size: 13px; }
}

/* Phones: just the grid. The 3D room, floating panels and their controls are hidden. */
@media (max-width: 640px) {
  .room-stage,
  .orbit-stage,
  .orbit-vignette,
  .orbit-hint,
  .play-controls,
  .orbit-open { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .orbit-card { transition-duration: 0.01s; }
  .play-grid__item { animation: none; }
  .room-stage,
  .is-room .room-stage { transition: none; }
}
@media (max-width: 768px) {
  .play-head { inset-inline: var(--margin-x); }
  .play-grid { padding-inline: var(--margin-x); }
  .play-word { font-size: clamp(48px, 15vw, 64px); }
}
</style>
