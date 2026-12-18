"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SessionProvider } from "next-auth/react";
import {
  Globe,
  LineChart,
  Shield,
  Zap,
  Leaf,
  Landmark,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Mail,
  Lock,
  Radio,
  GitBranch,
  SlidersHorizontal,
  FileCheck2,
  Plus,
} from "lucide-react";
import LoginCard from "@/components/landing/LoginCard";

// ─── Data ────────────────────────────────────────────────────────────────────

const DOMAINS = [
  {
    code: "01",
    icon: Globe,
    label: "Geopolitics",
    indicator: "NY.GDP.MKTP.CD",
    accent: "#1D4ED8",
    desc: "Bilateral posture, border stability, sanctions exposure, and multilateral corridor monitoring.",
  },
  {
    code: "02",
    icon: LineChart,
    label: "Economics",
    indicator: "FP.CPI.TOTL.ZG",
    accent: "#059669",
    desc: "Inflation pressure, RBI rate sensitivity, currency volatility, and trade-balance modeling.",
  },
  {
    code: "03",
    icon: Shield,
    label: "Defense",
    indicator: "MS.MIL.XPND.GD.ZS",
    accent: "#6D28D9",
    desc: "Force modernization, indigenous procurement, maritime security, and cyber threat vectors.",
  },
  {
    code: "04",
    icon: Zap,
    label: "Technology",
    indicator: "IT.NET.USER.ZS",
    accent: "#D97706",
    desc: "Semiconductor supply chains, sovereign AI compute, DPI adoption, and digital infrastructure.",
  },
  {
    code: "05",
    icon: Leaf,
    label: "Climate",
    indicator: "EN.ATM.CO2E.PC",
    accent: "#0D9488",
    desc: "Monsoon anomalies, grid renewable capacity, water stress indices, and crop risk alerts.",
  },
  {
    code: "06",
    icon: Landmark,
    label: "Society",
    indicator: "SI.POV.NAHC",
    accent: "#BE123C",
    desc: "Welfare scheme reach, healthcare coverage, urban strain, and verified citizen grievances.",
  },
];

const BLUEPRINT_MODULES = [
  {
    id: "ontology",
    index: "01",
    tag: "ENTITY ONTOLOGY",
    title: "Every nation, corridor, and policy linked in one live graph.",
    desc: "News events are parsed into weighted entities—countries, ministries, commodities, and treaties—surfacing second-order dependencies across all six strategic domains.",
    bullets: ["D3 force-directed relationship topology", "Automated entity risk scoring (0–100)", "Live bilateral weightings & threat tags"],
    icon: Radio,
  },
  {
    id: "causal",
    index: "02",
    tag: "CAUSAL REASONING",
    title: "Trace shockwaves before they hit domestic indicators.",
    desc: "Instead of isolated headlines, Bharat Intelligence maps cause-and-effect chains from upstream triggers directly to India's fiscal, inflation, and security posture.",
    bullets: ["Multi-hop dependency chains", "Cross-source cabinet comparison (Advocate / Counter / Arbiter)", "One-click Markdown brief export"],
    icon: GitBranch,
  },
  {
    id: "simlab",
    index: "03",
    tag: "STRATEGIC SIM LAB",
    title: "Stress-test policy decisions with what-if crisis modeling.",
    desc: "Adjust crude prices, tariff pressure, repo rates, or border readiness sliders to model cascading 90-day outcomes and prioritize counter-measures.",
    bullets: ["Domain-calibrated parameter vectors", "Pre-built crisis scenarios & custom shocks", "Quantified action priority boards"],
    icon: SlidersHorizontal,
  },
  {
    id: "citizen",
    index: "04",
    tag: "CITIZEN PIPELINE",
    title: "Sandboxed civic portal with AI-triaged grievance resolution.",
    desc: "Citizens discover eligible welfare schemes via ARIA and file verified complaints backed by Twilio OTP, image authenticity checks, and automated severity routing.",
    bullets: ["50+ searchable government schemes", "Gemini severity & image-authenticity triage", "Twilio SMS OTP + Nodemailer receipts"],
    icon: FileCheck2,
  },
] as const;

