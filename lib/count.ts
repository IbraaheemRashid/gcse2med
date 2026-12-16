import { cameFrom, countLabel } from "@/lib/came-from";

// Anonymous tally for every visitor, separate from the consent-gated Meta Pixel.
// Sends no cookie and nothing that identifies anyone.
function send(stage: string, subject: string) {
  fetch("/api/count", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ stage, subject, source: countLabel(cameFrom) }),
    credentials: "omit",
    keepalive: true,
  }).catch(() => {
    // Counting must never get in the way of an assessment or a booking.
  });
}

export function countAssessment(stage: "start" | "finish", subject: string) {
  send(stage, subject);
}

/**
 * A free resource was opened (flashcards, question generator) or a file was
 * downloaded. `id` is a short fixed name such as "biology-flashcards" or
 * "chemistry-checklist". Nothing about the visitor is sent.
 */
export function countResource(stage: "resource-open" | "resource-download", id: string) {
  send(stage, id);
}

/** The consultation request form was shown. */
export function countConsultationOpen() {
  send("consult-open", "site");
}
