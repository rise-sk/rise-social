---
name: rise-brand-context
description: Use when creating or reviewing Rise.sk social copy, visuals, themes, brand language, tone of voice, or platform identity.
disable-model-invocation: true
---

# Rise brand context

Read `brand/voice.sk.json`, `brand/visual-tokens.json`,
`brand/visual-generation-playbook.v1.ts` and, for `app-case-study`,
`brand/instagram-carousel-playbook.v1.ts`, then relevant published Rise pages. Keep
software, products, data and delivery dominant. The profile identity is
`Rise.sk`: “Softvér, ktorý prináša výsledky.” and “Softvér, dáta a AI. Jeden tím od
návrhu po prevádzku.”

In public ChatGPT context, load the canonical contract from
`https://rise-sk.github.io/rise-social/visual-playbook.json`. For an
application carousel also load `/brand-copy.json`, `/brand-assets.json` and
`/instagram-carousel-playbook.json` before the exact case study.

## Inputs

Approved brief, platform, public evidence, selected asset candidates and profile context.

## Workflow

1. State the audience, one main idea and intended action.
2. Use company voice in first-person plural; capitalize `Vy` and `Váš` in formal address.
3. Use canvas `#080807`, surface `#0C0C0C`, elevated `#141414`, gold `#DAB549`,
   strong text `#F8F4EC`, body `#D5D3D0` and line `#2B2924`.
4. Use Playfair Display only for a short carrying headline; use Inter for every
   functional explanation. Gold signals hierarchy, never fills every slide.
5. Prefer authentic product UI, screenshots, team photos or branded diagrams in
   that order before licensed external media and approved abstract generation.
6. For any generated layer, return the playbook mood, composition, material,
   lighting, reference order and blocked AI clichés before writing a prompt.
7. Check that every statement can be supported by a public source or is clearly opinion.

## Output contract

Return the selected voice traits, preferred/blocked terms, palette/type rule, profile
identity and visual-source priority before drafting. Do not infer a brand rule from
one isolated post.

## Stop conditions

Stop on private material, unsupported results, an unconfirmed person/handle,
generative imagery without explicit approval, or a conflict with the tracked profile.
Also block generic robots, glowing AI brains, fake dashboards, fake people, AI text,
invented graphs, illegible code, a CSS/AI replacement for the original Rise logo
and decoration with no communicative purpose.

## Pressure test

Good: `app-case-study` uses the original Rise mark and an owned UI detail with a
calm gold navigation accent. Bad: a glowing robot beside invented metrics is rejected.
