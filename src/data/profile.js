// Carried over verbatim in substance from the existing site's copy —
// restyled, not rewritten with invented facts. See BUILD_SPEC.md §4.4, §7.

import { liveProjectCount } from './projects'
import portrait from '../assets/profile/portrait.jpg'
import hackathonImg from '../assets/achievements/hackathon-win.jpg'
import beMintImg from '../assets/achievements/be-mint.jpeg'
import ecxImg from '../assets/achievements/ecx.jpg'
import allonPitchImg from '../assets/achievements/allon-hackathon-pitch.jpg'
import allonPrizeImg from '../assets/achievements/allon-hackathon-prize.jpg'
import msftWinnerImg from '../assets/achievements/microsoft-ai-skills-winner.jpg'
import msftStageImg from '../assets/achievements/microsoft-ai-skills-stage.jpg'
import ecocyclersImg from '../assets/achievements/ecocyclers-bemint-hackathon.jpg'
import bemintTeamImg from '../assets/achievements/bemint-hackathon-team.jpg'
import aiStartupImg from '../assets/achievements/ai-startup-challenge-2026-forte-cheque.webp'
import nextHorizonImg from '../assets/achievements/next-horizon-2026-certificate.webp'
import thrive1Img from '../assets/achievements/thrive-in-tech-6-veltrix-1.webp'
import thrive2Img from '../assets/achievements/thrive-in-tech-6-veltrix-2.webp'
import thriveStageImg from '../assets/achievements/thrive-in-tech-6-veltrix-stage.webp'
import pidecChequeImg from '../assets/achievements/pidec-2nd-runner-up-cheque.webp'
import pidecStageImg from '../assets/achievements/pidec-stage.webp'
import accessPitchImg from '../assets/achievements/access-youth-tech-forge-pitch.webp'
import accessTeamImg from '../assets/achievements/access-youth-tech-forge-team.webp'
import yabvilLogo from '../assets/logos/yabvil.webp'

export const profile = {
  name: 'Abdulwahab Yusuf',
  fullName: 'Abdulwahab Boluwatife Yusuf',
  role: 'AI Software Engineer',
  location: 'Lagos, Nigeria',
  siteUrl: 'https://abdulwahab.yabvil.com',
  availability: 'Available for work',
  email: 'yabvil25@gmail.com',
  github: 'https://github.com/yusufwahab',
  linkedin: 'https://www.linkedin.com/in/abdulwahab-yusuf-285703265',
  twitter: 'https://x.com/abdulwahab2504',
  whatsapp: 'https://wa.me/message/2LCRAVINZ3PNI1',
  // Stable filename served from public/ (not a hashed asset).
  resumeUrl: '/Abdulwahab_Yusuf_CV.pdf',
  portrait,
}

export const heroCopy = {
  eyebrow: 'AI Software Engineer',
  subline: 'Full-Stack · Web · Mobile · Applied AI',
  headline: 'I build software that has to hold up in the real world.',
  sub: "I'm an AI Software Engineer who turns complex ideas into production-ready products. From architecting full-stack systems and building scalable backends to developing intuitive interfaces, mobile applications, and integrating AI models, I work across the entire engineering stack to bring products to life. Nine-time hackathon winner and founder of Classence.",
}

// About intro, next to the photo.
export const bio = [
  "I'm an AI Software Engineer who turns complex ideas into production-ready products. From architecting full-stack systems and building scalable backends to developing intuitive interfaces, mobile applications, and integrating AI models, I work across the entire engineering stack to bring products to life.",
  "A nine-time hackathon winner and founder of Classence, I've built and shipped products across many industries, including fintech, education, health, agriculture, telecoms and real estate, taking ideas from initial architecture to working, real-world solutions.",
  "I'm currently studying Metallurgical & Materials Engineering at the University of Lagos. I crossed disciplines by choice, and I bring an engineer's rigour to every line of code I write.",
]

export const bioClosing = "Always open to new opportunities, collaborations, or just a good conversation about tech."

