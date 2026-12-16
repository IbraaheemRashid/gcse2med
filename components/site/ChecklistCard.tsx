"use client";

import { useRef, useState } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { TrackedDownload } from "@/components/site/TrackedDownload";

type Props = { title: string; detail: string; href: string; pages: number };

/** A checklist that can be looked through on the page before downloading it. */
export function ChecklistCard({ title, detail, href, pages }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  // The page pictures are only fetched once someone asks to see them.
  const [open, setOpen] = useState(false);
  const folder = href.replace("/resources/", "/resources/previews/").replace(".pdf", "");

  function show() {
    setOpen(true);
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
  }

  return (
    <div className="flex flex-col rounded-2xl border border-brand-100 bg-white p-5">
      <h4 className="text-lg font-bold">{title}</h4>
      <p className="mt-2 grow text-sm text-ink-600">{detail}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={show} aria-haspopup="dialog" className={buttonClasses({ size: "sm" })}>
          Preview
        </button>
        <TrackedDownload href={href} className={buttonClasses({ variant: "secondary", size: "sm" })}>
          Download PDF ↓
        </TrackedDownload>
      </div>
      <dialog
        ref={dialog}
        aria-label={title}
        onClose={() => { document.body.style.overflow = ""; }}
        // A click on the dimmed area around the preview closes it.
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        className="m-auto h-[92dvh] max-h-none w-[min(56rem,96vw)] max-w-none overflow-hidden rounded-2xl bg-white p-0 backdrop:bg-ink-900/70"
      >
        <div className="flex h-full flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-200 px-4 py-3 sm:px-6">
            <div>
              <p className="font-bold text-ink-900">{title}</p>
              <p className="text-sm text-ink-600">{pages} pages</p>
            </div>
            <div className="flex gap-3">
              <TrackedDownload href={href} className={buttonClasses({ size: "sm" })}>Download PDF ↓</TrackedDownload>
              <button type="button" onClick={() => dialog.current?.close()} className={buttonClasses({ variant: "secondary", size: "sm" })}>
                Close
              </button>
            </div>
          </div>
          <div tabIndex={0} className="grow space-y-4 overflow-y-auto overscroll-contain bg-ink-100 p-3 sm:p-6">
            {open && Array.from({ length: pages }, (_, index) => (
              // eslint-disable-next-line @next/next/no-img-element -- fixed-size page pictures made ahead of time
              <img
                key={index}
                src={`${folder}/page-${index + 1}.webp`}
                alt={`${title}, page ${index + 1} of ${pages}`}
                width={1100}
                height={1556}
                loading={index < 2 ? "eager" : "lazy"}
                className="mx-auto h-auto w-full max-w-3xl bg-white shadow-card"
              />
            ))}
          </div>
        </div>
      </dialog>
    </div>
  );
}
