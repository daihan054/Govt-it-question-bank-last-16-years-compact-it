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

### Why do we need language translators?
- A computer understands only **machine language** (0s and 1s). Humans write in **high-level languages** (C, Python) or **assembly language**.
- A **language processor (language translator)** is a program that converts source code from one language into another language or into machine code.
- Real-life analogy: a **compiler** is like translating a whole book and then giving you the finished translated book. An **interpreter** is like a live translator who speaks each sentence to you as soon as the speaker says it.

### The three language processors
| Processor | Input | Output | Note |
|---|---|---|---|
| **Assembler** | Assembly language (mnemonics: `ADD`, `MOV`, `SUB`, `MUL`) | Machine code | The first interface between human and machine; depends on the processor (8085 vs 8086) |
| **Compiler** | High-level language | Machine / assembly code | Translates the whole program at once |
| **Interpreter** | High-level language | Executes directly | Translates and runs one statement at a time |

### What is a compiler?
- A compiler is a translator. It takes a **high-level language** program and produces **low-level code** (machine or assembly code).
- It translates the **whole program at once**, before running it.
- It creates an **executable file** (like `.exe`).
- It checks many errors (syntax, some semantic errors, limits, ranges) and shows **all errors after compilation**, with line numbers.
- After a successful compile you do **not need the source code** to run the program. The object code can run again and again without re-translation.
- Any change in source code needs a **full recompile**.
- Language examples: **C, C++, C#**, Go, Rust.

### How a compiler works (steps)
1. You write the source file (`prog.c`).
2. The compiler scans the **entire** file (lexical, syntax, semantic analysis).
3. If there are errors, it prints a list of **all** of them and no executable is made.
4. If there are no errors, it makes **object code**, then the linker makes the final executable.
5. You run the executable many times without the compiler.

### What is an interpreter?
- An interpreter reads and **runs the program line by line** (statement by statement).
- It does **not create a separate executable file** and does **not save** machine code.
- It stops at the **first error** it meets, so errors show **one at a time**.
- You need the **source code every time** you run it.
- Interpreters are usually **smaller** than compilers.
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
| Intermediate code | Yes | No |
| CPU use | Higher during compile | Lower |
| Security | Better (source not shipped) | More exposed |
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

### Small example to feel the difference
Take this Python-like program with an error on line 3:
```
print("A")
print("B")
print("C"        # missing bracket
```
- An **interpreter** may run lines 1 and 2 (printing A and B) and then stop with an error at line 3 (for Python, the whole file is parsed first, but the idea of "execute and stop at the failing statement" applies to most classic interpreters, e.g. BASIC).
- A **compiler** reads the whole file first, reports the error, and produces **no program** at all, so nothing is printed.

### Role of each (written question)
- **Compiler role:** turn source into fast machine code, check errors, optimize.
- **Interpreter role:** run code quickly during development, help testing and scripting.

### Other language processors
- **Assembler:** assembly language → machine code.
- **Compiler:** high-level → machine/assembly code.
- **Interpreter:** executes high-level code directly.
- (Not from GfG) **Preprocessor** handles `#include`, macros before compiling; **linker** joins object files; **loader** puts the program in memory.

### Phases of a compiler (asked with this question)
- The six phases are: **lexical analysis → syntax analysis → semantic analysis → intermediate code generation → code optimization → code generation**. See the "Phases of a Compiler" topic.

### Open source software (asked together in one question)
- (This part is **not from GfG**.) **Advantages:** free or cheap, source code visible so people can check and fix bugs, community support, easy to customise, no vendor lock-in. **Disadvantages:** may lack official support, can be hard to use, security depends on how well it is maintained, compatibility issues, uneven documentation.

```
  COMPILER                               INTERPRETER

  source  --> [compiler] --> EXE file    source --> [interpreter] --> output
                                |                      (line by line,
                                v                       no file kept)
                           run the EXE --> output

  translate ONCE, run many times         translate EVERY time it runs
```

| | **Compiler** | **Interpreter** |
|---|---|---|
| Translates | the **whole program at once** | **one statement at a time** |
| Produces | a separate **executable / object file** | **nothing** — it executes directly |
| Errors reported | **all together**, after scanning everything | **stops at the first error** |
| Debugging | harder | **easier** |
| Execution speed | **fast** — already machine code | **slow** — re-translated each run |
| Needed at run time? | **no** | **yes** |
| Examples | **C, C++, Go, Rust** | **Python, Ruby, older BASIC** |

**The third translator is the assembler**, which is different in kind: it converts
**assembly language** (mnemonics like `MOV`, `ADD`) into **machine code**, roughly one line
to one instruction.

**Java is the hybrid that gets asked about:** `javac` **compiles to bytecode**, and the
**JVM then interprets it or JIT-compiles** the hot parts to native code. That is exactly
what makes Java **platform-independent** — the bytecode is the same everywhere, only the
JVM differs. A **JIT (Just-In-Time) compiler** is the general name for compiling during
execution, giving interpreter flexibility with compiler speed.

**Whatever the route, the destination is the same: machine code, the only thing the CPU can
actually execute.**
A compiler translates first and runs later. An interpreter translates and runs together.

### Common exam traps & quick MCQ facts
- Compiler = **whole program**; interpreter = **line by line**.
- Compiler shows **all errors together**; interpreter shows the **first error** and stops.
- Compiled code runs **faster**; interpreter-based execution is **slower**.
- Interpreter **does not produce** object code; compiler **does**.
- Compiler needs **more memory** (object code); interpreter needs less.
- Compiler follows the **linking-loading model**; interpreter follows the **interpretation model**.
- Interpreter is **easier to debug**; compiler gives better optimization.
- C, C++, C# are compiler-based; Python, Ruby, Perl, SNOBOL, MATLAB are interpreter-based.
- Assembler translates **assembly to machine code** (not high-level).
- After compiling, the **source file is not needed** to run the program.
- Production software uses compilers; development/scripting uses interpreters.
- "Which translator needs source code every time?" → **Interpreter**.

### How to answer the previous questions
- **"Difference between interpreter and compiler" (asked in 7+ exams):** write the exam table above. For 5 marks give 6-8 points (unit of translation, output, speed, errors, debugging, source needed, memory, examples). Add 1 example for each (C for compiler, Python for interpreter).
- **"What are compilers and interpreters? Their role and differences, plus open-source pros/cons":** define both (2 lines each), give "role of each", the difference table, then the open-source list.
- **"Difference + phases of a compiler":** table, then list six phases in order with one line each.
- **"Define an interpreted language":** use the definition above and name Python/Ruby/Perl.
- **Bangla question ("Compiler ও Interpreter এর পার্থক্য"):** same table; you may write the points in Bangla with English terms.

*Source (GfG): Difference Between Compiler and Interpreter; Difference between Compiled and Interpreted Language; Language Processors: Assembler, Compiler and Interpreter; Phases of a Compiler — https://www.geeksforgeeks.org/compiler-design/difference-between-compiler-and-interpreter/ ; https://www.geeksforgeeks.org/compiler-design/compiler-vs-interpreter-2/ ; https://www.geeksforgeeks.org/compiler-design/language-processors-assembler-compiler-and-interpreter/ ; https://www.geeksforgeeks.org/compiler-design/phases-of-a-compiler/. The open-source advantages/disadvantages, the Java note, the example-program remark and the preprocessor/linker line are not from GfG.*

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

```
   Regular Expression  --Thompson's-->  NFA  --subset--> DFA  --partition--> Minimal DFA
                                                  construction      & merge
        ^                                                                       |
        |                                                                       v
        +------------------- all describe the SAME ---------------------> REGULAR LANGUAGE
```

**The whole diagram says one thing: regular expressions, NFAs, DFAs and minimal DFAs are
four notations for exactly the same class of languages** — the **regular languages**. Each
can be mechanically converted into the next, which is why a tool like **lex** can take a
regular expression and emit a working scanner.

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

![A derivation tree for the expression 3 * 5 + 6 using the grammar E to T, with the root E branching to E, plus and T, the left E deriving T times F for 3 and 5, and the right T deriving F for 6](images/derivation-tree-gfg.webp)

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

```
            0            0
   -->((A)) ---> (B) ---> (C)
        ^                  |
        |        0         |
        +------------------+

    1 loops on A      1 loops on B      1 loops on C

   ((A)) = start AND accepting state
```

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

![The phases of a compiler: source code passes through lexical analysis, syntax analysis, semantic analysis, intermediate code generation, code optimization and code generation to produce machine language code, with a symbol table on the left and error handling on the right both connected to every phase](images/compiler-phases-gfg.webp)

*All six phases, plus the two things that **span every one of them**.

| Phase | Input → output | Catches |
|---|---|---|
| **Lexical analysis (scanner)** | characters → **tokens** | illegal characters, bad identifiers |
| **Syntax analysis (parser)** | tokens → **parse tree** | **grammar errors** — a missing semicolon or bracket |
| **Semantic analysis** | parse tree → **annotated tree** | **type mismatches**, undeclared variables |
| **Intermediate code generation** | → **three-address code** | — |
| **Code optimization** | → better intermediate code | — |
| **Code generation** | → **target machine code** | — |

**The first three are the "analysis" (front end) and the last three the "synthesis" (back end)**, and that split is what lets one compiler support several target machines: keep the front end, swap the back end.

**The symbol table and error handling are drawn alongside rather than inside the chain because every phase uses them.** The symbol table accumulates each identifier's name, type, scope and memory location — the scanner inserts, the parser and semantic analyser enrich, the code generator reads. **Error handling** likewise receives errors from all six.

**Which phase reports which error** is the standard exam question: a **missing semicolon is syntax**, while **adding an int to a string is semantic**. (Diagram: GeeksforGeeks, "Phases of a Compiler".)*
Source code goes through six phases. Each phase passes its output to the next one.


### What each phase does, with GfG examples
1. **Lexical analysis:** `int x = 10;` → keyword, identifier, operator, number, punctuation.
2. **Syntax analysis:** builds a **parse tree** (every grammar rule, tokens at leaves) or a smaller **syntax tree** (only the essential structure). Detects missing `;` and unmatched `(`.
3. **Semantic analysis:** type checking and "is the variable declared?" checking.
4. **Intermediate code:** machine-independent IR such as three-address code. Benefits: **platform independence**, easier optimization, a bridge between front and back end.
5. **Optimization:** same meaning, better speed/size. Techniques: **constant folding** (`2*3` → `6`), **dead code elimination**, **loop optimization** (move `x = y + z` out of the loop if it does not change), **strength reduction** (replace `*` by `+`).
6. **Code generation:** produces machine/assembly code that has the exact meaning of the source and uses CPU/registers well.

### Front end vs back end
| Aspect | Front end (analysis) | Back end (synthesis) |
|---|---|---|
| Work | Understand and check the source | Build the target code |
| Input | Source program | Intermediate code |
| Output | Intermediate representation | Machine code |
| Phases | Lexical, syntax, semantic, intermediate code | Optimization, code generation |

### Token vs lexeme vs pattern (very common exam question)
| Term | Meaning | Example for `count = 25;` |
|---|---|---|
| Token | Category / class | `identifier`, `number` |
| Lexeme | Exact characters in the source | `count`, `25` |
| Pattern | Rule that describes the lexemes | letter(letter\|digit)* |

### Token categories (GfG)
- **Keywords:** reserved words (`if`, `else`, `for`, `while`, `int`, `void`); **C has 32 keywords**; cannot be used as identifier names.
- **Identifiers:** start with a letter or `_`; then letters, digits, `_`; case-sensitive; cannot be keywords (`count`, `_sum`, `totalValue`).
- **Constants:** integer `10`, float `3.14`, character `'a'`, string `"Hello"`.
- **Operators:** arithmetic `+ - * /`, relational `< > ==`, logical `&& ||`.
- **Special symbols:** `;` terminator, `,` separator, `{ }` blocks, `[ ]` arrays.
- GfG example: `a = b + c;` becomes `id = id + id ;`.

