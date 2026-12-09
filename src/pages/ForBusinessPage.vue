<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ArrowRight,
  BadgeCheck,
  Brain,
  CalendarCheck,
  Clock,
  Handshake,
  Plus,
  Quote,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-vue-next'

// Facts taken from the FAQ on this page
const heroHighlights = [
  { icon: BadgeCheck, label: 'Top 5% of candidates matched' },
  { icon: Wallet, label: 'No hiring fees' },
  { icon: Clock, label: '20–30 hrs/week, flexible' },
]

// Free stock photo (Unsplash License)
const heroImage =
  'https://images.unsplash.com/photo-1766066014237-00645c74e9c6?auto=format&fit=crop&w=1200&h=800&q=70'

const benefits = [
  {
    icon: UserCheck,
    title: 'Cost-effective support',
    text: 'Access reliable, motivated virtual assistant apprentices without the overhead of traditional hiring. Perfect for startups, solopreneurs, or growing teams.',
  },
  {
    icon: Users,
    title: 'Train future talent',
    text: 'Make a lasting impact by mentoring the next generation of skilled remote professionals—while grooming potential future hires for your business.',
  },
  {
    icon: Handshake,
    title: 'Flexible arrangements',
    text: 'Whether you need part-time help for a short project or ongoing support, our apprenticeships are designed to fit your schedule and workflow.',
  },
  {
    icon: Brain,
    title: 'Fresh perspectives',
    text: 'Our apprentices bring curiosity, creativity, and a willingness to learn—offering new energy and ideas that can inspire your team and projects.',
  },
  {
    icon: CalendarCheck,
    title: 'Short or long-term options',
    text: 'We offer placements that range from a few weeks to several months, depending on your needs. Scale support up or down as your business evolves.',
  },
]

const howImage =
  'https://images.pexels.com/photos/3184663/pexels-photo-3184663.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000'

const steps = [
  {
    label: 'Tell us your needs',
    text: 'Share what kind of support you’re looking for, whether it’s admin tasks, social media, customer service, or something else. We’ll help define the role if needed.',
  },
  { label: 'Review matches', text: 'We shortlist candidates for skills, attitude, and experience.' },
  { label: 'Meet & onboard', text: 'We guide you through onboarding and workflow setup.' },
  { label: 'Collaborate + grow', text: 'Adjust or expand your team as you scale.' },
]
const activeStep = ref(0)
const currentStep = computed(() => steps[activeStep.value])

// Arrow-key navigation for the step tabs
function onTabKeydown(event: KeyboardEvent) {
  const last = steps.length - 1
  let next = activeStep.value
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = activeStep.value === last ? 0 : activeStep.value + 1
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = activeStep.value === 0 ? last : activeStep.value - 1
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = last
  else return
  event.preventDefault()
  activeStep.value = next
  document.getElementById(`step-tab-${next}`)?.focus()
}

const videos = [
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
      '“These VAs are well trained, passionate, motivated, and hardworking. They helped me scale up really quickly and efficiently.”',
      '– Arun, CEO from United Kingdom',
      'With ApprenticeSync, Arun found more than just support.',
      'He found a team that moved his business forward with speed and precision.',
      'From day one, he experienced the power of having skilled, supported virtual assistants ready to deliver.',
    ],
    closing: 'Ready to scale like Arun did?',
  },
]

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
]

const faqs = [
  {
    q: 'What’s the time commitment?',
    a: 'Our apprenticeship model is designed to be flexible and low-lift for businesses. Most apprenticeships range from 20 to 30 hours per week, depending on your business needs. We recommend a weekly check-in and light oversight to ensure alignment, but the goal is to free up your time while still getting meaningful support from a capable apprentice.',
  },
  {
    q: 'How are apprentices vetted?',
    a: 'Candidates go through skill assessments, video interviews, reference checks, and soft skill evaluations. Only the top 5% are matched.',
  },
  {
    q: 'Can I hire my apprentice full-time after?',
    a: 'Yes. There are no hiring fees, and we support the transition to a permanent role.',
  },
  {
    q: 'What kind of tasks can apprentices help with?',
    a: 'Common areas include marketing, social media, sales support, operations, customer service, research, and admin work.',
  },
]

