import Image from "next/image";
import { Container } from "@/components/ui/Layout";
import { trustpilotUrl } from "@/content/reviews";
import { ButtonLink } from "@/components/ui/Button";
import { SubjectIcons } from "@/components/home/SubjectIcons";

export function Hero() {
 return <section className="bg-white pb-8"><Container>
  <div className="py-6 sm:py-8">
   <p className="text-sm font-semibold text-brand-700">GCSE · English, Maths &amp; Sciences</p>
   <h1 className="mt-4 max-w-5xl text-[clamp(2.1rem,5.8vw,4.5rem)] font-bold leading-[1.07] tracking-tight text-brand-950">The support that<br/><span className="text-brand-600">understands <span className="decoration-accent-400 underline decoration-4 underline-offset-8">YOUR</span> child</span></h1>
   <SubjectIcons />
  </div>
  <div className="grid items-center gap-6 rounded-3xl sm:gap-8 bg-gradient-to-br from-brand-700 to-brand-500 p-5 text-white sm:p-8 lg:grid-cols-2 lg:gap-12">
   <div>
   <h2 className="text-[1.65rem] font-bold leading-tight text-white sm:text-4xl"><span className="text-accent-300">Walk into the next exam knowing what to do.</span></h2>
   <p className="mt-4 max-w-xl text-base leading-relaxed text-white/95 sm:text-lg">Start with a free assessment to see where your child is today. Then have a short call with our team, who will help you turn the results into a plan.</p>
   <p className="mt-4 sm:mt-5">Small-group tuition from <strong className="text-2xl">£59 per month</strong></p>
   <div className="mt-5"><ButtonLink href="/assessment" variant="accent" size="lg" className="w-full sm:w-auto">Take a free assessment →</ButtonLink></div>
   <p className="mt-4 text-xs text-white/90">Free. No account needed. No obligation to enrol.</p>
   {trustpilotUrl ? <a href={trustpilotUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline"><span aria-hidden="true" className="text-[#00b67a]">★★★★★</span>Read our reviews on Trustpilot</a> : null}</div>
   <Image src="/images/hero-lesson.webp" alt="A student following an online biology lesson at home" width={1536} height={1024} priority sizes="(min-width: 1024px) 46vw, 100vw" className="aspect-[3/2] w-full rounded-3xl object-cover lg:aspect-[4/3] lg:max-h-[360px]"/>
  </div>
  <ul className="grid gap-4 py-5 text-sm font-medium text-brand-950 sm:grid-cols-3">{["Weekly live sessions","Revision resources between lessons","No more than 8 in an Essential group"].map(x=><li key={x} className="flex items-center gap-3"><span aria-hidden="true" className="rounded-full bg-accent-300 px-2 py-1">✓</span>{x}</li>)}</ul>
 </Container></section>;
}
