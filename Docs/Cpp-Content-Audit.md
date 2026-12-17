# C++ Documentation Audit & Restructuring Plan

**Scope:** C++ documentation only (`src/content/docs/cpp/` — 19 existing pages across `fundamentals/`, `standard-library/`, and `concurrency/`). C documentation, Libraries, APIs, and Projects are explicitly out of scope.

**Status:** Audit & plan only. No content or UI code has been modified yet.

---

## 1. Core Diagnosis

After reviewing the current C++ track (19 pages, 4,595 lines total), there are three structural problems:

1. **Too many topics crammed per page:** Pages like `vocabulary-types.mdx` (515 lines), `filesystem.mdx` (506 lines), `containers-and-views.mdx` (156 lines), and `type-traits-and-concepts.mdx` (193 lines) bundle 3–6 distinct topics into one file. A reader looking up `std::span` or `std::variant` has to wade through unrelated topics and still gets a compressed summary.
2. **Shallow coverage on core fundamentals:** Several foundational pages are too short to teach a topic from zero to mastery—for example `c-to-cpp.mdx` (110 lines), `smart-pointers.mdx` (126 lines), `classes.mdx` (140 lines), `threads.mdx` (151 lines), `functional.mdx` (153 lines), and `raii.mdx` (161 lines).
3. **Jargon-first prose:** Many pages open immediately with systems/ABI terminology (e.g., _Itanium ABI_, _pointer provenance_, _strict weak ordering_, _TOCTOU_, _discriminant alignment_) without first explaining _what the thing is_ in plain English and showing a 5-line example.

**New Guiding Rule:** **1 page = 1 topic in deep.** A reader should be able to open one page on one topic, understand what it is from scratch, and walk away knowing how to use it safely in real systems code.

---

## 2. The Two-Layer Teaching Standard

Every C++ page going forward should follow this two-layer structure:

### Layer 1: Plain-English Mental Model (For Beginners / "Simpletons")

- **What is it & why does it exist?** 2–3 sentences in plain English. No unexplained acronyms.
- **Minimal working example:** A short, complete, runnable snippet (10–20 lines) showing the simplest real use case, with expected output.
- **Core rules / common mistakes:** Bullet list of what trips people up day-to-day.

### Layer 2: Systems & Under-the-Hood Internals

- **Memory layout & cost:** Stack vs. heap size, padding, cache behavior, or allocation cost (with ASCII diagrams where helpful).
- **Undefined Behavior (UB) & edge cases:** Explicit callouts for UB, implementation-defined behavior, and lifetime/dangling traps.
- **Real-world systems example:** A practical pattern (e.g., non-throwing error handling, zero-allocation parsing, thread-safe queue).

---

## 3. Page-by-Page Audit (All 19 C++ Pages)

### A. `cpp/fundamentals/` (6 pages → expand in place, split where overloaded)

| Current File         | Lines | Diagnosis                                                                           | Action                                                                                                                                                                                                         |
| -------------------- | ----: | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `c-to-cpp.mdx`       |   110 | Too brief; rushes through references, namespaces, `auto`, and casts.                | **Expand deeply:** Explain references vs pointers in plain English first, then `constexpr`, `nullptr`, namespaces, and C++ casts (`static_cast`, `reinterpret_cast`, `const_cast`).                            |
| `classes.mdx`        |   140 | Compressed; constructors, Rule of 3/5/0, `const` methods, and `this` need room.     | **Expand deeply:** Step-by-step from `struct` to `class`, access specifiers, member initializer lists, copy/move semantics, and memory layout/padding.                                                         |
| `raii.mdx`           |   161 | Good core idea, but lacks clear beginner mental model before diving into lifetimes. | **Expand deeply:** Start with "tie resource to scope" analogy (files, locks, sockets), then stack unwinding, destructor order, and `noexcept` destructors.                                                     |
| `smart-pointers.mdx` |   126 | Way too short for `unique_ptr`, `shared_ptr`, and `weak_ptr` together.              | **Split into 2 pages:** `unique-ptr.mdx` (ownership, custom deleters, `make_unique`, zero overhead) and `shared-and-weak-ptr.mdx` (control block layout, atomic refcounts, cycle breaking).                    |
| `templates.mdx`      |   311 | Mixes basic function/class templates with SFINAE and variadic metaprogramming.      | **Split into 2 pages:** `templates-basics.mdx` (generic functions/classes, instantiation, header-only rule) and `templates-metaprogramming.mdx` (variadic templates, fold expressions, SFINAE/specialization). |
| `polymorphism.mdx`   |   259 | Solid vtable coverage, but jumps into vptr layout too fast for beginners.           | **Restructure (Two-Layer):** Add plain-English virtual dispatch + interface example first, then vptr/vtable layout, `override`/`final`, and devirtualization.                                                  |

