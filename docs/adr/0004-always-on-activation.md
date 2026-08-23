# 0004. Always-on wherever the harness allows it

Status: accepted, 22 August 2026.

## Context

A skill the agent loads on demand applies to the responses where the agent
matched a description. Writing quality applies to every response, so on-demand
loading misses most of the text.

## Decision

The rules apply to every response, without the user asking and without the agent
matching a description. A harness with no hook and no always-on rules file needs
the user to write their own handler.

## Consequences

Every session carries the token cost of the loaded rules, and the README states
that cost. Support varies by harness, so the README names what each one needs.