export const experience = [
  {
    date: '2025 – Present',
    company: 'Yabvil',
    logo: { src: yabvilLogo, width: 512, height: 512, alt: 'Yabvil logo' },
    focus: 'Education technology',
    about: 'Yabvil builds digital products for education: Classence, ResultCrest and ClueQuest.',
    badge: 'Full-time',
    title: 'Founder & Technical Lead',
    bullets: [
      'Spearheaded the technical vision, architectural design, and operational strategy from inception to build a scalable, adaptive learning platform',
      'Engineered core platform capabilities and system frameworks, prioritizing performance, clean code structures, and seamless user experiences',
      'Coordinated and led volunteer developers and contributors, aligning tasks and maintaining code quality to drive collaborative product development',
      'Orchestrated community outreach initiatives to gather critical user feedback, ensuring platform features directly addressed the needs of educators and students',
      'Built ResultCrest, a multi-school results and report-card platform used by schools, and ClueQuest, a quiz and CBT platform.',
    ],
  },
  {
    date: '2026',
    company: 'GafGas',
    focus: '',
    about: '',
    badge: 'Contract',
    title: 'Mobile App Developer',
    bullets: [
      'Built and deployed three React Native apps for an LPG delivery platform, integrating Flutterwave payments and backend APIs.',
    ],
  },
  // TODO(owner): Raoatech was removed from the résumé; decide whether it stays here.
  {
    date: '2025 – Present',
    company: 'RAOATECH',
    focus: 'Software & App Development',
    about: 'Providing cutting-edge desktop and mobile applications to help organisations become top players in their industries.',
    badge: 'Part-time',
    title: 'Software Engineer',
    bullets: [
      'Developed a cross-platform mobile application using React Native and Expo, delivering a responsive and consistent experience across iOS and Android',
      'Designed and implemented backend services, including APIs and database management, to power core application functionality',
      'Built and integrated scalable endpoints, ensuring seamless communication between the mobile app and server',
      'Leveraged Expo tools for efficient development and deployment, while maintaining clean, optimized, and well-structured code through collaboration and code reviews',
    ],
  },
  {
    date: '2025 – 2026',
    company: 'AVZDAX',
    focus: 'Peace-Tech & Security',
    about: 'A peace-tech security company building technology-driven solutions for safety and conflict prevention.',
    badge: 'Part-time',
    title: 'Software Developer',
    bullets: [
      'Designed and implemented responsive web applications using React and Node.js',
      'Optimised database queries and improved overall application performance',
      'Integrated third-party APIs for endpoint connection and user authentication',
      'Conducted code reviews with a small dev team to ensure best practices',
      'Traced and fixed a live-video freeze on a Raspberry Pi camera device running AI models, and documented the setup for the team.',
    ],
  },
  {
    date: '2025 – Present',
    company: 'THE MASTERMIND NETWORK',
    focus: 'Technical Leadership & Community Architecture',
    about: 'Building a digital platform and development framework to help ambitious students connect, collaborate, and build software together.',
    badge: '',
    title: 'Technical Lead',
    bullets: [
      "Led the development of the community's mobile and web applications using React Native and Expo to keep members connected",
      'Built a centralized API structure to make it easy for students to share and find tech opportunities without delays',
      'Set up clean code standards and written workflows so the developer team can build and ship features quickly without needing constant meetings',
      'Created starter code templates and setup tools to help teams build and launch prototype apps rapidly for hackathons',
    ],
  },
  {
    date: '2024 – 2025',
    company: 'Freelance',
    focus: 'Frontend Development',
    about: 'Independent client work delivering responsive, accessible, and performant web applications.',
    badge: 'Contract',
    title: 'Frontend Developer',
    bullets: [
      'Developed interactive UIs using React and Tailwind CSS',
      'Implemented state management using Redux for scalable frontend applications',
      'Improved SEO and accessibility compliance of web applications',
      'Delivered features within Agile sprint deadlines',
    ],
  },
  {
    date: '2023 – 2024',
    company: 'Real Awesome',
    focus: 'Education',
    about: 'A school focused on equipping students with practical skills in technology and software development.',
    badge: 'Part-time',
    title: 'Frontend Tutor',
    bullets: [
      'Tutored students in HTML, CSS, JavaScript, and frontend fundamentals',
      'Guided learners through debugging and UI/UX problem-solving sessions',
      'Assisted in building responsive interfaces and integrating APIs',
      'Taught layout systems using CSS Grid and Flexbox',
    ],
  },
]

