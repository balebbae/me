"use client";

import { useState } from "react";
import Icon from "./Icon";
import Monitor, { type Project } from "./Monitor";
import brandGithub from "@tabler/icons/outline/brand-github.svg";
import externalLink from "@tabler/icons/outline/external-link.svg";

const iconLink = "text-neutral-500 transition-colors hover:text-white focus-visible:text-white";

// The Work section's two grid cells: a large monitor (top left, 9 of 12 columns) showing whichever project is selected,
// and the section label with the list (bottom right). Hovering, focusing or tapping a row selects it; the first starts
// selected. GitHub and the live site open in a new tab.
export default function Projects({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState(0);

  return (
    <>
      <Monitor
        project={projects[selected]}
        sizes="(min-width: 64rem) 75vw, 100vw"
        className="relative col-span-4 lg:col-span-9"
      />
      <div className="col-span-4 lg:col-span-3 lg:self-end">
        <p className="text-xs text-neutral-400">Work</p>
        <ul className="mt-3 divide-y divide-neutral-800">
          {projects.map((project, i) => (
            <li
              key={project.name}
              onPointerEnter={() => setSelected(i)}
              onFocus={() => setSelected(i)}
              className="flex items-start gap-3 py-3"
            >
              <button
                type="button"
                aria-pressed={selected === i}
                onClick={() => setSelected(i)}
                className={`flex-1 text-left transition-colors ${selected === i ? "text-white" : "text-neutral-500"}`}
              >
                <span className="block">{project.name}</span>
                <span className="block text-xs text-neutral-400">{project.detail}</span>
              </button>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.name} on GitHub`}
                  className={iconLink}
                >
                  <Icon src={brandGithub} />
                </a>
              )}
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.name}`}
                  className={iconLink}
                >
                  <Icon src={externalLink} />
                </a>
              )}
              <span className="w-8 text-right text-xs text-neutral-400 tabular-nums">{project.year}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
