<template>
  <section ref="root" class="desk-hero" :class="{ 'is-ready': ready, 'desk-photo': !useThree }">
    <canvas v-if="useThree" ref="canvas" class="desk-canvas" aria-hidden="true"></canvas>
    <img v-else class="desk-background" src="/assets/images/desk/desk-hero.webp"
      width="2172" height="567" alt="" fetchpriority="high">
    <div ref="copy" class="desk-copy">
      <h1 class="desk-role">Carol Yu is a product designer and creative technologist who crafts experiences that resonate.</h1>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';

// Switch back to the interactive desk without loading WebGL in photo mode.
const useThree = false;
const root = ref(null);
const canvas = ref(null);
const copy = ref(null);
const ready = ref(!useThree);
let destroy = null;
let unmounted = false;

// Where the objects go, in hero pixels: to the right of the name on wide
// screens, under it on narrow ones.
const fitRect = (w, h) => {
  const hostBox = root.value.getBoundingClientRect();
  const copyBox = copy.value.getBoundingClientRect();
  if (w >= 900) {
    const left = copyBox.right - hostBox.left + w * 0.03;
    const right = w - Math.max(24, w * 0.03);
    return { x: left, y: h * 0.1, w: right - left, h: h * 0.8 };
  }
  const top = copyBox.bottom - hostBox.top + 8;
  return { x: w * 0.04, y: top, w: w * 0.92, h: Math.max(80, h - top - 20) };
};

const PAPER_COLOR = '/assets/images/desk/kraft-color.webp';
const PAPER_NORMAL = '/assets/images/desk/kraft-normal.webp';
const loadImage = (src) => {
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
  return img.decode().then(() => img);
};

onMounted(async () => {
  if (!useThree) return;
  try {
    const [THREE, { RoundedBoxGeometry }, { RoomEnvironment }, { createDeskScene }] = await Promise.all([
      import('three'),
      import('three/examples/jsm/geometries/RoundedBoxGeometry.js'),
      import('three/examples/jsm/environments/RoomEnvironment.js'),
      import('../lib/deskScene.js')
    ]);
    // The notebooks are stamped in the site's fonts, so wait for them, and
    // for the paper scans (CC0, ambientCG Paper002 + Paper003).
    const [paperImages] = await Promise.all([
      Promise.all([loadImage(PAPER_COLOR), loadImage(PAPER_NORMAL)])
        .then(([color, normal]) => ({ color, normal }))
        .catch(() => null),
      Promise.all([
        document.fonts.load('700 120px "Barlow Condensed"'),
        document.fonts.load('600 50px "Barlow Condensed"'),
        document.fonts.load('400 34px "Courier Prime"')
      ]).catch(() => {})
    ]);
    if (unmounted || !root.value) return;
    destroy = createDeskScene(THREE, { RoundedBoxGeometry, RoomEnvironment }, root.value, canvas.value, {
      fitRect,
      paperImages
    });
    // The first frame is already drawn, so the desk appears complete at once.
    ready.value = true;
  } catch (error) {
    // No WebGL: the paper-coloured background stays, with the name on it.
    console.warn('Desk hero unavailable:', error);
    ready.value = true;
  }
});

onBeforeUnmount(() => {
  unmounted = true;
  destroy?.();
});
</script>

<style scoped>
.desk-hero {
  position: relative;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  min-height: clamp(400px, 52vh, 540px);
  padding: 44px var(--margin-x);
  overflow: hidden;
  /* Stands in for the paper until the scene draws (or if it can't). */
  background: #635648;
}

.desk-photo {
  align-items: flex-end;
  padding-bottom: 32px;
  min-height: clamp(330px, 26.1vw, 580px);
  background: #24170e;
}

.desk-background,
.desk-photo::after {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 40% center;
}

.desk-photo::after {
  content: '';
  background:
    radial-gradient(ellipse 55% 50% at 12% 100%, #100a0570, transparent 100%),
    linear-gradient(90deg, #ffdfb912, transparent 23% 77%, #ffdfb91a);
}

.desk-photo .desk-role {
  text-shadow: 0 1px 4px #100a05, 0 0 12px #100a05aa;
}

.desk-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  opacity: 0;
}

.is-ready .desk-canvas {
  opacity: 1;
}

/* The name waits for the desk, so the hero appears in one piece. */
.desk-hero:not(.is-ready) .desk-copy {
  visibility: hidden;
}

.desk-copy {
  position: relative;
  z-index: 1;
  width: min(510px, 49vw);
  color: #f7f6f3;
}

.desk-role {
  max-width: 50ch;
  text-wrap: balance;
  margin: 0;
  font-weight: 400;
  text-transform: none;
  letter-spacing: normal;
  font-family: var(--font-mono);
  font-size: 17px;
  line-height: 1.45;
  color: rgba(247, 246, 243, 0.78);
}

@media (max-width: 899px) {
  .desk-hero {
    display: block;
    min-height: 0;
    /* Room under the name for the objects. */
    padding: 36px 16px calc(46vw + 32px);
  }

  .desk-photo {
    display: flex;
    padding: clamp(120px, 29vw, 250px) 16px 24px;
  }

  .desk-photo .desk-background {
    bottom: auto;
    height: 78%;
    object-position: 53% center;
  }

  .desk-photo::after {
    background:
      linear-gradient(transparent 35%, #24170eaa 63%, #24170e 78%),
      linear-gradient(90deg, #ffdfb912, transparent 23% 77%, #ffdfb91a);
  }

  .desk-copy {
    width: auto;
  }

}
</style>
