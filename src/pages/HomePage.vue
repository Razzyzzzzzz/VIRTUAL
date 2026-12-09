<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Calculator,
  ClipboardList,
  LifeBuoy,
  Megaphone,
  Sparkles,
  Check,
  ClipboardCheck,
  Handshake,
  Headset,
  Settings,
  TrendingUp,
  UserSearch,
  Users,
  X,
} from 'lucide-vue-next'
import CTASection from '../components/common/CTASection.vue'
import logoMark from '../assets/images/logo-mark.jpeg'
import { services, steps, why } from '../data/services'

const stepIcons = [UserSearch, Handshake, Settings, TrendingUp]

const whyIcons = [ClipboardCheck, BadgeCheck, Users, Headset, TrendingUp]

// Matched by position in data/services.ts; the last one is the custom "case by case" card
const serviceIcons = [Briefcase, Megaphone, ClipboardList, Calculator, LifeBuoy, Sparkles]

function iconFor(service: (typeof services)[number]) {
  // Match by title: the modal's `selected` is a reactive proxy, so indexOf() would not find it
  const index = services.findIndex((item) => item.t === service.t)
  return serviceIcons[(index < 0 ? 0 : index) % serviceIcons.length]
}

function isCustom(service: (typeof services)[number]) {
  return service.t.toLowerCase().includes('case by case')
}

const videoTestimonials = [
  {
    id: 'HOcoNcJsgyI',
    title: 'Jobago AI’s SDR team setup with Mikaella from ApprenticeSync',
    paragraphs: [
      'I expressed my satisfaction with Mikaella from ApprenticeSync, who has been fantastic both individually and with her service.',
      'I shared my experience as the founder and CEO of Jobago AI, a digital placement platform, looking to set up an SDR team in a low-cost location.',
      'I found Mikaella’s unique offering of interns at an attractive price point, who were trained to a good level, very beneficial.',
      'Mikaella was extremely supportive, finding great team members and replacing one who didn’t work out within 48 hours.',
    ],
    closing: 'I highly recommend working with Mikaella for future projects.',
  },
  {
    id: 'yWfWVxhzh_M',
    title: 'Arun, CEO from United Kingdom',
    paragraphs: [
      '“These VAs are well trained, passionate, motivated, and hardworking. They helped me scale up really quickly and efficiently.” – Arun, CEO from United Kingdom.',
      'With ApprenticeSync, Arun found more than just support.',
      'He found a team that moved his business forward with speed and precision.',
      'From day one, he experienced the power of having skilled, supported virtual assistants ready to deliver.',
    ],
    closing: 'Ready to scale like Arun did?',
  },
]

// Free stock photos (Pexels license)
const heroImage =
  'https://images.pexels.com/photos/3184663/pexels-photo-3184663.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1920&h=1080'
const whyImage =
  'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1200'

// Figures taken from the About and FAQ content
const highlights = [
  { value: '87', label: 'Happy Clients Worldwide' },
  { value: '150', label: 'Successful Apprentice Placements' },
  { value: 'Top 5%', label: 'of candidates are matched' },
]

const section = 'mx-auto max-w-7xl px-5 mt-16 md:mt-24'
const headingRow = 'mb-8 flex items-center gap-4 md:mb-12'
const headingText = 'poppins text-2xl font-extrabold uppercase text-navy sm:text-3xl lg:text-5xl'
const headingLine = 'h-1 flex-1 rounded-full bg-navy'

// Services modal (native <dialog> handles Esc key and focus)
const dialog = ref<HTMLDialogElement | null>(null)
const selected = ref<(typeof services)[number] | null>(null)

function openService(service: (typeof services)[number]) {
  selected.value = service
  dialog.value?.showModal()
  document.body.style.overflow = 'hidden'
}

function closeService() {
  dialog.value?.close()
}

function unlockScroll() {
  document.body.style.overflow = ''
}

onBeforeUnmount(unlockScroll)
</script>

