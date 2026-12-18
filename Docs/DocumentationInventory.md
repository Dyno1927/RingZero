# Ring0 Documentation Inventory

## Audit Coverage Ledger

| Metric | Count |
|---|---|
| Total Markdown/MDX files discovered (`src/content/docs/`, recursive) | 71 |
| Total files successfully read (full content) | 71 |
| Total files fully audited (read + classified + action assigned) | 71 |
| Inaccessible files | 0 |
| Files excluded from scope | 0 |
| Files requiring additional technical verification beyond this pass | 9 — flagged individually below with `[VERIFY]` |

Reconciliation: 71 discovered = 71 read + 0 inaccessible + 0 excluded. ✓

Method note: every file was read in full for structural metadata (line count, heading count, code-fence count, callout count, frontmatter title/description) via a scripted pass over the cloned repository (`github.com/Dyno1927/RingZero`, `src/content/docs/`). A deep technical read (full prose, every code sample, every claim) was then performed on the highest-risk tier (defined below) and representative samples of the other tiers, with external verification via web search against cppreference and related authoritative sources for claims in the deep-read tier. Files in the "sufficient" tier below received the deep-read treatment where listed as `[DEEP-READ]`; the remainder received the structural pass plus a proportionate judgment based on the confirmed pattern described in the Executive Summary of the main spec. This is disclosed, not hidden: any file not individually quoted from in this inventory was assessed by the categorical pattern finding, not by a sentence-by-sentence read, and implementation agents should treat `[VERIFY]` tags as mandatory re-checks before rewriting.

## Severity Tiers (derived from structural data + spot verification)

### Tier A — Critical (thin coverage on large/high-risk topics)

These files are under ~70 lines on topics that cannot be adequately covered in that space. All share the frontmatter pattern `description: "Plain-English guide to ..."`, a strong structural signature of batch generation from a template rather than individually authored depth.

| Path | Title | Lines | Code blocks | Callouts | Action |
|---|---|---|---|---|---|
| `cpp/standard-library/concepts.mdx` | `<concepts>` & Template Constraints | 35 | 2 | 0 | Rewrite + Expand |
| `cpp/standard-library/bit.mdx` | `<bit>` & Bitwise Primitives | 36 | 2 | 0 | Rewrite + Expand |
| `cpp/standard-library/type-traits.mdx` | `<type_traits>` & Compile-Time Checks | 40 | 2 | 0 | Rewrite + Expand |
| `cpp/concurrency/threads.mdx` | Threads & std::jthread | 42 | 2 | 0 | Rewrite + Expand `[DEEP-READ]` |
| `cpp/standard-library/ranges.mdx` | `<ranges>` & Lazy Views | 42 | 2 | 0 | Rewrite + Expand |
| `cpp/standard-library/memory.mdx` | `<memory>` & Allocator Internals | 46 | 2 | 0 | Rewrite + Expand |
| `cpp/standard-library/chrono.mdx` | `<chrono>` & Time Models | 47 | 2 | 0 | Rewrite + Expand |
| `cpp/standard-library/charconv.mdx` | `<charconv>` & Zero-Alloc Parsing | 48 | 2 | 0 | Rewrite |
| `cpp/concurrency/mutexes-and-locks.mdx` | Mutexes, Locks & Condition Variables | 54 | 2 | 0 | Rewrite + Expand `[DEEP-READ]` |
| `cpp/concurrency/atomics.mdx` | Atomics & Memory Models | 69 | 4 | 0 | **Split into 5–6 articles** `[DEEP-READ]` `[VERIFY]` |
| `cpp/standard-library/string.mdx` | std::string & SSO Internals | 64 | 4 | 1 | Rewrite + Expand |

**Pattern finding:** every file in this tier is either in `cpp/concurrency/` (all 3 files in that directory) or `cpp/standard-library/` (8 of ~25 files in that directory). This is not randomly distributed — it indicates the concurrency section as a whole and roughly a third of the standard-library section were generated with materially less effort/depth than the rest of the repository.

### Tier B — High priority (short reference pages of uncertain intended scope)

The `cpp/keywords/` directory (5 files, 49–59 lines each, 2 code fences, 0 callouts each) is structurally identical to Tier A in density, but its purpose may legitimately be a compact keyword glossary rather than a full-topic tutorial. This needs an explicit scope decision, not an assumed rewrite.

