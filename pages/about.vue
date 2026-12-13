<template>
  <AppHeader />
  <!-- About: the photo hero, then quiet sections after Le Labo's
       "About us", each a small heading, a typed line and its media, at the
       hero's width. -->
  <main class="about">
    <!-- Hero: hello, the statement, the ID label; the overlapping photos on the right. -->
    <section class="ab-hero" :class="{ 'is-in': isHeroIn }" aria-labelledby="about-name">
      <div class="ab-hero-copy">
        <p class="ab-kicker">About</p>
        <h1 id="about-name" class="ab-title">Hi, I'm Carol.</h1>
        <p class="ab-lede">
          A <mark>product designer</mark> and creative technologist studying at
          <span class="ab-u">NYU Tisch</span>, crafting experiences that
          <span class="ab-u">resonate</span>.
        </p>
        <div class="ab-text">
          <p>
            I study Interactive Media Arts (BFA) at NYU Tisch School of the Arts,
            with minors in game design, social entrepreneurship, and the business
            of entertainment, media &amp; technology.
          </p>
          <p>
            Design is interdisciplinary. Mine is blended from three notes:
            <mark>technology</mark> as the canvas, <mark>art</mark> as the strokes,
            and <mark>business, philosophy &amp; game mechanics</mark> as the palette.
          </p>
        </div>
        <PaperLabel
          class="ab-id"
          number="01"
          name="Carol Yu"
          note="product designer & creative technologist"
          :rows="idRows"
        />
      </div>

      <div class="ab-hero-prints">
        <figure class="ab-print ab-print--main">
          <img src="/assets/images/about/profile.webp" width="962" height="1385" alt="Carol Yu">
          <figcaption>carol, new york</figcaption>
        </figure>
        <figure class="ab-print ab-print--side">
          <img src="/assets/images/about/outside/1.webp" width="574" height="738" alt="Carol holding a camera">
          <figcaption>behind the lens</figcaption>
        </figure>
      </div>
    </section>

    <div class="ab-column">
      <!-- Outside design: a grid of cards, photo, name, typed note. -->
      <section class="ab-section" aria-labelledby="ab-outside" data-reveal>
        <h2 id="ab-outside" class="ab-heading">Outside design</h2>
        <p class="ab-intro">The things that fill the rest of my days, and most of my ideas…</p>
        <ul class="ab-cards">
          <li v-for="(item, i) in outside" :key="item.name">
            <img :src="`/assets/images/about/outside/${i + 1}.webp`" width="574" height="738" :alt="item.alt" loading="lazy" decoding="async">
            <p class="ab-card-name">{{ item.name }}</p>
            <p class="ab-card-note">{{ item.note }}</p>
          </li>
        </ul>
      </section>
    </div>
  </main>
  <SiteFooter />
</template>

<script setup>
const idRows = [
  { label: 'based in', value: 'new york' },
  { label: 'studying', value: 'IMA BFA, NYU Tisch' },
  { label: 'minors', value: 'game design · social ent. · BEMT' },
  { label: 'works in', value: 'product · AI · XR · games' }
];

const outside = [
  { name: 'Portrait photography', note: 'a side business and hobby of mine :)', alt: 'Carol holding a camera' },
  { name: 'Band guitarist', note: 'nothing replaces performing on stage.', alt: 'Carol playing electric guitar on stage' },
  { name: 'Painting', note: 'journaling in oil and watercolour.', alt: 'Carol holding a paint palette' },
  { name: 'Hacker', note: 'hackathons and designathons.', alt: 'Carol at Reality Hack' },
  { name: 'Composer', note: 'an amateur composer, on guitar.', alt: 'Carol with an acoustic guitar' },
  { name: 'Art galleries', note: 'a habit from my mom.', alt: 'Carol in an art gallery' },
  { name: 'Ocean', note: 'at least twice a year.', alt: 'Sunset over the ocean' },
  { name: 'Coffee shops', note: 'a different café every day.', alt: 'Carol drinking coffee in a café' },
  { name: 'Jazz bars', note: 'a new york habit.', alt: 'A pianist playing in a jazz bar' },
  { name: 'City walks', note: 'mostly at night.', alt: 'A city street at night' }
];

// ---- Reveal: the hero's highlight and underlines draw in on load; sections
// fade up as they arrive.
const isHeroIn = ref(false);
let observer = null;

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    isHeroIn.value = true;
    return;
  }
  requestAnimationFrame(() => { isHeroIn.value = true; });
  document.documentElement.classList.add('about-reveal');
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
  document.querySelectorAll('.about [data-reveal]').forEach((el) => observer.observe(el));
});

onBeforeUnmount(() => {
  observer?.disconnect();
  document.documentElement.classList.remove('about-reveal');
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