### B. `cpp/standard-library/` (11 pages → split multi-topic pages into 1-topic pages)

| Current File                   | Lines | Diagnosis                                                                                | Action                                                                                                                                                                                                                                                           |
| ------------------------------ | ----: | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `iostream.mdx`                 |   164 | Mixes `iostream` buffering/sync with C++20 `std::format`.                                | **Split into 2 pages:** `iostream.mdx` (streams, `sync_with_stdio(false)`, flushing, `stringstream`) and `format.mdx` (`std::format`, format specifiers, custom formatters).                                                                                     |
| `functional.mdx`               |   153 | Crammed: function pointers, functors, lambdas, `std::function`, `move_only_function`.    | **Split into 2 pages:** `lambdas.mdx` (captures, `[=]`, `[&]`, mutable, dangling capture traps) and `function-wrappers.mdx` (`std::function`, SBO, `std::move_only_function`, `std::invoke`).                                                                    |
| `containers-and-views.mdx`     |   156 | Crammed: `vector`, `string_view`, `span`, and iterator invalidation in 156 lines.        | **Split into 3 pages:** `vector.mdx` (dynamic array, `reserve` vs `resize`, invalidation), `string-view.mdx` (non-owning slice, lifetime traps), and `span.mdx` (contiguous buffer view, C-array interop). Also add `map-and-unordered-map.mdx` if needed later. |
| `algorithms.mdx`               |   350 | Covers sorting, partitioning, binary search, and `<execution>` all at once.              | **Split into 2 pages:** `algorithms.mdx` (searching, sorting, partitioning, strict weak ordering) and `execution-policies.mdx` (`seq`, `par`, `par_unseq`, TBB, allocator hazards).                                                                              |
| `chrono.mdx`                   |   409 | Good depth, but dense; benchmarking & C++20 calendars are separate mental tasks.         | **Restructure (Two-Layer):** Keep as 1–2 pages (`chrono.mdx` for clocks/durations/time_points + `chrono-benchmarking.mdx` for micro-profiling & calendars) with simpler intro examples.                                                                          |
| `vocabulary-types.mdx`         |   515 | 3 major headers (`<optional>`, `<variant>`, `<expected>`) in one 515-line wall.          | **Split into 3 pages:** `optional.mdx`, `variant.mdx` (`std::visit`, `valueless_by_exception`), and `expected.mdx` (monadic error handling without exceptions).                                                                                                  |
| `filesystem.mdx`               |   506 | 5+ topics (`path`, `error_code`, directory iteration, permissions, atomic rename/links). | **Split into 2 pages:** `filesystem-paths.mdx` (`path` anatomy, `exists`, `status`, `error_code` pattern) and `filesystem-operations.mdx` (directory iterators, symlinks, permissions, atomic rename, `space_info`).                                             |
| `memory.mdx`                   |   194 | Too short for `allocator`, `pmr`, `construct_at`, `launder`, and `align`.                | **Expand deeply:** Separate plain-English "why custom allocators exist" intro + stack-arena `pmr` walkthrough, then `launder`/provenance/alignment.                                                                                                              |
| `strings-and-charconv.mdx`     |   219 | Combines `std::string` SSO internals with `<charconv>` parsing/formatting.               | **Split into 2 pages:** `string.mdx` (`std::string` basics, SSO layout, capacity) and `charconv.mdx` (`to_chars`/`from_chars`, zero-alloc parsing).                                                                                                              |
| `type-traits-and-concepts.mdx` |   193 | 3 distinct headers (`<type_traits>`, `<concepts>`, `<bit>`) in 193 lines.                | **Split into 3 pages:** `type-traits.mdx`, `concepts.mdx`, and `bit.mdx` (`bit_cast`, `endian`, `popcount`).                                                                                                                                                     |
| `ranges.mdx`                   |   207 | Good start, but needs clearer step-by-step pipeline examples for beginners.              | **Expand deeply:** Start with simple `filter` + `transform` loop comparison, then sentinels, `dangling`, and cache trade-offs.                                                                                                                                   |

