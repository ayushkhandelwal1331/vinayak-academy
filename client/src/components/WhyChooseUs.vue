<script setup>
const features = [
  { icon:'01', title:'One-to-one attention', text:'Live online classes that focus on your child rather than a large group.' },
  { icon:'02', title:'Understand the why', text:'Break tricky concepts into clear steps and connect them to examples.' },
  { icon:'03', title:'Practise with purpose', text:'Work through school topics and similar questions to build confidence.' },
  { icon:'04', title:'Learn at a suitable pace', text:'Discuss school needs, available timings and regular classes with the tutor.' },
];
</script>
<template>
  <section class="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
    <div class="mx-auto max-w-6xl">
      <p class="text-center text-xs font-bold uppercase tracking-[0.16em] text-[#8f691c]">How we teach</p>
      <h2 class="font-display mt-3 text-center text-3xl font-bold text-[#153965] sm:text-4xl">Support that puts your child first.</h2>
      <div class="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article v-for="f in features" :key="f.title" class="rounded-2xl border border-slate-200 bg-[#fafbfc] p-5 transition hover:border-[#cda751] hover:bg-white hover:shadow-md">
          <span class="font-display text-2xl font-bold text-[#927125]" aria-hidden="true">{{ f.icon }}</span>
          <h3 class="font-display mt-3 text-xl font-bold text-[#153965]">{{ f.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-700">{{ f.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
