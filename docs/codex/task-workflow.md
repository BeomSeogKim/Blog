# Task Workflow

Use this workflow for future implementation work.

## 1. Orient

- Read `AGENTS.md`.
- Read the relevant product, design, engineering, and Codex docs.
- Inspect the current repo state.
- Inspect the current branch and working tree before edits.
- Identify whether the task changes any documented decision.

## 2. Plan

- For non-trivial work, create a plan under `docs/plans/active/`.
- Include goal, scope, implementation approach, checks, and assumptions.
- Keep the plan short enough to maintain.

## 3. Implement

- Keep changes scoped to the plan.
- Follow the selected stack and recorded architecture.
- Avoid unrelated refactors.
- Update docs when product, design, or engineering rules change.

## 4. Verify

- Run the relevant checks for the current stack.
- For UI changes, verify the page visually when possible.
- Confirm the result still satisfies free-hosting and static-first constraints.

## 5. Close

- Move completed plans to `docs/plans/completed/`.
- Update `docs/plans/backlog.md` with follow-up work.
- Review `git status` and include only files related to the task.
- Create a focused commit for the completed session unless the user explicitly
  asks not to commit.
- Summarize changed files, checks run, and any remaining risks.
