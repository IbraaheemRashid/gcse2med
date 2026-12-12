"use client";

import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { BookButton } from "./BookButton";

/**
 * A persistent call to action on small screens only.
 *
 * The free chat is the main action: it is the step that leads to a class. The
 * free assessment stays one tap away as the smaller button for parents who want
 * to look first.
 *
 * Hidden where it would compete with the page's own job: on the assessment
 * flow itself, and on /book and /contact, where the visitor is already doing
 * the thing this would send them to.
 */
const HIDDEN_ON = ["/assessment", "/resources", "/book", "/contact"];

export function StickyCta() {
  const pathname = usePathname();
  if (HIDDEN_ON.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
    return null;
  }

  return (
    <div
      /* pb keeps it clear of the iOS home indicator; the wrapper is
         pointer-events-none so the strip either side of the bar does not
         swallow taps on the page beneath it. */
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="pointer-events-auto mx-auto flex max-w-md items-center gap-2 rounded-full border border-ink-200 bg-white/95 p-1.5 shadow-[0_18px_48px_-16px_rgb(15_23_42_/_0.35)] backdrop-blur">
        <BookButton source="sticky-bar" variant="accent" size="sm" className="flex-1">
          Book a free chat
        </BookButton>
        <ButtonLink variant="secondary" href="/assessment" size="sm" className="shrink-0">
          Free assessment
        </ButtonLink>
      </div>
    </div>
  );
}
