# Ask the site: backend

Transcribes a short voice question (Groq Whisper). The site uses the transcript to pick one of the
recorded answers listed in `facts.json`; typed questions are matched in the browser and never reach
this service.

Each entry in `facts.json` has its trigger phrases, the caption (`answer`), the recordings in
`public/voice/` to play, and links. To change an answer, replace the recording and its caption.
No audio or question is stored or logged.

## Run locally

```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
export GROQ_API_KEY=...            # PowerShell: $env:GROQ_API_KEY="..."
export ALLOWED_ORIGINS=http://localhost:5173
uvicorn main:app --reload
```

Then start the site with `VITE_ASK_API_URL=http://localhost:8000` in `.env.local`.

## Try it

```bash
curl http://localhost:8000/health
curl -F audio=@sample.webm http://localhost:8000/ask
curl -H "Content-Type: application/json" -d '{"text":"What have you won?"}' http://localhost:8000/ask-text
```

## Environment variables

| Name | Purpose |
|---|---|
| `GROQ_API_KEY` | Needed for `/ask`. Without it `/ask` returns 503 and the site falls back. |
| `ALLOWED_ORIGINS` | Comma-separated origins allowed by CORS. Default: `https://abdulwahab.yabvil.com`. |
| `GROQ_MODEL` | Optional. Default `whisper-large-v3`. |

## Tests

```bash
pip install pytest
pytest
```

## Deploy to Vercel

The backend is its own Vercel project, built from the same repository as the site.

1. In Vercel, choose **Add New > Project** and import this repository again.
2. Set **Root Directory** to `backend`. Vercel finds the FastAPI `app` in `main.py`.
3. Add the environment variables `GROQ_API_KEY` and
   `ALLOWED_ORIGINS=https://abdulwahab.yabvil.com`, then deploy.
4. Check that `https://<backend-project>.vercel.app/health` responds.
5. In the site's Vercel project, set `VITE_ASK_API_URL` to
   `https://<backend-project>.vercel.app` and redeploy. Vite reads it at build time.

The rate limiter keeps its counts in memory, so on Vercel each function instance counts
separately and the limits are approximate.
