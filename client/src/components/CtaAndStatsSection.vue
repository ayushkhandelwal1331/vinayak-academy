<script setup>
import DemoQuickForm from './DemoQuickForm.vue';
</script>

<template>
  <section id="free-demo" class="bg-[#102c4b] px-4 py-12 sm:px-6 sm:py-16 lg:px-8" aria-label="Free demo enquiry">
    <div class="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
      <div class="text-white">
        <p class="text-xs font-bold uppercase tracking-[0.16em] text-[#f0c96f]">A simple first step</p>
        <h2 class="font-display mt-3 text-3xl font-bold leading-tight sm:text-4xl">Find the right class for your child.</h2>
        <p class="mt-4 max-w-lg leading-relaxed text-blue-100">Meet Ruchi ma'am, discuss what your child needs help with, and experience one-to-one teaching before deciding on regular tuition.</p>
        <p class="mt-4 text-sm text-blue-100">Prefer a call? <a href="tel:+917000679090" class="font-semibold text-[#f0c96f] underline underline-offset-4">+91 70006 79090</a></p>
      </div>
      <DemoQuickForm prefix="home-demo" />
    </div>
  </section>
</template>
