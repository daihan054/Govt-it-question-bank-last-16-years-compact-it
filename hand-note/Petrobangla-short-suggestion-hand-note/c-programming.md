# C Programming (Output Finding & Core Concepts) — Short Suggestion Hand-Note

> **Petrobangla Short Suggestion & AD (ICT) Course Fast Revision Note**

### Course Outline Coverage:
- **Lec-01:** Increment & Decrement Operator, Pointer
- **Lec-02:** Recursion, Dynamic Memory Allocation

---

## Table of Contents

- [Operators, Data Types, Precedence & Type Conversion (Increment/Decrement) (Source: `c-programming.md`)](#operators-data-types-precedence-type-conversion-incrementdecrement)
- [Output Tracing & Control Flow (Source: `c-programming.md`)](#output-tracing-control-flow)
- [Pointers, Pointer Arithmetic & Dynamic Memory Allocation (Source: `c-programming.md`)](#pointers-pointer-arithmetic-dynamic-memory-allocation)
- [Recursion (Base Case, Recursive Case, Tower of Hanoi) (Source: `c-programming.md`)](#recursion-base-case-recursive-case-tower-of-hanoi)

---

## Operators, Data Types, Precedence & Type Conversion (Increment/Decrement)

### What kind of language is C?
- C is a **general-purpose, procedural (structured), compiled** language, made by **Dennis Ritchie** at Bell Labs (1972) to write the UNIX operating system.
- It is often called a **middle-level language**: it has high-level features (functions, loops) and low-level features (pointers, bitwise operators, direct memory access).
- C is **case-sensitive**: `sum`, `Sum` and `SUM` are three different names.

### Identifiers, keywords and variables
- An **identifier** is a name you give to a variable, function, array, struct, etc.
- Rules (GfG):
  1. Only letters (A–Z, a–z), digits (0–9) and underscore `_` are allowed.
  2. The **first character** must be a letter or `_` (never a digit).
  3. No spaces and no special symbols (`$`, `#`, `-`, `@`, `.`).
  4. A **keyword** cannot be used as an identifier.
  5. Identifiers are case-sensitive.

| Name | Valid? | Why |
|---|---|---|
| `total_sum` | Yes | letters + underscore |
| `_count` | Yes | may start with `_` |
| `num1` | Yes | digit not first |
| `1num` | **No** | starts with a digit |
| `my-var` | **No** | `-` not allowed |
| `my var` | **No** | space |
| `int` / `float` | **No** | keyword |
| `$amount` | **No** (standard C) | `$` not allowed (not from GfG: some compilers accept it as an extension) |

- **Keywords** are reserved words with fixed meaning. ANSI C (C89) has **32 keywords**: `auto break case char const continue default do double else enum extern float for goto if int long register return short signed sizeof static struct switch typedef union unsigned void volatile while` (not from GfG: list).
- **Not keywords** (common MCQ distractors): `main`, `printf`, `scanf`, `include`, `define`, `NULL`, `string`, `boolean`, `then`, `function`, `cin`, `cout`. (`#include` and `#define` are preprocessor directives, `printf` is a library function.)
- **Hungarian notation**: a naming style where a prefix shows the **data type** of a variable, e.g. `iCount` (int), `szName` (zero-terminated string), `bFlag` (boolean). It is used to **indicate the type of a variable in its name** (not from GfG).

### Data types in C
- A **data type** tells the compiler how much memory a variable needs and what values it can hold.
- **Primitive types**: `int` (4 bytes, whole numbers), `char` (1 byte, one character), `float` (4 bytes, decimals), `double` (8 bytes, high-precision decimals), `void` (no value).
- **Derived types**: arrays, pointers, functions — built from the primitive types.
- **User-defined types**: `struct`, `union`, `enum` (also `typedef` names).
- `sizeof()` returns the size of a type or variable in bytes, e.g. `sizeof(int)` is usually 4.

![Data types in C grouped into three columns: basic types int, float, double, char, bool and void; derived types array, pointer and function; and user-defined types union, structure and enum](../images/c-data-types-gfg.webp)

*Three families, and the exam asks which type belongs where. **Basic (primitive)**: `int`, `float`, `double`, `char`, `bool`, `void`. **Derived** — built *from* other types: **array, pointer, function**. **User-defined** — you declare the shape yourself: **struct, union, enum** (and `typedef`, which renames rather than creates). Typical sizes on a 64-bit compiler: **char 1 byte, int 4, float 4, double 8, long 8** — and `sizeof` is the only reliable way to know, since the standard fixes only the **minimum** sizes. Remember that **`char` is an integer type in C** (it holds a small number that happens to be interpreted as a character), that **`void` means "no type"** and exists for functions returning nothing and for the generic `void*` pointer, and the **modifiers** `signed`, `unsigned`, `short` and `long` change range but not kind — an `unsigned int` cannot be negative, which is why a loop counting down with `unsigned` never terminates. (Diagram: GeeksforGeeks, "Data Types in C".)*
Every C variable belongs to one of these three families.

**Size, range and format specifier (typical 32/64-bit compiler, GfG table):**
| Type | Size | Range | Format |
|---|---|---|---|
| `char` | 1 byte | −128 to 127 | `%c` |
| `unsigned char` | 1 byte | 0 to 255 | `%c` |
| `short` | 2 bytes | −32,768 to 32,767 | `%hd` |
| `int` | 4 bytes | −2,147,483,648 to 2,147,483,647 | `%d` / `%i` |
| `unsigned int` | 4 bytes | 0 to 4,294,967,295 | `%u` |
| `long long` | 8 bytes | about ±9.2 × 10¹⁸ | `%lld` |
| `float` | 4 bytes | 3.4e−38 to 3.4e+38 (≈ 6–7 digits precision) | `%f` |
| `double` | 8 bytes | 1.7e−308 to 1.7e+308 (≈ 15 digits) | `%lf` (scanf) / `%f` or `%lf` (printf) |
| `long double` | 10–16 bytes | larger | `%Lf` |
| `void` | — | no value | — |

**Range formula** for an n-bit signed integer (two's complement):
- Minimum = −2ⁿ⁻¹, Maximum = 2ⁿ⁻¹ − 1. Unsigned: 0 to 2ⁿ − 1.
- Worked example 1 (32-bit signed int): min = −2³¹ = **−2,147,483,648**, max = 2³¹ − 1 = **2,147,483,647**.
- Worked example 2 (16-bit int, old Turbo C): min = −2¹⁵ = −32,768, max = 2¹⁵ − 1 = **32,767**. So the value **32678 cannot be stored** in a 16-bit `int` (it is larger than 32767; it would overflow to a negative number). On a modern 32-bit `int` it **can** be stored. Safe choice: `long` or `unsigned int`.
- Worked example 3 (8-bit char): −2⁷ = −128 to 2⁷ − 1 = 127; unsigned char 0 to 255.
- **Modifiers** `short`, `long`, `signed`, `unsigned` change the size/range of the basic types.

### NULL vs void
| Point | `NULL` | `void` |
|---|---|---|
| What it is | A **macro / value**: a null pointer constant (usually `((void*)0)`) | A **data type** meaning "no type / no value" |
| Used for | Saying "this pointer points nowhere" | Function returning nothing (`void f()`), no parameters (`int f(void)`), generic pointer (`void *p`) |
| Example | `int *p = NULL;` | `void display(void);` |
| Has a value? | Yes (0 address) | No |

### Six operator groups
| Group | Examples | Job |
|---|---|---|
| Arithmetic | `+ - * / % ++ --` | Maths on numbers |
| Relational | `< > <= >= == !=` | Compare two values, gives 0/1 |
| Logical | `&& \|\| !` | Combine true/false conditions |
| Bitwise | `& \| ^ ~ << >>` | Work on individual bits |
| Assignment | `= += -= *= /= %=` | Store a value into a variable |
| Special | `sizeof`, `,` (comma), `?:` (ternary), `.`/`->`, cast `(type)`, `&`/`*` | Misc jobs |
- **Ternary operator**: `condition ? value_if_true : value_if_false` — a short one-line if-else. It is the operator that can **replace `if`** in C.
- **Comma operator**: evaluates left side, throws it away, returns the right side's value.

**GfG worked results with a = 25, b = 5:**
| Expression | Result | Why |
|---|---|---|
| `a / b`, `a % b` | 5, 0 | integer division, remainder |
| `a > b`, `a == b` | 1, 0 | relational gives 1/0 |
| `a && b`, `!a` | 1, 0 | non-zero is true |
| `a & b` | 1 | 11001 & 00101 = 00001 |
| `a \| b` | 29 | 11001 \| 00101 = 11101 |
| `a ^ b` | 28 | 11001 ^ 00101 = 11100 |
| `~a` | −26 | ~x = −(x+1) |
| `a << b` | 800 | 25 × 2⁵ |
| `a >> b` | 0 | 25 / 32 = 0 |
| `(10 < 5) ? 10 : 20` | 20 | condition false |

**Logical vs bitwise (often confused):**
| Point | Logical `&&` `\|\|` `!` | Bitwise `&` `\|` `~` |
|---|---|---|
| Works on | Whole value as true/false | Each bit |
| Result | 0 or 1 | Any integer |
| Short-circuit | Yes | No |
| `5 && 2` vs `5 & 2` | 1 | 0 (101 & 010) |

- **Set / reset a bit**: set bit k → `x | (1 << k)` (OR); reset (clear) bit k → `x & ~(1 << k)` (AND); toggle → `x ^ (1 << k)` (XOR).
- **Ways to increase c by 1**: `c++`, `++c`, `c += 1`, `c = c + 1`. These do **not** change c: `c + 1;` (value thrown away), `c == c + 1`.
- `if (x == 0) x = 1; else x = 0;` (x is 0 or 1) is equivalent to `x = 1 - x;` or `x = !x;` or `x = (x == 0) ? 1 : 0;`.

### Operator precedence and associativity
- **Precedence** decides which operator runs first when many appear together. **Associativity** decides the order when two operators have the **same** precedence (left-to-right or right-to-left).
- Example: `10 + 20 * 30` = `10 + 600` = `610`, because `*` has higher precedence than `+`.
- Example: `100 / 5 % 2` = `(100/5) % 2` = `20 % 2` = `0`, because `/` and `%` have equal precedence and go left-to-right.
- Rough order (high → low): `() [] . ->` → unary `++ -- ! ~ (type) * & sizeof` → `* / %` → `+ -` → `<< >>` → `< <= > >=` → `== !=` → `&` → `^` → `|` → `&&` → `||` → `?:` → `= += -= ...` → `,`.
- C has **no chained comparison**: `c > b > a` does **not** mean `(c>b) && (b>a)` like in Python; it evaluates `(c>b)` first (giving 0 or 1) and then compares that 0/1 with `a`.
- **Hierarchy of arithmetic operations** (MCQ answer): `/ * %` first (same level, left to right), then `+ -`, then `=`. So the "correct hierarchy" option is **`/ * % + - =`** (brackets `()` are evaluated before all).

**Worked example — full evaluation order:**
```c
int a = 2, b = 3, c = 4, r;
r = a + b * c - 10 / 5 % 3;
/* step 1: b*c = 12        (* / % left to right)
   step 2: 10/5 = 2
   step 3: 2 % 3 = 2
   step 4: a + 12 = 14     (+ - left to right)
   step 5: 14 - 2 = 12
   step 6: r = 12          (assignment last)  */
```

### Type conversion (implicit vs explicit)
| Type | Who does it | When | Risk |
|---|---|---|---|
| **Implicit** (automatic) | Compiler | Mixed-type expressions, assignments | Silent data loss possible (e.g. float→int drops the decimal part) |
| **Explicit** (casting) | Programmer, `(type)value` | Whenever the programmer forces a conversion | Same risk, but intentional |
- Implicit conversion usually **promotes** a smaller type to a larger one (`int` + `float` → both become `float`) to avoid losing data during the calculation.
- Explicit example: `float n = 7.9; int m = (int)n;` gives `m = 7` (truncated, not rounded).
- Classic exam trap: `float p=10.5; int a = 5*p+5.0;` — the whole right side is computed as `float` (`57.5`), and **only the final assignment to the int `a` truncates it to `57`**.
- A floating constant like `1.414` is a **double** by default. Best way to make it a float: write the suffix **`1.414f`** (or `(float)1.414`).
- Rounding 9.87 **up to 10** → `ceil(9.87)` (from `<math.h>`); `floor(9.87)` = 9; `round(9.87)` = 10; `(int)9.87` = 9.

### sizeof operator details
- `sizeof` is an **operator** (not a function) and is evaluated at **compile time**.
- `sizeof c + 1` → `(sizeof c) + 1`, because `sizeof` binds tighter than `+`. If `c` is a `char`, this is 1 + 1 = **2**.
- `sizeof(c + 1)` → size of the **type of the expression** `c + 1`. `char + int` promotes to `int`, so it is **4**.
- `sizeof(i++)` does **not** run `i++`; `i` stays the same.

### Escape sequences
- Backslash sequences inside string/char literals represent characters that cannot be typed directly: `\n` newline, `\t` tab, `\\` backslash, `\0` null character, `\xhh` a character by its hex code.
- `\n` and `\0` are the most used in exam code.

| Escape | Meaning |
|---|---|
| `\n` | New line |
| `\t` | Horizontal tab |
| `\b` | **Backspace** (moves cursor one place back) |
| `\r` | Carriage return (cursor to line start) |
| `\a` | Alert / bell |
| `\'` `\"` `\\` | Single quote, double quote, backslash |
| `\0` | Null character (end of string) |

### ++i vs i++ (written favourite)
| Point | `++i` (pre-increment) | `i++` (post-increment) |
|---|---|---|
| When value changes | Before use | After use |
| Value of expression | New value | Old value |
| Example (i = 5) | `x = ++i;` → x = 6, i = 6 | `x = i++;` → x = 5, i = 6 |
| Alone as a statement | Same effect as `i++` | Same effect as `++i` |

### Types of programming errors (coding mistakes)
- **Syntax / compile-time error**: breaks the language grammar (missing `;`). "Violation of programming rule" = syntax error.
- **Run-time error**: happens while executing (divide by zero, invalid memory).
- **Logical error**: program runs but gives wrong result (`if (x = 100)` instead of `if (x == 100)` — it assigns 100, so the condition is **always true**).
- **Linker error**: function body not found (`Main` vs `main`).
- **Semantic error**: meaningless statement (`a + b = c;`).
- **Debugging** = finding and removing these errors.

### Correct declarations (MCQ "which declaration is correct?")
- `int x = 10;` ✔, `int a, b = 5;` ✔, `float f = 3.5f;` ✔, `char c = 'A';` ✔, `char s[] = "hi";` ✔.
- `int 2x;` ✘ (starts with digit), `int x y;` ✘ (missing comma), `char c = "A";` ✘ (string into char), `int float;` ✘ (keyword).

### Common exam gotchas (evaluation order & undefined behaviour)
- `i++` (postfix) returns the **old** value, then increments; `++i` (prefix) increments **first**, then returns the new value.
- Modifying the same variable **more than once** between sequence points (e.g. `j = i++ + ++i;`) is **undefined behaviour** in C — the "correct" exam answer is "undefined", not a specific number.
- The order in which `printf`'s arguments are evaluated is **also unspecified** by the C standard.
- `sizeof(i++)` does **not** actually evaluate `i++` — `sizeof` only looks at the type, so `i` stays unchanged.

### Common exam traps & quick MCQ facts
- 32-bit signed int: min **−2,147,483,648** (−2³¹), max **2,147,483,647** (2³¹ − 1).
- Format specifier for double: **`%lf`**; long double `%Lf`; unsigned `%u`; hex `%x`; octal `%o`.
- `\b` = backspace; `\a` = bell; `\0` = null.
- Logical operators: `&&`, `||`, `!` only. `&`, `|`, `^` are **bitwise**, not logical.
- Operator that can replace `if`: the **ternary `?:`**.
- Not a derived type: `int`, `char`, `float`, `struct`/`union`/`enum` (those are primitive or user-defined). Derived = array, pointer, function.
- "Not a kind of data type" options: things like `class`/`string`/`boolean` in plain C.
- Invalid variable name: starts with digit, has space/`-`/special symbol, or is a keyword.
- `printf`, `main`, `scanf` are **not keywords**.
- `1.414` is a double; `1.414f` is a float.
- Set a bit: `|`; reset a bit: `&` (with `~` mask).
- `if (x = 100)` → assignment, always true (logical error); correct is `==`.
- `sizeof` is an operator evaluated at compile time.
- Integer division: `7/2 = 3`; `7.0/2 = 3.5`; `7 % 3 = 1`.

### How to answer the previous questions
- **Output / find the correct output / given output (MCQ and written)** — apply precedence, integer division, implicit conversion and ++/-- rules; trace step by step (see Output Tracing topic for the method).
- **"Assume int is 4 bytes, predict the output"** — `sizeof(int)` = 4; arrays: count × 4; pointer arithmetic moves by 4.
- **Errors: during execution / violation of programming rule / types of errors / coding mistakes with examples** — run-time, syntax; list syntax, run-time, logical, linker, semantic with one example each.
- **Hierarchy / precedence of arithmetic operators / correct order of evaluation** — `() → * / % → + - → =`; same level goes left to right.
- **Min/max of 32-bit signed int** — −2³¹ and 2³¹ − 1.
- **Invalid variable name / not a valid identifier / correct declaration** — apply the 5 identifier rules.
- **What type of language is C?** — procedural, structured, middle-level, compiled.
- **Which is not a keyword / which keyword is used in C** — check the 32-keyword list.
- **What can replace "if"?** — the conditional (ternary) operator `?:`.
- **Convert 1.414 to float** — `1.414f`. **Format for double** — `%lf`. **9.87 to 10** — `ceil()`.
- **Hungarian notation** — prefix in a variable name that shows its data type.
- **Not a derived data type / not a kind of data type** — derived are array, pointer, function; `int` is primitive.
- **if(x==0) x=1; else x=0; equivalent** — `x = 1 - x;` (or `x = !x;`).
- **Set and reset a bit** — `|` and `&`.
- **Logical operator / not a logical operator** — `&&`, `||`, `!` are logical; `&`, `|`, `^`, `~` are not.
- **Will not increase c by 1** — `c + 1;` (result not stored) or `c = c` style options.
- **Escape sequence \b** — backspace.
- **Error in `if (x=100) cout<<...`** — `=` assigns, so it is always true; use `==`.
- **sizeof c+1 vs sizeof(c+1)** — 2 vs 4 for a char c (see sizeof section).
- **Null vs void** — use the NULL vs void table.
- **Can int store 32678?** — not in a 16-bit int (max 32767); yes in a 32-bit int.
- **++i vs i++ / increment-decrement process** — use the table with x = ++i / x = i++ example.
- **Default data types / data types with examples** — list int, char, float, double, void with size, range, format and a one-line declaration each, plus derived and user-defined groups.
- **Nested if** — an if inside another if; `else` matches the nearest unmatched if.
- **Output in C and Java** — same precedence rules; Java int is always 32-bit and `char` is 2 bytes.

*Source (GfG): Operators in C, Operator precedence and associativity in C, Data types in C, Type conversion in C, Identifiers in C, Errors in C/C++ — https://www.geeksforgeeks.org/c/operators-in-c/ , https://www.geeksforgeeks.org/c/operator-precedence-and-associativity-in-c/ , https://www.geeksforgeeks.org/c/data-types-in-c/ , https://www.geeksforgeeks.org/c/type-conversion-c/ , https://www.geeksforgeeks.org/c/c-identifiers/ , https://www.geeksforgeeks.org/c/errors-in-cc/. Escape-sequence details are lightly documented on GfG; the exam-trap bullet points, keyword list, Hungarian notation and ceil/floor notes are (not from GfG).*

**Previous MCQ questions:**
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
- **What will be the output of this C program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 19 (ET: BIBM)]*
- **Given Output:** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
- **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*
- **Assume that the size of an integer is 4 bytes, predict the output of following program.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*
- **Which is the correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*
- **Find the correct output:** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*
- **What is the output for the following C code segment?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*
- **Find the output:** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 163 (ET: N/A)]*
- **What will be the output of following code?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*
- **What will be the output of the given line?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
- **Which type of following errors is generated when the program is being execute?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*
- **Which is the correct output?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*
- **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
- **If any error occurs due to violation of programming rule is ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*
- **Find output in C- Program:** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
- **What will be output if you compile & and execute following C code?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*
- **Which of the following correctly shows the hierarchy of algorithm operation in C?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*
- **What is the minimum value that can be stored accurately in a 32-bit signed integer of C programming language?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 179 (ET: N/A)]*
- **What is the maximum value that can be stored in a 32-bit signed integer of C language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*
- **C programming এ নিচের কোনটি Invalid variable name?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*
- **C কী ধরনের programming language?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*
- **নিচের কোনটি C ভাষার Keyword নয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*
- **C programming language এ নিচের কোনটিকে "if" দিয়ে Replace করা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
- **Suppose a C program has floating constant 1.414, what's the best way to convert it as a float data type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)]*
- **Which format specifier is used for typing double data?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*
- **Which one of the following is not a valid identifier?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*
- **Which of the following correctly shows the hierarchy of algorithm operation in C?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*
- **The value 9.87 to 10 when use?** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)]*
- **Hungarian notation is used to ________.** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*
- **Which of the following is not derived data type in C?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*
- **Let x be an integer which can take a value of 0 or 1. The statement if (x==0) x=1; else x=0; is equivalent to which of the following?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)]*
- **For a given integer, which of the following operators can be used to set and reset a particular bit respectively?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)]*
- **Which of the declaration is correct?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*
- **What is the precedence of arithmetic operators (from highest to lowest)?** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)]*
- **Which is logical operator?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*
- **Which of the following will not increase the value of variable c by 1?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*
- **The escape sequence “\b” in C programming is -----** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*
- **What is not the kind of data type?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*
- **Which keyword is used in C language?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*
- **Find out the error in following block of code: if (x=100) cout<<"x is 100";** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*
- **Which of the following is not a logical operator?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*

