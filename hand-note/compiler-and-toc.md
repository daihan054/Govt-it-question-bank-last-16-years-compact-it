# Compiler Design & Theory of Computation — Hand Note

Source: `all-previous-year-answer/written-answers/compiler-and-toc.md` and `all-previous-year-answer/mcq-answers/compiler-and-toc.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Compiler vs Interpreter (and Language Translators) (0, 8)](#compiler-vs-interpreter-and-language-translators-0-8)
2. [Regular Expressions & Regular Languages (4, 2)](#regular-expressions--regular-languages-4-2)
3. [Context-Free Grammar, Derivation Trees & Ambiguity (1, 5)](#context-free-grammar-derivation-trees--ambiguity-1-5)
4. [Finite Automata: DFA, NFA & Design Problems (0, 5)](#finite-automata-dfa-nfa--design-problems-0-5)
5. [Phases of a Compiler: Lexical Analysis, Tokens, Semantic Errors (0, 3)](#phases-of-a-compiler-lexical-analysis-tokens-semantic-errors-0-3)
6. [Pushdown Automata (PDA) (1, 0)](#pushdown-automata-pda-1-0)
7. [Parsing: Top-Down and Bottom-Up (0, 1)](#parsing-top-down-and-bottom-up-0-1)
8. [Code Optimization (0, 1)](#code-optimization-0-1)
9. [Linker and Loader (0, 1)](#linker-and-loader-0-1)

# TOPIC which may come in future exam

1. [Chomsky Hierarchy (Types of Grammars and Languages)](#chomsky-hierarchy-types-of-grammars-and-languages-0-0)
2. [NFA to DFA Conversion & DFA Minimization](#nfa-to-dfa-conversion--dfa-minimization-0-0)
3. [Turing Machine](#turing-machine-0-0)
4. [Pumping Lemma & Non-Regular Languages](#pumping-lemma--non-regular-languages-0-0)
5. [Symbol Table in a Compiler](#symbol-table-in-a-compiler-0-0)
6. [Intermediate Code & Three-Address Code](#intermediate-code--three-address-code-0-0)
7. [FIRST, FOLLOW & LL(1) Parsing Table](#first-follow--ll1-parsing-table-0-0)
8. [LR Parsers: LR(0), SLR, CLR, LALR](#lr-parsers-lr0-slr-clr-lalr-0-0)
9. [Left Recursion Removal & Left Factoring](#left-recursion-removal--left-factoring-0-0)
10. [Decidability, Undecidability & the Halting Problem](#decidability-undecidability--the-halting-problem-0-0)

---

## Compiler vs Interpreter (and Language Translators) (0, 8)

### What is a compiler?
- A compiler is a translator. It takes a **high-level language** program and produces **low-level code** (machine or assembly code).
- It translates the **whole program at once**, before running it.
- It creates an **executable file** (like `.exe`).
- It checks many errors (syntax, some semantic errors, limits, ranges) and shows **all errors after compilation**.
- After compilation you do **not need the source code** to run the program.
- Language examples: **C, C++, C#**, Go, Rust.

### What is an interpreter?
- An interpreter reads and **runs the program line by line** (statement by statement).
- It does **not create a separate executable file**.
- It stops at the **first error** it meets, so errors show **one at a time**.
- You need the **source code every time** you run it.
- Language examples: **Python, Ruby, Perl, JavaScript, MATLAB, SNOBOL**.
- **"Interpreted language" (written question):** a language whose programs are mostly executed by an interpreter at run time, without first producing a standalone executable. Python is the standard example.

### Main differences (exam table)
| Point | Compiler | Interpreter |
|---|---|---|
| Translation unit | Whole program at once | One statement at a time |
| Output | Machine code / executable | No permanent output |
| Speed of execution | Faster | Slower |
| Speed of translation | Slow to compile large code | Starts immediately |
| Error reporting | All errors after compile | Line by line, stops at first error |
| Debugging | Harder | Easier |
| Source code needed to run | No | Yes |
| Change in source | Must recompile | Just run again |
| Optimization | Full, up-front optimization possible | Limited |
| Memory | More (object code kept) | Less |
| CPU use | Higher during compile | Lower |
| Model | Linking-loading model | Interpretation model |
| Typical use | Production software | Development, scripting |
| Examples | C, C++, C# | Python, Ruby, Perl |

### Advantages and disadvantages
| | Compiler | Interpreter |
|---|---|---|
| Advantages | Fast running code; better security through analysis; helpful debugging tools | Easy to debug; flexible; automatic memory management |
| Disadvantages | Long compile time for big programs; recompile after every change; only finds syntax and some semantic errors | Runs slower; needs interpreter and source each time; limited optimization |

### Compiled vs interpreted languages (GfG view)
- Compiled languages: errors are found **before** running; less run-time work; usually **platform specific**.
- Interpreted languages: many errors found **while running**; extra run-time overhead; source code can run on many platforms if the interpreter is present.
- **Note:** The line is not strict. Java compiles to bytecode, then the JVM interprets or compiles it. (This Java point is **not from GfG**'s fetched pages.)

### Role of each (written question)
- **Compiler role:** turn source into fast machine code, check errors, optimize.
- **Interpreter role:** run code quickly during development, help testing and scripting.

### Other language processors
- **Assembler:** assembly language → machine code.
- **Compiler:** high-level → machine/assembly code.
- **Interpreter:** executes high-level code directly.

### Phases of a compiler (asked with this question)
- The six phases are: **lexical analysis → syntax analysis → semantic analysis → intermediate code generation → code optimization → code generation**. See the "Phases of a Compiler" topic.

### Open source software (asked together in one question)
- (This part is **not from GfG**.) **Advantages:** free or cheap, source code visible so people can check and fix bugs, community support, easy to customise, no vendor lock-in. **Disadvantages:** may lack official support, can be hard to use, security depends on how well it is maintained, compatibility issues, uneven documentation.

```mermaid
flowchart LR
  S["Source Program"] --> C["Compiler"]
  C --> O["Executable File"]
  O --> R["Run and get output"]
  S --> I["Interpreter"]
  I --> R2["Run line by line and get output"]
