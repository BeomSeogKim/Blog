# Initial Blog Shell Plan

Completed: 2026-05-15.

## Goal

Build the first static Astro blog shell so the repository moves from planning
docs to a runnable personal developer blog.

## Outcome

- Added an Astro 6 static app with MDX, RSS, and sitemap integrations.
- Added typed content collections for posts and projects.
- Added initial home, blog, project, and about routes.
- Added RSS, robots, sitemap output, canonical metadata, Open Graph metadata,
  and a default Open Graph image.
- Added sample Korean post and project content.
- Documented pnpm and Cloudflare Pages build settings.

## Checks

- `pnpm check`
- `pnpm build`
- `PUBLIC_SITE_URL=https://example.com pnpm build`
- In-app browser DOM smoke check for `/`, `/blog/`, `/blog/first-architecture-note/`,
  `/projects/`, `/projects/blog-platform/`, `/about/`, `/rss.xml`, and
  `/robots.txt`.

## Notes

- Browser screenshot capture timed out in the in-app browser, but DOM routing
  and build output were verified.
- Development uses `http://localhost:4321`; deployed canonical URLs come from
  `PUBLIC_SITE_URL`.
