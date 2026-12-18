# 🇮🇳 Bharat Intelligence — Features & Tech Stack

> **India's AI-powered national decision infrastructure.** A unified intelligence platform that connects geopolitics, economics, defense, technology, climate, and society into one live knowledge graph — purpose-built for government analysts, policy officials, and citizens.

🔗 **Live App**: [bharat-intelligence-delta.vercel.app](https://bharat-intelligence-delta.vercel.app)

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Who Is It For?](#-who-is-it-for)
- [Intelligence Domains](#-intelligence-domains)
- [Feature Deep Dive](#-feature-deep-dive)
  - [Official Intelligence Dashboard](#1--official-intelligence-dashboard)
  - [News Intelligence Lab](#2--news-intelligence-lab)
  - [Strategic Simulation Lab](#3--strategic-simulation-lab)
  - [Geo-Intelligence Map](#4--geo-intelligence-map)
  - [Citizen Portal](#5--citizen-portal)
  - [AI Infrastructure](#6--ai-infrastructure)
- [Tech Stack](#-tech-stack)
- [API Integrations](#-api-integrations)
- [Architecture](#-architecture)

---

## 🧭 Project Overview

**Bharat Intelligence** is a full-stack, AI-first intelligence platform designed for India's national governance layer. It aggregates live global news, applies causal AI reasoning, scores entities by risk, and presents the results in an interactive command-center dashboard for officials — while also offering a sandboxed civic portal for citizens to access government schemes, file complaints, and receive AI-driven explanations.

---

## 👥 Who Is It For?

| Role | What they get |
|---|---|
| 📊 **Geopolitical Analysts** | AI-correlated news, entity knowledge graphs, causal chain traces, trend radar |
| 🏛️ **Policy Officials / Ministers** | Unified command dashboard, live alerts ranked by Impact × Risk × Urgency |
| 🧑‍💼 **Citizens** | Government scheme explorer, AI-assisted complaint filing, welfare stats |

---

## 🌐 Intelligence Domains

The platform covers six strategic domains — each with its own live news feed, AI insights, World Bank indicator, and interactive entity graph:

| Domain | Focus Area | World Bank Indicator |
|---|---|---|
| 🌐 Geopolitics | Cross-border relations, alliances, strategic positioning | GDP (NY.GDP.MKTP.CD) |
| 📈 Economics | Macroeconomic trends, trade flows, inflation | CPI (FP.CPI.TOTL.ZG) |
| 🛡️ Defense | Military capability, procurement, threat landscape | Military spend (MS.MIL.XPND.GD.ZS) |
| ⚡ Technology | AI, semiconductors, digital infrastructure | Internet users (IT.NET.USER.ZS) |
| 🌿 Climate | Monsoon, drought, renewable energy, CO₂ | CO₂ per capita (EN.ATM.CO2E.PC) |
| 🏛️ Society | Welfare, education, health, inequality | Poverty headcount (SI.POV.NAHC) |

---

## 🔍 Feature Deep Dive

### 1. 🏛️ Official Intelligence Dashboard

The **core command center** for government officials and analysts.

- **Domain Switcher** — one-click toggle across all 6 intelligence domains
- **Live Risk Score** — domain-level risk assessed by AI from aggregated news (0–100 scale with Critical / High / Medium / Low labels)
- **AI Strategic Insights Panel** — three structured outputs per domain:
  - 🎯 *Strategy* — One actionable strategic insight for India
  - 🔍 *Transparency* — Accountability or governance observation
  - 🚀 *National Advantage* — Opportunity to leverage for India
- **Causal Chain Trace** — AI-generated dependency chain (e.g., `Oil ↑ → Import Cost ↑ → Inflation ↑ → RBI Rate ↑`)
- **Entity Knowledge Graph** — Interactive D3-powered graph of countries, orgs, policies, and events with weighted edges and risk-colored nodes
- **Alert Priority Engine** — Events ranked by `Impact × Risk × Urgency`; only top-5 critical signals surfaced
- **Domain Heatmap** — Cross-domain risk heatmap showing inter-domain exposure scores
- **India Relations Panel** — Bilateral relation metrics (trade balance, diplomatic stance, alliance depth) for key partner nations
- **India Metrics Tiles** — Live macroeconomic indicators: GDP growth, trade deficit, forex reserves, defense spend, digital adoption
- **World Bank Historical Charts** — Area charts of World Bank time-series data per domain with interactive tooltips
- **Impact Cards** — Curated strategic impact summaries per domain

---

### 2. 📰 News Intelligence Lab

A dedicated AI-enhanced newsroom within the official dashboard.

- **Live News Feed** — 120+ global RSS/news sources, filtered by domain keywords for India-relevance
- **Article Comparison Engine** — Select two articles and get a side-by-side AI diff of perspectives, bias, and strategic divergence
- **AI News Summary** — Per-article Gemini-powered summary with streaming text effect
- **Trend Analysis** — AI generates:
  - 📈 Line chart of domain metric trends over time
  - 📊 Bar chart of sector exposure scores
  - 🕸️ Radar chart of strategic dimensions (e.g., Diplomatic Exposure, Economic Risk, Security Posture)
  - 📝 Written trend summary with direction indicator and peak-exposure sector
- **Domain-colored article cards** — Visual differentiation per intelligence domain
- **Source metadata** — Publisher name, publication time, and image extraction with gradient fallback

---

### 3. 🧪 Strategic Simulation Lab

An AI-powered "what-if" policy simulator using **Llama 3.3 70B via Groq**.

- **Domain Parameter Sliders** — Adjust dozens of real strategic variables per domain, e.g.:
  - *Geopolitics*: Diplomatic Relations Index, Border Tension Level, Alliance Strength
  - *Economics*: GDP Growth Rate, Inflation Rate, FDI Inflow, Current Account Deficit
  - *Defense*: Defense Budget, Border Readiness, Cyber Defense Capability
  - *Technology*: AI Research Investment, Semiconductor Dependency, Startup Ecosystem Score
  - *Climate*: Renewable Energy Share, Carbon Emissions, Water Stress Index
  - *Society*: Literacy Rate, HDI Score, Urban-Rural Divide
- **Preset Scenarios** — Load pre-defined crisis scenarios (e.g., "China Trade War", "Monsoon Failure", "Cyber Attack")
- **Run Simulation** — AI returns structured SimResult[] covering topic, impact, direction, and magnitude
- **Simulation Results Board** — Color-coded outcome cards grouped by impact direction
- **National Objectives Panel** — Track progress against India's strategic goals
- **Priority Action Board** — AI-recommended actions based on simulation outcomes
- **Data Credibility Footer** — Source confidence and data quality indicators

---

### 4. 🗺️ Geo-Intelligence Map

Interactive geospatial intelligence visualization.

- **Leaflet-powered Interactive Map** — Dynamic world map with India-centric intelligence overlays
- **GeoFlow Map** — Flow-based visualization of trade routes, diplomatic corridors, and strategic movement
- **Clickable Country Nodes** — Tap any country to get bilateral intelligence summary with India
- **Layer Toggle** — Switch between political, economic flow, and threat overlay modes

---

### 5. 👤 Citizen Portal

A dedicated civic interface sandboxed from the official intelligence layer.

#### 📋 Government Scheme Explorer
- **Scheme Browsing** — Browse 50+ live Indian government schemes categorized by domain
- **Scheme Tracking** — "Track" button to bookmark schemes of interest
- **Domain Filter** — Filter schemes by Geopolitics, Economics, Defense, Technology, Climate, or Society
- **AI Scheme Summary** — One-sentence Gemini-powered summary generated on-click
- **Scheme Detail Modal** — Full description, beneficiary info, deadline, ministry, and direct application URL
- **In-modal AI Chatbot (ARIA)** — Context-aware assistant to answer scheme eligibility, documentation, and process questions

#### 📢 Complaint Filing System
- **Multi-step Complaint Form** — Department selection → complaint text → optional image upload → OTP verification
- **AI Complaint Analysis** — Gemini analyzes submitted complaint and returns:
  - ⚖️ Gravity Score: `Low / Medium / High / Critical`
  - 🏷️ Problem Type Classification
  - ✍️ AI-refined professional version of the complaint text
  - 🖼️ Image verification (checks if image matches complaint & detects AI-generated images)
- **OTP Verification** — Phone number verified via Twilio before submission (prevents spam)
- **Email Notification** — Automated confirmation email sent via Nodemailer on successful submission
- **Complaint Stats Dashboard** — Live pie and bar charts of complaints by department, gravity, and status
- **Supabase Persistence** — All complaints stored with full metadata in Supabase PostgreSQL

#### 💬 Citizen AI Assistant (ARIA)
- **Context-aware chatbot** — Answers questions about government schemes, welfare programs, and civic rights
- **Conversation history** — Full multi-turn dialogue support
- **Streaming typing effect** — Real-time character-by-character response rendering

---

### 6. 🤖 AI Infrastructure

The platform uses a **multi-provider, multi-key AI fallback chain** to ensure zero-downtime AI responses.

#### Server-side AI Stack (lib/ai.ts)
```
Groq (Llama 3.3 70B) → NVIDIA/Mixtral → NVIDIA/Llama → Gemini Flash
```
- Multiple API keys per provider, shuffled per request for load distribution
- Automatic retry on 429 rate-limit responses
- callAI() unified interface across all providers

#### Client-side AI
- Gemini API called directly from browser (for low-latency citizen features)
- Multiple NEXT_PUBLIC_GEMINI_API_KEYS rotated per request

#### AI Tasks Performed

| Task | Model | Where |
|---|---|---|
| Domain news analysis → entity graph + insights | Groq / Gemini | /api/chat |
| Scheme one-sentence summary | Gemini | /api/chat |
| Complaint gravity + type classification | Gemini | /api/complaints |
| Scheme chatbot (ARIA) | Gemini | /api/chat |
| News trend charts generation | Groq / Gemini | /api/trend-analysis |
| Article comparison | Gemini | /api/compare-articles |
| Strategic simulation | Groq (Llama 3.3 70B) | Client-side Groq API |
| Map intelligence summaries | Gemini | /api/map-intel |

---

## 🛠️ Tech Stack

### Core Framework
| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 16.1.6 | Full-stack React framework (App Router) |
| **React** | 19.2.3 | UI library |
| **TypeScript** | ^5 | Type safety across the entire codebase |

### AI & ML
| Technology | Purpose |
|---|---|
| **Google Gemini Flash** | Primary AI for summarization, analysis, chatbot |
| **Groq (Llama 3.3 70B)** | Strategic simulation, fast inference |
| **NVIDIA / Mixtral / Llama** | Fallback AI providers |

### Data Visualization
| Library | Purpose |
|---|---|
| **Recharts** | Area, Bar, Line, Pie, Radar, Scatter charts |
| **D3.js** | Custom entity knowledge graph (force-directed) |
| **Three.js + @react-three/fiber + @react-three/drei** | 3D Hero animation on landing page |
| **Leaflet** | Interactive geospatial map |
| **react-simple-maps** | World map choropleth / flow visualizations |

### Animation & UI
| Library | Purpose |
|---|---|
| **Framer Motion** | Page transitions, stagger animations, magnetic buttons, AnimatePresence |
| **@studio-freight/lenis** | Smooth scroll experience |
| **Tailwind CSS v4** | Utility-first styling |
| **Lucide React** | Icon library |
| **class-variance-authority + clsx + tailwind-merge** | Component variant system |

### Backend & Auth
| Technology | Purpose |
|---|---|
| **NextAuth.js** | Role-based authentication (Official / Citizen) |
| **Supabase** | PostgreSQL database for complaints and user data |
| **Nodemailer** | Transactional emails (complaint confirmation) |
| **Twilio** | OTP SMS verification for complaint filing |
| **Axios** | HTTP client for external API calls |

### Data Sources & APIs
| Source | Data |
|---|---|
| **World Bank API** | Historical macroeconomic indicators per domain |
| **RSS Parser + global feeds** | Live news from 120+ global sources |
| **Groq API** | Ultra-fast LLM inference |
| **Google Gemini API** | Multi-key AI with rate-limit rotation |

### Developer Tooling
| Tool | Purpose |
|---|---|
| **ESLint** | Linting (eslint-config-next) |
| **cross-env** | Cross-platform environment variables |
| **PostCSS + @tailwindcss/postcss** | CSS processing pipeline |

---

## 🔌 API Routes

All server-side API routes live under `app/api/`:

| Route | Method | Description |
|---|---|---|
| `/api/ai-complete` | POST | Unified AI proxy (Groq → NVIDIA → Gemini fallback) |
| `/api/chat` | POST | Scheme summarization + contextual chatbot (ARIA) |
| `/api/complaints` | POST / GET | File complaint + fetch complaint stats from Supabase |
| `/api/news` | GET | Fetch domain-filtered live news from RSS/news APIs |
| `/api/trend-analysis` | POST | AI-generated trend charts data for a domain |
| `/api/compare-articles` | POST | AI side-by-side comparison of two news articles |
| `/api/map-intel` | POST | Country-level bilateral intelligence summary |
| `/api/schemes` | GET | Fetch government schemes catalog |
| `/api/worldbank` | GET | World Bank time-series data per domain indicator |
| `/api/otp` | POST | Send OTP via Twilio for complaint verification |
| `/api/twilio` | POST | Twilio webhook handler |
| `/api/auth` | — | NextAuth.js authentication routes |

---

## 🏗️ Architecture

```
ii2026/
├── app/
│   ├── page.tsx              # Landing page (3D hero, feature showcase, login)
│   ├── official/             # Official intelligence dashboard
│   │   ├── page.tsx          # Main command center
│   │   ├── NewsLab.tsx       # News intelligence lab
│   │   ├── SimLab.tsx        # Strategic simulation lab
│   │   ├── MapView.tsx       # Leaflet geo-intelligence map
│   │   ├── GeoFlowMap.tsx    # Trade/diplomatic flow map
│   │   ├── IntelPanel.tsx    # Heatmap & metrics panels
│   │   ├── SimBoard.tsx      # Simulation control & objectives board
│   │   └── data.ts           # Static intelligence data
│   ├── citizen/
│   │   └── page.tsx          # Citizen portal (schemes + complaints + ARIA)
│   └── api/                  # 12 server-side API route handlers
├── components/
│   └── landing/
│       ├── Hero3D.tsx        # Three.js 3D animated hero
│       └── LoginCard.tsx     # Role-based auth card
├── lib/
│   ├── ai.ts                 # Unified AI client (multi-provider fallback chain)
│   ├── gemini.ts             # Gemini-specific analysis functions
│   ├── rss.ts                # RSS feed fetcher & parser
│   ├── news.ts               # News aggregation utilities
│   ├── schemes.ts            # Government schemes data layer
│   ├── worldbank.ts          # World Bank API client
│   ├── mailer.ts             # Nodemailer email client
│   ├── twilioClient.ts       # Twilio SMS client
│   └── utils.ts              # Shared utilities (DOMAIN_CONFIG, risk scoring)
└── types/                    # TypeScript type declarations
```

---

## 🔐 Security & Access Control

- **Role-gated access** via NextAuth.js — Officials and Citizens see entirely different UIs
- **OTP verification** before any complaint submission
- **End-to-end encrypted** data flows
- **Full audit trail** on every complaint and AI action
- **Image AI-detection** — Gemini checks if uploaded complaint images are AI-generated
- **No API keys in source** — all secrets via `.env.local` or deployment platform secrets

---

*Built for India's governance future — 2026.*
