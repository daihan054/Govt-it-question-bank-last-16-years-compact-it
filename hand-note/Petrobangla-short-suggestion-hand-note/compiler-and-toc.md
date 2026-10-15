# Compiler Design & Theory of Computation (TOC) — Short Suggestion Hand-Note

> **Petrobangla Short Suggestion & AD (ICT) Course Fast Revision Note**

### Course Outline Coverage:
- **Lec-01:** Regular Expression, NFA, DFA, CFG

---

## Table of Contents

- [Regular Expressions & Regular Languages (Source: `compiler-and-toc.md`)](#regular-expressions-regular-languages)
- [Finite Automata: DFA, NFA & Design Problems (Source: `compiler-and-toc.md`)](#finite-automata-dfa-nfa-design-problems)
- [NFA to DFA Conversion & DFA Minimization (Source: `compiler-and-toc.md`)](#nfa-to-dfa-conversion-dfa-minimization)
- [Context-Free Grammar, Derivation Trees & Ambiguity (Source: `compiler-and-toc.md`)](#context-free-grammar-derivation-trees-ambiguity)

---

## Regular Expressions & Regular Languages

### What is a regular expression (RE)?
- A regular expression is a **short notation to describe a set of strings** (a pattern).
- The languages described by regular expressions are called **regular languages**. They are also accepted by finite automata.
- **Rules:**
  1. `ε` = language {ε} (empty string).
  2. A symbol `a` = language {a}.
  3. **Union** `a + b` (also written `a|b`) = {a, b}.
  4. **Concatenation** `ab` = a followed by b.
  5. **Kleene star** `a*` = zero or more a's.
- Also **plus** `a+` = one or more.

### Small examples
| Language | Regular expression |
|---|---|
| a followed by any number of b | `ab*` |
| Even number of a's | `(b\|ab*ab*)*` |
| Odd number of a's | `b*ab*(ab*ab*)*` |
| Contains substring ab | `(a\|b)*ab(a\|b)*` |
| Binary numbers divisible by 3 | `(0\|1(01*0)*1)*` |
| Number of 0s multiple of 3 (not from GfG) | `1*(01*01*01*)*` |

### Regular expression to DFA/NFA
- Every RE has an equivalent automaton. An RE is easier to turn into an **NFA**; then convert NFA to DFA.
- Lexical analysis in compilers uses REs to describe token patterns.

### Odd number of 1's (asked 3 times as MCQ)
- **Idea:** pair up the 1's (each pair adds 2, so parity stays the same), with one extra 1 left over.
- A correct RE (GATE 2020 answer): **`10*(0*10*10*)*`**.
  - `10*` gives the first 1.
  - `(0*10*10*)*` adds pairs of 1's, with zeros anywhere.
- Other correct forms: `(0*10*1)*0*10*` ; `0*1(0*10*1)*0*` ; `(0+10*1)*10*`.
- **Check each option:**
  - Correct: `(0*10*1)*0*10*` (each block `0*10*1` has two 1s, then `0*10*` has one 1).
  - Wrong (loses zeros between blocks): `0*(10*1)*10*`. It cannot make 1101 or 10101.
  - Wrong: `(0*10*10*)*0*1` forces the string to end with 1, so it misses `10`.
  - Wrong: `((0+1)*1(0+1)*1)*10*` cannot produce `0100`.
  - Wrong: `1*+(1*01*0)*1*` — `1*` accepts an empty and even count of 1s.
- **Answers recorded in the bank:** MCQ 1 → `0*+(10*1)*10*` (typed loosely; it stands for `(0+10*1)*10*`); MCQ 2 → `(0*10*1)*0*10*`; MCQ 3 → "None of the options".

### Binary strings with two consecutive 0s and two consecutive 1s (written question)
- The string must contain **00 somewhere and 11 somewhere**, in either order.
- Answer: **`(0+1)*00(0+1)*11(0+1)* + (0+1)*11(0+1)*00(0+1)*`**.
- **Why two terms?** First term: 00 comes before 11. Second term: 11 comes before 00. One term alone would reject `1100`.
- Do not use `(0+1)*0011(0+1)*` — that needs 00 and 11 **next to each other**.
- Test: 00110 ✔, 11001 ✔, 0101 ✘, 001 ✘.
- (This question's option set and reasoning come from the bank's answer; the RE method is from GfG.)

### Closure properties (MCQ: "Complement of a regular set is—")
- Regular languages are **closed** under: **union, intersection, complement, difference, concatenation, Kleene star, Kleene plus, reversal, homomorphism, inverse homomorphism**.
- **Answer to the MCQ: complement of a regular set is regular.**
- **Why complement works:** take the DFA and swap accepting and non-accepting states.
- Intersection: use a **product automaton**; final states are pairs where both are final.
- **Not closed:** subset, infinite union.

### Regular grammar
- **Right-linear:** `A → aB | a`. **Left-linear:** `A → Ba | a`. Example: `S → aS | bS | ε`.

### Decision properties
- **Membership, emptiness, finiteness and equivalence** are all decidable for regular languages.
- **Emptiness:** remove unreachable states; if no final state is left → empty.
- **Finiteness:** remove unreachable and dead states; a loop means infinite.

| Operator | Meaning | Example |
|---|---|---|
| **`*`** (Kleene star) | **zero or more** | `a*` = ε, a, aa, aaa… |
| **`+`** | **one or more** | `a+` = a, aa, aaa… |
| **`\|`** | **or** | `a\|b` = a or b |
| **concatenation** | one after another | `ab` |
| **`?`** | optional | `a?` |

**Closure properties** (a standard question): regular languages are **closed under union,
concatenation, Kleene star, intersection and complement** — combine two regular languages
any of those ways and the result is still regular.

**Where regular expressions are used in a compiler:** the **lexical analyser**. Every token
class is defined by one — an identifier as `letter(letter\|digit)*`, a number as `digit+`.
That is why the scanner can be generated automatically while the parser needs a grammar: a
**regular expression cannot count**, so it can describe tokens but **cannot match balanced
brackets** — which is precisely the job of the context-free grammar one level up.
A regular expression, an NFA and a DFA all describe the same class of languages.


### Regular expression operators in order (precedence)
- From highest to lowest: **Kleene star `*`** → **concatenation** → **union `+` or `|`**.
- So `ab*` means `a(b*)`, not `(ab)*`; and `a+bc` means `a + (bc)`.
- Use brackets to change the order: `(ab)*` = ab repeated.

### More worked examples (build the RE step by step)
1. **Strings over {a, b} that start with a:** first symbol `a`, then anything → `a(a+b)*`.
2. **Strings that end with b:** `(a+b)*b`.
3. **Strings of length exactly 2:** `(a+b)(a+b)`. **Length at most 2:** `(ε+a+b)(ε+a+b)`.
4. **Even length strings:** `((a+b)(a+b))*`.
5. **At least two 0s:** `(0+1)*0(0+1)*0(0+1)*` (this is the GfG example `(0+1)0(0+1)0(0+1)` idea with stars so extra symbols are allowed).
6. **No two consecutive a's** (GfG example): `(b + ab)*(a + ε)`. Every `a` is followed by `b` or is the last symbol.
7. **Strings with exactly one 1:** `0*10*`.
8. **GfG equivalence:** `0*(10*)*` = all strings over {0,1} (any string can be cut into 0's and "1 followed by zeros" blocks).

### Regular expression → NFA (Thompson idea, simple view)
| RE | Machine |
|---|---|
| `a` | start --a--> final |
| `R1 + R2` | new start with ε-moves to both machines; both finish with ε to a new final |
| `R1 R2` | final of R1 joined by ε to start of R2 |
| `R*` | ε loop back from final to start, and an ε bypass from start to final |

### Grammar view and language view together
- A **regular language** can be given by: a **regular expression**, a **DFA/NFA**, or a **regular grammar**. All three are equal in power.
- Regular grammar example `S → aS | bS | ε` generates **{a, b}\*** (all strings).
- **Languages that are NOT regular:** `aⁿbⁿ`, balanced brackets, palindromes. A finite automaton cannot count without limit.

### Where regular expressions are used
- Text search (grep), form validation (email, phone), lexical analysis (token patterns), find-and-replace in editors.

### Common exam traps & quick MCQ facts
- Precedence: star > concatenation > union.
- `a+` in theory books means **union** (`a + b`); `a⁺` (superscript) means one-or-more.
- `ε` is the empty **string**; `∅` is the empty **language**. `∅*` = {ε}.
- Complement, union, intersection, difference, reversal: **all closed** for regular languages.
- **Not closed:** arbitrary subset, infinite union.
- Odd number of 1's: `0*10*(10*10*)*`-style forms; a safe test string is `1101` (3 ones, must be accepted) and `0100` (1 one).
- Even number of a's needs a RE with **two a's per block** (pairing idea).
- RE for binary divisible by 3: `(0|1(01*0)*1)*`.
- Right-linear grammar `A → aB | a`; left-linear `A → Ba | a`.
- Complement of a DFA: **swap final and non-final states** (DFA must be complete).
- Emptiness, finiteness, membership, equivalence are **decidable** for regular languages.
- RE is converted to NFA easily; DFA gives the fastest membership test.

### How to answer the previous questions
- **"Complement of a regular set is-":** answer **regular** (closure under complement; swap final/non-final states in a complete DFA).
- **"RE for odd number of 1's" (3 MCQs):** pick the option equal to `(0*10*1)*0*10*` or `(0+10*1)*10*` or GfG's `10*(0*10*10*)*`. Test each option on `1`, `10`, `1101`, `10101`, `0100`: it must accept all of them and reject `11`. Options that force ending in 1 or lose zeros between blocks are wrong.
- **"RE for two consecutive 0s and two consecutive 1s":** write two union terms (00 before 11, and 11 before 00): `(0+1)*00(0+1)*11(0+1)* + (0+1)*11(0+1)*00(0+1)*`. Explain why one term fails on `1100`, and why `0011` glued together is wrong.

*Source (GfG): Regular Expressions, Regular Grammar and Regular Languages; Designing Finite Automata from Regular Expression; GATE CS 2020 Q17; Closure properties of Regular languages — https://www.geeksforgeeks.org/theory-of-computation/regular-expressions-regular-grammar-and-regular-languages/ ; https://www.geeksforgeeks.org/theory-of-computation/designing-finite-automata-from-regular-expression-set-1/ ; https://www.geeksforgeeks.org/questions/which-one-of-the-following-regular-expressions-represents-the-1/ ; https://www.geeksforgeeks.org/closure-properties-of-regular-languages/. The number-of-0s RE and the bank-answer notes are not from GfG. Extra: https://www.geeksforgeeks.org/closure-properties-of-regular-languages/ (re-read for closure/decision properties). The precedence list, extra RE examples and Thompson table are standard theory, not from GfG.*

**Previous MCQ questions:**
- **Complement of a regular set is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*
- **Which of the following regular expressions represents the set of all the binary strings with an odd number of 1's?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*
- **Which of the following is the regular expression to represent all the binary strings with odd number of 1's?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*
- **Which one of the following regular expressions represents the set of all binary strings with an odd number of 1's?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)]*

**Previous Written questions:**
- **Which one of the following regular expressions represents the language: the set of all binary strings having two consecutive 0s and two consecutive 1s?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 448 (ET: BUET)]*
- **Which one of the following regular expressions represents the language: The set of all binary strings having two consecutive 0's and two consecutive 1's? Explain why?** *[BITAC Assistant Programmer 27.10.2023 compact it 561 (ET: BUTEX)]*
A regular expression, an NFA and a DFA all describe the same class of languages.


### Regular expression operators in order (precedence)
- From highest to lowest: **Kleene star `*`** → **concatenation** → **union `+` or `|`**.
- So `ab*` means `a(b*)`, not `(ab)*`; and `a+bc` means `a + (bc)`.
- Use brackets to change the order: `(ab)*` = ab repeated.

### More worked examples (build the RE step by step)
1. **Strings over {a, b} that start with a:** first symbol `a`, then anything → `a(a+b)*`.
2. **Strings that end with b:** `(a+b)*b`.
3. **Strings of length exactly 2:** `(a+b)(a+b)`. **Length at most 2:** `(ε+a+b)(ε+a+b)`.
4. **Even length strings:** `((a+b)(a+b))*`.
5. **At least two 0s:** `(0+1)*0(0+1)*0(0+1)*` (this is the GfG example `(0+1)0(0+1)0(0+1)` idea with stars so extra symbols are allowed).
6. **No two consecutive a's** (GfG example): `(b + ab)*(a + ε)`. Every `a` is followed by `b` or is the last symbol.
7. **Strings with exactly one 1:** `0*10*`.
8. **GfG equivalence:** `0*(10*)*` = all strings over {0,1} (any string can be cut into 0's and "1 followed by zeros" blocks).

### Regular expression → NFA (Thompson idea, simple view)
| RE | Machine |
|---|---|
| `a` | start --a--> final |
| `R1 + R2` | new start with ε-moves to both machines; both finish with ε to a new final |
| `R1 R2` | final of R1 joined by ε to start of R2 |
| `R*` | ε loop back from final to start, and an ε bypass from start to final |

### Grammar view and language view together
- A **regular language** can be given by: a **regular expression**, a **DFA/NFA**, or a **regular grammar**. All three are equal in power.
- Regular grammar example `S → aS | bS | ε` generates **{a, b}\*** (all strings).
- **Languages that are NOT regular:** `aⁿbⁿ`, balanced brackets, palindromes. A finite automaton cannot count without limit.

### Where regular expressions are used
- Text search (grep), form validation (email, phone), lexical analysis (token patterns), find-and-replace in editors.

### Common exam traps & quick MCQ facts
- Precedence: star > concatenation > union.
- `a+` in theory books means **union** (`a + b`); `a⁺` (superscript) means one-or-more.
- `ε` is the empty **string**; `∅` is the empty **language**. `∅*` = {ε}.
- Complement, union, intersection, difference, reversal: **all closed** for regular languages.
- **Not closed:** arbitrary subset, infinite union.
- Odd number of 1's: `0*10*(10*10*)*`-style forms; a safe test string is `1101` (3 ones, must be accepted) and `0100` (1 one).
- Even number of a's needs a RE with **two a's per block** (pairing idea).
- RE for binary divisible by 3: `(0|1(01*0)*1)*`.
- Right-linear grammar `A → aB | a`; left-linear `A → Ba | a`.
- Complement of a DFA: **swap final and non-final states** (DFA must be complete).
- Emptiness, finiteness, membership, equivalence are **decidable** for regular languages.
- RE is converted to NFA easily; DFA gives the fastest membership test.

### How to answer the previous questions
- **"Complement of a regular set is-":** answer **regular** (closure under complement; swap final/non-final states in a complete DFA).
- **"RE for odd number of 1's" (3 MCQs):** pick the option equal to `(0*10*1)*0*10*` or `(0+10*1)*10*` or GfG's `10*(0*10*10*)*`. Test each option on `1`, `10`, `1101`, `10101`, `0100`: it must accept all of them and reject `11`. Options that force ending in 1 or lose zeros between blocks are wrong.
- **"RE for two consecutive 0s and two consecutive 1s":** write two union terms (00 before 11, and 11 before 00): `(0+1)*00(0+1)*11(0+1)* + (0+1)*11(0+1)*00(0+1)*`. Explain why one term fails on `1100`, and why `0011` glued together is wrong.

*Source (GfG): Regular Expressions, Regular Grammar and Regular Languages; Designing Finite Automata from Regular Expression; GATE CS 2020 Q17; Closure properties of Regular languages — https://www.geeksforgeeks.org/theory-of-computation/regular-expressions-regular-grammar-and-regular-languages/ ; https://www.geeksforgeeks.org/theory-of-computation/designing-finite-automata-from-regular-expression-set-1/ ; https://www.geeksforgeeks.org/questions/which-one-of-the-following-regular-expressions-represents-the-1/ ; https://www.geeksforgeeks.org/closure-properties-of-regular-languages/. The number-of-0s RE and the bank-answer notes are not from GfG. Extra: https://www.geeksforgeeks.org/closure-properties-of-regular-languages/ (re-read for closure/decision properties). The precedence list, extra RE examples and Thompson table are standard theory, not from GfG.*

**Previous MCQ questions:**
- **Complement of a regular set is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*
- **Which of the following regular expressions represents the set of all the binary strings with an odd number of 1's?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*
- **Which of the following is the regular expression to represent all the binary strings with odd number of 1's?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*
- **Which one of the following regular expressions represents the set of all binary strings with an odd number of 1's?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)]*

**Previous Written questions:**
- **Which one of the following regular expressions represents the language: the set of all binary strings having two consecutive 0s and two consecutive 1s?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 448 (ET: BUET)]*
- **Which one of the following regular expressions represents the language: The set of all binary strings having two consecutive 0's and two consecutive 1's? Explain why?** *[BITAC Assistant Programmer 27.10.2023 compact it 561 (ET: BUTEX)]*

---

## Finite Automata: DFA, NFA & Design Problems

### What is a finite automaton (FA)?
- A finite automaton is a simple machine that reads a string one symbol at a time and **accepts or rejects** it. It has **no extra memory** (only its current state).
- It accepts exactly the **regular languages**.

### Formal definition (components of the model)
- **5-tuple: (Q, Σ, δ, q₀, F)**
  - **Q** – finite set of states.
  - **Σ** – input alphabet.
  - **δ** – transition function.
  - **q₀** – start state.
  - **F** – set of final (accepting) states.
- Model parts (informal): **input tape/string, states, transitions, start state, final states, output = accept/reject**.

### DFA vs NFA
| Point | DFA | NFA |
|---|---|---|
| Transitions | **Exactly one** per state and symbol | **Zero, one or many** |
| ε-moves | Not allowed | Allowed |
| δ | `Q × Σ → Q` | `Q × (Σ ∪ ε) → 2^Q` |
| Design | Harder, may be bigger | Easier, more flexible |
| Speed | Faster to run | Slower (tries branches) |
| Space | More | Less |
| Dead state | Needed (all moves defined) | Not needed |
| Power | Regular languages | Same regular languages |
| Relation | Every DFA is an NFA | Every NFA can be converted to a DFA |

- **Acceptance in NFA:** a string is accepted if **any one path** reaches a final state.

### How to design a DFA (steps)
1. Decide what the machine must **remember** (a remainder, last symbols, a parity).
2. Make one state for each thing to remember.
3. Draw transitions for every symbol from every state.
4. Mark final states. Add a dead (trap) state if needed.
5. Test with short strings.

### Design 1: binary numbers divisible by 4 (written)
- A number is divisible by 4 if its **last two bits are 00**.
- States track the last two bits: **q0 = "00" (final)**, q1 = "01", q2 = "10", q3 = "11".
| State | on 0 | on 1 |
|---|---|---|
| **q0 (start, final)** | q0 | q1 |
| q1 | q2 | q3 |
| q2 | q0 | q1 |
| q3 | q2 | q3 |
- Accepts: 0, 100, 1000, 1100 …
- Divisible by 2: two states (last bit 0 = final). Divisible by 3: three states = remainders 0, 1, 2; from remainder r, reading bit b goes to `(2r + b) mod 3`.
| Remainder state | on 0 | on 1 |
|---|---|---|
| **0 (start, final)** | 0 | 1 |
| 1 | 2 | 0 |
| 2 | 1 | 2 |

### Design 2: number of 0s is a multiple of 3 (written)
- Three states A, B, C count zeros mod 3. **A is start and final.**
| State | on 0 | on 1 |
|---|---|---|
| **A (start, final)** | B | A |
| B | C | B |
| C | A | C |
- 1s do not change the state. **Regular expression (not from GfG): `1*(01*01*01*)*`.**

### Design 3: floating-point numbers `±n` or `±n.m` (written; design is not from GfG)
- States: **S** (start) → on `+`/`-` → **Sg** ; S or Sg → on digit → **I** (integer part, final) ; I → digit → I ; I → `.` → **D** ; D → digit → **F** (fraction, final) ; F → digit → F.
- Any other move goes to a dead state. `n` and `m` must be non-empty, so `5.` and `.5` are **rejected**.
| State | +/- | digit | . |
|---|---|---|---|
| S (start) | Sg | I | dead |
| Sg | dead | I | dead |
| **I (final)** | dead | I | D |
| D | dead | F | dead |
| **F (final)** | dead | F | dead |

### Design 4: elevator machine (written; not from GfG)
- A **Moore machine**: the output (light) depends only on the state.
- States **G (Ground, output Red)** and **F (First, output Green)**. Start: G. Inputs: Up, Down.
| State | Up | Down | Output |
|---|---|---|---|
| G | F | G | Red |
| F | F | G | Green |
- Pressing Down on the ground floor or Up on the first floor stays in the same state.

### Some quick patterns
- **Even number of a's:** 2 states. **Strings ending in a:** 2 states. **Divisible-by-k count (aᵏⁿ):** k states.
- **Regular expression for even a's:** `(b|ab*ab*)*`.

| Current state | on **0** | on **1** | Meaning |
|---|---|---|---|
| **A** (start, accepting) | **B** | A | number of 0s ≡ **0** mod 3 |
| **B** | **C** | B | number of 0s ≡ **1** mod 3 |
| **C** | **A** | C | number of 0s ≡ **2** mod 3 |

**What this DFA accepts: strings in which the number of 0s is divisible by 3** — the 1s are
ignored, which is why each state simply loops back to itself on a 1. The **three states are
the three possible remainders**, and that is the standard design trick for every "divisible
by n" automaton: **use n states, one per remainder**.

| | **DFA** | **NFA** |
|---|---|---|
| Moves per (state, symbol) | **exactly one** | **zero, one or many** |
| ε (empty) moves | **not allowed** | **allowed** |
| Backtracking when running | none — **deterministic** | may explore several paths |
| Easier to **design** | no | **yes** |
| Easier to **implement** | **yes** | no |
| Number of states | often **more** (up to **2ⁿ**) | usually fewer |

**The key theorem: DFAs and NFAs are equally powerful** — both recognise exactly the
regular languages — so an NFA is never *able* to do more, it is only more convenient to
write. Every NFA can be converted to a DFA by **subset construction**, at a worst-case cost
of **2ⁿ** states.

A DFA is formally the 5-tuple **(Q, Σ, δ, q₀, F)** — states, alphabet, transition function,
start state, accepting states.
This DFA counts zeros modulo 3. State A (start and final) means the number of zeros is a multiple of 3.


### Key features of any finite automaton (GfG)
- **Input** (string of symbols), **output** (accept or reject), **states**, **state relation** (transitions) and **output relation** (final state decides the answer).
- A string is **accepted** if after reading all symbols the machine is in a final state; otherwise **rejected**.

### Worked example: DFA and NFA for "strings ending in a" (GfG)
Alphabet {a, b}, states {q0, q1}, final state q1.
| State | DFA on a | DFA on b | NFA on a | NFA on b |
|---|---|---|---|---|
| q0 | q1 | q0 | {q0, q1} | q0 |
| q1 | q1 | q0 | none | none |
- DFA trace for `bba`: q0 -b-> q0 -b-> q0 -a-> q1 (final) → **accepted**. For `ab`: q0 -a-> q1 -b-> q0 → **rejected**.
- NFA trace for `ba`: q0 -b-> q0, then on `a` it guesses {q0, q1}; q1 is final → **accepted**.
- The NFA is smaller in behaviour (no rule needed from q1), the DFA is fully defined.

### More DFA / NFA differences (GfG list, extra)
- DFA is a **single machine**; an NFA behaves like **many machines in parallel**.
- NFA **rejects** only when **all** branches fail; DFA rejects when it ends in a non-final state.
- Every DFA is an NFA, but **not** every NFA is a DFA.
- Regular expression → NFA is easy; DFA is harder to build directly.
- GfG's table says "dead states: allowed in NFA, not allowed in DFA". Many textbooks say a DFA uses an explicit dead (trap) state to make the transition function total. Mention the **trap state idea** when drawing a complete DFA; both views appear in exams.

### NFA → DFA in one line
- Subset construction: each DFA state = a **set** of NFA states. With n NFA states the DFA can have up to **2ⁿ** states. (See the NFA-to-DFA topic.)

### More DFA design patterns (state counts)
| Language | States |
|---|---|
| Strings ending in `a` | 2 |
| Even number of a's | 2 |
| Contains substring `ab` | 3 (plus none needed to trap) |
| Starts with `a` | 3 (including a dead state) |
| Length divisible by k | k |
| Binary divisible by k | k (remainders 0..k-1) |
| Exactly n a's | n + 2 (including dead state) |

### Divisible by 3: worked trace
Input `110` (decimal 6). Start at remainder 0. Read 1 → (2·0+1) mod 3 = 1. Read 1 → (2·1+1) mod 3 = 0. Read 0 → (2·0+0) mod 3 = 0. End in remainder 0 (final) → accepted. Input `101` (5): 0 → 1 → (2+0)=2 → (4+1)=5 mod 3 = 2 → rejected.

### Divisible by 4 trace
Input `1100` (12): q0 -1-> q1 -1-> q3 -0-> q2 -0-> q0 (final) → accepted. Input `110` (6): ends in q2 → rejected.

### Mealy vs Moore machines (for the elevator question)
| Point | Moore | Mealy |
|---|---|---|
| Output depends on | State only | State and input |
| Output is placed on | States | Transitions |
| Number of states | Usually more | Usually fewer |
| Output length for input length n | n + 1 | n |
- The elevator question (two lights, one per floor) is naturally a **Moore machine**: Red on Ground, Green on First. (Not from GfG.)

### Common exam traps & quick MCQ facts
- FA tuple: **(Q, Σ, δ, q₀, F)** — five items.
- DFA: exactly **one** move per (state, symbol); NFA: **zero, one or many**; NFA may have **ε**.
- DFA and NFA recognise the **same** class: regular languages.
- δ for NFA gives a **set** (power set 2^Q).
- DFA for "divisible by k" needs **k states**.
- Binary divisible by 4: last two bits **00**.
- Multiple-of-3 zeros: **3 states**; 1s are self-loops.
- FA has **no memory** except the state; so it cannot recognise aⁿbⁿ.
- A DFA with n states can be built from an NFA with n states in worst case **2ⁿ**.
- Complement a DFA by flipping final states.
- Start state is shown with an arrow in; final state with a double circle.
- Floating-point DFA: `5.` and `.5` are rejected because n and m must be non-empty.

### How to answer the previous questions
- **"Components of FA model + difference DFA/NFA":** list Q, Σ, δ, q₀, F with one line each, then give the 8-10 row DFA vs NFA table.
- **"DFA divisible by 4":** draw the 4-state table (q0..q3 tracking last two bits), accepting state q0; show a trace like `1100`.
- **"DFA for number of 0s multiple of 3, with regular expression":** 3 states A, B, C; RE `1*(01*01*01*)*`.
- **"DFA for ±n or ±n.m":** draw S, Sg, I, D, F, dead; digits loop on I and F; explain `5.`/`.5` rejected.
- **"Elevator FA":** two states Ground/First, inputs Up/Down, output Red/Green per state (Moore).

*Source (GfG): Introduction of Finite Automata; Difference between DFA and NFA; Constructing a DFA for Binary Numbers Divisible by 2, 3 and 4; DFA that recognizes number of 0 is multiple of 3 — https://www.geeksforgeeks.org/theory-of-computation/introduction-of-finite-automata/ ; https://www.geeksforgeeks.org/theory-of-computation/difference-between-dfa-and-nfa/ ; https://www.geeksforgeeks.org/theory-of-computation/construct-dfa-which-interpreted-as-binary-number-is-divisible-by-2-3-4/ ; https://www.geeksforgeeks.org/theory-of-computation/dfa-that-recognizes-number-of-0-is-multiple-of-3-on-input-01/. The floating-point DFA, elevator machine and the regex for multiples of 3 zeros are not from GfG. Also fetched: https://www.geeksforgeeks.org/theory-of-computation/introduction-of-finite-automata/ . The Mealy/Moore table, state-count table and traces are standard theory (not from GfG).*

**Previous Written questions:**
- **Design a DFA to accept floating-point numbers of the form +/- n or +/- n.m, where n and m are decimal integers (non-empty strings over the digits \{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\}).** *[EGCB Assistant Engineer (CSE) 2022 compact it 717 (ET: BUET)]*
- **State diagram of DFA using binary strings having 0 with multiple of 3 on input \{0,1\}. Also showing regular expression.** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 836-837 (ET: N/A)], [Janata Bank Assistant System Administrator 2021 compact it 938 (ET: N/A)]*
- **Draw the state diagram of deterministic Finite Automata (DFA), which accepts set of all strings over \{0, 1\} which interpreted as binary number is divisible by 4.** *[RAKUB Programmer (PO) 12.10.2021 compact it 851 (ET: N/A)]*
- **Design a finite automaton for an elevator. The elevator can be at one of two floors: Ground or First. There is one button that controls the elevator, and it has two values: Up or Down. Also, there are two lights in the elevator that indicate the current floor: Red for Ground and Green for First.** *[SGFL Assistant General Engineer 2021 compact it 937 (ET: BUET)]*
- **What are the components of finite automation model? Difference between DFA and NFA.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1103-1104 (ET: AUST)]*
This DFA counts zeros modulo 3. State A (start and final) means the number of zeros is a multiple of 3.


### Key features of any finite automaton (GfG)
- **Input** (string of symbols), **output** (accept or reject), **states**, **state relation** (transitions) and **output relation** (final state decides the answer).
- A string is **accepted** if after reading all symbols the machine is in a final state; otherwise **rejected**.

### Worked example: DFA and NFA for "strings ending in a" (GfG)
Alphabet {a, b}, states {q0, q1}, final state q1.
| State | DFA on a | DFA on b | NFA on a | NFA on b |
|---|---|---|---|---|
| q0 | q1 | q0 | {q0, q1} | q0 |
| q1 | q1 | q0 | none | none |
- DFA trace for `bba`: q0 -b-> q0 -b-> q0 -a-> q1 (final) → **accepted**. For `ab`: q0 -a-> q1 -b-> q0 → **rejected**.
- NFA trace for `ba`: q0 -b-> q0, then on `a` it guesses {q0, q1}; q1 is final → **accepted**.
- The NFA is smaller in behaviour (no rule needed from q1), the DFA is fully defined.

### More DFA / NFA differences (GfG list, extra)
- DFA is a **single machine**; an NFA behaves like **many machines in parallel**.
- NFA **rejects** only when **all** branches fail; DFA rejects when it ends in a non-final state.
- Every DFA is an NFA, but **not** every NFA is a DFA.
- Regular expression → NFA is easy; DFA is harder to build directly.
- GfG's table says "dead states: allowed in NFA, not allowed in DFA". Many textbooks say a DFA uses an explicit dead (trap) state to make the transition function total. Mention the **trap state idea** when drawing a complete DFA; both views appear in exams.

### NFA → DFA in one line
- Subset construction: each DFA state = a **set** of NFA states. With n NFA states the DFA can have up to **2ⁿ** states. (See the NFA-to-DFA topic.)

### More DFA design patterns (state counts)
| Language | States |
|---|---|
| Strings ending in `a` | 2 |
| Even number of a's | 2 |
| Contains substring `ab` | 3 (plus none needed to trap) |
| Starts with `a` | 3 (including a dead state) |
| Length divisible by k | k |
| Binary divisible by k | k (remainders 0..k-1) |
| Exactly n a's | n + 2 (including dead state) |

### Divisible by 3: worked trace
Input `110` (decimal 6). Start at remainder 0. Read 1 → (2·0+1) mod 3 = 1. Read 1 → (2·1+1) mod 3 = 0. Read 0 → (2·0+0) mod 3 = 0. End in remainder 0 (final) → accepted. Input `101` (5): 0 → 1 → (2+0)=2 → (4+1)=5 mod 3 = 2 → rejected.

### Divisible by 4 trace
Input `1100` (12): q0 -1-> q1 -1-> q3 -0-> q2 -0-> q0 (final) → accepted. Input `110` (6): ends in q2 → rejected.

### Mealy vs Moore machines (for the elevator question)
| Point | Moore | Mealy |
|---|---|---|
| Output depends on | State only | State and input |
| Output is placed on | States | Transitions |
| Number of states | Usually more | Usually fewer |
| Output length for input length n | n + 1 | n |
- The elevator question (two lights, one per floor) is naturally a **Moore machine**: Red on Ground, Green on First. (Not from GfG.)

### Common exam traps & quick MCQ facts
- FA tuple: **(Q, Σ, δ, q₀, F)** — five items.
- DFA: exactly **one** move per (state, symbol); NFA: **zero, one or many**; NFA may have **ε**.
- DFA and NFA recognise the **same** class: regular languages.
- δ for NFA gives a **set** (power set 2^Q).
- DFA for "divisible by k" needs **k states**.
- Binary divisible by 4: last two bits **00**.
- Multiple-of-3 zeros: **3 states**; 1s are self-loops.
- FA has **no memory** except the state; so it cannot recognise aⁿbⁿ.
- A DFA with n states can be built from an NFA with n states in worst case **2ⁿ**.
- Complement a DFA by flipping final states.
- Start state is shown with an arrow in; final state with a double circle.
- Floating-point DFA: `5.` and `.5` are rejected because n and m must be non-empty.

### How to answer the previous questions
- **"Components of FA model + difference DFA/NFA":** list Q, Σ, δ, q₀, F with one line each, then give the 8-10 row DFA vs NFA table.
- **"DFA divisible by 4":** draw the 4-state table (q0..q3 tracking last two bits), accepting state q0; show a trace like `1100`.
- **"DFA for number of 0s multiple of 3, with regular expression":** 3 states A, B, C; RE `1*(01*01*01*)*`.
- **"DFA for ±n or ±n.m":** draw S, Sg, I, D, F, dead; digits loop on I and F; explain `5.`/`.5` rejected.
- **"Elevator FA":** two states Ground/First, inputs Up/Down, output Red/Green per state (Moore).

*Source (GfG): Introduction of Finite Automata; Difference between DFA and NFA; Constructing a DFA for Binary Numbers Divisible by 2, 3 and 4; DFA that recognizes number of 0 is multiple of 3 — https://www.geeksforgeeks.org/theory-of-computation/introduction-of-finite-automata/ ; https://www.geeksforgeeks.org/theory-of-computation/difference-between-dfa-and-nfa/ ; https://www.geeksforgeeks.org/theory-of-computation/construct-dfa-which-interpreted-as-binary-number-is-divisible-by-2-3-4/ ; https://www.geeksforgeeks.org/theory-of-computation/dfa-that-recognizes-number-of-0-is-multiple-of-3-on-input-01/. The floating-point DFA, elevator machine and the regex for multiples of 3 zeros are not from GfG. Also fetched: https://www.geeksforgeeks.org/theory-of-computation/introduction-of-finite-automata/ . The Mealy/Moore table, state-count table and traces are standard theory (not from GfG).*

**Previous Written questions:**
- **Design a DFA to accept floating-point numbers of the form +/- n or +/- n.m, where n and m are decimal integers (non-empty strings over the digits \{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\}).** *[EGCB Assistant Engineer (CSE) 2022 compact it 717 (ET: BUET)]*
- **State diagram of DFA using binary strings having 0 with multiple of 3 on input \{0,1\}. Also showing regular expression.** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 836-837 (ET: N/A)], [Janata Bank Assistant System Administrator 2021 compact it 938 (ET: N/A)]*
- **Draw the state diagram of deterministic Finite Automata (DFA), which accepts set of all strings over \{0, 1\} which interpreted as binary number is divisible by 4.** *[RAKUB Programmer (PO) 12.10.2021 compact it 851 (ET: N/A)]*
- **Design a finite automaton for an elevator. The elevator can be at one of two floors: Ground or First. There is one button that controls the elevator, and it has two values: Up or Down. Also, there are two lights in the elevator that indicate the current floor: Red for Ground and Green for First.** *[SGFL Assistant General Engineer 2021 compact it 937 (ET: BUET)]*
- **What are the components of finite automation model? Difference between DFA and NFA.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1103-1104 (ET: AUST)]*

