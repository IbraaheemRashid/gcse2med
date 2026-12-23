"use client";

// Records what people press and how far down they read, for visitors who agreed
// to optional cookies. Google Analytics only. Labels come from the website's own
// wording: never from anything a visitor typed, chose as an answer or scored.
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trackEvent } from "@/lib/track";

const pressable = "a[href], button, summary";

// Answer choices, self-ratings, a student's own cards and their exam dates.
const privateControls =
  '[data-key], [data-ci], [data-fk^="opt-"], .idk-btn, .option, #rateYes, #rateNo, [data-del], [data-edit], .exam-rm';

// Inside the study tools only these known controls count, so card and answer
// text can never be picked up from a button nobody listed here.
const toolControls =
  "a, summary, [id], [data-fk], [data-board], [data-course], [data-tier], [data-mode], [data-study], [data-filter], " +
  ".topic, .btn, .tier-btn, .back, .minibtn, .toolbtn, .ctl, .start-btn, .quick15, .customcard";

const clean = (text: string | null | undefined) => (text ?? "").replace(/\s+/g, " ").trim();

/** The button or link that was pressed, looking inside the study tools too. */
function pressed(event: Event) {
  for (const node of event.composedPath()) {
    if (node instanceof Element && node.matches(pressable)) return node as HTMLElement;
  }
  return null;
}

function toolLabel(control: HTMLElement) {
  if (!control.matches(toolControls)) return "";
  if (control.matches(".topic")) return `Topic: ${clean(control.querySelector("b")?.textContent)}`;
  // The result cards in an assessment show a score, so they are not named.
  if (control.matches(".topic-card") && !control.dataset.fk) return "Topic result";
  // Numbers are dropped: several of these buttons count wrong answers.
  const words = clean((control.getAttribute("aria-label") || control.textContent)?.replace(/\d+/g, ""));
  return words || control.id || control.dataset.fk || "";
}

function area(control: HTMLElement) {
  if (control.closest('[role="dialog"]')) return "Chat pop-up";
  if (control.closest("header")) return "Menu";
  if (control.closest("footer")) return "Footer";
  if (control.closest("[data-sticky-bar]")) return "Phone bottom bar";
  return clean(control.closest("section")?.querySelector("h1, h2")?.textContent) || "Page";
}

function onClick(event: Event) {
  const control = pressed(event);
  if (!control || control.matches(privateControls)) return;
  // The cookie choice itself is not recorded.
  if (control.closest('[aria-labelledby="marketing-cookie-title"]')) return;

  const inTool = control.getRootNode() instanceof ShadowRoot;
  const href = control.getAttribute("href") ?? "";

  // These addresses can carry what someone typed, so nothing from them is sent.
  if (href.startsWith("mailto:")) return trackEvent("email_click", { area: area(control) });
  if (href.startsWith("tel:")) return trackEvent("phone_click", { area: area(control) });

  const label = inTool ? toolLabel(control) : clean(control.getAttribute("aria-label") || control.textContent);
  if (!label) return;

  // Opening a question and closing it again are the same press; count the opening.
  if (!inTool && control.tagName === "SUMMARY") {
    if (!(control.parentElement as HTMLDetailsElement).open) trackEvent("faq_open", { link_text: label.replace(/\s*\+$/, "") });
    return;
  }

  const params: Record<string, string> = { link_text: label, area: inTool ? "Study tool" : area(control) };
  // Which card the button belongs to, for buttons that all say the same thing.
  const item = inTool ? "" : clean(control.closest("div")?.parentElement?.querySelector("h3, h4")?.textContent);
  if (item) params.item = item;
  if (control instanceof HTMLAnchorElement) params.link_url = control.origin + control.pathname + control.hash;
  trackEvent("button_click", params);
}

function onBookingOpen(event: Event) {
  const source = (event as CustomEvent<{ source?: string }>).detail?.source;
  trackEvent("chat_open", { area: source ?? "unknown" });
}

export function SiteTracking() {
  const pathname = usePathname();

  useEffect(() => {
    document.addEventListener("click", onClick, true);
    window.addEventListener("gcse2med:booking-open", onBookingOpen);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("gcse2med:booking-open", onBookingOpen);
    };
  }, []);

  // Which headings were reached, once each per page.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        trackEvent("section_view", { section: clean(entry.target.textContent) });
      }
    });
    document.querySelectorAll("main h2").forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
