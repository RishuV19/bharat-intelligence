"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase-client";
import { Landmark, UserCircle, ArrowRight, ShieldCheck } from "lucide-react";

export default function LoginCard() {
    const [mounted, setMounted] = useState(false);
    useEffect(() => { setMounted(true); }, []);
    const [selected, setSelected] = useState<"official" | "user">("official");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleGoogleLogin() {
        setLoading(true);
        setError("");

        const redirectTo =
            typeof window !== "undefined"
                ? `${window.location.origin}/auth/callback?role=${selected}`
                : `http://localhost:3000/auth/callback?role=${selected}`;

        const { error: authError } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo,
                queryParams: {
                    access_type: "offline",
                    prompt: "consent",
                },
            },
        });

        if (authError) {
            setError(authError.message);
            setLoading(false);
        }
    }

    function handleDemoLogin(role: "official" | "user") {
        setLoading(true);
        window.location.href = role === "official" ? "/official" : "/citizen";
    }

    if (!mounted) {
        return (
            <div
                className="w-full max-w-[430px] h-[390px] rounded-2xl border border-white/10 bg-[#0D1322]/90"
            />
        );
    }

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
                        <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400">
                            Access Gateway · v2.6
                        </div>
                        <h2 className="font-display font-bold text-xl text-white mt-0.5 tracking-tight">
                            Authenticate Workspace
                        </h2>
                    </div>
                    <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    </div>
                </div>

                {/* Segmented role switch */}
                <div className="mb-5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                        01 / Clearance Tier
                    </div>
                    <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-black/40 border border-white/10">
                        <button
                            type="button"
                            onClick={() => { setSelected("official"); setError(""); }}
                            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                selected === "official"
                                    ? "bg-blue-600 text-white shadow-sm"
                                    : "text-slate-400 hover:text-white"
                            }`}
                        >
                            <Landmark className="w-3.5 h-3.5" />
                            Official Command
                        </button>
                        <button
                            type="button"
                            onClick={() => { setSelected("user"); setError(""); }}
                            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                selected === "user"
                                    ? "bg-emerald-600 text-white shadow-sm"
                                    : "text-slate-400 hover:text-white"
                            }`}
                        >
                            <UserCircle className="w-3.5 h-3.5" />
                            Citizen Portal
                        </button>
                    </div>
                </div>

                {/* Google Sign In */}
                <div className="space-y-3">
                    <AnimatePresence>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="text-xs px-3 py-2 rounded-lg bg-red-500/10 text-red-300 border border-red-500/25"
                            >
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <button
                        type="button"
                        onClick={handleGoogleLogin}
                        disabled={loading}
                        className="w-full py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2.5 bg-white text-slate-950 hover:bg-slate-100 disabled:opacity-50 transition-all cursor-pointer shadow-sm"
                    >
                        {loading ? (
                            <>
                                <span className="w-4 h-4 border-2 border-slate-400 border-t-slate-900 rounded-full animate-spin" />
                                Verifying Credentials...
                            </>
                        ) : (
                            <>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                                </svg>
                                Continue with Google ({selected === "official" ? "Official" : "Citizen"})
                            </>
                        )}
                    </button>
                </div>

                {/* Instant Sandbox Launch */}
                <div className="mt-6 pt-5 border-t border-white/10">
                    <div className="flex items-center justify-between mb-2.5">
                        <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400">
                            02 / Instant Sandbox Preview
                        </span>
                        <span className="text-[10px] font-mono text-emerald-400/90">
                            LIVE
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
