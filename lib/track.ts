// Meta Pixel events beyond the page view. Nothing is sent unless the visitor
// allowed advertising cookies. Never pass answers, scores, names, email
// addresses or phone numbers: the cookie notice says we do not share them.
import { MARKETING_COOKIE } from "@/lib/meta-pixel";

function send(kind: "track" | "trackCustom", event: string, params: Record<string, string>) {
  if (!document.cookie.split("; ").includes(`${MARKETING_COOKIE}=allow`)) return;
  try {
    window.fbq?.(kind, event, params);
  } catch {
    // Measuring ads must never break an assessment or a booking request.
  }
}

/** A new assessment was started. */
export function trackAssessmentStart(subject: string) {
  send("trackCustom", "AssessmentStart", { subject });
}

/** The last question was answered. Not fired when saved results are reopened. */
export function trackAssessmentComplete(subject: string) {
  send("trackCustom", "AssessmentComplete", { subject });
}

/** A consultation request was accepted by the server. */
export function trackBookingLead() {
  send("track", "Lead", { content_name: "consultation_request" });
}
