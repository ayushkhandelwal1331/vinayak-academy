<script setup>
import FadeInBlock from './FadeInBlock.vue';

import { RouterLink } from 'vue-router';
import { subjects, subjectPath } from '../seo/pages';
</script>

<template>
  <section id="subjects" class="from-light/80 bg-gradient-to-b to-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
    <FadeInBlock>
      <div class="mx-auto max-w-6xl">
        <h2 class="font-display text-primary mb-10 text-center text-3xl font-bold sm:text-4xl">
          Subjects We Offer
        </h2>
        <div class="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          <article
            v-for="s in subjects"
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
    </FadeInBlock>
  </section>
</template>
