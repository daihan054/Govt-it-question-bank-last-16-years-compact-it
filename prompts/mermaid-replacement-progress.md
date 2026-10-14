# RESUME STATE - mermaid to real-image replacement in hand-note/

*Regenerated from the repo by `progress.py` - never hand-edited, never
remembered. If context was lost, trust this file over any recollection.*

Last written: 2026-10-14 17:23

## The task (user instruction, no exceptions)

Read every `.md` under `hand-note/`. For each ` ```mermaid ` block: understand
the surrounding note, find the real diagram for it on the internet (GeeksforGeeks
first, otherwise the best source), download it into `hand-note/images/`, and
replace the block with a relative-path image plus a teaching caption and source
credit. Draw mermaid **only** when no suitable image exists anywhere.

`hand-note/Petrobangla-short-suggestion-hand-note/` is an extraction of the main
topics, so many of its blocks are duplicates - reuse the already-downloaded image.

## Progress

- Started with **857** mermaid blocks.
- Remaining now: **636**
- Replaced so far: **221**
- Image files in `hand-note/images/`: **237**
- Last commit: `6522015 computer-network-security.md`
- Working tree: **dirty - commit before stopping**

| File | mermaid left | images placed |
|---|---|---|
| bangla.md | 39 | 0 |
| math.md | 39 | 0 |
| computer-fundamental.md | 35 | 0 |
| ai-and-ml.md | 33 | 0 |
| english.md | 28 | 0 |
| c-programming.md | 27 | 0 |
| microprocessor-and-computer-architecture.md | 26 | 0 |
| electrical-and-electronics.md | 24 | 0 |
| oop.md | 24 | 0 |
| database.md | 22 | 21 |
| dld.md | 22 | 0 |
| mechanical-engineering.md | 22 | 0 |
| cloud-computing.md | 21 | 0 |
| web-technology.md | 21 | 0 |
| compiler-and-toc.md | 19 | 0 |
| Petrobangla-short-suggestion-hand-note/computer-network-security.md | 19 | 0 |
| Petrobangla-short-suggestion-hand-note/computer-networks.md | 19 | 0 |
| gk.md | 17 | 0 |
| image-processing.md | 17 | 0 |
| Petrobangla-short-suggestion-hand-note/algorithm.md | 17 | 0 |
| ms-office.md | 16 | 0 |
| programming-languages.md | 15 | 0 |
| software-engineering.md | 14 | 31 |
| Petrobangla-short-suggestion-hand-note/database.md | 13 | 0 |
| operating-system.md | 11 | 14 |
| Petrobangla-short-suggestion-hand-note/cloud-computing-and-ai.md | 11 | 0 |
| Petrobangla-short-suggestion-hand-note/software-engineering.md | 11 | 0 |
| Petrobangla-short-suggestion-hand-note/dld.md | 10 | 0 |
| Petrobangla-short-suggestion-hand-note/data-structure.md | 9 | 0 |
| Petrobangla-short-suggestion-hand-note/oop.md | 8 | 0 |
| Petrobangla-short-suggestion-hand-note/operating-system.md | 8 | 0 |
| Petrobangla-short-suggestion-hand-note/microprocessor-and-computer-architecture.md | 6 | 0 |
| Petrobangla-short-suggestion-hand-note/c-programming.md | 4 | 0 |
| Petrobangla-short-suggestion-hand-note/compiler-and-toc.md | 4 | 0 |
| computer-networks.md | 2 | 80 |
| Petrobangla-short-suggestion-hand-note/general-part-discussion.md | 2 | 0 |
| Petrobangla-short-suggestion-hand-note/banking-related-topics.md | 1 | 0 |
| algorithm.md | 0 | 41 |
| computer-network-security.md | 0 | 24 |
| data-structure.md | 0 | 25 |

## Method per diagram (what has been working)

1. Read the mermaid and the note around it; decide what it teaches.
2. Each `##` section ends with `*Source (GfG): <url>*` - fetch that page and
   list its image URLs. If GfG lacks it, search wider.
3. `curl -sSL -A "Mozilla/5.0" -o hand-note/images/<name> <url>`
4. **Open the file with the Read tool and look at it before using it.** This has
   already caught: an animated OSI GIF with a blank first frame; a device icon
   gallery that lost the OSI-layer mapping; a transport-layer multiplexing figure
   in an FDM/TDM/WDM section; an FTP two-box tree weaker than the mermaid; a
   `coup-coh.png` that was not about coupling at all; and a decorative UI/UX
   banner with no workflow in it. Filenames and captions lie - look.
5. Write a caption that keeps every fact the mermaid carried (ports, numbers,
   order) plus what the image adds, and credit the source.
6. Apply with `replace_mermaid.py`, which refuses unless exactly one block
   matches, so a wrong match string is reported instead of guessed.
7. Commit per batch: `git commit -m "<file>.md" -m "Committed by Daihan"`
   (CLAUDE.md RULE 2 - no AI/Claude reference), then `git push`, then run this
   script again.

## Deliberately left as mermaid (no suitable image exists)

- computer-networks.md: the network-troubleshooting decision flowchart
  (cable -> ipconfig -> ping loopback -> gateway -> 8.8.8.8 -> DNS) and the
  16-step LTE attach ladder. Both are note-specific; nothing freely licensed
  matches, and a generic image would contradict the surrounding text.

## Where to pick up

Work on **bangla.md** next - it has the most left (39).