const STAKEHOLDERS = [
  {
    tier: "TIER 01 · ANALYSTS",
    title: "Geopolitical & Macro Analysts",
    desc: "Correlate 120+ global RSS & institutional feeds against World Bank time-series without switching tools.",
    deliverable: "News Lab · Multi-perspective Cabinet Comparison · Trend Radar",
    href: "/official",
    cta: "Open Intelligence Desk",
  },
  {
    tier: "TIER 02 · OFFICIALS",
    title: "Policy & Ministry Decision-Makers",
    desc: "Monitor ranked critical alerts, inspect causal flow maps, and export classified situation briefs in seconds.",
    deliverable: "Command Dashboard · Sim Lab · Citizen Grievance Escalations",
    href: "/official",
    cta: "Open Command Center",
  },
  {
    tier: "TIER 03 · PUBLIC",
    title: "Citizens & Civic Stakeholders",
    desc: "Explore welfare programs in plain language, track scheme deadlines, and submit verified local grievances.",
    deliverable: "Scheme Explorer · ARIA Civic Copilot · Verified Complaint Tracking",
    href: "/citizen",
    cta: "Open Citizen Portal",
  },
];

const ARCHITECTURE_SPECS = [
  {
    layer: "Multi-LLM Inference",
    spec: "Groq GPT-OSS-120B → Qwen 3.8 27B → Gemini 2.5 Flash",
    detail: "Automated key-pool rotation & 429 failover",
  },
  {
    layer: "Data Grounding",
    spec: "World Bank Indicators · 120+ Global & Indian RSS Feeds",
    detail: "Live FX/commodity feeds & domain filtering",
  },
  {
    layer: "Role Isolation",
    spec: "NextAuth.js + Supabase Role-Gated Access",
    detail: "Official command isolated from sandboxed civic portal",
  },
  {
    layer: "Verification Stack",
    spec: "Twilio SMS OTP · Gemini Vision Check · Nodemailer",
    detail: "Anti-spam gating & automated gravity classification",
  },
];

const FAQS = [
  {
    q: "How does Bharat Intelligence differ from a standard news aggregator?",
    a: "Standard feeds stop at headlines. Bharat Intelligence extracts structured entities, maps cross-domain causal chains, grounds signals against World Bank macroeconomic time-series, and lets analysts run multi-variable policy simulations.",
  },
  {
    q: "How is citizen data kept separate from the official intelligence layer?",
    a: "Access is strictly role-gated. The Citizen Portal operates as a dedicated civic interface for welfare scheme discovery and verified grievance submission, while official analytics, simulation tools, and triage queues reside in the Official Command layer.",
  },
  {
    q: "What happens if a primary AI provider experiences rate limits or downtime?",
    a: "Every server endpoint runs through a fault-tolerant multi-provider failover chain with shuffled key pools—automatically stepping from Groq to Google Gemini 2.5 Flash so workflows remain responsive.",
  },
  {
    q: "How are citizen complaints prioritized and verified?",
    a: "Submissions pass phone OTP verification via Twilio, undergo AI gravity classification (Low to Critical) and image-authenticity checks, and are routed immediately to the Official Citizen Reports queue with email confirmation.",
  },
];

