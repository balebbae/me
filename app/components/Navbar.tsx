"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const links = ["build", "live", "play"];

// from/to: advance widths of the lower/upper initial in Kaisei Decol 400, so the slot can animate its width. Re-measure if the font changes.
const name = [
  { lower: "c", upper: "C", from: "0.54em", to: "0.725em", rest: "aleb " },
  { lower: "b", upper: "B", from: "0.61em", to: "0.694em", rest: "ae" },
];

export default function Navbar() {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const [dark, setDark] = useState(false);

  // Dark while any [data-nav-dark] section sits behind the middle of the navbar. Re-checked on scroll, resize and
  // after navigating to another page.
  useEffect(() => {
    const update = () => {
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

  let letter = 0; // running index so the letters are written in order across both words

  return (
    <nav
      ref={ref}
      className={`sticky top-0 z-40 flex h-(--nav-h) items-center justify-between bg-paper/50 px-6 text-neutral-950 backdrop-blur-sm transition-colors duration-500 ease-smooth md:px-10 dark:bg-[#1f1f1f]/50 dark:text-neutral-50 ${dark ? "dark" : ""}`}
    >
      <Link
        href="/"
        aria-label="Caleb Bae"
        className="group font-serif text-2xl leading-none whitespace-nowrap"
      >
        {name.map((word) => (
          <span key={word.upper}>
            <span
              style={{ "--from": word.from, "--to": word.to } as CSSProperties}
              className="relative inline-block w-(--from) transition-[width] duration-700 ease-smooth group-open:w-(--to) motion-reduce:transition-none"
            >
              <span className="inline-block origin-bottom-left transition duration-700 ease-smooth group-open:scale-125 group-open:opacity-0 group-open:blur-[2px] motion-reduce:transition-none">
                {word.lower}
              </span>
              <span className="absolute top-0 left-0 inline-block origin-bottom-left scale-75 opacity-0 blur-[2px] transition duration-700 ease-smooth group-open:scale-100 group-open:opacity-100 group-open:filter-none motion-reduce:transition-none">
                {word.upper}
              </span>
            </span>
            <span className="inline-grid grid-cols-[0fr] transition-[grid-template-columns] duration-700 ease-smooth group-open:grid-cols-[1fr] motion-reduce:transition-none">
              <span className="overflow-hidden">
                {[...word.rest].map((char) => (
                  <span
                    key={letter}
                    style={{ "--i": letter++ } as CSSProperties}
                    className="inline-block opacity-0 blur-[2px] transition duration-500 ease-smooth group-open:opacity-100 group-open:filter-none group-open:delay-[calc(var(--i)*45ms)] motion-reduce:transition-none"
                  >
                    {char}
                  </span>
                ))}
              </span>
            </span>
          </span>
        ))}
      </Link>
      <ul className="flex gap-6 text-base md:gap-10">
        {links.map((link) => (
          <li key={link}>
            <Link
              href={`/${link}`}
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
