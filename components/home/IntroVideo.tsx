import { Container, Section, Eyebrow } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { VerticalVideo } from "@/components/ui/VerticalVideo";
import { introVideo } from "@/content/video";

/**
 * The founders, in their own words, straight after the social proof and before
 * the method. Copy sits beside the clip rather than under it: the summary is
 * the accessible equivalent of the burned-in captions, so it needs to read as
 * content in its own right, not as a caption to a video.
 */
export function IntroVideo() {
  return (
    <Section id="meet-us" className="bg-brand-50">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div>
            <Eyebrow>Meet us</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Meet the people in your corner
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">
              {introVideo.summary}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-600">
              Meet Yahiya and Subayr, the founders of GCSE2MED, and hear about the support they want to give every student.
            </p>
            <p className="mt-4 text-[15px] font-semibold leading-relaxed text-brand-950">Between them, the founders have helped more than a thousand students.</p>
            <p className="mt-5 font-semibold text-brand-950">Yahiya &amp; Subayr · Co-Founders</p>
            <div className="mt-8">
              <ButtonLink href="/about#founders" size="lg">
                Meet the founders
              </ButtonLink>
            </div>
          </div>

          <VerticalVideo video={introVideo} mode="click" />
        </div>
      </Container>
    </Section>
  );
}
