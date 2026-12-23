"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Field, checkboxClasses, inputClasses } from "@/components/ui/Field";
import { Turnstile } from "@/components/site/Turnstile";
import { site } from "@/content/site";
import { subjects, levels } from "@/content/subjects";
import { countConsultationOpen } from "@/lib/count";
import { trackBookingLead, trackEvent } from "@/lib/track";
import { cameFrom } from "@/lib/came-from";

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

const options = subjects.flatMap((subject) =>
  subject.levels.map((level) => {
    const levelName = levels.find((entry) => entry.id === level)?.name ?? level;
    return `${levelName} ${subject.name}`;
  }),
);

function SubjectField() {
  return (
    <Field label="Subject of interest" optional>
      <select name="subject" defaultValue="" className={inputClasses}>
        <option value="">Not sure yet</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </Field>
  );
}

function TipsOptIn() {
  return (
    <label className="mt-5 flex items-start gap-3 text-sm text-ink-600">
      <input name="marketingConsent" type="checkbox" className={checkboxClasses} />
      <span>
        Send me occasional revision tips and updates from GCSE2MED. You can unsubscribe at any time.
      </span>
    </label>
  );
}

/** Three things are enough to ring a parent back. The rest is there for anyone who wants it. */
function ChatFields() {
  return (
    <>
      <div className="grid gap-3 sm:gap-5">
        <Field label="Your name">
          <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={inputClasses} />
        </Field>
        <Field label="Phone or WhatsApp number">
          <input name="phone" required minLength={7} maxLength={40} type="tel" autoComplete="tel" className={inputClasses} />
        </Field>
        <Field label="Your child’s year">
          <select name="yearGroup" required defaultValue="" className={inputClasses}>
            <option value="" disabled>Choose a year</option>
            <option value="Year 9">Year 9</option>
            <option value="Year 10">Year 10</option>
            <option value="Year 11">Year 11</option>
            <option value="Resitting">Resitting</option>
            <option value="Other">Other</option>
          </select>
        </Field>
      </div>

      <details className="mt-3 text-sm">
        <summary className="cursor-pointer py-1 font-semibold text-brand-700">
          Add a best time, subject or email (optional)
        </summary>
        <div className="mt-3 grid gap-3.5 sm:gap-5">
          <Field label="Best time to call (UK)">
            <select name="bestTime" defaultValue="" className={inputClasses}>
              <option value="">Any time</option>
              <option value="Weekday daytime">Weekday daytime</option>
              <option value="Weekday after school (4 to 6pm)">Weekday after school (4 to 6pm)</option>
              <option value="Weekday evening (6 to 9pm)">Weekday evening (6 to 9pm)</option>
              <option value="Weekend">Weekend</option>
            </select>
          </Field>
          <SubjectField />
          <Field label="Email address">
            <input name="email" type="email" autoComplete="email" className={inputClasses} />
          </Field>
        </div>
        <TipsOptIn />
      </details>
    </>
  );
}

export function ContactForm({ consultation = false }: { consultation?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [token, setToken] = useState("");
  const [emailFallback, setEmailFallback] = useState(`mailto:${site.email}`);

  // Counts the form being shown, for everyone. Requests that are sent are counted by the server.
  useEffect(() => {
    if (consultation) countConsultationOpen();
  }, [consultation]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError(null);

    const form = new FormData(event.currentTarget);
    const yearGroup = String(form.get("yearGroup") ?? "");
    const bestTime = String(form.get("bestTime") ?? "") || "Any time";
    const emailBody = `Name: ${form.get("name")}\nEmail: ${form.get("email") || "Not provided"}\nPhone: ${form.get("phone") || "Not provided"}\nSubject: ${form.get("subject") || "Not sure yet"}\n${consultation ? `Year group: ${yearGroup}\nBest time to call: ${bestTime}\n` : ""}${form.get("message") || "Please contact me to arrange a chat."}`;
    setEmailFallback(`mailto:${site.email}?subject=${encodeURIComponent(consultation ? "Free chat request" : "Website enquiry")}&body=${encodeURIComponent(emailBody)}`);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(form.get("name") ?? ""),
          email: String(form.get("email") ?? ""),
          phone: String(form.get("phone") ?? ""),
          consultation,
          cameFrom: consultation ? cameFrom : undefined,
          subject: String(form.get("subject") ?? "") || undefined,
          message: consultation ? `Chat request (not confirmed). Year group: ${yearGroup}. Best time to call: ${bestTime}.\n${form.get("message") || "Please contact me to arrange a chat."}` : String(form.get("message") ?? ""),
          marketingConsent: form.get("marketingConsent") === "on",
          website: String(form.get("website") ?? ""),
          turnstileToken: token || undefined,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "Something went wrong.");

      setStatus("sent");
      if (consultation) trackBookingLead();
      else trackEvent("contact_message");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
      setStatus("error");
      trackEvent("form_error", { area: consultation ? "Chat request" : "Contact form" });
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-card border border-emerald-200 bg-emerald-50 p-8">
        <h2 className="text-xl font-bold text-emerald-900">{consultation ? "Chat request sent" : "Message sent"}</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-emerald-800">
          {consultation
            ? "Thank you. Yahiya or Subayr will call or WhatsApp you on the number you gave us. The call takes about 10 minutes."
            : "Thank you. We’ll be in touch using the contact details you provided. We look forward to hearing more about your child."}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      /* Keeps what was typed out of the web address if the page has not finished loading. */
      method="post"
      className={`rounded-card border border-ink-200 bg-white shadow-card sm:p-8 ${consultation ? "p-4" : "p-6"}`}
    >
      {consultation ? (
        <ChatFields />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your name">
            <input name="name" required autoComplete="name" className={inputClasses} />
          </Field>
          <Field label="Email address">
            <input name="email" type="email" required autoComplete="email" className={inputClasses} />
          </Field>
          <Field label="Phone">
            <input name="phone" required minLength={7} maxLength={40} type="tel" autoComplete="tel" className={inputClasses} />
          </Field>
          <SubjectField />
          <Field label="How can we help?" className="sm:col-span-2">
            <textarea
              name="message"
              required
              rows={5}
              className={inputClasses}
              placeholder="Which year group is your child in, and what are you finding hardest at the moment?"
            />
          </Field>
        </div>
      )}

      {/* Honeypot — hidden from people, irresistible to bots. */}
      <div aria-hidden="true" className="h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {consultation ? null : <TipsOptIn />}

      <Turnstile siteKey={siteKey} onToken={setToken} />

      {error ? (
        <p role="alert" className="mt-4 rounded-lg bg-flag-50 px-3 py-2 text-sm text-flag-800">
          {error} <a className="underline" href={emailFallback}>Open your email app to send these details to {site.email}</a>. Your request has not been sent.
        </p>
      ) : null}

      <Button type="submit" size="lg" className={consultation ? "mt-3 w-full" : "mt-6"} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : consultation ? "Get my free call" : "Send message"}
      </Button>

      <p className="mt-4 text-xs leading-relaxed text-ink-500">
        {consultation ? "No obligation. " : null}We use your details to reply to your enquiry, and for updates only if you opt in. See our{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-brand-700">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}

