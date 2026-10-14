# C Programming — Hand Note

Source: `all-previous-year-answer/written-answers/c-programming.md` and `all-previous-year-answer/mcq-answers/c-programming.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Loops & Control Statements (for, while, do-while, if-else, switch, break/continue) (22, 110)](#loops--control-statements-for-while-do-while-if-else-switch-breakcontinue-22-110)
2. [Output Tracing & Control Flow (36, 57)](#output-tracing--control-flow-36-57)
3. [Operators, Data Types, Precedence & Type Conversion (44, 32)](#operators-data-types-precedence--type-conversion-44-32)
4. [Arrays & Multidimensional Arrays (1D, 2D matrices) (9, 49)](#arrays--multidimensional-arrays-1d-2d-matrices-9-49)
5. [Recursion (Base Case, Recursive Case, Tower of Hanoi) (6, 34)](#recursion-base-case-recursive-case-tower-of-hanoi-6-34)
6. [Functions, Parameters & Call by Value/Reference (5, 15)](#functions-parameters--call-by-valuereference-5-15)
7. [Strings & String Library Functions (0, 20)](#strings--string-library-functions-0-20)
8. [Pointers, Pointer Arithmetic & Dynamic Memory Allocation (11, 9)](#pointers-pointer-arithmetic--dynamic-memory-allocation-11-9)
9. [Algorithms, Flowcharts & Pseudocode (1, 17)](#algorithms-flowcharts--pseudocode-1-17)
10. [Storage Classes (auto, static, register, extern) & Variable Scope (5, 3)](#storage-classes-auto-static-register-extern--variable-scope-5-3)
11. [Structures & Unions (struct, union, nested structures, self-referential) (2, 6)](#structures--unions-struct-union-nested-structures-self-referential-2-6)
12. [File Handling in C (fopen, fread/fwrite, fseek) (0, 4)](#file-handling-in-c-fopen-freadfwrite-fseek-0-4)

# TOPIC which may come in future exam

1. [Function Pointers & Callback Functions](#function-pointers--callback-functions-0-0)
2. [Preprocessor Directives & Macros (#define, #include, conditional compilation)](#preprocessor-directives--macros-define-include-conditional-compilation-0-0)
3. [typedef & Enumerations (enum)](#typedef--enumerations-enum-0-0)
4. [Self-Referential Structures & Linked Lists in C](#self-referential-structures--linked-lists-in-c-0-0)
5. [Bitwise Operators & Bit Manipulation](#bitwise-operators--bit-manipulation-0-0)
6. [extern, Linkage & Multi-File C Programs](#extern-linkage--multi-file-c-programs-0-0)
7. [Type Casting & Implicit/Explicit Conversion](#type-casting--implicitexplicit-conversion-0-0)
8. [Standard I/O: Format Specifiers, printf/scanf Formatting](#standard-io-format-specifiers-printfscanf-formatting-0-0)
9. [Error Handling in C (errno, perror, exit, assert)](#error-handling-in-c-errno-perror-exit-assert-0-0)
10. [Command Line Arguments & Environment Variables (argc, argv, getenv)](#command-line-arguments--environment-variables-argc-argv-getenv-0-0)

---

## Loops & Control Statements (for, while, do-while, if-else, switch, break/continue) (22, 110)

### Why loops exist
- A **loop** repeats a block of code while a condition stays true, so we do not write the same statement again and again.
- Real-life analogy: a teacher calls roll numbers 1 to 60. She does not write 60 separate instructions; she says "call the next number until 60 is reached". That is a loop.
- C gives three loops: **for**, **while**, **do-while**. It also gives **if-else** and **switch** to choose between paths, and **break / continue / goto** to change the normal flow.
- Loops + decisions are the base of **structured programming** (sequence, selection, iteration). Iteration = repetition = looping.

![Loops in C: entry-controlled loops are for and while with their syntax shown, and the exit-controlled loop is do-while](images/c-loops-gfg.webp)

*The split that every loop question turns on. **Entry-controlled (`for`, `while`)** test the condition **before** the body, so if the condition is false at the start the body runs **zero times**. **Exit-controlled (`do-while`)** tests it **after**, so the body **always runs at least once** — and note the semicolon: `}while(condition);`. That is why `do-while` is the right choice for a menu that must be shown before the user can choose to quit. Use **`for`** when you know the number of iterations in advance (all three parts — initialisation, condition, update — sit in one line), **`while`** when you do not. All three parts of `for` are **optional**, so `for(;;)` is an infinite loop, as is `while(1)`. The two controls that go with them: **`break` leaves the loop entirely**, while **`continue` skips the rest of this iteration and jumps to the next one** — and in a `for` loop `continue` still runs the update expression, which is the detail that catches people out. (Diagram: GeeksforGeeks, "C Loops".)*
The diagram splits loops by *when* the condition is checked, plus the two jump statements that change loop flow.

### Control statements at a glance
| Group | Statements | Job |
|---|---|---|
| Selection (decision) | `if`, `if-else`, `else if` ladder, nested `if`, `switch`, `?:` | Choose one path |
| Iteration (loop) | `for`, `while`, `do-while` | Repeat a block |
| Jump | `break`, `continue`, `goto`, `return` | Jump out / skip / go to a label |

### for loop
- **Entry-controlled**: the condition is checked **before** the body runs.
- Syntax: `for (initialization; condition; update) { body }`.
- Parts: **initialization** (runs once), **condition** (checked every round), **update** (runs after each round).
- Example: `for (i = 1; i <= 5; i++) printf("%d ", i);` → prints `1 2 3 4 5`.

**How a for loop runs (step by step):**
1. Initialization runs **once** (`i = 1`).
2. Condition is tested (`i <= 5`). If false → leave the loop.
3. Body runs.
4. Update runs (`i++`).
5. Go back to step 2.

```
   init
    |
    v
 +-> condition --false--> exit
 |      | true
 |      v
 |     body
 |      |
 +---- update
```

- All three parts are **optional**: `for(;;)` is legal and is an infinite loop (the empty condition is treated as true).
- Several variables are allowed with the comma operator: `for (i = 0, j = 10; i < j; i++, j--)`.
- A semicolon right after the header makes an **empty body**: `for(i=0;i<5;i++);` runs 5 times doing nothing, then the next line runs once (classic trap).
- Invalid forms (MCQ "which for loop is invalid?"): using commas instead of semicolons (`for(i=0, i<5, i++)`), or only one semicolon (`for(i=0; i<5)`). The header must always have **exactly two semicolons**.

### while loop
- Also **entry-controlled**. Initialization and update are written separately, outside the loop.
- Syntax: `while (condition) { body }`.
- Good when the number of repeats is not known in advance (e.g. read until a special input, or until a number becomes 0 while extracting digits).

```c
#include <stdio.h>
int main() {
    int i = 0;
    while (i <= 5) {      /* condition checked first */
        printf("%d ", i + 1);
        i++;              /* update, written by us   */
    }
    return 0;
}
```
Output: `1 2 3 4 5 6` (i goes 0..5, that is 6 rounds; `i+1` is printed).

### do-while loop
- **Exit-controlled** (post-tested): the condition is checked **after** the body runs, so the body always runs **at least once**.
- Syntax: `do { body } while (condition);` — note the **semicolon** after `while(...)`.
- Classic use: menu-driven programs, where the menu must show at least one time; input validation ("ask again until the input is valid").

```c
#include <stdio.h>
#include <stdbool.h>
int main() {
    bool c = false;
    do {
        printf("This is loop body.");
    } while (c);      /* false, but body already ran once */
    return 0;
}
```
Output: `This is loop body.` — printed once even though the condition is false.

### for vs while vs do-while
| Point | for | while | do-while |
|---|---|---|---|
| Condition checked | Before | Before | After |
| Type | Entry-controlled / pre-test | Entry-controlled / pre-test | Exit-controlled / post-test |
| Runs at least once? | No | No | **Yes** |
| Semicolon after condition | No | No | **Yes** `while(c);` |
| Init / update place | Inside header | Outside | Outside |
| Best for | Known repeat count | Unknown repeat count | Menu / validate-input style |

**Converting for → while (asked as "write the equivalent while loop"):**
```c
/* for version */
for (i = 1; i <= n; i++) sum += i;

/* while version */
i = 1;               /* init moves above      */
while (i <= n) {     /* condition stays       */
    sum += i;
    i++;             /* update moves to end   */
}
```

### Counting iterations (MCQ "how many times will the loop run?")
- `for (i = a; i < b; i++)` runs **b − a** times.
- `for (i = a; i <= b; i++)` runs **b − a + 1** times.
- `for (i = 0; i < n; i++)` gives indexes 0..n−1; the **same range** is `for (i = n-1; i >= 0; i--)` (only order changes). `for(i=1;i<=n;i++)` gives 1..n — a different range.
- Step of 2: `for (i = 0; i < 10; i += 2)` → 0,2,4,6,8 → 5 times.
- Doubling: `for (i = 1; i < n; i *= 2)` → about log2(n) times.

### Nested loops
- A loop **inside** another loop. The inner loop finishes completely for every single round of the outer loop.
- Total rounds = outer count × inner count (for rectangle shapes). Example: outer 3, inner 2 → 6 prints.
- Used for patterns, matrices, and multiplication-table style problems. Example: printing a number triangle uses an outer loop for rows and an inner loop for columns in that row.

```c
for (int i = 0; i < 3; i++)
    for (int j = 0; j < 2; j++)
        printf("i = %d, j = %d\n", i, j);
```
Output: `i=0,j=0`, `i=0,j=1`, `i=1,j=0`, `i=1,j=1`, `i=2,j=0`, `i=2,j=1` (6 lines).

**Floyd's triangle (n = 5 rows)** — a common written question:
```c
int n = 5, k = 1;
for (int i = 1; i <= n; i++) {          /* rows            */
    for (int j = 1; j <= i; j++)        /* i numbers in row i */
        printf("%d ", k++);
    printf("\n");
}
```
Output:
```
1
2 3
4 5 6
7 8 9 10
11 12 13 14 15
```

### Infinite loops
- A loop whose condition never becomes false: `for(;;)`, `while(1)`, `do{...}while(1)`.
- Common **accidental** infinite loop: forgetting to update the loop variable, or using an `unsigned int` that can never go below 0 (so `while(u > 0)` after `u--` never stops at 0 the way a signed int would — it wraps around to a huge positive number instead).
- With `int i = 0;` → `while(i = 0)` is **not** infinite (assignment gives 0 = false, body never runs), but `while(i = 1)` and `while(i == 0)` (without changing i) are infinite.
- How to stop `for(;;)`: use **break** (or `return`, `exit()`, `goto` to a label outside).

### if-else and switch
- **if-else** tests a condition and picks one branch; **else if** chains test several conditions in order.
- Format:
```c
if (condition) {
    /* runs when condition is true (non-zero) */
} else {
    /* runs when condition is false (zero)    */
}
```
- In C, any **non-zero** value is true and **0** is false. So `if(-1)` is true.
- **Nested if**: an if inside another if. A dangling `else` always matches the **nearest unmatched if**.
- **Ternary operator** `cond ? x : y` is a short if-else. Example: `max = (a > b) ? a : b;`
- **switch** picks one branch out of many based on **one integer/character value**:
```
switch (expression) {
    case value1: ...; break;
    case value2: ...; break;
    default: ...;
}
```
- **break** ends the switch after a matching case; without it, execution **falls through** into the next case(s).
- A switch expression must be an **int or char** type — using a `float` in a switch is a compile error (a common trick question). Strings (`char*`) and ranges also cannot be checked.
- **default** runs when no case matches; it is optional and can be written anywhere (usually last).
- Case labels must be **constant** and **unique** (`case x:` with a variable is an error; duplicate `case 2:` is an error).

**How switch works (GfG steps):**
1. The switch expression is evaluated.
2. Its value is compared with each case label.
3. On a match, that case's code runs.
4. If no case matches, `default` runs (if present).
5. On `break`, control leaves the switch.
6. Without `break`, execution continues into the following cases (fall-through).

**Fall-through example:**
```c
int var = 2;
switch (var) {
    case 1: printf("Case 1\n");
    case 2: printf("Case 2\n");
    case 3: printf("Case 3\n");
    case 4: printf("Case 4");
}
```
Output: `Case 2`, `Case 3`, `Case 4` (starts at the match, runs everything below).

**Converting if-else to switch (vowel check):**
```c
/* if (ch=='A' || ch=='E' || ch=='I' || ch=='O' || ch=='U') */
switch (ch) {
    case 'A': case 'E': case 'I': case 'O': case 'U':
        printf("Vowel");      /* fall-through groups many labels */
        break;
    default:
        printf("Consonant");
}
```

### if-else vs switch
| Point | if-else | switch |
|---|---|---|
| Tests | Any condition (`>`, `<`, `&&`, ranges, float) | Only equality with constant int/char values |
| Data types | int, float, double, char, pointers | int, char, enum only |
| Many fixed choices | Long ladder, harder to read | Cleaner, often faster (jump table) |
| Fall-through | No | Yes, if `break` is missing |

- **Can every if-else become a switch?** **No.** Range checks (`if (marks >= 80)`), float comparisons and compound conditions (`a > b && c < d`) cannot be written as plain case labels. But every switch **can** be written as an if-else ladder.

### break vs continue
| Aspect | break | continue |
|---|---|---|
| Effect | Exits the **whole** loop (or switch) immediately | Skips the rest of *this* round, jumps to the next round |
| Works in switch? | Yes | **No** — continue only works inside a loop |
| Works in for/while/do-while? | Yes | Yes |
| In nested loops | Leaves only the **innermost** loop | Affects only the innermost loop |
- Example: in a loop `for(i=0;i<5;i++)`, `break` at `i==3` gives output `0 1 2`; `continue` at `i==3` gives `0 1 2 4` (3 is skipped, loop still finishes).
- **goto** jumps to a label: `goto skip; ... skip: printf("...");`. It works, but it makes code hard to read, so structured programming avoids it.
- In a `for` loop, `continue` jumps to the **update** part; in `while`/`do-while`, it jumps to the **condition**.

### Ready-made loop programs (most asked)
**1. Even or odd**
```c
if (n % 2 == 0) printf("Even"); else printf("Odd");
```
**2. Leap year** — divisible by 400, or divisible by 4 but not by 100.
```c
if ((y % 400 == 0) || (y % 4 == 0 && y % 100 != 0)) printf("Leap year");
else printf("Not leap year");
```
**3. Prime numbers from 1 to n**
```c
for (int num = 2; num <= n; num++) {
    int isPrime = 1;
    for (int d = 2; d * d <= num; d++)   /* test up to square root */
        if (num % d == 0) { isPrime = 0; break; }
    if (isPrime) printf("%d ", num);
}
```
For n = 20 the output is `2 3 5 7 11 13 17 19`.

**4. Factorial** — `long f = 1; for (i = 1; i <= n; i++) f *= i;` → 5! = 120.

**5. Fibonacci (first 10 terms)**
```c
int a = 0, b = 1, c;
for (int i = 1; i <= 10; i++) {
    printf("%d ", a);
    c = a + b; a = b; b = c;
}
```
Output: `0 1 1 2 3 5 8 13 21 34`.

**6. Reverse a number / sum of digits / palindrome / Armstrong** — all use the digit-peeling loop:
```c
int n = 1234, rev = 0, sum = 0, d;
while (n > 0) {
    d = n % 10;          /* last digit        */
    rev = rev * 10 + d;  /* build reverse     */
    sum += d;            /* add digit         */
    n /= 10;             /* drop last digit   */
}
/* rev = 4321, sum = 10 */
```
- Palindrome: compare `rev` with the original number (1221 → 1221 → palindrome; 3456 → 6543 → not).
- Armstrong (3-digit): sum of cubes of digits equals the number (153 = 1+125+27).
- Sum of digits until single digit (12345 → 15 → 6): repeat the loop while `sum > 9`, or use the shortcut `1 + (n - 1) % 9` for n > 0.

**7. GCD/HCF and LCM** (Euclid):
```c
int a = 12, b = 18, x = a, y = b, t;
while (y != 0) { t = y; y = x % y; x = t; }
/* gcd = x = 6, lcm = a*b/gcd = 36 */
```
**8. Swap without third variable**: `a = a + b; b = a - b; a = a - b;` (or `a ^= b; b ^= a; a ^= b;`).

**9. Series sums** — keep a running term:
- `1 + 2 + ... + n` → `sum += i` (or formula n(n+1)/2; for 100 → 5050).
- `1² + 2² + ... + n²` → `sum += i*i` (formula n(n+1)(2n+1)/6).
- `1³ + ... + n³` → (n(n+1)/2)².
- `1 + 1/2 + ... + 1/n` → `sum += 1.0 / i` (use `1.0`, not `1`, to avoid integer division).
- `1 + 2 + 4 + 7 + 11 + ...` → the gap grows by 1: `term += i` each round.
- `e^x = 1 + x/1! + x²/2! + ...` → `term = term * x / i; sum += term;`
- `x − x³/3! + x⁵/5! − ...` (sin x) → `term = -term * x * x / ((2*i) * (2*i + 1));`
- AP sum = n/2 × (2a + (n−1)d); GP sum = a(rⁿ − 1)/(r − 1) for r ≠ 1.

**10. Quadratic equation ax² + bx + c = 0**
```c
double d = b*b - 4*a*c;
if (d > 0)       { r1 = (-b + sqrt(d)) / (2*a); r2 = (-b - sqrt(d)) / (2*a); }
else if (d == 0) { r1 = r2 = -b / (2.0*a); }
else             { printf("Imaginary roots"); }
```
(include `<math.h>`; link with `-lm` on Linux).

### Advantages and disadvantages of loops
| Advantages | Disadvantages / risks |
|---|---|
| Less code, no repetition | Wrong condition → infinite loop |
| Easy to change the repeat count | Off-by-one errors (`<` vs `<=`) |
| Works with arrays, files, input streams | Deep nesting is slow (O(n²), O(n³)) and hard to read |

### Common exam traps & quick MCQ facts
- Control statement that runs **at least once** → **do-while** (exit-controlled).
- Loop best for **menu selection** → **do-while**.
- Keyword that skips the rest of a round and goes to the next → **continue**.
- Keyword that exits a loop immediately (C-তে loop থেকে তৎক্ষণাৎ বের হওয়া) → **break**.
- `for(;;)` is infinite; stop it with **break** (or return/exit/goto).
- `switch` cannot test **float, double, strings or ranges**; only int, char, enum constants.
- `continue` cannot be used inside a `switch` alone (only inside a loop).
- Missing `break` in switch → **fall-through**.
- `for(i=0;i<n;i++)` and `for(i=n-1;i>=0;i--)` cover the **same index range** 0..n−1.
- A `;` right after `for(...)` or `while(...)` creates an empty loop body.
- `scanf` needs `&` for int/float/char variables, but **not** for a char array (string) like `char name[20]` — the array name is already an address.
- `c = c ? c = 2 : a = 0;` with a=2, c=1 → c is true, so `c = 2` runs; final **a = 2, c = 2** (some compilers reject it as an lvalue error; the intended answer is a=2, c=2).
- Examples of iteration in C: `for`, `while`, `do-while` (not `if`/`switch`).
- Keywords of structured programming: **sequence, selection (if/switch), iteration (for/while/do-while)**; `goto` is avoided.
- Separate `if` statements (not `else if`) can make **more than one** message print.

### Common exam patterns in this bank
- "Write a program to..." questions that print numbers, sums, prime numbers, factorials, Fibonacci, reverse a number, or a triangle pattern are almost always solved with a `for` or `while` loop plus an `if` for a condition (like checking divisibility for primes).
- **Independent if-statements vs if-else-if**: if a program uses several separate `if` statements (not `else if`), **more than one branch can run**, which surprises students expecting only one message to print.

### How to answer the previous questions
- **"Find output / how many times will the loop iterate?"** — make a trace table (i, condition, output) round by round; use the b − a (+1) rule; watch for `;` after the header and missing `break`.
- **"Which for loop statement is invalid?"** — pick the one that does not have exactly two semicolons in the header.
- **"Which for loop has the same index range as for(i=0;i<n;i++)?"** — `for(i=n-1;i>=0;i--)` (0..n−1 in reverse).
- **"Which is not an infinite loop (int i=0)?"** — the one whose condition becomes 0, e.g. `while(i = 0)` or a loop that updates i towards the limit.
- **do-while statements / runs at least once / menu selection** — do-while, exit-controlled, needs `;` at the end.
- **continue / break / terminate for(;;)** — continue skips to the next round; break leaves the loop; `for(;;)` ends with break.
- **What cannot be checked in switch-case?** — float/double values, strings, ranges.
- **c=c? c=2:a=0;** — evaluate the condition first; only the chosen branch runs → a=2, c=2.
- **scanf without '&'** — a string / char array.
- **Keywords of structured programming / example of iteration** — sequence, selection, iteration; for/while/do-while.
- **while vs do-while difference / syntax** — use the comparison table above and write both syntaxes.
- **Explain different forms of looping statements** — define for, while, do-while with syntax, flow diagram, one example each, and the comparison table; mention nested and infinite loops.
- **Convert if-else to switch / can all if-else be switch?** — use the vowel example; answer "No" for ranges/floats/compound conditions.
- **if-else format + series 1+3+5+...+n** — write the if-else syntax, then `for(i=1;i<=n;i+=2) sum+=i;`.
- **Even/odd, leap year, largest of 3 or 4 numbers, second largest of 3** — use if-else ladders (`max = a; if(b>max) max=b; ...`); for second largest, compare pairwise and keep the middle value.
- **Prime check / primes 1..n / first 100 primes / count primes** — nested loop with divisor test up to √n and a counter.
- **Factorial, Fibonacci, GCD, LCM, reverse, sum of digits, digit occurrence, palindrome, Armstrong, perfect number** — use the ready-made programs above (perfect: sum of proper divisors `for(d=1;d<n;d++) if(n%d==0) s+=d;` equals n, e.g. 6, 28).
- **Series sums (e^x, sin x, 1/n, squares, cubes, alternating ± n², n×(2n+1), 1/(i(i+1)), i/i!, 1+(1+2)+..., AP, GP, 1!+2!+...)** — loop with a running `term` and `sum`; use `double` and `1.0` for fractions; for alternating sign multiply by −1 each round.
- **Quadratic equation, circle area/perimeter, line length, polygon interior angle, weekly pay, tax slabs, meter-unit filter** — read inputs, apply formula (`area = 3.1416*r*r`, `len = sqrt((x2-x1)²+(y2-y1)²)`, interior angle = (n−2)×180/n → 140° for n = 9, pay = wage×hours + overtime×1.5×wage), use if-else for slabs.
- **Pattern printing (Floyd's triangle, 1234 → pattern, star pyramids)** — outer loop for rows, inner loop for columns; for a digit pattern, convert the number with `%10` and `/10` or print prefixes of it.
- **Data types in C / formatted I/O / %d meaning** — see the Operators & Data Types and Standard I/O topics; `%d` prints/reads a signed decimal int, `scanf` takes input from the keyboard.
- **Complexity of a loop program** — single loop O(n), nested loops O(n²), halving/doubling loops O(log n).

*Source (GfG): Loops in C, Switch statement in C, Difference between break and continue statement in C, do...while loop in C — https://www.geeksforgeeks.org/c/c-loops/ , https://www.geeksforgeeks.org/c/c-switch-statement/ , https://www.geeksforgeeks.org/c/difference-between-break-and-continue-statement-in-c/ , https://www.geeksforgeeks.org/c/c-do-while-loop/*

**Previous MCQ questions:**
- **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **How many times will loop iterate?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*
- **What will be the output of the following “C” code fragment?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
- **Which for loop statement is invalid?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
- **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
- **Which of the following statements about the "do while" loop is correct?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*
- **Which for loop has range of similar indexes of 'i' used in for (i = 0; i < n; i++)?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **Consider int i=0; Then which of the following is not an infinite loop?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
- **Which keyword is used to skip the rest of a loop and carry on from the top of the loop again?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
- **What can be used to terminate for(;;)?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **The ________ loop is especially useful when you process a menu selection?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*
- **C programming Language এ কোনো loop থেকে তৎক্ষণাৎ বের করার জন্য উল্লেখিত কোনটি ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*
- **Which Control statement can be executed at least once?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*
- **Which of the following cannot be checked in a switch-case statement?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*
- **Which control statement can be executed at least once?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*
- **What is an example of iteration in C?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*
- **What are the final values of a and c in the following C statement? (initialize value a=2, c=1) c=c? c=2:a=0;** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*
- **Which of the following doesn’t require an ‘&’ for the input in scanf ( ) ?** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*
- **Which are the keywords of structured programming?** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*
- **Which for loop has range of similar indexes of ‘i’ used in for(i=0; i<n; i++)?[ for(i=0; i<n; i++) লুপের সমান ইনডেক্স রেঞ্জ নিচের কোন লুপটিতে ব্যবহৃত হয়েছে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*

**Previous Written questions:**
- **Write a C program to check the number in EVEN or ODD.** *[BCC CA Monitoring System Project 2021 compact it 830 (ET: N/A)], [BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*
- **Write a C/Java program to determine if a given year is a leap year nor not.** *[DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1440 (ET: BUET)]*
- **Write a structured program (in C or Python) that takes an integer input n and prints the sum of all even numbers from 1 to n.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1423 (ET: E-Zone)]*
- **(a) Difference between a while loop and do-while loop.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1446 (ET: N/A)]*
- **Write down a program is any high level language to read an integer and display a pattern like below. For example, if the given integer number is 1234, then the following pattern will be printed.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1354 (ET: N/A)]*
- **Write a C/Java program to check Armstrong number or not.** *[BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)], [BREB Assistant Programmer (AP) 21.02.2025 compact it 1334 (ET: N/A)]*
- **Write a program from the following series: $e^x = 1 + \frac{x}{1} + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots$** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 316 (ET: N/A)]*
- **Write a C program to find sum of: $X - \frac{X^3}{3!} + \frac{X^5}{5!} - \frac{X^7}{7!} \dots N$** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 397 (ET: BUET)]*
- **Salary Range and Tax Calculation are given:**
- **Write a C program find prime number 1 to n.** *[NSDA Assistant Maintenance Engineer 11.05.2024 compact it 384 (ET: N/A)]*
- **Write a program in any language to find the prime numbers between 1.......n, where n is taken as user input.**
- **Write a Program Prime number print from 1 to n.** *[Combined Bank Assistant Programmer 09.02.2024 compact it 294 (ET: BIBM)]*
- **Write a Program Floyds triangle n=5**
- **Write a C Program Find sum of the series: 1+2+4+7+11+..........+N** *[Combined Bank Assistant Programmer 09.02.2024 compact it 295 (ET: BIBM)]*
- **Write a C program: ax^2+bx+c=0** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 390 (ET: BUET)]*
- **Write a program that take a number as input and output should be sum of digits of that number using python/C also draw its flow chart.** *[BKSP Assistant Programmer 13.07.2024 compact it 1457 (ET: N/A)]*
- **Find the output from the following: take input and looks the output:**
- **Given a code with a variable value "a=85" and finds its output a=85**
- **(ক) C ভাষায় ব্যবহৃত বিভিন্ন ধরনের Data Type বর্ণনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 407 (ET: N/A)]*
- **(খ) একটি ধনাত্মক পূর্ণ সংখ্যার Factorial নির্ণয়ের C program লিখুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 408 (ET: N/A)]*
- **Write a program swap two numbers without using 3rd variable.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 501 (ET: N/A)]*
- **Write a program for following sequence and analyze complexity of the program** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 522 (ET: MIST)]*
- **Write a C/C++ program to count the prime number up to N.** *[Sheikh Kamal IT Training & Incubation Center Assistant Programmer/Instructor 04.08.2023 compact it 599 (ET: N/A)]*
- **Write a C/C++ program for check out a leap year program.** *[Sheikh Kamal IT Training & Incubation Center Assistant Programmer/Instructor 04.08.2023 compact it 599 (ET: N/A)]*
- **Write a Program:** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 506 (ET: N/A)]*
- **Find the output of the following program including time and space complexity.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 542 (ET: MIST)]*
- **Write a program find prime number between 1 to 100?** *[NPCBL Executive Trainee (Software) 26.05.2023 compact it 499 (ET: IBA)]*
- **Write a C program sum of 1 to 100.** *[Mongla Port Authority Assistant Programmer 2023 compact it 571 (ET: N/A)]*
- **Write a Program:** *[DESCO Assistant Engineer 20.05.2023 compact it 579 (ET: DESCO)]*
- **Write a C program to print the following pattern:**
- **Write a C code that show factorial of a number.** *[BITAC Assistant Programmer 27.10.2023 compact it 561 (ET: BUTEX)]*
- **Given two integers A and B as input write a program to compute the least common multiple of A and B.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 436 (ET: BIBM)]*
- **(খ) প্রথম দশটি Fibonacci number প্রদর্শনের জন্য একটি C program লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 601 (ET: N/A)]*
- **Write a C program: x - \frac{x^3}{3} + \frac{x^5}{5} - \dots** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 650 (ET: BUET)]*
- **C program to find sum of odd numbers from 1 to n.** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 656 (ET: N/A)]*
- **Determine whwther a given number is prime or not?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 682 (ET: N/A)]*
- **Determine even or odd numbers.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 684 (ET: N/A)]*
- **Write a C/C++ program to find out the prime from 1 to N.** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 718 (ET: N/A)]*
- **Write a C/C++ program to find the reverse number of a number.** *[CAAB Programmer 2022 compact it 721 (ET: N/A)]*
- **Write a C/C++ program to find the HCF.** *[CAAB Programmer 2022 compact it 721 (ET: N/A)]*
- **Write a C/C++ program to find the sum of digits.** *[CAAB Assistant Programmer (AP) 2022 compact it 725 (ET: N/A)]*
- **(ক) নিচের সিরিজ টি ক্যালকুলেটর এবং প্রিন্ট করার জন্য একটি C Program লিখুন। 1 + 2 + 3 + \dots + 100** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 776 (ET: N/A)]*
- **(b) Write a program in C/C++/Java to identify the largest number of given 3 numbers.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 791 (ET: N/A)]*
- **(b) Write down a program in C language that will find the maximum of four integer gives as inputs.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 804 (ET: N/A)]*
- **Write a programme in C/C++/Java what finds sum of digits of a number until sum becomes single digit, simple input/output is: Input: 12345 Output: 6** *[RAKUB Programmer (PO) 12.10.2021 compact it 844 (ET: N/A)], [Sonali Bank Ltd. Officer IT 2021 compact it 908 (ET: N/A)]*
- **Pattern this print using C++ program-** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 862 (ET: BUET)]*
- **(i) Write a C/C++ program up to series n: \frac{1}{2\times 3} + \frac{2}{3\times 4} + \frac{3}{4\times 5} \dots\dots\dots\dots\dots** *[NESCO Assistant Manager (ICT) 2021 compact it 907 (ET: BUET)]*
- **Write a C program to compute the perimeter and area of a circle with a given radius.** *[Sonali Bank Ltd. Officer IT 2021 compact it 909-910 (ET: N/A)]*
- **A হলো মিটার নং, B হলো ব্যবহৃত ইউনিট। 300 ইউনিটের বেশী তাদের মিটার নং এবং ইউনিটের যোগফল বের কর।** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 912 (ET: BUET)]*
- **Write the code for second highest maximum from given three number in c/c++.** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 920-921 (ET: N/A)]*
- **Write a simple output C program to check odd-even number.** *[BMA Signal Assistant Engineer (Computer) 2021 compact it 932 (ET: BUET)]*
- **Write a C program for prime numbers between 1 to N.** *[BMA Signal Assistant Engineer (Computer) 2021 compact it 932 (ET: BUET)]*
- **Write a program for the following series: 1^2+2^2+3^2+4^2+\dots\dots\dots\dots+N^2** *[BREB Junior Assistant Manager (ICT) 2021 compact it 948 (ET: N/A)]*
- **(i) Formatted Input/Output Statement কাকে বলে? Key-Board থেকে কিভাবে input নেয়া যায়? %d এর অর্থ কী?** *[BPSC Assistant Network Engineer 2020 compact it 954-955 (ET: N/A)]*
- **(ii) if......else statement এর format লিখ। 1+3+5+7+\dots+n সিরিজটির যোগফল নির্ণয়ের জন্য C-language এ একটি প্রোগ্রাম লিখ।** *[BPSC Assistant Network Engineer 2020 compact it 955 (ET: N/A)]*
- **An employee’s total weekly pay is calculated by multiplying the hourly wage and number of regular hours plus any overtime pays which in turn is calculated as total overtime hours multiplied by 1.5 times the hourly wage. Write a program that takes as inputs the hourly wage, total regular hours, and total overtime hours and prints an employee’s total weekly pay.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 985 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **Write a C program: 1+2^n+3^n+4^n+\dots\dots\dots\dots+n^n (where n>0).** *[NACTAR Assistant Instructor (ICT) 2020 compact it 990-991 (ET: N/A)]*
- **0 থেকে n সংখ্যক পর্যন্ত Fibonacci Series লেখার জন্য প্রোগ্রাম লিখুন।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1040-1041 (ET: DPI)]*
- **Write a program in C to find the sum of following series: $1^2+2^2+3^2+\dots\dots\dots\dots+n^2$** *[Bangladesh Competition Commission Programmer 2019 compact it 1061 (ET: DU)]*
- **A prim number is a number that is evenly divided by only 1 and itself. Write a program to your favorite language to print the first 100 prime numbers.** *[Bangladesh Competition Commission Programmer 2019 compact it 1062 (ET: DU)]*
- **(গ) Array processor কী? $1+\frac{1}{2}+\frac{1}{3}+\dots\dots\dots\dots+\frac{1}{N}$ ধারাটির যোগফল নির্ণয়ের জন্য C ভাষায় একটি প্রোগ্রাম লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1072-1073 (ET: N/A)]*
- **(খ) $ax^2+bx+c=0$ সমীকরণটির x চলকের মান নির্ণয়ের জন্য C প্রোগ্রামিং ল্যাঙ্গুয়েজে একটি কোড লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1084-1085 (ET: N/A)]*
- **What is the equivalant code of the following statement in while loop format?** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1107 (ET: AUST)]*
- **(a) Write a Java/C program to find the sum of the following series? $\frac{1}{1!} + \frac{2}{2!} + \frac{3}{3!} + \dots\dots\dots\dots + \frac{N}{N!}$** *[BPSC Assistant Programmer (ICT) 2019 compact it 1139 (ET: N/A)]*
- **একটি ৯ ধার বিশিষ্ট বহুভুজের প্রতিটির ধার সমান। উক্ত বহুভুজের অভ্যন্তরীণ কোন ডিগ্রিতে প্রকাশের C Program লিখুন।** *[NPCBL Junior Technical Engineer 2019 compact it 1148 (ET: BUET)]*
- **Write a program to find the GCD using C/C++.** *[NWPGCL Assistant Engineer (CSE) 2019 compact it 1153 (ET: RUET)]*
- **Write program for following pattern:** *[BCC-4TDC Assistant Programmer 2019 compact it 1161 (ET: BCC)]*
- **Write a c program to verify a perfect number. Perfect number is a positive integer which is equal to the sum of its proper positive divisors.** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1190 (ET: N/A)]*
- **Write a program check a number is prime or not prime.** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1211-1212 (ET: N/A)]*
- **Write a program to read the coordinates of the end points of a line and to find its length.** *[Multiple Ministry Assistant Programmer 2017 compact it 1231 (ET: N/A)]*
- **Write a program in C++ to calculate the sum of the series: $1+(1+2)+(1+2+3)+\dots\dots+(1+2+\dots\dots+n)$.** *[Multiple Ministry Assistant Programmer 2017 compact it 1232 (ET: N/A)]*
- **Write a program to find out the minimum number from a series.** *[BTCL Assistant Manager (Technical) 2017 compact it 1254 (ET: N/A)]*
- **Write a C program to reverse an integer number.** *[BCC Assistant Programmer 2017 compact it 1256-1257 (ET: N/A)]*
- **Write a structured program to display Fibonacci series up to 100 Numbers.** *[Bangladesh Bank Assistant Programmer 2016 compact it 1265 (ET: N/A)]*
- **Write a program in any language to find out maximum among three numbers.** *[DESCO Assistant Engineer (CSE) 2016 compact it 1267 (ET: N/A)]*
- **(a) Write down a program is any high level language to read an integer and display a pattern like below. For example, if the given integer number is 1234, then the following pattern will be printed.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 68]]*
- **Write a program (in C or any language) to find the sum of even numbers from 1 to n.** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 221]]*
- **When the statement numbered 4,5,6,7 are replaced by** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 311-312]]*
- **Write a code to print the following pattern. You can use C/Java as programming language.** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 353]]*
- **Find the sum of the series: $1 + \frac{1}{2} + \frac{1}{3} + \dots\dots\dots\dots + \frac{1}{n}$** *[Uttara Bank Assistant Programmer 2019 habib collection 13 (ET: N/A)]*
- **Find the sum of the series: $1^2 - 2^2 + 3^2 - 4^2 + 5^2 - \dots\dots\dots\dots \pm n^2$** *[Bangladesh Competition Commission Programmer 2019 habib collection 13, 19 (ET: N/A)]*
- **Find the number of occurrences of a digit in a number.** *[Dutch-Bangla Bank Limited 2018 habib collection 15 (ET: N/A)]*
- **Evaluate the series: $1\times3 + 2\times5 + 3\times7 + \dots\dots\dots\dots + n\times(2n+1)$** *[Dutch-Bangla Bank Limited 2018 habib collection 16 (ET: N/A)]*
- **(b) Find out the output of this program.**
- **Explain following program while part in step for the input 1221 and 3456 and also write the output of the program. (সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয় নি!!)** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 463 (ET: BUET)]*
- **In the below C code. Write the Output on below table based on code and left side. And also explain the line 7-11 in below code.**
- **নিচের পাইথন program এর Output বের কর:** *[BTCL Junior Assistant Manager 2022 compact it 641 (ET: BUET)]*
- **(ii) নিচের C প্রোগ্রামটির ভুলগুলো সঠিক করুন এবং প্রোগ্রামটির আউটপুট লিখুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 783 (ET: N/A)]*
- **Find the output of following program:** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 875 (ET: BUET)]*
- **Find Output:** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 911-912 (ET: BUET)]*
- **Find the output of the following program. You must show each staps.** *[NRCC Assistant Programmer 2021 compact it 931 (ET: N/A)]*
- **Write down the output of following program:** *[NACTAR Assistant Instructor (ICT) 2020 compact it 991 (ET: N/A)]*
- **Find the output of the following code:** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160 (ET: BUET)]*
- **Find the output of the following code:** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160-1161 (ET: BUET)]*
- **Find the output of following program.** *[Palli Sanchay Bank Assistant Programmer 2018 compact it 1169 (ET: N/A)]*
- **Find the output following program:** *[Palli Sanchay Bank Assistant Database Administrator 2018 compact it 1170 (ET: N/A)]*
- **Write output:** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1212 (ET: N/A)]*
- **Write output:** *[BCC Assistant Programmer 2017 compact it 1258 (ET: N/A)]*
- **What can be used to terminate for(;;)?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **Write the syntax of while and do while loop.** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*
- **নিচের if-else কে switch case এ পরিনত করুন। if(ch== 'A':: ch== 'E' :: ch== 'I' :: ch == 'O':: ch== 'U')** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1021 (ET: N/A)]*
- **Answer the following question:** *[Bangladesh Competition Commission Programmer 2019 compact it 1063 (ET: DU)]*
- **(c) Is it possible to convert all if-else code into switch code block? Give an example.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1130-1131 (ET: N/A)]*
- **Explain in details the different forms of looping statement in C language.** *[Multiple Ministry Assistant Programmer 2017 compact it 1233-1235 (ET: N/A)]*
- **(a) Write an algorithm to find Palindrome number.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1140 (ET: N/A)]*
- **Sum of Cubes — find the sum of the series $1^3 + 2^3 + 3^3 + \dots\dots\dots\dots + n^3$ using its closed-form formula.** *[Huo Academy Coding Practice Set habib collection 25 (ET: N/A)]*
- **Geometric Progression (GP) — find the sum of a geometric series using its closed-form formula.** *[Huo Academy Coding Practice Set habib collection 28 (ET: N/A)]*
- **Arithmetic Progression (AP) — find the sum of an arithmetic series using its closed-form formula.** *[Huo Academy Coding Practice Set habib collection 29 (ET: N/A)]*
- **Factorial Sum — find the sum of the series $1! + 2! + 3! + \dots\dots\dots\dots + n!$** *[Huo Academy Coding Practice Set habib collection 30 (ET: N/A)]*
- **Fibonacci Series Sum — find the sum of the first n terms of the Fibonacci series.** *[Huo Academy Coding Practice Set habib collection 31 (ET: N/A)]*

## Output Tracing & Control Flow (36, 57)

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

## Operators, Data Types, Precedence & Type Conversion (44, 32)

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

![Data types in C grouped into three columns: basic types int, float, double, char, bool and void; derived types array, pointer and function; and user-defined types union, structure and enum](images/c-data-types-gfg.webp)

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

## Arrays & Multidimensional Arrays (1D, 2D matrices) (9, 49)

### What is an array?
- An **array** is a fixed-size group of elements of the **same data type**, stored in **contiguous** (side-by-side) memory.
- Real-life analogy: a row of numbered post boxes. All boxes are the same size, they stand side by side, and you open one by its number.
- Indexing starts at **0**, so the first element is `arr[0]` and the last is `arr[size-1]`.
- Declaration: `data_type array_name[size];` — e.g. `int arr[5];`.
- Initialization: `int arr[5] = {2, 4, 8, 12, 16};`. An **uninitialized local array holds garbage**; a static/global array defaults to 0.

![Accessing an array element in C: the array arr holds 2, 4, 8, 12, 16 at indexes 0 to 4, and the expression arr[0] is labelled with the array name and the index of the element to be accessed](images/c-array-access-gfg.webp)

*An array is a **contiguous block of memory holding elements of one type**, reached by **`arrayName[index]`**. The single most important fact is in the index row: **indexing starts at 0**, so an array of **n** elements runs from **`arr[0]` to `arr[n-1]`** — writing `arr[n]` is **out of bounds**, and **C does not check this for you**. It will not crash politely; it will quietly read or overwrite whatever lives next in memory, which is exactly how buffer overflows happen. The address of an element is computed, not searched for — **`address = base + index × sizeof(type)`** — which is why access is **O(1)** no matter how large the array. Two consequences worth memorising: **the array name itself behaves as a pointer to its first element**, so `arr` and `&arr[0]` are the same thing and **arrays are always effectively passed to functions by reference** (the function receives the address, so changes made inside *do* affect the caller's array); and for that same reason **`sizeof(arr)` inside a function gives the pointer's size, not the array's**. (Diagram: GeeksforGeeks, "C Arrays".)*
All elements sit one after another in memory, which is why index-based access is instant (random access).

**Memory picture of `int arr[5] = {2,4,8,12,16};` (base address 1000, 4-byte int):**
```
index :   0      1      2      3      4
value :   2      4      8     12     16
addr  : 1000   1004   1008   1012   1016
```
- Address of `arr[i]` = **base + i × size_of_element**. So `arr[3]` is at 1000 + 3 × 4 = 1012.
- The smallest index (0 in C) is called the **lower bound**; the largest (n−1) is the **upper bound**. Number of elements = UB − LB + 1.

### Ways to declare and initialize (MCQ "which is correct?")
| Form | Valid? | Result |
|---|---|---|
| `int a[5];` | Yes | 5 garbage values (local) |
| `int a[5] = {1, 2, 3, 4, 5};` | Yes | all set |
| `int a[5] = {1, 2};` | Yes | `{1, 2, 0, 0, 0}` — rest become 0 |
| `int a[5] = {0};` | Yes | all zeros |
| `int a[] = {10, 20, 30};` | Yes | size taken as 3 |
| `int a[];` | **No** | error: array size missing |
| `int a[3] = {1, 2, 3, 4};` | **No** (warning/error) | too many initializers |
| `int a(5);` / `int a{5};` (C) | **No** | wrong brackets |
| `int n = 5; int a[n];` | Yes in C99 (VLA), not in C89 | variable-length array |

- **Array declared without size and without initializer** → compile error ("array size missing"). With an initializer list, the compiler counts the elements and fixes the size.

### Basic operations
- **Access**: `array_name[index]`. Going outside the valid range is **undefined behaviour** (garbage value or a crash), not an error C catches for you.
- **Update**: `array_name[index] = value;`
- **Traversal**: visit every element with a loop.
- **Size**: `sizeof(array) / sizeof(array[0])` gives the element count (only works while the array is still in scope, not once it has decayed to a pointer in a function).
- **Access method** of an array = **random (direct) access** by index, in O(1) time. (A linked list, by contrast, needs sequential access.)

**Worked size examples (4-byte int):**
- `int array[15];` → 15 × 4 = **60 bytes**.
- `int arr[10][20];` → 200 elements × 4 = **800 bytes** (GfG).
- `char s[25];` → 25 bytes; `double d[8];` → 64 bytes.

**Simple program — forward and reverse traversal:**
```c
#include <stdio.h>
int main() {
    int arr[] = {2, 4, 8, 12, 16};
    int n = sizeof(arr) / sizeof(arr[0]);   /* 20 / 4 = 5 */
    for (int i = 0; i < n; i++)  printf("%d ", arr[i]);   /* 2 4 8 12 16 */
    printf("\n");
    for (int i = n - 1; i >= 0; i--) printf("%d ", arr[i]); /* 16 12 8 4 2 */
    return 0;
}
```

### Passing arrays to functions
- In C, arrays are **always passed as pointers** — the function receives the address of the first element, not a copy of the whole array.
- Consequence: **changes made inside the function affect the original array** (unlike passing a plain `int`, which is copied).
- A function declared as `void f(int arr[], int n)` is treated by the compiler exactly like `void f(int *arr, int n)`.
- Because the size is lost, **always pass `n` as a second parameter**.
- Array name `arr` = `&arr[0]`, and `arr[i]` = `*(arr + i)`.

```c
int findMin(int arr[], int n) {     /* returns the minimum value */
    int min = arr[0];
    for (int i = 1; i < n; i++)
        if (arr[i] < min) min = arr[i];
    return min;
}
```

### Multidimensional arrays (2D, 3D)
- A **2D array** stores rows and columns: `type arr[m][n];` (m rows, n columns). 2D arrays are also called **matrices** (or tables).
- Initialization: `int arr[3][4] = {{0,1,2,3},{4,5,6,7},{8,9,10,11}};` or as one flat list — the compiler fills it row by row.
- The **first dimension may be left out** when initializing (`int a[][3] = {...}`), but the **column size is mandatory**.
- Access: `arr[i][j]` — row `i`, column `j`.
- Traversal needs **two nested loops** — outer loop for rows, inner loop for columns.
- **Memory layout**: C stores multidimensional arrays in **row-major order** — the whole first row, then the whole second row, and so on, in one contiguous block. (Fortran/MATLAB use column-major.)
- **3D arrays** (`type arr[x][m][n];`) add a third "layer" index: `arr[depth][row][col]`, and need **three nested loops** to traverse.
- Total elements = product of all the dimension sizes; total memory = elements × size of one element.
- When passing a multidimensional array to a function, **every dimension except the first must be given**, e.g. `void f(int arr[][3], int rows)`.

**Address formula (row-major, 0-based):**
- `addr(a[i][j]) = base + (i × n + j) × w`, where n = number of columns, w = bytes per element.
- Column-major: `addr(a[i][j]) = base + (j × m + i) × w`, where m = number of rows (not from GfG: formulas).
- Worked example: `int a[3][4]`, base 2000, w = 4. `a[2][1]` → (2 × 4 + 1) × 4 = 36 → **2036**.
- Worked example (column-major, same array): (1 × 3 + 2) × 4 = 20 → 2020.

```
int a[2][3] = {{1,2,3},{4,5,6}};
row-major memory: 1 2 3 | 4 5 6
                  row 0   row 1