---

## NFA to DFA Conversion & DFA Minimization

**Why it may come in exams:** DFA/NFA questions already appear (design problems, DFA vs NFA). The natural next question is "convert this NFA to DFA" or "minimize this DFA".

### NFA to DFA (subset construction)
1. Write the NFA transition table.
2. **DFA start state** = ε-closure of the NFA start state.
3. For each DFA state (a **set** of NFA states), find the set reached on each input symbol (with ε-closure). New sets become new DFA states.
4. **DFA final states** = sets that contain **at least one NFA final state**.
5. Repeat until no new sets appear; remove unreachable and dead states.
- A DFA can have up to **2ⁿ states** for an n-state NFA.

### Worked example (GfG)
- NFA: Q = {q0, q1, q2}, Σ = {a, b}, F = {q2}.
| δ | a | b |
|---|---|---|
| q0 | {q0, q1} | {q0} |
| q1 | ∅ | {q2} |
| q2 | ∅ | ∅ |
- DFA states: q0, {q0, q1}, {q0, q2}. Final state: **{q0, q2}**.

### DFA minimization (partition method)
1. **P0** = two groups: final states and non-final states.
2. Split a group when two states go to **different groups** on some input symbol → **P1, P2 …**
3. Stop when the partition does not change.
4. Merge each group into one state. The **number of groups = states in the minimal DFA**.
- Example: P0 = {q1,q2,q4} and {q0,q3,q5}. q5 behaves differently from q0 and q3 → P1 = {q1,q2,q4}, {q0,q3}, {q5}.
- Also remove **unreachable** and **dead** states first.

