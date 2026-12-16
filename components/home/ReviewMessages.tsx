"use client";

import { useState } from "react";
import type { Review } from "@/content/reviews";

/**
 * A slow, endless slideshow of the family messages. The list is drawn twice and
 * slid by exactly half its width, so the loop has no visible jump. It stops on
 * hover, on keyboard focus and with the Pause button, and for anyone who has
 * asked their device for less motion it becomes a plain row to scroll.
 */
function Card({ review, index }: { review: Review; index: number }) {
  return (
    <li className={`flex w-[78vw] max-w-sm shrink-0 flex-col rounded-2xl border p-6 sm:w-80 ${index % 2 === 0 ? "border-brand-100 bg-white" : "border-brand-200 bg-brand-50"}`}>
      <div className="mb-4 flex items-center gap-3">
        <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-lg font-semibold text-brand-700">{review.author[0]}</span>
        <div><p className="font-semibold text-brand-950">{review.author}</p><p className="mt-0.5 text-xs text-ink-500">{review.relation}</p></div>
      </div>
      {review.rating ? <p className="mb-3 text-brand-700" aria-label={`${review.rating} out of 5, as stated in this student's message`}><span aria-hidden="true">{"★".repeat(review.rating)}</span></p> : null}
      <blockquote className="grow text-base leading-relaxed text-ink-700">“{review.quote}”</blockquote>
      {review.subject ? <p className="mt-5 border-t border-brand-100 pt-4 text-xs font-semibold text-brand-700">{review.subject}</p> : null}
    </li>
  );
}

export function ReviewMessages({ reviews }: { reviews: Review[] }) {
  const [paused, setPaused] = useState(false);
  // Roughly 14 seconds a message: slow enough to read as it passes.
  const duration = `${Math.max(60, reviews.length * 14)}s`;
  return (
    <>
      <div className="mt-5 flex justify-end">
        <button type="button" onClick={() => setPaused((value) => !value)} aria-pressed={paused} className="review-pause rounded-full px-4 py-2 text-sm font-semibold text-brand-700 ring-1 ring-inset ring-brand-200 hover:bg-brand-50">
          {paused ? "Play the messages" : "Pause the messages"}
        </button>
      </div>
      <div tabIndex={0} role="region" aria-label="Parent and student testimonials" className="review-marquee mt-4 rounded-2xl pb-2" data-paused={paused ? "true" : undefined}>
        <div className="review-track" style={{ animationDuration: duration }}>
          <ul className="flex items-stretch gap-5 pr-5">
            {reviews.map((review, index) => <Card key={review.id} review={review} index={index} />)}
          </ul>
          <ul aria-hidden="true" className="review-copy flex items-stretch gap-5 pr-5">
            {reviews.map((review, index) => <Card key={review.id} review={review} index={index} />)}
          </ul>
        </div>
      </div>
    </>
  );
}
