// Plays recorded clips through one <audio> element, so a single tap unlocks sound for later answers.
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='

let audio
let queue = []
let listener = () => {}

function element() {
  if (audio) return audio
  audio = new Audio()
  audio.preload = 'auto'
  audio.addEventListener('ended', () => {
    if (audio.src.startsWith('data:')) return
    if (queue.length) start(queue.shift())
    else listener(false)
  })
  return audio
}

function start(src) {
  const el = element()
  el.src = src
  el.play().then(
    () => listener(true),
    (error) => {
      if (error.name !== 'AbortError') listener(false)
    }
  )
}

// Call from a click: browsers only allow sound that a visitor started.
export function unlock() {
  const el = element()
  el.src = SILENCE
  el.play().catch(() => {})
}

export function play(sources, onChange = () => {}) {
  stop()
  if (!sources?.length) return
  listener = onChange
  const [first, ...rest] = sources
  queue = rest
  start(first)
}

export const time = () => audio?.currentTime ?? 0

export function stop() {
  queue = []
  audio?.pause()
  listener(false)
  listener = () => {}
}
