<script setup>
import { computed, ref, nextTick, onMounted } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import Navbar from '../components/Navbar.vue';
import Footer from '../components/Footer.vue';
import FloatingWhatsApp from '../components/FloatingWhatsApp.vue';
import { assessmentGrades, assessmentSubjects, getQuestions, assess } from '../learning/assessment';

const route=useRoute();
const grade=ref(7);
const subject=ref('maths');
onMounted(()=>{
  if(assessmentGrades.includes(Number(route.query.grade))) grade.value=Number(route.query.grade);
  if(assessmentSubjects.some(item=>item.slug===route.query.subject)) subject.value=route.query.subject;
});
const phase=ref('setup');
const index=ref(0);
const answers=ref([]);
const panel=ref(null);
const questions=computed(()=>getQuestions(grade.value,subject.value));
const current=computed(()=>questions.value[index.value]);
const subjectName=computed(()=>assessmentSubjects.find(s=>s.slug===subject.value)?.name);
const answeredCount=computed(()=>answers.value.filter(a=>Number.isInteger(a)).length);
const result=computed(()=>assess(questions.value,answers.value));
const demoLink=computed(()=>({path:'/book-demo',query:{grade:grade.value,subject:subject.value}}));
function focusPanel(){nextTick(()=>{panel.value?.focus({preventScroll:true});panel.value?.scrollIntoView({block:'start',behavior:'instant'});});}
function start(){if(!questions.value.length)return;answers.value=Array(questions.value.length).fill(null);index.value=0;phase.value='quiz';focusPanel();}
function choose(value){answers.value[index.value]=value;}
function back(){if(index.value>0){index.value--;focusPanel();}}
function next(){if(!Number.isInteger(answers.value[index.value]))return;if(index.value<questions.value.length-1){index.value++;focusPanel();}else if(answeredCount.value===questions.value.length){phase.value='results';focusPanel();}}
function reset(){phase.value='setup';index.value=0;answers.value=[];focusPanel();}
</script>
<template>
  <div class="min-h-screen bg-white">
    <Navbar />
    <main>
      <section class="bg-[#faf8f3] px-4 py-12 text-center sm:px-6 sm:py-16">
        <div class="mx-auto max-w-4xl">
          <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#8f691c]">Vinayak Academy · Free practice</p>
          <h1 class="font-display mt-3 text-4xl font-bold leading-tight text-[#153965] sm:text-5xl">Free 5-minute learning assessment</h1>
          <p class="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">Maths and Science for Classes 6–8. Try five concept questions, see your answers explained and discover what to practise next.</p>
          <ul class="mx-auto mt-5 flex flex-wrap justify-center gap-2 text-xs font-semibold text-[#153965] sm:text-sm"><li class="rounded-full border border-slate-200 bg-white px-3 py-1.5">5 questions</li><li class="rounded-full border border-slate-200 bg-white px-3 py-1.5">Instant feedback</li><li class="rounded-full border border-slate-200 bg-white px-3 py-1.5">No registration</li></ul>
        </div>
      </section>
      <section class="bg-[#f5f8fc] px-4 py-8 sm:px-6 sm:py-12">
        <div class="mx-auto max-w-3xl">
          <div v-if="phase==='setup'" ref="panel" tabindex="-1" class="scroll-mt-24 rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-lg shadow-[#153965]/5 outline-none sm:p-8">
            <h2 class="font-display text-2xl font-bold text-[#153965] sm:text-3xl">Choose your learning level</h2>
            <p class="mt-2 text-sm text-slate-600">Select the class and subject you want to practise.</p>
            <fieldset class="mt-6">
              <legend class="text-sm font-bold text-slate-700">Class</legend>
              <div class="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
                <label v-for="g in assessmentGrades" :key="g" :class="['relative cursor-pointer rounded-xl border px-3 py-4 text-center font-bold transition',grade===g?'border-[#153965] bg-[#153965] text-white':'border-slate-300 text-[#153965] hover:border-primary']">
                  <input v-model="grade" :value="g" type="radio" name="assessment-grade" class="sr-only peer"><span>Class {{g}}</span><span class="pointer-events-none absolute inset-0 rounded-xl peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2"></span>
                </label>
              </div>
            </fieldset>
            <fieldset class="mt-6">
              <legend class="text-sm font-bold text-slate-700">Subject</legend>
              <div class="mt-3 grid grid-cols-2 gap-3">
                <label v-for="s in assessmentSubjects" :key="s.slug" :class="['relative cursor-pointer rounded-xl border p-4 font-bold transition',subject===s.slug?'border-[#153965] bg-[#eff6ff] text-[#153965]':'border-slate-300 text-slate-700 hover:border-primary']">
                  <input v-model="subject" :value="s.slug" type="radio" name="assessment-subject" class="sr-only peer"><span>{{s.name}}</span><span class="pointer-events-none absolute inset-0 rounded-xl peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2"></span>
                </label>
              </div>
            </fieldset>
            <button type="button" @click="start" class="mt-7 min-h-12 w-full rounded-xl bg-[#153965] px-5 py-3.5 text-center font-bold text-white transition hover:bg-[#0c2a4b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">Start Class {{grade}} {{subjectName}} assessment →</button>
            <p class="mt-4 text-xs leading-relaxed text-slate-600">This is a quick concept practice check, not a formal exam or complete assessment of your child's abilities. There is no timer. Answers and scores stay on this page and are not submitted to Vinayak Academy.</p>
          </div>
          <div v-else-if="phase==='quiz'" ref="panel" tabindex="-1" class="scroll-mt-24 rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-lg shadow-[#153965]/5 outline-none sm:p-8">
            <div class="flex items-center justify-between gap-2 text-sm font-semibold text-[#153965]">
              <span>Class {{grade}} · {{subjectName}}</span><span aria-live="polite">Question {{index+1}} of {{questions.length}}</span>
            </div>
            <div class="mt-3 h-2 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-label="Questions answered" :aria-valuenow="answeredCount" :aria-valuemax="questions.length" aria-valuemin="0"><div class="h-full rounded-full bg-[#be8c2b] transition-all" :style="{width:(answeredCount/questions.length*100)+'%'}"></div></div>
            <p class="mt-2 text-xs text-slate-600">{{answeredCount}} of {{questions.length}} answered</p>
            <fieldset :key="index" class="mt-6">
              <legend class="font-display text-2xl font-bold leading-snug text-[#153965] sm:text-3xl">{{current.prompt}}</legend>
              <div class="mt-5 grid gap-3">
                <label v-for="(option,j) in current.options" :key="j" :class="['relative flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-base font-semibold transition',answers[index]===j?'border-[#153965] bg-[#eef5ff] text-[#153965]':'border-slate-300 bg-white text-slate-700 hover:border-primary']">
                  <input :name="'question-'+index" type="radio" :value="j" :checked="answers[index]===j" @change="choose(j)" class="h-5 w-5 shrink-0 accent-[#153965]">
                  <span>{{option}}</span>
                </label>
              </div>
            </fieldset>
            <div class="mt-7 flex items-center justify-between gap-3">
              <button type="button" :disabled="index===0" @click="back" class="min-h-12 rounded-xl border border-slate-300 px-4 py-3 font-bold text-[#153965] disabled:opacity-40">← Back</button>
              <button type="button" :disabled="!Number.isInteger(answers[index])" @click="next" class="min-h-12 rounded-xl bg-[#153965] px-5 py-3 font-bold text-white disabled:bg-slate-300 disabled:text-slate-600">{{index===questions.length-1?'See my results':'Next question →'}}</button>
            </div>
            <button type="button" @click="reset" class="mt-5 text-sm font-semibold text-slate-600 underline underline-offset-4">Start over</button>
          </div>
          <div v-else ref="panel" tabindex="-1" class="scroll-mt-24 outline-none">
            <section class="overflow-hidden rounded-[1.5rem] bg-[#153965] p-6 text-white shadow-lg sm:p-8">
              <p class="text-xs font-bold uppercase tracking-[0.16em] text-[#f0c96f]">Your result · Class {{grade}} {{subjectName}}</p>
              <h2 class="font-display mt-3 text-3xl font-bold sm:text-4xl">Great job finishing the practice!</h2>
              <div class="mt-5 flex flex-wrap items-end gap-4"><p class="font-display text-6xl font-bold leading-none text-[#f0c96f]">{{result.score}}<span class="text-3xl text-white"> / {{result.total}}</span></p><p class="pb-1 text-sm font-semibold text-blue-100">questions correct</p></div>
              <div class="mt-5 grid grid-cols-5 gap-2" aria-label="Visual score"><span v-for="n in result.total" :key="n" :class="['h-2 rounded-full',n<=result.score?'bg-[#f0c96f]':'bg-white/25']"></span></div>
              <p class="mt-4 text-sm leading-relaxed text-blue-100">This score reflects only these five questions. Every missed answer is a chance to learn; it doesn't measure overall ability.</p>
            </section>
            <section class="mt-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <h2 class="font-display text-2xl font-bold text-[#153965]">Your suggested practice plan</h2>
              <div v-if="result.strengths.length" class="mt-4 rounded-xl bg-emerald-50 p-4"><p class="font-bold text-emerald-900">Topics you answered correctly</p><p class="mt-2 text-sm leading-relaxed text-emerald-800">{{result.strengths.join(' · ')}}</p></div>
              <div v-if="result.focus.length" class="mt-4">
                <p class="font-bold text-[#153965]">Try revising these topics next</p>
                <ol class="mt-3 space-y-3">
                  <li v-for="(focus,i) in result.focus" :key="focus.topic" class="flex gap-3 rounded-xl border border-slate-200 p-4"><span class="font-bold text-[#8f691c]">{{i+1}}.</span><div><p class="font-bold text-slate-800">{{focus.topic}}</p><p class="mt-1 text-sm leading-relaxed text-slate-600">{{focus.practice}}</p></div></li>
                </ol>
              </div>
              <p v-else class="mt-4 text-sm leading-relaxed text-slate-700">You answered every question correctly. Keep practising with new problems and explain why each answer works.</p>
            </section>
            <section class="mt-5 rounded-2xl border border-[#d1a74d]/35 bg-[#faf8f3] p-5 sm:p-7">
              <p class="text-xs font-bold uppercase tracking-wide text-[#8f691c]">Want extra help?</p>
              <h2 class="font-display mt-2 text-2xl font-bold text-[#153965]">Meet Ruchi ma'am in a free demo.</h2>
              <p class="mt-3 text-sm leading-relaxed text-slate-700">Bring a topic you want to revise. Discuss one-to-one tuition for Class {{grade}} {{subjectName}}. Your quiz answers or score are not shared automatically.</p>
              <RouterLink :to="demoLink" class="mt-5 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#153965] px-5 py-3 font-bold text-white">Book my free demo →</RouterLink>
            </section>
            <section class="mt-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <h2 class="font-display text-2xl font-bold text-[#153965]">Review every answer</h2>
              <ol class="mt-5 space-y-4">
                <li v-for="(item,i) in result.reviewed" :key="item.topic" class="rounded-xl border border-slate-200 p-4">
                  <p class="text-xs font-bold uppercase tracking-wide" :class="item.isCorrect?'text-emerald-700':'text-[#8f691c]'">{{item.isCorrect?'✓ Correct':'↻ Practise'}} · Question {{i+1}}</p>
                  <p class="mt-2 font-bold text-slate-800">{{item.prompt}}</p>
                  <p class="mt-2 text-sm text-slate-700">Your answer: {{item.options[item.selected]}}</p>
                  <p class="mt-1 text-sm font-bold text-emerald-800">Correct answer: {{item.options[item.correct]}}</p>
                  <p class="mt-2 text-sm leading-relaxed text-slate-600">{{item.explanation}}</p>
                </li>
              </ol>
              <button type="button" @click="reset" class="mt-6 min-h-12 rounded-xl border border-[#153965] px-5 py-3 font-bold text-[#153965] hover:bg-slate-100">Try another assessment</button>
            </section>
          </div>
        </div>
      </section>
      <section class="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <h2 class="font-display text-2xl font-bold text-[#153965]">What this free assessment covers</h2>
        <p class="mt-3 leading-relaxed text-slate-700">Choose Class 6, 7 or 8 and Maths or Science. Maths questions cover examples such as fractions, equations, percentages and measurement. Science questions cover materials, living things, heat, force, friction and electricity. Topics are representative and may differ from your school's current syllabus.</p>
        <div class="mt-5 flex flex-wrap gap-3"><RouterLink to="/online-maths-tuition" class="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-primary hover:underline">Online Maths tuition</RouterLink><RouterLink to="/online-science-tuition" class="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-primary hover:underline">Online Science tuition</RouterLink><RouterLink to="/lcm-hcf-word-problems" class="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-primary hover:underline">Free LCM/HCF guide</RouterLink></div>
      </section>
    </main>
    <Footer />
    <FloatingWhatsApp />
  </div>
</template>