### Good and bad
| Minimization | |
|---|---|
| Advantages | Less memory, faster, same language |
| Disadvantages | Costly to compute; merged states are harder to read; only for DFAs |

**Step 1 — NFA to DFA, by subset construction.** The idea: **one DFA state represents the
SET of NFA states the machine could currently be in.**

| Step | What you do |
|---|---|
| 1 | the DFA's start state = **ε-closure(NFA start state)** |
| 2 | for each new set and each input symbol, compute where the NFA could go, then take the **ε-closure** of that |
| 3 | repeat until **no new sets appear** |
| 4 | a DFA state is **accepting if the set contains any NFA accepting state** |

**ε-closure(S)** = S itself plus every state reachable from it by ε-moves alone.

**The cost:** an NFA with **n** states can need up to **2ⁿ** DFA states, since every subset
is possible — the standard theoretical answer, even though real cases are usually far
smaller.

**Step 2 — DFA minimisation, by partitioning.** The idea: **merge states that no input can
ever tell apart.**

| Step | What you do |
|---|---|
| 1 | **remove unreachable states** |
| 2 | split into two groups: **accepting** and **non-accepting** |
| 3 | **split any group** whose members go to *different* groups on the same symbol |
| 4 | repeat until no group splits — each remaining group becomes **one state** |