**Previous Written questions:**
- **C output problem.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **What will be the output of following program?**
- **Find the output of the following program:** *[BREB Assistant Programmer (AP) 21.02.2025 compact it 1334 (ET: N/A)]*
- **Output problem:** *[BREB Assistant Programmer 18.02.2023 compact it 470 (ET: N/A)]*
- **Output problem:** *[BREB Assistant Programmer 18.02.2023 (ET: N/A)]*
- **C programming output problem.** *[Teletalk Assistant Manager (IT) 2023 compact it 468 (ET: N/A)]*
- **Find the output of the following program:** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*
- **Find the output of the following program:** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*
- **What is the output of the following code?** *[NWPGCL Junior Assistant Manager (IT) 2022 compact it 731 (ET: N/A)]*
- **Write down the output from following statement:** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 758 (ET: N/A)]*
- **After compilation and execution, what will be output in the following code:** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 972 (ET: BUET)]*
- **What will be the output in C and java code? (i) C program:** *[Combined 4 Banks Assistant Programmer 2020 compact it 1003 (ET: DU)]*
- **Find the Output:** *[Sundharban Gas Assistant Programmer 2020 compact it 1047 (ET: N/A)]*
- **Find the error of given code** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1055 (ET: AUST)]*
- **Find the output of the code:** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1120 (ET: BUET)]*
- **What is the output of the following program?** *[NPCBL Junior Technical Engineer 2019 compact it 1148 (ET: BUET)]*
- **What will be the output of following program?** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1190 (ET: N/A)]*
- **Find output:** *[NWPGCL Assistant Engineer (CSE) 2018 compact it 1213 (ET: N/A)]*
- **Find the mistake in the following program and write it correct form.** *[Investment Corporation Bangladesh Assistant Programmer 2017 compact it 1216 (ET: N/A)]*
- **Write output:** *[BCC Assistant Programmer 2017 compact it 1257 (ET: N/A)]*
- **Write output:** *[DESCO Assistant Engineer (CSE) 2016 compact it 1268 (ET: N/A)]*
- **(b) What is the difference between sizeof c+1 and sizeof (c+1)?** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 483 (ET: N/A)]*
- **What is the difference between Null and Void?** *[BCC Assistant Programmer 11.11.2023 compact it 546 (ET: N/A)]*
- **(খ) আমি কী ৩২৬৭৮ মান সংরক্ষণ করতে ‘int’ ডাটা টাইপ ব্যবহার করতে পারি? না পারলে কেন?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 617 (ET: N/A)]*
- **(গ) ‘++i’ এবং ‘i++’ অভিব্যক্তি দুটির মধ্যে পার্থক্য কী? উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 617 (ET: N/A)]*
- **Write down the types of errors which can occur the execution of a program.** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*
- **Write some default data type in C.** *[BCC CA Monitoring System Project 2021 compact it 830 (ET: N/A)]*
- **Short question: (i) Difference between ++i and i++ (ii) Difference between Overloading and Overriding (iii) Polymorphism in Java (iv) String variable (v) Control structure in C programming (vi) Stack (vii) Debugging (viii) Increment and Decrement process in C programming (ix) Object in C++ (x) Data encapsulation** *[National University Assistant Programmer 2020 compact it 978-980 (ET: DU)]*
- **Coding এর সময় সংঘটিত ভুলসমূহ উদাহরণসহ ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1080 (ET: N/A)]*
- **উদাহরণসহ i++ and ++i এর মধ্যে পার্থক্য লিখুন। Nested if কী?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1082 (ET: N/A)]*
- **Which of the following is the correct order of evaluation?** *[BREB Assistant Hardware & Network Engineer 2019 compact it 1124 (ET: BREB)]*
- **Using examples explain data types used in C language.** *[Multiple Ministry Assistant Programmer 2017 compact it 1231 (ET: N/A)]*

---

## Output Tracing & Control Flow

### What "output tracing" means
- These questions do not test one concept — they give a short C program and ask **"what does this print?"**. To answer, you read the code exactly like the compiler does: line by line, applying C's exact rules for precedence, evaluation order, and type conversion.
- Most mistakes come from **assuming** how C behaves instead of **checking the rule**. The sub-sections below cover the rules that trip students up most often in this exam bank.
- Analogy: you are a "human CPU". You keep a small notebook (a **trace table**) with one column per variable and update it after every statement.

| # | Step | What to watch for |
|---|---|---|
| 1 | **Read line by line** and keep a **variable table** on paper | never trace in your head — write every variable's current value down |
| 2 | **Substitute the current value** of every variable into the expression | the value *at that moment*, not its final value |
| 3 | Apply **precedence and associativity** | `*` `/` `%` before `+` `-`; **assignment is right-associative**; `++`/`--` bind tighter than arithmetic |
| 4 | Apply **type conversion** | mixing `int` with `float` promotes to `float`; **`5/2` is `2` but `5.0/2` is `2.5`**; `char` is promoted to `int` |
| 5 | **Update variables in the order the operators actually run** | **`i++` uses the old value then increments; `++i` increments first** |
| 6 | Write down **exactly what `printf` prints** | the format specifier decides: `%d` on a float, or a missing argument, prints garbage |

**The traps that account for most output-tracing marks.** `i++` vs `++i` — `x = i++` gives x
the **old** i. **Integer division truncates**, so `7/2` is `3`, never `3.5`. **`%` works only
on integers.** A **`char` promoted to `int`** prints its ASCII code with `%d` (`'A'` → 65).
A **missing `break` in a `switch` falls through** into the next case and keeps executing.
`=` (assign) is not `==` (compare), and `if (x = 5)` is always true. **`&&` and `||`
short-circuit**, so the right-hand side may never run — `if (p != NULL && p->x)` is safe for
exactly that reason. And in a `for` loop, **`continue` still runs the update expression**
while in a `while` loop it does not, which is how accidental infinite loops are written.