### Worked token-counting examples
1. `int a, b;` → `int`, `a`, `,`, `b`, `;` = **5 tokens**.
2. `x = y + 2;` → `x`, `=`, `y`, `+`, `2`, `;` = **6 tokens**.
3. `printf("Hi");` → `printf`, `(`, `"Hi"`, `)`, `;` = **5 tokens** (the whole string literal is **one** token).
4. `Power=bpdb*(nuclear+coal+hydro)` = **11 tokens** (as worked above).
- Rule: spaces and comments are **not** tokens; a string literal is one token.

### What the lexical analyzer also does
- Removes **comments and white space**, reports **line and column** of lexical errors, and keeps a link with the **symbol table**. It is automated using **regular expressions and DFA** (each final DFA state = one token type).
- **Lexical errors** examples: invalid character, identifier like `2abc`.
- Tools: **Lex / Flex**. (not from GfG)

### Why a front end / back end split?
- To build a compiler for **m languages** and **n machines** you need only **m front ends + n back ends** (not m × n compilers), thanks to the intermediate code.

### Common exam traps & quick MCQ facts
- Compiler has **6 phases**; first = **lexical analysis**, last = **code generation**.
- Lexical analyzer = **scanner**; syntax analyzer = **parser**.
- Lexer output = **tokens**; parser output = **parse tree**; semantic output = annotated tree.
- **Symbol table** and **error handler** are used by **all** phases.
- Syntax error (missing `;`) vs semantic error (type mismatch, undeclared variable) — know both.
- Scanner removes comments and whitespace.
- A string literal is **one token**.
- Optimization is part of the **back end** in this six-phase view.
- Three-address code: `t1 = c * d`, `t2 = b + t1`, `a = t2`.
- Semantic error kinds: type mismatch, undeclared variable, multiple declaration, reserved-keyword misuse, wrong function call.
- Division by constant zero: caught at **intermediate** phase (per GfG table).
- A program can be **syntactically right but semantically wrong**.

### How to answer the previous questions
- **"How does a compiler handle comments?":** the lexical analyzer discards comments and white space before tokenizing; they create no tokens, so later phases never see them.
- **"Number of tokens in `Power=bpdb*(nuclear+coal+hydro)`":** split into pieces and count: 11. Show the list.
- **"Explain semantic error":** define it, list the 5 kinds with the `int a = 5; float b = 3.5; a = a + b;` example, and contrast with syntax errors.
- **If asked "phases of a compiler":** use the six-phase table and `a = b + c * d` example through IR and assembly.

*Source (GfG): Phases of a Compiler; Introduction of Lexical Analysis; Working of Lexical Analyzer in Compiler; Semantic Analysis in Compiler Design — https://www.geeksforgeeks.org/compiler-design/phases-of-a-compiler/ ; https://www.geeksforgeeks.org/compiler-design/introduction-of-lexical-analysis/ ; https://www.geeksforgeeks.org/compiler-design/working-of-lexical-analyzer-in-compiler/ ; https://www.geeksforgeeks.org/semantic-analysis-in-compiler-design/. The 11-token count and comment-nesting remark are not from GfG. Re-fetched: https://www.geeksforgeeks.org/compiler-design/phases-of-a-compiler/ , https://www.geeksforgeeks.org/compiler-design/introduction-of-lexical-analysis/ . Token/lexeme/pattern table, the m x n remark and Lex/Flex are standard theory (not from GfG).*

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

```
   input tape:  a  a  a  b  b  b  ...
                      ^
                      | reads (one way, left to right)
              +---------------+
              | FINITE CONTROL|
              +---------------+
                   |      ^
            push   |      |  pop / read TOP only
                   v      |
                 +-----------+
                 |     a     |  <-- top
                 |     a     |
                 |     a     |      THE STACK: unbounded, but only the
                 |     Z0    |      top is ever visible
                 +-----------+
```

**A PDA is a finite automaton plus a stack**, and that single addition is what lifts it from
regular to **context-free** languages. It is formally a 7-tuple **(Q, Σ, Γ, δ, q₀, Z₀, F)**,
where Γ is the stack alphabet and Z₀ the initial stack symbol.

**Why the stack matters — the standard example.** A DFA **cannot** accept **aⁿbⁿ**, because
it would need to remember an unbounded count with finitely many states. A PDA can: **push
one symbol for every a, then pop one for every b**, and accept if the stack empties exactly
as the input ends. The stack *is* the counter.

**But one stack only counts one thing**, which is why **aⁿbⁿcⁿ is not context-free** — after
matching the b's the stack is empty and the information about n is gone. That needs a
**linear bounded automaton**.

| | **Deterministic PDA (DPDA)** | **Non-deterministic PDA (NPDA)** |
|---|---|---|
| Power | **strictly weaker** | **full context-free languages** |
| Example it cannot do | **wwᴿ (even-length palindromes)** | handles it |

**That inequality is the examinable contrast with finite automata:** for FAs, deterministic
and non-deterministic are **equally powerful**; for PDAs they are **not** — NPDA is strictly
stronger. A PDA may accept either **by final state or by empty stack**, and the two
conventions are equivalent in power.
The control unit reads input and uses the stack as memory. This extra memory lets it accept context-free languages.


### Step-by-step trace for `aaabbb` (GfG)
| Step | State | Remaining input | Stack (top on left) |
|---|---|---|---|
| 0 | q0 | aaabbb | Z |
| 1 | q0 | aabbb | AZ |
| 2 | q0 | abbb | AAZ |
| 3 | q0 | bbb | AAAZ |
| 4 | q1 | bb | AAZ |
| 5 | q1 | b | AZ |
| 6 | q1 | ε | Z |
| 7 | q1 | ε | (empty) → accept |
- Reading **a**: stay in q0 and **push A**. Reading **b**: **pop A** and go to q1. When only Z is left, an ε-move pops Z and the stack is empty.
- What about `aab`? After the pops the stack still has A → not empty → **rejected**. What about `aabbb`? A third `b` finds Z on top, no rule → **rejected**.
- Turnstile form: `(q0, aabb, Z) ⊢ (q0, abb, AZ) ⊢ (q0, bb, AAZ) ⊢ (q1, b, AZ) ⊢ (q1, ε, Z) ⊢ (q1, ε, ε)`.

### How a PDA move reads
- Rule `δ(q, a, X) = (p, γ)` means: in state q, reading input a, with X on top of the stack → go to state p, **replace X by γ**.
  - γ = `AZ`: push A on top of Z. γ = `ε`: just pop X. γ = X: no change.

### Languages and machines
| Language | Needs |
|---|---|
| aⁿbⁿ, balanced brackets, wwᴿ (palindrome with centre) | PDA (stack) |
| a*b*, even number of a's | Finite automaton is enough |
| aⁿbⁿcⁿ | **More than a PDA** (Turing machine / linear bounded automaton) |
- wwᴿ (even palindromes) needs a **non-deterministic** PDA: the machine must "guess" the middle.

### GfG question: which pair has different expressive power?
- DFA vs NFA: same. Single-tape TM vs multi-tape TM: same. Deterministic TM vs non-deterministic TM: same. **DPDA vs NPDA: different** (NPDA is stronger).

### Common exam traps & quick MCQ facts
- PDA = FA + **stack**; accepts **context-free languages**.
- PDA is a **7-tuple** (Q, Σ, Γ, δ, q₀, Z, F); a DFA is a 5-tuple.
- Stack operations: **push** and **pop** (LIFO). Queue operations (enqueue/dequeue) are not PDA operations.
- Two acceptance modes: **empty stack** and **final state**; they are equivalent.
- **NPDA is more powerful than DPDA**: the only common pair where determinism matters.
- PDA cannot accept aⁿbⁿcⁿ.
- CFG and PDA are equivalent in power.
- ID = (state, remaining input, stack).
- `⊢` = one move, `⊢*` = zero or more moves.
- The initial stack symbol is usually Z (or Z₀ / $).
- A PDA with two stacks equals a Turing machine in power.

### How to answer the previous questions
- **"Which operation is eligible in Push Down Automata?":** the answer is **push and pop** (the stack operations); do not choose insertion/deletion at the front or rear of a queue.
- **If asked to define a PDA in writing:** give the 7-tuple, the stack (LIFO), the CFL link, the two acceptance modes, and the aⁿbⁿ example with the trace table above.

*Source (GfG): Introduction of Pushdown Automata; Chomsky Hierarchy in Theory of Computation — https://www.geeksforgeeks.org/theory-of-computation/introduction-of-pushdown-automata/ ; https://www.geeksforgeeks.org/chomsky-hierarchy-in-theory-of-computation/ Re-fetched: https://www.geeksforgeeks.org/theory-of-computation/introduction-of-pushdown-automata/ . The aab/aabbb rejection checks and the language table are standard theory (not from GfG).*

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

| | **Top-down** | **Bottom-up** |
|---|---|---|
| Builds the tree | from the **root down to the leaves** | from the **leaves up to the root** |
| Starts from | the **start symbol**, trying to reach the input | the **input**, trying to reach the start symbol |
| Derivation it traces | **leftmost** | **rightmost, in reverse** |
| Techniques | **Recursive descent**, **LL(1) predictive** | **Shift-reduce**: SLR, LALR, CLR, operator precedence |
| Handles **left recursion**? | **no — infinite loop**, must be removed first | **yes** |
| Power | weaker | **stronger** — accepts more grammars |
| Written by | often **by hand** | almost always **generated** (yacc, bison) |

**The left-recursion row is the practical difference that matters.** A rule like
**A → Aα** makes a top-down parser call itself on the same symbol with no input consumed —
an infinite loop — so left recursion **must be eliminated** before LL parsing. Bottom-up
parsers have no such problem, which is a large part of why real compilers use them.

**Reading the names:** in **LL(1)** the first L is **scan Left to right**, the second is
**Leftmost derivation**, and **(1)** is **one token of lookahead**. In **LR(1)** the R means
**Rightmost derivation (in reverse)**.

| Parser | Power | Table size |
|---|---|---|
| **LR(0)** | weakest | small |
| **SLR(1)** | stronger | small |
| **LALR(1)** | **stronger still** | **small** — merged states |
| **CLR(1)** | **strongest** | **large** |

**LALR(1) is what yacc and bison actually generate**, because it is the sweet spot: nearly
the power of CLR(1) with the compact table size of SLR(1). A **shift-reduce** parser does
exactly two things — **shift** the next token onto the stack, or **reduce** a matched
right-hand side back to its non-terminal — and a grammar that leaves the choice unclear has
a **shift-reduce conflict**.
Top-down starts at the start symbol. Bottom-up starts at the input tokens.


### Parser definition (GfG)
- A parser takes a **string of tokens** and converts it into an **intermediate representation (IR)** with the help of a grammar. It is also called the **syntax analyzer**.
- Two big families: **top-down** and **bottom-up**.

### Parser family tree (GfG)
- **Top-down:** (a) recursive descent parser (brute force / backtracking), (b) non-recursive descent parser = **LL(1) / predictive / table-driven**.
- **Bottom-up:** (a) **LR parsers** = LR(0), SLR(1), LALR(1), CLR(1); (b) **operator precedence parser** (works for operator grammars: **no ε on the right side** and **no two adjacent non-terminals** on the right side).

### Top-down parsing with backtracking (idea)
Grammar `S → aSb | ab`, input `aabb`:
1. Start at S. Input starts with `a`. Try the first rule `S → aSb`: match `a`.
2. Now expand the inner S on input `abb`. Try `S → aSb` again: match `a`, then the inner-inner S sees `bb`. No rule starts with `b`: **fail**, so **backtrack**.
3. Retry the inner S with `S → ab`: match `a`, `b`. Then match the last `b` of the outer rule. Input finished: **accepted**.
- Backtracking wastes time. An **LL(1)** parser avoids it by using a **table** and one look-ahead symbol.

