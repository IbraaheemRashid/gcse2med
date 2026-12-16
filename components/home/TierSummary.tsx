import { Container, Section } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";

export function TierSummary() {
  return (
    <Section id="pricing" className="bg-ink-50">
      <Container>
        <div className="mx-auto max-w-3xl rounded-3xl bg-brand-50 p-6 sm:p-10">
          <h2 className="text-2xl font-bold text-brand-950 sm:text-3xl">We keep places limited</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-600">To give every student the time, care and high-quality support they deserve, we keep our places limited. Take the free assessment, then speak to the team to find out whether we can support your child right away. If all places are filled, students will need to join our waiting list.</p>
          <p className="mt-4 text-sm text-ink-600">Tuition starts from £59 per month. Success and Excellence are not currently accepting new students.</p>
          <ButtonLink href="/assessment" variant="accent" size="lg" className="mt-6 w-full sm:w-auto">Take a free assessment →</ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
