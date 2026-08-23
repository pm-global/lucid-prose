# 0003. Installation is global and per machine

Status: accepted, 22 August 2026.

## Context

A skill can install into a user's repository or into the harness. A repository
install would place the rules in projects that never asked for them, and it
would commit one person's writing preference to shared history.

## Decision

The skill goes into the harness, globally, per machine. Nothing is ever written
into a user's repository.

## Consequences

The rules follow the user across every project on that machine. A team that
wants the rules shared installs them per person, because the repository carries
no copy.
