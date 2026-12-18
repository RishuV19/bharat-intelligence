/**
 * lib/store.ts — Supabase-backed complaints persistence with local JSON fallback
 * Uses the `complaints` Supabase table when reachable; automatically falls back
 * to `data/complaints.json` if Supabase is offline/unreachable.
 */
import fs from "fs";
import path from "path";
import { supabaseAdmin } from "./supabase-admin";

export interface ComplaintRecord {
    id: string;
    title: string;
    department: string;
    gravity: string;
    priority: "High" | "Medium" | "Low";
    problemType: string;
    status: "Filed" | "Under Review" | "Resolved";
    timestamp: string;
    location: string;
    lat: number;
    lng: number;
    userName: string;
    userEmail: string;
    description: string;
    originalLanguage?: string;
    originalText?: string;
}

const LOCAL_FILE = path.join(process.cwd(), "data", "complaints.json");
let supabaseBlockedUntil = 0;

function isSupabaseConfiguredAndReachable(): boolean {
    return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) && Date.now() >= supabaseBlockedUntil;
}

function markSupabaseFailure(errMsg?: string) {
    if (!errMsg || /fetch failed|ENOTFOUND|ECONNREFUSED|ETIMEDOUT/i.test(errMsg)) {
        supabaseBlockedUntil = Date.now() + 60_000;
    }
}

function readLocalComplaints(): ComplaintRecord[] {
    try {
        if (!fs.existsSync(LOCAL_FILE)) return [];
        const raw = fs.readFileSync(LOCAL_FILE, "utf8").trim();
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function writeLocalComplaints(records: ComplaintRecord[]): void {
    try {
        const dir = path.dirname(LOCAL_FILE);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(LOCAL_FILE, JSON.stringify(records, null, 2), "utf8");
    } catch (e) {
        console.error("Local complaints write error:", e);
    }
}

// Map Supabase row → ComplaintRecord
function rowToRecord(row: Record<string, unknown>): ComplaintRecord {
    return {
        id: String(row.id ?? ""),
        title: String(row.title ?? ""),
        department: String(row.department ?? ""),
        gravity: String(row.gravity ?? "Low"),
        priority: (row.priority as "High" | "Medium" | "Low") ?? "Low",
        problemType: String(row.problem_type ?? ""),
        status: (row.status as "Filed" | "Under Review" | "Resolved") ?? "Filed",
        timestamp: String(row.created_at ?? new Date().toISOString()),
        location: String(row.location ?? ""),
        lat: Number(row.lat ?? 20.5937),
        lng: Number(row.lng ?? 78.9629),
        userName: String(row.user_name ?? ""),
        userEmail: String(row.user_email ?? ""),
        description: String(row.description ?? ""),
        originalLanguage: row.original_language ? String(row.original_language) : undefined,
        originalText: row.original_text ? String(row.original_text) : undefined,
    };
}

export async function loadComplaints(): Promise<ComplaintRecord[]> {
    if (isSupabaseConfiguredAndReachable()) {
        try {
            const { data, error } = await supabaseAdmin
                .from("complaints")
                .select("*")
                .order("created_at", { ascending: false });

            if (!error && data) {
                return data.map(rowToRecord);
            }
            markSupabaseFailure(error?.message);
        } catch (e) {
            markSupabaseFailure(e instanceof Error ? e.message : undefined);
        }
    }
    return readLocalComplaints();
}

export async function addComplaint(complaint: ComplaintRecord): Promise<void> {
    if (isSupabaseConfiguredAndReachable()) {
        try {
            const { error } = await supabaseAdmin.from("complaints").insert({
                id: complaint.id,
                title: complaint.title,
                department: complaint.department,
                gravity: complaint.gravity,
                priority: complaint.priority,
                problem_type: complaint.problemType,
                status: complaint.status,
                location: complaint.location,
                lat: complaint.lat,
                lng: complaint.lng,
                user_name: complaint.userName,
                user_email: complaint.userEmail,
                description: complaint.description,
                original_language: complaint.originalLanguage ?? null,
                original_text: complaint.originalText ?? null,
            });
            if (!error) return;
            markSupabaseFailure(error.message);
        } catch (e) {
            markSupabaseFailure(e instanceof Error ? e.message : undefined);
        }
    }
    const existing = readLocalComplaints();
    writeLocalComplaints([complaint, ...existing]);
}

export async function updateComplaintStatus(
    id: string,
    status: ComplaintRecord["status"]
): Promise<ComplaintRecord | null> {
    if (isSupabaseConfiguredAndReachable()) {
        try {
            const { data, error } = await supabaseAdmin
                .from("complaints")
                .update({ status })
                .eq("id", id)
                .select()
                .single();

            if (!error && data) return rowToRecord(data);
            markSupabaseFailure(error?.message);
        } catch (e) {
            markSupabaseFailure(e instanceof Error ? e.message : undefined);
        }
    }
    const records = readLocalComplaints();
    const idx = records.findIndex((r) => r.id === id);
    if (idx === -1) return null;
    records[idx] = { ...records[idx], status };
    writeLocalComplaints(records);
    return records[idx];
}

export async function nextComplaintId(): Promise<string> {
    if (isSupabaseConfiguredAndReachable()) {
        try {
            const { data, error } = await supabaseAdmin
                .from("complaints")
                .select("id")
                .order("created_at", { ascending: false })
                .limit(1)
                .single();

            if (!error && data?.id) {
                const n = parseInt(String(data.id).replace("R-", ""), 10);
                return `R-${isNaN(n) ? 8000 : n + 1}`;
            }
            markSupabaseFailure(error?.message);
        } catch (e) {
            markSupabaseFailure(e instanceof Error ? e.message : undefined);
        }
    }
    const local = readLocalComplaints();
    if (local.length > 0 && local[0]?.id) {
        const n = parseInt(String(local[0].id).replace("R-", ""), 10);
        return `R-${isNaN(n) ? 8000 : n + 1}`;
    }
    return "R-8000";
}
