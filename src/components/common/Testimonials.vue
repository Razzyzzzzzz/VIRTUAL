<script setup lang="ts">
import { testimonials } from '../../data/testimonials'
</script>

<template>
  <div class="grid gap-6 md:grid-cols-2">
    <figure
      v-for="t in testimonials"
      :key="t.by"
      class="rounded-lg border border-slate-200 bg-white p-6 md:p-8"
    >
      <blockquote class="font-display text-lg leading-snug text-navy md:text-xl">
        “{{ t.q }}”
      </blockquote>
      <figcaption class="mt-5 text-sm text-slate-500">— {{ t.by }}</figcaption>
    </figure>
  </div>
</template>