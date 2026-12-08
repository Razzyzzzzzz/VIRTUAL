<script setup lang="ts">
import { nav } from '../../data/navigation'
import logoMark from '../../assets/images/logo-mark.jpeg'

const year = new Date().getFullYear()
const email = 'support@apprenticesync.com'

const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/ApprenticeSync' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/apprenticesync/' },
  { label: 'Instagram', href: 'https://www.instagram.com/apprenticesync_/' },
]

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="mt-16 bg-navy text-slate-300 md:mt-24">
    <div class="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-12 md:py-16">
      <div class="md:col-span-5">
        <RouterLink to="/" class="inline-flex items-center gap-3">
          <span class="grid size-11 shrink-0 place-items-center rounded-lg bg-white p-1">
            <img :src="logoMark" alt="" class="size-full object-contain" loading="lazy" />
          </span>
          <span class="font-display text-2xl font-bold text-white">
            Apprentice <span class="text-teal">Sync</span>
          </span>
        </RouterLink>
        <p class="mt-6 text-xs font-semibold uppercase tracking-widest text-teal">Our mission</p>
        <p class="mt-3 max-w-md text-sm leading-relaxed">
          At ApprenticeSync we empower Filipino virtual assistant apprentices by connecting them
          with meaningful apprenticeship opportunities, enabling real-world skill development,
          personal growth, and career success while providing global businesses with enthusiastic,
          dedicated, and talented support.
        </p>
        <ul class="mt-6 flex flex-wrap gap-2">
          <li v-for="social in socials" :key="social.label">
            <a
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-block rounded-full border border-white/20 px-4 py-2 text-sm transition hover:border-teal hover:bg-teal hover:text-white"
            >
              {{ social.label }}
            </a>
          </li>
        </ul>
      </div>

      <nav class="md:col-span-3" aria-label="Footer">
        <p class="text-xs font-semibold uppercase tracking-widest text-teal">Explore</p>
        <ul class="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm md:grid-cols-1">
          <li v-for="item in nav" :key="item.to">
            <RouterLink :to="item.to" class="transition hover:text-white">{{ item.label }}</RouterLink>
          </li>
        </ul>
      </nav>

      <div class="md:col-span-4">
        <p class="text-xs font-semibold uppercase tracking-widest text-teal">Get in touch</p>
        <address class="mt-4 grid gap-3 text-sm not-italic">
          <p>309 Bulakan, Bulacan 3017, Philippines</p>
          <a :href="`mailto:${email}`" class="break-all transition hover:text-white">{{ email }}</a>
        </address>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div
        class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs sm:flex-row"
      >
        <p>© {{ year }} ApprenticeSync. All rights reserved.</p>
        <button type="button" class="transition hover:text-white" @click="scrollToTop">
          Back to top ↑
        </button>
      </div>
    </div>
  </footer>
</template>