```

### Ready-made array programs
**1. Maximum / minimum / second largest**
```c
int max = a[0], second = INT_MIN;          /* <limits.h> */
for (int i = 1; i < n; i++) {
    if (a[i] > max)      { second = max; max = a[i]; }
    else if (a[i] > second && a[i] != max) second = a[i];
}
```
**2. Average, and above/below average**
```c
float sum = 0;
for (i = 0; i < n; i++) sum += marks[i];
float avg = sum / n;
for (i = 0; i < n; i++)
    printf("%d %s\n", marks[i], marks[i] >= avg ? "above" : "below");
```
**3. Reverse an array in place** — swap `a[i]` with `a[n-1-i]` for `i < n/2`.

**4. Frequency count / remove duplicates**
```c
for (i = 0; i < n; i++) {           /* remove duplicates */
    for (j = i + 1; j < n; ) {
        if (a[i] == a[j]) {          /* shift left */
            for (k = j; k < n - 1; k++) a[k] = a[k + 1];
            n--;
        } else j++;
    }
}
```
**5. Missing number (1..10 with one replaced by 0)** — expected sum = n(n+1)/2 = 55; missing = 55 − (sum of array). Put that value where the 0 is.

**6. Equilibrium index** — total = sum of all; walk left to right keeping `left`; at index i, `right = total - left - a[i]`; if `left == right` return i; then `left += a[i]`. Return −1 if none. Example `{-7, 1, 5, 2, -4, 3, 0}` → index 3.

**7. kth largest / kth smallest** — sort the array (selection or bubble sort), then return `a[n-k]` (kth largest) or `a[k-1]` (kth smallest).

**8. Selection sort (ascending)**
```c
for (i = 0; i < n - 1; i++) {
    int m = i;
    for (j = i + 1; j < n; j++) if (a[j] < a[m]) m = j;
    int t = a[i]; a[i] = a[m]; a[m] = t;
}
```
For names (A–Z), use `strcmp` and `strcpy` on a `char names[N][30]` array instead of `<` and `=`.

**9. All pairs `{4,5},{4,6},...`** — `for(i=0;i<n;i++) for(j=i+1;j<n;j++) printf("{%d,%d} ", a[i], a[j]);` → n(n−1)/2 pairs (6 pairs for 4 items).

**10. Common elements of two arrays** — nested loop, print when `a[i] == b[j]`, count them.

**11. Mountain check in a range [L, R]** — walk up while increasing, then walk down while decreasing; if you reach R it is a mountain.

**12. Pairs with A ≤ P+Q ≤ B in O(n log n)** — sort, then for each i use binary search (or two pointers) to count j > i with sum in range.

### Matrix programs
```c
/* sum of rows and columns of m x n matrix */
for (i = 0; i < m; i++) {
    int rs = 0;
    for (j = 0; j < n; j++) rs += a[i][j];
    printf("Row %d sum = %d\n", i, rs);
}
for (j = 0; j < n; j++) {
    int cs = 0;
    for (i = 0; i < m; i++) cs += a[i][j];
    printf("Col %d sum = %d\n", j, cs);
}
```
| Task | Key line |
|---|---|
| Sum of two matrices (same m × n only) | `c[i][j] = a[i][j] + b[i][j];` |
| Product (A is m×n, B is n×p) | `c[i][j] += a[i][k] * b[k][j];` (3 loops); invalid if A's columns ≠ B's rows |
| Transpose | `t[j][i] = a[i][j];` |
| Main diagonal sum | `if (i == j) s += a[i][i];` |
| Anti-diagonal sum | `s += a[i][n-1-i];` |
| Identity check | `a[i][j]` must be 1 when `i == j`, 0 otherwise |
| Best 3 of 4 CT marks | row sum − row minimum |

- **Different dimensions** — before adding, check `m1 == m2 && n1 == n2`; before multiplying, check `n1 == m2`; else print "not possible".

**Worked example — v[i][j] = i − j (1 ≤ i, j ≤ n):** every pair (i, j) has a mirror (j, i) with value j − i, so they cancel. Sum = **0**.

### Array vs linked list (quick comparison)
| Point | Array | Linked list |
|---|---|---|
| Memory | Contiguous | Scattered nodes with pointers |
| Size | Fixed at compile time | Grows/shrinks at run time |
| Access | Random, O(1) | Sequential, O(n) |
| Insert/delete in middle | O(n) shifting | O(1) after finding the node |

### Advantages and disadvantages of arrays
- **Advantages**: fast random access, simple to use with loops, good cache use, easy to sort and search.
- **Disadvantages**: fixed size, wasted memory if over-sized, costly insert/delete, all elements must be the same type, no bound checking in C.

### Common exam program patterns
- Find max/min/second-largest in an array, sum/average, reverse an array, remove duplicates, frequency count, search a value, find the equilibrium index, replace/rotate elements — all are **single-loop or double-nested-loop** traversals.
- Matrix problems: sum of two matrices, transpose, identity check, sum of diagonal, sum of a row/column — all use **nested loops** over `arr[i][j]`.
- Sorting (like bubble sort) shown as a function taking `arr[]` and `n` demonstrates that **the function changes the caller's array directly**, because arrays decay to pointers when passed.

### Common exam traps & quick MCQ facts
- 7th element of `arr` → **`arr[6]`** (0-based).
- `int number[] = {10,20,30,40,50}; number[3]` → **40**.
- `int array[15]` with 4-byte int → **60 bytes**.
- 2D arrays are also called **matrices**.
- Smallest array index is the **lower bound** (0 in C).
- Access method of an array → **random / direct access**.
- `int a[5] = {1,2};` → remaining elements are **0**.
- Local array without initializer → **garbage**; global/static → **0**.
- `int a[];` alone → **compile error**.
- C does **no bound checking**; `a[10]` on a size-10 array is undefined behaviour.
- In a 2D parameter, the **column size** must be given.
- C uses **row-major** storage.
- `sizeof(arr)/sizeof(arr[0])` fails inside a function (gives pointer size / element size).
- Sum of `v[i][j] = i − j` over an n × n grid = **0**.

### How to answer the previous questions
- **Output of array code** — draw the array as a boxed row with indexes; update boxes as statements run; remember 0-based indexing and out-of-range = garbage.
- **Access 7th element / number[3] / size of int array[15]** — index = position − 1; size = count × 4.
- **Correct initialization / declared without size** — use the declaration table.
- **Access methodology / 2D array name / smallest index** — random access; matrices; lower bound.
- **v[i,j] = i − j sum** — 0 by symmetry.
- **Max / min / biggest of 10 / max price of 20 items / most significant number / function returning minimum** — single loop keeping a running max/min; write it as a function `int findMin(int a[], int n)` when asked.
- **Second largest / kth largest / kth smallest** — second-largest loop above, or sort then index.
- **Restore lost number replaced by 0 / replace 0s** — sum formula n(n+1)/2 minus array sum.
- **Numbers divisible by 3 / average of numbers divisible by 5** — loop with `if (a[i] % 3 == 0)`; keep sum and count, avg = sum / count (guard count = 0).
- **Average, above/below average, GPA/total marks, smaller/larger/average of 5 numbers** — one pass for sum, second pass to compare with average; GPA via if-else grade slabs.
- **Reverse print (বিপরীত দিক থেকে print)** — loop from n−1 down to 0.
- **Delete duplicates / frequency count / common elements** — nested loops (shift-left for delete, counter for frequency).
- **Equilibrium index, mountain sequence, all pairs, P+Q range count** — use the patterns 6, 11, 9, 12 above.
- **Sort student list / selection sort A–Z** — selection sort; for strings use `strcmp`/`strcpy`.
- **Matrix: sum of rows and columns, diagonal, anti-diagonal of product, transpose, identity, sum of two matrices, different dimensions, best 3 of 4 CT marks, print a matrix with for loop** — use the matrix table; always check dimensions first.
- **Prime numbers 1 to 100** — nested loop prime check (see Loops topic).

*Source (GfG): Arrays in C, Multidimensional Arrays in C - 2D and 3D Arrays — https://www.geeksforgeeks.org/c/c-arrays/ , https://www.geeksforgeeks.org/c/multidimensional-arrays-in-c/ (address formulas, lower bound, ready-made algorithms: not from GfG)*

**Previous MCQ questions:**
- **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
- **Which of the following correctly accesses the seventh element stored in arr, an array with 100 elements?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
- **Assuming an int is of 4 bytes, What is the size of “int array[15]”?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*
- **Which of the following is correct to initialize arrays in C?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 83 (ET: N/A)]*
- **What is the access methodology in array?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 83 (ET: N/A)]*
- **An n*n array v is defined as follows: v[i, j]=i-j for all i, j; 1<=i<=n, 1<=j<=n, the sum of the element of array v is** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*
- **int number [] = {10,20,30,40,50}; number[3] =?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*
- **Two dimensional arrays are also called?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*
- **The smallest element of array index is called it-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*

**Previous Written questions:**
- **a) Suppose you are working with an array of size 10. It contains all the numbers from 1 to 10 exactly once in a random order. But accidentally, one of the numbers in the array got replaced by a zero (0). Write a C/C++ programme using functions, to restore the lost number.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1343 (ET: N/A)]*
- **Find biggest elements in an array of 10 components.** *[BCC Assistant Programmer 18.10.2025 compact it 1442 (ET: BCC)]*
- **Write a C program that accepts 10 elements in an array and finds the maximum elements from the array.** *[BBA Assistant Programmer 12.07.2025 compact it 1433 (ET: BUET)]*
- **Write a function to find minimum number from an array, return minimum value as argument.** *[Bangladesh Satellite Company Limited Assistant Engineer (CSE) 23.08.2025 compact it 1430 (ET: BUET)]*
- **Write a program in any language to find the sum of rows and columns of a m \times n matrix, where m and n is taken input from the user. Give the output in the following format:**
- **Write a function which receives an array of integers as parameter and print the numbers divisible by 3 in the array.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 428 (ET: BIBM)]*
- **(b) Print the output:** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 433 (ET: BUET)]*
- **Find the output from this code-** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 590 (ET: BUET)]*
- **Write a program in any language that takes two matrices A and B as inputs ensure your code handles matrices of different dimensions—**
- **Write a function to find the smallest element from an array.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 492 (ET: N/A)]*
- **Suppose you have an array. The array contains elements from 0 to 10. This array also contains 0. To replace these 0s, write a program in C/C++ language.** *[BTCL Assistant Manager (Technical) 2023 compact it 593 (ET: BUET)]*
- **Write a function int equilibrium (int[] arr, int n); that given a sequence arr[] of size n, returns an equilibrium index (if any) or -1 if no equilibrium indexes exist. The equilibrium index of an array is an index such that the sum of elements at lower indexes is equal to the sum of elements at higher indexes. Foe example:** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 455 (ET: BUET)]*
- **Write a C Program to delete duplicate element from array.** *[BEPZA Programmer 03.11.2023 compact it 561 (ET: N/A)]*
- **(খ) এমন একটি C program লিখুন যা একটি array তৈরি করে কতগুলো ডেটা রাখবে, তারপর ফলাফল হিসেবে ডেটাগুলোকে বিপরীত দিক থেকে print করবে।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 600 (ET: N/A)]*
- **Find the most significant number in an array of N elements.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 683 (ET: N/A)]*
- **Print the following matrix using for loop.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 682 (ET: N/A)]*
- **ইউজার হতে 10 টি integer data input করে যে data গুলো 5 দ্বারা বিভাজ্য তাদের গড় মান নির্ণয় এর একটি program লিখুন।** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 698 (ET: DPI)]*
- **Write a function in C/C++ that return kth largest number of an array. The function has three parameters array_name, size, k.** *[EGCB Assistant Engineer (CSE) 2022 compact it 714 (ET: BUET)]*
- **Write a C program using array, here N is the number of total students. Take the input and find the average marks. Find out the students who got the above marks or low marks according to average marks.** *[BOF Assistant Programmer 2022 compact it 732 (ET: MIST)]*
- **Consider int num[20][4] holds the marks of four class test(CT) of a class of 20 students. Write a program to find out the sum of best three CT marks for each student.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 748 (ET: N/A)]*
- **(খ) তোমার ক্লাসের ছাত্রদের তালিকা Sort করার জন্য একটি C Program লিখ।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 776 (ET: N/A)]*
- **We are given an array of integers and a range, we need to find whether the subarray which falls in this range has values in the form of a mountain or not. All values of the subarray are said to be in the form of a mountain if either all values are increasing or decreasing or first increasing and then decreasing. Write a C/C++ Program that shows input is a Mountain sequence or Not Mountain sequence.** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 833 (ET: N/A)]*
- **(a) Write down a function in C Programming language, that will take an n\times n matrix as parameter and the dimension n as another parameter, then compute the sum of main diagonal elements of the matrix.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 884 (ET: N/A)]*
- **(b) Write down a program to find sum of diagonal elements of a two dimensional matrix.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 895 (ET: N/A)]*
- **X is an integer stream of N numbers. You have to select 2 data P and Q such that A <= (P+Q) <= B. Write an algorithm / pseudo code/ C program how many ways you can select P & Q. The time complexity must be n log n.** *[Combined 4 Banks Assistant Programmer 2020 compact it 1005-1006 (ET: DU)]*
- **Write a code in C/C++ that will output the 2nd largest number. (If N>=1)** *[Combined 4 Banks Assistant Programmer 2020 compact it 1008-1009 (ET: DU)]*
- **(ক) একটি Array তে পাঁচটি সংখ্যা Input হিসেবে নিয়ে তাদের গড় বের করার জন্য C প্রোগ্রামিং ল্যাঙ্গুয়েজে কোড লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1082-1083 (ET: N/A)]*
- **Write a c program to find max price from 20 items.** *[Bangladesh Bank Assistant Programmer 2019 compact it 1155 (ET: DU)]*
- **Write a program to calculate GPA, Avg and total marks.** *[Probashi Kallyan Bank Programmer 2019 compact it 1158 (ET: AUST)]*
- **Write a program of find Prime number in 1 to 100 number. (Using any language)** *[BCC-4TDC Assistant Programmer 2019 compact it 1161 (ET: BCC)]*
- **Write a program of find max from 20 item price. (Using any language)** *[BCC-4TDC Assistant Programmer 2019 compact it 1161 (ET: BCC)]*
- **Suppose an array is {4,5,6,7}. Write a C program that will output like {4,5}, {4,6}, {4,7}, {5,6}, {5,7}, {6,7}.** *[NWPGCL Assistant Engineer (CSE) 2018 compact it 1212-1213 (ET: N/A)]*
- **Write a program using any programming language that reads five numbers from keyboard and display the smaller, larger and average of those numbers.** *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1217-1218 (ET: N/A)]*
- **Write a C program to acending (A-Z) using selection sort.** *[BCC Assistant Programmer 2017 compact it 1257 (ET: N/A)]*
- **Write a C program to get max element of an array.** *[Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15 [bitbox it book 91]]*
- **Write a program/code to find the largest number in an array of 10 elements.** *[Bangladesh Computer Council (BCC) Post: AP/TW Mark: 4*10=40; Date: 18 Oct 2025 [bitbox it book 241]]*
- **Write a program that takes two inputs, n and k, where n>k. The program should prompt the user to enter n numbers of data and then return the k^\text{th} smallest data.** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5*8=40 [bitbox it book 384-385]]*
- **Write a C program that performs this matrices problem. Calculate and display the sum of the elements on the main diagonal and the sum of the elements on the anti-diagonal of the product matrix.** *[compact it 520]*
- **Write a program to print the common element between two arrays and the total number of elements found.** *[Bangladesh Bank Assistant Director (ICT) 2025 habib collection 1 (ET: N/A)]*
- **Array - Reverse the whole array.** *[Huo Academy Coding Practice Set habib collection 48 (ET: N/A)]*
- **Array - Frequency count of elements.** *[Huo Academy Coding Practice Set habib collection 49 (ET: N/A)]*
- **Matrix - Sum of two matrices.** *[Huo Academy Coding Practice Set habib collection 52 (ET: N/A)]*
- **Matrix - Find the transpose.** *[Huo Academy Coding Practice Set habib collection 54 (ET: N/A)]*
- **Matrix - Check identity matrix.** *[Huo Academy Coding Practice Set habib collection 56 (ET: N/A)]*
- **What will be the output of the program?** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 717 (ET: N/A)]*
- **Output of the following program:** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 878-879 (ET: BUET)]*
- **Find the output of a program.** *[BTCL Assistant Manager (Technical) 2017 compact it 1255 (ET: N/A)]*
- **(a) Write down a function to compute the sum of the row an $n \times m$ matrix of integer.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1130-1131 (ET: N/A)]*
- **What will occur when an array is declared without size?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*

## Recursion (Base Case, Recursive Case, Tower of Hanoi) (6, 34)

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

*Read the left column downwards, then the right column upwards. **Nothing is computed on the
way down** — each call just suspends itself and calls a smaller version, piling a new
**stack frame** on top. Only the **base case** returns an actual value, and the multiplication
happens on the way back **up**.*

*Every recursive function needs exactly two things: a **base case** that returns without
recursing, and a **recursive case that moves towards it**. Omit or never reach the base case
and the frames keep piling until the process dies — a **stack overflow**, which is the
practical meaning of "infinite recursion". Note the cost the diagram makes visible: recursion
uses **O(n) stack space** for n calls, where the equivalent loop uses O(1); it is slower
because of the call overhead, but shorter and far clearer for naturally recursive problems
(factorial, Fibonacci, Tower of Hanoi, tree traversal, DFS, binary search). **Tower of Hanoi
with n discs takes 2ⁿ − 1 moves.** A function that calls itself is **direct** recursion;
A calling B calling A is **indirect**; and when the recursive call is the very last operation,
it is **tail recursion**, which a compiler can turn back into a loop.*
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

## Functions, Parameters & Call by Value/Reference (5, 15)

### What is a function?
- A **function** is a named block of code that performs one task. It may take **parameters** (inputs), run statements, and optionally **return** a result.
- Real-life analogy: a juice machine. You put fruit in (arguments), it does the work (body), and gives juice back (return value). You can use the same machine again and again.
- Syntax: `return_type function_name(parameter_list) { body }`. Use `void` as the return type if nothing is returned.
- **Declaration** (also called a **prototype**) tells the compiler the function's name, return type and parameters **before** it is used — no body, ends with `;`. **Definition** provides the full body.

| | **Call by value** | **Call by reference** (in C: passing a pointer) |
|---|---|---|
| What is passed | a **copy** of the argument's value | the argument's **address** |
| Can the function change the caller's variable? | **no** — it only changes its own copy | **yes**, through `*ptr` |
| Syntax | `swap(a, b)` → `void swap(int x, int y)` | `swap(&a, &b)` → `void swap(int *x, int *y)` |
| Cost | copies the data (expensive for a large struct) | copies only an address |

**C is strictly call by value** — that is the exam answer. What people call "call by
reference" in C is simply **passing a pointer by value**: the address is copied, but following
that address reaches the caller's own variable. This is why the famous `swap(a, b)` written
with plain `int` parameters **does nothing**, and `swap(&a, &b)` works.

**The one exception that is really the same rule:** an **array name decays to a pointer to
its first element**, so passing an array passes an address — and a function therefore *can*
modify the caller's array. **Arrays behave as if passed by reference; everything else does
not.**

**Other function facts that get asked:** the **declaration (prototype)** tells the compiler
the return type and parameter types and ends with a semicolon, while the **definition**
contains the body; **actual parameters** are the values at the call site and **formal
parameters** are the names in the definition; a function can **return at most one value**
(use a pointer or a struct to return more); and **`main` returns `int`**, where **0 means
success**.
A function is called, does its job with its own copy of data, and control returns to the caller.

### Parts of a function (syntax in detail)
| Part | Meaning | Example in `int add(int a, int b) { return a + b; }` |
|---|---|---|
| Return type | Type of the value sent back | `int` |
| Function name | Identifier used to call it | `add` |
| Parameter list | Inputs with their types | `int a, int b` |
| Body | Statements inside `{ }` | `return a + b;` |
| `return` | Sends a value back and ends the function | `return a + b;` |

```c
#include <stdio.h>
int add(int a, int b);            /* 1. declaration / prototype */

