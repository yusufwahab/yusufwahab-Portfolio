// Real project data only. No invented metrics, dates or outcomes.

import classenceCover from '../assets/projects/classence/cover.webp'
import avenzaCover from '../assets/projects/avenza/cover.webp'
import avenzaPitch1 from '../assets/projects/avenza/pitch-1.webp'
import avenzaPitch2 from '../assets/projects/avenza/pitch-2.webp'
import betaCover from '../assets/projects/beta/cover.webp'
import kampusCover from '../assets/projects/kampus-trade/cover.webp'
import voxcareCover from '../assets/projects/voxcare/cover.webp'
import resultcrestCover from '../assets/projects/resultcrest/cover.webp'
import cluequestCover from '../assets/projects/cluequest/cover.webp'
import soilguardCover from '../assets/projects/soilguard/cover.webp'
import resultcrestLogo from '../assets/logos/resultcrest-on-light.webp'
import cluequestLogo from '../assets/logos/cluequest.webp'
import agronovaCover from '../assets/projects/agronova/cover.webp'
import trustBridgeCover from '../assets/projects/trustbridge/cover.webp'
import linearCover from '../assets/projects/linear-recreation/cover.webp'
import weatherCover from '../assets/projects/weather-app/cover.webp'
import weatherGallery2 from '../assets/projects/weather-app/gallery-2.webp'
import weatherGallery3 from '../assets/projects/weather-app/gallery-3.webp'
import traxsCover from '../assets/projects/traxs/cover.webp'
import veraCover from '../assets/projects/vera/cover.webp'
import voiceiqCover from '../assets/projects/voiceiq/cover.webp'
import personaCover from '../assets/projects/persona/cover.webp'
import swiftSettleCover from '../assets/projects/swift-settle/cover.webp'
import rentstackCover from '../assets/projects/rentstack/cover.webp'
import truewireCover from '../assets/projects/truewire/cover.webp'

const img = (src, alt, width, height) => ({ src, alt, width, height })
const logoResultcrest = { src: resultcrestLogo, width: 900, height: 450 }
const logoCluequest = { src: cluequestLogo, width: 512, height: 512 }
const logoClassence = { src: '/images/achievements/classence-logo.png', alt: 'Classence logo', width: 480, height: 430 }



