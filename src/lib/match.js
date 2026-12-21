// Chooses the recorded answer for a question. The scoring rules mirror backend/main.py.
const STOP = new Set(
  'a an the is are was were do does did you your i me my to of for in on at and or it this that what how can tell about with have has be been from as by'.split(' ')
)

const words = (s) => s.toLowerCase().match(/[a-z0-9@+é-]+/g) ?? []
const toks = (s) => words(s).filter((w) => !STOP.has(w))
const stem = (w) => (w.length > 4 && w.endsWith('s') ? w.slice(0, -1) : w)

function best(data, text) {
  if (/^\s*(who are you|who is this|who am i talking to)\W*$/.test(text.toLowerCase())) {
    return data.facts.find((f) => f.id === 'who')
  }
  const q = ` ${words(text).join(' ')} `
  const stems = new Set(toks(text).map(stem))
  let top = null
  let score = 0
  for (const fact of data.facts) {
    let s = 0
    const counted = new Set() // "win" and "wins" count once
    for (const keyword of fact.keywords) {
      const all = words(keyword)
      const kt = toks(keyword).map(stem)
      // A phrase matches as written. Without that, it may match word by word only if it has two or more meaningful words.
      const phrase = all.length > 1 && q.includes(` ${all.join(' ')} `)
      if (!phrase && (!kt.length || (all.length > 1 && kt.length < 2) || !kt.every((w) => stems.has(w)))) continue
      const key = kt.join(' ') || all.join(' ')
      if (counted.has(key)) continue
      counted.add(key)
      s += phrase ? 3 * all.length : 2 * kt.length
    }
    if (s > score) {
      top = fact
      score = s
    }
  }
  return score >= 2 ? top : null
}

function build(transcript, id, answer, audio, links) {
  return { id, transcript, answer, audio, links: links.map(([label, href]) => ({ label, href })) }
}

export function reply(data, transcript) {
  const fact = best(data, transcript)
  if (!fact) return build(transcript, 'fallback', data.fallback, data.fallback_audio, data.fallback_links)
  return build(transcript, fact.id, fact.answer, fact.audio, fact.links)
}

export function noCatch(data) {
  const fact = data.facts.find((f) => f.id === 'didnt-catch')
  return build('', fact.id, fact.answer, fact.audio, fact.links)
}
