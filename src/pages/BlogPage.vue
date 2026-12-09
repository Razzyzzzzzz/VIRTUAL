<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, CalendarDays, Plus, Quote, Search, X } from 'lucide-vue-next'
import { posts } from '../data/blog'

const query = ref('')

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return posts
  return posts.filter((post) => `${post.title} ${post.excerpt}`.toLowerCase().includes(q))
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
      'We needed support in finance but didn’t want to rush into a full-time hire. The Finance Apprentice we brought on exceeded expectations: accurate, organized, and quick to learn. It’s been a smooth experience, and we’re excited to bring them on board permanently.',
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
  <!-- Hero -->
  <section class="relative overflow-hidden bg-navy px-5 py-16 text-center md:py-24">
    <div
      class="pointer-events-none absolute -top-24 left-1/2 size-80 -translate-x-1/2 rounded-full bg-teal/20 blur-3xl"
      aria-hidden="true"
    ></div>
    <div class="relative mx-auto max-w-3xl">
      <p class="text-sm font-semibold uppercase tracking-widest text-teal">Insights &amp; Resources</p>
      <h1 class="poppins mt-3 text-4xl font-extrabold leading-tight text-white md:text-5xl">
        ApprenticeSync Blog
      </h1>
      <div class="mx-auto mt-5 grid max-w-3xl gap-4 text-base leading-7 text-slate-200 md:text-lg md:leading-8">
        <p>
          At ApprenticeSync, we believe in empowering businesses and aspiring professionals through
          practical learning, real-world experience, and expert insights. Here on our blog, you’ll
          find valuable tips, industry news, success stories, and actionable advice to help you
          navigate apprenticeships, business growth, and workforce development.
        </p>
        <p>
          Whether you’re a business owner looking to strengthen your team or an apprentice ready to
          jumpstart your career, our blog is your go-to resource for inspiration and support. Stay
          tuned for fresh content and join us on the journey to building a stronger future—one
          apprenticeship at a time!
        </p>
      </div>

      <!-- Search -->
      <div class="relative mx-auto mt-8 max-w-md">
        <Search
          :size="18"
          class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          v-model="query"
          type="search"
          placeholder="Search articles"
          aria-label="Search articles"
          class="w-full rounded-full border border-transparent bg-white py-3 pl-11 pr-11 text-slate-800 shadow-lg placeholder:text-slate-400 focus:border-teal focus:outline-none focus:ring-4 focus:ring-teal/30 [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          v-if="query"
          type="button"
          aria-label="Clear search"
          class="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-navy focus-visible:outline-2 focus-visible:outline-teal"
          @click="query = ''"
        >
          <X :size="16" aria-hidden="true" />
        </button>
      </div>
    </div>
  </section>

  <!-- Posts -->
  <section class="mx-auto max-w-6xl px-5 py-12 md:py-16" aria-labelledby="latest-heading">
    <div class="flex flex-wrap items-end justify-between gap-2">
      <h2 id="latest-heading" class="poppins text-2xl font-bold text-navy md:text-3xl">
        Latest Articles
      </h2>
      <p class="text-sm text-slate-500" aria-live="polite">
        {{ results.length }} {{ results.length === 1 ? 'article' : 'articles' }}
        <template v-if="query.trim()">for “{{ query.trim() }}”</template>
      </p>
    </div>

    <div
      v-if="!results.length"
      class="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center"
    >
      <p class="font-semibold text-navy">No articles found</p>
      <p class="mt-1 text-slate-500">Try a different keyword or clear your search.</p>
      <button type="button" class="btn btn-o mt-5" @click="query = ''">Clear search</button>
    </div>

    <div v-else class="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="post in results"
        :key="post.slug"
        class="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <RouterLink :to="`/blog/${post.slug}`" class="block aspect-[3/2] overflow-hidden bg-navy2" tabindex="-1" aria-hidden="true">
          <img
            :src="post.cover || '/images/blog/default-cover.svg'"
            :alt="post.title"
            class="size-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </RouterLink>
        <div class="flex flex-1 flex-col p-6">
          <p class="flex items-center gap-2 text-sm text-slate-500">
            <CalendarDays :size="16" class="text-teal" aria-hidden="true" />
            {{ post.date }}
          </p>
          <h3 class="poppins mt-3 text-xl font-bold leading-snug text-navy">
            <RouterLink
              :to="`/blog/${post.slug}`"
              class="transition hover:text-teal focus-visible:outline-2 focus-visible:outline-teal"
            >
              {{ post.title }}
            </RouterLink>
          </h3>
          <p class="mt-3 line-clamp-3 leading-relaxed text-slate-600">{{ post.excerpt }}</p>
          <RouterLink
            :to="`/blog/${post.slug}`"
            class="mt-auto inline-flex items-center gap-2 pt-5 font-semibold text-teal transition hover:gap-3 focus-visible:outline-2 focus-visible:outline-teal"
          >
            Read more
            <ArrowRight :size="18" aria-hidden="true" />
          </RouterLink>
        </div>
      </article>
    </div>
  </section>

  <!-- Success stories -->
  <section class="bg-mist py-14 md:py-20">
    <div class="mx-auto max-w-7xl px-5">
      <h2 :class="heading">Success Stories</h2>
      <p class="mx-auto mt-3 max-w-xl text-center text-slate-600">
        See how business partners are getting more done with ApprenticeSync.
      </p>
      <div class="mt-10 grid gap-6 lg:grid-cols-3">
        <figure
          v-for="story in stories"
          :key="story.name"
          class="relative flex flex-col rounded-2xl border-t-4 border-teal bg-white p-7 shadow-md"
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