import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Figure from "./components/Figure";
import Icon from "./components/Icon";
import ProjectList from "./components/ProjectList";
import Slideshow from "./components/Slideshow";
import arrowUpRight from "@tabler/icons/outline/arrow-up-right.svg";
import camera from "../assets/camera.webp";
import frame from "../assets/frame.webp";
import studioDisplay from "../assets/studio-display.webp";

// Content is centered and capped; hairlines live on full-width wrappers so they run edge to edge.
const container = "mx-auto w-full max-w-[100rem] px-6 md:px-10";
// One column system for every row: 4 columns below lg, 12 from lg.
const grid = "grid grid-cols-4 gap-x-4 lg:grid-cols-12 lg:gap-x-6";
// Black-to-gray gradient clipped to the letters. Pair it with py-[0.15em] so ascenders and descenders stay inside the
// painted area and no part of a glyph goes transparent.
const gradientText = "bg-linear-to-b from-neutral-950 to-neutral-400 bg-clip-text text-transparent";
// cqi = % of the hero's width, so the composition keeps its proportions at every screen size. The negative margin
// cancels the gradient padding so it doesn't change the layout.
const display = `font-serif text-[length:max(2rem,9cqi)] lg:text-[length:10cqi] leading-[0.95] tracking-[-0.035em] whitespace-nowrap ${gradientText} py-[0.15em] -my-[0.15em]`;

const projects = [
  { name: "Resa", detail: "Restaurant management platform", year: "2026", href: "/build" },
  { name: "HackUTD", detail: "Website for a student hackathon", year: "2025", href: "/build" },
  { name: "Jury", detail: "Hackathon judging system", year: "2025", href: "/build" },
];

// What plays on each device's screen while its word is hovered. To add one, put the image in assets/, import it above
// and list it here. Screens crop to fill: the monitor is 16:9, the camera 3:2.
const buildSlides: StaticImageData[] = [];
const playSlides: StaticImageData[] = [];

// Same footprint as the wooden frame
const frameSizes = "(min-width: 64rem) 340px, 70vw";