int main() {
    int result = add(5, 3);       /* 2. call: 5 and 3 are ARGUMENTS */
    printf("The sum is: %d", result);
    return 0;
}

int add(int a, int b) {           /* 3. definition: a, b are PARAMETERS */
    return a + b;
}
```
Output: `The sum is: 8`.

**How a call works (step by step):**
1. `main` reaches `add(5, 3)`.
2. A new **stack frame** is created; parameters `a = 5`, `b = 3` are copied in.
3. The body runs; `return a + b;` produces 8.
4. The frame is destroyed; control goes back to `main` and 8 is stored in `result`.

**Correct declaration formats (MCQ):**
- ✔ `int sum(int a, int b);` ✔ `int sum(int, int);` (names optional in a prototype) ✔ `void show(void);`
- ✘ `int sum(int a, b);` (each parameter needs its own type) ✘ `sum(int a, int b)` without `;` used as a declaration ✘ `int sum(int a; int b);` (semicolon instead of comma).

### Arguments vs parameters
| Point | Argument (actual parameter) | Parameter (formal parameter) |
|---|---|---|
| Where | In the **call** | In the **definition / declaration** |
| Example | `add(5, 3)` → 5, 3 | `int add(int a, int b)` → a, b |
| Nature | Real values sent | Local variables that receive them |

### Four categories by input/output
| Type | Example |
|---|---|
| No arguments, no return | `void greet(void)` |
| Arguments, no return | `void printSum(int a, int b)` |
| No arguments, return value | `int getRandom(void)` |
| Arguments and return value | `int add(int a, int b)` |

- A `void` function **does not return any value**. Procedures/subroutines in other languages behave like `void` functions.
- A C function can return **only one value at a time** (one `return` value). To send back more, use pointers, an array, or a `struct`.

### Library functions vs user-defined functions
- **Library functions** are ready-made, provided by C header files, e.g. `printf()`, `scanf()`, `sqrt()`.
- **User-defined functions** are written by the programmer for a specific task in the program.

| Point | Library (built-in) function | User-defined function |
|---|---|---|
| Written by | Compiler/library makers | The programmer |
| Declared in | Header files (`stdio.h`, `math.h`, `string.h`) | The program itself |
| Need to define? | No, only `#include` the header | Yes, must write the body |
| Can be changed? | No | Yes |
| Examples | `printf`, `scanf`, `strlen`, `sqrt`, `pow` | `add()`, `isPrime()`, `reverse()` |

### Call by value vs call by reference
- **C only supports call by value.** "Call by reference" in C is **simulated using pointers** — there is no true reference type like in C++.
- **Call by value**: the function gets a **copy** of the argument. Changes made inside the function do **not** affect the caller's variable.
```c
void update(int y) { y = y + 10; }   // caller's variable is unchanged
```
- **Call by reference (via pointer)**: the function receives the variable's **address** (`&x`), so it can change the original through the pointer.
```c
void update(int *y) { *y = *y + 10; }   // caller's variable DOES change
update(&x);
```
| Aspect | Call by value | Call by reference (pointer) |
|---|---|---|
| What is passed | A copy of the value | The address of the variable |
| Original variable changes? | No | Yes |
| Memory locations | Two separate locations | One shared location |
| Function signature | `void f(int x)` | `void f(int *x)` |
| Call syntax | `f(x)` | `f(&x)` |
| Safety | Original is protected | Original can be changed by mistake |
| Use when | You want to protect the original | You want the function to modify the original, or return many values |
- GfG example: `x = 50`, after `updateValue(x)` → still **50**; after `updateValue(&x)` → **60**.
- Classic exam example: **swap two numbers**. Swapping with plain `int` parameters (call by value) does **not** swap the caller's variables; swapping with `int *` parameters does.

```c
#include <stdio.h>
void swapVal(int a, int b) {          /* call by value */
    int t = a; a = b; b = t;
    printf("Inside: a=%d b=%d\n", a, b);
}
void swapRef(int *a, int *b) {        /* call by reference (pointers) */
    int t = *a; *a = *b; *b = t;
}
int main() {
    int x = 10, y = 20;
    swapVal(x, y);                    /* Inside: a=20 b=10 */
    printf("After swapVal: x=%d y=%d\n", x, y);   /* x=10 y=20 (no change) */
    swapRef(&x, &y);
    printf("After swapRef: x=%d y=%d\n", x, y);   /* x=20 y=10 (swapped)   */
    return 0;
}
```
- **C++ true reference**: `void swap(int &a, int &b)` — called as `swap(x, y)`; no `*` or `&` at the call (not from GfG).

### Parameter passing (explain with example)
- **Pass by value** — copy of data (above).
- **Pass by address/pointer** — address is copied (above); this is how C does "by reference".
- **Pass an array** — always passes the address of the first element; changes affect the caller.
- **Pass a struct** — by value copies the whole struct; pass `struct T *` to avoid the copy.

### Function memory & why use functions
- Every call gets its **own stack frame** for local variables and parameters; it is freed automatically when the function returns.
- **Benefits**: reusability (write once, call many times), better organisation (modular programs), easier maintenance and testing, changes in one place apply to all calls.
- **Costs**: a small call overhead each time, and heavy use of many tiny functions can make very time-critical code a bit slower; sharing data needs parameters or globals.

### Ready-made function programs
**1. Leap year using a function**
```c
int isLeap(int y) {
    return (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);   /* 1 or 0 */
}
int main() {
    int y; scanf("%d", &y);
    if (isLeap(y)) printf("%d is a leap year", y);
    else printf("%d is not a leap year", y);
}
/* 2024 -> leap, 1900 -> not leap, 2000 -> leap */
```
**2. `int reverse(int n)`** — 2579 → 9752
```c
int reverse(int n) {
    int rev = 0;
    while (n > 0) { rev = rev * 10 + n % 10; n /= 10; }
    return rev;
}
```
**3. A function whose output is 1 for a given input** — write a checker that returns 1/0, e.g. `int isPalindrome(int n) { return n == reverse(n); }` → `isPalindrome(1221)` gives 1.

**4. Sum of integers from the command line**
```c
#include <stdio.h>
#include <stdlib.h>
int main(int argc, char *argv[]) {
    int sum = 0;
    for (int i = 1; i < argc; i++)   /* argv[0] is the program name */
        sum += atoi(argv[i]);        /* string -> int */
    printf("Sum = %d\n", sum);
    return 0;
}
/* run: ./sum 10 20 30   ->   Sum = 60   (argc = 4) */
```

### exit() vs return
- `return` leaves the **current function**. `return` inside `main` ends the program.
- `exit(status)` (from `<stdlib.h>`) ends the **whole program** immediately, from any function; `exit(0)` = success, `exit(1)` = failure.
- So in C/C++, `exit()` causes an exit **from the program**, not just from the function or loop (`break` exits a loop).

### Related exam topics
- **Command-line arguments**: `int main(int argc, char *argv[])` — `argc` is the number of arguments, `argv` is the array of argument strings, with `argv[0]` being the program's own name.
- **Recursion**: a function calling itself (see the Recursion topic).
- **Function pointer**: a pointer that stores a function's address (see the Function Pointers topic).

### Common exam traps & quick MCQ facts
- C supports only **call by value**; reference is simulated with **pointers**.
- A function returns **at most one value** at a time.
- A **void** function returns nothing.
- Prototype ends with `;`; parameter names are optional in it.
- If a function is used before it is declared, old C assumes it returns `int` (implicit declaration) — modern compilers warn or give an error.
- Default return type in old C = **int**.
- `exit()` ends the **program**; `return` ends the **function**; `break` ends the **loop/switch**.
- `main` is a user-defined function called by the operating system; `printf` is a library function.
- Arrays are passed by address, so a function can change array elements.
- `argv[0]` = program name; `argc` ≥ 1 always.

### How to answer the previous questions
- **"What will happen if this program is compiled and executed?"** — check for call-by-value traps (swap that does not swap), missing prototype, wrong return type, then trace.
- **"Correct format for declaration of function"** — `return_type name(type1, type2);`.
- **"Number of values a function can return at a time"** — one.
- **"Which do not return any value?"** — `void` functions (procedures).
- **"exit() causes an exit from ..."** — the program.
- **"What is function? / syntax of function"** — definition + four parts table + small `add` example.
- **User-defined vs library function** — use the comparison table.
- **Call by value vs call by reference (two differences, with example, swap program)** — table + the swapVal/swapRef program; for "swap using call by value", show that values swap only inside the function.
- **Parameter passing with example** — by value, by pointer, array passing, each with one line of code.
- **Leap year using function / reverse(int n) / function returning 1** — ready-made programs 1–3.
- **Fill in the gap and find output** — usually the missing part is a `return` statement or `&` in a call; fill it, then trace.
- **Sum of integers from command line** — program 4 using `argc`, `argv`, `atoi`.

*Source (GfG): Functions in C, Pass by Value Vs Pass by Reference in C — https://www.geeksforgeeks.org/c/c-functions/ , https://www.geeksforgeeks.org/c/difference-between-call-by-value-and-call-by-reference/ (exit vs return and declaration-format notes: not from GfG)*

**Previous MCQ questions:**
- **What will happen if this C program is compiled and executed?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)]*
- **Which of the following format is a correct format for declaration of function?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*
- **The number of values a function can return at a time?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
- **Which of the following do not return any value?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*
- **In C++, The library function exit() causes an exit from-** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 57 (ET: N/A)]*

**Previous Written questions:**
- **Write a program to find this is Leap year or not, using function.** *[BKSP Assistant Programmer 03.12.2022 compact it 729 (ET: N/A)]*
- **Write down a function int reverse (int n) that takes a positive integer as input parameter and returns the reverse of the given integer. For example, if input integer N=2579, then reversed output is= 9752** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 748 (ET: N/A)]*
- **Answer the following Questions** *[National Skills Development Authority – NSDA Post: Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:90 GK:60, T:30 [bitbox it book 375]]*
- **Write the function for which the output is 1 for that input.** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 463 (ET: BUET)]*
- **Fill in the gape and find output of the following program:** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 823 (ET: BUET)]*
- **What is function?** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 507 (ET: N/A)]*
- **(a) Mention two basic differences between ‘Call by Value’ and ‘Call by Reference’. Write a simple program in C to swap two integer values using ‘Call by value’.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 487 (ET: N/A)]*
- **(e) Write about the syntax of function.** *[BARC Programmer 04.08.2023 compact it 598 (ET: N/A)]*
- **(ক) C প্রোগ্রামিং ল্যাঙ্গুয়েজে user defined function এবং library function এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 600 (ET: N/A)]*
- **(ক) Call by Value এবং Call by Reference এর মধ্যে পার্থক্য কী?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 617 (ET: N/A)]*
- **(ঘ) উদাহরণসহ Parameter Passing ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 617 (ET: N/A)]*
- **What are the differences between call by value and call by Reference?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 667 (ET: N/A)], [BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 677 (ET: N/A)]*
- **Distinguish between Call by value and Call by referee in C/C++.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 670 (ET: N/A)]*
- **Difference between call by value and call by reference with example.** *[Palli Sanchay Bank Assistant Programmer 2018 compact it 1166-1167 (ET: N/A)]*
- **Write a C program that takes inputs integer values from command line interface and print the summation of the integers.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1361 (ET: BUET)]*

## Strings & String Library Functions (0, 20)

### What is a string in C?
- C has **no built-in string type** — a string is simply a **character array terminated by the null character `'\0'`**.
- `char str[] = "Geeks";` internally becomes `{'G','e','e','k','s','\0'}` — the compiler adds the `'\0'` automatically. So it needs **6 bytes**, not 5.
- The `'\0'` is what tells string functions **where the string ends**; without it, functions like `strlen()` or `printf("%s", ...)` would keep reading into unrelated memory.
- Real-life analogy: a sentence ends with a full stop. `'\0'` is the full stop of a C string.

![A string in C: char str[] = "Geeks" stored as the characters G, e, e, k, s at indexes 0 to 4 followed by the null character backslash-zero at index 5](images/c-string-gfg.webp)

***A string in C is just a character array that ends with the null character `'\0'`.** Count the boxes: "Geeks" is **5 characters but occupies 6 bytes**, because the compiler adds `'\0'` at index 5. That one invisible byte explains almost every string question. **`strlen(str)` returns 5** — it counts characters up to but not including the null — while **`sizeof(str)` returns 6**, because it counts the whole array including it. Any array you intend to hold an n-character string must be declared with **at least n+1** slots. And every library function (`strcpy`, `strcat`, `printf("%s")`) finds the end of the string **only** by looking for that `'\0'` — remove it and they run off into neighbouring memory. The other classic trap: **you cannot compare or assign strings with `==` or `=`**, because those operate on the addresses; use **`strcmp`** (which returns 0 when equal) and **`strcpy`**. Note also that `char str[] = "Geeks"` is a **modifiable array**, while `char *str = "Geeks"` points at a **string literal, which must not be modified**. (Diagram: GeeksforGeeks, "Strings in C".)*
The null character is the "stop sign" every string function looks for.

### Purpose of '\0' (written question)
- `'\0'` is the **null character**, ASCII value **0**.
- It **marks the end of a string**, so functions know where to stop.
- `strlen` counts characters **before** it; `printf("%s")` prints until it; `strcpy` copies it too.
- Writing `'\0'` in the middle (`str[3] = '\0';`) **cuts** the string at that point.
- Do not confuse: `'\0'` (null char, value 0), `'0'` (digit zero, ASCII 48), `NULL` (null pointer), `"0"` (a 2-byte string).

### Declaring and initializing strings
| Way | Example | Notes |
|---|---|---|
| String literal into array | `char s[] = "Geeks";` | size 6 (auto `'\0'`) |
| With size | `char s[20] = "Geeks";` | rest filled with `'\0'` |
| Character by character | `char s[] = {'G','e','e','k','s','\0'};` | you must add `'\0'` yourself |
| Pointer to literal | `const char *p = "Hello";` | literal is read-only |
| Wrong | `char s[5] = "Geeks";` | no room for `'\0'` (not a proper string) |
| Wrong | `char s[10]; s = "Hi";` | cannot assign to an array; use `strcpy` |

### Reading and printing strings
- **Print**: `printf("%s", str);` prints characters until the `'\0'`. `puts(str)` prints and adds a newline.
- **Read with scanf**: `scanf("%s", str);` — simple, but **stops at the first whitespace** (space/tab/newline), so it cannot read a sentence. No `&` is needed because `str` is already an address.
- **Read a line with a scanset**: `scanf("%19[^\n]", str);` reads everything up to a newline (max 19 chars).
- **Read a full line (with spaces)**: `fgets(str, size, stdin);` reads the whole line, including spaces, until a newline (and keeps the `\n`).
- `gets()` is **unsafe** (no size limit, buffer overflow) and was removed in C11 (not from GfG).

### Strings as char arrays / char pointers
- Because a string **is** a char array, it is passed to functions exactly like any other array (its address, not a copy).
- A `char *ptr = str;` can also point at a string's first character and be walked forward with pointer arithmetic (`*ptr`, then `ptr++`) to print or process it one character at a time — this is how many "string without pointer/library function" exam programs are written.
- A **string literal** like `"Hello"` is stored in **read-only memory**; trying to modify it through a `char *` causes undefined behaviour. It is safer to point to it with `const char *`.

| Point | `char s[] = "Hi";` | `char *p = "Hi";` |
|---|---|---|
| Memory | Array copy on stack | Pointer to read-only literal |
| Modify `s[0] = 'h'` | Allowed | Undefined behaviour |
| `sizeof` | 3 (whole array) | 4 or 8 (pointer size) |
| Re-point to another string | Not allowed | Allowed (`p = "Bye";`) |

### Important string library functions (`<string.h>`)
| Function | Job |
|---|---|
| `strlen(s)` | Length of the string, **not counting** `'\0'` |
| `strcpy(dest, src)` | Copy `src` into `dest`, including the `'\0'` |
| `strncpy(dest, src, n)` | Copy at most `n` characters |
| `strcat(dest, src)` | Append `src` onto the end of `dest` |
| `strncat(dest, src, n)` | Append at most `n` characters of `src` |
| `strcmp(s1, s2)` | Lexicographic compare: `0` if equal, negative if `s1<s2`, positive if `s1>s2` |
| `strncmp(s1, s2, n)` | Compare only the first `n` characters |
| `strchr(s, c)` | Find the **first** occurrence of character `c` |
| `strrchr(s, c)` | Find the **last** occurrence of character `c` |
| `strstr(s, sub)` | Find the first occurrence of a **substring** |
| `sprintf(buf, fmt, ...)` | Like `printf`, but writes into a string buffer instead of the screen |
| `strtok(s, delim)` | Break a string into tokens using a delimiter (destroys the original by inserting `'\0'`) |

**GfG worked outputs:**
| Call | Output |
|---|---|
| `strlen("Gfg")` | 3 |
| `strncpy(dest, "Hello", 4)` | `Hell` |
| `strcat("Hello, ", "Geeks!")` | `Hello, Geeks!` |
| `strncat("Hello, ", "Geeks!", 4)` | `Hello, Geek` |
| `strcmp("Apple", "Applet")` | negative (Apple is smaller) |
| `strncmp("Apple", "Applet", 4)` | 0 (same) |
| `strchr("Hello, World!", 'o') - s` | index 4 |
| `strrchr("Hello, World!", 'o') - s` | index 8 |
| `strtok("Hello, Geeks, C!", ", ")` | `Hello` / `Geeks` / `C!` |

- Character functions in `<ctype.h>`: `toupper`, `tolower`, `isdigit`, `isalpha`, `isalnum`, `isspace`, `isupper`, `islower`.
- Conversion in `<stdlib.h>`: `atoi("123")` → 123, `atof("3.5")` → 3.5.

### ASCII facts used in string programs
| Character | ASCII |
|---|---|
| `'0'` – `'9'` | 48 – 57 |
| `'A'` – `'Z'` | 65 – 90 |
| `'a'` – `'z'` | 97 – 122 |
| space | 32 |
| `'\0'` | 0 |
- Lower → upper: `c - 32` (or `c - 'a' + 'A'`). Digit character → number: `c - '0'` (`'7' - '0'` = 7).

### Classic exam string programs
- **Palindrome check**: compare characters from both ends moving inward (or compare the string with its own reverse).
- **Reverse a string without a library function**: swap characters from both ends using a loop, or use recursion.
- **Convert case (upper↔lower)**: add/subtract 32 from the ASCII value of a letter, or use `toupper()`/`tolower()`.
- **Count character occurrences / frequency of each character**: loop through the string and use a counter (often a small array indexed by character).
- **Truncating a string early with `'\0'`**: setting `str[k] = '\0';` in the middle of a string makes every later function (like `strlen`, `printf("%s",...)`) see the string as ending at position `k`, even though the original characters are still sitting in memory after it.
- **Sorting an array of strings**: compare pairs with `strcmp()` and swap using `strcpy()` (or swap pointers if using an array of `char *`).

### Code bank
**1. Length without library function**
```c
int len = 0;
while (s[len] != '\0') len++;      /* "Dhaka" -> 5 */
```
**2. Reverse without library function**
```c
int i = 0, j = len - 1;
while (i < j) { char t = s[i]; s[i] = s[j]; s[j] = t; i++; j--; }
/* "Bangla" -> "algnaB" */
```
**3. Palindrome**
```c
int isPal = 1;
for (int i = 0, j = strlen(s) - 1; i < j; i++, j--)
    if (s[i] != s[j]) { isPal = 0; break; }
printf(isPal ? "Palindrome" : "Not palindrome");   /* "madam" -> Palindrome */
```
**4. Upper → lower (whole string) and one character lower → upper**
```c
for (int i = 0; s[i]; i++)
    if (s[i] >= 'A' && s[i] <= 'Z') s[i] = s[i] + 32;   /* "HeLLo" -> "hello" */

char c; scanf(" %c", &c);
if (c >= 'a' && c <= 'z') c = c - 32;                  /* 'g' -> 'G' */
printf("%c", c);
```
**5. String to integer without built-in function (atoi)**
```c
int toInt(const char *s) {
    int i = 0, sign = 1, num = 0;
    if (s[0] == '-') { sign = -1; i = 1; }
    for (; s[i] >= '0' && s[i] <= '9'; i++)
        num = num * 10 + (s[i] - '0');      /* "-472" -> -472 */
    return sign * num;
}
```
**6. Sum of digit characters in an alphanumeric string**
```c
int sum = 0;
for (int i = 0; s[i]; i++)
    if (s[i] >= '0' && s[i] <= '9') sum += s[i] - '0';
/* "a1b2c3d4" -> 10 */
```
**7. Occurrence of a character (case-insensitive)**
```c
char str[] = "Bangladesh is a big country", ch = 'b';
int count = 0;
for (int i = 0; str[i]; i++)
    if (tolower(str[i]) == tolower(ch)) count++;
if (count) printf("%d times", count);       /* b -> 2 times */
else printf("Not found this letter");      /* p -> Not found */
```
**8. Frequency of each character**
```c
int freq[256] = {0};
for (int i = 0; s[i]; i++) freq[(unsigned char)s[i]]++;
for (int c = 0; c < 256; c++)
    if (freq[c]) printf("%c = %d\n", c, freq[c]);
```
**9. Remove a substring ("programming" minus "gram" → "proming")**
```c
char s[] = "programming", sub[] = "gram";
char *p = strstr(s, sub);
if (p) memmove(p, p + strlen(sub), strlen(p + strlen(sub)) + 1);
printf("%s", s);    /* proming */
```
To remove a single **character** instead, copy every character that is not equal to it: `if (s[i] != c) s[k++] = s[i]; ... s[k] = '\0';`.

**10. Sort n strings in ascending (alphabetic) order**
```c
char names[50][30], tmp[30];
for (i = 0; i < n - 1; i++)
    for (j = i + 1; j < n; j++)
        if (strcmp(names[i], names[j]) > 0) {
            strcpy(tmp, names[i]); strcpy(names[i], names[j]); strcpy(names[j], tmp);
        }
```
**11. Is str2 a subsequence ("superscript"/contained) of str1?**
```c
int i = 0, j = 0;
while (str1[i] && str2[j]) { if (str1[i] == str2[j]) j++; i++; }
printf(str2[j] == '\0' ? "Yes" : "No");     /* "ace" in "abcde" -> Yes */
```
For a continuous substring, simply test `strstr(str1, str2) != NULL`.

**12. IPv4 validation and class**
```c
/* valid if: exactly 4 parts separated by '.', each part only digits,
   1-3 digits, value 0..255, no leading zero like "01" */
int valid(char *ip) {
    char buf[20]; strcpy(buf, ip);
    int parts = 0;
    char *t = strtok(buf, ".");
    while (t) {
        int n = 0, len = strlen(t);
        if (len == 0 || len > 3 || (len > 1 && t[0] == '0')) return 0;
        for (int k = 0; k < len; k++) {
            if (!isdigit((unsigned char)t[k])) return 0;
            n = n * 10 + (t[k] - '0');
        }
        if (n > 255) return 0;
        parts++;
        t = strtok(NULL, ".");
    }
    return parts == 4;
}
/* class from first octet: 1-126 A, 128-191 B, 192-223 C, 224-239 D, 240-255 E (127 = loopback) */
```
Note: a string like `"1..2.3"` needs an extra check because `strtok` skips empty tokens (count dots = 3).

### Common exam traps & quick MCQ facts
- A C string ends with **`'\0'`** (ASCII 0).
- `strlen("Hello")` = **5**, `sizeof("Hello")` = **6**.
- `strcmp` returns **0** when equal (not 1).
- `strcat` needs enough space in `dest`; otherwise buffer overflow.
- `scanf("%s", s)` stops at a **space**; use `fgets` for full lines.
- No `&` before a char array in `scanf`.
- Modifying a string literal through `char *` = **undefined behaviour**.
- You cannot copy strings with `=`; use **`strcpy`**. You cannot compare with `==`; use **`strcmp`** (`==` compares addresses).
- `'A'` = 65, `'a'` = 97, difference **32**.
- `strtok` changes the original string.
- `gets()` is unsafe; prefer `fgets()`.

### How to answer the previous questions
- **Purpose of '\0'** — end-of-string marker, ASCII 0, used by all string functions.
- **Length without library function** — code 1.
- **Reverse without library function** — code 2 (two-pointer swap).
- **Palindrome** — code 3.
- **Upper ↔ lower case, lowercase char to uppercase** — code 4 (±32 or `toupper`/`tolower`).
- **String to integer without built-in** — code 5 (`num = num*10 + (c - '0')`).
- **Sum of digits in an alphanumeric string** — code 6.
- **Occurrence of a character (Bangladesh... → b = 2 times / p → not found)** — code 7.
- **Frequency of each character** — code 8.
- **Remove "gram" from "programming"** — code 9 → `proming`.
- **Read n strings and print in ascending order / C function to sort strings** — code 10 (strcmp + strcpy).
- **str2 inside str1** — code 11 (subsequence) or `strstr` (substring).
- **IPv4 validation / class of an IP** — code 12; state the rules (4 octets, 0–255, digits only).
- **Output tracing with strings** — remember `'\0'` cuts the string, `strlen` excludes `'\0'`, `printf("%c", s[i])` prints one char, pointer `p++` walks the string.

*Source (GfG): Strings in C, C String Functions — https://www.geeksforgeeks.org/c/strings-in-c/ , https://www.geeksforgeeks.org/c/string-functions-in-c/ (ASCII table, gets() note, IPv4 and other code-bank programs: not from GfG)*

**Previous Written questions:**
- **Write a program that read n number string and print these strings in ascending order.** *[Bangladesh Planning Commission Assistant Programmer; Date: 03 February 2024 Exam taker: BPSC; Sort Question and Broad Question:20+60 [bitbox it book 326]]*
- **Write a program that takes a single alphanumeric string as input. The string may contain both letters (a-z, A-Z) and digits (0-9). Your task is to calculate and print the sum of all numeric digit characters in the string.** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 438]]*
- **Output Tracing:** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 657 (ET: N/A)]*
- **Find out the output of the following program.** *[SGFL Assistant General Engineer 2021 compact it 935 (ET: BUET)]*
- **Find the output of following program.** *[Palli Sanchay Bank Programmer 2018 compact it 1171 (ET: N/A)]*
- **Write output:** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1212 (ET: N/A)]*
- **Write a C or Java program to convert string to integer without using any built-in function.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1362 (ET: BUET)]*
- **Write a C program to check whether a string is a Palindrome.** *[BUET Assistant Programmer 21.06.2025 compact it 1433 (ET: BUET)]*
- **Write a C program upper case to lower case conversion.** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 475 (ET: N/A)]*
- **String reverse program but without without using the library function.** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 660 (ET: N/A)], [BREB Assistant Programmer 18.02.2023 compact it 468 (ET: N/A)]*
- **Write a C program to remove given character from string: Example input: programming and we want to remove: gram now output: proming without having the gram from string.** *[RPGCL Assistant Manager (ICT) 2022 compact it 652 (ET: BUET)]*
- **Write a program IPv4 IP validation from given IP with valid and not valid.** *[RPGCL Assistant Manager (ICT) 2022 compact it 653 (ET: BUET)]*
- **Find occurrence of a Character in a string. String: Bangladesh is a big country. Sample Input: b, Output: 2 times Sample Input p, Output: Not foud this letter** *[BKSP Assistant Programmer 03.12.2022 compact it 729 (ET: N/A)]*
- **What is the purpose of '\0' character in C?** *[BCC CA Monitoring System Project 2021 compact it 830 (ET: N/A)]*
- **(c) Write down a program to find length of a string without using any library function.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 892 (ET: N/A)]*
- **Write a program to read a character “lower case ” and convert it into upper case.** *[BAUST Assistant Programmer 2021 compact it 918-919 (ET: N/A)]*
- **Given a IPv4 address string, write C/C++/JAVA code to show the class the IP address belongs to.** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 923-924 (ET: CTI)]*
- **(b) Write down a C function to sort a list of strings in alphabetic order.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1130-1131 (ET: N/A)]*
- **Check string str2 is superscript of string str1.** *[NESCO Manager (Software) 2018 compact it 1209-1210 (ET: N/A)]*
- **String - Find frequency of each character.** *[Huo Academy Coding Practice Set habib collection 60 (ET: N/A)]*

## Pointers, Pointer Arithmetic & Dynamic Memory Allocation (11, 9)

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

![A pointer in C: the variable Var holds the value 10 at address 0x7ffa0757dd4, and the pointer ptr, itself stored at address 0x7fff98b499e8, holds that address 0x7ffa0757dd4 and an arrow runs from ptr back to Var](images/c-pointer-gfg.png)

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

## Algorithms, Flowcharts & Pseudocode (1, 17)

### Three ways to describe a solution
- **Algorithm**: GfG defines it as "a process or set of rules to be followed in calculations or other problem-solving operations" — a step-by-step sequence of instructions, written in plain English/numbered steps, that solves a problem.
- **Flowchart**: "a visual representation of an algorithm or a process" — a **picture** of the algorithm using standard shapes (start/end oval, process rectangle, decision diamond, arrows for flow).
- **Pseudocode**: "a step-by-step description of an algorithm written in simple English using a code-like structure" — keywords like `IF`, `ELSE`, `WHILE`, `FOR`, but not following any real programming language's exact syntax.
- **Real-life analogy:** a cooking recipe in sentences = algorithm; the same recipe drawn as a chart with boxes and arrows = flowchart; the recipe written like "IF water boils THEN add rice" = pseudocode.
- So the **three methods of expressing an algorithm** are: (1) natural language / step form, (2) flowchart, (3) pseudocode.

| | **Algorithm** | **Flowchart** | **Pseudocode** | **Program** |
|---|---|---|---|---|
| Form | numbered steps in plain language | a **diagram** of standard shapes | code-like English, no strict syntax | real C, compiled and run |
| Strength | easy to state and check | **easiest to follow visually** | **closest to code**, easy to translate | it actually runs |
| Weakness | vague for complex logic | **hard to draw and edit** for a large program | no standard notation | tied to one language |

**The flowchart symbols are the examinable part:**

| Shape | Name | Used for |
|---|---|---|
| **Oval / rounded** | **Terminal** | **Start** and **Stop** — every flowchart begins and ends with one |
| **Parallelogram** | **Input / Output** | `Read N`, `Print sum` |
| **Rectangle** | **Process** | a calculation or assignment, `sum = a + b` |
| **Diamond** | **Decision** | a **yes/no question** — and it is the **only** shape with more than one exit |
| **Circle** | **Connector** | joins parts of the chart on the same page |
| **Arrow** | **Flow line** | the order of execution |

**Three structures build every flowchart**, which is the Structured Programming Theorem:
**sequence** (one box after another), **selection** (a diamond splitting into two paths that
rejoin) and **iteration** (a path that loops back to a diamond above it). Any program
whatever can be written with just those three — which is the argument against `goto`.
All three are ways to *plan* a program before typing real C code.

### Properties of a good algorithm (not from GfG pages fetched; standard textbook list)
| Property | Meaning |
|---|---|
| Input | Takes zero or more inputs |
| Output | Produces at least one output |
| Definiteness | Every step is clear and unambiguous |
| Finiteness | Must stop after a finite number of steps |
| Effectiveness | Every step is simple enough to be done exactly |

