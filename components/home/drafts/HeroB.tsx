import Image from "next/image";
import { Container } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { SubjectIcons } from "@/components/home/SubjectIcons";
import { HeroChecklist } from "./HeroChecklist";

/**
 * Draft B. Written as a short note from the founders. The photo is a stand-in
 * until Yahiya sends his own pictures.
 */
export function HeroB() {
  return (
    <section className="bg-brand-50 pb-8">
      <Container>
        <div className="grid items-center gap-10 py-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:py-14">
          <div>
            <p className="text-sm font-semibold text-brand-700">A note from Yahiya and Subayr</p>
            <h1 className="mt-4 text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-brand-950">
              We started GCSE2MED so no student has to work it out alone.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-700">
              Between us we have helped more than a thousand students. If you are wondering how your child is really doing, start with our free assessment. We will show you, kindly and clearly, where they can improve and what to do next.
            </p>
            <div className="mt-7">
              <ButtonLink href="/assessment" variant="accent" size="lg" className="w-full sm:w-auto">Take a free assessment →</ButtonLink>
              <p className="mt-3 text-sm text-ink-600">Free, no account needed. Then talk it through with us if you want to.</p>
            </div>
            <p className="mt-6 text-ink-700">Small-group tuition from <strong className="text-brand-950">£59 a month</strong>.</p>
          </div>
          <figure>
            <Image
              src="/video/intro.jpg"
              alt="Yahiya and Subayr, the founders of GCSE2MED"
              width={720}
              height={960}
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="mx-auto max-h-[480px] w-auto rounded-3xl object-cover shadow-lg"
            />
            <figcaption className="mt-3 text-center text-sm text-ink-600">Yahiya and Subayr, founders</figcaption>
          </figure>
        </div>
        <SubjectIcons />
        <HeroChecklist className="pt-8" />
      </Container>
    </section>
  );
}
