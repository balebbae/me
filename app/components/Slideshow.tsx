"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";

// Fills its (positioned) parent. One image stays put; more crossfade every `interval` ms. All stay mounted so the next
// one has loaded before it fades in.
export default function Slideshow({
  images,
  sizes,
  interval = 3000,
}: {
  images: StaticImageData[];
  sizes: string;
  interval?: number;
}) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const id = setInterval(() => setCurrent((i) => (i + 1) % images.length), interval);
    return () => clearInterval(id);
  }, [images.length, interval]);

  return images.map((image, i) => (
    <Image
      key={image.src}
      src={image}
      alt=""
      fill
      sizes={sizes}
      className={`object-cover transition-opacity duration-700 ease-smooth motion-reduce:transition-none ${i === current ? "opacity-100" : "opacity-0"}`}
    />
  ));
}
