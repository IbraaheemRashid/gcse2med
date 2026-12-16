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
import { HeroA } from "@/components/home/drafts/HeroA";

// Draft A: calm and plain. Written the way you would talk to a parent at the school gate.
export default function DraftA() {
  return (
    <div className="home-refresh">
      <HeroA />
      <ExamCountdown />
      <GetStarted
        eyebrow="Where to start"
        title="Two easy steps"
        lead="There is nothing to pay and nothing to sign. Do the assessment first, then talk to us when you are ready."
      />
      <Reviews />
      <Mentorship
        title="Small groups. Personal support."
        lead="A weekly lesson is only part of it. Every student gets mentoring: steady support and resources picked for them, all the way to the exam."
        background="bg-white"
      />
      <IntroVideo />
      <Guarantee
        lead="Try us for 14 days. If it is not right for your child, tell us and you get your money back."
        body="We will explain exactly how it works on your call, before you pay for anything."
      />
      <FreeResources />
      <Methodology />
      <TierSummary />
      <FounderClass />
      <HomeFaqs />
      <FinalCta />
    </div>
  );
}
