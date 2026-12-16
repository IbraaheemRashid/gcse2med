import { Container, Section } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { BookButton } from "@/components/site/BookButton";
import { callMinutes } from "@/content/site";

export function FinalCta({
  title = "Let’s talk about your child’s next steps",
  body = `A free ${callMinutes} minute call with the team so we can understand your child and whether or not we can support them here.`,
  more = "We will give you an action plan to improve grades, and decide together whether we can help. If we are not the right fit, we will tell you.",
}: { title?: string; body?: string; more?: string }) {
  return (
    <Section className="bg-ink-50">
      <Container>
        <div className="rounded-card bg-brand-600 px-6 py-12 text-center sm:px-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-brand-50">{body}</p>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-brand-50">{more}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <BookButton source="final-cta" variant="inverse" size="lg" />
            <ButtonLink href="/assessment" variant="accent" size="lg">
              Take the free assessment first
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
