"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Field, checkboxClasses, inputClasses } from "@/components/ui/Field";
import { Turnstile } from "@/components/site/Turnstile";
import { callMinutes, site } from "@/content/site";
import { subjects, levels } from "@/content/subjects";
import { countConsultationOpen } from "@/lib/count";
import { trackBookingLead } from "@/lib/track";
import { cameFrom } from "@/lib/came-from";

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

const options = subjects.flatMap((subject) =>
  subject.levels.map((level) => {
    const levelName = levels.find((entry) => entry.id === level)?.name ?? level;
    return `${levelName} ${subject.name}`;
  }),
);

const startOptions = ["As soon as possible", "Within the next month", "After the mocks", "Not sure yet"];

/**
 * `consultation` is the short form for the free call: name, email and phone are
 * needed, everything else is optional. `source` is where on the site it was
 * opened from, so a request can be traced back to the page that brought it.
 */
export function ContactForm({ consultation = false, source }: { consultation?: boolean; source?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [token, setToken] = useState("");
  const [sentTo, setSentTo] = useState("");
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
    const text = (key: string) => String(form.get(key) ?? "").trim();
    const grades = text("grades");
    const concern = text("concern");
    const startWhen = text("startWhen");
    const emailBody = consultation
      ? `Name: ${text("name")}\nEmail: ${text("email")}\nPhone: ${text("phone")}\nCurrent working grades: ${grades || "Not given"}\nMain concern: ${concern || "Not given"}\nWhen to start: ${startWhen || "Not given"}\n`
      : `Name: ${text("name")}\nEmail: ${text("email")}\nPhone: ${text("phone") || "Not provided"}\nSubject: ${text("subject") || "Not sure yet"}\n${text("message")}`;
    setEmailFallback(`mailto:${site.email}?subject=${encodeURIComponent(consultation ? "Free call request" : "Website enquiry")}&body=${encodeURIComponent(emailBody)}`);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: text("name"),
          email: text("email"),
          phone: text("phone"),
          consultation,
          cameFrom: consultation ? cameFrom : undefined,
          openedFrom: consultation ? source : undefined,
          grades: consultation ? grades || undefined : undefined,
          concern: consultation ? concern || undefined : undefined,
          startWhen: consultation ? startWhen || undefined : undefined,
          subject: text("subject") || undefined,
          message: consultation ? `Free call request (not confirmed).${concern ? ` Main concern: ${concern}` : ""}` : text("message"),
          marketingConsent: form.get("marketingConsent") === "on",
          website: text("website"),
          turnstileToken: token || undefined,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "Something went wrong.");

      setSentTo(text("email"));
      setStatus("sent");
      if (consultation) trackBookingLead();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-card border border-emerald-200 bg-emerald-50 p-8">
        <h2 className="text-xl font-bold text-emerald-900">{consultation ? "Thank you, we have your request" : "Message sent"}</h2>
        {consultation ? (
          <>
            <p className="mt-3 text-[15px] leading-relaxed text-emerald-800">
              In the next 24 hours, someone from the team will call or WhatsApp you to arrange your free {callMinutes} minute call.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-emerald-800">
              We are emailing a confirmation to <strong className="font-semibold">{sentTo}</strong> now. If it does not arrive within a few minutes, please check your junk folder.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-emerald-800">
              While you wait, the free assessment is the quickest way to see where your child is today.
            </p>
            <Link href="/assessment" className="mt-4 inline-block rounded-full bg-accent-300 px-6 py-3 font-semibold text-ink-900 hover:bg-accent-400">Take the free assessment</Link>
          </>
        ) : (
          <p className="mt-3 text-[15px] leading-relaxed text-emerald-800">
            Thank you. We’ll be in touch using the contact details you provided. We look forward to hearing more about your child.
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-card border border-ink-200 bg-white p-6 shadow-card sm:p-8"
    >
      {consultation ? <p className="mb-5 text-sm text-ink-600">Three quick details are all we need. We will call or WhatsApp you in the next 24 hours to arrange a time for your free {callMinutes} minute call. There is no obligation.</p> : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" className="sm:col-span-1">
          <input name="name" required autoComplete="name" className={inputClasses} />
        </Field>

        <Field label="Email address" className="sm:col-span-1">
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClasses}
          />
        </Field>

        <Field label="Phone" className="sm:col-span-2">
          <input name="phone" required minLength={7} maxLength={40} type="tel" autoComplete="tel" className={inputClasses} />
        </Field>

        {consultation ? (
          <>
            <Field label="Current working grades" optional className="sm:col-span-1">
              <input name="grades" maxLength={200} className={inputClasses} placeholder="For example Maths 5, Science 4" />
            </Field>
            <Field label="When would you like to start?" optional className="sm:col-span-1">
              <select name="startWhen" defaultValue="" className={inputClasses}>
                <option value="">Choose one</option>
                {startOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </Field>
            <Field label="What is your child finding hardest?" optional className="sm:col-span-2">
              <textarea name="concern" rows={3} maxLength={1500} className={inputClasses} placeholder="Anything you would like us to know before the call" />
            </Field>
          </>
        ) : (
          <>
            <Field label="Subject of interest" optional className="sm:col-span-2">
              <select name="subject" defaultValue="" className={inputClasses}>
                <option value="">Not sure yet</option>
                {options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="How can we help?" className="sm:col-span-2">
              <textarea
                name="message"
                required
                rows={5}
                className={inputClasses}
                placeholder="Which year group is your child in, and what are you finding hardest at the moment?"
              />
            </Field>
          </>
        )}
      </div>

      {/* Honeypot — hidden from people, irresistible to bots. */}
      <div aria-hidden="true" className="h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="mt-5 flex items-start gap-3 text-sm text-ink-600">
        <input
          name="marketingConsent"
          type="checkbox"
          className={checkboxClasses}
        />
        <span>
          Send me occasional revision tips and updates from GCSE2MED. You can
          unsubscribe at any time.
        </span>
      </label>

      <Turnstile siteKey={siteKey} onToken={setToken} />

      {error ? (
        <p role="alert" className="mt-4 rounded-lg bg-flag-50 px-3 py-2 text-sm text-flag-800">
          {error} <a className="underline" href={emailFallback}>Open your email app to send these details to {site.email}</a>. Your request has not been sent.
        </p>
      ) : null}

      <Button type="submit" size="lg" className="mt-6" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : consultation ? "Request my free call" : "Send message"}
      </Button>

      <p className="mt-4 text-xs leading-relaxed text-ink-500">
        We use your details to reply to your enquiry, and for updates only if you opt in. See our{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-brand-700">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
