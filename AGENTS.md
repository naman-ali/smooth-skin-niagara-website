<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project rules

## SEO & content work

Before creating or optimizing blog posts, service/treatment pages, internal
links, or any local SEO content, consult the vendored skills in
`.agents/skills/`:

- `local-content-briefs` — content briefs for local SEO pages and posts
- `seo-content` — E-E-A-T, readability, thin-content and draft cleanup checks
- `seo-geo` — AI Overviews / answer-engine (GEO/AEO) optimization and AI
  crawler checks

Provenance and usage notes: `.agents/skills/SEO-SKILLS-PROVENANCE.md`.

All schema/metadata work must go through the centralized generators in
`src/lib/seo.ts` — never hardcode business data or JSON-LD in pages. Full
conventions, checklists and validation steps: `SEO-GUIDE.md`.
