---
name: ring0-writing-standard
description: Apply Ring0’s editorial and technical standards when authoring or reviewing C, C++, and systems-programming documentation. Use for page drafts, rewrites, and editorial checks; use the task-execution skill as well when a task ID is assigned.
---

# Ring0 Writing Standard

Read [RING0_WRITING_STANDARD.md](../../RING0_WRITING_STANDARD.md) before writing or reviewing substantial Ring0 content. This skill summarizes its binding principles; consult the source for the full quality gates.

## Write explanations, not glosses

Open with a real technical claim. Explain what a concept does, why it exists, how it works at the page’s level, where it is used, and which trade-offs or failure modes matter. Define unfamiliar terms when first used. Use connected prose for mechanisms and reasoning; reserve lists and tables for genuine enumerations and comparisons. Do not force pages into a common template or add filler conclusions.

## Keep technical claims precise

- Name the relevant language and version in prose. Do not transfer C rules to C++ or vice versa.
- Classify behavior accurately: standard-guaranteed, implementation-defined, unspecified, undefined, compiler extension, platform-specific, ABI-specific, or hardware-specific.
- Verify non-obvious claims against standards or authoritative compiler, platform, and library documentation. cppreference is a secondary reference, not the sole support for a central guarantee.
- If verification is unavailable, state exactly what remains uncertain rather than presenting a guess as fact.
- Do not duplicate a complete explanation already present in a linked prerequisite; add context and link to the deeper treatment.

## Make examples trustworthy

Include necessary declarations and headers, state language/platform assumptions that affect correctness, and ensure examples compile as shown or label them as fragments with prerequisites. Avoid unintended undefined behavior. Explain non-obvious behavior and report deterministic output; label nondeterministic outcomes. Compilation alone does not prove correctness.

## Fit Ring0’s learning path

State prerequisites where needed. Teach concepts in a usable order and add backward or forward links that explain why the linked page matters. Preserve the project’s MDX, frontmatter, and component conventions. Match depth to topic complexity, not a target word count. A compact reference is acceptable only when its scope is explicit.

## Review order

Review technical correctness first, then completeness against scope and prerequisites, then editorial polish. Reject claims that overstate guarantees, examples that do not match their assumptions, unexplained jumps, and page structures that obscure the topic. Report any criterion that remains unverified.
