<script setup lang="ts">
defineProps<{ eyebrow?: string; title: string; lead?: string }>()
</script>

<template>
  <section class="bg-navy text-white">
    <div class="mx-auto grid max-w-7xl items-end gap-8 px-5 py-14 md:grid-cols-12 md:py-28">
      <div class="md:col-span-8">
        <p v-if="eyebrow" class="mb-4 text-xs font-semibold uppercase tracking-widest text-teal">
          {{ eyebrow }}
        </p>
        <h1 class="text-4xl font-bold leading-[1.05] text-white md:text-6xl">{{ title }}</h1>
        <p v-if="lead" class="mt-6 max-w-2xl text-lg text-slate-300">{{ lead }}</p>
        <!-- Equal-width buttons: full width on mobile, side by side from sm up -->
        <div
          v-if="$slots.default"
          class="mt-8 grid gap-3 *:justify-center sm:w-fit sm:auto-cols-fr sm:grid-flow-col"
        >
          <slot />
        </div>
      </div>
    </div>
  </section>
</template>