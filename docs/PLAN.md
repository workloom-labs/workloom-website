# Workloom Website — Project Plan

This is the source of truth for building the Workloom Labs website. Read it before starting any task, and keep work inside the current phase unless asked otherwise.

## 1. The company

- **Name:** Workloom Labs (GitHub org: `workloom-labs`, repo: `workloom-website`)
- **What we sell:** AI agents, automations (n8n) and AI-built websites for small businesses
- **Founders:** Eshan-kumar-jain and Apoorva (ak2106-47). About 10 hours apart, so work is async.
- **Site goal:** within 5 seconds a visitor knows who we help, what result we deliver and how to book a call. It should feel like a small senior studio, not a generic Fiverr agency.
- **Domain:** not bought yet. Launch on a free hosting address first; switch in Phase 5.
- **Open decision:** the first niche (fintech or CA/accounting firms are the leading options). Until decided, write copy for "small businesses".

## 2. Hard rules

- Show only real work. Never invent clients, testimonials, logos, ratings or results.
- Never commit secrets. API keys live in `.env.local`; keep `.env.example` up to date with empty values.
- Every page works at 375 px wide (most first visits come from LinkedIn or WhatsApp on phones).
- Lighthouse performance 90+ on the homepage.
- Every animation respects `prefers-reduced-motion`.
- Every page ends with a "Book a free 20-minute call" button.
- Tool names (Claude, OpenAI, n8n, LangChain, Python, Databricks) appear as text, not as logos we don't have rights to.
- Small pull requests on `feat/*` branches. No direct pushes to `main` (a ruleset enforces this).

## 3. Offers (starting prices, to test)

| Offer | What the client gets | Delivery | US/EU | India |
| --- | --- | --- | --- | --- |
| AI Website Sprint | Fast, mobile-first marketing site or landing page, built with AI-assisted coding | 5 days | $499 | ₹25,000 |
| AI Assistant Build | Chatbot that answers from the client's own documents, on their site or WhatsApp | 2 weeks | $1,500 | ₹75,000 |
| Automation Audit + Build | Review of manual work, then n8n workflows linking email, CRM and sheets | Audit 2 days, build 1–2 weeks | $299 audit, builds from $800 | ₹15,000 audit, builds from ₹40,000 |
| Care Plan (monthly) | Hosting, fixes, small changes, keeping agents and automations running | Ongoing | $200–500/month | ₹8,000–20,000/month |

**Headline idea:** "We build AI agents, automations and websites for small businesses — live in days, not months."

## 4. Pages

| Page | Purpose | Must include |
| --- | --- | --- |
| Home | Turn a visitor into a booked call | Hero, the three offers, how we work, demos, FAQ, call button |
| Services | One section per offer | What's included, timeline, starting price, an example, call button |
| Work | Prove we can build | Project write-ups: problem, what we built, stack, live link or video |
| About | Show real people | Founders' photos, short bios, why we started |
| Contact | Make booking easy | Cal.com booking, short form, email, WhatsApp, reply-time promise |
| Privacy, Terms | Basic trust | Simple privacy policy and terms, linked in the footer |

**Homepage, top to bottom:**
1. Hero: headline, one line on who it's for, "Book a call" and "See our work" buttons
2. The problem: 3 short pains (repetitive manual work, slow lead replies, outdated site)
3. Three offer cards with timelines and "from" prices
4. How we work in 4 steps: free call, fixed quote, build in days, launch and support
5. Live demos: embedded site chatbot + project cards
6. Tools we use (as text)
7. FAQ: price, timeline, who owns the code, what happens after launch
8. Final call-to-action band with the booking button

**Projects for the Work page** (one markdown file each in `content/projects/<slug>.md`, shown at `/work/<slug>`):

