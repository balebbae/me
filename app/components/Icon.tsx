import type { StaticImageData } from "next/image";

// Tabler SVG used as a mask so it takes the current text color (hover colors apply).
// Usage: import arrowUpRight from "@tabler/icons/outline/arrow-up-right.svg"; <Icon src={arrowUpRight} />
export default function Icon({
  src,
  size = 16,
  className = "",
}: {
  src: StaticImageData;
  size?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{ width: size, height: size, mask: `url(${src.src}) center / contain no-repeat` }}
    />
  );
}
