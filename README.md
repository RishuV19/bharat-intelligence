<div align="center">

<img src="./docs/banner.svg" alt="Bharat Intelligence — National Ontology Engine" width="100%" />

<br/>
<br/>

[![Next.js](https://img.shields.io/badge/Next.js-16.1.6-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_%26_Auth-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

**India's AI-powered National Decision Intelligence & Civic Governance Platform.**  
Connecting geopolitics, macroeconomics, defense, technology, climate, and verified citizen grievances into one live causal ontology graph.

🌐 **Live Deployment:** [bharat-intelligence-eight.vercel.app](https://bharat-intelligence-eight.vercel.app)

[Overview](#-overview) · [Screenshots](#-screenshots) · [Architecture](#-system-architecture) · [Core Modules](#-core-modules) · [API Routes](#-api-routes) · [Setup](#-getting-started)

</div>

---

## 📌 Overview

**Bharat Intelligence** bridges two critical governance gaps:

1. **Fragmented Strategic Intelligence:** Policy analysts and officials often track World Bank indicators, global RSS newsrooms, geopolitical flashpoints, and policy simulations in disconnected tools. Bharat Intelligence fuses live feeds across **6 strategic domains** into causal dependency chains, geospatial flow maps, and multi-variable "what-if" simulations.
2. **Unverified & Slow Civic Feedback Loops:** Citizens struggle to discover relevant welfare schemes and track public grievances. A sandboxed **Citizen Portal** pairs **ARIA** (an AI scheme & civic assistant) with **Twilio SMS OTP**, **Gemini image/severity triage**, and **Supabase + local JSON persistence** so verified complaints reach the Official Authority Queue immediately.

---

## 📸 Screenshots

### 1. Sovereign Landing & Access Gateway
Asymmetric editorial landing page featuring an interactive capability blueprint, 6-domain World Bank matrix, and role-gated access terminal (`Official Command` vs. `Citizen Portal`).

<p align="center">
  <img src="./docs/screenshots/landing-hero.png" alt="Bharat Intelligence Landing Hero" width="100%" />
</p>

<details>
<summary><strong>View Interactive System Blueprint Section</strong></summary>
<br/>
<img src="./docs/screenshots/landing-blueprint.png" alt="Interactive System Blueprint" width="100%" />
</details>

---

### 2. Official Intelligence Command Center (`/official`)
Real-time OSINT feed, strategic risk heatmap, **Causal Chain Analysis**, interactive **Leaflet Causal Flow Map**, bilateral entity profile, **World Bank** historical indicators, and floating **ARIA Strategic Copilot**.

<p align="center">
  <img src="./docs/screenshots/official-dashboard.png" alt="Official Intelligence Command Center" width="100%" />
</p>

---

### 3. News Intelligence Lab & Cabinet Comparison
Aggregates live RSS feeds across all 6 domains with one-click **Trend Analysis** (Line, Bar, Radar charts), **Geospatial Event Mapping**, and a 3-agent **Cabinet Intelligence Comparison** (*Advocate · Counter · Evaluator*) with Markdown export.

<p align="center">
  <img src="./docs/screenshots/official-newslab.png" alt="News Intelligence Lab" width="100%" />
</p>

---

### 4. Strategic Simulation Lab ("What-If" Crisis Modeling)
Interactive parameter sliders (Brent crude, sanctions intensity, repo rate, border readiness, renewable mix) with projection horizons (`30d` / `90d` / `1y` / `5y`) and freeform shock injection.

<p align="center">
  <img src="./docs/screenshots/official-simlab.png" alt="Strategic Simulation Lab" width="100%" />
</p>

---

### 5. Official Citizen Reports & Authority Panel
Unified grievance triage desk with live priority metrics, complaint filtering, Recharts analytics, Leaflet India grievance pins, and a formal **Mail Inbox** for citizen responses.

<p align="center">
  <img src="./docs/screenshots/official-reports.png" alt="Official Authority Panel — Citizen Reports" width="100%" />
</p>

---

### 6. Citizen Portal (`/citizen`)
Sandboxed civic interface for browsing **50+ Indian government schemes**, asking **ARIA** eligibility questions, checking macro grievance statistics, and filing OTP-verified complaints.

<p align="center">
  <img src="./docs/screenshots/citizen-portal.png" alt="Citizen Portal" width="100%" />
</p>

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    subgraph Sources["External Data & Signals"]
        RSS["120+ Global & Indian RSS Feeds"]
        WB["World Bank & FX / Gold APIs"]
        SCH["MyScheme API + Curated Index"]
    end

    subgraph AI["Multi-LLM Failover Pipeline (lib/ai.ts)"]
        G1["Groq: openai/gpt-oss-120b"] --> G2["Groq: qwen/qwen3.8-27b"]
        G2 --> G3["Groq: openai/gpt-oss-20b"]
        G3 --> GM["Google Gemini 2.5 Flash / Lite"]
    end

    subgraph App["Next.js 16 App Router"]
        OFF["/official — Command Center, News Lab, Sim Lab, Reports"]
        CIT["/citizen — Schemes, ARIA Copilot, Verified Complaints"]
        API["app/api/* Route Handlers"]
    end

    subgraph Store["Persistence & Verification"]
        SUP["Supabase PostgreSQL & Auth"]
        JSON["data/complaints.json Fallback"]
        TW["Twilio OTP & Nodemailer"]
    end

    Sources --> API
    API <--> AI
    API <--> Store
    OFF <--> API
    CIT <--> API
```

---

## 🧠 Core Modules

| Module | Key Capabilities |
|---|---|
| **Official Command (`/official`)** | 6-domain switcher, real-time feed + `Ctrl+K` filtering, causal chain breakdown, Leaflet flow map, Event Focus brief generator with Copy & `.md` Export |
| **News Intelligence Lab** | Multi-domain RSS grid, AI trend projections (Area/Bar/Radar), 3-role streaming **Cabinet Compare** (`Advocate` / `Counter` / `Evaluator`) |
| **Strategic Sim Lab** | Multi-variable crisis sliders, preset & custom shock injection, `30d`–`5y` projection horizon, priority action board |
| **ARIA Strategic Copilot** | Floating domain-aware assistant with quick prompt chips, live search/market tool-calling, and Google Search grounding fallback |
| **Authority Reports Panel** | Grievance KPI cards, regional & severity analytics, interactive India Leaflet map, and official citizen-reply inbox |
| **Citizen Portal (`/citizen`)** | Government scheme explorer, ARIA scheme assistant, multilingual complaint filing, Twilio OTP verification, Gemini severity & image-authenticity check |

---

## 🌐 Strategic Domains & Grounded Indicators

| # | Domain | Focus Areas | World Bank Indicator |
|---:|---|---|---|
| 01 | **Geopolitics** | Bilateral posture, sanctions, Indo-Pacific & border stability | `NY.GDP.MKTP.CD` |
| 02 | **Economics** | CPI inflation, RBI repo sensitivity, INR & trade balance | `FP.CPI.TOTL.ZG` |
| 03 | **Defense** | Modernization, indigenous procurement, maritime & cyber risk | `MS.MIL.XPND.GD.ZS` |
| 04 | **Technology** | Semiconductors, sovereign AI compute, DPI adoption | `IT.NET.USER.ZS` |
| 05 | **Climate** | Monsoon variance, renewable grid capacity, water & heat stress | `EN.ATM.CO2E.PC` |
| 06 | **Society** | Welfare coverage, healthcare access, inequality & civic reports | `SI.POV.NAHC` |

---

## 🔌 API Routes

| Route | Method | Purpose |
|---|---|---|
| `/api/news` | `GET` | Fetches domain RSS feeds and runs AI entity, insight & causal-chain analysis |
| `/api/worldbank` | `GET` | Retrieves historical World Bank indicator time-series for India (`2012–2025`) |
| `/api/heatmap` | `GET` | Serves domain-specific strategic heatmap risk metrics |
| `/api/schemes` | `GET` | Queries MyScheme API with curated Indian welfare scheme fallback |
| `/api/ai-complete` | `POST` | Unified LLM proxy (streaming & JSON) + Gemini Vision image-authenticity check |
| `/api/chat` | `POST` | Powers ARIA-X grounded chat and one-line scheme summaries |
| `/api/compare-articles` | `POST` | Streams 3-perspective Cabinet comparison (`SSE`) |
| `/api/trend-analysis` | `POST` | Generates structured Line, Bar & Radar trend datasets for news articles |
| `/api/map-intel` | `POST` | Produces event-specific geospatial nodes, edges & 30–90 day outlook |
| `/api/complaints` | `GET` / `POST` / `PATCH` | Complaint triage, storage (Supabase + `data/complaints.json`), and status updates |
| `/api/otp` | `POST` / `PUT` | Generates and verifies Twilio SMS OTP codes |
| `/api/twilio` | `GET` / `POST` | Schedules and triggers scheme deadline reminder calls |
| `/api/setup` | `GET` | Verifies Supabase `complaints` table connectivity |

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16.1.6 (App Router), React 19.2.3, TypeScript 5
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lucide React
- **Data Visualization & Maps:** Recharts, D3.js, Leaflet, `react-simple-maps`, Three.js (`@react-three/fiber`, `@react-three/drei`)
- **AI & Search:** Groq API (`openai/gpt-oss-120b`, `qwen/qwen3.8-27b`, `openai/gpt-oss-20b`), Google Gemini (`gemini-2.5-flash`), Tavily Search, RSS Parser
- **Auth, Storage & Alerts:** Supabase (PostgreSQL & Auth), NextAuth.js, Twilio, Nodemailer

---

## 🚀 Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/RishuV19/bharat-intelligence.git
cd bharat-intelligence
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and fill in your credentials:
```bash
cp .env.example .env.local
```
> **Security Note:** Never commit `.env.local` or real API keys. `.gitignore` excludes all `.env*` files by default.

### 3. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to access the landing page, [http://localhost:3000/official](http://localhost:3000/official) for the Official Command Center, and [http://localhost:3000/citizen](http://localhost:3000/citizen) for the Citizen Portal.

### 4. Production Build
```bash
npx tsc --noEmit
npm run build
npm run start
```

---

## 📚 Additional Documentation

- See [FEATURES.md](./FEATURES.md) for an extended breakdown of domain metrics and workflows.
