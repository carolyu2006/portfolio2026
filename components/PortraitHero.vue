<template>
  <section ref="hero" class="portrait-hero" aria-label="Introduction">
    <!-- A big word at the pond's bottom-left. It comes first so the fish and
         leaves, painted after it, swim and float over it. -->
    <p class="pond-word" aria-hidden="true">Projects</p>
    <!-- A quiet how-to for the pond, only where there's a mouse to use it. -->
    <p class="pond-hint" aria-hidden="true">Click to make a ripple · double-click to add a fish</p>
    <div class="water" aria-hidden="true">
      <svg v-for="n in 5" :key="n" :class="{ 'fish-small': n === 3, 'fish-large': n === 4 }" viewBox="0 0 62 38" fill="var(--pink)" style="display:none">
        <path />
        <path d="M17.149 5.93617C18.2021 3.85496 17.8085 0 17.8085 0C17.8085 0 14.0212 1.85578 12.5319 3.95745C10.9772 6.15165 10.5532 10.5532 10.5532 10.5532C12.5319 9.89362 15.7294 8.74162 17.149 5.93617Z"/>
        <path d="M18.7384 20.1066C16.7029 18.9675 12.8349 19.1997 12.8349 19.1997C12.8349 19.1997 14.5309 23.0613 16.5686 24.637C18.696 26.282 23.076 26.8894 23.076 26.8894C22.4996 24.8848 21.4821 21.6421 18.7384 20.1066Z"/>
      </svg>
    </div>
    <div class="composition">
      <div class="pond" aria-hidden="true">
        <i v-for="n in 6" :key="n"></i>
        <div class="pond-detail">
          <svg viewBox="0 0 86 86">
            <path fill="#ef7e89" d="M6.4 13.1 72.9 6.3 79.6 72.9 13 79.7Z" />
            <path fill="#ffafb7" d="M33.5 0 86 33.5 52.5 86 0 52.5Z" />
            <path fill="#fff" d="M26.6 31.8 54.2 26.5 59.5 54.1 31.9 59.5Z" />
          </svg>
        </div>
      </div>
      <h1 aria-label="Carol Yu">
        <span v-if="showName" class="initials">YU <span class="symbol" aria-hidden="true"></span> HF</span>
        <span class="portrait">
          <img src="/assets/images/main/hero-image.webp" width="1250" height="2000" alt="" fetchpriority="high">
        </span>
        <span v-if="showName">Carol</span>
      </h1>
      <div class="intro">
        <span>Hello :)</span>
        <p>I’m Carol, a <strong>Product Designer</strong> exploring how technology can bring convenience and joy to everyday life.</p>
      </div>
      <ul aria-label="Interests">
        <li v-for="tag in ['AI Product Design', 'XR Design', 'Design & Development', 'Game Design']" :key="tag">{{ tag }}</li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { startPond } from '../lib/pond.js'

const showName = false
const hero = ref(null)
let stop
onMounted(() => { stop = startPond(hero.value) })
onBeforeUnmount(() => stop?.())
</script>

