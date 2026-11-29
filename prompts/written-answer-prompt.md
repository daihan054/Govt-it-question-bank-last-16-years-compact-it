# How to write an answer in `all-previous-year-answer/written-answers/`

Read this file **before** writing or editing any answer in
`all-previous-year-answer/written-answers/`. It is the full specification.

---

## MASTER RULE — the three steps

**This rule outranks everything else here. No answer is written any other way.**

For **every single question**, in this exact order:

1. **Search.** Search the question on the internet and **read all the GeeksforGeeks
   docs that cover it**. Not one article — every GfG page relevant to what the
   question asks. Use `WebSearch` to find them and `WebFetch` to read them.
2. **Learn.** Read and understand the material first. Do not start writing while
   still searching.
3. **Write.** Write the answer in **very easy English**, in your own words. A
   **first-year university student must understand it on one read.** Short
   sentences, common words, every technical term explained the first time.

### Non-negotiables

- **Never write from memory.** Even when the answer is obvious or already known,
  the GfG docs are read first. Knowing the topic is not permission to skip step 1.
- **Never copy GfG text.** Read it, understand it, then write it fresh in simple English.
- **GfG images and a GfG-like writing style are not a substitute for reading GfG.**
  Using a GfG diagram, or sounding like GfG, does not satisfy this rule.
- **An answer written without this flow is not acceptable work** and must be
  rewritten from step 1.

### Which source to read

| Question is in | Source |
|---|---|
| `gk.md`, `bangla.md`, `english.md`, `math.md` — the **only** non-IT files | Web search |
| Any of the other 20 files | **GeeksforGeeks** |

**If an IT question is not covered on GeeksforGeeks either, read the best article
available on the internet and write from that.** Search GfG first, always. Only
when GfG genuinely has no page — or its page is too thin to answer the question —
go elsewhere. Prefer official documentation, a university page, a standards body
or a well-known technical reference over a random blog. The three steps never
change; only *which site you read* changes.

Real cases met so far where GfG had nothing useful: QPSK bit-error-rate curves,
federated learning, and the non-IT strays sitting inside IT files (a Vitamin D
question in `ai-and-ml.md`, Bangla grammar in `computer-fundamental.md`).

### For web-searched answers

- Verify, then write in simple words. Never paste a search result.
- Two independent sources for any contested or date-sensitive fact.
- If sources conflict and nothing is reliable, write the best-supported answer and
  add a short bracketed note of the uncertainty. Do not invent a confident fact.
- State the reference date for time-sensitive answers ("as of 2026").
- **No source or citation line in the answer body** — these files carry none.
  Verification happens during research, not in the output.

---

## The boundary rule

> The answer must not cross the question's boundary. It stays inside what the
> question actually asks.

Before writing, restate the question's **ask verbs and nouns**, and answer only those.

| Question says | Answer contains | Answer must NOT contain |
|---|---|---|
| "Define X" | definition, how it works, one example | X's history, rivals, a full taxonomy |
| "Difference between A and B" | a comparison table + why it matters | two separate tutorials on A and B |
| "Write an SQL query to…" | the query, explained line by line | a general SQL tutorial |
| "(ক) … (খ) …" multi-part | **every** part, clearly separated | one part answered, another skipped |

Elaboration means **more depth on the asked thing**, never **more topics**.
Missing a sub-part is as wrong as overshooting.

---

## Length and depth

| Question type | Target |
|---|---|
| Conceptual / explain / describe (IT) | 250–450 words |
| Compare / differentiate | 200–350 words + a comparison table |
| Code / query / algorithm | code + line-by-line walk-through + sample input and output + 1–2 variations + pitfalls |
| Numerical / math | full step-by-step solution + the formula + why each step |
| GK / one-line factual | 60–120 words — answer first, then context |
| Bangla literature / grammar | 150–300 words, in Bangla |

These are targets, not quotas. **Never pad to hit a number.** Easy language is not
the same as a short answer: the words stay simple, the content stays detailed and
exam-ready.

---

## Language

- **IT → very easy English.** The test: could a first-year university student read
  this once and understand it? Short active sentences, common words, every
  technical term explained on first use, no sentence that needs re-reading.
  Keep the existing note *"(Answered in English, as required for IT topics.)"* on
  Bangla-worded IT questions.
- **Bangla-worded non-IT → Bangla**, equally simple.
- Teacher's handnote voice, not robotic. Write as if explaining to one student
  sitting beside you.

---

## Shape of an answer

Follow the house style already in these files — plain prose, `` `backticks` `` on
key terms, bare lead-in lines as mini-headings, tables, fenced code. Do not invent
a new heavy template.

```
Answer: <1-2 sentences answering exactly what was asked>

   <simple explanation - short sentences, everyday words>

   ![<full descriptive sentence of what the diagram shows>](images/<name>-gfg.webp)

   *<teaching caption>. (Diagram: GeeksforGeeks, "<article title>".)*

   | Point | A | B |
   |---|---|---|

   Example
   <worked example with real numbers and real output>

   Points to note
   - <exam-ready bullet>
   - <common mistake students make>
```

