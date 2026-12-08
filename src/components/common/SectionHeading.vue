<script setup lang="ts">
defineProps<{ eyebrow?: string; title: string; lead?: string }>()
</script>

<template>
  <div class="mb-10 max-w-2xl">
    <p v-if="eyebrow" class="mb-3 text-xs font-semibold uppercase tracking-widest text-teal">
      {{ eyebrow }}
    </p>
    <h2 class="text-3xl font-bold md:text-4xl">{{ title }}</h2>
    <p v-if="lead" class="mt-3 text-slate-600">{{ lead }}</p>
  </div>
</template>