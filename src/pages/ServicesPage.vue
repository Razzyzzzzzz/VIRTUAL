<script setup lang="ts">
import { ArrowRight, Check, Handshake, Quote, TrendingUp, Wrench } from 'lucide-vue-next'
import PageHero from '../components/common/PageHero.vue'
import FAQAccordion from '../components/common/FAQAccordion.vue'

// Free stock photos (Pexels / Unsplash licenses)
const images = {
  hero: 'https://images.pexels.com/photos/3184663/pexels-photo-3184663.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1920&h=900',
  apprentice:
    'https://images.unsplash.com/photo-1766066014237-00645c74e9c6?auto=format&fit=crop&w=1200&h=800&q=70',
  business:
    'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=800',
}

const audiences = [
  {
    title: 'Apprentices',
    image: images.apprentice,
    alt: 'Virtual assistant wearing a headset at a computer',
    to: '/for-apprentice',
    button: 'Apply as apprentice',
    points: [
      'Find apprenticeship placements with global businesses',
      'Build real-world skills and experience',
      'Get certified and career-ready',
    ],
  },
  {
    title: 'Businesses',
    image: images.business,
    alt: 'Team meeting in a conference room',
    to: '/for-business',
    button: 'Hire an assistant',
    points: [
      'Gain motivated, trainable VA support',
      'Contribute to apprentice development',
      'Explore future hires at zero recruitment cost',
    ],
  },
]

const coreServices = [
  {
    icon: Wrench,
    title: 'Apprenticeship Program Placement',
    text: 'We connect aspiring professionals with hands-on training opportunities that match their goals and passions, across a wide range of industries.',
  },
  {
    icon: Handshake,
    title: 'Employer Partnership Support',
    text: 'We help businesses develop and sustain apprenticeship programs, from recruitment to mentorship and workforce development.',
  },
  {
    icon: TrendingUp,
    title: 'Career Coaching & Mentorship',
    text: 'Every apprentice receives personalized guidance to help navigate their path, overcome challenges, and unlock their full potential.',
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
  {
    quote:
      'We needed support in finance but didn’t want to rush into a full-time hire. The Finance Apprentice we brought on exceeded expectations, accurate, organized, and quick to learn. It’s been a smooth experience, and we’re excited to bring them on board permanently.',
    name: 'Sophie R.',
    role: 'Marketing Agency CEO',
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
  <!-- Hero with background photo -->
  <div
    class="bg-cover bg-center"
    :style="{
      backgroundImage: `linear-gradient(rgb(11 31 58 / 0.82), rgb(11 31 58 / 0.82)), url('${images.hero}')`,
    }"
  >
    <PageHero
      class="bg-transparent!"
      eyebrow="Services"
      title="Empowering Futures Through Hands-On Apprenticeship Services"
      lead="We sync driven individuals with practical training and mentorship to build strong career foundations."
    >
      <RouterLink to="/for-business" class="btn btn-p uppercase">For businesses</RouterLink>
      <RouterLink to="/for-apprentice" class="btn border border-white/40 uppercase text-white hover:bg-white/10">
        For apprentices
      </RouterLink>
    </PageHero>
  </div>

  <!-- Who we serve -->
  <section class="bg-mist px-5 py-14 text-center md:py-20">
    <p class="text-xs font-semibold uppercase tracking-widest text-teal">Two sides, one platform</p>
    <h2 :class="heading" class="mt-3">Who We Serve</h2>
    <p class="mx-auto mt-4 max-w-xl leading-relaxed text-slate-600">
      Whether you’re a business seeking skilled virtual support or an apprentice ready to gain
      experience, our services are built to connect, empower, and grow both sides.
    </p>
  </section>

  <section class="mx-auto mt-12 grid max-w-5xl gap-8 px-5 md:grid-cols-2">
    <article
      v-for="audience in audiences"
      :key="audience.title"
      class="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
    >
      <div class="aspect-[3/2] overflow-hidden bg-navy2">
        <img
          :src="audience.image"
          :alt="audience.alt"
          class="size-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div class="flex flex-1 flex-col p-7">
        <h3 class="poppins text-2xl font-bold text-navy">{{ audience.title }}</h3>
        <ul class="mt-4 grid gap-3 text-slate-600">
          <li v-for="point in audience.points" :key="point" class="flex gap-3">
            <span class="mt-0.5 grid size-5 shrink-0 place-items-center rounded bg-green-600 text-white">
              <Check :size="14" :stroke-width="4" aria-hidden="true" />
            </span>
            {{ point }}
          </li>
        </ul>
        <div class="mt-auto pt-6">
          <RouterLink :to="audience.to" class="btn btn-p w-full items-center justify-center gap-2">
            {{ audience.button }}
            <ArrowRight :size="18" aria-hidden="true" />
          </RouterLink>
        </div>
      </div>
    </article>
  </section>

  <!-- Core services -->
  <section class="mx-auto mt-16 max-w-7xl px-5 md:mt-24">
    <h2 :class="heading">Our Core Services</h2>
    <div class="mt-10 grid gap-6 md:grid-cols-3">
      <article
        v-for="(item, index) in coreServices"
        :key="item.title"
        class="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal hover:shadow-xl"
      >
        <span
          class="poppins absolute right-5 top-4 text-4xl font-extrabold text-slate-100 transition group-hover:text-teal/20"
          aria-hidden="true"
        >
          {{ String(index + 1).padStart(2, '0') }}
        </span>
        <span
          class="relative mx-auto grid size-16 place-items-center rounded-full bg-navy2 text-white transition group-hover:bg-teal"
        >
          <component :is="item.icon" :size="30" aria-hidden="true" />
        </span>
        <h3 class="poppins relative mt-5 text-xl font-bold text-navy">{{ item.title }}</h3>
        <p class="relative mt-3 leading-relaxed text-slate-600">{{ item.text }}</p>
      </article>
    </div>
  </section>

  <!-- Success stories -->
  <section class="mt-16 bg-mist py-14 md:mt-24 md:py-20">
    <div class="mx-auto max-w-7xl px-5">
      <h2 :class="heading">Success Stories</h2>
      <div class="mt-10 grid gap-6 lg:grid-cols-3">
        <figure
          v-for="story in stories"
          :key="story.name"
          class="flex flex-col rounded-2xl border-t-4 border-teal bg-white p-7 shadow-md"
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

  <!-- FAQ -->
  <section class="mx-auto mt-16 max-w-3xl px-5 md:mt-24">
    <h2 :class="heading">FAQs for Business Partners</h2>
    <div class="mt-8">
      <FAQAccordion :items="faqs" />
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