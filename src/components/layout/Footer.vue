<script setup lang="ts">
import { ArrowUp, Mail, MapPin } from 'lucide-vue-next'
import { nav } from '../../data/navigation'
import logoMark from '../../assets/images/logo-mark.jpeg'

const year = new Date().getFullYear()
const email = 'support@apprenticesync.com'
const address = '309 Bulakan, Bulacan 3017, Philippines'
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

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
    <!-- Accent line -->
    <div class="h-1 bg-linear-to-r from-teal via-[#2dd4bf] to-navy2" aria-hidden="true"></div>

    <div class="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-12 md:gap-8 md:py-16">
      <div class="md:col-span-5">
        <RouterLink
          to="/"
          class="inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
        >
          <span class="grid size-11 shrink-0 place-items-center rounded-lg bg-white p-1">
            <img :src="logoMark" alt="" class="size-full object-contain" loading="lazy" />
          </span>
          <span class="font-display text-2xl font-bold tracking-tight text-white">
            Apprentice<span class="text-teal">Sync</span>
          </span>
        </RouterLink>

        <h2 class="mt-6 text-xs font-semibold uppercase tracking-widest text-teal">Our mission</h2>
        <p class="mt-3 max-w-md text-sm leading-relaxed">
          At ApprenticeSync we empower Filipino virtual assistant apprentices by connecting them
          with meaningful apprenticeship opportunities, enabling real-world skill development,
          personal growth, and career success while providing global businesses with enthusiastic,
          dedicated, and talented support.
        </p>

        <h2 class="mt-6 text-xs font-semibold uppercase tracking-widest text-teal">Follow us</h2>
        <ul class="mt-3 flex flex-wrap gap-2">
          <li v-for="social in socials" :key="social.label">
            <a
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-block rounded-full border border-white/20 px-4 py-2 text-sm transition hover:border-teal hover:bg-teal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              {{ social.label }}
              <span class="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </div>

      <nav class="md:col-span-3 md:pl-6" aria-label="Footer">
        <h2 class="text-xs font-semibold uppercase tracking-widest text-teal">Explore</h2>
        <ul class="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm md:grid-cols-1">
          <li v-for="item in nav" :key="item.to">
            <RouterLink
              :to="item.to"
              class="inline-block transition hover:translate-x-0.5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div class="md:col-span-4">
        <h2 class="text-xs font-semibold uppercase tracking-widest text-teal">Get in touch</h2>
        <address class="mt-4 grid gap-4 text-sm not-italic">
          <a
            :href="mapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="group flex items-start gap-3 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
          >
            <span class="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 text-teal transition group-hover:bg-teal group-hover:text-white">
              <MapPin :size="18" aria-hidden="true" />
            </span>
            <span class="pt-1.5">
              {{ address }}
              <span class="sr-only">(opens in a new tab)</span>
            </span>
          </a>
          <a
            :href="`mailto:${email}`"
            class="group flex items-start gap-3 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
          >
            <span class="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 text-teal transition group-hover:bg-teal group-hover:text-white">
              <Mail :size="18" aria-hidden="true" />
            </span>
            <span class="break-all pt-1.5">{{ email }}</span>
          </a>
        </address>

        <RouterLink to="/contact-us" class="btn btn-p mt-6 w-full justify-center sm:w-auto">
          Request a Match
        </RouterLink>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div
        class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs sm:flex-row"
      >
        <p>© {{ year }} ApprenticeSync. All rights reserved.</p>
        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-1.5 rounded transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
          @click="scrollToTop"
        >
          Back to top
          <ArrowUp :size="14" aria-hidden="true" />
        </button>
      </div>
    </div>
  </footer>
</template>