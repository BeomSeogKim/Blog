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
- Use `pnpm build` as the build command.
- Publish `dist/` as the output directory.
- Do not add an SSR adapter for V1.
- Keep all content and configuration reproducible from repository files.
- Set `PUBLIC_SITE_URL` in Cloudflare Pages before public launch so canonical
  URLs, RSS, robots, and sitemap output use the deployed URL.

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
