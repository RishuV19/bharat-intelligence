import { NextRequest, NextResponse } from "next/server";
import { DOMAIN_HEATMAP } from "@/app/official/data";
import { DomainKey, DOMAIN_CONFIG } from "@/lib/utils";

export async function GET(req: NextRequest) {
    const domain = (req.nextUrl.searchParams.get("domain") ?? "geopolitics") as DomainKey;
    if (!DOMAIN_CONFIG[domain]) {
        return NextResponse.json({ error: "Invalid domain", data: [] }, { status: 400 });
    }
    return NextResponse.json({
        domain,
        data: DOMAIN_HEATMAP[domain] ?? DOMAIN_HEATMAP.geopolitics,
    });
}
