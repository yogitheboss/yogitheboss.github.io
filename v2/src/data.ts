export const profile = {
  name: 'Yograj Rajput',
  role: 'Full-stack engineer, frontend at heart',
  location: 'India',
  about:
    "I'm a software engineer who works across the MERN stack and AI, but my favourite part is the last mile: the interface. I care about the details that make an app feel fast, calm and obvious to use. Currently building at Nyusta Labs.",
  resume: '/resume.pdf',
  social: [
    { label: 'GitHub', href: 'https://www.github.com/yogitheboss' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yograj-rajput-205316229/' },
    { label: 'Twitter', href: 'https://twitter.com/Yograj_Rajput__' },
  ],
}

export const experience = [
  {
    role: 'SDE 1',
    company: 'Nyusta Labs',
    href: 'https://thanq.page/',
    date: 'Present',
    points: [
      'Building ThanQ, a tipping platform for service workers',
      'Implementing the ThanQ points system that rewards workers',
      'Shipping scalable features across the tipping ecosystem',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'User Evaluation',
    href: 'https://userevaluation.com/',
    date: 'May 2023 — Aug 2025',
    points: [
      'Built a responsive UI that improved engagement by 30%',
      'Developed a live meeting notetaker over socket connections',
      'Integrated video clips and sentiment analysis',
      'Worked on Overbrilliant (AI chat), FireMail (agentic mail) and FitnessMate (food-image macro tracking)',
    ],
  },
  {
    role: 'President',
    company: 'Code For Community, GEC Raipur',
    href: 'https://codeforcommunity.in/',
    date: 'Jul 2024 — Present',
    points: [
      "Coordinated ISRO's Space Day event for 300+ attendees",
      'Ran web development seminars and hackathons',
      'Connected 30+ alumni with current students',
    ],
  },
]

type Project = {
  title: string
  tag: string
  description: string
  href: string
  video?: string
  image?: string
  youtube?: string
}

export const projects: Project[] = [
  {
    title: 'ThanQ',
    tag: 'Product · Frontend + API',
    description: 'Tipping and rewards platform for service workers.',
    href: 'https://thanq.page/',
    image: '/images/thanq.jpg',
  },
  {
    title: 'Code For Community',
    tag: 'Next.js · Tailwind',
    description: 'Community website serving 100+ members.',
    href: 'https://codeforcommunity.in/',
  },
  {
    title: 'Learning Dashboard',
    tag: 'MERN',
    description: 'Course creation and progress tracking for learners.',
    href: 'https://www.youtube.com/watch?v=omWB9r672g0',
    youtube: 'omWB9r672g0',
  },
  {
    title: 'OrgIt',
    tag: 'Node.js CLI',
    description: 'Cuts file-arranging time by 95%.',
    href: 'https://github.com/yogitheboss/organise',
  },
]

export const skills = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Redux', 'Tailwind'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'MySQL'] },
  { group: 'Tools', items: ['Git', 'Docker', 'Linux', 'LaTeX'] },
]

export const chapters = [
  { id: 'story', label: 'Story' },
  { id: 'journey', label: 'Journey' },
  { id: 'work', label: 'Work' },
  { id: 'toolbox', label: 'Toolbox' },
  { id: 'contact', label: 'Contact' },
]
