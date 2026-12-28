<template>
<header v-if="!isEmbed" class="main-header" :class="{ 'main-header--hero-dark': hero === 'dark' }">
    <div class="header-container">
        <div class="header-left">
            <a href="/" class="header-link">
                <img class="logo light" src="/assets/icons/yu.svg" alt="logo">
                <img class="logo dark" src="/assets/icons/yu-dark.svg" alt="logo">
                <span class="header-wordmark">
                    <h1 class="header-title">CAROL YU<sup>HF</sup></h1>
                    <span class="header-subline">DESIGN ENGINEER — NEW YORK</span>
                </span>
            </a>
        </div>

        <div class="header-middle">
            <a href="/" class="nav-link nav-link--work">WORK</a>
            <!-- <a href="#games">GAMES</a> -->

            <a href="/play" class="nav-link nav-link--play">
                PLAY
                <span class="nav-play-hint" :class="{ 'is-visible': playHint }" aria-hidden="true">
                    <svg class="nav-play-hint__mark" viewBox="0 0 28 40" fill="none" aria-hidden="true">
                        <path class="nav-play-hint__line" pathLength="1" d="M25.5005 37.5 C25.5005 37.5 19.185 34.5 13.328 24.0992 C9.72017 17.6923 8.13965 6 8.13965 6" />
                        <path class="nav-play-hint__arrow" pathLength="1" d="M2.00049 12.5 L6.50049 2 L17.0005 7.5" />
                    </svg>
                    <span class="nav-play-hint__copy">
                        <span class="nav-play-hint__label">Check My Playground!</span>
                    </span>
                </span>
            </a>
            <a v-if="showResearch" href="/research" class="nav-link">RESEARCH</a>
            <a href="/about" class="nav-link">ABOUT</a>
        </div>
        <!-- Contact, on the right: email and profiles as quiet icons. -->
        <div class="header-right header-contact">
            <a href="mailto:CAROL.YU@NYU.EDU" aria-label="Email Carol" title="carol.yu@nyu.edu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3.5 6 8.5 7 8.5-7"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/carolyuhf/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="https://www.instagram.com/carolyuhf/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
            <a href="https://github.com/carolyu2006" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>
        </div>

    </div>

    <!-- Mobile header bar -->
    <div class="header-mobile-bar">
        <div class="header-mobile-right">
            <a href="/" class="header-mobile-logo">
                <img class="logo light" src="/assets/icons/yu.svg" alt="logo">
                <img class="logo dark" src="/assets/icons/yu-dark.svg" alt="logo">
            </a>
            <a href="/"><h1 class="header-title header-mobile-title">CAROL YU</h1></a>
        </div>
        <button class="menu-button-mobile" id="menu-button-mobile" type="button" ref="mobileBtn"
                aria-controls="header-mobile-nav" :aria-expanded="menuOpen"
                :aria-label="menuOpen ? 'Close menu' : 'Menu'" @click="menuOpen = !menuOpen">
            <img class="light" src="/assets/icons/menu.svg" alt="">
            <img class="dark" src="/assets/icons/menu-dark.svg" alt="">
        </button>
    </div>
    <!-- Mobile nav dropdown -->
    <nav class="header-mobile-nav" id="header-mobile-nav" ref="mobileNav" aria-label="Mobile navigation"
         :class="{ 'menu-open': menuOpen }" :inert="!menuOpen" @click="closeMenu">
        <a href="/" class="nav-link nav-link--work">WORK</a>
        <a href="/play" class="nav-link">PLAY</a>
        <a v-if="showResearch" href="/research" class="nav-link">RESEARCH</a>
        <a href="/about" class="nav-link">ABOUT</a>
    </nav>
</header>
</template>

<script setup>
import { ref, onBeforeUnmount, onMounted } from 'vue';

// Enable after the first paper is published.
const showResearch = false;

// hero="dark" for pages whose top section is dark: the nav starts white and
// fades to the normal dark text as the white background scrolls in.
const props = defineProps({
  hero: {
    type: String,
    default: 'light',
  },
  playHint: {
    type: Boolean,
    default: false,
  },
});

// ?embed=1: the page is shown inside the home page's pop-open project panel,
// which has its own Close control, so the site header stays out.
const isEmbed = useRoute().query.embed === '1';
useHead({ htmlAttrs: { class: isEmbed ? 'is-embed' : '' } });

const menuOpen = ref(false);
const mobileBtn = ref(null);
const mobileNav = ref(null);
const closeMenu = () => { menuOpen.value = false; };
const dismissOutside = (event) => {
  if (menuOpen.value && !mobileBtn.value?.contains(event.target) && !mobileNav.value?.contains(event.target)) closeMenu();
};
const handleEscape = (event) => {
  if (menuOpen.value && event.key === 'Escape') {
    closeMenu();
    mobileBtn.value?.focus();
  }
};

let cleanup = () => {};

onMounted(() => {
  if (isEmbed) return;
  const path = window.location.pathname.replace(/\/$/, '') || '/';

  document.querySelectorAll('.header-middle .nav-link, .header-mobile-nav .nav-link').forEach((link) => {
    const href = link.getAttribute('href')?.replace(/\/$/, '') || '/';
    if (href === path) {
      link.classList.add('active');
    }
  });

  const header = document.querySelector('.main-header');
  const scrollRange = 200;
  const updateHeaderBg = () => {
    if (!header) return;
    const opacity = Math.min(1, window.pageYOffset / scrollRange);
    header.style.setProperty('--header-bg-opacity', opacity.toString());
  };

  const mobile = window.matchMedia('(max-width: 768px)');
  updateHeaderBg();
  window.addEventListener('scroll', updateHeaderBg, { passive: true });
  mobile.addEventListener('change', closeMenu);
  document.addEventListener('pointerdown', dismissOutside, true);
  document.addEventListener('focusin', dismissOutside);
  document.addEventListener('keydown', handleEscape);
  window.addEventListener('pagehide', closeMenu);

  cleanup = () => {
    window.removeEventListener('scroll', updateHeaderBg);
    mobile.removeEventListener('change', closeMenu);
    document.removeEventListener('pointerdown', dismissOutside, true);
    document.removeEventListener('focusin', dismissOutside);
    document.removeEventListener('keydown', handleEscape);
    window.removeEventListener('pagehide', closeMenu);
  };
});

onBeforeUnmount(() => {
  cleanup();
});
</script>
