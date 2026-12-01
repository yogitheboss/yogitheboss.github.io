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
      'Building The Golf Mill: customer booking app, admin panel and API for an indoor golf venue',
      'Shipped memberships, food orders, QR check-in, GST invoicing and a WhatsApp inbox for staff',
      'Building ThanQ, a tipping platform for service workers, and its points system that rewards them',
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

// src = small card thumbnail; full = original, fetched only when zoomed.
export type Shot = { src: string; full?: string; alt: string }

type Project = {
  title: string
  tag: string
  description: string
  href: string
  video?: string
  shots?: Shot[]
  youtube?: string
}

export const projects: Project[] = [
  {
    title: 'The Golf Mill',
    tag: 'Product · Next.js + Express + MongoDB',
    description: 'Indoor golf booking: customer app and an admin panel for memberships, food orders, QR check-in and invoices.',
    href: 'https://thegolfmill.in/',
    shots: [
      {
        src: '/images/golfmill-landing.jpg',
        full: '/images/golfmill-landing-full.jpg',
        alt: 'The Golf Mill landing page',
      },
      {
        src: '/images/golfmill-app.jpg',
        full: '/images/golfmill-app.png',
        alt: 'The Golf Mill booking app: customer home',
      },
      {
        src: '/images/golfmill-admin.jpg',
        full: '/images/golfmill-admin.png',
        alt: 'The Golf Mill admin panel: booking management',
      },
    ],
  },
  {
    title: 'ThanQ',
    tag: 'Product · Frontend + API',
    description: 'Tipping and rewards platform for service workers.',
    href: 'https://thanq.page/',
    shots: [{ src: '/images/thanq.jpg', alt: 'ThanQ' }],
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

// Hardcoded for now. When StudyNest is wired up, have its API return this same shape
// and swap this array for a fetch in src/shelf.tsx.
export type ShelfItem = {
  title: string
  by: string
  kind: 'Book' | 'Movie' | 'Tech article' | 'Article' | 'Paper'
  status: 'now' | 'next' | 'done'
  href?: string
  note?: string
  image?: string
}

export const shelf: ShelfItem[] = [
  {
    title: 'Lubber Pandhu',
    by: 'Tamizharasan Pachamuthu',
    kind: 'Movie',
    status: 'done',
    image: '/images/lubber-pandhu.jpg',
  },
  { title: 'Weapons', by: 'Zach Cregger', kind: 'Movie', status: 'done' },
  { title: 'Palthu Janwar', by: 'Sangeeth P. Rajan', kind: 'Movie', status: 'done' },
  { title: 'Manjummel Boys', by: 'Chidambaram', kind: 'Movie', status: 'done' },
  { title: 'The Storyteller', by: 'Ananth Mahadevan', kind: 'Movie', status: 'done' },
  { title: 'Ratatouille', by: 'Brad Bird', kind: 'Movie', status: 'done' },
  { title: 'Thunderbolts*', by: 'Jake Schreier', kind: 'Movie', status: 'done' },
  {
    title: 'MeMo: Memory as a Model',
    by: 'Quek et al.',
    kind: 'Paper',
    status: 'done',
    href: 'https://arxiv.org/abs/2605.15156',
  },
]

export const chapters = [
  { id: 'story', label: 'Story' },
  { id: 'journey', label: 'Journey' },
  { id: 'work', label: 'Work' },
  { id: 'toolbox', label: 'Toolbox' },
  { id: 'contact', label: 'Contact' },
]