```
A compiler translates first and runs later. An interpreter translates and runs together.

*Source (GfG): Difference Between Compiler and Interpreter; Difference between Compiled and Interpreted Language; Phases of a Compiler — https://www.geeksforgeeks.org/compiler-design/difference-between-compiler-and-interpreter/ ; https://www.geeksforgeeks.org/compiler-design/compiler-vs-interpreter-2/ ; https://www.geeksforgeeks.org/compiler-design/phases-of-a-compiler/. The open-source advantages/disadvantages and the Java note are not from GfG.*

**Previous Written questions:**
- **b) Write down the difference between Interpreter and Compiler?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1036 (ET: BUET)], [BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 672 (ET: N/A)], [CAAB Assistant Programmer (AP) 2022 compact it 725 (ET: N/A)], [PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 865 (ET: BUET)], [Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)], [BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 678 (ET: N/A)]*
- **What are Compilers and Interpreters? Briefly describe their role and differences. Write some key points on the advantages and disadvantages of Open Source Software.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **(a) Difference between interpreter and compiler. Write down the phases of a compiler.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 488 (ET: N/A)]*
- **Define an Interpreted language.** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 823 (ET: BUET)]*
- **Difference between compiler and interpreter with example?** *[Bangladesh Competition Commission Programmer 2019 compact it 1059 (ET: DU)]*
- **Compiler and Interpreter-এর মধ্যে পার্থক্য লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1080 (ET: N/A)]*
- **Difference between Interpreter and Compiler.** *[Palli Sanchay Bank Assistant Database Administrator 2018 compact it 1169 (ET: N/A)]*
- **Write difference between compiler and interpreter.** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 317]]*

## Regular Expressions & Regular Languages (4, 2)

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

```mermaid
flowchart LR
  RE["Regular Expression"] --> N["NFA"]
  N --> D["DFA"]
  D --> M["Minimal DFA"]
  D --> L["Regular Language"]
```
A regular expression, an NFA and a DFA all describe the same class of languages.

*Source (GfG): Regular Expressions, Regular Grammar and Regular Languages; Designing Finite Automata from Regular Expression; GATE CS 2020 Q17; Closure properties of Regular languages — https://www.geeksforgeeks.org/theory-of-computation/regular-expressions-regular-grammar-and-regular-languages/ ; https://www.geeksforgeeks.org/theory-of-computation/designing-finite-automata-from-regular-expression-set-1/ ; https://www.geeksforgeeks.org/questions/which-one-of-the-following-regular-expressions-represents-the-1/ ; https://www.geeksforgeeks.org/closure-properties-of-regular-languages/. The number-of-0s RE and the bank-answer notes are not from GfG.*

**Previous MCQ questions:**
- **Complement of a regular set is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*
- **Which of the following regular expressions represents the set of all the binary strings with an odd number of 1's?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*
- **Which of the following is the regular expression to represent all the binary strings with odd number of 1's?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*
- **Which one of the following regular expressions represents the set of all binary strings with an odd number of 1's?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)]*

**Previous Written questions:**
- **Which one of the following regular expressions represents the language: the set of all binary strings having two consecutive 0s and two consecutive 1s?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 448 (ET: BUET)]*
- **Which one of the following regular expressions represents the language: The set of all binary strings having two consecutive 0's and two consecutive 1's? Explain why?** *[BITAC Assistant Programmer 27.10.2023 compact it 561 (ET: BUTEX)]*

## Context-Free Grammar, Derivation Trees & Ambiguity (1, 5)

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

```mermaid
flowchart TD
  S["Start S"] --> A["Apply production"]
  A --> B["Replace a variable"]
  B --> C{"Only terminals left?"}
  C -->|No| B
  C -->|Yes| D["String derived"]
```
You keep replacing variables until only terminals are left. The picture of these steps is the parse tree.

*Source (GfG): What is Context-Free Grammar; Ambiguous Grammar; Removal of Ambiguity; Chomsky Hierarchy — https://www.geeksforgeeks.org/what-is-context-free-grammar/ ; https://www.geeksforgeeks.org/compiler-design/ambiguous-grammar/ ; https://www.geeksforgeeks.org/removal-of-ambiguity-converting-an-ambiguos-grammar-into-unambiguos-grammar/ ; https://www.geeksforgeeks.org/chomsky-hierarchy-in-theory-of-computation/. The "bab" tree, decimal-palindrome grammar and the 7-vs-9 numeric check are the writer's own (not from GfG).*

**Previous MCQ questions:**
- **Number of steps required to get 'aab' from A→ aA|a|b—** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*

**Previous Written questions:**
- **Consider the grammar: E -> E + E | E * E | id. Show that the grammar is ambiguous for the string: id + id * id.** [SO IT 25-07-2026]
- **6.15 Consider the grammar: E \to E + E \mid E * E \mid id. Show that the grammar is ambiguous for the string: id + id * id.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **How CFG to represent a palindrome number?** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 858 (ET: N/A)]*
- **Context free Grammar: (like as....)** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 864 (ET: BUET)]*
- **Draw a derivation tree for the string “bab” from the CFG given by- S \to bSb \mid a \mid b** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 877-878 (ET: BUET)]*

## Finite Automata: DFA, NFA & Design Problems (0, 5)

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

```mermaid
stateDiagram-v2
  [*] --> A
  A --> B: 0
  B --> C: 0
  C --> A: 0
  A --> A: 1
  B --> B: 1
  C --> C: 1
