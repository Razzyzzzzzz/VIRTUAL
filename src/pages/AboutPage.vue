<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { BookOpen, Globe, Plus, Quote, Target } from 'lucide-vue-next'
import headset from '../assets/images/logo-headset.jpeg'

const cards = [
  {
    title: 'Who We Are',
    text: 'We believe in empowering apprentices by providing real-world experience, bridging the gap between theory and practice. At the same time, we offer businesses dedicated, skilled, and growth-minded apprentices ready to contribute.',
  },
  {
    title: 'Our Mission',
    text: 'Our mission at ApprenticeSync is to empower Filipino virtual assistant apprentices by connecting them with meaningful apprenticeship opportunities, enabling real-world skill development, personal growth, and career success while providing global businesses with enthusiastic, dedicated, and talented support.',
  },
]

const reasons = [
  {
    icon: Target,
    title: 'Focused Matching',
    text: 'Compatibility is key. We carefully match apprentices and businesses based on goals, values, and skillsets.',
  },
  {
    icon: BookOpen,
    title: 'Skill Development',
    text: 'Apprentices grow through hands-on mentorship, structured onboarding, and real-world work.',
  },
  {
    icon: Globe,
    title: 'Win-Win Partnerships',
    text: 'Businesses gain dedicated support, while apprentices gain the experience they need to build their careers.',
  },
]

const stats = [
  { value: 87, label: 'Happy Clients Worldwide' },
  { value: 150, label: 'Successful Apprentice Placements' },
]

// Count-up: starts when the numbers scroll into view (runs again after every refresh)
const statsList = ref<HTMLElement | null>(null)
const counts = ref(stats.map(() => 1))
let observer: IntersectionObserver | undefined
let frame = 0

function countUp(duration = 2000) {
  const start = performance.now()

  const tick = (now: number) => {
    const progress = Math.min(Math.max((now - start) / duration, 0), 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    counts.value = stats.map((stat) => Math.max(1, Math.round(stat.value * eased)))
    if (progress < 1) frame = requestAnimationFrame(tick)
  }

  frame = requestAnimationFrame(tick)
}

onMounted(() => {
  if (!statsList.value) return

  // Respect reduced-motion: show the final numbers right away
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    counts.value = stats.map((stat) => stat.value)
    return
  }

  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      observer?.disconnect()
      countUp()
    },
    { threshold: 0.5 },
  )
  observer.observe(statsList.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
})

const stories = [
  {
    quote:
      'Bringing on an Executive Assistant Apprentice through this program was one of the best decisions we’ve made. Tasks that used to take hours are now handled smoothly, and our leadership team finally has the breathing room to focus on strategy. We saw results within the first month!',
    name: 'Ryan L.',
    role: 'Founder of Urban Threads',
  },
  {
    quote:
      'We were struggling to stay consistent online, but our Social Media Apprentice turned things around fast. From engaging posts to community management, they brought energy and fresh ideas that helped grow our audience and improve sales. We couldn’t be happier.',
    name: 'Michelle D.',
    role: 'Director at Elevate Consulting',
  },
  {
    quote:
      'We needed support in finance but didn’t want to rush into a full-time hire. The Finance Apprentice we brought on exceeded expectations, accurate, organized, and quick to learn. It’s been a smooth experience, and we’re excited to bring them on board permanently.',
    name: 'Sophie R.',
    role: 'Marketing Agency CEO',
  },
]

// new URL() keeps the uppercase .JPG filenames working without TypeScript errors
const photo = {
  founder: new URL('../assets/images/FOUNDER.JPG', import.meta.url).href,
  operation: new URL('../assets/images/operation.JPG', import.meta.url).href,
  marketing: new URL('../assets/images/MArketing.JPG', import.meta.url).href,
  compliance: new URL('../assets/images/complain.JPG', import.meta.url).href,
  program: new URL('../assets/images/program.JPG', import.meta.url).href,
  it: new URL('../assets/images/IT.JPG', import.meta.url).href,
}