### Bottom-up parsing, step by step (shift-reduce)
Grammar `E → E + T | T`, `T → id`; input `id + id`:
| Stack | Input | Action |
|---|---|---|
| $ | id + id $ | shift |
| $ id | + id $ | reduce T → id |
| $ T | + id $ | reduce E → T |
| $ E | + id $ | shift |
| $ E + | id $ | shift |
| $ E + id | $ | reduce T → id |
| $ E + T | $ | reduce E → E + T |
| $ E | $ | **accept** |
- The reductions read **backwards** give a **rightmost derivation**.

### LL vs LR (name decoding)
- **LL(1):** scan **L**eft-to-right, **L**eftmost derivation, **1** look-ahead.
- **LR(k):** scan **L**eft-to-right, **R**ightmost derivation (in reverse), **k** look-ahead.
- Power order of the LR family: **LR(0) < SLR(1) < LALR(1) < CLR(1)**.

### Parse tree vs syntax tree
- **Parse tree:** shows every grammar rule; tokens at leaves. **Syntax tree (AST):** compact version keeping only the essential structure.

### Common exam traps & quick MCQ facts
- Parsing = **syntax analysis** = phase 2.
- Top-down = **leftmost** derivation; bottom-up = **rightmost in reverse**.
- Top-down cannot handle **left recursion** (infinite loop); bottom-up can.
- Recursive descent may need **backtracking**; LL(1) does **not**.
- LL(1) uses a **parsing table** and a stack.
- Shift-reduce parser actions: **shift, reduce, accept, error**.
- Bottom-up is **more powerful** but harder to write by hand; tools like **YACC/Bison** generate LALR parsers.
- Operator precedence parser: **no ε-production and no two adjacent non-terminals** in the grammar.
- A parser also does error recovery for syntax errors (missing `;`).
- Predictive parser = LL(1) = non-recursive descent = table-driven.

### How to answer the previous questions
- **"Parsing কী? Top-down and bottom-up parsing":** define parsing (check tokens against grammar, build tree), then explain top-down (root to leaves, leftmost, recursive descent/LL(1)), bottom-up (leaves to root, rightmost reverse, shift-reduce, LR), then the comparison table and the small example. Write in Bangla with English terms if the paper is in Bangla.

*Source (GfG): Types of Parsers in Compiler Design; Difference Between Top Down Parsing and Bottom Up Parsing — https://www.geeksforgeeks.org/compiler-design/types-of-parsers-in-compiler-design/ ; https://www.geeksforgeeks.org/compiler-design/difference-between-top-down-parsing-and-bottom-up-parsing/. The small aabb example is not from GfG. Re-fetched: https://www.geeksforgeeks.org/compiler-design/types-of-parsers-in-compiler-design/ . The step-by-step traces, LL/LR name decoding and YACC/Bison remark are standard theory (not from GfG).*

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

| Technique | What it does | Before → after |
|---|---|---|
| **Constant folding** | evaluate constant expressions **at compile time** | `x = 3 * 4;` → `x = 12;` |
| **Constant propagation** | replace a variable by its known constant value | `x=5; y=x+2;` → `y=7;` |
| **Dead code elimination** | delete code whose result is **never used** or can never run | `if(false){...}` removed |
| **Common sub-expression elimination** | compute a repeated expression **once** | `a=b*c; d=b*c;` → compute `b*c` once |
| **Code motion (loop invariant)** | move a computation that **does not change** **out of the loop** | `for(..){x=a*b; ...}` → hoist `x=a*b` above |
| **Strength reduction** | replace an expensive operation with a cheaper one | `x*2` → `x<<1`; multiplication → addition in a loop |
| **Loop unrolling** | repeat the body to cut loop-control overhead | 4 iterations → one body of 4 copies |

**The one unbreakable rule: optimization must never change what the program does.** It may
only make it **faster or smaller** — any transformation that could alter the output is
invalid, however clever.

**Machine-independent vs machine-dependent** is the standard classification: the techniques
above work on the **intermediate code** and apply to any target (**machine-independent**),
while **register allocation, instruction selection and peephole optimization** exploit the
specific CPU (**machine-dependent**) and happen during or after code generation.

**Local vs global vs loop:** **local** optimization works inside one **basic block** (a
straight-line run of code with one entry and one exit), **global** across the whole
function using the **flow graph**, and **loop** optimization targets loops — which is where
the biggest wins are, since **that is where programs spend most of their time**.
The optimizer rewrites the intermediate code so it does the same work in less time and space.


### Goals of a good optimizer (GfG)
- Faster execution, smaller code, better portability, lower power, maintainability, **reasonable compile time**, **correctness** (behaviour must not change), manageable complexity.
- Optimization is often done at the **end of development** because it can hurt readability.

### More techniques with GfG examples
| Technique | Before | After |
|---|---|---|
| Constant folding | `#define k 5`, `x = 2*k`, `y = k+5` | `x = 10`, `y = 10` |
| Copy propagation | `c=a*b; x=a; d=x*b+4` | `c=a*b; d=a*b+4` |
| Dead code | `x=10; y=20; print(y)` | `y=20; print(y)` |
| Function inlining | `x = sum(2,3)` | `x = 2 + 3` |
| Function cloning | one `add` for int and float | `add_int`, `add_float` |
| Induction variable | `j = 2*i` in loop | `j = j + 2` |

### Loop optimization examples
```
Code motion   : for(i=0;i<n;i++){ x=a*b; y[i]=x+i; }  ->  x=a*b; for(i=0;i<n;i++){ y[i]=x+i; }
Loop jamming  : two loops over 0..n-1                 ->  one loop doing both bodies
Loop unrolling: for(i=0;i<4;i++) a[i]=a[i]*2;         ->  four separate statements
```
- Code motion works because `a*b` does not change inside the loop (it is **loop invariant**), so it is computed **once** instead of n times.

### Worked example: apply several optimizations
Source: `x = 4 * 2; y = x + 3; z = a * b; w = a * b + 1; if (0) { q = 1; }`
1. Constant folding: `x = 8`.
2. Constant propagation: `y = 8 + 3`, then folding: `y = 11`.
3. Common sub-expression: `t = a * b; z = t; w = t + 1`.
4. Dead/unreachable code: `if (0) {...}` is removed.
Result: fewer operations, same output.

### Where optimization is applied (GfG)
| Level | Focus | Who |
|---|---|---|
| Source program | Algorithm and loop structure | Programmer |
| Intermediate code | Address calculation, procedure calls | Compiler |
| Target code | Register use, instruction choice | Compiler |

### Why optimize at compile time? (a fuller answer)
1. The optimizer's work happens **once**, but the program runs **many times**, so the saving repeats.
2. The compiler can see the **whole program**, so it can find redundancy a human may miss.
3. It saves **memory and power** at run time.
4. It does not change meaning (correctness is mandatory).
5. If the question means "why improve at compile time instead of run time": run-time optimization would slow every execution.

### Common exam traps & quick MCQ facts
- Optimization must **not change the output**.
- Machine-independent optimization works on **intermediate code**; machine-dependent after code generation.
- **Constant folding** evaluates constant expressions at compile time.
- **Strength reduction**: `y*2` becomes `y+y`.
- **Code motion** moves loop-invariant code out of the loop.
- **Loop jamming** = loop fusion; **unrolling** removes loop-control overhead.
- **Dead code** = computes values never used; **unreachable code** = never executed.
- **Peephole** optimization looks at a small window of instructions.
- Code optimization is **phase 5** of the compiler.
- Optimization scopes: local, regional, global, interprocedural.

### How to answer the previous questions
- **"Why we optimize algorithm when it runs in compile time?":** say the optimization cost is paid once at compile time while the benefits (speed, memory, power) repeat at each run; give 2 techniques with examples (constant folding, code motion); state that meaning must be preserved.

*Source (GfG): Code Optimization in Compiler Design; Phases of a Compiler — https://www.geeksforgeeks.org/compiler-design/code-optimization-in-compiler-design/ ; https://www.geeksforgeeks.org/compiler-design/phases-of-a-compiler/. The wording of "compile time vs run time" is the writer's; peephole optimization is from a GfG search summary only. Re-fetched: https://www.geeksforgeeks.org/compiler-design/code-optimization-in-compiler-design/ . The combined worked example is the writer's own (not from GfG).*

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

| | **Linker** | **Loader** |
|---|---|---|
| When it runs | **after compilation**, before execution | **at execution time** |
| Input | **object files (.o) + libraries** | the **executable file** |
| Output | a single **executable** | the program **loaded in memory, running** |
| Main job | **resolve external references** — match every call to its definition | **allocate memory** and load the code into it |
| Part of | the build toolchain | the **operating system** |

**The linker is why "undefined reference to `foo`" is a linker error, not a compiler one** —
each `.c` file compiles happily on its own, leaving an unresolved reference; only the linker
discovers that no definition of `foo` exists anywhere. That distinction is the most common
exam question here.

| | **Static linking** | **Dynamic linking** |
|---|---|---|
| Library code is | **copied into the executable** | **loaded at run time** from a shared file |
| File size | **large** | **small** |
| Memory with many programs | each has **its own copy** | **one copy shared** by all |
| Updating the library | **recompile and relink** everything | **replace the .dll/.so** — programs pick it up |
| Run-time dependency | **none** | the library **must be present** |
| File extension | `.a`, `.lib` | **`.dll`** (Windows), **`.so`** (Linux) |

**The trade-off is self-contained-but-bloated versus small-but-dependent**, and the
"DLL hell" problem is the failure mode of the second: a program breaking because the shared
library on the machine is the wrong version.

**Loader types:** an **absolute loader** places the program at a fixed address; a
**relocating loader** adjusts addresses to wherever it is loaded; a **dynamic loader**
brings routines in **only when they are first called**.
The linker builds the executable. The loader puts it into memory and starts it.


### Static vs dynamic linking (not from GfG)
| Point | Static linking | Dynamic linking |
|---|---|---|
| When | Build time | Load or run time |
| Library code | Copied into the executable | Shared (`.dll`, `.so`) |
| Size | Bigger | Smaller |
| Update library | Must relink | Just replace the library |
- The **dynamic linker** is one of the 2 linker types in GfG's list; the other is the **linkage editor**.

### Linker functions (GfG list)
1. **Symbol resolution**: a symbol defined in one module and used in another is matched.
2. **Code optimization**: optimize compiler-generated code to reduce size and improve performance.
3. **Memory management**: assign addresses to code and data sections; resolve conflicts.
4. **Library management**: link external libraries for extra functionality.
- The linker can merge several object programs and set up the connection between them.

### Loader functions and types (GfG)
- Functions: **loading, relocation, symbol resolution, dynamic linking**.
- Types: **absolute loader** (loads at a fixed address), **relocating loader** (adjusts addresses), **direct-linking loader** (does linking and relocation), **bootstrap loader** (loads the OS at start-up).
- Embedded systems often run code directly from ROM with no loader.

### Relocation made simple
- A compiler may assume the program starts at address 0. If the loader puts it at 5000, every address inside is **shifted by 5000**. That job is **relocation**.

### Unresolved reference example
- `main.o` calls `add()` but no object file or library defines it → the linker reports **"undefined reference to add"**. This is a **link error**, not a compile error.

### Common exam traps & quick MCQ facts
- Pipeline: source → compiler → assembler → object → **linker** → executable → **loader** → memory.
- Linker output = **executable**; loader output = **program in memory**.
- Linker works at **build time**; loader at **run time**.
- Linker types = **2**; loader types = **4**.
- Linker resolves symbols; loader does **relocation** and loading.
- "Undefined reference" = **linker error**.
- A **bootstrap loader** loads the operating system.
- Linking libraries at run time = **dynamic linking**.
- The linker combines object **modules**; the compiler works on one source file at a time.
- The loader is part of the **operating system**.

### How to answer the previous questions
- **"Tasks of linker and loader with examples":** give two short definitions, 4 tasks of each from the lists above, the comparison table, and the `a.c`/`b.c` example (undefined reference to `add` resolved by the linker; the loader places the program in RAM and relocates addresses).