```
This DFA counts zeros modulo 3. State A (start and final) means the number of zeros is a multiple of 3.

*Source (GfG): Introduction of Finite Automata; Difference between DFA and NFA; Constructing a DFA for Binary Numbers Divisible by 2, 3 and 4; DFA that recognizes number of 0 is multiple of 3 — https://www.geeksforgeeks.org/theory-of-computation/introduction-of-finite-automata/ ; https://www.geeksforgeeks.org/theory-of-computation/difference-between-dfa-and-nfa/ ; https://www.geeksforgeeks.org/theory-of-computation/construct-dfa-which-interpreted-as-binary-number-is-divisible-by-2-3-4/ ; https://www.geeksforgeeks.org/theory-of-computation/dfa-that-recognizes-number-of-0-is-multiple-of-3-on-input-01/. The floating-point DFA, elevator machine and the regex for multiples of 3 zeros are not from GfG.*

**Previous Written questions:**
- **Design a DFA to accept floating-point numbers of the form +/- n or +/- n.m, where n and m are decimal integers (non-empty strings over the digits \{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\}).** *[EGCB Assistant Engineer (CSE) 2022 compact it 717 (ET: BUET)]*
- **State diagram of DFA using binary strings having 0 with multiple of 3 on input \{0,1\}. Also showing regular expression.** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 836-837 (ET: N/A)], [Janata Bank Assistant System Administrator 2021 compact it 938 (ET: N/A)]*
- **Draw the state diagram of deterministic Finite Automata (DFA), which accepts set of all strings over \{0, 1\} which interpreted as binary number is divisible by 4.** *[RAKUB Programmer (PO) 12.10.2021 compact it 851 (ET: N/A)]*
- **Design a finite automaton for an elevator. The elevator can be at one of two floors: Ground or First. There is one button that controls the elevator, and it has two values: Up or Down. Also, there are two lights in the elevator that indicate the current floor: Red for Ground and Green for First.** *[SGFL Assistant General Engineer 2021 compact it 937 (ET: BUET)]*
- **What are the components of finite automation model? Difference between DFA and NFA.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1103-1104 (ET: AUST)]*

## Phases of a Compiler: Lexical Analysis, Tokens, Semantic Errors (0, 3)

### The six phases
| # | Phase | Job | Output |
|---|---|---|---|
| 1 | **Lexical analysis** (scanner) | Read characters, make **tokens** | Token stream |
| 2 | **Syntax analysis** (parser) | Check grammar rules, build tree | Parse / syntax tree |
| 3 | **Semantic analysis** | Check meaning (types, declarations) | Annotated tree |
| 4 | **Intermediate code generation** | Machine-independent code | Three-address code |
| 5 | **Code optimization** | Make code faster/smaller | Better intermediate code |
| 6 | **Code generation** | Make machine/assembly code | Target code |
- **Front end (analysis):** phases 1–4. **Back end (synthesis):** phases 5–6.
- The **symbol table** and the **error handler** are used by all phases.

### Example
- Source: `a = b + c * d;`
- Intermediate code: `t1 = c * d`, `t2 = b + t1`, `a = t2`.
- Assembly: `LOAD R1,c` / `LOAD R2,d` / `MUL R1,R2` / `LOAD R3,b` / `ADD R3,R1` / `STORE a,R3`.

### Lexical analysis in detail
- The lexical analyzer reads the source **left to right, character by character**, and groups them into **tokens**.
- **Token** = smallest meaningful unit. **Lexeme** = the actual characters (`273`). **Pattern** = the rule that matches (digits).
- **Token types:** keywords (`int`, `if`), identifiers (`count`), constants (`10`, `"Hi"`), operators (`+`, `==`), special symbols (`; , { }`).
- It uses a **DFA** to recognise token patterns.
- **Five steps:** input pre-processing → tokenization → classification → validation → output.
- Example: `int x = 10;` → `int`(keyword), `x`(identifier), `=`(operator), `10`(constant), `;`(symbol) = **5 tokens**.

### How a compiler handles comments (written)
- The lexical analyzer **removes comments and white space** (spaces, tabs, newlines) before making tokens. Comments are for humans and give nothing to the program, so no token is created for them. This keeps later phases simple.
- Preprocessor directives and macros are also handled early. (Comment stripping is done by the scanner; the nesting rules of comments differ by language and are **not from GfG**.)

### Count the tokens (written)
- Statement: `Power=bpdb*(nuclear+coal+hydro)`
- Split it (spaces do not matter): `Power` `=` `bpdb` `*` `(` `nuclear` `+` `coal` `+` `hydro` `)`
- Count: identifiers `Power`, `bpdb`, `nuclear`, `coal`, `hydro` = 5; operators `=`, `*`, `+`, `+` = 4; parentheses `(`, `)` = 2. Total 5 + 4 + 2 = **11 tokens**.
- (GfG shows how to count tokens in another program: 27 tokens for its sample; the count above is the writer's own application, not from GfG.)

### Semantic analysis and semantic errors (written)
- **Syntax analysis** checks the **structure**. **Semantic analysis** checks the **meaning**.
- **Tasks:** type checking, scope resolution, type conversion, function call checks, label checks, flow-control checks, symbol-table handling.
- **Semantic errors (5 kinds):** **type mismatch** (`int a; a = "hello";`), **undeclared variable**, **multiple declaration** of one name, **misuse of reserved keyword**, **wrong function call** (wrong number of arguments).
- Example: `int a = 5; float b = 3.5; a = a + b;` → cannot assign float to int.
- The code can be **syntactically correct but semantically wrong**.
- **Static semantics** are checked at compile time (types, declarations). **Dynamic semantics** appear at run time (divide by zero).

### Errors by phase
| Phase | Error type | Example |
|---|---|---|
| Lexical | Invalid token/character | `@` misuse, bad identifier `2abc` |
| Syntax | Grammar error | Missing `;`, unmatched `(` |
| Semantic | Meaning error | Undeclared variable, type mismatch |
| Intermediate code | Correctness | Division by zero constant |
| Optimization | Redundancy | Unreachable code |
| Code generation | Machine limits | Not enough registers |

```mermaid
flowchart LR
  A["Source Code"] --> B["Lexical Analyzer"]
  B --> C["Syntax Analyzer"]
  C --> D["Semantic Analyzer"]
  D --> E["Intermediate Code"]
  E --> F["Code Optimizer"]
  F --> G["Code Generator"]
```
Source code goes through six phases. Each phase passes its output to the next one.

*Source (GfG): Phases of a Compiler; Introduction of Lexical Analysis; Working of Lexical Analyzer in Compiler; Semantic Analysis in Compiler Design — https://www.geeksforgeeks.org/compiler-design/phases-of-a-compiler/ ; https://www.geeksforgeeks.org/compiler-design/introduction-of-lexical-analysis/ ; https://www.geeksforgeeks.org/compiler-design/working-of-lexical-analyzer-in-compiler/ ; https://www.geeksforgeeks.org/semantic-analysis-in-compiler-design/. The 11-token count and comment-nesting remark are not from GfG.*

**Previous Written questions:**
- **(a) How does a compiler handle comments in source code?** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 483 (ET: N/A)]*
- **What is the total number of tokens that will be generated by the logical analyzer for the C statement given below? You can disigned the spaces:** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 447 (ET: BUET)]*
- **Explain Semantic Error in a context of Compiler.** *[SGFL Assistant General Engineer 2021 compact it 935 (ET: BUET)]*

## Pushdown Automata (PDA) (1, 0)

### Why PDA?
- A finite automaton has **no memory**, so it cannot count (it cannot check `aⁿbⁿ`).
- A **pushdown automaton (PDA)** is a finite automaton **plus a stack**. It accepts **context-free languages**.

### The stack
- The stack works **LIFO** (last in, first out).
- **Allowed operations: push** (put a symbol on top) **and pop** (remove the top symbol). (MCQ: the legal PDA operations are push and pop — the garbled option "Pushod" meant push. Insert/delete are not the stack operations.)
- Also the PDA can look at the top symbol.

### Formal definition: 7-tuple
- **PDA = (Q, Σ, Γ, δ, q₀, Z, F)**
  - **Q** states, **Σ** input symbols, **Γ** stack symbols, **q₀** start state, **Z** initial stack symbol, **F** final states.
  - **δ:** `Q × (Σ ∪ {ε}) × Γ → Q × Γ*`.
- In one move the PDA: reads an input symbol (or ε) + looks at the top of the stack → changes state → **replaces** the top by a string (push/pop).

### Instantaneous description (ID)
- A triple **(q, w, α)**: current state, remaining input, stack contents (top on left).
- **⊢** = one move; **⊢\*** = many moves.

### Acceptance
1. **By empty stack:** input is finished and the stack is empty.
2. **By final state:** input is finished and the machine is in a final state.
- Both modes are equivalent in power.

### Example: language {aⁿbⁿ | n > 0}
- Push `A` for each `a`; pop `A` for each `b`.
- Transitions:
  - δ(q0, a, Z) = (q0, AZ)
  - δ(q0, a, A) = (q0, AA)
  - δ(q0, b, A) = (q1, ε)
  - δ(q1, b, A) = (q1, ε)
  - δ(q1, ε, Z) = (q1, ε)
- On `aaabbb`: three pushes, three pops, then Z is removed → accepted.

### DPDA vs NPDA
| | DPDA | NPDA |
|---|---|---|
| Moves | Only one for a given state, input, stack top | Several possible |
| Power | Less | **More** — some CFLs need an NPDA |
- **Not every NPDA can be converted to a DPDA** (unlike NFA to DFA).

### Uses
- Checking nested structures: parentheses, HTML tags, programming language syntax (parsing).

### FA vs PDA
| | Finite automaton | Pushdown automaton |
|---|---|---|
| Memory | None | Stack |
| Language | Regular | Context-free |

```mermaid
flowchart LR
  IN["Input tape"] --> CU["Finite control"]
  CU --> ST["Stack (push / pop)"]
  CU --> AR["Accept / Reject"]
```
The control unit reads input and uses the stack as memory. This extra memory lets it accept context-free languages.

*Source (GfG): Introduction of Pushdown Automata; Chomsky Hierarchy in Theory of Computation — https://www.geeksforgeeks.org/theory-of-computation/introduction-of-pushdown-automata/ ; https://www.geeksforgeeks.org/chomsky-hierarchy-in-theory-of-computation/*

**Previous MCQ questions:**
- **Which of the operation is eligible in Push Down Automate?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*

## Parsing: Top-Down and Bottom-Up (0, 1)

### What is parsing?
- **Parsing (syntax analysis)** checks whether the token stream follows the grammar of the language. It also builds a **parse tree**.
- The tool that does it is the **parser**. It takes tokens from the lexical analyzer and produces an intermediate representation.

### Top-down parsing
- Builds the parse tree from the **root (start symbol) down to the leaves**.
- Uses **leftmost derivation**: expands non-terminals using grammar rules.
- **Types:**
  - **Recursive descent parser** – uses backtracking (brute force).
  - **LL(1) parser (predictive parser)** – uses a parsing table and 1 look-ahead symbol; **no backtracking**.
- **Needs:** no left recursion, left-factored, unambiguous grammar.
- **Good:** simple and easy to write. **Bad:** cannot handle left-recursive grammar; backtracking can be slow; weak on complex grammars.

### Bottom-up parsing
- Builds the tree from the **leaves (input) up to the root**.
- Works like **rightmost derivation in reverse**: finds the right side of a rule and **reduces** it to the left side.
- **Shift-reduce parsing:** *shift* = push the next input symbol on the stack; *reduce* = pop the right side of a rule and push its left side.
- **Types:** **LR parsers** — LR(0), SLR(1), LALR(1), CLR(1); and **operator precedence parser**.
- **Good:** handles left recursion and more grammars; powerful, no backtracking. **Bad:** hard to implement by hand; large tables.

### Comparison (written: top-down vs bottom-up)
| Point | Top-down | Bottom-up |
|---|---|---|
| Direction | Root → leaves | Leaves → root |
| Derivation | Leftmost | Rightmost (in reverse) |
| Main decision | Which rule to expand | When to reduce |
| Example | Recursive descent, LL(1) | Shift-reduce, LR |
| Left recursion | Not allowed | Allowed |
| Power | Less | More |
| Ease | Easier | Harder |

### Small example
- Grammar `S → aSb | ab`, input `aabb`.
  - **Top-down:** S ⇒ aSb ⇒ aabb (expand from the start).
  - **Bottom-up:** shift a, a, b; reduce `ab` → S; shift b; reduce `aSb` → S (reduce back to the start). (Example is the writer's own, **not from GfG**.)

```mermaid
flowchart TD
  P["Parsing"] --> TD["Top-Down"]
  P --> BU["Bottom-Up"]
  TD --> RD["Recursive Descent"]
  TD --> LL["LL(1) Predictive"]
  BU --> LR["LR family: SLR, LALR, CLR"]
  BU --> OP["Operator Precedence"]
```
Top-down starts at the start symbol. Bottom-up starts at the input tokens.

*Source (GfG): Types of Parsers in Compiler Design; Difference Between Top Down Parsing and Bottom Up Parsing — https://www.geeksforgeeks.org/compiler-design/types-of-parsers-in-compiler-design/ ; https://www.geeksforgeeks.org/compiler-design/difference-between-top-down-parsing-and-bottom-up-parsing/. The small aabb example is not from GfG.*

**Previous Written questions:**
- **(খ) Parsing কী? Top-down parsing and bottom-up parsing সম্পর্কে লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1070 (ET: N/A)]*

## Code Optimization (0, 1)

### What is code optimization?
- Code optimization improves a program to run **faster**, use **less memory** and fewer resources, **without changing what the program does**.
- It is phase 5 of the compiler and works mostly on **intermediate code**.

### Why do it at compile time? (written: "Why optimize when it runs at compile time?")
- The optimization work is done **once**, during compilation. The faster code then runs **many times** — so the cost is paid once and the benefit repeats.
- It gives **smaller, faster** programs, lower power use and better portability.
- It is **automatic**, so the programmer does not need to hand-tune the code.
- **Rules:** must keep the meaning correct; should not make compile time too long.
- Best done near the **end of development** since it can reduce readability.
- (Explaining "compile time vs run time" this way is the writer's wording, based on GfG's "why optimize" list.)

### Types
| Type | Description |
|---|---|
| **Machine-independent** | On intermediate code; ignores the CPU |
| **Machine-dependent** | After code generation; uses registers and hardware details |

### Common techniques (with examples)
| Technique | Before → After |
|---|---|
| **Compile-time evaluation / constant folding** | `A = 2*(22.0/7.0)*r` → `A = 6.2857*r` |
| **Constant propagation** | `a=10; b=a+5` → `b=10+5` |
| **Variable / copy propagation** | `x=a; y=x+5` → `y=a+5` |
| **Common sub-expression elimination** | `t1=a*b; t2=a*b+c` → `t2=t1+c` |
| **Dead code elimination** | Remove code whose result is never used |
| **Unreachable code elimination** | Remove code after `return` |
| **Function inlining** | Replace call with function body |
| **Strength reduction** | `x = y*2` → `x = y+y` |
| **Induction variable** | `j = 2*i` in a loop → `j = j+2` |

### Loop optimization
- **Code motion:** move loop-invariant code outside the loop.
- **Loop jamming:** merge two loops into one.
- **Loop unrolling:** repeat the loop body to reduce loop-control overhead.

### Scope of optimization
| Scope | Meaning |
|---|---|
| Local | Within a basic block |
| Regional | Extended basic block |
| Global | Whole function or loop |
| Interprocedural | Across functions |

- Also **peephole optimization**: check a small window of instructions and replace them with a shorter or faster sequence.

```mermaid
flowchart LR
  IC["Intermediate Code"] --> OP["Optimizer"]
  OP --> C1["Constant folding"]
  OP --> C2["Dead code removal"]
  OP --> C3["Loop optimization"]
  OP --> OC["Optimized Code"]
```
The optimizer rewrites the intermediate code so it does the same work in less time and space.

*Source (GfG): Code Optimization in Compiler Design; Phases of a Compiler — https://www.geeksforgeeks.org/compiler-design/code-optimization-in-compiler-design/ ; https://www.geeksforgeeks.org/compiler-design/phases-of-a-compiler/. The wording of "compile time vs run time" is the writer's; peephole optimization is from a GfG search summary only.*

**Previous Written questions:**
- **Why we optimize algorithm when it runs in compile time?** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 858 (ET: N/A)]*

## Linker and Loader (0, 1)

### Where they fit
- Path from source code to a running program:
  **Source code → Compiler → Assembler → Object code → Linker → Executable → Loader → Memory (run)**
- The compiler/assembler makes **object files**. The linker and loader finish the job.

### Linker
- **Definition:** a program that **combines object files** (and libraries) into **one executable file** (like `.exe`).
- **Tasks:**
  - **Symbol resolution** – matches a name used in one module to its definition in another (for example a function call).
  - **Library management** – adds needed library code (static libraries).
  - **Memory management / address assignment** – gives memory addresses to code and data sections of each module.
  - **Relocation of modules** and possible size optimization.
- **Types:** **linkage editor** and **dynamic linker**.
- **Example:** `main.o` calls `printf`. The linker finds `printf` in the C library and joins it to make `a.out`.

### Loader
- **Definition:** a program that takes the **executable file**, **loads it into main memory** and prepares it to run.
- **Tasks:**
  - **Loading** – copy program into memory and allocate space.
  - **Relocation** – adjust addresses to the actual load place.
  - **Symbol resolution** – settle any external references still open.
  - **Dynamic linking** – link libraries at run time.
- **Types:** absolute loader, relocating loader, direct-linking loader, bootstrap loader.
- Embedded systems often have no loader; code runs straight from ROM.

### Comparison
| Point | Linker | Loader |
|---|---|---|
| Input | Object files from compiler/assembler | Executable file from linker |
| Output | Executable file | Program placed in main memory |
| Time | Before run (build time) | At run time |
| Main job | Combine modules, resolve symbols | Load, relocate, start |
| Types | 2 | 4 |

### Example
- Two files: `a.c` (calls `add()`) and `b.c` (defines `add()`).
  1. Compiler makes `a.o` and `b.o`; `a.o` has an unresolved reference to `add`.
  2. Linker joins them and fixes the reference → `prog`.
  3. Loader puts `prog` in RAM, adjusts addresses, and the CPU starts it.
- (The a.c/b.c example is the writer's own, **not from GfG**.)

```mermaid
flowchart LR
  A["Object files + libraries"] --> L["Linker"]
  L --> E["Executable file"]
  E --> LD["Loader"]
  LD --> M["Main memory: program runs"]
```
The linker builds the executable. The loader puts it into memory and starts it.

*Source (GfG): Difference Between Linker and Loader; Phases of a Compiler — https://www.geeksforgeeks.org/operating-systems/difference-between-linker-and-loader/ ; https://www.geeksforgeeks.org/compiler-design/phases-of-a-compiler/. The a.c/b.c example is not from GfG.*

**Previous Written questions:**
- **(b) What are the tasks of linker and loader? Describe briefly using examples.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 479 (ET: N/A)]*

## Chomsky Hierarchy (Types of Grammars and Languages) (0, 0)

**Why it may come in exams:** The chapter already asks about regular expressions, CFG and PDA. The Chomsky hierarchy ties them together and is a classic one-line MCQ ("which machine accepts Type-2?").

### Four types
| Type | Grammar | Language | Machine | Rule shape |
|---|---|---|---|---|
| **0** | Unrestricted | Recursively enumerable | **Turing machine** | `α → β` (α has at least one variable) |
| **1** | Context-sensitive | Context-sensitive | **Linear bounded automaton (LBA)** | `α → β` with `\|α\| ≤ \|β\|` (non-contracting) |
| **2** | Context-free | Context-free | **Pushdown automaton** | One variable on the left: `A → γ` |
| **3** | Regular | Regular | **Finite automaton** | `A → aB \| a` (right-linear) or `A → Ba \| a` |

### Key points
- **Type 3 ⊂ Type 2 ⊂ Type 1 ⊂ Type 0.** Higher number = more restricted, less powerful.
- Type 1 usually cannot use ε-rules (only `S → ε` if S never appears on a right side).
- Type 3 comes as strict or extended regular grammar (left- or right-linear).
- Examples: Type 0 `Sab → ba`; Type 1 `AB → abc`; Type 2 `S → AB`; Type 3 `S → a`.

### What each level can do
- **Regular:** patterns with no memory (like identifiers in a lexer).
- **Context-free:** nested structure (like expressions in a parser).
- **Context-sensitive:** rules that depend on surrounding symbols.
- **Recursively enumerable:** anything a Turing machine can accept.

```mermaid
flowchart TD
  T0["Type 0: Turing Machine"] --> T1["Type 1: LBA"]
  T1 --> T2["Type 2: PDA"]
  T2 --> T3["Type 3: Finite Automaton"]
```
Each machine on the way down is weaker. Compilers use Type 3 for lexing and Type 2 for parsing.

*Source (GfG): Chomsky Hierarchy in Theory of Computation — https://www.geeksforgeeks.org/chomsky-hierarchy-in-theory-of-computation/*

## NFA to DFA Conversion & DFA Minimization (0, 0)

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

```mermaid
flowchart LR
  N["NFA"] --> S["Subset construction"]
  S --> D["DFA"]
  D --> M["Partition and merge"]
  M --> MD["Minimal DFA"]
```
First make the automaton deterministic. Then merge states that behave the same.

*Source (GfG): Conversion from NFA to DFA; Minimization of DFA — https://www.geeksforgeeks.org/theory-of-computation/conversion-from-nfa-to-dfa/ ; https://www.geeksforgeeks.org/theory-of-computation/minimization-of-dfa/. The 2ⁿ state bound is not from GfG.*

## Turing Machine (0, 0)

**Why it may come in exams:** The chapter is named "Compiler and Theory of Computation". PDA and DFA are already asked; the Turing machine is the top of the ladder and is a common short question.

### What is a Turing machine (TM)?
- An abstract machine by **Alan Turing (1936)**. It models what any computer can compute.
- It accepts **recursively enumerable** languages (Type-0).
- It has an **infinite tape** split into cells, a **read/write head** that moves left or right, and a **finite control** (states).

### Formal definition: 7-tuple
- **Q** states, **Σ** input alphabet, **Γ** tape alphabet (includes Σ and blank), **δ** transition function, **q₀** start state, **B** blank symbol, **F** final states.
- Each move: read symbol → write symbol → move head (L/R) → change state.

### Why study TMs?
- Simple to analyse, a clear mathematical model, unbounded memory.
- Used to prove some problems have **no algorithm** (undecidable).

### Example: L = {0ⁿ1ⁿ | n ≥ 1}
- Idea: mark the first `0` with `X`, go right, mark the first `1` with `Y`, come back, repeat. If all 0s and 1s are marked in pairs → accept.
- States q0–q3, tape symbols {0, 1, X, Y, B}, final state q3. On `0011`: X0 Y1 → XXYY → accept.

### Variants (same power)
- **Non-deterministic TM** – can be converted to a deterministic one.
- **Multi-tape TM** – can be reduced to a single-tape TM.

### Comparison
| Machine | Memory | Language |
|---|---|---|
| Finite automaton | None | Regular |
| PDA | Stack | Context-free |
| Turing machine | Infinite tape | Recursively enumerable |

```mermaid
flowchart LR
  T["Infinite tape"] <--> H["Read/Write head"]
  H --> C["Finite control (states)"]
  C --> A["Accept / Reject / Loop"]
```
The head reads and writes the tape under the control of states. It can even loop forever.

*Source (GfG): Turing Machine in TOC; Decidability and Undecidability in TOC — https://www.geeksforgeeks.org/turing-machine-in-toc/ ; https://www.geeksforgeeks.org/theory-of-computation/decidability-and-undecidability-in-toc/*

## Pumping Lemma & Non-Regular Languages (0, 0)

**Why it may come in exams:** The chapter has regular-language questions (closure, RE). "Prove that L is not regular" is the standard theory question that follows.

### Pumping lemma for regular languages
- If L is regular, there is a number **n** such that every string `x` in L with `|x| ≥ n` can be split as **x = uvw** with:
  1. **|uv| ≤ n**
  2. **|v| ≥ 1**
  3. **uvⁱw ∈ L for all i ≥ 0**
- It is a **necessary** condition, not a **sufficient** one. It is used only to prove a language is **not** regular.

### How to prove non-regular (steps)
1. Assume L is regular.
2. Take the pumping length n. Pick a string in L of length ≥ n.
3. Split into u, v, w by the rules.
4. Choose an `i` (often 0 or 2) so that `uvⁱw` is **not** in L.
5. Contradiction ⇒ L is **not regular**.

### Example: L = {0ⁿ1ⁿ | n ≥ 0}
- Take x = 0ⁿ1ⁿ. Since |uv| ≤ n, v has only 0s. Set i = 0: `uw = 0^(n−|v|)1ⁿ` has fewer 0s than 1s → not in L. So L is **not regular**.

### Pumping lemma for context-free languages
- For long strings write **x = uvwxy** with `|vwx| ≤ n`, `|vx| ≥ 1`, and `uvⁱwxⁱy ∈ L` for all i ≥ 0.
- Example: {0ⁿ1ⁿ2ⁿ} is **not context-free** — pumping changes at most two of the three counts.

```mermaid
flowchart TD
  A["Assume L is regular"] --> B["Pick a long string x"]
  B --> C["Split x = uvw"]
  C --> D["Pump v: i = 0 or 2"]
  D --> E{"uv^i w in L?"}
  E -->|No| F["Contradiction: L not regular"]
```
If pumping breaks membership, the language cannot be regular.

*Source (GfG): Pumping Lemma in Theory of Computation — https://www.geeksforgeeks.org/theory-of-computation/pumping-lemma-in-theory-of-computation/*

## Symbol Table in a Compiler (0, 0)

**Why it may come in exams:** Lexical and semantic analysis questions already appear. The symbol table is used by all phases, so "what is a symbol table?" is a likely short question.

### What is it?
- A **data structure** used by the compiler to store information about **identifiers**: variables, functions, constants, parameters.
- **Stored:** name, type, scope, memory location and other attributes.

### Use in each phase
| Phase | Use |
|---|---|
| Lexical | Insert new identifiers |
| Syntax | Update scope information |
| Semantic | Type checking, "declared before use", function signatures |
| Intermediate code | Type/size info; temporary variables |
| Optimization | Scope and type data |
| Code generation | Addresses and offsets |

### Operations
- **Insert** (add name), **lookup** (find name), **delete/scope exit**.

### Implementation choices
| Structure | Note |
|---|---|
| **Hash table** | Fast lookup; best for big programs |
| Binary search tree | Keeps order |
| Linear list | Simple, slow for many names |

### Benefits
- Name resolution, scope management, error detection (undeclared variables, duplicate declarations, type errors).

```mermaid
flowchart TD
  L["Lexical Analyzer"] --> ST["Symbol Table"]
  P["Parser"] --> ST
  S["Semantic Analyzer"] --> ST
  ST --> G["Code Generator"]
```
Every phase reads or writes the symbol table. It is the compiler's shared notebook.

*Source (GfG): Symbol Table in Compiler; Phases of a Compiler — https://www.geeksforgeeks.org/compiler-design/symbol-table-compiler/ ; https://www.geeksforgeeks.org/compiler-design/phases-of-a-compiler/*

## Intermediate Code & Three-Address Code (0, 0)

**Why it may come in exams:** Intermediate code is phase 4 in the "phases of compiler" answer. A worked question "write three-address code for this expression" is a natural follow-up.

### What is three-address code (TAC)?
- Intermediate code where each instruction has **at most three addresses**: two operands and one result.
- Forms: `a = b`, `a = op b`, `a = b op c`. Results go to **temporary variables** (`t1`, `t2` …).
- **Uses:** optimization, code generation, debugging, and translating between languages.
- It is **machine independent**.

### Examples
- `a * -(b + c)` → `t1 = b + c` ; `t2 = -t1` ; `t3 = a * t2`.
- `a + b * c` → `t1 = b * c` ; `t2 = a + t1`.
- Loop: `i = 1` ; `L1: if i > 10 goto L2` ; `t1 = x * 5` ; `a[i] = t1` ; `i = i + 1` ; `goto L1` ; `L2:`.

### Three ways to store TAC
| Form | Fields | Good | Bad |
|---|---|---|---|
| **Quadruples** | op, arg1, arg2, result | Easy to reorder code | Many temporaries |
| **Triples** | op, arg1, arg2 | Less space, no temporaries | Hard to reorder |
| **Indirect triples** | Pointer list + triples | Easy to reorder, less space | Extra pointer list |

```mermaid
flowchart LR
  A["Source"] --> B["AST"]
  B --> C["Three-Address Code"]
  C --> D["Optimizer"]
  D --> E["Target Code"]
```
TAC sits between the front end and the back end. It hides the target machine from the earlier phases.

*Source (GfG): Three-Address Code in Compiler; Phases of a Compiler — https://www.geeksforgeeks.org/compiler-design/three-address-code-compiler/ ; https://www.geeksforgeeks.org/compiler-design/phases-of-a-compiler/*

## FIRST, FOLLOW & LL(1) Parsing Table (0, 0)

**Why it may come in exams:** "Top-down parsing" is already asked. The computing question after it is "build the LL(1) table" using FIRST and FOLLOW.

### LL(1) meaning
- First **L**: read input **left to right**. Second **L**: **leftmost** derivation. **1**: one look-ahead symbol.
- Also called the **predictive parser** (no backtracking).

### Conditions for an LL(1) grammar
- No **left recursion**, no **ambiguity**, and it must be **left factored**.
- These are necessary but not enough. If the table has **two entries in one cell**, the grammar is not LL(1).

### FIRST and FOLLOW
- **FIRST(α):** terminals that can appear first in strings derived from α (ε if α can vanish).
- **FOLLOW(A):** terminals that can appear right after A in some derivation (`$` for the start symbol).

### Building the table
- For each rule `A → α`:
  1. For each terminal `a` in FIRST(α), put `A → α` in `M[A, a]`.
  2. If ε is in FIRST(α), put `A → α` in `M[A, b]` for each `b` in FOLLOW(A) (and `$` if it is in FOLLOW).

### Worked example (GfG)
- Grammar: `E → TE'` ; `E' → +TE' | ε` ; `T → FT'` ; `T' → *FT' | ε` ; `F → id | (E)`.
| Non-terminal | FIRST | FOLLOW |
|---|---|---|
| E | {id, (} | {$, )} |
| E' | {+, ε} | {$, )} |
| T | {id, (} | {+, $, )} |
| T' | {*, ε} | {+, $, )} |
| F | {id, (} | {*, +, $, )} |
| | id | + | * | ( | ) | $ |
|---|---|---|---|---|---|---|
| E | TE' | | | TE' | | |
| E' | | +TE' | | | ε | ε |
| T | FT' | | | FT' | | |
| T' | | ε | *FT' | | ε | ε |
| F | id | | | (E) | | |
- Non-LL(1) example: `S → A | a`, `A → a` gives two entries in `M[S, a]`.

```mermaid
flowchart LR
  G["Grammar"] --> R["Remove left recursion + left factor"]
  R --> FF["Compute FIRST and FOLLOW"]
  FF --> T["Fill LL(1) table"]
  T --> P["Predictive parsing"]
```
Fix the grammar first, compute the two sets, then fill the table cell by cell.

*Source (GfG): Construction of LL(1) Parsing Table; Types of Parsers in Compiler Design — https://www.geeksforgeeks.org/compiler-design/construction-of-ll1-parsing-table/ ; https://www.geeksforgeeks.org/compiler-design/types-of-parsers-in-compiler-design/*

## LR Parsers: LR(0), SLR, CLR, LALR (0, 0)

**Why it may come in exams:** Bottom-up parsing is already asked. Names like SLR, CLR and LALR come up in MCQs about "which parser is used in YACC?".

### LR parsing
- **L** = left-to-right scan. **R** = **rightmost derivation in reverse**. `LR(k)` uses k look-ahead symbols.
- Uses a **stack + parsing table** (ACTION and GOTO). Actions: **shift, reduce, accept, error**.

### The three main types
| Type | Uses | Table size | Power | Note |
|---|---|---|---|---|
| **SLR(1)** | LR(0) items + **FOLLOW** sets for reduce | Smallest | Least | Simple, more conflicts |
| **CLR(1)** | **LR(1) items** with exact look-ahead | Largest | Most | Hardly used in practice |
| **LALR(1)** | Merges CLR states with the same LR(0) core | Medium | Nearly CLR | **Used in YACC and Bison** |

### Conflicts
- **Shift-reduce conflict:** parser cannot decide to shift or reduce.
- **Reduce-reduce conflict:** two rules could be reduced.
- SLR resolves some using FOLLOW; CLR uses exact look-ahead. LALR merging may add conflicts.

### Compare with other parsers
- LR is **bottom-up**; handles **left-recursive** grammars; no backtracking.
- LL is top-down and needs a fixed grammar shape.

```mermaid
flowchart LR
  LR0["LR(0)"] --> SLR["SLR(1)"]
  SLR --> LALR["LALR(1)"]
  LALR --> CLR["CLR(1)"]
```
Moving right: more power, bigger tables. LALR is the usual practical choice.

*Source (GfG): SLR, CLR and LALR Parsers; Types of Parsers in Compiler Design — https://www.geeksforgeeks.org/compiler-design/slr-clr-and-lalr-parsers-set-3/ ; https://www.geeksforgeeks.org/compiler-design/types-of-parsers-in-compiler-design/*

## Left Recursion Removal & Left Factoring (0, 0)

**Why it may come in exams:** The chapter asks about top-down parsing and unambiguous grammars. A short grammar-transformation question is a very common follow-up.

### Left recursion
- A grammar is left recursive if `A → Aα | β` (A appears first on the right side).
- It makes a top-down parser **loop forever**.

### Remove direct left recursion
- Given `A → Aα | β`, write:
  - `A → βA'`
  - `A' → αA' | ε`
- Example: `S → Sa | Sb | c | d` becomes `S → cS' | dS'` and `S' → aS' | bS' | ε`.
- **Indirect left recursion** (e.g. `A → Br`, `B → Cd`, `C → At`): substitute productions until it becomes direct, then use the rule above.

### Left factoring
- If rules share a prefix: `A → αβ1 | αβ2`, the parser cannot decide which to use.
- Fix: `A → αA'` and `A' → β1 | β2`.
- It avoids **backtracking** and helps make the grammar deterministic.

### Why needed
- Required for **LL(1) / recursive descent** parsers. Bottom-up (LR) parsers can handle left recursion directly.

```mermaid
flowchart LR
  A["Grammar with left recursion / common prefix"] --> B["Remove left recursion"]
  B --> C["Left factor"]
  C --> D["Top-down parsable grammar"]
```
Two small rewrites make a grammar safe for top-down parsers.

*Source (GfG): Removing Direct and Indirect Left Recursion in a Grammar; search summary for Left Factoring — https://www.geeksforgeeks.org/dsa/removing-direct-and-indirect-left-recursion-in-a-grammar/ ; https://www.geeksforgeeks.org/compiler-design/last-minute-notes-compiler-design-gq/ (left factoring taken from search summary only, page not fetched)*

## Decidability, Undecidability & the Halting Problem (0, 0)

**Why it may come in exams:** The chapter includes a Turing/PDA-style MCQ. "What is the halting problem?" and "decidable vs undecidable" are short theory questions at the end of any TOC list.

### Three classes
| Class | Meaning | Machine behaviour |
|---|---|---|
| **Decidable** | An algorithm always halts with the right yes/no | TM always halts (recursive language) |
| **Semi-decidable** | Halts on "yes"; may run forever on "no" | Recursively enumerable |
| **Undecidable** | No algorithm can answer for all inputs | — |

- Every recursive language is also recursively enumerable, but **not every RE language is recursive**.

### Examples
- **Decidable:** does a DFA accept a string? Is a DFA's language empty? Are two DFAs equivalent?
- **Undecidable:** the **halting problem**.

### The halting problem
- Given a program and an input, decide whether the program **halts or runs forever**. **No algorithm can solve it for all programs and inputs.**

### Proving undecidability
- **Reduction:** if a known undecidable problem P1 reduces to P2, then P2 is also undecidable.

```mermaid
flowchart TD
  P["Problem"] --> D["Decidable: always halts"]
  P --> S["Semi-decidable: halts on yes"]
  P --> U["Undecidable: halting problem"]
```
Some questions can never be answered by any program. The halting problem is the famous one.

*Source (GfG): Decidability and Undecidability in TOC — https://www.geeksforgeeks.org/theory-of-computation/decidability-and-undecidability-in-toc/*
