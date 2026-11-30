# Workloom Labs website

Marketing site for Workloom Labs: AI agents, n8n automations and AI-built websites for small businesses. Two founders, Eshan-kumar-jain and Apoorva (ak2106-47), work async about 10 hours apart.

## Before every task

1. **Read [docs/PLAN.md](docs/PLAN.md) in full.** It is the source of truth for scope, copy, pages, phases and stack. If this file and the plan disagree, the plan wins.
2. Find the task in section 9 (Phases). Stay inside the current phase unless asked otherwise.
3. When a task is finished, **tick its checkbox in docs/PLAN.md** (`- [ ]` → `- [x]`) in the same pull request. Do the same for launch-checklist items in section 10.

@AGENTS.md

## Hard rules

- Show only real work. Never invent clients, testimonials, logos, ratings or results. If copy is missing, leave a clearly marked placeholder instead of making something up.
- Never commit secrets. Keys go in `.env.local` (gitignored). Every new variable is added to `.env.example` with an empty value.
- Every page works at 375 px wide.
- Lighthouse performance 90+ on the homepage.
- Every page ends with the "Book a free 20-minute call" button. The root layout renders it through `components/book-call-cta.tsx`; don't remove it.
- Tool names (Claude, OpenAI, n8n, LangChain, Python, Databricks) are plain text, never logos.
- No placeholder text, made-up clients or fake testimonials at launch.

## File ownership

| Area | Paths | Owner |
| --- | --- | --- |
| Home, About, Contact, Privacy, Terms | `app/page.tsx`, `app/about`, `app/contact`, `app/privacy`, `app/terms` | Apoorva |
| Header, footer, shared UI, colours, fonts | `components/`, `app/layout.tsx`, `app/globals.css` | Apoorva |
| Services and Work pages | `app/services`, `app/work` | Eshan |
| Chatbot, form handling, API routes | `app/api/`, `lib/` | Eshan |
| Project write-ups | `content/projects/` | Each founder adds their own |

Ask which founder you are working for if it isn't clear. Changes to the other founder's files are allowed only when the task needs them. Call them out in the pull request so that founder reviews them.

## Workflow

- One task per branch: `feat/<what>`. One page or feature per pull request; keep PRs small.
- Never push to `main`. A ruleset enforces this; everything goes through a reviewed PR.
- Before opening a PR, run `npm run lint` and `npm run build`. Both must pass.
- End each session with a PR whose description is a handoff note: **what changed, what to test, what's next**. The other founder reviews at the start of their day.
- Use the Claude Code skills listed for the current phase in section 11 of the plan.

## Stack and conventions

- Next.js 16 App Router, TypeScript strict (plus `noUncheckedIndexedAccess`), Tailwind CSS v4, shadcn/ui (`base-nova` style on Base UI, neutral base colour).
- `cacheComponents` is on: data is dynamic by default. Read the bundled docs in `node_modules/next/dist/docs/` before using caching, `params`, `Date`/`Math.random()` in render, or `generateStaticParams`; with Cache Components, `generateStaticParams` must return at least one param.
- `typedRoutes` is on: internal `href`s are type-checked. Shared nav and the booking link live in `lib/site.ts`.
- Add shadcn components with `npx shadcn@latest add <name>`. They land in `components/ui/`. Class merging uses the `cn` package via `@/lib/utils`.
- Theme tokens are CSS variables in `app/globals.css`. The look is dark, magical and 3D (plan section 5): change the tokens rather than hard-coding colours, and reuse the effect classes there (`text-magic`, `glass`, `reveal`, `rise`, `btn-glow`, `tilt-card`). Follow the motion rules in section 5 so effects never cost the Lighthouse 90+ score.
- Project write-ups: one markdown file per project in `content/projects/`, copied from `_template.md`. `lib/projects.ts` validates the frontmatter with zod and throws on bad files, so the build fails instead of the page breaking. Files starting with `_` and `draft: true` entries are skipped.

## Commands

```bash
npm install        # first time
npm run dev        # http://localhost:3000
npm run lint
npm run build
```
