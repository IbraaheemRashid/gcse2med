import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/site/ContactForm";
import { Container } from "@/components/ui/Layout";
import { bookingUrl } from "@/content/site";
import { reviews } from "@/content/reviews";
import { tierById } from "@/content/tiers";

export const metadata: Metadata = {
  title: "Let’s have a chat",
  description:
    "Have a free 10 minute call or WhatsApp chat with GCSE2MED to talk through where your child is and what would move them forward.",
  alternates: { canonical: "/book" },
};

const agenda = [
  "Where your child is now, and what they find hardest",
  "Whether it’s knowledge, exam technique or careless mistakes costing them marks",
  "What we’d do about it. If we’re not the right fit, we’ll say so",
];

/**
 * Most visitors arrive here from an ad, on a phone. The form has to be on the
 * first screen, above the cookie notice, so the heading stays short and
 * everything that supports it sits underneath.
 */
export default function BookPage() {
  const review = reviews.find((entry) => entry.id === "asiya-parent");
  const essential = tierById.essential;

  return (
    <div className="bg-gradient-to-b from-brand-50 to-white to-60%">
      <Container className="grid gap-x-16 gap-y-4 pb-16 pt-4 sm:gap-y-8 sm:pt-12 lg:grid-cols-[1fr_1.05fr] lg:grid-rows-[auto_1fr] lg:pb-24">
        <div>
          <h1 className="text-[1.7rem] font-extrabold leading-[1.12] sm:text-5xl">
            Let’s work out where your child is losing marks
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-600 sm:mt-5 sm:text-xl">
            A free 10 minute call or WhatsApp with Yahiya or Subayr, who run GCSE2MED.
          </p>
        </div>

        <div className="lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          {bookingUrl ? (
            <div className="overflow-hidden rounded-card border border-ink-200 shadow-card">
              <iframe
                src={bookingUrl}
                title="Chat booking calendar"
                className="h-[720px] w-full border-0"
                loading="lazy"
              />
            </div>
          ) : (
            <ContactForm consultation />
          )}
        </div>

        <div className="mt-6 lg:mt-0">
          <div className="overflow-hidden rounded-card border border-ink-200 bg-white">
            <Image
              src="/images/founders.webp"
              alt="Yahiya and Subayr, the founders of GCSE2MED"
              width={720}
              height={450}
              sizes="(min-width: 1024px) 34rem, 100vw"
              className="w-full"
            />
            <p className="p-5 text-[15px] leading-relaxed text-ink-700">
              <strong className="text-ink-900">You’ll speak to one of us.</strong> We’re both medical
              students. Subayr has tutored for around six years, and Yahiya has guided almost 1,000
              students.
            </p>
          </div>

          <h2 className="mt-9 text-xl font-bold">What we’ll talk about</h2>
          <ul className="mt-4 space-y-3">
            {agenda.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-700">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent-400" />
                {item}
              </li>
            ))}
          </ul>

          {review ? (
            <figure className="mt-9 border-l-4 border-accent-400 pl-5">
              <blockquote className="text-lg leading-relaxed text-ink-800">“{review.quote}”</blockquote>
              <figcaption className="mt-3 text-sm text-ink-600">
                {review.author}, {review.relation.toLowerCase().replace("year", "Year")}
              </figcaption>
            </figure>
          ) : null}

          <h2 className="mt-9 text-xl font-bold">If you’d like to join afterwards</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-700">
            Classes start from £{essential.monthlyFrom} a month for a one hour online lesson every week,
            with {essential.maxGroupSize} students at most. There’s no obligation.
          </p>
          <p className="mt-6 text-[15px] text-ink-600">
            Not ready to talk?{" "}
            <Link
              href="/assessment"
              className="font-semibold text-brand-700 underline underline-offset-4"
            >
              Take the free assessment
            </Link>
          </p>
        </div>
      </Container>
    </div>
  );
}
