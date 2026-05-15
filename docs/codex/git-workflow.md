# Git Workflow

Every completed Codex work session should leave a clear commit. This keeps the
repo recoverable and makes each session auditable.

## Branch Model

Use `main` as the stable branch. Do not do feature implementation directly on
`main` once app work begins.

Use short-lived branches:

```txt
docs/<topic>
feat/<topic>
fix/<topic>
chore/<topic>
```

Examples:

```txt
docs/codex-harness
feat/initial-blog-shell
fix/article-seo-metadata
chore/deployment-config
```

## When To Branch

- Stay on the current branch for tiny documentation updates if the branch is
  already appropriate.
- Create a new branch for app implementation, stack decisions, deployment
  setup, or multi-file changes.
- Keep one branch focused on one coherent outcome.
- Avoid long-running branches for the blog; small commits are cheaper to review.

## Commit Rules

- Commit at the end of every completed Codex session unless the user explicitly
  asks not to commit.
- Commit only related files.
- Do not include generated build output unless it is intentionally versioned.
- Do not commit secrets, credentials, local env files, or machine-specific files.
- If checks cannot run, still commit the completed work and mention the gap in
  the final response.

## Commit Message Format

Use concise Conventional Commit-style messages:

```txt
docs: add codex harness architecture
feat: scaffold static blog shell
fix: correct article metadata generation
chore: configure cloudflare pages build
```

Prefer these types:

- `docs`: documentation and repo knowledge.
- `feat`: user-facing feature.
- `fix`: bug fix.
- `chore`: tooling, configuration, or maintenance.
- `refactor`: behavior-preserving code structure change.
- `test`: tests or verification harness.

## Session Close Checklist

Before final response:

- Run `git status --short`.
- Review the diff for unrelated changes.
- Stage only files in scope.
- Commit with a clear message.
- Report the commit hash and any verification gaps.

## Exceptions

Do not commit when:

- The user explicitly asks not to commit.
- The work is exploratory and intentionally incomplete.
- The working tree contains unrelated changes that cannot be separated safely.
- A destructive or history-rewriting operation would be required.

If an exception applies, explain it in the final response and leave the working
tree untouched except for the requested files.
