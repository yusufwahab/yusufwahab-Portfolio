import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { reply } from '../src/lib/match.js'

const facts = JSON.parse(readFileSync(new URL('../backend/facts.json', import.meta.url), 'utf8'))

const CASES = [
  ['Show me your fintech work', 'fintech'],
  ['What have you won?', 'wins'],
  ['Are you available?', 'available'],
  ['Do you build mobile apps?', 'mobile'],
  ['Tell me about Avenza', 'avenza'],
  ["What's your stack?", 'stack'],
  ['Where did you study?', 'education'],
  ['Who are you?', 'who'],
  ['What is the weather today?', 'fallback'],
]

for (const [question, id] of CASES) {
  test(question, () => assert.equal(reply(facts, question).id, id))
}