// ─── Navbar ──────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Capabilities", href: "#blueprint" },
    { label: "Domains", href: "#domains" },
    { label: "Stakeholders", href: "#audience" },
    { label: "Architecture", href: "#architecture" },
    { label: "Access", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F7F6F2]/92 backdrop-blur-md border-b border-[#D8DCE3] text-[#0B1220]"
          : "bg-[#070B14]/70 backdrop-blur-md border-b border-white/10 text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <img
            src="/emblem-india.svg"
            alt="State Emblem of India"
            className={`w-6 h-auto object-contain transition-all ${scrolled ? "" : "invert brightness-200 opacity-90"}`}
          />
          <div className="flex items-baseline gap-2.5">
            <span className="font-display font-bold text-base tracking-tight">
              Bharat Intelligence
            </span>
            <span
              className={`hidden sm:inline-block text-[10px] font-mono uppercase tracking-[0.16em] pl-2.5 border-l ${
                scrolled ? "border-slate-300 text-slate-500" : "border-white/20 text-slate-400"
              }`}
            >
              Ontology Engine
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`text-xs font-medium tracking-wide transition-colors ${
                scrolled
                  ? "text-slate-600 hover:text-slate-950"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <Link
            href="/citizen"
            className={`text-xs font-medium px-3.5 py-2 rounded-lg border transition-colors ${
              scrolled
                ? "border-slate-300 text-slate-700 hover:bg-slate-100"
                : "border-white/15 text-slate-200 hover:bg-white/10"
            }`}
          >
            Citizen Portal
          </Link>
          <Link
            href="/official"
            className={`text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 transition-colors ${
              scrolled
                ? "bg-[#0B1220] text-white hover:bg-slate-800"
                : "bg-white text-slate-950 hover:bg-slate-100"
            }`}
          >
            Official Desk <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden p-2 text-current"
          aria-label="Toggle navigation"
        >
          <div className="w-5 space-y-1.5">
            <span className={`block h-0.5 bg-current transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 bg-current transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 bg-current transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0B1120] text-white border-t border-white/10 px-6 py-4 space-y-3"
          >
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block text-sm text-slate-300 hover:text-white py-1"
              >
                {l.label}
              </a>
            ))}
            <div className="pt-2 flex gap-2">
              <Link href="/official" className="flex-1 text-center py-2.5 rounded-lg bg-white text-slate-950 text-xs font-semibold">
                Official Desk
              </Link>
              <Link href="/citizen" className="flex-1 text-center py-2.5 rounded-lg border border-white/20 text-white text-xs font-semibold">
                Citizen Portal
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Interactive Product Blueprint Schematic ─────────────────────────────────

