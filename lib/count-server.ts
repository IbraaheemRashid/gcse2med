import "server-only";

export type CountStage =
  | "start"
  | "finish"
  | "consult-open"
  | "consult-sent"
  | "resource-open"
  | "resource-download";

// Web app that adds one to the day's total (see scripts/assessment-count.gs).
// The built-in link is only used on the live site, so local runs count nothing.
const liveCountUrl =
  "https://script.google.com/macros/s/AKfycbz2mS1HmE5TNANlMhPUMuQ-KIuclTpt9-OXHt3Rz0wqMdp4GUGVr6HIOx0BbRc1dPkQ/exec";
const countUrl =
  process.env.ASSESSMENT_COUNT_URL || (process.env.VERCEL_ENV === "production" ? liveCountUrl : "");

/** Adds one to a day's total. Only the stage, subject and a fixed "came from" label are passed on. Never throws. */
export async function recordCount(stage: CountStage, subject: string, source?: string) {
  // Preview deployments must not add to the real totals.
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return;
  if (!countUrl) return;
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
