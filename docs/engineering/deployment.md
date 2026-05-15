# Deployment

The default deployment goal is free static hosting.

## Constraints

- No paid hosting unless explicitly approved.
- No always-on backend for the first version.
- No database for the first version.
- Deploy from GitHub when possible.
- Keep the build reproducible from repository files.

## Selected Shape

```txt
GitHub repository
  -> static site build
  -> Cloudflare Pages
  -> custom domain, if desired
```

Cloudflare Pages is the selected first deployment target because it works well
with Git-backed Astro static builds and free custom domain support. GitHub Pages
remains a fallback if Cloudflare Pages becomes inconvenient.

## Build Model

- Build Astro to static output.
- Install dependencies with `pnpm install --frozen-lockfile`.
- Use Node.js `22.16.0`, recorded in `.node-version`.
- Use pnpm, pinned through `packageManager` in `package.json`.
- Use `pnpm run build:public` as the Cloudflare Pages build command.
- Publish `dist/` as the output directory.
- Do not add an SSR adapter for V1.
- Keep all content and configuration reproducible from repository files.
- Set `PUBLIC_SITE_URL` in Cloudflare Pages before public launch so canonical
  URLs, RSS, robots, and sitemap output use the deployed URL.

## Cloudflare Pages Settings

Use these settings when creating the Pages project:

- Project type: Pages connected to Git.
- Git repository: the GitHub repository configured as this repo's `origin`.
- Production branch: `main`.
- Root directory: repository root.
- Build command: `pnpm run build:public`.
- Build output directory: `dist`.
- Environment variables:
  - `PUBLIC_SITE_URL`: the production origin, for example
    `https://tommy-log.pages.dev` or a future custom domain.
  - `NODE_VERSION`: `22.16.0` if the dashboard does not pick up
    `.node-version`.

Set the same `PUBLIC_SITE_URL` value as a GitHub repository variable so CI and
Cloudflare Pages validate against the same public origin.

The repository currently needs a GitHub `origin` remote before the Pages project
can be connected through the Cloudflare dashboard.

## CI Gate

GitHub Actions runs the static quality gate on pushes to `main` and pull
requests:

- `pnpm install --frozen-lockfile`
- `pnpm run check:site-url`
- `pnpm check`
- `pnpm run build:public`

The workflow reads a GitHub repository variable named `PUBLIC_SITE_URL` when it
is available. Until the production URL is decided, CI falls back to
`https://example.com` so generic build checks do not emit localhost SEO
artifacts. Before public launch, set the real `PUBLIC_SITE_URL` in both
Cloudflare Pages and GitHub repository variables.

## Future Cloudflare Features

Cloudflare Pages Functions, Workers, KV, D1, R2, and server-side Astro adapters
are out of scope for V1. Introducing any of them requires a new decision record
because they change the operating model from static hosting toward application
infrastructure.

## Avoid In V1

- Server deployments.
- Docker-based hosting.
- Paid CMS.
- Managed database.
- Runtime comments, likes, view counts, or auth.

These can be revisited only after the static blog is useful.
