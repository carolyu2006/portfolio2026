<template>
  <!--
    The Calm Room from the Foveated Spatial Audio study, rendered in Unity
    from the participant's seated eye as six cube faces, then wrapped around
    you here. Your eye is the cube's centre, so it reads as the real room.
    Faces: 1600 px images drawn 2400 world px across, 1200 px from your eye.
  -->
  <div class="play-room" aria-hidden="true">
    <img v-for="f in faces" :key="f" :class="`play-room__face play-room__face--${f}`" :src="`/assets/images/play/room/${f}.webp?v=30`" alt="" draggable="false">
  </div>
</template>

<script setup>
const faces = ['front', 'right', 'back', 'left', 'up', 'down'];
</script>

<style scoped>
.play-room {
  position: absolute;
  left: 0;
  top: 0;
  transform-style: preserve-3d;
  pointer-events: none;
}

.play-room__face {
  position: absolute;
  left: 0;
  top: 0;
  width: 1600px;
  height: 1600px;
  max-width: none;
  transform-origin: 0 0;
  user-select: none;
}

/* scale(1.5015): 2400 across, plus a hair of overlap so no seam shows. */
.play-room__face--front { transform: translate3d(0, 0, -1200px) scale(1.5015) translate(-50%, -50%); }
.play-room__face--right { transform: rotateY(-90deg) translate3d(0, 0, -1200px) scale(1.5015) translate(-50%, -50%); }
.play-room__face--back  { transform: rotateY(180deg) translate3d(0, 0, -1200px) scale(1.5015) translate(-50%, -50%); }
.play-room__face--left  { transform: rotateY(90deg) translate3d(0, 0, -1200px) scale(1.5015) translate(-50%, -50%); }
.play-room__face--up    { transform: translate3d(0, -1200px, 0) rotateX(90deg) scale(1.5015) translate(-50%, -50%); }
.play-room__face--down  { transform: translate3d(0, 1200px, 0) rotateX(90deg) scale(1.5015) translate(-50%, -50%); }
</style>
