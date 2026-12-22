import { NextResponse } from "next/server";
import { countLabel } from "@/lib/came-from";
import { resourceIds } from "@/lib/count-resources";
import { recordCount, type CountStage } from "@/lib/count-server";
import { clientIp, rateLimit } from "@/lib/rate-limit";

// Tallies assessments started and finished, flashcards opened, and consultation forms
// opened, for every visitor. Only the stage, subject or flashcard set and a fixed label
// for how the visit arrived are passed on: no cookie, IP address, answers or score.
// Nothing here goes to Meta.
const assessmentStages = new Set(["start", "finish"]);
const subjects = new Set(["biology", "chemistry", "physics", "maths"]);

const empty = (status: number) => new NextResponse(null, { status });

export async function POST(request: Request) {
  if (!rateLimit(`count:${clientIp(request)}`, { limit: 30, windowMs: 60_000 }).allowed) return empty(429);

  const body = (await request.json().catch(() => null)) as { stage?: unknown; subject?: unknown; source?: unknown } | null;
  const stage = String(body?.stage);
  const subject = String(body?.subject);
  const source = countLabel(typeof body?.source === "string" ? body.source : undefined);

  if (stage === "consult-open") {
    // Sending the request is counted by the contact route, once it is accepted.
    await recordCount(stage, "site", source);
  } else if (stage === "resource-open" && resourceIds.has(subject)) {
    await recordCount(stage, subject, source);
  } else if (assessmentStages.has(stage) && subjects.has(subject)) {
    await recordCount(stage as CountStage, subject, source);
  } else {
    return empty(400);
  }

  return empty(204);
}
