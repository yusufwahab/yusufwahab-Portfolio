// Verified facts only.
import heroPhoto from '../assets/profile/hero.webp'
import yabvilLogo from '../assets/logos/yabvil.webp'

export const profile = {
  name: 'Abdulwahab Yusuf',
  role: 'AI Software Engineer',
  location: 'Lagos, Nigeria',
  since: '2022',
  wins: 8,
  email: 'yabvil25@gmail.com',
  github: 'https://github.com/yusufwahab',
  linkedin: 'https://www.linkedin.com/in/abdulwahab-yusuf-285703265',
  twitter: 'https://x.com/abdulwahab2504',
  whatsapp: 'https://wa.me/message/2LCRAVINZ3PNI1',
  resumeUrl: '/Abdulwahab_Yusuf_CV.pdf',
  photo: { src: heroPhoto, width: 800, height: 1000, alt: 'Abdulwahab Yusuf' },
}

export const experience = [
  {
    when: '2025 – Present',
    org: 'Yabvil',
    role: 'Founder and Technical Lead',
    kind: 'Full-time',
    logo: { src: yabvilLogo, width: 512, height: 512, alt: 'Yabvil logo' },
    points: [
      'Led the technical vision, architecture and operational strategy for a scalable, adaptive learning platform.',
      'Coordinated volunteer developers and contributors while keeping code quality high.',
      'Built ResultCrest, a multi-school results and report-card platform used by schools, and ClueQuest, a quiz and CBT platform, alongside Classence, an adaptive exam-prep platform.',
    ],
  },
  {
    when: '2026',
    org: 'GafGas',
    role: 'Mobile App Developer',
    kind: 'Contract',
    points: ['Built and deployed three React Native apps for an LPG delivery platform, integrating Flutterwave payments and backend APIs.'],
  },
  {
    when: '2025 – 2026',
    org: 'Avzdax',
    role: 'Software Developer',
    kind: 'Part-time',
    points: [
      'Built responsive web apps with React and Node.js and optimised database queries.',
      'Traced and fixed a live-video freeze on a Raspberry Pi camera device running AI models, and documented the setup.',
    ],
  },
  {
    when: '2025 – Present',
    org: 'The Mastermind Network',
    role: 'Technical Lead',
    kind: 'Community',
    points: [
      'Led development of the community’s mobile and web apps using React Native and Expo.',
      'Built a centralized API so students can share and find tech opportunities without delays.',
      'Created starter templates and setup tools so teams can launch prototype apps rapidly for hackathons.',
    ],
  },
  {
    when: '2024 – 2025',
    org: 'Freelance',
    role: 'Frontend Developer',
    kind: 'Contract',
    points: ['Developed interactive UIs with React and Tailwind CSS, with Redux for state management.'],
  },
  {
    when: '2023 – 2024',
    org: 'Real Awesome',
    role: 'Frontend Tutor',
    kind: 'Part-time',
    points: ['Tutored students in HTML, CSS, JavaScript and frontend fundamentals.'],
  },
]