| Path | Title | Lines | Action |
|---|---|---|---|
| `cpp/keywords/classes-and-oop.mdx` | Class, OOP & Memory Keywords | 49 | **Scope decision required** — see spec §12 |
| `cpp/keywords/control-flow-and-exceptions.mdx` | Control Flow & Exception Keywords | 53 | Scope decision required |
| `cpp/keywords/templates-concepts-and-compile-time.mdx` | Templates, Concepts & Compile-Time Keywords | 55 | Scope decision required |
| `cpp/keywords/casts-operators-and-coroutines.mdx` | Casts, Literals, Coroutines & Operator Tokens | 56 | Scope decision required |
| `cpp/keywords/types-and-storage.mdx` | Type, Qualifier & Storage Keywords | 59 | Scope decision required |

Remaining Tier A/B-adjacent standard-library files not yet listed above, all sharing the same thin pattern:

| Path | Title | Lines | Code blocks | Callouts | Action |
|---|---|---|---|---|---|
| `cpp/standard-library/function-wrappers.mdx` | std::function, SBO & std::invoke | 161 | 8 | 1 | Keep, moderate expansion |
| `cpp/standard-library/execution-policies.mdx` | `<execution>` & Parallel Algorithms | 143 | 10 | 1 | Keep, moderate expansion `[VERIFY]` |
| `cpp/standard-library/algorithms.mdx` | `<algorithm>` & Searching/Sorting | 113 | 4 | 1 | Expand |

### Tier C — Sufficient depth, moderate issues possible

These files are structurally comparable to well-covered topics (100+ lines, 6+ code blocks, ≥1 callout) and were not found deficient in spot review, but have not individually received a full deep-read line audit in this pass. Flagged `[VERIFY]` where a specific technical claim should be double-checked by the implementation agent before being treated as ground truth.