Two states are **equivalent (indistinguishable)** if, for **every** input string, both either
accept or both reject. The result is the **unique minimal DFA** for that language —
uniqueness being the fact exams ask for.
First make the automaton deterministic. Then merge states that behave the same.


### ε-closure (needed when the NFA has ε-moves)
- **ε-closure(q)** = q itself plus every state reachable from q using only ε-moves.
- Example: if q0 -ε-> q1 and q1 -ε-> q2, then ε-closure(q0) = {q0, q1, q2}.
- The DFA start state = ε-closure of the NFA start state.

### Full worked conversion (GfG example, three iterations)
NFA: Q = {q0, q1, q2}, Σ = {a, b}, F = {q2}.
1. Start: `{q0}`. δ'({q0}, a) = {q0, q1} (new). δ'({q0}, b) = {q0}.
2. Add `{q0, q1}`: on a = δ(q0,a) ∪ δ(q1,a) = {q0,q1} ∪ ∅ = {q0, q1}. On b = {q0} ∪ {q2} = {q0, q2} (new).
3. Add `{q0, q2}`: on a = {q0,q1} ∪ ∅ = {q0, q1}. On b = {q0} ∪ ∅ = {q0}.
- Final DFA table:
| DFA state | a | b |
|---|---|---|
| **q0 (start)** | {q0, q1} | q0 |
| {q0, q1} | {q0, q1} | {q0, q2} |
| **{q0, q2} (final)** | {q0, q1} | q0 |
- Final state is {q0, q2} because it contains the NFA final state q2.
- This DFA accepts strings ending in `ab`. Test `aab`: q0 -a-> {q0,q1} -a-> {q0,q1} -b-> {q0,q2} (final) → accepted.

