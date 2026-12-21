"""Ask-the-site backend for abdulwahab.yabvil.com.

POST /ask  (multipart: audio file)  -> Groq Whisper -> match facts.json -> answer
POST /ask-text (json: {"text": "..."}) -> match facts.json -> answer (used when the browser transcribes itself)
GET  /health  -> warm-up ping

Nothing is stored: audio is held in memory only for the length of the request, and no questions are logged.
"""
import json, os, re, time
from collections import defaultdict, deque
from pathlib import Path

import httpx
from fastapi import FastAPI, File, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

ALLOWED = [o.strip() for o in os.environ.get("ALLOWED_ORIGINS", "https://abdulwahab.yabvil.com").split(",") if o.strip()]
GROQ_KEY = os.environ.get("GROQ_API_KEY", "")
GROQ_MODEL = os.environ.get("GROQ_MODEL", "whisper-large-v3")
MAX_AUDIO = 1_500_000  # bytes, about 12 seconds of browser audio
MIN_SCORE = 2.0

DATA = json.loads((Path(__file__).parent / "facts.json").read_text(encoding="utf-8"))
HINT = "Avenza, Beta, Kampus Trade, VoxCare, Classence, VERA, Yabvil, ResultCrest, ClueQuest, Flutterwave, FastAPI, React Native, Next Horizon, Thrive-In-Tech, Abdulwahab"

app = FastAPI(title="Ask the site", docs_url=None, redoc_url=None)
app.add_middleware(CORSMiddleware, allow_origins=ALLOWED, allow_methods=["GET", "POST"], allow_headers=["*"])

_hits = defaultdict(deque)


def limit(request: Request, per_minute=8, per_day=120):
    ip = (request.headers.get("x-forwarded-for") or request.client.host or "x").split(",")[0].strip()
    now = time.time()
    q = _hits[ip]
    while q and now - q[0] > 86400:
        q.popleft()
    recent = sum(1 for t in q if now - t < 60)
    if recent >= per_minute or len(q) >= per_day:
        raise HTTPException(429, "Too many questions. Please try again in a minute.")
    q.append(now)


STOP = set("a an the is are was were do does did you your i me my to of for in on at and or it this that what how can tell about with have has be been from as by".split())


def toks(s):
    return [w for w in re.findall(r"[a-z0-9@+-]+", s.lower()) if w not in STOP]


def stem(w):
    return w[:-1] if len(w) > 4 and w.endswith("s") else w


def best(text):
    if re.fullmatch(r"\s*(who are you|who is this|who am i talking to)\W*", text.lower()):
        f = next(x for x in DATA["facts"] if x["id"] == "who")
        return f["answer"], f["links"]
    q = " " + " ".join(toks(text)) + " "
    qs = {stem(w) for w in toks(text)}
    top, score = None, 0.0
    for f in DATA["facts"]:
        s = 0.0
        for k in f["keywords"]:
            kt = [stem(w) for w in toks(k)]
            if not kt:
                continue
            if len(kt) > 1 and " " + " ".join(toks(k)) + " " in q:
                s += 3.0 * len(kt)
            elif all(w in qs for w in kt):
                s += 2.0 * len(kt)
        if s > score:
            top, score = f, s
    if top and score >= MIN_SCORE:
        return top["answer"], top["links"]
    return DATA["fallback"], DATA["fallback_links"]


def reply(transcript):
    a, links = best(transcript)
    return {"transcript": transcript, "answer": a, "links": [{"label": l, "href": h} for l, h in links]}


class TextIn(BaseModel):
    text: str


@app.get("/health")
def health():
    return {"ok": True}


@app.post("/ask-text")
def ask_text(body: TextIn, request: Request):
    limit(request)
    return reply(body.text[:300])


@app.post("/ask")
async def ask(request: Request, audio: UploadFile = File(...)):
    limit(request)
    if not GROQ_KEY:
        raise HTTPException(503, "Voice is unavailable right now.")
    raw = await audio.read(MAX_AUDIO + 1)
    if len(raw) > MAX_AUDIO or len(raw) < 800:
        raise HTTPException(400, "Audio too long or too short.")
    try:
        async with httpx.AsyncClient(timeout=20) as c:
            r = await c.post(
                "https://api.groq.com/openai/v1/audio/transcriptions",
                headers={"Authorization": f"Bearer {GROQ_KEY}"},
                data={"model": GROQ_MODEL, "language": "en", "temperature": "0", "response_format": "json", "prompt": HINT},
                files={"file": (audio.filename or "q.webm", raw, audio.content_type or "audio/webm")},
            )
        r.raise_for_status()
        text = r.json().get("text", "").strip()
    except Exception:
        raise HTTPException(503, "Voice is unavailable right now.")
    if not text:
        raise HTTPException(422, "I couldn't hear that. Please try again.")
    return reply(text[:300])
