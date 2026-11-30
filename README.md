# workloom-website

Official website of Workloom Labs. The project plan lives in [docs/PLAN.md](docs/PLAN.md); working rules for contributors and Claude Code sessions are in [CLAUDE.md](CLAUDE.md).

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local   # fill in values as features need them
npm run dev                  # http://localhost:3000
```

Before opening a pull request:

```bash
npm run lint
npm run build
```
