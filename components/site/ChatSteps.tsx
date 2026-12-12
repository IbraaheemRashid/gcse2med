import { Container, Section, SectionHeading } from "@/components/ui/Layout";

const steps = [
  {
    title: "Tell us a little",
    text: "Your name, your child’s year and the best time to reach you. It takes under a minute.",
  },
  {
    title: "A short call",
    text: "About 10 minutes by phone or WhatsApp. We ask where your child is now and what you want by results day.",
  },
  {
    title: "A clear next step",
    text: "We say if we can help and which group fits. If we are not the right fit, we will tell you. No pressure.",
  },
];

export function ChatSteps({ className = "bg-ink-50" }: { className?: string }) {
  return (
    <Section className={className}>
      <Container>
        <SectionHeading eyebrow="How it works" title="What happens after you ask for a chat" align="center" />
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-3xl bg-white p-6 shadow-card">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-300 text-lg font-bold text-ink-900">
                {index + 1}
              </span>
              <h3 className="mt-4 text-xl font-bold text-brand-950">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