| Project | Slug | Owner | Notes |
| --- | --- | --- | --- |
| Commit It | `commit-it` | Eshan | Published Chrome extension (Chrome Web Store) |
| Medical RAG chatbot | `medical-rag-chatbot` | Eshan | LangChain, vector DB, Flask |
| Job-match agent | `job-match-agent` | Eshan | CV upload, top matches, Excel export; Automation example |
| Financial anomaly detection on journal entries | `financial-anomaly-detection` | Eshan | SQL, Python, Power BI, Streamlit |
| Portfolio website | `portfolio-website` | Eshan | AI Website Sprint example |
| WealthIQ | `wealthiq` | Eshan | AI Assistant + website example |
| Apoorva's portfolio website | `apoorva-portfolio-website` | Apoorva | AI Website Sprint example |
| Thread Forge | `thread-forge` | Apoorva | Automation example |
| Crunch | `crunch` | Apoorva | |
| MediSage | `medisage` | Apoorva | |
| Civic Pulse | `civic-pulse` | Apoorva | |

Each write-up: the problem, what we built, the stack, a live link or 30–60 second video.

## 5. Design direction

**Direction: dark, magical, 3D.** Decided in Phase 1 (Eshan proposed; Apoorva to confirm in review). The site should feel like the AI work we sell: alive, a bit of magic, still easy to read.
- Colours: deep midnight background, near-white text, one violet accent for buttons and links. Three glow colours (violet, cyan, pink) are used only for light effects: aurora background, the 3D orb, gradient headline words. All tokens live in `app/globals.css`.
- 3D and motion:
  - Homepage hero: an interactive 3D orb (hand-written WebGL shader in `components/hero-orb.tsx`) that follows the pointer
  - Offer cards tilt in 3D towards the pointer and glow under it
  - Slow aurora drifting behind every page; sections fade up on scroll; shimmering gradient on key words
  - Tools spin round on a 3D ring (plain text, never logos)
- Motion rules (keep the magic from hurting speed or readability):
  - No 3D libraries (three.js etc.) unless the homepage stays at Lighthouse 90+ with them
  - 3D starts only after the page has painted, pauses off screen and in background tabs, and drops resolution on phones
  - `prefers-reduced-motion` turns every animation off; WebGL failure falls back to a CSS orb
  - Never animate the main headline's opacity (it is the LCP element)
