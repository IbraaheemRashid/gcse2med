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
import { HeroB } from "@/components/home/drafts/HeroB";
import { callMinutes } from "@/content/site";

// Draft B: in the founders' own voice, with the video and the "thousand students" line higher up.
export default function DraftB() {
  return (
    <div className="home-refresh">
      <HeroB />
      <ExamCountdown />
      <IntroVideo />
      <GetStarted
        eyebrow="How we would start"
        title="Here is how it works"
        lead="Nothing to pay and no account to make. Start with the assessment and we will take it from there."
        steps={[
          {
            title: "Do the free assessment",
            body: "Your child picks a subject and answers at their own pace. You get the results straight away, and every wrong answer is explained.",
          },
          {
            title: "Have a chat with us",
            body: `A free ${callMinutes} minute call. We go through the results with you, give you an action plan to improve grades, and tell you honestly whether we can help.`,
          },
        ]}
      />
      <Reviews />
      <Mentorship
        eyebrow="How we teach"
        title="Small groups. Personal support."
        lead="A lesson once a week was never going to be enough on its own. So each student also gets mentoring and revision resources chosen for them."
        points={[
          { title: "Weekly live sessions", body: "Live lessons with our tutors. An Essential group never has more than 8 students in it." },
          { title: "Support between lessons", body: "Your child is not left stuck on their own once the lesson ends. Someone is there to help." },
          { title: "Resources picked for them", body: "Revision material aimed at your child’s own gaps, not one pack handed to everybody." },
        ]}
        background="bg-white"
      />
      <Guarantee
        background="bg-brand-50"
        title="14 day money-back guarantee"
        lead="Try it for 14 days. If it is not for your child, say so and we will give you your money back."
        body="We will walk you through exactly how it works on your call, before you pay anything."
      />
      <FreeResources />
      <Methodology />
      <TierSummary />
      <FounderClass />
      <HomeFaqs />
      <FinalCta
        title="Let’s talk about your child’s next steps"
        more="We will give you an action plan to improve grades, and say plainly whether we can help. If we are not the right fit, we will tell you."
      />
    </div>
  );
}