function BlueprintSchematic({ activeId }: { activeId: string }) {
  if (activeId === "ontology") {
    return (
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-slate-200 pb-3">
          <span>ENTITY TOPOLOGY · GEOPOLITICS</span>
          <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold">LIVE GRAPH</span>
        </div>
        <div className="grid grid-cols-3 gap-3 items-center py-2">
          <div className="p-3 rounded-xl border border-slate-200 bg-white">
            <div className="text-[10px] font-mono text-slate-400">NODE · STATE</div>
            <div className="text-sm font-bold text-slate-900 mt-0.5">India</div>
            <div className="text-[11px] text-blue-700 font-semibold mt-1">Core Hub</div>
          </div>
          <div className="flex flex-col items-center gap-1.5 text-center">
            <div className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
              Energy Corridor · 0.82
            </div>
            <div className="w-full h-px bg-slate-300 relative">
              <span className="absolute right-0 -top-1 w-2 h-2 border-t border-r border-slate-400 rotate-45" />
            </div>
            <div className="text-[10px] font-mono text-amber-700">Sanctions Exposure</div>
          </div>
          <div className="p-3 rounded-xl border border-amber-200 bg-amber-50/50">
            <div className="text-[10px] font-mono text-amber-700">RISK · 72/100</div>
            <div className="text-sm font-bold text-slate-900 mt-0.5">Brent Crude</div>
            <div className="text-[11px] text-amber-800 font-medium mt-1">Rising Sensitivity</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-slate-200 text-xs">
          {[
            { k: "Quad Alignment", v: "78%", c: "text-blue-700" },
            { k: "Defense Readiness", v: "81/100", c: "text-violet-700" },
            { k: "Macro Stability", v: "74/100", c: "text-emerald-700" },
          ].map((item) => (
            <div key={item.k} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
              <div className="text-[10px] text-slate-500">{item.k}</div>
              <div className={`font-mono font-bold text-sm mt-0.5 ${item.c}`}>{item.v}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeId === "causal") {
    const steps = [
      { label: "Upstream Trigger", text: "Red Sea shipping disruption + crude +11%", badge: "EXTERNAL", color: "border-red-200 bg-red-50/60 text-red-800" },
      { label: "Transmission Vector", text: "Import bill widens → INR depreciation pressure", badge: "FX / TRADE", color: "border-amber-200 bg-amber-50/60 text-amber-800" },
      { label: "Domestic Policy Effect", text: "RBI rate-cut window narrows; CPI monitoring raised", badge: "MONETARY", color: "border-blue-200 bg-blue-50/60 text-blue-800" },
    ];
    return (
      <div className="p-6 space-y-3">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-slate-200 pb-3">
          <span>CAUSAL TRACE ENGINE</span>
          <span className="text-blue-700 bg-blue-50 px-2 py-0.5 rounded font-semibold">3-HOP CHAIN</span>
        </div>
        <div className="space-y-2.5 pt-1">
          {steps.map((s, idx) => (
            <div key={s.label} className="relative">
              <div className={`p-3.5 rounded-xl border ${s.color} flex items-center justify-between gap-3`}>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider opacity-75">
                    0{idx + 1} · {s.label}
                  </div>
                  <div className="text-xs font-semibold text-slate-900 mt-0.5">{s.text}</div>
                </div>
                <span className="text-[9px] font-mono font-bold px-2 py-1 rounded bg-white/80 border border-current/15 flex-shrink-0">
                  {s.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeId === "simlab") {
    return (
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-slate-200 pb-3">
          <span>SCENARIO MATRIX · SHOCK TEST</span>
          <span className="text-violet-700 bg-violet-50 px-2 py-0.5 rounded font-semibold">90-DAY HORIZON</span>
        </div>
        <div className="space-y-3">
          {[
            { name: "Brent Crude Price", val: "$104 / bbl", delta: "+18%", pct: "74%" },
            { name: "RBI Repo Rate", val: "6.50%", delta: "HOLD", pct: "65%" },
            { name: "Semiconductor Domestic Share", val: "31%", delta: "+9%", pct: "48%" },
          ].map((row) => (
            <div key={row.name} className="p-3 rounded-xl bg-white border border-slate-200">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-slate-800">{row.name}</span>
                <span className="font-mono text-slate-600">
                  {row.val} <span className="text-blue-700 font-bold ml-1">({row.delta})</span>
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-[#0B1220] rounded-full" style={{ width: row.pct }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-slate-200 pb-3">
        <span>GRIEVANCE TRIAGE TICKET · #R-8042</span>
        <span className="text-red-700 bg-red-50 px-2 py-0.5 rounded font-semibold">CRITICAL</span>
      </div>
      <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-900">Drinking Water Pipeline Rupture — Ward 14</span>
          <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">OTP VERIFIED</span>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          Gemini AI Classification: <strong className="text-slate-800">Municipal Water Supply</strong> · Image check passed (authentic field photo) · Routed to District Authority.
        </p>
        <div className="flex items-center gap-2 pt-1 text-[10px] font-mono text-slate-500">
          <span className="px-2 py-0.5 rounded bg-slate-100">TWILIO SMS ✓</span>
          <span className="px-2 py-0.5 rounded bg-slate-100">EMAIL RECEIPT ✓</span>
          <span className="px-2 py-0.5 rounded bg-slate-100">MAP PINNED ✓</span>
        </div>
      </div>
    </div>
  );
}

// ─── Main Landing Page ───────────────────────────────────────────────────────

export default function LandingPage() {
  const [activeBlueprint, setActiveBlueprint] = useState<string>("ontology");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState({ name: "", email: "", org: "", message: "" });
  const [sent, setSent] = useState(false);

  const currentModule =
    BLUEPRINT_MODULES.find((m) => m.id === activeBlueprint) ?? BLUEPRINT_MODULES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <SessionProvider>
      <div className="min-h-screen bg-[#F7F6F2] text-[#0B1220] font-sans antialiased selection:bg-[#0B1220] selection:text-white">
        <Navbar />

        {/* ── 1. SOVEREIGN SPLIT HERO ──────────────────────────────────────── */}
        <section
          id="home"
          className="relative bg-[#070B14] text-white pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden border-b border-white/10"
        >
          {/* Architectural coordinate grid (subtle, crisp, zero neon blobs) */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.28) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
          <img
            src="/emblem-india.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -right-16 top-16 w-[440px] h-auto opacity-[0.04] invert"
          />

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left 7 Columns */}
              <div className="lg:col-span-7 space-y-7">
                <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.04] text-[11px] font-mono tracking-[0.15em] uppercase text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  National Decision Infrastructure · India
                </div>

                <h1 className="font-display font-bold text-[clamp(2.6rem,5.4vw,4.75rem)] leading-[1.01] tracking-[-0.035em] text-white">
                  Unified Ontology for India&apos;s{" "}
                  <span
                    className="font-normal italic text-amber-300/95"
                    style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                  >
                    Strategic Signals.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300/90 max-w-2xl leading-relaxed font-normal">
                  Connect geopolitics, macroeconomics, defense posture, technology,
                  climate risk, and verified citizen grievances inside one causal
                  intelligence graph—built for policy analysts and public governance.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/official"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-950 font-semibold text-sm hover:bg-slate-100 transition-colors"
                  >
                    Launch Official Command <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/citizen"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/20 bg-white/[0.04] text-white font-medium text-sm hover:bg-white/10 transition-colors"
                  >
                    Explore Citizen Portal
                  </Link>
                </div>

                {/* Ruled Telemetry Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 mt-4 border-t border-white/12">
                  {[
                    { num: "06", label: "Strategic Domains" },
                    { num: "120+", label: "Global & Indian Feeds" },
                    { num: "3-Tier", label: "LLM Failover Stack" },
                    { num: "50+", label: "Citizen Schemes Indexed" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="font-mono font-semibold text-2xl text-white tracking-tight">
                        {stat.num}
                      </div>
                      <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 5 Columns: Access Terminal */}
              <div id="login" className="lg:col-span-5 flex lg:justify-end">
                <LoginCard />
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. INTERACTIVE SYSTEM BLUEPRINT ──────────────────────────────── */}
        <section id="blueprint" className="py-24 px-6 border-b border-[#D8DCE3]">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
              <div className="lg:col-span-7">
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-blue-700 font-semibold mb-3">
                  System Capabilities
                </div>
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-[-0.03em] text-[#0B1220]">
                  From raw OSINT signals to{" "}
                  <span
                    className="font-normal italic text-slate-700"
                    style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                  >
                    decision-grade clarity.
                  </span>
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm text-slate-600 leading-relaxed">
                Select a subsystem below to inspect how Bharat Intelligence ingests live feeds,
                reasons about downstream impact, models shocks, and routes civic grievances.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 border border-[#D8DCE3] rounded-2xl bg-white overflow-hidden shadow-[0_12px_40px_rgba(11,18,32,0.04)]">
              {/* Left Tab Rail */}
              <div className="lg:col-span-5 divide-y divide-[#E6E8ED] border-b lg:border-b-0 lg:border-r border-[#D8DCE3]">
                {BLUEPRINT_MODULES.map((mod) => {
                  const active = mod.id === activeBlueprint;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setActiveBlueprint(mod.id)}
                      className={`w-full text-left p-5 transition-colors cursor-pointer flex items-start gap-4 ${
                        active ? "bg-[#F7F6F2]" : "bg-white hover:bg-slate-50/70"
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-semibold px-2 py-1 rounded ${
                          active
                            ? "bg-[#0B1220] text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {mod.index}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500">
                          {mod.tag}
                        </div>
                        <div className="text-sm font-bold text-[#0B1220] mt-0.5 leading-snug">
                          {mod.title}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Interactive Preview */}
              <div className="lg:col-span-7 bg-[#FAF9F6] flex flex-col justify-between">
                <div className="p-7 pb-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-blue-700 font-semibold mb-2">
                    <currentModule.icon className="w-4 h-4" />
                    {currentModule.tag}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {currentModule.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {currentModule.bullets.map((b) => (
                      <span
                        key={b}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mx-6 mb-6 mt-2 rounded-xl border border-[#D8DCE3] bg-[#F7F6F2]">
                  <BlueprintSchematic activeId={activeBlueprint} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. MISSION EDITORIAL SPLIT ───────────────────────────────────── */}
        <section className="py-24 px-6 bg-white border-b border-[#D8DCE3]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl bg-[#0B1120] text-white p-10 overflow-hidden border border-slate-800">
                <img
                  src="/emblem-india.svg"
                  alt="State Emblem of India"
                  className="w-12 h-auto invert opacity-85 mb-8"
                />
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-300 mb-3">
                  Core Thesis
                </div>
                <blockquote
                  className="text-2xl sm:text-3xl leading-snug text-white italic"
                  style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                >
                  &ldquo;You don&apos;t govern a billion citizens by reading yesterday&apos;s
                  headlines—you model what connects them.&rdquo;
                </blockquote>
                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>SOVEREIGN ONTOLOGY LAYER</span>
                  <span>INDIA · 2026</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 font-semibold">
                The Problem We Solve
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#0B1220] leading-[1.1]">
                Fragmented briefings and disconnected grievance channels slow national response.
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Macroeconomic data sits in World Bank tables, geopolitical tension unfolds
                across dozens of newsrooms, and citizen grievances arrive unstructured across
                departments. Bharat Intelligence unifies both ends of governance—giving
                analysts live causal visibility while giving citizens an audited, AI-triaged
                channel to public schemes and resolution.
              </p>
              <div className="grid sm:grid-cols-3 gap-4 pt-2">
                {[
                  { title: "Signal Fusion", body: "Live RSS, market rates & World Bank time-series." },
                  { title: "Causal Clarity", body: "AI dependency chains & multi-perspective audits." },
                  { title: "Civic Loop", body: "OTP-verified grievance triage & scheme discovery." },
                ].map((p) => (
                  <div key={p.title} className="p-4 rounded-xl bg-[#F7F6F2] border border-[#E2E4E9]">
                    <div className="text-xs font-bold text-[#0B1220]">{p.title}</div>
                    <div className="text-xs text-slate-600 mt-1 leading-relaxed">{p.body}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. SIX STRATEGIC DOMAINS — RULED MATRIX ──────────────────────── */}
        <section id="domains" className="py-24 px-6 border-b border-[#D8DCE3]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-teal-700 font-semibold mb-3">
                  Intelligence Domains
                </div>
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#0B1220]">
                  Six strategic domains. One shared graph.
                </h2>
              </div>
              <Link
                href="/official"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1220] border border-[#CBD5E1] bg-white px-4 py-2.5 rounded-lg hover:bg-slate-50 transition-colors self-start"
              >
                Inspect Live Domain Matrix <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 border border-[#D8DCE3] rounded-2xl overflow-hidden bg-white">
              {DOMAINS.map((d, i) => (
                <Link
                  key={d.label}
                  href="/official"
                  className={`group p-7 flex flex-col justify-between transition-colors hover:bg-[#F7F6F2] border-[#E5E7EB] ${
                    i % 3 !== 2 ? "lg:border-r" : ""
                  } ${i < 3 ? "lg:border-b" : ""} ${i % 2 === 0 ? "sm:border-r lg:border-r-0" : ""} ${
                    i < 4 ? "sm:border-b lg:border-b-0" : ""
                  } border-b sm:border-b-0`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-xs text-slate-400 font-semibold">
                        {d.code}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {d.indicator}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <d.icon className="w-5 h-5" style={{ color: d.accent }} />
                      <h3 className="font-display font-bold text-lg text-[#0B1220]">
                        {d.label}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {d.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700 group-hover:text-blue-700">
                    <span>Open {d.label} feed</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. STAKEHOLDER TIERS ─────────────────────────────────────────── */}
        <section id="audience" className="py-24 px-6 bg-[#0B1120] text-white border-b border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-14">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-amber-300 font-semibold mb-3">
                Role-Isolated Workspaces
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-white">
                Designed for analysts, policy leaders, and citizens alike.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {STAKEHOLDERS.map((s) => (
                <div
                  key={s.tier}
                  className="p-7 rounded-2xl border border-white/12 bg-white/[0.03] flex flex-col justify-between hover:border-white/25 transition-colors"
                >
                  <div>
                    <div className="text-[10px] font-mono tracking-[0.16em] text-slate-400 mb-3">
                      {s.tier}
                    </div>
                    <h3 className="font-display font-bold text-xl text-white mb-3">
                      {s.title}
                    </h3>
                    <p className="text-sm text-slate-300/90 leading-relaxed mb-6">
                      {s.desc}
                    </p>
                  </div>
                  <div className="pt-5 border-t border-white/10 space-y-4">
                    <div className="text-[11px] font-mono text-slate-400 leading-relaxed">
                      {s.deliverable}
                    </div>
                    <Link
                      href={s.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-amber-300 transition-colors"
                    >
                      {s.cta} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 6. ARCHITECTURE SPECS + FAQ ──────────────────────────────────── */}
        <section id="architecture" className="py-24 px-6 bg-white border-b border-[#D8DCE3]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-14 items-start">
            {/* Technical Stack Spec */}
            <div className="lg:col-span-6">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-blue-700 font-semibold mb-3">
                Engineering Architecture
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#0B1220] mb-6">
                Built for fault-tolerant, low-latency inference.
              </h3>
              <div className="border border-[#D8DCE3] rounded-2xl divide-y divide-[#E5E7EB] overflow-hidden">
                {ARCHITECTURE_SPECS.map((item) => (
                  <div key={item.layer} className="p-5 bg-[#FAF9F6]/60">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                        {item.layer}
                      </span>
                      <span className="text-[11px] text-emerald-700 font-medium">
                        {item.detail}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-[#0B1220]">
                      {item.spec}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div className="lg:col-span-6">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 font-semibold mb-3">
                Common Questions
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#0B1220] mb-6">
                Security, data & verification
              </h3>
              <div className="border border-[#D8DCE3] rounded-2xl divide-y divide-[#E5E7EB] overflow-hidden">
                {FAQS.map((faq, i) => {
                  const isOpen = openFaq === i;
                  return (
                    <div key={faq.q} className="bg-white">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : i)}
                        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <span className="text-sm font-semibold text-[#0B1220]">
                          {faq.q}
                        </span>
                        <Plus
                          className={`w-4 h-4 text-slate-500 flex-shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-45 text-[#0B1220]" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── 7. REQUEST ACCESS ────────────────────────────────────────────── */}
        <section id="contact" className="py-24 px-6 bg-[#F7F6F2]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-blue-700 font-semibold">
                Institutional Onboarding
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#0B1220]">
                Request authorized workspace access.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                For ministries, policy think-tanks, and research analysts seeking dedicated
                deployment or custom intelligence connectors.
              </p>

              <div className="space-y-4 pt-4 border-t border-[#D8DCE3]">
                {[
                  {
                    icon: MapPin,
                    title: "Command Center",
                    body: "New Delhi, India · National Data Infrastructure Layer",
                  },
                  {
                    icon: Mail,
                    title: "Onboarding Desk",
                    body: "contact@bharat-intelligence.in",
                  },
                  {
                    icon: Lock,
                    title: "Compliance Standard",
                    body: "Role-gated access audited under IT Act 2000 & DPDP Act 2023.",
                  },
                ].map((info) => (
                  <div key={info.title} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-[#D8DCE3] flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-4 h-4 text-slate-700" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#0B1220]">{info.title}</div>
                      <div className="text-xs text-slate-600 mt-0.5">{info.body}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              {sent ? (
                <div className="p-10 rounded-2xl bg-white border border-[#D8DCE3] text-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" strokeWidth={1.6} />
                  <h3 className="font-display font-bold text-xl text-[#0B1220] mb-1">
                    Access Request Logged
                  </h3>
                  <p className="text-sm text-slate-600 mb-5">
                    Thank you, {form.name || "Applicant"}. Our onboarding team will review your
                    institutional details and follow up shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => { setSent(false); setForm({ name: "", email: "", org: "", message: "" }); }}
                    className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="p-7 sm:p-8 rounded-2xl bg-white border border-[#D8DCE3] space-y-5 shadow-[0_8px_30px_rgba(11,18,32,0.03)]"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="req-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="req-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Dr. Aarav Mehta"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-[#FAF9F6] text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label htmlFor="req-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Official Email
                      </label>
                      <input
                        id="req-email"
                        name="email"
                        type="email"
                        required
                        placeholder="name@institution.gov.in"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-[#FAF9F6] text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="req-org" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Ministry / Institution
                    </label>
                    <input
                      id="req-org"
                      name="org"
                      type="text"
                      required
                      placeholder="Department, Research Council, or Agency"
                      value={form.org}
                      onChange={(e) => setForm({ ...form, org: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-[#FAF9F6] text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label htmlFor="req-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Operational Scope
                    </label>
                    <textarea
                      id="req-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Describe the domains, feeds, or simulation requirements for your team..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-[#FAF9F6] text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#0B1220] text-white font-semibold text-sm hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Submit Access Request →
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* ── 8. FOOTER ────────────────────────────────────────────────────── */}
        <footer className="bg-[#070B14] text-white border-t border-white/10 px-6 pt-16 pb-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
              <div className="md:col-span-5">
                <div className="flex items-center gap-2.5 mb-3">
                  <img
                    src="/emblem-india.svg"
                    alt="State Emblem of India"
                    className="w-5 h-auto invert opacity-90"
                  />
                  <span className="font-display font-bold text-lg tracking-tight">
                    Bharat Intelligence
                  </span>
                </div>
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-amber-300/90 mb-3">
                  National Ontology Engine
                </div>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
                  AI-powered national decision infrastructure connecting strategic domains
                  and verified civic feedback across India.
                </p>
              </div>

              <div className="md:col-span-2">
                <h5 className="text-xs font-mono uppercase tracking-wider text-slate-300 mb-4">
                  Workspaces
                </h5>
                <ul className="space-y-2.5 text-xs text-slate-400">
                  <li><Link href="/official" className="hover:text-white transition-colors">Official Command</Link></li>
                  <li><Link href="/citizen" className="hover:text-white transition-colors">Citizen Portal</Link></li>
                  <li><a href="#blueprint" className="hover:text-white transition-colors">Capabilities</a></li>
                </ul>
              </div>

              <div className="md:col-span-2">
                <h5 className="text-xs font-mono uppercase tracking-wider text-slate-300 mb-4">
                  Domains
                </h5>
                <ul className="space-y-2.5 text-xs text-slate-400">
                  <li><a href="#domains" className="hover:text-white transition-colors">Geopolitics</a></li>
                  <li><a href="#domains" className="hover:text-white transition-colors">Economics</a></li>
                  <li><a href="#domains" className="hover:text-white transition-colors">Defense & Tech</a></li>
                  <li><a href="#domains" className="hover:text-white transition-colors">Climate & Society</a></li>
                </ul>
              </div>

              <div className="md:col-span-3">
                <h5 className="text-xs font-mono uppercase tracking-wider text-slate-300 mb-4">
                  Governance
                </h5>
                <ul className="space-y-2.5 text-xs text-slate-400">
                  <li><a href="#architecture" className="hover:text-white transition-colors">System Architecture</a></li>
                  <li><a href="#architecture" className="hover:text-white transition-colors">DPDP Act 2023 Compliance</a></li>
                  <li><a href="#contact" className="hover:text-white transition-colors">Request Onboarding</a></li>
                </ul>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
              <p>© 2026 Bharat Intelligence Platform. Role-gated decision infrastructure.</p>
              <span className="font-mono text-[11px]">v2.6 · NEW DELHI</span>
            </div>
          </div>
        </footer>
      </div>
    </SessionProvider>
  );
}