### Step-by-step method for any "find the output" question
1. **Check for errors first.** Missing `;`, undeclared variable, `case` with a variable, `float` in switch, `const` changed → the answer is "compile error", not an output.
2. **Write a trace table**: one column per variable, one row per step / loop round.
3. **Expand each expression** with precedence, then evaluate left to right where the rule says so.
4. **Watch the format specifier**: `%d` prints int, `%c` prints a character, `%f` prints 6 decimals (`2.500000`), `%x` prints hex, `%o` octal, `%u` unsigned.
5. **Write the exact printed text**, including spaces and `\n`. If the code has a `printf` with no `\n`, numbers join together (`123`).
6. In a written exam, **show each step** (the examiner asks "show each steps").

**Worked trace example (digit loop, input 1221):**
```c
int n = 1221, r = 0, t = n;
while (n > 0) {
    r = r * 10 + n % 10;
    n = n / 10;
}
if (r == t) printf("Palindrome"); else printf("Not palindrome");
```
| Round | n % 10 | r | n after `/10` |
|---|---|---|---|
| 1 | 1 | 1 | 122 |
| 2 | 2 | 12 | 12 |
| 3 | 2 | 122 | 1 |
| 4 | 1 | 1221 | 0 (stop) |

Output: `Palindrome`. For input 3456 → r = 6543 ≠ 3456 → `Not palindrome`.

### Operator precedence and associativity
- **Precedence** decides which operator runs first when different operators are mixed in one expression. **Associativity** decides the direction (left-to-right or right-to-left) when two operators in the expression have the *same* precedence.
- From highest to lowest precedence: `() [] . ->` and postfix `++ --` → unary `++ -- + - ! ~ (type) * & sizeof` → `* / %` → `+ -` → `<< >>` → `< <= > >=` → `== !=` → `&` → `^` → `|` → `&&` → `||` → `?:` → assignment (`= += -=` ...) → `,` (comma, lowest of all).
- Multiplicative and additive groups, and most comparison/logical groups, run **left-to-right**. Unary operators, the ternary `?:`, and assignment run **right-to-left**.

```c
printf("%d", 10 + 20 * 30);     // 610, NOT 900 — * runs before +
printf("%d", 100 / 5 % 2);      // 0   — / and % share precedence, left to right: (100/5)%2 = 20%2 = 0
int exp = 100 + 200/10 - 3*10;  // 90  — (200/10)=20 and (3*10)=30 happen first, then 100+20-30
```

- **C never chains comparisons** the way some other languages do. `c > b > a` is read as `(c > b) > a`, not "is b between a and c".
  ```c
  int a = 10, b = 20, c = 30;
  if (c > b > a)  // ((30 > 20) > 10) = (1 > 10) = 0 (false) — surprising!
  ```
- The **comma operator** has the lowest precedence of all and evaluates left to right, but the value of the *whole* expression is only the last part:
  ```c
  int a;
  a = 1, 2, 3;   // a = 1  (the assignment binds tighter than the comma here)
  a = (1, 2, 3); // a = 3  (brackets force the comma first; last value wins)
  ```
- Associativity only fixes the *order operators combine*, **not** the order function calls or operands are evaluated. `f1() + f2()` does not guarantee `f1()` runs before `f2()` — that order is compiler-dependent and is a classic trick question.

### Sequence points and undefined behaviour
- A **sequence point** is a point where all side effects of earlier code are finished and no side effect of later code has started.
- Sequence points exist: at the end of a full expression (`;`), after the first operand of `&&`, `||`, `?:` and the comma operator, at `return`, and in the controlling expression of `if`, `switch`, `while`, `do-while` and each part of `for`.
- Changing the same variable twice between two sequence points is **undefined behaviour (UB)**. Example from GfG: `int i = 8; int p = i++ * i++;` may give 64, 72 or something else.
- `f1() + f2()` where both print → output may be "GeeksforGeeks" or "forGeeksGeeks". But `f1() && f2()`, `(f1(), f2())` and `f1() ? f2() : 3` **guarantee** f1 runs first.
- In an MCQ, if one option says "compiler dependent / undefined", it is usually the correct one for `i++ + ++i` style code.

### Short-circuit evaluation (very common trap)
- `&&` stops as soon as the left side is **false** (0); `||` stops as soon as the left side is **true** (non-zero).
```c
int i = 0, j = 5;
if (i && j++) { }       /* i is 0, so j++ never runs   */
printf("%d", j);        /* prints 5                    */
int k = (j > 1) || (i++);
printf("%d %d", k, i);  /* prints 1 0 — i++ skipped    */
```

### Pre-increment vs post-increment (and decrement)
- `++x` (**pre/prefix**) increments **first**, then the new value is used in the expression.
- `x++` (**post/postfix**) uses the **current** value in the expression first, then increments **afterward**.
- The same rule mirrors for `--x` and `x--`.

| Form | What happens | Example (`x = 5`) |
|---|---|---|
| `++x` (pre-increment) | `x = x + 1;` then use `x` | `printf("%d", ++x);` → prints `6` |
| `x++` (post-increment) | use `x`, then `x = x + 1;` | `printf("%d", x++);` → prints `5` (x becomes 6 after) |
| `--x` (pre-decrement) | `x = x - 1;` then use `x` | `printf("%d", --x);` → prints `4` |
| `x--` (post-decrement) | use `x`, then `x = x - 1;` | `printf("%d", x--);` → prints `5` (x becomes 4 after) |

- Postfix `++`/`--` (as a postfix operator) sits at a **higher** precedence level than prefix `++`/`--` (which is grouped with the other unary operators), and the two directions of associativity differ — this is why mixing them in one expression (`i++ + ++i`) is undefined behaviour and should never appear as "correct" output in a real compiler, even though some textbooks still ask it.
- Safe worked example (each statement has only one change):
```c
int a = 5, b;
b = a++;      /* b = 5, a = 6 */
b = ++a;      /* a = 7, b = 7 */
b = a-- + 2;  /* b = 9, a = 6 */
printf("%d %d", a, b);   /* 6 9 */
```

### Implicit type conversion (type promotion)
- When an expression mixes different data types, the compiler **automatically converts** the lower-ranked type to the higher-ranked type before doing the operation, so no information is lost mid-calculation. This is called **implicit conversion** or **type promotion**.
- Rank, low to high: `char` → `short` → `int` → `long` → `long long` → `float` → `double` → `long double`.
- **Promotion** (low rank → high rank, e.g. `int` to `float`) is safe. **Demotion** (high rank → low rank, e.g. `float` to `int`, or `int` to `char`) can silently lose data.

```c
char  c = 'A';
printf("%d", c);          // 65   — the ASCII code is printed
printf("%c", 66);         // B    — 66 read back as a character

float f = 3.7;
printf("%d", (int) f);    // 3    — the fractional part is simply discarded, not rounded

int a[10];
printf("%lu", sizeof(a)); // 40   — sizeof(int)=4, 10 elements => 40 bytes
```
- **Demotion gotchas**: assigning a value bigger than a `short`/`char` can hold gives an **unpredictable** result (only the low-order bits survive); converting `float`/`double` to `int` always **truncates towards zero**, it never rounds.
- `5 / 2` = `2` (both int), but `5 / 2.0` = `2.5` and `(float)5 / 2` = `2.5`. `float x = 5 / 2;` stores `2.0` because the division is done in int first.
- Comparing `float` with a double literal: `float f = 0.1; if (f == 0.1)` is **false**, because `0.1` is a double and the float copy lost precision.

### printf / scanf return values
- `printf` **returns the number of characters printed** (negative on error). `printf("%d", printf("CODING"));` prints `CODING6`.
- Nested: `printf("%d", printf("%d", 1234));` → inner prints `1234` and returns 4 → final output `12344`.
- `scanf` **returns the number of inputs read successfully** (or `EOF` on failure before the first one).

### Errors you may be asked to name
| Error type | When found | Example |
|---|---|---|
| **Syntax error** (compile-time) | Compiler, while translating | Missing `;`, missing brace, undeclared variable, `while(.)` |
| **Semantic error** | Compiler | `a + b = c;` → "lvalue required" |
| **Linker error** | Linking stage | Writing `Main()` instead of `main()` → "undefined reference to main" |
| **Run-time error** | While the program executes | Division by zero, accessing invalid memory, infinite recursion (stack overflow) |
| **Logical error** | Program runs but gives wrong output | `for(i=0;i<3;i++);` — semicolon makes the loop body empty |

- "Error due to violation of a programming (grammar) rule" → **syntax error**.
- "Error generated when the program is being executed" → **run-time error**.
- Pseudocode example of a run-time error: `read a, b; c = a / b; print c` — runs fine until the user enters `b = 0`, then it crashes.

### Recursive function tracing
- Expand the calls like a tree, then add the results while coming back.
```c
int fun(int x, int y) {
    if (y == 0) return 0;
    return x + fun(x, y - 1);
}
/* fun(4,3) = 4 + fun(4,2) = 4 + 4 + fun(4,1) = 4+4+4+fun(4,0) = 12 */
```
- So this `fun` does **multiplication by repeated addition** (x*y). A version with `x * fun(x, y-1)` and base `return 1` computes **x to the power y** (4³ = 64). Always check the base case and the operator to say "what does the function do?".

### Other classic control-flow traps in this bank
- **`=` vs `==`**: `if (x = 0)` *assigns* 0 to `x` (which is false, so the block never runs) instead of *comparing*. This compiles without error in C, which is what makes it dangerous.
- **Missing `break` in `switch`**: execution **falls through** to every case below the matching one until it hits a `break` or the end of the switch.
  ```c
  int x = 2;
  switch (x) {
      case 1: printf("1");
      case 2: printf("2");   // matches, no break
      case 3: printf("3");   // falls through
      default: printf("D");  // falls through too
  }
  // Output: 23D
  ```
- **A stray semicolon after a loop header** ends the loop immediately, and everything after it runs only once:
  ```c
  for (i = 0; i < 5; i++);   // the ; ends the loop body here — it does nothing 5 times, i just becomes 5
      printf("%d", i);       // runs ONCE, prints 5
  ```
- **Integer division truncates towards zero**, and `%` takes the sign of the left operand: `5/2` is `2`, `-5/2` is `-2` (not `-3`), `-5%2` is `-1`.
- **Double decrement skips zero** (GfG set 1): `for(n=7; n!=0; n--) printf("n = %d", n--);` → n goes 7, 5, 3, 1, −1 ... never 0 → **infinite loop**.
- **continue in do-while** jumps to the condition: with `while(false)` the body runs only once.
- **Macro replacement happens before compiling**: `#define SQ(x) x*x` then `SQ(2+3)` → `2+3*2+3` = 11, not 25.
- **Static variables keep their value** between calls; local `auto` variables are re-created each call.
- **Uninitialised local variables** hold garbage; global and static ones start at 0.
- **sizeof on a type is fixed**: with 4-byte int, `sizeof(int)` = 4, `sizeof(char)` = 1, `sizeof(double)` = 8, `sizeof(arr)/sizeof(arr[0])` = number of elements.
- **Character arithmetic**: `'A' + 1` = 66, `printf("%c", 'a' - 32)` = `A`.
- **Shift tricks**: `x << 1` = x × 2, `x >> 1` = x / 2 (for positive x). `printf("%x", -1 << 1)` → `fffffffe` on 32-bit int.

### Comparison: compile-time vs run-time vs logical error
| Point | Compile-time | Run-time | Logical |
|---|---|---|---|
| Program compiles? | No | Yes | Yes |
| Program runs? | No | Starts, then crashes/aborts | Yes, fully |
| Output | None | Partial / error message | Wrong answer |
| Found by | Compiler | OS / runtime | Programmer testing |

### Common exam traps & quick MCQ facts
- `10 + 20 * 30` = 610; `100 / 5 % 2` = 0.
- `c > b > a` with 10, 20, 30 is **false** (0).
- `a = 1, 2, 3;` gives a = 1; `a = (1, 2, 3);` gives a = 3.
- `printf` returns the **count of characters** printed; `scanf` returns the **count of items** read.
- `i++ * i++` and `i++ + ++i` → **undefined / compiler dependent**.
- `&&` and `||` are **short-circuit** — the right side may never run.
- `float` → `int` cast **truncates** (3.7 → 3, −3.7 → −3).
- `5/2` = 2; `-5/2` = −2; `-5 % 2` = −1; `5 % -2` = 1.
- `%f` prints 6 digits after the point by default (`2.500000`).
- A `;` after `for(...)` or `if(...)` makes an empty body.
- `if(x = 5)` is always true (assigns 5); `if(x = 0)` is always false.
- Error from breaking a language rule = **syntax error**; error during execution = **run-time error**.
- `Main()` instead of `main()` gives a **linker** error.
- Division by zero (integer) = **run-time** error.

### How to answer the previous questions
- **"Find output / what will be the output / determine output"** (MCQ and written) — follow the 6-step method; make a trace table; check errors, precedence, ++/--, integer division, format specifiers and missing `\n`.
- **"Assume int is 4 bytes, predict the output"** — it is a `sizeof` or pointer-arithmetic question; multiply element count × 4 (or move the pointer by 4 bytes per step).
- **"How many times will the loop iterate?" / "Which for loop is invalid?"** — see the Loops topic (b − a rule, two semicolons rule, double-decrement trap).
- **"Consider fun(x, y) ... value of fun(4,3)?" / "What does the function do?"** — expand the recursion tree and name the operation (multiply, power, sum of digits, GCD, etc.).
- **"Which type of error is generated when the program is executed?"** → run-time error. **"Error due to violation of programming rule"** → syntax (compile-time) error.
- **"What will happen if this program is compiled and executed?"** — check first for compile errors (e.g. changing a `const`, using `continue` in switch, float in switch) before tracing.
- **"Using pseudocode give an example of a run-time error"** — division by a user-entered zero, array index out of range, or opening a missing file then reading it.
- **"Find the error / find the mistake and correct it / correct the errors and write the output"** — scan for missing `;`, wrong `&` in scanf, `=` vs `==`, wrong format specifier, missing `break`, undeclared variable, wrong `main` signature; rewrite the fixed lines, then trace.
- **"Fill in the gap and find output"** — decide what statement makes the program logically correct (often the update `i++` or `n = n/10`), then trace.
- **"Explain the while part step by step for input 1221 and 3456"** — use the digit trace table above (palindrome / reverse logic).
- **"f(arr, 2), f(arr, 3), ... with arr[] = {0,1,1,0,1,1,0,1}"** — trace the function separately for each n; usually it counts or sums the first n elements (e.g. count of 1s in the first n items: 1, 2, 3, 5).
- **"Write the function for which the output is 1 for that input"** — design a small function with an `if` that returns 1 for the given condition (e.g. palindrome check returning 1/0).
- **"Output in C and Java"** — same rules for arithmetic, but Java has fixed sizes, no pointers, and `i = i++` behaves in a defined way in Java (value stays the same).
- **Python output question** — same tracing method; remember `//` is integer division, `/` gives float, and `print` adds a newline.

