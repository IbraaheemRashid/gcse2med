import { ExamCountdown } from "@/components/home/ExamCountdown";
import { FounderClass } from "@/components/home/FounderClass";
import { Reviews } from "@/components/home/Reviews";
import { GetStarted } from "@/components/home/GetStarted";
import { Mentorship } from "@/components/home/Mentorship";
import { Guarantee } from "@/components/home/Guarantee";
import { Methodology } from "@/components/home/Methodology";
import { IntroVideo } from "@/components/home/IntroVideo";
import { TierSummary } from "@/components/home/TierSummary";
import { FreeResources } from "@/components/home/FreeResources";
import { HomeFaqs } from "@/components/home/HomeFaqs";
import { FinalCta } from "@/components/home/FinalCta";
import { HeroC } from "@/components/home/drafts/HeroC";
import { callMinutes } from "@/content/site";

// Draft C: the promise and the reassurance first. Guarantee and mentorship sit right under the hero.
export default function DraftC() {
  return (
    <div className="home-refresh">
      <HeroC />
      <ExamCountdown />
      <Mentorship
        eyebrow="Student mentorship"
        title="Someone in their corner"
        lead="Weekly lessons are the start of it. Mentoring means your child has steady support and resources made for them, all the way to the exam."
        background="bg-ink-50"
      />
      <Guarantee />
      <Reviews />
      <GetStarted
        eyebrow="Where to begin"
        title="Start with the assessment"
        lead="Then, if you want to, book a call. That is all there is to it."
        steps={[
          {
            title: "Take the free assessment",
            body: "A few questions in the subject you choose. You see the results straight away, with every wrong answer explained.",
          },
          {
            title: "Book your free call",
            body: `${callMinutes} minutes with the team. We look at the results together, you leave with an action plan to improve grades, and we decide whether we can support your child.`,
          },
        ]}
      />
      <IntroVideo />
      <FreeResources />
      <Methodology />
      <TierSummary />
      <FounderClass />
      <HomeFaqs />
      <FinalCta />
    </div>
  );
}
