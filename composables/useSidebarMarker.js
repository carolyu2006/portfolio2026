import { ref, onMounted, onBeforeUnmount, watch } from 'vue'

export function useSidebarMarker(active) {
  const marker = ref(null)
  let observer
  function place(animate) {
    const el = marker.value
    const item = el?.parentElement.querySelector('.is-active')
    if (!item) return
    el.style.transitionDuration = animate ? '' : '0s'
    el.style.transform = `translate(${item.offsetLeft}px, ${item.offsetTop}px)`
    el.style.width = item.offsetWidth + 'px'
    el.style.height = item.offsetHeight + 'px'
  }
  watch(active, () => place(true), { flush: 'post' })
  onMounted(() => {
    place(false)
    observer = new ResizeObserver(() => place(false))
    observer.observe(marker.value.parentElement)
  })
  onBeforeUnmount(() => observer?.disconnect())
  return marker
}
