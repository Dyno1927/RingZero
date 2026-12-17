import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// https://astro.build/config
export default defineConfig({
  ...(process.env.SITE_URL ? { site: process.env.SITE_URL } : {}),
  base: process.env.BASE_PATH ?? "/",
  output: "static",
  integrations: [
    starlight({
      title: "Ring 0",
      description:
        "Systems programming, explained from the metal up. C and C++ internals, memory, and OS interfaces.",
      favicon: "/favicon.svg",
      disable404Route: true,
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/Dyno1927/RingZero",
        },
      ],
      customCss: ["./src/styles/custom.css"],
      pagination: true,
      expressiveCode: {
        themes: ["github-dark", "github-light"],
        defaultProps: {
          wrap: false,
        },
      },
      components: {
        ThemeSelect: "./src/components/ThemeSelect.astro",
      },
      sidebar: [
        {
          label: "Start here",
          items: [
            { label: "Ring 0 overview", slug: "" },
            { label: "Learning C", slug: "roadmaps/learning-c" },
            { label: "Modern C++ for Systems", slug: "roadmaps/modern-cpp" },
          ],
        },
        {
          label: "C",
          collapsed: true,
          items: [
            {
              label: "Fundamentals",
              collapsed: true,
              items: [
                {
                  label: "Variables & Types",
                  slug: "c/fundamentals/variables-and-types",
                },
                {
                  label: "Operators & Expressions",
                  slug: "c/fundamentals/operators-and-expressions",
                },
                {
                  label: "Control Flow & Loops",
                  slug: "c/fundamentals/control-flow",
                },
                {
                  label: "Functions & Linkage",
                  slug: "c/fundamentals/functions",
                },
                { label: "Pointers", slug: "c/fundamentals/pointers" },
                { label: "Arrays", slug: "c/fundamentals/arrays" },
                { label: "Strings", slug: "c/fundamentals/strings" },
                { label: "Structures", slug: "c/fundamentals/structures" },
                {
                  label: "Enums & Unions",
                  slug: "c/fundamentals/enums-and-unions",
                },
                {
                  label: "Preprocessor & Macros",
                  slug: "c/fundamentals/preprocessor-and-macros",
                },
              ],
            },
            {
              label: "Memory",
              collapsed: true,
              items: [
                { label: "The malloc Family", slug: "c/memory/malloc-family" },
                {
                  label: "Dangling Pointers & UAF",
                  slug: "c/memory/dangling-pointers",
                },
              ],
            },
            {
              label: "Standard Library",
              collapsed: true,
              items: [
                {
                  label: "<stdio.h> & Streams",
                  slug: "c/standard-library/stdio",
                },
                {
                  label: "<stdlib.h> & Process Utilities",
                  slug: "c/standard-library/stdlib",
                },
                {
                  label: "<string.h> & Byte Blocks",
                  slug: "c/standard-library/string",
                },
                {
                  label: "<stdint.h> & Data Models",
                  slug: "c/standard-library/stdint-and-types",
                },
                {
                  label: "<errno.h> & Error Handling",
                  slug: "c/standard-library/errno-and-errors",
                },
              ],
            },
            {
              label: "Advanced Systems C",
              collapsed: true,
              items: [
                {
                  label: "Bitfields & Endianness",
                  slug: "c/advanced/bitfields-and-endianness",
                },
                {
                  label: "Inline Assembly (asm)",
                  slug: "c/advanced/inline-assembly",
                },
                {
                  label: "VLAs vs Stack Allocation",
                  slug: "c/advanced/stack-allocation",
                },
              ],
            },
          ],
        },
        {
          label: "C++",
          collapsed: true,
          items: [
            {
              label: "Fundamentals",
              collapsed: true,
              items: [
                {
                  label: "Moving from C to C++",
                  slug: "cpp/fundamentals/c-to-cpp",
                },
                {
                  label: "Classes & Objects",
                  slug: "cpp/fundamentals/classes",
                },
                { label: "RAII & Lifetimes", slug: "cpp/fundamentals/raii" },
                {
                  label: "std::unique_ptr & Exclusive Ownership",
                  slug: "cpp/fundamentals/unique-ptr",
                },
                {
                  label: "std::shared_ptr & std::weak_ptr",
                  slug: "cpp/fundamentals/shared-and-weak-ptr",
                },
                {
                  label: "Templates: Basics & Instantiation",
                  slug: "cpp/fundamentals/templates-basics",
                },
                {
                  label: "Templates: Variadics & Metaprogramming",
                  slug: "cpp/fundamentals/templates-metaprogramming",
                },
                {
                  label: "Polymorphism & Virtual Dispatch",
                  slug: "cpp/fundamentals/polymorphism",
                },
              ],
            },
            {
              label: "Standard Library",
              collapsed: true,
              items: [
                {
                  label: "<iostream> & Stream Buffering",
                  slug: "cpp/standard-library/iostream",
                },
                {
                  label: "<format> & Type-Safe Formatting",
                  slug: "cpp/standard-library/format",
                },
                {
                  label: "Lambdas & Captures",
                  slug: "cpp/standard-library/lambdas",
                },
                {
                  label: "std::function, SBO & std::invoke",
                  slug: "cpp/standard-library/function-wrappers",
                },
                {
                  label: "std::vector & Dynamic Arrays",
                  slug: "cpp/standard-library/vector",
                },
                {
                  label: "std::string_view & Zero-Copy Slices",
                  slug: "cpp/standard-library/string-view",
                },
                {
                  label: "std::span & Contiguous Buffers",
                  slug: "cpp/standard-library/span",
                },
                {
                  label: "<algorithm> & Searching/Sorting",
                  slug: "cpp/standard-library/algorithms",
                },
                {
                  label: "<execution> & Parallel Algorithms",
                  slug: "cpp/standard-library/execution-policies",
                },
                {
                  label: "<chrono> & Time Models",
                  slug: "cpp/standard-library/chrono",
                },
                {
                  label: "std::optional & Nullable Values",
                  slug: "cpp/standard-library/optional",
                },
                {
                  label: "std::variant & Type-Safe Unions",
                  slug: "cpp/standard-library/variant",
                },
                {
                  label: "std::expected & Exception-Free Errors",
                  slug: "cpp/standard-library/expected",
                },
                {
                  label: "std::filesystem::path & Status",
                  slug: "cpp/standard-library/filesystem-paths",
                },
                {
                  label: "std::filesystem: Iteration & Ops",
                  slug: "cpp/standard-library/filesystem-operations",
                },
                {
                  label: "<memory> & Allocator Internals",
                  slug: "cpp/standard-library/memory",
                },
                {
                  label: "std::string & SSO Internals",
                  slug: "cpp/standard-library/string",
                },
                {
                  label: "<charconv> & Zero-Alloc Parsing",
                  slug: "cpp/standard-library/charconv",
                },
                {
                  label: "<type_traits> & Compile-Time Checks",
                  slug: "cpp/standard-library/type-traits",
                },
                {
                  label: "<concepts> & Template Constraints",
                  slug: "cpp/standard-library/concepts",
                },
                {
                  label: "<bit> & Bitwise Primitives",
                  slug: "cpp/standard-library/bit",
                },
                {
                  label: "<ranges> & Lazy Views",
                  slug: "cpp/standard-library/ranges",
                },
              ],
            },
            {
              label: "Concurrency",
              collapsed: true,
              items: [
                {
                  label: "Threads & std::jthread",
                  slug: "cpp/concurrency/threads",
                },
                {
                  label: "Mutexes, Locks & Condition Variables",
                  slug: "cpp/concurrency/mutexes-and-locks",
                },
                {
                  label: "Atomics & Memory Models",
                  slug: "cpp/concurrency/atomics",
                },
              ],
            },
            {
              label: "Keywords",
              collapsed: true,
              items: [
                {
                  label: "Types, Qualifiers & Storage",
                  slug: "cpp/keywords/types-and-storage",
                },
                {
                  label: "Control Flow & Exceptions",
                  slug: "cpp/keywords/control-flow-and-exceptions",
                },
                {
                  label: "Classes, OOP & Memory",
                  slug: "cpp/keywords/classes-and-oop",
                },
                {
                  label: "Templates, Concepts & Compile-Time",
                  slug: "cpp/keywords/templates-concepts-and-compile-time",
                },
                {
                  label: "Casts, Coroutines & Operator Tokens",
                  slug: "cpp/keywords/casts-operators-and-coroutines",
                },
              ],
            },
          ],
        },
        {
          label: "Roadmaps",
          collapsed: true,
          items: [
            { label: "Learning C", slug: "roadmaps/learning-c" },
            { label: "Modern C++ for Systems", slug: "roadmaps/modern-cpp" },
          ],
        },
        {
          label: "Libraries",
          collapsed: true,
          items: [
            { label: "libcurl", slug: "libraries/libcurl" },
            { label: "zlib", slug: "libraries/zlib" },
          ],
        },
        {
          label: "APIs & SDKs",
          collapsed: true,
          items: [
            { label: "POSIX File I/O", slug: "apis/posix-file-io" },
            { label: "POSIX Berkeley Sockets", slug: "apis/posix-sockets" },
            { label: "Linux epoll", slug: "apis/epoll" },
          ],
        },
        {
          label: "Projects",
          collapsed: true,
          items: [
            { label: "CLI Task Manager", slug: "projects/cli-task-manager" },
            { label: "Thread Pool", slug: "projects/thread-pool" },
            { label: "Arena Allocator", slug: "projects/arena-allocator" },
            {
              label: "Concurrent Task Scheduler",
              slug: "projects/cpp-task-scheduler",
            },
          ],
        },
        {
          label: "Architecture Roadmap",
          slug: "planned",
        },
      ],
    }),
  ],
});
