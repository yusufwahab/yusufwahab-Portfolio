import aisc from '../assets/achievements/ai-startup-challenge-2026-forte-cheque.webp'
import nextHorizon from '../assets/achievements/next-horizon-2026-certificate.webp'
import thrive1 from '../assets/achievements/thrive-in-tech-6-veltrix-1.webp'
import thrive2 from '../assets/achievements/thrive-in-tech-6-veltrix-2.webp'
import thriveStage from '../assets/achievements/thrive-in-tech-6-veltrix-stage.webp'
import pidecCheque from '../assets/achievements/pidec-2nd-runner-up-cheque.webp'
import pidecStage from '../assets/achievements/pidec-stage.webp'
import forgePitch from '../assets/achievements/access-youth-tech-forge-pitch.webp'
import forgeTeam from '../assets/achievements/access-youth-tech-forge-team.webp'
import zecathon from '../assets/moments/zecathon.webp'
import beMint from '../assets/moments/be-mint.webp'
import allonPitch from '../assets/moments/allon-pitch.webp'
import allonTeam from '../assets/moments/allon-team.webp'

const img = (src, alt, width, height) => ({ src, alt, width, height })

export const awards = [
  {
    when: '8 Dec 2026',
    title: 'AI Startup Challenge 2026',
    rank: '2nd runner-up',
    body: 'Avenza, Team Forte. Organised by AI-i-Nigeria and sponsored by Flutterwave. Afterwards the team was invited to Flutterwave’s office to pitch Avenza.',
    photos: [img(aisc, 'Team Forte with the cheque at the AI Startup Challenge 2026', 815, 1800)],
  },
  {
    when: '28 – 29 Nov 2026',
    title: 'Next Horizon Hackathon 2026',
    rank: 'Thematic Award, Open Innovation',
    body: 'Avenza. Organised by the International Enterprise and Innovation Society, Florida. One of 7 teams awarded from 116 entries.',
    photos: [img(nextHorizon, 'Next Horizon 2026 Thematic Award certificate', 965, 1249)],
  },
  {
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
    when: '2026',
    title: 'Access Youth Tech Forge',
    rank: 'Top 10 finalist',
    body: 'Pitched Avenza at Africa’s Most Ambitious Hackathon, organised by Access Bank and Africa Fintech Foundry.',
    photos: [
      img(forgePitch, 'Pitching at Access Youth Tech Forge 2026', 1200, 800),
      img(forgeTeam, 'Team Forte at Access Youth Tech Forge 2026', 1200, 800),
    ],
  },
]

export const also = [
  'AI4Telco winner · Microsoft AI Skills Week',
  'Best Technical Lead · All On @10',
  'Top 5 · AMSUL Ideathon · VoxCare',
  'Top 20 · Zecathon',
  'Semi-finalist · DARE Nigeria',
  'President · Be-Mint Empowerment Program',
  'UNILAG Engineering Coding Challenge (ECX)',
]

export const moments = [
  { ...img(zecathon, 'The team at Zecathon 6.0', 900, 600), caption: 'Zecathon 6.0 · Top 20 finalist' },
  { ...img(beMint, 'At the Be-MINT 2.0 handover ceremony', 900, 1200), caption: 'Be-MINT 2.0 · Handover ceremony' },
  { ...img(allonPitch, 'Pitching to the judges at the All On @10 Hackathon', 900, 600), caption: 'All On @10 Hackathon · Pitching to the judges' },
  { ...img(allonTeam, 'The Watt Warriors team at the All On @10 Hackathon', 900, 405), caption: 'All On @10 Hackathon · Team Watt Warriors' },
]
