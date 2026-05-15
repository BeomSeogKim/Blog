# Advanced Reading Polish Plan

Completed: 2026-05-15.

## Goal

Refine the blog from a visually polished shell into a quiet editorial reading
experience for longer technical posts.

## Outcome

- Added an article table of contents for content with at least two `h2` or `h3`
  headings.
- Added a thin reading progress indicator with CSS scroll animation and a small
  inline JavaScript fallback.
- Refined article width, heading rhythm, body spacing, blockquote styling, and
  quieter metadata treatment.
- Removed the page-wide grid background from article reading surfaces.
- Added heading structure to sample post and project content.
- Recorded long-form reading rules in the UI principles doc.

## Checks

- `pnpm check`
- `pnpm build`
- Browser desktop route checks for `/`, `/blog/`, `/blog/first-architecture-note/`,
  `/projects/`, and `/about/`.
- Browser mobile route checks for `/`, `/blog/first-architecture-note/`, and
  `/projects/`.
- Confirmed desktop article TOC renders with three links.
- Confirmed mobile article hides the TOC and has zero horizontal overflow.
- Confirmed reading progress updates when the browser is visible and scrolled.

## Notes

- Screenshot capture timed out in the in-app browser, so validation used DOM,
  layout, scroll, and computed style checks.
- Related posts, search, and series navigation remain later work.
