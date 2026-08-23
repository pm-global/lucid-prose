# lucid-prose

Rules that make an AI agent's writing parseable on the first read.

Most agent output is technically correct and exhausting to read. The sentences
arrive in the wrong order, the subject drifts away from its verb, and the point
lands somewhere in the middle. Readers compensate by re-reading. Readers who
cannot spend that effort stop reading instead.

This skill fixes the order and shape of sentences. Every rule carries the reason
behind it, drawn from reading research.

## What changes

Before:

> Only comments changed in the configuration files.

After:

> The configuration files gained a comment each. No code changed.

Before:

> While your blood test results were largely normal, your iron is low.

After:

> Your iron is low. The rest of your blood test was normal.

Same facts. The rewrites lead with what the reader already holds, close on the
new part, and keep each subject beside its verb.

## Install

Pick the row for your setup. Always-on loads the rules every session. On-demand
loads them when you ask.

| Tool | Always on | On demand |
|---|---|---|
| Claude Code | Install as a plugin, which enables the SessionStart hook | Copy `skills/lucid-prose/` to `~/.claude/skills/`, then type `/lucid-prose` |
| Codex CLI | Copy `AGENTS.md` and `.codex/` into your repository root | Point the agent at `skills/lucid-prose/SKILL.md` |
| Cursor, Copilot, Windsurf, Aider, Zed | Copy `AGENTS.md` into your repository root | Point the agent at `skills/lucid-prose/SKILL.md` |
| Gemini CLI | Install as an extension, or copy `GEMINI.md` into your repository root | Point the agent at `skills/lucid-prose/SKILL.md` |
| Claude API | Upload through the Skills API | Reference the `skill_id` |
| claude.ai | Upload `skills/lucid-prose/` as a zip in Settings, Features | Available in the skill picker |

Keep `skills/lucid-prose/SKILL.md` beside whichever stub you copy. Each stub
imports it rather than repeating it, so the rules live in one file.

### Why the hook exists

A skill loads when the agent decides its description matches your request. That
is the design, and it makes an always-on skill a strong default rather than a
certainty.

The SessionStart hook prints `SKILL.md` at the start of every session, which
removes the matching step. It announces itself once on first run and then stays
quiet. Disabling the plugin turns it off, and the skill still works on demand.

The tradeoff: the hook costs the body of `SKILL.md` in context every session,
where the skill alone costs about 100 tokens until it triggers.

## What is in SKILL.md

Three layers, ordered by how much they matter.

Layer 1 covers the shape of a reply. Answer first, four parts for a technical
decision, one orienting line before a long stretch.

Layer 2 covers word order inside a sentence. Open with the known, close on the
news, one job per sentence.

Layer 3 covers the shape of a sentence. Subject beside its verb, actor as the
subject, no fronted qualifiers, positive phrasing, articles left in.

Formatting comes last, and the demotion is deliberate. Bold gives a real but
small benefit, and it stops working entirely when the reader is new to the
subject. Ordering does the work that bolding gets credit for.

A precedence section handles collisions with terse modes, which ask for dropped
articles and fragments. Those save a few tokens and cost a re-read.

## Why the rules are ordered this way

Layer 3 is where most agent writing fails, and no style guide for agents seems
to cover it. A reply can lead with the answer, use short paragraphs, and still
force a re-read because a qualifier at the front of a sentence opens a
dependency the reader has to hold.

Formatting sits last because it is the most visible and the least effective.
Signaling research finds a small-to-medium benefit that disappears for readers
with no prior knowledge of the topic, which is exactly the case when an agent
explains something unfamiliar.

## Sources

- Minto, *The Pyramid Principle*.
- Clark and Haviland, "Comprehension and the Given-New Contract", 1977. Paragraphs following given-new order are processed faster and remembered better than paragraphs carrying the same information in the wrong order.
- Gopen and Swan, "The Science of Scientific Writing", *American Scientist*, 1990. Source of the topic position and stress position, and of the rule to follow a subject immediately with its verb. Read through Lawrence Crowl's summary rather than the original article.
- Gibson, "Linguistic complexity: locality of syntactic dependencies", *Cognition*, 1998. Read through a 2015 study testing it, which reports that readers with lower working memory capacity show stronger locality effects.
- Williams, *Style: Lessons in Clarity and Grace*. Characters as subjects, actions as verbs.
- Mayer, coherence and signaling principles of multimedia learning. One study found signaling reduced extraneous cognitive load with a large effect, and that the benefit disappeared for participants with no prior knowledge.
- "The relationship between mind wandering and reading comprehension: a meta-analysis", 2023. Pooled correlation of -0.21 across 73 coefficients, 25 papers, 3,926 participants. Text length did not moderate the relationship.
- "Metacognitive scaffolding for digital reading and mind-wandering in adults with and without ADHD", 2024. 210 adults, about half with ADHD. Scaffolding at reading-stage boundaries closed the comprehension gap between groups. Read at abstract level.
- "Sustained attention plays a critical role in reading comprehension of adults with and without ADHD", *Learning and Individual Differences*, 2023. Groups did not differ in short-term memory or vocabulary; sustained attention was the only predictor of comprehension. Read at abstract level.

## Licence

MIT.