### Algorithm vs Flowchart (GfG table)
| Aspect | Algorithm | Flowchart |
|---|---|---|
| Nature | Step-by-step procedure | Diagram with shapes showing data flow |
| Form | Plain text, numbered steps | Diagram with shapes and arrows |
| Easier to read? | Harder to follow for big logic | Easier to follow visually |
| Construction | Difficult to construct | Simpler to construct |
| Rules | No fixed formal rules | Uses agreed-upon standard symbols / rules |
| Debugging | Simpler to check | Can get messy for complex logic |

### Algorithm vs Pseudocode vs Flowchart (three-way)
| Aspect | Algorithm | Pseudocode | Flowchart |
|---|---|---|---|
| Format | Plain English steps | Code-like English with keywords | Symbols and arrows |
| Formality | No strict rules | Defined conventions (CAPS keywords, indentation) | Standard symbols |
| Best for | Overall problem-solving steps | Bridging algorithm → real code | Visual documentation |
| Relation | Can be turned into pseudocode | Is a way of writing an algorithm | Is a picture of an algorithm |

### Flowchart symbols (GfG)
| Symbol | Name | Use |
|---|---|---|
| Oval / stadium (rounded ends) | **Terminal / Terminator** | Start, Stop, Halt — first and last symbol |
| Parallelogram | **Input / Output** | Read input, display output |
| Rectangle | **Process / Action** | Calculation or assignment (`sum = sum + i`) |
| Diamond | **Decision** | Yes/No or True/False question |
| Small circle | **On-page connector** | Continue on the same page |
| Pentagon | **Off-page connector** | Continue on a different page |
| Arrows | **Flow lines** | Direction of control flow |

- MCQ trap: a box with **rounded ends** like `( )` on the left and right = **Terminal**, not Process (process is a plain rectangle).

### Rules for drawing a flowchart (GfG)
1. Begin with a **Start** symbol.
2. End with an **End/Stop** symbol.
3. Connect every symbol with arrow lines.
4. Each decision must have two or more distinct exits (Yes/No).
5. Flow goes top-to-bottom or left-to-right.

### Types of flowcharts (GfG)
| Type | Purpose |
|---|---|
| Process flowchart | Sequential steps of a business/manufacturing process |
| Swimlane flowchart | Activities grouped by person/department |
| Workflow diagram | How tasks and information move through a system |
| Data Flow Diagram (DFD) | Data inputs, processes, outputs in system design |
| Decision flowchart | Decision points and their outcomes |

### Rules for writing good pseudocode (GfG)
- Arrange steps in **logical order**; state the goal clearly first.
- Use standard control keywords: `IF...ELSE`, `FOR`, `WHILE`, written in CAPITALS.
- Indent nested steps for readability, and use meaningful variable/step names.
- Must be complete, finite and readable.
- **Avoid** real language syntax (no semicolons or C-specific punctuation needed).
- Example (binary search, GfG):
```
BINARY_SEARCH(ARR, X, LOW, HIGH)
WHILE LOW <= HIGH
    MID = (LOW + HIGH) / 2
    IF ARR[MID] == X
        RETURN MID
    ELSE IF X > ARR[MID]
        LOW = MID + 1
    ELSE
        HIGH = MID - 1
```
- Example (quicksort, GfG):
```
QUICKSORT(ARR, LOW, HIGH)
IF LOW < HIGH
    PIVOT = PARTITION(ARR, LOW, HIGH)
    QUICKSORT(ARR, LOW, PIVOT - 1)
    QUICKSORT(ARR, PIVOT + 1, HIGH)
```

### Three control structures and their flowcharts
Any program can be built from three structures (structured programming).

| Structure | Meaning | C statements |
|---|---|---|
| **Sequence** | Steps run one after another | normal statements |
| **Selection** | Choose one path by a condition | `if`, `if-else`, `switch` |
| **Iteration** | Repeat while a condition is true | `for`, `while`, `do-while` |

```
   SEQUENCE                SELECTION                    ITERATION

  +-------------+        +-------------+          +-->+-------------+
  | Statement 1 |        | Condition ? |          |   | Loop cond ? |
  +------+------+        +--+-------+--+          |   +--+-------+--+
         |                  |       |             |      |       |
         v             True |       | False       | True |       | False
  +------+------+           v       v             |      v       v
  | Statement 2 |      +--------+ +--------+      | +---------+  +------+
  +-------------+      | Block1 | | Block2 |      | |Loop body|  | Exit |
                       +----+---+ +---+----+      | +----+----+  +------+
                            |         |           |      |
                            +----+----+           +------+
                                 v                 (jumps back up)
```

*The **three control structures** every program is built from, and they are the answer to
"what are the basic structures of structured programming?". **Sequence** — statements run
one after another, top to bottom. **Selection** — a **diamond** asks a yes/no question and
the two branches **rejoin afterwards** (this is `if-else`; `switch` is the multi-way version).
**Iteration** — the flow **loops back above the condition**, so the body can run many times;
if the test sits **before** the body it is entry-controlled (`for`, `while`), if **after**,
exit-controlled (`do-while`). The **Structured Programming Theorem** says these three alone
are enough to express any computable program — which is why `goto` is unnecessary and
discouraged.*
Top part = sequence, middle = selection, bottom = iteration (the arrow goes back up).

### Worked example 1 — Larger of two numbers (GfG)
Algorithm:
1. Start.
2. Input `num1`, `num2`.
3. If `num1 > num2`, display `num1`; else display `num2`.
4. Stop.

```
              (  Start  )            <- terminal (oval)
                   |
                   v
          / Input num1, num2 /       <- input (parallelogram)
                   |
                   v
            < num1 > num2 ? >        <- decision (diamond)
               |         |
          Yes  |         | No
               v         v
      / Print num1 /  / Print num2 /
               |         |
               +----+----+
                    v
              (  Stop  )
```

*Find the larger of two numbers. Note the shapes doing their proper jobs: **ovals for Start
and Stop**, **parallelograms for input and output**, and a **diamond for the only decision**.
Both branches **rejoin before Stop**, so the chart has exactly **one entry and one exit** —
the mark of a well-formed flowchart. (As written, equal numbers take the **No** branch and
print num2, which is correct either way; a three-way version would add a second diamond for
`num1 == num2`.)*

### Worked example 2 — Odd numbers from 1 to N
Algorithm:
1. Start.
2. Read `N`.
3. Set `i = 1`.
4. While `i <= N`: print `i`; set `i = i + 2`.
5. Stop.

```
        (  Start  )
             |
             v
       / Read N /
             |
             v
       [  i = 1  ]            <- process: initialise
             |
             v
  +---> < i <= N ? >          <- decision: the loop test
  |       |        |
  |  Yes  |        | No
  |       v        v
  |  / Print i /  (  Stop  )
  |       |
  |       v
  |  [ i = i + 2 ]            <- process: step by 2, so only odd numbers
  |       |
  +-------+                   <- flow line back to the test
```

*Print all odd numbers from 1 to N. The three parts of a loop are each a separate box:
**initialise (`i = 1`)**, **test (`i <= N?`)** and **update (`i = i + 2`)** — exactly the
three parts a `for` loop packs onto one line, `for (i = 1; i <= N; i += 2)`. Two details
carry the marks: the **arrow going back up to above the diamond** is what makes it a loop
rather than a sequence, and **stepping by 2 rather than 1** is what selects the odd numbers,
with no `if` needed inside. Because the test sits **before** the body, this is an
**entry-controlled** loop — if N were 0, nothing would be printed at all.*
- For "1 to 100" just set `N = 100` and step `i = i + 1`.
- Another way: loop `i` from 1 to N and test `i % 2 != 0` in a decision box.

### Worked example 3 — Sum of series 1 + 3 + 5 + ... + N
Algorithm:
1. Start.
2. Read `N`.
3. `sum = 0`, `i = 1`.
4. While `i <= N`: `sum = sum + i`; `i = i + 2`.
5. Print `sum`. Stop.
- Trace for N = 7: i=1 sum=1, i=3 sum=4, i=5 sum=9, i=7 sum=16 → prints **16**.

### Worked example 4 — Factorial
Algorithm:
1. Start. Read `n`.
2. `fact = 1`, `i = 1`.
3. While `i <= n`: `fact = fact * i`; `i = i + 1`.
4. Print `fact`. Stop.
- Trace for n = 5: 1, 2, 6, 24, 120 → **120**.

### Worked example 5 — GCD (Euclid) of two numbers
Algorithm:
1. Start. Read `a`, `b`.
2. While `b != 0`: `r = a % b`; `a = b`; `b = r`.
3. Print `a` (the GCD). Stop.
- Trace a=48, b=18: (48,18) → r=12 → (18,12) → r=6 → (12,6) → r=0 → (6,0) → GCD **6**.

### Worked example 6 — Prime or not
Algorithm:
1. Start. Read `n`.
2. If `n < 2`, print "Not prime", stop.
3. For `i = 2` while `i * i <= n`: if `n % i == 0`, print "Not prime", stop.
4. Print "Prime". Stop.

### Worked example 7 — Roots of a quadratic equation ax² + bx + c = 0
Algorithm:
1. Start. Read `a, b, c`.
2. `d = b*b - 4*a*c` (discriminant).
3. If `d > 0`: `r1 = (-b + sqrt(d)) / (2a)`, `r2 = (-b - sqrt(d)) / (2a)` — real and different.
4. Else if `d == 0`: `r1 = r2 = -b / (2a)` — real and equal.
5. Else: real part `-b/(2a)`, imaginary part `sqrt(-d)/(2a)` — complex roots.
6. Print roots. Stop.
- Example: a=1, b=−5, c=6 → d = 25 − 24 = 1 → roots (5+1)/2 = **3** and (5−1)/2 = **2**.

### Worked example 8 — User login with 3 attempts
Steps: Start → `count = 0` → input username, password → check database → if correct: grant access, stop → else `count = count + 1`, show "Access denied" → if `count == 3`: block account, stop → else go back to input.

```
            (  Start  )
                 |
                 v
          [  count = 0  ]
                 |
  +------------> v
  |   / Input username, password /
  |              |
  |              v
  |     [ Check database ]
  |              |
  |              v
  |       < Correct ? >--------- Yes ---> / Grant access / ---+
  |              |                                            |
  |              | No                                         |
  |              v                                            |
  |     [ count = count + 1 ]                                 |
  |              |                                            |
  |              v                                            |
  |      / Access denied /                                    |
  |              |                                            |
  |              v                                            |
  |      < count == 3 ? >------- Yes ---> [ Block account ] --+
  |              |                                            |
  |              | No                                         v
  +--------------+                                      (  Stop  )
```

*A login with a three-attempt lockout — the standard exam flowchart. Three things make it
work. **`count = 0` is initialised before the loop**, not inside it, or it would reset on
every attempt and the account could never be blocked. There are **two decisions**: the first
checks the credentials, the second checks the attempt counter — and only the **No** branch of
the second loops back to the input box. And **both exits funnel into a single Stop**, keeping
one entry and one exit. The counter is incremented **before** the comparison, so `count == 3`
becomes true on the third failed attempt, which is exactly the required behaviour.*

### Pseudocode examples asked in exams
**Factors of a positive number:**
```
READ n
IF n <= 0 THEN PRINT "Positive only" and STOP
FOR i = 1 TO n
    IF n MOD i == 0 THEN PRINT i
END FOR
```
- n = 12 → prints 1 2 3 4 6 12.

**All pairs whose sum equals value:**
```
READ n, value
FOR i = 0 TO n-1
    READ pairs[i]
FOR i = 0 TO n-2
    FOR j = i+1 TO n-1
        IF pairs[i] + pairs[j] == value THEN PRINT (pairs[i], pairs[j])
```
- O(n²) time. Array {1, 5, 7, -1, 5}, value 6 → (1,5) (1,5) (7,-1).

**Sort five numbers ascending (bubble idea):**
```
READ a[0..4]
FOR i = 0 TO 3
    FOR j = 0 TO 3 - i
        IF a[j] > a[j+1] THEN SWAP a[j], a[j+1]
PRINT a[0..4]
```

**Run-time error example (compiles fine, fails while running):**
```
READ a, b
result = a / b        // crashes if b = 0 (division by zero)
PRINT result
```
- Other run-time errors: array index out of bounds, dereferencing NULL, infinite recursion (stack overflow).

### Advantages and disadvantages
| | Flowchart | Pseudocode |
|---|---|---|
| Advantage | Easy to understand visually; good for communication, documentation, training | Easy to convert to code; language-independent; easy to modify |
| Disadvantage | Becomes large and messy for complex logic; hard to modify | No visual picture; no single standard |

### Common exam traps & quick MCQ facts
- Oval (rounded-end box) = **Terminal** (Start/Stop).
- Parallelogram = **Input/Output**; Rectangle = **Process**; Diamond = **Decision**.
- Small circle = on-page connector; pentagon = off-page connector.
- A decision symbol has **one entry, two or more exits**.
- Three ways to express an algorithm: **step form (natural language), flowchart, pseudocode**.
- Three basic control structures: **sequence, selection, iteration**.
- Pseudocode keywords are written in **CAPITALS** and do not use real language syntax.
- An algorithm must be **finite** — an infinite loop is not an algorithm.
- Flowcharts flow **top to bottom** or **left to right**.
- Algorithm is harder to understand but easier to debug than a flowchart (GfG table).
- A run-time error is not caught by the compiler (e.g. divide by zero).

### How to answer the previous questions
- **MCQ "what does this shape represent" (box with rounded ends):** **Terminal**.
- **"Algorithm কি? প্রকাশের তিনটি পদ্ধতি":** definition + three methods: natural language steps, flowchart, pseudocode.
- **Flowchart/algorithm for odd numbers 1 to N, numbers 1 to 100:** use worked example 2 (start, read N, i=1, loop with decision, print, increment, stop).
- **Series 1+3+5+...+N:** worked example 3 (sum and i, step 2).
- **Factorial:** worked example 4. **GCD (গ.সা.গু):** worked example 5. **Prime check:** worked example 6. **Quadratic equation:** worked example 7 with discriminant cases.
- **User login with 3 attempts:** worked example 8 flowchart; explain counter and block.
- **Sort five numbers ascending:** bubble-sort pseudocode + loop flowchart (nested decision `a[j] > a[j+1]`).
- **Pseudocode for factors / pairs with given sum:** use the pseudocode blocks above; mention input check and nested loop.
- **Pseudocode run-time error:** divide by zero / array out of bounds / NULL dereference example.
- **Three control statements with flowchart; Loop কী with প্রবাহচিত্র:** sequence, selection, iteration table + the combined flowchart; loop = repeat block while condition true (arrow back to decision).

*Source (GfG): Difference Between Algorithm and Flowchart, What is PseudoCode, Introduction to Flowcharts — https://www.geeksforgeeks.org/dsa/difference-between-algorithm-and-flowchart/ , https://www.geeksforgeeks.org/dsa/what-is-pseudocode-a-complete-tutorial/ , https://www.geeksforgeeks.org/dsa/an-introduction-to-flowcharts/*

**Previous MCQ questions:**
- **In flowchart what does below represent?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*

**Previous Written questions:**
- **a) Using Pseudocode give an example of run time error.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1035-1036 (ET: BUET)]*
- **Draw and clearly describe a step-by-step flowchart for a User Login system. Your login must include: Taking a Username and Password as input. Checking the database. If correct: Granting access. If wrong: Adding 1 to a failed attempt counter. Access denied and block the account if the counter reaches 3.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **Draw a Flow chart for print odd number for 1 to N.** *[BCC Assistant Programmer 18.10.2025 compact it 1442 (ET: BCC)]*
- **১ থেকে ১০০ পর্যন্ত নাম্বার প্রদর্শনের ফ্লোচার্ট আক।** *[BTCL - JAM ( Technical) 05.04.2024 compact it 381 (ET: BUET)]*
- **দুইটি সংখ্যার গ.সা.গু নির্ণয়ের জন্য ফ্লোচার্ট অঙ্কন করুন ও অ্যালগরিদম লিখুন।** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 406 (ET: N/A)]*
- **Write Algorithm and flowchart to find odd numbers between 1 to n where n is a positive integer.** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 596 (ET: N/A)]*
- **Write Algorithm and flowchart for printing 1+3+5+ \dots + N.** *[NPCBL Junior Assistant Manager (ICT) 2022 compact it 643 (ET: BUET)]*
- **Write an Algorithm to check a number is Prime or not Prime.** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 656 (ET: N/A)]*
- **Write down the algorithm and draw the flowchart of Quadratic equation.** *[CAAB Programmer 2022 compact it 722 (ET: N/A)]*
- **Draw a flowchart and write algorithm for finding Factorial value of an integer number.** *[CAAB Assistant Maintenance Engineer (AME) 2022 compact it 723 (ET: N/A)]*
- **Draw a flowchart of the following series: 1+3+5+7+\dots+N** *[CAAB Assistant Programmer (AP) 2022 compact it 725 (ET: N/A)]*
- **(খ) Algorithm কি? Algorithm প্রকাশের তিনটি পদ্ধতির নাম লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 770 (ET: N/A)]*
- **Three types of control statements and their graphical presentation using flowchart or flow graph.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1037-1038 (ET: BUET)]*
- **(ক) Loop কী? প্রবাহচিত্রসহ এর গঠন ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1084 (ET: N/A)]*
- **Write a pesudcode that takes in one positive number only and returns the factor for that number.** *[Combined Bank Senior Officer (IT/ICT) 2019 compact it 1113 (ET: DU)]*
- **Write down the psudo-code that accepts i, n is integer and value as input, store all n integers in an array, called pairs and return all pairs where the summation of individual's pair=value.** *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 compact it 1165 (ET: N/A)]*
- **Draw flowchart to input five positive numbers and sort them is ascending order.** *[Combined 3 Banks Assistant Programmer 2018 compact it 1199 (ET: N/A)]*

## Storage Classes (auto, static, register, extern) & Variable Scope (5, 3)

### What storage classes control
- **Simple idea:** when you create a variable, C must decide *where* to keep it, *how long* to keep it, *who* can see it, and *what value* it starts with. A **storage class** is the label that answers these questions.
- GfG: storage classes define the **lifetime, scope, and visibility of variables**, where they are stored, and how long their values persist.
- A storage class decides four things about a variable:
  1. **Scope** — where its name can be used (block / file / whole program).
  2. **Lifetime** — how long it stays in memory.
  3. **Default (initial) value** — garbage or zero.
  4. **Storage location** — RAM (stack/data segment) or a CPU register.
- C has **four** storage classes: `auto`, `static`, `register`, `extern`. (`typedef` is grouped with them only for syntax reasons; `volatile` and `const` are **type qualifiers**, not storage classes.)
- Syntax: `storage_class data_type variable_name;` — e.g. `static int count = 0;`

![Storage classes in C compared in a table: auto stored on the stack with garbage initial value, block scope and block lifetime; extern in the data segment, zero-initialised, global across multiple files, living till the end of the program; static in the data segment, zero-initialised, block scope but program lifetime; register in a CPU register, garbage initial value, block scope and block lifetime](images/c-storage-classes-gfg.webp)

*Four storage classes, and the table gives the four properties each question asks about — **where it is stored, its default value, its scope and its lifetime**. The row to study hardest is **`static`**, because it is the one that **splits scope from lifetime**: a static local variable is **visible only inside its block, yet it survives for the whole program**, so it keeps its value between calls and is **initialised only once**. (A static *global* or *function* means something different: it limits visibility to that one source file.) Note the **default-value column** too — `auto` and `register` start as **garbage**, while `static` and `extern` are **automatically zero**; relying on that difference is a common exam trick. **`auto`** is simply the default for every local variable, so the keyword is almost never written. **`register`** is only a **hint** to keep the variable in a CPU register for speed, and because a register has no memory address, **you cannot take `&` of a register variable** — modern compilers ignore the hint anyway. **`extern`** declares that a variable exists but is **defined elsewhere**, which is how several `.c` files share one global. (Diagram: GeeksforGeeks, "Storage Classes in C".)*
`static` is the one that most often surprises students, because its **scope** is still local but its **lifetime** is global.

### The four storage classes (GfG properties)
| Keyword | Scope | Default value | Where stored | Lifetime |
|---|---|---|---|---|
| `auto` | Local (block) | Garbage | RAM (stack) | Until the block/function ends |
| `static` | Local (block) | 0 | RAM | **Whole program run** |
| `register` | Local (block) | Garbage | CPU register if available, else RAM | Until the block/function ends |
| `extern` | Global | 0 | RAM | Whole program run |

#### 1. auto
- The **default** storage class for any variable declared inside a function/block — writing `auto` explicitly is optional and rarely done.
- `auto` cannot be used for a function (functions are not block-scoped).
- Created fresh every time the block is entered; destroyed when the block ends.
```c
#include <stdio.h>
int main() {
    auto int x = 10;   // same as: int x = 10;
    printf("%d", x);   // Output: 10
    return 0;
}
```

#### 2. static
- GfG: "Static variables preserve the value of their last use in their scope."
- A `static int count = 0;` inside a function is initialised only **once** (before the program starts using it); every later call sees the value left over from the previous call, not a fresh 0.
- Default value is **0** even without an initialiser.
```c
#include <stdio.h>
void counter() {
    static int count = 0;
    count++;
    printf("Count = %d\n", count);
}
int main() {
    counter();   // Count = 1
    counter();   // Count = 2
    return 0;
}
```
- If `count` were a normal (auto) variable, both calls would print `Count = 1`.
- `static` on a **global variable or function** has a second meaning: it limits visibility to **that one source file** (internal linkage).
- `static` **cannot** be used on a **function parameter** (a parameter lives only for one call).

#### 3. register
- GfG: "The compiler tries to store these variables in the register of the microprocessor if a free register is available making it much faster."
- Used for heavily used variables like loop counters.
- The compiler may **ignore** the request.
- You **cannot take the address** of a register variable (`&i` is an error), because a CPU register has no memory address (not from GfG page fetched; standard C rule).
```c
register int i;
for (i = 0; i < 5; i++)
    printf("%d ", i);      // Output: 0 1 2 3 4
```

#### 4. extern
- GfG: "Extern storage class simply tells us that the variable is defined elsewhere and not within the same block where it is used."
- `extern int x;` is a **declaration** only — no new memory. The real **definition** (`int x = 100;`) is in another place/file.
- Gives **global visibility** across files (external linkage).
```c
/* file1.c */
int globalVar = 100;          // definition

/* file2.c */
#include <stdio.h>
extern int globalVar;         // declaration: "it exists elsewhere"
void printGlobalVar() { printf("%d", globalVar); }   // 100
```
- Compile together: `gcc main.c printVar.c -o main`.

### Scope: local vs global
- GfG: "The scope of an identifier is the part of the program where the identifier may directly be accessible." C uses **lexical (static) scoping** — decided at compile time.
- **Local variable**: declared inside a function/block `{ }`; visible only there and in nested inner blocks; no linkage.
- **Global variable**: declared outside every function; visible to **every function** in the file (also called **file scope**). Has external linkage by default, so other files can use it with `extern`; adding `static` restricts it to the current file.
- The **lifetime** of a variable is how long it occupies memory; the **scope** is where its name can be legally used. These are two different ideas — a `static` local variable has **local scope** but **program-long lifetime**.

#### Local vs Global variable (written favourite)
| Point | Local variable | Global variable |
|---|---|---|
| Declared | Inside a function/block | Outside all functions |
| Scope | Only that block | Whole program (all functions) |
| Lifetime | Created on block entry, destroyed on exit | Entire program run |
| Default value | Garbage (if auto) | 0 |
| Stored in | Stack | Data segment (static memory) |
| Same name elsewhere | Allowed in other blocks, no conflict | One name for the whole program |
| Data sharing | Not shared; passed as parameters | Shared by all functions |
| Risk | Safe, easy to debug | Side effects, harder to debug in large programs |

#### Shadowing example (GfG idea)
```c
#include <stdio.h>
int main() {
    int x = 10, y = 20;
    {
        int y = 40;          // new y, hides the outer y
        x++; y++;
        printf("x = %d, y = %d\n", x, y);   // x = 11, y = 41
    }
    printf("x = %d, y = %d\n", x, y);       // x = 11, y = 20
    return 0;
}
```
- The inner `y` exists only inside the inner block. `x` was not re-declared, so the change to `x` is kept.

### Classic exam trick: static + recursion/loop
- A `static` local variable used inside a **loop** (e.g. `static int total=0; total += i;` called repeatedly) **accumulates** across calls, because it is not reset each time — the standard "running total" trick.
- Inside **recursive** functions (even recursive `main()`), a `static` variable keeps its value across every recursive call, unlike a normal local variable which would reset on each call.

**Worked example 1 — running total**
```c
int sum(int i) { static int total = 0; total += i; return total; }
int main() { for (int i = 1; i < 10; i++) printf("%d ", sum(i)); }
```
| Call i | total after | Printed |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 3 | 3 |
| 3 | 6 | 6 |
| 4 | 10 | 10 |
| ... | ... | ... |
| 9 | 45 | 45 |
Output: `1 3 6 10 15 21 28 36 45`

**Worked example 2 — static in recursive main**
```c
int main() {
    static int i = 5;
    if (--i) { printf("%d ", i); main(); }
}
```
- `i` is shared by all calls: 5→4 print 4, →3 print 3, →2 print 2, →1 print 1, →0 stop. Output: `4 3 2 1`.
- If `i` were not static, every call would start at 5 → prints `4 4 4 ...` forever (stack overflow).

**Worked example 3 — static inside a branching recursion**
```c
int recursion(int x) {
    int static y = 0;
    if (x <= 0) return 1;
    y = y + x;
    printf("%d\n", y);
    return recursion(x - 2) + recursion(x - 3);
}
// main: printf("%d\n", recursion(5));
```
| Call | y after | Printed |
|---|---|---|
| recursion(5) | 0+5 = 5 | 5 |
| recursion(3) | 5+3 = 8 | 8 |
| recursion(1) | 8+1 = 9 | 9 |
| recursion(-1), recursion(-2) | — | return 1 + 1 → recursion(1) = 2 |
| recursion(0) | — | return 1 → recursion(3) = 2 + 1 = 3 |
| recursion(2) | 9+2 = 11 | 11 |
| recursion(0), recursion(-1) | — | return 1 + 1 → recursion(2) = 2 |
- recursion(5) = 3 + 2 = 5. Output lines: `5 8 9 11 5`.

### Where each class lives in memory (not from GfG page fetched; standard layout)
| Memory area | What goes there |
|---|---|
| Stack | `auto` locals, function parameters |
| Data / BSS segment | Globals, `static` variables (BSS = zero-initialised ones) |
| CPU registers | `register` variables (if the compiler agrees) |
| Heap | `malloc`/`calloc` memory (not a storage class) |

### Advantages / uses
- `auto`: automatic cleanup, saves memory.
- `static`: counters, caching, "remember last value"; hide helper functions/globals inside one file.
- `register`: fast loop counters (modern compilers optimise anyway).
- `extern`: share one global variable between many `.c` files.
- Disadvantage of globals/extern: any function can change them → hidden side effects.

### Common exam traps & quick MCQ facts
- Four storage classes: **auto, register, static, extern**. `volatile`, `const`, `mutable` are not storage classes in C.
- Default storage class for local variables = **auto**.
- Default value: auto/register = **garbage**; static/extern/global = **0**.
- `static` local: **local scope, program lifetime**, initialised **once**.
- `static` cannot be used with a **function parameter**.
- `extern` has **global visibility**; `extern int x;` allocates no memory.
- `static` global/function = visible only in **its own file**.
- `register` is only a **request**; you cannot use `&` on a register variable.
- A variable with the same name usable in the whole program and all routines = **global variable**.
- Inner-block variable with the same name **shadows** the outer one.
- Recursive `main()` with `static int i=5; if(--i)` prints `4 3 2 1`.

### How to answer the previous questions
- **Recursive `main` with `static int i=5`:** static is shared across calls → `4 3 2 1` (worked example 2).
- **"Same name in whole program and all routines":** **global variable**.
- **"Not a storage class specifier":** **volatile** (it is a type qualifier).
- **"static cannot be used with":** **function parameter**.
- **"Global visibility":** **extern**.
- **`recursion(x)` with `int static y`:** trace with a table (worked example 3) → `5 8 9 11 5`. If the paper also has the bubble-sort `func`, sort `{39,22,11,34}` → `11 22 34 39`.
- **`sum(i)` with `static int total`:** running total `1 3 6 10 15 21 28 36 45` (worked example 1).
- **Local vs Global variable পার্থক্য:** use the local vs global table (declare place, scope, lifetime, default value, storage, risk) + a tiny code example.

*Source (GfG): Storage Classes in C, Scope Rules in C, Difference between Local Variable and Global Variable — https://www.geeksforgeeks.org/c/storage-classes-in-c/ , https://www.geeksforgeeks.org/c/scope-rules-in-c/ , https://www.geeksforgeeks.org/dsa/difference-between-local-variable-and-global-variable/*

**Previous MCQ questions:**
- **Which of the following Output of this program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
- **Variable which use same name in whole program and in its all routines thus best classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)]*
- **Which of the following is not a storage class specifier in C?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
- **In C, static storage class cannot be used with:** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
- **Which of the following storage classes have global visibility in C/C++?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*

**Previous Written questions:**
- **Output of the following program:** *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 compact it 868 (ET: BUET)]*
- **Write output:** *[DESCO Assistant Engineer (CSE) 2016 compact it 1268 (ET: N/A)]*
- **(ক) Local variable এবং Global variable এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 601 (ET: N/A)]*

## Structures & Unions (struct, union, nested structures, self-referential) (2, 6)

### What is a structure?
- **Simple idea:** an array can hold only one kind of item (all `int`, all `float`). But a student record has a name (text), an age (int) and a grade (float). A **structure** lets you keep all these different things together in one box.
- **GfG definition:** "A structure in C is a user-defined data type that groups related variables of different data types under a single name."
- **Real-life analogy:** an admission form — one form, many fields of different kinds.
- Declaration:
```c
struct Student {
    char name[50];
    int age;
    float grade;
};
```
- The variables inside are called **members** (or fields). The declaration only creates a **type**; memory is used only when you create a variable: `struct Student s1;`.
- Members are accessed with the **dot operator (`.`)** on a normal structure variable, and the **arrow operator (`->`)** when working through a **pointer** to a structure. (`ptr->age` is the same as `(*ptr).age`.)

| | **struct** | **union** |
|---|---|---|
| Memory | **each member gets its own space** | **all members share one space** |
| Total size | **sum of all members** (plus padding) | **size of the largest member** |
| How many members are usable at once | **all of them** | **only one** — writing to one corrupts the others |
| Use it for | grouping related data that must coexist | saving memory when only one field is valid at a time |

```c
struct Student { char name[50]; int age; float grade; };
/* size ~ 50 + 4 + 4 = 58, rounded up by padding to 60 */

union Value   { char name[50]; int age; float grade; };
/* size = 50, the largest member - all three overlap */
```

**That size difference is the single most asked question on this topic.** A `struct` lays
its members out one after another, so `sizeof` is the **sum** (plus **padding**, which the
compiler inserts so each member starts at an address suitable for its type — which is why a
struct is often slightly larger than you expect, and why **reordering members by size can
shrink it**). A `union` overlays them all at the **same address**, so `sizeof` is the
**largest member alone**, and storing a value in one member **destroys** whatever another
member held.

**Access** uses **`.` on a variable** (`s.age`) and **`->` through a pointer** (`p->age`,
which is `(*p).age`). A **nested structure** has another struct as a member
(`struct Date dob;`, reached as `s.dob.year`). A **self-referential structure** holds a
**pointer to its own type**, which is what makes linked lists and trees possible.
One structure variable bundles several different-type fields together as one unit.

### Using a structure — step by step
1. **Define** the type with `struct Name { members };` (note the `;` at the end).
2. **Create** a variable: `struct Student s1;`
3. **Initialise** it: `struct Student s1 = {"Rahul", 20, 18.5};`
4. **Access** members: `s1.age`, or `ptr->age` through a pointer.

```c
#include <stdio.h>
struct Student { int age; float marks; };
int main() {
    struct Student s = {20, 85.5};
    printf("Age: %d\n", s.age);                    // Age: 20
    printf("Marks: %.1f\n", s.marks);              // Marks: 85.5
    struct Student *ptr = &s;
    printf("Age using pointer: %d\n", ptr->age);   // Age using pointer: 20
    return 0;
}
```

### Structure basics
- **Members cannot be initialised inside the structure definition** in C. `struct xx { int x = 3; };` is a **compiler error**. Give values when you create the variable.
- Members are **not** automatically set to 0 — an uninitialised member holds garbage (default initialisation), unless the whole variable is initialised with `{...}` (then unlisted members zero out).
- **Initializer list**: `struct Student s = {20, 85.5};` fills members in declared order.
- **Designated initializer** (C99+, not C++): `struct Student s = {.age = 18, .name = "Vikas"};` — fields can be given in **any order**.
- **Copying**: `s2 = s1;` copies all members — but this is a **shallow copy**: if a member is a pointer to dynamically allocated data, only the pointer is copied, **not** the data it points to. A deep copy must be written by hand.
- **Size**: usually a bit **more** than the sum of member sizes, because the compiler adds **padding** bytes for memory alignment. **Packing** (`#pragma pack` or `__attribute__((packed))`) removes padding.
- **typedef with struct**: `typedef struct {...} Student;` lets you write `Student s;` instead of `struct Student s;` everywhere.
- **Bit fields**: a member can take only some bits: `unsigned int isReady : 1;` — saves memory (only in structures, not arrays).

