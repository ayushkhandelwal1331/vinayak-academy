<script setup>
import { RouterLink } from 'vue-router';
</script>
<template>
  <section class="bg-white px-4 py-10 sm:px-6 lg:px-8" aria-label="Free learning assessment">
    <div class="mx-auto grid max-w-6xl gap-6 overflow-hidden rounded-[1.75rem] border border-[#d8e4ed] bg-[#f7fafc] p-6 sm:p-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.16em] text-[#8f691c]">New · Free learning check</p>
        <h2 class="font-display mt-3 text-3xl font-bold leading-tight text-[#153965] sm:text-4xl">Discover which topics need a little more practice.</h2>
        <p class="mt-3 max-w-xl leading-relaxed text-slate-700">Try a five-question Maths or Science assessment for Classes 6–8. Get immediate answers, explanations and a suggested practice plan, without signing up.</p>
        <RouterLink to="/free-learning-assessment" class="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#153965] px-5 py-3 font-bold text-white transition hover:bg-[#0c2a4b]">Start free assessment <span aria-hidden="true">→</span></RouterLink>
      </div>
      <div class="rounded-2xl bg-[#153965] p-6 text-white shadow-md">
        <div class="flex items-center justify-between gap-3"><p class="text-sm font-semibold text-blue-100">Your learning check</p><span class="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-[#f0c96f]">5 questions</span></div>
        <div class="mt-5 grid grid-cols-5 gap-2" aria-hidden="true"><span v-for="n in 5" :key="n" class="h-2 rounded-full bg-[#f0c96f]" :class="n>3?'opacity-30':''"></span></div>
        <p class="font-display mt-4 text-2xl font-bold">Learn by trying.</p>
        <p class="mt-2 text-sm leading-relaxed text-blue-100">Simple questions, clear explanations and a helpful next step.</p>
      </div>
    </div>
  </section>
</template>
