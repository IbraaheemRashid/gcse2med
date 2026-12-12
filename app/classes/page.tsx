import type { Metadata } from "next";
import { PricingExplorer } from "@/components/pricing/PricingExplorer";
import { BookButton } from "@/components/site/BookButton";
import { ChatSteps } from "@/components/site/ChatSteps";
import { TutorStrip } from "@/components/site/TutorStrip";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { HomeFaqs } from "@/components/home/HomeFaqs";
import { FinalCta } from "@/components/home/FinalCta";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { inheritsLabel, tiers } from "@/content/tiers";

export const metadata: Metadata = {
  title: "Classes and prices",
  description:
    "Small-group online GCSE classes in English, Maths, Biology, Chemistry and Physics. See the groups, what is included and the monthly price.",
  alternates: { canonical: "/classes" },
};

export default function ClassesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Classes"
        title="Small-group GCSE classes, with a tutor who knows your child"
        lead="A live one-hour lesson every week in English, Maths, Biology, Chemistry or Physics, in a group small enough that nobody is left behind."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <BookButton source="classes-header" variant="accent" size="lg">
            Book a free chat
          </BookButton>
          <WhatsAppLink />
        </div>
      </PageHeader>

      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="Choose a plan"
            title="Pick the support that fits"
            lead="Prices are per month. Choose how many subjects, and see what you save."
          />
          <div className="mt-10">
            <PricingExplorer />
          </div>
        </Container>
      </Section>

      <Section className="bg-ink-50">
        <Container>
          <SectionHeading eyebrow="What is included" title="Everything in each plan" />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {tiers.map((tier) => (
              <article
                key={tier.id}
                id={tier.id}
                className="scroll-mt-24 rounded-3xl bg-white p-7 shadow-card"
              >
                <h3 className="text-2xl font-bold text-brand-950">{tier.name}</h3>
                <p className="mt-2 text-ink-600">{tier.pitch}</p>
                {inheritsLabel(tier) ? (
                  <p className="mt-5 text-sm font-semibold text-brand-700">{inheritsLabel(tier)}</p>
                ) : null}
                <ul className="mt-4 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-[15px] leading-relaxed text-ink-700">
                      <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
                {tier.guarantee ? (
                  <p className="mt-5 rounded-xl bg-accent-50 px-4 py-3 text-sm font-semibold text-accent-800">
                    {tier.guarantee}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <ChatSteps className="bg-white" />
      <TutorStrip className="bg-ink-50" />
      <HomeFaqs />
      <FinalCta />
    </>
  );
}
