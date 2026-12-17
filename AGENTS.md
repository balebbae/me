# Repository Guidelines

## Project Structure

This Next.js portfolio uses the App Router. Edit `app/page.tsx` for homepage
projects and `app/layout.tsx` for the shared layout. Add routes under
`app/<route>/page.tsx` and reusable UI in `app/components/`.

Register gallery photos in `assets/photos/index.ts` and project screenshots
in `assets/build/index.ts`. Use `public/` for files served directly by URL.

## Development Commands

- `npm ci` installs dependencies from `package-lock.json`.
- `npm run dev` starts the site at `http://localhost:3000`.
- `npm run lint` runs ESLint with Next.js Core Web Vitals and TypeScript rules.
- `npm run build` creates the production build.
- `npm start` serves that build locally.

## Coding Style

Use strict TypeScript, two-space indentation, double quotes, and semicolons.
Use PascalCase for components and filenames (`PhotoViewer.tsx`) and camelCase
for functions and variables. Keep pages as Server Components and isolate
browser interactions in `"use client"` components.
Use Tailwind utilities for layout and `app/globals.css` for shared styles.

## Testing

The project owner handles all testing. Agents must never run this project
locally for testing. Do not start a server, run builds, lint, type checks,
or test suites, or launch browser checks. Use source review and Git checks
only. Leave all runtime and visual verification to the owner.

## Commits and Pull Requests

Use Conventional Commits. Write one concise line, such as
`fix(photos): restore focus after closing the viewer`. Omit bodies and trailers.
Never add `Co-authored-by` or other co-author credit for Codex or anyone else.
Before pushing, check each outgoing commit's full message against these rules.

In pull requests, explain the change, link related issues, and list any
Git checks performed. Use owner-provided screenshots for visual changes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
