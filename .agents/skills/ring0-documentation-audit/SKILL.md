---
name: ring0-documentation-audit
description: Audit Ring0 C, C++, and systems-programming documentation against the approved quality findings and scope. Use when reviewing page quality, prioritizing gaps, or validating an audit claim; do not use for routine edits to a specifically assigned page.
---

# Ring0 Documentation Audit

Use this skill when the task is to assess the state or quality of Ring0 documentation, rather than to write a page.

## Source of truth

Read the audit and implementation specification at [RING0_DOCUMENTATION_AUDIT_AND_IMPLEMENTATION_SPEC.md](../../RING0_DOCUMENTATION_AUDIT_AND_IMPLEMENTATION_SPEC.md). Use [RING0_DOCUMENTATION_INVENTORY.md](../../RING0_DOCUMENTATION_INVENTORY.md) for page-level coverage and risk classifications, and [RING0_WRITING_STANDARD.md](../../RING0_WRITING_STANDARD.md) for quality criteria.

Treat those documents as prior findings, not unquestionable facts. Recheck claims against current repository content. Clearly separate directly observed evidence, inference, and claims needing verification. Do not imply that a structural pass is a full technical review.

## Audit workflow

1. Confirm the requested scope and inspect the current files in that scope.
2. Compare page content with its stated audience, prerequisites, role in the learning path, and the relevant inventory tier.
3. For technical claims, identify the language/version and classify behavior as standard-guaranteed, implementation-defined, unspecified, undefined, extension-specific, platform-specific, ABI-specific, or hardware-specific as applicable.
4. Verify non-trivial or flagged claims using authoritative standards, compiler, operating-system, or library sources. Treat cppreference as a useful secondary reference.
5. Report concrete evidence: paths, missing explanations or examples, technical findings, and the corresponding task IDs when applicable.
6. Recommend only work supported by the findings. Preserve strong pages and distinguish expansion, correction, splitting, and scope decisions.

## Ring0 baseline findings

- The audit found uneven coverage, not uniformly poor documentation. It identified the C documentation and project guides as generally strong, with the highest-priority gap in C++ concurrency and selected standard-library pages.
- The five C++ keyword pages have an unresolved scope decision in the task plan. Do not assume that short length alone means they need full tutorial rewrites.
- The concurrency gap matters to the prerequisite chain for the thread-pool and C++ task-scheduler project pages.
- The audit marks some implementation-dependent claims for re-verification. Check those against current sources before repeating them as established facts.

## Output

Give a concise evidence-led report with scope and method, findings by priority, source paths, verification status, and recommended task IDs. Identify limitations in coverage. Do not edit content unless the user separately assigns implementation work.
