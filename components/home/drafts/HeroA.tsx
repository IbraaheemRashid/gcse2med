import Image from "next/image";
import { Container } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { SubjectIcons } from "@/components/home/SubjectIcons";
import { HeroChecklist } from "./HeroChecklist";

/** Draft A. A calm, plain voice, talking to a parent who is not sure where their child stands. */
export function HeroA() {
  return (
    <section className="bg-white pb-8">
      <Container>
        <div className="grid items-center gap-8 py-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:py-12">
          <div>
            <p className="text-sm font-semibold text-brand-700">GCSE English, Maths and Sciences</p>
            <h1 className="mt-4 text-[clamp(2.1rem,5.2vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-brand-950">
              Not sure where your child stands?{" "}
              <span className="text-brand-600">Let’s find out together.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-700">
              Take a free assessment and you will see what they already know, and where a bit of help would make the difference. Then have a chat with us about it, whenever you are ready.
            </p>
            <div className="mt-7">
              <ButtonLink href="/assessment" variant="accent" size="lg" className="w-full sm:w-auto">Take a free assessment →</ButtonLink>
              <p className="mt-3 text-sm text-ink-600">Free, no account needed, and no obligation to join.</p>
            </div>
            <p className="mt-8 max-w-xl border-l-4 border-accent-300 pl-4 text-ink-700">
              Small-group tuition from <strong className="text-brand-950">£59 a month</strong>. Every child learns differently, so we start by getting to know yours.
            </p>
          </div>
          <Image
            src="/images/hero-lesson.webp"
            alt="A student following an online biology lesson at home"
            width={1536}
            height={1024}
            priority
            sizes="(min-width: 1024px) 44vw, 100vw"
            className="aspect-[3/2] w-full rounded-3xl object-cover lg:aspect-[4/3]"
          />
        </div>
        <SubjectIcons />
        <HeroChecklist className="pt-8" />
      </Container>
    </section>
  );
}
