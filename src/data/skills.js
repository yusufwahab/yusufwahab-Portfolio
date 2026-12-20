// Pulled directly from the stacks used across shipped projects — no
// proficiency scores or invented tools. See BUILD_SPEC.md §4.1 (C) and §4.4.

// One shared data source for the home "Capabilities" strip and About "Technical
// capabilities". Groups in order: Frontend, Backend, Mobile, Data & AI, Payments & Comms,
// Testing & Quality. Each group has a short `items` list (home) and a fuller `detail` list (About).
export const skillGroups = [
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'TanStack Query'],
    detail: [
      'React (18/19)',
      'Next.js',
      'TypeScript',
      'Vite',
      'React Router',
      'Zustand',
      'TanStack Query',
      'Redux',
      'Tailwind CSS',
      'Framer Motion',
      'Recharts',
      'D3.js',
      'react-leaflet / Leaflet',
    ],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express', 'FastAPI', 'Python', 'Alembic', 'WebAuthn'],
    detail: [
      'Node.js',
      'Express',
      'FastAPI (Python)',
      'Python',
      'SQLAlchemy',
      'Alembic',
      'Pydantic',
      'WebAuthn',
      'REST API design',
    ],
  },
  {
    label: 'Mobile',
    items: ['React Native', 'Expo', 'Flutter', 'Dart'],
    detail: ['React Native', 'Expo', 'React Navigation', 'Flutter', 'Dart'],
  },
  {
    label: 'Data & AI',
    items: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'Neo4j AuraDB', 'Redis', 'Amazon Bedrock', 'scikit-learn', 'Modal', 'N-ATLAS speech models'],
    detail: [
      'PostgreSQL',
      'MongoDB',
      'DynamoDB',
      'Neo4j AuraDB (graph)',
      'Redis',
      'Amazon Bedrock (Claude Haiku)',
      'Groq LLM API',
      'scikit-learn (Isolation Forest)',
      'Celery (async workers)',
      'Modal (model serving)',
      'N-ATLAS speech models',
    ],
  },
  {
    label: 'Payments & Comms',
    items: ['Flutterwave', 'Paystack', 'Nomba', 'Squad', 'Brevo', 'Formspree'],
    detail: ['Flutterwave', 'Paystack', 'Nomba', 'Squad', 'Brevo', 'Formspree'],
  },
  {
    label: 'Testing & Quality',
    items: ['Playwright', 'Vitest', 'Pytest', 'axe accessibility checks', 'GitHub Actions CI', 'ESLint', 'Ruff', 'mypy'],
    detail: ['Playwright', 'Vitest', 'Pytest', 'axe accessibility checks', 'GitHub Actions CI', 'ESLint', 'Ruff', 'mypy'],
  },
  {
    label: 'Cloud & Infra',
    items: ['AWS Lambda', 'API Gateway', 'Kinesis', 'EventBridge', 'DigitalOcean', 'Supabase'],
    detail: [
      'AWS Lambda',
      'API Gateway (HTTP + WebSocket)',
      'Kinesis',
      'EventBridge',
      'SNS',
      'S3',
      'CloudWatch',
      'CloudFormation / Serverless Framework',
      'DigitalOcean App Platform',
      'Vercel',
      'Supabase',
    ],
  },
]

export const capabilities = skillGroups.map((g) => ({ label: g.label, items: g.items }))
export const technicalCapabilities = skillGroups.map((g) => ({ label: g.label, items: g.detail }))
