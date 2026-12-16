import { Container, Section, SectionHeading } from "@/components/ui/Layout";

/** Says plainly that this is more than one lesson a week. */
export type Point = { title: string; body: string };

const defaultPoints: Point[] = [
  {
    title: "Weekly live sessions",
    body: "Live lessons with expert tutors in small groups. No more than 8 students in an Essential group.",
  },
  {
    title: "Consistent support",
    body: "Help does not stop when the lesson ends. Your child has support between sessions, so they are never left to work things out alone.",
  },
  {
    title: "Personalised resources",
    body: "Revision resources chosen for your child's own gaps, instead of one pack for everyone.",
  },
];

export function Mentorship({
  eyebrow = "Student mentorship",
  title = "Small groups. Personal support.",
  lead = "We are more than a lesson once a week. Every student gets mentorship: steady support and resources built around them, all the way to the exam.",
  points = defaultPoints,
  background = "bg-ink-50",
}: { eyebrow?: string; title?: string; lead?: string; points?: Point[]; background?: string }) {
  return (
    <Section id="mentorship" className={background}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} lead={lead} align="center" />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {points.map((point) => (
            <li key={point.title} className="rounded-3xl border border-ink-200 bg-white p-6 sm:p-8">
              <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-300 font-bold text-ink-900">✓</span>
              <h3 className="mt-5 text-xl font-bold text-brand-950">{point.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-600">{point.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
