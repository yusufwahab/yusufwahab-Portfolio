import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { reply } from '../src/lib/match.js'

const facts = JSON.parse(readFileSync(new URL('../backend/facts.json', import.meta.url), 'utf8'))

const CASES = [
  ['Show me your fintech work', 'other-projects'],
  ['What have you won?', 'wins'],
  ['How do you win?', 'winning-advice'],
  ['Any tips for winning hackathons?', 'winning-advice'],
  ['Are you available?', 'available'],
  ['Do you build mobile apps?', 'stack'],
  ['Tell me about Avenza', 'avenza'],
  ['Did you win anything with Avenza?', 'avenza'],
  ['What is Classence?', 'classence'],
  ["What's your stack?", 'stack'],
  ['Where did you study?', 'education'],
  ['Who are you?', 'who'],
  ['Why software?', 'why-software'],
  ['What have you built?', 'other-projects'],
  ['Do you work remotely?', 'remote'],
  ['Why should we hire you?', 'why-hire'],
  ['Are you AI?', 'how-this-works'],
  ['Can I see your CV?', 'cv'],
  ['Tell me about your community work', 'community'],
  ['What is TrueWire?', 'truewire'],
  ['Do you do anything about fake news?', 'truewire'],
  ['Did Classence win anything?', 'tmo'],
  ['Tell me about AI4Telco', 'ai4telco'],
  ['What is the weather today?', 'fallback'],
]

for (const [question, id] of CASES) {
  test(question, () => assert.equal(reply(facts, question).id, id))
}

test('every recording exists', () => {
  const files = [...facts.fallback_audio, ...facts.facts.flatMap((f) => f.audio), '/voice/intro.mp3']
  for (const file of files) assert.ok(existsSync(new URL(`../public${file}`, import.meta.url)), file)
})
