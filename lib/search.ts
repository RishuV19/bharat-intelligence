import axios from "axios";
import * as querystring from "querystring";

export async function getLiveMarketRates(): Promise<string> {
  try {
    const exchangeApiKey = process.env.EXCHANGERATE_API_KEY;
    let usdInr = 84.0;
    if (exchangeApiKey) {
      const exchangeUrl = `https://v6.exchangerate-api.com/v6/${exchangeApiKey}/latest/USD`;
      const res = await fetch(exchangeUrl, { next: { revalidate: 3600 } });
      const data = await res.json();
      usdInr = data.rates?.INR || data.conversion_rates?.INR || usdInr;
    }

    let gold1kgInr: string | null = null;

    const goldApiKey = process.env.GOLD_API_KEY;
    if (goldApiKey) {
      try {
        const goldRes = await fetch("https://www.goldapi.io/api/XAU/INR", {
          headers: { "x-access-token": goldApiKey }
        });
        if (goldRes.ok) {
          const goldData = await goldRes.json();
          if (goldData.price) {
             gold1kgInr = (goldData.price * 32.1507).toFixed(0);
          }
        }
      } catch (e) {
        console.error("GoldAPI error:", e);
      }
    }
    
    // Fallback if GoldAPI is missing or fails
    if (!gold1kgInr) {
      const currentGoldOz = 2350; 
      gold1kgInr = (usdInr * currentGoldOz * 32.1507).toFixed(0);
    }
    
    const goldFormatted = Number(gold1kgInr).toLocaleString('en-IN');
    const gold10gFormatted = (Number(gold1kgInr)/100).toLocaleString('en-IN');
    
    return `[SYSTEM MARKET FEED]: 1 USD = ₹${usdInr.toFixed(2)} INR | 1 Kg 24K Gold in India ≈ ₹${goldFormatted} | 10g 24K Gold ≈ ₹${gold10gFormatted}`;
  } catch (e) {
    return "[SYSTEM MARKET FEED]: Live market data temporarily offline.";
  }
}

export async function searchInternet(query: string): Promise<string> {
  // Tavily AI Search (as requested)
  if (process.env.TAVILY_API_KEY) {
    try {
      const tavilyRes = await fetch("https://api.tavily.com/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ api_key: process.env.TAVILY_API_KEY, query, search_depth: "basic", max_results: 3 })
      });
      const data = await tavilyRes.json();
      if (data.results && data.results.length > 0) {
        return data.results.map((r: any) => `- ${r.title}: ${r.content}`).join("\n");
      }
    } catch (e) {
      console.error("[Search] Tavily fallback to DDG:", e);
    }
  }

  // DuckDuckGo Lite Fallback
  try {
    const res = await axios.post(
      "https://lite.duckduckgo.com/lite/",
      querystring.stringify({ q: query }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        },
        timeout: 5000,
      }
    );
    
    const html = res.data;
    const snippets: string[] = [];
    const snippetRegex = /<td class='result-snippet'[^>]*>([\s\S]*?)<\/td>/gi;
    let match;
    while ((match = snippetRegex.exec(html)) !== null && snippets.length < 5) {
      const text = match[1].replace(/<[^>]*>?/gm, '').trim();
      if (text) snippets.push(`- ${text}`);
    }
    
    if (snippets.length === 0) return "";
    return snippets.join("\n");
  } catch (error) {
    console.error("[Search] Failed to fetch web results:", error);
    return "";
  }
}