*Source (GfG): Difference Between Linker and Loader; Phases of a Compiler — https://www.geeksforgeeks.org/operating-systems/difference-between-linker-and-loader/ ; https://www.geeksforgeeks.org/compiler-design/phases-of-a-compiler/. The a.c/b.c example is not from GfG. Re-fetched: https://www.geeksforgeeks.org/operating-systems/difference-between-linker-and-loader/ . The static/dynamic table, relocation note and undefined-reference note are standard (not from GfG).*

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

![The Chomsky hierarchy drawn as four nested circles: Type-0 unrestricted grammar containing Type-1 context sensitive, containing Type-2 context free, containing Type-3 regular grammar](images/chomsky-hierarchy-gfg.webp)

***The nesting is the point: every regular language is context-free, every context-free language is context-sensitive, and so on outward** — the inner classes are strict subsets of the outer ones.

| Type | Grammar | Production form | Accepted by | Example language |
|---|---|---|---|---|
| **3** | **Regular** | A → aB or A → a (one variable, on one side) | **Finite Automaton (DFA/NFA)** | `a*b*` |
| **2** | **Context-free** | **A → γ** (single variable on the left) | **Pushdown Automaton** | **aⁿbⁿ** |
| **1** | **Context-sensitive** | αAβ → αγβ, with **\|LHS\| ≤ \|RHS\|** | **Linear Bounded Automaton** | **aⁿbⁿcⁿ** |
| **0** | **Unrestricted** | α → β, no restriction | **Turing Machine** | any recursively enumerable language |

**The machine column is what the hierarchy is really about — each level needs more memory than the one inside it.** A finite automaton has **only its states**, so it cannot count arbitrarily; adding a **stack** gives a PDA, which is exactly enough to match **aⁿbⁿ** (push the a's, pop on the b's) but not **aⁿbⁿcⁿ**; a **bounded tape** gives an LBA; an **infinite tape** gives a Turing machine.

**So the standard exam facts follow directly:** `aⁿbⁿ` is **not regular** (a DFA cannot remember an unbounded count) but **is** context-free; `aⁿbⁿcⁿ` is **not even context-free**, because one stack cannot check two counts. (Diagram: GeeksforGeeks, "Chomsky Hierarchy in Theory of Computation".)*
Each machine on the way down is weaker. Compilers use Type 3 for lexing and Type 2 for parsing.


### Why the hierarchy matters
- Noam Chomsky grouped formal grammars by how **restricted** their rules are. A more restricted grammar is easier to process but less powerful.
- Compilers use **Type 3** (regular expressions) for the **lexer** and **Type 2** (context-free grammar) for the **parser**.

### The rule shapes in detail (GfG)
- **Type 0 (unrestricted):** `α → β`, α in (V ∪ T)\* V (V ∪ T)\*, so α has **at least one variable**. Example: `Sab → ba`, `A → S`.
- **Type 1 (context-sensitive):** every Type-1 grammar is also Type 0, plus the **non-contracting** rule `|α| ≤ |β|`; α and β are non-empty; ε-rules are normally not allowed (except `S → ε` under conditions). Example: `S → AB`, `AB → abc`, `B → b`. Check: |S|=1 ≤ |AB|=2; |AB|=2 ≤ |abc|=3; |B|=1 ≤ |b|=1.
- **Type 2 (context-free):** left side is **exactly one variable** (|α| = 1); right side is any string of terminals and variables, including ε. Example: `S → AB`, `A → a`, `B → b`.
- **Type 3 (regular):** the most restricted.
  - Strict: left-regular `V → VT | T`, right-regular `V → TV | T`. Example `S → a`.
  - Extended: left `V → VT* | T*`, right `V → T*V | T*`. Example `S → ab`.

### How to classify a given grammar (step by step)
1. Look at every rule. Does each left side have exactly one variable? If not → Type 1 or 0.
2. If yes (context-free), is each right side of the form (terminals)\* followed by at most one variable, all on the same side? If yes → Type 3, else Type 2.
3. If a left side has more than one symbol, check `|α| ≤ |β|` for **all** rules. If yes → Type 1, else Type 0.
4. The grammar's type is the **highest-numbered type** that all rules satisfy.

Worked examples:
| Grammar | Type | Reason |
|---|---|---|
| `S → aS \| b` | 3 | right-linear |
| `S → aSb \| ab` | 2 | variable in the middle, one variable on the left |
| `aAb → aabb` | 1 | left side has 3 symbols, right 4 (non-contracting) |
| `AB → a` | 0 | |AB| = 2 > |a| = 1 (contracting) |

### Languages at each level
| Level | Example language | Not at this level |
|---|---|---|
| Regular | a\*b\*, strings ending in a | aⁿbⁿ |
| Context-free | aⁿbⁿ, palindromes | aⁿbⁿcⁿ |
| Context-sensitive | aⁿbⁿcⁿ | halting-problem languages |
| Recursively enumerable | any TM-acceptable language | |

### Common exam traps & quick MCQ facts
- Type 0 → **Turing machine**; Type 1 → **LBA**; Type 2 → **PDA**; Type 3 → **finite automaton**.
- Type 3 is the **most restricted**; Type 0 is the **most general**. Regular ⊂ CF ⊂ CS ⊂ RE.
- Type 2 rule: **one variable on the left**.
- Type 1 rule: **|α| ≤ |β|** (non-contracting).
- Context-free = Type 2, context-sensitive = Type 1 (do not swap).
- Regular grammar can be **left-linear or right-linear** (not mixed in one grammar).
- Type 0 language class = **recursively enumerable**.
- Lexer = Type 3; parser = Type 2.
- aⁿbⁿcⁿ is **context-sensitive but not context-free**.

### How to answer questions on this topic
- **"Which machine accepts Type-2 language?"** Pushdown automaton. Use the table at the top.
- **"Classify this grammar":** apply the 4-step method above.
- **"Write about the Chomsky hierarchy":** give the 4-row table, rule shapes, the nesting diagram, one example each and the compiler use.

*Source (GfG): Chomsky Hierarchy in Theory of Computation — https://www.geeksforgeeks.org/chomsky-hierarchy-in-theory-of-computation/ Re-fetched: https://www.geeksforgeeks.org/chomsky-hierarchy-in-theory-of-computation/ . The classification steps, example table and language table are standard theory (not from GfG).*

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

![A Turing machine: an infinite tape of cells holding a1, a2 up to an followed by blanks, a read/write head that can move left or right, and a finite control below it](images/turing-machine-gfg.webp)

*The **most powerful model of computation**, and its three parts are all visible. An **infinite tape** divided into cells (the input, then **blanks** forever); a **read/write head** that can **both read and write, and move left or right**; and a **finite control** holding the states. One move does three things at once: **read the current symbol, write a symbol, and move the head one cell left or right**, changing state — formally **δ(q, a) = (p, b, L/R)**.

**Compare it with the weaker machines to see why it is stronger**: a **finite automaton** has no memory beyond its states and its head only moves right; a **PDA** adds a stack, but can only reach the top of it; a Turing machine's **head moves both ways over unbounded, rewritable storage**, which is what lets it do anything a real computer can.

**The Church-Turing thesis** is the claim that goes with it: **anything effectively computable can be computed by a Turing machine**. It is a thesis, not a theorem, because "effectively computable" is an informal idea.

**The two language classes defined by it** are the examinable pair: a language is **recursive (decidable)** if a TM always **halts** with yes or no; it is **recursively enumerable** if a TM **halts and accepts** strings in the language but **may loop forever** on strings outside it. Hence **every recursive language is RE, but not the reverse** — and the **Halting Problem** is the classic language that is RE but **undecidable**. (Diagram: GeeksforGeeks, "Turing Machine in TOC".)*
The head reads and writes the tape under the control of states. It can even loop forever.


### Parts of a Turing machine (GfG)
| Component | Meaning |
|---|---|
| Q | Finite set of states |
| Σ | Input alphabet |
| Γ (tape alphabet) | All symbols that can be on the tape (includes Σ) |
| δ | Transition function: (state, symbol) → (state, written symbol, L/R) |
| q₀ | Start state |
| B | Blank symbol |
| F | Set of final states |

### How a TM runs (step by step)
1. The input is written on the tape; the rest is blank (B). The head is at the left end; the machine is in q₀.
2. Look up δ(current state, symbol under head).
3. **Write** a symbol, **move** the head left or right, **change** state.
4. Repeat. The machine **accepts** if it reaches a final state, **rejects** if it has no move (halts in a non-final state), or may **loop forever**.

### Worked example: L = {0ⁿ1ⁿ | n ≥ 1}, input `0011`
States q0..q3, tape symbols {0, 1, X, Y, B}, final q3.
| Step | Tape (head marked) | Action |
|---|---|---|
| 1 | **0**011 | q0 reads 0, write X, move right |
| 2 | X0**1**1 after moving right over 0 | q1 skips 0s, reads first 1, write Y, move left |
| 3 | back to X, move right | q0 reads 0, write X |
| 4 | XX**1**Y after right | write Y over the second 1 |
| 5 | XXYY then head sees B | no 0s or 1s left → go to q3 → **accept** |
- Rule of thumb: **one 0 matched with one 1 each round**; if the counts differ, a symbol is left over and the machine rejects.

### GfG exam question: does this TM halt?
- Given a TM with states {q0, q1}, tape {0, 1, B}. For a non-empty string, the machine moves right/left forever between states (loops). For the empty string, δ(q0, B) = halt. So the correct statement: **M does not halt on any string in (0+1)+**, and halts only on the empty string.

### Variants that do NOT add power (GfG)
- **Non-deterministic TM** → can be converted to a deterministic TM.
- **Multi-tape TM** → can be converted to a single-tape TM.
- (Only speed/ease changes, not what can be computed.)

### TM vs other machines
| Machine | Memory | Accepts | Always halts? |
|---|---|---|---|
| Finite automaton | none | Regular | Yes |
| PDA | stack | Context-free | Yes |
| Linear bounded automaton | tape of input length | Context-sensitive | Yes |
| Turing machine | infinite tape | Recursively enumerable | **No** (may loop) |

### Church-Turing thesis (not from GfG)
- Anything that can be computed by an algorithm can be computed by a Turing machine. This is a thesis (belief), not a theorem.

### Common exam traps & quick MCQ facts
- TM was proposed by **Alan Turing in 1936**.
- TM has a **7-tuple** definition with **B (blank)**.
- TM accepts **Type-0 / recursively enumerable** languages.
- The tape is **infinite** in one (or both) directions; the head moves **L or R**.
- A TM may **accept, reject or loop**.
- TM can do everything a PDA can (and more), e.g. aⁿbⁿcⁿ.
- NTM = DTM in **power** (not in time).
- Multi-tape TM = single-tape TM in power.
- TMs are used to show some problems are **undecidable** (halting problem).
- Final state set F; many textbooks use halting states instead.

### How to answer questions on this topic
- **"What is a Turing machine?":** definition + infinite tape + head + states, the 7-tuple table, and the 0ⁿ1ⁿ example idea.
- **"Draw a TM for ...":** state the marking idea (replace symbols with X/Y), then the states.
- **"Does the TM halt on w?":** trace the machine on w until a final state, no-move, or a repeated configuration.

*Source (GfG): Turing Machine in TOC; Decidability and Undecidability in TOC — https://www.geeksforgeeks.org/turing-machine-in-toc/ ; https://www.geeksforgeeks.org/theory-of-computation/decidability-and-undecidability-in-toc/ Re-fetched: https://www.geeksforgeeks.org/theory-of-computation/turing-machine-in-toc/ . The step table, TM-vs-machines table and the Church-Turing remark are standard theory (not from GfG).*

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

**The pumping lemma for regular languages.** If L is regular, there is a **pumping length
p** such that **every** string x in L with **\|x\| ≥ p** can be split as **x = uvw** where:

> **1. \|v\| > 0** (v is not empty)   **2. \|uv\| ≤ p**   **3. uvⁱw ∈ L for every i ≥ 0**

**Why it must be true:** a DFA with p states reading a string of length ≥ p must **visit
some state twice** (the pigeonhole principle), so the piece between those two visits is a
**loop** — and a loop can be gone round any number of times, including zero.

