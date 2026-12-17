import Image, { type StaticImageData } from "next/image";
import Device from "./Device";
import Slideshow from "./Slideshow";
import browser from "../../assets/browser.webp";
import studioDisplay from "../../assets/studio-display.webp";

export type Project = {
  name: string;
  detail: string;
  year: string;
  url?: string; // live site: shown in the browser's address bar, and linked from the project list
  github?: string;
  logo?: StaticImageData; // the browser tab's favicon
  screens?: StaticImageData[]; // screenshots that play in the browser's page area
};

// Places in assets/browser.webp, in % of the image, measured when it was cut. The image is cropped to the monitor
// screen's shape so it fills the screen exactly, and its own tab title and address text were painted out. The page area's
// bottom corners follow the window's rounded ones.
const page = { left: "9.23%", top: "13.52%", width: "81.59%", height: "81.40%", borderRadius: "0 0 0.54% 0.54% / 0 0 0.95% 0.95%" };

// The Studio Display with a project open in Chrome: its name and logo in the active tab, its URL in the address bar and
// its screenshots in the page. Text and icon sizes are in cqi (% of the screen's width) to match the image's own UI.
export default function Monitor({ project, sizes, className }: { project: Project; sizes: string; className?: string }) {
  return (
    <Device
      src={studioDisplay}
      screen={{ left: "1.82%", top: "2.37%", width: "96.36%", height: "71.01%" }}
      sizes={sizes}
      className={className}
    >
      <div className="@container absolute inset-0 font-[system-ui] leading-none text-neutral-200">
        <Image src={browser} alt="" fill sizes={sizes} className="object-cover" />
        <span className="absolute top-[7.13%] left-[14.89%] flex -translate-y-1/2 items-center gap-[0.45cqi] text-[0.68cqi]">
          {project.logo && (
            <Image src={project.logo} alt="" width={32} height={32} className="size-[0.78cqi] rounded-[0.15cqi]" />
          )}
          {project.name}
        </span>
        {project.url && (
          <span className="absolute top-[11.28%] left-[20.07%] -translate-y-1/2 text-[0.72cqi]">
            {project.url.replace(/^https?:\/\/|\/$/g, "")}
          </span>
        )}
        {/* Keyed so switching projects starts the new one's screens from the first */}
        <div key={project.name} className="absolute overflow-hidden" style={page}>
          {project.screens ? (
            <Slideshow images={project.screens} sizes={sizes} />
          ) : (
            <span className="flex h-full items-center justify-center text-[1cqi] text-neutral-500">{project.name}</span>
          )}
        </div>
      </div>
    </Device>
  );
}
