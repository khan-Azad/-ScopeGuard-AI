import Groq from "groq-sdk";

export const SCOPE_CHECK_PROMPT = `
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
`;

export type ScopeVerdict = "IN_SCOPE" | "OUT_OF_SCOPE" | "UNCLEAR";

export type ScopeCheckResult = {
  verdict: ScopeVerdict;
  confidence: number;
  relevant_clause: string | null;
  reasoning: string;
  suggested_reply: string;
  invoice_needed: boolean;
  estimated_extra_hours: number | null;
  suggested_price_usd: number | null;
  disclaimer: string;
};

function buildPrompt(contractText: string, clientMessage: string): string {
  return SCOPE_CHECK_PROMPT.replace("{CONTRACT_TEXT}", contractText).replace(
    "{CLIENT_MESSAGE}",
    clientMessage
  );
}

const MAX_WORDS = 8000;

function chunkContractByWords(contractText: string): string[] {
  const words = contractText.trim().split(/\s+/);
  if (words.length <= MAX_WORDS) {
    return [contractText];
  }
  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += MAX_WORDS) {
    chunks.push(words.slice(i, i + MAX_WORDS).join(" "));
  }
  return chunks;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function runScopeCheck(
  contractText: string,
  clientMessage: string
): Promise<ScopeCheckResult> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("AI service is not configured. Please try again later.");
  }

  const groq = new Groq({ apiKey });
  const chunks = chunkContractByWords(contractText);
  const combinedContract =
    chunks.length > 1
      ? chunks
          .map((c, idx) => `--- CONTRACT SECTION ${idx + 1}/${chunks.length} ---\n${c}`)
          .join("\n\n")
      : chunks[0] ?? "";

  const prompt = buildPrompt(combinedContract, clientMessage);

  const attempt = async (): Promise<string> => {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.2,
      max_tokens: 1024,
    });
    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("Empty response from AI.");
    }
    return content.trim();
  };

  let raw: string;
  try {
    raw = await attempt();
  } catch {
    await sleep(2000);
    try {
      raw = await attempt();
    } catch {
      throw new Error(
        "The AI service timed out. Please wait a moment and try again."
      );
    }
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        parsed = JSON.parse(jsonMatch[0]);
      } catch {
        throw new Error(
          "We could not read the AI response. Please try again with shorter text."
        );
      }
    } else {
      throw new Error(
        "We could not read the AI response. Please try again with shorter text."
      );
    }
  }

  if (!parsed || typeof parsed !== "object") {
    throw new Error("Invalid AI response shape.");
  }

  const obj = parsed as Record<string, unknown>;

  const verdict = obj.verdict;
  if (
    verdict !== "IN_SCOPE" &&
    verdict !== "OUT_OF_SCOPE" &&
    verdict !== "UNCLEAR"
  ) {
    throw new Error("Invalid verdict from AI.");
  }

  const confidence = Number(obj.confidence);
  if (!Number.isFinite(confidence) || confidence < 1 || confidence > 10) {
    throw new Error("Invalid confidence score from AI.");
  }

  return {
    verdict,
    confidence,
    relevant_clause:
      obj.relevant_clause === null || obj.relevant_clause === undefined
        ? null
        : String(obj.relevant_clause),
    reasoning: String(obj.reasoning ?? ""),
    suggested_reply: String(obj.suggested_reply ?? ""),
    invoice_needed: Boolean(obj.invoice_needed),
    estimated_extra_hours:
      obj.estimated_extra_hours === null ||
      obj.estimated_extra_hours === undefined
        ? null
        : Number(obj.estimated_extra_hours),
    suggested_price_usd:
      obj.suggested_price_usd === null || obj.suggested_price_usd === undefined
        ? null
        : Number(obj.suggested_price_usd),
    disclaimer: String(
      obj.disclaimer ?? "AI suggestion only. Verify before sending."
    ),
  };
}
