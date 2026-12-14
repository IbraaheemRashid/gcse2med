/**
 * Works out how this visit reached the site, so a consultation request or the
 * assessment count can say which ad or website it came from.
 *
 * Held in page memory only: no cookie and nothing saved on the device. It is
 * read once, from the first page of the visit, and is lost on a reload.
 */

// utm_content values on the ads. An ad without one cannot be named.
const adNames: Record<string, string> = {
  gta_game: "Game Can Wait (GTA)",
  drop_controller: "Drop The Controller",
  final_chance: "Final Chance",
  first_session: "First Session Free",
  chat_losing_marks: "Free Call: Losing Marks",
  chat_after_mocks: "Free Call: After Mocks",
  chat_on_track: "Free Call: On Track",
};

const clean = (value: string | null) =>
  (value ?? "").replace(/[^a-z0-9_ -]/gi, "").slice(0, 40);

export function describeArrival(search: string, referrer: string, ownHost: string): string {
  const params = new URLSearchParams(search);
  const source = clean(params.get("utm_source"));
  const campaign = clean(params.get("utm_campaign"));
  const content = clean(params.get("utm_content"));

  if (source === "facebook" && clean(params.get("utm_medium")) === "paid_social") {
    if (adNames[content]) return `Facebook/Instagram ad: ${adNames[content]}`;
    if (campaign.startsWith("assessments")) {
      return "Facebook/Instagram free assessment ad (can't tell which one)";
    }
    return `Facebook/Instagram ad${campaign ? ` (${campaign})` : ""}`;
  }
  if (source) return `Link tagged "${source}"`;
  if (params.has("fbclid")) return "A Facebook or Instagram link";

  let host = "";
  try {
    host = new URL(referrer).hostname.replace(/^(www|m|l|lm)\./, "");
  } catch {
    // No referrer, or not a web address.
  }
  if (!host || host === ownHost.replace(/^www\./, "")) return "Unknown";
  if (/(^|\.)google\./.test(host)) return "Google";
  if (host === "facebook.com") return "Facebook";
  if (host === "instagram.com") return "Instagram";
  return host.slice(0, 80);
}

// The only labels the assessment count accepts, so the count sheet cannot be
// filled with campaign names, website addresses or made-up text.
const countLabels = new Set([
  ...Object.values(adNames).map((name) => `Facebook/Instagram ad: ${name}`),
  "Facebook/Instagram free assessment ad (can't tell which one)",
  "Another Facebook/Instagram ad",
  "A Facebook or Instagram link",
  "Google",
  "Facebook",
  "Instagram",
  "Another website or link",
  "Unknown",
]);

export function countLabel(arrival: string | undefined): string {
  if (!arrival) return "Unknown";
  if (countLabels.has(arrival)) return arrival;
  return arrival.startsWith("Facebook/Instagram ad") ? "Another Facebook/Instagram ad" : "Another website or link";
}

/** Evaluated when the first page loads, before any in-site navigation. */
export const cameFrom =
  typeof window === "undefined"
    ? undefined
    : describeArrival(window.location.search, document.referrer, window.location.hostname);