*Source (GfG): Operator Precedence and Associativity in C, Increment and Decrement Operators in C, Implicit Type Conversion in C with Examples, Errors in C/C++, Sequence Points in C, Return values of printf() and scanf(), Output of C Programs Set 1 — https://www.geeksforgeeks.org/c/operator-precedence-and-associativity-in-c/ , https://www.geeksforgeeks.org/c/increment-and-decrement-operators-in-c/ , https://www.geeksforgeeks.org/c/implicit-type-conversion-in-c-with-examples/ , https://www.geeksforgeeks.org/c/errors-in-cc/ , https://www.geeksforgeeks.org/c/sequence-points-in-c-set-1/ , https://www.geeksforgeeks.org/c/return-values-of-printf-and-scanf-in-c-cpp/ , https://www.geeksforgeeks.org/c/output-of-a-program-set-1/*

**Previous MCQ questions:**
- **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*
- **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
- **What will be the output of this C program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 19 (ET: BIBM)]*
- **Which of the following Output of this program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
- **Given Output:** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
- **How many times will loop iterate?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*
- **What will be the output of the following “C” code fragment?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
- **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*
- **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
- **Assume that the size of an integer is 4 bytes, predict the output of following program.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*
- **Which is the correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*
- **Which is correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*
- **Find the correct output:** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*
- **What is the correct output of the following C program statements?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)]*
- **What is the output for the following C code segment?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*
- **Consider the function fun (x, y) below. That is the value of fun (4, 3)?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
- **What does the following function do?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
- **Find Output:** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*
- **Find the output:** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 163 (ET: N/A)]*
- **What will be the output of following code?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*
- **What will be the output of the given line?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
- **Which for loop statement is invalid?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
- **Which type of following errors is generated when the program is being execute?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*
- **Which is the correct output?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*
- **What will happen if this C program is compiled and executed?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)]*
- **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
- **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
- **If any error occurs due to violation of programming rule is ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*
- **Find output in C- Program:** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
- **What will be output if you compile & and execute following C code?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*

**Previous Written questions:**
- **C output problem.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **What will be the output of following program?**
- **(b) Find out the output of this program.**
- **Find the output of the following program:** *[BREB Assistant Programmer (AP) 21.02.2025 compact it 1334 (ET: N/A)]*
- **Output problem:** *[BREB Assistant Programmer 18.02.2023 compact it 470 (ET: N/A)]*
- **Output problem:** *[BREB Assistant Programmer 18.02.2023 (ET: N/A)]*
- **Explain following program while part in step for the input 1221 and 3456 and also write the output of the program. (সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয় নি!!)** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 463 (ET: BUET)]*
- **Write the function for which the output is 1 for that input.** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 463 (ET: BUET)]*
- **In the below C code. Write the Output on below table based on code and left side. And also explain the line 7-11 in below code.**
- **C programming output problem.** *[Teletalk Assistant Manager (IT) 2023 compact it 468 (ET: N/A)]*
- **What is the output of code snippet?** *[BICIC Assistant Programmer 2022 compact it 631 (ET: BUET)]*
- **নিচের পাইথন program এর Output বের কর:** *[BTCL Junior Assistant Manager 2022 compact it 641 (ET: BUET)]*
- **Output Tracing:** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 657 (ET: N/A)]*
- **Find the output of the following program:** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*
- **Find the output of the following program:** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*
- **What will be the output of the program?** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 717 (ET: N/A)]*
- **What is the output of the following code?** *[NWPGCL Junior Assistant Manager (IT) 2022 compact it 731 (ET: N/A)]*
- **Output programs:** *[BOF Assistant Programmer 2022 compact it 733 (ET: MIST)], [Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)]*
- **Write down the output from following statement:** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 758 (ET: N/A)]*
- **(ii) নিচের C প্রোগ্রামটির ভুলগুলো সঠিক করুন এবং প্রোগ্রামটির আউটপুট লিখুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 783 (ET: N/A)]*
- **Find the Output of following C Program:** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **Write Output from below code:** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 819 (ET: BUET)]*
- **Fill in the gape and find output of the following program:** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 823 (ET: BUET)]*
- **Find out program output of f(\text{arr}, 2), f(\text{arr}, 3), f(\text{arr}, 5), f(\text{arr}, 8). \text{arr}[] = [0, 1, 1, 0, 1, 1, 0, 1]** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 861-862 (ET: N/A)]*
- **Output of the following program:** *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 compact it 868 (ET: BUET)]*
- **Find the output of following program:** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 875 (ET: BUET)]*
- **Output of the following program:** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 878-879 (ET: BUET)]*
- **Find Output:** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 911-912 (ET: BUET)]*
- **Find the output of the following program. You must show each staps.** *[NRCC Assistant Programmer 2021 compact it 931 (ET: N/A)]*
- **Find out the output of the following program.** *[SGFL Assistant General Engineer 2021 compact it 935 (ET: BUET)]*
- **After compilation and execution, what will be output in the following code:** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 972 (ET: BUET)]*
- **Write down the output of following program:** *[NACTAR Assistant Instructor (ICT) 2020 compact it 991 (ET: N/A)]*
- **What will be the output in C and java code? (i) C program:** *[Combined 4 Banks Assistant Programmer 2020 compact it 1003 (ET: DU)]*
- **a) Using Pseudocode give an example of run time error.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1035-1036 (ET: BUET)]*
- **Find the Output:** *[Sundharban Gas Assistant Programmer 2020 compact it 1047 (ET: N/A)]*
- **Find the error of given code** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1055 (ET: AUST)]*
- **What is the output of following code?** *[Bangladesh Competition Commission Programmer 2019 compact it 1062 (ET: DU)]*
- **Find the output of a program:** *[DESCO Assistant Engineer (CSE) 2019 compact it 1117 (ET: BUET)]*
- **Find the output of the code:** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1120 (ET: BUET)]*
- **What is the output of the following program?** *[NPCBL Junior Technical Engineer 2019 compact it 1148 (ET: BUET)]*
- **Find the output of the following code:** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160 (ET: BUET)]*
- **Find the output of the following code:** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160-1161 (ET: BUET)]*
- **What is the output of following program?** *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 compact it 1166 (ET: N/A)]*
- **Find the output of following program.** *[Palli Sanchay Bank Assistant Programmer 2018 compact it 1169 (ET: N/A)]*
- **Find the output following program:** *[Palli Sanchay Bank Assistant Database Administrator 2018 compact it 1170 (ET: N/A)]*
- **Find the output of following program.** *[Palli Sanchay Bank Programmer 2018 compact it 1171 (ET: N/A)]*
- **What will be the output of following program?** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1190 (ET: N/A)]*
- **Write output:** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1212 (ET: N/A)]*
- **Write output:** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1212 (ET: N/A)]*
- **Find output:** *[NWPGCL Assistant Engineer (CSE) 2018 compact it 1213 (ET: N/A)]*
- **Find the mistake in the following program and write it correct form.** *[Investment Corporation Bangladesh Assistant Programmer 2017 compact it 1216 (ET: N/A)]*
- **Find the output of a program.** *[BTCL Assistant Manager (Technical) 2017 compact it 1255 (ET: N/A)]*
- **Write output:** *[BCC Assistant Programmer 2017 compact it 1257 (ET: N/A)]*
- **Write output:** *[BCC Assistant Programmer 2017 compact it 1257-1258 (ET: N/A)]*
- **Write output:** *[BCC Assistant Programmer 2017 compact it 1258 (ET: N/A)]*
- **Write output:** *[DESCO Assistant Engineer (CSE) 2016 compact it 1268 (ET: N/A)]*
- **Write output:** *[DESCO Assistant Engineer (CSE) 2016 compact it 1268 (ET: N/A)]*

### Step-by-step method for any "find the output" question
1. **Check for errors first.** Missing `;`, undeclared variable, `case` with a variable, `float` in switch, `const` changed → the answer is "compile error", not an output.
2. **Write a trace table**: one column per variable, one row per step / loop round.
3. **Expand each expression** with precedence, then evaluate left to right where the rule says so.
4. **Watch the format specifier**: `%d` prints int, `%c` prints a character, `%f` prints 6 decimals (`2.500000`), `%x` prints hex, `%o` octal, `%u` unsigned.
5. **Write the exact printed text**, including spaces and `\n`. If the code has a `printf` with no `\n`, numbers join together (`123`).
6. In a written exam, **show each step** (the examiner asks "show each steps").

**Worked trace example (digit loop, input 1221):**
```c
int n = 1221, r = 0, t = n;
while (n > 0) {
    r = r * 10 + n % 10;
    n = n / 10;
}
if (r == t) printf("Palindrome"); else printf("Not palindrome");
```
| Round | n % 10 | r | n after `/10` |
|---|---|---|---|
| 1 | 1 | 1 | 122 |
| 2 | 2 | 12 | 12 |
| 3 | 2 | 122 | 1 |
| 4 | 1 | 1221 | 0 (stop) |

Output: `Palindrome`. For input 3456 → r = 6543 ≠ 3456 → `Not palindrome`.

### Operator precedence and associativity
- **Precedence** decides which operator runs first when different operators are mixed in one expression. **Associativity** decides the direction (left-to-right or right-to-left) when two operators in the expression have the *same* precedence.
- From highest to lowest precedence: `() [] . ->` and postfix `++ --` → unary `++ -- + - ! ~ (type) * & sizeof` → `* / %` → `+ -` → `<< >>` → `< <= > >=` → `== !=` → `&` → `^` → `|` → `&&` → `||` → `?:` → assignment (`= += -=` ...) → `,` (comma, lowest of all).
- Multiplicative and additive groups, and most comparison/logical groups, run **left-to-right**. Unary operators, the ternary `?:`, and assignment run **right-to-left**.

```c
printf("%d", 10 + 20 * 30);     // 610, NOT 900 — * runs before +
printf("%d", 100 / 5 % 2);      // 0   — / and % share precedence, left to right: (100/5)%2 = 20%2 = 0
int exp = 100 + 200/10 - 3*10;  // 90  — (200/10)=20 and (3*10)=30 happen first, then 100+20-30
```

- **C never chains comparisons** the way some other languages do. `c > b > a` is read as `(c > b) > a`, not "is b between a and c".
  ```c
  int a = 10, b = 20, c = 30;
  if (c > b > a)  // ((30 > 20) > 10) = (1 > 10) = 0 (false) — surprising!
  ```
- The **comma operator** has the lowest precedence of all and evaluates left to right, but the value of the *whole* expression is only the last part:
  ```c
  int a;
  a = 1, 2, 3;   // a = 1  (the assignment binds tighter than the comma here)
  a = (1, 2, 3); // a = 3  (brackets force the comma first; last value wins)
  ```
- Associativity only fixes the *order operators combine*, **not** the order function calls or operands are evaluated. `f1() + f2()` does not guarantee `f1()` runs before `f2()` — that order is compiler-dependent and is a classic trick question.

### Sequence points and undefined behaviour
- A **sequence point** is a point where all side effects of earlier code are finished and no side effect of later code has started.
- Sequence points exist: at the end of a full expression (`;`), after the first operand of `&&`, `||`, `?:` and the comma operator, at `return`, and in the controlling expression of `if`, `switch`, `while`, `do-while` and each part of `for`.
- Changing the same variable twice between two sequence points is **undefined behaviour (UB)**. Example from GfG: `int i = 8; int p = i++ * i++;` may give 64, 72 or something else.
- `f1() + f2()` where both print → output may be "GeeksforGeeks" or "forGeeksGeeks". But `f1() && f2()`, `(f1(), f2())` and `f1() ? f2() : 3` **guarantee** f1 runs first.
- In an MCQ, if one option says "compiler dependent / undefined", it is usually the correct one for `i++ + ++i` style code.

### Short-circuit evaluation (very common trap)
- `&&` stops as soon as the left side is **false** (0); `||` stops as soon as the left side is **true** (non-zero).
```c
int i = 0, j = 5;
if (i && j++) { }       /* i is 0, so j++ never runs   */
printf("%d", j);        /* prints 5                    */
int k = (j > 1) || (i++);
printf("%d %d", k, i);  /* prints 1 0 — i++ skipped    */
```

### Pre-increment vs post-increment (and decrement)
- `++x` (**pre/prefix**) increments **first**, then the new value is used in the expression.
- `x++` (**post/postfix**) uses the **current** value in the expression first, then increments **afterward**.
- The same rule mirrors for `--x` and `x--`.

| Form | What happens | Example (`x = 5`) |
|---|---|---|
| `++x` (pre-increment) | `x = x + 1;` then use `x` | `printf("%d", ++x);` → prints `6` |
| `x++` (post-increment) | use `x`, then `x = x + 1;` | `printf("%d", x++);` → prints `5` (x becomes 6 after) |
| `--x` (pre-decrement) | `x = x - 1;` then use `x` | `printf("%d", --x);` → prints `4` |
| `x--` (post-decrement) | use `x`, then `x = x - 1;` | `printf("%d", x--);` → prints `5` (x becomes 4 after) |

