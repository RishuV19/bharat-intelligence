/**
 * lib/ai.ts — Unified AI completion with Groq → Gemini fallback chain
 *
 * Key pools (comma-separated in .env.local, supports N keys each):
 *   GROQ_API_KEYS                  — primary, shuffled for load balancing
 *   GEMINI_API_KEY / CHATBOT_...   — reliable Google Gemini fallback
 *   ANTHROPIC_API_KEY / OPENAI_... — optional NVIDIA NIM keys (skipped if 403/410)
 */

export const NVIDIA_BASE = "https://integrate.api.nvidia.com/v1";
export const GROQ_BASE = "https://api.groq.com/openai/v1";
export const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta";

// ── Key pool helpers (N keys each) ───────────────────────────────────────────
function parseKeys(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw.split(",").map((k) => k.trim()).filter((k) => k.length > 0);
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function getGroqKeys(): string[] {
  const keys = parseKeys(process.env.GROQ_API_KEYS);
  if (keys.length > 0) return shuffle(keys);
  const single = process.env.GROQ_API_KEY;
  if (single) return [single.trim()];
  return [];
}

export function getGeminiKeys(): string[] {
  const all = [
    ...parseKeys(process.env.GEMINI_API_KEY),
    ...parseKeys(process.env.CHATBOT_GEMINI_API_KEY),
    ...parseKeys(process.env.NEXT_PUBLIC_GEMINI_API_KEY),
  ];
  return Array.from(new Set(all));
}

// NVIDIA keys can also be comma-separated for multiple accounts
export function getNvidiaAnthropicKeys(): string[] {
  return parseKeys(process.env.ANTHROPIC_API_KEY);
}

export function getNvidiaOpenaiKeys(): string[] {
  return parseKeys(process.env.OPENAI_API_KEY);
}

// ── Model names (active as of Dec 2026) ──────────────────────────────────────
export const GROQ_MODEL = "openai/gpt-oss-120b";
export const GROQ_FALLBACK_MODEL = "qwen/qwen3.8-27b";
export const GROQ_FAST_MODEL = "openai/gpt-oss-20b";
export const GEMINI_MODEL = "gemini-2.5-flash";
export const GEMINI_FALLBACK_MODEL = "gemini-2.5-flash-lite";
export const NVIDIA_MODEL_1 = "qwen/qwen4-35b-a3b";
export const NVIDIA_MODEL_2 = "google/gemma-3-12b-it";

const MAX_GROQ_KEY_ATTEMPTS = 6;

// ── Low-level fetch helpers ───────────────────────────────────────────────────
export interface Message {
  role: string;
  content?: string | null;
  tool_calls?: {
    id: string;
    type: "function";
    function: { name: string; arguments: string };
  }[];
  tool_call_id?: string;
  name?: string;
}

type FetchOutcome =
  | { ok: true; message: Message }
  | { ok: false; retryable: boolean };

async function fetchCompletion(
  baseUrl: string,
  apiKey: string,
  model: string,
  messages: Message[],
  opts: { temperature?: number; max_tokens?: number; top_p?: number; tools?: any[] } = {},
): Promise<FetchOutcome> {
  try {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        messages,
        temperature: opts.temperature ?? 0.4,
        max_tokens: opts.max_tokens ?? 1200,
        top_p: opts.top_p ?? 0.9,
        ...(opts.tools && opts.tools.length > 0 ? { tools: opts.tools, tool_choice: "auto" } : {}),
      }),
    });
    if (res.status === 429 || res.status === 503) {
      return { ok: false, retryable: true };
    }
    if (!res.ok) {
      console.error(`fetchCompletion (${model}) error ${res.status}:`, await res.text().catch(() => ""));
      return { ok: false, retryable: false };
    }
    const data = await res.json();
    const message = data.choices?.[0]?.message;
    const hasContent = typeof message?.content === "string" && message.content.trim().length > 0;
    const hasTools = Array.isArray(message?.tool_calls) && message.tool_calls.length > 0;
    if (!message || (!hasContent && !hasTools)) return { ok: false, retryable: true };
    return { ok: true, message };
  } catch {
    return { ok: false, retryable: true };
  }
}