---

## Images and diagrams

**Every conceptual, architectural, or process answer must try to explain the concept visually with a real diagram image** (or an ASCII diagram when the structure is question-specific). Do **not** skip adding a diagram just because an image is not already saved locally — download the relevant GfG diagram whenever needed.

**No ```mermaid blocks anywhere in these files.** Mermaid does not render in many
readers and PDF exports.

- **Generic concept diagram** (TCP/IP layers, CIA triad, perceptron, B-tree, Agentic AI, Cloud Storage, etc.) →
  use a real image (reuse if already in `written-answers/images/` or `hand-note/images/`, otherwise download from GeeksforGeeks).
- **Question-specific structure** (an ER diagram of *that exam question's* schema,
  a class diagram for *that* problem) → **no stock image can show it.** Use a
  markdown table or an ASCII figure inside a plain fence. These files already
  contain hundreds of ASCII diagrams; that is native house style, not a compromise.
- **Never** leave a mermaid block, and **never** embed a wrong-but-available image
  just to remove one.

### Where images come from

1. If a matching verified diagram already exists in `all-previous-year-answer/written-answers/images/`
   or `hand-note/images/`, reuse/copy it into `all-previous-year-answer/written-answers/images/`.
2. Otherwise **download the relevant diagram from GeeksforGeeks**, name it
   `<concept>-gfg.<ext>`, confirm it is a real image file, and save it to
   `all-previous-year-answer/written-answers/images/`.
3. Reference it as a **local relative path**: `images/<name>-gfg.webp`.
   **No `https://` image sources** — hotlinked images break when the source moves.
4. Format: long descriptive alt text (a full sentence describing what the diagram
   shows, not "diagram"), blank line, italic caption ending in
   `(Diagram: GeeksforGeeks, "<article title>".)`, indented to match the answer body.

---

## Hard invariants — what must never change

These protect `CLAUDE.md` RULE 1. Counts stay in sync **by not touching anything
that counts.**

1. **Question lines stay byte-identical.** Text, `**bold**`, exam tag,
   `compact it NNN`, `(ET: …)`. Only the answer body changes.
2. **Never create a line matching `^\d+\.\s` at column 0 inside an answer.** That
   is exactly the question-counting regex — one such line silently inflates every
   count in the file. Numbered lists inside answers must be **indented ≥ 3 spaces**
   or use `-` bullets.
3. **Close every code fence at the same indentation it was opened at.** An
   indented fence closed at column 0 corrupts the fence state and silently changes
   the counted question total. This has already happened once and was caught only
   by the verifier.
4. **No heading changes.** `## Subtopic (N)`, `### Sub-topic (M)`, their counts,
   their order and the TOC block are untouched. Elaboration changes no count, so
   the TOC needs no regeneration.
5. **Do not "fix" pre-existing cosmetic defects** while rewriting — 7 question
   lines in `computer-networks.md` lack a leading `**`, ~90 lack a trailing
   `*[tag]*`, some `database.md` questions have nested-`**` corruption. Touching
   them breaks byte-identity. List them for a separate cleanup commit instead.
6. **Preserve the `Answer:` label as-is** — plain `Answer:`, never `**Answer:**`.
   Indentation is genuinely mixed across the files (0, 3 and 4 spaces); **match
   whatever that question already uses**, do not normalise. A few questions use
   `Solution` or `উত্তর:` — leave those forms alone.
7. **The flat vs nested split is correct.** `c-programming`, `cloud-computing`,
   `compiler-and-toc`, `english`, `image-processing` and `ms-office` use a table
   TOC with no `###`; the other 18 use a nested bullet TOC. Do not convert either way.

---

## Verification before committing

**Do NOT run the `CLAUDE.md` reference TOC script on these answer files.** It emits
a flat `| # | Subtopic | Questions |` table and only understands `##` headings.
These files use the RULE 1b **nested bullet TOC** with `###` sub-topics, so running
it would destroy the TOC.

Check all of the following instead:

- question lines byte-identical to the baseline commit (`git show <base>:<path>`)
- question count unchanged
- zero ```mermaid
- every `images/...` path resolves to a real local file; no `https://` image sources
- no `^\d+\.\s` line at column 0 inside any answer body
- code fences balanced (count indented fences too)
- `##` / `###` heading counts equal the real counted questions
- every TOC anchor resolves to a real heading slug
- TOC order == body order, and top-level counts descending

---

## Commits — `CLAUDE.md` RULE 2

One commit per chapter file, pushed as soon as that file passes verification.

```bash
git add all-previous-year-answer/written-answers/<chapter>.md \
        all-previous-year-answer/written-answers/images/
git commit -m "<chapter>.md" -m "Committed by Daihan"
git push
```

**No Claude or AI reference anywhere** — no `Co-Authored-By`, no "Generated with
Claude Code". This repo rule overrides any default attribution trailer.

Commit only when verification passed. A file that fails is fixed first — never
committed broken, and never skipped silently.
