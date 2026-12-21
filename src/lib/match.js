// Browser copy of the matching rules in backend/main.py, used when the backend is unreachable.
const STOP = new Set(
  'a an the is are was were do does did you your i me my to of for in on at and or it this that what how can tell about with have has be been from as by'.split(' ')
)

const toks = (s) => (s.toLowerCase().match(/[a-z0-9@+-]+/g) ?? []).filter((w) => !STOP.has(w))
const stem = (w) => (w.length > 4 && w.endsWith('s') ? w.slice(0, -1) : w)

function best(data, text) {
  if (/^\s*(who are you|who is this|who am i talking to)\W*$/.test(text.toLowerCase())) {
    return data.facts.find((f) => f.id === 'who')
  }
  const q = ` ${toks(text).join(' ')} `
  const words = new Set(toks(text).map(stem))
  let top = null
  let score = 0
  for (const fact of data.facts) {
    let s = 0
    for (const keyword of fact.keywords) {
      const kt = toks(keyword).map(stem)
      if (!kt.length) continue
      if (kt.length > 1 && q.includes(` ${toks(keyword).join(' ')} `)) s += 3 * kt.length
      else if (kt.every((w) => words.has(w))) s += 2 * kt.length
    }
    if (s > score) {
      top = fact
      score = s
    }
  }
  return score >= 2 ? top : null
}

export function reply(data, transcript) {
  const fact = best(data, transcript)
  const links = fact ? fact.links : data.fallback_links
  return {
    id: fact?.id ?? 'fallback',
    transcript,
    answer: fact ? fact.answer : data.fallback,
    links: links.map(([label, href]) => ({ label, href })),
  }
}
