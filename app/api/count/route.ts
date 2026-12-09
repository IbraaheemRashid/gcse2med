import { NextResponse } from "next/server";
import { countLabel } from "@/lib/came-from";
import { clientIp, rateLimit } from "@/lib/rate-limit";

// Tallies assessments started and finished for every visitor. Only the stage,
// subject and a fixed label for how the visit arrived are passed on: no cookie,
// IP address, answers or score. Nothing here goes to Meta.
const stages = new Set(["start", "finish"]);
const subjects = new Set(["biology", "chemistry", "physics", "maths"]);

// Web app that adds one to the day's total (see scripts/assessment-count.gs).
// The built-in link is only used on the live site, so local runs count nothing.
const liveCountUrl =
  "https://script.google.com/macros/s/AKfycbz2mS1HmE5TNANlMhPUMuQ-KIuclTpt9-OXHt3Rz0wqMdp4GUGVr6HIOx0BbRc1dPkQ/exec";
const countUrl =
  process.env.ASSESSMENT_COUNT_URL || (process.env.VERCEL_ENV === "production" ? liveCountUrl : "");

const empty = (status: number) => new NextResponse(null, { status });

export async function POST(request: Request) {
  // Preview deployments must not add to the real totals.
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return empty(204);

  if (!rateLimit(`count:${clientIp(request)}`, { limit: 30, windowMs: 60_000 }).allowed) return empty(429);

  const body = (await request.json().catch(() => null)) as { stage?: unknown; subject?: unknown; source?: unknown } | null;
  const stage = String(body?.stage);
  const subject = String(body?.subject);
  const source = countLabel(typeof body?.source === "string" ? body.source : undefined);
  if (!stages.has(stage) || !subjects.has(subject)) return empty(400);

  if (countUrl) {
    try {
      const response = await fetch(countUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage, subject, source }),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) console.error("[count] not recorded:", response.status);
    } catch (error) {
      console.error("[count] not recorded:", error);
    }
  }

  return empty(204);
}
