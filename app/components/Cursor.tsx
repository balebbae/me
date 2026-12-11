"use client";

import { useEffect, useRef } from "react";

// A white dot with mix-blend-difference: black on the white page, and it inverts whatever it passes over (black text → white, colors → their inverse).
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = ref.current!;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      cursor.dataset.visible = "";
    };
    const press = (e: PointerEvent) => {
      if (e.pointerType === "mouse") cursor.dataset.pressed = "";
    };
    const release = () => delete cursor.dataset.pressed;
    const hide = () => delete cursor.dataset.visible;

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    window.addEventListener("blur", release); // released outside the window never fires pointerup
    document.documentElement.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("blur", release);
      document.documentElement.removeEventListener("mouseleave", hide);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="group/cursor pointer-events-none fixed top-0 left-0 z-9999 hidden opacity-0 mix-blend-difference transition-opacity duration-200 will-change-transform data-visible:opacity-100 pointer-fine:block"
    >
      <div className="size-3 -translate-1/2 rounded-full bg-white transition-[scale] duration-560 ease-spring group-data-pressed/cursor:scale-60 motion-reduce:transition-none" />
    </div>
  );
}
