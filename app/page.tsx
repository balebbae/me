import Link from "next/link";
import Device from "./components/Device";
import Monitor, { type Project } from "./components/Monitor";
import Areas from "./components/Areas";
import Projects from "./components/Projects";
import Slideshow from "./components/Slideshow";
import camera from "../assets/camera.webp";
import { harp } from "../assets/build";
import frame from "../assets/frame.webp";
import photos, { photography } from "../assets/photos";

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

// The Work section's list, in order; the first is also what the hero's monitor shows
const projects: Project[] = [
  {
    name: "Harp",
    detail: "Hackathon Administration & Resources Platform",
    year: "2026",
    url: "https://harp.hackutd.co/",
    github: "https://github.com/hackutd/harp",
    ...harp,
  },
  { name: "Resa", detail: "Restaurant management platform", year: "2026" },
  { name: "HackUTD", detail: "Website for a student hackathon", year: "2025" },
  { name: "Jury", detail: "Hackathon judging system", year: "2025" },
];

// Same footprint as the wooden frame
const frameSizes = "(min-width: 64rem) 450px, 80vw";
// A device laid over the frame, hidden until its area is open (components/Areas)
const overFrame = "absolute opacity-0 transition-opacity duration-500 ease-smooth motion-reduce:transition-none";

function Slash() {
  return <span aria-hidden className="inline-block h-[1.1em] w-px rotate-[20deg] bg-neutral-950" />;
}

function Category({ href, children }: { href: string; children: string }) {
  // A plain <a> for an in-page #hash: the browser scrolls on every click, where Link ignores a repeat of the current URL.
  const Anchor = href.startsWith("#") ? "a" : Link;
  return (
    <Anchor href={href} data-area className="link-underline">
      {/* Gradient on an inner span: the underline takes the link's (solid) text color, which must not be transparent.
          Vertical padding on an inline span widens its painted area without moving anything. */}
      <span className={`${gradientText} py-[0.15em]`}>{children}</span>
    </Anchor>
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
          <Areas className="mt-16 flex flex-wrap items-center justify-center gap-x-[1.2cqi] gap-y-8 font-serif text-[clamp(1.75rem,3.6cqi,3.5rem)] leading-none tracking-[-0.02em] lg:mt-[4cqi] lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-x-6">
            <div className="flex items-center gap-[1.2cqi] lg:justify-self-end">
              <Category href="/about">About</Category>
              <Slash />
            </div>
            {/* Pointing at Work crossfades the wooden frame to a monitor, Photos to a camera; it stays until another word is
                picked (components/Areas). The frame itself always plays the photos in assets/photos. The devices are
                absolute over the frame, so the hero never shifts. */}
            {/* Wooden frame drawn with border-image: corners stay intact and the sides stretch, so the opening can be any
                photo proportion. Slices = wood thickness in assets/frame.webp (top right bottom left, px). The border is
                ~5.8% of the frame's width like the original: 4.6cqi at 80% width (below lg), 2.6cqi at 44cqi (lg, where
                the words on either side take what's left). Below lg the wrapper takes its own row and centers the frame. */}
            <div className="relative z-10 order-first flex basis-full justify-center lg:order-none lg:block">
              <div className="relative w-[80%] lg:w-[44cqi]">
                {/* Drop shadow lifts the frame off the wall. The dark fill shows through the few transparent pixels at the
                    edges of assets/frame.webp, which would otherwise read as a light rim against the shadow. */}
                <div
                  className="border-[length:4.6cqi] bg-[#3a241e] shadow-[0_24px_40px_-16px_rgb(0_0_0/0.45),0_6px_12px_-4px_rgb(0_0_0/0.25)] transition-opacity duration-500 ease-smooth work-open:opacity-0 photos-open:opacity-0 motion-reduce:transition-none lg:border-[length:2.6cqi]"
                  style={{ borderImage: `url(${frame.src}) 44 41 42 43 stretch` }}
                >
                  <div className="relative aspect-[3/2] bg-neutral-100">
                    <Slideshow images={photos} sizes={frameSizes} eager />
                    {/* The wood's shadow falling onto the photo, deepest at the top (light from above), so the photo
                        reads as recessed behind the frame. Its own layer because an inset shadow paints under children. */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 shadow-[inset_0_6px_10px_-2px_rgb(0_0_0/0.55),inset_0_0_14px_rgb(0_0_0/0.35),inset_0_0_0_1px_rgb(0_0_0/0.4)]"
                    />
                  </div>
                </div>
                <Monitor project={projects[0]} sizes={frameSizes} className={`${overFrame} inset-x-0 top-1/2 -translate-y-1/2 work-open:opacity-100`} />
                {/* 110% of the frame: the widest its body (91% of the image) fits between "About /" and "Photos" at lg,
                    with ~16px to spare. Its screen comes out at ~75% of the frame's photo. */}
                <Device
                  src={camera}
                  screen={{ left: "15.38%", top: "21.25%", width: "60.84%", height: "68.36%" }}
                  sizes="(min-width: 64rem) 495px, 88vw"
                  className={`${overFrame} top-1/2 left-1/2 w-[110%] -translate-1/2 photos-open:opacity-100`}
                >
                  <Slideshow images={photography} sizes={frameSizes} />
                </Device>
              </div>
            </div>
            <div className="flex items-center gap-[1.2cqi] lg:justify-self-start">
              <Category href="/photos">Photos</Category>
              <Slash />
              <Category href="#work">Work</Category>
            </div>
          </Areas>
        </div>
      </section>

      {/* Work: a dark section at least one screen tall, like the hero. .dark switches shared components to their dark: styles */}
      <div
        id="work"
        data-nav-dark
        className="dark relative z-10 min-h-svh bg-[#1f1f1f] text-neutral-50 [view-timeline-name:--below-hero]"
      >
        <div className={`${container} ${grid} gap-y-8 pt-16 pb-24 lg:pt-24 lg:pb-12`}>
          <Projects projects={projects} />
        </div>
      </div>
    </main>
  );
}
