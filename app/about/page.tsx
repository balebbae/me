import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-[100rem] flex-1 px-6 pt-16 pb-24 md:px-10 lg:pt-24">
      <h1 className="font-serif text-5xl tracking-[-0.02em] lg:text-7xl">About</h1>
    </main>
  );
}
