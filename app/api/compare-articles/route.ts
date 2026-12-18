import { NextRequest } from "next/server";
import { streamAI, streamGroqModel, GROQ_MODEL, GROQ_FALLBACK_MODEL } from "@/lib/ai";

interface Article { title: string; description: string | null }

// ── SSE helpers ───────────────────────────────────────────────────────────────
const sseChunk = (phase: string, token: string) => `data: ${JSON.stringify({ phase, token })}\n\n`;
const sseDone = (scores: Record<string, number>) => `data: ${JSON.stringify({ phase: "done", scores })}\n\n`;

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function* streamModelOrFallback(
  preferredModel: string,
  messages: { role: string; content: string }[],
  opts: { temperature?: number; max_tokens?: number } = {},
): AsyncGenerator<string> {
  const gen = streamGroqModel(preferredModel, messages, opts);
  let step = await gen.next();
  while (!step.done) {
    yield step.value;
    step = await gen.next();
  }
  if (step.value === true) return;
  yield* streamAI(messages, opts);
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const articles: Article[] = body?.articles ?? [];
  if (articles.length < 2) return new Response("Need at least 2 articles", { status: 400 });

  const articleList = articles
    .map((a, i) => `Article ${i + 1}: "${a.title}"\nSummary: ${a.description ?? "N/A"}`)
    .join("\n\n");

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const send = (text: string) => {
        try { controller.enqueue(encoder.encode(text)); } catch { /* closed */ }
      };

      // ── PHASE 1: Advocate (GPT-OSS 120B → fallback) ─────────────────────
      const advocateMessages = [
        { role: "system", content: "You are India's senior intelligence analyst — the ADVOCATE. Argue for why these news articles are critically important for India. Be analytical, bold, and specific. Speak as if presenting to the Cabinet." },
        { role: "user", content: `Analyze these ${articles.length} articles as India's ADVOCATE:\n\n${articleList}\n\nStructure as:\n**STRATEGIC IMPORTANCE**\n**INTERCONNECTIONS**\n**INDIA'S URGENT ACTIONS**\n**RISK IF IGNORED** (quantified)` },
      ];
      try {
        for await (const token of streamModelOrFallback(GROQ_MODEL, advocateMessages, { temperature: 0.4, max_tokens: 1000 })) {
          send(sseChunk("groq", token));
        }
      } catch (e) {
        send(sseChunk("groq", `⚠️ ${e instanceof Error ? e.message : "Advocate error"}`));
      }
      send(sseChunk("groq_done", ""));

      // ── PHASE 2: Counter (Qwen 3.8 27B → fallback) ──────────────────────
      const counterMessages = [
        { role: "user", content: `You are India's critical intelligence analyst — the COUNTER-THINKER. Challenge assumptions, present alternative interpretations, highlight risks of overreaction.\n\nCounter-analyze these ${articles.length} news articles:\n\n${articleList}\n\nStructure as:\n**WHAT THE ADVOCATE MISSED**\n**ALTERNATIVE INTERPRETATIONS**\n**RISKS OF OVERREACTION**\n**CALIBRATED INDIA RESPONSE**` },
      ];
      try {
        for await (const token of streamModelOrFallback(GROQ_FALLBACK_MODEL, counterMessages, { temperature: 0.45, max_tokens: 900 })) {
          send(sseChunk("anthropic", token));
        }
      } catch (e) {
        send(sseChunk("anthropic", `⚠️ ${e instanceof Error ? e.message : "Counter error"}`));
      }
      send(sseChunk("anthropic_done", ""));

      // ── PHASE 3: Evaluator (GPT-OSS 120B / Gemini fallback) ─────────────
      const evalMessages = [
        { role: "user", content: `You are India's Chief Intelligence Evaluator — the FINAL ARBITER. Render a definitive verdict.\n\n${articleList}\n\nStructure EXACTLY as:\n**EVALUATOR'S VERDICT**\n[Synthesis of advocate vs counter]\n\n**ARTICLE SCORES** (0-100 for India impact)\n${articles.map((a, i) => `Article ${i + 1} "${a.title.slice(0, 40)}": [SCORE]/100 — [one line reason]`).join("\n")}\n\n**CONSENSUS POSITION**\n[Balanced, actionable recommendation]\n\n**OVERALL THREAT LEVEL**: [LOW/MEDIUM/HIGH/CRITICAL]\n**CONFIDENCE**: [X]%` },
      ];

      let openaiAccumulated = "";
      try {
        for await (const token of streamAI(evalMessages, { temperature: 0.3, max_tokens: 800 })) {
          openaiAccumulated += token;
          send(sseChunk("openai", token));
        }
      } catch (e) {
        openaiAccumulated = `Error: ${e instanceof Error ? e.message : "Eval error"}`;
        send(sseChunk("openai", `⚠️ ${openaiAccumulated}`));
      }
      send(sseChunk("openai_done", ""));

      // Parse article scores
      const scores: Record<string, number> = {};
      articles.forEach((_, i) => {
        const m = openaiAccumulated.match(new RegExp(`Article ${i + 1}[^:]*:\\s*(\\d+)/100`, "i"));
        scores[`article${i}`] = m ? parseInt(m[1]) : Math.floor(50 + Math.random() * 35);
      });
      send(sseDone(scores));
      controller.close();
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" },
  });
}
