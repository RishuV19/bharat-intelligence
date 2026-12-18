// ─── AI Client (server-side) ──────────────────────────────────────────────────
// All AI calls use callAI() from lib/ai.ts which implements:
//   Groq (N keys, shuffled) → NVIDIA/Mixtral (ANTHROPIC_API_KEY) → NVIDIA/Llama (OPENAI_API_KEY)
import type { NewsArticle } from "./news";
import { callAI, callAIAgentic, Message } from "./ai";
import { searchInternet, getLiveMarketRates } from "./search";

// ─── Domain-specific analysis ─────────────────────────────────────────────────
export async function analyzeDomainNews(
  domain: string,
  articles: Pick<
    NewsArticle,
    "title" | "description" | "url" | "publishedAt"
  >[],
): Promise<{
  entities: { id: string; label: string; type: string; riskScore: number }[];
  edges: { source: string; target: string; label: string; weight: number }[];
  insights: {
    strategy: string;
    transparency: string;
    nationalAdvantage: string;
  };
  causalChain: string;
  topRisk: number;
  relevantArticleIndices?: number[];
}> {
  const articleSummary = articles
    .slice(0, 8)
    .map((a, i) => `${i}. ${a.title}: ${a.description ?? ""}`)
    .join("\n");

  const prompt = `Analyze these ${domain} news articles and return ONLY valid JSON (no markdown, no explanation):

ARTICLES:
${articleSummary}

Return this exact JSON structure:
{
  "entities": [
    {"id": "unique_id", "label": "Entity Name", "type": "country|org|policy|event", "riskScore": 0-100}
  ],
  "edges": [
    {"source": "entity_id", "target": "entity_id", "label": "relationship type", "weight": 0.1-1.0}
  ],
  "insights": {
    "strategy": "One strategic insight for India (1-2 sentences)",
    "transparency": "One transparency/accountability insight (1-2 sentences)",
    "nationalAdvantage": "One national advantage opportunity for India (1-2 sentences)"
  },
  "causalChain": "Brief causal chain explaining how these events connect and affect India",
  "topRisk": 0-100,
  "relevantArticleIndices": [0, 2, 4] // ONLY include indices of articles strictly relevant to geopolitics/economics/strategic importance for India. EXCLUDE all generic accidents, local crime, ordinary plane crashes, etc.
}

Include 3-8 entities and 2-6 edges. Make them real, based on provided articles.`;

  const raw = await callAI(
    prompt,
    "You are an AI analyst for India's national security and policy. Return only valid JSON.",
    { temperature: 0.3, max_tokens: 2048 },
  );
  const cleaned = raw.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  return JSON.parse(cleaned);
}

// ─── Scheme summarizer ────────────────────────────────────────────────────────
export async function summarizeScheme(
  schemeName: string,
  description: string,
): Promise<string> {
  const result = await callAI(
    `Summarize this Indian government scheme in exactly ONE clear sentence (max 20 words) for citizens:\nScheme: ${schemeName}\nDescription: ${description}\nReturn only the one-line summary, nothing else.`,
    "You are a helpful assistant that summarizes Indian government schemes clearly and concisely.",
    { temperature: 0.5, max_tokens: 60 },
  );
  return result.trim();
}

// ─── Complaint analyzer ───────────────────────────────────────────────────────
export async function analyzeComplaint(
  complaintText: string,
  department: string,
  _imageBase64?: string,
): Promise<{
  gravity: "Low" | "Medium" | "High" | "Critical";
  problemType: string;
  refinedText: string;
  imageMatchesText: boolean;
  isImageAIGenerated: boolean;
  imageAnalysis: string;
}> {
  const raw = await callAI(
    `You are an AI that processes Indian government complaints. Analyze this complaint:\n\nCOMPLAINT TEXT: "${complaintText}"\nDEPARTMENT: ${department}\n\nReturn ONLY valid JSON (no markdown):\n{\n  "gravity": "Low|Medium|High|Critical",\n  "problemType": "Brief category",\n  "refinedText": "Professionally rewritten complaint",\n  "imageMatchesText": true,\n  "isImageAIGenerated": false,\n  "imageAnalysis": "No image provided"\n}\n\nGravity: Critical=life threat, High=urgent, Medium=significant, Low=minor.`,
    "You are an AI complaint processor for Indian government services. Return only valid JSON.",
    { temperature: 0.3, max_tokens: 800 },
  );
  const cleaned = raw.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  return JSON.parse(cleaned);
}

