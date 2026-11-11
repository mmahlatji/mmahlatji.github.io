export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  points: string[];
}

export const experience: ExperienceItem[] = [
  {
    period: 'Feb 2025 — Present',
    role: 'Computer Science Tutor',
    company: 'University of Cape Town',
    points: [
      'Facilitated weekly practical sessions for CSC1015S (Python), CSC1016S (Java OOP), and CSC2001F (Unix, Data Structures & Algorithms, Databases).',
      'Evaluated assignments and invigilated tests, upholding academic integrity and student comprehension.',
      'Assisted students with coursework and assignments, explaining complex concepts in simpler, more understandable ways.',
    ],
  },
  {
    period: 'Dec 2024 — Jul 2025',
    role: 'Intern Software Developer (Vacation Work)',
    company: 'Reslocate',
    points: [
      'Developed and implemented solutions for tracking user analytics in a mobile application, enabling deeper insights, enhancing product development, and improving user engagement.',
      'Implemented a local Retrieval Augmented Generation system for retrieving educational material, orchestrating vector database queries and local LLM inference via LangChain.',
      'Developed and maintained front-end components, ensuring seamless integration between the user interface and backend services.',
    ],
  },
];

export const education: ExperienceItem[] = [
  {
    period: 'Jan 2024 — Present',
    role: 'BSc Computer Science & Applied Statistics',
    company: 'University of Cape Town',
    points: ['Placed on the Dean\u2019s Merit List in 2024 and 2025.'],
  },
];

export const details = [
  { label: 'Location', value: 'Cape Town, SA' },
  { label: 'Currently', value: 'CS Tutor, UCT' },
  { label: 'Studying', value: 'CS & Applied Statistics' },
  { label: 'Previously', value: 'Intern, Reslocate' },
];

export const skills = [
  { category: 'languages', items: ['Python', 'Java', 'SQL', 'TypeScript'] },
  {
    category: 'frameworks',
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'PyTorch', 'React'],
  },
  { category: 'developerTools', items: ['Linux', 'Git'] },
  {
    category: 'softSkills',
    items: ['Communication', 'Teamwork', 'Problem-Solving', 'Critical Thinking', 'Adaptability'],
  },
];