**How to use it — it is a proof by contradiction, and the order of the moves matters:**

| Step | Who chooses | What |
|---|---|---|
| 1 | **you** | assume L **is** regular |
| 2 | **the adversary** | gives you some pumping length **p** (unknown) |
| 3 | **you** | **pick a specific string** x ∈ L with \|x\| ≥ p — choose it cleverly |
| 4 | **the adversary** | splits it as uvw, any way satisfying \|v\|>0 and \|uv\| ≤ p |
| 5 | **you** | **pick an i** (usually **i = 0** or **2**) making uvⁱw **∉ L** |
| 6 | — | contradiction → **L is not regular** |

**Worked example — L = aⁿbⁿ.** Take **x = aᵖbᵖ**. Because **\|uv\| ≤ p**, both u and v lie
entirely within the **a's**. Pumping with **i = 2** adds more a's **without adding any b's**,
so the counts no longer match and the string leaves L. Contradiction — **aⁿbⁿ is not
regular** (though it *is* context-free).

**The critical caution:** the lemma can only **prove a language is NOT regular**. Passing it
**does not prove a language IS regular** — it is a necessary, not a sufficient, condition.
If pumping breaks membership, the language cannot be regular.


### The idea in plain words
- A DFA has **finitely many states**, say n. If it reads a string longer than n, it must **visit some state twice** (pigeonhole principle). The part of the string between the two visits is a **loop** (v). The loop can be skipped or repeated any number of times, and the DFA will still accept. That loop is what we "pump".

### The three parts (regular version, GfG)
- `x = uvw`; **u** = before the loop; **v** = the loop; **w** = after the loop.
- **|uv| ≤ n** (the loop happens within the first n symbols), **|v| ≥ 1** (the loop is not empty), **uvⁱw ∈ L for all i ≥ 0**.
- It is used **only** to prove a language is **not** regular. Satisfying it does **not** prove regularity.

### Proof written in full: L = {0ⁿ1ⁿ | n ≥ 0} is not regular (GfG)
1. Assume L is regular with pumping length n.
2. Take x = 0ⁿ1ⁿ. |x| = 2n ≥ n.
3. Since |uv| ≤ n, both u and v are made only of 0s: u = 0ᵃ, v = 0ᵇ, w = 0ᶜ1ⁿ with a + b ≤ n, b ≥ 1, a + b + c = n.
4. Pump with i = 0: uv⁰w = 0^(a+c) 1ⁿ. Since b ≥ 1, a + c = n − b < n.
5. This string has fewer 0s than 1s, so it is **not in L**. Contradiction. L is **not regular**.

### More languages to prove non-regular (patterns)
| Language | Pick string | Pump |
|---|---|---|
| {aⁿbⁿ} | aⁿbⁿ | i = 0 (or 2) |
| {ww} or palindromes | 0ⁿ10ⁿ | i = 2 |
| {aⁿ² : n ≥ 1} (perfect squares) | a^(n²) | i = 2 (length between two squares) |
| {a^p : p prime} | a^p | i chosen to make length composite |
| Equal number of 0s and 1s | 0ⁿ1ⁿ | i = 0 |
- Languages like `a*b*` and "even number of a's" **are regular** — the lemma cannot be used to prove them non-regular.

### Pumping lemma for context-free languages (GfG)
- If L is a CFL, there is n such that every x in L with |x| ≥ n is written **x = uvwxy** with:
  1. **|vwx| ≤ n**, 2. **|vx| ≥ 1**, 3. **uvⁱwxⁱy ∈ L for all i ≥ 0**.
- Two segments (v and x) are pumped **together**, the same number of times.
- **Proof that L = {0ⁿ1ⁿ2ⁿ} is not context-free:** take s = 0ᵖ1ᵖ2ᵖ. Since |vwx| ≤ p, vwx cannot cover all three blocks (at most two neighbouring blocks). Pumping with i = 0 or 2 changes the count of one or two symbol types only, so the counts of 0, 1, 2 are no longer equal. The pumped string is not in L → L is **not context-free**.

### Regular vs CFL pumping lemma
| Aspect | Regular | Context-free |
|---|---|---|
| Split | 3 parts (uvw) | 5 parts (uvwxy) |
| Pumped | v only | v and x together |
| Length condition | \|uv\| ≤ n | \|vwx\| ≤ n |
| Non-empty | \|v\| ≥ 1 | \|vx\| ≥ 1 |

### Common exam traps & quick MCQ facts
- Pumping lemma proves **non-regularity**, never regularity.
- You must show it fails for **every** possible split (the adversary picks u, v, w); you choose the string and the value of i.
- The pumped part v lies inside the **first n** symbols (|uv| ≤ n).
- i = 0 means **deleting** v; i = 2 means repeating it.
- {0ⁿ1ⁿ}, {ww}, primes, squares, balanced brackets are **not regular**.
- {0ⁿ1ⁿ2ⁿ} is **not context-free** (but is context-sensitive).
- A finite language is always regular (so pumping cannot disprove it).

### How to answer questions on this topic
- **"Prove L is not regular":** use the 5-step proof above; choose a string whose first n symbols are all the same symbol.
- **MCQ "which language is not regular?":** pick the one that needs unbounded counting/matching.

*Source (GfG): Pumping Lemma in Theory of Computation — https://www.geeksforgeeks.org/theory-of-computation/pumping-lemma-in-theory-of-computation/ Re-fetched: https://www.geeksforgeeks.org/pumping-lemma-in-theory-of-computation/ . The pigeonhole explanation, the pattern table (squares, primes, ww) and finite-language remark are standard theory (not from GfG).*

## Symbol Table in a Compiler (0, 0)

**Why it may come in exams:** Lexical and semantic analysis questions already appear. The symbol table is used by all phases, so "what is a symbol table?" is a likely short question.

### What is a symbol table? (simple idea first)
- Think of the symbol table as the compiler's **phone book / notebook**. For every name (identifier) in your program it keeps one entry: who it is, what type it has, where it lives.
- Technical definition: a **data structure** used by the compiler to store information about **identifiers** - variables, functions, constants, parameters, labels, classes.
- **Stored attributes**: name, type, scope (local/global), category (variable/function/constant/parameter), memory location / offset, size, and for functions the parameter list and return type.

### Example
For this C code: a constant `pi`, a function `calculateArea`, parameter `radius`, locals `distance` and `area`:

| Name | Type | Scope | Category | Details |
|---|---|---|---|---|
| pi | float | Global | Constant | Read-only |
| calculateArea | float | Global | Function | Returns float |
| radius | float | Local | Parameter | Function scope |
| distance | float | Local | Variable | Stack allocated |
| area | float | Local | Variable | Stack allocated |

### Use in each phase
| Phase | Use of the symbol table |
|---|---|
| Lexical analysis | **Insert** new identifiers; record token attributes |
| Syntax analysis | Update scope and structure information |
| Semantic analysis | Type checking, "declared before use", duplicate declaration, function signatures |
| Intermediate code generation | Uses type/size info; adds **temporary variables** |
| Code optimization | Uses scope and type data for memory/register decisions |
| Target code generation | Uses addresses and offsets to emit machine instructions |

**The symbol table is a data structure holding every identifier in the program together
with everything the compiler knows about it** — and, as the compiler-phases diagram showed,
**almost every phase reads or writes it**.

| Phase | What it does with the table |
|---|---|
| **Lexical analyser** | **inserts** each new identifier as it is first seen |
| **Parser** | adds **scope and structural** information |
| **Semantic analyser** | adds and checks **types**; detects **undeclared** and **doubly declared** names |
| **Code generator** | reads **memory locations and sizes** to emit addresses |

| Attribute stored | Example |
|---|---|
| **Name** | `count` |
| **Type** | `int` |
| **Scope** | global, or local to function `f` |
| **Memory location / offset** | where it lives at run time |
| **Size** | 4 bytes |
| For a function | **number and types of parameters**, return type |

**How it is implemented:** usually a **hash table**, because lookup happens constantly and
must be **O(1) on average**; alternatives are a linear list (simple, **O(n)** — too slow),
a binary search tree (**O(log n)**) or a self-organising list.

**Handling scope** is the part that gets examined: nested scopes are kept as a **stack of
tables** — entering a block **pushes** a new table, leaving it **pops** that table. A lookup
searches the innermost table first and works outward, which is exactly how an inner
declaration **shadows** an outer one of the same name, and why a local variable disappears
when its block ends.
Every phase reads or writes the symbol table. It is the compiler's shared notebook.

### Operations
| Operation | Meaning |
|---|---|
| **Insert** | Add a new name with its attributes |
| **Lookup** | Search for a name (most frequent operation) |
| **Delete / scope exit** | Remove or hide names when a block ends |
| **Modify** | Update an attribute (e.g. add the memory address later) |

### Scope handling (how nested blocks work)
1. Entering a block: start a new (inner) table or a new scope level.
2. Declaration in the block: insert into the inner scope.
3. Lookup: search inner scope first, then outer scopes (so the inner name **hides** the outer one).
4. Leaving the block: discard the inner scope.
- Example: a global `x` and a local `x` inside a function: inside the function the local `x` is found first.

### Implementation choices
| Structure | Lookup speed | Note |
|---|---|---|
| **Hash table** | Fast (about O(1) average) | Best for big programs; most common |
| Binary search tree | O(log n) average | Keeps names in sorted order |
| Linear list / array | O(n) | Simple, slow for many names |
| Stack of tables | - | Used for nested scopes |

### Benefits
- **Name resolution** and **scope management**.
- **Error detection**: undeclared variables, duplicate declarations, type mismatches.
- Gives the code generator the type, size and address of every variable.
- Supports optimization using stored metadata.

### Symbol table vs Literal table (quick)
| Aspect | Symbol table | Literal (constant) table |
|---|---|---|
| Holds | Identifiers and their attributes | Constants / string literals |
| Used for | Scope, type, address | Avoid storing duplicate constants |
(The literal table row is general compiler knowledge, not from GfG.)

### Common exam traps & quick MCQ facts
- The symbol table is used by **all phases**, but it is first filled during **lexical/syntax analysis** and heavily used in **semantic analysis**.
- Best data structure for speed: **hash table**.
- Most frequent operation: **lookup**.
- It stores identifiers, **not** the operators or keywords (keywords are usually in a separate reserved word table).
- Used to detect "variable not declared" and "multiple declarations" errors.
- Scope rule: inner declaration hides outer declaration.
- Symbol table is a **compile-time** structure; it does not exist at run-time (the activation records do).
- Information such as type and address is attached to each name.

### How to answer the previous questions
- This topic has no direct previous-year question yet. Likely patterns:
  - **"What is a symbol table? What does it store?"**: definition + list of attributes + the example table.
  - **"Role of the symbol table in compiler phases"**: use the phase table.
  - **"Data structures for implementing a symbol table"**: hash table (best), BST, list - with speed remark.
  - **"How are errors detected using the symbol table?"**: undeclared / duplicate / type mismatch.

*Source (GfG): Symbol Table in Compiler; Phases of a Compiler — https://www.geeksforgeeks.org/compiler-design/symbol-table-compiler/ ; https://www.geeksforgeeks.org/compiler-design/phases-of-a-compiler/ ; scope-handling steps and the literal-table comparison are general textbook knowledge (not from GfG)*

## Intermediate Code & Three-Address Code (0, 0)

**Why it may come in exams:** Intermediate code is phase 4 in the "phases of compiler" answer. A worked question "write three-address code for this expression" is a natural follow-up.

### What is intermediate code?
- After analysis, the compiler translates the program into an **intermediate representation (IR)** that is not tied to any machine. Later, the back end converts the IR to real machine code.
- Why: one front end can serve many target machines (and many front ends can share one back end), and optimization is easier on a simple IR.
- Common forms: syntax trees / AST, postfix notation, **three-address code (TAC)**.

### What is three-address code (TAC)?
- Intermediate code where each instruction has **at most three addresses**: two operands and one result.
- General forms:
  - `a = b`
  - `a = op b` (unary)
  - `a = b op c` (binary)
