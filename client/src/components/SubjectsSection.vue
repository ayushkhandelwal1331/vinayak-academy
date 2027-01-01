<script setup>
import { computed, ref } from 'vue';
import { grades, subjectOptions } from '../seo/demo';

import { RouterLink } from 'vue-router';
import { subjects, subjectPath } from '../seo/pages';
const selectedGrade = ref('all');
const visibleSubjects = computed(()=> selectedGrade.value === 'all' ? subjects : subjectOptions(selectedGrade.value));
</script>

<template>
  <section id="subjects" class="bg-[#f7f9fc] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div class="mx-auto max-w-6xl">
        <h2 class="font-display text-primary mb-4 text-center text-3xl font-bold sm:text-4xl">
          Subjects We Offer
        </h2>
        <p class="mx-auto max-w-xl text-center text-slate-700">Pick a class to see the subjects available for your child.</p>
        <div class="my-7 flex flex-wrap justify-center gap-2" aria-label="Filter subjects by class">
          <button type="button" v-for="grade in ['all', ...grades]" :key="grade" :aria-pressed="selectedGrade===grade" @click="selectedGrade=grade" :class="['rounded-full border px-4 py-2 text-sm font-bold transition', selectedGrade===grade?'border-[#153965] bg-[#153965] text-white':'border-slate-300 bg-white text-slate-700 hover:border-[#153965]']">{{ grade==='all'?'All classes':'Class '+grade }}</button>
        </div>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <article
            v-for="s in visibleSubjects"
            :key="s.name"
            class="group border-light hover:border-accent/40 flex flex-col rounded-2xl border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/20"
          >
            <span class="text-3xl" aria-hidden="true">{{ s.icon }}</span>
            <h3 class="font-display mt-3 text-lg font-semibold text-dark">{{ s.name }}</h3>
            <p class="text-dark/75 mt-2 flex-1 text-sm leading-relaxed">{{ s.short }}</p>
            <span
              class="bg-light text-primary mt-4 inline-flex w-fit rounded-full px-3 py-1 text-xs font-bold"
            >
              Classes {{ s.grades }}
            </span>
            <RouterLink :to="subjectPath(s)" class="text-primary mt-4 font-semibold hover:underline">
              Explore {{ s.name }} tuition →
            </RouterLink>
            <RouterLink v-if="selectedGrade!=='all'" :to="{path:'/book-demo',query:{grade:selectedGrade,subject:s.slug}}" class="mt-2 text-sm font-semibold text-[#126b43] hover:underline">Free demo for Class {{ selectedGrade }} →</RouterLink>
          </article>
        </div>
        <article class="mt-8 rounded-2xl border border-light bg-white p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p class="text-primary text-xs font-semibold uppercase tracking-wide">Free maths resource · Classes 6–8</p>
            <h3 class="font-display text-dark mt-2 text-xl font-semibold">LCM or HCF? Learn with word problems</h3>
            <p class="text-dark/75 mt-2 text-sm">Two step-by-step examples and five practice questions with answers.</p>
          </div>
          <RouterLink to="/lcm-hcf-word-problems" class="text-primary mt-4 inline-block shrink-0 font-semibold hover:underline sm:mt-0">Try the guide →</RouterLink>
        </article>
      </div>
  </section>
</template>
