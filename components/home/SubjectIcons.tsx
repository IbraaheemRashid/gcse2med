import type { ReactNode } from "react";

/**
 * Simple line icons for the five subjects, drawn here so there is nothing to
 * download. Each sits in a tinted circle, so the row reads as five friendly
 * choices rather than a list of symbols.
 */
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const icons: Record<string, ReactNode> = {
  English: (
    <>
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5z" />
      <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z" />
    </>
  ),
  Maths: (
    <>
      <path d="M5 8h14" />
      <path d="M9 4v16" />
      <path d="M15 8c0 6 .5 9 3 10" />
    </>
  ),
  Biology: (
    <>
      <path d="M12 21c-4.5-1.5-7-5-7-9.5C8 11 11 9 12 5c1 4 4 6 7 6.5 0 4.5-2.5 8-7 9.5z" />
      <path d="M12 21V11" />
    </>
  ),
  Chemistry: (
    <>
      <path d="M9 3h6" />
      <path d="M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" />
      <path d="M7.5 15h9" />
    </>
  ),
  Physics: (
    <>
      <circle cx="12" cy="12" r="1.6" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
    </>
  ),
};

const tints: Record<string, string> = {
  English: "bg-flag-50 text-flag-700",
  Maths: "bg-brand-50 text-brand-700",
  Biology: "bg-emerald-50 text-emerald-700",
  Chemistry: "bg-accent-100 text-accent-800",
  Physics: "bg-brand-100 text-brand-800",
};

export function SubjectIcons() {
  return (
    <ul aria-label="Subjects we teach" className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
      {Object.keys(icons).map((name) => (
        <li
          key={name}
          className={`flex items-center gap-3 rounded-2xl border border-ink-200 bg-white p-3 ${name === "Physics" ? "col-span-2 sm:col-span-1" : ""}`}
        >
          <span aria-hidden="true" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${tints[name]}`}>
            <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>{icons[name]}</svg>
          </span>
          <span className="font-semibold text-brand-950">{name}</span>
        </li>
      ))}
    </ul>
  );
}
