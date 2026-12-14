"use client";

import { Menu } from "lucide-react";
import type { ReactNode } from "react";

export default function MobileMenu({children}: {children: ReactNode}) {
  return <details onClick={event => {
    if (event.target instanceof Element && event.target.closest("a")) event.currentTarget.open = false;
  }} onKeyDown={event => {
    if (event.key === "Escape") {
      event.currentTarget.open = false;
      event.currentTarget.querySelector("summary")?.focus();
    }
  }}>
    <summary aria-label="Menu"><Menu /></summary>
    {children}
  </details>;
}
