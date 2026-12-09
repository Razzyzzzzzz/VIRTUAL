<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, X, ArrowUpRight } from 'lucide-vue-next'
import { nav } from '../../data/navigation'
import logo from '../../assets/images/logo-mark.jpeg'

const open = ref(false)
const scrolled = ref(false)
const route = useRoute()

function closeMenu() {
  open.value = false
}

function handleScroll() {
  scrolled.value = window.scrollY > 20
}

function handleEscape(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenu()
}

// Close the mobile menu if the window grows to desktop size
function handleResize() {
  if (window.innerWidth >= 1024) closeMenu()
}

watch(() => route.fullPath, closeMenu)

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', handleResize, { passive: true })
  window.addEventListener('keydown', handleEscape)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('keydown', handleEscape)
})
</script>

<template>
  <!-- Needs id="main-content" on your <main> element to work -->
  <a href="#main-content" class="as-skip">Skip to main content</a>

  <header class="as-navbar" :class="{ 'as-navbar-scrolled': scrolled }">
    <div class="as-navbar-container">
      <RouterLink to="/" class="as-brand" @click="closeMenu">
        <!-- Decorative: the brand name is already next to it -->
        <img :src="logo" alt="" class="as-logo" width="34" height="34" />

        <span class="as-brand-name">
          Apprentice<span>Sync</span>
        </span>
      </RouterLink>

      <nav class="as-desktop-nav" aria-label="Main Navigation">
        <RouterLink
          v-for="n in nav"
          :key="n.to"
          :to="n.to"
          class="as-nav-link"
          active-class="as-nav-active"
        >
          {{ n.label }}
        </RouterLink>
      </nav>

      <RouterLink to="/contact-us" class="as-match-btn">
        Request a Match
        <ArrowUpRight :size="16" aria-hidden="true" />
      </RouterLink>

      <button
        type="button"
        class="as-menu-toggle"
        :aria-expanded="open"
        :aria-label="open ? 'Close navigation' : 'Open navigation'"
        aria-controls="as-mobile-menu"
        @click="open = !open"
      >
        <X v-if="open" :size="21" aria-hidden="true" />
        <Menu v-else :size="21" aria-hidden="true" />
      </button>
    </div>

    <!-- Tap outside the menu to close it -->
    <Transition name="as-fade">
      <div v-if="open" class="as-backdrop" aria-hidden="true" @click="closeMenu"></div>
    </Transition>

    <Transition name="as-menu">
      <div v-if="open" id="as-mobile-menu" class="as-mobile-menu">
        <nav class="as-mobile-nav" aria-label="Mobile Navigation">
          <RouterLink
            v-for="n in nav"
            :key="n.to"
            :to="n.to"
            class="as-mobile-link"
            active-class="as-mobile-active"
            @click="closeMenu"
          >
            {{ n.label }}
          </RouterLink>

          <RouterLink to="/contact-us" class="as-mobile-cta" @click="closeMenu">
            Request a Match
            <ArrowUpRight :size="16" aria-hidden="true" />
          </RouterLink>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.as-skip {
  position: absolute;
  top: -100px;
  left: 16px;
  z-index: 100;
  padding: 10px 16px;
  border-radius: 8px;
  background: #0b1f3a;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.as-skip:focus {
  top: 12px;
}

.as-navbar {
  --as-h: 68px;
  position: sticky;
  top: 0;
  z-index: 50;
  width: 100%;
  background: rgba(255, 255, 255, 0.94);
  -webkit-backdrop-filter: saturate(180%) blur(10px);
  backdrop-filter: saturate(180%) blur(10px);
  border-bottom: 1px solid #e8edf3;
  box-shadow: none;
  transition: box-shadow 0.2s ease;
}

.as-navbar-scrolled {
  box-shadow: 0 4px 16px rgba(11, 31, 58, 0.06);
}

.as-navbar-container {
  width: 100%;
  max-width: 1280px;
  height: var(--as-h);
  margin: 0 auto;
  padding: 0 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.as-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  color: #0b1f3a;
  text-decoration: none;
}

.as-logo {
  width: 34px;
  height: 34px;
  object-fit: contain;
}

.as-brand-name {
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 700;
  letter-spacing: -0.8px;
  white-space: nowrap;
}

.as-brand-name span {
  color: #0f9d8a;
}

.as-desktop-nav {
  display: flex;
  align-items: center;
  gap: 25px;
}

.as-nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: var(--as-h);
  color: #334155;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  text-decoration: none;
  transition: color 0.2s ease;
}

