# Harness Guidelines

This repository should be shaped as a harness for Codex: a working environment
where goals, constraints, feedback loops, and recovery paths are visible inside
the repo.

These guidelines are adapted for a small personal blog. Do not import heavy
platform practices before the project needs them.

## Harness Goals

- Make the repo self-explaining for future Codex sessions.
- Keep human intent in versioned files, not only in chat history.
- Give Codex stable entrypoints for product, design, engineering, and plans.
- Preserve free-hosting and static-first constraints by default.
- Add automation only when it prevents repeated mistakes.

## Core Model

Use this sequence for work:

```txt
Intent -> Plan -> Branch -> Implement -> Verify -> Record -> Commit -> Clean Up
```

- Intent: capture the product or engineering goal in the relevant doc.
- Plan: write concrete work plans under `docs/plans/active/` for non-trivial
  changes.
- Branch: work on a focused branch for feature or implementation sessions.
- Implement: keep changes scoped to the plan and documented constraints.
- Verify: run available checks and visually inspect UI work when possible.
- Record: update product, design, engineering, or Codex docs when decisions
  change.
- Commit: end the completed session with a focused commit unless told otherwise.
- Clean Up: move completed plans and capture follow-up work in the backlog.

## Agent-Readable Boundaries

Prefer explicit boundaries over implicit taste:

- `AGENTS.md` maps the repo.
- `ARCHITECTURE.md` maps the system shape.
- `docs/product/` explains why the site exists.
- `docs/design/` explains how the site should feel and read.
- `docs/engineering/` explains stack, deployment, SEO, and quality constraints.
- `docs/codex/` explains how Codex should work here.
- `docs/plans/` records active, completed, and future work.

When a repeated instruction appears in chat, promote it into the right doc.

## Feedback Loops

Start with lightweight verification:

- File structure checks.
- Build checks once a stack exists.
- Content metadata checks once a content schema exists.
- Link checks once internal links grow.
- Visual smoke checks once UI pages exist.

Do not add strict custom linting until the codebase has repeated drift that a
simple documented rule cannot prevent.

## Decision Promotion

Promote decisions into durable docs when they affect:

- Blog positioning or audience.
- UI style or Korean writing tone.
- Frontend stack or deployment target.
- SEO requirements.
- Content model.
- Review or maintenance workflow.

Small one-off implementation notes can remain in an active plan until the plan
is completed.

## Entropy Control

Use regular cleanup instead of large rewrites:

- Keep active plans current.
- Move completed plans promptly.
- Prune stale backlog items.
- Merge duplicated docs.
- Turn repeated review feedback into a guideline.
- Add automation only after the same issue repeats.

## Current Bootstrap Policy

For now, the harness is documentation-first:

- No app framework is scaffolded.
- No custom linter is required.
- No CI is required yet.
- No backend or database is introduced.
- The next major decision is the frontend stack.