- Type: one sans-serif family (Geist); large headings (48–60 px desktop), 16–18 px body
- Visuals: screenshots and short recordings of our own builds, simple workflow diagrams, real founder photos, on frosted-glass cards
- Studio sites to learn from (don't copy): DEV.co, Groovy Web, n8n Lab, Ryan & Matt Data Science

## 6. Tech stack

| Need | Tool |
| --- | --- |
| Framework | Next.js (App Router, TypeScript strict) + Tailwind CSS + shadcn/ui |
| 3D and motion | Hand-written WebGL shader for the hero; CSS for tilt, aurora, scroll reveal and marquee (no animation libraries) |
| Hosting | Vercel (check the free Hobby plan allows a business site before launch; Netlify or Cloudflare Pages are free alternatives) |
| Booking | Cal.com embed |
| Lead routing | Contact form → API route → n8n webhook → email + Google Sheet |
| Site chatbot | Our own RAG assistant, answering only from Services, Work and FAQ content |
| Analytics | Google Analytics 4 or Plausible |
| Email (until domain) | The shared Fellowship email |

## 7. File ownership

| Area | Folders | Owner |
| --- | --- | --- |
| Home, About, Contact, Privacy, Terms | `app/page.tsx`, `app/about`, `app/contact`, `app/privacy`, `app/terms` | Apoorva |
| Header, footer, shared UI, colours, fonts | `components/`, `app/layout.tsx`, `app/globals.css` | Apoorva |
| Services and Work pages | `app/services`, `app/work` | Eshan-kumar-jain |
| Chatbot, form handling, API routes | `app/api/`, `lib/` | Eshan-kumar-jain |
| Project write-ups | `content/projects/` | Each adds their own |

Changes to the other founder's files go through them in the pull request.

## 8. Workflow

- Branch per task: `feat/<what>`, one page or feature per pull request
- End each session with a pull request and a handoff note: what changed, what to test, what's next
- The other founder reviews at the start of their day (10-hour time difference)
- Every pull request gets a preview link once hosting is connected

## 9. Phases

### Phase 0 — Setup (Day 1)
- [x] GitHub org `workloom-labs` created; both founders invited as Owners
- [x] Repo `workloom-website` created; `main` protected with a ruleset
- [x] Scaffold Next.js, Tailwind and shadcn/ui; placeholder pages; shared header and footer; `CLAUDE.md` (Eshan)
- [ ] Connect the repo to hosting and check pull requests get preview links (Apoorva)
- [x] Set colours and fonts in the theme; empty header and footer (Apoorva)

Done when: each founder has merged one small PR the other approved, and the preview link loads.

### Phase 1 — Content and design (Days 2–3)
- [x] Design direction: dark, magical, 3D theme; 3D hero orb, tilt cards, aurora, scroll reveal (Eshan; Apoorva confirms in review)
- [x] Services copy and FAQ (Eshan)
- [ ] Write-ups for Eshan's four projects + 30–60 s demo videos (Eshan)
- [ ] Wireframes for Home and Work; homepage copy; Apoorva's project write-ups; both founders' bios and photos (Apoorva)
- [ ] Review each other's copy (both)

Done when: all copy is merged as text files and the wireframes are agreed.

### Phase 2 — Core pages (Days 4–5)
- [ ] Home and About pages; mobile check of every page at 375 px (Apoorva)
- [ ] Services page with a "Book a call" button per offer; Work page with cards built from `content/projects/` and a detail page per project; demo videos (Eshan)

Done when: every page is merged, works on a phone, and has no placeholder text.

### Phase 3 — Integrations and AI (Day 6)
- [ ] Site chatbot (RAG over Services, Work, FAQ; says so when it can't answer) (Eshan)
- [ ] Contact-form API route → n8n webhook → email + Google Sheet (Eshan)
- [ ] Contact page with form, Cal.com embed and reply-time promise; Privacy and Terms; page titles, meta descriptions and link-preview images; analytics (Apoorva)

Done when: a test form entry reaches email and the sheet, a test booking lands in the calendar, and the chatbot answers price and timeline questions correctly.

### Phase 4 — Test and launch (Day 7)
- [ ] Cross-test each other's pages on phone and laptop (both)
- [ ] Run the launch checklist below (both)
- [ ] Merge to `main`, go live, post on LinkedIn and WhatsApp (both)

### Phase 5 — After launch (Weeks 2–4)
- [ ] Buy the domain (workloom.ai or .com), point it at the host, HTTPS on www and non-www
- [ ] Business email on the domain; replace the Fellowship email across the site
- [ ] Review chatbot conversations weekly; turn finished pilots into case studies on the Work page

## 10. Launch checklist

- [ ] Every button and link works, including "Book a call"
- [ ] A test form entry arrives in email and the Google Sheet
- [ ] A test booking appears in the calendar
- [ ] The chatbot answers price, timeline and services questions correctly and doesn't make up facts
- [ ] Every page looks right on a phone and a laptop
- [ ] Lighthouse performance 90+
- [ ] Analytics records a visit
- [ ] No placeholder text, made-up clients or fake testimonials
- [ ] Privacy policy and terms linked in the footer

## 11. Skills to use per phase (Claude Code)

| Phase | Skills |
| --- | --- |
| 0 Scaffold | `nextjs-app-router-patterns`, `tailwind-design-system`, `typescript-pro` |
| 1 Design | `ui-ux-pro-max`, `frontend-design`, `ui-ux-designer` |
| 2 Pages | `frontend-developer` |
| 3 Forms, chatbot, SEO | `frontend-security-coder`, `seo-meta-optimizer`, `seo-structure-architect` |
| 4 Launch check | `ui-visual-validator`, `accessibility-compliance-accessibility-audit`, `wcag-audit-patterns` |
