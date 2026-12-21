import sys
from pathlib import Path
from types import SimpleNamespace

import pytest
from fastapi import HTTPException

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import main  # noqa: E402

ANSWERS = {f["id"]: f["answer"] for f in main.DATA["facts"]} | {"fallback": main.DATA["fallback"]}


@pytest.mark.parametrize(
    "question,fact_id",
    [
        ("Show me your fintech work", "other-projects"),
        ("What have you won?", "wins"),
        ("How do you win?", "winning-advice"),
        ("Any tips for winning hackathons?", "winning-advice"),
        ("Are you available?", "available"),
        ("Do you build mobile apps?", "stack"),
        ("Tell me about Avenza", "avenza"),
        ("Did you win anything with Avenza?", "avenza"),
        ("What is Classence?", "classence"),
        ("What's your stack?", "stack"),
        ("Where did you study?", "education"),
        ("Who are you?", "who"),
        ("Why software?", "why-software"),
        ("What have you built?", "other-projects"),
        ("Do you work remotely?", "remote"),
        ("Why should we hire you?", "why-hire"),
        ("Are you AI?", "how-this-works"),
        ("Can I see your CV?", "cv"),
        ("Tell me about your community work", "community"),
        ("What is the weather today?", "fallback"),
    ],
)
def test_matcher(question, fact_id):
    assert main.reply(question)["answer"] == ANSWERS[fact_id]


def request(ip):
    return SimpleNamespace(headers={"x-forwarded-for": ip}, client=None)


def test_rate_limit_per_minute():
    main._hits.clear()
    for _ in range(8):
        main.limit(request("10.0.0.1"))
    with pytest.raises(HTTPException) as err:
        main.limit(request("10.0.0.1"))
    assert err.value.status_code == 429
    main.limit(request("10.0.0.2"))  # other visitors are unaffected


def test_rate_limit_per_day(monkeypatch):
    main._hits.clear()
    now = [1_000_000.0]
    monkeypatch.setattr(main.time, "time", lambda: now[0])
    for _ in range(120):
        main.limit(request("10.0.0.3"))
        now[0] += 61
    with pytest.raises(HTTPException):
        main.limit(request("10.0.0.3"))


def test_ask_audio_with_groq_mocked(monkeypatch):
    from fastapi.testclient import TestClient

    class FakeGroq:
        def __init__(self, **kwargs):
            pass

        async def __aenter__(self):
            return self

        async def __aexit__(self, *args):
            return False

        async def post(self, *args, **kwargs):
            return SimpleNamespace(raise_for_status=lambda: None, json=lambda: {"text": "What have you won?"})

    main._hits.clear()
    monkeypatch.setattr(main, "GROQ_KEY", "test-key")
    monkeypatch.setattr(main.httpx, "AsyncClient", FakeGroq)
    client = TestClient(main.app)
    res = client.post("/ask", files={"audio": ("q.webm", b"0" * 2000, "audio/webm")})
    assert res.status_code == 200
    assert res.json()["answer"] == ANSWERS["wins"]
