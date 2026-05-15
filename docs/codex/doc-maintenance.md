# Documentation Maintenance

Repo documentation is part of the operating system for Codex.

## Maintenance Rules

- Keep docs short and specific.
- Prefer one responsibility per file.
- Do not duplicate long explanations across files.
- Link to the source of truth instead of copying it.
- Update docs in the same change that invalidates them.
- Archive completed plans instead of deleting context.

## Drift Signals

Update docs when:

- The stack is selected or changed.
- Deployment target changes.
- Hosting-cost assumptions change.
- Product positioning changes.
- Design principles change.
- A repeated review comment should become a rule.

## Future Checks

After a framework is selected, consider adding automated checks for:

- Broken internal links.
- Required frontmatter metadata.
- Stale active plans.
- Missing documentation updates for architectural changes.
