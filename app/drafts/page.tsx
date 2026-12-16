import Link from "next/link";
import { Container, Section } from "@/components/ui/Layout";

const drafts = [
  { href: "/drafts/a", name: "Draft A", line: "Calm and plain. “Not sure where your child stands? Let’s find out together.”" },
  { href: "/drafts/b", name: "Draft B", line: "In the founders’ own voice. “We started GCSE2MED so no student has to work it out alone.”" },
  { href: "/drafts/c", name: "Draft C", line: "The promise first. “Walk into the next exam knowing what to do.”" },
];

export default function DraftsIndex() {
  return (
    <Section className="bg-white">
      <Container>
        <h1 className="text-3xl font-bold text-brand-950">Home page drafts</h1>
        <p className="mt-3 max-w-xl text-ink-700">Three full versions of the new home page. Each has every change from the brief, written in a different voice.</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {drafts.map((d) => (
            <li key={d.href} className="rounded-3xl border border-ink-200 p-6">
              <h2 className="text-xl font-bold text-brand-950">{d.name}</h2>
              <p className="mt-2 text-ink-700">{d.line}</p>
              <Link href={d.href} className="mt-4 inline-block font-semibold text-brand-700 underline underline-offset-4">Open {d.name}</Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
