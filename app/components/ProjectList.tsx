"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "./Icon";
import arrowUpRight from "@tabler/icons/outline/arrow-up-right.svg";

type Project = { name: string; detail: string; year: string; href: string };

// Exactly one preview is open: the first project by default, then whichever row was hovered or focused last.
// `ghost` renders an invisible, inert copy (first preview open) used only to reserve the list's height.
export default function ProjectList({ projects, ghost = false }: { projects: Project[]; ghost?: boolean }) {
  const [open, setOpen] = useState(0);

  return (
    <ul
      aria-hidden={ghost || undefined}
      inert={ghost}
      className={`col-start-1 row-start-1 divide-y divide-neutral-200 dark:divide-neutral-800 ${ghost ? "invisible hidden lg:block" : ""}`}
    >
      {projects.map((project, i) => (
        <li key={project.name}>
          <Link
            href={project.href}
            onPointerEnter={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            className="group/project block"
          >
            <span className="flex items-start justify-between gap-4 py-3">
              <span>
                <span className="block">{project.name}</span>
                <span className="block text-xs text-neutral-500 dark:text-neutral-400">{project.detail}</span>
              </span>
              <span className="flex items-center gap-3 text-xs text-neutral-500 tabular-nums dark:text-neutral-400">
                {project.year}
                <Icon
                  src={arrowUpRight}
                  className="text-neutral-950 transition-transform duration-300 dark:text-white ease-smooth group-hover/project:translate-x-0.5 group-hover/project:-translate-y-0.5"
                />
              </span>
            </span>
            {/* Preview opens and closes by animating its row (0fr to 1fr), pushing the projects below down.
                Desktop only: there is no hover on touch screens. */}
            <span
              className={`hidden transition-[grid-template-rows] duration-500 ease-smooth motion-reduce:transition-none lg:grid ${
                open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <span className="overflow-hidden">
                {/* Placeholder: swap for the project's UI mock or asset */}
                <span
                  className={`mb-4 flex aspect-[2/1] items-end bg-neutral-100 p-3 text-[11px] text-neutral-400 transition-opacity dark:bg-neutral-800 dark:text-neutral-500 duration-500 ease-smooth motion-reduce:transition-none ${
                    open === i ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {project.name}, UI mock
                </span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
