"use client";

import type { ComponentPropsWithoutRef } from "react";
import { countResource } from "@/lib/count";

/** "/resources/biology-checklist.pdf" becomes "biology-checklist". */
export function resourceId(href: string): string {
  return (href.split("/").pop() ?? "file").replace(/\.[a-z0-9]+$/i, "").toLowerCase().replace(/[^a-z0-9-]/g, "-");
}

/** A download link that adds one to that file's count when it is clicked. */
export function TrackedDownload({ href, onClick, ...rest }: ComponentPropsWithoutRef<"a"> & { href: string }) {
  return (
    <a
      href={href}
      download
      onClick={(event) => {
        countResource("resource-download", resourceId(href));
        onClick?.(event);
      }}
      {...rest}
    />
  );
}
