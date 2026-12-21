export const layers = [
  { name: 'Frontend', dir: 'frontend', tools: ['React 18/19', 'Next.js', 'TypeScript', 'Vite', 'React Router', 'Zustand', 'TanStack Query', 'Redux', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'D3.js', 'react-leaflet / Leaflet'] },
  { name: 'Backend', dir: 'backend', tools: ['Node.js', 'Express', 'FastAPI', 'Python', 'SQLAlchemy', 'Alembic', 'Pydantic', 'WebAuthn', 'REST API design'] },
  { name: 'Mobile', dir: 'mobile', tools: ['React Native', 'Expo', 'React Navigation', 'Flutter', 'Dart'] },
  { name: 'Data and AI', dir: 'data-ai', tools: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'Neo4j AuraDB', 'Redis', 'Amazon Bedrock (Claude Haiku)', 'Groq LLM API', 'scikit-learn (Isolation Forest)', 'Celery (async workers)', 'Modal (model serving)', 'N-ATLAS speech models'] },
  { name: 'Payments and comms', dir: 'payments', tools: ['Flutterwave', 'Paystack', 'Nomba', 'Squad', 'Brevo', 'Formspree'] },
  { name: 'Testing and quality', dir: 'quality', tools: ['Playwright', 'Vitest', 'Pytest', 'axe accessibility checks', 'GitHub Actions CI', 'ESLint', 'Ruff', 'mypy'] },
  { name: 'Cloud and infra', dir: 'cloud', tools: ['AWS Lambda', 'API Gateway', 'Kinesis', 'EventBridge', 'SNS', 'S3', 'CloudWatch', 'CloudFormation / Serverless Framework', 'DigitalOcean App Platform', 'Vercel', 'Supabase'] },
]

export const toolCount = layers.reduce((n, l) => n + l.tools.length, 0)
