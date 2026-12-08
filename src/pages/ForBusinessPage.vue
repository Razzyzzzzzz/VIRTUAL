<script setup lang="ts">
import { ref } from 'vue'
import { Brain, CalendarCheck, Handshake, Plus, UserCheck, Users } from 'lucide-vue-next'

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

const heading = 'poppins text-center text-3xl font-extrabold md:text-4xl'
</script>

<template>
  <!-- Why work with an apprentice -->
  <section class="bg-mist py-12 md:py-20">
    <div class="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2">
      <div class="text-center md:text-left">
        <p class="text-xs font-semibold uppercase tracking-widest text-teal">For business</p>
        <h1 class="poppins mt-3 text-3xl font-extrabold leading-tight md:text-5xl">
          Why Work With an Apprentice?
        </h1>
        <p class="mt-6 font-semibold text-navy">
          Eager, coachable talent. Global perspective. Local impact.
        </p>
        <p class="mt-3 text-slate-600">
          ApprenticeSync gives you access to pre-trained, motivated Filipino VAs ready to learn and
          contribute.
        </p>
        <RouterLink to="/contact-us" class="btn btn-p mt-8 w-full justify-center sm:w-auto">
          Request a Match
        </RouterLink>
      </div>
      <img
        :src="heroImage"
        alt="Virtual assistant wearing a headset at a computer"
        class="aspect-3/2 w-full rounded-2xl object-cover shadow-xl"
      />
    </div>
  </section>

  <!-- Why partner -->
  <section class="bg-navy2/10 py-14 md:py-20">
    <div class="mx-auto max-w-6xl px-5">
      <h2 :class="heading">Why Partner with ApprenticeSync?</h2>
      <p class="mx-auto mt-4 max-w-3xl text-center text-slate-600">
        Empower your business while shaping the future of Filipino virtual assistants. Here’s what
        you gain when you join our growing network of apprenticeship partners.
      </p>
      <ul class="mt-10 flex flex-wrap justify-center gap-6">
        <li
          v-for="benefit in benefits"
          :key="benefit.title"
          class="group w-full rounded-2xl bg-white p-7 text-center shadow-lg transition hover:-translate-y-1 hover:shadow-2xl sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
        >
          <span
            class="mx-auto grid size-16 place-items-center rounded-full bg-mist text-navy transition group-hover:bg-teal group-hover:text-white"
          >
            <component :is="benefit.icon" :size="32" aria-hidden="true" />
          </span>
          <h3 class="poppins mt-5 text-sm font-bold uppercase tracking-wide">{{ benefit.title }}</h3>
          <p class="mt-3 text-sm leading-relaxed text-slate-600">{{ benefit.text }}</p>
        </li>
      </ul>
    </div>
  </section>

  <!-- How it works -->
  <section class="mx-auto mt-16 grid max-w-6xl items-center gap-10 px-5 md:mt-24 md:grid-cols-5">
    <img
      :src="howImage"
      alt="Team collaborating in an office"
      class="aspect-video w-full rounded-2xl object-cover shadow-xl md:col-span-2 md:aspect-4/5"
      loading="lazy"
    />

    <div class="md:col-span-3">
      <h2 :class="heading">How It Works</h2>

      <div class="mt-8 grid gap-3 sm:grid-cols-2">
        <button
          v-for="(step, index) in steps"
          :key="step.label"
          type="button"
          :aria-pressed="activeStep === index"
          class="cursor-pointer rounded-lg px-4 py-3 text-sm font-semibold uppercase tracking-wide transition"
          :class="activeStep === index ? 'bg-teal text-white shadow-md' : 'bg-mist text-navy hover:bg-navy2/10'"
          @click="activeStep = index"
        >
          {{ index + 1 }}. {{ step.label }}
        </button>
      </div>

      <div class="mt-5 min-h-36 rounded-xl border-2 border-navy2 p-6" aria-live="polite">
        <p class="leading-relaxed text-slate-700">{{ steps[activeStep]?.text }}</p>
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
          class="grid items-start gap-6 rounded-2xl bg-white p-5 shadow-xl md:grid-cols-2 md:p-7"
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
          <div class="grid gap-3 text-sm leading-relaxed text-slate-600">
            <p v-for="text in video.paragraphs" :key="text">{{ text }}</p>
            <p class="font-bold text-navy">{{ video.closing }}</p>
          </div>
        </article>
      </div>

      <div class="mt-8 grid gap-6 md:grid-cols-2">
        <figure
          v-for="story in stories"
          :key="story.name"
          class="flex flex-col rounded-2xl border-t-4 border-teal bg-white p-7 shadow-xl"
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