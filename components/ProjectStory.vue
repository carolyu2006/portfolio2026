<template>
  <main ref="root" class="content case-study">
    <slot name="cover" />
    <div class="case-intro"><slot name="intro" /></div>
    <nav v-if="chapters.length >= 4" ref="bar" class="case-chapters" aria-label="Project chapters">
      <a v-for="(chapter, i) in chapters" :key="chapter.id" :href="'#' + chapter.id"
         :aria-current="current === i ? 'location' : undefined" @click.prevent="jump(chapter)">
        {{ chapter.label }}
      </a>
    </nav>
    <slot />
    <a v-if="next" class="case-next" :href="next.href" @click="advance">
      <img :src="next.image" alt="" loading="lazy" data-no-expand>
      <div><span>Next project</span><strong>{{ next.title }}</strong></div>
      <span aria-hidden="true">↗</span>
    </a>
  </main>
</template>

<script setup>
import { projects } from '~/lib/projects'

const route = useRoute()
const index = projects.findIndex(p => p.href === route.path.replace(/\/$/, ''))
const next = projects[(index + 1) % projects.length]
const embedded = route.query.embed === '1'
const root = ref(null)
const bar = ref(null)
const chapters = shallowRef([])
const current = ref(0)
let observer, reveal, resize, reduced

function advance(event) {
  if (!embedded || window.parent === window || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  window.parent.postMessage({ type: 'next-project', href: next.href }, location.origin)
}

function escape(event) {
  if (event.key === 'Escape' && !event.defaultPrevented && !document.querySelector('.media-lightbox.is-open')) {
    window.parent.postMessage({ type: 'close-project' }, location.origin)
  }
}

function jump(chapter) {
  chapter.element.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' })
}

function track() {
  if (!bar.value) return
  const line = Math.max(bar.value.getBoundingClientRect().bottom + 28, innerHeight * 0.25)
  const active = Math.max(0, chapters.value.findLastIndex(ch => ch.element.getBoundingClientRect().top <= line))
  if (current.value === active) return
  current.value = active
  const link = bar.value.children[active]
  bar.value.scrollTo({ left: link.offsetLeft - (bar.value.clientWidth - link.offsetWidth) / 2, behavior: reduced ? 'instant' : 'smooth' })
}

onMounted(() => {
  reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const header = document.querySelector('.main-header')
  if (header) {
    const measure = () => root.value?.style.setProperty('--case-top', header.offsetHeight + 'px')
    measure()
    resize = new ResizeObserver(measure)
    resize.observe(header)
  }
  chapters.value = Array.from(root.value.querySelectorAll(':scope > section h2'), heading => {
    const element = heading.closest('section')
    const title = heading.textContent.trim()
    element.id ||= 'sec-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    return { element, id: element.id, label: heading.dataset.short || title.split(':')[0] }
  })
  nextTick(track)
  window.addEventListener('scroll', track, { passive: true })
  if (embedded) window.addEventListener('keydown', escape)

  if (!reduced) {
    reveal = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.classList.add('in-view')
        reveal.unobserve(target)
      }
    })
    root.value.querySelectorAll(':scope > section').forEach(section => {
      if (section.getBoundingClientRect().top < innerHeight) return
      section.classList.add('reveal')
      reveal.observe(section)
    })
  }

  observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) target.pause()
      else target.play().catch(() => { target.controls = true })
    }
  })
  root.value.querySelectorAll('video[autoplay], video[data-autoplay]').forEach(video => {
    video.autoplay = false
    video.playsInline = true
    video.pause()
    if (reduced) video.controls = true
    else observer.observe(video)
  })
})

onBeforeUnmount(() => {
  resize?.disconnect()
  observer?.disconnect()
  reveal?.disconnect()
  window.removeEventListener('scroll', track)
  window.removeEventListener('keydown', escape)
})
</script>