- Postfix `++`/`--` (as a postfix operator) sits at a **higher** precedence level than prefix `++`/`--` (which is grouped with the other unary operators), and the two directions of associativity differ — this is why mixing them in one expression (`i++ + ++i`) is undefined behaviour and should never appear as "correct" output in a real compiler, even though some textbooks still ask it.
- Safe worked example (each statement has only one change):
```c
int a = 5, b;
b = a++;      /* b = 5, a = 6 */
b = ++a;      /* a = 7, b = 7 */
b = a-- + 2;  /* b = 9, a = 6 */
printf("%d %d", a, b);   /* 6 9 */
```

### Implicit type conversion (type promotion)
- When an expression mixes different data types, the compiler **automatically converts** the lower-ranked type to the higher-ranked type before doing the operation, so no information is lost mid-calculation. This is called **implicit conversion** or **type promotion**.
- Rank, low to high: `char` → `short` → `int` → `long` → `long long` → `float` → `double` → `long double`.
- **Promotion** (low rank → high rank, e.g. `int` to `float`) is safe. **Demotion** (high rank → low rank, e.g. `float` to `int`, or `int` to `char`) can silently lose data.

```c
char  c = 'A';
printf("%d", c);          // 65   — the ASCII code is printed
printf("%c", 66);         // B    — 66 read back as a character

float f = 3.7;
printf("%d", (int) f);    // 3    — the fractional part is simply discarded, not rounded

int a[10];
printf("%lu", sizeof(a)); // 40   — sizeof(int)=4, 10 elements => 40 bytes
```
- **Demotion gotchas**: assigning a value bigger than a `short`/`char` can hold gives an **unpredictable** result (only the low-order bits survive); converting `float`/`double` to `int` always **truncates towards zero**, it never rounds.
- `5 / 2` = `2` (both int), but `5 / 2.0` = `2.5` and `(float)5 / 2` = `2.5`. `float x = 5 / 2;` stores `2.0` because the division is done in int first.
- Comparing `float` with a double literal: `float f = 0.1; if (f == 0.1)` is **false**, because `0.1` is a double and the float copy lost precision.

### printf / scanf return values
- `printf` **returns the number of characters printed** (negative on error). `printf("%d", printf("CODING"));` prints `CODING6`.
- Nested: `printf("%d", printf("%d", 1234));` → inner prints `1234` and returns 4 → final output `12344`.
- `scanf` **returns the number of inputs read successfully** (or `EOF` on failure before the first one).

### Errors you may be asked to name
| Error type | When found | Example |
|---|---|---|
| **Syntax error** (compile-time) | Compiler, while translating | Missing `;`, missing brace, undeclared variable, `while(.)` |
| **Semantic error** | Compiler | `a + b = c;` → "lvalue required" |
| **Linker error** | Linking stage | Writing `Main()` instead of `main()` → "undefined reference to main" |
| **Run-time error** | While the program executes | Division by zero, accessing invalid memory, infinite recursion (stack overflow) |
| **Logical error** | Program runs but gives wrong output | `for(i=0;i<3;i++);` — semicolon makes the loop body empty |

- "Error due to violation of a programming (grammar) rule" → **syntax error**.
- "Error generated when the program is being executed" → **run-time error**.
- Pseudocode example of a run-time error: `read a, b; c = a / b; print c` — runs fine until the user enters `b = 0`, then it crashes.

### Recursive function tracing
- Expand the calls like a tree, then add the results while coming back.
```c
int fun(int x, int y) {
    if (y == 0) return 0;
    return x + fun(x, y - 1);
}
/* fun(4,3) = 4 + fun(4,2) = 4 + 4 + fun(4,1) = 4+4+4+fun(4,0) = 12 */
```
- So this `fun` does **multiplication by repeated addition** (x*y). A version with `x * fun(x, y-1)` and base `return 1` computes **x to the power y** (4³ = 64). Always check the base case and the operator to say "what does the function do?".

### Other classic control-flow traps in this bank
- **`=` vs `==`**: `if (x = 0)` *assigns* 0 to `x` (which is false, so the block never runs) instead of *comparing*. This compiles without error in C, which is what makes it dangerous.
- **Missing `break` in `switch`**: execution **falls through** to every case below the matching one until it hits a `break` or the end of the switch.
  ```c
  int x = 2;
  switch (x) {
      case 1: printf("1");
      case 2: printf("2");   // matches, no break
      case 3: printf("3");   // falls through
      default: printf("D");  // falls through too
  }
  // Output: 23D
  ```
- **A stray semicolon after a loop header** ends the loop immediately, and everything after it runs only once:
  ```c
  for (i = 0; i < 5; i++);   // the ; ends the loop body here — it does nothing 5 times, i just becomes 5
      printf("%d", i);       // runs ONCE, prints 5
  ```
- **Integer division truncates towards zero**, and `%` takes the sign of the left operand: `5/2` is `2`, `-5/2` is `-2` (not `-3`), `-5%2` is `-1`.
- **Double decrement skips zero** (GfG set 1): `for(n=7; n!=0; n--) printf("n = %d", n--);` → n goes 7, 5, 3, 1, −1 ... never 0 → **infinite loop**.
- **continue in do-while** jumps to the condition: with `while(false)` the body runs only once.
- **Macro replacement happens before compiling**: `#define SQ(x) x*x` then `SQ(2+3)` → `2+3*2+3` = 11, not 25.
- **Static variables keep their value** between calls; local `auto` variables are re-created each call.
- **Uninitialised local variables** hold garbage; global and static ones start at 0.
- **sizeof on a type is fixed**: with 4-byte int, `sizeof(int)` = 4, `sizeof(char)` = 1, `sizeof(double)` = 8, `sizeof(arr)/sizeof(arr[0])` = number of elements.
- **Character arithmetic**: `'A' + 1` = 66, `printf("%c", 'a' - 32)` = `A`.
- **Shift tricks**: `x << 1` = x × 2, `x >> 1` = x / 2 (for positive x). `printf("%x", -1 << 1)` → `fffffffe` on 32-bit int.

### Comparison: compile-time vs run-time vs logical error
| Point | Compile-time | Run-time | Logical |
|---|---|---|---|
| Program compiles? | No | Yes | Yes |
| Program runs? | No | Starts, then crashes/aborts | Yes, fully |
| Output | None | Partial / error message | Wrong answer |
| Found by | Compiler | OS / runtime | Programmer testing |

### Common exam traps & quick MCQ facts
- `10 + 20 * 30` = 610; `100 / 5 % 2` = 0.
- `c > b > a` with 10, 20, 30 is **false** (0).
- `a = 1, 2, 3;` gives a = 1; `a = (1, 2, 3);` gives a = 3.
- `printf` returns the **count of characters** printed; `scanf` returns the **count of items** read.
- `i++ * i++` and `i++ + ++i` → **undefined / compiler dependent**.
- `&&` and `||` are **short-circuit** — the right side may never run.
- `float` → `int` cast **truncates** (3.7 → 3, −3.7 → −3).
- `5/2` = 2; `-5/2` = −2; `-5 % 2` = −1; `5 % -2` = 1.
- `%f` prints 6 digits after the point by default (`2.500000`).
- A `;` after `for(...)` or `if(...)` makes an empty body.
- `if(x = 5)` is always true (assigns 5); `if(x = 0)` is always false.
- Error from breaking a language rule = **syntax error**; error during execution = **run-time error**.
- `Main()` instead of `main()` gives a **linker** error.
- Division by zero (integer) = **run-time** error.

### How to answer the previous questions
- **"Find output / what will be the output / determine output"** (MCQ and written) — follow the 6-step method; make a trace table; check errors, precedence, ++/--, integer division, format specifiers and missing `\n`.
- **"Assume int is 4 bytes, predict the output"** — it is a `sizeof` or pointer-arithmetic question; multiply element count × 4 (or move the pointer by 4 bytes per step).
- **"How many times will the loop iterate?" / "Which for loop is invalid?"** — see the Loops topic (b − a rule, two semicolons rule, double-decrement trap).
- **"Consider fun(x, y) ... value of fun(4,3)?" / "What does the function do?"** — expand the recursion tree and name the operation (multiply, power, sum of digits, GCD, etc.).
- **"Which type of error is generated when the program is executed?"** → run-time error. **"Error due to violation of programming rule"** → syntax (compile-time) error.
- **"What will happen if this program is compiled and executed?"** — check first for compile errors (e.g. changing a `const`, using `continue` in switch, float in switch) before tracing.
- **"Using pseudocode give an example of a run-time error"** — division by a user-entered zero, array index out of range, or opening a missing file then reading it.
- **"Find the error / find the mistake and correct it / correct the errors and write the output"** — scan for missing `;`, wrong `&` in scanf, `=` vs `==`, wrong format specifier, missing `break`, undeclared variable, wrong `main` signature; rewrite the fixed lines, then trace.
- **"Fill in the gap and find output"** — decide what statement makes the program logically correct (often the update `i++` or `n = n/10`), then trace.
- **"Explain the while part step by step for input 1221 and 3456"** — use the digit trace table above (palindrome / reverse logic).
- **"f(arr, 2), f(arr, 3), ... with arr[] = {0,1,1,0,1,1,0,1}"** — trace the function separately for each n; usually it counts or sums the first n elements (e.g. count of 1s in the first n items: 1, 2, 3, 5).
- **"Write the function for which the output is 1 for that input"** — design a small function with an `if` that returns 1 for the given condition (e.g. palindrome check returning 1/0).
- **"Output in C and Java"** — same rules for arithmetic, but Java has fixed sizes, no pointers, and `i = i++` behaves in a defined way in Java (value stays the same).
- **Python output question** — same tracing method; remember `//` is integer division, `/` gives float, and `print` adds a newline.

*Source (GfG): Operator Precedence and Associativity in C, Increment and Decrement Operators in C, Implicit Type Conversion in C with Examples, Errors in C/C++, Sequence Points in C, Return values of printf() and scanf(), Output of C Programs Set 1 — https://www.geeksforgeeks.org/c/operator-precedence-and-associativity-in-c/ , https://www.geeksforgeeks.org/c/increment-and-decrement-operators-in-c/ , https://www.geeksforgeeks.org/c/implicit-type-conversion-in-c-with-examples/ , https://www.geeksforgeeks.org/c/errors-in-cc/ , https://www.geeksforgeeks.org/c/sequence-points-in-c-set-1/ , https://www.geeksforgeeks.org/c/return-values-of-printf-and-scanf-in-c-cpp/ , https://www.geeksforgeeks.org/c/output-of-a-program-set-1/*

**Previous MCQ questions:**
- **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*
- **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
- **What will be the output of this C program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 19 (ET: BIBM)]*
- **Which of the following Output of this program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
- **Given Output:** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
- **How many times will loop iterate?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*
- **What will be the output of the following “C” code fragment?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
- **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*
- **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
- **Assume that the size of an integer is 4 bytes, predict the output of following program.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*
- **Which is the correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*
- **Which is correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*
- **Find the correct output:** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*
- **What is the correct output of the following C program statements?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)]*
- **What is the output for the following C code segment?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*
- **Consider the function fun (x, y) below. That is the value of fun (4, 3)?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
- **What does the following function do?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
- **Find Output:** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*
- **Find the output:** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 163 (ET: N/A)]*
- **What will be the output of following code?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*
- **What will be the output of the given line?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
- **Which for loop statement is invalid?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
- **Which type of following errors is generated when the program is being execute?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*
- **Which is the correct output?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*
- **What will happen if this C program is compiled and executed?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)]*
- **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
- **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
- **If any error occurs due to violation of programming rule is ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*
- **Find output in C- Program:** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
- **What will be output if you compile & and execute following C code?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*

