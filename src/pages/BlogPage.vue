<script setup lang="ts">
import { computed, ref } from 'vue'
import { CalendarDays, Plus } from 'lucide-vue-next'
import { posts } from '../data/blog'

const query = ref('')
const results = computed(() =>
  posts.filter((post) =>
    `${post.title} ${post.excerpt}`.toLowerCase().includes(query.value.trim().toLowerCase()),
  ),
)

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

const heading = 'poppins text-center text-3xl font-extrabold md:text-4xl'
</script>

<template>
  <!-- Hero -->
  <section class="bg-navy px-5 py-14 text-center md:py-20">
    <h1 class="poppins text-4xl font-extrabold text-white md:text-5xl">ApprenticeSync Blog</h1>
    <div class="mx-auto mt-6 grid max-w-3xl gap-4 leading-relaxed text-slate-200">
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
  </section>

  <!-- Posts -->
  <section class="mx-auto max-w-5xl px-5 py-12 md:py-16">
    <input
      v-model="query"
      type="search"
      placeholder="Search articles"
      aria-label="Search articles"
      class="mx-auto block w-full max-w-md rounded-full border border-slate-300 px-5 py-3 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
    />
    <p v-if="!results.length" class="mt-10 text-center text-slate-500">No articles found.</p>

    <div class="mt-10 flex flex-wrap justify-center gap-8">
      <article
        v-for="post in results"
        :key="post.slug"
        class="group flex w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
      >
        <div class="aspect-[3/2] overflow-hidden bg-navy2">
          <img
            :src="post.cover || '/images/blog/default-cover.svg'"
            :alt="post.title"
            class="size-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div class="flex flex-1 flex-col p-6">
          <h2 class="poppins text-xl font-bold leading-snug">{{ post.title }}</h2>
          <p class="mt-3 text-slate-600">{{ post.excerpt }}</p>
          <div class="mt-auto pt-5">
            <RouterLink :to="`/blog/${post.slug}`" class="btn btn-o">Read More</RouterLink>
          </div>
          <p class="mt-5 flex items-center gap-2 border-t border-slate-200 pt-4 text-sm text-slate-500">
            <CalendarDays :size="16" aria-hidden="true" />
            {{ post.date }}
          </p>
        </div>
      </article>
    </div>
  </section>

  <!-- Success stories -->
  <section class="bg-mist py-14 md:py-20">
    <div class="mx-auto max-w-7xl px-5">
      <h2 :class="heading">Success Stories</h2>
      <div class="mt-10 grid gap-6 lg:grid-cols-3">
        <figure
          v-for="story in stories"
          :key="story.name"
          class="flex flex-col rounded-2xl border-t-4 border-teal bg-white p-7 shadow-md"
        >
          <blockquote class="flex-1 italic leading-relaxed text-slate-600">
            “{{ story.quote }}”
          </blockquote>
          <figcaption class="mt-6 flex items-center gap-3">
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
        class="group rounded-xl border border-slate-200 bg-white shadow-sm open:border-navy2"
      >
        <summary
          class="flex cursor-pointer list-none items-center gap-3 p-5 font-semibold text-navy [&::-webkit-details-marker]:hidden"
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
      class="mx-auto flex max-w-4xl flex-col items-center gap-8 rounded-2xl border-2 border-navy2 bg-white p-7 text-center shadow-2xl md:flex-row md:justify-between md:p-10 md:text-left"
    >
      <div>
        <h2 class="poppins text-xl font-bold text-navy2 md:text-2xl">
          Ready to grow your workforce with skilled apprentices?
        </h2>
        <p class="mt-3 text-slate-600">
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