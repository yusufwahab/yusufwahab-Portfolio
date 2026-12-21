import { useCallback, useEffect, useRef, useState } from 'react'
import facts from '../../backend/facts.json'
import { reply } from '../lib/match'

const API = import.meta.env.VITE_ASK_API_URL?.replace(/\/$/, '')
const MAX_MS = 8000
// Problems worth telling the visitor about, instead of falling back.
const SHOWABLE = [400, 422, 429]

const speech = () => window.speechSynthesis

function speak(text) {
  if (!speech()) return
  speech().cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  const voice = speech()
    .getVoices()
    .find((v) => v.lang.replace('_', '-') === 'en-NG')
  if (voice) utterance.voice = voice
  utterance.lang = voice ? 'en-NG' : 'en'
  speech().speak(utterance)
}

async function call(path, init) {
  const res = await fetch(`${API}${path}`, { ...init, signal: AbortSignal.timeout(30000) })
  const body = await res.json().catch(() => ({}))
  if (res.ok) return body
  if (SHOWABLE.includes(res.status)) return { answer: body.detail ?? 'Please try again.', links: [] }
  throw new Error(`ask failed: ${res.status}`)
}

export function useAsk() {
  const [state, setState] = useState('idle') // idle | listening | thinking | answer
  const [result, setResult] = useState(null)
  const [chips, setChips] = useState(false)
  const [muted, setMuted] = useState(() => sessionStorage.getItem('ask-muted') === '1')
  const mutedRef = useRef(muted)
  const stopRef = useRef(null) // stops the current recording or recognition
  const timer = useRef(null)
  const run = useRef(0) // bumps whenever a new question starts or the page changes

  const cancel = useCallback(() => {
    run.current += 1
    clearTimeout(timer.current)
    stopRef.current?.()
    stopRef.current = null
    speech()?.cancel()
  }, [])

  useEffect(() => cancel, [cancel])

  // Wake the free host before the visitor taps. Failures do not matter.
  useEffect(() => {
    if (API) fetch(`${API}/health`).catch(() => {})
  }, [])

  const show = useCallback((data) => {
    setResult(data)
    setState('answer')
    if (!mutedRef.current) speak(data.answer)
  }, [])

  const unavailable = useCallback(() => {
    setChips(true)
    setState('idle')
  }, [])

  const askText = useCallback(
    async (text, id = run.current) => {
      setState('thinking')
      let data
      try {
        if (!API) throw new Error('no backend')
        data = await call('/ask-text', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text }),
        })
      } catch {
        data = reply(facts, text)
      }
      if (id === run.current) show({ transcript: text, ...data })
    },
    [show]
  )

  const recognise = useCallback(
    (id) => {
      const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
      if (!Recognition) return unavailable()
      const rec = new Recognition()
      let heard = false
      rec.lang = 'en-NG'
      rec.onresult = (e) => {
        heard = true
        if (id === run.current) askText(e.results[0][0].transcript, id)
      }
      rec.onend = () => {
        clearTimeout(timer.current)
        if (!heard && id === run.current) unavailable()
      }
      try {
        rec.start()
      } catch {
        return unavailable()
      }
      stopRef.current = () => rec.stop()
      timer.current = setTimeout(() => rec.stop(), MAX_MS)
      setState('listening')
    },
    [askText, unavailable]
  )

  const record = useCallback(
    async (id) => {
      let stream
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      } catch {
        return unavailable()
      }
      const release = () => stream.getTracks().forEach((t) => t.stop())
      if (id !== run.current) return release()

      const recorder = new MediaRecorder(stream, { audioBitsPerSecond: 64000 })
      const parts = []
      recorder.ondataavailable = (e) => parts.push(e.data)
      recorder.onstop = async () => {
        clearTimeout(timer.current)
        release()
        if (id !== run.current) return
        setState('thinking')
        const blob = new Blob(parts, { type: recorder.mimeType })
        const form = new FormData()
        form.append('audio', blob, blob.type.includes('mp4') ? 'q.mp4' : 'q.webm')
        try {
          const data = await call('/ask', { method: 'POST', body: form })
          if (id === run.current) show(data)
        } catch {
          if (id === run.current) recognise(id)
        }
      }
      recorder.start()
      stopRef.current = () => recorder.state !== 'inactive' && recorder.stop()
      timer.current = setTimeout(() => stopRef.current?.(), MAX_MS)
      setState('listening')
    },
    [recognise, show, unavailable]
  )

  const tap = useCallback(() => {
    if (state === 'listening') return stopRef.current?.()
    if (state === 'thinking') return
    cancel()
    setResult(null)
    if (API && window.MediaRecorder && navigator.mediaDevices?.getUserMedia) record(run.current)
    else recognise(run.current)
  }, [state, cancel, record, recognise])

  const chip = useCallback(
    (text) => {
      cancel()
      askText(text, run.current)
    },
    [cancel, askText]
  )

  const reset = useCallback(() => {
    cancel()
    setResult(null)
    setState('idle')
  }, [cancel])

  const toggleMute = useCallback(() => {
    const next = !mutedRef.current
    mutedRef.current = next
    setMuted(next)
    sessionStorage.setItem('ask-muted', next ? '1' : '0')
    if (next) speech()?.cancel()
  }, [])

  return { state, result, chips, muted, tap, chip, reset, toggleMute }
}
