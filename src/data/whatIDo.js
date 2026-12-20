// "What I do": four strengths, shown on Home and (compact) on About.
// `proof` entries with a slug link to the project page; `to` links elsewhere.
export const whatIDo = [
  {
    title: 'Frontend',
    description: 'Fast, accessible interfaces that work on cheap phones and slow networks.',
    proof: [
      { label: 'Kampus Trade', slug: 'kampus-trade' },
      { label: 'Classence', slug: 'classence' },
      { label: 'VoxCare', slug: 'voxcare' },
    ],
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'installable web apps (PWA)', 'accessibility checks with axe'],
  },
  {
    title: 'Backend',
    description: 'APIs, databases and payments that hold up: ledgers, webhooks, idempotency and migrations.',
    proof: [
      { label: 'Kampus Trade', slug: 'kampus-trade' },
      { label: 'Avenza', slug: 'avenza' },
      { label: 'Swift Settle', slug: 'swift-settle' },
      { label: 'RentStack', slug: 'rentstack' },
    ],
    tools: ['FastAPI', 'Node.js', 'Express', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Flutterwave', 'Paystack', 'Nomba', 'Squad'],
  },
  {
    title: 'Mobile',
    description: 'Cross-platform apps with real payments and backend integration.',
    // Proof is the Experience list: GafGas LPG delivery apps and The Mastermind Network community app.
    // Do not use Raoatech as proof. Do not claim App Store or Play Store releases.
    // TODO(owner): add app links or screenshots (and decide which mobile app to feature as a project).
    proof: [{ label: 'GafGas and The Mastermind Network (see Experience)', to: '/about#experience' }],
    tools: ['React Native', 'Expo', 'Flutter', 'Flutterwave'],
  },
  {
    title: 'Applied AI',
    description: 'Voice, speech and learning systems built into real products.',
    proof: [
      { label: 'Beta', slug: 'beta' },
      { label: 'Avenza', slug: 'avenza' },
      { label: 'VoxCare', slug: 'voxcare' },
      { label: 'Classence', slug: 'classence' },
    ],
    tools: ['N-ATLAS speech models on Modal', 'WebAuthn voice-banking flow', 'Bayesian Knowledge Tracing', 'edge AI on Raspberry Pi'],
  },
]