### Second example (small, to practise)
NFA for "ends in 1": states p, q; p on 0 → {p}; p on 1 → {p, q}; q has no moves; q is final.
- Start `{p}`. On 0: {p}. On 1: {p, q} (new).
- `{p, q}`: on 0 = {p}; on 1 = {p, q}.
- Final DFA: 2 states, `{p,q}` final. No blow-up here.

### Simplifying the DFA (GfG steps)
- Remove **unreachable** states (cannot be reached from the start).
- Remove **dead** states (cannot reach any final state).
- Merge **equivalent** states, then repeat until no change.
- GfG note: if a regular expression is hard to turn into a DFA, convert it to an **NFA first**, then to a DFA.

### DFA minimization, full algorithm (GfG)
1. **P0** = {final states}, {non-final states}.
2. k = 1. Build Pk from Pk-1: two states stay together only if, for **every** input symbol, they move into the **same group** of Pk-1.
3. Stop when Pk = Pk-1.
4. Merge every group into a single state. **Minimal DFA states = number of groups.**
- Distinguishable states: states in different groups; equivalent states: same group at the end.

### GfG worked minimization
DFA states q0..q5, finals q1, q2, q4. P0 = {q1,q2,q4}, {q0,q3,q5}.
| State | on 0 | on 1 |
|---|---|---|
| q1 | q2 | q5 |
| q2 | q2 | q5 |
| q4 | q2 | q5 |
| q0 | q3 | q1 |
| q3 | q0 | q4 |
| q5 | q5 | q5 |
- {q1,q2,q4} all go to the same groups → stay together.
- In {q0,q3,q5}: on input 1, q0 → q1 and q3 → q4 are both in the first group, but q5 → q5 is in the second group. So q5 splits off.
- P1 = {q1,q2,q4}, {q0,q3}, {q5}. Another round changes nothing → **3 states** in the minimal DFA.

