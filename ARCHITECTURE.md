# Architecture

This repository will host a personal developer blog and portfolio-oriented
technical archive. The selected first implementation stack is Astro with
Markdown/MDX content, TypeScript, and static output.

See `docs/engineering/stack-decision-record.md` for the decision rationale and
revisit triggers.

## System Shape

The intended system is:

```txt
GitHub repository
  -> Astro + Markdown/MDX source
  -> build output
  -> Cloudflare Pages static hosting
  -> public developer blog
```

The preferred deployment model is Git-backed publishing with no always-on
application server. Content should be versioned in the repository unless a later
decision introduces a CMS.

## Application Boundaries

The first app should keep these boundaries clear:

```txt
content files -> content schema -> route data -> layouts -> components -> styles
```

- Content files hold posts and project notes in Markdown or MDX.
- Content schemas validate metadata at build time.
- Route data filters drafts, sorts posts, derives reading time, and prepares SEO
  metadata.
- Layouts own repeated document structure for home, indexes, articles, and
  project pages.
- Components are presentational by default and receive explicit props.
- Styles start as global tokens plus scoped component styles.

Avoid hidden runtime fetching for content. If a page needs data, it should be
obvious from the route file or a small shared content helper.

## Responsibility Boundaries

- Product docs define why the blog exists, who it serves, and which content
  belongs here.
- Design docs define the visual tone, reading experience, Korean copy style,
  and reference inspiration.
- Engineering docs define stack choices, deployment constraints, SEO, and
  quality gates.
- Codex docs define how agents should plan, implement, review, and maintain
  repo knowledge.
- Plans capture concrete work so future Codex sessions can resume without
  depending on chat history.

## Initial App Layering

Keep the implementation easy for Codex to read:

```txt
src/content -> src/content.config.ts -> src/lib content helpers -> src/pages -> src/layouts -> src/components -> src/styles
```

Expected boundaries:

- Content source: repository-local Markdown/MDX.
- Content model: typed metadata for title, description, published date, updated
  date, tags, draft state, slug, canonical URL, and Open Graph image.
- Rendering: static generation by default, with no server adapter unless a
  future decision requires server-side behavior.
- UI: reusable components with clear props and no hidden data fetching.
- Styling: a small design system before broad page work.
- Generated artifacts: sitemap, RSS, robots file, canonical metadata, Open Graph
  metadata, and Twitter card metadata.
- Integrations: only static-safe or free-tier services unless approved.

## Expected Routes

- `/`: recent writing, featured post, and concise author signal.
- `/blog/`: all public posts, with simple tag grouping or filtering after the
  base index works.
- `/blog/[slug]/`: article detail page.
- `/projects/`: selected work and technical notes.
- `/projects/[slug]/`: optional project detail pages if the project content
  model needs more depth.
- `/about/`: concise profile, interests, and external links.
- `/rss.xml`: generated RSS feed.
- `/sitemap-index.xml` or `/sitemap.xml`: generated sitemap.

## Content Rules

- User-facing content is Korean by default.
- URL slugs are stable English strings.
- Drafts remain in the repository but are excluded from production indexes,
  sitemap, and RSS.
- Reading time is derived during build.
- Open Graph images can start with a default static image and later become
  per-post assets or generated images.

## Decision Points Deferred

- Exact Astro scaffold command and package manager.
- Final content schema implementation details.
- Whether to add React for individual interactive islands.
- Static search implementation.
- Dark mode.
- Visual regression tooling.

## Non-Goals For The Bootstrap Phase

- No frontend framework scaffold until an implementation plan is opened.
- No backend service.
- No database.
- No authentication.
- No admin dashboard.
- No runtime comments, likes, or view counts.
- No paid hosting or paid SaaS dependency.