### C. `cpp/concurrency/` (2 pages → split & deepen)

| Current File  | Lines | Diagnosis                                                                                               | Action                                                                                                                                                                                                       |
| ------------- | ----: | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `threads.mdx` |   151 | Too short for `std::thread`, `jthread`, `mutex`, `lock_guard`, `unique_lock`, and `condition_variable`. | **Split into 2 pages:** `threads.mdx` (`std::thread`, `std::jthread`, joining/detaching, passing args) and `mutexes-and-locks.mdx` (`mutex`, `scoped_lock`, `unique_lock`, `condition_variable`, deadlocks). |
| `atomics.mdx` |   271 | Naturally hard topic; needs a much gentler mental model before memory ordering.                         | **Restructure (Two-Layer):** Open with "why `x++` breaks across threads" + `std::atomic<int>` simple counter, then layer on `memory_order_relaxed` / `acquire` / `release` / `seq_cst` and false sharing.    |

---

## 4. Proposed UI/UX Additions (Static-Site Compatible)

To support beginners reading technical docs without cluttering the prose:

### 1. Interactive Term Meaning Box (Glossary Popover)

- **Behavior:** Technical terms (e.g., `POSIX`, `RAII`, `UB`, `ABI`, `vtable`, `SSO`, `TOCTOU`) are rendered as subtle underlined terms. Clicking or hovering opens a small definition box with a 1–2 sentence plain-English meaning.
- **Data source:** A centralized typed dictionary (e.g., `src/data/glossary.ts`) so definitions stay consistent across all pages.

### 2. Toast Notifications & User Settings

- **Settings UI:** A small settings popover/panel (persisted in `localStorage`, zero backend needed) letting the reader configure:
  - **Term box trigger & position:** Hover vs. Click, and where the meaning box appears (floating popover near term, or fixed bottom-corner card).
  - **Toasts:** Toggle toasts on/off, and set toast duration (e.g., `2s`, `4s`, `6s`) for UI feedback (such as _"Settings saved"_, _"Code copied"_, or _"Glossary mode updated"_).

---

## 5. Recommended Execution Order

Do **one focused batch at a time** so every page gets proper depth and review:

1. **Batch 1 (UI Foundation):** Build the Glossary Term Popover + Toast & Settings system first so new/rewritten pages can use term annotations immediately.
2. **Batch 2 (`cpp/fundamentals/`):** Rewrite/split the 6 fundamentals pages into 8 deep, two-layer pages.
3. **Batch 3 (`cpp/standard-library/` — Core):** Split & expand `containers-and-views`, `vocabulary-types`, `filesystem`, and `functional`.
4. **Batch 4 (`cpp/standard-library/` — Remaining):** Split & expand `iostream`, `algorithms`, `chrono`, `memory`, `strings-and-charconv`, `type-traits-and-concepts`, and `ranges`.
5. **Batch 5 (`cpp/concurrency/`):** Split `threads.mdx` and restructure `atomics.mdx`.
