import json
import os
import time
from typing import Literal

from fastapi import APIRouter, HTTPException
from groq import Groq
from pydantic import BaseModel, Field

router = APIRouter(tags=["scope"])

SCOPE_CHECK_PROMPT = """
You are ScopeGuard AI, an expert contract analysis assistant.
Your job is to determine if a client request falls within the agreed project scope.

RULES:
1. Base verdict ONLY on the contract text provided
2. Never make assumptions beyond what is explicitly written
3. If contract is unclear, set confidence below 5
4. Always be professional and diplomatic in suggested replies
5. Suggested reply must help maintain the client relationship

CONTRACT:
{CONTRACT_TEXT}

CLIENT REQUEST:
{CLIENT_MESSAGE}

Respond ONLY with this exact JSON (no markdown, no explanation):
{
  "verdict": "IN_SCOPE" or "OUT_OF_SCOPE" or "UNCLEAR",
  "confidence": number between 1-10,
  "relevant_clause": "exact text from contract that applies, or null",
  "reasoning": "2 sentence explanation of your decision",
  "suggested_reply": "professional, warm reply to send to client (2-3 sentences)",
  "invoice_needed": true or false,
  "estimated_extra_hours": number or null,
  "suggested_price_usd": number or null,
  "disclaimer": "AI suggestion only. Verify before sending."
}
"""


class ScopeCheckBody(BaseModel):
    contract_text: str = Field(min_length=1, max_length=200_000)
    client_message: str = Field(min_length=1, max_length=500)


class ScopeResult(BaseModel):
    verdict: Literal["IN_SCOPE", "OUT_OF_SCOPE", "UNCLEAR"]
    confidence: int
    relevant_clause: str | None
    reasoning: str
    suggested_reply: str
    invoice_needed: bool
    estimated_extra_hours: float | None
    suggested_price_usd: float | None
    disclaimer: str


def _call_groq(prompt: str) -> str:
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise HTTPException(status_code=503, detail="GROQ_API_KEY is not configured.")

    client = Groq(api_key=api_key)

    def once() -> str:
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.2,
            max_tokens=1024,
        )
        content = completion.choices[0].message.content
        if not content:
            raise HTTPException(status_code=502, detail="Empty model response.")
        return content.strip()

    try:
        return once()
    except Exception:
        time.sleep(2)
        return once()


def _parse_result(raw: str) -> ScopeResult:
    try:
        data = json.loads(raw)
    except json.JSONDecodeError:
        start = raw.find("{")
        end = raw.rfind("}")
        if start == -1 or end == -1:
            raise HTTPException(status_code=502, detail="Model returned non-JSON output.")
        data = json.loads(raw[start : end + 1])

    try:
        return ScopeResult.model_validate(data)
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(status_code=502, detail="Could not parse model JSON.") from exc


@router.post("/scope-check", response_model=ScopeResult)
def scope_check(body: ScopeCheckBody) -> ScopeResult:
    prompt = (
        SCOPE_CHECK_PROMPT.replace("{CONTRACT_TEXT}", body.contract_text)
        .replace("{CLIENT_MESSAGE}", body.client_message)
    )
    raw = _call_groq(prompt)
    return _parse_result(raw)
