<script setup>
import Navbar from '../components/Navbar.vue';
import Footer from '../components/Footer.vue';
import FloatingWhatsApp from '../components/FloatingWhatsApp.vue';
import { RouterLink } from 'vue-router';
import { subjects, subjectPath } from '../seo/pages';

defineProps({ subject: { type: Object, required: true } });
</script>

<template>
  <div class="min-h-screen bg-white">
    <Navbar />
    <main>
      <section class="bg-gradient-to-br from-light via-white to-blue-100/80 px-4 py-14 sm:py-20">
        <div class="mx-auto max-w-4xl text-center">
          <RouterLink to="/#subjects" class="text-primary text-sm font-semibold hover:underline">All subjects</RouterLink>
          <p class="mt-5 text-4xl" aria-hidden="true">{{ subject.icon }}</p>
          <h1 class="font-display text-dark mt-4 text-3xl font-bold sm:text-5xl">{{ subject.title }}</h1>
          <p class="text-dark/80 mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">{{ subject.intro }}</p>
          <RouterLink to="/book-demo" class="bg-primary hover:bg-primary/90 mt-8 inline-block rounded-xl px-8 py-3.5 font-semibold text-white shadow-lg">Book a free demo class</RouterLink>
        </div>
      </section>
      <section class="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 class="font-display text-primary text-2xl font-bold sm:text-3xl">Topics you can work on</h2>
        <p class="text-dark/75 mt-3">Classes {{ subject.grades }} · One-to-one online tuition. Topics depend on your grade, board and current school syllabus.</p>
        <ul class="mt-6 grid gap-4 sm:grid-cols-2">
          <li v-for="topic in subject.topics" :key="topic" class="border-light rounded-2xl border bg-light/40 p-5 text-dark">{{ topic }}</li>
        </ul>
        <h2 class="font-display text-primary mt-12 text-2xl font-bold sm:text-3xl">How a lesson can help</h2>
        <p class="text-dark/80 mt-4 leading-relaxed">{{ subject.approach }}</p>
        <p class="text-dark/80 mt-4 leading-relaxed">Meet tutor Ruchi Khandelwal and discuss your learning needs in a free demo. Ask about availability, your school curriculum and fees before choosing regular classes.</p>
        <div class="mt-8 flex flex-wrap gap-4">
          <RouterLink to="/book-demo" class="bg-primary rounded-xl px-6 py-3 font-semibold text-white">Request a demo</RouterLink>
          <RouterLink to="/contact" class="border-primary text-primary rounded-xl border px-6 py-3 font-semibold">Ask a question</RouterLink>
        </div>
      </section>
      <section class="bg-light px-4 py-12">
        <div class="mx-auto max-w-5xl">
          <h2 class="font-display text-primary text-2xl font-bold">Other online tuition subjects</h2>
          <ul class="mt-4 flex flex-wrap gap-3">
            <li v-for="other in subjects.filter(item => item.slug !== subject.slug)" :key="other.slug">
              <RouterLink :to="subjectPath(other)" class="text-primary inline-block rounded-xl bg-white px-4 py-3 font-semibold hover:underline">{{ other.name }}</RouterLink>
            </li>
          </ul>
        </div>
      </section>
    </main>
    <Footer />
    <FloatingWhatsApp />
  </div>
</template>
