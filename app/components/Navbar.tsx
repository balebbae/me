"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";

const links = ["about", "photos", "work", "blog"];

// from/to: advance widths of the lower/upper initial in Kaisei Decol 400, so the slot can animate its width. Re-measure if the font changes.
const name = [
  { lower: "c", upper: "C", from: "0.54em", to: "0.725em", rest: "aleb " },
  { lower: "b", upper: "B", from: "0.61em", to: "0.694em", rest: "ae" },
];

// The hero's gray gradient, flipped light over dark sections. On every letter, not the link: text inside a child with
// opacity, filter or transform falls outside a parent's background-clip: text. The 0.15em padding (cancelled by the margin)
// keeps the glyphs' tops and bottoms inside the painted background.
const gradientText =
  "bg-linear-to-b from-neutral-950 to-neutral-400 bg-clip-text text-transparent -my-[0.15em] py-[0.15em] dark:from-neutral-50 dark:to-neutral-400";

export default function Navbar() {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [atTop, setAtTop] = useState(true); // starts true so the server render shows the full name

  // Dark while any [data-nav-dark] section sits behind the middle of the navbar; the logo spells the full name while the
  // page is at the very top. Re-checked on scroll, resize and after navigating to another page.
  useEffect(() => {
    const update = () => {
      setAtTop(window.scrollY < 1);
      const y = ref.current!.offsetHeight / 2;
      setDark(
        [...document.querySelectorAll("[data-nav-dark]")].some((el) => {
          const { top, bottom } = el.getBoundingClientRect();
          return top <= y && bottom > y;
        }),
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  // On the home page the logo and "work" scroll in place. Left to Link, a repeat click on the current #hash does nothing
  // and "/" from "/#work" stops short of the top. Modified clicks (new tab etc.) keep the browser's default.
  const scrollOnHome = (e: MouseEvent, id?: string) => {
    if (pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (id) document.getElementById(id)?.scrollIntoView();
    else {
      window.scrollTo({ top: 0 });
      history.replaceState(history.state, "", "/"); // drop a stale #work so a reload stays at the top
    }
  };

  let letter = 0; // running index so the letters are written in order across both words

  return (
    <nav
      ref={ref}
      className={`sticky top-0 z-40 flex h-(--nav-h) items-center justify-between bg-paper/50 px-6 text-neutral-950 backdrop-blur-sm transition-colors duration-500 ease-smooth md:px-10 dark:bg-[#1f1f1f]/50 dark:text-neutral-50 ${dark ? "dark" : ""}`}
    >
      <Link
        href="/"
        onClick={(e) => scrollOnHome(e)}
        data-open={atTop || undefined}
        aria-label="Caleb Bae"
        className="group font-serif text-2xl leading-none whitespace-nowrap"
      >
        {name.map((word) => (
          <span key={word.upper}>
            <span
              style={{ "--from": word.from, "--to": word.to } as CSSProperties}
              className="relative inline-block w-(--from) transition-[width] duration-700 ease-smooth group-open:w-(--to) motion-reduce:transition-none"
            >
              <span className={`${gradientText} inline-block origin-bottom-left transition duration-700 ease-smooth group-open:scale-125 group-open:opacity-0 group-open:blur-[2px] motion-reduce:transition-none`}>
                {word.lower}
              </span>
              <span className={`${gradientText} absolute top-0 left-0 inline-block origin-bottom-left scale-75 opacity-0 blur-[2px] transition duration-700 ease-smooth group-open:scale-100 group-open:opacity-100 group-open:filter-none motion-reduce:transition-none`}>
                {word.upper}
              </span>
            </span>
            <span className="inline-grid grid-cols-[0fr] transition-[grid-template-columns] duration-700 ease-smooth group-open:grid-cols-[1fr] motion-reduce:transition-none">
              <span className="overflow-hidden">
                {[...word.rest].map((char) => (
                  <span
                    key={letter}
                    style={{ "--i": letter++ } as CSSProperties}
                    className={`${gradientText} inline-block opacity-0 blur-[2px] transition duration-500 ease-smooth group-open:opacity-100 group-open:filter-none group-open:delay-[calc(var(--i)*45ms)] motion-reduce:transition-none`}
                  >
                    {char}
                  </span>
                ))}
              </span>
            </span>
          </span>
        ))}
      </Link>
      <ul className="flex gap-4 text-sm md:gap-10 md:text-base">
        {links.map((link) => (
          <li key={link}>
            <Link
              href={link === "work" ? "/#work" : `/${link}`}
              onClick={link === "work" ? (e) => scrollOnHome(e, "work") : undefined}
              className="link-underline"
            >
              {link}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
