import type { Metadata } from "next";

// PREVIEW ONLY. Draft home pages for review. Hidden from search, not linked
// from the site, and to be deleted once one is chosen.
export const metadata: Metadata = {
  title: "Home page draft",
  robots: { index: false, follow: false },
};

export default function DraftsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