.as-nav-link::after {
  content: "";
  position: absolute;
  bottom: 15px;
  left: 0;
  width: 100%;
  height: 2px;
  border-radius: 2px;
  background: #0f9d8a;
  transform: scaleX(0);
  transition: transform 0.2s ease;
}

.as-nav-link:hover,
.as-nav-active {
  color: #0b1f3a;
}

.as-nav-link:hover::after,
.as-nav-active::after {
  transform: scaleX(1);
}

.as-match-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 18px;
  border-radius: 9px;
  background: #0f9d8a;
  color: white;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  text-decoration: none;
  box-shadow: 0 2px 8px rgba(15, 157, 138, 0.25);
  transition: background 0.2s ease, box-shadow 0.2s ease;
}

.as-match-btn:hover {
  background: #0c8575;
  box-shadow: 0 4px 12px rgba(15, 157, 138, 0.35);
}

/* Visible keyboard focus */
.as-brand:focus-visible,
.as-nav-link:focus-visible,
.as-match-btn:focus-visible,
.as-menu-toggle:focus-visible,
.as-mobile-link:focus-visible,
.as-mobile-cta:focus-visible {
  outline: 2px solid #0f9d8a;
  outline-offset: 3px;
  border-radius: 6px;
}

.as-menu-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  flex-shrink: 0;
  border: 1px solid #e2e8f0;
  border-radius: 9px;
  background: #f4f7f9;
  color: #0b1f3a;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}

.as-menu-toggle:hover {
  background: #e5f6f2;
  color: #0f9d8a;
}

.as-mobile-menu,
.as-backdrop {
  display: none;
}

@media (max-width: 1100px) {
  .as-navbar-container {
    gap: 16px;
    padding: 0 20px;
  }

  .as-desktop-nav {
    gap: 17px;
  }

  .as-brand-name {
    font-size: 19px;
  }
}

@media (max-width: 1023px) {
  .as-navbar {
    --as-h: 60px;
  }

  .as-navbar-container {
    padding: 0 16px;
    gap: 12px;
  }

  .as-desktop-nav,
  .as-match-btn {
    display: none;
  }

  .as-menu-toggle {
    display: inline-flex;
  }

  .as-logo {
    width: 32px;
    height: 32px;
  }

  .as-brand-name {
    font-size: 19px;
  }

  .as-backdrop {
    display: block;
    position: fixed;
    inset: var(--as-h) 0 0 0;
    z-index: -1;
    background: rgba(11, 31, 58, 0.4);
  }

  .as-mobile-menu {
    display: block;
    width: 100%;
    max-height: calc(100dvh - var(--as-h));
    overflow-y: auto;
    background: white;
    border-top: 1px solid #e8edf3;
    box-shadow: 0 12px 24px rgba(11, 31, 58, 0.1);
  }

  .as-mobile-nav {
    display: grid;
    gap: 4px;
    padding: 12px 16px 16px;
  }

  .as-mobile-link {
    display: flex;
    align-items: center;
    min-height: 44px;
    padding: 8px 14px;
    border-radius: 8px;
    color: #334155;
    font-size: 15px;
    font-weight: 500;
    text-decoration: none;
    transition: background 0.2s ease, color 0.2s ease;
  }

  .as-mobile-link:hover {
    background: #f4f7f9;
    color: #0f9d8a;
  }

  .as-mobile-active {
    background: #e5f6f2;
    color: #0f9d8a;
    font-weight: 600;
  }

  .as-mobile-cta {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 46px;
    margin-top: 10px;
    padding: 10px 16px;
    border-radius: 9px;
    background: #0f9d8a;
    color: white;
    font-size: 15px;
    font-weight: 600;
    text-decoration: none;
    transition: background 0.2s ease;
  }

  .as-mobile-cta:hover {
    background: #0c8575;
  }
}

@media (max-width: 380px) {
  .as-navbar {
    --as-h: 56px;
  }

  .as-navbar-container {
    padding: 0 12px;
  }

  .as-brand-name {
    font-size: 17px;
  }

  .as-menu-toggle {
    width: 38px;
    height: 38px;
  }
}

/* Mobile menu open/close */
.as-menu-enter-active,
.as-menu-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.as-menu-enter-from,
.as-menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.as-fade-enter-active,
.as-fade-leave-active {
  transition: opacity 0.2s ease;
}

.as-fade-enter-from,
.as-fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .as-navbar,
  .as-nav-link,
  .as-nav-link::after,
  .as-match-btn,
  .as-menu-toggle,
  .as-mobile-link,
  .as-mobile-cta,
  .as-menu-enter-active,
  .as-menu-leave-active,
  .as-fade-enter-active,
  .as-fade-leave-active {
    transition: none;
  }
}
</style>