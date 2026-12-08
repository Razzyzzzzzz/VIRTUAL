<script setup lang="ts">
import { ref } from 'vue';import { Menu, X } from 'lucide-vue-next';import { nav } from '../../data/navigation';import logo from '../../assets/images/logo-mark.jpeg'
const open=ref(false)
</script>
<template><header class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
<div class="mx-auto max-w-7xl px-5 h-16 flex items-center justify-between">
<RouterLink to="/" class="flex items-center gap-2 font-display text-xl font-bold text-navy" aria-label="ApprenticeSync home"><img :src="logo" alt="" class="h-10 w-10 object-contain"/>Apprentice<span class="text-teal">Sync</span></RouterLink>
<nav class="hidden lg:flex gap-7 text-sm font-medium" aria-label="Main"><RouterLink v-for="n in nav" :key="n.to" :to="n.to" class="py-1 border-b-2 border-transparent hover:text-teal" active-class="!border-teal text-navy">{{n.label}}</RouterLink></nav>
<RouterLink to="/contact-us" class="btn btn-p hidden lg:inline-flex !py-2">Request a Match</RouterLink>
<button class="lg:hidden p-2" :aria-expanded="open" aria-label="Menu" @click="open=!open"><component :is="open?X:Menu"/></button></div>
<Transition name="fade"><div v-if="open" class="lg:hidden border-t bg-white px-5 py-4 grid gap-3" @click="open=false">
<RouterLink v-for="n in nav" :key="n.to" :to="n.to" class="py-1 font-medium">{{n.label}}</RouterLink>
<RouterLink to="/contact-us" class="btn btn-p justify-center">Request a Match</RouterLink></div></Transition></header></template>
