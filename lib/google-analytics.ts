// Google Analytics 4. Loaded only after the visitor agrees to optional cookies,
// and only on the live domain so local runs and previews stay out of the reports.
export const GA_MEASUREMENT_ID = "G-V5RM1XR5KS";

const cookieSeconds = 180 * 24 * 60 * 60;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function setDisabled(disabled: boolean) {
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_MEASUREMENT_ID}`] = disabled;
}

export function startGoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) return;
  if (!/(^|\.)gcse2med\.com$/.test(window.location.hostname)) return;
  setDisabled(false);
  if (window.gtag) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js reads the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  // Page changes inside the site are picked up by GA4's enhanced measurement.
  window.gtag("config", GA_MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: cookieSeconds,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

export function stopGoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) return;
  setDisabled(true);

  const host = window.location.hostname.replace(/^www\./, "");
  for (const item of document.cookie.split("; ")) {
    const name = item.split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    document.cookie = `${name}=; Path=/; Max-Age=0`;
    document.cookie = `${name}=; Path=/; Max-Age=0; Domain=.${host}`;
  }
}