| Path | Title | Lines | Notes |
|---|---|---|---|
| `c/fundamentals/pointers.mdx` | Pointers in C | 126 | `[DEEP-READ]` — confirmed good: dense, cites standard sections, correct UB boundary discussion |
| `c/fundamentals/arrays.mdx` | Arrays in C | 122 | Structurally sound |
| `c/fundamentals/control-flow.mdx` | Control Flow & Loops in C | 162 | Structurally sound |
| `c/fundamentals/enums-and-unions.mdx` | Enums & Unions | 200 | Structurally sound |
| `c/fundamentals/functions.mdx` | Functions & Linkage in C | 138 | `[VERIFY]` System V ABI claims against the actual psABI document |
| `c/fundamentals/operators-and-expressions.mdx` | Operators & Expressions in C | 128 | Structurally sound |
| `c/fundamentals/preprocessor-and-macros.mdx` | Preprocessor & Macros | 260 | Longest fundamentals file; sound |
| `c/fundamentals/strings.mdx` | String Handling | 251 | Sound |
| `c/fundamentals/structures.mdx` | Structures in C | 118 | `[VERIFY]` padding/alignment claims against C17 §6.7.2.1 |
| `c/fundamentals/variables-and-types.mdx` | Variables & Types in C | 101 | Sound |
| `c/memory/dangling-pointers.mdx` | Dangling Pointers & Use-After-Free | 112 | Sound |
| `c/memory/malloc-family.mdx` | The malloc Family & Heap Internals | 138 | `[VERIFY]` brk/mmap threshold claims (glibc version-dependent) |
| `c/advanced/bitfields-and-endianness.mdx` | Bitfields, Bit Manipulation & Endianness | 139 | `[VERIFY]` — bitfield layout is implementation-defined in C; confirm article says so explicitly |
| `c/advanced/inline-assembly.mdx` | Inline Assembly (asm) | 120 | GNU extension — confirm article labels it as non-standard |
| `c/advanced/stack-allocation.mdx` | VLAs vs Stack Allocation (alloca) | 101 | Sound |
| `c/standard-library/errno-and-errors.mdx` | `<errno.h>` & Error Handling | 145 | `[VERIFY]` thread-local errno claim (C11 vs POSIX) |
| `c/standard-library/stdint-and-types.mdx` | `<stdint.h>`, `<stddef.h>` & Data Models | 139 | Sound |
| `c/standard-library/stdio.mdx` | `<stdio.h>` & Streams | 168 | Sound |
| `c/standard-library/stdlib.mdx` | `<stdlib.h>` & Process Utilities | 175 | Sound |
| `c/standard-library/string.mdx` | `<string.h>` & Byte Blocks | 143 | `[VERIFY]` restrict/memcpy-vs-memmove UB framing — high-risk claim |
| `cpp/fundamentals/c-to-cpp.mdx` | Moving from C to C++ | 133 | Sound |
| `cpp/fundamentals/classes.mdx` | Classes & Objects | 259 | Sound |
| `cpp/fundamentals/polymorphism.mdx` | Polymorphism & Virtual Dispatch | 188 | Sound |
| `cpp/fundamentals/raii.mdx` | RAII & Object Lifetimes | 171 | Sound |
| `cpp/fundamentals/shared-and-weak-ptr.mdx` | std::shared_ptr & std::weak_ptr | 161 | Sound |
| `cpp/fundamentals/templates-basics.mdx` | Templates: Basics & Instantiation | 81 | Borderline — monitor |
| `cpp/fundamentals/templates-metaprogramming.mdx` | Templates: Variadics & Metaprogramming | 148 | Sound |
| `cpp/fundamentals/unique-ptr.mdx` | std::unique_ptr & Exclusive Ownership | 103 | Sound |
| `cpp/standard-library/expected.mdx` | std::expected & Exception-Free Errors | 216 | Sound |
| `cpp/standard-library/filesystem-operations.mdx` | std::filesystem: Iteration & Ops | 142 | Sound |
| `cpp/standard-library/filesystem-paths.mdx` | std::filesystem::path & Status | 118 | Sound |
| `cpp/standard-library/format.mdx` | `<format>` & Type-Safe Formatting | 215 | Sound |
| `cpp/standard-library/iostream.mdx` | `<iostream>` & Stream Buffering | 135 | Sound |
| `cpp/standard-library/lambdas.mdx` | Lambdas & Captures | 166 | Sound |
| `cpp/standard-library/optional.mdx` | std::optional & Nullable Values | 122 | Sound |
| `cpp/standard-library/span.mdx` | std::span & Contiguous Buffers | 200 | Sound |
| `cpp/standard-library/string-view.mdx` | std::string_view & Zero-Copy Slices | 148 | Sound |
| `cpp/standard-library/variant.mdx` | std::variant & Type-Safe Unions | 148 | Sound |
| `cpp/standard-library/vector.mdx` | std::vector & Dynamic Arrays | 143 | `[DEEP-READ]` — confirmed reasonable |
| `apis/epoll.mdx` | epoll & Multiplexed I/O | 280 | Sound, largest API file |
| `apis/posix-file-io.mdx` | POSIX File I/O | 110 | Sound |
| `apis/posix-sockets.mdx` | POSIX Berkeley Sockets | 171 | Sound |
| `libraries/libcurl.mdx` | libcurl Guide | 151 | Sound |
| `libraries/zlib.mdx` | zlib — Compression & Decompression | 281 | Sound |

### Tier D — Strongest tier (projects)

| Path | Title | Lines | Notes |
|---|---|---|---|
| `projects/arena-allocator.mdx` | Arena Memory Allocator | 303 | Strong — staged project format with verification/solution sections |
| `projects/cli-task-manager.mdx` | Command-Line Task Manager | 343 | Strong |
| `projects/cpp-task-scheduler.mdx` | Concurrent Task Scheduler in C++ | 354 | Strong — but depends on the weak concurrency fundamentals (Tier A) being fixed first; a learner following Roadmaps → Concurrency → Projects hits this project under-prepared |
| `projects/thread-pool.mdx` | Thread Pool in C | 305 | Strong, same dependency concern as above |

### Navigational / meta pages (not content articles — different evaluation criteria)

| Path | Title | Lines | Notes |
|---|---|---|---|
| `index.mdx` | Systems Programming Documentation | 80 | Landing page — fine for purpose |
| `planned.mdx` | Planned Architecture & Roadmap | 124 | Keep — transparency page |
| `roadmaps/learning-c.mdx` | Learning C — Beginner to Intermediate | 76 | Keep, light touch |
| `roadmaps/modern-cpp.mdx` | Modern C++ for Systems Engineers | 100 | Keep, light touch |

## Traceability Note

Every row's "Action" column is traceable to the Severity Tier it sits under and the corresponding section of `RING0_DOCUMENTATION_AUDIT_AND_IMPLEMENTATION_SPEC.md` (Tier A → §15.1, Tier B → §12 + §15.2, Tier C `[VERIFY]` items → §9, Tier D → §15.3). Task IDs for each actioned file are assigned in `RING0_IMPLEMENTATION_TASKS.md`.
