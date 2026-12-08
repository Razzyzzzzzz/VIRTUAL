<script setup lang="ts">
defineProps<{
  title: string
  lead?: string
  to: string
  label: string
  to2?: string
  label2?: string
}>()
</script>

<template>
  <section class="mx-auto mt-16 max-w-7xl px-5 md:mt-24">
    <div
      class="flex flex-col justify-between gap-8 rounded-xl bg-navy px-6 py-10 md:flex-row md:items-center md:px-16 md:py-14"
    >
      <div>
        <h2 class="text-3xl font-bold text-white md:text-4xl">{{ title }}</h2>
        <p v-if="lead" class="mt-3 text-slate-300">{{ lead }}</p>
      </div>
      <div class="grid shrink-0 gap-3 sm:w-fit sm:auto-cols-fr sm:grid-flow-col">
        <RouterLink :to="to" class="btn btn-p justify-center">{{ label }}</RouterLink>
        <RouterLink
          v-if="to2"
          :to="to2"
          class="btn justify-center border border-white/30 text-white hover:bg-white/10"
        >
          {{ label2 }}
        </RouterLink>
      </div>
    </div>
  </section>
</template>