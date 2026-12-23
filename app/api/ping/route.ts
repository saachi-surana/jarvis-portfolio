import { NextResponse, type NextRequest } from "next/server";

// Answers the // GLOBAL_UPLINK panel: the browser times this request, and the
// city is the one Vercel attaches to the visitor's own request. Shown only to
// that visitor; nothing is stored or logged.
export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  const raw = req.headers.get("x-vercel-ip-city");
  let city: string | null = null;
  try { city = raw ? decodeURIComponent(raw) : null; } catch { city = null; }
  return NextResponse.json({ ok: true, city }, { headers: { "Cache-Control": "no-store" } });
}
