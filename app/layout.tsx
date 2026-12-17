import type { Metadata } from "next";
import { Geist, Kaisei_Decol } from "next/font/google";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const kaiseiDecol = Kaisei_Decol({
  variable: "--font-kaisei-decol",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "cb",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${kaiseiDecol.variable} h-full scroll-smooth antialiased motion-reduce:scroll-auto`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-neutral-950">
        <Navbar />
        {children}
        <Cursor />
      </body>
    </html>
  );
}
