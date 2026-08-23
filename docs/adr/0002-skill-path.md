# 0002. The skill lives at skills/lucid-prose/SKILL.md

Status: accepted, 22 August 2026.

## Context

A `SKILL.md` at the repository root serves the bare-skill install, where a user
copies the folder to `~/.claude/skills/lucid-prose/`. The plugin loader reads a
different path, so a root file reaches no harness through a plugin install.

## Decision

The skill lives at `skills/lucid-prose/SKILL.md`. This is the path the Agent
Skills standard defines, the path Claude Code loads, and the path `npx skills
add` copies.

## Consequences

A plugin install registers the skill. The bare-skill install path points one
level deeper, and the README says so.
