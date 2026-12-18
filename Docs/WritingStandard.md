# Ring0 Editorial & Technical Writing Standard

This standard governs every article written or rewritten for Ring0. It is a reusable rulebook for implementation agents — not a one-time checklist for this audit.

## 1. Voice and Tone

Write as a knowledgeable systems programmer explaining something to a capable peer, not as a tutorial narrator performing enthusiasm.

- **Do:** state what a thing is, why it exists, and where it bites people, in that order.
- **Don't:** open with a generic framing sentence ("In the world of modern C++, templates play a crucial role..."). Every article's first sentence must contain a real technical claim, not scene-setting.
- **Do:** introduce a term the first time it's used, inline, briefly — "a *release sequence* (the run of writes to the same atomic that a later acquire can observe)" — rather than deferring to a glossary link with no inline gloss.
- **Don't:** use filler intensifiers ("powerful", "essential", "crucial", "important to note") as a substitute for explaining *why* something is powerful/essential. If you can delete the adjective and the sentence loses no information, delete it.

## 2. Explanations vs. Definitions

A definition restates a term. An explanation builds a mental model. Ring0 requires explanations.

For a load-bearing concept (one other articles depend on), cover what applies from:
1. What it is.
2. What problem it solves / why it exists.
3. Why it matters specifically in systems programming (not generic CS).
4. How it works at the right abstraction level for the article's placement in the learning path.
5. How it connects to concepts already introduced.
6. Where/when it's actually used in real code.
7. Its limitations, trade-offs, or failure modes.

Not every concept needs all seven — a `<charconv>` article doesn't need a "why it matters in systems programming" essay, because the motivation (avoid locale/allocation overhead) is one sentence. Apply judgment; don't template this list into every page as mandatory subheadings.

**Weak definition example (observed pattern in Tier A files):**
> "A thread is an independent path of execution inside your program."

This is correct but inert — it doesn't tell the reader anything they couldn't guess from the word "thread." A stronger version connects to cost and OS reality:

> "A thread is a separate path of execution that the OS schedules independently, but unlike a process it shares the parent's address space — so two threads can see each other's heap and globals without IPC, at the cost of needing explicit synchronization for anything they both touch."

The second version earns its sentence by telling the reader something that changes what they do next (synchronization is now necessary because of the shared address space, not an arbitrary rule).

## 3. Structure

- Headings must describe actual content ("Release Sequences and Why `fetch_add` Chains Don't Need Separate Acquires" beats "Advanced Usage").
- Use bullet lists only where the content is genuinely a list (steps, enumerable options, a set of pitfalls). Do not use bullets to avoid writing connected prose for something that is actually a causal chain or an argument — that content needs paragraphs.
- Don't force every article into an identical "Layer 1 / Layer 2" or "Overview / Example / Mistakes / Internals" template regardless of what the topic needs. The existing `Layer 1: Plain-English / Layer 2: Systems Internals` pattern works reasonably for some concurrency primitives but becomes a straitjacket when a topic (like memory ordering) doesn't cleanly split into "simple version" and "internals version" — the whole topic *is* the internals.
- No redundant "In summary..." section that restates the article's own headings. If a long article needs a recap, the recap must add something (a decision table, a checklist of what to verify in your own code) rather than re-narrate.

## 4. Code Examples

- Every example must state its assumed language standard and platform where either affects correctness (e.g., `std::jthread` requires C++20 and a standard library with `__cpp_lib_jthread` defined; GNU inline asm syntax is non-standard and GCC/Clang-specific).
- Every example must compile as shown, or be explicitly marked as a fragment with `// ...` and stated prerequisites.
- Do not include a code block whose behavior depends on unstated conditions (e.g., showing `malloc`/`free` timing numbers without stating allocator, glibc version, or that numbers are illustrative, not guaranteed).
- Prefer the smallest example that isolates the concept over a larger "realistic" program that buries the concept in incidental complexity. Ring0's project pages are the place for realistic/large examples; concept pages should isolate.
- State expected output where output is deterministic. Where output is non-deterministic (thread interleaving, allocator addresses), say so explicitly rather than showing one possible output as if it were the only one.

## 5. Technical Rigor

- Every claim about behavior must be attributed to the correct category: standard-guaranteed, implementation-defined, unspecified, undefined, a compiler extension, or platform-specific. Do not state implementation-defined behavior (e.g., struct padding layout, bitfield allocation order) as if it were standard-guaranteed.
- Tag claims with the applicable language and standard version explicitly in prose, not just in a metadata chip. "In C++20, `std::jthread`..." not just a `C++20` badge the reader might not read.
- Never apply a C rule to C++ or vice versa by default. Where a construct exists in both (e.g., `struct`), state explicitly where behavior differs (C structs are not classes, have no access control or member functions; this must never be implied as "basically the same").
- Cite sources for non-obvious or disputed claims: official standard text/committee drafts, GCC/Clang/MSVC documentation, POSIX.1 text, or vendor platform docs. cppreference is an acceptable secondary source for quick verification but should not be the only source cited for a claim central to the article.
- If a claim cannot be verified during writing, the article must say so explicitly ("this is believed to be true for glibc ≥ 2.26 but should be verified against the installed libc's documentation") rather than asserting it as universal fact.

## 6. Article Completeness

- Depth matches topic complexity, not a target word count. A `<charconv>` page can reasonably be short; `std::atomic` memory ordering cannot.
- Establish prerequisites explicitly at the top of the article ("Before this: pointers, structs. This article assumes you can read `T*` syntax without translating it") rather than silently assuming them.
- Link forward and backward to directly related articles by title and path, not just "see also" with no context for why that link matters.
- Don't duplicate an explanation that already exists in a prerequisite article — link to it. If two articles currently both fully re-explain the same concept (e.g., both `malloc-family.mdx` and `arena-allocator.mdx` explaining heap fragmentation from scratch), consolidate the explanation into the more foundational article and have the other reference it.

## 7. Quality Gates (what makes an article publishable)

**Rejected if:**
- A claim is stated as standard-guaranteed when it's actually implementation-defined, unspecified, or undefined.
- A code example doesn't compile under its stated standard/platform assumptions.
- A heading's content doesn't match what the heading promises.
- The article is templated to a fixed structure that doesn't fit its actual content, at the expense of the explanation.
- A central concept (memory ordering in an atomics article, ownership in a smart-pointer article) gets less space than a tangential one.

**Accepted if:**
- Every concept the article's own prerequisites list implies is actually used correctly, not just referenced.
- A reader who has done the listed prerequisites and nothing else can follow the article without unexplained jumps.
- Every non-trivial technical claim is attributed correctly to standard/implementation-defined/UB/extension/platform, with a source for anything non-obvious.
- Code compiles as shown or is explicitly marked as a fragment.
- The article does not repeat material already fully covered in a linked prerequisite.

Reviewers checking these gates should check them in this order: technical correctness first (a well-written wrong explanation is worse than a plain correct one), then completeness against the topic's actual scope, then editorial polish last.