// ── Flagship products ──
const flagshipProjects = [
  {
    slug: 'traxs',
    capabilities: ['Frontend', 'Backend'],
    name: 'Traxs',
    tagline: 'Lagos urban mobility intelligence dashboard',
    oneLiner: 'Realtime bus network visualization, route analytics, and USSD-based driver simulation.',
    overview:
      "Traxs is a realtime intelligence dashboard for Lagos's urban bus network. It visualizes live vehicle positions and route performance on a map, streams passenger and mobility events through a serverless pipeline, and lets operators ask natural-language questions that are answered against live data. A USSD-based driver simulation models how drivers without smartphones can still feed the system.",
    liveUrl: 'https://traxs-three.vercel.app/',
    githubUrl: 'https://github.com/yusufwahab/Traxs',
    status: 'Live',
    categories: ['Realtime & Data'],
    stackTags: ['React 19', 'Vite', 'Zustand v5', 'react-leaflet', 'WebSocket', 'AWS Lambda', 'DynamoDB', 'Bedrock'],
    hoverMetric: '22 Lambda functions · 6 DynamoDB tables',
    architecture: [
      { layer: 'Frontend', tool: 'React 19, Vite, react-router-dom v7', purpose: 'App shell & routing' },
      { layer: 'Frontend', tool: 'Zustand v5', purpose: 'Client state management' },
      { layer: 'Frontend', tool: 'react-leaflet + Leaflet', purpose: 'Live map & route visualization' },
      { layer: 'Frontend', tool: 'Recharts', purpose: 'Route analytics charts' },
      { layer: 'Frontend', tool: 'Native WebSocket', purpose: 'Realtime dashboard updates' },
      { layer: 'Frontend', tool: 'Tailwind v4, react-hot-toast, lucide-react', purpose: 'Styling, notifications, icons' },
      { layer: 'API', tool: 'API Gateway (HTTP + WebSocket)', purpose: 'Realtime & REST entry point' },
      { layer: 'Compute', tool: '22 AWS Lambda functions', purpose: 'Business logic, serverless compute' },
      { layer: 'Data', tool: 'DynamoDB (6 tables)', purpose: 'Primary data store' },
      { layer: 'Data', tool: 'S3', purpose: 'Raw event archive' },
      { layer: 'Messaging', tool: 'SNS', purpose: 'Route alerts (pub/sub)' },
      { layer: 'Messaging', tool: 'Kinesis', purpose: 'Passenger event stream ingestion' },
      { layer: 'Scheduling', tool: 'EventBridge', purpose: '5-minute mobility snapshot jobs' },
      { layer: 'AI', tool: 'Amazon Bedrock / Claude Haiku', purpose: 'Natural-language answers grounded in live data' },
      { layer: 'Infra', tool: 'CloudFormation via Serverless Framework', purpose: 'Infrastructure as code' },
      { layer: 'Infra', tool: 'CloudWatch', purpose: 'Logging & monitoring' },
    ],
    highlights: [
      'Realtime WebSocket updates for live bus positions and route state',
      '5-minute EventBridge snapshot jobs for mobility trend data',
      'Bedrock-grounded natural-language answers over live operational data',
      'USSD-based driver simulation for feature-phone drivers',
      '22 Lambda functions across a fully serverless AWS backend',
    ],
    gallery: [{ src: traxsCover, alt: 'Traxs Lagos mobility intelligence dashboard' }],
  },
  {
    slug: 'vera',
    capabilities: ['AI', 'Frontend', 'Backend'],
    whyItMatters: 'Fraud detection with consequences executed through real payment infrastructure.',
    awards: ['3rd Place and Digital Identity & Trust Excellence Award, Thrive-In-Tech 6.0 (Team Veltrix)'],
    name: 'VERA',
    tagline: 'AI-powered financial trust verification platform',
    oneLiner: 'Fraud-ring detection and entity trust scoring via network analysis, with consequences executed through real payment infra.',
    overview:
      "VERA is a financial trust verification platform that scores the trustworthiness of financial entities. It combines graph analysis over a network of transactions and relationships with anomaly detection to surface fraud rings, then acts on those findings: financial consequences are executed through Squad's payment infrastructure rather than just flagged in a report.",
    liveUrl: 'https://vera-delta-seven.vercel.app/',
    githubUrl: 'https://github.com/Techdee1/VERA',
    status: 'Live',
    categories: ['AI & ML', 'Fintech Infra'],
    stackTags: ['React 18', 'Vite', 'TanStack Query', 'D3.js', 'FastAPI', 'PostgreSQL', 'Neo4j AuraDB', 'Redis'],
    hoverMetric: 'Isolation Forest + graph analysis',
    architecture: [
      { layer: 'Frontend', tool: 'React 18, Vite, Tailwind CSS', purpose: 'App shell & styling' },
      { layer: 'Frontend', tool: 'TanStack Query', purpose: 'Data fetching & caching' },
      { layer: 'Frontend', tool: 'D3.js', purpose: 'Graph/network visualization' },
      { layer: 'Backend', tool: 'FastAPI (Python)', purpose: 'REST API' },
      { layer: 'Backend', tool: 'SQLAlchemy, Pydantic', purpose: 'ORM & schema validation' },
      { layer: 'Data', tool: 'PostgreSQL', purpose: 'Transaction records' },
      { layer: 'Data', tool: 'Neo4j AuraDB', purpose: 'Entity relationship graph' },
      { layer: 'Data', tool: 'Redis', purpose: 'Job queue' },
      { layer: 'AI/ML', tool: 'scikit-learn Isolation Forest', purpose: 'Anomaly / fraud scoring' },
      { layer: 'AI/ML', tool: 'Groq LLM API', purpose: 'LLM-assisted analysis' },
      { layer: 'Infra', tool: 'DigitalOcean App Platform', purpose: 'Backend hosting' },
      { layer: 'Infra', tool: 'Vercel', purpose: 'Frontend hosting' },
      { layer: 'Infra', tool: 'Celery workers', purpose: 'Async background processing' },
    ],
    highlights: [
      'Fraud-ring detection via graph analysis over entity relationships',
      'Entity trust scoring combining network analysis with Isolation Forest anomaly scoring',
      "Financial consequences executed through Squad's real payment infrastructure",
      'Async job processing via Celery workers backed by Redis',
    ],
    gallery: [{ src: veraCover, alt: 'VERA financial trust verification platform' }],
  },
  {
    slug: 'voiceiq',
    capabilities: [],    name: 'VoiceIQ',
    tagline: 'AI-powered churn intelligence platform',
    oneLiner: 'Turns realtime voice/WhatsApp/SMS conversations into explainable churn-risk signals with next-best-actions.',
    overview:
      'VoiceIQ turns realtime voice, WhatsApp, and SMS conversations into explainable churn-risk signals for call center agents, pairing each signal with a next-best-action recommendation rather than a black-box score. It was built for the AI4Telco Hackathon during Microsoft AI Skills Week Lagos 2026.',
    liveUrl: 'https://voice-iq-brown.vercel.app/',
    githubUrl: 'https://github.com/yusufwahab/VoiceIQ',
    status: 'Live',
    categories: ['AI & ML'],
    stackTags: ['React', 'JavaScript', 'Python', 'FastAPI'],
    hoverMetric: 'Realtime voice/WhatsApp/SMS → churn signal',
    architecture: [
      { layer: 'Frontend', tool: 'React, JavaScript', purpose: 'Agent-facing dashboard UI' },
      { layer: 'Backend', tool: 'Python, FastAPI', purpose: 'REST API & conversation processing' },
    ],
    highlights: [
      'Ingests realtime voice, WhatsApp, and SMS conversation data',
      'Produces explainable churn-risk signals rather than an opaque score',
      'Surfaces next-best-action recommendations for call center agents',
      'Built for the AI4Telco Hackathon, Microsoft AI Skills Week Lagos 2026',
    ],
    gallery: [{ src: voiceiqCover, alt: 'VoiceIQ churn intelligence platform' }],
  },
  {
    slug: 'persona',
    capabilities: ['AI', 'Frontend', 'Backend'],
    name: 'PERSONA',
    tagline: 'User modeling and recommendation system',
    oneLiner: 'Builds a structured psychological profile from review history to power review simulation and agentic recommendation.',
    overview:
      "PERSONA builds a structured psychological profile of a user from their review history, then uses that profile to power two things: review simulation, a predicted rating, a reasoning trace, and a generated review written in the user's own voice; and agentic recommendation, ranked items with per-item explanations and a full agent step trace. It was built for the DSN × Bluechip Tech LLM Agent Challenge at the Data & AI Summit Hackathon 3.0.",
    liveUrl: 'https://persona-eight-flax.vercel.app/',
    githubUrl: 'https://github.com/Techdee1/Persona',
    status: 'Live',
    categories: ['AI & ML'],
    stackTags: ['React', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI'],
    hoverMetric: 'Dual-task agent with full reasoning trace',
    architecture: [
      { layer: 'Frontend', tool: 'React, TypeScript, Tailwind CSS', purpose: 'App UI' },
      { layer: 'Backend', tool: 'Python, FastAPI', purpose: 'Agent orchestration & REST API' },
    ],
    highlights: [
      'Builds a structured psychological profile from a user’s review history',
      'Review simulation: predicted rating + reasoning trace + generated review in the user’s voice',
      'Agentic recommendation: ranked items with per-item explanations',
      'Full agent step trace exposed for both tasks',
      'Built for the DSN × Bluechip Tech LLM Agent Challenge, Data & AI Summit Hackathon 3.0',
    ],
    gallery: [{ src: personaCover, alt: 'PERSONA user modeling and recommendation system' }],
  },
  {
    slug: 'swift-settle',
    capabilities: ['Frontend', 'Backend'],
    name: 'Swift Settle',
    tagline: 'Financial identity platform for gig workers',
    oneLiner: 'Realtime earnings tracking, instant settlement, and behavior-driven credit scoring on Nomba’s payment rails.',
    overview:
      "Swift Settle is a financial identity platform for gig workers, built on Nomba's payment rails. It tracks earnings in realtime, settles funds instantly to a bank account, derives a behavior-driven credit score that can auto-approve micro-loans, and gives workers a way to request payouts with a lightweight admin approval flow on the other end.",
    liveUrl: 'https://swift-settle.vercel.app/',
    githubUrl: 'https://github.com/yusufwahab/SwiftSettle',
    status: 'Live',
    categories: ['Fintech Infra'],
    stackTags: ['React 19', 'Vite', 'React Router 7', 'Recharts', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Nomba'],
    hoverMetric: 'Instant settlement · behavior-driven credit score',
    architecture: [
      { layer: 'Frontend', tool: 'React 19, Vite, React Router 7', purpose: 'App shell & routing' },
      { layer: 'Frontend', tool: 'Recharts, Tailwind v4', purpose: 'Earnings charts & styling' },
      { layer: 'Backend', tool: 'Node.js / Express', purpose: 'REST API' },
      { layer: 'Data', tool: 'PostgreSQL via Supabase', purpose: 'Primary data store' },
      { layer: 'Payments', tool: 'Nomba', purpose: 'Payment rails / instant settlement' },
      { layer: 'Comms', tool: 'Brevo', purpose: 'Transactional email' },
    ],
    highlights: [
      'Realtime earnings tracking for gig workers',
      'Instant settlement to a bank account via Nomba',
      'Behavior-driven credit score with auto-approved micro-loans',
      'Worker-initiated payout requests with a lightweight admin approval flow',
    ],
    gallery: [{ src: swiftSettleCover, alt: 'Swift Settle financial identity platform for gig workers' }],
  },
  {
    slug: 'rentstack',
    capabilities: ['Frontend', 'Backend'],
    name: 'RentStack',
    tagline: 'Virtual-account-powered rent collection platform',
    oneLiner: 'Every tenant gets a dedicated bank account; transfers auto-reconcile against tenant and cycle.',
    overview:
      "RentStack is a rent collection platform for Nigerian landlords, built on Nomba's payment infrastructure. Every tenant is issued a dedicated virtual bank account number; incoming transfers auto-reconcile against the correct tenant and payment cycle, replacing a landlord's WhatsApp thread of bank alerts with a single dashboard.",
    liveUrl: 'https://rent-stack.vercel.app/',
    githubUrl: 'https://github.com/yusufwahab/RentStack',
    status: 'Live',
    categories: ['Fintech Infra'],
    stackTags: ['React 19', 'Vite', 'React Router 7', 'Recharts', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Nomba'],
    hoverMetric: 'Dedicated virtual account per tenant',
    architecture: [
      { layer: 'Frontend', tool: 'React 19, Vite, React Router 7', purpose: 'App shell & routing' },
      { layer: 'Frontend', tool: 'Recharts, Tailwind v4', purpose: 'Landlord dashboard charts & styling' },
      { layer: 'Backend', tool: 'Node.js / Express', purpose: 'REST API' },
      { layer: 'Data', tool: 'PostgreSQL via Supabase', purpose: 'Primary data store' },
      { layer: 'Payments', tool: 'Nomba', purpose: 'Virtual account issuance & reconciliation' },
      { layer: 'Comms', tool: 'Brevo', purpose: 'Transactional email' },
    ],
    highlights: [
      'Dedicated virtual bank account number issued per tenant',
      'Transfers auto-reconcile against tenant and payment cycle',
      'One landlord dashboard replacing manual bank-alert tracking',
      "Built on Nomba's payment infrastructure",
    ],
    gallery: [{ src: rentstackCover, alt: 'RentStack virtual-account rent collection dashboard' }],
  },
]

// ── Added in the portfolio refresh ──
const addedProjects = [
  {
    slug: 'truewire',
    name: 'TrueWire',
    tagline: 'Misinformation checks for Nigeria',
    oneLiner:
      'A real-time misinformation detection tool for Nigeria: submit a claim as text, a link or by voice and get a verdict, an explanation and sources from a fact-check archive.',
    whyItMatters: 'Shortlisted for the live pitch finale of the SandBox Challenge at the AI and Democracy Forum 2026.',
    overview:
      'A real-time misinformation detection tool for Nigeria. A user submits a claim as text, a link or by voice and gets a verdict, an explanation and sources from a fact-check archive. Claims outside the archive are not given an invented verdict; they are marked unconfirmed.',
    liveUrl: 'https://true-wire-three.vercel.app/',
    githubUrl: 'https://github.com/yusufwahab/TrueWire',
    status: 'Live',
    categories: ['AI & ML', 'Web Platforms'],
    capabilities: ['AI', 'Frontend', 'Backend'],
    stackTags: [
      'React 19', 'Vite', 'React Router', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express', 'Render', 'Supabase',
      'Groq', 'Google Gemini', 'rss-parser', 'Web Speech API', 'YarnGPT', 'Vercel',
    ],
    hoverMetric: null,
    role: 'Built with Musa Ahmad',
    architecture: [],
    highlights: [
      'Verify a claim by text, link or voice',
      'A live feed of claims spreading now, and reporting',
      'Accounts with a dashboard, saved claims and notifications',
      'Speech-to-text input and narrated answers',
    ],
    gallery: [img(truewireCover, 'TrueWire', 1600, 816)],
  },
  {
    slug: 'avenza',
    name: 'Avenza',
    tagline: 'AI voice banking layer',
    oneLiner:
      'A voice-banking layer that banks plug into their app: speak a transfer, hear the bank-verified details back, approve with your fingerprint.',
    whyItMatters: 'Won a Thematic Award at Next Horizon 2026 and placed 2nd runner-up at the AI Startup Challenge 2026.',
    overview:
      'A voice-banking layer that banks plug into their app: speak a transfer, hear the bank-verified details back, approve with your fingerprint.',
    liveUrl: null,    githubUrl: 'https://github.com/HenryTech12/Avenza',
    status: 'In development',
    categories: ['Fintech Infra', 'AI & ML'],
    capabilities: ['AI', 'Backend', 'Frontend'],
    stackTags: ['FastAPI', 'Python', 'React', 'WebAuthn', 'Flutterwave'],
    hoverMetric: null,
    role: 'Team project (Team Forte) with Fakorode Henry and Adeyemi Muiz.',
    awards: [
      'Thematic Award, Next Horizon 2026',
      '2nd Runner-up, AI Startup Challenge 2026',
      'Top 10 finalist, Access Youth Tech Forge 2026',
    ],
    architecture: [],
    highlights: [
      'Fingerprint approval with WebAuthn',
      'A transfer state machine with duplicate-payment protection',
      'Hash-chained audit log',
      '415 automated tests',
      'Bank rail through a Flutterwave v4 adapter',
    ],
    gallery: [
      img(avenzaCover, 'Avenza voice-banking interface', 1600, 808),
      img(avenzaPitch1, 'Pitching Avenza at Access Youth Tech Forge 2026', 1600, 1067),
      img(avenzaPitch2, 'Team Forte on stage pitching Avenza at Access Youth Tech Forge 2026', 1600, 1067),
    ],
  },
  {
    slug: 'beta',
    name: 'Beta',
    tagline: 'Voice-first business manager',
    oneLiner: 'A voice-first business manager for Nigerian informal traders: say a sale, confirm the draft, and it is recorded.',
    whyItMatters: 'Tested with 10 traders in a market pilot, in Nigerian English, Yoruba, Hausa and Igbo.',
    overview: 'A voice-first business manager for Nigerian informal traders: say a sale, confirm the draft, and it is recorded.',
    liveUrl: 'https://beta-livid-tau.vercel.app',
    githubUrl: 'https://github.com/yusufwahab/Beta',
    status: 'Live',
    categories: ['AI & ML', 'Web Platforms'],
    capabilities: ['AI', 'Frontend', 'Backend'],
    stackTags: ['React', 'Express', 'PostgreSQL', 'Modal', 'Playwright'],
    hoverMetric: null,
    role: 'Designed and built end to end.',
    architecture: [],
    highlights: [
      'Speech understanding in Nigerian English, Yoruba, Hausa and Igbo using N-ATLAS models served on Modal',
      'The trader reviews and approves every draft transaction before it saves',
      'Screen-reader friendly interface',
      'Tested with 10 traders in a market pilot',
      'Playwright end-to-end tests and GitHub Actions CI',
    ],
    gallery: [img(betaCover, 'Beta voice-first business manager for informal traders', 1600, 816)],
  },
  {
    slug: 'kampus-trade',
    name: 'Kampus Trade',
    tagline: 'Campus marketplace with escrow',
    oneLiner:
      'A campus marketplace where students buy and sell food, fashion, gadgets and services, chat with sellers, and pay with protection: money is held until the buyer confirms.',
    whyItMatters: 'Escrow on an append-only ledger, with 19 migrations and full CI.',
    overview:
      'A campus marketplace where students buy and sell food, fashion, gadgets and services, chat with sellers, and pay with protection: money is held until the buyer confirms.',
    liveUrl: 'https://kampustrade.com',
    githubUrl: 'https://github.com/yusufwahab/campus-plug',    status: 'Live',
    categories: ['Web Platforms', 'Fintech Infra'],
    capabilities: ['Frontend', 'Backend'],
    stackTags: ['Next.js', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Alembic', 'Playwright'],
    hoverMetric: null,
    role: 'Designed and built end to end.',
    architecture: [],
    highlights: [
      'Next.js progressive web app with a typed API client generated from the OpenAPI spec',
      'FastAPI backend with 19 database migrations',
      'Escrow on an append-only ledger that stores money in integer kobo',
      'CI on every change: ruff, mypy, pytest, migration check, dependency audit, ESLint, type check, Vitest, and Playwright end-to-end tests with axe accessibility checks at phone, tablet and desktop sizes',
      'Payment provider connected through a Paystack adapter',
    ],
    gallery: [img(kampusCover, 'Kampus Trade campus marketplace', 1600, 816)],
  },
  {
    slug: 'classence',
    name: 'Classence',
    tagline: 'Adaptive exam prep',
    oneLiner:
      'Adaptive exam prep for senior secondary school students preparing for national exams: it finds your weak topics from real past questions, teaches them with Rescue Quest, and tracks your progress topic by topic.',
    whyItMatters: 'Live adaptive exam prep, and a semi-finalist at the DARE Nigeria Innovation Challenge.',
    overview:
      'Adaptive exam prep for senior secondary school students preparing for national exams: it finds your weak topics from real past questions, teaches them with Rescue Quest, and tracks your progress topic by topic. Part of Yabvil.',
    liveUrl: 'https://classence.yabvil.com',
    githubUrl: null,
    status: 'Live',
    categories: ['Web Platforms', 'AI & ML'],
    capabilities: ['Frontend', 'Backend', 'AI'],
    stackTags: ['React', 'JavaScript', 'Tailwind CSS', 'Node.js'],
    hoverMetric: null,
    role: 'Founder and technical lead.',
    partOf: 'yabvil',
    logo: logoClassence,
    awards: ['Semi-finalist (top 14), Kola Adesina DARE Nigeria Innovation Challenge, NGM Conference 5.0, October 2026'],
    architecture: [
      { layer: 'Frontend', tool: 'React, JavaScript, Tailwind CSS', purpose: 'UI layer & styling' },
      { layer: 'Backend', tool: 'Node.js', purpose: 'API' },
    ],
    highlights: [
      'Bayesian Knowledge Tracing estimates mastery of each topic',
      'Rescue Quest lessons teach big topics like a tutor and check understanding',
      'Squad Climb: revise with friends in live rooms of up to 30 players',
      'Streak 43: a daily practice challenge',
      'Installable web app',
      'Covers JAMB, WAEC, NECO and Post-UTME',
    ],
    gallery: [img(classenceCover, 'Classence adaptive exam prep platform', 1600, 715)],
  },
  {
    slug: 'voxcare',
    name: 'VoxCare',
    tagline: 'Healthcare access for Deaf and speech-impaired patients',
    oneLiner:
      'Healthcare access for Deaf and speech-impaired patients: tap where it hurts, pick a picture, and VoxCare says it out loud for doctors and first responders.',
    whyItMatters: 'Top 5 at the AMSUL Ideathon.',
    overview:
      'Healthcare access for Deaf and speech-impaired patients: tap where it hurts, pick a picture, and VoxCare says it out loud for doctors and first responders.',
    liveUrl: 'https://vox-care.vercel.app',
    githubUrl: 'https://github.com/yusufwahab/VoxCare',
    status: 'Live',
    categories: ['AI & ML'],
    capabilities: ['AI', 'Backend'],
    stackTags: ['React', 'TypeScript', 'Vite'],
    hoverMetric: null,
    role: 'Backend and AI engineer on a five-person team.',
    awards: ['Top 5, AMSUL Ideathon'],
    architecture: [],
    highlights: [
      'A picture-based flow that needs no reading or writing',
      'Body map for pointing to where it hurts',
      'Spoken output for doctors and first responders',
      'Hospital mode, and a VoxTag for emergency access',
    ],
    gallery: [img(voxcareCover, 'VoxCare picture-based healthcare communication app', 1600, 816)],
  },
  {
    slug: 'resultcrest',
    name: 'ResultCrest',
    tagline: 'Report cards for Nigerian schools',
    oneLiner: 'Report cards for Nigerian schools without the late nights: scores, totals and grades worked out for you.',
    overview: 'Report cards for Nigerian schools without the late nights: scores, totals and grades worked out for you. Part of Yabvil.',
    liveUrl: 'https://resultcrest.yabvil.com',
    githubUrl: null,
    status: 'Live',
    categories: ['Web Platforms'],
    capabilities: [],    stackTags: [],    hoverMetric: null,
    partOf: 'yabvil',
    logo: { ...logoResultcrest, alt: 'ResultCrest logo' },
    architecture: [],
    highlights: [
      'Each school sets its own assessment parts (CA1, CA2, exam) and grade boundaries',
      'Admins publish, teachers enter scores, students view and download PDF report cards',
      'Teachers can paste scores or scan a mark sheet',
      'Public school pages',
    ],
    gallery: [img(resultcrestCover, 'ResultCrest report card platform', 1600, 816)],
  },
  {
    slug: 'cluequest',
    name: 'ClueQuest',
    tagline: 'Quizzes, live games and CBT exams',
    oneLiner:
      'Write your questions once, then run them as a practice link, a live game with a room code, or a timed CBT. Players need no app and no account.',
    overview:
      'Write your questions once, then run them as a practice link, a live game with a room code, or a timed CBT. Players need no app and no account. Part of Yabvil.',
    liveUrl: 'https://quest.yabvil.com',
    githubUrl: null,
    status: 'Live',
    categories: ['Web Platforms', 'Realtime & Data'],
    capabilities: [],    stackTags: [],    hoverMetric: null,
    partOf: 'yabvil',
    logo: { ...logoCluequest, alt: 'ClueQuest logo' },
    architecture: [],
    highlights: [
      'Live rooms of up to 150 players',
      'Timed, customisable CBT exams',
      'CBTs can be limited to invited emails',
      'Questions can include equations and pictures',
    ],
    gallery: [img(cluequestCover, 'ClueQuest quiz and CBT platform', 1600, 631)],
  },
  {
    slug: 'soilguard',
    name: 'SoilGuard',
    tagline: 'Soil sensing and AI diagnostics',
    oneLiner:
      'Field-deployed sensors plus AI-driven diagnostics that predict soil failure and protect Nigerian smallholder crops and buried irrigation infrastructure.',
    overview:
      'Field-deployed sensors plus AI-driven diagnostics that predict soil failure and protect Nigerian smallholder crops and buried irrigation infrastructure.',
    liveUrl: 'https://soil-guard-one.vercel.app',
    githubUrl: 'https://github.com/yusufwahab/SoilGuard',
    status: 'Live',
    categories: ['Realtime & Data', 'AI & ML'],
    capabilities: [],    stackTags: ['React', 'Vite', 'Tailwind CSS', 'Recharts', 'Supabase', 'Node.js', 'Express', 'ESP32'],
    hoverMetric: null,
    architecture: [],
    highlights: [
      'ESP32 sensor firmware in the repo; the app logs sensor readings to Supabase',
      'A scheduled Node.js backend analyses each crop’s recent sensor history together with weather data',
      'AI analysis runs through a Gemini → Groq → Claude fallback chain, validated before it is written to the dashboard',
    ],
    gallery: [img(soilguardCover, 'SoilGuard soil monitoring dashboard', 1600, 715)],
  },
]

// ── Carried over from the existing site ──
const otherProjects = [
  {
    slug: 'agronova',
    capabilities: [],    name: 'AgroNova',
    tagline: 'AI Farm Management',
    oneLiner: 'Agricultural intelligence platform combining AI pest detection, weather forecasting, and yield analytics.',
    overview:
      'AgroNova is an agricultural intelligence platform that combines AI-driven pest detection, hyper-local weather forecasting, and yield analytics to help farmers make better decisions.',
    liveUrl: 'https://agrinova-pi.vercel.app',
    githubUrl: 'https://github.com/yusufwahab/agrinova',
    status: 'Live',
    categories: ['AI & ML', 'Web Platforms'],
    stackTags: ['React.js', 'Node.js', 'Express', 'Tailwind CSS'],
    hoverMetric: null,
    architecture: [
      { layer: 'Frontend', tool: 'React.js, Tailwind CSS', purpose: 'UI layer & styling' },
      { layer: 'Backend', tool: 'Node.js, Express', purpose: 'REST API' },
    ],
    highlights: [
      'AI pest detection',
      'Hyper-local weather forecasting',
      'Yield analytics for farmers',
    ],
    gallery: [{ src: agronovaCover, alt: 'AgroNova AI farm management dashboard' }],
  },
  {
    slug: 'trustbridge',
    capabilities: [],    name: 'TrustBridge',
    tagline: 'Data Access Platform',
    oneLiner: 'Lets users monitor and control how companies use their personal data.',
    overview:
      'TrustBridge lets users monitor and control how companies use their personal data, built around transparency, user control, and privacy compliance.',
    liveUrl: 'https://trust-bridge-tawny.vercel.app/',
    githubUrl: 'https://github.com/yusufwahab/TrustBridge',
    status: 'Live',
    categories: ['Web Platforms'],
    stackTags: ['React', 'JavaScript', 'Tailwind CSS'],
    hoverMetric: null,
    architecture: [
      { layer: 'Frontend', tool: 'React, JavaScript, Tailwind CSS', purpose: 'UI layer & styling' },
    ],
    highlights: [
      'User-facing controls over third-party data access',
      'Built around transparency and privacy compliance',
    ],
    gallery: [{ src: trustBridgeCover, alt: 'TrustBridge data access platform' }],
  },
  {
    slug: 'linear-recreation',
    capabilities: [],
    earlier: true,
    name: 'Linear.app Recreation',
    tagline: 'Homepage Recreation',
    oneLiner: 'Pixel-accurate recreation of the Linear.app homepage with video integration and smooth transitions.',
    overview:
      'A pixel-accurate recreation of the Linear.app homepage, including video integration, smooth transitions, and interactive elements: a front-end craft exercise in matching a highly polished reference design.',
    liveUrl: 'https://linear-app-recreate.vercel.app/',
    githubUrl: 'https://github.com/yusufwahab/Linear-App-Recreate',
    status: 'Live',
    categories: ['Web Platforms'],
    stackTags: ['HTML', 'CSS', 'JavaScript'],
    hoverMetric: null,
    architecture: [
      { layer: 'Frontend', tool: 'HTML, CSS, JavaScript', purpose: 'Static front-end build' },
    ],
    highlights: [
      'Pixel-accurate recreation of the Linear.app homepage',
      'Video integration',
      'Smooth transitions and interactive elements',
    ],
    gallery: [{ src: linearCover, alt: 'Linear.app homepage recreation' }],
  },
  {
    slug: 'weather-app',
    capabilities: [],
    earlier: true,
    name: 'Weather App',
    tagline: 'Atmospheric Monitoring',
    oneLiner: 'Consumes a public weather API for real-time weather data, handling loading and error states gracefully.',
    overview:
      'A weather application that consumes a public weather API for real-time weather data, with graceful handling of loading states and error conditions.',
    liveUrl: 'https://ecx-weather-app.vercel.app/',
    githubUrl: 'https://github.com/yusufwahab/ECX-WEATHER-APP',
    status: 'Live',
    categories: ['Web Platforms'],
    stackTags: ['HTML', 'CSS', 'JavaScript', 'API'],
    hoverMetric: null,
    architecture: [
      { layer: 'Frontend', tool: 'HTML, CSS, JavaScript', purpose: 'Static front-end build' },
      { layer: 'Data', tool: 'Public weather API', purpose: 'Real-time weather data' },
    ],
    highlights: [
      'Consumes a public weather API for real-time data',
      'Graceful loading and error states',
    ],
    gallery: [
      { src: weatherCover, alt: 'Weather application interface' },
      { src: weatherGallery2, alt: 'Weather application interface, alternate view' },
      { src: weatherGallery3, alt: 'Weather application interface, alternate view' },
    ],
  },
]

// Display order, strongest first.
const ORDER = [
  'avenza', 'beta', 'kampus-trade', 'classence', 'voxcare', 'truewire', 'vera', 'persona', 'traxs', 'swift-settle',
  'rentstack', 'resultcrest', 'cluequest', 'soilguard', 'voiceiq', 'trustbridge', 'agronova',
  'linear-recreation', 'weather-app',
]

export const FILTERS = ['All', 'Fintech', 'AI and voice', 'Education', 'Live', 'Hackathon']

// Per-project presentation: filter tags, the one-line summary and the proof shown on the service map.
const view = {
  avenza: {
    tags: ['Fintech', 'AI and voice'],
    what: 'Voice banking: speak a transfer, approve it with a fingerprint.',
    proof: '415 tests · Thematic Award',
    summary: 'Voice banking you can trust. Speak a transfer, approve it with your fingerprint, and every action is written to a tamper-evident log.',
    chips: ['Team Forte', 'Thematic Award · Next Horizon 2026', '2nd runner-up · AI Startup Challenge 2026', 'Top 10 · Access Youth Tech Forge 2026'],
    metrics: [['415', 'Tests'], ['WebAuthn', 'Fingerprint approval'], ['Hash-chained', 'Audit log'], ['Flutterwave v4', 'Payments adapter']],
    flow: [
      ['Speak', 'The user says the transfer out loud.'],
      ['Approve', 'A WebAuthn fingerprint confirms it is really them.'],
      ['Move money', 'A Flutterwave v4 adapter carries the payment.'],
      ['Record', 'Each step is added to a hash-chained audit log.'],
    ],
    decisions: [
      'Money movement sits behind an adapter, so the payment provider can change without touching the rest.',
      'The audit log is hash-chained, so any edit to history is detectable.',
      'A spoken command can never move money on its own: a fingerprint approval is required before any payment is sent.',
    ],
    team: 'Forte, with Fakorode Henry and Adeyemi Muiz',
  },
  beta: {
    tags: ['AI and voice', 'Live'],
    what: 'A voice-first business manager for Nigerian informal traders.',
    proof: '10-trader market pilot',
    metrics: [['10', 'Traders in pilot'], ['4', 'Languages'], ['N-ATLAS', 'Speech models']],
  },
  'kampus-trade': {
    tags: ['Fintech', 'Live'],
    what: 'A campus marketplace where payments are held in escrow.',
    proof: '19 migrations · escrow ledger',
    metrics: [['19', 'Database migrations'], ['Escrow', 'Append-only ledger'], ['Kobo', 'Integer money'], ['CI', 'On every change']],
  },
  classence: {
    tags: ['Education', 'Live'],
    what: 'Adaptive exam prep for senior secondary students preparing for national exams.',
    proof: 'Founder project',
    metrics: [['BKT', 'Mastery tracking'], ['30', 'Players per room'], ['4', 'Exams covered']],
  },
  truewire: {
    tags: ['AI and voice', 'Live'],
    what: 'Real-time misinformation checks for Nigeria, by text, link or voice.',
    proof: 'SandBox Challenge finalist',
    chips: ['SandBox Challenge finalist · AI and Democracy Forum 2026'],
    flow: [
      ['Submit', 'A claim goes in as text, a link or by voice.'],
      ['Check', 'It is checked against the fact-check archive.'],
      ['Answer', 'A verdict comes back with an explanation and sources.'],
      ['Or hold', 'A claim outside the archive is marked unconfirmed.'],
    ],
    decisions: [
      'No invented verdicts: a claim that is not in the archive is marked unconfirmed.',
      'The archive refreshes itself: a job polls 9 RSS feeds every 15 minutes, extracts claims with an LLM, filters routine news and removes duplicates.',
      'Two model providers: Groq first, Gemini as fallback.',
    ],
  },
  voxcare: {
    tags: ['AI and voice', 'Live'],
    what: 'Healthcare access for Deaf and speech-impaired people.',
    proof: 'Top 5 · AMSUL Ideathon',
  },
  vera: {
    tags: ['Fintech', 'Hackathon'],
    badge: 'Hackathon',
    what: 'Fraud detection built with Team Veltrix at Thrive-In-Tech 6.0.',
    proof: '3rd place · Thrive-In-Tech',
    whyItMatters: null,
  },
  persona: { tags: ['Hackathon', 'Live'], proof: 'Data & AI Summit Hackathon 3.0' },
  traxs: { tags: ['Live'], proof: '22 Lambda functions · 6 tables', metrics: [['22', 'Lambda functions'], ['6', 'DynamoDB tables']] },
  'swift-settle': { tags: ['Fintech', 'Live'], proof: 'Instant settlement on Nomba' },
  rentstack: { tags: ['Fintech', 'Live'], proof: 'Virtual account per tenant' },
  resultcrest: { tags: ['Education', 'Live'], proof: 'Multi-school report cards' },
  cluequest: { tags: ['Education', 'Live'], proof: 'Live rooms of up to 150', metrics: [['150', 'Players per live room']] },
  soilguard: { tags: ['Live'], proof: 'ESP32 sensors · AI analysis' },
  voiceiq: { tags: ['AI and voice', 'Hackathon', 'Live'], proof: 'AI4Telco Hackathon' },
  trustbridge: { tags: ['Live'], proof: 'Personal data controls' },
  agronova: { tags: ['Live'], proof: 'Pest detection · yield analytics' },
  'linear-recreation': { tags: ['Live'], proof: 'Front-end recreation' },
  'weather-app': { tags: ['Live'], proof: 'Public weather API' },
}

const all = [...addedProjects, ...flagshipProjects, ...otherProjects]
export const projects = ORDER.map((slug) => {
  const p = all.find((x) => x.slug === slug)
  if (!p) throw new Error(`projects: missing slug ${slug}`)
  const merged = { what: p.oneLiner, summary: p.oneLiner, ...p, ...view[slug] }
  return { ...merged, cover: { ...p.gallery[0], alt: p.slug === 'truewire' ? p.name : `${p.name} interface` } }
})

export const mainProjects = projects.filter((p) => !p.earlier)
export const liveProjectCount = mainProjects.filter((p) => p.status === 'Live').length

export function statusOf(p) {
  if (p.badge) return { label: p.badge, color: 'var(--blue)' }
  if (p.status === 'Live') return { label: 'Live', color: 'var(--green)' }
  return { label: p.status, color: 'var(--amber)' }
}