export const achievements = [
  {
    title: '9× Hackathon Winner',
    description:
      'Nine hackathon wins and podium finishes across Nigeria and international events, including AI4Telco at Microsoft AI Skills Week Lagos 2026, Next Horizon 2026 and Thrive-In-Tech 6.0. Production-ready products built under tight deadlines.',
    coverAsBackground: true,
    images: [
      {
        src: msftStageImg,
        alt: 'On stage with the winning team at Microsoft AI Skills Week Lagos 2026',
      },
      { src: hackathonImg, alt: 'Hackathon winning team photo' },
      {
        src: msftWinnerImg,
        alt: 'Team holding the Winner banner at the Microsoft AI Skills Hackathon 2026, AI Skills Week Lagos',
      },
      {
        src: allonPrizeImg,
        alt: 'Team with solar panel hackathon prizes at the AllOn Renewable Energy Hackathon',
      },
      {
        src: allonPitchImg,
        alt: 'Team pitching at the AllOn 10th Anniversary Renewable Energy Hackathon',
      },
      {
        src: ecocyclersImg,
        alt: 'EcoCyclers team hackathon pitch closing slide, powered by Be-Mint 2.0',
      },
      {
        src: bemintTeamImg,
        alt: 'Team standing in front of Be-MINT sustainable development through STEM/AI/T education banners',
      },
    ],
  },
  {
    title: 'AI Startup Challenge 2026: 2nd Runner-up',
    description:
      'Avenza, Team Forte. Organised by AI-i-Nigeria and sponsored by Flutterwave, 8 December 2026. Afterwards the team was invited to Flutterwave’s office to pitch Avenza.',
    images: [
      {
        src: aiStartupImg,
        width: 815,
        height: 1800,
        alt: 'Team Forte holding the 2nd runner-up cheque at the AI Startup Challenge 2026',
      },
    ],
  },
  {
    title: 'Next Horizon Hackathon 2026: Thematic Award (Open Innovation)',
    description:
      'Avenza. 28–29 November 2026, organised by the International Enterprise and Innovation Society, Florida. One of 7 teams awarded from 116 entries.',
    images: [
      {
        src: nextHorizonImg,
        width: 965,
        height: 1249,
        alt: 'Next Horizon Hackathon 2026 Thematic Award certificate for Avenza',
      },
    ],
  },
  {
    title: 'Thrive-In-Tech 6.0: 3rd Place, plus the Digital Identity & Trust Excellence Award',
    description:
      'Team Veltrix. Award sponsored by QoreID. 21 August 2026, Golfview Suites, Ikeja, Lagos; 45 finalist teams from more than 100 registrations.',
    images: [
      { src: thriveStageImg, width: 720, height: 1600, alt: 'Team Veltrix on stage at Thrive-In-Tech 6.0' },
      { src: thrive1Img, width: 720, height: 1600, alt: 'Team Veltrix with their award at Thrive-In-Tech 6.0' },
      { src: thrive2Img, width: 720, height: 1600, alt: 'Team Veltrix at Thrive-In-Tech 6.0, Golfview Suites, Ikeja' },
    ],
  },
  {
    title: 'PIDEC 1.0: 2nd Runner-up',
    description:
      'Team Nexus, University of Lagos, 28 August 2026. PIDEC stands for Prototype Inter-Departmental Engineering Challenge.', // TODO(owner): name the project
    images: [
      { src: pidecChequeImg, width: 1200, height: 1600, alt: 'Team Nexus with the PIDEC 1.0 2nd runner-up cheque' },
      { src: pidecStageImg, width: 1200, height: 900, alt: 'Team Nexus on stage at PIDEC 1.0, University of Lagos' },
    ],
  },
  {
    title: 'Access Youth Tech Forge 2026: Top 10 finalist',
    description:
      'Pitched Avenza at Africa’s Most Ambitious Hackathon, organised by Access Bank and Africa Fintech Foundry.',
    images: [
      { src: accessPitchImg, width: 1200, height: 800, alt: 'Pitching Avenza at Access Youth Tech Forge 2026' },
      { src: accessTeamImg, width: 1200, height: 800, alt: 'Team Forte at Access Youth Tech Forge 2026' },
    ],
  },
  {
    title: 'Best Technical Lead, All On @10 Hackathon',
    description: 'Recognised as Best Technical Lead at the All On @10 Hackathon.',
    images: [],
  },
  {
    title: 'Also recognised',
    description:
      'Top 5, AMSUL Ideathon (VoxCare) · Top 20, Zecathon · Semi-finalist (top 14), Kola Adesina DARE Nigeria Innovation Challenge at NGM Conference 5.0, October 2026 (Classence).',
    images: [],
  },
  {
    title: 'President, Be-Mint Empowerment Program',
    description: 'Led initiatives to empower participants and drive measurable program impact across the organisation.',
    images: [{ src: beMintImg, alt: 'President, Be-Mint Empowerment Program' }],
  },
  {
    title: 'UNILAG Engineering Coding Challenge (ECX)',
    description: 'Competed university-wide, demonstrating strong technical and problem-solving skills among engineering peers.',
    images: [{ src: ecxImg, alt: 'UNILAG Engineering Coding Challenge' }],
  },
]

// Real stats carried over from the existing site (shown on /about, not
// invented for the new hero — the new hero has no stats block per spec).
export const aboutStats = [
  { value: 'Since 2022', label: 'Building' },
  { value: String(liveProjectCount), label: 'Projects shipped' },
  { value: '9×', label: 'Hackathon wins' },
]

export const terminalStatusLines = [
  '$ status: all systems operational',
  `$ ${liveProjectCount} projects shipped`,
  '$ deploying traxs... done in 2.4s',
  '$ whoami → ai software engineer, full-stack · web · mobile · applied ai',
]
