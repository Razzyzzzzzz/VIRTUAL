<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { posts } from '../data/blog'

const route = useRoute()
// App.vue re-creates the page per route, so read the slug once (avoids a "not found" flash on leave)
const slug = String(route.params.slug)
const post = computed(() => posts.find((p) => p.slug === slug))
const related = computed(() => posts.filter((p) => p.slug !== post.value?.slug).slice(0, 3))

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const toc = computed(() =>
  (post.value?.body ?? []).flatMap((b) =>
    b.type === 'h2' ? [{ id: slugify(b.text), text: b.text }] : [],
  ),
)

// Comment form (UI only for now, see TODO)
const STORAGE_KEY = 'apprenticesync:comment-author'
const form = ref({ message: '', name: '', email: '', website: '', remember: false })
const sent = ref(false)

const field =
  'w-full rounded-lg border border-navy/20 bg-white px-4 py-3 text-base outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/20'

const readingTime = computed(() => {
  const text = JSON.stringify(post.value?.body ?? [], (key, value) => (key === 'type' ? undefined : value))
  return Math.max(1, Math.round(text.split(/\s+/).length / 200))
})

// Reading progress bar + highlighted section in the table of contents
const progress = ref(0)
const activeId = ref('')
const articleEl = ref<HTMLElement | null>(null)

function onScroll() {
  const el = articleEl.value
  if (!el) return
  const { top, height } = el.getBoundingClientRect()
  const total = Math.max(height - window.innerHeight, 1)
  progress.value = Math.min(Math.max(-top / total, 0), 1) * 100

  const passed = toc.value.filter(
    (t) => (document.getElementById(t.id)?.getBoundingClientRect().top ?? Infinity) < 140,
  )
  activeId.value = passed[passed.length - 1]?.id ?? toc.value[0]?.id ?? ''
}

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

const copied = ref(false)
async function copyLink() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    copied.value = true
  } catch {
    /* clipboard unavailable */
  }
}

const shareUrl = encodeURIComponent(window.location.href)
const shares = [
  { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}` },
  { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}` },
]

onMounted(() => {
  window.scrollTo({ top: 0, behavior: 'instant' })
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) Object.assign(form.value, JSON.parse(saved), { remember: true })
  } catch {
    /* storage unavailable */
  }
})

