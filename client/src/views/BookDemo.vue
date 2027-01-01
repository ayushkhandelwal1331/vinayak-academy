<script setup>
import { useRoute, RouterLink } from 'vue-router';
import Navbar from '../components/Navbar.vue';
import DemoQuickForm from '../components/DemoQuickForm.vue';
import Footer from '../components/Footer.vue';
import FloatingWhatsApp from '../components/FloatingWhatsApp.vue';
const route = useRoute();
</script>

<template>
  <div class="min-h-screen bg-white">
    <Navbar />
    <main class="bg-[#faf8f3] px-4 py-12 sm:px-6 sm:py-16">
      <div class="mx-auto max-w-5xl">
        <div class="text-center">
          <p class="text-xs font-bold uppercase tracking-[0.16em] text-[#8f691c]">Meet your tutor · no demo payment</p>
          <h1 class="font-display mt-3 text-3xl font-bold text-[#153965] sm:text-5xl">Book a free online tuition demo</h1>
          <p class="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-700">Tell us your child's class and the subject they need help with. Message the Academy to discuss availability and agree on a suitable demo time.</p>
        </div>
        <div class="mt-9 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <DemoQuickForm prefix="booking-demo" :initial-grade="route.query.grade" :initial-subject="route.query.subject" />
          <div class="rounded-2xl border border-[#e5ded1] bg-white/80 p-6 sm:p-7">
            <h2 class="font-display text-2xl font-bold text-[#153965]">What to expect</h2>
            <ol class="mt-4 space-y-4 text-sm leading-relaxed text-slate-700">
              <li><strong class="text-[#153965]">01 · Discuss the learning need.</strong> Explain the chapter or topic your child finds difficult.</li>
              <li><strong class="text-[#153965]">02 · Meet Ruchi ma'am.</strong> Explore a personalised one-to-one explanation.</li>
              <li><strong class="text-[#153965]">03 · Decide together.</strong> Ask about fees, timings and regular classes before committing.</li>
            </ol>
            <p class="mt-6 text-sm">Prefer to speak directly? <a href="tel:+917000679090" class="font-bold text-primary underline">Call the Academy</a>.</p>
            <RouterLink to="/contact" class="mt-3 inline-block text-sm font-bold text-primary hover:underline">Other contact options →</RouterLink>
          </div>
        </div>
      </div>
    </main>
    <Footer />
    <FloatingWhatsApp />
  </div>
</template>