#### Padding example (worked)
```c
struct A { char c; int i; };   // 1 + 3 (padding) + 4 = 8 bytes, not 5
struct B { char name[50]; int age; float grade; };  // 50 + 2 pad + 4 + 4 = 60
```
- GfG's `struct Student {char name[50]; int age; float grade;}` prints `Size: 60 bytes` (50 + 2 padding + 4 + 4).

### Passing structures to functions
| Way | Effect |
|---|---|
| By value | Function gets a full copy; changes do **not** affect the caller's structure |
| By pointer | Function gets the address; changes **do** affect the caller's structure, and avoids copying a large structure |

```c
struct A { int x; };
void increment(struct A a, struct A *b) { a.x++; b->x++; }
int main() {
    struct A a = {10}, b = {10};
    increment(a, &b);
    printf("a.x: %d  b.x: %d", a.x, b.x);   // a.x: 10  b.x: 11
}
```

### Nested structures
- A structure can contain **another structure** as a member. Access needs the dot operator **twice**: `p.b.x` (member `x` of member `b`, which is itself a structure, inside `p`).
- Two ways (GfG): **embedded nesting** (child struct declared inside the parent) and **separate nesting** (declared separately, then used as a member).
```c
#include <stdio.h>
struct child  { int x; char c; };
struct parent { int a; struct child b; };   // separate nesting
int main() {
    struct parent p = {25, 195, 'A'};
    printf("p.a = %d\n", p.a);       // p.a = 25
    printf("p.b.x = %d\n", p.b.x);   // p.b.x = 195
    printf("p.b.c = %c", p.b.c);     // p.b.c = A
    return 0;
}
```
- Real use: `struct Employee { char name[30]; struct Date dob; };` → `e.dob.year`.
- Embedded form:
```c
struct Employee {
    int id;
    struct Date { int d, m, y; } doj;   // declared inside
};
```

### Array of structures
- `struct Student list[3];` — 3 student records; access `list[1].age`.
- Array **inside** a structure: `char name[50];` is an array member.

### Self-referential structures
- GfG: "A self-referential structure contains a pointer member that points to another object of the same structure type."
```c
struct Node {
    int data;
    struct Node *next;
};
```
- A structure **cannot** contain a variable of its own type directly (the compiler could never compute its size), but a **pointer** to its own type is fine, because a pointer always has a fixed size.
- This is the building block for **linked lists, trees and graphs** — see the "Self-Referential Structures & Linked Lists" future topic for more.

### Unions
- A `union` looks just like a `struct` in syntax, but **all members share the same memory location** — only **one** member can hold a valid value at any moment.
- The union's **size = size of its largest member** (plus any padding), unlike a structure, whose size is roughly the **sum** of all member sizes.
- Writing to one member **overwrites** whatever was stored by any other member — this is the main "gotcha" tested in exams.

```c
#include <stdio.h>
union Data { int i; double d; char c; };
int main() {
    union Data data;
    data.i = 100;   printf("%d ", data.i);     // 100
    data.d = 99.99; printf("%.2f ", data.d);   // 99.99  (i is now destroyed)
    data.c = 'A';   printf("%c ", data.c);     // A
    printf("Size: %d", sizeof(data));          // Size: 8  (largest = double)
    return 0;
}
```
- Each value is printed **right after** it is written, so it is correct. Printing `data.i` at the end would give a garbage-looking number.

### Structure vs Union
| Aspect | Structure | Union |
|---|---|---|
| Keyword | `struct` | `union` |
| Memory | Each member has its **own** space | All members **share** one space |
| Size | ≈ sum of all members (+ padding) | = size of the **largest** member (+ padding) |
| Overlap | No overlap | Complete overlap |
| Values held at once | All members keep their values | Only the **last-written** member is valid |
| Initialise | All members at once | Only the first member (classic C) |
| Access | `.` or `->` | `.` or `->` (same) |
| Use | Records (student, employee) | Save memory when only one type is needed at a time |
- **Similarities (GfG):** both are user-defined, can hold different types, can be nested, support `=` and `sizeof`, can be passed by value, use `.`.
- Worked size example: `struct {int i; double d; char c;}` → 4 + 4 pad + 8 + 1 + 7 pad = **24** bytes (typical 64-bit, not from GfG); the same members in a `union` → **8** bytes.

### Structure vs Array (very common written question)
| Aspect | Array | Structure |
|---|---|---|
| Data type | **Homogeneous** (all same type) | **Heterogeneous** (different types) |
| Access | Index with `[]` — `a[2]` | Dot operator — `s.age` |
| Declaration | `int a[5];` — no keyword | `struct` keyword |
| Memory | Always contiguous | May have padding gaps |
| Size | Fixed: count × element size | Sum of members + padding |
| Pointer nature | Name acts as pointer to first element | Not a pointer |
| Bit fields | Not possible | Possible |
| Speed | Fast traversal/searching | Slower to traverse |
| Classification | Non-primitive (derived) type | User-defined type |
| Assignment `=` | Whole array cannot be assigned | Whole structure can be assigned |

Example:
```c
int marks[3] = {80, 75, 90};                 // array: 3 ints
struct Student s = {"Rahim", 21, 3.75};      // structure: string + int + float
printf("%d %s %d", marks[1], s.name, s.age);  // 75 Rahim 21
```

### Advantages / uses of structures
- Make custom types for real entities (student, employee, date, complex number).
- Group related mixed data → cleaner code.
- Build linked lists, trees, stacks, graphs.
- Pass or return many related values together.
- Model records in management systems (banking, student records).

### Common exam traps & quick MCQ facts
- Member initialisation **inside** the struct definition → **compile error** in C (allowed in C++11).
- `.` for a struct variable; `->` for a pointer to struct; `p->x` = `(*p).x`.
- `sizeof(struct)` ≥ sum of members (padding); `sizeof(union)` = largest member (+ padding).
- Only **one** union member is valid at a time; writing one overwrites the others.
- A struct cannot contain itself, only a **pointer** to itself (self-referential).
- Structure = heterogeneous; array = homogeneous.
- Bit fields exist only in structures/unions.
- `s2 = s1` is a **shallow copy**.
- Designated initializers `{.age = 18}` are C99, not C++.
- Reading a struct through a `char*` walks it byte by byte: `*((char*)p + 1)` = second byte.
- `'c' + 3` = 99 + 3 = 102 = `'f'`.

### How to answer the previous questions
- **"Determine Output" — struct with `int x=3; char name[]="hello";` inside the definition:** **Compiler Error** (members cannot be initialised in the declaration).
- **"Find Output" — `struct Testnode {char x, y, z;}` read through `(char*)node2 + 1` and `+ 2`:** char pointer moves 1 byte = next member; third member `'c'+3` prints as **f**; the key answer is **0, f**.
- **Structure vs Array (any wording, Bangla too):** give the structure vs array table (homogeneous vs heterogeneous, `[]` vs `.`, keyword, size, bit fields) + the small example.
- **Nested structure:** definition + two ways (embedded / separate) + the `parent`/`child` example with `p.b.x`.
- **Structure vs Union with example:** the table + the `union Data` example (size 8, overwrite) + a struct example showing separate memory.

*Source (GfG): C Structures, Unions in C, Difference Between Structure and Union in C, Difference between Structure and Array in C — https://www.geeksforgeeks.org/c/structures-c/ , https://www.geeksforgeeks.org/c/c-unions/ , https://www.geeksforgeeks.org/c/structure-vs-union-in-c/ , https://www.geeksforgeeks.org/c/difference-between-structure-and-array-in-c/*

**Previous MCQ questions:**
- **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
- **Find Output:** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*

**Previous Written questions:**
- **What is the main difference between structure and array in C programming? Explain with examples.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 635 (ET: N/A)]*
- **Difference between array and structure data type.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 679 (ET: N/A)]*
- **What is nested structure in C programming? Explain with example.** *[SPCB Sub-Assistant Programmer 2022 compact it 741 (ET: N/A)]*
- **(ii) C Programming Language এ Array and Structure এর মধ্যে পার্থক্য লিখুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 784 (ET: N/A)]*
- **Write the difference between Structure and Array.** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 922 (ET: N/A)]*
- **(খ) C প্রোগ্রামিং ল্যাঙ্গুয়েজে Structure ও Union এর মধ্যে পার্থক্য কী? উদাহরণসহ লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1083 (ET: N/A)]*

## File Handling in C (fopen, fread/fwrite, fseek) (0, 4)

### Why file handling
- **Simple idea:** variables live in RAM, so they disappear when the program ends. A **file** lives on the disk, so its data stays. File handling is how a program saves and loads that data.
- **GfG definition:** "File handling in C is the process in which we create, open, read, write, and close operations on a file."
- **Real-life analogy:** a notebook. You open it, read or write, and close it. If you forget to close it properly, some notes may not be saved.
- File handling lets a C program **create, open, read, write and close** files, so data survives after the program ends (unlike variables, which are lost when the program closes).
- Main functions: `fopen()`, `fclose()`, `fread()`, `fwrite()`, `fprintf()`, `fscanf()`, `fseek()`, `fgets()`, `fputs()`. All are in **`<stdio.h>`**.
- Every open file is handled through a **file pointer** of type `FILE *`.

| Step | Function | Notes |
|---|---|---|
| **1. Open** | `FILE *fp = fopen("file.txt", "r");` | returns **`NULL` on failure — always check it** |
| **2. Read** | `fscanf` (formatted) · `fgets` (a line) · `fgetc` (one char) · `fread` (binary block) | |
| **3. Write** | `fprintf` · `fputs` · `fputc` · `fwrite` | |
| **4. Position** | `fseek(fp, offset, origin)` · `ftell(fp)` · `rewind(fp)` | origin is `SEEK_SET`, `SEEK_CUR` or `SEEK_END` |
| **5. Close** | `fclose(fp);` | **flushes the buffer** — skip it and the last writes may be lost |

**The file modes are what most questions turn on:**

| Mode | If the file exists | If it does not | Position |
|---|---|---|---|
| **`r`** | opens for reading | **fails, returns NULL** | start |
| **`w`** | **erases all its contents** | creates it | start |
| **`a`** | keeps the contents | creates it | **end** — appends |
| **`r+`** | read **and** write | fails | start |
| **`w+`** | read and write, **truncating it first** | creates it | start |
| **`a+`** | read and append | creates it | end for writing |

Add **`b`** (`rb`, `wb`) for **binary** files — the difference matters on Windows, where text
mode translates line endings. **`w` silently destroys an existing file**, which is the trap
in that table. Other points: **`EOF`** marks the end of input and is what `feof`/`fgetc`
report; **`stdin`, `stdout` and `stderr`** are three `FILE *` streams opened automatically;
and `fprintf(stderr, ...)` is used for errors because **stderr is unbuffered**.
Every file operation follows the same pattern: open → work with it → close.

### Steps of file handling
1. Declare a file pointer: `FILE *fptr;`
2. Open the file: `fptr = fopen("file.txt", "w");`
3. Check for failure: `if (fptr == NULL) { ... }`
4. Read or write using file functions.
5. Close it: `fclose(fptr);`

### Types of files
| Text file | Binary file |
|---|---|
| Stores data as human-readable characters (`.txt`) | Stores data as raw bytes (0s and 1s) (`.bin`) |
| Modes without `b`: `r`, `w`, `a`, `r+`, `w+`, `a+` | Modes with `b`: `rb`, `wb`, `ab`, `rb+`, `wb+`, `ab+` |
| Functions: `fprintf`, `fscanf`, `fputs`, `fgets`, `fputc`, `fgetc` | Functions: `fwrite`, `fread` |
| Open in any text editor | Not readable in an editor |
| Good for simple text | Better for structures and arrays (exact copy of memory) |

### Opening a file
- `FILE *fopen(const char *filename, const char *mode);` — returns a **file pointer** on success, or `NULL` if the file could not be opened. **Always check for `NULL`** before using the pointer.
- `filename` can be a plain name (same folder) or a full path.
- `fopen()` can also **create** a file if it does not already exist — with modes `w`, `w+`, `wb`, `wb+`, `a`, `a+`, `ab`, `ab+`.

### File access modes (GfG)
| Mode | Meaning | If file does not exist |
|---|---|---|
| `r` | Read (text) | Returns NULL |
| `w` | Write (text); **erases** old content | Creates it |
| `a` | Append (text); adds to the end | Creates it |
| `r+` | Read and write (text) | Returns NULL |
| `w+` | Read and write (text); erases old content | Creates it |
| `a+` | Read and append (text) | Creates it |
| `rb`, `wb`, `ab` | Same as above, but **binary** | same rules |
| `rb+`, `wb+`, `ab+` | Read and write combined (binary) | same rules |

### Reading and writing functions
| Job | Text functions | Binary functions |
|---|---|---|
| Write | `fprintf()` formatted, `fputs()` a string, `fputc()`/`putc()` a char, `putw()` an int | `fwrite()` |
| Read | `fscanf()` formatted, `fgets()` a line, `fgetc()`/`getc()` a char, `getw()` an int | `fread()` |
- `fgets()` reads a whole **line**, including spaces, which is why it is preferred over `fscanf("%s",...)` for reading text with spaces.
- `fwrite()`/`fread()` need the element **size** and **count** as extra parameters, since binary data has no natural "end of word" marker like text does.

#### Example 1 — write a line to a text file (GfG)
```c
#include <stdio.h>
int main() {
    FILE *fptr;
    char data[50] = "GeeksforGeeks-A Computer Science Portal for Geeks";
    fptr = fopen("file.txt", "w");          // create / overwrite
    if (fptr == NULL) { printf("The file is not opened."); return 1; }
    fputs(data, fptr);                      // write the string
    fputs("\n", fptr);
    fclose(fptr);
    printf("Data successfully written in file file.txt\n");
    return 0;
}
```

#### Example 2 — read the file line by line (GfG)
```c
FILE *fptr = fopen("file.txt", "r");
char data[50];
if (fptr == NULL) printf("file.txt file failed to open.");
else {
    while (fgets(data, 50, fptr) != NULL)   // NULL at end of file
        printf("%s", data);
    fclose(fptr);
}
// Output: GeeksforGeeks-A Computer Science Portal for Geeks
```

#### Example 3 — binary write and read of a structure (GfG)
```c
struct threeNum { int n1, n2, n3; };
struct threeNum num = {1, 5, 6};
FILE *fptr = fopen("binaryFile.bin", "wb");
int flag = fwrite(&num, sizeof(struct threeNum), 1, fptr);   // returns items written
fclose(fptr);

fptr = fopen("binaryFile.bin", "rb");
fread(&num, sizeof(struct threeNum), 1, fptr);
printf("n1: %d\tn2: %d\tn3: %d\n", num.n1, num.n2, num.n3); // n1: 1  n2: 5  n3: 6
fclose(fptr);
```
- `fwrite(ptr, size, nmemb, fp)` and `fread(ptr, size, nmemb, fp)`: `ptr` = memory block, `size` = bytes per item, `nmemb` = number of items, `fp` = file pointer. Both **return the number of items** written/read.

#### Example 4 — read formatted records and compute totals
File `accounts.txt` (one record per line: `accountNo type balance`):
```
1001 saving 25000
1002 current 40000
1003 saving 78000
1006 saving 92000
```
```c
#include <stdio.h>
#include <string.h>
int main(void) {
    FILE *fp = fopen("accounts.txt", "r");
    int acc; char type[20]; double bal, total = 0, high = -1, second = -1;
    if (fp == NULL) { printf("Cannot open file\n"); return 1; }
    while (fscanf(fp, "%d %s %lf", &acc, type, &bal) == 3) {   // 3 fields read
        if (strcmp(type, "saving") == 0) {
            total += bal;
            if (bal > high) { second = high; high = bal; }
            else if (bal > second && bal != high) second = bal;
        }
    }
    fclose(fp);
    printf("Total=%.0f Highest=%.0f Second=%.0f\n", total, high, second);
    return 0;
}
// Output: Total=195000 Highest=92000 Second=78000
```
- `fscanf` returns how many fields it filled; the loop stops at end of file.
- Highest and second highest are found in **one pass** (O(n)), no sorting needed.

### EOF (End Of File)
- GfG: "The getc() and some other file reading functions return EOF (End Of File) when they reach the end of the file while reading."
- `EOF` is a macro (usually `-1`). `fgets` returns `NULL` at the end; `feof(fp)` returns non-zero once the end has been reached.
- After any read, the file pointer moves automatically to just after the last character read.
```c
int ch;
while ((ch = fgetc(fp)) != EOF)   // ch must be int, not char
    putchar(ch);
```

### Moving around in a file (random access)
- `fseek(file_pointer, offset, position)` — jumps to a specific byte position. `offset` can be positive or negative.
- `position` (origin) has three constants:

| Constant | Value | Counts from |
|---|---|---|
| `SEEK_SET` | 0 | Beginning of file |
| `SEEK_CUR` | 1 | Current position |
| `SEEK_END` | 2 | End of file |

- `ftell(file_pointer)` — returns the **current** position of the file pointer (bytes from the start).
- `rewind(file_pointer)` — resets the file pointer back to the **very start** of the file (same as `fseek(fp, 0, SEEK_SET)`).
- GfG example: `fseek(fptr, -6, SEEK_END); fputs("GeeksforGeeks", fptr);` overwrites starting 6 bytes before the end.
- Trick to get file size: `fseek(fp, 0, SEEK_END); long size = ftell(fp);`

### Closing a file
- `fclose(file_pointer);` **must** be called after finishing with a file — it flushes any buffered data to disk, releases the file, and returns `0` on success or `EOF` on failure.
- Forgetting `fclose()` can lose buffered data that was never actually written to disk.

### Other useful file functions
| Function | Job |
|---|---|
| `feof(fp)` | True when end of file reached |
| `ferror(fp)` | True if a read/write error happened |
| `fflush(fp)` | Force buffered output to disk |
| `remove("a.txt")` | Delete a file |
| `rename("a.txt", "b.txt")` | Rename a file |

### Same idea in Python (asked in this bank)
- `open(filename, mode)` — default mode `'r'`. `with open(...) as f:` closes the file automatically, even if an error happens.
- `f.read()` = whole file, `f.readline()` = one line, `f.readlines()` = list of all lines (readline/readlines not from GfG page fetched).
- Properties: `f.name`, `f.mode`, `f.closed`. Missing file raises `FileNotFoundError`.

**First 10 lines, sorted:**
```python
def first_ten_sorted(filename):
    try:
        with open(filename, 'r') as f:
            lines = f.readlines()[:10]          # first 10 lines
    except FileNotFoundError:
        print("File not found:", filename)
        return []
    lines = [line.rstrip('\n') for line in lines]
    lines.sort()                                # alphabetical order
    for line in lines:
        print(line)
    return lines
```

**Change `.jpeg` to `.png` (rename vs real conversion):**
```python
import os
from PIL import Image
def jpeg_to_png(folder, filename):
    name, ext = os.path.splitext(filename)
    if ext.lower() not in ('.jpeg', '.jpg'):
        return None
    old_path = os.path.join(folder, filename)
    new_path = os.path.join(folder, name + '.png')
    Image.open(old_path).save(new_path, 'PNG')   # real conversion
    # os.rename(old_path, new_path) would only change the name, not the format
    return new_path
```
(Python Pillow/os code: not from GfG.)

### Advantages of file handling
- **Data persistence** — data stays after the program ends.
- **Reusability** — saved data can be read again by many programs.
- **Large data** — files can hold far more than memory.
- **Portability** — files can be copied to other computers.

### Common exam traps & quick MCQ facts
- File functions are declared in **`<stdio.h>`**; file pointer type is **`FILE *`**.
- `fopen` returns **NULL** on failure — always check.
- `"w"` **erases** an existing file; `"a"` keeps content and writes at the end.
- `"r"` on a missing file → NULL; `"w"`/`"a"` create the file.
- Add **`b`** for binary: `rb`, `wb`, `ab`.
- `fseek` origins: **SEEK_SET = 0, SEEK_CUR = 1, SEEK_END = 2**.
- `ftell` = current position; `rewind` = go to start.
- `fread`/`fwrite` take **4 arguments** and return the **number of items**, not bytes.
- `fgets` stops at newline or `n-1` chars and keeps the `\n`; returns NULL at end.
- `EOF` is usually **-1**; store `fgetc` result in an **int**.
- `fclose` returns **0** on success.
- Python `with open(...)` auto-closes the file.

### How to answer the previous questions
- **"Top 5 C file management functions":** `fopen()`, `fclose()`, `fprintf()`/`fputs()`, `fscanf()`/`fgets()`, `fread()`/`fwrite()` (also `fseek()`) — give a one-line purpose and syntax for each, plus the modes table.
- **Python function: filename → first 10 lines ordered:** `with open`, `readlines()[:10]`, strip, `sort()`, print (code above).
- **`accounts.txt` total, highest, second highest saving balance:** state the assumed file format, then Example 4 — `fopen` + NULL check, `fscanf` loop, `strcmp` for "saving", one-pass top-two logic, `fclose`.
- **Python: `.jpeg` → `.png`:** `os.path.splitext` + either `os.rename` (name only) or Pillow `Image.open().save(..., 'PNG')` (real conversion); explain the difference.

*Source (GfG): File Handling in C, File Handling in Python — https://www.geeksforgeeks.org/c/basics-file-handling-c/ , https://www.geeksforgeeks.org/python/file-handling-python/*

**Previous Written questions:**
- **Name Top C 5 File Management Function Name.** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*
- **Write a function in Python programming language which takes a filename as parameter, orders first 10 line in output.** *[BCC Assistant Programmer 12.02.2021 compact it 814 (ET: BUET)]*
- **You have a file name accounts.txt which contain the following information. Now write a C/C++/Java program to find the following: Total balance of saving account, Find the highest and second highest balance of saving account.** *[NRCC Assistant Programmer 2021 compact it 931-932 (ET: N/A)]*
- **Folder থেকে একটি Image নিয়ে ঐ Image এর নামের .jpeg extention কে .png extention এ convert করার জন্য Python language এর Function লিখুন?** *[PGCB Sub-Assistant Engineer (CSE) 2020 compact it 1046 (ET: BUET)]*

## Function Pointers & Callback Functions (0, 0)

**Why it may come:** Pointers and Functions are both already very frequent in this bank, and combining the two into "a pointer that stores a function's address" is the natural next-level question once basic pointers are mastered.

### What is a function pointer?
- **Simple idea:** a function's machine code also sits somewhere in memory, so it also has an address. A **function pointer** is a variable that remembers that address, so you can call the function **through the pointer**.
- **GfG definition:** a function pointer "stores the address of a function, enabling indirect function calls", which gives "dynamic function selection" — commonly used for callbacks and event handling.
- **Real-life analogy:** a TV remote button that you can re-program. Pressing the same button can run "volume up" today and "channel change" tomorrow, depending on what you stored in it.
- Declaration: `return_type (*pointer_name)(parameter_types);` — the **parentheses around the name are essential**; without them, `int *f(int, int);` declares a **function that returns an `int*`**, not a pointer variable.

```c
int add(int a, int b)      { return a + b; }
int subtract(int a, int b) { return a - b; }

int (*op)(int, int);       /* a pointer to a function taking (int,int), returning int */

op = add;        printf("%d", op(2, 3));   /* 5  - called through the pointer   */
op = subtract;   printf("%d", op(2, 3));   /* -1 - same call site, new behaviour */
```

| Point | Detail |
|---|---|
| **Declaration** | **`int (*op)(int, int);`** — the brackets around `*op` are essential; **`int *op(int,int)`** instead declares a *function returning an int pointer* |
| **Assignment** | `op = add;` — a **function name is already its address**, so `&add` is the same thing |
| **Calling** | `op(2, 3)` or the older explicit form `(*op)(2, 3)` |
| **Why it exists** | it lets the **decision of which function to run be made at run time** |

**A callback is simply a function pointer passed to another function**, so that the callee
can call back into code the caller chose. The standard-library example everyone meets is
**`qsort`**, whose last parameter is a comparison function — that is how one sorting routine
sorts any type in any order. The other classic use is a **jump table**: an **array of function
pointers** indexed by a menu choice or an opcode, which replaces a long `switch` and is how
interrupt vectors and state machines are built. Function pointers are also how C programs
achieve **polymorphism** — a struct holding function pointers is, in effect, a hand-built
virtual table, which is exactly what C++ generates for you.
The pointer can be pointed at any function with a **matching signature**, and the caller does not need to know which one until run time.

### Reading the declaration (very common MCQ style)
| Declaration | Meaning |
|---|---|
| `int (*fp)(int, int);` | `fp` is a pointer to a function taking two `int`s and returning `int` |
| `int *fp(int, int);` | `fp` is a **function** that returns `int*` (not a pointer variable) |
| `void (*fp)();` | Pointer to a function that takes nothing useful and returns nothing |
| `int (*ops[4])(int, int);` | **Array of 4** function pointers |
| `int (*a)[10];` | Pointer to an **array** of 10 ints (not a function pointer) |
| `typedef int (*Op)(int, int);` | `Op` becomes a type name for this function-pointer type |

### Declaring and using — step by step
1. Write a normal function: `int add(int a, int b) { return a + b; }`
2. Declare a pointer with the same signature: `int (*fptr)(int, int);`
3. Store the address: `fptr = &add;` or simply `fptr = add;` (function name alone already means its address).
4. Call through it: `fptr(10, 5)` or `(*fptr)(10, 5)` — both work.

```c
#include <stdio.h>
int add(int a, int b) { return a + b; }
int main() {
    int (*fptr)(int, int);   // declare
    fptr = &add;             // or simply: fptr = add;
    printf("%d", fptr(10, 5));  // calls add(10, 5) -> 15
    return 0;
}
```
Output: `15`

### Properties (GfG)
- Points to **code** memory, not data.
- Must match the **exact signature** (return type + parameter types) of the function it points to.
- One pointer can point to **different functions** that share the same signature.
- It **cannot** do pointer arithmetic (like `fptr++`) the way a data pointer can.
- Can be stored in arrays to build **function tables**.

### Callback functions
- **GfG definition:** a callback is "a function that is passed as an argument to another code, which is expected to call back (execute) the argument at a given time." In C callbacks are built **with function pointers**.
- **How a callback works (GfG, 4 steps):**
  1. Define the callback function.
  2. Declare a function pointer that matches its signature.
  3. Pass the pointer as an argument to another function.
  4. That function invokes the callback through the pointer.

```c
#include <stdio.h>
void A() { printf("I am function A"); }
void B(void (*ptr)()) { (*ptr)(); }   // B calls whatever function is passed to it
int main() {
    void (*ptr)() = &A;
    B(ptr);                            // Output: I am function A
    return 0;
}
```

#### Callback example — choose the bigger number (GfG)
```c
int comp(int a, int b) { return (a > b) ? a : b; }
void Max(int (*callback)(int, int), int x, int y) {
    int res = callback(x, y);
    printf("Given Numbers: %d, %d\n", x, y);
    printf("%d is greater", res);
}
int main() { Max(comp, 7, 10); }
// Given Numbers: 7, 10
// 10 is greater
```

#### Calculator with callbacks (GfG)
```c
int add(int a, int b) { return a + b; }
int subtract(int a, int b) { return a - b; }
void calc(int a, int b, int (*op)(int, int)) { printf("%d\n", op(a, b)); }
int main() {
    calc(10, 5, add);        // 15
    calc(10, 5, subtract);   // 5
}
```
- `calc` does not know which operation it runs; the **caller decides** by passing a function.

### Arrays of function pointers
- Multiple related functions can be stored in one array and picked by index — handy for building a simple "menu" of operations selected by an index instead of a long if-else / switch chain.
```c
int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }
int mul(int a, int b) { return a * b; }
int divd(int a, int b) { return (b != 0) ? a / b : -1; }
int main() {
    int (*farr[])(int, int) = {add, sub, mul, divd};
    int x = 10, y = 5;
    printf("Sum: %d\n", farr[0](x, y));        // Sum: 15
    printf("Difference: %d\n", farr[1](x, y)); // Difference: 5
    printf("Product: %d\n", farr[2](x, y));    // Product: 50
    printf("Divide: %d", farr[3](x, y));       // Divide: 2
}
```

### Function pointers inside a structure (OOP-like C, GfG)
- A `struct` can hold function pointers, which **imitates member functions** (methods) of C++ classes.
```c
typedef struct Rect {
    int w, h;
    void (*set)(struct Rect*, int, int);
    int  (*area)(struct Rect*);
} Rect;
int  area(Rect *r) { return r->w * r->h; }
void set(Rect *r, int w, int h) { r->w = w; r->h = h; }
int main() {
    Rect r;  r.set = set;  r.area = area;
    r.set(&r, 10, 5);
    printf("Rectangle Area: %d", r.area(&r));   // Rectangle Area: 50
}
```

### Library use: qsort() with a comparator callback
- `qsort(array, count, size, compare);` — in **`<stdlib.h>`**, returns nothing (`void`).
- `compare` is a function pointer: `int compare(const void *a, const void *b)`.
- Comparator rule: return **negative** if a comes first, **0** if equal, **positive** if a comes after.

```c
#include <stdio.h>
#include <stdlib.h>
int comp(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;   // cast void* first
    if (x < y) return -1;
    if (x > y) return 1;
    return 0;
}
int main() {
    int arr[] = {5, 2, 3, 1, 4};
    int n = sizeof(arr) / sizeof(arr[0]);
    qsort(arr, n, sizeof(arr[0]), comp);
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);   // 1 2 3 4 5
}
```
- For **descending** order just swap the `return -1` and `return 1`.
- GfG warns: avoid `return x - y;` in comparators — it can overflow for extreme values.

### Direct call vs call through a function pointer
| Point | Direct call `add(2,3)` | Through pointer `fp(2,3)` |
|---|---|---|
| Which function | Fixed at compile time | Chosen at run time |
| Flexibility | Low | High (callbacks, tables, plug-ins) |
| Readability | Very easy | Harder (declaration syntax) |
| Speed | Slightly faster | One extra indirection (not from GfG) |

### Data pointer vs function pointer
| Point | Data pointer (`int *p`) | Function pointer (`int (*f)(int)`) |
|---|---|---|
| Points to | A variable / data | Executable code |
| Dereference | `*p` gives the value | `(*f)(x)` or `f(x)` calls the function |
| Arithmetic | `p++` allowed | Not allowed |
| `malloc` / `free` | Yes | No |

### Applications
- **Callbacks** — event handlers (button click), signal handlers.
- **Sorting** — custom comparators for `qsort()` / `bsearch()`.
- **Asynchronous operations** — notify when a task is finished.
- **Function tables / menus** — calculator, state machines, command dispatchers.
- **Plug-in or driver design** — library calls user-supplied logic without knowing it in advance.
- **OOP in C** — function pointers inside structs act like methods.

### Common exam traps & quick MCQ facts
- Syntax: `return_type (*name)(params);` — brackets around `*name` are mandatory.
- `int *f(int);` = function returning `int*`; `int (*f)(int);` = pointer to function.
- `fp = add;` and `fp = &add;` are the same; `fp(2,3)` and `(*fp)(2,3)` are the same.
- Signature (return type + parameter types) must match.
- No arithmetic (`fp++`) on function pointers.
- A callback is implemented using a **function pointer**.
- `qsort` is in `<stdlib.h>`; its comparator takes two `const void *`.
- Comparator returns negative / zero / positive.
- Array of function pointers: `int (*farr[])(int, int) = {add, sub};` → `farr[1](10,5)` = 5.
- `typedef` makes function-pointer types readable.

### How to answer the previous questions
No previous question in this bank yet; likely patterns and how to answer them:
- **"What is a function pointer? Write syntax and example":** definition + syntax + `add` example with output 15.
- **"What is a callback function?":** GfG definition + the 4 steps + `A`/`B` example.
- **"Output" with `farr[i](x, y)`:** find which function sits at index `i`, then compute.
- **"Decode the declaration":** use the reading-the-declaration table.
- **"Use of function pointers":** list the applications above (qsort, events, menus).

*Source (GfG): Function Pointer in C, Callbacks in C, qsort() Function in C — https://www.geeksforgeeks.org/c/function-pointer-in-c/ , https://www.geeksforgeeks.org/c/callbacks-in-c/ , https://www.geeksforgeeks.org/c/qsort-function-in-c/*

## Preprocessor Directives & Macros (#define, #include, conditional compilation) (0, 0)

**Why it may come:** `#define` macro pitfalls already showed up in this bank's output-tracing questions (e.g. `#define x 9+2/4*3...`, `#define max(a,b) (a>b?a:b)` with `max(i++, ++j)`); a dedicated preprocessor topic is a natural follow-up.

### What is the preprocessor?
- **Simple idea:** before the compiler reads your program, a helper program goes through it like "find and replace" in a word processor. That helper is the **preprocessor**.
- **GfG definition:** "Preprocessors are programs that process C source code before compilation. They perform tasks such as expanding macros, including header files, and handling conditional compilation."
- Every line starting with **`#`** is a **preprocessor directive**. Directives do **not** end with a semicolon.
- It is the **first stage** of building a C program.

