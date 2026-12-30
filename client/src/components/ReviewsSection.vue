<script setup>
import { RouterLink } from 'vue-router';
import FadeInBlock from './FadeInBlock.vue';
</script>

<template>
  <!-- Preserve the original anchor for existing links; do not publish placeholder reviews. -->
  <section id="reviews" class="from-light/50 bg-gradient-to-b to-light/30 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
    <FadeInBlock>
      <div class="mx-auto max-w-4xl text-center">
        <h2 class="font-display text-primary text-3xl font-bold sm:text-4xl">Find the right learning approach for your child</h2>
        <p class="text-dark/80 mx-auto mt-5 max-w-2xl leading-relaxed">
          A free demo is a chance to meet your tutor, discuss the subjects your child needs help with and explore how a one-to-one online lesson works. Ask questions about the teaching approach and agree on next steps before booking regular classes.
        </p>
        <RouterLink to="/book-demo" class="bg-primary hover:bg-primary/90 mt-8 inline-block rounded-xl px-8 py-3.5 font-semibold text-white shadow-lg">Book a free demo</RouterLink>
      </div>
    </FadeInBlock>
  </section>
</template>
