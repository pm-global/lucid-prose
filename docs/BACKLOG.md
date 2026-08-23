# Backlog

Seven pieces of work, settled in a design session on 22 August 2026. Each entry
is written in issue shape so it ports to GitHub Issues with `gh issue create`.

The decisions behind them appear under "Settled decisions" at the end of this
file. Read that section first if an item looks arbitrary.

---

## 1. Write CONTEXT.md

Create the glossary at the repository root. Four terms have settled and need a
canonical definition:

- **Prose**: any natural-language text the agent writes, of any length. A
  three-word fragment counts. A comment inside code counts. A long English
  string that code prints counts. Code does not count, and a bare identifier
  does not count.
- **Harness**: the program that runs the agent, such as Claude Code, Codex CLI,
  Cursor, or Amp.
- **Always-on**: the rules apply to every response, without the user asking and
  without the agent matching a description.
- **First voice**: lucid-prose shapes the agent's draft, and other modes shape
  what lucid-prose produced.

Glossary only. No implementation detail, no decisions.

## 2. Edit SKILL.md

Three changes.

Define prose once, near the top, using the definition in item 1. The current
text enumerates chat replies, documents, commit messages, comments, and issue
text, which reads as a list to check membership against. The definition covers
every case the list misses.

Rewrite the precedence section as ordering rather than authority. It currently
claims these rules win over a conflicting instruction. The settled model is the
opposite: lucid-prose drafts first, and a later mode edits what it produced. A
terse mode that strips articles is then working on a sentence that was clear
before it arrived.

Add the passthrough rule to the existing override section. The rules govern text
the agent writes. Text the user supplies for a mechanical operation stays
byte-identical unless the user asks for a rewrite.

## 3. Rewrite hooks/activate.js

The hook prints the notice and the skill body to stdout. Claude Code reads
SessionStart stdout as model context and shows none of it to the user, so the
notice reaches nobody. The documentation states this directly: "Claude Code adds
plain-text stdout as context that Claude can see and act on", and for
SessionStart, "`systemMessage` is shown to the user in the transcript.
`additionalContext` is shown to Claude."

Emit JSON instead:

```json
{
  "systemMessage": "<the greeting>",
  "hookSpecificOutput": {
    "hookEventName": "SessionStart",
    "additionalContext": "<the skill body>"
  }
}
```

`hookEventName` is required inside `hookSpecificOutput`.

Replace `~/.claude/lucid-prose-notice` with `~/.claude/lucid-prose.json`. The
file holds the greeting-seen flag and the badge setting, and the hook writes it
on first run with the defaults filled in. Keep the plain-text branch for any
harness that reads stdout only.

The greeting names the file and the settings it holds, so a user who wants to
change the badge finds it without reading the documentation.

## 4. Add the status line badge

Show `[LUCID]` on the status line whenever the skill is loaded. A user who wants
the space back sets the badge to `[L]` in `~/.claude/lucid-prose.json`.

Claude Code has one `statusLine` slot in `settings.json`, so the script wraps
whatever command is already configured and appends the badge to its output.
Replacing the existing command would remove another plugin's badge. Caveman
writes `statusLine` entries into `settings.json` and self-heals orphaned ones,
which is the pattern to follow.

## 5. Convert the eval suite

`claude plugin eval` reads `evals/**/case.yaml`, or a `prompt.md` beside
`graders/*.md`. It does not read `evals.json`, so the current suite never runs.
Scaffold with `claude plugin eval init --bare <name>`. The command reports
`plugin eval is currently in early access`, which may block a run.

The three existing cases port across unchanged. Measured against a clean
baseline on 22 August 2026, both cases tested fail without the skill:

- Case 1 baseline returned "Bold only the load-bearing term." It keeps the
  metaphor the rule targets and adds a front-loaded "only".
- Case 2 baseline returned "The migration finished on the staging cluster, but
  three indexes weren't rebuilt." It leads with the success and carries two
  facts in one sentence.

Add cases that ask for something other than a rewrite, because the skill's claim
is about the agent's own voice. A build-failure question is one example: the
clean baseline answered with a bold label on every list item and a hedge ahead
of the answer.

Run a clean arm with this command, which needs no separate credentials:

```
claude -p --settings '{"claudeMdExcludes":["**/CLAUDE.md","**/*.md"],"disableAllHooks":true,"enabledPlugins":{}}'
```

## 6. Update the README

Cover three things the current text leaves out.

Installation goes into the harness, globally, never into a user's repository.
Name the path for each harness that supports the Agent Skills standard, and say
plainly that a harness without the capability needs the user's own handler.

The badge setting and the file that holds it.

The token cost of always-on activation, which the README already states and
which the skill description should stay clear of.

## 7. Add a license

The repository is public and carries no `LICENSE` file, so nobody can safely
reuse the skill. Default copyright leaves a careful reader with no permission to
copy, modify, or redistribute it.

Add the license file, and set the `license` field in the `SKILL.md` frontmatter
to match. The Agent Skills specification defines that field and recommends a
short value: a license name, or the name of a bundled license file.

Caveman is worth a look here, because it ships both `LICENSE` and `LICENSE.BSL`
with a `LICENSING.md` explaining which applies where. A skill this size needs
one file and one word.

---

## Settled decisions

**One skill, not a family.** The rules are one connected argument, and no
sibling skill has a job.

**The skill lives at `skills/lucid-prose/SKILL.md`.** This is the path the Agent
Skills standard defines, the path Claude Code loads, and the path `npx skills
add` copies. A root `SKILL.md` reaches no harness.

**Installation is global and per machine.** The skill goes into the harness, and
nothing is ever written into a user's repository.

**Always-on wherever the harness allows it.** A harness with no hook and no
always-on rules file needs the user to write their own handler.

**Lucid-prose is the first voice.** It shapes the draft. Other modes edit what
it produced, and they may cut content.

**Scope is every English sentence the agent writes**, down to a fragment, and
excluding code, identifiers, quoted output, and text the user supplied.

**Distribution is GitHub, public, with the marketplace in this repository.** A
user runs `/plugin marketplace add <owner>/lucid-prose` then `/plugin install
lucid-prose`.
