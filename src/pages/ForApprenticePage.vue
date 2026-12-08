<script setup lang="ts">
import { ref } from 'vue'
import { Brain, Handshake, Laugh, Mails, Users } from 'lucide-vue-next'

// Free stock photos (Pexels license)
const photo = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1920&h=1100`

const benefits = [
  {
    label: 'Hands-on projects',
    title: 'Apply your skills in actual business settings:',
    text: 'Step beyond the classroom and put your skills to work in real-world environments. Whether it’s digital marketing, admin tasks, design, or customer support, you’ll learn by doing, not just watching.',
  },
  {
    label: 'Skill growth & feedback',
    title: 'Improve with guidance:',
    text: 'Sharpen your skills through regular feedback on your actual work, so you know what you do well and what to improve next.',
  },
  {
    label: 'Career mentorship',
    title: 'Learn from people who can guide you:',
    text: 'Get personalized guidance to help navigate your path, overcome challenges, and unlock your full potential.',
  },
  {
    label: 'Global exposure',
    title: 'Work with businesses worldwide:',
    text: 'Collaborate with global businesses and learn how international teams communicate and work.',
  },
  {
    label: 'Portfolio building',
    title: 'Show what you can do:',
    text: 'Turn your real projects into portfolio pieces that support your next career step.',
  },
]
const activeBenefit = ref(0)

const steps = [
  {
    icon: Mails,
    title: 'Contact us & submit your application',
    text: 'Send us your resume and a short cover letter sharing your skills, goals, and why you want to join ApprenticeSync. We’d love to hear from you!',
  },
  {
    icon: Users,
    title: 'Get matched with a business',
    text: 'We’ll connect you with a global client who aligns with your goals. Every match is carefully reviewed to ensure a supportive learning environment.',
  },
  {
    icon: Handshake,
    title: 'Meet your mentor & onboard',
    text: 'You’ll hop on a quick intro call, set expectations, and get ready to start working. Don’t worry, we’ll guide you through everything.',
  },
  {
    icon: Brain,
    title: 'Learn, work, and grow',
    text: 'Contribute to real tasks, build your confidence, and sharpen your skills while getting on-the-job mentorship from experienced professionals.',
  },
  {
    icon: Laugh,
    title: 'Complete & celebrate your apprenticeship',
    text: 'Earn your certificate, collect feedback, and use your experience to land paid gigs, freelance clients, or even job offers.',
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

const heading = 'poppins text-center text-3xl font-extrabold md:text-4xl'
</script>

<template>
  <!-- Hero: photo stays clear on the right, text sits on a soft navy fade -->
  <section class="relative isolate flex min-h-[32rem] items-center overflow-hidden bg-navy md:min-h-[38rem]">
    <img
      :src="photo(7213210)"
      alt=""
      class="absolute inset-0 -z-20 size-full object-cover"
      fetchpriority="high"
    />
    <div
      class="absolute inset-0 -z-10 bg-navy/75 md:bg-transparent md:bg-linear-to-r md:from-navy md:via-navy/75 md:to-navy/5"
      aria-hidden="true"
    />
    <div class="mx-auto w-full max-w-7xl px-5 py-16">
      <div class="mx-auto max-w-xl text-center md:mx-0 md:text-left">
        <span class="mx-auto block h-1 w-14 rounded bg-teal md:mx-0" aria-hidden="true" />
        <h1 class="poppins mt-6 text-4xl font-extrabold leading-tight text-white md:text-6xl">
          Why Join ApprenticeSync?
        </h1>
        <p class="mt-5 text-lg text-slate-200 md:text-xl">
          Your skills are valuable. Let’s put them to work.
        </p>
        <RouterLink to="/contact-us" class="btn btn-p mt-8 uppercase">Contact us</RouterLink>
      </div>
    </div>
  </section>

  <!-- Intro + What you will get -->
  <section class="bg-mist px-5 py-14 md:py-20">
    <div class="mx-auto max-w-3xl text-center">
      <h2 :class="heading">Start Your Journey with Real-World Experience</h2>
      <p class="mt-5 leading-relaxed text-slate-600">
        At ApprenticeSync, you’re not just learning, you’re doing. Our platform connects aspiring
        Filipino virtual assistants with global businesses that believe in mentorship, growth, and
        giving you a meaningful head start.
      </p>
    </div>

    <div class="mx-auto mt-10 max-w-4xl rounded-3xl bg-white p-5 shadow-xl md:p-10">
      <h3 class="poppins text-center text-2xl font-bold">What You Will Get?</h3>
      <p class="mt-2 text-center text-slate-600">
        Whether you’re fresh out of training or pivoting careers, ApprenticeSync gives you the chance
        to:
      </p>

      <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
        <button
          v-for="(benefit, index) in benefits"
          :key="benefit.label"
          type="button"
          :aria-pressed="activeBenefit === index"
          class="cursor-pointer rounded-lg px-5 py-3 text-sm font-semibold uppercase tracking-wide transition"
          :class="activeBenefit === index ? 'bg-teal text-white shadow-md' : 'bg-mist text-navy hover:bg-navy2/10'"
          @click="activeBenefit = index"
        >
          {{ benefit.label }}
        </button>
      </div>

      <div class="mt-6 min-h-40 rounded-xl border-2 border-navy2 bg-navy2/5 p-6" aria-live="polite">
        <p class="font-bold text-navy">{{ benefits[activeBenefit]?.title }}</p>
        <p class="mt-4 leading-relaxed text-slate-700">{{ benefits[activeBenefit]?.text }}</p>
      </div>
    </div>

    <p class="poppins mt-8 text-center text-lg font-bold text-navy">
      Start small. Dream big. We’re here to help you turn potential into progress.
    </p>
  </section>

  <!-- How it works -->
  <section class="bg-linear-to-b from-white to-mist px-5 py-14 md:py-20">
    <div class="mx-auto max-w-6xl text-center">
      <h2 :class="heading">How It Works</h2>
      <p class="mx-auto mt-4 max-w-3xl text-slate-600">
        Getting started with ApprenticeSync is simple. We make it easy for aspiring virtual
        assistants to connect with global businesses in just a few steps.
      </p>

      <ol class="mt-10 flex flex-wrap justify-center gap-6">
        <li
          v-for="(step, index) in steps"
          :key="step.title"
          class="group w-full rounded-2xl bg-white p-7 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
        >
          <span
            class="mx-auto grid size-16 place-items-center rounded-full bg-mist text-navy transition group-hover:bg-teal group-hover:text-white"
          >
            <component :is="step.icon" :size="32" aria-hidden="true" />
          </span>
          <h3 class="poppins mt-5 text-sm font-bold uppercase tracking-wide">
            {{ index + 1 }}. {{ step.title }}
          </h3>
          <p class="mt-3 text-sm leading-relaxed text-slate-600">{{ step.text }}</p>
        </li>
      </ol>

      <RouterLink to="/contact-us" class="btn btn-p mt-10 uppercase">Contact us</RouterLink>
    </div>
  </section>

  <!-- Success stories -->
  <section class="mx-auto max-w-7xl px-5 pt-14 md:pt-20">
    <h2 :class="heading">Success Stories</h2>
    <div class="mt-10 grid gap-6 lg:grid-cols-3">
      <figure
        v-for="story in stories"
        :key="story.name"
        class="flex flex-col rounded-2xl border-t-4 border-teal bg-white p-7 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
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
  </section>

  <!-- Apply CTA: split card, text on the left and photo on the right -->
  <section class="mx-auto mt-16 max-w-6xl px-5 md:mt-24">
    <div class="grid overflow-hidden rounded-3xl bg-navy shadow-2xl md:grid-cols-2">
      <div class="order-2 flex flex-col justify-center p-8 text-center md:order-1 md:p-12 md:text-left">
        <h2 class="poppins text-2xl font-bold text-white md:text-3xl">
          Ready to kickstart your career?
        </h2>
        <p class="mt-4 leading-relaxed text-slate-300">
          Join thousands of successful apprentices earning while they learn and building rewarding
          careers through hands-on training.
        </p>
        <RouterLink to="/contact-us" class="btn btn-p mt-8 justify-center text-center uppercase md:self-start">
          Apply for your apprenticeship today
        </RouterLink>
      </div>
      <div class="relative order-1 min-h-56 md:order-2 md:min-h-80">
        <img
          :src="photo(8867374)"
          alt="Virtual assistant wearing a headset"
          class="absolute inset-0 size-full object-cover"
          loading="lazy"
        />
        <div
          class="absolute inset-0 hidden bg-linear-to-r from-navy to-transparent to-40% md:block"
          aria-hidden="true"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@700;800&display=swap');

.poppins {
  font-family: 'Poppins', system-ui, sans-serif;
}
</style>