### Comparison table
| Point | NFA → DFA | DFA minimization |
|---|---|---|
| Purpose | Remove non-determinism | Remove redundant states |
| Method | Subset construction | Partition refinement |
| Size effect | Up to 2ⁿ states | Fewer or equal states |
| Language | Unchanged | Unchanged |

### Common exam traps & quick MCQ facts
- DFA start state = **ε-closure of NFA start**.
- DFA final state = a set containing **at least one NFA final state**.
- NFA with n states → DFA with **at most 2ⁿ** states.
- Minimization starts with the **final / non-final** split (P0).
- Minimal DFA state count = **number of final groups** in the stable partition.
- Remove unreachable states **before** minimizing.
- The minimal DFA of a regular language is **unique** (up to renaming).
- Minimization works only on a **DFA**, not on an NFA.
- Dead (trap) state is not final and loops to itself.

### How to answer questions on this topic
- **"Convert this NFA to DFA":** build the table iteration by iteration as shown; mark final sets.
- **"Minimize this DFA":** write P0, refine to P1, P2..., then draw the merged DFA.
- **MCQ "number of states in the minimal DFA":** count the groups after refinement.

*Source (GfG): Conversion from NFA to DFA; Minimization of DFA — https://www.geeksforgeeks.org/theory-of-computation/conversion-from-nfa-to-dfa/ ; https://www.geeksforgeeks.org/theory-of-computation/minimization-of-dfa/. The 2ⁿ state bound is not from GfG. Re-fetched: https://www.geeksforgeeks.org/theory-of-computation/conversion-from-nfa-to-dfa/ , https://www.geeksforgeeks.org/theory-of-computation/minimization-of-dfa/ . The "ends in 1" example and the NFA with ε-closure example are the writer's own (not from GfG).*
First make the automaton deterministic. Then merge states that behave the same.


### ε-closure (needed when the NFA has ε-moves)
- **ε-closure(q)** = q itself plus every state reachable from q using only ε-moves.
- Example: if q0 -ε-> q1 and q1 -ε-> q2, then ε-closure(q0) = {q0, q1, q2}.
- The DFA start state = ε-closure of the NFA start state.

### Full worked conversion (GfG example, three iterations)
NFA: Q = {q0, q1, q2}, Σ = {a, b}, F = {q2}.
1. Start: `{q0}`. δ'({q0}, a) = {q0, q1} (new). δ'({q0}, b) = {q0}.
2. Add `{q0, q1}`: on a = δ(q0,a) ∪ δ(q1,a) = {q0,q1} ∪ ∅ = {q0, q1}. On b = {q0} ∪ {q2} = {q0, q2} (new).
3. Add `{q0, q2}`: on a = {q0,q1} ∪ ∅ = {q0, q1}. On b = {q0} ∪ ∅ = {q0}.
- Final DFA table:
| DFA state | a | b |
|---|---|---|
| **q0 (start)** | {q0, q1} | q0 |
| {q0, q1} | {q0, q1} | {q0, q2} |
| **{q0, q2} (final)** | {q0, q1} | q0 |
- Final state is {q0, q2} because it contains the NFA final state q2.
- This DFA accepts strings ending in `ab`. Test `aab`: q0 -a-> {q0,q1} -a-> {q0,q1} -b-> {q0,q2} (final) → accepted.

### Second example (small, to practise)
NFA for "ends in 1": states p, q; p on 0 → {p}; p on 1 → {p, q}; q has no moves; q is final.
- Start `{p}`. On 0: {p}. On 1: {p, q} (new).
- `{p, q}`: on 0 = {p}; on 1 = {p, q}.
- Final DFA: 2 states, `{p,q}` final. No blow-up here.

