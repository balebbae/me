"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";

// Fills its (positioned) parent. One image stays put; more crossfade every `interval` ms. Only the previous (still fading
// out), current and next (loading ahead) are mounted, so a long list doesn't download all at once.
export default function Slideshow({
  images,
  sizes,
  interval = 3000,
  eager = false,
}: {
  images: (StaticImageData & { position?: string })[]; // position: CSS object-position, for a photo the center crop cuts badly
  sizes: string;
  interval?: number;
  eager?: boolean; // set on an above-the-fold slideshow so its first slide (the LCP image) isn't lazy-loaded
}) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const id = setInterval(() => setCurrent((i) => (i + 1) % images.length), interval);
    return () => clearInterval(id);
  }, [images.length, interval]);

  return images.map((image, i) =>
    (i - current + 1 + images.length) % images.length > 2 ? null : (
      <Image
        key={image.src}
        src={image}
        alt=""
        fill
        sizes={sizes}
        loading={eager && i === 0 ? "eager" : undefined}
        style={{ objectPosition: image.position }}
        className={`object-cover transition-opacity duration-700 ease-smooth motion-reduce:transition-none ${i === current ? "opacity-100" : "opacity-0"}`}
      />
    ),
  );
}