![The C compilation process: the source file goes to the preprocessor producing a .i file, then the compiler producing assembly .s, then the assembler producing object code .o, then the linker producing the executable](images/c-compilation-gfg.png)

*Four stages, four intermediate files — and the preprocessor is the first of them, which is the point. **Preprocessor:** handles everything beginning with **`#`** before the compiler sees a single line of C. `#include` **pastes the header file's text in**; `#define` does **plain textual substitution** (it is **not** a variable and has **no type**); `#ifdef`/`#ifndef`/`#endif` include or discard whole blocks (**conditional compilation**, and the basis of include guards). The output `.i` file contains **no `#` lines at all**. **Compiler:** turns that into **assembly (`.s`)** and is where syntax and type errors appear. **Assembler:** turns assembly into **machine-code object files (`.o`)**. **Linker:** joins your object files with the **library code** and resolves every symbol — which is why calling an undefined function gives a **linker error, not a compiler error**, a standard exam distinction. On macro hygiene: because `#define` is textual, **always bracket the parameters** — `#define SQ(x) ((x)*(x))`, since `SQ(a+b)` would otherwise expand to `a+b*a+b`. Macros are **faster (no function call) but type-unsafe and debugged with difficulty**, unlike real functions. (Diagram: GeeksforGeeks, "Compiling a C Program: Behind the Scenes".)*
The preprocessor is a **text substitution** stage — it does not understand C syntax or types the way the compiler does.

### Main kinds of directives
| Directive | Job |
|---|---|
| `#define` / `#undef` | Create or remove a macro (constant or code snippet) |
| `#include` | Insert the contents of another file |
| `#if` / `#ifdef` / `#ifndef` / `#elif` / `#else` / `#endif` | **Conditional compilation** — include/exclude code based on a condition |
| `#pragma` | Compiler-specific instructions (warnings, alignment, optimisation) |
| `#error` | Stop compilation with a custom error message |
| `#line` | Change the line number / file name the compiler reports |

### Macros
- **Object-like macro** (a named constant): `#define LIMIT 5` replaces every later use of `LIMIT` with `5`, **before** compilation — no semicolon at the end of a `#define`.
```c
#include <stdio.h>
#define LIMIT 5
int main() {
    for (int i = 0; i < LIMIT; i++)
        printf("%d \n", i);      // 0 1 2 3 4 (one per line)
    return 0;
}
```
- **Function-like macro** (takes arguments): `#define AREA(l, b) (l * b)` → `AREA(10, 5)` becomes `(10 * 5)` = **50**.
- A function-like macro expands only when its name is followed by `(`.
- **`#undef`** removes a macro; after that the name is unknown (or can be reused as a normal variable).
```c
#define LIMIT 1000
printf("%d", LIMIT);   // 1000
#undef LIMIT
int LIMIT = 1001;
printf("%d", LIMIT);   // 1001
```

### The big trap: text substitution, not evaluation
Macro arguments are **not evaluated first**; the text is pasted as-is. Operator precedence then decides the result.

**Worked example 1 — missing brackets (GfG)**
```c
#define MULTIPLY(a, b) a * b
MULTIPLY(2 + 3, 3 + 5)   // becomes 2 + 3 * 3 + 5 = 2 + 9 + 5 = 16, not 40
#define MULTIPLY2(a, b) (a) * (b)
MULTIPLY2(2 + 3, 3 + 5)  // (2 + 3) * (3 + 5) = 40
```

**Worked example 2 — CUBE (GfG)**
```c
#define CUBE(b) b*b*b
CUBE(1+2)        // 1+2*1+2*1+2 = 1+2+2+2 = 7   (wrong)
#define CUBE2(b) (b)*(b)*(b)
CUBE2(1+2)       // (1+2)*(1+2)*(1+2) = 27      (right)
```

**Worked example 3 — division around the macro**
```c
#define square(x) x*x
int r = 36 / square(6);   // 36 / 6 * 6 = 6 * 6 = 36  (not 1)
```
- Fix: `#define square(x) ((x)*(x))` → `36 / ((6)*(6))` = 1. GfG shows an `inline` function gives the correct 1.

**Worked example 4 — side effect with `++` (this bank, DESCO)**
```c
#define max(a,b) (a>b?a:b)
int i = 1, j = 2, k = 0;
k = max(i++, ++j);        // (i++ > ++j ? i++ : ++j)
```
| Step | What happens | i | j |
|---|---|---|---|
| `i++ > ++j` | compare 1 > 3 → false; i becomes 2, j becomes 3 | 2 | 3 |
| false branch `++j` | j becomes 4, value 4 | 2 | 4 |
- `k = 4`. A real function `max(i++, ++j)` would return 3 — the macro evaluated `++j` **twice**.

**Worked example 5 — constant expression macro**
```c
#define x 9+2/4*3
printf("%d", x * 2);   // 9 + 2/4*3*2 = 9 + 0*3*2 = 9 + 0 = 9
```
- `2/4` is integer division = 0, and `*2` sticks to the last term, not to the whole "x".

**Rule:** put brackets around **every parameter** and around the **whole body**: `#define SQR(x) ((x)*(x))`. Even then, arguments with side effects (`i++`) can run more than once.

### Special macro operators (GfG)
| Operator | Name | Example | Result |
|---|---|---|---|
| `#` | Stringizing | `#define get(a) #a` → `get(GeeksQuiz)` | `"GeeksQuiz"` |
| `##` | Token pasting | `#define merge(a, b) a##b` → `merge(12, 34)` | `1234` |
| `\` | Line continuation | multi-line macro body | one long macro |

```c
#define PRINT(i, limit)        \
    while (i < limit) {        \
        printf("GeeksQuiz ");  \
        i++;                   \
    }