<style scoped>
.portrait-hero {
  position: relative;
  /* The portrait's width: the unit the pads and the fish are sized in. */
  --p: 220px;
  /* Pads at the edges may hang off the side; never let them widen the page. */
  overflow-x: clip;
  /* Its own layer stack, so the big pad can sink beneath the word below
     without falling behind the page itself. */
  isolation: isolate;
  --pink: #ffb3b9;
  color: var(--color-black);
  /* --pond-top is the space above the portrait; --pond-span is the total
     space above and below it, so the hero's height stays the same however
     the space is split. */
  --pond-span: calc(clamp(84px, 14vh, 170px) + clamp(80px, 14vh, 150px));
  --pond-top: clamp(72px, 12vh, 148px);
  padding: var(--pond-top) 0 calc(var(--pond-span) - var(--pond-top));
}
.composition {
  width: min(100%, 1040px);
  margin: auto;
  position: relative;
}
h1 {
  position: relative;
  width: 220px;
  margin: auto;
  text-align: center;
  font: 700 80px/.96 var(--font-display);
  color: inherit;
  text-transform: uppercase;
}
.initials {
  display: flex;
  align-items: end;
  justify-content: center;
  gap: 10px;
  margin-bottom: 10px;
}
.symbol {
  width: 102px;
  height: 81px;
  flex: none;
  background: currentColor;
  mask: url('/assets/icons/yu.svg') center / contain no-repeat;
}
.portrait {
  position: relative;
  display: block;
  background: var(--pink);
  isolation: isolate;
}
.portrait img { display: block; width: 100%; height: auto; }
/* Lift the original charcoal to the site's ink while retaining the pink and white. */
.portrait::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--color-black);
  mix-blend-mode: lighten;
}
.water {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.water svg {
  position: absolute;
  top: 0;
  left: 0;
  width: calc(var(--p) * .27);
  aspect-ratio: 62 / 38;
  overflow: visible;
  transform-origin: 0 0;
}
/* Sizes belong to each fish, not its place in the pond, so a fish never
   changes size when another is added or swims away. Fish added with a
   double-click are always the standard size. Like the pads, fish are sized
   from the portrait, so they keep their size against the pads. */
.water svg.fish-small { width: calc(var(--p) * .21); }
.water svg.fish-large { width: calc(var(--p) * .31); }
.intro {
  position: absolute;
  top: 22%;
  right: calc(50% + 165px);
  width: 166px;
  padding-left: 10px;
  border-left: 4px solid var(--pink);
}
.intro span {
  display: inline-block;
  background: var(--color-black);
  color: white;
  padding: 5px 10px;
  font: 16px var(--font-mono);
}
.intro p { margin: 10px 0 0; font: 16px/1.3 var(--font-body); }
ul {
  position: absolute;
  top: 59%;
  left: calc(50% + 150px);
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 11px;
}
li {
  display: flex;
  align-items: center;
  gap: 8px;
  font: 14px/1.2 var(--font-mono);
  white-space: nowrap;
}
li::before {
  content: '#';
  display: grid;
  place-items: center;
  flex: 0 0 14px;
  width: 14px;
  height: 14px;
<<<<<<< Updated upstream
=======
  box-sizing: border-box;
  padding-top: 2px;
>>>>>>> Stashed changes
  background: var(--pink);
  color: var(--color-black);
  font: bold 13px/1 var(--font-mono);
}
/* Layers, bottom to top: the big pad; all the text; the fish and their
   ripples; then the other pads and the portrait. */
.pond-word, .pond-hint, .intro, ul { z-index: 1; }
.water { z-index: 2; }
.pond i, .pond-detail, h1 { z-index: 3; }
.pond-detail {
  position: absolute;
  top: calc(-.12 * var(--p));
  right: clamp(-124px, (1040px - 100vw) / 2 + 4px, -4px);
  width: clamp(66px, 12vw, 112px);
  aspect-ratio: 127 / 112;
  pointer-events: none;
}
.pond-detail::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 75.6%;
  aspect-ratio: 1;
  background: url('/assets/images/main/lotus-leaf.svg') center / contain no-repeat;
  transform: rotate(170deg);
}
.pond-detail svg { position: absolute; right: 0; bottom: 0; width: 67.7%; }
/* The pads are scenery: clicks and double-clicks go through to the water. */
/* The pads are laid out as in the 2025 portfolio, measured from the portrait:
   --x and --y place a pad's centre from the portrait's top centre, and --d is
   its diameter, all in portrait widths (--p). Later pads overlap earlier ones;
   the portrait sits over them all. lib/pond.js sets each pad's angle. */
