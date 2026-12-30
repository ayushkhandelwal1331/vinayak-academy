export const SITE_URL = 'https://vinayakacademy.in';
export const BRAND = 'Vinayak Academy';

export const subjects = [
  {
    slug: 'maths', name: 'Mathematics', grades: '6–10', icon: '🔢',
    short: 'Build logical thinking and problem-solving skills.',
    title: 'Online Maths Tuition for Classes 6–10',
    description: 'Personalised one-to-one online maths tuition for Classes 6–10. Understand concepts, practise questions and book a free demo with Vinayak Academy.',
    intro: 'A maths question is much easier when you understand why each step works. Work through problems at your own pace, ask questions and practise the topics you find difficult.',
    topics: ['Fractions, decimals, percentages and ratios', 'Algebra, equations and word problems', 'Geometry, mensuration and measurement', 'Data handling and exam-style problem solving'],
    approach: 'Bring a question from school or a recent test. The tutor can identify where you got stuck, explain the method, and help you attempt a similar problem independently.',
  },
  {
    slug: 'science', name: 'Science', grades: '6–10', icon: '🔬',
    short: 'Connect science concepts to everyday examples.',
    title: 'Online Science Tuition for Classes 6–10',
    description: 'One-to-one online science tuition for Classes 6–10, with concept explanations, diagram practice and revision support. Book a free demo.',
    intro: 'Science becomes more meaningful when you connect textbook ideas to things you see around you. Discuss unfamiliar ideas, practise explaining them and work through school questions.',
    topics: ['Living organisms and the human body', 'Matter, materials and chemical changes', 'Motion, force, light and electricity', 'Diagrams, definitions and reasoning questions'],
    approach: 'Share the chapter you are studying. Start with the underlying concept, then use examples, diagrams and short questions to check your understanding.',
  },
  {
    slug: 'english', name: 'English', grades: '5–10', icon: '📖',
    short: 'Strengthen grammar, comprehension and writing.',
    title: 'Online English Tuition for Classes 5–10',
    description: 'Personalised online English tuition for Classes 5–10. Get help with grammar, reading comprehension and writing. Try a free demo class.',
    intro: 'Improve your confidence reading school texts and expressing ideas clearly. Lessons can focus on the grammar rules, passages or writing tasks you find challenging.',
    topics: ['Grammar, sentence structure and vocabulary', 'Reading comprehension and inference', 'Paragraphs, letters and other school writing tasks', 'Literature discussion and answer writing'],
    approach: 'Bring an English assignment or passage. Work through the meaning, discuss how to structure answers, and practise explaining your ideas in your own words.',
  },
  {
    slug: 'hindi', name: 'Hindi', grades: '5–10', icon: '🗣️',
    short: 'Build language fluency and literature understanding.',
    title: 'Online Hindi Tuition for Classes 5–10',
    description: 'One-to-one online Hindi tuition for Classes 5–10. Practise reading, grammar, writing and literature with Vinayak Academy. Book a free demo.',
    intro: 'Get support with understanding Hindi lessons and writing clear answers. Take time to read, discuss meanings and practise the language at a comfortable pace.',
    topics: ['Hindi grammar and vocabulary', 'Reading and understanding prose and poetry', 'Writing paragraphs, letters and answers', 'Revision of school chapters and difficult words'],
    approach: 'Choose a chapter or grammar topic you need help with. Discuss the meaning of difficult words, then practise answering questions without memorising every sentence.',
  },
  {
    slug: 'social-studies', name: 'Social Studies (SST)', grades: '5–10', icon: '🌍',
    short: 'Make history, geography and civics easier to understand.',
    title: 'Online Social Studies (SST) Tuition for Classes 5–10',
    description: 'Online SST tuition for Classes 5–10. Learn history, geography and civics through clear explanations and guided revision. Book a free demo.',
    intro: 'Social studies is not just a list of dates and definitions. Learn how events, places and communities connect, and practise explaining the ideas in your own words.',
    topics: ['History, timelines and cause-and-effect questions', 'Geography, maps and natural resources', 'Civics, government and citizenship', 'Structured answers and chapter revision'],
    approach: 'Bring your current textbook chapter. Break it into key ideas, use maps or timelines where helpful, then practise answering questions with supporting details.',
  },
];

export const subjectPath = (subject) => `/online-${subject.slug}-tuition`;

const basePages = {
  '/': { title: 'Online Tuition for Classes 5–10 | Vinayak Academy', description: 'Personalised one-to-one online tuition in Maths, Science, English, Hindi and SST for school students across India. Book a free demo with Vinayak Academy.' },
  '/book-demo': { title: 'Book a Free Online Tuition Demo | Vinayak Academy', description: 'Request a free online tuition demo with Ruchi Khandelwal. Tell us your class, subject and learning needs.' },
  '/contact': { title: 'Contact Vinayak Academy | Online Tuition Enquiries', description: 'Contact Vinayak Academy about online classes, subjects, fees and timings. Reach out by phone, WhatsApp or enquiry form.' },
  '/faq': { title: 'Online Tuition FAQs | Vinayak Academy', description: 'Find answers about Vinayak Academy’s online tuition, free demo classes, class scheduling, fees and learning support.' },
};

export const pages = {
  ...basePages,
  ...Object.fromEntries(subjects.map(subject => [subjectPath(subject), {
    title: `${subject.title} | Vinayak Academy`,
    description: subject.description,
  }])),
};

export function pageSeo(path) {
  const normalized = path.replace(/\/$/, '') || '/';
  return pages[normalized] ? { ...pages[normalized], url: SITE_URL + normalized } : null;
}

export const organization = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  '@id': SITE_URL + '/#academy',
  name: BRAND,
  url: SITE_URL + '/',
  description: basePages['/'].description,
};
