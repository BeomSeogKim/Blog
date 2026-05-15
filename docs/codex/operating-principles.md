# Codex Operating Principles

Codex should optimize for durable repo context over one-off chat context.

## Principles

- Read the repo before making decisions.
- Prefer documented product, design, and engineering constraints over guesses.
- Keep `AGENTS.md` short and move detail into `docs/`.
- Update docs when decisions change.
- Keep early architecture static-first and free-hosting compatible.
- Avoid adding runtime infrastructure without explicit approval.
- Make plans concrete enough that another Codex session can continue them.

## Human And Agent Roles

The human decides product direction, tradeoffs, and taste. Codex turns those
decisions into repo artifacts, implementation plans, code, checks, and reviews.

When Codex lacks enough context, it should first search the repo. Ask the human
only when the missing detail is a preference or product decision that the repo
cannot answer.
