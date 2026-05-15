# Stack Decision Record

Status: accepted.

Decision date: 2026-05-15.

The first implementation stack is Astro with Markdown/MDX content, TypeScript,
and static output deployed to Cloudflare Pages.

## Decision

- Framework: Astro.
- Content: repository-local Markdown or MDX files managed through Astro content
  collections.
- Language: TypeScript for application code and content schemas.
- Package manager: pnpm.
- Styling: plain CSS with CSS variables and small reusable primitives before any
  larger styling framework is introduced.
- Interactivity: Astro islands only when needed; React may be added later for a
  specific interactive component, not as the default rendering model.
- Hosting: Cloudflare Pages static build. GitHub Pages remains the fallback.

## Why This Fits

- The product is a reading-first developer blog and portfolio archive, not a
  React-heavy web application.
- Astro is designed for content-focused sites and can emit static pages with no
  default client-side JavaScript.
- Content collections give the repo a typed content boundary for titles,
  descriptions, dates, tags, draft state, canonical URLs, and Open Graph images.
- Astro has first-party or official-adjacent support for MDX, RSS generation,
  and sitemap generation, which maps directly to the SEO requirements.
- Cloudflare Pages supports Astro projects and keeps the first hosting target
  inside the zero-cost static deployment model.
- The resulting file structure should remain easy for Codex to inspect: content,
  layouts, components, styles, and generated SEO endpoints stay separate.

## Initial App Shape

```txt
src/
  content.config.ts
  content/
    posts/
    projects/
  pages/
    index.astro
    blog/
    projects/
    about.astro
    rss.xml.ts
  layouts/
  components/
  styles/
public/
```

The exact schema belongs in the scaffold plan, but the first content model
should support:

- `title`
- `description`
- `publishedDate`
- `updatedDate`
- `tags`
- `draft`
- `slug`
- `canonicalUrl`
- `ogImage`

Reading time should be derived during build instead of manually maintained in
frontmatter unless implementation proves that too costly.

## SEO And Generated Artifacts

- Page metadata should be generated from typed content data.
- Sitemap generation should use Astro sitemap support.
- RSS should use the Astro RSS package and content collections.
- Open Graph images may start as static defaults, then move to generated images
  only if the manual process becomes a bottleneck.
- Draft content must not appear in production lists, sitemap, or RSS.

## Rejected Alternatives

- Next.js plus MDX: kept as a future option if the site becomes a React-heavy
  portfolio application. For the first version it adds more application surface
  than the reading-first blog needs.
- CMS-backed content: rejected for V1 because repository-local content is easier
  to review, version, and keep free.
- Backend or database: rejected for V1 because comments, analytics, auth, and
  admin workflows are non-goals.
- Heavy styling framework by default: deferred until the visual system needs it.
  The first version should prove the typography, spacing, and content model with
  minimal dependencies.

## Revisit Triggers

Reconsider this decision if:

- The site needs authenticated workflows, runtime personalization, or server
  APIs.
- Portfolio pages become interactive enough to justify React as the default
  component model.
- Content publishing moves out of Git and into a CMS.
- Free static hosting can no longer satisfy deployment or SEO requirements.

## References

- [Astro content collections](https://docs.astro.build/it/guides/content-collections/)
- [Astro RSS recipe](https://docs.astro.build/en/recipes/rss/)
- [Cloudflare Pages Astro guide](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)
- [Next.js static export guide](https://en.nextjs.im/docs/app/guides/static-exports/)
- [Next.js MDX guide](https://en.nextjs.im/docs/app/guides/mdx/)
