# Open questions

State of the work and what is unresolved.

## Critical bug

**The plugin ships a hook and no skill.** `SKILL.md` sits at the folder root.
The plugin reference states that `.claude-plugin/` holds only `plugin.json`, and
that every other directory, skills included, must sit at the plugin root. A
plugin's skills are found at `skills/<name>/SKILL.md`. Caveman matches this,
with its skill at `skills/caveman/SKILL.md`. The current layout is therefore
invisible to the plugin loader, so a plugin install registers the SessionStart
hook and no skill.

The root position serves the other install path, where the folder is copied to
`~/.claude/skills/lucid-prose/` and `SKILL.md` must be at its root. The two
layouts conflict. Nesting the file fixes the plugin and breaks the bare-skill
install. Keeping a copy in both places fixes both and lets the copies drift.

Two further findings from the same check, neither blocking:

- `plugin.json` declares hooks as an inline object, copied from caveman. The
  reference documents the manifest's `hooks` field as a path string such as
  `"./config/hooks.json"`, with `hooks/hooks.json` as the default location.
  Caveman's inline form fires correctly, so the inline object works in practice.
- `marketplace.json` omits `owner`. Caveman includes it. Whether it is required
  is unverified.

Valid as written: the frontmatter passes every documented constraint, with an
11-character name in lowercase and hyphens, no reserved words, and a
349-character description against the 1024 limit. `plugin.json` requires only
`name`, which it has.

## Missing inputs

**Two papers, read at abstract level only.** Both are behind ScienceDirect.

- "Sustained attention plays a critical role in reading comprehension of adults
  with and without ADHD", *Learning and Individual Differences*, 2023,
  ScienceDirect ID `S1041608023000444`. Necessary to confirm the claim that
  sustained attention rather than working memory predicts comprehension. That
  claim currently supports the Layer 1 rule about orienting lines and the
  decision to rank length below sentence order.
- "Metacognitive scaffolding for digital reading and mind-wandering in adults
  with and without ADHD", 2024, ScienceDirect ID `S0959475224001786`. Necessary
  to state which scaffolds closed the comprehension gap. The Layer 1 rule
  currently says "one orienting line before a long stretch", which is inferred
  rather than taken from the study.

**Two papers obtained, not yet read into the skill.**

- "Sources of difficulties in reading comprehension in adults with ADHD",
  ICLS 2022.
- "The Task Matters: A Scoping Review on Reading Comprehension Abilities in
  ADHD", *Journal of Attention Disorders*, 2022, DOI `10.1177/10870547211068047`.

**Two primary sources read through intermediaries.**

- Gopen and Swan 1990, read through Lawrence Crowl's summary. The original is
  necessary to verify the topic and stress position rules as the authors stated
  them.
- Gibson 1998, read through a 2015 study that tests it. The original is
  necessary to state the locality cost precisely rather than by paraphrase.

## Unresolved decisions

**Hook disclosure during install.** Whether Claude Code shows a user the hook
declarations in a plugin manifest at install time is unverified. That answer
determines whether the first-run notice in `hooks/activate.js` is the only
disclosure or a second one.

**Statusline tag.** The plugin shows nothing in the statusline, so a user cannot
tell whether the rules loaded without reading the transcript. Caveman solves this
with `src/hooks/caveman-statusline.sh`, which prints its current mode. The
equivalent here prints `[LUCID]` when the SessionStart hook has run. Necessary to
verify the plugin is active at a glance, and to notice when it silently stops.
Caveman's script is the reference for how a plugin contributes to a statusline
the user already owns rather than replacing it.

**EPIPE guard in the hook, unverified against real use.**
`hooks/activate.js` catches `EPIPE` on stdout and exits 0. The case appeared
during local testing, where piping the output into `head -3` closed the stream
mid-write and Node threw an unhandled error. Whether Claude Code ever closes a
SessionStart hook's stdout early is unknown, so the guard may be covering a
condition that only a terminal pipe produces. Caveman's `caveman-activate.js`
writes to stdout the same way and carries no such guard, which is the comparison
to make: if it runs without EPIPE across sessions, the guard is unnecessary; if
it fails, the guard belongs in both.

**Plugin author and repository fields.** `plugin.json` and `marketplace.json`
carry no `author` or `homepage` field, and `README.md` cites no repository URL.
Necessary before publication so the marketplace entry resolves.

**Licence file.** `README.md` states MIT. The `LICENSE` file itself is missing.

## Deferred

**Evals are written but never run.** `evals/evals.json` holds three cases in the
format Anthropic's skill-creator specifies, with expected behavior and no
assertions. Running them means comparing output with and without the skill
loaded, which needs a separate session per case.

**Model coverage.** The authoring guidance recommends testing a skill against
every model it will run on, since a skill that suits a larger model can
underspecify for a smaller one. This skill has been tested against none.

**Terse-mode interaction is stated, not tested.** The precedence section says
these rules beat instructions to drop articles or use fragments. Whether a model
resolves that collision correctly when both are loaded is unverified.

**Relationship to EXPLAIN.md.** The four-part decision shape in Layer 1
duplicates an existing personal instruction file. One of the two should own it.
