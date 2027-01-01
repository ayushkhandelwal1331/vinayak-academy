import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router';
import Home from '../views/Home.vue';
import BookDemo from '../views/BookDemo.vue';
import ContactUs from '../views/ContactUs.vue';
import FAQView from '../views/FAQView.vue';

import SubjectView from '../views/SubjectView.vue';
import LcmHcfGuide from '../views/LcmHcfGuide.vue';
import LearningAssessment from '../views/LearningAssessment.vue';
import { subjects, subjectPath } from '../seo/pages';

export function makeRouter() {
  return createRouter({
  history: import.meta.env.SSR
    ? createMemoryHistory(import.meta.env.BASE_URL)
    : createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, _from, savedPosition) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 72 };
    }
    if (savedPosition) return savedPosition;
    return { top: 0 };
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/book-demo',
      name: 'book-demo',
      component: BookDemo,
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactUs,
    },
    {
      path: '/faq',
      name: 'faq',
      component: FAQView,
    },
    {
      path: '/lcm-hcf-word-problems',
      name: 'lcm-hcf-guide',
      component: LcmHcfGuide,
    },
    {
      path: '/free-learning-assessment',
      name: 'free-learning-assessment',
      component: LearningAssessment,
    },
    ...subjects.map(subject => ({
      path: subjectPath(subject),
      name: `subject-${subject.slug}`,
      component: SubjectView,
      props: { subject },
    })),
    {
      path: '/free-demo',
      redirect: { name: 'book-demo' },
    },
  ],
  });
}
