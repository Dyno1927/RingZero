---
name: ring0-documentation-task-execution
description: Execute an explicitly assigned Ring0 documentation task ID from the approved implementation plan. Use when asked to implement a listed rewrite, expansion, split, integration, or QA task; never select extra tasks independently.
---

# Ring0 Documentation Task Execution

Use this skill only when the user or coordinating agent assigns one or more task IDs from [RING0_IMPLEMENTATION_TASKS.md](../../RING0_IMPLEMENTATION_TASKS.md).

## Before editing

Read the assigned task in full, then consult the relevant sections of [RING0_DOCUMENTATION_AUDIT_AND_IMPLEMENTATION_SPEC.md](../../RING0_DOCUMENTATION_AUDIT_AND_IMPLEMENTATION_SPEC.md), [RING0_DOCUMENTATION_INVENTORY.md](../../RING0_DOCUMENTATION_INVENTORY.md), and [RING0_WRITING_STANDARD.md](../../RING0_WRITING_STANDARD.md). Inspect the existing target page, related pages, links, frontmatter, and repository conventions.

Check task dependencies and exact file ownership. Phase 1 depends on Phase 0 target paths; Phase 3 depends on the keyword-scope decision in Phase 0; integration follows the content tasks; QA follows implementation. If a prerequisite is missing or a required scope decision is unresolved, report the blocker instead of silently choosing around it.

## Scope and execution

- Change only files owned by the assigned task. Do not expand scope, take neighboring task IDs, or edit shared navigation/configuration unless the task explicitly owns that work.
- Preserve technically correct material while filling the specified gaps. For splits, create only the approved target articles and handle source-page/link changes only as assigned.
- Check requirements and acceptance criteria individually. Verify current technical claims, especially those tagged for re-verification in the inventory.
- Check MDX validity and internal links in the files you own. Compile examples where practical; state exactly what was and was not verified.
- If the spec conflicts with a verified language guarantee, follow technical correctness and report the conflict.

## Completion report

Report task ID and status, files changed, substantive work, acceptance criteria, sources and checks actually used, unresolved issues, out-of-scope findings, and downstream tasks unblocked. Never claim a check passed unless it ran and passed.

For page-authoring requirements and the full quality gate, also read the dedicated [Ring0 writing-standard skill](../ring0-writing-standard/SKILL.md). This skill governs task scope and sequencing; it does not replace the writing standard.