- Addresses can be names, constants, or compiler-made **temporaries** (`t1`, `t2`, ...). The order of operations becomes explicit.
- **Uses**: optimization, code generation, debugging, language translation. It is **machine independent**.

### Worked examples
**Example 1**: `a * -(b + c)`
```
t1 = b + c
t2 = -t1
t3 = a * t2
```
**Example 2**: `a + b * c` (multiplication first)
```
t1 = b * c
t2 = a + t1
```
**Example 3**: `x = (a + b) * (c - d)`
```
t1 = a + b
t2 = c - d
t3 = t1 * t2
x = t3
```
**Example 4 - loop translation** (`for` becomes labels and jumps):
```
i = 1
L1: if i > 10 goto L2
    t1 = x * 5
    a[i] = t1
    i = i + 1
    goto L1
L2:
```
**Example 5 - if statement** `if (a < b) x = 1; else x = 2;`
```
    if a < b goto L1
    x = 2
    goto L2
L1: x = 1
L2:
```

### How TAC is generated (steps)
1. Lexical analysis makes tokens; syntax analysis builds the **AST**; semantic analysis checks and fills the symbol table.
2. Traverse the AST; for every operator node create a temporary for its result.
3. Arithmetic expressions are broken into simple steps; logical expressions (AND/OR/NOT) become conditional jumps.
4. Control flow: `if` uses conditional jumps; `while` uses a loop label and exit jump; `for` is converted into an equivalent `while`; `goto` is an unconditional jump.
5. Procedure calls: push arguments, jump to the function, result returned in a temporary.

