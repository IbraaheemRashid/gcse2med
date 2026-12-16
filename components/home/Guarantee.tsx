import { Container, Section } from "@/components/ui/Layout";
import { guaranteeDays } from "@/content/site";

/**
 * The money-back promise. The days live in content/site.ts. The exact terms are
 * still to be confirmed with the client, so the copy promises only what the
 * brief did: if it is not for you, you get your money back.
 */
export function Guarantee({
  title = `${guaranteeDays} day money-back guarantee`,
  lead = `Try us for ${guaranteeDays} days. If it is not for you, tell us and you get your money back.`,
  body = "We want you to feel sure before you commit. We will go through exactly how it works on your call, before you pay anything.",
  background = "bg-white",
}: { title?: string; lead?: string; body?: string; background?: string }) {
  return (
    <Section id="guarantee" className={background}>
      <Container>
        <div className="mx-auto grid max-w-5xl items-center gap-8 rounded-3xl border-2 border-emerald-200 bg-emerald-50 p-6 sm:p-10 md:grid-cols-[auto_1fr] md:gap-12">
          <div aria-hidden="true" className="mx-auto flex h-36 w-36 flex-col items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg ring-8 ring-emerald-100">
            <span className="text-5xl font-extrabold leading-none">{guaranteeDays}</span>
            <span className="mt-1 text-sm font-bold uppercase tracking-wider">day</span>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-800">Our promise</p>
            <h2 className="mt-2 text-3xl font-bold text-emerald-950 sm:text-4xl">{title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-emerald-950">{lead}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-emerald-900">{body}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