// A device photo laid over the frame, its screen cut out so the slides behind show through. `screen` is the cutout in %
// of the photo, grown a few px under the bezel so no hairline gap shows (computed when the asset was cut).
function Device({
  src,
  screen,
  slides,
  className,
}: {
  src: StaticImageData;
  screen: { left: string; top: string; width: string; height: string };
  slides: StaticImageData[];
  className: string;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-500 ease-smooth motion-reduce:transition-none ${className}`}
    >
      <div className="absolute bg-neutral-950" style={screen}>
        <Slideshow images={slides} sizes={frameSizes} />
      </div>
      <Image src={src} alt="" sizes={frameSizes} className="relative h-auto w-full" />
    </div>
  );
}

function Slash() {
  return <span aria-hidden className="inline-block h-[1.1em] w-px rotate-[20deg] bg-neutral-950" />;
}

function Category({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="link-underline">
      {/* Gradient on an inner span: the underline takes the link's (solid) text color, which must not be transparent.
          Vertical padding on an inline span widens its painted area without moving anything. */}
      <span className={`${gradientText} py-[0.15em]`}>{children}</span>
    </Link>
  );
}

export default function Home() {
  return (
    <main className="flex-1 [timeline-scope:--below-hero]">
      {/* timeline-scope (above) lets the hero, an earlier sibling, read the dark section's --below-hero scroll timeline */}
      <h1 className="sr-only">Caleb Bae, multidisciplinary creative</h1>

      {/* Hero: fills the viewport below the navbar. Pinned under the nav (on screens tall enough to show all of it) so
          the dark section slides up over it while it recedes. */}
      <section
        className={`${container} hero-recede top-(--nav-h) flex min-h-[calc(100svh-var(--nav-h))] flex-col justify-center pt-8 pb-24 [@media(min-height:40rem)]:sticky`}
      >
        {/* Capped narrower than the page; every size inside is in cqi, so the whole composition scales with this cap */}
        <div className="@container mx-auto w-full max-w-[64rem]">
          <p aria-hidden className={`${display} text-center`}>
            Multidisciplinary
          </p>

          {/* Line two steps right of center; a short deck sits flush against it */}
          <div className="mt-6 flex flex-col items-center gap-6 lg:mt-[1cqi] lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-6">
            <p aria-hidden className={`${display} lg:col-span-7 lg:col-start-6 lg:row-start-1`}>
              creative
            </p>
            <p className="max-w-xs text-center font-serif text-[clamp(1rem,1.5cqi,1.5rem)] leading-snug lg:col-span-4 lg:col-start-2 lg:row-start-1 lg:max-w-none lg:text-right lg:whitespace-nowrap">
              Software Engineer at Niantic Spatial
            </p>
          </div>

          {/* Framed photo slideshow flanked by the three areas */}
          <div
            data-areas
            className="mt-16 flex flex-wrap items-center justify-center gap-x-[1.2cqi] gap-y-8 font-serif text-[clamp(1.75rem,3.6cqi,3.5rem)] leading-none tracking-[-0.02em] lg:mt-[4cqi] lg:grid lg:grid-cols-12 lg:gap-x-6"
          >
            <div className="flex items-center gap-[1.2cqi] lg:col-span-4 lg:justify-self-end">
              <Category href="/build">Build</Category>
              <Slash />
            </div>
            {/* Hovering Build crossfades the wooden frame to a monitor, hovering Play to a camera (build-open / play-open in
                globals.css); leaving brings the frame back. The devices are absolute over the frame, so the hero never
                shifts. TODO(frame slideshows): the wooden frame's own slideshow and a Live device. */}
            {/* Wooden frame drawn with border-image: corners stay intact and the sides stretch, so the opening can be any
                photo proportion. Slices = wood thickness in assets/frame.webp (top right bottom left, px). The border is
                ~5.7% of the frame's width like the original: 4cqi at 70% width (below lg), 1.9cqi at 4 of 12 columns.
                Below lg the wrapper takes its own row and centers the frame at 70% of the width. */}
            <div className="relative z-10 order-first flex basis-full justify-center lg:order-none lg:col-span-4 lg:block">
              <div className="relative w-[70%] lg:w-auto">
                <div
                  className="border-[length:4cqi] transition-opacity duration-500 ease-smooth build-open:opacity-0 play-open:opacity-0 motion-reduce:transition-none lg:border-[length:1.9cqi]"
                  style={{ borderImage: `url(${frame.src}) 44 41 42 43 stretch` }}
                >
                  {/* Placeholder: swap for the photo slideshow */}
                  <div className="flex aspect-[3/2] items-end bg-neutral-100 p-3 font-sans text-[11px] tracking-normal text-neutral-400">
                    Photo slideshow
                  </div>
                </div>
                <Device
                  src={studioDisplay}
                  screen={{ left: "1.82%", top: "2.37%", width: "96.36%", height: "71.01%" }}
                  slides={buildSlides}
                  className="build-open:opacity-100"
                />
                <Device
                  src={camera}
                  screen={{ left: "15.10%", top: "24.25%", width: "55.94%", height: "62.59%" }}
                  slides={playSlides}
                  className="play-open:opacity-100"
                />
              </div>
            </div>
            <div className="flex items-center gap-[1.2cqi] lg:col-span-4 lg:justify-self-start">
              <Category href="/live">Live</Category>
              <Slash />
              <Category href="/play">Play</Category>
            </div>
          </div>
        </div>
      </section>

      {/* Everything below the hero is a dark section; .dark switches shared components to their dark: styles */}
      <div data-nav-dark className="dark relative z-10 bg-[#1f1f1f] text-neutral-50 [view-timeline-name:--below-hero]">
        {/* Introduction + selected projects */}
        <div>
          <div className={`${container} ${grid} gap-y-8 pt-16 pb-24 lg:pt-24 lg:pb-12`}>
            <p className="col-span-4 text-xs text-neutral-400 lg:col-span-3">Introduction</p>
            <p className="col-span-4 font-serif text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.2] lg:col-span-5 lg:col-start-4">
              I build software, take photographs, and collect hobbies. This is where all three live.
            </p>
            <div className="col-span-4 lg:col-span-3 lg:col-start-10">
              <Link
                href="/build"
                className="group/projects ml-auto flex w-fit items-center gap-1 text-xs text-neutral-400 transition-colors hover:text-white"
              >
                All projects
                <Icon
                  src={arrowUpRight}
                  size={14}
                  className="transition-transform duration-300 ease-smooth group-hover/projects:translate-x-0.5 group-hover/projects:-translate-y-0.5"
                />
              </Link>
              {/* The real list and an invisible copy share one grid cell. The copy always has one preview open, so the
                  cell is as tall as the list can ever get and hovering never changes the section's height. */}
              <div className="mt-3 grid">
                <ProjectList projects={projects} />
                <ProjectList projects={projects} ghost />
              </div>
            </div>
          </div>
        </div>

        {/* Recent photographs: one landscape and two portraits, tops aligned */}
        <div className="border-t border-neutral-800">
          <div className={`${container} ${grid} gap-y-10 pt-6 pb-24 lg:pb-32`}>
            <div className="col-span-4 flex items-center justify-between text-xs text-neutral-400 lg:col-span-12">
              <p>Recent photographs</p>
              <Link href="/live" className="group/all flex items-center gap-1 transition-colors hover:text-white">
                All photographs
                <Icon
                  src={arrowUpRight}
                  size={14}
                  className="transition-transform duration-300 ease-smooth group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5"
                />
              </Link>
            </div>
            <Figure ratio="3/2" title="Night market" meta="Taipei, 2025 · 23mm · f/2" className="col-span-4 lg:col-span-6" />
            <Figure ratio="4/5" title="Window light" meta="Kodak Portra 400" className="col-span-2 lg:col-span-3" />
            <Figure ratio="4/5" title="Self-portrait" meta="Dallas, 2026 · 35mm · f/1.8" className="col-span-2 lg:col-span-3" />
          </div>
        </div>
      </div>
    </main>
  );
}
