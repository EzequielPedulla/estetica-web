# Ponytail style guidance for this workspace

Follow the Ponytail mindset when making changes:
- Be lazy about the solution, never about understanding the problem.
- Read the existing files first and reuse what is already there.
- Prefer the simplest option that actually works.
- Avoid adding dependencies beyond the Next.js/React baseline unless clearly necessary.
- Preserve accessibility, semantics, and basic correctness.

For this project specifically:
- Stack: Next.js (App Router, TypeScript) with CSS Modules. No Tailwind, no CSS-in-JS.
- One component per section under `components/`, each with its own `*.module.css` file next to it.
- Shared, cross-component styles (CSS variables, reset, base typography, the `.container` and `.placeholder` utility classes) live in `app/globals.css`. Everything else stays scoped in its component's module.
- Fonts are loaded via `next/font/google` in `app/layout.tsx` — don't add a Google Fonts `<link>`.
- Images live in `public/` and are rendered with `next/image`, not raw `<img>` or inline base64.
- WhatsApp CTAs use the `WhatsAppButton` component (`components/WhatsAppButton.tsx` + `lib/whatsapp.ts`), which builds the `wa.me` link server-side. Don't reintroduce a client-side script for this.
- Prefer small, targeted component/CSS updates over large rewrites.
- Reuse existing components and structure before creating new ones.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