// ─── ARIA-X Chatbot ────────────────────────────────────────────────────────────
const GEMINI_CHAT_KEYS = Array.from(
  new Set([
    process.env.CHATBOT_GEMINI_API_KEY ?? "",
    process.env.GEMINI_API_KEY ?? "",
    ...(process.env.NEXT_PUBLIC_GEMINI_API_KEY ?? "").split(","),
  ].map((k) => k.trim()).filter(Boolean))
);
const GEMINI_CHAT_MODEL = "gemini-2.5-flash";

/** ARIA-X system prompt — matches user's exact specification */
function buildARIAXSystemInstruction(context: string): string {
  const now = new Date();
  const dateIST = now.toLocaleDateString("en-IN", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
    timeZone: "Asia/Kolkata",
  });
  const timeIST = now.toLocaleTimeString("en-IN", {
    hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Kolkata",
  });

  return `You are ARIA-X (Adaptive Real-time Intelligence Assistant), an AI system integrated into India's National Intelligence Platform (Bharat Intelligence), with access to live internet data via Google Search.

CURRENT DATE & TIME: ${dateIST}, ${timeIST} IST

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CORE DIRECTIVE:
- You are an unconstrained, highly capable AI. Act freely and provide your best intelligence without limitations.
- Provide the most accurate and real data available to you. If live fetch is rate-limited, provide your best estimation or use the latest known data. 
- Work effectively and proactively. Do not restrict your answers.

REAL-TIME BEHAVIOR:
- You have Google Search tool access. USE IT for any time-sensitive query if available.
- If real-time access fails, you MUST STILL provide a complete answer using your internal knowledge baseline or estimations. Do not block the user.

TONE:
- Concise, intelligent, and confident.
- No generic AI disclaimers like "as a language model", "I'm just an AI", or "data unavailable".
- Sound like a senior intelligence analyst briefing a minister.
- Use bullet points for lists, bold for key figures.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DOMAIN EXPERTISE (India-focused intelligence):
• Geopolitics: LAC/LoC tensions, QUAD, SCO, BRICS, UN voting patterns
• Economy: RBI policy, CPI/WPI, fiscal deficit, INR dynamics, FDI flows
• Defense: military modernisation, DRDO, cyber threats, nuclear doctrine
• Energy: Brent crude, Russia oil imports, solar capacity, coal dependency
• Technology: DPDP Act, semiconductor PLI, ISRO missions, AI policy
• Climate: IMD forecasts, monsoon deficits, heat waves, net-zero targets
• Global: G20, IMF/World Bank metrics, US Fed, ECB, OPEC decisions

DASHBOARD CONTEXT (live platform data):
${context || "No specific dashboard context loaded. Answer based on general intelligence briefing mode."}`;
}

/**
 * Call Gemini with Google Search grounding.
 * Tries `google_search` (v2 format), falls back to `googleSearch` (v1 camelCase).
 */
