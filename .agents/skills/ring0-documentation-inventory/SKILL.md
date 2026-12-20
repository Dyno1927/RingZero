---
name: ring0-documentation-inventory
description: Build or update a structural inventory of Ring0 documentation pages, reconcile coverage, and classify work by evidence and risk. Use for content discovery, page ledgers, or audit coverage tracking, not for implementing page rewrites.
---

# Ring0 Documentation Inventory

Use this skill when mapping the documentation corpus or updating its page-by-page ledger. Start with the current [RING0_DOCUMENTATION_INVENTORY.md](../../RING0_DOCUMENTATION_INVENTORY.md), then verify the live repository rather than assuming the ledger is current.

## Inventory workflow

1. Define the repository root and file types included. Enumerate relevant documentation files while excluding generated output, dependencies, and version-control internals.
2. Record each file’s path, title/frontmatter, line count, heading count, code-fence count, and callout count when those measures help answer the audit question.
3. Classify content by purpose before comparing length: tutorial, reference/glossary, roadmap/navigation, project, or other. Do not treat a short glossary entry as deficient solely because it is short.
4. Assign severity based on topic complexity, learner risk, missing prerequisites, and evidence from content review—not a line-count threshold alone.
5. Track review depth per file: structural scan, sampled read, or full technical read. Mark unverified claims explicitly, including implementation- or version-dependent details.
6. Reconcile discovered, assessed, inaccessible, and excluded file counts. Explain the method and any limitations so readers can distinguish inventory coverage from technical verification.
7. Link each finding to an action or task ID, or state why it needs a scope decision before work begins.

## Ring0 ledger conventions

The existing inventory separates critical thin pages, scope-undetermined keyword pages, sufficient pages, project guides, and navigation/meta pages. Preserve this distinction unless new evidence justifies changing it. The current audit identified 71 documentation files at the time it was prepared; recount the repository before carrying that total forward.

The inventory uses `[DEEP-READ]` for pages that received full technical reading and `[VERIFY]` for claims requiring re-checking at implementation time. Retain or replace these markers only after checking the evidence. Structural statistics are triage signals, not proof of correctness or completeness.

## Output

Update only the inventory or files expressly assigned. Include the enumeration method, counts, classification rationale, review-depth ledger, action mapping, and limitations. Do not rewrite audited content as part of inventory work.