const team: { name: string; role: string; photo?: string }[] = [
  { name: 'Mikaella Aryanna Burgos', role: 'CEO & Founder', photo: photo.founder },
  { name: 'Carissa Janella Aguilar', role: 'Operations Manager', photo: photo.operation },
  { name: 'Jemae Villamayor Mendoza', role: 'Marketing Manager', photo: photo.marketing },
  { name: 'Danella Mae Magdangal-Bognot', role: 'Compliance Officer', photo: photo.compliance },
  { name: 'Sam Eli Rivera', role: 'Apprenticeship Program Manager', photo: photo.program },
  { name: 'Jeffrey June Agbalog', role: 'IT Support and Infrastructure Manager', photo: photo.it },
]
</script>

<template>
  <!-- Hero -->
  <section class="relative overflow-hidden bg-linear-to-br from-navy via-navy2 to-[#1a6194]">
    <div
      class="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-teal/20 blur-3xl"
      aria-hidden="true"
    ></div>
    <div class="relative mx-auto max-w-4xl px-5 pb-32 pt-16 text-center md:pb-40 md:pt-24">
      <p
        class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-teal"
      >
        <span class="size-1.5 rounded-full bg-teal" aria-hidden="true"></span>
        About us
      </p>
      <h1
        class="poppins mt-5 text-balance text-3xl font-extrabold leading-tight text-white md:text-5xl"
      >
        Connecting Global Businesses with Skilled Filipino Virtual Assistant Apprentices
      </h1>
      <p class="mx-auto mt-5 max-w-2xl text-slate-200 md:text-lg">
        ApprenticeSync is an innovative matchmaking platform tailored to connect talented Filipino
        virtual assistant apprentices with global businesses.
      </p>
    </div>
  </section>

  <!-- Who we are / Mission (overlaps the hero) -->
  <section class="relative mx-auto -mt-20 grid max-w-5xl gap-6 px-5 md:-mt-24 md:grid-cols-2">
    <article
      v-for="card in cards"
      :key="card.title"
      class="rounded-2xl border border-slate-100 bg-white p-7 shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl md:p-10"
    >
      <span class="block h-1 w-10 rounded bg-teal" aria-hidden="true" />
      <h2 class="poppins mt-5 text-2xl font-bold text-navy">{{ card.title }}</h2>
      <p class="mt-4 leading-relaxed text-slate-600">{{ card.text }}</p>
    </article>
  </section>

  <!-- Why ApprenticeSync -->
  <section class="mt-16 bg-mist py-14 md:mt-24 md:py-20">
    <div class="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2 lg:gap-16">
      <div class="grid place-items-center rounded-3xl bg-white p-8 shadow-lg ring-1 ring-slate-900/5 md:p-12">
        <img
          :src="headset"
          alt="ApprenticeSync headset logo"
          class="w-full max-w-xs object-contain"
          loading="lazy"
        />
      </div>

      <div>
        <h2 class="poppins text-3xl font-extrabold text-navy md:text-4xl">Why ApprenticeSync?</h2>
        <div class="mt-8 grid gap-3">
          <details
            v-for="(reason, index) in reasons"
            :key="reason.title"
            name="why-apprenticesync"
            :open="index === 0"
            class="group rounded-xl border border-slate-200 bg-white shadow-sm transition open:border-teal open:shadow-md"
          >
            <summary
              class="flex cursor-pointer list-none items-center gap-4 rounded-xl p-5 font-semibold text-navy focus-visible:outline-2 focus-visible:outline-teal [&::-webkit-details-marker]:hidden"
            >
              <component :is="reason.icon" :size="22" class="shrink-0 text-teal" aria-hidden="true" />
              <span class="flex-1">{{ reason.title }}</span>
              <Plus :size="20" class="shrink-0 text-teal transition group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p class="px-5 pb-5 leading-relaxed text-slate-600">{{ reason.text }}</p>
          </details>
        </div>
      </div>
    </div>
  </section>

  <!-- Some numbers -->
  <section class="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-3 md:py-20">
    <div>
      <h2 class="poppins text-2xl font-bold text-navy">Some Numbers</h2>
      <p class="mt-3 leading-relaxed text-slate-600">
        Real impact. Measurable growth. Here’s a quick look at what we’ve achieved together.
      </p>
    </div>
    <dl ref="statsList" class="grid gap-4 sm:grid-cols-2 md:col-span-2">
      <div
        v-for="(stat, index) in stats"
        :key="stat.label"
        class="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <dt class="poppins font-bold text-navy">{{ stat.label }}</dt>
        <dd class="poppins order-first min-w-24 text-5xl font-extrabold tabular-nums text-teal">
          {{ counts[index] }}
        </dd>
      </div>
    </dl>
  </section>

  <!-- Success stories -->
  <section class="bg-mist py-14 md:py-20">
    <div class="mx-auto max-w-7xl px-5">
      <h2 class="poppins text-center text-3xl font-extrabold text-navy md:text-4xl">
        Success Stories
      </h2>
      <div class="mt-10 grid gap-6 lg:grid-cols-3">
        <figure
          v-for="story in stories"
          :key="story.name"
          class="flex flex-col rounded-2xl border-t-4 border-teal bg-white p-7 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <Quote :size="28" class="text-teal/30" aria-hidden="true" />
          <blockquote class="mt-3 flex-1 leading-relaxed text-slate-600">
            {{ story.quote }}
          </blockquote>
          <figcaption class="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
            <span
              class="grid size-12 shrink-0 place-items-center rounded-full bg-navy font-bold text-white"
              aria-hidden="true"
            >
              {{ story.name.charAt(0) }}
            </span>
            <span>
              <span class="block font-semibold text-navy">{{ story.name }}</span>
              <span class="block text-sm text-slate-500">{{ story.role }}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>

  <!-- Team intro -->
  <section class="mx-auto max-w-5xl px-5 pt-14 text-center md:pt-20">
    <p class="text-xs font-semibold uppercase tracking-widest text-teal">Our team</p>
    <h2 class="poppins mt-3 text-balance text-3xl font-extrabold text-navy md:text-4xl">
      Meet the Team Behind ApprenticeSync
    </h2>
    <p class="mx-auto mt-5 max-w-3xl leading-relaxed text-slate-600">
      We’re a passionate group of mentors, strategists, and creatives committed to building
      meaningful connections between Filipino virtual assistant apprentices and global businesses.
      Driven by purpose and powered by collaboration, our team is here to support you every step of
      the way.
    </p>

    <!-- Static cards: no hover or motion effects -->
    <ul class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      <li
        v-for="member in team"
        :key="member.name"
        class="mx-auto flex w-full max-w-xs flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md"
      >
        <!-- 6/5 + object-top crops off the name caption that is baked into the photo files -->
        <div class="aspect-[6/5] overflow-hidden bg-slate-100">
          <img
            v-if="member.photo"
            :src="member.photo"
            alt=""
            class="size-full object-cover object-top"
            loading="lazy"
          />
          <div v-else class="grid size-full place-items-center bg-navy2 text-6xl font-bold text-white" aria-hidden="true">
            {{ member.name.charAt(0) }}
          </div>
        </div>
        <div class="flex flex-1 flex-col justify-center border-t-4 border-teal px-5 py-5 text-center">
          <h3 class="poppins text-base font-bold leading-snug text-navy">{{ member.name }}</h3>
          <p class="mt-1 text-sm font-medium text-teal">{{ member.role }}</p>
        </div>
      </li>
    </ul>
  </section>

  <!-- Hire CTA -->
  <section class="-mb-16 mt-16 bg-mist px-5 py-14 md:-mb-24 md:mt-24 md:py-20">
    <div
      class="mx-auto flex max-w-4xl flex-col items-center gap-8 rounded-2xl bg-navy p-8 text-center shadow-2xl md:flex-row md:justify-between md:p-12 md:text-left"
    >
      <div>
        <h2 class="poppins text-xl font-bold text-white md:text-2xl">
          Ready to grow your workforce with skilled apprentices?
        </h2>
        <p class="mt-3 text-slate-300">
          Join our network of satisfied business partners and start building a stronger team with
          skilled apprentices.
        </p>
      </div>
      <RouterLink to="/contact-us" class="btn btn-p w-full shrink-0 justify-center uppercase md:w-auto">
        Hire an apprentice today
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@700;800&display=swap');

.poppins {
  font-family: 'Poppins', system-ui, sans-serif;
}
</style>