# CI Site URL Validation Plan

Completed: 2026-05-15.

## Goal

Add a first CI gate that keeps the static Astro build reproducible and prevents
SEO artifacts from silently using a local development URL.

## Outcome

- Added a GitHub Actions workflow for pushes to `main` and pull requests.
- Added `check:site-url` to validate `PUBLIC_SITE_URL` for public build checks.
- Pinned pnpm through the `packageManager` field for repeatable CI installs.
- Documented CI behavior and the `PUBLIC_SITE_URL` repository variable in
  deployment guidance.
- Removed the completed CI item from the near-term backlog.

## Checks

- `PUBLIC_SITE_URL=https://example.com pnpm run check:site-url`
- `PUBLIC_SITE_URL=https://example.com pnpm check`
- `PUBLIC_SITE_URL=https://example.com pnpm build`
- Confirmed generated `dist/` SEO artifacts use `https://example.com` instead
  of `localhost`.

## Notes

- CI falls back to `https://example.com` until the real production URL is
  decided, so pull request checks can run before first deployment.
- Before public launch, set the real `PUBLIC_SITE_URL` in both Cloudflare Pages
  and GitHub repository variables.
