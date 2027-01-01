import { subjects } from './pages.js';
export const grades = [5, 6, 7, 8, 9, 10];
export const subjectOptions = grade => subjects.filter(s => Number(grade) >= Number(s.grades.split('–')[0]) && Number(grade) <= Number(s.grades.split('–')[1]));
export function buildDemoLink(grade, slug) {
  const subject = subjectOptions(grade).find(s=>s.slug===slug);
  if (!grades.includes(Number(grade)) || !subject) return null;
  const message = 'Hello Vinayak Academy! I would like to enquire about a free one-to-one online tuition demo for Class ' + grade + ' (' + subject.name + '). Please share available timings and fees.';
  return 'https://wa.me/917000679090?text=' + encodeURIComponent(message);
}
