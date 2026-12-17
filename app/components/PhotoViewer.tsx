"use client";

import x from "@tabler/icons/outline/x.svg";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Icon from "./Icon";

export type ViewerPhoto = { image: StaticImageData; alt: string; details: string[] };

// Opens a photo large over a blurred page: any button[data-photo="<index into photos>"] on the page opens that photo.
// With View Transitions the photo travels straight from its spot to the middle (and back on close) while the rest
// cross-fades (the photo group's timing is in globals.css); without them, or with reduced motion, it just opens. The
// viewer first shows the copy the page already loaded, so the move starts at once, and fades the full-size one in over it.
export default function PhotoViewer({ photos }: { photos: ViewerPhoto[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<{ index: number; src: string } | null>(null);
  const [sharp, setSharp] = useState(false); // the full-size copy has loaded
  const thumbRef = useRef<HTMLImageElement | null>(null); // the page image the open photo came from

  const animate = (update: () => void) => {
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return update();
    return document.startViewTransition(update).finished;
  };

  const close = () => {
    const thumb = thumbRef.current;
    const done = animate(() => {
      flushSync(() => setOpen(null));
      dialogRef.current?.close();
      if (thumb) thumb.style.viewTransitionName = "photo";
    });
    Promise.resolve(done).finally(() => thumb && (thumb.style.viewTransitionName = ""));
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const button = (e.target as Element).closest<HTMLButtonElement>("button[data-photo]");
      const thumb = button?.querySelector("img");
      if (!button || !thumb) return;
      thumbRef.current = thumb;
      thumb.style.viewTransitionName = "photo"; // old state: the photo in its spot
      animate(() => {
        thumb.style.viewTransitionName = ""; // new state: the photo in the viewer has the name
        flushSync(() => {
          setSharp(false);
          setOpen({ index: Number(button.dataset.photo), src: thumb.currentSrc });
        });
        dialogRef.current!.showModal();
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const photo = open && photos[open.index];
  const ratio = photo ? photo.image.width / photo.image.height : 1;

  return (
    <dialog
      ref={dialogRef}
      data-photo-viewer
      aria-label={photo?.alt}
      // Escape: close with the animation instead of the instant default
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={close}
      onClose={() => setOpen(null)} // in case the browser closed it without the animation
      className="m-0 h-dvh max-h-none w-full max-w-none flex-col items-center justify-center gap-4 bg-transparent p-6 backdrop:bg-paper/70 backdrop:backdrop-blur-xl open:flex md:p-10"
    >
      {photo && (
        <>
          {/* Fits the screen, leaving room for the caption, at the photo's own proportions */}
          <div
            className="relative"
            style={{ viewTransitionName: "photo", width: `min(100%, calc((100dvh - 8rem) * ${ratio}))`, aspectRatio: ratio }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- the copy already in the browser's cache, so the move can start at once */}
            <img src={open.src} alt="" className="absolute inset-0 size-full" />
            <Image
              src={photo.image}
              alt={photo.alt}
              fill
              sizes="90vw"
              onLoad={() => setSharp(true)}
              className={`transition-opacity duration-500 ${sharp ? "opacity-100" : "opacity-0"}`}
            />
          </div>
          <p
            className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-center text-xs tracking-[0.04em] text-neutral-600 tabular-nums"
            style={{ width: `min(100%, calc((100dvh - 8rem) * ${ratio}))` }}
          >
            {photo.details.map((detail) => (
              <span key={detail} className="whitespace-pre">
                {detail}
              </span>
            ))}
          </p>
          <button
            type="button"
            aria-label="Close"
            className="fixed top-5 right-5 flex size-10 items-center justify-center rounded-full text-neutral-600 transition-colors hover:text-neutral-950"
          >
            <Icon src={x} size={20} />
          </button>
        </>
      )}
    </dialog>
  );
}
