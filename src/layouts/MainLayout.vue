<script setup lang="ts">
import Navbar from '../components/layout/Navbar.vue'
import Footer from '../components/layout/Footer.vue'
</script>

<template>
  <a href="#main" class="sr-only focus:not-sr-only">Skip to content</a>
  <Navbar />
  <main id="main"><slot /></main>
  <Footer />
</template>