import type { Metadata } from "next";
import Image from "next/image";
import { library, type Photo } from "../../assets/photos";
import PhotoViewer from "../components/PhotoViewer";
import SectionIndex from "../components/SectionIndex";

export const metadata: Metadata = { title: "Photos" };

// Same container and 12-column grid as the home page
const container = "mx-auto w-full max-w-[100rem] px-6 md:px-10";
const grid = "grid grid-cols-4 gap-x-4 lg:grid-cols-12 lg:gap-x-6";

// Photos taken within a month of each other make one shoot; an undated photo gets its own.
const shoots = library.reduce<Photo[][]>((groups, photo, i) => {
  const prev = library[i - 1]?.taken;
  const gap = photo.taken && prev ? Date.parse(photo.taken) - Date.parse(prev) : Infinity;
  if (gap > 30 * 864e5) groups.push([]);
  groups.at(-1)!.push(photo);
  return groups;
}, []);

// `taken` is local time with no zone, and is parsed and formatted in the same (server) zone, so it prints as shot.
const day = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});
const month = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
});
const stamp = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});
const full = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeStyle: "short",
});

// Where each photo of a shoot sits, cycled, so the page reads like a spread rather than a grid: a large photo with a
// small one dropped to its baseline, a wide one, a small one beside a medium one set lower, then one pushed right and
// one pulled left. Below lg they alternate full width and indented. Every column start is explicit, so each row's
// pairing is fixed (a start left of the previous item's begins a new row).
const spots = [
  {
    className: "col-span-4 lg:col-span-7 lg:col-start-1",
    sizes: "(min-width: 64rem) 55vw, 100vw",
  },
  {
    className: "col-span-3 col-start-2 lg:col-span-4 lg:col-start-9 lg:self-end",
    sizes: "(min-width: 64rem) 30vw, 75vw",
  },
  {
    className: "col-span-4 lg:col-span-8 lg:col-start-3",
    sizes: "(min-width: 64rem) 63vw, 100vw",
  },
  {
    className: "col-span-3 lg:col-span-4 lg:col-start-2",
    sizes: "(min-width: 64rem) 30vw, 75vw",
  },
  {
    className: "col-span-4 lg:col-span-6 lg:col-start-7 lg:mt-40",
    sizes: "(min-width: 64rem) 47vw, 100vw",
  },
  {
    className: "col-span-3 col-start-2 lg:col-span-5 lg:col-start-8",
    sizes: "(min-width: 64rem) 39vw, 75vw",
  },
  {
    className: "col-span-4 lg:col-span-6 lg:col-start-1",
    sizes: "(min-width: 64rem) 47vw, 100vw",
  },
];

export default function PhotosPage() {
  const dated = library.filter((photo) => photo.taken);
  const labels = shoots.map(([first, ...rest]) => {
    const last = rest.at(-1) ?? first;
    return first.taken && last.taken ? day.formatRange(new Date(first.taken), new Date(last.taken)) : "Undated";
  });
  // Ids from the labels, so a shoot can be linked to (#may-20-23-2025)
  const ids = labels.map((label) =>
    label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),
  );

  return (
    <main className="flex-1 pb-40">
      <SectionIndex title="Photos" sections={labels.map((label, s) => ({ id: ids[s], label }))} />
      {/* What the viewer shows under a photo: when, on what, and how */}
      <PhotoViewer
        photos={library.map((photo) => ({
          image: photo.image,
          alt: photo.alt,
          details: [
            photo.taken ? full.format(new Date(photo.taken)) : "",
            [photo.camera, photo.lens].filter(Boolean).join(" · "),
            photo.exposure?.join("   ") ?? "",
          ].filter(Boolean),
        }))}
      />
      {/* The title shrinks up and left into the index panel's title as the page scrolls (components/SectionIndex) */}
      <header className={`${container} ${grid} items-end pt-24 pb-32 lg:pt-40 lg:pb-56`}>
        <h1
          data-index-title
          className="index-title col-span-4 -my-[0.15em] bg-linear-to-b from-neutral-950 to-neutral-400 bg-clip-text py-[0.15em] font-serif text-[max(3.5rem,7vw)] leading-[0.9] tracking-[-0.04em] text-transparent lg:col-span-8"
        >
          Photos
        </h1>
        <p className="col-span-4 mt-8 text-sm leading-relaxed text-neutral-500 lg:col-span-3 lg:col-start-10 lg:mt-0">
          {library.length} photos
          <br />
          {month.formatRange(new Date(dated[0].taken!), new Date(dated.at(-1)!.taken!))}
        </p>
      </header>

      {shoots.map((shoot, s) => {
        const gear = [...new Set(shoot.flatMap((photo) => [photo.camera, photo.lens]).filter(Boolean))];
        return (
          // scroll-mt: a jump from the index lands the heading below the index panel
          <section
            key={ids[s]}
            id={ids[s]}
            className="mt-40 scroll-mt-[calc(var(--nav-h)+6.5rem)] border-t border-neutral-300 pt-5 first-of-type:mt-0 lg:mt-64 lg:scroll-mt-[calc(var(--nav-h)+9rem)]"
          >
            <header className={`${container} ${grid} items-baseline`}>
              <h2 className="col-span-4 font-serif text-[clamp(1.75rem,3.2vw,3rem)] leading-none tracking-[-0.02em] lg:col-span-6">
                {labels[s]}
              </h2>
              <p className="col-span-4 mt-3 text-sm text-neutral-500 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:text-right">
                {[...gear, `${shoot.length} ${shoot.length === 1 ? "photo" : "photos"}`].join(" · ")}
              </p>
            </header>

            <div className={`${container} ${grid} mt-16 gap-y-20 lg:mt-28 lg:gap-y-36`}>
              {shoot.map((photo, i) => {
                const spot = spots[i % spots.length];
                return (
                  <figure
                    key={photo.image.src}
                    // Never taller than 80% of the screen: a tall photo narrows instead of filling its spot.
                    style={{
                      maxWidth: `calc(80svh * ${photo.image.width / photo.image.height})`,
                    }}
                    className={`reveal ${spot.className}`}
                  >
                    {/* Opens the photo large (components/PhotoViewer) */}
                    <button
                      type="button"
                      data-photo={library.indexOf(photo)}
                      className="block w-full focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                    >
                      <Image
                        src={photo.image}
                        alt={photo.alt}
                        sizes={spot.sizes}
                        loading={s === 0 && i < 2 ? "eager" : undefined} // the first row is above the fold
                        className="h-auto w-full"
                      />
                    </button>
                    <figcaption className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[0.6875rem] tracking-[0.04em] text-neutral-500 tabular-nums">
                      {photo.taken && <span>{stamp.format(new Date(photo.taken))}</span>}
                      {photo.exposure && <span className="whitespace-pre">{photo.exposure.join("   ")}</span>}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>
        );
      })}
    </main>
  );
}
