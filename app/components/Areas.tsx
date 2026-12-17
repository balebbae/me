"use client";

import { useState, type ReactNode, type SyntheticEvent } from "react";

// The hero's row of area words around the frame. Pointing at or focusing a word ([data-area] link) opens its area, and it
// stays open, word underlined, until another word is picked: data-areas holds the open word's href, which the work-open
// and photos-open variants and .link-underline read (globals.css). About has no device, so picking it brings the frame back.
export default function Areas({ className, children }: { className: string; children: ReactNode }) {
  const [open, setOpen] = useState("");
  const pick = (e: SyntheticEvent) => {
    const href = (e.target as Element).closest("a[data-area]")?.getAttribute("href");
    if (href) setOpen(href);
  };

  return (
    <div data-areas={open} onPointerOver={pick} onFocus={pick} className={className}>
      {children}
    </div>
  );
}
