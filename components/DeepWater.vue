<template>
  <!-- The water under the project section. It sits behind everything in its
       parent, which must be positioned and isolated. One fish lives by the
       parent's .home-sidebar. Clicking the parent's empty space makes a
       ripple, and double-clicking drops in more fish (see lib/pond.js). -->
  <div ref="water" class="deep-water" aria-hidden="true">
    <svg viewBox="0 0 62 38" fill="var(--pink)" style="display:none">
      <path />
      <path d="M17.149 5.93617C18.2021 3.85496 17.8085 0 17.8085 0C17.8085 0 14.0212 1.85578 12.5319 3.95745C10.9772 6.15165 10.5532 10.5532 10.5532 10.5532C12.5319 9.89362 15.7294 8.74162 17.149 5.93617Z"/>
      <path d="M18.7384 20.1066C16.7029 18.9675 12.8349 19.1997 12.8349 19.1997C12.8349 19.1997 14.5309 23.0613 16.5686 24.637C18.696 26.282 23.076 26.8894 23.076 26.8894C22.4996 24.8848 21.4821 21.6421 18.7384 20.1066Z"/>
    </svg>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { startDeepWater } from '../lib/pond.js'

const water = ref(null)
let stop
onMounted(() => {
  const area = water.value.parentElement
  stop = startDeepWater(area, { home: area.querySelector('.home-sidebar') })
})
onBeforeUnmount(() => stop?.())
</script>

<style scoped>
.deep-water {
  --pink: #ffb3b9;
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}
/* Same size as the hero's standard fish, which is set from the portrait's
   width (220px, or min(42vw, 190px) on phones), like the lilypads. */
.deep-water { --p: 220px; }
@media (max-width: 760px) {
  .deep-water { --p: min(42vw, 190px); }
}
.deep-water svg {
  position: absolute;
  top: 0;
  left: 0;
  width: calc(var(--p) * .27);
  aspect-ratio: 62 / 38;
  overflow: visible;
  transform-origin: 0 0;
}
</style>
