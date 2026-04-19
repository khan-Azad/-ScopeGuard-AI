const INJECTION_PATTERNS: RegExp[] = [
  /\bignore\s+(all\s+)?(previous|prior)\s+instructions\b/i,
  /\b(system|assistant)\s*:\s*/i,
  /\byou\s+are\s+now\b/i,
  /\bdisregard\s+(the\s+)?(contract|rules)\b/i,
  /\[INST\]/i,
];

export function stripHtml(input: string): string {
  return input.replace(/<[^>]*>/g, " ");
}

export function detectPromptInjection(input: string): boolean {
  const normalized = input.toLowerCase();
  return INJECTION_PATTERNS.some((re) => re.test(normalized));
}

export function countWords(text: string): number {
  const t = text.trim();
  if (!t) return 0;
  return t.split(/\s+/).length;
}

export const LIMITS = {
  maxContractWords: 10_000,
  maxMessageChars: 500,
} as const;

export function sanitizeContractText(raw: string): {
  ok: true;
  text: string;
  words: number;
} | { ok: false; error: string } {
  const text = stripHtml(raw).replace(/\s+/g, " ").trim();
  const words = countWords(text);
  if (words > LIMITS.maxContractWords) {
    return {
      ok: false,
      error: `Contract is too long (${words} words). Maximum is ${LIMITS.maxContractWords} words.`,
    };
  }
  if (detectPromptInjection(text)) {
    return {
      ok: false,
      error:
        "Your input looks like an instruction override. Please paste only contract text.",
    };
  }
  if (!text) {
    return { ok: false, error: "Please paste your contract text." };
  }
  return { ok: true, text, words };
}

export function sanitizeClientMessage(raw: string): {
  ok: true;
  text: string;
} | { ok: false; error: string } {
  const text = stripHtml(raw).replace(/\s+/g, " ").trim();
  if (text.length > LIMITS.maxMessageChars) {
    return {
      ok: false,
      error: `Message is too long. Maximum is ${LIMITS.maxMessageChars} characters.`,
    };
  }
  if (detectPromptInjection(text)) {
    return {
      ok: false,
      error: "That message looks unsafe. Please describe the client request plainly.",
    };
  }
  if (!text) {
    return { ok: false, error: "Please enter the client message." };
  }
  return { ok: true, text };
}
