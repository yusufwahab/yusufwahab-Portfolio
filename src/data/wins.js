import nextHorizon from '../assets/achievements/next-horizon-2026-certificate.webp'
import thrive1 from '../assets/achievements/thrive-in-tech-6-veltrix-1.webp'
import thrive2 from '../assets/achievements/thrive-in-tech-6-veltrix-2.webp'
import thriveStage from '../assets/achievements/thrive-in-tech-6-veltrix-stage.webp'
import pidecCheque from '../assets/achievements/pidec-2nd-runner-up-cheque.webp'
import pidecStage from '../assets/achievements/pidec-stage.webp'
import forgePitch from '../assets/achievements/access-youth-tech-forge-pitch.webp'
import forgeTeam from '../assets/achievements/access-youth-tech-forge-team.webp'
import allonPitch from '../assets/achievements/allon-hackathon-pitch.webp'
import allonPrize from '../assets/achievements/allon-hackathon-prize.webp'
import bemintTeam from '../assets/achievements/bemint-hackathon-team.webp'
import ecocyclers from '../assets/achievements/ecocyclers-bemint-hackathon.webp'
import ecx from '../assets/achievements/ecx.webp'
import zecathon from '../assets/moments/zecathon.webp'
import beMint from '../assets/moments/be-mint.webp'
import allonMomentPitch from '../assets/moments/allon-pitch.webp'
import allonMomentTeam from '../assets/moments/allon-team.webp'

const img = (src, alt, width, height) => ({ src, alt, width, height })
const photo = (file, alt, width, height) => img(`/images/achievements/${file}`, alt, width, height)