```

### Predefined macros
| Macro | Gives |
|---|---|
| `__FILE__` | Current file name (string) |
| `__LINE__` | Current line number (int) |
| `__DATE__` | Compile date "Mmm dd yyyy" |
| `__TIME__` | Compile time "hh:mm:ss" |
| `__STDC__` | 1 if compiler follows ANSI/ISO C (not from GfG) |

### File inclusion
- `#include <file>` — searches the compiler's **standard system directories** first (for library headers like `stdio.h`).
- `#include "file"` — searches the **current source directory** first, then system directories (for the programmer's own headers).
- The whole file text is pasted at that line.

### Conditional compilation
```c
#include <stdio.h>
#define PI 3.14159
int main() {
#ifdef PI
    printf("PI is defined\n");
#elif defined(SQUARE)
    printf("Square is defined\n");
#else
    #error "Neither PI nor SQUARE is defined"
#endif

#ifndef SQUARE
    printf("Square is not defined");
#else
    printf("Square is defined");
#endif
    return 0;
}
```
Output:
```
PI is defined
Square is not defined
```
- Uses: turning debug code on/off (`#if VERBOSE >= 2`), platform-specific code, and **include guards**.

#### Include guard (prevents double inclusion of a header)
```c
/* myheader.h */
#ifndef MYHEADER_H
#define MYHEADER_H
int add(int, int);
#endif
```
- Second `#include "myheader.h"` finds `MYHEADER_H` already defined and skips the body. (`#pragma once` does the same on most compilers.)

### Macro vs Function (GfG table)
| Aspect | Macro | Function |
|---|---|---|
| Processed | By preprocessor, before compilation | Compiled; runs at run time |
| Type checking | None | Strict |
| Code length | Grows each time it is used (copied) | One copy only |
| Speed | Faster (no call overhead) | Slower (call/return overhead) |
| Errors | Hard to detect/debug | Compiler reports errors |
| Side effects | Possible (`i++` twice) | None |
| Best for | Small, repeated code | Larger logic |
- Modern advice (GfG): prefer **inline functions** and **`const` variables** over macros.

### `#define` vs `const`
| `#define PI 3.14` | `const float PI = 3.14;` |
|---|---|
| Text replacement, no type | Real typed variable |
| No memory reserved | Has memory and an address |
| No scope (file-wide after definition) | Follows normal scope rules |
| No semicolon | Needs a semicolon |

### Advantages / disadvantages of macros
- **Advantages:** no call overhead, generic (works with any type), easy constants, conditional compilation.
- **Disadvantages:** no type checking, side effects, code bloat, hard to debug, namespace pollution.

### Common exam traps & quick MCQ facts
- Directives start with `#` and have **no semicolon**.
- The preprocessor runs **before** the compiler; output is pure C with no `#` lines.
- `#include <>` = system directories; `#include ""` = current directory first.
- Macro arguments are **not evaluated** before substitution → precedence traps.
- `#define SQR(x) x*x` → `SQR(2+3)` = 2+3*2+3 = **11**, not 25.
- `#` = stringizing; `##` = token pasting.
- `#undef` removes a macro.
- `#ifdef X` ≡ `#if defined(X)`; `#ifndef` is used for include guards.
- `#error` stops compilation with a message.
- Predefined: `__FILE__`, `__LINE__`, `__DATE__`, `__TIME__`.
- Macros are faster but unsafe; inline functions are the safer replacement.

### How to answer the previous questions
No question in this topic's own list yet; likely patterns and how to answer them:
- **"Output of a macro program":** expand the text **exactly**, then apply precedence (worked examples 1–5). Watch for `++` repeated in the expansion.
- **"What is a preprocessor? Types of directives":** GfG definition + the directives table + one example each.
- **"Macro vs function":** the GfG table (type checking, speed, size, side effects).
- **"`#include <>` vs `""`":** search order difference.
- **"What is conditional compilation / include guard?":** `#ifdef ... #endif` example + header guard.

*Source (GfG): C Preprocessors, Macros vs Functions, Interesting Facts about Macros and Preprocessors in C — https://www.geeksforgeeks.org/c/cc-preprocessors/ , https://www.geeksforgeeks.org/cpp/macros-vs-functions/ , https://www.geeksforgeeks.org/c/interesting-facts-preprocessors-c/*

## typedef & Enumerations (enum) (0, 0)

**Why it may come:** `typedef` and `enum` are core, easy-to-ask C fundamentals that have not yet appeared in this bank, unlike almost every other basic-syntax topic — a natural gap-filler.

### Big picture — two "user-defined type" helpers
- C lets you build your own types: `struct`, `union`, `enum`, and also give **new names** to types with `typedef`.
- **`typedef`** = give an existing type a **nickname** (alias).
- **`enum`** = make a **new type** whose values are a list of **named integer constants**.
- Real-life analogy: `typedef` is like saving a contact as "Mom" instead of "+8801711xxxxxx" — same person, shorter name. `enum` is like a traffic light: only RED, YELLOW, GREEN are allowed, and each has a fixed number behind it.

### typedef — giving a type a new name
- `typedef` creates an **alias** (a nickname) for an existing type; it does **not** create a new type, just a new name for one that already exists.
- Syntax: `typedef existing_type new_name;`
- GfG: it "improves code readability and maintainability by simplifying complex type declarations".

#### How to read a typedef (step by step)
1. Write a normal variable declaration, e.g. `int *ip;` (ip is a pointer to int).
2. Put `typedef` in front: `typedef int *ip;`
3. Now the "variable name" becomes the **type name**: `ip` means "pointer to int".
4. Use it like any type: `ip p = &a;`

#### The four common forms (all from GfG)
```c
typedef long long ll;            // 1. alias for a built-in type
ll a = 20;

typedef struct Students {        // 2. alias for a structure
    char name[50];
    char branch[50];
    int ID_no;
} stu;
stu s;                           // no need to write "struct Students s;"

typedef int* ip;                 // 3. alias for a pointer type
ip ptr = &a2;                    // ptr is int*

typedef int arr[4];              // 4. alias for an array type
arr a3 = {10, 20, 30, 40};       // a3 is int[4]
```
- Line-by-line: `ll` = `long long`; `stu` = `struct Students`; `ip` = `int *`; `arr` = "array of 4 ints".

```c
/* without typedef */            /* with typedef */
struct Student { ... };          typedef struct { ... } Student;
struct Student s1;               Student s1;      /* 'struct' no longer needed */

typedef unsigned long ulong;     ulong x;
typedef int* IntPtr;             IntPtr p, q;     /* careful: BOTH are pointers */
```

| | **`typedef`** | **`enum`** | **`#define`** |
|---|---|---|---|
| What it does | gives an **existing type a new name** | creates a **new type of named integer constants** | **textual substitution** by the preprocessor |
| Handled by | the **compiler** — so it is **type-checked** and respects scope | the compiler | the **preprocessor**, before compilation |
| Creates a new type? | **no**, only an alias | **yes** | no |

**`enum`:**

```c
enum Day { SUN, MON, TUE };          /* SUN=0, MON=1, TUE=2 automatically */
enum Status { OK = 1, FAIL = 5, WARN };  /* WARN is 6 - counting resumes from FAIL */
```

The rules that get examined: **enumerator values start at 0 and increase by 1**; you may set
any of them explicitly and **the next one continues from there**; the values are **`int`
constants**, so they can be used in a `switch` and compared with integers; and **duplicate
values are allowed** even though duplicate *names* are not.

**Why prefer `typedef` and `enum` over `#define`:** both are **known to the compiler**, so
they are type-checked, obey scope and are visible in a debugger, while `#define` is a blind
text replacement that reports its mistakes as baffling errors elsewhere in the file.

#### A complete program (GfG example)
```c
#include <stdio.h>
typedef unsigned long ulong;

int main() {
    ulong num = 100;
    printf("%lu\n", num);
    return 0;
}
```
Output:
```
100
```

#### typedef for a function pointer (very useful)
```c
typedef int (*op)(int, int);     // op = pointer to function taking (int,int) returning int
int add(int a, int b) { return a + b; }
op f = add;
printf("%d", f(2, 3));           // prints 5
```
- Without `typedef` you would have to write `int (*f)(int, int)` every time — much harder to read.

### typedef vs #define (exam favourite)
- **typedef vs `#define`**: `typedef` is handled by the **compiler** (so it is type-checked); `#define` is a **preprocessor** text-substitution with no type checking at all.

| Aspect | `typedef` | `#define` |
|---|---|---|
| What it is | Keyword | Preprocessor directive |
| Purpose | Alias for an existing **type** | Constants / macros / any text |
| Type checking | Yes (compiler checks) | No (pure text replacement) |
| When processed | Compile time | Preprocessing (before compile) |
| Scope | Normal C scope rules (block or global) | From the `#define` line to end of file (or `#undef`) |
| Debugging | Easier — keeps type information | Harder — debugger only sees replaced text |
| Can alias values? | No (types only) | Yes (`#define MAX 100`) |
| Semicolon | Ends with `;` | No `;` |

#### Classic pointer trap (not from GfG)
```c
typedef int* IPT;
#define IPD int*

IPT a, b;     // a and b are BOTH int*
IPD c, d;     // expands to: int* c, d;  -> c is int*, d is plain int
```
- `typedef` treats `int*` as one unit; `#define` just pastes text, so the `*` only sticks to the first name.

### enum — naming a set of integer constants
- An **enumeration** (`enum`) is a user-defined type that gives **meaningful names** to a set of related integer constants.
- Syntax:
```c
enum enum_name { n1, n2, n3, ... };
enum enum_name v;            // declare a variable of that enum type
```
- Example:
```c
enum Direction { NORTH, EAST, SOUTH, WEST };
```
- By default, the **first** constant is `0`, and each next one is **one more** than the previous (`NORTH=0, EAST=1, SOUTH=2, WEST=3`).
- Enum constants must be **unique** within their scope (two enums in the same scope cannot both have `RED`).
- Uppercase names are preferred so they are easy to spot as constants.

#### How values are assigned (step by step)
1. If the first constant has no value, it gets **0**.
2. Any constant with `= value` gets exactly that value.
3. Any constant without a value gets **previous value + 1**.
4. Two constants **may** have the same value (allowed).

```c
enum enm { a = 3, b = 2, c };   // c = 3 (one more than b)
```

#### Worked examples
| Declaration | Values |
|---|---|
| `enum {A, B, C};` | A=0, B=1, C=2 |
| `enum {A=5, B, C};` | A=5, B=6, C=7 |
| `enum {A, B=10, C, D=2, E};` | A=0, B=10, C=11, D=2, E=3 |
| `enum {X=3, Y=2, Z};` | X=3, Y=2, Z=3 (duplicate value is legal) |
| `enum {P=-2, Q, R};` | P=-2, Q=-1, R=0 |

#### Using an enum variable (GfG style)
```c
#include <stdio.h>
enum direction { EAST, NORTH, WEST, SOUTH };

int main() {
    enum direction dir = NORTH;   // using constant name
    printf("%d\n", dir);          // prints 1
    dir = 3;                      // direct integer is also accepted
    printf("%d\n", dir);          // prints 3
    return 0;
}
```
Output:
```
1
3
```
- An enum variable can be set using the constant's **name** or its underlying **integer value** — but using integers directly defeats the purpose of readable names.

#### Size of an enum
- The enum **type itself** takes no memory; only enum **variables** do.
- `sizeof(enum_variable)` is usually the same as `sizeof(int)` (commonly **4 bytes**), since enums are implemented as integers internally; some compilers may use a smaller type — check with `sizeof()`.

#### typedef + enum together
```c
typedef enum direction { EAST, NORTH, WEST, SOUTH } Dirctn;
Dirctn d = WEST;      // no need to write "enum direction d"
```
- `typedef` is often combined with `enum` (and `struct`) to avoid repeating the keyword every time.

#### enum in a switch (common pattern)
```c
enum Light { RED, YELLOW, GREEN };
enum Light s = GREEN;
switch (s) {
    case RED:    printf("Stop");  break;
    case YELLOW: printf("Wait");  break;
    case GREEN:  printf("Go");    break;
}
```
Output: `Go`

### enum vs #define constants
| Aspect | `enum` | `#define` |
|---|---|---|
| Handled by | Compiler | Preprocessor |
| Values | Auto-numbered (0, 1, 2…) | Each written by hand |
| Type | Has its own type name | No type |
| Scope | Follows block scope | File-wide text replacement |
| Debugger | Shows names | Shows only numbers |
| Group of related constants | Natural | Must write many lines |
(row content beyond GfG's typedef/#define table is general C knowledge — not from GfG)

### typedef vs enum vs struct — quick table
| Keyword | Creates new type? | Stores |
|---|---|---|
| `typedef` | No — only a new name | Nothing by itself |
| `enum` | Yes | One integer constant from a fixed list |
| `struct` | Yes | Many members of different types together |
| `union` | Yes | Many members sharing the same memory |

### Advantages
- **typedef:** shorter names, cleaner code for structs/pointers/arrays/function pointers, easy to change a type in one place (e.g. `typedef float real;` → later `double`), portability.
- **enum:** readable names instead of "magic numbers", easier maintenance, groups related constants, works nicely with `switch`.

### Disadvantages / limits
- `typedef` can hide that something is a pointer (`ip p;` doesn't look like a pointer) (not from GfG).
- `enum` values are just ints — C does not stop you writing `dir = 100;` (no range check).
- Enum constant names share the surrounding scope, so names can clash.

### Real-world / exam uses
- Representing a fixed small set of choices clearly: days of the week, traffic-light states, menu options, error codes — all are more readable as `enum` names than as "magic numbers" like `0`, `1`, `2`.
- GfG lists: **state machines** (games, process control), **error codes**, **menu options**, **file permissions** (READ, WRITE, EXECUTE).

### Common exam traps & quick MCQ facts
- `typedef` does **not** create a new type — only an alias.
- `typedef` is a **keyword** (storage-class specifier in grammar); `#define` is a **preprocessor directive**.
- `typedef` is type-checked; `#define` is not.
- `typedef int* P; P a, b;` → both pointers. `#define P int*` → only the first is a pointer.
- First enum constant = **0** by default.
- Unassigned enum constant = previous + 1.
- Two enum constants **can** have the same value.
- Enum constants are of type `int` in C.
- `sizeof` an enum variable is usually `sizeof(int)` = 4 bytes.
- `enum` keyword must be written before the tag name when declaring a variable, unless you used `typedef`.
- `enum {A=5, B, C};` → C = **7**.
- `enum {A, B=10, C};` → C = **11**.
- An enum type itself takes **no memory**; only its variables do.

### How to answer the previous questions
No question in this topic's own list yet; likely patterns and how to answer them:
- **"What is typedef? Give an example":** definition (alias for an existing type) + `typedef struct {...} Student;` example + why (readability).
- **"typedef vs #define":** use the comparison table — compiler vs preprocessor, type checking, scope; add the pointer trap.
- **"What is enum? What are the values of the constants?":** apply the 4 value rules (start 0, explicit value, previous+1, duplicates allowed) — see the worked table.
- **"Output of printf with an enum":** print the integer value of the constant (e.g. `NORTH` → 1).
- **"Size of enum variable":** same as `int` (usually 4 bytes).
- **"Write a program using enum":** days of week / traffic light with a `switch`.

*Source (GfG): C typedef, Enumeration (or enum) in C, Difference between typedef and #define in C — https://www.geeksforgeeks.org/c/typedef-in-c/ , https://www.geeksforgeeks.org/c/enumeration-enum-c/ , https://www.geeksforgeeks.org/c/typedef-versus-define-c/*

## Self-Referential Structures & Linked Lists in C (0, 0)

**Why it may come:** Structures and Pointers are both already heavily tested separately; combining them into a self-referential structure/linked list is the standard next step, and one MCQ in this bank about "pointers affected in a linked-list insertion" already hints that the topic is exam-relevant, even though it was excluded here as a pure-DSA question.

### Self-referential structures
- **Simple meaning:** a structure that has a pointer which can point to **another variable of the same structure**.
- **GfG definition:** "a structure that contains one or more pointers to the same type of structure as one of its members."
- Analogy: a train. Each coach (node) carries passengers (data) and a coupling hook (pointer) to the **next coach** of the same kind.
- A **self-referential structure** contains a **pointer to its own type** as one of its members:
```c
struct Node {
    int data;
    struct Node *next;
};
```
- General syntax:
```c
struct structure_name {
    data_type member1;
    data_type member2;
    struct structure_name *pointer_name;
};
```
- A structure **cannot** contain a member of its **own type directly** (its size could never be computed), but a **pointer** to its own type is always fine, because every pointer has a fixed, known size.
```c
struct Bad  { int x; struct Bad  b; };   // ERROR: incomplete type, infinite size
struct Good { int x; struct Good *p; };  // OK: pointer has fixed size (4 or 8 bytes)
```
- These pointers let separate structure instances **link together**, which is the foundation of linked lists, trees, and graphs.

![A singly linked list: head points to node A, which points to B, then C, then D, whose next pointer is NULL, each node drawn as a data part and a next part](images/linked-list-singly.webp)

*A **self-referential structure** is a struct containing a pointer **to its own type**, and that is what makes this chain possible:

```c
struct Node {
    int data;
    struct Node *next;   /* points to another Node */
};
```

Each box in the picture is one such node, split into its **data** field and its **next** pointer. Three facts the diagram makes concrete. **`head` is only a pointer to the first node, not a node itself** — lose it and the whole list is unreachable and leaked. **The last node's `next` is `NULL`**, which is how every traversal (`while (p != NULL) p = p->next;`) knows to stop. And the nodes are **not contiguous in memory** — each one is a separate `malloc`, linked only by the arrows, which is precisely why you **cannot jump to the 5th element** the way an array can: access is **O(n)**, but **insertion and deletion at a known position are O(1)**, because only pointers are rewritten and nothing has to be shifted. Note that the pointer must be declared as `struct Node *` and **not** as a `struct Node` member — a structure cannot contain an instance of itself, since its size would then be infinite. Use **`->`** to reach a member through a pointer (`p->data`), which is shorthand for `(*p).data`. (Diagram: GeeksforGeeks, "Linked List Data Structure".)*
Each node knows only about the **next** node; there is no array-style direct indexing.

### Single-link vs multiple-link structures
| Kind | Pointers per node | Used for |
|---|---|---|
| Single-link | One (`next`) | Singly linked list, stack, queue |
| Multiple-link | Two or more (`prev`, `next` / `left`, `right`) | Doubly linked list, trees, graphs |
- **Always initialise** a self-referential pointer to `NULL` before use, to avoid accessing invalid memory.

#### Single link example (GfG, linking two objects without malloc)
```c
struct node {
    int data1;
    char data2;
    struct node *link;
};

struct node ob1, ob2;
ob1.link = NULL;  ob1.data1 = 10;  ob1.data2 = 20;
ob2.link = NULL;  ob2.data1 = 30;  ob2.data2 = 40;
ob1.link = &ob2;                     // ob1 now points to ob2
printf("%d\n", ob1.link->data1);     // 30
printf("%d\n", ob1.link->data2);     // 40
```
- `ob1.link->data1` means "go to the node that ob1 points to, read its `data1`".

#### Multiple link example (doubly linked)
```c
struct node {
    int data;
    struct node *prev_link;
    struct node *next_link;
};
ob1.next_link = &ob2;   ob2.prev_link = &ob1;   // forward and backward links
ob2.next_link = &ob3;   ob3.prev_link = &ob2;
```
- Now you can walk forward (`next_link`) and backward (`prev_link`).

### Linked list basics
- A **linked list** is a **linear** data structure of nodes connected by pointers, sitting in **non-contiguous** memory (unlike an array). Each node holds **data** plus a pointer to the **next** node.
- The first node is called the **head**; the last node's `next` is `NULL`.
- Nodes are created with `malloc()` at run time and released with `free()` when no longer needed.
```c
struct Node *head = malloc(sizeof(struct Node));
head->data = 10;
head->next = NULL;
```
- `calloc(1, sizeof(struct Node))` also works and sets all bytes to zero, so `next` starts as `NULL` automatically.

#### Complete program: build, print, free (GfG)
```c
#include <stdio.h>
#include <stdlib.h>

struct Node { int data; struct Node *next; };

int main() {
    struct Node *head   = malloc(sizeof(struct Node));
    struct Node *second = malloc(sizeof(struct Node));
    struct Node *third  = malloc(sizeof(struct Node));
    if (!head || !second || !third) { printf("Memory allocation failed\n"); return 1; }

    head->data = 10;   head->next = second;   // 10 -> 20
    second->data = 20; second->next = third;  // 20 -> 30
    third->data = 30;  third->next = NULL;    // 30 -> NULL

    struct Node *temp = head;                 // traversal
    while (temp != NULL) {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\n");

    temp = head;                              // free every node
    while (temp != NULL) {
        struct Node *next = temp->next;
        free(temp);
        temp = next;
    }
    return 0;
}
```
Output:
```
10 -> 20 -> 30 -> NULL
```
- Line-by-line: 3 `malloc` calls create 3 nodes on the heap → fill data and link with `next` → walk with `temp = temp->next` until `NULL` → free each node (save `next` **before** `free`).

### Insertion — the three classic cases (GfG)
#### 1. At the front (push) — O(1)
```c
void push(struct Node **head_ref, int new_data) {
    struct Node *new_node = malloc(sizeof(struct Node));
    new_node->data = new_data;
    new_node->next = *head_ref;   // new node points to old head
    *head_ref = new_node;         // head now points to new node
}
```
- `**head_ref` (pointer to pointer) is needed because the function must **change the caller's head**.

#### 2. After a given node — O(1)
```c
void insertAfter(struct Node *prev_node, int new_data) {
    if (prev_node == NULL) { printf("the given previous node cannot be NULL"); return; }
    struct Node *new_node = malloc(sizeof(struct Node));
    new_node->data = new_data;
    new_node->next = prev_node->next;   // step 1: new -> old successor
    prev_node->next = new_node;         // step 2: prev -> new
}
```
- Order matters: if you do step 2 first, the rest of the list is lost.
- Only **two pointers change** in a singly linked list insertion: `new_node->next` and `prev_node->next`. (In a doubly linked list, **four** pointers change: new->next, new->prev, prev->next, oldNext->prev — not from GfG.)

```
Before:  [1] -> [7] -> [6] -> NULL
insertAfter(node 7, 8)
After:   [1] -> [7] -> [8] -> [6] -> NULL
```

#### 3. At the end (append) — O(n)
```c
void append(struct Node **head_ref, int new_data) {
    struct Node *new_node = malloc(sizeof(struct Node));
    struct Node *last = *head_ref;
    new_node->data = new_data;
    new_node->next = NULL;
    if (*head_ref == NULL) { *head_ref = new_node; return; }   // empty list
    while (last->next != NULL) last = last->next;             // go to last node
    last->next = new_node;
}
```

#### Trace of GfG's main()
| Call | List after the call |
|---|---|
| `append(&head, 6)` | 6 |
| `push(&head, 7)` | 7 → 6 |
| `push(&head, 1)` | 1 → 7 → 6 |
| `append(&head, 4)` | 1 → 7 → 6 → 4 |
| `insertAfter(head->next, 8)` | 1 → 7 → 8 → 6 → 4 |
Output: `Created Linked list is: 1  7  8  6  4`

### Deletion and search (idea)
- **Delete front:** `temp = head; head = head->next; free(temp);` — O(1).
- **Delete a middle node:** find the node **before** it (`prev`), then `prev->next = target->next; free(target);`.
- **Search:** walk from head comparing `data`; O(n) because there is no indexing.
- Always set a freed pointer to `NULL` (`free(p); p = NULL;`) to avoid a dangling pointer.

### Types of linked lists
| Type | Key feature |
|---|---|
| **Singly linked list** | One pointer (`next`); last node points to `NULL`; one-way traversal |
| **Doubly linked list** | Two pointers (`next` and `prev`); can be walked **both directions** |
| **Circular linked list** | The last node points back to the **head**, forming a loop; no `NULL` end |

### Time complexity (GfG tables)
| Operation | Singly | Doubly | Circular (head pointer only) |
|---|---|---|---|
| Insert at beginning | O(1) | O(1) | O(N) |
| Insert at end | O(N) | O(N) | O(N) |
| Insert at position | O(N) | O(N) | O(N) |
| Delete at beginning | O(1) | O(1) | O(N) |
| Delete at end | O(N) | O(N) | O(N) |
| Traversal / search | O(N) | O(N) | O(N) |
| Extra space | O(1) | O(1) | O(1) |

### Linked list vs array
| Aspect | Array | Linked list |
|---|---|---|
| Memory | Contiguous | Non-contiguous |
| Size | Fixed at compile time | Grows/shrinks at run time |
| Access | Direct/random (`arr[i]`), O(1) | Sequential only, must walk from the head, O(n) |
| Insert/delete in the middle | Needs shifting elements | Just re-point a couple of pointers |
| Extra memory | None | One pointer per node |
| Cache friendliness | Good | Poor (more cache misses) |

### Advantages (GfG)
- Dynamic size — no need to fix size in advance.
- Fast insertion/deletion without shifting elements.
- Memory is allocated only when needed.
- Base for stacks, queues, trees, graphs.
- Works with fragmented (non-contiguous) memory.

### Disadvantages (GfG)
- Extra memory for the pointer in every node.
- No direct indexing; access needs O(N) traversal.
- Pointer handling is tricky (bugs, leaks).
- More cache misses.
- Singly linked list cannot go backward.

### Applications
- Linked lists, stacks, queues, trees, graphs (GfG list for self-referential structures).
- Polynomial representation (each term in a node), dynamic memory management, OS file-system management.

### Common exam traps & quick MCQ facts
- A struct may contain a **pointer** to itself, but **not** a variable of itself.
- Self-referential pointer should be initialised to `NULL`.
- Linked list memory: **non-contiguous**, allocated on the **heap** with `malloc`/`calloc`.
- Head = first node; last node's `next` = `NULL` (singly), = head (circular).
- Access the k-th element: **O(n)** for linked list, **O(1)** for array.
- Insert at front of singly list: **O(1)**; at end without tail pointer: **O(n)**.
- Singly list insertion changes **2** pointers; doubly list insertion changes **4** (not from GfG).
- `push()` takes `struct Node **` because it must change `head`.
- Use `->` with a pointer to a struct, `.` with a struct variable: `p->data` = `(*p).data`.
- Forgetting `free()` = **memory leak**; using after `free()` = **dangling pointer**.
- Binary tree node = multiple-link self-referential structure (`left`, `right`).

### How to answer the previous questions
No question in this topic's own list yet; likely patterns and how to answer them:
- **"What is a self-referential structure? Give an example":** GfG definition + `struct Node { int data; struct Node *next; };` + why a pointer (fixed size) is allowed.
- **"How many pointers change when inserting a node":** 2 in singly (new->next, prev->next); 4 in doubly.
- **"Write a C function to insert/delete a node / create a linked list":** use `push`, `insertAfter`, `append` code above; draw before/after boxes.
- **"Array vs linked list":** use the comparison table (memory, access, insert cost, extra pointer).
- **"Types of linked lists":** singly, doubly, circular with one line each + diagram.
- **"Output of a linked-list program":** trace call by call with a table like the GfG main() trace.

*Source (GfG): Self-Referential Structures, Linked List in C, C Program For Inserting A Node In A Linked List — https://www.geeksforgeeks.org/dsa/self-referential-structures/ , https://www.geeksforgeeks.org/c/linked-list-in-c/ , https://www.geeksforgeeks.org/c/c-program-for-inserting-a-node-in-a-linked-list/*

## Bitwise Operators & Bit Manipulation (0, 0)

**Why it may come:** individual bitwise-operator output questions (`i|j`, XOR swap) already appear as MCQs in this bank without a dedicated topic to explain them — a focused bitwise topic is a natural next ask.

### What are bitwise operators?
- **Simple meaning:** operators that work on the **individual bits (0/1)** of a number, not on the whole number at once.
- GfG: they "manipulate individual bits within integer values" and work only on **integral types** (`char`, `short`, `int`, `long`) — **not** on `float`/`double`.
- Why they exist: very fast, low-level control — used in system programming, embedded systems (turning a port pin on/off), flags/permissions, **bit masking**, compression, encryption.
- Analogy: a row of 8 light switches (one byte). Bitwise operators flip, check or combine switches one by one.

### The six bitwise operators
| Operator | Name | Rule |
|---|---|---|
| `&` | AND | Result bit is 1 only if **both** bits are 1 |
| `\|` | OR | Result bit is 1 if **either** bit is 1 |
| `^` | XOR | Result bit is 1 if the two bits are **different** |
| `~` | NOT (one's complement) | Flips every bit (0→1, 1→0); **unary** |
| `<<` | Left shift | Shifts bits left, fills right side with 0; same as multiplying by 2 per shift |
| `>>` | Right shift | Shifts bits right; same as dividing by 2 per shift (for non-negative numbers) |

#### Truth table (one bit a, one bit b)
| a | b | a & b | a \| b | a ^ b | ~a |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 |

```
        7 = 0 1 1 1          4 = 0 1 0 0

   7 & 4   0 1 1 1   AND    &  1 only when BOTH bits are 1
           0 1 0 0
           -------
           0 1 0 0  =  4

   7 | 4   0 1 1 1   OR     |  1 when EITHER bit is 1
           0 1 0 0
           -------
           0 1 1 1  =  7

   7 ^ 4   0 1 1 1   XOR    ^  1 only when the bits DIFFER
           0 1 0 0
           -------
           0 0 1 1  =  3
```

| Operator | Meaning | Common use |
|---|---|---|
| **`&`** AND | 1 only if **both** bits are 1 | **masking** — `x & 1` tests whether x is odd; `x & mask` extracts bits |
| **`\|`** OR | 1 if **either** is 1 | **setting** a bit — `x \| (1 << n)` |
| **`^`** XOR | 1 if the bits **differ** | **toggling** a bit; **`x ^ x == 0`**, which is why XOR swaps and finds the non-repeating element |
| **`~`** NOT | flips every bit | **`~x == -x-1`** in two's complement |
| **`<<`** left shift | shifts left, filling with 0 | **`x << n` multiplies by 2ⁿ** |
| **`>>`** right shift | shifts right | **`x >> n` divides by 2ⁿ** (integer division) |

**The tricks worth memorising:** `x & 1` → **odd or even**; `x & (1 << n)` → **is bit n set**;
`x | (1 << n)` → **set bit n**; `x & ~(1 << n)` → **clear bit n**; `x ^ (1 << n)` → **toggle
bit n**; **`x & (x-1)` clears the lowest set bit**, so `x & (x-1) == 0` tests for a **power
of 2**; and shifting is **much faster than `*` or `/`**. Two cautions: **`&` is bitwise while
`&&` is logical** (`1 & 2` is 0, but `1 && 2` is true), and **shifting a negative number or
by more than the type's width is undefined behaviour**.
AND keeps only bits that are 1 in **both** numbers; OR keeps bits that are 1 in **either**; XOR keeps bits that **differ**.

### How to solve any bitwise question (steps)
1. Convert each number to binary (write the same number of bits, e.g. 8).
2. Line them up column by column.
3. Apply the rule for each column (truth table).
4. Convert the result back to decimal.
5. For `~`, remember the answer in signed int is `-(x+1)`.

### Worked examples (GfG)
```
  111 (7)        111 (7)        111 (7)
& 100 (4)      | 100 (4)      ^ 100 (4)
-----          -----          -----
  100 = 4        111 = 7        011 = 3
```
- `7 & 4` → **4**, `7 | 4` → **7**, `7 ^ 4` → **3**.
- `~4`:
```
 4 = 00000000 00000000 00000000 00000100
~4 = 11111111 11111111 11111111 11111011  = -5 (two's complement)
```
  Shortcut: `~x = -(x + 1)` → `~4 = -5`, `~0 = -1`, `~(-1) = 0`.
- `5 << 2`: `00000101` → `00010100` = **20** (= 5 × 2²).
- `16 >> 2`: `00010000` → `00000100` = **4** (= 16 ÷ 2²).

#### More exam-style examples
| Expression | Binary work | Answer |
|---|---|---|
| `12 & 10` | 1100 & 1010 = 1000 | 8 |
| `12 \| 10` | 1100 \| 1010 = 1110 | 14 |
| `12 ^ 10` | 1100 ^ 1010 = 0110 | 6 |
| `5 \| 3` | 101 \| 011 = 111 | 7 |
| `~7` | -(7+1) | -8 |
| `1 << 3` | 0001 → 1000 | 8 |
| `18 >> 1` | 10010 → 01001 | 9 |
| `18 << 1` | 10010 → 100100 | 36 |

#### Every operator in one C program
```c
#include <stdio.h>
int main() {
    int a = 7, b = 4;
    printf("%d\n", a & b);    // 4
    printf("%d\n", a | b);    // 7
    printf("%d\n", a ^ b);    // 3
    printf("%d\n", ~b);       // -5
    printf("%d\n", 5 << 2);   // 20
    printf("%d\n", 16 >> 2);  // 4
    return 0;
}
```

### Interesting facts from GfG
- **OR is like addition when there is no carry.** With carry, the sum is `a + b = (a | b) + (a & b)`. Check: 5 + 3 → `(5|3) + (5&3)` = `(101|011) + (101&011)` = 7 + 1 = 8. ✔
- **XOR to find the odd-one-out:** XOR-ing a number with itself gives `0`, and XOR is commutative/associative, so XOR-ing a whole array where every value appears an **even** number of times except one leaves only that **odd-one-out** value.
```c
int arr[] = {12, 12, 14, 90, 14, 14, 14};
int n = sizeof(arr) / sizeof(arr[0]);
int res = 0;
for (int i = 0; i < n; i++) res ^= arr[i];   // pairs cancel
printf("%d", res);                            // 90
```

### XOR properties (remember these)
| Property | Meaning |
|---|---|
| `x ^ 0 = x` | XOR with 0 keeps the number |
| `x ^ x = 0` | Same numbers cancel |
| `x ^ y = y ^ x` | Commutative |
| `(x ^ y) ^ z = x ^ (y ^ z)` | Associative |

### Swap two numbers without a third variable (XOR swap)
```c
int a = 5, b = 9;
a = a ^ b;   // a = 5^9 = 12
b = a ^ b;   // b = 12^9 = 5
a = a ^ b;   // a = 12^5 = 9
printf("%d %d", a, b);   // 9 5
```
- The same XOR idea (`a^=b; b^=a; a^=b;`) is the classic **"swap two numbers without a third variable"** trick.
- Trap: if `a` and `b` are the **same variable** (e.g. swapping `x` with itself through pointers), the result becomes 0 (not from GfG).

### Bit tricks (GfG "Bit Tricks for Competitive Programming")
| Code | What it does | Example |
|---|---|---|
| `x & 1` | 1 if odd, 0 if even | `29 & 1 = 1` (odd) |
| `x & (x-1)` | Clears the lowest set bit | `10101010 → 10101000` |
| `x & ~(x-1)` | Keeps only the lowest set bit | `10101010 → 00000010` |
| `x && !(x & (x-1))` | True if x is a power of 2 | `16 & 15 = 0` → yes |
| `x >> 1` / `x << 1` | Divide / multiply by 2 | 18 → 9 / 36 |
| `n \| (1 << k)` | Turn **on** (set) bit k | |
| `n & ~(1 << k)` | Turn **off** (clear) bit k | |
| `n ^ (1 << k)` | **Toggle** bit k | |
| `(n >> k) & 1` | **Check** bit k | |
| `ch \| ' '` | Uppercase → lowercase | `'A' \| ' '` = `'a'` |
| `ch & '_'` | Lowercase → uppercase | `'a' & '_'` = `'A'` |
(k counted from 0 at the rightmost bit.)

#### Worked bit-manipulation example (n = 10 = 1010, k = 2)
- Set bit 2: `1010 | 0100 = 1110` = **14**.
- Clear bit 1: `1010 & ~0010 = 1010 & 1101 = 1000` = **8**.
- Toggle bit 3: `1010 ^ 1000 = 0010` = **2**.
- Check bit 1: `(1010 >> 1) & 1 = 101 & 1 = 1` → bit is set.

#### Count set bits (Brian Kernighan)
```c
int countSetBits(int x) {
    int count = 0;
    while (x) {
        x &= (x - 1);   // remove lowest 1-bit
        count++;
    }
    return count;
}
// countSetBits(13) -> 13 = 1101 -> 3
```

### Bitwise vs logical operators
| | Bitwise `&` `\|` `~` | Logical `&&` `\|\|` `!` |
|---|---|---|
| Works on | Each bit | Whole value as true/false |
| Result | Any integer | Only 0 or 1 |
| Short-circuit | No (both sides evaluated) | Yes |
| Example `2 & 1` vs `2 && 1` | 0 | 1 |
| Example `~0` vs `!0` | -1 | 1 |
- Bitwise `&`/`|` are **not** the same as logical `&&`/`||` — bitwise operators work bit-by-bit on the whole number; logical operators only care about "zero vs non-zero" and short-circuit.

### Precedence reminder (not from GfG)
- Order (high → low): `~` → `<<` `>>` → relational (`<` `>`) → `==` `!=` → `&` → `^` → `|` → `&&` → `||`.
- Trap: `if (x & 1 == 0)` means `x & (1 == 0)` = `x & 0` = always 0. Write `(x & 1) == 0`.

### Cautions
- **Never** shift by a negative number, or by more than the width of the type — this is **undefined behaviour**.
- GfG: shifts should not be used with **negative numbers**; right shift of a negative number is implementation-defined (may fill with 1s).
- Bitwise operators cannot be used on `float`/`double`.

### Applications
- Flags & permissions (READ=1, WRITE=2, EXEC=4 → `perm = READ | WRITE`).
- Fast multiply/divide by powers of 2, checking odd/even.
- Embedded systems: setting/clearing hardware register bits.
- Subnet masks in networking (`IP & mask` = network address).
- Encryption/checksums with XOR.

### Common exam traps & quick MCQ facts
- There are **6** bitwise operators: `& | ^ ~ << >>`.
- `~` is the only **unary** bitwise operator.
- `~x = -(x+1)` for signed ints: `~5 = -6`.
- `x << n` = x × 2ⁿ; `x >> n` = x ÷ 2ⁿ (non-negative x).
- `x ^ x = 0`, `x ^ 0 = x`.
- `x & 1` checks odd/even; `x & (x-1) == 0` checks power of 2 (x > 0).
- `a + b = (a | b) + (a & b)`.
- Bitwise operators work only on integer types.
- `&` and `|` do **not** short-circuit; `&&` and `||` do.
- `2 & 1 = 0` but `2 && 1 = 1`.
- XOR swap needs no temporary variable.
- `^` is XOR in C, **not** power.

### How to answer the previous questions
No question in this topic's own list yet (related MCQs appear in Output Tracing / Operators); likely patterns and how to answer them:
- **"Output of `i | j` / `i & j` / `i ^ j`":** convert to binary, apply truth table column by column, convert back.
- **"Output of `~x`":** use `-(x+1)`.
- **"Output of shift `x << n` / `x >> n`":** multiply/divide by 2ⁿ.
- **"Swap two numbers without a temp variable":** XOR swap code (or `a=a+b; b=a-b; a=a-b;`).
- **"Check odd/even or power of two using bitwise":** `x & 1`, `x && !(x & (x-1))`.
- **"Difference between `&` and `&&`":** use the bitwise vs logical table.
- **"Set/clear/toggle the k-th bit":** `|`, `& ~`, `^` with `(1 << k)`.

*Source (GfG): Bitwise Operators in C, Bit Tricks for Competitive Programming — https://www.geeksforgeeks.org/c/bitwise-operators-in-c-cpp/ , https://www.geeksforgeeks.org/dsa/bit-tricks-competitive-programming/*

## extern, Linkage & Multi-File C Programs (0, 0)

**Why it may come:** Storage Classes (which include `extern`) are already tested, but always within a single file; splitting a program across multiple `.c` files and sharing variables/functions between them is the natural next-level exam question, especially for bank IT-officer exams that test "real project" C skills.

### Big picture
- Real C projects are split into many `.c` files (e.g. `main.c`, `math.c`, `io.c`).
- Each `.c` file (plus the headers it includes) is compiled **separately** — GfG calls this a **translation unit**.
- The **linker** then joins all compiled pieces (object files) into one executable.
- Two questions arise: (1) how does `main.c` use a variable defined in `src.c`? → **`extern`**. (2) how do we hide something inside one file? → **`static`** (internal linkage).
- Analogy: each file is a department in an office. `extern` = "this person works in another department, contact them there". `static` = "internal staff only".

### The extern keyword
- `extern` **declares** a variable or function that is **defined somewhere else** — it does **not** allocate memory or create a function body itself.
- GfG: it "is used to declare variables and functions whose definitions are located in another source file."
- Syntax: `extern data_type variable_name;` or `extern return_type function_name(parameters);`
- Since functions already have external linkage by default, writing `extern` before a function declaration is **optional**.
- GfG limit: "Only globally defined variables and functions can be accessed using extern. Local variables and objects with internal linkage (such as static variables) cannot be referenced using extern."

```c
/* src.c  - the DEFINITION: allocates storage, exactly once in the program */
int ext_var = 22;

/* main.c - the DECLARATION: no storage, just a promise that it exists elsewhere */
extern int ext_var;
int main(void) { printf("%d", ext_var); }   /* prints 22 */

/* build:  gcc main.c src.c -o main   <- the LINKER joins them */
```

| | **Definition** | **Declaration (`extern`)** |
|---|---|---|
| Allocates memory | **yes** | **no** |
| How many times allowed | **exactly once** in the whole program | **as many times as you like**, in any file |
| Example | `int ext_var = 22;` | `extern int ext_var;` |

**The three kinds of linkage** are the exam's framing of this:

| Linkage | What it means | How to get it |
|---|---|---|
| **External** | the name is visible to **every file** in the program | a plain global variable or function — the default |
| **Internal** | visible **only within its own source file** | prefix it with **`static`** |
| **None** | visible only inside its block | any local variable |

So **`static` at file scope means the opposite of what it means inside a function**: at file
scope it **hides** the name from other files, while inside a function it **extends the
lifetime** of a local. Two practical rules follow: put `extern` declarations in a **header
file** and `#include` it, keeping the single definition in one `.c`; and **declaring a
variable twice is fine, defining it twice is a linker error** ("multiple definition of").
Functions are `extern` by default, which is why you can call a function defined in another
file simply by declaring its prototype.
`extern` tells the compiler "trust me, this exists elsewhere" — the **linker** then connects the two files.

#### Example 1 — sharing a global variable (GfG)
`src.c`
```c
int ext_var = 22;          // DEFINITION: memory allocated here
```
`main.c`
```c
#include <stdio.h>
extern int ext_var;        // DECLARATION: no memory, just "it exists"

void printExt() {
    printf("%d", ext_var);
}
int main() {
    printExt();
    return 0;
}
```
Compile and run:
```
gcc main.c src.c -o main
./main
22
```

#### Example 2 — calling a function from another file (GfG)
`src.c`
```c
#include <stdio.h>
void func() { printf("Hello"); }
```
`main.c`
```c
void func();               // prototype; "extern" is implied for functions
int main() { func(); return 0; }
```
Output: `Hello`

### Declaration vs definition
| | Declaration | Definition |
|---|---|---|
| What it does | Tells the compiler the name and type exist | Actually creates it / allocates memory |
| Memory | None | Allocated (for a variable) |
| How many times | Many times allowed | **Exactly once** in the whole program |
| Example | `extern int x;` / `int f(int);` | `int x = 10;` / `int f(int a) { ... }` |
- Only **global** variables/functions (not local, not `static`) can be shared across files using `extern`.
- Edge cases (not from GfG): `extern int x = 5;` at file level is treated as a **definition** (initialiser wins); using `extern int x;` but never defining `x` anywhere gives a **linker error** ("undefined reference to x"); defining `int x = 1;` in two files gives "multiple definition" linker error.

### Linkage — internal, external, none (GfG)
- **Linkage** = "the property that determines how identifiers (variables and functions) are connected and accessed across different parts of a program."
- GfG key line: "**Scope** controls the visibility of an identifier, while **linkage** controls whether it can be accessed across different files."

| Linkage | Meaning | How you get it | Example |
|---|---|---|---|
| **External** | Usable from **other** files | Default for global variables and functions; declared elsewhere with `extern` | `int count = 10;` (global) |
| **Internal** | Usable only inside **this** file | `static` at file level | `static int count = 10;` |
| **No linkage** | Usable only inside its block | Local variables and parameters | `int count = 10;` inside `main` |

#### Internal vs external linkage (GfG table)
| Aspect | Internal | External |
|---|---|---|
| Accessibility | Same translation unit only | Multiple translation units |
| Keyword | `static` | `extern` (declaration) |
| Use case | File-private helpers/variables | Sharing between files |
| Example | `static int x;` | `extern int x;` |

```c
// file1.c
static int secret = 5;       // internal: file2.c cannot see this
int shared = 7;              // external: other files may use it

// file2.c
extern int shared;           // OK -> 7
extern int secret;           // linker error: undefined reference (secret is static in file1)
```

### Splitting a program across multiple files
- **Two approaches** (GfG):
  1. `#include "second.c"` one `.c` file inside another — simple, but not recommended for large projects (code is copied, can cause duplicate definitions).
  2. Compile files **separately** and let the linker join them: `gcc -o main firstFile.c secondFile.c`.

#### Method 2 example (GfG)
`secondFile.c`
```c
int add(int a, int b) { return a + b; }
```
`firstFile.c`
```c
#include <stdio.h>
int add(int a, int b);          // declaration only
int main() {
    printf("%d\n", add(14, 16));   // 30
    printf("%d\n", add(18, 16));   // 34
    return 0;
}
```
```
gcc -o main firstFile.c secondFile.c
./main
30
34
```

### The three build stages
- Real compilation has **three stages** (GfG): **preprocessing** (comments removed, header code pasted, macros replaced) → **compiling** (source → machine code per file, function calls left unresolved) → **linking** (the linker matches each function call to its actual definition across all the compiled files, producing the final executable).

```
   main.c ---> [ preprocess + compile + assemble ] ---> main.o  --+
                                                                 |
                                                                 +--> [ LINKER ] --> main
                                                                 |                 (executable)
    src.c ---> [ preprocess + compile + assemble ] ---> src.o  --+
                                                                 |
                            standard library (libc) -------------+
```

**Each `.c` file is compiled completely separately** — that is the key idea, and it is why a
file can *use* `ext_var` while never seeing where it was defined. The compiler only needs
the **declaration** to know the type; it leaves an unresolved reference in the `.o` file.
The **linker** then matches every unresolved reference against the definitions in the other
object files and the libraries, and only fails if a name is **missing or defined twice**.

| Command | What it does |
|---|---|
| `gcc main.c src.c -o main` | compile both and link in one step |
| `gcc -c main.c` | compile **only** — produces `main.o`, no linking |
| `gcc main.o src.o -o main` | link the already-compiled objects |
| `gcc -E main.c` / `-S` | stop after preprocessing / after generating assembly |

**Why separate compilation matters:** change one file and only that file needs recompiling,
which is what `make` automates. **Which errors come from where** is the standard question:
a **missing semicolon or type mismatch is a compiler error**, while **"undefined reference
to `foo`" is a linker error** — the call compiled fine, but no definition of `foo` was found
anywhere. Forgetting `-lm` for `math.h` functions produces exactly that.
- Separate compile commands (not from GfG): `gcc -c main.c` → `main.o`; `gcc -c src.c` → `src.o`; `gcc main.o src.o -o main`. Only changed files need recompiling.

### Header files tie it together
- A **header file** (`.h`) holds **declarations** (function prototypes, `extern` variables, macros, struct definitions) that multiple `.c` files can `#include`, so they all agree on the same interface without duplicating code.
- `#include <...>` looks in standard system folders; `#include "..."` looks in the current project folder first.
- Typical layout (not from GfG):
```c
/* counter.h */
#ifndef COUNTER_H
#define COUNTER_H
extern int counter;          // declaration
void increment(void);        // prototype
#endif

/* counter.c */
#include "counter.h"
int counter = 0;             // the one definition
void increment(void) { counter++; }

/* main.c */
#include <stdio.h>
#include "counter.h"
int main() { increment(); increment(); printf("%d", counter); return 0; }   // prints 2
```
- Rule of thumb: **declarations in `.h`, definitions in exactly one `.c`**. The include guard (`#ifndef`) stops double inclusion.

### extern vs static (storage-class view)
| Point | `extern` | `static` (global) |
|---|---|---|
| Meaning | Defined in another file | Private to this file |
| Linkage | External | Internal |
| Memory allocated by this line? | No (declaration) | Yes (definition) |
| Default value | — (whatever the definition says; globals default to 0) | 0 |
| Lifetime | Whole program | Whole program |

### Applications (GfG)
- Sharing global variables across multiple files.
- Linking with external libraries through header file declarations.
- Modular programs — each file has one job.
- Code reuse across components.

### Common exam traps & quick MCQ facts
- `extern` = **declaration only**; no memory allocated.
- Functions are `extern` **by default**.
- Global variables have **external linkage** by default.
- `static` global → **internal linkage** (file scope only).
- Local variables → **no linkage**.
- Missing definition for an `extern` variable → **linker** error, not compiler error.
- A variable can be declared many times but defined **once**.
- `extern` cannot be applied to access a **local** variable of another function.
- Translation unit = one `.c` file + its included headers.
- Linker resolves calls between object files; compiler leaves them unresolved.
- Scope = where visible; linkage = across which files accessible.
- Default value of an uninitialised global/extern variable is **0**.

### How to answer the previous questions
No question in this topic's own list yet; likely patterns and how to answer them:
- **"What is the extern keyword? Give an example":** definition + the two-file `ext_var` example + compile command.
- **"Declaration vs definition":** use the table (memory, how many times, examples).
- **"Internal vs external linkage" / "What is linkage":** three types with keyword (`static`, `extern`/global, local) + GfG table.
- **"How to compile a multi-file C program":** `gcc main.c src.c -o main` + three stages (preprocess, compile, link).
- **"extern vs static":** use the extern vs static table.
- **"Error if extern variable is never defined":** undefined reference at link time.

*Source (GfG): extern Keyword in C, Multiple Source Files in C, Internal Linkage and External Linkage in C — https://www.geeksforgeeks.org/c/understanding-extern-keyword-in-c/ , https://www.geeksforgeeks.org/c/multiple-source-files-in-c/ , https://www.geeksforgeeks.org/c/internal-linkage-external-linkage-c/*

## Type Casting & Implicit/Explicit Conversion (0, 0)

**Why it may come:** implicit type-conversion gotchas (`float p=10.5; int a=5*p+5.0;`) already appear repeatedly as output-tracing questions; a dedicated type-casting topic naturally follows to explain the rule behind them properly.

### What is type casting / type conversion?
- **Simple meaning:** changing a value from one data type to another, e.g. `int 5` → `float 5.0`.
- **Type casting** is converting a value from one data type to another, either **automatically** (implicit) or **manually by the programmer** (explicit).
- GfG (C Type Casting): "the process of converting one data type to another data type by the programmer using the casting operator during program design."
- GfG (Type Conversion): it can happen automatically by the compiler or manually by the programmer, but **only between compatible types**.
- Syntax for explicit casting: `(target_type) value` — e.g. `float y = (float) x;`
- Analogy: pouring water from a small glass (int) into a big jug (double) — nothing spills (safe). Pouring from the big jug into the small glass — some spills (data lost).

| | **Implicit** (type promotion / coercion) | **Explicit** (type casting) |
|---|---|---|
| Who does it | the **compiler, automatically** | **you**, in the code |
| Syntax | none — it just happens | **`(type) expression`**, e.g. `(float)x` |
| Direction | normally **smaller type → larger type** (widening), so no data is lost | **either way**, including narrowing |
| Risk | low | **data loss** — `(int)3.99` is **3**, truncated, not rounded |

**The promotion order** the compiler follows when types are mixed in one expression:
**`char`/`short` → `int` → `unsigned int` → `long` → `unsigned long` → `float` → `double`
→ `long double`** — everything is converted up to the largest type present.

```c
int   a = 5, b = 2;
float r1 = a / b;           /* 2.0  - BOTH are int, so int division happens FIRST */
float r2 = (float)a / b;    /* 2.5  - a is cast first, so b is promoted too       */
int   n  = (int)3.99;       /* 3    - truncates towards zero, never rounds        */
char  c  = (char)321;       /* overflow - only the low byte survives              */
```

**`r1` is the classic exam line.** The cast on the left of the `=` comes **too late**: `a / b`
is evaluated as integer division giving 2, and only *that* is converted to 2.0. You must cast
**inside** the expression, before the division. The other two traps: **casting a `float` to
`int` truncates rather than rounds** (use `round()` if you want rounding), and casting into a
**smaller type silently discards the high bits**, which can turn a large positive number
negative.

### Two types at a glance
| | Implicit (automatic) | Explicit (manual cast) |
|---|---|---|
| Who does it | Compiler | Programmer, with `(type)` |
| Also called | Automatic conversion, **type promotion** | Type casting, forced conversion |
| Direction | Usually lower rank → higher rank | Any direction |
| Data loss | Normally none (except in demotion on assignment) | Possible (narrowing) |
| Example | `5 + 4.5` → `9.5` | `(int)7.9` → `7` |

### Implicit (automatic) type conversion
- Done silently by the **compiler**, without the programmer writing anything.
- Generally converts a "smaller"/lower-ranked type **up** to a "larger" one (e.g. `int` → `float`) so no information is lost during the calculation — this is called **promotion**.
- Happens automatically in mixed-type expressions and in assignments between compatible types.
- GfG: the compiler does **integer promotion first** (`char`, `short`, `bool` become `int` in expressions), then converts between types following the hierarchy.

#### Conversion rank hierarchy (GfG)
```
bool -> char -> short -> int -> unsigned int -> long -> unsigned long
     -> long long -> float -> double -> long double
(lowest rank)                                         (highest rank)
```

#### Rule for a binary expression (steps, GfG)
1. Find the operand with the **higher rank**.
2. Promote the lower-ranked operand to that rank.
3. Do the operation; the result has the promoted type.

| Expression | Promoted to | Result type |
|---|---|---|
| `int * short` | int | int |
| `float * char` | float | float |
| `int + double` | double | double |
| `char + int` | int | int |
| `bool + char` | int | int (printed with `%c` → next char) |

#### Rule for assignment
- The right side is converted to the **left side's type**.
- **Promotion** (small → big): no loss. `int i = 'X';` → `i = 88`; `long double d = 123;` → `123.0`.
- **Demotion** (big → small) — GfG rules:
  - to `bool`: zero → false (0), non-zero → true (1).
  - int → char: only the **least significant byte** is kept.
  - real → integer: the **fractional part is discarded** (truncated, not rounded).
  - value too big for the target (e.g. `short s = INT_MAX;`) → **unpredictable**.

#### GfG example — implicit conversion
```c
int n1 = 5;
float n2 = 4.5;
float result = n1 + n2;      // n1 becomes 5.0 automatically
printf("%.2f\n", result);    // 9.50
```

#### GfG complete program (bool / char / float)
```c
#include <stdbool.h>
#include <stdio.h>
int main(void) {
    bool b = true;  char c = 'X';  float d = 1234.5;
    int i = 123;    short s = 98;

    printf("bool + char is char:     %c\n", b + c);   // 'X'+1 = 'Y'
    printf("int * short is int:      %d\n", i * s);   // 123*98 = 12054
    printf("float * char is float:   %f\n", d * c);   // 1234.5*88 = 108636.0

    c = c + b;      // 'Y'
    d = d + c;      // 1234.5 + 89 = 1323.5
    b = false;
    b = -d;         // non-zero float -> bool true (1)

    printf("char + true:     %c\n", c);
    printf("float + char:    %f\n", d);
    printf("bool = -float:   %d\n", b);
    return 0;
}
```
Output:
```
bool + char is char:     Y
int * short is int:      12054
float * char is float:   108636.000000
char + true:     Y
float + char:    1323.500000
bool = -float:   1
```

### Explicit (manual) type casting
- The programmer forces a conversion with `(type)` in front of a value, used when the automatic rule would give the **wrong** result.
- Classic example: `int a = 15, b = 2; float div = a / b;` gives `div = 7.000000` (integer division happens **first**, then the whole-number result is converted to float) — **not** `7.5`. The fix is to cast **before** the division: `float div = (float)a / b;`, which now gives `7.500000`.
- Casting to a **smaller** type (narrowing) can lose data/precision — this is why it is also called a **narrowing conversion**.

#### GfG example — explicit and implicit together
```c
int a = 15, b = 2;
char x = 'a';
double div;
div = (double)a / b;   // explicit: 15.0 / 2 = 7.5
x = x + 3;             // implicit: 'a'(97) + 3 = 100 = 'd'
printf("The result of Implicit typecasting is %c\n", x);
printf("The result of Explicit typecasting is %f", div);
```
Output:
```
The result of Implicit typecasting is d
The result of Explicit typecasting is 7.500000
```

#### GfG example — float to int truncates
```c
float n1 = 7.9;
int n2 = (int)n1;
printf("%d", n2);      // 7  (not 8 — decimals are cut off)
```

### Worked output-tracing examples (exam style)
| Code | Step-by-step | Output |
|---|---|---|
| `float p=10.5; int a=5*p+5.0; printf("%d",a);` | 5*10.5 = 52.5; +5.0 = 57.5; stored in int → 57 | `57` |
| `int x=7/2; printf("%d",x);` | int/int = 3 | `3` |
| `float y=7/2; printf("%f",y);` | int/int = 3 first, then 3.0 | `3.000000` |
| `float z=(float)7/2; printf("%.1f",z);` | 7.0/2 = 3.5 | `3.5` |
| `float w=(float)(7/2);` | cast applies **after** int division: 3 → 3.0 | `3.000000` |
| `int c='A'+2; printf("%c",c);` | 65+2 = 67 | `C` |
| `int n=(int)-3.7;` | truncate toward zero | `-3` |
| `char ch=300;` (8-bit char) | keep lowest byte: 300-256 = 44 | `44` (not from GfG) |

- Key lesson: `(float)(a/b)` is **too late** — the integer division already happened. Write `(float)a/b`.

### Signed/unsigned trap (GfG warning)
- GfG: "Signs can be lost when signed is implicitly converted to unsigned, and overflow can occur when long is converted to float."
```c
unsigned int u = 1;
int s = -1;
if (s < u) printf("yes"); else printf("no");   // prints "no"
```
- `-1` is converted to unsigned → a huge number (4294967295 on 32-bit), so `s < u` is false (not from GfG explanation).

### Built-in string↔number casting-style functions
| Function | Job | Header |
|---|---|---|
| `atoi()` | string → int | `<stdlib.h>` |
| `atof()` | string → float/double | `<stdlib.h>` |
| `atol()` | string → long | `<stdlib.h>` |
| `itoa()` | int → string (non-standard, compiler-specific) | — |
| `ltoa()` | long → string (non-standard) | — |
- Example: `atoi("123") + 1` → `124`; `atof("3.5") * 2` → `7.0`.

### Advantages (GfG)
- Makes programs lightweight and efficient.
- Lets you represent type hierarchies.
- Allows working with different data types together.
- Gives correct results when used properly (e.g. exact division).

### Disadvantages / risks
- Narrowing loses data (decimals, high bytes).
- Signed → unsigned can flip meaning of negatives.
- Large `long` → `float` can lose precision / overflow.
- Too many casts hide bugs and reduce readability (not from GfG).

### Common exam traps & quick MCQ facts
- Implicit = automatic = **promotion**; explicit = **cast operator** `(type)`.
- `int / int` is always integer division: `7/2 = 3`.
- Cast **before** dividing: `(float)a/b`, not `(float)(a/b)`.
- float → int **truncates** (7.9 → 7, -3.7 → -3); it does not round.
- `char` and `short` are promoted to `int` in expressions (integer promotion).
- Mixed `int` and `double` → result is `double`.
- Assignment converts the right side to the left side's type.
- `'a' + 3` = 100 = `'d'`.
- Rank order ends with `float < double < long double`.
- Signed `-1` compared with unsigned → treated as a huge positive number.
- `atoi`, `atof`, `atol` are in `<stdlib.h>`; `itoa` is **not** standard C.
- Cast operator has **higher** precedence than `*` `/` `%` (it is a unary operator).

### How to answer the previous questions
No question in this topic's own list yet (related output questions sit under Operators / Output Tracing); likely patterns and how to answer them:
- **"Output of mixed int/float expression":** promote to the higher type step by step, then apply the assignment rule (truncate if stored in int).
- **"Implicit vs explicit type conversion":** use the two-column table + one example each (`5 + 4.5`, `(float)a/b`).
- **"Why does `float d = 15/2;` give 7.000000?":** int division happens first; fix with a cast.
- **"What is type promotion / demotion?":** promotion = small→big, no loss; demotion = big→small, possible loss (GfG rules list).
- **"Which function converts string to int?":** `atoi()`.

*Source (GfG): C Type Casting, Type Conversion in C, Implicit Type Conversion in C with Examples — https://www.geeksforgeeks.org/c/c-typecasting/ , https://www.geeksforgeeks.org/c/type-conversion-c/ , https://www.geeksforgeeks.org/c/implicit-type-conversion-in-c-with-examples/*

## Standard I/O: Format Specifiers, printf/scanf Formatting (0, 0)

**Why it may come:** `%d`, `%c`, `%s` already appear constantly across this bank's output-tracing questions without being explained as one topic; a dedicated format-specifier/printf-formatting topic naturally follows.

### What format specifiers do
- **Simple meaning:** a format specifier is a "placeholder" inside the string of `printf()`/`scanf()` that says **what kind of value** goes there.
- A **format specifier** starts with `%` and tells `printf()`/`scanf()` **what type of data** to print or read.
- GfG: they help to print values of different types correctly, read input in the required type, control width/precision/alignment, and make output readable.
- Both functions live in **`<stdio.h>`** (standard input/output header).
- Analogy: a form with blanks — "Name: ____ Age: ____". The specifier tells what kind of answer fits each blank.

| Specifier | Type | Note |
|---|---|---|
| **`%d`** / `%i` | `int` | |
| **`%u`** | `unsigned int` | |
| **`%f`** | `float` **and** `double` in `printf` | but **`scanf` needs `%lf` for a `double`** |
| **`%lf`** | `double` | |
| **`%c`** | `char` | |
| **`%s`** | string (`char[]`) | |
| **`%p`** | pointer / address | |
| **`%x`** / `%o` | hexadecimal / octal | |
| **`%e`** | scientific notation | |
| **`%%`** | a literal `%` | |
| **`%ld`** / `%lld` | `long` / `long long` | |

**Formatting:** `%5d` sets a **minimum width of 5**, right-aligned; **`%-5d`** left-aligns;
**`%.2f` fixes 2 decimal places**; `%8.2f` combines width and precision; `%05d` pads with
zeros.

**The `scanf` rules that cost most marks.** **Every `scanf` argument needs `&`** —
`scanf("%d", &x)` — **except a string**, because an array name is already an address:
`scanf("%s", name)`. **`%s` stops at the first whitespace**, so it cannot read a full name
with a space — use `fgets` or `scanf("%[^\n]", s)`. A leftover **newline in the input buffer**
makes the next `%c` read `'\n'` instead of waiting, which is why `scanf(" %c")` with a
**leading space** is written. And **mismatching the specifier to the type is undefined
behaviour**: `%d` on a float prints garbage, and `scanf("%f", &someDouble)` silently corrupts
memory. `printf` **returns the number of characters printed**; `scanf` returns **how many
items it successfully read**, which is the correct way to detect bad input.

### Common specifiers (GfG table)
| Specifier | Type |
|---|---|
| `%d`, `%i` | Signed integer |
| `%u` | Unsigned integer |
| `%c` | Character |
| `%f` | Float/double (6 digits after point by default) |
| `%lf` | Double (in `scanf`) |
| `%Lf` | Long double |
| `%e`/`%E` | Scientific notation (`1.234500e+03`) |
| `%g` | Shorter of `%f`/`%e` (not from GfG) |
| `%o` | Octal |
| `%x`/`%X` | Hexadecimal (lower/upper case) |
| `%s` | String |
| `%p` | Pointer address |
| `%ld` / `%li` | Long integer |
| `%lld` / `%llu` | Long long / unsigned long long |
| `%hd` | Short int (not from GfG) |
| `%%` | A literal `%` character |

### printf()
- GfG: "used to print formatted output to the standard output stream (stdout), which is usually the console."
- Syntax: `printf("format_string", arguments...);`
- **Return value:** number of characters printed; negative on error.

#### General form of a specifier
```
%[flags][width][.precision][length]specifier
 e.g.  %-10.2lf
        |  |  | |
        |  |  | +-- length modifier l + type f  (double)
        |  |  +---- precision: 2 digits after the point
        |  +------- width: at least 10 characters
        +---------- flag: left-align
```

#### Flags (GfG)
| Flag | Effect | Example | Output |
|---|---|---|---|
| `-` | Left-align in the field | `printf("[%-5d]", 42)` | `[42   ]` |
| `0` | Pad with leading zeros | `printf("[%05d]", 42)` | `[00042]` |
| `+` | Always show sign | `printf("%+d", 42)` | `+42` |
| (none) | Right-align (default) | `printf("[%5d]", 42)` | `[   42]` |

### printf() formatting options
- **Width**: `%20s` reserves at least 20 characters, right-aligned by default.
- **Left-align**: a `-` flag, e.g. `%-20s`, pads on the right instead.
- **Precision**: for floats, `%.2f` shows exactly 2 digits after the decimal, **rounding** as needed; for integers, `%.10d` pads with leading zeros to reach 10 digits; for strings, `%.7s` prints only the **first 7 characters**.
- If the value is **longer** than the width, nothing is cut — the full value is printed (width is a minimum).
- `printf()` **returns** the number of characters printed (or a negative value on error) — this return value can itself be used in an expression, which is a common exam trick (`if (printf("0")) ...` is always true, since printing at least one character returns a positive count).

#### GfG worked examples
```c
int a = 99, b = 1;
printf("Sum of %d and %d is %d", a, b, a + b);   // Sum of 99 and 1 is 100

int n = 2451;
printf("%.10d\n", n);                            // 0000002451

float f = 2.451;
printf("%.2f", f);                               // 2.45

char s[] = "Welcome to GfG!";
printf("%.7s", s);                               // Welcome
printf("%-50s", s); printf("Geeks");            // Welcome to GfG! + 35 spaces + Geeks
```

```c
char str[] = "geeksforgeeks";        // 13 characters
printf("%20s\n", str);               // 7 spaces + geeksforgeeks
printf("%-20s\n", str);              // geeksforgeeks + 7 spaces
printf("%20.5s\n", str);             // 15 spaces + geeks
printf("%-20.5s\n", str);            // geeks + 15 spaces
```
Output:
```
       geeksforgeeks
geeksforgeeks       
               geeks
geeks               
```

#### GfG basic example
```c
int age = 25; float salary = 45000.50; char grade = 'A';
printf("Age: %d\n", age);           // Age: 25
printf("Salary: %.2f\n", salary);   // Salary: 45000.50
printf("Grade: %c\n", grade);       // Grade: A
```

#### Same number, different specifiers (worked)
```c
int x = 65;
printf("%d %c %o %x %X\n", x, x, x, x, x);   // 65 A 101 41 41
int y = 255;
printf("%o %x %X %#x\n", y, y, y, y);        // 377 ff FF 0xff
printf("%e\n", 1234.5);                      // 1.234500e+03
printf("%5.1f|\n", 3.14159);                 // "  3.1|"
printf("%d%%\n", 50);                        // 50%
```
- `65` → `%c` prints `A` (ASCII); octal of 65 = 101; hex = 41. `%#x` adds the `0x` prefix (not from GfG).

### printf return value tricks
```c
int k = printf("Hello");        // prints Hello, k = 5
printf("%d", printf("abc"));    // prints abc3   (inner runs first, returns 3)
printf("%d", printf("%d", 100));// prints 1003   (inner prints 100, returns 3)
```

### scanf()
- GfG: reads formatted data from **stdin** (keyboard) and stores it at the **addresses** you pass.
- Syntax: `scanf("format", address_of_args...);`
- **Return value (GfG):** `>0` = number of values successfully read and assigned; `0` = nothing assigned; `<0` (EOF) = read error / end of input before any assignment.
- The **`&`** (address-of) operator is needed for normal variables: `scanf("%d", &n);`
- `scanf("%s", str)` (no `&` needed for a char array, since the array name already **is** an address) stops reading at the first whitespace — it cannot read a sentence with spaces the way `fgets()` can.

#### GfG scanf examples
```c
int n;        scanf("%d", &n);          // input 10   -> n = 10
float f;      scanf("%f", &f);          // input 3.21 -> prints 3.210000 with %f
int a, b;     scanf("%d %d", &a, &b);   // input 3 7  -> a=3, b=7
char name[50];
scanf("%s", name);       // input "Geeks For Geeks" -> name = "Geeks" only
scanf("%[^\n]", name);   // scanset: reads up to newline -> "Hello Geek" (spaces kept)
```
- `%[^\n]` is a **scanset**: "read every character except newline".
- `%49s` limits the input to 49 chars → prevents buffer overflow in a `char[50]`.

### scanf() gotchas
- `%d` and `%i` are both signed integers, but `%i` additionally recognises number **prefixes** (like `0x` for hex, `0` for octal) when reading input; `%d` does not. E.g. input `012` → `%d` gives 12, `%i` gives 10.
- For `double`, `scanf` **needs `%lf`**; `printf` can use `%f` for both float and double.
- Leftover `\n` in the input buffer makes the next `scanf("%c", &ch)` read the newline — use `" %c"` (space before `%c`) to skip whitespace (not from GfG wording).
- Wrong specifier/type (e.g. `%d` with a `float` variable) = undefined behaviour.
- Always check the return value to be sure input succeeded.

### printf vs scanf
| Point | `printf()` | `scanf()` |
|---|---|---|
| Job | Output to stdout | Input from stdin |
| Arguments | Values | **Addresses** (`&x`) |
| Returns | Characters printed | Items successfully read |
| double | `%f` (or `%lf`) | `%lf` required |
| Header | `<stdio.h>` | `<stdio.h>` |

### Other I/O functions (quick comparison, not from GfG)
| Function | Reads/Writes | Note |
|---|---|---|
| `getchar()` / `putchar()` | One character | Simple char I/O |
| `gets()` / `puts()` | One line | `gets` removed in C11 (unsafe); `puts` adds `\n` |
| `fgets(str, n, stdin)` | One line, safe | Keeps the `\n`, limits size |
| `sprintf()` | Formatted output into a string | |

### Common exam traps & quick MCQ facts
- `%d` int, `%f` float, `%lf` double (scanf), `%c` char, `%s` string, `%p` pointer, `%u` unsigned, `%x` hex, `%o` octal.
- `%%` prints a single `%`.
- `%f` prints **6** digits after the decimal point by default.
- `%.2f` rounds: `2.456` → `2.46`.
- `%5d` right-aligns in width 5; `%-5d` left-aligns; `%05d` pads with zeros.
- `%.3s` prints the first 3 characters of a string.
- `printf` returns the **number of characters printed**.
- `scanf` returns the **number of items read**; EOF on failure.
- `scanf` needs `&` except for strings (char arrays).
- `scanf("%s")` stops at the first space; use `%[^\n]` or `fgets` for full lines.
- `%i` in scanf accepts octal (`0..`) and hex (`0x..`) input; `%d` reads decimal only.
- `printf("%c", 65)` prints `A`; `printf("%d", 'A')` prints `65`.

### How to answer the previous questions
No question in this topic's own list yet (related output questions sit under Output Tracing); likely patterns and how to answer them:
- **"Which specifier is used for X?":** use the specifier table (`%lf` double in scanf, `%p` pointer, `%x` hex…).
- **"Output of printf with width/precision":** count characters; apply flag rules (`-`, `0`, `.n`).
- **"Output of `printf("%d", printf(...))`":** inner call prints first, then the outer prints the returned character count.
- **"Why no & in `scanf("%s", str)`?":** array name already holds the address.
- **"How to read a string with spaces?":** `scanf("%[^\n]", s)` or `fgets(s, n, stdin)`.
- **"Difference between `%d` and `%i`":** same in printf; in scanf `%i` understands octal/hex prefixes.

*Source (GfG): Format Specifiers in C, printf in C, scanf in C — https://www.geeksforgeeks.org/c/format-specifiers-in-c/ , https://www.geeksforgeeks.org/c/printf-in-c/ , https://www.geeksforgeeks.org/c/scanf-in-c/*

## Error Handling in C (errno, perror, exit, assert) (0, 0)

**Why it may come:** "types of errors" (syntax/semantic/runtime/linker) MCQs already appear in this bank; the natural next step is asking **how C code actually detects and reports** an error at run time.

### Two meanings of "error" in C exams
1. **Types of programming errors** — mistakes in the program (syntax, run-time, linker, logical, semantic).
2. **Error handling** — how a running C program **detects and reports** problems like "file not found" or "out of memory".
- Analogy: a car. Type-of-error = what kind of fault (flat tyre, no fuel). Error handling = the dashboard warning light and what the driver does next.

### Part 1 — Types of errors (GfG)
| Type | When found | Cause / example | Typical message |
|---|---|---|---|
| **Syntax error** | Compile time | Breaking C grammar: missing `;`, missing `)`, undeclared variable | `error: expected ';' before '}' token` |
| **Run-time error** | While running (after successful compile) | Division by zero, invalid memory access | crash / `division by zero` warning |
| **Linker error** | Linking (after compile) | Object files cannot be joined, e.g. `Main()` instead of `main()`, missing function definition | `undefined reference to 'main'` |
| **Logical error** | Program runs, wrong output | Wrong formula/condition, stray `;` after `for(...)` | no message — output is wrong |
| **Semantic error** | Compile time | Statement is grammatical but meaningless, e.g. `a + b = c;` | `error: lvalue required as left operand of assignment` |

```c
int x = 10
printf("%d", x);                // syntax error: missing ;

int n = 9, d = n / 0;           // run-time error: divide by zero

int Main() { return 0; }        // linker error: undefined reference to 'main'

for (i = 0; i < 3; i++);        // logical error: stray ';' makes the loop body empty,
{ printf("loop"); }             //   so "loop" prints only once, not 3 times

a + b = c;                      // semantic error: lvalue required
```

### Part 2 — Error handling: C has no try-catch
- C does **not** have built-in exception handling like `try`/`catch`. Instead, programs check **return values**, set/read the global `errno` variable, or use small helper functions.
- GfG: error handling in C "relies on function return values, error codes, and the global `errno` variable".

| Tool | Header | What it does |
|---|---|---|
| **`errno`** | `<errno.h>` | a global int that library functions **set to an error code** on failure (`ENOENT` no such file, `EACCES` permission denied, `ENOMEM` out of memory) |
| **`perror("msg")`** | `<stdio.h>` | prints **`msg: <description of errno>`** to **stderr** |
| **`strerror(errno)`** | `<string.h>` | **returns** that description as a string, so you can log or format it yourself |
| **`exit(status)`** | `<stdlib.h>` | ends the program, **flushing buffers and closing files**; **`EXIT_SUCCESS` (0)** or **`EXIT_FAILURE`** |
| **`assert(expr)`** | `<assert.h>` | if `expr` is false, **aborts with the file and line number** — for **programmer bugs**, and it is **removed entirely when `NDEBUG` is defined** |

```c
FILE *fp = fopen("data.txt", "r");
if (fp == NULL) {                 /* ALWAYS check the return value first */
    perror("Cannot open data.txt");    /* -> Cannot open data.txt: No such file... */
    exit(EXIT_FAILURE);
}
```

**C has no exceptions** — that is the fact behind this whole topic. Every library function
signals failure through its **return value** (`NULL` from `fopen`/`malloc`, `-1` from most
system calls, `EOF` from input functions), and **the caller is responsible for checking it**;
nothing is thrown and nothing stops automatically. Two rules follow. **Check `errno` only
immediately after a call has already indicated failure** — a successful call may leave it
holding an old value, so `errno` alone is not a reliable test. And keep the two mechanisms
apart: **`errno`/`perror` are for expected runtime conditions** a user can cause (a missing
file, a full disk), while **`assert` is for conditions that should be impossible** if the
code is correct — which is why it is compiled out of release builds.

#### Steps of error handling in C
1. Call a library function (e.g. `fopen`, `malloc`).
2. Check its **return value** (`NULL`, `-1`, `EOF`).
3. If it failed, read `errno` to know **why**.
4. Report with `perror()` or `strerror()`.
5. Recover, or stop with `exit(EXIT_FAILURE)`.

### errno
- `errno` (from `<errno.h>`) is a **global variable** that library functions set to a specific code when they fail, so the program can find out **what** went wrong.
- Common causes: file not found, permission denied, out of memory, I/O error.

| errno | Meaning (GfG table) |
|---|---|
| 1 | Operation not permitted |
| 2 | No such file or directory |
| 3 | No such process |
| 4 | Interrupted system call |
| 5 | I/O error |
| 6 | No such device or address |
| 7 | Argument list too long |
| 8 | Exec format error |
| 9 | Bad file number |
| 10 | No child processes |
| 11 | Try again |
| 12 | Out of memory |
| 13 | Permission denied |

### Reporting an error
| Function | Header | Job |
|---|---|---|
| `perror(msg)` | `<stdio.h>` | Prints `msg` plus a human-readable description of the current `errno`, to `stderr` |
| `strerror(errno)` | `<string.h>` | Returns the error description as a **string** instead of printing it directly |
| `ferror(file)` | `<stdio.h>` | Checks whether an error happened during a file operation (non-zero = error) |
| `feof(file)` | `<stdio.h>` | Checks whether the **end of file** was reached (not a real error) |
| `clearerr(file)` | `<stdio.h>` | Clears the error/EOF flags on a file stream |

#### Method 1 — if-else on return value (GfG)
```c
FILE *fp = fopen("gfg.txt", "r");
if (fp == NULL) printf("File opening error");
else            printf("File open successfully");
```
Output (file missing): `File opening error`

#### Method 2 — perror (GfG)
```c
#include <errno.h>
#include <stdio.h>
int main() {
    FILE *fp = fopen("gfg.txt", "r");
    printf("Value of errno: %d\n", errno);
    perror("Message from perror");
    return 0;
}
```
Output:
```
Value of errno: 2
Message from perror: No such file or directory
```
- `perror` adds `": "` and the system message after your text.

#### Method 3 — strerror (GfG)
```c
printf("The error message is : %s", strerror(errno));
// The error message is : No such file or directory
```

#### Method 4 — ferror / feof / clearerr (GfG)
```c
FILE *fptr = fopen("gfg.txt", "w+");
fprintf(fptr, "GeeksForGeeks!");
if (ferror(fptr) == 0) printf("Data written successfully.\n");
while (fgetc(fptr) != EOF);              // read until end
if (feof(fptr)) printf("EOF encounter \n");
clearerr(fptr);                          // reset flags
if (!feof(fptr)) printf("Reset the EOF successfully");
fclose(fptr);
```

#### Method 5 — manual check (divide by zero, GfG)
```c
int num1 = 10, num2 = 0;
if (num2 == 0) printf("Error: Division by zero is not allowed\n");
else           printf("Result: %d", num1 / num2);
```
Output: `Error: Division by zero is not allowed`

### Exit status
- `EXIT_SUCCESS` (0) and `EXIT_FAILURE` (1) are macros in `<stdlib.h>`.
- `return 0;` from `main` = success; non-zero = failure — the OS/shell reads it.
```c
FILE *fp = fopen("gfg.txt", "rb");
if (fp == NULL) {
    printf("Value of errno: %d\n", errno);
    printf("Error opening the file: %s\n", strerror(errno));
    perror("Error printed by perror");
    exit(EXIT_FAILURE);
}
fclose(fp);
exit(EXIT_SUCCESS);
```

### Ending a program on error: exit(), abort(), assert()
| Function | Cleans up files/buffers? | Signal | Typical use |
|---|---|---|---|
| `exit(status)` | **Yes** — flushes buffers, closes files | None | Normal or planned error termination; `EXIT_SUCCESS`(0) or `EXIT_FAILURE`(1) |
| `abort()` | **No** | Raises `SIGABRT` | Immediate forced stop |
| `assert(expr)` | Via `abort()` | Raises `SIGABRT` | **Debug-time** check — if `expr` is false, prints the failing expression, file and line number, then aborts |

#### Full comparison (GfG)
| Aspect | `exit()` | `abort()` | `assert()` |
|---|---|---|---|
| Header | `<stdlib.h>` | `<stdlib.h>` | `<assert.h>` |
| Parameter | Status code | None | Expression |
| Closes files | Yes | No | N/A |
| Flushes buffers | Yes | No | N/A |
| Calls `atexit()` functions | Yes | No | N/A |
| Signal | None | SIGABRT | SIGABRT (when it fails) |
| Purpose | Controlled termination | Immediate abort | Debug verification |
| Kind | Function | Function | **Macro** |

- `exit()` steps (GfG): flush unwritten buffers → close all open files → remove temporary files → return status to the OS.
- Exit status is only **8 bits**: `exit(9999)` is seen by the parent as `9999 % 256 = 15`.
- `atexit(func)` registers a function to run when `exit()` is called.

#### assert example (GfG)
```c
#include <assert.h>
void open_record(char *record_name) {
    assert(record_name != NULL);
}
int main(void) { open_record(NULL); }
```
Output (roughly):
```
test.c:7: open_record: Assertion `record_name != ((void *)0)' failed.
Aborted
```
- `assert()` can be turned **off** everywhere by defining `NDEBUG` before including `<assert.h>` — useful to remove debug checks from a finished/release program.

### Error handling in C vs C++/Java (not from GfG)
| Point | C | C++ / Java |
|---|---|---|
| Mechanism | Return values + `errno` | `try` / `catch` / `throw` exceptions |
| Forced checking | No — programmer may forget | Java checked exceptions must be handled |
| Cleanup | Manual (`fclose`, `free`) | Destructors / `finally` |

### Common exam traps & quick MCQ facts
- C has **no** `try`/`catch`.
- `errno` is a global variable in `<errno.h>`; errno **2** = "No such file or directory".
- `perror()` prints to **stderr**; `strerror()` **returns** a string.
- `feof()` = end of file (not an error); `ferror()` = real I/O error.
- `exit(0)` = `EXIT_SUCCESS`; `exit(1)` = `EXIT_FAILURE`.
- `exit()` flushes and closes files; `abort()` does **not**.
- `abort()` raises **SIGABRT**.
- `assert` is a **macro** in `<assert.h>`; disabled by `#define NDEBUG`.
- Missing `;` → syntax error (compile time).
- Divide by zero → run-time error.
- `Main()` instead of `main()` → **linker** error (`undefined reference to main`).
- `a + b = c;` → semantic error (lvalue required).
- Wrong output with no message → logical error.
- `fopen` returns `NULL` on failure; `malloc` returns `NULL` when out of memory.

### How to answer the previous questions
No question in this topic's own list yet; likely patterns and how to answer them:
- **"Types of errors in C" / "Which error is X?":** use the five-row table (syntax, run-time, linker, logical, semantic) with an example each.
- **"How is error handling done in C?":** no try-catch → return values, `errno`, `perror`, `strerror`, `exit` (list the 5 steps).
- **"perror vs strerror":** prints vs returns string.
- **"exit vs abort vs assert":** use the GfG comparison table (cleanup, signal, header, macro vs function).
- **"What does `exit(0)` / `exit(1)` mean?":** success / failure status to the OS.
- **"Write code to check fopen failure":** `if (fp == NULL) { perror("..."); exit(EXIT_FAILURE); }`.

*Source (GfG): Error Handling in C, C exit(), abort() and assert() Functions, Errors in C/C++ — https://www.geeksforgeeks.org/c/error-handling-in-c/ , https://www.geeksforgeeks.org/c/c-exit-abort-and-assert-functions/ , https://www.geeksforgeeks.org/c/errors-in-cc/*

## Command Line Arguments & Environment Variables (argc, argv, getenv) (0, 0)

**Why it may come:** exactly one written question in this bank already touches command-line input (summing integers from the command line); deeper `argc`/`argv` mechanics and reading environment variables are the natural next step.

### What are command-line arguments?
- **Simple meaning:** extra words you type **after the program name** when you run it, e.g. `./add 10 20`.
- GfG: "values passed to a C program when it is executed from the command line, allowing users to provide input without modifying the source code."
- Command-line arguments are values given to a program **when it is launched**, without changing the source code.
- Analogy: ordering at a shop counter — "tea, 2 cups, no sugar". You give the details **at the moment** you ask, instead of the shop asking you questions one by one later.

### argc and argv
- They reach `main()` through two special parameters:
```c
int main(int argc, char *argv[]) { ... }
/* also valid: int main(int argc, char **argv) */
```
- **`argc`** ("argument count") — the total number of words typed on the command line, **including** the program's own name. So `argc` is always **at least 1**.
- **`argv`** ("argument vector") — an array of strings; `argv[0]` is the **program's own name**, `argv[1]` is the first real argument, and so on up to `argv[argc-1]`.
- `argv[argc]` is a **NULL** pointer (end marker) (not from GfG).
- Arguments are separated by **spaces**; an argument that contains spaces must be put in **quotes** (GfG).
- Every argument arrives as a **string** — even numbers. `"10"` must be converted with `atoi()`/`atof()` before doing arithmetic.

```c
int main(int argc, char *argv[])

/*  $ ./program hello world                                        */
/*                                                                 */
/*    argc = 3          <- the COUNT, and it INCLUDES the program  */
/*    argv[0] = "./program"   <- the program name itself           */
/*    argv[1] = "hello"                                            */
/*    argv[2] = "world"                                            */
/*    argv[3] = NULL          <- the array is NULL-terminated      */
*/
```

| Item | Meaning |
|---|---|
| **`argc`** | **argument count** — **always at least 1**, because `argv[0]` is the program name |
| **`argv`** | **argument vector** — an array of **strings**, ending with a `NULL` pointer |
| **`argv[0]`** | the program's own name as typed |
| **`getenv("PATH")`** | reads an **environment variable**, returning a string or **`NULL`** if it is not set (`<stdlib.h>`) |

**The trap is that every argument arrives as a string, never as a number.** Running
`./prog 25` gives you `argv[1] == "25"`, the two characters '2' and '5' — so you must convert
it with **`atoi`** or, better, **`strtol`**, which can report a bad conversion. Two more
points: **always check `argc` before touching `argv[1]`**, or a user who supplies no arguments
walks you straight off the end of the array; and the shell has already **split the command
line on whitespace and expanded wildcards** before your program starts, which is why
`./prog *.txt` may arrive as many arguments, and why an argument containing a space must be
quoted.

#### Memory picture
```
command:  ./prog  10  "Dhaka city"
argc = 3
argv ---> [0] ---> "./prog"
          [1] ---> "10"
          [2] ---> "Dhaka city"
          [3] ---> NULL
```

### The three legal forms of main() (GfG)
| Form | Use |
|---|---|
| `int main(void)` | No arguments needed |
| `int main(int argc, char *argv[])` | Command-line arguments (standard) |
| `int main(int argc, char *argv[], char *envp[])` | Also environment variables (non-standard but widely supported) |

### Example 1 — hello with a name (GfG)
```c
#include <stdio.h>
int main(int argc, char *argv[]) {
    if (argc > 1) printf("Hello, %s!\n", argv[1]);
    else printf("Hello, World!\n");
    return 0;
}
```
Compiled as `gcc hello.c -o hello`:
| Command | argc | Output |
|---|---|---|
| `./hello` | 1 | `Hello, World!` |
| `./hello Geeks` | 2 | `Hello, Geeks!` |
| `./hello Geeks Team` | 3 | `Hello, Geeks!` (only argv[1] used) |
| `./hello "Geeks Team"` | 2 | `Hello, Geeks Team!` |

### Example 2 — print every argument (GfG)
```c
#include <stdio.h>
int main(int argc, char *argv[]) {
    if (argc == 1)
        printf("No command-line arguments passed.\n");
    else
        for (int i = 0; i < argc; i++)
            printf("Argument %d: %s\n", i, argv[i]);
    return 0;
}
```
Run: `Hello Geeks at GeeksforGeeks` →
```
Argument 0: Hello
Argument 1: Geeks
Argument 2: at
Argument 3: GeeksforGeeks
```

#### How to compile and run (GfG steps)
1. Save the program as `Hello.c`.
2. Compile: `gcc Hello.c -o Hello`.
3. Run with arguments: `Hello Geeks at GeeksforGeeks` (Windows) or `./Hello Geeks at GeeksforGeeks` (Linux).
4. Press Enter to see the output.

### Example 3 — sum of integers given on the command line (exam favourite, not from GfG)
```c
#include <stdio.h>
#include <stdlib.h>          /* atoi */

int main(int argc, char *argv[]) {
    int sum = 0;
    if (argc < 2) {
        printf("Usage: %s n1 n2 ...\n", argv[0]);
        return 1;
    }
    for (int i = 1; i < argc; i++)   /* start at 1: skip program name */
        sum += atoi(argv[i]);        /* string -> int */
    printf("Sum = %d\n", sum);
    return 0;
}
```
Run: `./sum 10 20 30` → `argc = 4` → `Sum = 60`.
- Line-by-line: check at least one number given → loop from `i = 1` → convert each string with `atoi` → add → print.
- Common mistake: starting the loop at `i = 0` → `atoi("./sum")` = 0 (harmless here, but wrong logic); forgetting `atoi` → adding pointers (compile error/garbage).

### Why use command-line arguments (GfG)
- Lets the **same compiled program** behave differently for different inputs, without recompiling or prompting the user interactively — useful for scripts, automation, and command-line tools.
- Increases flexibility and reusability.
- Real examples: `gcc file.c -o out`, `cp a.txt b.txt`, `ping 8.8.8.8` — every word after the command is an argument.

### Environment variables
- **Environment variables** are named values set by the operating system or shell (like `PATH`, `HOME`, `OS`, `USER`) that a running program can read.
- Format: `NAME=value` (e.g. `OS=Windows_NT`, `SystemRoot=C:\Windows`).

#### getenv()
- `getenv("NAME")` (from `<stdlib.h>`; `<cstdlib>` in C++) returns a pointer to the value of an environment variable, or `NULL` if it is not set.
- Syntax: `char *getenv(const char *name);`
- How it works (GfG): it searches the environment list for `name`; if found, returns its value, else `NULL`.
```c
#include <stdio.h>
#include <stdlib.h>
int main() {
    char *p = getenv("PATH");
    if (p != NULL) printf("PATH = %s\n", p);
    else           printf("PATH not set\n");
    return 0;
}
```
- Always check for `NULL` before printing — avoids a crash (GfG good practice).

#### envp — the third parameter of main (GfG)
- Some C compilers also support a **third parameter** to `main()` — `char *envp[]` — that lists every environment variable directly, as an alternative to calling `getenv()`.
```c
#include <stdio.h>
int main(int argc, char *argv[], char *envp[]) {
    for (int i = 0; envp[i] != NULL; i++)
        printf("\n%s", envp[i]);
    return 0;
}
```
Sample output (Windows):
```
ALLUSERSPROFILE=C:\ProgramData
OS=Windows_NT
SystemRoot=C:\Windows
PROCESSOR_ARCHITECTURE=x86
```
- The loop stops at the `NULL` entry that ends the array.
- Setting variables from C: `setenv()` / `putenv()` exist on POSIX systems (not from GfG; not standard C).

### Command-line arguments vs scanf input vs environment variables
| Point | Command-line args | `scanf` input | Environment variables |
|---|---|---|---|
| When given | At program start | While running | Set before start (by OS/shell) |
| How read | `argc`, `argv` | `scanf`, `fgets` | `getenv()`, `envp` |
| Data type | Always strings | As per specifier | Strings |
| Interactive? | No | Yes | No |
| Typical use | File names, options, numbers | User prompts | Paths, settings, config |

### Common exam traps & quick MCQ facts
- `argc` = argument **count**, `argv` = argument **vector** (array of strings).
- `argc` counts the program name too → minimum value **1**.
- `argv[0]` = program name; first user argument = `argv[1]`.
- `./a.out 5 6 7` → `argc = 4`.
- `argv[argc]` is `NULL`.
- Arguments are **strings** → use `atoi()`, `atof()` to convert.
- Type of `argv`: `char *argv[]` = `char **argv`.
- A quoted argument with spaces counts as **one** argument.
- `getenv()` is in `<stdlib.h>`; returns `NULL` if the variable doesn't exist.
- Third `main` parameter `envp` is **non-standard** but widely supported.
- Environment entries look like `NAME=value`.
- Command-line arguments are passed **to `main()`** by the OS / shell.

### How to answer the previous questions
No question in this topic's own list yet (the "sum integers from the command line" written question sits in another topic); likely patterns and how to answer them:
- **"What are command-line arguments? Explain argc and argv":** GfG definition + meaning of both + memory picture.
- **"Write a program to sum integers given on the command line":** Example 3 (loop from 1, `atoi`).
- **"Value of argc / argv[i] for a given command":** count every word including the program name; quoted text = one word.
- **"Why atoi is needed":** all arguments arrive as strings.
- **"How to read an environment variable in C":** `getenv("NAME")` with NULL check, or the `envp` third parameter.

*Source (GfG): Command Line Arguments in C, C Program to Print Environment Variables, C++ getenv() Function — https://www.geeksforgeeks.org/cpp/command-line-arguments-in-c-cpp/ , https://www.geeksforgeeks.org/c/c-program-print-environment-variables/ , https://www.geeksforgeeks.org/cpp/cpp-getenv-function/ (getenv details from the search summary of that page; the sum-of-integers program, `argv[argc] == NULL` and `setenv` notes are not from GfG)*
