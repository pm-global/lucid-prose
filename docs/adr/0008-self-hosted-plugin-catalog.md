# 0008. The plugin catalog ships in this repository

Status: accepted, 22 August 2026.

## Context

Claude Code installs a plugin from a catalog, which is a
`.claude-plugin/marketplace.json` file in a public git repository. The catalog
can list other people's plugins, as `anthropics/claude-plugins-official` does,
or it can list only the plugin beside it. Caveman, pstack, and obsidian-skills
each take the second shape.

## Decision

Keep the catalog in this repository, listing this plugin alone, hosted publicly
on GitHub. A user runs `/plugin marketplace add pm-global/lucid-prose`, then
`/plugin install lucid-prose`.

## Consequences

One repository holds the plugin and its catalog entry, so a release updates both
at once. Submission to `anthropics/claude-plugins-official` stays open as a
later step, and it needs no change to this layout. The manifests need author and
homepage fields, which issue #12 adds.