**Previous Written questions:**
- **C output problem.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **What will be the output of following program?**
- **(b) Find out the output of this program.**
- **Find the output of the following program:** *[BREB Assistant Programmer (AP) 21.02.2025 compact it 1334 (ET: N/A)]*
- **Output problem:** *[BREB Assistant Programmer 18.02.2023 compact it 470 (ET: N/A)]*
- **Output problem:** *[BREB Assistant Programmer 18.02.2023 (ET: N/A)]*
- **Explain following program while part in step for the input 1221 and 3456 and also write the output of the program. (সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয় নি!!)** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 463 (ET: BUET)]*
- **Write the function for which the output is 1 for that input.** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 463 (ET: BUET)]*
- **In the below C code. Write the Output on below table based on code and left side. And also explain the line 7-11 in below code.**
- **C programming output problem.** *[Teletalk Assistant Manager (IT) 2023 compact it 468 (ET: N/A)]*
- **What is the output of code snippet?** *[BICIC Assistant Programmer 2022 compact it 631 (ET: BUET)]*
- **নিচের পাইথন program এর Output বের কর:** *[BTCL Junior Assistant Manager 2022 compact it 641 (ET: BUET)]*
- **Output Tracing:** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 657 (ET: N/A)]*
- **Find the output of the following program:** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*
- **Find the output of the following program:** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*
- **What will be the output of the program?** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 717 (ET: N/A)]*
- **What is the output of the following code?** *[NWPGCL Junior Assistant Manager (IT) 2022 compact it 731 (ET: N/A)]*
- **Output programs:** *[BOF Assistant Programmer 2022 compact it 733 (ET: MIST)], [Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)]*
- **Write down the output from following statement:** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 758 (ET: N/A)]*
- **(ii) নিচের C প্রোগ্রামটির ভুলগুলো সঠিক করুন এবং প্রোগ্রামটির আউটপুট লিখুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 783 (ET: N/A)]*
- **Find the Output of following C Program:** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **Write Output from below code:** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 819 (ET: BUET)]*
- **Fill in the gape and find output of the following program:** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 823 (ET: BUET)]*
- **Find out program output of f(\text{arr}, 2), f(\text{arr}, 3), f(\text{arr}, 5), f(\text{arr}, 8). \text{arr}[] = [0, 1, 1, 0, 1, 1, 0, 1]** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 861-862 (ET: N/A)]*
- **Output of the following program:** *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 compact it 868 (ET: BUET)]*
- **Find the output of following program:** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 875 (ET: BUET)]*
- **Output of the following program:** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 878-879 (ET: BUET)]*
- **Find Output:** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 911-912 (ET: BUET)]*
- **Find the output of the following program. You must show each staps.** *[NRCC Assistant Programmer 2021 compact it 931 (ET: N/A)]*
- **Find out the output of the following program.** *[SGFL Assistant General Engineer 2021 compact it 935 (ET: BUET)]*
- **After compilation and execution, what will be output in the following code:** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 972 (ET: BUET)]*
- **Write down the output of following program:** *[NACTAR Assistant Instructor (ICT) 2020 compact it 991 (ET: N/A)]*
- **What will be the output in C and java code? (i) C program:** *[Combined 4 Banks Assistant Programmer 2020 compact it 1003 (ET: DU)]*
- **a) Using Pseudocode give an example of run time error.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1035-1036 (ET: BUET)]*
- **Find the Output:** *[Sundharban Gas Assistant Programmer 2020 compact it 1047 (ET: N/A)]*
- **Find the error of given code** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1055 (ET: AUST)]*
- **What is the output of following code?** *[Bangladesh Competition Commission Programmer 2019 compact it 1062 (ET: DU)]*
- **Find the output of a program:** *[DESCO Assistant Engineer (CSE) 2019 compact it 1117 (ET: BUET)]*
- **Find the output of the code:** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1120 (ET: BUET)]*
- **What is the output of the following program?** *[NPCBL Junior Technical Engineer 2019 compact it 1148 (ET: BUET)]*
- **Find the output of the following code:** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160 (ET: BUET)]*
- **Find the output of the following code:** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160-1161 (ET: BUET)]*
- **What is the output of following program?** *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 compact it 1166 (ET: N/A)]*
- **Find the output of following program.** *[Palli Sanchay Bank Assistant Programmer 2018 compact it 1169 (ET: N/A)]*
- **Find the output following program:** *[Palli Sanchay Bank Assistant Database Administrator 2018 compact it 1170 (ET: N/A)]*
- **Find the output of following program.** *[Palli Sanchay Bank Programmer 2018 compact it 1171 (ET: N/A)]*
- **What will be the output of following program?** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1190 (ET: N/A)]*
- **Write output:** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1212 (ET: N/A)]*
- **Write output:** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1212 (ET: N/A)]*
- **Find output:** *[NWPGCL Assistant Engineer (CSE) 2018 compact it 1213 (ET: N/A)]*
- **Find the mistake in the following program and write it correct form.** *[Investment Corporation Bangladesh Assistant Programmer 2017 compact it 1216 (ET: N/A)]*
- **Find the output of a program.** *[BTCL Assistant Manager (Technical) 2017 compact it 1255 (ET: N/A)]*
- **Write output:** *[BCC Assistant Programmer 2017 compact it 1257 (ET: N/A)]*
- **Write output:** *[BCC Assistant Programmer 2017 compact it 1257-1258 (ET: N/A)]*
- **Write output:** *[BCC Assistant Programmer 2017 compact it 1258 (ET: N/A)]*
- **Write output:** *[DESCO Assistant Engineer (CSE) 2016 compact it 1268 (ET: N/A)]*
- **Write output:** *[DESCO Assistant Engineer (CSE) 2016 compact it 1268 (ET: N/A)]*

---

## Pointers, Pointer Arithmetic & Dynamic Memory Allocation

### What is a pointer?
- **Simple idea:** every variable lives in a numbered "house" in memory. The house number is its **address**. A **pointer** is a variable that stores such a house number.
- **Technical definition (GfG):** "A pointer is a variable that stores the memory address of another variable." It does not hold a normal value directly; it holds the location of the value.
- **Real-life analogy:** a contact list does not hold your friend; it holds your friend's address. Going to that address (dereferencing) lets you meet the friend (the value).
- Declaration: `data_type *pointer_name;` — e.g. `int *ptr;`. The `data_type` says what kind of value lives at the stored address.
- **`&` (address-of)**: gets a variable's address, e.g. `ptr = &var;`.
- **`*` (dereference / indirection)**: gets the value **stored at** the address the pointer holds, e.g. `*ptr` gives `var`'s value.
- Pointer **size** depends on the system (commonly 4 bytes on 32-bit, 8 bytes on 64-bit) — **not** on what type it points to, since it always just stores an address. So `sizeof(int*) == sizeof(char*)` on the same machine.
- Print an address with `%p` (hexadecimal); print the value with `%d`.
- The address itself is a whole number, so MCQs say "the address stored in a pointer is of type **integer**" (an unsigned integer value).

![A pointer in C: the variable Var holds the value 10 at address 0x7ffa0757dd4, and the pointer ptr, itself stored at address 0x7fff98b499e8, holds that address 0x7ffa0757dd4 and an arrow runs from ptr back to Var](../images/c-pointer-gfg.png)

*Everything about pointers is in this picture. **`var` holds the value 10** and lives at some address; **`ptr` is itself a variable with its own address**, and what it *stores* is **var's address** — that is the whole idea, and the arrow is just that stored address being followed. Hence the two operators: **`&` (address-of)** gives you the address, so `ptr = &var`, and **`*` (dereference)** follows the arrow, so **`*ptr` is 10** and assigning `*ptr = 20` changes `var` itself. That is why pointers give you **call by reference** in a language that otherwise always passes by value. **Pointer arithmetic scales by the pointed-to type**: `ptr + 1` moves forward by **`sizeof(type)` bytes**, not one byte, which is what makes `*(arr + i)` identical to `arr[i]`. Three dangers to name: a **wild pointer** (declared but never initialised), a **dangling pointer** (pointing at memory already freed) and a **NULL pointer** — dereferencing any of them is undefined behaviour, so always initialise to `NULL` and check before use. Dynamic memory uses **`malloc`** (uninitialised), **`calloc`** (zeroed), **`realloc`** and **`free`**, and memory taken from the **heap is never released automatically** — forgetting `free` is a memory leak. (Diagram: GeeksforGeeks, "C Pointers".)*
`ptr` does not hold `10`; it holds the *address* where `10` lives.

### How a pointer is used — step by step
1. **Declare** it: `int *ptr;` (now it is a *wild* pointer — garbage address).
2. **Initialise** it with a valid address or `NULL`: `ptr = &var;` or `int *ptr = NULL;`.
3. **Dereference** to read or write the target: `printf("%d", *ptr);` or `*ptr = 20;`.
4. (Dynamic memory) **free** it when done and set it to `NULL`.

```c
#include <stdio.h>
int main() {
    int var = 10;
    int *ptr = &var;          // ptr stores the address of var
    printf("%p\n", (void*)ptr); // e.g. 0x7fffffffe9cc (changes every run)
    printf("%d\n", *ptr);     // 10  -> value at that address
    *ptr = 25;                // write through the pointer
    printf("%d\n", var);      // 25  -> var itself changed
    return 0;
}
```
- Line `*ptr = 25;` does not change `ptr`; it changes the variable that `ptr` points to. That is why `var` prints 25.

### Types of pointers
| Type | Meaning | Example |
|---|---|---|
| **NULL pointer** | Explicitly points to nothing (`ptr = NULL;`), used to mark "not pointing anywhere yet" | `int *p = NULL;` |
| **Void pointer** | Generic pointer (`void *`) that can hold the address of any type, but must be cast before dereferencing | `void *v = &x; printf("%d", *(int*)v);` |
| **Wild pointer** | Declared but never initialised — its address is garbage; dereferencing it is dangerous | `int *p; *p = 5; // UB` |
| **Dangling pointer** | Still points to memory that has already been freed | `free(p); *p = 1; // UB` |
| **Function pointer** | Stores the address of a **function** instead of a variable | `int (*fp)(int,int) = &add;` |
| **Constant pointer** | Address inside cannot change after initialisation | `int * const p = &a; p = &b; // error` |
| **Double / multilevel pointer** | Pointer that stores the address of another pointer | `int **pp = &p; **pp == var` |

#### Fixing a dangling pointer (GfG)
```c
int *ptr = (int*)malloc(sizeof(int));
free(ptr);
ptr = NULL;   // fix: set to NULL after freeing
```

#### Function pointer (GfG)
```c
int add(int a, int b) { return a + b; }
int main() {
    int (*fptr)(int, int) = &add;
    printf("%d", fptr(10, 5));   // Output: 15
    return 0;
}
```

#### Multilevel pointer (GfG)
```c
int var = 10;
int *ptr1 = &var;
int **ptr2 = &ptr1;
printf("%d", **ptr2);   // Output: 10
```

### Pointer arithmetic
- Pointer arithmetic moves by the **size of the pointed-to type**, not by 1 byte.
- **Formula:** `new_address = current_address ± (n × sizeof(type))`
  - `current_address` = address now in the pointer, `n` = integer added/subtracted, `sizeof(type)` = bytes of one element.
- `ptr + 1` on an `int *` moves 4 bytes ahead (on a system with 4-byte ints), landing on the **next array element**, not the next byte.

**Worked example 1 (GfG table)** — `int *ptr` holds 1000, `sizeof(int) = 4`:

| Expression | Calculation | Result |
|---|---|---|
| `ptr + 1` | 1000 + 1×4 | 1004 |
| `ptr + 2` | 1000 + 2×4 | 1008 |
| `ptr - 1` | 1000 − 1×4 | 996 |
| `ptr - 2` | 1000 − 2×4 | 992 |

**Worked example 2** — different types, each `++` once:

| Pointer type | Size | Address before | After `p++` |
|---|---|---|---|
| `char *` | 1 | 2000 | 2001 |
| `int *` | 4 | 2000 | 2004 |
| `float *` | 4 | 2000 | 2004 |
| `double *` | 8 | 2000 | 2008 |

**Worked example 3** — pointer subtraction: `int a[10]; int *p = &a[7], *q = &a[2];` → `p - q = 5` (5 **elements**, not 20 bytes).

#### Allowed vs not allowed
| Operation | Allowed? |
|---|---|
| `p++`, `p--`, `p + n`, `p - n` | Yes |
| `p1 - p2` (same type) | Yes — gives number of elements between them |
| `p1 == p2`, `<`, `>`, `!=` | Yes (meaningful inside one array) |
| Compare / assign with `NULL` | Yes, for any pointer type |
| `p1 + p2` | **No** — adding two pointers is invalid |
| `p * 2`, `p / 2` | **No** |
| `arr++` on an array **name** | **No** — array name is not a modifiable variable |

### Pointers and arrays
- An array's name, in most expressions, behaves like a pointer to its first element (`arr == &arr[0]`).
- The compiler turns `arr[i]` into `*(arr + i)`. So `arr[i]`, `*(arr+i)`, `p[i]`, `*(p+i)` (when `p = arr`) all reach the same element.
- That is why **arrays are always passed to functions as pointers** — the function receives the **base address** and can change the caller's array.

```c
int arr[] = {10, 20, 30, 40, 50, 60};
int *ptr = arr;
printf("%d %d %d %d\n", arr[2], *(arr+2), ptr[2], *(ptr+2)); // 30 30 30 30
printf("%zu %zu\n", sizeof(arr), sizeof(ptr));               // 24 8 (on 64-bit)
```

#### Array vs pointer (written favourite)
| Aspect | Array | Pointer |
|---|---|---|
| What it is | Collection of same-type elements in contiguous memory | Variable that stores an address |
| Declaration | `int a[5];` | `int *p;` |
| Stores | Many elements (up to size) | One address at a time |
| Allocation | Compile time, fixed size (static) | Can point to runtime (heap) memory — resizable with `realloc` |
| `sizeof` | Size of the whole array (e.g. 5×4 = 20) | Size of the pointer only (4 or 8) |
| Re-assign | `a = other;` not allowed | `p = &x;` allowed |
| `++` | `a++` not allowed | `p++` allowed |
| Kinds | Array of pointers possible | Pointer to array possible |

#### Pointer to an array vs array of pointers
| Declaration | Meaning | Why |
|---|---|---|
| `int (*a)[10];` | **Pointer to an array of 10 integers** | `()` binds `*` to `a` first, so `a` is a pointer |
| `int *a[10];` | **Array of 10 integer pointers** | `[]` has higher precedence than `*` |
| `char *f[] = {"Ronaldo","Messi"};` | Array of `char*`, each pointing to a string | `f[1]+2` points to the 3rd char of "Messi" |

```c
int (*a)[5];
int b[5] = {1, 2, 3, 4, 5};
a = &b;                         // points to the whole array
for (int i = 0; i < 5; i++)
    printf("%d ", *(*a + i));   // 1 2 3 4 5
```

### Pointers with functions (call by reference)
```c
int fun(int *p) { *p = *p + 10; return *p; }
int main() { int x = 5; printf("%d", fun(&x)); }   // 15, and x is now 15
```
- The address of `x` is passed, so the function changes the original `x`.

### Dynamic memory allocation (`<stdlib.h>`)
- **Static allocation:** size fixed at compile time (normal arrays, on the stack).
- **Dynamic allocation:** program asks for memory **at runtime** based on actual need. GfG: "Dynamic memory is allocated from the heap" and "should be released using free() when it is no longer needed."

| Function | Syntax | Job |
|---|---|---|
| `malloc(size)` | `ptr = (int*)malloc(5 * sizeof(int));` | Allocates `size` bytes on the **heap**; contents are **uninitialised** (garbage); returns `NULL` on failure |
| `calloc(n, size)` | `ptr = (int*)calloc(5, sizeof(int));` | Allocates memory for `n` elements of `size` bytes each, and **initialises everything to 0** |
| `realloc(ptr, new_size)` | `ptr = realloc(ptr, 10 * sizeof(int));` | Resizes a previously allocated block (grow or shrink) |
| `free(ptr)` | `free(ptr); ptr = NULL;` | Releases memory allocated by malloc/calloc/realloc |

#### malloc() vs calloc()
| Point | malloc() | calloc() |
|---|---|---|
| Full form | memory allocation | contiguous allocation |
| Arguments | 1 — total bytes | 2 — number of elements, size of each |
| Initial value | Garbage (indeterminate) | All bytes 0 |
| Speed (not from GfG) | Slightly faster (no zeroing) | Slightly slower (zeroes memory) |
| Example | `malloc(5*sizeof(int))` | `calloc(5, sizeof(int))` |
| Failure | Returns NULL | Returns NULL |

