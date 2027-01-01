<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <section id="home" class="relative overflow-hidden bg-[#faf8f3] px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
    <div aria-hidden="true" class="pointer-events-none absolute -right-36 -top-48 h-[38rem] w-[38rem] rounded-full border border-[#d1a74d]/20"></div>
    <div aria-hidden="true" class="pointer-events-none absolute -right-20 -top-32 h-[30rem] w-[30rem] rounded-full border border-[#d1a74d]/20"></div>
    <div class="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
      <div class="va-appear">
        <div class="inline-flex items-center gap-2 rounded-full border border-[#d1a74d]/40 bg-white/80 px-3 py-1.5 text-xs font-bold tracking-wide text-[#183761]">
          <span class="h-2 w-2 rounded-full bg-[#be8c2b]" aria-hidden="true"></span>
          PERSONALISED ONE-TO-ONE ONLINE CLASSES
        </div>
        <h1 class="font-display text-[#112b4d] mt-5 text-[2.35rem] font-bold leading-[1.13] sm:text-5xl lg:text-6xl">
          Personalised online tuition.<br><span class="text-[#1e40af]">Confident learners.</span>
        </h1>
        <p class="mt-5 max-w-xl text-lg leading-relaxed text-slate-700 sm:text-xl">
          Personalised online tuition for Classes 5–10 with Ruchi Khandelwal, teaching since 2009. Maths, Science, English, Hindi and Social Studies.
        </p>
        <div class="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <RouterLink to="/book-demo" class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#153965] px-6 py-3.5 text-center font-bold text-white shadow-md transition hover:bg-[#0c2a4b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153965]">
            Book a free demo <span aria-hidden="true">→</span>
          </RouterLink>
          <RouterLink to="/#subjects" class="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#153965]/25 bg-white/60 px-6 py-3.5 text-center font-bold text-[#153965] transition hover:bg-white">Explore subjects</RouterLink>
        </div>
        <p class="mt-4 text-sm text-slate-600">No payment needed for the demo. Discuss timings and fees directly.</p>
        <ul class="mt-8 grid grid-cols-3 gap-2 border-t border-[#153965]/15 pt-5 sm:gap-6">
          <li><p class="font-display text-2xl font-bold text-[#153965] sm:text-3xl">2009</p><p class="mt-1 text-xs font-semibold text-slate-600 sm:text-sm">Teaching since</p></li>
          <li><p class="font-display text-2xl font-bold text-[#153965] sm:text-3xl">1:1</p><p class="mt-1 text-xs font-semibold text-slate-600 sm:text-sm">Live learning</p></li>
          <li><p class="font-display text-2xl font-bold text-[#153965] sm:text-3xl">5</p><p class="mt-1 text-xs font-semibold text-slate-600 sm:text-sm">Subjects</p></li>
        </ul>
      </div>
      <div class="relative mx-auto w-full max-w-md lg:max-w-none">
        <div class="relative overflow-hidden rounded-[1.75rem] border border-white/80 bg-[#152f50] shadow-xl shadow-[#153965]/15">
          <div class="relative h-[23rem] overflow-hidden sm:h-[27rem] lg:h-[29rem]">
            <img src="/ruchi-portrait.webp" alt="Ruchi Khandelwal, Vinayak Academy online tutor" width="800" height="1000" fetchpriority="high" class="h-full w-full object-cover object-[50%_35%]"/>
            <div class="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#102942]/70 to-transparent"></div>
            <div class="absolute bottom-5 left-5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#153965] shadow-sm">Meet your tutor</div>
          </div>
          <div class="px-6 py-5 text-white">
            <p class="font-display text-2xl font-bold">Ruchi Khandelwal <span class="font-sans whitespace-nowrap text-sm font-semibold text-blue-100">(M.A., M.Ed.)</span></p>
            <p class="mt-1 text-sm leading-relaxed text-blue-100">One teacher. Personal attention. Time to ask questions.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
