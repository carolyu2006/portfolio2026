<template>
  <div class="button-container">
    <a class="icon-link" :href="href" target="_blank" rel="noopener noreferrer"
       :aria-label="label" :title="label">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
           stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M14 4h6v6" />
        <path d="M20 4 10 14" />
        <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
      </svg>
    </a>
    <slot />
  </div>
</template>

<script setup>
defineProps({
  href: { type: String, required: true },
  label: { type: String, default: 'Visit website' }
})
</script>
