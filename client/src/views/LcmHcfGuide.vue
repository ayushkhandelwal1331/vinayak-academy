<script setup>
import Navbar from '../components/Navbar.vue';
import Footer from '../components/Footer.vue';
import FloatingWhatsApp from '../components/FloatingWhatsApp.vue';
import { RouterLink } from 'vue-router';

const questions = [
  { problem: 'A bell rings every 8 minutes and another every 12 minutes. Both ring at 9:00 am. When do they next ring together?', answer: '9:24 am. The LCM of 8 and 12 is 24, so both ring together after 24 minutes.' },
  { problem: 'A shop has ribbons of length 36 cm and 48 cm. It must cut both into equal pieces, as long as possible, with no waste. How long is each piece?', answer: '12 cm. The HCF of 36 and 48 is 12; this gives 3 pieces from the first ribbon and 4 from the second.' },
  { problem: 'Two buses leave a depot together. One leaves every 15 minutes and the other every 20 minutes. After how many minutes do they next leave together?', answer: '60 minutes. 60 is the least positive common multiple of 15 and 20.' },
  { problem: 'A teacher has 30 pencils and 45 erasers. She wants the greatest possible number of identical kits, using all items. How many kits can she make, and what goes in each?', answer: '15 kits, each with 2 pencils and 3 erasers. HCF(30, 45) = 15; 30 ÷ 15 = 2 and 45 ÷ 15 = 3.' },
  { problem: 'What is the smallest positive number of marbles that can be packed exactly in bags of 6, 10 or 15?', answer: '30 marbles. LCM(6, 10, 15) = 30, which is divisible by all three numbers.' },
];
</script>

<template>
  <div class="min-h-screen bg-white">
    <Navbar />
    <main>
      <section class="bg-gradient-to-br from-light via-white to-blue-100/80 px-4 py-14 sm:py-20">
        <div class="mx-auto max-w-4xl text-center">
          <RouterLink to="/online-maths-tuition" class="text-primary text-sm font-semibold hover:underline">← Online Maths tuition</RouterLink>
          <p class="text-primary mt-5 text-sm font-semibold uppercase tracking-wide">Free maths guide · Classes 6–8</p>
          <h1 class="font-display text-dark mt-4 text-3xl font-bold sm:text-5xl">LCM and HCF word problems: which one should you use?</h1>
          <p class="text-dark/80 mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">The tricky part of a word problem is often choosing the right method, not doing the calculation. Learn the difference with two solved examples, then try five questions yourself.</p>
        </div>
      </section>
      <article class="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 class="font-display text-primary text-2xl font-bold sm:text-3xl">LCM vs HCF: the quick decision</h2>
        <div class="mt-5 grid gap-5 sm:grid-cols-2">
          <section class="rounded-2xl border border-light bg-light/40 p-6">
            <h3 class="font-display text-primary text-xl font-bold">LCM — least common multiple</h3>
            <p class="text-dark/80 mt-3 leading-relaxed">Find the smallest positive number divisible by every given number. Think of repeating events happening together, or the smallest quantity that fits several pack sizes exactly.</p>
          </section>
          <section class="rounded-2xl border border-light bg-light/40 p-6">
            <h3 class="font-display text-primary text-xl font-bold">HCF — highest common factor</h3>
            <p class="text-dark/80 mt-3 leading-relaxed">Find the greatest number that divides each given number exactly. Think of making the maximum number of identical groups, or cutting equal longest pieces without waste.</p>
          </section>
        </div>
        <h2 class="font-display text-primary mt-10 text-2xl font-bold">Example 1: When will events happen together? (LCM)</h2>
        <p class="text-dark/80 mt-4 leading-relaxed">Two alarms ring at the same time. One rings every 6 minutes and the other every 8 minutes. When will they next ring together?</p>
        <ol class="text-dark/85 mt-4 list-decimal space-y-2 pl-6">
          <li>Multiples of 6: 6, 12, 18, 24, 30, …</li>
          <li>Multiples of 8: 8, 16, 24, 32, …</li>
          <li>The first common positive multiple is 24.</li>
        </ol>
        <p class="text-primary mt-4 font-semibold">Answer: after 24 minutes. We use LCM because we are looking for the first time both events repeat together.</p>
        <h2 class="font-display text-primary mt-10 text-2xl font-bold">Example 2: How many equal groups? (HCF)</h2>
        <p class="text-dark/80 mt-4 leading-relaxed">There are 24 red beads and 36 blue beads. Make the greatest possible number of identical bracelets using every bead. How many bracelets can be made?</p>
        <ol class="text-dark/85 mt-4 list-decimal space-y-2 pl-6">
          <li>Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.</li>
          <li>Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36.</li>
          <li>The highest common factor is 12. Each bracelet has 24 ÷ 12 = 2 red beads and 36 ÷ 12 = 3 blue beads.</li>
        </ol>
        <p class="text-primary mt-4 font-semibold">Answer: 12 identical bracelets. We use HCF because the number of groups must divide both quantities exactly.</p>
        <section class="mt-10 rounded-2xl border border-light bg-light/40 p-6">
          <h2 class="font-display text-dark text-xl font-bold">Avoid this common mistake</h2>
          <p class="text-dark/80 mt-3 leading-relaxed">Do not decide from a single word like “together”, “greatest” or “smallest”. Ask what the answer represents: a common multiple of the quantities, or a factor that divides them without a remainder? Check your answer by substituting it into the story.</p>
        </section>
        <section class="mt-12">
          <h2 class="font-display text-primary text-2xl font-bold sm:text-3xl">Five LCM and HCF practice questions with answers</h2>
          <p class="text-dark/80 mt-3">Try each problem before opening its answer.</p>
          <ol class="mt-6 space-y-4">
            <li v-for="(question, index) in questions" :key="question.problem" class="rounded-2xl border border-light p-5">
              <p class="text-primary text-xs font-semibold uppercase tracking-wide">Question {{ index + 1 }}</p>
              <p class="text-dark mt-2 font-medium leading-relaxed">{{ question.problem }}</p>
              <details class="mt-4">
                <summary class="text-primary cursor-pointer font-semibold">Show answer</summary>
                <p class="text-dark/80 mt-3 leading-relaxed">{{ question.answer }}</p>
              </details>
            </li>
          </ol>
        </section>
        <section class="mt-12 rounded-2xl bg-light px-6 py-8 text-center">
          <h2 class="font-display text-primary text-2xl font-bold sm:text-3xl">Does your child need more help with Maths?</h2>
          <p class="text-dark/80 mx-auto mt-3 max-w-xl leading-relaxed">Vinayak Academy offers personalised one-to-one online Maths tuition for Classes 6–10. Meet tutor Ruchi Khandelwal in a free demo and discuss the topics your child finds challenging.</p>
          <div class="mt-6 flex flex-wrap justify-center gap-4">
            <RouterLink to="/book-demo" class="bg-primary rounded-xl px-6 py-3 font-semibold text-white">Book a free demo class</RouterLink>
            <RouterLink to="/online-maths-tuition" class="border-primary text-primary rounded-xl border px-6 py-3 font-semibold">Explore Maths tuition</RouterLink>
          </div>
        </section>
      </article>
    </main>
    <Footer />
    <FloatingWhatsApp />
  </div>
</template>
