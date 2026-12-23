"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { startGoogleAnalytics, stopGoogleAnalytics } from "@/lib/google-analytics";
import { MARKETING_COOKIE } from "@/lib/meta-pixel";

type Choice = "allow" | "decline";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const choiceEvent = "gcse2med-cookie-choice";
const maxAge = 180 * 24 * 60 * 60;
let initialized = false;
let lastPage: string | null = null;

function readChoice(): Choice | null {
  const value = document.cookie.split("; ").find((item) => item.startsWith(`${MARKETING_COOKIE}=`));
  if (value === `${MARKETING_COOKIE}=allow`) return "allow";
  if (value === `${MARKETING_COOKIE}=decline`) return "decline";
  return null;
}

function subscribe(notify: () => void) {
  window.addEventListener(choiceEvent, notify);
  window.addEventListener("focus", notify);
  window.addEventListener("pageshow", notify);
  return () => {
    window.removeEventListener(choiceEvent, notify);
    window.removeEventListener("focus", notify);
    window.removeEventListener("pageshow", notify);
  };
}

function syncPageView() {
  if (readChoice() !== "allow") {
    if (lastPage !== null) window.fbq?.("consent", "revoke");
    stopGoogleAnalytics();
    lastPage = null;
    return;
  }

  startGoogleAnalytics();

  if (lastPage === window.location.pathname) return;
  if (!initialized) {
    const base = document.getElementById("meta-pixel-base");
    if (!base?.textContent) return;
    const script = document.createElement("script");
    script.textContent = base.textContent;
    document.head.appendChild(script);
    if (!window.fbq) return;
    initialized = true;
  } else {
    if (lastPage === null) window.fbq?.("consent", "grant");
    window.fbq?.("track", "PageView");
  }
  lastPage = window.location.pathname;
}

export function MarketingCookies() {
  const pathname = usePathname();
  const choice = useSyncExternalStore(subscribe, readChoice, () => undefined);
  const [editing, setEditing] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const showChoices = editing || (choice === null && !dismissed);

  useEffect(() => {
    syncPageView();
  }, [choice, pathname]);

  function save(value: Choice) {
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${MARKETING_COOKIE}=${value}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
    syncPageView();
    window.dispatchEvent(new Event(choiceEvent));
    setDismissed(true);
    setEditing(false);
  }

  const buttonStyle = "rounded-lg border border-ink-300 bg-white px-2 py-2 text-[13px] font-semibold text-ink-900 hover:bg-ink-50";
  return (
    <>
      <button type="button" className="underline hover:text-brand-700" onClick={() => setEditing(true)}>
        Cookie settings
      </button>
      {showChoices && (
        <section
          aria-labelledby="marketing-cookie-title"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-md rounded-card border border-ink-200 bg-white p-3 text-left text-ink-900 shadow-lg"
        >
          <h2 id="marketing-cookie-title" className="sr-only">Optional cookies</h2>
          <p className="text-[13px] leading-snug">
            <strong>Optional cookies.</strong> Can Google Analytics see what you view, press and watch here, and can we
            tell Meta when you visit, do an assessment or ask for a chat? We never send your answers, score or anything
            you type. Under 13? Choose “Keep off”.
            {" "}<Link href="/privacy#advertising-cookies" className="underline" onClick={() => { setDismissed(true); setEditing(false); }}>Privacy policy</Link>
          </p>
          {editing && choice && (
            <p className="mt-2 text-[13px]">Optional cookies are currently {choice === "allow" ? "on" : "off"}.</p>
          )}
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button type="button" className={buttonStyle} onClick={() => save("decline")}>
              {choice === "allow" ? "Turn off" : "Keep off"}
            </button>
            <button type="button" className={buttonStyle} onClick={() => save("allow")}>I’m 13 or over, I agree</button>
          </div>
        </section>
      )}
    </>
  );
}
