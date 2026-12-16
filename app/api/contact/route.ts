import { site } from "@/content/site";
import { after, NextResponse } from "next/server";
import { countLabel } from "@/lib/came-from";
import { contactSchema } from "@/lib/schemas";
import { recordCount } from "@/lib/count-server";
import { recordLead } from "@/lib/supabase";
import { sendEmail, sendInternalEmail } from "@/lib/email";
import { consultationConfirmationEmail, internalNotificationEmail } from "@/lib/email-templates";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";

export async function POST(request: Request) {
  const ip = clientIp(request);
  const limit = rateLimit(`contact:${ip}`, { limit: 5, windowMs: 60_000 });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many messages. Please wait a moment and try again." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Please check the form and try again." },
      { status: 400 },
    );
  }

  const { name, email, phone, subject, message, consultation, cameFrom, openedFrom, grades, concern, startWhen, marketingConsent, turnstileToken, website } =
    parsed.data;

  // Honeypot: silently accept so a bot gets no signal that it was caught.
  if (website) return NextResponse.json({ ok: true });

  if (!(await verifyTurnstile(turnstileToken, ip))) {
    return NextResponse.json(
      { error: "We could not verify that you are human. Please try again." },
      { status: 400 },
    );
  }

  const notification = {
    ...internalNotificationEmail(consultation ? "Free consultation request" : "New website enquiry", {
      Name: name,
      Email: email,
      Phone: phone || "—",
      ...(consultation
        ? {
            "Current working grades": grades || "—",
            "Main concern": concern || "—",
            "Wants to start": startWhen || "—",
          }
        : { "Subject of interest": subject || "—", Message: message }),
      "Marketing consent": marketingConsent ? "yes" : "no",
      ...(consultation
        ? { "Came from": cameFrom || "Unknown", "Opened from": openedFrom || "Unknown" }
        : {}),
    }),
    replyTo: email,
  };
  const sent = consultation
    ? await sendEmail({ ...notification, to: site.email })
    : await sendInternalEmail(notification);

  if (!sent.ok) {
    return NextResponse.json(
      { error: "We couldn't send your message just now. Please email us directly." },
      { status: 502 },
    );
  }

  // Counted for every visitor, whatever their cookie choice. No details are passed on.
  if (consultation) after(() => recordCount("consult-sent", "site", countLabel(cameFrom)));

  // Straight away: tell the parent we have their request and what happens next.
  // A failure here is logged by sendEmail and never fails the request.
  if (consultation) after(() => sendEmail({ ...consultationConfirmationEmail(name, phone), to: email, replyTo: site.email }));

  await recordLead({
    email,
    name,
    phone: phone ?? null,
    source: consultation ? "consultation" : "contact",
    message,
    marketingConsent: marketingConsent ?? false,
    metadata: {
      subject: subject ?? null,
      ...(consultation ? { grades: grades ?? null, concern: concern ?? null, startWhen: startWhen ?? null, openedFrom: openedFrom ?? null } : {}),
    },
  });

  return NextResponse.json({ ok: true });
}
