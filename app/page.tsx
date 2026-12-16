import { ExamCountdown } from "@/components/home/ExamCountdown";
import type { Metadata } from "next";
import { FounderClass } from "@/components/home/FounderClass";
import { Hero } from "@/components/home/Hero";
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
import { site } from "@/content/site";

export const metadata: Metadata = {
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div className="home-refresh">
      <Hero />
      <ExamCountdown />
      <Reviews />
      <GetStarted />
      <Mentorship />
      <Guarantee />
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
