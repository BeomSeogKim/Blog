# AGENTS.md

This repository is being prepared as a personal developer blog and portfolio
site. Treat this file as the map, not the manual. Keep detailed decisions in
`docs/` so future Codex sessions can recover context from the repo itself.

## Start Here

- Product intent: `docs/product/blog-purpose.md`
- Audience and positioning: `docs/product/audience.md`
- Content strategy: `docs/product/content-strategy.md`
- Top-level architecture: `ARCHITECTURE.md`
- UI and interaction principles: `docs/design/ui-principles.md`
- Korean writing style: `docs/design/writing-style.md`
- Reference sites: `docs/design/reference-sites.md`
- Deployment constraints: `docs/engineering/deployment.md`
- SEO requirements: `docs/engineering/seo.md`
- Quality expectations: `docs/engineering/quality.md`
- Harness guidelines: `docs/codex/harness-guidelines.md`
- Git workflow: `docs/codex/git-workflow.md`
- Codex workflow: `docs/codex/task-workflow.md`
- Review checklist: `docs/codex/review-checklist.md`
- Backlog: `docs/plans/backlog.md`

## Working Rules

- Codex-facing docs and settings are written in English.
- User-facing UI copy and blog content are Korean by default.
- Do not choose a frontend framework until the stack decision is recorded in
  `docs/engineering/stack-decision-record.md`.
- Keep hosting cost at zero unless the user explicitly revisits that constraint.
- Prefer static-first architecture. Avoid backend, database, auth, comments,
  likes, view counts, and admin systems until there is a clear product need.
- Before implementation, create or update a plan in `docs/plans/active/`.
- After implementation, move completed plans to `docs/plans/completed/`.
- End every completed Codex work session with a focused git commit unless the
  user explicitly asks not to commit.
- If a decision changes product, design, engineering, or Codex workflow, update
  the matching doc in the same change.

## Current Phase

The repository is in planning/bootstrap mode. The current goal is to build a
Codex-readable operating structure, not the blog application itself.
