"use client";

import { useSyncExternalStore } from "react";
import { Container } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { examCountdown, examDate } from "@/lib/exam-countdown";

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 1000);
  return () => window.clearInterval(timer);
}
const getSnapshot = () => Math.floor(Date.now() / 1000) * 1000;
const getServerSnapshot = () => null;

export function ExamCountdown() {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const remaining = now === null ? null : examCountdown(now);
  const started = now !== null && now >= examDate;
  return <section aria-labelledby="exam-countdown-title" className="border-y border-flag-200 bg-flag-50 py-8 sm:py-10">
    <Container>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-flag-700"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-flag-600 motion-safe:animate-pulse" />Every revision session counts</p>
          <h2 id="exam-countdown-title" className="mt-2 text-2xl font-bold text-flag-800">{started ? "Exam season is here. You’ve got this." : "The countdown to your first exam"}</h2>
          <p className="mt-2 text-sm text-ink-700">10 May 2027 · Check your school timetable for your subjects and start times.</p>
          {!started && <ButtonLink href="/assessment" variant="accent" size="sm" className="mt-4">Start with the free assessment →</ButtonLink>}
        </div>
        {!started && <div role="timer" aria-label="Time until 10 May 2027, midnight UK time" aria-live="off" className="grid grid-cols-5 gap-1.5 sm:gap-3">
          {(["months", "days", "hours", "minutes", "seconds"] as const).map(unit => <div key={unit} className="min-w-0 rounded-xl bg-white px-1.5 py-3 text-center ring-2 ring-flag-300 sm:min-w-16 sm:px-3">
            <span className="block text-2xl font-bold tabular-nums text-flag-700 sm:text-3xl">{remaining ? String(remaining[unit]).padStart(2, "0") : "–"}</span>
            <span className="mt-1 block text-[10px] font-semibold capitalize text-ink-700 sm:text-xs">{unit}</span>
          </div>)}
        </div>}
      </div>
    </Container>
  </section>;
}
