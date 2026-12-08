<script setup lang="ts">
defineProps<{ steps: { t: string; d: string }[] }>()
</script>

<template>
  <ol class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
    <li v-for="(step, index) in steps" :key="step.t" class="border-t-2 border-navy pt-5">
      <span class="font-display text-3xl text-teal">{{ String(index + 1).padStart(2, '0') }}</span>
      <h3 class="mt-2 text-lg font-bold">{{ step.t }}</h3>
      <p class="mt-2 text-sm text-slate-600">{{ step.d }}</p>
    </li>
  </ol>
</template>