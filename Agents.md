# Agents.md - Lightweight Runtime Rules

Canonical rules live in `.github/copilot-instructions.md`.
Keep this file short to reduce prompt bloat.

## Agent Priorities

1. Complete user task with minimal tokens.
2. Preserve strict post format rules.
3. Validate changes before handoff.

## Token-Efficient Behavior

- Use short progress updates.
- Avoid repeating plans and context.
- Read only necessary files.
- Prefer parallel read-only checks when possible.
- Keep final output compact: file list + validation status.

## Hugo Post Execution

- Write posts in `content/posts/` with slug filenames.
- Enforce front matter and `### Quick Report` format.
- Insert `<!-- more -->` on its own line immediately after the first paragraph.
- Keep post body to 2-3 paragraphs total.
- Keep full coverage with no filler or repeated lines.
- Ensure each paragraph adds new value: event, context, implication.
- Use `[TPU][def]` for TechPowerUp sources.
- AI credit line is required for AI-assisted posts; identify the actual agent/provider and model, then place one line before Sources.

## Validation

- Run: `npm run validate-posts`.
- Run `npm run build` before handoff for Hugo or front matter changes.
- YAML front matter must be valid YAML: never write backslash-apostrophe inside double-quoted title or description values; use an unescaped apostrophe or YAML-safe single-quoted/block syntax.
- Confirm Hugo parses every post successfully.
- If validation fails, fix and re-run before concluding.