#### Full example: malloc + realloc + free (GfG)
```c
int *ptr = malloc(5 * sizeof(int));
if (ptr == NULL) { printf("Memory allocation failed\n"); return 1; }
for (int i = 0; i < 5; i++) ptr[i] = i + 1;           // 1..5
int *temp = realloc(ptr, 10 * sizeof(int));           // grow to 10
if (temp == NULL) { free(ptr); return 1; }            // old block still valid
ptr = temp;
for (int i = 5; i < 10; i++) ptr[i] = i + 1;          // 6..10
for (int i = 0; i < 10; i++) printf("%d ", ptr[i]);   // 1 2 3 4 5 6 7 8 9 10
free(ptr);
ptr = NULL;
```
- A `temp` pointer is used because, if `realloc` fails, it returns `NULL` but the **old block is not freed** — writing `ptr = realloc(ptr, ...)` directly would lose it (leak).

#### calloc example output (GfG)
```c
int *ptr = calloc(5, sizeof(int));
for (int i = 0; i < 5; i++) printf("%d ", ptr[i]);   // 0 0 0 0 0
```

#### Common problems in dynamic memory
| Issue | What happens |
|---|---|
| **Memory leak** | Memory allocated but never `free()`d; system memory slowly runs out |
| **Dangling pointer** | Using a pointer after `free()` — undefined behaviour / crash |
| **Fragmentation** | Many alloc/free calls leave small unusable holes in the heap |
| **Allocation failure** | `malloc` returns `NULL`; without a check the program crashes |
| **Double free** | Calling `free()` twice on the same pointer — undefined behaviour (not from GfG) |

### Advantages and disadvantages of pointers
- **Advantages (GfG):**
  - Enable dynamic memory allocation and deallocation.
  - Efficient access to arrays and structures (no copying).
  - Direct access to memory locations.
  - Needed for complex data structures — linked lists, trees, graphs.
  - Let functions change caller variables (call by reference) and return many values.
- **Disadvantages (GfG):**
  - Memory corruption if a wrong value is put in a pointer.
  - Complex to understand.
  - Main cause of memory leaks.
  - Uninitialised pointers cause segmentation faults.

### Common exam traps & quick MCQ facts
- A variable that holds an address is a **pointer**; the stored address is an **integer** value.
- `&` = address-of, `*` = dereference (value-at). In a declaration `*` only says "this is a pointer".
- `sizeof(any pointer)` = 4 on 32-bit, 8 on 64-bit — same for `char*`, `int*`, `double*`.
- `malloc`, `calloc`, `realloc`, `free` live in **`<stdlib.h>`** (not `memory.h`, not `string.h`).
- `malloc` → garbage values; `calloc` → zeros; `calloc` takes **two** arguments.
- Passing an array to a function passes its **base address** (address of element 0).
- `int (*a)[10]` = pointer to an array of 10 ints; `int *a[10]` = array of 10 int pointers.
- `int *p = array + 5; p[1]` = `array[6]`.
- `p - q` gives element count; `p + q` is a compile error.
- `int a = 100; int *p = &a + 2; *p = 22;` — writes outside `a`; `a` still prints **100** (undefined behaviour).
- `void*` cannot be dereferenced without a cast; pointer arithmetic on `void*` is not standard C.
- `NULL` pointer = points nowhere; wild = uninitialised; dangling = points to freed memory.
- Array name is a constant pointer: `arr++` is an error, `ptr++` is fine.
- In C++, vector arithmetic operands are passed by **const reference** (no copy, no change).

### How to answer the previous questions
- **"Find output" with `fun(int *p)` changing `*p`:** the original variable changes (call by reference). `x=5`, `*p = *p + 10` → prints **15**.
- **`int *p = &a + 2; *p = 22; printf("%d", a);`:** `a` is not touched → **100** (mention undefined behaviour).
- **`int array[]={6,7,8,9,0,1,2,4,5,6}, *p=array+5; p[1]`:** `p` is at index 5, `p[1]` = index 6 = **2**.
- **"Array passed to a function — what is passed?":** the **base address** of the array (pointer to first element).
- **"Address stored in a pointer is of type":** **integer**. **"Address রাখা যায় কোনটিতে / address রাখার জন্য":** **pointer**.
- **`int (*a)[10];`:** **pointer to an array of 10 integers**.
- **Header for malloc/calloc:** **`stdlib.h`**.
- **Reference type for vector arithmetic in C++:** **const** reference.
- **XOR function `f(arr, n)` with `*(arr+i)`:** `*(arr+i)` = `arr[i]`; XOR of 0/1 values = 1 if count of 1s is odd. For `arr = [0,1,1,0,1,1,0,1]`: f(2)=1, f(3)=0, f(5)=1, f(8)=1.
- **String pointer tracing (`s1 = s; ++s1` inside loop, then `s1[i]`):** track the real index = (pointer offset) + i; when both move each pass, the index jumps by 2. Make an index table.
- **`char *f[]` with `f[1]+2`:** skip 2 characters of `"Messi"` → `ssi`; `f[2]+1` of `"Zidan"` → `idan`.
- **"Pointer কী? সুবিধা":** give definition + `&`/`*` + small code, then list the advantages above.
- **"Pointer কী? malloc vs calloc":** definition, then the malloc vs calloc table (arguments, initial value, speed).
- **"Describe dynamic memory allocation":** static vs dynamic, heap, the four functions table, the malloc/realloc/free example, and the common problems table.
- **"Difference between array and pointer":** use the array vs pointer table (sizeof, reassign, `++`, static vs dynamic).

*Source (GfG): Pointers in C, Pointer Arithmetic in C, Dynamic Memory Allocation in C using malloc(), calloc(), free() and realloc(), Difference between Arrays and Pointers, Difference between pointer to an array and array of pointers — https://www.geeksforgeeks.org/c/c-pointers/ , https://www.geeksforgeeks.org/c/pointer-arithmetics-in-c-with-examples/ , https://www.geeksforgeeks.org/c/dynamic-memory-allocation-in-c-using-malloc-calloc-free-and-realloc/ , https://www.geeksforgeeks.org/c/difference-between-array-and-pointers/ , https://www.geeksforgeeks.org/c/difference-between-pointer-to-an-array-and-array-of-pointers/*

**Previous MCQ questions:**
- **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*
- **Which is correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*
- **What is the correct output of the following C program statements?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)]*
- **When you pass array as an argument to a function, which actually gets passed?** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*
- **What type of reference should be used in vector arithmetic in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*
- **In C, if you pass an array as an argument to a function, what actually gets passed?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*
- **Address stored in the pointer variable is of type ______** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
- **Address variable রাখা যায় কোনটিতে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*
- **C-programming এ address রাখার জন্য কোনটি সাধারণত ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*
- **What is the following declaration for? int (*a)[10];** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*
- **Which header file should be included to use functions like malloc() and calloc()?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*

**Previous Written questions:**
- **What is the output of code snippet?** *[BICIC Assistant Programmer 2022 compact it 631 (ET: BUET)]*
- **Write Output from below code:** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 819 (ET: BUET)]*
- **Find out program output of f(\text{arr}, 2), f(\text{arr}, 3), f(\text{arr}, 5), f(\text{arr}, 8). \text{arr}[] = [0, 1, 1, 0, 1, 1, 0, 1]** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 861-862 (ET: N/A)]*
- **What is the output of following code?** *[Bangladesh Competition Commission Programmer 2019 compact it 1062 (ET: DU)]*
- **Write output:** *[BCC Assistant Programmer 2017 compact it 1257-1258 (ET: N/A)]*
- **অথবা, (ক) Pointer কী? Pointer ব্যবহারের সুবিধাগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 600 (ET: N/A)]*
- **(গ) পয়েন্টার কী? Malloc( ) এবং Calloc( ) এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 619 (ET: N/A)]*
- **Describe Dynamic memory allocation in programming in C?** *[SPCB Sub-Assistant Programmer 2022 compact it 738 (ET: N/A)]*
- **(a) What is the difference between array and pointer?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 891-892 (ET: N/A)]*

---

## Recursion (Base Case, Recursive Case, Tower of Hanoi)

### What is recursion?
- **Recursion** is a technique where a function **calls itself** to solve a smaller version of the same problem, until it reaches a **base case** that stops the calls.
- GfG definition: "a programming technique where a function calls itself repeatedly until a specific base condition is met."
- An algorithm (or function) that calls itself **directly or indirectly** is called a **recursive algorithm / recursive function**.
- Real-life analogy: Russian dolls. You open a doll, find a smaller doll inside, open it again... until the smallest doll (base case) cannot be opened. Then you put them back together one by one (returning).
- Every correct recursive function needs exactly two parts:
  - **Base case** — the simplest input, answered directly, with **no further recursive call**.
  - **Recursive case** — calls the function again with a **smaller/simpler** input, moving it closer to the base case.

```
  winding down (calls pile up on the stack)      unwinding (values return)

  fact(3)  -> 3 * fact(2)
               |                                 fact(3) returns 3 * 2 = 6   <-- answer
               v                                        ^
            fact(2)  -> 2 * fact(1)                      |
                          |                       fact(2) returns 2 * 1 = 2
                          v                              ^
                       fact(1)  -> BASE CASE ----------> returns 1
```

*Read the left column downwards, then the right column upwards. **Nothing is computed on
the way down** — each call just suspends itself and calls a smaller version, piling a new
**stack frame** on top. Only the **base case** returns an actual value, and the
multiplication happens on the way back **up**.*

*Every recursive function needs two things: a **base case** that returns without
recursing, and a **recursive case that moves towards it**. Omit or never reach the base
case and the frames pile up until the process dies — a **stack overflow**. Note the cost
the diagram makes visible: recursion uses **O(n) stack space** for n calls where the
equivalent loop uses O(1), and it is slower because of the call overhead — but it is far
clearer for naturally recursive problems (factorial, Fibonacci, Tower of Hanoi, tree
traversal, DFS). **Tower of Hanoi with n discs takes 2ⁿ − 1 moves.***
Calls go **down** to the base case, then answers come back **up**, combining on the way.

**Simple GfG example (print levels):**
```c
#include <stdio.h>
void rec(int n) {
    if (n == 6) return;                 /* base case        */
    printf("Recursion Level %d\n", n);
    rec(n + 1);                         /* recursive case   */
}
int main() { rec(1); return 0; }
```
Output: `Recursion Level 1` ... `Recursion Level 5` (stops when n becomes 6).

### How recursion works internally
- Every call is stored on the **call stack**. Each call gets its own **stack frame** holding its local variables, parameters and where to return to (the return address, tracked by the instruction pointer).
- There are two phases: the **descending** phase (going deeper into calls) and the **ascending** phase (returning and combining results).
- If the base case is missing or wrong, recursion never stops and the stack fills up, causing a **stack overflow** (the program terminates abnormally).

**Stack picture for `fact(3)`:**
```
push fact(3)  -> waits for fact(2)
push fact(2)  -> waits for fact(1)
push fact(1)  -> base case, returns 1      (top of stack)
pop  fact(1)  -> fact(2) = 2 * 1 = 2
pop  fact(2)  -> fact(3) = 3 * 2 = 6
pop  fact(3)  -> answer 6
```

### Steps to write any recursive function
1. Decide the **parameter** that gets smaller (n, n/10, n−1, array size).
2. Write the **base case** first (n == 0, n == 1, n < 10, size == 0).
3. Write the **recursive case**: express the answer for n using the answer for a smaller n.
4. Make sure every call moves **towards** the base case.
5. Write the **recurrence relation** if asked.

### Types of recursion
| Type | Idea |
|---|---|
| **Direct** | A function calls itself directly inside its own body |
| **Indirect** | `funcA()` calls `funcB()`, and `funcB()` calls `funcA()` back |
| **Head recursion** | The recursive call happens **first**; work is done on the way back up (e.g. printing happens during the return phase) |
| **Tail recursion** | The recursive call is the **last** action; work is done before the call (more memory-efficient, easier for a compiler to optimise) |
| **Linear recursion** | Only **one** recursive call per call (factorial, sum of digits) |
| **Tree recursion** | The function calls itself **more than once** per call (e.g. Fibonacci `fib(n-1)+fib(n-2)`), branching like a tree |
| **Nested recursion** | A recursive call's argument is **itself** another recursive call |

```c
/* head: prints 1 2 3   (print after the call)  */
void head(int n) { if (n == 0) return; head(n - 1); printf("%d ", n); }
/* tail: prints 3 2 1   (print before the call) */
void tail(int n) { if (n == 0) return; printf("%d ", n); tail(n - 1); }
```
`head(3)` → `1 2 3`; `tail(3)` → `3 2 1`. This difference is a favourite output question.

### Recursion vs iteration
| Aspect | Recursion | Iteration (loop) |
|---|---|---|
| Definition | Function calls itself | A loop repeats a block |
| Stops when | Base case reached | Loop condition false |
| Code length | Often shorter, more elegant | Usually longer |
| Memory | Extra stack frame per call (O(n) stack) | No extra memory per round (O(1)) |
| Speed | Slower (function-call overhead) | Faster |
| Infinite case | Stack overflow (crash) | Infinite loop (CPU busy) |
| Best for | Trees, graphs, divide-and-conquer, naturally recursive problems | Simple repeated counting/summing |

- **Performance of a function that could be non-recursive but is written recursively**: it gives the same answer, but uses **more memory** (one frame per call) and **more time** (call/return overhead); tree-recursive versions like naive Fibonacci can become **exponential** (O(2ⁿ)) instead of linear.

