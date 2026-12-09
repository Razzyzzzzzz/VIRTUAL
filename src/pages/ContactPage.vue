<script setup lang="ts">
import { ArrowUpRight, Mail, MapPin, Share2 } from 'lucide-vue-next'
import ContactForm from '../components/common/ContactForm.vue'

const email = 'support@apprenticesync.com'
const address = '309 Bulakan, Bulacan 3017, Philippines'
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

const contacts = [
  { icon: Mail, label: 'Email us', value: email, href: `mailto:${email}`, external: false },
  { icon: MapPin, label: 'Visit us', value: address, href: mapsUrl, external: true },
]

const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/ApprenticeSync' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/apprenticesync/' },
  { label: 'Instagram', href: 'https://www.instagram.com/apprenticesync_/' },
]
</script>

<template>
  <!-- Hero -->
  <section
    class="relative overflow-hidden bg-linear-to-br from-navy via-navy2 to-[#1a6194] px-5 pb-28 pt-14 text-center md:pb-32 md:pt-20"
  >
    <div
      class="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-teal/20 blur-3xl"
      aria-hidden="true"
    ></div>
    <div class="relative mx-auto max-w-3xl">
      <p
        class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-teal"
      >
        <span class="size-1.5 rounded-full bg-teal" aria-hidden="true"></span>
        Contact us
      </p>
      <h1 class="poppins mt-5 text-3xl font-extrabold leading-tight text-white md:text-5xl">
        Let’s find you the right person.
      </h1>
      <p class="mx-auto mt-4 max-w-xl text-slate-200 md:text-lg">
        Book a discovery call or send us a message.
      </p>
    </div>
  </section>

  <!-- Contact cards (overlap the hero) -->
  <section class="relative mx-auto -mt-14 grid max-w-6xl gap-5 px-5 md:grid-cols-3" aria-label="Contact details">
    <a
      v-for="contact in contacts"
      :key="contact.label"
      :href="contact.href"
      :target="contact.external ? '_blank' : undefined"
      :rel="contact.external ? 'noopener noreferrer' : undefined"
      class="group relative flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
    >
      <ArrowUpRight
        :size="18"
        class="absolute right-4 top-4 text-slate-300 transition group-hover:text-teal"
        aria-hidden="true"
      />
      <span
        class="grid size-14 place-items-center rounded-full bg-mist text-teal transition group-hover:bg-teal group-hover:text-white"
      >
        <component :is="contact.icon" :size="24" aria-hidden="true" />
      </span>
      <span class="poppins mt-4 font-bold text-navy">{{ contact.label }}</span>
      <span class="mt-1 max-w-full wrap-break-word text-sm leading-relaxed text-slate-600">
        {{ contact.value }}
      </span>
      <span v-if="contact.external" class="sr-only">(opens in a new tab)</span>
    </a>

    <div
      class="flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-xl"
    >
      <span class="grid size-14 place-items-center rounded-full bg-mist text-teal">
        <Share2 :size="24" aria-hidden="true" />
      </span>
      <span class="poppins mt-4 font-bold text-navy">Follow us</span>
      <ul class="mt-3 flex flex-wrap justify-center gap-2 text-sm">
        <li v-for="social in socials" :key="social.label">
          <a
            :href="social.href"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-block rounded-full bg-mist px-3 py-1 font-medium text-navy transition hover:bg-teal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
          >
            {{ social.label }}
            <span class="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </div>
  </section>

  <!-- Form + map -->
  <section class="mx-auto mt-12 grid max-w-6xl gap-8 px-5 md:mt-16 lg:grid-cols-2">
    <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg md:p-8">
      <h2 class="poppins text-2xl font-bold text-navy">Send us a message</h2>
      <p class="mb-6 mt-1 text-sm text-slate-500">Fill out the form and tell us what you need.</p>
      <ContactForm />
    </div>

    <div
      class="relative h-80 overflow-hidden rounded-3xl border border-slate-200 shadow-lg lg:h-auto lg:min-h-[28rem]"
    >
      <iframe
        title="Map of Bulakan, Bulacan"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        class="absolute inset-0 size-full border-0"
        src="https://www.google.com/maps?q=Bulakan,+Bulacan,+Philippines&output=embed"
      />
      <a
        :href="mapsUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy shadow-lg transition hover:bg-teal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
      >
        <MapPin :size="16" aria-hidden="true" />
        Open in Google Maps
        <span class="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@700;800&display=swap');

.poppins {
  font-family: 'Poppins', system-ui, sans-serif;
}
</style>