### Simplifying the DFA (GfG steps)
- Remove **unreachable** states (cannot be reached from the start).
- Remove **dead** states (cannot reach any final state).
- Merge **equivalent** states, then repeat until no change.
- GfG note: if a regular expression is hard to turn into a DFA, convert it to an **NFA first**, then to a DFA.

### DFA minimization, full algorithm (GfG)
1. **P0** = {final states}, {non-final states}.
2. k = 1. Build Pk from Pk-1: two states stay together only if, for **every** input symbol, they move into the **same group** of Pk-1.
3. Stop when Pk = Pk-1.
4. Merge every group into a single state. **Minimal DFA states = number of groups.**
- Distinguishable states: states in different groups; equivalent states: same group at the end.

### GfG worked minimization
DFA states q0..q5, finals q1, q2, q4. P0 = {q1,q2,q4}, {q0,q3,q5}.
| State | on 0 | on 1 |
|---|---|---|
| q1 | q2 | q5 |
| q2 | q2 | q5 |
| q4 | q2 | q5 |
| q0 | q3 | q1 |
| q3 | q0 | q4 |
| q5 | q5 | q5 |
- {q1,q2,q4} all go to the same groups → stay together.
- In {q0,q3,q5}: on input 1, q0 → q1 and q3 → q4 are both in the first group, but q5 → q5 is in the second group. So q5 splits off.
- P1 = {q1,q2,q4}, {q0,q3}, {q5}. Another round changes nothing → **3 states** in the minimal DFA.

### Comparison table
| Point | NFA → DFA | DFA minimization |
|---|---|---|
| Purpose | Remove non-determinism | Remove redundant states |
| Method | Subset construction | Partition refinement |
| Size effect | Up to 2ⁿ states | Fewer or equal states |
| Language | Unchanged | Unchanged |

### Common exam traps & quick MCQ facts
- DFA start state = **ε-closure of NFA start**.
- DFA final state = a set containing **at least one NFA final state**.
- NFA with n states → DFA with **at most 2ⁿ** states.
- Minimization starts with the **final / non-final** split (P0).
- Minimal DFA state count = **number of final groups** in the stable partition.
- Remove unreachable states **before** minimizing.
- The minimal DFA of a regular language is **unique** (up to renaming).
- Minimization works only on a **DFA**, not on an NFA.
- Dead (trap) state is not final and loops to itself.

### How to answer questions on this topic
- **"Convert this NFA to DFA":** build the table iteration by iteration as shown; mark final sets.
- **"Minimize this DFA":** write P0, refine to P1, P2..., then draw the merged DFA.
- **MCQ "number of states in the minimal DFA":** count the groups after refinement.

*Source (GfG): Conversion from NFA to DFA; Minimization of DFA — https://www.geeksforgeeks.org/theory-of-computation/conversion-from-nfa-to-dfa/ ; https://www.geeksforgeeks.org/theory-of-computation/minimization-of-dfa/. The 2ⁿ state bound is not from GfG. Re-fetched: https://www.geeksforgeeks.org/theory-of-computation/conversion-from-nfa-to-dfa/ , https://www.geeksforgeeks.org/theory-of-computation/minimization-of-dfa/ . The "ends in 1" example and the NFA with ε-closure example are the writer's own (not from GfG).*

---

## Context-Free Grammar, Derivation Trees & Ambiguity

### What is a context-free grammar (CFG)?
- A CFG is a set of rules to generate the strings of a language. It has four parts **G = (V, T, P, S)**:
  - **V** – variables (non-terminals, like S, A, E).
  - **T** – terminals (actual symbols, like a, b, id).
  - **P** – production rules.
  - **S** – start symbol.
- **"Context-free"** means each rule has **exactly one variable on the left**: `A → (V ∪ T)*`.
- A CFG describes **nested structure**, so it is more powerful than regular expressions. It cannot check meaning (semantics).

### Derivation and parse tree
- **Derivation:** start from S and replace variables step by step until only terminals remain.
- **Leftmost derivation (LMD):** always replace the leftmost variable. **Rightmost derivation (RMD):** replace the rightmost variable.
- **Parse (derivation) tree:** a tree showing how the string comes from S. Root = S, leaves = terminals.

### Worked example: number of steps (MCQ)
- Grammar: `A → aA | a | b`. Derive `aab`:
  - `A ⇒ aA ⇒ aaA ⇒ aab` → **3 steps**. (MCQ answer 3.)

