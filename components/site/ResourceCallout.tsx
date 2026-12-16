"use client";

import { Container } from "@/components/ui/Layout";
import { BookButton } from "@/components/site/BookButton";
import { callMinutes } from "@/content/site";

/**
 * Under the free resources: a calm way to ask for help. The `source` is passed
 * on with the request, so calls booked from here show up as coming from the
 * resources.
 */
export function ResourceCallout({ source }: { source: string }) {
  return (
    <Container className="pb-12">
      <div className="rounded-3xl border border-brand-100 bg-brand-50 p-6 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
        <div>
          <h2 className="text-xl font-bold text-brand-950">Want help turning this into grades?</h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-600">
            Have a free {callMinutes} minute call with the team. We will give you an action plan to improve grades, and decide together whether we can help.
          </p>
        </div>
        <BookButton source={source} size="lg" className="mt-5 w-full shrink-0 sm:mt-0 sm:w-auto" />
      </div>
    </Container>
  );
}
