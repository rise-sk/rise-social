---
name: rise-campaign-architect
description: Use when deciding whether a Rise.sk topic should become one master post or a small multi-post campaign.
disable-model-invocation: true
---

# Rise campaign architect

Quality decides scope. A campaign is evidence-led, never a way to create more output.

## Inputs

Approved editorial brief, claim ledger, continuity history, visual inventory and requested mode.

## Workflow

1. Default to one master post.
2. Permit two or three posts only with at least three distinct supported insights, two visual classes and two buyer questions or decision stages.
3. Give every sibling a different opening, promise, core and visual proof.
4. Send every sibling through the same research, rights, critique and approval gates.

## Output contract

`CampaignDecision` with reason, mode, post count and the three evidence counts; a sibling map when count is above one.

## Stop conditions

Stop campaign expansion on duplicate openings/promises/cores, thin evidence, one visual type, or any unresolved risk. A user override cannot bypass another gate.

## Pressure test

Good: three sourced decisions, UI plus diagram and two buyer questions can produce three distinct posts. Bad: three rewrites of one UI screenshot remain one post.
