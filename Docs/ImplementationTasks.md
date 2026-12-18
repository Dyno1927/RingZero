# Ring0 Implementation Tasks

Task IDs follow `R{phase}-{AREA}-{number}`. Every task lists ownership (one output-file set per task — no two tasks own the same output file), dependencies, and whether it can run in parallel with sibling tasks.

---

## Phase 0 — Foundation (must complete first; everything else depends on it)

### R0-FOUNDATION-001
- **Objective:** Finalize and lock `RING0_WRITING_STANDARD.md` as the binding standard; resolve the Tier B scope question (keywords pages: glossary or full tutorials?) before any keyword-page work starts.
- **Priority:** Critical
- **Phase:** 0
- **Input files:** `RING0_WRITING_STANDARD.md`, `cpp/keywords/*.mdx` (5 files, read-only for scoping)
- **Output files:** A short addendum to `RING0_WRITING_STANDARD.md` recording the scope decision, OR a one-paragraph decision note if the standard is accepted as-is.
- **Exact scope of changes:** Decision only, not content rewriting.
- **Dependencies:** None.
- **Assigned file ownership:** `RING0_WRITING_STANDARD.md` (append-only for this task).
- **Parallel:** No — all later tasks depend on this.
- **Technical verification requirements:** None.
- **Editorial verification requirements:** The decision must be unambiguous enough that R2-CPP-KEYWORDS-* tasks (below) can proceed without re-litigating scope.
- **Acceptance criteria:** A documented decision exists stating whether `cpp/keywords/*` pages are (a) kept as compact glossary-style references with a stated scope boundary, or (b) expanded to full tutorial depth each, with a target line-count range either way.

### R0-FOUNDATION-002
- **Objective:** Establish the target directory tree (Part V of the main spec) as a committed document other tasks can build against.
- **Priority:** Critical
- **Phase:** 0
- **Output files:** Target hierarchy section of `RING0_DOCUMENTATION_AUDIT_AND_IMPLEMENTATION_SPEC.md` (§12), treated as locked once this task closes.
- **Dependencies:** None.
- **Parallel:** No.
- **Acceptance criteria:** Every file in `RING0_DOCUMENTATION_INVENTORY.md` has a corresponding target path (same path if unchanged, new path if relocated/split/merged).

---

## Phase 1 — Concurrency Rebuild (Tier A, highest risk)

All tasks in this phase may run in **parallel with each other** (each owns distinct output files) but **not before Phase 0 closes**, since the split boundaries depend on R0-FOUNDATION-002's locked target tree.

