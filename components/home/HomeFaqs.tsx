import Link from "next/link";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { Faqs, FaqJsonLd } from "@/components/ui/Faqs";
import { pricingFaqs, assessmentFaqs } from "@/content/faqs";
import { guaranteeDays } from "@/content/site";

/**
 * The objections a parent has before they will book anything: how big the
 * groups are, whether they are tied in, whether we do their exam board, and
 * what the guarantee is worth. Answer them here, then ask for the booking —
 * FinalCta follows this section.
 *
 * Selected by question rather than by slicing the arrays: the full lists live
 * in content/faqs.ts and on /assessment, and reordering them there should not
 * silently change what the homepage asks.
 */
const WANTED = [
  "Is it really free?",
  "What happens after the free assessment?",
  "What happens on the free call?",
  "Is it just one lesson a week?",
  "How big are the groups, really?",
  `How does the ${guaranteeDays} day money-back guarantee work?`,
  "How much does it cost?",
  "Is there a contract or a minimum term?",
  "Do you cover our exam board?",
  "Are the lessons online?",
];

const pool = [...pricingFaqs, ...assessmentFaqs];
const items = WANTED.map((question) => {
  const faq = pool.find((entry) => entry.question === question);
  if (!faq) throw new Error(`Homepage FAQ "${question}" is no longer in content/faqs.ts`);
  return faq;
});

export function HomeFaqs() {
  return (
    <Section className="bg-white">
      <Container>
        <SectionHeading
          eyebrow="Before you ask"
          title="The questions parents ask us first"
          lead="If yours is not here, just ask us. We would rather answer it now than have you guess."
          align="center"
        />

        <div className="mx-auto mt-12 max-w-3xl">
          <Faqs items={items} />
          <p className="mt-8 text-center text-sm text-ink-600">
            More on{" "}
            <Link
              href="/assessment"
              className="font-semibold text-brand-700 underline underline-offset-4"
            >
              the free assessment
            </Link>
            .
          </p>
        </div>

        {/* The old /subjects-pricing page used to carry FAQPage markup for
            pricingFaqs. With that page gone, the homepage is the only place
            these answers appear, so it carries the markup now. */}
        <FaqJsonLd items={items} />
      </Container>
    </Section>
  );
}
