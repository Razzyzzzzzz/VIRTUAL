<script setup lang="ts">
import { Mail, MapPin, Share2 } from 'lucide-vue-next'
import ContactForm from '../components/common/ContactForm.vue'

const email = 'support@apprenticesync.com'
const address = '309 Bulakan, Bulacan 3017, Philippines'

const contacts = [
  { icon: Mail, label: 'Email us', value: email, href: `mailto:${email}` },
  {
    icon: MapPin,
    label: 'Visit us',
    value: address,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  },
]

const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/ApprenticeSync' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/apprenticesync/' },
  { label: 'Instagram', href: 'https://www.instagram.com/apprenticesync_/' },
]
</script>

<template>
  <!-- Hero -->
  <section class="bg-linear-to-br from-navy via-navy2 to-[#1a6194] px-5 pb-28 pt-14 text-center md:pt-20">
    <p class="text-xs font-semibold uppercase tracking-widest text-teal">Contact us</p>
    <h1 class="poppins mt-4 text-3xl font-extrabold text-white md:text-5xl">
      Let’s find you the right person.
    </h1>
    <p class="mt-4 text-slate-200 md:text-lg">Book a discovery call or send us a message.</p>
  </section>

  <!-- Contact cards (overlap the hero) -->
  <section class="mx-auto -mt-14 grid max-w-6xl gap-5 px-5 md:grid-cols-3">
    <a
      v-for="contact in contacts"
      :key="contact.label"
      :href="contact.href"
      :target="contact.href.startsWith('http') ? '_blank' : undefined"
      rel="noopener noreferrer"
      class="group flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-xl transition hover:-translate-y-1"
    >
      <span
        class="grid size-14 place-items-center rounded-full bg-mist text-teal transition group-hover:bg-teal group-hover:text-white"
      >
        <component :is="contact.icon" :size="24" aria-hidden="true" />
      </span>
      <span class="poppins mt-4 font-bold text-navy">{{ contact.label }}</span>
      <span class="mt-1 max-w-full wrap-break-word text-sm text-slate-600">{{ contact.value }}</span>
    </a>

    <div class="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-xl">
      <span class="grid size-14 place-items-center rounded-full bg-mist text-teal">
        <Share2 :size="24" aria-hidden="true" />
      </span>
      <span class="poppins mt-4 font-bold text-navy">Follow us</span>
      <ul class="mt-1 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm">
        <li v-for="social in socials" :key="social.label">
          <a
            :href="social.href"
            target="_blank"
            rel="noopener noreferrer"
            class="text-slate-600 underline-offset-4 hover:text-teal hover:underline"
          >
            {{ social.label }}
          </a>
        </li>
      </ul>
    </div>
  </section>

  <!-- Form + map -->
  <section class="mx-auto mt-12 grid max-w-6xl gap-8 px-5 md:mt-16 lg:grid-cols-2">
    <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg md:p-8">
      <h2 class="poppins text-2xl font-bold">Send us a message</h2>
      <p class="mb-6 mt-1 text-sm text-slate-500">Fill out the form and tell us what you need.</p>
      <ContactForm />
    </div>

    <iframe
      title="Map of Bulakan, Bulacan"
      loading="lazy"
      class="h-80 w-full rounded-3xl border border-slate-200 shadow-lg lg:h-full"
      src="https://www.google.com/maps?q=Bulakan,+Bulacan,+Philippines&output=embed"
    />
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@700;800&display=swap');

.poppins {
  font-family: 'Poppins', system-ui, sans-serif;
}
</style>