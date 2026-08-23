# 0007. Scope is all prose the agent writes

Status: accepted, 22 August 2026.

## Context

The skill listed the places the rules apply: chat replies, documents, commit
messages, comments, and issue text. A list invites the reader to check
membership, and it misses every case nobody thought of.

## Decision

The rules govern all prose the agent writes, in any natural language. A
fragment, a phrase, a heading, and a half-finished line all count. Code,
identifiers, quoted output, and text the user supplied stay outside.

## Consequences

Text the user supplies for a mechanical operation stays byte-identical unless
the user asks for a rewrite. `CONTEXT.md` carries the definition of prose that
this scope rests on.
