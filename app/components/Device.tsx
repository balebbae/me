import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

// A device photo with its screen cut out so what's behind it (children) shows through. `screen` is the cutout in % of
// the photo, grown a few px under the bezel so no hairline gap shows (computed when the asset was cut). Decorative.
// className positions it: relative by default, or absolute to lay it over something.
export default function Device({
  src,
  screen,
  sizes,
  className = "relative",
  children,
}: {
  src: StaticImageData;
  screen: { left: string; top: string; width: string; height: string };
  sizes: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      <div className="absolute bg-neutral-950" style={screen}>
        {children}
      </div>
      <Image src={src} alt="" sizes={sizes} className="relative h-auto w-full" />
    </div>
  );
}
