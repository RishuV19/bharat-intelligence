"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Landmark, UserCircle, ArrowRight, ShieldCheck } from "lucide-react";

export default function LoginCard() {
    const router = useRouter();
    const [mounted, setMounted] = useState(false);
    useEffect(() => { setMounted(true); }, []);
    const [selected, setSelected] = useState<"official" | "user">("official");
    const [loading, setLoading] = useState(false);

    function handleDemoLogin(role: "official" | "user") {
        setLoading(true);
        router.push(role === "official" ? "/official" : "/citizen");
    }

    if (!mounted) {
        return (
            <div
                className="w-full max-w-[430px] h-[360px] rounded-2xl border border-white/10 bg-[#0D1322]/90"
            />
        );
    }

    const isOfficial = selected === "official";

    return (
        <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[430px] rounded-2xl border border-white/12 bg-[#0D1322]/95 shadow-[0_24px_80px_rgba(0,0,0,0.55)] overflow-hidden"
        >
            {/* Top accent hairline */}
            <div className="h-[2px] w-full bg-gradient-to-r from-amber-500/80 via-white/40 to-emerald-500/80" />

            <div className="p-7">
                {/* Terminal header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                    <div>
                        <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-emerald-400">
                            Demo Access · Instant Entry
                        </div>
                        <h2 className="font-display font-bold text-xl text-white mt-0.5 tracking-tight">
                            Launch Workspace
                        </h2>
                    </div>
                    <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    </div>
                </div>

                {/* Segmented role switch */}
                <div className="mb-5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                        01 / Select Role
                    </div>
                    <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-black/40 border border-white/10">
                        <button
                            type="button"
                            onClick={() => setSelected("official")}
                            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                isOfficial
                                    ? "bg-blue-600 text-white shadow-sm"
                                    : "text-slate-400 hover:text-white"
                            }`}
                        >
                            <Landmark className="w-3.5 h-3.5" />
                            Official Command
                        </button>
                        <button
                            type="button"
                            onClick={() => setSelected("user")}
                            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                !isOfficial
                                    ? "bg-emerald-600 text-white shadow-sm"
                                    : "text-slate-400 hover:text-white"
                            }`}
                        >
                            <UserCircle className="w-3.5 h-3.5" />
                            Citizen Portal
                        </button>
                    </div>
                </div>

                {/* Active role summary + Primary Demo Login CTA */}
                <div className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-slate-300 leading-relaxed">
                        {isOfficial ? (
                            <>
                                <span className="font-semibold text-white">Official Mode:</span>{" "}
                                Access live OSINT feeds, Causal Flow Map, News Lab, Strategic Sim Lab, and Citizen Reports.
                            </>
                        ) : (
                            <>
                                <span className="font-semibold text-white">Citizen Mode:</span>{" "}
                                Explore 50+ government schemes, ask ARIA, track complaints, and view grievance statistics.
                            </>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => handleDemoLogin(selected)}
                        disabled={loading}
                        className="w-full py-3.5 px-4 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 bg-white text-slate-950 hover:bg-slate-100 disabled:opacity-60 transition-all cursor-pointer shadow-sm"
                    >
                        {loading ? (
                            <>
                                <span className="w-4 h-4 border-2 border-slate-400 border-t-slate-900 rounded-full animate-spin" />
                                Opening Workspace...
                            </>
                        ) : (
                            <>
                                Open {isOfficial ? "Official Dashboard" : "Citizen Portal"}
                                <ArrowRight className="w-4 h-4" />
                            </>
                        )}
                    </button>
                </div>

                {/* Direct Jump Links */}
                <div className="mt-6 pt-5 border-t border-white/10">
                    <div className="flex items-center justify-between mb-2.5">
                        <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400">
                            02 / Quick Switch
                        </span>
                        <span className="text-[10px] font-mono text-emerald-400/90">
                            NO SIGN-IN REQUIRED
                        </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            type="button"
                            onClick={() => handleDemoLogin("official")}
                            className="group flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 transition-all cursor-pointer"
                        >
                            <span>Official Desk</span>
                            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 group-hover:text-white transition-all" />
                        </button>
                        <button
                            type="button"
                            onClick={() => handleDemoLogin("user")}
                            className="group flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 transition-all cursor-pointer"
                        >
                            <span>Citizen Desk</span>
                            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 group-hover:text-white transition-all" />
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