### Three ways to store TAC
| Form | Fields | Advantages | Disadvantages |
|---|---|---|---|
| **Quadruples** | op, arg1, arg2, result | Easy to reorder code; temporaries found quickly via symbol table | Many temporaries; more time/space |
| **Triples** | op, arg1, arg2 (result = the triple's own position) | Less space, no explicit temporaries | Hard to reorder; optimization harder; implicit temporaries |
| **Indirect triples** | A pointer list + triples | Easy to reorder, space-efficient | Extra pointer list; implicit temporaries |

#### Worked example (all three forms)
Expression `a = b * -c + b * -c`:

Three-address code:
```
t1 = uminus c
t2 = b * t1
t3 = uminus c
t4 = b * t3
t5 = t2 + t4
a = t5
```
**Quadruples**:
| # | op | arg1 | arg2 | result |
|---|---|---|---|---|
| 0 | uminus | c | | t1 |
| 1 | * | b | t1 | t2 |
| 2 | uminus | c | | t3 |
| 3 | * | b | t3 | t4 |
| 4 | + | t2 | t4 | t5 |
| 5 | = | t5 | | a |

**Triples** (arguments refer to the number of an earlier triple):
| # | op | arg1 | arg2 |
|---|---|---|---|
| 0 | uminus | c | |
| 1 | * | b | (0) |
| 2 | uminus | c | |
| 3 | * | b | (2) |
| 4 | + | (1) | (3) |
| 5 | = | a | (4) |

**Indirect triples**: keep a separate list `35->(0), 36->(1), ...` of pointers; the order of execution is changed by reordering the pointer list, not the triples.

```c
/* source */                /* three-address code: at most ONE operator per line,
a = b * c + d;                 and at most THREE addresses (x = y op z)        */

                            t1 = b * c
                            t2 = t1 + d
                            a  = t2
```

| Form | What it looks like |
|---|---|
| **Three-address code** | `x = y op z` — the usual intermediate form, easy to optimise and to translate |
| **Quadruples** | **(op, arg1, arg2, result)** — `(*, b, c, t1)`; results are named, so instructions can be **moved freely** |
| **Triples** | **(op, arg1, arg2)**, referring to results **by instruction number** — saves space but **hard to reorder** |
| **Postfix / AST / DAG** | other intermediate representations |

**Why have an intermediate representation at all** — the question behind the whole topic.
With **m** source languages and **n** target machines, writing a direct translator for each
pair needs **m × n** compilers. With a common IR you need only **m front ends + n back
ends**. So adding a new language, or supporting a new CPU, costs **one** component rather
than n. It also means **all the machine-independent optimisation can be written once**,
against the IR.

**The `t1`, `t2` names are temporaries** the compiler invents to break a complex expression
into single operations — which is exactly what makes the code easy to optimise and to map
onto real machine instructions and registers.

**Quadruples vs triples** is the examined pair: **quadruples store the result name**, so an
optimiser can reorder or delete instructions freely; **triples refer to earlier results by
position**, so moving an instruction breaks every reference to it.
TAC sits between the front end and the back end. It hides the target machine from the earlier phases.

### Advantages of TAC
- Machine independent, simple, makes optimization easy, simplifies code generation, readable for debugging.
- Disadvantage: creates many temporaries and more instructions than the source has statements.

### Common exam traps & quick MCQ facts
- TAC: **at most 3 addresses** (2 operands + 1 result).
- Temporaries: `t1, t2, ...`.
- Quadruple = 4 fields; triple = 3 fields; indirect triple = pointers + triples.
- Triples have **no result field**; the triple's position is the result.
- Easy reordering: **quadruples and indirect triples**; hard: **triples**.
- Intermediate code is **machine independent**; target code is machine dependent.
- Operator precedence decides the order of the TAC lines (`*` before `+`).
- Intermediate code generation is the phase **after semantic analysis**, before optimization.
- Loops/ifs become **labels and goto**.

### How to answer the previous questions
- This topic has no direct previous-year question yet. Likely patterns:
  - **"Write three-address code for ..."**: follow precedence, one operator per line, new temporary for every result (examples 1-3).
  - **"Quadruples, triples, indirect triples"**: draw tables for the same expression (example above).
  - **"What is intermediate code? Why use it?"**: definition + machine independence + easier optimization.
  - **"Translate while/if/for"**: labels + conditional/unconditional jumps (examples 4-5).

*Source (GfG): Three-Address Code in Compiler; Phases of a Compiler — https://www.geeksforgeeks.org/compiler-design/three-address-code-compiler/ ; https://www.geeksforgeeks.org/compiler-design/phases-of-a-compiler/ ; the if-statement and (a+b)*(c-d) examples and the triple/indirect-triple tables are standard (not from GfG)*

## FIRST, FOLLOW & LL(1) Parsing Table (0, 0)

**Why it may come in exams:** "Top-down parsing" is already asked. The computing question after it is "build the LL(1) table" using FIRST and FOLLOW.

### LL(1) meaning
- First **L**: read input **Left to right**. Second **L**: builds a **Leftmost** derivation. **(1)**: one look-ahead symbol.
- Also called a **predictive parser** (top-down, **no backtracking**). It uses a stack and a parsing table.

### Conditions for an LL(1) grammar
1. **No left recursion**.
2. **Unambiguous**.
3. **Left factored** (no common prefix).
- These are necessary but **not sufficient**. If any table cell gets **two entries**, the grammar is **not LL(1)**.
- Equivalent test: for `A -> alpha | beta`, FIRST(alpha) and FIRST(beta) must be **disjoint**; and if one can derive epsilon, FIRST of the other must not overlap FOLLOW(A).

### FIRST and FOLLOW - rules
**FIRST(X)** = terminals that can begin strings derived from X (epsilon if X can vanish).
1. If X is a terminal, FIRST(X) = {X}.
2. If `X -> epsilon`, add epsilon to FIRST(X).
3. If `X -> Y1 Y2 ... Yn`, add FIRST(Y1) (minus epsilon). If Y1 can vanish, also add FIRST(Y2), and so on. If all can vanish, add epsilon.

**FOLLOW(A)** = terminals that can appear immediately after A in some derivation.
1. Put `$` in FOLLOW(start symbol).
2. If `A -> p B q`, add FIRST(q) minus epsilon to FOLLOW(B).
3. If `A -> p B`, or `A -> p B q` where q can vanish, add FOLLOW(A) to FOLLOW(B).
- FOLLOW never contains epsilon.

### Building the LL(1) table
For each production `A -> alpha`:
1. For every terminal `a` in FIRST(alpha), put `A -> alpha` in `M[A, a]`.
2. If epsilon is in FIRST(alpha), put `A -> alpha` in `M[A, b]` for every `b` in FOLLOW(A) (include `$` if it is in FOLLOW(A)).
3. Empty cells = syntax error.

### Worked example 1 (expression grammar)
Grammar: `E -> TE'` ; `E' -> +TE' | epsilon` ; `T -> FT'` ; `T' -> *FT' | epsilon` ; `F -> id | (E)`

| Non-terminal | FIRST | FOLLOW |
|---|---|---|
| E | {id, (} | {$, )} |
| E' | {+, epsilon} | {$, )} |
| T | {id, (} | {+, $, )} |
| T' | {*, epsilon} | {+, $, )} |
| F | {id, (} | {*, +, $, )} |

Parsing table:

| | id | + | * | ( | ) | $ |
|---|---|---|---|---|---|---|
| E | TE' | | | TE' | | |
| E' | | +TE' | | | epsilon | epsilon |
| T | FT' | | | FT' | | |
| T' | | epsilon | *FT' | | epsilon | epsilon |
| F | id | | | (E) | | |

### Worked example 2 - parsing the string `id + id` (table-driven)
Stack (top at right) starts as `$ E`; input `id + id $`.
| Stack | Input | Action |
|---|---|---|
| $ E | id + id $ | E -> TE' |
| $ E' T | id + id $ | T -> FT' |
| $ E' T' F | id + id $ | F -> id |
| $ E' T' id | id + id $ | match id |
| $ E' T' | + id $ | T' -> epsilon |
| $ E' | + id $ | E' -> +TE' |
| $ E' T + | + id $ | match + |
| $ E' T | id $ | T -> FT' |
| $ E' T' F | id $ | F -> id |
| $ E' T' id | id $ | match id |
| $ E' T' | $ | T' -> epsilon |
| $ E' | $ | E' -> epsilon |
| $ | $ | accept |

### Worked example 3 - non-LL(1) grammars
- `S -> A | a`, `A -> a`: FIRST(A) = {a} and FIRST(a) = {a} overlap, so `M[S, a]` contains both `S -> A` and `S -> a` - **not LL(1)**.
- `S -> (L) | a`, `L -> SL'`, `L' -> )SL' | epsilon` (GfG): a conflict appears too, so it is not usable as LL(1) even though it looks well-formed.
- Lesson: a left-recursion-free, left-factored grammar can still fail LL(1).

### Advantages of LL(1) parsing
- Decisions with just one look-ahead symbol; no backtracking, so it is fast.
- Early error detection (empty cell = error immediately).
- Simple table-driven implementation; predictable.
- Limitation: cannot handle left-recursive or ambiguous grammars; weaker than LR parsers.

| Step | What you do |
|---|---|
| **1. Clean the grammar** | **remove left recursion** and **left factor** — an LL parser cannot handle either |
| **2. FIRST(X)** | the set of **terminals that can begin** a string derived from X (include **ε** if X can derive ε) |
| **3. FOLLOW(A)** | the set of **terminals that can appear immediately after A**; **`$`** is in FOLLOW(start) |
| **4. Build the table** | for each production **A → α**: put it in **M[A, a]** for every **a ∈ FIRST(α)**; if **ε ∈ FIRST(α)**, also for every **a ∈ FOLLOW(A)** |
| **5. Parse** | use a stack: **expand** with the table entry for (top non-terminal, lookahead), **match** terminals |

**The test that defines LL(1):** the grammar is LL(1) **if and only if no cell of the table
holds more than one production.** A cell with two entries means the parser cannot decide
with one token of lookahead — a **conflict** — and the grammar is not LL(1).

**Two things make a grammar fail immediately**, which is why step 1 exists:

**Left recursion** — `A → Aα \| β` sends a top-down parser into infinite recursion. Remove it:
> **A → βA'** and **A' → αA' \| ε**

**A common prefix** — `A → αβ₁ \| αβ₂` leaves the parser unable to choose after seeing only
α. Left factor it:
> **A → αA'** and **A' → β₁ \| β₂**

**Note also that an ambiguous grammar can never be LL(1)** — ambiguity always produces a
conflict in the table. "Predictive" is the name for this parser because it **predicts which
production to use from the lookahead alone, and never backtracks**.
Fix the grammar first, compute the two sets, then fill the table cell by cell.

### Common exam traps & quick MCQ facts
- LL(1) = Left-to-right, Leftmost derivation, 1 look-ahead; top-down.
- FOLLOW of the start symbol always contains `$`.
- FIRST can contain epsilon; FOLLOW never does.
- Epsilon productions are placed in the **FOLLOW** columns, others in **FIRST** columns.
- Two entries in one cell = not LL(1).
- Left recursion => never LL(1).
- Every LL(1) grammar is unambiguous; the reverse is not always true.
- Predictive parser = non-recursive descent using a stack and table.

### How to answer the previous questions
- This topic has no direct previous-year question yet. Likely patterns:
  - **"Find FIRST and FOLLOW of the grammar"**: apply the rules, show a table.
  - **"Construct the LL(1) table"**: use the 3-step table-building rule.
  - **"Is this grammar LL(1)?"**: check for left recursion/common prefix, then look for multiple entries.
  - **"Parse the string using the table"**: trace like worked example 2.

*Source (GfG): Construction of LL(1) Parsing Table; FIRST and FOLLOW in Compiler Design; Types of Parsers in Compiler Design — https://www.geeksforgeeks.org/compiler-design/construction-of-ll1-parsing-table/ ; https://www.geeksforgeeks.org/compiler-design/why-first-and-follow-in-compiler-design/ ; https://www.geeksforgeeks.org/compiler-design/types-of-parsers-in-compiler-design/ ; the step-by-step parse trace of id+id is the standard textbook trace (not from GfG)*

## LR Parsers: LR(0), SLR, CLR, LALR (0, 0)

**Why it may come in exams:** Bottom-up parsing is already asked. Names like SLR, CLR and LALR come up in MCQs about "which parser is used in YACC?".

### LR parsing - the basic idea
- **L** = scan input **Left to right**. **R** = builds a **Rightmost derivation in reverse**. `LR(k)` = k look-ahead symbols (usually k = 1).
- It is a **bottom-up** parser: it starts from the input tokens (leaves) and builds the tree up to the start symbol.
- Parts: an **input buffer**, a **stack** of states, and a **parsing table** with two sections: **ACTION** (for terminals) and **GOTO** (for non-terminals).
- Actions: **shift** (push next token/state), **reduce** (replace the right side of a rule by its left side), **accept**, **error**.
- **Handle**: the part of the current string that matches a production's right side and is reduced next.
- **LR(0) item**: a production with a dot showing how much has been seen, e.g. `E -> E . + T`. The **augmented grammar** adds `S' -> S` so there is one accept state.

### Four parsers in the family
| Type | Uses | Table size | Power | Note |
|---|---|---|---|---|
| **LR(0)** | LR(0) items, no look-ahead; reduces on every input | Small | Weakest | Many conflicts |
| **SLR(1)** | LR(0) items + **FOLLOW** sets for reduce | Smallest | Limited | Simple; more conflicts |
| **CLR(1)** (Canonical LR) | **LR(1) items** (item + exact look-ahead) | Largest | Most powerful | Mostly theoretical |
| **LALR(1)** | Merge CLR states with the same LR(0) core | Medium | Nearly CLR | **Used in YACC and Bison** |

### How each is built
- **SLR(1)**: build LR(0) item sets (CLOSURE and GOTO) from the augmented grammar; shift when the dot is before a terminal; **reduce `A -> alpha` only for terminals in FOLLOW(A)**; GOTO for non-terminals; other entries are errors. Start state: `CLOSURE([S' -> .S])`.
- **CLR(1)**: build LR(1) item sets; reduce **only on the specific look-ahead symbol**. Start item: `[S' -> .S, $]`.
- **LALR(1)**: build the LR(1) sets, then **merge states with identical LR(0) cores** by combining their look-aheads; then build ACTION/GOTO from merged states. Merging can introduce reduce-reduce conflicts that CLR did not have, but never new shift-reduce conflicts.

### Conflicts
- **Shift-reduce conflict**: parser cannot decide between shifting and reducing.
- **Reduce-reduce conflict**: two different rules could be reduced.
- SLR resolves some LR(0) conflicts using FOLLOW. CLR uses exact look-ahead, so it resolves more.
- Example: `E -> T + E | T`, `T -> id` is **SLR(1) but not LR(0)** (FOLLOW resolves the conflict).
- Example for CLR: `S -> AaAb | BbBa`, `A -> epsilon`, `B -> epsilon` - FOLLOW(A) = FOLLOW(B) = {a, b}, so SLR gets a reduce-reduce conflict, but CLR separates them by exact look-ahead (a vs b).

### Language class hierarchy
`LR(0) < SLR(1) < LALR(1) < CLR(1)` in power (each accepts all grammars of the previous). **Every LL(1) grammar is LR(1)**, but not the reverse.

### Comparison table
| Feature | SLR(1) | CLR(1) | LALR(1) |
|---|---|---|---|
| Table size | Smallest | Largest | Medium (same as SLR) |
| Grammar power | Limited | Most powerful | Nearly CLR |
| Decision basis | FOLLOW sets | Exact look-ahead per item | Merged look-aheads |
| Conflict potential | Higher | Minimal | Moderate |
| Complexity | Easiest | Most complex | Moderate |
| Practical use | Educational | Theoretical | **Industry standard (YACC, Bison)** |

### LR vs LL
| Aspect | LL(1) | LR(1) |
|---|---|---|
| Direction | Top-down | Bottom-up |
| Derivation | Leftmost | Rightmost in reverse |
| Left recursion | Not allowed | Handled directly |
| Needs grammar fix | Yes (left factor, remove left recursion) | Usually no |
| Power | Smaller set of grammars | Larger set |
| Backtracking | None | None |

| Parser | Lookahead used for reductions | States | Power | Note |
|---|---|---|---|---|
| **LR(0)** | **none** | fewest | weakest | reduces whenever it can — conflicts easily |
| **SLR(1)** | **FOLLOW(A)** | **same as LR(0)** | stronger | simplest useful one |
| **LALR(1)** | **merged lookaheads** | **same as LR(0)** | **stronger still** | **what yacc/bison generate** |
| **CLR(1)** | **exact lookahead per item** | **most** (can be several times more) | **strongest** | correct but large tables |

**Power ordering: LR(0) < SLR(1) < LALR(1) < CLR(1)** — every grammar one can parse, the
next can too.

**The practical point is that LALR(1) is the sweet spot**, and that is why real tools use
it: it is built by **merging CLR(1) states that have the same core**, which brings the table
back down to SLR size while keeping nearly all of CLR's power. The price is that merging can
introduce a **reduce-reduce conflict** that CLR(1) would not have had — but **never a new
shift-reduce conflict**, which is the detail examiners ask for.

**All of them are shift-reduce parsers** driven by a stack and two tables (**ACTION** and
**GOTO**), performing four possible moves: **shift** a token, **reduce** by a production,
**accept**, or **error**.

**The two conflict types:**
- **Shift-reduce** — the parser could either shift or reduce; the classic case is the
  **dangling else**, conventionally resolved by **preferring shift**.
- **Reduce-reduce** — two different productions could be reduced; this always indicates a
  genuine problem with the grammar.

**LL vs LR in one line: LL is top-down, builds a leftmost derivation and cannot take left
recursion; LR is bottom-up, builds a rightmost derivation in reverse, and handles strictly
more grammars.**
Moving right: more power, bigger tables. LALR is the usual practical choice.

### Common exam traps & quick MCQ facts
- **YACC / Bison use LALR(1).**
- Most powerful: **CLR(1)**; smallest tables: **SLR(1)** (LALR has the same number of states as SLR).
- SLR uses **FOLLOW**; CLR uses **LR(1) items with look-ahead**.
- LR parsing = **rightmost derivation in reverse**.
- LR parsers can handle **left recursion**; LL cannot.
- Parser actions: shift, reduce, accept, error.
- LALR merging can create **reduce-reduce** conflicts, not shift-reduce.
- Augmented grammar adds `S' -> S`.
- All LR parsers are bottom-up and deterministic.

### How to answer the previous questions
- This topic has no direct previous-year question yet. Likely patterns:
  - **"Which parser does YACC use?"**: LALR(1).
  - **"Difference between SLR, CLR, LALR"**: comparison table.
  - **"What are shift-reduce and reduce-reduce conflicts?"**: define both with a one-line example.
  - **"Why is LR more powerful than LL?"**: handles left recursion, larger grammar class, uses full context.

*Source (GfG): SLR, CLR and LALR Parsers; Types of Parsers in Compiler Design — https://www.geeksforgeeks.org/compiler-design/slr-clr-and-lalr-parsers-set-3/ ; https://www.geeksforgeeks.org/compiler-design/types-of-parsers-in-compiler-design/ ; LR(0) item/handle definitions, the power hierarchy, and the LL-vs-LR table are standard textbook content (not from GfG)*

## Left Recursion Removal & Left Factoring (0, 0)

**Why it may come in exams:** The chapter asks about top-down parsing and unambiguous grammars. A short grammar-transformation question is a very common follow-up.

### Why transform grammars?
- Top-down parsers (recursive descent, LL(1)) read the input left to right and expand the **leftmost** non-terminal. Two grammar shapes break them: **left recursion** (infinite loop) and **common prefixes** (cannot decide which rule; needs backtracking).
- So we rewrite the grammar into an equivalent one (same language) that top-down parsers can handle.

### Left recursion
- A grammar is **left recursive** if some non-terminal can derive itself as the leftmost symbol: `A -> A alpha | beta`.
- Why it is bad: to expand A the parser expands A again, and again... an **infinite loop** during parsing.
- Two kinds:
  - **Direct (immediate)**: `A -> A alpha`.
  - **Indirect**: `A -> B r`, `B -> C d`, `C -> A t` - A reaches itself through other non-terminals.

### Removing direct left recursion
For `A -> A alpha1 | A alpha2 | ... | beta1 | beta2 | ...` (the betas do not start with A), write:
```
A  -> beta1 A' | beta2 A' | ...
A' -> alpha1 A' | alpha2 A' | ... | epsilon
```
**Example 1**: `S -> Sa | Sb | c | d`
- Left-recursive parts: alpha = a, b. Non-recursive parts: beta = c, d.
- Result: `S -> cS' | dS'` and `S' -> aS' | bS' | epsilon`.

**Example 2** (expression grammar, very common): `E -> E + T | T`
- alpha = `+T`, beta = `T`.
- Result: `E -> TE'` and `E' -> +TE' | epsilon`.
- Similarly `T -> T * F | F` becomes `T -> FT'`, `T' -> *FT' | epsilon`.
- Check: the new grammar generates `T`, `T+T`, `T+T+T`... the same strings, now **right** recursive.

### Removing indirect left recursion (algorithm)
1. Order the non-terminals A1, A2, ..., An.
2. For i = 1..n: for each j < i, **substitute** the productions of Aj into any rule `Ai -> Aj gamma`.
3. Then remove the **direct** left recursion of Ai with the rule above.

**Example (GfG)**: `A1 -> A2 A3`, `A2 -> A3 A1 | b`, `A3 -> A1 A1 | a`
- Substitute A1 into A3: `A3 -> A2 A3 A1 | a`.
- Substitute A2: `A3 -> A3 A1 A3 A1 | b A3 A1 | a` (now direct left recursion).
- Remove it: `A3 -> b A3 A1 | a | b A3 A1 A' | a A'` and `A' -> A1 A3 A1 | A1 A3 A1 A'`.
- Final grammar: `A1 -> A2 A3`, `A2 -> A3 A1 | b`, `A3 -> bA3A1 | a | bA3A1A' | aA'`, `A' -> A1A3A1 | A1A3A1A'`.
- (Time complexity of the algorithm is about O(n.s), n = rules, s = longest rule length.)

### Left factoring
- If two or more rules for a non-terminal **share a common prefix**: `A -> alpha beta1 | alpha beta2`, the parser cannot tell which rule to choose by looking at the first symbol. Such grammars are called **non-deterministic**.
- Fix: factor out the **longest common prefix**:
```
A  -> alpha A'
A' -> beta1 | beta2
```
- Now the decision is **postponed** until after alpha has been read; no backtracking needed.

**Example 1**: `S -> iEtS | iEtSeS | a`
- Common prefix `iEtS`. Result: `S -> iEtSS' | a` and `S' -> eS | epsilon`.

**Example 2**: `A -> abC | abD | e`
- Result: `A -> abA' | e`, `A' -> C | D`.

**Example 3**: `Stmt -> if E then Stmt | if E then Stmt else Stmt`
- Result: `Stmt -> if E then Stmt Stmt'`, `Stmt' -> else Stmt | epsilon`.

### Left recursion vs left factoring
| Aspect | Left recursion removal | Left factoring |
|---|---|---|
| Problem | `A -> A alpha` causes infinite loop | Common prefix causes uncertainty/backtracking |
| New rule shape | `A -> beta A'`, `A' -> alpha A' / epsilon` | `A -> alpha A'`, `A' -> beta1 / beta2` |
| Introduces | New non-terminal and epsilon rule | New non-terminal |
| Needed by | LL(1), recursive descent | LL(1), recursive descent |
| Order | Usually do first | Then left factor |

### Why needed / who needs it
- Required for **LL(1) / recursive descent** parsers. They do not work on left-recursive grammars.
- **Bottom-up (LR) parsers** handle left recursion directly - no removal needed (left recursion is even preferred there).
- After both transformations the grammar becomes parseable by a recursive descent parser (this does not guarantee LL(1) by itself).

**Both transformations exist for one reason: to make a grammar usable by a top-down (LL)
parser.** Neither changes the language — only the shape of the rules.

**1. Left recursion** — a rule whose right side **begins with the same non-terminal**.

```
   PROBLEM:  A -> Aα | β
             a top-down parser expands A -> A... -> A... forever,
             consuming no input: INFINITE RECURSION

   FIX:      A  -> βA'
             A' -> αA' | ε          (now right-recursive)

   example:  E -> E + T | T    becomes    E  -> T E'
                                          E' -> + T E' | ε
```

**Indirect left recursion** (A → Bα, B → Aβ) must be made direct first by substitution,
then removed the same way.

**2. Left factoring** — two alternatives **starting with the same symbols**.

```
   PROBLEM:  A -> αβ₁ | β₂... sharing prefix α
             after seeing α the parser cannot tell which rule it is in

   FIX:      A  -> αA'
             A' -> β₁ | β₂          (defer the decision until after α)

   example:  S -> if E then S | if E then S else S
             becomes
             S  -> if E then S S'
             S' -> else S | ε
```

**The common idea behind both fixes is "postpone the decision":** rewrite the grammar so
the parser only has to choose **after** it has seen enough input to choose correctly.
**Bottom-up (LR) parsers need neither transformation** — they handle left recursion
naturally, and in fact **prefer** it, because it keeps the parsing stack shallow.
Two small rewrites make a grammar safe for top-down parsers.

### Common exam traps & quick MCQ facts
- Left recursion = non-terminal appears first on the right side of its own rule.
- After removal, the grammar becomes **right recursive** with an **epsilon** alternative.
- Left factoring removes **non-determinism** and **backtracking**.
- Both transformations keep the **same language**.
- Bottom-up parsers do **not** need left-recursion removal.
- Indirect left recursion: substitute first, then use the direct rule.
- A grammar can be left-recursion free yet still not LL(1).
- `A -> Aa | b` becomes `A -> bA'`, `A' -> aA' | epsilon`.

### How to answer the previous questions
- This topic has no direct previous-year question yet. Likely patterns:
  - **"Remove left recursion from ..."**: split alpha/beta, apply the A / A' rule, show the final grammar (examples 1-2).
  - **"Left factor the grammar"**: find the longest common prefix and apply the rule.
  - **"What is left recursion? Why a problem?"**: definition + infinite loop for top-down parsers.
  - **"Which parsers need these?"**: LL(1) and recursive descent; not LR.

*Source (GfG): Removing Direct and Indirect Left Recursion in a Grammar; Left Factoring search summary — https://www.geeksforgeeks.org/dsa/removing-direct-and-indirect-left-recursion-in-a-grammar/ ; https://www.geeksforgeeks.org/videos/left-factoring-left-recursion-and-non-determinism-in-grammar-compiler-design/ (left factoring from search summary only; the page was not fetched) ; left-factoring examples 1-3 and the E -> E+T example are standard textbook examples (not from GfG)*

## Decidability, Undecidability & the Halting Problem (0, 0)

**Why it may come in exams:** The chapter includes a Turing/PDA-style MCQ. "What is the halting problem?" and "decidable vs undecidable" are short theory questions at the end of any TOC list.

### Key idea (simple first)
- Some questions about programs have a **yes/no** answer. A problem is **decidable** if some algorithm always finishes and gives the correct yes/no. It is **undecidable** if **no algorithm can ever** do this for all inputs - not because we are not clever enough, but because it is **proven impossible**.
- In TOC, "problem" and "language" mean the same thing: the language is the set of all "yes" inputs.

### Three classes
| Class | Meaning | Machine behaviour |
|---|---|---|
| **Decidable** (Recursive, REC) | An algorithm/TM always **halts** with the correct yes/no for every input | TM halts on all inputs |
| **Semi-decidable / partially decidable** (Recursively enumerable, RE but not REC) | TM halts and accepts "yes" inputs; on "no" inputs it may **run forever** | Halts only on yes |
| **Undecidable** | No algorithm can answer correctly for all inputs; may still be semi-decidable (or not even RE) | - |

- A language is **decidable iff it is recursive**.
- Every **recursive** language is also **recursively enumerable**, but **not every RE language is recursive**.
- If a language is not even RE, no Turing machine can recognise it.
- A language is recursive **iff both it and its complement are RE**.

```
   +---------------------------------------------------+
   |  ALL LANGUAGES                                    |
   |   +-------------------------------------------+   |
   |   |  RECURSIVELY ENUMERABLE (RE)              |   |
   |   |  a TM accepts, but may LOOP on non-members|   |
   |   |   +-----------------------------------+   |   |
   |   |   |  RECURSIVE (DECIDABLE)            |   |   |
   |   |   |  a TM ALWAYS halts: yes or no     |   |   |
   |   |   |   +---------------------------+   |   |   |
   |   |   |   | context-sensitive         |   |   |   |
   |   |   |   |   context-free            |   |   |   |
   |   |   |   |     regular               |   |   |   |
   |   |   |   +---------------------------+   |   |   |
   |   |   +-----------------------------------+   |   |
   |   |      ^ the HALTING PROBLEM lives HERE:    |   |
   |   |        RE but NOT recursive               |   |
   |   +-------------------------------------------+   |
   +---------------------------------------------------+
```

| Class | A Turing machine… |
|---|---|
| **Recursive (decidable)** | **always halts**, answering **yes or no** |
| **Recursively enumerable** | **halts and accepts** members, but **may run forever** on non-members |
| **Not RE** | no TM even recognises it |

**Every recursive language is RE; the reverse is false** — and the gap between the two is
exactly where the undecidable problems sit.

**The Halting Problem:** *given a program and an input, decide whether it will halt.*
**Turing proved this undecidable.** The proof is by contradiction: suppose a decider `H`
exists; build `D(p)` which asks `H` whether `p` halts on itself and then **does the
opposite** — looping if `H` says halt, halting if `H` says loop. Now ask what **D(D)** does:
either answer contradicts itself. So **H cannot exist**.

**Other undecidable problems** worth naming: whether two grammars generate the same
language, whether a CFG is ambiguous, whether a TM accepts any string at all (Rice's
theorem generalises this — **every non-trivial semantic property of programs is
undecidable**), and the **Post Correspondence Problem**.

**Keep "undecidable" and "intractable" apart:** undecidable means **no algorithm exists at
all**; **NP-complete** merely means no *efficient* algorithm is known — those problems are
perfectly decidable, just slow.
Regular and context-free languages are inside the decidable class; RE is the bigger circle that includes everything a TM can accept.

### Decidable examples
- **Acceptance** for DFA: given a DFA and a string, does the DFA accept it? (Simulate it - always halts.)
- **Emptiness** for DFA: does it accept at least one string? (Check reachability of a final state.)
- **Equivalence** of two DFAs: do they accept the same language?
- Others (standard): is a string in a CFG's language (CYK algorithm)? Is a CFG's language empty? Is a regular language finite?

### Undecidable examples
- **The Halting Problem**: given a program (Turing machine M) and an input w, decide whether M **halts or runs forever**. As a language: `L = { <M, w> | M halts on w }`. It is **undecidable** (but semi-decidable: just run M and accept if it halts).
- **State-entry problem**: does a TM M reach a particular state Q on input w? Undecidable (by reduction from halting).
- Standard others: whether a TM accepts any string (emptiness for TM), whether two TMs are equivalent, whether a CFG is ambiguous, whether two CFGs are equivalent (not from GfG).

### Why the halting problem is undecidable (proof idea, not from GfG)
1. Suppose a halting checker `H(P, x)` existed that always answers "halts" or "loops".
2. Build a program `D(P)` that runs `H(P, P)`; if H says "halts", D loops forever; if H says "loops", D halts.
3. Run `D(D)`: if D(D) halts then H says halts, so D loops - contradiction. If it loops, H says loops, so D halts - contradiction.
4. So H cannot exist.

### Reduction method
- **Principle**: if an undecidable problem **P1 reduces to P2**, then **P2 is also undecidable** (else P1 would be decidable too, a contradiction).
- **Worked example (GfG) - state entry**: a TM halts when a transition is undefined. Modify M by replacing every undefined transition with a move into state Q. Then M reaches Q iff it would have halted. If state entry were decidable, so would halting be - contradiction. So it is **undecidable**.
- **Worked example (GfG) - intersection of two regular languages**: given regular L1 and L2 and a string w, is w in both? Simulate both DFAs on w (always halts) and AND the answers. The system always terminates, so the problem is **decidable**.

### Comparison table
| Property | Decidable | Semi-decidable | Undecidable |
|---|---|---|---|
| Halts on yes | Yes | Yes | May not |
| Halts on no | Yes | Not always | Not always |
| TM type | Always-halting TM (decider) | Plain TM | None / only semi |
| Example | DFA acceptance | Halting problem (its yes-set) | Halting problem |
| Language class | Recursive | RE not recursive | Not recursive |

### Common exam traps & quick MCQ facts
- Halting problem: **undecidable** but **semi-decidable (RE)**.
- Recursive languages are closed under **complement**; RE languages are **not**.
- DFA acceptance, emptiness, equivalence: **decidable**.
- Decidable = recursive; partially decidable = RE but not recursive.
- Every regular, context-free and context-sensitive language is decidable.
- Reduction direction: reduce a **known undecidable** problem **to** the new one.
- "Does TM M halt on input w?" is undecidable; "Does DFA D accept w?" is decidable.
- Rice's theorem (non-trivial properties of TM languages are undecidable) - not from GfG.

### How to answer the previous questions
- This topic has no direct previous-year question yet. Likely patterns:
  - **"What is the halting problem?"**: definition, language form, undecidable, proof sketch.
  - **"Decidable vs undecidable"**: three-class table and examples.
  - **"Is X decidable?"**: if a simulation always halts (DFA-based) it is decidable; if it reduces from halting it is undecidable.
  - **"Recursive vs recursively enumerable"**: halts always vs may loop; REC is a subset of RE.

*Source (GfG): Decidability and Undecidability in TOC — https://www.geeksforgeeks.org/theory-of-computation/decidability-and-undecidability-in-toc/ ; the halting-problem proof sketch, extra decidable/undecidable examples, complement-closure facts and Rice's theorem are standard TOC textbook content (not from GfG)*
