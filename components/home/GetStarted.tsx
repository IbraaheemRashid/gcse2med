import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { callMinutes } from "@/content/site";

/** The whole journey in two steps, so nobody has to wonder where to begin. */
export type Step = { title: string; body: string };

const defaultSteps: Step[] = [
  {
    title: "Take the free assessment",
    body: "Pick a subject and answer at your own pace. Your results come back straight away, with every wrong answer explained. No account needed.",
  },
  {
    title: "Talk it through with the team",
    body: `A free ${callMinutes} minute call to go through the results. We will give you an action plan to improve grades, and decide together whether we can support your child.`,
  },
];

export function GetStarted({
  eyebrow = "Where to start",
  title = "Two simple steps",
  lead = "No pressure and nothing to pay. Start with the assessment, then talk to us when you are ready.",
  steps = defaultSteps,
}: { eyebrow?: string; title?: string; lead?: string; steps?: Step[] }) {
  return (
    <Section id="how-to-start" className="bg-white">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} lead={lead} align="center" />
        <ol className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-3xl border border-brand-100 bg-brand-50 p-6 sm:p-8">
              <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-xl font-bold text-white">{index + 1}</span>
              <h3 className="mt-5 text-xl font-bold text-brand-950">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-700">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 text-center">
          <ButtonLink href="/assessment" variant="accent" size="lg">Take a free assessment →</ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
