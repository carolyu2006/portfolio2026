<template>
  <NuxtPage />
</template>

<script setup>
// Render with the system font stack even when Google Fonts is unreachable.
onMounted(() => {
  useHead({ link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=Courier+Prime:ital,wght@0,400;0,700;1,400&display=swap' }] })
})
</script>
