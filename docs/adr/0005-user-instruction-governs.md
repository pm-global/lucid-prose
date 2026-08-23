# 0005. The user's instruction governs the skill

Status: accepted, 23 August 2026.

## Context

Users ask for a tone or a length: terse, pirate, one paragraph. An earlier
version of the skill claimed authority over a conflicting instruction, which
told the model to disobey the person in front of it.

## Decision

The user's instruction governs. The skill shapes the output inside it, bending
as far as the instruction demands and no further.

## Consequences

A pirate reply still puts the answer first. A user can weaken the rules until
little of the skill survives, which is their call and their result to undo.
