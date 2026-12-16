<template>
  <div class="project-contribution">
    <h3>My contribution</h3>
    <div class="overview-card-container">
      <div v-for="([title, detail], index) in items" :key="title" class="overview-card">
        <div class="overview-card-title">
          <h4>{{ String(index + 1).padStart(2, '0') }}</h4>
          <h3>{{ title }}</h3>
        </div>
        <p>{{ detail }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({ items: { type: Array, required: true } })
</script>

<style scoped>
.project-contribution .overview-card-container {
  margin: 16px 0 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
  gap: 20px;
}
.project-contribution .overview-card-container > .overview-card {
  width: 100%;
  overflow-wrap: anywhere;
}
/* Align descriptions even when one title wraps onto a second line. */
@supports (grid-template-rows: subgrid) {
  .project-contribution .overview-card-container > .overview-card {
    display: grid;
    grid-row: span 2;
    grid-template-rows: subgrid;
    row-gap: 8px;
    align-items: start;
  }
}
.project-contribution {
  container-type: inline-size;
  width: 100%;
  margin-block: 28px 20px;
}
.project-contribution > h3 {
  margin: 0;
  font: 700 15px/1.4 var(--font-mono);
  text-transform: uppercase;
  letter-spacing: .04em;
  color: var(--color-foreground);
}

@container (min-width: 344px) and (max-width: 779px) {
  .project-contribution .overview-card-container:has(> :nth-child(4):last-child) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
}
@container (max-width: 460px) {
  .project-contribution .overview-card-container .overview-card h3 { font-size: 17px; }
  .project-contribution .overview-card-container .overview-card p { font-size: 15px; }
}
</style>
