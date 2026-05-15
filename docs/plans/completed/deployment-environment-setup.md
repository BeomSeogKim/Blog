# Deployment Environment Setup Plan

Completed: 2026-05-15.

## Goal

Make the Cloudflare Pages deployment environment explicit and reproducible
before the first public launch.

## Outcome

- Added `.node-version` with Node.js `22.16.0` to align local hints, CI, and
  Cloudflare Pages.
- Added `build:public`, which validates `PUBLIC_SITE_URL` before running the
  Astro static build.
- Updated CI to use `.node-version` and the public build command.
- Documented exact Cloudflare Pages settings for branch, root directory, build
  command, output directory, and environment variables.
- Clarified that the actual Cloudflare Pages project needs a GitHub `origin`
  remote before it can be connected.
- Updated the backlog with the remaining external setup steps.

## Checks

- `PUBLIC_SITE_URL=https://example.com pnpm run check:site-url`
- `PUBLIC_SITE_URL=https://example.com pnpm check`
- `PUBLIC_SITE_URL=https://example.com pnpm run build:public`

## Notes

- This remains a static Pages deployment with no Cloudflare adapter, Functions,
  Workers, KV, D1, R2, or paid services.
- The final `PUBLIC_SITE_URL` can start as the generated `*.pages.dev` URL and
  later change to a custom domain.
