<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'

defineProps<{ items: { q: string; a: string }[] }>()

const open = ref<number | null>(null)

function toggle(index: number) {
  open.value = open.value === index ? null : index
}
</script>

<template>
  <div class="divide-y divide-slate-200 border-y border-slate-200">
    <div v-for="(item, index) in items" :key="item.q">
      <button
        type="button"
        class="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold text-navy"
        :aria-expanded="open === index"
        @click="toggle(index)"
      >
        <span>{{ item.q }}</span>
        <ChevronDown :class="['shrink-0 transition', open === index && 'rotate-180']" :size="20" />
      </button>
      <p v-show="open === index" class="pb-5 text-slate-600">{{ item.a }}</p>
    </div>
  </div>
</template>