type FigureProps = {
  ratio: string; // natural photo proportion, e.g. "4/5", "3/2"
  title: string;
  meta: string;
  className?: string;
};

export default function Figure({ ratio, title, meta, className = "" }: FigureProps) {
  return (
    <figure className={`group/figure ${className}`}>
      <div className="overflow-hidden" style={{ aspectRatio: ratio }}>
        {/* Placeholder: replace the label with <Image fill className="object-cover" … /> */}
        <div className="relative flex size-full items-end bg-neutral-100 p-3 text-[11px] text-neutral-400 transition-transform dark:bg-neutral-800 dark:text-neutral-500 duration-700 ease-smooth group-hover/figure:scale-[1.03] motion-reduce:transition-none">
          {ratio.replace("/", ":")}
        </div>
      </div>
      <figcaption className="mt-2.5 text-xs leading-snug">
        {title}
        <span className="block text-neutral-500 transition-colors duration-300 group-hover/figure:text-neutral-950 dark:text-neutral-400 dark:group-hover/figure:text-white">
          {meta}
        </span>
      </figcaption>
    </figure>
  );
}
