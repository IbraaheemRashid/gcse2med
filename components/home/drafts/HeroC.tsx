import Image from "next/image";
import { Container } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { SubjectIcons } from "@/components/home/SubjectIcons";
import { HeroChecklist } from "./HeroChecklist";
import { guaranteeDays } from "@/content/site";

/** Draft C. Leads with the promise and the reassurance, in the brand's blue box. */
export function HeroC() {
  return (
    <section className="bg-white pb-8">
      <Container>
        <div className="py-6 sm:py-8">
          <p className="text-sm font-semibold text-brand-700">GCSE · English, Maths &amp; Sciences</p>
          <h1 className="mt-3 max-w-4xl text-[clamp(1.9rem,4.6vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-brand-950">
            The support that <span className="text-brand-600">understands <span className="underline decoration-accent-400 decoration-4 underline-offset-8">your</span> child</span>
          </h1>
        </div>
        <div className="grid items-center gap-6 rounded-3xl bg-gradient-to-br from-brand-700 to-brand-500 p-5 text-white sm:gap-8 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div>
            <p className="text-sm font-semibold text-accent-300">Small groups. Personal support.</p>
            <h2 className="mt-2 text-[1.75rem] font-bold leading-tight text-white sm:text-4xl">Walk into the next exam knowing what to do.</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/95 sm:text-lg">
              You do not have to work it out on your own. We help your child feel calm, clear and ready.
            </p>
            <ul className="mt-5 grid gap-2.5">
              {[
                "Someone in their corner every week",
                "A clear plan once you have done the free assessment",
                `${guaranteeDays} days to change your mind, with your money back`,
              ].map((x) => (
                <li key={x} className="flex items-start gap-3 rounded-2xl bg-white/10 px-4 py-3 text-sm font-medium">
                  <span aria-hidden="true" className="mt-0.5 rounded-full bg-accent-300 px-2 py-0.5 text-ink-900">✓</span>
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <ButtonLink href="/assessment" variant="accent" size="lg" className="w-full sm:w-auto">Take a free assessment →</ButtonLink>
              <p className="mt-3 text-xs text-white/90">Free, no account needed. Tuition from £59 a month.</p>
            </div>
          </div>
          <Image
            src="/images/hero-lesson.webp"
            alt="A student following an online biology lesson at home"
            width={1536}
            height={1024}
            priority
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="aspect-[3/2] w-full rounded-3xl object-cover lg:aspect-[4/3]"
          />
        </div>
        <SubjectIcons />
        <HeroChecklist className="pt-6" />
      </Container>
    </section>
  );
}