function submitComment() {
  try {
    if (form.value.remember) {
      const { name, email, website } = form.value
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ name, email, website }))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    /* storage unavailable */
  }
  // TODO: send to your backend, e.g. fetch('/api/comments.php', { method: 'POST', body: JSON.stringify({ slug: post.value?.slug, ...form.value }) })
  sent.value = true
  form.value.message = ''
}

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <template v-if="post">
    <!-- Reading progress -->
    <div class="fixed inset-x-0 top-0 z-60 h-1" aria-hidden="true">
      <div class="h-full bg-teal" :style="{ width: `${progress}%` }" />
    </div>

    <!-- Header -->
    <header class="bg-linear-to-br from-navy via-navy2 to-[#1a6194]">
      <div class="mx-auto max-w-5xl px-5 pb-20 pt-10 sm:pt-14 md:pb-28">
        <RouterLink to="/blog" class="text-sm font-semibold text-white/80 hover:text-white">
          ← Back to Blog
        </RouterLink>
        <p class="mt-6">
          <span class="rounded-full bg-teal px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white">
            {{ post.category }}
          </span>
        </p>
        <h1 class="poppins mt-4 max-w-4xl wrap-break-word text-3xl font-extrabold leading-[1.15] text-white sm:text-4xl md:text-5xl">
          {{ post.title }}
        </h1>
        <div class="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-200">
          <span>By {{ post.author }}</span>
          <span aria-hidden="true">•</span>
          <time>{{ post.date }}</time>
          <template v-if="post.body.length">
            <span aria-hidden="true">•</span>
            <span>{{ readingTime }} min read</span>
          </template>
        </div>
      </div>
    </header>

    <!-- Cover -->
    <div class="relative mx-auto -mt-12 max-w-5xl px-5 md:-mt-20">
      <img
        :src="post.cover || '/images/blog/default-cover.svg'"
        :alt="post.title"
        class="aspect-video w-full rounded-2xl object-cover shadow-xl shadow-navy/10"
      />
    </div>

    <!-- Body -->
    <div
      ref="articleEl"
      class="mx-auto grid max-w-5xl gap-8 px-5 py-12 sm:py-16 lg:gap-12"
      :class="toc.length ? 'lg:grid-cols-[13rem_1fr]' : ''"
    >
      <!-- TOC (mobile) -->
      <details v-if="toc.length" class="rounded-xl border border-slate-200 bg-mist p-4 lg:hidden">
        <summary class="cursor-pointer font-semibold text-navy">In this article</summary>
        <ul class="mt-3 space-y-3">
          <li v-for="t in toc" :key="t.id">
            <a :href="`#${t.id}`" class="block text-sm text-navy/70" @click.prevent="goTo(t.id)">
              {{ t.text }}
            </a>
          </li>
        </ul>
      </details>

      <!-- TOC -->
      <nav v-if="toc.length" class="hidden lg:block" aria-label="In this article">
        <div class="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">
          <p class="text-sm font-semibold text-navy">In this article</p>
          <ul class="mt-4 space-y-3 border-l border-navy/10">
            <li v-for="t in toc" :key="t.id">
              <a
                :href="`#${t.id}`"
                class="-ml-px block border-l-2 pl-4 text-sm leading-snug transition hover:text-navy"
                :class="activeId === t.id ? 'border-teal font-semibold text-navy' : 'border-transparent text-navy/60'"
                @click.prevent="goTo(t.id)"
              >
                {{ t.text }}
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <article class="min-w-0 w-full max-w-2xl" :class="!toc.length && 'mx-auto'">
        <p v-if="!post.body.length" class="text-lg leading-relaxed text-navy/80">
          {{ post.excerpt }}
        </p>
        <p v-if="!post.body.length" class="mt-4 text-sm text-navy/50">
          The full article hasn't been added to src/data/blog.ts yet.
        </p>

        <template v-for="(b, i) in post.body" :key="i">
          <h2
            v-if="b.type === 'h2'"
            :id="slugify(b.text)"
            class="mt-14 scroll-mt-28 text-2xl font-bold leading-tight first:mt-0 sm:text-3xl"
          >
            {{ b.text }}
          </h2>

          <h3 v-else-if="b.type === 'h3'" class="mt-8 text-lg font-bold">{{ b.text }}</h3>

          <p v-else-if="b.type === 'p'" class="mt-5 text-base leading-[1.8] text-navy/80 sm:text-lg">
            {{ b.text }}
          </p>

          <ul v-else-if="b.type === 'ul'" class="mt-5 space-y-3">
            <li v-for="item in b.items" :key="item" class="flex gap-3 leading-relaxed text-navy/80 sm:text-lg">
              <span class="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true"></span>
              <span>{{ item }}</span>
            </li>
          </ul>

          <ul v-else-if="b.type === 'terms'" class="mt-6 space-y-6">
            <li v-for="t in b.items" :key="t.lead" class="flex gap-3">
              <span class="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true"></span>
              <p class="leading-relaxed text-navy/80 sm:text-lg">
                <strong class="font-semibold text-navy">{{ t.lead }}:</strong> {{ t.text }}
              </p>
            </li>
          </ul>

          <aside
            v-else-if="b.type === 'note'"
            class="mt-6 rounded-r-xl border-l-4 border-teal bg-mist p-5 leading-relaxed text-navy/80 sm:text-lg"
          >
            <strong class="font-semibold text-navy">Note:</strong> {{ b.text }}
          </aside>
        </template>

        <!-- Share -->
        <div class="mt-12 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
          <span class="text-sm font-semibold text-navy">Share this article:</span>
          <a
            v-for="share in shares"
            :key="share.label"
            :href="share.href"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-o px-4! py-2! text-sm"
          >
            {{ share.label }}
          </a>
          <button type="button" class="btn btn-o px-4! py-2! cursor-pointer text-sm" @click="copyLink">
            {{ copied ? 'Link copied ✓' : 'Copy link' }}
          </button>
        </div>
      </article>
    </div>

    <!-- Related Posts -->
    <section v-if="related.length" class="bg-mist">
      <div class="mx-auto max-w-5xl px-5 py-14 sm:py-16">
        <h2 class="text-2xl font-bold sm:text-3xl">Related Posts</h2>
        <div class="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <RouterLink v-for="r in related" :key="r.slug" :to="`/blog/${r.slug}`" class="group block">
            <div class="aspect-video overflow-hidden rounded-xl bg-white">
              <img
                :src="r.cover || '/images/blog/default-cover.svg'"
                :alt="r.title"
                loading="lazy"
                class="h-full w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
            </div>
            <h3 class="mt-4 text-lg font-bold leading-snug group-hover:text-teal">{{ r.title }}</h3>
            <p class="mt-1 text-sm text-navy/60">{{ r.category }} / By {{ r.author }}</p>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Leave a Comment -->
    <section class="bg-white">
      <div class="mx-auto max-w-3xl px-5 py-14 sm:py-16">
        <h2 class="text-2xl font-bold sm:text-3xl">Leave a Comment</h2>
        <p class="mt-2 text-sm text-navy/60">
          Your email address will not be published. Required fields are marked *
        </p>

        <form class="mt-8 space-y-4" @submit.prevent="submitComment">
          <label class="block">
            <span class="sr-only">Comment</span>
            <textarea v-model="form.message" required rows="6" placeholder="Type here.." :class="field"></textarea>
          </label>

          <div class="grid gap-4 sm:grid-cols-3">
            <label class="block">
              <span class="sr-only">Name</span>
              <input v-model="form.name" required type="text" placeholder="Name*" autocomplete="name" :class="field" />
            </label>
            <label class="block">
              <span class="sr-only">Email</span>
              <input v-model="form.email" required type="email" placeholder="Email*" autocomplete="email" :class="field" />
            </label>
            <label class="block">
              <span class="sr-only">Website</span>
              <input v-model="form.website" type="url" placeholder="Website" autocomplete="url" :class="field" />
            </label>
          </div>

          <label class="flex items-start gap-3 text-sm text-navy/70">
            <input v-model="form.remember" type="checkbox" class="mt-0.5 h-4 w-4 accent-teal" />
            <span>Save my name, email, and website in this browser for the next time I comment.</span>
          </label>

          <button type="submit" class="btn btn-p">Post Comment »</button>

          <p v-if="sent" role="status" class="rounded-lg bg-mist px-4 py-3 text-sm text-navy">
            Demo only: comments are not connected yet, so yours was not sent.
          </p>
        </form>
      </div>
    </section>
  </template>

  <!-- Not found -->
  <section v-else class="mx-auto max-w-3xl px-5 py-24 text-center">
    <h1 class="text-3xl font-bold sm:text-4xl">Article not found</h1>
    <RouterLink to="/blog" class="btn btn-p mt-8">Back to Blog</RouterLink>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@700;800&display=swap');

.poppins {
  font-family: 'Poppins', system-ui, sans-serif;
}
</style>