const heading = 'poppins text-center text-3xl font-extrabold text-navy md:text-4xl'
</script>

<template>
  <!-- Why work with an apprentice -->
  <section class="relative overflow-hidden bg-mist py-14 md:py-24">
    <div
      class="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-teal/10 blur-3xl"
      aria-hidden="true"
    ></div>

    <div class="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16">
      <div class="text-center md:text-left">
        <p
          class="inline-flex items-center gap-2 rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-teal"
        >
          <span class="size-1.5 rounded-full bg-teal" aria-hidden="true"></span>
          For business
        </p>
        <h1
          class="poppins mt-5 text-4xl font-extrabold leading-[1.1] tracking-normal text-navy [word-spacing:0.08em] md:text-5xl lg:text-6xl"
        >
          Why Work With an <span class="text-teal">Apprentice?</span>
        </h1>
        <p class="mt-6 text-lg font-semibold text-navy md:text-xl">
          Eager, coachable talent. Global perspective. Local impact.
        </p>
        <p class="mx-auto mt-3 max-w-xl leading-relaxed text-slate-600 md:mx-0 md:text-lg">
          ApprenticeSync gives you access to pre-trained, motivated Filipino VAs ready to learn and
          contribute.
        </p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
          <RouterLink
            to="/contact-us"
            class="btn btn-p w-full items-center justify-center gap-2 sm:w-auto"
          >
            Request a Match
            <ArrowRight :size="18" aria-hidden="true" />
          </RouterLink>
          <a href="#how-it-works" class="btn btn-o w-full justify-center sm:w-auto">How it works</a>
        </div>

        <ul
          class="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm font-medium text-slate-700 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 md:justify-start"
        >
          <li v-for="item in heroHighlights" :key="item.label" class="flex items-center justify-center gap-2 md:justify-start">
            <component :is="item.icon" :size="18" class="shrink-0 text-teal" aria-hidden="true" />
            {{ item.label }}
          </li>
        </ul>
      </div>

      <div class="relative">
        <div
          class="absolute -bottom-4 -left-4 size-full rounded-2xl border-2 border-teal/30"
          aria-hidden="true"
        ></div>
        <img
          :src="heroImage"
          alt="Virtual assistant wearing a headset at a computer"
          width="1200"
          height="800"
          fetchpriority="high"
          class="relative aspect-[3/2] w-full rounded-2xl object-cover shadow-2xl ring-1 ring-slate-900/5"
        />
      </div>
    </div>
  </section>

  <!-- Why partner -->
  <section class="bg-navy2/10 py-14 md:py-20">
    <div class="mx-auto max-w-6xl px-5">
      <h2 :class="heading">Why Partner with ApprenticeSync?</h2>
      <p class="mx-auto mt-4 max-w-3xl text-center leading-relaxed text-slate-600">
        Empower your business while shaping the future of Filipino virtual assistants. Here’s what
        you gain when you join our growing network of apprenticeship partners.
      </p>
      <ul class="mt-10 flex flex-wrap justify-center gap-6">
        <li
          v-for="benefit in benefits"
          :key="benefit.title"
          class="group w-full rounded-2xl border border-slate-100 bg-white p-7 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
        >
          <span
            class="mx-auto grid size-16 place-items-center rounded-full bg-mist text-navy transition group-hover:bg-teal group-hover:text-white"
          >
            <component :is="benefit.icon" :size="32" aria-hidden="true" />
          </span>
          <h3 class="poppins mt-5 text-sm font-bold uppercase tracking-wide text-navy">
            {{ benefit.title }}
          </h3>
          <p class="mt-3 text-sm leading-relaxed text-slate-600">{{ benefit.text }}</p>
        </li>
      </ul>
    </div>
  </section>

  <!-- How it works -->
  <section
    id="how-it-works"
    class="mx-auto mt-16 grid max-w-6xl scroll-mt-24 items-center gap-10 px-5 md:mt-24 md:grid-cols-5"
  >
    <img
      :src="howImage"
      alt="Team collaborating in an office"
      width="800"
      height="1000"
      class="aspect-video w-full rounded-2xl object-cover shadow-xl md:col-span-2 md:aspect-[4/5]"
      loading="lazy"
    />

    <div class="md:col-span-3">
      <h2 :class="heading">How It Works</h2>

      <div role="tablist" aria-label="How it works steps" class="mt-8 grid gap-3 sm:grid-cols-2">
        <button
          v-for="(step, index) in steps"
          :id="`step-tab-${index}`"
          :key="step.label"
          type="button"
          role="tab"
          :aria-selected="activeStep === index"
          :aria-controls="`step-panel`"
          :tabindex="activeStep === index ? 0 : -1"
          class="flex cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-semibold uppercase tracking-wide transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
          :class="activeStep === index ? 'bg-teal text-white shadow-md' : 'bg-mist text-navy hover:bg-navy2/10'"
          @click="activeStep = index"
          @keydown="onTabKeydown"
        >
          <span
            class="grid size-7 shrink-0 place-items-center rounded-full text-xs"
            :class="activeStep === index ? 'bg-white/20' : 'bg-white'"
          >
            {{ index + 1 }}
          </span>
          {{ step.label }}
        </button>
      </div>

      <div
        id="step-panel"
        role="tabpanel"
        :aria-labelledby="`step-tab-${activeStep}`"
        class="mt-5 min-h-36 rounded-xl border-2 border-navy2 bg-white p-6"
        aria-live="polite"
      >
        <p class="text-xs font-semibold uppercase tracking-widest text-teal">
          Step {{ activeStep + 1 }} of {{ steps.length }}
        </p>
        <p class="mt-2 leading-relaxed text-slate-700">{{ currentStep?.text }}</p>
      </div>

      <div class="mt-6 text-center">
        <RouterLink to="/contact-us" class="btn btn-p w-full justify-center uppercase sm:w-auto">
          Request a Match
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- Success stories -->
  <section class="mt-16 bg-navy2 py-14 md:mt-24 md:py-20">
    <div class="mx-auto max-w-6xl px-5">
      <h2 class="poppins text-center text-3xl font-extrabold text-white md:text-4xl">
        Success Stories
      </h2>

      <div class="mt-10 grid gap-8">
        <article
          v-for="video in videos"
          :key="video.id"
          class="grid items-start gap-6 rounded-2xl bg-white p-5 shadow-xl md:grid-cols-2 md:gap-8 md:p-7"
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
          <div class="grid gap-3 leading-relaxed text-slate-600">
            <h3 class="poppins text-lg font-bold leading-snug text-navy">{{ video.title }}</h3>
            <p
              v-for="text in video.paragraphs"
              :key="text"
              :class="text.startsWith('–') ? 'font-semibold text-navy' : ''"
            >
              {{ text }}
            </p>
            <p class="mt-1 border-l-4 border-teal bg-mist/60 py-2 pl-4 font-bold text-navy">
              {{ video.closing }}
            </p>
          </div>
        </article>
      </div>

      <div class="mt-8 grid gap-6 md:grid-cols-2">
        <figure
          v-for="story in stories"
          :key="story.name"
          class="flex flex-col rounded-2xl border-t-4 border-teal bg-white p-7 shadow-xl"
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

      <div class="mt-10 text-center">
        <RouterLink to="/contact-us" class="btn btn-p inline-flex items-center justify-center gap-2">
          Start your apprenticeship
          <ArrowRight :size="18" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="mx-auto mt-16 max-w-4xl px-5 md:mt-24">
    <h2 :class="heading">FAQs for Business Partners</h2>
    <div class="mt-8 grid gap-3">
      <details
        v-for="(faq, index) in faqs"
        :key="faq.q"
        name="business-faq"
        :open="index === 0"
        class="group rounded-xl border border-slate-200 bg-white shadow-sm transition open:border-teal open:shadow-md"
      >
        <summary
          class="flex cursor-pointer list-none items-center gap-3 rounded-xl p-5 font-semibold text-navy focus-visible:outline-2 focus-visible:outline-teal [&::-webkit-details-marker]:hidden"
        >
          <Plus :size="20" class="shrink-0 text-teal transition group-open:rotate-45" aria-hidden="true" />
          {{ faq.q }}
        </summary>
        <p class="border-t border-slate-200 p-5 leading-relaxed text-slate-600">{{ faq.a }}</p>
      </details>
    </div>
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