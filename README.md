# docs.kutzen.org

Unified technical documentation hub at `https://docs.kutzen.org` built with [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/), sharing the `kutzen.org` design system, global Pagefind search, and machine-readable `/llms.txt` endpoints.

## Features

- **Unified Documentation Hub:** Consolidates docs for **PHANTOM** (`/phantom/`), **Pharos** (`/pharos/`), and **Synapse** (`/synapse/`) under one global Pagefind search index.
- **Shared Brand System:** Bridges Starlight theme variables to `https://www.kutzen.org/assets/kutzen-brand.css`, with inlined light/dark crest logos and a `kutzen-theme` cookie-synced theme toggle.
- **Agent-Ready Endpoints:** Generates `/llms.txt` (structured route index) and `/llms-full.txt` (concatenated Markdown corpus) at build time.
- **Automated Upstream Sync:** Pulls `docs/` from upstream project repositories via sparse checkout (`scripts/sync-docs.mjs`) on every push to `main`, daily cron (`13:30 UTC`), and `repository_dispatch` (`sync-docs`).

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # Sync upstream docs, typecheck, build, and deploy to Cloudflare Pages
├── public/
│   ├── _headers                   # Security headers, cache rules, and text/plain for /llms*.txt
│   ├── icons/pharos.png           # Project icon
│   ├── favicon.svg
│   ├── logo-dark.svg
│   └── logo-light.svg
├── scripts/
│   ├── sync-docs.mjs              # Sparse-checkout sync from upstream PHANTOM, Pharos, and Synapse repos
│   └── caller-sync-docs.yml       # Reference GitHub Action snippet for upstream repos
├── src/
│   ├── components/
│   │   ├── SiteTitle.astro        # Custom header brand with inlined theme-aware SVG crest
│   │   └── ThemeSelect.astro      # Toggle switch synced with kutzen-theme cookie
│   ├── content/docs/              # Landing hub + project documentation (phantom/, pharos/, synapse/)
│   ├── pages/
│   │   ├── llms.txt.ts            # Build-time route index for AI agents
│   │   └── llms-full.txt.ts       # Build-time concatenated Markdown corpus
│   ├── styles/custom.css          # Starlight <-> kutzen-brand.css variable bridge
│   └── content.config.ts          # Starlight docsLoader() + docsSchema()
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Development

```bash
npm install
npm run dev        # Start local Starlight dev server
npm run check      # astro check && tsc --noEmit
npm run build      # Build static site + Pagefind index to dist/
npm run sync-docs  # Pull upstream docs/ (requires SYNC_UPSTREAM_DOCS=true or --force)
```

## Deployment (Cloudflare Pages)

`.github/workflows/deploy.yml` syncs upstream docs, typechecks, builds, and deploys `dist/` to the `docs-kutzen-org` Cloudflare Pages project.

### GitHub Actions Secrets
- `CLOUDFLARE_API_TOKEN` *(needs **Account → Cloudflare Pages → Edit**)*
- `CLOUDFLARE_ACCOUNT_ID`