### R1-CONC-001 — Split `atomics.mdx` into the atomics series
- **Objective:** Replace the single 69-line `cpp/concurrency/atomics.mdx` with a properly scoped multi-article treatment of C++ atomics and memory models.
- **Priority:** Critical
- **Phase:** 1
- **Input files:** `cpp/concurrency/atomics.mdx` (current content, to be superseded)
- **Output files (new, distinct ownership per sub-task if split across agents):**
  - `cpp/concurrency/atomics-fundamentals.mdx` — atomic types, basic load/store/fetch_add, why `counter++` is unsafe across threads
  - `cpp/concurrency/memory-ordering.mdx` — relaxed, acquire/release, acq_rel, seq_cst; release sequences; synchronizes-with; happens-before (C++20's "strongly happens-before" distinction)
  - `cpp/concurrency/compare-exchange.mdx` — `compare_exchange_weak` vs `_strong`, spurious failure, ABA problem, lock-free stack/queue sketch
  - `cpp/concurrency/false-sharing-and-performance.mdx` — cache-line contention, `std::hardware_destructive_interference_size`, padding strategies
  - `cpp/concurrency/concurrency-pitfalls.mdx` — common misuses: assuming seq_cst-by-default is "safe enough," mixing atomic and non-atomic access to the same object, out-of-thin-air value myths with relaxed ordering
- **Dependencies:** R0-FOUNDATION-002 (path confirmed in target tree).
- **Assigned file ownership:** One agent per output file is acceptable since each is independently scoped; no file overlap.
- **Parallel:** Yes, across the 5 output files.
- **Technical verification requirements:** Memory-ordering semantics must be checked against the C++ standard's atomics clause and cppreference's `std::memory_order` page (verified during this audit — see main spec §9.1 for the citation). Release-sequence and happens-before wording especially must not be loosely paraphrased; this is exactly where oversimplification causes real bugs.
- **Editorial verification requirements:** Per `RING0_WRITING_STANDARD.md` §5 — explicit standard/implementation-defined/UB tagging throughout.
- **Acceptance criteria:**
  - Every memory_order enumerator is covered with a correct definition and a concrete example of a bug it prevents or allows.
  - Release sequence and synchronizes-with are explained, not just named.
  - At least one example demonstrates incorrect assumption of total ordering under relaxed memory order.
  - All five articles cross-link to each other and to `cpp/concurrency/threads.mdx` and `cpp/concurrency/mutexes-and-locks.mdx`.

### R1-CONC-002 — Rewrite and expand `threads.mdx`
- **Objective:** Expand the 42-line threads article into adequate coverage of `std::thread`/`std::jthread`.
- **Priority:** Critical
- **Phase:** 1
- **Input files:** `cpp/concurrency/threads.mdx` (current)
- **Output files:** `cpp/concurrency/threads.mdx` (rewritten in place — no split needed, this topic fits one article once properly expanded)
- **Dependencies:** R0-FOUNDATION-002
- **Parallel:** Yes (independent of R1-CONC-001, -003)
- **Target article specification:**
  - **Learning objectives:** reader can correctly create, pass arguments to, join/detach, and cancel a thread; understands the OS cost of thread creation; understands exception-safety implications of thread lifetimes.
  - **Topics to add beyond current content:**
    - `std::stop_callback` and interruptible `condition_variable_any::wait` (currently mentioned as a `jthread` feature but never demonstrated — verified gap, see main spec §9.2)
    - Thread-local storage (`thread_local`) and its interaction with thread lifetime
    - Exception propagation: what happens when the thread function throws and is never caught (verified: `std::terminate`, consistent with current content, but not stated for the exception case specifically, only the unjoined-destructor case)
    - Oversubscription cost and when `hardware_concurrency()` guidance actually matters
    - Thread naming/stack-size hints (`std::thread::name_hint`, `std::thread::stack_size_hint` — note: these are proposed/recent additions; verify exact standard version before publishing, flagged `[VERIFY]`)
  - **Common misconceptions to correct:** "detach is safe to use freely" (it isn't — detached threads accessing freed stack-local data is a common UAF source); "jthread fixes all my lifetime problems" (it only automates join, not data races).
- **Code requirements:** At least one example must actually use `stop_token`/`stop_callback` together, since the current file names the feature without demonstrating it.
- **Acceptance criteria:** Covers all bullets above; cross-links to the new atomics series and to `mutexes-and-locks.mdx`.

### R1-CONC-003 — Rewrite and expand `mutexes-and-locks.mdx`
- **Objective:** Expand the 54-line mutex/condition-variable article.
- **Priority:** Critical
- **Phase:** 1
- **Output files:** `cpp/concurrency/mutexes-and-locks.mdx` (rewritten in place)
- **Dependencies:** R0-FOUNDATION-002
- **Parallel:** Yes
- **Target article specification:**
  - Add: `std::recursive_mutex`, `std::timed_mutex` family, `std::shared_mutex`/reader-writer locking, `std::lock_guard` vs `scoped_lock` vs `unique_lock` (currently only scoped_lock and unique_lock are mentioned — lock_guard is the simplest and most common case and is missing entirely)
  - Expand the futex explanation (currently one bullet) into an actual explanation of the uncontended-fast-path / contended-slow-path distinction and why it matters for critical-section sizing advice already present in the file
  - Add a worked deadlock example (not just the lock-order-inversion description) showing two threads actually deadlocking, then the `scoped_lock`-with-multiple-mutexes fix applied to that exact example
- **Acceptance criteria:** All five lock types in the standard library's mutex family are at least mentioned with correct use cases; the deadlock example is concrete and runnable; cross-links to `threads.mdx` and the new atomics series.

---

## Phase 2 — Standard Library Thin-File Rebuild (Tier A remainder)

All tasks below may run in parallel with each other and with Phase 1, since they touch disjoint files. They depend only on R0-FOUNDATION-001/002.

### R2-CPP-STDLIB-001
- **Objective:** Rewrite `cpp/standard-library/concepts.mdx` (35→target ~120+ lines)
- **Output files:** `cpp/standard-library/concepts.mdx`
- **Target spec:** Add: multiple worked `requires` clause examples beyond a single trivial one, concept composition (`&&`/`||` of concepts), standard library concepts (`std::integral`, `std::copyable`, etc.) as a table, and the actual compile-error-quality improvement concepts provide over SFINAE (show a real SFINAE error message vs. a concept-based one).
- **Acceptance criteria:** Reader can write a custom concept, not just use `requires` syntactically.

### R2-CPP-STDLIB-002
- **Objective:** Rewrite `cpp/standard-library/bit.mdx` (36→target ~100+ lines)
- **Output files:** `cpp/standard-library/bit.mdx`
- **Target spec:** Add: `std::bit_cast` vs. `reinterpret_cast`/`memcpy` (why bit_cast is the only standard-legal type-punning route pre-C++20 workarounds), `std::endian` detection patterns, `std::popcount`/`std::countl_zero` real use cases (e.g., bitset-based allocators), and explicit note that these replace specific non-portable compiler builtins (`__builtin_popcount`, etc.) with portable equivalents.
- **Acceptance criteria:** Reader understands bit_cast's legality argument, not just its syntax.

### R2-CPP-STDLIB-003
- **Objective:** Rewrite `cpp/standard-library/type-traits.mdx` (40→target ~120+ lines)
- **Output files:** `cpp/standard-library/type-traits.mdx`
- **Target spec:** Expand beyond `is_trivially_copyable`/`if constexpr` into a broader trait taxonomy table (type relationships, type properties, type transformations), a real `if constexpr` branch-selection example solving an actual problem (e.g., a generic serializer choosing memcpy vs. field-by-field based on triviality), and `std::enable_if` as historical context for why concepts (cross-link to R2-CPP-STDLIB-001) superseded it.
- **Acceptance criteria:** Reader can look up "what trait do I need for X" via the taxonomy table.

### R2-CPP-STDLIB-004
- **Objective:** Rewrite `cpp/standard-library/ranges.mdx` (42→target ~120+ lines)
- **Output files:** `cpp/standard-library/ranges.mdx`
- **Target spec:** Add: a multi-stage pipeline example (`views::filter | views::transform | views::take`), explicit laziness demonstration (show that a transform isn't applied until iterated), sentinel vs. iterator-pair distinction, and the dangling-view footgun (returning a view over a temporary) as a concrete broken example plus fix.
- **Acceptance criteria:** Reader can build and reason about a lazy pipeline, and can identify the dangling-view mistake in code.

### R2-CPP-STDLIB-005
- **Objective:** Rewrite `cpp/standard-library/memory.mdx` (46→target ~140+ lines)
- **Output files:** `cpp/standard-library/memory.mdx`
- **Target spec:** Expand custom allocators beyond naming `pmr::monotonic_buffer_resource` into: the full `std::pmr` resource hierarchy, a worked example using a monotonic buffer with a `pmr::vector`, `std::construct_at`/`std::destroy_at` for placement-new-adjacent low-level object lifetime control, and `std::launder` with a concrete example of the aliasing problem it solves (union-based reinterpretation after placement-new).
- **Acceptance criteria:** Reader understands when a custom allocator is worth the complexity, with a working `pmr` example.

### R2-CPP-STDLIB-006
- **Objective:** Rewrite `cpp/standard-library/chrono.mdx` (47→target ~110+ lines)
- **Output files:** `cpp/standard-library/chrono.mdx`
- **Target spec:** Add: `duration`/`time_point` arithmetic and casting rules (narrowing cast requirements), calendar/timezone support (C++20 additions — `std::chrono::year_month_day` etc.) at least at overview level, and a benchmarking idiom using `steady_clock` with correct warm-up/repeat-count guidance (not just "use steady_clock for benchmarking").
- **Acceptance criteria:** Reader can correctly convert between duration types and avoid the common system_clock-for-benchmarking mistake with an explanation of *why* it's wrong (NTP adjustments), not just that it is.

### R2-CPP-STDLIB-007
- **Objective:** Rewrite `cpp/standard-library/charconv.mdx` (48→target ~90+ lines)
- **Output files:** `cpp/standard-library/charconv.mdx`
- **Target spec:** Add: error handling via the returned `std::errc` (currently likely glossed over at this length), round-trip guarantees (`to_chars`/`from_chars` shortest round-trippable representation), and a direct performance comparison against `sprintf`/`std::to_string` with the actual reasons (locale, allocation) stated, not just asserted.
- **Acceptance criteria:** Reader handles the error path correctly, not just the happy path.

### R2-CPP-STDLIB-008
- **Objective:** Rewrite `cpp/standard-library/string.mdx` (64→target ~130+ lines)
- **Output files:** `cpp/standard-library/string.mdx`
- **Target spec:** Expand SSO coverage with the actual size threshold caveat (SSO buffer size is implementation-defined — libstdc++, libc++, and MSVC STL differ; verify current threshold values per implementation, flagged `[VERIFY]`), add `std::string` vs `std::string_view` decision guidance cross-linked to `string-view.mdx`, and cover `reserve`/`shrink_to_fit` capacity management.
- **Acceptance criteria:** Reader does not come away believing SSO threshold is a standard guarantee.

---

## Phase 3 — Scope Decision Follow-Through (Keywords)

### R3-CPP-KEYWORDS-001 (conditional on R0-FOUNDATION-001's decision)
- **Objective:** Execute whichever scope decision Phase 0 recorded — either tighten the 5 keyword files into an explicitly-labeled compact reference (add a one-line scope banner: "This is a compact reference; see linked articles for full treatment") or expand each to full tutorial depth.
- **Output files:** `cpp/keywords/*.mdx` (5 files; can be split one-task-per-file for parallelism)
- **Dependencies:** R0-FOUNDATION-001
- **Parallel:** Yes, across the 5 files.
- **Acceptance criteria:** Depends on the chosen scope; either way, the files must no longer silently imply full coverage they don't provide.

---

## Phase 4 — Integration

### R4-INTEGRATION-001
- **Objective:** Update all internal links affected by the atomics split (R1-CONC-001) and any keyword-file path changes.
- **Dependencies:** R1-CONC-001, R3-CPP-KEYWORDS-001, and all Phase 1/2 rewrites complete.
- **Parallel:** No — must run after all content changes land, to catch every link.
- **Output files:** Any file containing a link to `cpp/concurrency/atomics.mdx` or a renamed keywords path (search required at execution time; this audit cannot enumerate current inbound links without live grep access at implementation time, but the Roadmaps and Projects pages are known candidates given their concurrency cross-references).
- **Acceptance criteria:** No broken internal links remain; `cpp/concurrency/atomics.mdx` either redirects/is removed in favor of the 5-article split with its former inbound links retargeted, or is kept as a short index page linking to the 5 new articles (recommended — avoids link rot for any external bookmarks).

### R4-INTEGRATION-002
- **Objective:** Verify the Projects tier (Tier D) prerequisite chain now holds — specifically that `projects/cpp-task-scheduler.mdx` and `projects/thread-pool.mdx` correctly link to the now-adequate concurrency fundamentals rather than the old thin versions.
- **Dependencies:** R1-CONC-001, R1-CONC-002, R1-CONC-003.
- **Parallel:** No — depends on Phase 1 completion.
- **Acceptance criteria:** Both project pages' "Before you start" prerequisite links resolve to the rewritten articles.

---

## Phase 5 — Quality Assurance

### R5-QA-001 — Technical verification pass
- **Objective:** Re-verify every `[VERIFY]` tag recorded in `RING0_DOCUMENTATION_INVENTORY.md` against current authoritative sources at implementation time (standards drift and library version changes mean this audit's verification can go stale).
- **Dependencies:** All content tasks complete.
- **Parallel:** Can be split per `[VERIFY]` tag across agents.
- **Acceptance criteria:** Each `[VERIFY]` item has a recorded resolution (confirmed correct / corrected / marked as version-dependent with the version stated).

### R5-QA-002 — Compile check
- **Objective:** Every code example in rewritten/new files compiles under its stated standard and (where relevant) platform.
- **Dependencies:** All content tasks complete.
- **Acceptance criteria:** 100% of code blocks in touched files compile cleanly or are explicitly marked as non-compiling fragments.

### R5-QA-003 — Final editorial pass against `RING0_WRITING_STANDARD.md`
- **Objective:** Apply the quality gates in the writing standard's §7 to every touched file.
- **Dependencies:** R5-QA-001, R5-QA-002 (technical and compile correctness must be settled before final editorial sign-off, per the standard's stated review order).
- **Acceptance criteria:** No file fails a Phase 5 quality gate.
