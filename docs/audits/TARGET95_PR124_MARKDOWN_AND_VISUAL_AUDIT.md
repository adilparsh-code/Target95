# PR #124 — Markdown code-fence regression, fix and visual renderer audit

Date: 7 December 2026
Branch: `fix/pr-124-markdown` (based on the PR #124 head `7f84c2e8`, which is based on `main` `fbd34178`)
Scope: fix the two failing Markdown tests, audit the chapter visual renderer. No merges, no deployment,
no production configuration change.

---

## 1. What failed

Command: `node --test test/phase2a-markdown-codefence.test.mjs` → exit 1, 2 failures.

### Failure A — "Markdown Introduction examples are not misclassified as programming practice"

```
assert.deepEqual(programming, { easy: [], medium: [], hard: [] });
actual:   { easy: [3 items], medium: [4 items], hard: [2 items] }
expected: { easy: [], medium: [], hard: [] }
```

The chapter that this test reads (`docs/02_Academic/Introduction_to_Java_Class9.md`) authors a real
`## Programming Questions` section at line 1104 with `### Basic Level Programs (5 marks each, 3 questions)`,
`### Intermediate Level Programs (8 marks each, 2 questions)` and `### Advanced Level Program (10 marks, 1 question)`.
Asserting "zero programming questions" for that chapter contradicts the content and contradicts the second
test in the same file, which requires an explicit `## Programming Questions` section to produce cards.
The assertion was wrong, not the scoping.

### Failure B — "explicit Programming section code fences still become programming questions"

```
TypeError: Cannot read properties of undefined (reading 'examples')
at test/phase2a-markdown-codefence.test.mjs:47
```

`parseMarkdownContent(markdown)` returns the parsed chapter object itself; the test destructured
`{ content }` from it, so `content` was `undefined`. The fixture also fenced its code with `~~~`, which the
parser did not recognise at all (both `extractCodeBlocks` and the new programming scanner tested only for
```` ``` ````).

---

## 2. The contract the parser now implements

| Surface | Contract |
| --- | --- |
| `parseMarkdownContent(markdown)` | Markdown in, normalized chapter content out — the same object `getMarkdownChapterContent().content` exposes. |
| `getMarkdownChapterContent(slug)` | `{ content, source }`; `null` when the slug has no registered file. |
| `content.examples` | Code fences authored in theory/definition/example sections, plus `### Example` bodies. **Never** fences from a programming-practice section. |
| `content.programmingQuestions` | `{ easy, medium, hard }`. Only fences authored inside a top-level `## Programming Questions` / `## Programming Practice` / `## Coding Practice` / `## Practice Programs` section. |
| Difficulty bucket | Nearest `###` heading inside that section: `basic`/`easy` → easy, `advanced`/`hard`/`difficult` → hard, otherwise medium. |
| Code fence | `` ``` `` **or** `~~~` (CommonMark allows both). |
| Card shape | `{ id: "md-programming-<level>-<n>", title: "<Level> Programming Practice", code }`. |

Semantics intentionally unchanged from the pre-PR behaviour: one card per authored fence inside the
programming section. A question that ships both an illustration/output fence and a solution fence still
yields two cards, which is why the Introduction chapter legitimately produces 3 easy / 4 medium / 2 hard
(3 basic programs; 2 intermediate questions carrying a pattern fence plus a broken + corrected pair;
1 advanced program plus its output fence). Changing that to one card per question would require parsing
`**Solution:**` conventions — a separate change, not a regression fix, so it was not done here.

---

## 3. Root causes and what changed

| # | Root cause | Change |
| --- | --- | --- |
| 1 | Test asserted the Introduction chapter has no programming questions, which its own Markdown contradicts. | Replaced the impossible assertion with the authored structure (3/4/2) plus leakage assertions: a theory sample (`class HelloWorld`) must never appear as a card, and no card may be duplicated into `examples`. |
| 2 | Test destructured `{ content }` from a function that returns content. | `const content = markdown.parseMarkdownContent(fixture)`; every assertion kept. |
| 3 | Tilde fences (`~~~`) invisible to the parser, so titled fixtures produced nothing. | One shared `FENCE_LINE` / `isFenceLine()` used by `extractCodeBlocks`, `extractParagraphs` and `parseProgrammingQuestions`. |
| 4 | Programming-section fences were also copied into `examples`, so an authored program rendered as both a theory example and a practice card. | `examples` collection skips any top-level section whose heading matches the programming-section pattern. |
| 5 | Export contract undocumented. | `parseMarkdownContent` carries a doc comment stating the parsed-chapter contract. |

No assertion was weakened: the two corrected assertions are strictly more specific than the versions that
were failing, and the leakage checks did not exist before.

### Files changed

- `src/lib/markdownContent.js` — fence detection helper, programming-section exclusion from `examples`, export contract comment.
- `test/phase2a-markdown-codefence.test.mjs` — corrected Introduction assertions, direct-object contract use.

---

## 4. Checks

All commands ran on `fix/pr-124-markdown` with exit codes captured (no output piping into `head`/`tail`
for the exit status).

| Check | Command | Result | Evidence |
| --- | --- | --- | --- |
| Unit tests | `npm test` | **PASS** (exit 0) | 268 tests, 265 pass, 3 skipped, 0 fail |
| Lint | `npm run lint` | **PASS** (exit 0) | no findings |
| Typecheck | `npm run typecheck` | **PASS** (exit 0) | `tsc --noEmit` on the configured JS surface |
| Academic data validation | `npm run validate:data` | **PASS** (exit 0) | 0 warnings |
| BoardPrep migration validation | `npm run validate:boardprep` | **PASS** (exit 0) | 94 published + 55 planned file-backed chapters, 21 unregistered chapter files (pre-existing warning) |
| Project validation | `npm run validate:projects` | **PASS** (exit 0) | every registered project package complete |
| CISCE AI validation | `npm run validate:cisce-ai` | **PASS** (exit 0) | ISC XI 22, ISC XII 15, ICSE IX 63, ICSE X 28 questions |
| Chapter audit | `npm run audit:chapters` | **PASS** (exit 0) | 1 pre-existing unregistered chapter-like file (`10-strings.js`) |
| Internal-link audit | `npm run audit:links` | **PASS** (exit 0) | 122 routes, 257 static links, 0 broken |
| Production build | `npm run build` | **PASS** (exit 0) | compiled successfully; 326/326 static pages |

Focused regression run: `node --test test/phase2a-markdown-codefence.test.mjs` → 2/2 pass (exit 0).

Not run: `npm run test:rules` (Firestore emulator) — unchanged by this PR and the emulator/JDK setup is not
part of this worktree's tooling; see the standing blocker recorded in the previous sprint.

---

## 5. Visual renderer audit

### 5.1 Asset-loading paths actually traced

| # | Path | Entry point | Feeds |
| --- | --- | --- | --- |
| 1 | Rich chapter content | `getChapterBySlug(slug).diagrams[]` → `normalizeDiagrams` in `src/lib/chapterContent.js` | `DiagramsSection` (8 study chapters) |
| 2 | Visual registry | `src/app/data/chapter-content/visuals/icseJavaVisualRegistry.js` (8 entries) → `normalizeDiagrams` and `DiagramsSection.getRegisteredJavaVisuals` | `DiagramsSection`; de-duplicated against path 1 by `src` |
| 3 | Markdown chapter | `chapterDiagrams` in `src/lib/markdownContent.js` (2 entries, `introduction` / `introduction-to-java`) | `DiagramsSection` |
| 4 | **Dead** | `src/app/data/icseJavaVisualRegistry.js` (object keyed by chapter, 4 chapters / 6 visuals) | Nothing imports it |

Diagram item schema in use: `{ id, type: "image", title, explanation, src, alt, caption }`, plus a
`type: "memory-model"` variant rendered by a hard-coded component. No other field is read by the renderer,
so no asset field was invented or added during this audit.

### 5.2 Capability matrix

| Capability | Verdict | Evidence |
| --- | --- | --- |
| SVG delivery | **PASS** | Rendered HTML for `/study/introduction` emits `src="/visuals/icse-java/java-platform-stack.svg"`; direct request returns `HTTP 200`, `content-type: image/svg+xml`. Next.js passes SVG through unoptimized, so the image optimizer is not on this path. |
| Raster images (PNG/JPEG/WebP) | **NOT APPLICABLE** | `public/visuals/` contains 46 files, all SVG (plus one README). No raster diagram exists, so the raster branch of `next/image` is unexercised; the component itself is the standard `next/image` path, which would route through the optimizer (PNG/JPEG are allowed there; `images.remotePatterns` only allows `images.unsplash.com` for remote sources). |
| Alt text | **PASS** | `alt={diagram.alt \|\| title}` — always non-empty. Verified in rendered HTML: `alt="Nested diagram showing JDK containing JRE…"`. Registry and rich-content entries all carry explicit `alt`. |
| Captions | **PASS** | `diagram.caption` renders under the image with a `Caption:` label. Verified twice in the rendered `/study/introduction` HTML. |
| Responsive dimensions | **PARTIAL** | Container is fluid (`w-full`, `sizes="(max-width: 768px) 100vw, 1200px"`, `h-auto`), so images do scale. But every diagram is declared `width={1200} height={700}` regardless of the asset: 42 of the 46 SVGs have an intrinsic ratio different from 12:7 (e.g. `0 0 1200 420`, `0 0 1200 560`). Space is reserved at the wrong ratio, so the rendered height shifts after load (layout shift), and `sizes` describes a 1200×700 box that rarely exists. |
| Failure state | **FAIL** | `DiagramsSection` has no `onError`, no placeholder, no fallback node and no logging. A missing or corrupt asset shows the browser's broken-image icon inside the card frame while the caption/explanation still render, so the page looks authored but incomplete. Nothing detects it (the link audit only checks route links, not `/visuals` assets). |
| Animation / motion primitive | **ABSENT** | The schema supports `type: "image"` and `type: "memory-model"` only. There is no video, GIF, Lottie or step-through animation type, and no component to render one. |

### 5.3 Visual pipeline findings

| ID | Severity | Finding | Evidence |
| --- | --- | --- | --- |
| V1 | Medium | 26 of the 46 SVG assets are not reachable from any render path (rich diagrams, live registry, Markdown diagrams). Examples: `java-bubble-sort.svg`, `java-binary-search.svg`, `java-string-memory.svg`, `java-inheritance-hierarchy.svg`, `java-encapsulation-flow.svg`. | Set difference of `public/visuals/icse-java/*.svg` against the union of the three live paths: 20 reachable, 26 unreachable. |
| V2 | Medium | 22 of the 32 study chapters render no visual at all, including `string-handling`, `strings`, `searching-sorting`, `polymorphism`, `exception-handling`, `constructors`, `custom-methods`, `library-classes`. | Per-chapter count of rich `diagrams` + registry entries. |
| V3 | Low | A second visual registry (`src/app/data/icseJavaVisualRegistry.js`, keyed `introduction`, `for-loop`, `arrays-1d`, `classes-objects`) is unreferenced by any module. | Repository-wide import search: no importer outside the two registry files. |
| V4 | Low | Registry entries keyed `inheritance` and `encapsulation` can never render: `getStudyChapterBySlug("inheritance")` and `…("encapsulation")` return `null` (neither slug exists among the 32 study chapters). | Direct `getStudyChapterBySlug` probe. |
| V5 | Low | Six Python-named assets (`python-collections-comparison.svg`, `python-control-flow.svg`, `python-default-parameters.svg`, `python-function-flow.svg`, `python-variables-datatypes.svg`) sit in `public/visuals/icse-java/`, an ICSE Java namespace. | Directory listing of `public/visuals/icse-java`. |
| V6 | Medium | No provenance metadata anywhere in the visual schema: neither registry nor rich diagrams record author, source, licence or generation method, so authorship evidence cannot be produced from the repository. | Field inspection of both registries, `normalizeDiagrams`, and `DiagramsSection`; no `author`/`license`/`source`/`credit` field exists. |

Recommended follow-ups (not applied — each changes rendering behaviour beyond this PR's scope, and V6/V1
need content-owner decisions):

1. Give each diagram its intrinsic `width`/`height` (or use `fill` + a per-asset ratio) so reserved space matches the asset and the layout stops shifting.
2. Add an explicit failure state — `onError` swap to a "Visual unavailable" card with the caption, and include `/visuals` assets in the link audit.
3. Decide whether the 26 unreachable assets are unfinished work (wire them) or superseded (archive them); V1 and V2 are the same backlog.
4. Retire the dead registry (V3) and re-key `inheritance` / `encapsulation` to real chapter slugs or drop them (V4).
5. Add `author`/`source`/`license`/`caption` provenance fields to the diagram schema before any new asset — including Canva exports — is accepted (V6).

---

## 6. Status summary

| Item | Status |
| --- | --- |
| PR #124 failing tests | **PASS** — both now pass, assertions strengthened |
| `npm test`, lint, typecheck | **PASS** |
| Academic data, BoardPrep, projects, CISCE AI, chapter, link audits | **PASS** |
| Production build | **PASS** (326/326) |
| Firestore rules suite | **NOT RUN** — emulator/JDK unavailable in this worktree |
| Visual renderer audit | **COMPLETE** — V1–V6 recorded; fixes not applied |
