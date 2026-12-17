"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

// A page's "on this page" index (Photos now, blog posts later). Scrolling shrinks the page's big title
// ([data-index-title]) into the top-left corner, where the two titles cross-fade and this translucent panel opens,
// listing the sections (elements with those ids) and marking the one on screen (only that one below lg). The shrink is
// the index-title animation (globals.css), scrubbed by the scroll; this measures where it has to go. For the hand-off to
// line up, the big title needs this one's type classes (font, leading, tracking, the gradient and its 0.15em padding),
// any size, plus index-title.
const HOLD = 300; // px of extra scroll the shrink takes

export default function SectionIndex({
  title,
  sections,
}: {
  title: string;
  sections: { id: string; label: string }[];
}) {
  const titleRef = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const big = document.querySelector<HTMLElement>("[data-index-title]")!;
    const small = titleRef.current!;
    const targets = sections.map((section) => document.getElementById(section.id)!);
    const root = document.documentElement.style;
    let end = 1; // scroll at which the shrink is done

    const update = () => {
      setOpen(scrollY >= end * 0.9);
      // The last section whose top has passed 40% of the screen, or the last of all once the page bottoms out
      const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      setActive(
        atBottom
          ? targets.length - 1
          : targets.reduce((current, el, i) => (el.getBoundingClientRect().top <= innerHeight * 0.4 ? i : current), 0),
      );
    };
    // The scroll it takes the title to reach the corner, plus HOLD more so the shrink is unhurried; the title is held
    // back by HOLD so it still arrives at the corner rather than past it. offsetTop/Left ignore the animation's
    // transforms. Same classes but font size, so the size ratio is the scale.
    const measure = () => {
      const target = small.getBoundingClientRect();
      end = Math.max(0, big.offsetTop - target.top) + HOLD;
      root.setProperty("--index-end", `${end}px`);
      root.setProperty("--index-dy", `${HOLD}px`);
      root.setProperty("--index-dx", `${target.left - big.offsetLeft}px`);
      root.setProperty(
        "--index-scale",
        String(parseFloat(getComputedStyle(small).fontSize) / parseFloat(getComputedStyle(big).fontSize)),
      );
      update();
    };

    measure();
    document.fonts.ready.then(measure); // the display font can land after the first measure and move things
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      for (const name of ["--index-end", "--index-dy", "--index-dx", "--index-scale"]) root.removeProperty(name);
    };
  }, [sections]);

  return (
    <nav
      aria-label="On this page"
      inert={!open}
      data-open={open || undefined}
      className="group/index fixed top-(--nav-h) left-0 z-30 pt-4 pr-6 pb-3 pl-4 md:pl-6"
    >
      {/* Flush under the navbar and, where they meet, the navbar's own fill and blur (Navbar), so over a photo the two read
          as one surface; more opaque lower down so the dates stay legible; and fading out past the text to the right and
          bottom, so it has no edge */}
      <div
        aria-hidden
        className="absolute top-0 -right-24 -bottom-12 left-0 bg-linear-to-b from-paper/50 to-paper/90 opacity-0 mask-r-from-65% mask-b-from-70% backdrop-blur-sm transition-opacity duration-500 ease-smooth group-data-open/index:opacity-100 motion-reduce:transition-none"
      />
      {/* Same type as the page's big title, smaller: the shrunken title lands exactly on it */}
      <p
        ref={titleRef}
        aria-hidden
        className="index-title-small relative -my-[0.15em] w-fit bg-linear-to-b from-neutral-950 to-neutral-400 bg-clip-text py-[0.15em] font-serif text-[1.75rem] leading-[0.9] tracking-[-0.04em] text-transparent opacity-0 transition-opacity duration-500 ease-smooth group-data-open/index:opacity-100 motion-reduce:transition-none"
      >
        {title}
      </p>
      <ol style={{ "--active": active } as CSSProperties} className="relative mt-3 text-sm">
        {/* A short tick beside the active row that slides to the next (lg only) */}
        <span
          aria-hidden
          className="absolute top-0 left-0 h-7 w-px translate-y-[calc(var(--active)*100%)] bg-neutral-950 opacity-0 transition-[translate,opacity] duration-500 ease-smooth group-data-open/index:opacity-100 max-lg:hidden motion-reduce:transition-none"
        />
        {sections.map((section, i) => (
          <li
            key={section.id}
            style={{ "--i": i } as CSSProperties}
            className={i === active ? undefined : "max-lg:hidden"}
          >
            <a
              href={`#${section.id}`}
              aria-current={i === active ? "location" : undefined}
              className={`flex h-7 -translate-x-1 items-center whitespace-nowrap opacity-0 transition duration-500 ease-smooth group-data-open/index:translate-x-0 group-data-open/index:opacity-100 group-data-open/index:delay-[calc(var(--i)*60ms)] motion-reduce:transition-none lg:pl-3 ${i === active ? "text-neutral-950" : "text-neutral-400 hover:text-neutral-700"}`}
            >
              {section.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
