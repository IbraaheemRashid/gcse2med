import Image from "next/image";
import { team } from "@/content/team";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";

/** A compact "who teaches" row: photo, name and grades. The full bios live on /about. */
export function TutorStrip({ className = "bg-white" }: { className?: string }) {
  return (
    <Section className={className}>
      <Container>
        <SectionHeading
          eyebrow="Your tutors"
          title="Taught by tutors who got the grades"
          lead="Every tutor scored top grades themselves, and every one is checked before they teach."
          align="center"
        />
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {team.map((person) => (
            <li key={person.name} className="overflow-hidden rounded-3xl bg-brand-50 text-center">
              <Image
                src={person.photo}
                alt={person.name}
                width={300}
                height={360}
                sizes="(min-width:1024px) 18vw, (min-width:640px) 30vw, 45vw"
                className="h-44 w-full object-cover object-top"
              />
              <div className="p-4">
                <p className="text-lg font-bold text-brand-950">{person.name}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-brand-700">A-levels</p>
                <p className="text-base font-bold tracking-wide text-ink-800">{person.alevel}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