.pond { --kx: 1; }
.pond i {
  pointer-events: none;
  clip-path: circle(50%);
  position: absolute;
  width: calc(var(--d) * var(--p));
  aspect-ratio: 1;
  left: calc(50% + var(--x) * var(--kx) * var(--p) - var(--d) * var(--p) / 2);
  top: calc(var(--y) * var(--p) - var(--d) * var(--p) / 2);
  background: url('/assets/images/main/lotus-leaf.svg') center / contain no-repeat;
}
.pond i:nth-child(1) { --x: -2.07; --y: -.22; --d: .28; }                /* top-left */
.pond i:nth-child(2) { --x: 1.66; --y: .95; --d: .28; }                  /* right pair: dark below… */
.pond i:nth-child(3) { --x: 1.5; --y: .7; --d: .38; }                    /* …light over it */
.pond i:nth-child(4) { --x: -.71; --y: 1.52; --d: .8; z-index: -1; }     /* the big one, under the portrait and the word */
.pond i:nth-child(5) { --x: -1.6; --y: 1.47; --d: .4; }                 /* bottom-left: dark… */
.pond i:nth-child(6) { --x: -1.43; --y: 1.22; --d: .27; }                /* …small light over it */
.pond i:nth-child(2), .pond i:nth-child(5) { background-image: url('/assets/images/main/lotus-leaf-2.svg'); }
@media (min-width: 761px) {
  .intro { top: 6%; }
  /* The portrait sits a little low, its bottom overlapping the top of the
     PROJECTS letters by 32px. The word's baseline is the hero's bottom edge
     and its capitals rise .708 of its size, so the shift is the space below
     the portrait, less the capitals, plus the overlap. */
  h1 { top: max(0px, var(--pond-span) - var(--pond-top) - .708 * clamp(80px, 13vw, 200px) + 32px); }
}
@media (max-width: 760px) {
  .portrait-hero { --pond-top: clamp(60px, 10svh, 96px); }
  .water { height: calc(1.6 * var(--cover-width) + var(--pond-top) + 18px); }
  .composition {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 26px;
    padding: 0 16px;
    box-sizing: border-box;
    max-width: 510px;
  }
  h1 { grid-column: 1 / -1; width: var(--cover-width); font-size: min(15vw, 68px); }
  .symbol { width: 40%; height: auto; aspect-ratio: 34/27; }
<<<<<<< Updated upstream
  .intro, ul { position: relative; inset: auto; width: auto; align-self: start; }
  ul { margin-top: 8px; }
  .intro p { font-size: 14px; }
  li { font-size: clamp(11px, 3.1vw, 14px); gap: 5px; }
=======
  .intro { grid-row: 2; position: relative; inset: auto; width: auto; }
  .intro p { font-size: 16px; line-height: 1.4; }
  ul { display: none; }
>>>>>>> Stashed changes
  /* Same layout around the smaller portrait, drawn in sideways to fit. */
  .portrait-hero { --p: min(42vw, 190px); --cover-width: min(45vw, 204px); }
  .pond { grid-row: 1; --kx: .62; position: absolute; inset: 0; }
  .pond i:nth-child(1) { margin-left: 28px; }
  .pond i:nth-child(5), .pond i:nth-child(6) { margin-left: -14px; }
  .pond-detail svg { bottom: 14px; }
}

.pond-word {
  position: absolute;
  left: var(--margin-x);
  bottom: 0;
  margin: 0;
  color: var(--color-black);
  font: 700 clamp(80px, 13vw, 200px)/.78 var(--font-display);
  text-transform: uppercase;
  pointer-events: none;
  user-select: none;
}
.pond-hint {
  position: absolute;
  right: var(--margin-x);
  bottom: 0;
  margin: 0;
  color: color-mix(in srgb, var(--color-black) 55%, transparent);
  font: 13px/1.2 var(--font-mono);
  pointer-events: none;
  user-select: none;
}
@media (hover: none), (max-width: 760px) {
  .pond-hint { display: none; }
}
/* Phones: the hero's copy runs to the bottom, so make room for the word. */
@media (max-width: 760px) {
  .portrait-hero {
    --hero-bottom: calc(22vw * .78 + 56px + clamp(76px, 13svh, 120px) - var(--pond-top));
    padding-bottom: var(--hero-bottom);
  }
  .pond-word { left: 16px; bottom: 32px; font-size: 22vw; }
}
</style>