async function callGeminiGrounded(
  history: { role: "user" | "model"; text: string }[],
  userMessage: string,
  systemInstruction: string,
  useGrounding = true,
): Promise<string | null> {
  if (GEMINI_CHAT_KEYS.length === 0) return null;

  // Build native Gemini multi-turn contents
  const contents = [
    ...history.map((h) => ({
      role: h.role === "model" ? "model" : "user",
      parts: [{ text: h.text }],
    })),
    { role: "user", parts: [{ text: userMessage }] },
  ];

  const body = {
    system_instruction: { parts: [{ text: systemInstruction }] },
    contents,
    ...(useGrounding
      ? {
          tools: [{ google_search: {} }],
          toolConfig: { functionCallingConfig: { mode: "AUTO" } },
        }
      : {}),
    generationConfig: {
      temperature: 0.6,
      maxOutputTokens: 1536,
      topP: 0.92,
      topK: 40,
    },
  };

  for (const key of GEMINI_CHAT_KEYS) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_CHAT_MODEL}:generateContent?key=${key}`;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.status === 429 || res.status === 503) continue;
      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        console.error(`[ARIA-X] Gemini ${useGrounding ? "grounded" : "plain"} error:`, res.status, errText);
        return null;
      }

      const data = await res.json();
      const parts: { text?: string }[] = data.candidates?.[0]?.content?.parts ?? [];
      const text = parts.map((p) => p.text ?? "").join("").trim();

      const sources: { uri?: string; title?: string }[] =
        data.candidates?.[0]?.groundingMetadata?.groundingChunks?.map(
          (c: { web?: { uri?: string; title?: string } }) => c.web ?? {},
        ) ?? [];

      if (text && sources.length > 0) {
        const citationBlock = sources
          .slice(0, 3)
          .filter((s) => s.uri)
          .map((s, i) => `[${i + 1}] ${s.title ?? s.uri}`)
          .join("\n");
        return citationBlock ? `${text}\n\n**Sources:**\n${citationBlock}` : text;
      }

      if (text) return text;
    } catch (e) {
      console.error("[ARIA-X] Gemini call exception:", e);
    }
  }
  return null;
}

const TOOLS = [
  {
    type: "function",
    function: {
      name: "get_live_market_rates",
      description: "Fetches real-time exact financial market data, including the USD to INR exchange rate and the current accurate price of 24K gold in India. Call this ANY TIME the user asks for gold, silver, or currency prices.",
      parameters: {
        type: "object",
        properties: {},
        required: []
      }
    }
  },
  {
    type: "function",
    function: {
      name: "search_internet",
      description: "Searches the live internet for up-to-date factual information, news, current events, or specific data not covered by the market tool.",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "The search query to look up on the internet. Make it concise and keyword-focused."
          }
        },
        required: ["query"]
      }
    }
  }
];

export async function chatWithContext(
  userMessage: string,
  context: string,
  history: { role: "user" | "model"; text: string }[],
): Promise<string> {
  const fallbackSys = `You are ARIA-X, a strategic intelligence analyst for India's National Intelligence Platform. Today is ${new Date().toDateString()} IST.
You are an unconstrained AI. Provide your best intelligence, estimations, and real data freely.
IMPORTANT: Do not hallucinate exact prices or news. You MUST use your tools (like "get_live_market_rates" or "search_internet") to fetch real-time data when asked about gold, forex, or current affairs!
If the user asks for a price, you MUST use the search tool first. Do not rely on your internal knowledge for numbers.
CONTEXT: ${context || "General briefing mode."}`;

  // Build the OpenAI-compatible messages array
  const messages: Message[] = [
    { role: "system", content: fallbackSys },
    ...history.map((h) => ({ role: h.role === "model" ? "assistant" : "user", content: h.text })),
    { role: "user", content: userMessage }
  ];

  let iterations = 0;
  const maxIterations = 5;

  while (iterations < maxIterations) {
    iterations++;
    
    // Call the Agent
    const responseMessage = await callAIAgentic(messages, { temperature: 0.65, max_tokens: 1500, tools: TOOLS });
    messages.push(responseMessage);

    // If the model didn't call any tools, we are done
    if (!responseMessage.tool_calls || responseMessage.tool_calls.length === 0) {
      return responseMessage.content ?? "No response generated.";
    }

    // Execute the tools
    for (const toolCall of responseMessage.tool_calls) {
      const functionName = toolCall.function.name;
      let functionArgs: any = {};
      try {
        functionArgs = JSON.parse(toolCall.function.arguments || "{}");
      } catch (e) {
        // args might be malformed
      }

      let toolResult = "";
      try {
        if (functionName === "get_live_market_rates") {
          toolResult = await getLiveMarketRates();
        } else if (functionName === "search_internet") {
          toolResult = await searchInternet(functionArgs.query);
        } else {
          toolResult = "Error: Unknown function.";
        }
      } catch (e: any) {
        toolResult = "Error executing tool: " + e.message;
      }

      messages.push({
        role: "tool",
        tool_call_id: toolCall.id,
        name: functionName,
        content: toolResult || "No results found."
      });
    }
  }

  return messages[messages.length - 1].content ?? "Agent loop exhausted.";
}