export const awards = [
  {
    id: 'next-horizon',
    when: '28 – 29 Nov 2026',
    title: 'Next Horizon Hackathon 2026',
    rank: 'Thematic Award, Open Innovation',
    body: 'Avenza. Organised by the International Enterprise and Innovation Society, Florida. One of 7 teams awarded from 116 entries.',
    photos: [img(nextHorizon, 'Next Horizon 2026 Thematic Award certificate', 965, 1249)],
  },
  {
    id: 'ai-startup-challenge',
    when: '8 Dec 2026',
    label: '2nd runner-up · AI Startup Challenge 2026',
    title: 'AI Startup Challenge 2026',
    rank: '2nd runner-up',
    body: 'Avenza, Team Forte. Organised by AI-i-Nigeria, 8 December 2026. Afterwards the team was invited to Flutterwave’s office to pitch Avenza.',
    note: 'Sponsored by Flutterwave',
    cover: true,
    photos: [
      photo('ai-startup-challenge-2nd-runner-up-cheque.jpg', 'Team Forte receiving the 2nd runner-up cheque at the AI Startup Challenge 2026, sponsored by Flutterwave', 1800, 1350),
      photo('ai-startup-challenge-pitch-1.jpg', 'Presenting Avenza at the AI-i-Nigeria office', 900, 1200),
      photo('ai-startup-challenge-pitch-2.jpg', 'Presenting Avenza to the judges', 900, 1200),
      photo('ai-startup-challenge-pitch-3.jpg', 'Explaining the Avenza demo during the pitch', 900, 1200),
    ],
  },
  {
    id: 'thrive-in-tech',
    when: '21 Aug 2026',
    title: 'Thrive-In-Tech 6.0',
    rank: '3rd place',
    body: 'Team Veltrix. 3rd place and the Digital Identity and Trust Excellence Award from QoreID. Golfview Suites, Ikeja, Lagos; 45 finalist teams from more than 100 registrations.',
    photos: [
      img(thrive1, 'Team Veltrix at Thrive-In-Tech 6.0', 720, 1600),
      img(thrive2, 'Team Veltrix at Thrive-In-Tech 6.0, second photo', 720, 1600),
      img(thriveStage, 'Team Veltrix on stage at Thrive-In-Tech 6.0', 720, 1600),
    ],
  },
  {
    id: 'ai4telco',
    when: '2026',
    label: 'Winner · Microsoft AI Skills Hackathon 2026',
    title: 'AI4Telco hackathon',
    rank: 'Winner',
    body: 'Winner at Microsoft AI Skills Week Lagos 2026, organised with MTN, DSN and TeKnowledge.',
    cover: true,
    focus: 'object-[center_55%]',
    photos: [
      photo('ai4telco-winner-cheque-team.jpg', 'Winning team holding the Microsoft AI Skills Hackathon 2026 winner cheque', 900, 1600),
      photo('ai4telco-winner-trio.jpg', 'Three team members with the winner cheque on stage', 810, 1080),
      photo('ai4telco-winner-stage-group-1.jpg', 'Winners with Microsoft, MTN, DSN and TeKnowledge representatives', 1800, 1013),
      photo('ai4telco-winner-stage-group-2.jpg', 'Winners and organisers on stage at AI Skills Week Lagos 2026', 1800, 1013),
    ],
  },
  {
    id: 'tmo',
    when: '1 Aug 2026',
    label: '1st place · The Michael Olusoji Foundation, 1 August 2026',
    title: 'Education Impact Challenge 2026',
    rank: '1st place',
    body: 'First place with Classence, pitched live at ACE Conference Hall, OAU, Ile-Ife.',
    badge: photo('classence-logo.png', 'Classence logo', 480, 430),
    link: ['Classence case file', '/work/classence'],
    cover: true,
    photos: [
      photo('tmo-education-impact-first-place.jpg', 'First place cheque, Education Impact Challenge 2026', 1800, 1350),
      photo('tmo-classence-pitch-oau.jpg', 'Pitching Classence at ACE Conference Hall, OAU, Ile-Ife', 1800, 1200),
    ],
  },
  {
    id: 'pidec',
    when: '28 Aug 2026',
    title: 'PIDEC 1.0',
    rank: '2nd runner-up',
    body: 'Team Nexus, University of Lagos. Prototype Interdepartmental Engineering Competition.',
    photos: [
      img(pidecCheque, 'Team Nexus with the PIDEC 1.0 cheque', 1200, 1600),
      img(pidecStage, 'Team Nexus on stage at PIDEC 1.0', 1200, 900),
    ],
  },
  {
    id: 'access-forge',
    when: '2026',
    title: 'Access Youth Tech Forge',
    rank: 'Top 10 finalist',
    body: 'Pitched Avenza at Africa’s Most Ambitious Hackathon, organised by Access Bank and Africa Fintech Foundry.',
    photos: [
      img(forgePitch, 'Pitching at Access Youth Tech Forge 2026', 1200, 800),
      img(forgeTeam, 'Team Forte at Access Youth Tech Forge 2026', 1200, 800),
    ],
  },
  {
    id: 'all-on',
    when: '',
    title: 'All On @10 Renewable Energy Hackathon',
    rank: 'Winner · Best Technical Lead',
    body: 'Team Watt Warriors, at the All On 10th anniversary hackathon on renewable energy.',
    photos: [
      img(allonPitch, 'Pitching to the judges at the All On @10 Renewable Energy Hackathon', 1200, 800),
      img(allonPrize, 'Team Watt Warriors with solar panel prizes at the All On @10 Hackathon', 1200, 541),
    ],
  },
  {
    id: 'be-mint',
    when: '',
    title: 'Be-Mint 2.0 Hackathon',
    rank: 'Team EcoCyclers',
    body: 'Pitched with Team EcoCyclers at the hackathon powered by Be-Mint 2.0.',
    photos: [
      img(bemintTeam, 'Team in front of the Be-MINT banners', 1200, 686),
      img(ecocyclers, 'EcoCyclers closing pitch slide, powered by Be-Mint 2.0', 1080, 612),
    ],
  },
  {
    id: 'ecx',
    when: '',
    title: 'Engineering Coding Challenge (ECX)',
    rank: 'University-wide competition',
    body: 'Competed university-wide against engineering peers in problem solving.',
    photos: [img(ecx, 'At the UNILAG Engineering Coding Challenge (ECX) grand finale', 900, 1200)],
  },
]

// [text, link]. A link opens a card on this page or a case file.
export const also = [
  ['All On @10 Hackathon winner · Best Technical Lead'],
  ['Avzdax Hackathon winner'],
  ['TMO Foundation Hackathon winner · Classence', '/about/wins#tmo'],
  ['Microsoft AI4Telco winner', '/about/wins#ai4telco'],
  ['TrueWire · SandBox Challenge finalist, AI and Democracy Forum 2026', '/work/truewire'],
  ['Top 5 · AMSUL Ideathon · VoxCare'],
  ['Top 20 · Zecathon'],
  ['Semi-finalist · DARE Nigeria'],
  ['President · Be-Mint Empowerment Program'],
]

export const moments = [
  { ...img(zecathon, 'The team at Zecathon 6.0', 900, 600), caption: 'Zecathon 6.0 · Top 20 finalist' },
  { ...img(beMint, 'At the Be-MINT 2.0 handover ceremony', 900, 1200), caption: 'Be-MINT 2.0 · Handover ceremony' },
  { ...img(allonMomentPitch, 'Pitching to the judges at the All On @10 Hackathon', 900, 600), caption: 'All On @10 Hackathon · Pitching to the judges' },
  { ...img(allonMomentTeam, 'The Watt Warriors team at the All On @10 Hackathon', 900, 405), caption: 'All On @10 Hackathon · Team Watt Warriors' },
]
