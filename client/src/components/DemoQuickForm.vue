<script setup>
import { computed, ref, watch } from 'vue';
import { grades, subjectOptions, buildDemoLink } from '../seo/demo';

const props = defineProps({
  prefix: { type: String, default: 'demo' },
  initialGrade: { type: [String, Number], default: '' },
  initialSubject: { type: String, default: '' },
});
const grade = ref(grades.includes(Number(props.initialGrade)) ? String(props.initialGrade) : '');
const subject = ref(props.initialSubject);
const availableSubjects = computed(()=>grade.value ? subjectOptions(grade.value) : []);
const whatsapp = computed(()=>buildDemoLink(grade.value,subject.value));
watch(grade,()=>{ if (!availableSubjects.value.some(s=>s.slug===subject.value)) subject.value=''; });
if(grade.value && !availableSubjects.value.some(s=>s.slug===subject.value)) subject.value='';
</script>

<template>
  <div class="rounded-2xl border border-[#dce5ef] bg-white p-5 shadow-lg shadow-[#1e3b61]/5 sm:p-7">
    <p class="text-sm font-bold text-[#174069]">Choose your child's learning needs</p>
    <div class="mt-4 grid gap-4 sm:grid-cols-2">
      <div>
        <label :for="prefix+'-grade'" class="mb-1.5 block text-sm font-semibold text-slate-700">Class</label>
        <select :id="prefix+'-grade'" v-model="grade" class="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base text-slate-800 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25">
          <option value="" disabled>Select class</option>
          <option v-for="g in grades" :key="g" :value="String(g)">Class {{ g }}</option>
        </select>
      </div>
      <div>
        <label :for="prefix+'-subject'" class="mb-1.5 block text-sm font-semibold text-slate-700">Subject</label>
        <select :id="prefix+'-subject'" v-model="subject" :disabled="!grade" class="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base text-slate-800 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 disabled:bg-slate-100">
          <option value="" disabled>Select subject</option>
          <option v-for="s in availableSubjects" :key="s.slug" :value="s.slug">{{ s.name }}</option>
        </select>
      </div>
    </div>
    <a v-if="whatsapp" :href="whatsapp" target="_blank" rel="noopener noreferrer" class="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#126b43] px-4 py-3.5 text-center font-bold text-white transition hover:bg-[#0d5333]">Enquire on WhatsApp <span aria-hidden="true">↗</span></a>
    <button v-else type="button" disabled class="mt-5 min-h-12 w-full rounded-xl bg-slate-200 px-4 py-3.5 text-center font-bold text-slate-600">Enquire on WhatsApp</button>
    <p class="mt-3 text-xs leading-relaxed text-slate-600">Choose your class and subject to open a prefilled message. You review and send it yourself; no student name, email or phone number is required here. Demo time is confirmed by the tutor.</p>
  </div>
</template>
