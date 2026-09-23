# Hand-note queue — progress tracker

Tracks `prompts/handnote-prompts/*.txt` worker-spec processing. A subject is only marked
**done** after its `hand-note/<subject>.md` is committed **and pushed**; only then is the
consumed prompt `.txt` file deleted, and the deletion + this file's update are committed together.

| Subject | Status | Notes |
|---|---|---|
| c-programming | done | 404/413 questions used (9 excluded: PHP/DB, Java, OOP, BST DSA, JS, subnet mask, GK, RL) |
| database | done | 529/531 questions used (2 excluded: data logger/call-center, RFID) |
| data-structure | done | 193/197 questions used (4 excluded: 2 OOP-content questions misfiled under written's own "Tree Data Structures" sub-theme, an HTML question and an OS multiprocessing question both inside MCQ's own "Off-topic/Misplaced" bucket); Stack vs Queue and Array vs Linked List comparison sub-themes merged into stack/linked_list per chapter note; 8 Group A + 10 Group B topics |
| dld | done | 231/236 questions used (5 excluded: sentence correction, business scenario, tree traversal, BST insertion x2) |
| electrical-and-electronics | done | 151/155 questions used (4 excluded: memory hierarchy calc, 3x Mechanical Engineering) |
| english | done | 396/399 questions used (3 excluded: Victory Day date, RAM full form, SQL SELECT clause — all GK/CS strays inside MCQ's own "Off-topic/Misplaced" bucket) |
| gk | done | 660/769 questions used (109 excluded, same as before); redone 2026-09-22 per user's updated prompt requiring the entire hand-note to be written in Bangla (proper nouns/abbreviations kept in English) — topic list/counts unchanged, only the language of all explanatory prose changed |
| image-processing | done | 7/7 questions used (0 excluded); no all-previous-year-answer/mcq-answers file, so all MCQ counts are 0 |
| math | done | 258/283 questions used (25 excluded: 6 CS/DSA/OS, 4 Computer Architecture, 3 Networking, 3 Security/Web/MS-Office, 2 GK, 1 SE testing, 1 DB metadata, 1 SE cohesion, 1 Physics, 1 Bangla, 2 memory-order) |
| mechanical-engineering | done | 36/38 questions used (2 excluded: first search engine trivia, Bangla language-movement quote — both stray, inside mcq's own "Off-topic/Misplaced" bucket); no all-previous-year-answer/written-answers file exists for this chapter, so all Written counts are 0 |
| microprocessor-and-computer-architecture | done | 218/221 questions used (3 excluded: USB 3.0 speed trivia, i7-9700K core/thread trivia, semiconductor chip-manufacturing trivia — all inside MCQ's own "Off-topic/Misplaced" buckets); 17 Group A + 10 Group B topics |
| ms-office | done | 20/24 questions used (4 excluded: Linux/Unix commands, system-software classification trivia, English romantic-poet question, English spelling question — all inside MCQ's own "MS Office & Shortcuts" bucket but genuinely off-subject); small chapter, 5 Group A + 11 Group B topics |
| oop | done | 225/228 questions used (3 excluded: ratio/pass-fail math-aptitude questions x2, an English essay on "Objectives of Education" — all inside written's own "Math & Aptitude Problems"/"General English Essay" buckets); 10 Group A + 11 Group B topics |
| operating-system | done | 278/283 questions used (5 excluded: microcontroller-vs-microprocessor/GHz-comparison/32-vs-64-bit+i3-i5-i7 x3 — all microprocessor-chapter topics inside written's own "Hardware & Microprocessor Comparisons" sub-theme; a software-engineering-challenges question inside written's own "Software Engineering Challenges" sub-theme; a digital-logic jet-aircraft warning-light circuit question pasted inside MCQ's "Process Management & Scheduling" bucket); 11 Group A + 10 Group B topics |
| programming-languages | done | 31/37 questions used (6 excluded: informed-vs-uninformed AI search algorithms, SDG count/definition x2, RSA public-key cryptography, English grammar correction, LRU OS page-replacement calculation — all genuine other-subject strays inside written's own sub-theme buckets); small chapter, 4 Group A + 11 Group B topics |
| software-engineering | done | 203/203 questions used (0 excluded — every question genuinely belonged to a software-engineering topic after reading all titles/content); 15 Group A + 11 Group B topics |
| web-technology | done | 127/128 questions used (1 excluded: a Bangla<->English translation exercise about banking capacity development — a pure English/GK stray, inside written's own "General English Translation" sub-theme); 8 Group A + 10 Group B topics |