async function fetchGeminiCompletion(
  messages: Message[],
  opts: { temperature?: number; max_tokens?: number; tools?: any[] } = {},
): Promise<Message | null> {
  const keys = getGeminiKeys();
  if (keys.length === 0) return null;

  const sysMsg = messages.find((m) => m.role === "system")?.content ?? "";
  const contents = messages
    .filter((m) => m.role !== "system")
    .map((m) => {
      if (m.role === "tool") {
        return {
          role: "user",
          parts: [{ text: `[Tool ${m.name ?? "result"}]: ${m.content ?? ""}` }],
        };
      }
      return {
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content ?? "" }],
      };
    });

  const functionDeclarations = (opts.tools ?? [])
    .filter((t) => t?.type === "function" && t.function)
    .map((t) => ({
      name: t.function.name,
      description: t.function.description,
      parameters: t.function.parameters,
    }));

  for (const model of [GEMINI_MODEL, GEMINI_FALLBACK_MODEL]) {
    for (const key of keys) {
      try {
        const res = await fetch(`${GEMINI_BASE}/models/${model}:generateContent?key=${key}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...(sysMsg ? { system_instruction: { parts: [{ text: sysMsg }] } } : {}),
            contents,
            ...(functionDeclarations.length > 0 ? { tools: [{ functionDeclarations }] } : {}),
            generationConfig: {
              temperature: opts.temperature ?? 0.4,
              maxOutputTokens: opts.max_tokens ?? 1500,
            },
          }),
        });
        if (res.status === 429 || res.status === 503) continue;
        if (!res.ok) {
          console.error(`Gemini (${model}) error ${res.status}:`, await res.text().catch(() => ""));
          break;
        }
        const data = await res.json();
        const parts: { text?: string; functionCall?: { name: string; args?: Record<string, unknown> } }[] =
          data.candidates?.[0]?.content?.parts ?? [];

        const fnCall = parts.find((p) => p.functionCall)?.functionCall;
        if (fnCall) {
          return {
            role: "assistant",
            content: null,
            tool_calls: [
              {
                id: `gemini_${Date.now()}`,
                type: "function",
                function: {
                  name: fnCall.name,
                  arguments: JSON.stringify(fnCall.args ?? {}),
                },
              },
            ],
          };
        }

        const text = parts.map((p) => p.text ?? "").join("").trim();
        if (text) return { role: "assistant", content: text };
      } catch {
        continue;
      }
    }
  }
  return null;
}

// ── Main: callAI — tries Groq models then Gemini fallback ─────────────────────
export async function callAIAgentic(
  messages: Message[],
  opts: { temperature?: number; max_tokens?: number; tools?: any[] } = {},
): Promise<Message> {
  const groqKeys = getGroqKeys().slice(0, MAX_GROQ_KEY_ATTEMPTS);

  // 1. Try Groq primary & fallback models
  for (const model of [GROQ_MODEL, GROQ_FALLBACK_MODEL, GROQ_FAST_MODEL]) {
    for (const key of groqKeys) {
      const outcome = await fetchCompletion(GROQ_BASE, key, model, messages, opts);
      if (outcome.ok) return outcome.message;
      if (!outcome.retryable) break; // non-transient error on this model -> try next model
    }
  }

  // 2. Fallback to Google Gemini
  const geminiResult = await fetchGeminiCompletion(messages, opts);
  if (geminiResult) return geminiResult;

  throw new Error("All AI providers exhausted — Groq and Gemini both failed.");
}

export async function callAI(
  userPrompt: string,
  systemPrompt = "You are a highly capable AI assistant.",
  opts: { temperature?: number; max_tokens?: number } = {},
): Promise<string> {
  const messages: Message[] = [
    { role: "system", content: systemPrompt },
    { role: "user", content: userPrompt },
  ];
  const response = await callAIAgentic(messages, opts);
  return response.content ?? "";
}

// ── Streaming helper for a specific Groq model ────────────────────────────────
export async function* streamGroqModel(
  model: string,
  messages: Message[],
  opts: { temperature?: number; max_tokens?: number; top_p?: number } = {},
): AsyncGenerator<string, boolean> {
  const keys = getGroqKeys().slice(0, MAX_GROQ_KEY_ATTEMPTS);
  for (const key of keys) {
    try {
      const res = await fetch(`${GROQ_BASE}/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
        body: JSON.stringify({
          model,
          messages,
          temperature: opts.temperature ?? 0.4,
          max_tokens: opts.max_tokens ?? 1000,
          stream: true,
        }),
      });
      if (res.status === 429 || res.status === 503) continue;
      if (!res.ok || !res.body) return false;

      let gotTokens = false;
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data: ") || line.includes("[DONE]")) continue;
          try {
            const token = JSON.parse(line.slice(6)).choices?.[0]?.delta?.content ?? "";
            if (token) {
              gotTokens = true;
              yield token;
            }
          } catch { /* skip */ }
        }
      }
      if (gotTokens) return true;
    } catch { /* try next */ }
  }
  return false;
}

// ── Streaming version: returns an AsyncGenerator of string tokens ─────────────
export async function* streamAI(
  messages: Message[],
  opts: { temperature?: number; max_tokens?: number; top_p?: number } = {},
): AsyncGenerator<string> {
  for (const model of [GROQ_MODEL, GROQ_FALLBACK_MODEL, GROQ_FAST_MODEL]) {
    const gen = streamGroqModel(model, messages, opts);
    let step = await gen.next();
    while (!step.done) {
      yield step.value;
      step = await gen.next();
    }
    if (step.value === true) return;
  }

  // Fallback to Gemini (chunked word stream for smooth UI)
  const fallback = await fetchGeminiCompletion(messages, opts);
  if (fallback?.content) {
    for (const word of fallback.content.split(" ")) {
      yield word + " ";
      await new Promise((r) => setTimeout(r, 6));
    }
    return;
  }

  yield "⚠️ All AI providers unavailable. Please try again.";
}