<template>
  <!-- Hero -->
  <section class="relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-navy">
    <img
      :src="heroImage"
      alt=""
      class="hero-zoom absolute inset-0 -z-20 size-full object-cover"
      fetchpriority="high"
    />
    <div class="absolute inset-0 -z-10 bg-linear-to-b from-navy/85 via-navy/70 to-navy/95" aria-hidden="true" />

    <div class="hero-rise mx-auto w-full max-w-5xl px-5 py-8 text-center sm:py-16">
      <p
        class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-widest text-white backdrop-blur sm:px-4 sm:py-2 sm:text-xs"
      >
        <span class="size-1.5 rounded-full bg-[#2dd4bf]" aria-hidden="true"></span>
        Virtual assistants, on demand
      </p>
      <h1
        class="poppins mt-4 text-balance text-3xl font-extrabold leading-[1.15] text-white sm:mt-6 sm:text-5xl lg:text-6xl"
      >
        Hire Top-Tier Virtual Professionals,
        <span class="text-[#2dd4bf]">On Demand.</span>
      </h1>
      <p class="mt-3 text-base font-semibold text-white sm:mt-4 sm:text-xl md:text-2xl">
        Build your dream team without the hiring hassle.
      </p>
      <p class="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:mt-5 sm:text-base md:text-lg">
        We connect global businesses with elite Virtual Assistants, Executive Assistants, and
        Specialists trained to deliver real results. We make outsourcing simple, strategic, and
        seamless.
      </p>

      <div class="mt-6 grid gap-3 sm:mx-auto sm:mt-9 sm:w-fit sm:auto-cols-fr sm:grid-flow-col">
        <RouterLink
          to="/for-business"
          class="btn btn-p items-center justify-center gap-2 shadow-lg shadow-teal/30"
        >
          Find Your Assistant
          <ArrowRight :size="18" aria-hidden="true" />
        </RouterLink>
        <RouterLink
          to="/contact-us"
          class="btn justify-center border border-white/50 bg-white/10 text-white backdrop-blur hover:bg-white hover:text-navy"
        >
          Book a Discovery Call
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- At a glance (overlaps the hero) -->
  <section class="relative z-10 mx-auto -mt-10 max-w-5xl px-5" aria-label="ApprenticeSync at a glance">
    <dl
      class="grid gap-px overflow-hidden rounded-2xl bg-slate-200 shadow-xl ring-1 ring-slate-900/5 sm:grid-cols-3"
    >
      <div v-for="item in highlights" :key="item.label" class="flex flex-col bg-white px-6 py-6 text-center">
        <dt class="order-last mt-1 text-sm font-medium text-slate-600">{{ item.label }}</dt>
        <dd class="poppins text-3xl font-extrabold text-teal md:text-4xl">{{ item.value }}</dd>
      </div>
    </dl>
  </section>

  <!-- About -->
  <section :class="section">
    <div :class="headingRow">
      <h2 :class="headingText">About ApprenticeSync</h2>
      <span :class="headingLine" aria-hidden="true" />
    </div>

    <div class="grid items-center gap-10 md:grid-cols-2 md:gap-14">
      <div class="leading-relaxed text-slate-700">
        <p>
          ApprenticeSync was built on one belief —
          <strong class="text-navy">great businesses deserve great support</strong>. We bridge the
          gap between global companies and exceptional virtual professionals from the Philippines
          and beyond.
        </p>
        <h3 class="poppins my-6 text-center text-2xl font-bold text-navy2 md:text-left md:text-3xl">
          Our Mission Is Simple
        </h3>
        <p>
          To help founders, executives, and growing teams scale their operations with trusted,
          high-performing talent — while giving professionals the opportunity to thrive remotely.
        </p>
        <p class="mt-5">
          With hands-on mentorship, structured onboarding, and performance-driven matching,
          ApprenticeSync has become a trusted partner for startups and established brands alike.
        </p>
        <div class="mt-6 text-center md:text-left">
          <RouterLink to="/about" class="btn btn-o">Our story</RouterLink>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-xs md:max-w-md">
        <div
          class="absolute inset-0 -z-10 translate-x-3 translate-y-3 rounded-3xl bg-mist"
          aria-hidden="true"
        ></div>
        <img
          :src="logoMark"
          alt="ApprenticeSync logo"
          class="w-full rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-900/5"
          loading="lazy"
        />
      </div>
    </div>
  </section>

  <!-- How it works -->
  <section :class="section">
    <div :class="headingRow">
      <h2 :class="headingText">How does it work?</h2>
      <span :class="headingLine" aria-hidden="true" />
    </div>

    <!-- Timeline: vertical on mobile, horizontal on large screens -->
    <ol class="grid gap-6 lg:grid-cols-4">
      <li
        v-for="(step, index) in steps"
        :key="step.t"
        class="group relative flex gap-4 lg:flex-col lg:items-center lg:gap-6"
      >
        <span
          v-if="index < steps.length - 1"
          class="absolute -bottom-6 left-7 top-14 w-0.5 bg-teal/30 lg:bottom-auto lg:left-1/2 lg:top-10 lg:h-0.5 lg:w-[calc(100%+1.5rem)]"
          aria-hidden="true"
        />

        <div
          class="relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-navy text-white ring-4 ring-white transition duration-300 group-hover:scale-110 group-hover:bg-teal lg:size-20 lg:ring-8"
        >
          <component
            :is="stepIcons[index % stepIcons.length]"
            class="size-6 lg:size-9"
            aria-hidden="true"
          />
        </div>

        <div
          class="flex-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:border-teal group-hover:shadow-xl lg:w-full lg:p-6 lg:text-center"
        >
          <p class="poppins text-xs font-bold uppercase tracking-widest text-teal">
            Step {{ String(index + 1).padStart(2, '0') }}
          </p>
          <h3 class="poppins mt-2 text-lg font-bold leading-snug text-navy2 lg:text-xl">
            {{ step.t }}
          </h3>
          <p class="mt-3 text-sm leading-relaxed text-slate-600">{{ step.d }}</p>
        </div>
      </li>
    </ol>
  </section>

  <!-- Services -->
  <section :class="section">
    <div :class="headingRow">
      <span :class="headingLine" aria-hidden="true" />
      <h2 :class="headingText">Our services</h2>
      <span :class="headingLine" aria-hidden="true" />
    </div>

    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <button
        v-for="service in services"
        :key="service.t"
        type="button"
        aria-haspopup="dialog"
        class="group relative flex cursor-pointer flex-col rounded-2xl border p-7 text-left transition duration-300 hover:-translate-y-1 hover:border-teal hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
        :class="
          isCustom(service)
            ? 'border-dashed border-navy2/40 bg-mist'
            : 'border-slate-200 bg-white shadow-sm'
        "
        @click="openService(service)"
      >
        <span
          class="grid size-14 place-items-center rounded-xl bg-navy2 text-white transition duration-300 group-hover:bg-teal"
        >
          <component :is="iconFor(service)" :size="26" aria-hidden="true" />
        </span>

        <h3 class="poppins mt-5 text-xl font-bold leading-snug text-navy">{{ service.t }}</h3>
        <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{{ service.d }}</p>

        <span class="mt-5 inline-flex items-center gap-2 pt-1 text-sm font-semibold text-teal">
          View details
          <ArrowRight :size="16" class="transition group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </button>
    </div>

    <dialog
      ref="dialog"
      aria-labelledby="service-title"
      class="service-dialog m-auto w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-3xl bg-white p-0 shadow-2xl backdrop:bg-navy/70 backdrop:backdrop-blur-sm"
      @click.self="closeService"
      @close="unlockScroll"
    >
      <div v-if="selected">
        <div
          class="relative bg-linear-to-br from-navy via-navy2 to-[#1a6194] px-8 pb-8 pt-10 text-center"
        >
          <button
            type="button"
            aria-label="Close"
            class="absolute right-3 top-3 cursor-pointer rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
            @click="closeService"
          >
            <X :size="20" aria-hidden="true" />
          </button>
          <span
            class="mx-auto grid size-16 place-items-center rounded-2xl bg-white/10 text-[#2dd4bf] ring-1 ring-white/20"
          >
            <component :is="iconFor(selected)" :size="30" aria-hidden="true" />
          </span>
          <p class="mt-5 text-xs font-semibold uppercase tracking-widest text-[#2dd4bf]">Our service</p>
          <h3 id="service-title" class="poppins mt-2 text-balance text-2xl font-bold text-white">
            {{ selected.t }}
          </h3>
        </div>

        <div class="p-8 text-center">
          <p class="leading-relaxed text-slate-600">{{ selected.d }}</p>
          <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <RouterLink to="/contact-us" class="btn btn-p justify-center">Request a Match</RouterLink>
            <RouterLink to="/services" class="btn btn-o justify-center">Learn more</RouterLink>
          </div>
        </div>
      </div>
    </dialog>
  </section>

  <!-- Why choose us -->
  <section :class="section">
    <div :class="headingRow">
      <h2 :class="headingText">Why choose ApprenticeSync</h2>
      <span :class="headingLine" aria-hidden="true" />
    </div>

    <div class="grid gap-8 lg:grid-cols-5">
      <div class="relative lg:col-span-2">
        <img
          :src="whyImage"
          alt="Team collaborating in an office"
          class="aspect-video w-full rounded-3xl bg-navy2 object-cover shadow-xl lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
          loading="lazy"
        />
      </div>

      <ul class="grid gap-4 lg:col-span-3">
        <li
          v-for="(item, index) in why"
          :key="item.t"
          class="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:translate-x-1 hover:border-teal hover:shadow-lg sm:gap-5"
        >
          <span
            class="grid size-14 shrink-0 place-items-center rounded-xl bg-mist text-navy2 transition group-hover:bg-teal group-hover:text-white"
          >
            <component :is="whyIcons[index % whyIcons.length]" :size="28" aria-hidden="true" />
          </span>
          <div class="min-w-0 flex-1">
            <h3 class="poppins text-lg font-bold text-navy2">{{ item.t }}</h3>
            <p class="mt-1 text-sm leading-relaxed text-slate-600">{{ item.d }}</p>
          </div>
          <span class="hidden size-6 shrink-0 place-items-center rounded-full bg-green-600 text-white sm:grid">
            <Check :size="14" :stroke-width="4" aria-hidden="true" />
          </span>
        </li>
      </ul>
    </div>
  </section>

  <!-- Video testimonials -->
  <section class="mt-16 bg-navy2 py-14 md:mt-24 md:py-20">
    <div class="mx-auto max-w-7xl px-5">
      <div :class="headingRow">
        <span class="h-1 flex-1 rounded-full bg-white/80" aria-hidden="true" />
        <h2 class="poppins text-center text-2xl font-extrabold uppercase text-white sm:text-3xl lg:text-5xl">
          What our clients say
        </h2>
        <span class="h-1 flex-1 rounded-full bg-white/80" aria-hidden="true" />
      </div>

      <div class="grid gap-6 lg:grid-cols-2">
        <article
          v-for="video in videoTestimonials"
          :key="video.id"
          class="rounded-2xl border border-white/20 bg-white/5 p-4 sm:p-6"
        >
          <iframe
            :src="`https://www.youtube-nocookie.com/embed/${video.id}`"
            :title="video.title"
            class="aspect-video w-full rounded-lg border-0 bg-black"
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          />
          <div class="mt-5 grid gap-4 text-sm leading-relaxed text-slate-200">
            <h3 class="poppins text-lg font-bold leading-snug text-white">{{ video.title }}</h3>
            <p v-for="text in video.paragraphs" :key="text">{{ text }}</p>
            <p class="border-l-4 border-teal py-1 pl-4 font-bold text-white">{{ video.closing }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <CTASection
    title="Building your dream team starts here."
    lead="Let’s find you the right person. Fast, reliable, and ready to grow with you."
    to="/contact-us"
    label="Request a Match"
    to2="/for-apprentice"
    label2="Apply as Apprentice"
  />
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@700;800&display=swap');

.poppins {
  font-family: 'Poppins', system-ui, sans-serif;
}

.hero-zoom {
  animation: zoom 18s ease-out both;
}

.hero-rise {
  animation: rise 0.8s ease-out both;
}

@keyframes zoom {
  from {
    transform: scale(1.12);
  }
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

.service-dialog[open] {
  animation: pop 0.25s ease-out both;
}

@keyframes pop {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.97);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-zoom,
  .hero-rise,
  .service-dialog[open] {
    animation: none;
  }
}
</style>