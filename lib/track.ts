// Meta Pixel and Google Analytics events beyond the page view. Nothing is sent
// unless the visitor allowed optional cookies. Never pass answers, scores, names, email
// addresses or phone numbers: the cookie notice says we do not share them.
import { MARKETING_COOKIE } from "@/lib/meta-pixel";

function allowed() {
  return document.cookie.split("; ").includes(`${MARKETING_COOKIE}=allow`);
}

function send(kind: "track" | "trackCustom", event: string, params: Record<string, string>) {
  if (!allowed()) return;
  try {
    window.fbq?.(kind, event, params);
  } catch {
    // Measuring ads must never break an assessment or a booking request.
  }
}

function sendGoogle(event: string, params: Record<string, string>) {
  if (!allowed()) return;
  try {
    window.gtag?.("event", event, params);
  } catch {
    // Same rule: measuring must never break the page.
  }
}

/** Anything else worth counting: what was pressed, opened or watched. Google Analytics only. */
export function trackEvent(event: string, params: Record<string, string> = {}) {
  sendGoogle(event, Object.fromEntries(Object.entries(params).map(([key, value]) => [key, value.slice(0, 100)])));
}

/** A new assessment was started. */
export function trackAssessmentStart(subject: string) {
  send("trackCustom", "AssessmentStart", { subject });
  sendGoogle("assessment_start", { subject });
}

/** The last question was answered. Not fired when saved results are reopened. */
export function trackAssessmentComplete(subject: string) {
  send("trackCustom", "AssessmentComplete", { subject });
  sendGoogle("assessment_complete", { subject });
}

/** A consultation request was accepted by the server. */
export function trackBookingLead() {
  send("track", "Lead", { content_name: "consultation_request" });
  sendGoogle("generate_lead", { lead_type: "chat_request" });
}
