const items = ["Weekly live sessions", "Revision resources between lessons", "No more than 8 in an Essential group"];

/** The three plain facts parents ask about first. Shared by all hero drafts. */
export function HeroChecklist({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid gap-3 text-sm font-medium text-brand-950 sm:grid-cols-3 ${className}`}>
      {items.map((x) => (
        <li key={x} className="flex items-center gap-3">
          <span aria-hidden="true" className="rounded-full bg-accent-300 px-2 py-1">✓</span>
          {x}
        </li>
      ))}
    </ul>
  );
}
