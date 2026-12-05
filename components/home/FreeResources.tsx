import Link from "next/link";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Points families at the free tools on /resources. Every card links to a page
 * that already exists, so nothing here needs updating when a file changes.
 */
const items = [
  {
    title: "Science flashcards",
    detail: "Biology, Chemistry and Physics cards by exam board and topic.",
    links: [
      { href: "/resources/biology/flashcards", label: "Biology" },
      { href: "/resources/chemistry/flashcards", label: "Chemistry" },
      { href: "/resources/physics/flashcards", label: "Physics" },
    ],
  },
  {
    title: "Maths question generator",
    detail: "Pick your topics and build a GCSE question sheet, with answers.",
    links: [{ href: "/resources/maths/question-generator", label: "Create a sheet" }],
  },
  {
    title: "Checklists, summaries and slides",
    detail: "Specification checklists, one-page summary sheets and lesson slides to download.",
    links: [{ href: "/resources", label: "Browse downloads" }],
  },
];

export function FreeResources() {
  return (
    <Section id="free-resources" className="bg-ink-50">
      <Container>
        <SectionHeading
          eyebrow="Free for everyone"
          title="Free revision resources"
          lead="No sign-up, no cost. Use them whether or not your child studies with us."
          align="center"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="flex flex-col rounded-card border border-ink-200 bg-white p-6 shadow-card">
              <h3 className="text-xl font-bold text-brand-950">{item.title}</h3>
              <p className="mt-3 grow text-[15px] leading-relaxed text-ink-600">{item.detail}</p>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {item.links.map((link) => (
                  <Link key={link.href} href={link.href} className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-800">
                    {link.label} &rarr;
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <ButtonLink href="/resources" variant="secondary" size="lg">See all free resources</ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