### Worked example: derivation tree for "bab" (written)
- Grammar: `S → bSb | a | b`.
- Derivation: `S ⇒ bSb ⇒ bab` (the middle S uses `S → a`).
```
      S
    / | \
   b  S  b
      |
      a
```
- Leaves read left to right: b a b = **bab**. (Derivation worked out by the writer using GfG's method; the exact grammar is from the question.)

### CFG for palindromes
- **Palindrome over {a, b}** (GfG): **`S → ε | a | b | aSa | bSb`**.
  - `aSa` and `bSb` add the same letter to both ends. `ε | a | b` are the middle.
- Odd-length only: `S → aSa | bSb | a | b`.
- **Palindrome numbers (decimal, written question, not from GfG):** `S → 0S0 | 1S1 | 2S2 | ... | 9S9 | 0 | 1 | ... | 9 | ε`. (Take care with a leading zero if numbers must not start with 0.)
- Example: `S ⇒ aSa ⇒ abSba ⇒ ababa`.
- Other patterns: balanced parentheses `S → ε | (S) | SS`.

### Ambiguity
- A grammar is **ambiguous** if **some string has more than one parse tree** (or more than one leftmost or rightmost derivation).
- Ambiguity is bad for compilers: the same code could get two meanings.

### Show `E → E + E | E * E | id` is ambiguous for `id + id * id`
- **Tree 1 (multiplication first):** `E ⇒ E + E ⇒ id + E ⇒ id + E * E ⇒ id + id * id`. Meaning: `id + (id * id)`.
- **Tree 2 (addition first):** `E ⇒ E * E ⇒ E + E * E ⇒ id + id * id`. Meaning: `(id + id) * id`.
```
Tree 1 (id + (id*id))        Tree 2 ((id+id) * id)
        E                            E
      / | \                        / | \
     E  +  E                      E  *  E
     |    /|\                    /|\    |
    id   E * E                  E + E   id
         |   |                  |   |
         id  id                 id  id
```
- **Two different parse trees for the same string ⇒ the grammar is ambiguous.** (Try id = 1, 2, 3 in order: `1 + 2*3 = 7` but `(1+2)*3 = 9`. Different meanings, same string.)

### Removing ambiguity
- Use **precedence** (higher-priority operators deeper in the tree) and **associativity** (left recursion for left-to-right).
- **Unambiguous grammar:**
```
E → E + T | T
T → T * F | F
F → ( E ) | id
```
  - `F` binds tightest, then `T` (`*`), then `E` (`+`). Each string now has one parse tree.
- Also: simplify rules, remove left recursion where needed, and left-factor.
- Left recursion makes operators **left-associative**; right recursion makes them **right-associative** (like `^`).

### "Context free grammar (like as ...)" (incomplete written question)
- Write the 4-tuple, one small example (e.g. `S → aSb | ε` for aⁿbⁿ), and how the string `aabb` is derived: `S ⇒ aSb ⇒ aaSbb ⇒ aabb`.

### CFG vs regular grammar
| Point | Regular grammar | CFG |
|---|---|---|
| Rule shape | `A → aB \| a` | `A → any string` |
| Power | Limited | More expressive |
| Machine | Finite automaton | Pushdown automaton |
| Handles nesting? | No | Yes |

![A derivation tree for the expression 3 * 5 + 6 using the grammar E to T, with the root E branching to E, plus and T, the left E deriving T times F for 3 and 5, and the right T deriving F for 6](../images/derivation-tree-gfg.webp)

*A **derivation (parse) tree** for `3 * 5 + 6`. Read it as a record of **how the start symbol was rewritten into the final string**: the **root is the start symbol E**, every **internal node is a variable (non-terminal)** replaced by one production, and the **leaves, read left to right, spell the input** — `3 * 5 + 6`. Two things this particular tree demonstrates. First, **precedence is built into the grammar's shape**: `3 * 5` sits lower in the tree than `+ 6`, so the multiplication is grouped first and will be evaluated first — the grammar, not the parser, decides that. Second, it illustrates the derivation process the steps describe: keep applying productions, replacing one variable at a time, until **only terminals are left**. A **leftmost derivation** always expands the leftmost variable, a **rightmost** the rightmost; both can produce the same tree. **Ambiguity** is the thing to watch for: a grammar is **ambiguous if some string has more than one distinct parse tree** (equivalently, more than one leftmost derivation) — the classic case being `a + b * c` under a grammar with no precedence rules, and the dangling-`else` problem. Ambiguity matters because a compiler would not know which meaning to compile, so grammars are rewritten to remove it. (Diagram: GeeksforGeeks, "Phases of a Compiler".)*
You keep replacing variables until only terminals are left. The picture of these steps is the parse tree.


### Language of a grammar
- **L(G) = { w ∈ T* | S ⇒* w }** : all terminal strings that S can derive in zero or more steps.
- `⇒` is one step; `⇒*` is zero or more steps.

### What is NOT a CFG
- A rule with a **terminal on the left** (like `a → bSa`) is not context-free. The left side must be **one variable**.

### CFG vs finite automata vs regular expressions (GfG)
| Model | What it does |
|---|---|
| Finite automaton | Accepts or rejects a string by computation |
| Regular expression | Matches strings by describing structure |
| CFG | **Generates** strings by recursive replacement |

### More CFG design examples
| Language | Grammar |
|---|---|
| aⁿbⁿ (n ≥ 0) | `S → aSb \| ε` |
| Balanced parentheses | `S → ε \| (S) \| SS` |
| Arithmetic expressions (GfG) | `E → int \| E Op E \| (E)`, `Op → + \| - \| * \| /` |
| Equal a's and b's | `S → aSb \| bSa \| SS \| ε` |
| Strings over {a,b} ending in a | `S → AS' ...` simpler: `S → aS \| bS \| a` |

- GfG derivation: `E ⇒ E Op E ⇒ E Op int ⇒ int Op int ⇒ int / int` (a rightmost derivation).

### More on ambiguity
- **GfG example 2:** `E → I | E+E | E*E | (E)`, `I → 0|1|...|9`. String `3*2+5` has two leftmost derivations: `E ⇒ E*E ⇒ I*E ⇒ 3*E+E ⇒ 3*2+5` and `E ⇒ E+E ⇒ E*E+E ⇒ 3*2+5`.
- Other ambiguous grammars: `S → aS | Sa | ε`, `A → AA | (A) | a`, `S → SS | AB`.
- **Left and right recursion together** (`S → SaS | ε`) gives ambiguity.
- A grammar can be ambiguous **even without recursion** (`S → aB | ab`, string `ab`).
- **Inherently ambiguous language:** every grammar for it is ambiguous. Example: `{aⁿbⁿcᵐdᵐ} ∪ {aⁿbᵐcᵐdⁿ}`.
- **Four ways to remove ambiguity (GfG):** simplify rules; set precedence and associativity; fix left recursion; left-factor common prefixes (`A → αβ | αγ` becomes `A → αA'`, `A' → β | γ`).
- Ambiguity cannot always be removed, and there is **no algorithm** to decide if a CFG is ambiguous (undecidable).

### Step-by-step: build a parse tree from a derivation
1. Put S at the root.
2. For each rule applied, give the replaced variable children = the right-hand-side symbols, left to right.
3. Repeat for each new variable (leftmost first for LMD).
4. Read leaves from left to right; they must spell the string.

Example with `E → E+T | T`, `T → T*F | F`, `F → (E) | id` for `id + id * id`:
`E ⇒ E+T ⇒ T+T ⇒ F+T ⇒ id+T ⇒ id+T*F ⇒ id+F*F ⇒ id+id*F ⇒ id+id*id`. The `*` ends up deeper in the tree than `+`, so `*` is done first.

### Common exam traps & quick MCQ facts
- CFG = 4-tuple **(V, T, P, S)**.
- Left side of each CFG rule = exactly **one non-terminal**.
- CFG cannot check **semantics** (types, declarations).
- Ambiguous = one string, **two or more parse trees** (or two LMDs/RMDs).
- Number of steps in a derivation = number of rules applied. For `A → aA | a | b` and `aab`: **3**.
- Palindrome CFG: `S → ε | a | b | aSa | bSb`.
- Regular languages ⊂ context-free languages; the CFG machine is the **PDA**.
- Left recursion → left associativity; right recursion → right associativity.
- Precedence is encoded by **levels of non-terminals** (E, T, F).
- Parse tree: root = start symbol, leaves = terminals, internal nodes = variables.
- Ambiguity detection is **undecidable**.

### How to answer the previous questions
- **"Number of steps to get aab from A → aA|a|b":** `A ⇒ aA ⇒ aaA ⇒ aab` = 3 steps.
- **"Show E → E+E | E*E | id is ambiguous for id+id*id" (asked twice):** write two different leftmost derivations or draw the two trees shown above, state the two meanings `id+(id*id)` and `(id+id)*id`, and conclude ambiguous. Optionally give the fix (E, T, F grammar).
- **"CFG for a palindrome number":** use the digit-palindrome grammar `S → dSd | d | ε` for each digit d, show one derivation.
- **"Context free grammar (like as ...)":** define G=(V,T,P,S), give `S → aSb | ε`, derive `aabb`.
- **"Derivation tree for bab from S → bSb | a | b":** `S ⇒ bSb ⇒ bab`; draw the tree with root S, children b, S, b and S → a.

*Source (GfG): What is Context-Free Grammar; Ambiguous Grammar; Removal of Ambiguity; Chomsky Hierarchy — https://www.geeksforgeeks.org/what-is-context-free-grammar/ ; https://www.geeksforgeeks.org/compiler-design/ambiguous-grammar/ ; https://www.geeksforgeeks.org/removal-of-ambiguity-converting-an-ambiguos-grammar-into-unambiguos-grammar/ ; https://www.geeksforgeeks.org/chomsky-hierarchy-in-theory-of-computation/. The "bab" tree, decimal-palindrome grammar and the 7-vs-9 numeric check are the writer's own (not from GfG). Re-fetched for this elaboration: https://www.geeksforgeeks.org/what-is-context-free-grammar/ and https://www.geeksforgeeks.org/compiler-design/ambiguous-grammar/. The undecidability note and the extra grammar table are standard theory (not from GfG).*

**Previous MCQ questions:**
- **Number of steps required to get 'aab' from A→ aA|a|b—** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*

**Previous Written questions:**
- **Consider the grammar: E -> E + E | E * E | id. Show that the grammar is ambiguous for the string: id + id * id.** [SO IT 25-07-2026]
- **6.15 Consider the grammar: E \to E + E \mid E * E \mid id. Show that the grammar is ambiguous for the string: id + id * id.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **How CFG to represent a palindrome number?** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 858 (ET: N/A)]*
- **Context free Grammar: (like as....)** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 864 (ET: BUET)]*
- **Draw a derivation tree for the string “bab” from the CFG given by- S \to bSb \mid a \mid b** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 877-878 (ET: BUET)]*
