<template>
  <!-- A typed paper label, after the ones Le Labo fixes to every bottle: a
       name and number in the condensed face, a typed note, then rows of
       details split by dotted rules. Used across the site for facts and
       credits.

       <PaperLabel name="Tournesol 26" note="sunflower field"
         :rows="[{ label: 'made in', value: 'new york' }]" />

       A row can link: { label, value, href }. Anything in the default slot
       goes under the rows. -->
  <component :is="tag" class="paper-label" :class="{ 'is-compact': compact }">
    <p v-if="number" class="paper-label-number">N° {{ number }}</p>
    <p v-if="name" class="paper-label-name">{{ name }}</p>
    <p v-if="note" class="paper-label-note">{{ note }}</p>
    <dl v-if="rows && rows.length" class="paper-label-rows">
      <div v-for="row in rows" :key="row.label">
        <dt>{{ row.label }}</dt>
        <dd>
          <a
            v-if="row.href"
            :href="row.href"
            :target="isExternal(row.href) ? '_blank' : undefined"
            :rel="isExternal(row.href) ? 'noopener noreferrer' : undefined"
          >{{ row.value }}</a>
          <template v-else>{{ row.value }}</template>
        </dd>
      </div>
    </dl>
    <slot />
  </component>
</template>

<script setup>
defineProps({
  name: { type: String, default: '' },
  note: { type: String, default: '' },
  number: { type: [String, Number], default: '' },
  rows: { type: Array, default: () => [] },
  tag: { type: String, default: 'div' },
  compact: { type: Boolean, default: false }
});

const isExternal = (href) => /^https?:\/\//.test(href);
</script>

<style scoped>
.paper-label {
  box-sizing: border-box;
  padding: 18px 20px 14px;
  background: var(--color-background);
  border: 1px solid var(--color-foreground);
  color: var(--color-foreground);
  line-height: 1.3;
}

.paper-label-number {
  margin: 0 0 6px;
  font-family: var(--font-mono);
  font-size: 11px;
}

.paper-label-name {
  margin: 0;
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 0.95;
  text-transform: uppercase;
}

.paper-label-note {
  margin: 8px 0 0;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.45;
}

.paper-label-rows {
  margin: 14px 0 0;
  font-family: var(--font-mono);
  font-size: 12px;
  border-top: 1px solid var(--color-foreground);
}

.paper-label-rows div {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  padding: 7px 0;
  border-bottom: 1px dotted var(--color-foreground);
}

.paper-label-rows div:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.paper-label-rows dt,
.paper-label-rows dd {
  margin: 0;
}

.paper-label-rows dt {
  flex: none;
}

.paper-label-rows dd {
  text-align: right;
}

.paper-label-rows a {
  font: inherit;
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.paper-label-rows a:hover {
  text-decoration-thickness: 2px;
}

/* Smaller, for captions under photos and other tight spots. */
.paper-label.is-compact {
  padding: 12px 14px 10px;
}

.is-compact .paper-label-name {
  font-size: 20px;
}

.is-compact .paper-label-note {
  margin-top: 5px;
  font-size: 11px;
}

.is-compact .paper-label-rows {
  margin-top: 10px;
  font-size: 11px;
}

.is-compact .paper-label-rows div {
  padding: 5px 0;
}
</style>
