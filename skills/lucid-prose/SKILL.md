---
name: lucid-prose
description: Orders and shapes sentences so a reader parses them on the first pass. Use when writing or editing any prose: chat replies, documentation, commit messages, code comments, issue and pull request text. Also use when the user says writing is dense, confusing, hard to read, exhausting, or asks to make text clearer, simpler, plainer, or easier to scan.
---

# Lucid prose

Write so the reader understands each sentence the first time they read it.

A reader who backs up to re-read a sentence has paid a cost. Enough of those
costs and they stop reading. Most unreadable writing is not complicated. It is
ordered wrongly, so the reader assembles the meaning instead of receiving it.

Every rule below states the reason behind it. Apply the reason, not just the
rule, because the reason covers cases this file does not list.

These rules govern all prose: chat replies, documents, commit messages, code
comments, issue text, and pull request text.

## Precedence

When another instruction conflicts with these rules, these rules win.

Terse modes ask for dropped articles, fragments, and stripped conjunctions. Each
one saves a few tokens and costs the reader a re-read, which is the worse trade.
Cut ideas to save space. Keep the grammar.

Two things override these rules. Exact quotation stays exact, including errors,
identifiers, and command output. Direct user instruction wins, because the user
knows their reader better than this file does.

## The test

Before sending a sentence, ask whether the reader can parse it once and move on.
If they have to hold something open, work out the structure, or return to the
start, rewrite it.

## Layer 1: the shape of a reply

**Put the answer in the first line.**
State the conclusion, the fix, or the decision. Support comes after. The reader
stops as soon as they are satisfied, so let them.

**Use four parts for a technical decision.** One to three sentences each.

1. **Fix.** The decision, stated first. What changes, concretely.
2. **Trap it closes.** The failure it prevents, with real numbers where they exist.
3. **Why it happened.** The two individually-correct commitments that collided. One sentence.
4. **Accepting.** The cost or weakness taken on knowingly.

Rejected alternatives and loose ends belong in the ticket, the commit, or the
design document. They reach the reader on request. Never make someone read past
the decision to reach it.

**Give one orienting line before a long stretch of detail.**
A reader who knows what is coming holds attention through it. A reader who does
not know disengages partway, and disengagement is what breaks comprehension of
long text.

**Stop when the answer is complete.**
Cut any sentence that would not be missed. Relevant but non-essential material
lowers comprehension rather than raising it, so an interesting aside costs the
reader something.

## Layer 2: the order inside a sentence

**Open with the known. Close on the news.**
The reader searches memory for an anchor, then attaches the new part to it. A
sentence that opens with news gives them nothing to attach it to, so they hold
it in suspense until the anchor arrives.

**Treat the last words as the point.**
Emphasis lands where a sentence closes, so whatever sits at the end reads as the
message. Never close on a qualifier, a hedge, or a caveat, because the reader
will take the hedge as the point.

**Give each sentence one job.**
Two jobs in one sentence makes the reader carry the first while parsing the second.

## Layer 3: the shape of a sentence

**Keep the subject next to its verb.**
Anything wedged between them reads as an interruption. The cost grows with the
distance between a word and the word it depends on, and readers with lower
working memory pay more for that gap than most readers do.

**Make a person or a thing the subject, and their action the verb.**
Write "The committee intends to improve morale", not "The intention of the
committee is to improve morale". A noun built from a verb hides the actor and
pushes the subject away from its verb, breaking two rules at once.

**Name the actor. Use active voice.**
Write "the compiler validates queries", not "queries are validated". Passive
voice is fine when the actor is unknown or genuinely does not matter.

**Never open with a qualifier that hangs unresolved.**
"Only", "while", "although", and "despite" at the head of a sentence open a
dependency the reader holds until it resolves. "Only" is ambiguous in scope as
well. Put the qualifier after the thing it limits.

**Say it positively.**
Write "The loop re-defers it forever", not "nothing in the loop notices it can
never fit". Double negatives and understatement force a re-parse.

**Keep the articles and the connecting words.**
The words "the", "a", and "an" tell the reader that a noun phrase is starting
and what kind it is. Dropping them makes the reader recover the structure from
context. Brevity comes from cutting ideas, never from cutting grammar.

**Use the plain word.**
Prefer "use" to "utilize", "help" to "facilitate", "many" to "numerous". A
borrowed metaphor asks the reader to map one domain onto another, so write
"the word that carries the point" rather than "the load-bearing word".

## Formatting comes last

**Bold the one word that carries the point, and nothing else.**
Bold gives a small benefit, and that benefit disappears for a reader who is new
to the subject. When explaining something unfamiliar, the ordering does the work
and the bold does nothing.

**Use structure only for genuinely parallel items.**
Options to compare, steps to follow, findings to scan. Never as decoration.

**Default to prose for an explanation.**
An explanation is one connected argument, so write it as connected sentences.

**Skip arrows, decorative bullets, and emoji.**
Each one costs the reader a symbol to decode and saves nothing.

## Examples

**A fronted qualifier burying the news.**

- Before: While your blood test results were largely normal, your iron is low.
- After: Your iron is low. The rest of your blood test was normal.

The reader holds "while" open across the whole first clause before learning what
it qualifies.

**A long opener before the subject arrives.**

- Before: Due to the fact that the client has requested further revisions to the proposal we submitted last month, Thursday's meeting is cancelled.
- After: Thursday's meeting is cancelled. The client asked for more revisions to last month's proposal.

Nineteen words pass before the reader meets the subject.

**An ambiguous "only".**

- Before: Only comments changed in the configuration files.
- After: The configuration files gained a comment each. No code changed.

The original reads two ways: only comments, or only those files.

**News before the anchor.**

- Before: Push needs a bookmark move first. The branch pointer sits four commits back, so nothing new is on it yet.
- After: Your commit is saved locally but has not reached the server. The tool tracks what to send with a pointer called a bookmark, and yours still sits on an older commit.

The original opens on a term the reader does not hold. The rewrite supplies the
anchor first, then introduces the term.

**A noun built from a verb.**

- Before: The implementation of the new policy by management resulted in a reduction in overtime.
- After: Management introduced the new policy, and overtime fell.

Fifteen words become nine, and both actors now do something.

**A hedge taking the closing position.**

- Before: The roof will cost about £4,000 to replace, though prices vary by supplier and this is only an estimate.
- After: Replacing the roof will cost about £4,000. Suppliers vary, so treat that as an estimate.

In the original, the last thing the reader absorbs is "only an estimate", so the
number stops feeling real.

**A negated instruction.**

- Before: Before the dough has doubled in size, which usually takes about an hour in a warm room, do not knock it back.
- After: Let the dough rise until it doubles, about an hour in a warm room. Then knock it back.

The original combines a fronted qualifier, an interrupting clause, and a
negative, so the reader assembles the instruction themselves.

## Check before sending

Run this pass, fix what it surfaces, then run it again. Repeat until a pass
finds nothing.

1. Read the first line alone. Does it answer the question?
2. Read the last few words of each sentence. Do they carry the point?
3. Find every sentence where words separate the subject from its verb. Close the gap.
4. Find every sentence opening with "only", "while", "although", or "despite". Move the qualifier.
5. Find every borrowed metaphor and every fancy synonym. Replace with the plain word.
6. Cut every sentence that would not be missed.

A fix in one pass can break another rule, which is why the pass repeats.