### Classic recursive problems in this bank
- **Factorial**: `fact(n) = n * fact(n-1)`, base case `fact(0) = fact(1) = 1`.
- **Fibonacci**: `fib(n) = fib(n-1) + fib(n-2)`, base cases `fib(0)=0, fib(1)=1` (tree recursion, exponential calls).
- **Sum of digits / reverse a number using recursion**: peel one digit per call.
- **Recurrence relation**: a formula that defines a recursive function in terms of itself, e.g. `F(n) = F(n-1) + n`. A **recursion tree** draws every call as a node to visualise how many times each sub-problem repeats.
- **Tower of Hanoi**: move `n` disks from one peg to another using a helper peg, never placing a larger disk on a smaller one; the recursive idea is "move n-1 disks out of the way, move the biggest disk, move the n-1 disks back on top."
- **Call by value vs reference inside recursion**: since C only has call by value, a recursive function that must change the caller's variable (like a running total) needs a **pointer parameter**, or must **return** the accumulated value up the chain.

### Code bank (with recurrence relations)
**1. Factorial — recursive and iterative**
```c
long fact(int n) {               /* recursive */
    if (n <= 1) return 1;        /* base case: 0! = 1! = 1 */
    return n * fact(n - 1);      /* T(n) = T(n-1) + c  -> O(n) */
}
long factIter(int n) {           /* iterative */
    long f = 1;
    for (int i = 2; i <= n; i++) f *= i;
    return f;
}
/* fact(5) = 5*4*3*2*1 = 120 */
```
Recursive algorithm (pseudocode): `FACT(n): if n <= 1 return 1; else return n × FACT(n − 1)`.

**2. Fibonacci (nth term)**
```c
int fib(int n) {
    if (n == 0) return 0;          /* rule 1 */
    if (n == 1) return 1;          /* rule 2 */
    return fib(n - 1) + fib(n - 2);/* rule 3: F(n) = F(n-1) + F(n-2) */
}
```
- Rules: F(0) = 0, F(1) = 1, F(n) = F(n−1) + F(n−2) for n ≥ 2. Sequence: 0 1 1 2 3 5 8 13 21 34.
- Number of calls for `fib(n)` = 2·F(n+1) − 1. Worked: `fib(4)` → 9 calls; `fib(5)` → 15 calls (not from GfG: formula).
- Time O(2ⁿ) (roughly φⁿ), space O(n).

**3. Sum of digits (3426 → 15)**
```c
int sumDigits(int n) {
    if (n == 0) return 0;               /* base case */
    return n % 10 + sumDigits(n / 10);  /* last digit + rest */
}
```
Trace: 6 + sum(342) = 6 + 2 + sum(34) = 6 + 2 + 4 + sum(3) = 6+2+4+3+sum(0) = **15**.

**4. Number of digits + recursion tree (n = 5396)**
```c
int countDigits(int n) {
    if (n < 10) return 1;
    return 1 + countDigits(n / 10);
}
```
```
countDigits(5396)  -> 1 + countDigits(539)
  countDigits(539) -> 1 + countDigits(53)
    countDigits(53) -> 1 + countDigits(5)
      countDigits(5) -> 1        (base case)
result = 1 + 1 + 1 + 1 = 4
```

**5. Sum 1 + 2 + ... + n**
```c
int F(int n) { if (n == 0) return 0; return F(n - 1) + n; }
```
Recurrence relation: **F(n) = F(n − 1) + n, F(0) = 0** (time T(n) = T(n−1) + O(1) → O(n)). Answer = n(n+1)/2.

**6. Power xⁿ (x real, n positive)**
```c
double power(double x, int n) {
    if (n == 0) return 1;            /* x^0 = 1 */
    return x * power(x, n - 1);      /* x^n = x * x^(n-1) */
}
/* power(2.5, 3) = 15.625 */
```
Faster version: `if n even: p = power(x, n/2); return p*p;` → O(log n).

**7. GCD (Euclid)** — `int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }` → gcd(48, 18) = 6.

**8. Sum of 10 numbers in Python (recursive)**
```python
def rsum(arr, n):
    if n == 0:
        return 0
    return arr[n-1] + rsum(arr, n-1)

nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
print(rsum(nums, len(nums)))   # 55

def fact(n):                   # Python factorial
    return 1 if n <= 1 else n * fact(n - 1)
```

**9. All permutations of a word (backtracking)**
```c
void permute(char *s, int l, int r) {
    if (l == r) { printf("%s\n", s); return; }
    for (int i = l; i <= r; i++) {
        swap(&s[l], &s[i]);        /* fix one character */
        permute(s, l + 1, r);      /* permute the rest  */
        swap(&s[l], &s[i]);        /* undo (backtrack)  */
    }
}
/* "ABC" -> ABC ACB BAC BCA CBA CAB  (n! = 6 strings) */
```

### Tower of Hanoi
- **Rules**: (1) move only one disk at a time; (2) only the top disk of a rod can move; (3) a larger disk may never sit on a smaller one.
- **Algorithm** `TOH(n, from, to, aux)`:
  1. If n == 0, return.
  2. `TOH(n−1, from, aux, to)` — move n−1 disks to the helper rod.
  3. Move disk n from `from` to `to`.
  4. `TOH(n−1, aux, to, from)` — move the n−1 disks onto the big disk.
```c
void toh(int n, char from, char to, char aux) {
    if (n == 0) return;
    toh(n - 1, from, aux, to);
    printf("Disk %d moved from %c to %c\n", n, from, to);
    toh(n - 1, aux, to, from);
}
/* call: toh(3, 'A', 'C', 'B'); */
```
Output for n = 3 (7 moves): `1 A→C, 2 A→B, 1 C→B, 3 A→C, 1 B→A, 2 B→C, 1 A→C`.
- Moves = **2ⁿ − 1** (n=3 → 7, n=4 → 15, n=10 → 1023). Recurrence T(n) = 2T(n−1) + 1. Time **O(2ⁿ)**, space **O(n)**.

### Tracing recursive output questions
- **fun(x, y) with `x + fun(x, y−1)` and base 0** → x × y (fun(4,3) = 12).
- **With `x * fun(x, y−1)` and base 1** → xʸ (fun(4,3) = 64).
- **Counting calls**: draw the tree; count every node, including base-case calls. For a linear function `f(n)` that stops at 0, calls = n + 1. For a function making two calls each time down to depth n, calls = 2ⁿ⁺¹ − 1.
- **Print before vs after the call** decides the order of output (tail vs head).
- **Static variable inside recursion** is shared by all calls (it does not reset).

### Advantages, disadvantages, applications
- **Advantages (GfG)**: shorter code; elegant for Tower of Hanoi and tree traversals; natural for recursive data structures (linked lists, trees).
- **Disadvantages (GfG)**: slower due to call overhead; extra stack space per frame; harder to understand and debug; risk of stack overflow.
- **Applications (GfG)**: tree/graph algorithms (DFS, traversals), maths problems, divide and conquer (merge sort, quick sort, binary search), dynamic programming, postfix-to-infix conversion, searching and sorting.

### Common exam traps & quick MCQ facts
- Algorithm that calls itself directly or indirectly → **recursive algorithm**.
- A function called again and again by itself → **recursion / recursive function**.
- No base case → **stack overflow** (run-time error).
- Recursion uses the **stack** data structure.
- Tower of Hanoi moves = **2ⁿ − 1**; complexity **O(2ⁿ)**.
- Naive Fibonacci is **tree recursion**, O(2ⁿ); factorial is **linear recursion**, O(n).
- 0! = **1**.
- Tail recursion = recursive call is the **last** statement.
- Every recursive program **can** be written iteratively (using a loop and possibly an explicit stack).
- Recursion usually uses **more memory** than iteration.

### How to answer the previous questions
- **"What is recursion? / recursive function with example / explain with example (উদাহরণসহ)"** — definition + base case + recursive case + factorial code + stack picture.
- **"fun(x, y) ... value of fun(4,3)? / what does the function do?"** — expand the calls; name the operation (multiply → 12, power → 64, etc.).
- **"How many function calls will be performed?"** — draw the recursion tree and count every node.
- **"Function called more than one time / calls itself directly or indirectly"** — recursion.
- **Factorial (recursive, iterative, Python, algorithm form)** — use code bank item 1 and the Python `fact`.
- **Fibonacci rules + recurrence / nth term / algorithm** — F(0)=0, F(1)=1, F(n)=F(n−1)+F(n−2); code item 2.
- **Sum of digits by recursion / complete the missing recursive function** — `return n%10 + sum(n/10);` with base `n == 0`.
- **Number of digits + recursion tree for 5396** — code item 4 and its tree (answer 4).
- **F(n) = 1 + 2 + ... + n recursive + recurrence** — code item 5, F(n) = F(n−1) + n.
- **xⁿ with real x** — code item 6 using `double`.
- **Write the given program in recursive way** — find the loop variable, make it the parameter, loop end → base case, loop body → work + recursive call.
- **Permutations of a word** — swap–recurse–swap backtracking (n! outputs).
- **Tower of Hanoi algorithm** — 3-step algorithm, code, n = 3 output, 2ⁿ − 1.
- **Performance of non-recursive function written recursively** — same result, more stack memory, call overhead, possible exponential time.
- **Sum of 10 numbers with Python recursion** — code item 8.
- **Recursion output tracing** — write the call stack; note print position (head/tail) and static variables.

*Source (GfG): C Recursion, Types of Recursion in C, C Program for Tower of Hanoi — https://www.geeksforgeeks.org/c/c-recursion/ , https://www.geeksforgeeks.org/c/types-of-recursion-in-c/ , https://www.geeksforgeeks.org/dsa/c-program-for-tower-of-hanoi/ (call-count formulas and permutation code: not from GfG)*

**Previous MCQ questions:**
- **Consider the function fun (x, y) below. That is the value of fun (4, 3)?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
- **What does the following function do?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
- **When a function is called more than one time that is called?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **How many function calls will be performed to execute the following recursive function?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)]*
- **Consider the following recursive function fun (x,y) . What is the value of fun (4,3) ?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*
- **An algorithm that calls itself directly or indirectly is known as?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*

**Previous Written questions:**
- **(b) What are the rules for calculating the n-th Fibonacci number, and what is the recurrence relation that defines this sequence?** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 339]]*
- **Output programs:** *[BOF Assistant Programmer 2022 compact it 733 (ET: MIST)], [Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)]*
- **Find the Output of following C Program:** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **Find the output of a program:** *[DESCO Assistant Engineer (CSE) 2019 compact it 1117 (ET: BUET)]*
- **What is the output of following program?** *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 compact it 1166 (ET: N/A)]*
- **(a) Microprocessor এবং Microcontroller এর মধ্যে পার্থক্য লিখুন।**
- **Write a C program to find the sum of digits of an integer number using "recursion".** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1338 (ET: N/A)]*
- **What is recursion?** *[BBA Assistant Programmer 12.07.2025 compact it 1432 (ET: BUET)]*
- **Write recursive way below this program:** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 417 (ET: BUET)]*
- **Output find out from recursion:** *[Combined Bank Assistant Programmer 09.02.2024 compact it 298 (ET: BIBM)]*
- **Find the output of following program:**
- **Write a C/C++ program to calculte factorial of N using recursive function.** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 472 (ET: N/A)]*
- **Write the recursive function of the below problem and find the recurrence relation of the function. F(n) = 1+2+3+..........+(n-1)+n** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 472 (ET: N/A)]*
- **(b) Write a program in C using recursion to find the factorial of an integer.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 492 (ET: N/A)]*
- **When a function is called more than one time that is called?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **(খ) উদাহরণসহ recursion ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 619 (ET: N/A)]*
- **(ক) Tower of Hanoi সমস্যাটি সমাধানের জন্যে একটি recursive অ্যালগরিদম লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 622 (ET: N/A)]*
- **Write a recursive algorithm to find the factorial of a positive integer from 1 to N.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 674 (ET: N/A)]*
- **What do you mean by recursion? Calculate factorial function using recursion with C programming code.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 679 (ET: N/A)]*
- **Write a program with a recursive function that shows the sum of its digits. For example, input =3426, output will be 3+4+2+6=15.** *[GTCL Assistant Engineer (CSE) 2022 compact it 684 (ET: BUET)]*
- **(a) Write down a recursive function to find out number of digits is an integer number (n). Draw the recursion tree when n= 5396.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 690 (ET: N/A)]*
- **(খ) Recursion কি? Recursion পদ্ধতিতে একটি Integer সংখ্যার Factorial নির্ণয়ের জন্য C-Language এ একটি Program লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 767 (ET: N/A)]*
- **Given an integer number the following C program finds the sum of the digits of the number using recursion. You need to complete the recursive function in the following program. So that it does the intended task.** *[BTCL Assistant Manager (Technical) 2021 compact it 764 (ET: BUET)]*
- **(b) Write down a pseudocode/program to generate all possible permutation for a given word.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 793 (ET: N/A)]*
- **Paython এ Recursive function ব্যবহার করে একটি ধনাত্মক সংখ্যার factorial মান বের করার function লিখ?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 866 (ET: BUET)]*
- **Write a program in C/Java to find out the factorial of a number using recursion also write its iterative program.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 915 (ET: N/A)]*
- **১. পাইথন প্রোগ্রামিং এর রিকার্সিভ ফাংশন ব্যবহার করে ১০টি সংখ্যার যোগফল বের করার প্রোগ্রাম লিখ।** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 946 (ET: BUET)]*
- **(ii) Recursion কী? Recursion পদ্ধতির একটি Simple C-programming এর Code লিখুন।** *[BPSC Assistant Network Engineer 2020 compact it 954 (ET: N/A)]*
- **Usually, recursion involves a function calling itself until specified condition is met and it is very useful to find out the factorial. Write a recursive algorithm to find the factorial of a number.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 985 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **What is recursive function? Give an example of recursive function.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1152 (ET: KUET)]*
- **Write Algorithm of Fibonacci series.** *[Palli Sanchay Bank Programmer 2018 compact it 1171-1172 (ET: N/A)]*
- **Write the performance of a non-recursive function which is written in recursive way.** *[Agrani Bank Ltd. Officer (ICT) 2017 compact it 1224 (ET: N/A)]*
- **Write a program in C with recursive function to compute the value $X^n$ where n is a positive integer and x has real value.** *[Multiple Ministry Assistant Programmer 2017 compact it 1235-1236 (ET: N/A)]*
- **a) Using recursion, develop a computer program to find the n-th Fibonacci number using this rule. [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 340]]*
