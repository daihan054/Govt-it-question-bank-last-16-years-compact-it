# Math — Hand Note

Source: `all-previous-year-answer/written-answers/math.md` and `all-previous-year-answer/mcq-answers/math.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Algebra — Equations, Identities & Factorization (22, 8)](#algebra--equations-identities--factorization-22-8)
2. [Geometry & Mensuration (19, 9)](#geometry--mensuration-19-9)
3. [Percentage, Profit & Loss (18, 9)](#percentage-profit--loss-18-9)
4. [Set Theory & Venn Diagrams (9, 7)](#set-theory--venn-diagrams-9-7)
5. [Average & Age Problems (9, 5)](#average--age-problems-9-5)
6. [Number Theory — Primes, GCD, LCM & Divisibility (7, 4)](#number-theory--primes-gcd-lcm--divisibility-7-4)
7. [Permutation & Combination (5, 6)](#permutation--combination-5-6)
8. [Propositional Logic, Truth Tables & Predicate Logic (1, 10)](#propositional-logic-truth-tables--predicate-logic-1-10)
9. [Indices, Surds & Logarithms (7, 3)](#indices-surds--logarithms-7-3)
10. [Simple & Compound Interest (5, 5)](#simple--compound-interest-5-5)
11. [Number Series, Sequences & Progressions (7, 3)](#number-series-sequences--progressions-7-3)
12. [Speed, Time, Distance, Trains & Boats (6, 4)](#speed-time-distance-trains--boats-6-4)
13. [Analytical Reasoning, Puzzles & Magic Squares (5, 4)](#analytical-reasoning-puzzles--magic-squares-5-4)
14. [Ratio, Proportion & Mixtures (6, 3)](#ratio-proportion--mixtures-6-3)
15. [Trigonometry & Heights and Distances (7, 0)](#trigonometry--heights-and-distances-7-0)
16. [Time & Work, Pipes & Cisterns (6, 1)](#time--work-pipes--cisterns-6-1)
17. [Probability (4, 3)](#probability-4-3)
18. [Number System, Fractions & Decimals (3, 2)](#number-system-fractions--decimals-3-2)
19. [Functions, Matrices & Vectors (4, 0)](#functions-matrices--vectors-4-0)
20. [Numerical Methods, Root Finding & Optimization (2, 2)](#numerical-methods-root-finding--optimization-2-2)
21. [Clock Angles & Angular Measure (4, 0)](#clock-angles--angular-measure-4-0)
22. [Calculus — Differentiation & Integration (1, 2)](#calculus--differentiation--integration-1-2)
23. [Coordinate Geometry & Straight Lines (2, 1)](#coordinate-geometry--straight-lines-2-1)
24. [Mixed Formula Recap (Comprehensive Exam Sets) (1, 2)](#mixed-formula-recap-comprehensive-exam-sets-1-2)
25. [Mathematical Induction & Recurrence Relations (0, 3)](#mathematical-induction--recurrence-relations-0-3)
26. [Statistics — Mean, Median & Mode (1, 1)](#statistics--mean-median--mode-1-1)

# TOPIC which may come in future exam

1. [Number Base Conversion (Binary, Octal, Hexadecimal)](#number-base-conversion-binary-octal-hexadecimal-0-0)
2. [Standard Deviation, Variance & Dispersion](#standard-deviation-variance--dispersion-0-0)
3. [Data Interpretation (Tables, Charts & Graphs)](#data-interpretation-tables-charts--graphs-0-0)
4. [Calendar Problems (Odd Days & Day of the Week)](#calendar-problems-odd-days--day-of-the-week-0-0)
5. [Partnership & Profit Sharing](#partnership--profit-sharing-0-0)
6. [Counting Principles — Pigeonhole & Inclusion–Exclusion](#counting-principles--pigeonhole--inclusionexclusion-0-0)
7. [Relations, Functions & Mappings (Discrete Math)](#relations-functions--mappings-discrete-math-0-0)
8. [Graph Theory Basics (Euler, Hamiltonian & Trees)](#graph-theory-basics-euler-hamiltonian--trees-0-0)
9. [Boolean Algebra & De Morgan's Laws](#boolean-algebra--de-morgans-laws-0-0)
10. [Complex Numbers](#complex-numbers-0-0)
11. [Data Sufficiency](#data-sufficiency-0-0)
12. [Differential Equations & Applications of Derivatives](#differential-equations--applications-of-derivatives-0-0)

---

## Algebra — Equations, Identities & Factorization (22, 8)

### What this topic is about
- **Algebra** = doing arithmetic with letters. A letter (x, y, a, b) stands for an unknown number.
- An **equation** says two things are equal: `2x + 3 = 11`. Solving = finding the value of x that makes it true (x = 4).
- An **identity** is true for **every** value of the letters: `(a + b)^2 = a^2 + 2ab + b^2`. You never "solve" an identity; you **use** it to skip long work.
- **Factorization** = writing an expression as a product: `x^2 - 5x + 6 = (x - 2)(x - 3)`.
- Real-life analogy: an identity is like a ready-made recipe. Instead of cooking from scratch (finding x and y), you use the recipe and get the answer in one line.

Almost every bank / BPSC / BUET-set math paper has 1-3 algebra MCQs. 80% of them are one of these four patterns:
1. "x + 1/x = k, find x^2 + 1/x^2 (or x^3 + 1/x^3)".
2. "x + y = s, xy = p, find (x - y)^2 / x^2 + y^2".
3. Two linear equations, two unknowns (often hidden inside a word problem).
4. Factor / remainder theorem ("for what a is ... divisible by x + 2?").

### Core identities (memorise these)
```
   (a + b)^2 = a^2 + 2ab + b^2
   (a - b)^2 = a^2 - 2ab + b^2
   a^2 - b^2 = (a + b)(a - b)
   (a + b)^2 - (a - b)^2 = 4ab
   (a + b)^2 + (a - b)^2 = 2(a^2 + b^2)
   (a + b)^3 = a^3 + 3ab(a + b) + b^3
   a^3 + b^3 = (a + b)(a^2 - ab + b^2)
   a^3 - b^3 = (a - b)(a^2 + ab + b^2)
   a^3 + b^3 + c^3 - 3abc = (a+b+c)(a^2+b^2+c^2-ab-bc-ca)
```
Extra ones that appear in MCQs:
```
   (a - b)^3 = a^3 - 3ab(a - b) - b^3
   (a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)
   If a + b + c = 0, then a^3 + b^3 + c^3 = 3abc
   x^4 + 4y^4 = (x^2 + 2xy + 2y^2)(x^2 - 2xy + 2y^2)   (Sophie Germain)
```
Symbols: `a, b, c, x, y` are any real numbers; `^2` = square, `^3` = cube.

### The `x + 1/x` family — asked almost every year
```
   x^2 + 1/x^2 = (x + 1/x)^2 - 2
   x^2 + 1/x^2 = (x - 1/x)^2 + 2
   (x + 1/x)^2 - (x - 1/x)^2 = 4
   x^3 + 1/x^3 = (x + 1/x)^3 - 3(x + 1/x)
   x^3 - 1/x^3 = (x - 1/x)^3 + 3(x - 1/x)
   x^4 + 1/x^4 = (x^2 + 1/x^2)^2 - 2
```
Why it works: `x · (1/x) = 1`, so the "2ab" part of every identity becomes just `2`.

**Worked example.** `x + 1/x = 4`, find `x^2 + 1/x^2`.
```
   x^2 + 1/x^2 = 4^2 - 2 = 16 - 2 = 14
```
**Worked example.** `x + 1/x = sqrt(3)`, find `x^3 + 1/x^3`.
```
   = (sqrt3)^3 - 3(sqrt3) = 3sqrt3 - 3sqrt3 = 0
```
**Worked example (radical style).** `a = sqrt3 + sqrt2`, find `a^3 + 1/a^3`.
```
   Step 1: 1/a = 1/(sqrt3 + sqrt2)
               = (sqrt3 - sqrt2) / [(sqrt3)^2 - (sqrt2)^2]   (multiply top & bottom by conjugate)
               = (sqrt3 - sqrt2) / (3 - 2) = sqrt3 - sqrt2
   Step 2: a + 1/a = (sqrt3 + sqrt2) + (sqrt3 - sqrt2) = 2sqrt3
   Step 3: a^3 + 1/a^3 = (2sqrt3)^3 - 3(2sqrt3)
                       = 8·3sqrt3 - 6sqrt3 = 24sqrt3 - 6sqrt3 = 18sqrt3
```
**Worked example (find x − 1/x).** `x + 1/x = 17/4`, x is an integer. Find `x - 1/x`.
```
   (x - 1/x)^2 = (x + 1/x)^2 - 4 = 289/16 - 64/16 = 225/16
   x - 1/x = +- 15/4
   x is an integer: x + 1/x = 4 + 1/4  ->  x = 4
   so x - 1/x = 4 - 1/4 = 15/4   (positive sign)
```

### Sum–product problems
If `x + y = s` and `xy = p`:
```
   x^2 + y^2 = s^2 - 2p
   (x - y)^2 = s^2 - 4p
   x^3 + y^3 = s^3 - 3ps
   1/x + 1/y = s / p
```
**Example.** `x + y = 7`, `xy = 10` → `(x-y)^2 = 49 - 40 = 9`; `x^2 + y^2 = 49 - 20 = 29`; `x^3 + y^3 = 343 - 210 = 133`.

**Reverse direction.** If you know `x - y = d` and `xy = p`, then `(x + y)^2 = d^2 + 4p`.
Example: `x - y = 5`, `xy = 6` → `(x + y)^2 = 25 + 24 = 49` → `x + y = 7` (taking the positive value).

### Difference of squares shortcut
`a^2 - b^2 = 108` and `a - b = 6` → `(a+b) = 108/6 = 18`. Never solve for `a` and `b` separately; divide.
Same for `a^2 - b^2 = 20`, `a + b = 5` → `a - b = 20/5 = 4`.

### Factorising a quadratic-looking expression into a known product
`4x^2 + 20xy + 16y^2` looks scary. Take 4 out: `4(x^2 + 5xy + 4y^2) = 4(x + y)(x + 4y)`.
If `x + y` and `x + 4y` are given, just multiply. **Always look for a common factor first.**

### Linear equations in two unknowns
Two methods:

| Method | Steps | Best when |
|---|---|---|
| Elimination | Multiply equations so one letter has the same coefficient, then add/subtract | Coefficients are easy to match |
| Substitution | Make one letter the subject (`x = y + 6`), put it in the other equation | One equation is simple like `x - y = 6` |

**Worked example (substitution).** `3x + 5y = 14`, `x - y = 6`. Find the average of x and y.
```
   From 2nd: x = y + 6
   3(y + 6) + 5y = 14  ->  8y + 18 = 14  ->  y = -1/2
   x = -1/2 + 6 = 11/2
   average = (x + y)/2 = (11/2 - 1/2)/2 = 5/2 = 2.5
```
**Worked example (elimination / smart grouping).** `5x + 4y = 22`, `3x + 3y = 21`.
```
   2nd / 3:  x + y = 7
   1st = 4(x + y) + x = 28 + x = 22   ->  x = -6
   y = 7 - (-6) = 13
   Check: 5(-6) + 4(13) = -30 + 52 = 22 ✓
```
Simplest case: `x - y = 2`, `x + y = 4` → add: `2x = 6`, `x = 3`, `y = 1`.

### Quadratic equation
```
   ax^2 + bx + c = 0     ->     x = [ -b +- sqrt(b^2 - 4ac) ] / 2a

   Sum of roots     = -b/a
   Product of roots =  c/a
   Discriminant D = b^2 - 4ac
      D > 0 -> two real distinct roots
      D = 0 -> two equal real roots
      D < 0 -> no real root (complex roots)
```
Symbols: `a` = coefficient of x^2 (not 0), `b` = coefficient of x, `c` = constant term.

**Minimum / maximum of a quadratic.** For `y = ax^2 + bx + c`:
- `a > 0` → the curve opens up → there is a **minimum** at `x = -b/2a`.
- `a < 0` → opens down → there is a **maximum**.
- The min/max value = `c - b^2/(4a)`.

**Example.** Minimum of `x^2 - 4x + 5`. Complete the square: `(x-2)^2 + 1`. A square is never negative, so the minimum is **1** (at x = 2). Formula check: `5 - 16/4 = 1` ✓.

### Factor theorem and remainder theorem
- **Remainder theorem:** the remainder when `f(x)` is divided by `(x - a)` is `f(a)`.
- **Factor theorem:** `(x - a)` is a factor if and only if `f(a) = 0`.
- Divisor `x + 2` means `a = -2` (put x = -2). Divisor `2x - 1` means put `x = 1/2`.

**Example.** For what `a` is `3x^2 + ax + a + 3` divisible by `x + 2`?
```
   Put x = -2:  3(4) + a(-2) + a + 3 = 0
                12 - 2a + a + 3 = 0
                15 - a = 0   ->   a = 15
```

### Factorising cubics (trial root method)
1. Try small integers `±1, ±2, ±3` (divisors of the constant term) until `f(k) = 0`.
2. Then `(x - k)` is a factor; divide to get a quadratic.
3. Factor the quadratic.

**Example.** `a^3 - 7a - 6` (the paper prints it as "a^3 - 70a - 6", almost surely a typo for `a^3 - 7a - 6` (verify)).
```
   a = -1:  -1 + 7 - 6 = 0  -> (a + 1) is a factor
   a = -2:  -8 + 14 - 6 = 0 -> (a + 2) is a factor
   a =  3:  27 - 21 - 6 = 0 -> (a - 3) is a factor
   a^3 - 7a - 6 = (a + 1)(a + 2)(a - 3)
```
**Example (add-and-subtract trick).** Factor `4x^4 + 1`.
```
   4x^4 + 1 = (2x^2)^2 + 1^2 + 2(2x^2)(1) - 4x^2     (add and subtract 4x^2)
            = (2x^2 + 1)^2 - (2x)^2
            = (2x^2 + 2x + 1)(2x^2 - 2x + 1)
```

### Word problems — the fixed method
```
   1. Name the unknown with a letter (let width = w)
   2. Turn every sentence into one equation
   3. Solve
   4. Put the answer back into the original sentence to check
```
**Example.** Carpeting a 20 m long floor costs Tk 7500. If the width were 4 m less it would cost Tk 6000. Find the width.
Cost is proportional to area, and the length is the same, so cost ∝ width:
```
   7500 / 6000 = w / (w - 4)
   5 / 4 = w / (w - 4)
   5w - 20 = 4w   ->   w = 20 m
```
**Example (notebook / "price up, quantity down" type).** Rs 300 buys some notebooks. If each costs Rs 5 more, he gets 10 fewer. Price?
```
   Let price = x.  Number = 300/x.
   300/x - 300/(x + 5) = 10
   300·5 = 10x(x + 5)  ->  x^2 + 5x - 150 = 0  ->  (x + 15)(x - 10) = 0
   x = 10  (price cannot be negative)  ->  Rs 10 each
```
**Example (rows and students).** If 4 more students stand in each row there are 2 rows less; if 4 fewer per row there are 4 more rows. Total students?
```
   Let x per row, y rows. Total = xy (stays the same).
   (x + 4)(y - 2) = xy  ->  -2x + 4y - 8 = 0  ->  x = 2y - 4
   (x - 4)(y + 4) = xy  ->   4x - 4y - 16 = 0 ->  x = y + 4
   2y - 4 = y + 4  ->  y = 8, x = 12  ->  total = 96
```
**Example (fraction).** A fraction becomes 1/3 if 1 is subtracted from the numerator; it becomes 1/4 if 8 is added to the denominator.
```
   Let fraction = x/y.
   (x - 1)/y = 1/3   ->  y = 3x - 3
   x/(y + 8) = 1/4   ->  4x = y + 8 = 3x + 5  ->  x = 5, y = 12
   Fraction = 5/12
```
**Example (mixed purchase).** Potato $0.24, tomato $0.76, 12 items, $6.52 total.
```
   p + t = 12,   0.24p + 0.76t = 6.52
   0.24p + 0.76(12 - p) = 6.52  ->  9.12 - 0.52p = 6.52  ->  p = 5 potatoes
```

| Step | What to do |
|---|---|
| 1 | **Let the unknown = x** — and write down in words exactly what x stands for |
| 2 | **Translate each sentence into an equation** |
| 3 | **Solve** — substitution or elimination for two unknowns |
| 4 | **Check the answer against the original wording**, not against your own equation |

**Identities worth knowing by heart**, because they turn long factorisations into one line:
- **(a + b)² = a² + 2ab + b²** · **(a − b)² = a² − 2ab + b²**
- **a² − b² = (a + b)(a − b)**
- **a³ + b³ = (a + b)(a² − ab + b²)** · **a³ − b³ = (a − b)(a² + ab + b²)**
- **a² + b² = (a + b)² − 2ab = (a − b)² + 2ab**
- **(a + b)³ = a³ + b³ + 3ab(a + b)**

**The substitution questions that recur:** given **a + 1/a = k**, then
**a² + 1/a² = k² − 2** and **a³ + 1/a³ = k³ − 3k**.

**Quadratic equation ax² + bx + c = 0:**
**x = [−b ± √(b² − 4ac)] / 2a**, with **sum of roots = −b/a** and **product = c/a**.
The **discriminant b² − 4ac** decides the nature: **> 0** two real distinct roots,
**= 0** equal roots, **< 0** complex roots.
Most exam algebra is one identity plus one equation — spotting the identity is the whole trick.

### Shortcuts & tricks
- **Ratio given, find an expression:** if `x/y = 1/3`, put `x = 1`, `y = 3` (any multiple works because the ratio cancels): `(1 + 9)/(1 - 9) = -5/4`.
- **"Could be" / inequality questions:** test easy numbers like `1/2`, `-1`, `2`. For `x^3 < x^2 < x`, try `x = 1/2`: `1/8 < 1/4 < 1/2` ✓, so x lies between 0 and 1.
- **Consecutive integers** `a > b > c`: write them as `b + 1, b, b - 1`. Then compare options by substituting e.g. `b = 1` (a = 2, c = 0) and also a negative case.
- **Option checking:** in MCQ, put each option back into the equations — often faster than solving.
- **Product increased:** `(a + 2)(b + 2) = ab + 2(a + b) + 4`. If `ab = p`, the new product exceeds `2(a + b)` by `p + 4`.

### Common mistakes
- Writing `(a+b)^2 = a^2 + b^2`. Wrong — the `2ab` is missing.
- Forgetting that `(x - y)^2` can be found without finding `x` and `y`.
- Cancelling a variable that might be zero (`x^2 = x` gives `x = 0` **and** `x = 1`, not just `x = 1`).
- In inequalities, multiplying by a negative number without flipping the sign.
- In `x - 1/x = ±k`, forgetting the `±` (use extra info like "x is an integer / positive" to choose).
- Factor theorem sign error: divisor `x + 2` means put `x = -2`, not `+2`.
- Taking the negative root of a quadratic as a price, length or count — reject it.

### Common exam traps & quick MCQ facts
- `x + 1/x = 2` → `x = 1`, so every power `x^n + 1/x^n = 2`.
- `x + 1/x = sqrt3` → `x^3 + 1/x^3 = 0` (classic).
- `(x + 1/x)^2 - (x - 1/x)^2 = 4` always.
- If `a + b + c = 0` then `a^3 + b^3 + c^3 = 3abc`.
- Sum of roots `= -b/a`, product `= c/a` (watch the minus sign on the sum).
- `D = 0` → equal roots; `D < 0` → no real root.
- Minimum of `(x - h)^2 + k` is `k`.
- `a^2 - b^2` is factorable over integers; `a^2 + b^2` is not (over reals).
- `1/(sqrt a + sqrt b) = (sqrt a - sqrt b)/(a - b)` — rationalise with the conjugate.
- A cubic always has at least one real root.
- In "cost ∝ area" questions with the same length, cost ∝ width.

### How to answer the previous questions
- **Carpet / width (৭৫০০ vs ৬০০০ টাকা):** cost ∝ width → `7500/6000 = w/(w-4)` → **w = 20 m**.
- **Difference 6, difference of squares 108 → sum:** `108/6 = 18`.
- **x/y = 1/3, find (x²+y²)/(x²−y²):** put 1 and 3 → `10/(-8) = -5/4`.
- **T-20 boundaries puzzle:** 120 balls. Balls not giving 4/6 = 22 singles + 38 dots = 60, so 4s + 6s = 60 balls. Fours = 2 × sixes → sixes 20, fours 40. Runs = 22 + 40·4 + 20·6 = 22 + 160 + 120 = **302** (no extras assumed).
- **x+y=7, xy=10 → (x−y)²:** `49 - 40 = 9` (and `x^2 + y^2 = 29` if that is asked).
- **Minimum of x²−4x+5:** `(x-2)^2 + 1` → **1**.
- **Fraction (1/3 and 1/4 conditions):** **5/12**.
- **5x+4y=22, 3x+3y=21:** `x = -6, y = 13`.
- **3x+5y=14, x−y=6 → average:** `x = 5.5, y = -0.5`, average **2.5**.
- **a = √3+√2 → a³ + 1/a³:** `a + 1/a = 2√3` → **18√3**.
- **Factorise a³ − 7a − 6:** `(a + 1)(a + 2)(a - 3)` (trial roots).
- **Library charge:** first week c cents + (d − 7) extra days × f → **c + f(d − 7)** cents.
- **Product p, each increased by 2:** new product − 2(sum) = **p + 4**.
- **a > b > c consecutive, which is max:** write `a = b + 1, c = b - 1`, test the options with numbers (positive and negative).
- **x³ < x² < x:** x is between 0 and 1, e.g. **1/2**.
- **4x²+20xy+16y² with x+y and x+4y given:** `= 4(x + y)(x + 4y)`; with the printed values 535 and 4 → `4·535·4 = 8560`.
- **a²−b²=20, a+b=5 → a−b = 4.**
- **3x²+ax+a+3 divisible by x+2:** put x = −2 → **a = 15**.
- **Potatoes and tomatoes:** **5 potatoes**.
- **Factors of 4x⁴+1:** `(2x² + 2x + 1)(2x² - 2x + 1)`.
- **"xy = 5, xy = 6, find x + y":** typo; most likely `x - y = 5, xy = 6` → `(x+y)^2 = 25 + 24 = 49` → **7** (verify the original paper).
- **x−y=2, x+y=4:** **x = 3, y = 1**.
- **Notebooks Rs 300 (written):** `x^2 + 5x - 150 = 0` → **Rs 10**.
- **Students in rows (written):** **96 students** (12 per row, 8 rows).
- **Sum 1120, difference = 2/3 of the larger:** `x - y = 2x/3` → `y = x/3` → `4x/3 = 1120` → **840 and 280**.
- **x + 1/x = 17/4, x integer → x − 1/x = 15/4.**
- **x + 1/x = 4 → x² + 1/x² = 14;  x + 1/x = √3 → x³ + 1/x³ = 0.**

*Source: own knowledge*

**Previous MCQ questions:**
- **২০ মিটার দৈর্ঘ্যের একটি মেঝেতে কার্পেট বিছাতে ৭৫০০ টাকা খরচ হয়। যদি প্রস্থ ৪ মিটার কম হতো, তাহলে ৬০০০ টাকা খরচ হতো। মেঝেটির প্রস্থ কত?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1 (ET: BUET)]*
- **দুটি ধনাত্মক সংখ্যার পার্থক্য ৬। এদের বর্গের পার্থক্য ১০৮। সংখ্যা দুইটির যোগফল কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*
- **If \frac{x}{y} = \frac{1}{3}, then the value of (x^2 + y^2)/(x^2 - y^2) is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 10 (ET: BIBM)]*
- **In a T-20 cricket match, the number of boundaries scored was twice the number of over boundaries by a team. The team took 22 single runs, no two or three runs and could not score from 38 deliveries. How many runs did the team score?** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)]*, *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 496]]*
- **x+y = 7, xy = 10, (x-y)^2 এর মান কত?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*
- **Given, x is a real number. What is the minimim value of x^2-4x+5?** *[RPGCL Assistant Engineer 2022 compact it 37 (ET: MIST)]*
- **A fraction becomes 1/3 when 1 is subtracted from the numerator and it becomes 1/4 when 8 is added to its denominator. Find the fraction.** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*
- **If 5x+4y=22, 3x+3y-21, what is the value of x and y?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 133 (ET: N/A)]*
- **If 3x+5y =14 and x-y = 6 then what is the average of x and y?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 133 (ET: N/A)]*
- **If a = \sqrt{3} + \sqrt{2} then value of a^3 + \frac{1}{a^3} = ?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 133 (ET: N/A)]*
- **Factorize a^3 - 70a - 6** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 133 (ET: N/A)]*
- **A leading library charges c cents for the first week that a book is loaned and f cents for each day over one week. What is the cost for taking out a book for days, where d is greater than 7?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*
- **The product of two positive numbers is p. If each of the numbers is increased by 2, the new product is how much greater than twice the sum of the two original numbers?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 108 (ET: N/A)]*
- **If a, b and c are 3 consecutive integers and a>b>c, which of the following has the maximum value?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 108 (ET: N/A)]*
- **If x^3 < x^2 < x then the value of x could be** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 109 (ET: N/A)]*
- **x+y=535, x+4y=4, what is the value of 4x² + 20xy + 16y²?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 123 (ET: N/A)]*
- **If a² - b² = 20, a+b= 5, What is the value of a-b?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 123 (ET: N/A)]*
- **What is the value of a, if 3x² + ax + a + 3 is divisible by x+2?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*
- **A vegetable cart sells a potato for $0.24 and a tomato for $0.76. Fred bought 12 vegetables in total. He only bought potatoes and tomatoes. If Fred paid $ 6.52 total, how many potatoes did he buy?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*
- **The factors of 4x⁴ + 1 is-** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*
- **If, xy = 5, xy = 6, then x+y=?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*
- **The solution of equations x-y=2 and x+y=4;** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*

**Previous Written questions:**
- **২০ মিটার দৈর্ঘ্যের একটি মেঝেতে কার্পেট বিছাতে ৭৫০০ টাকা খরচ হয়। যদি প্রস্থ ৪ মিটার কম হতো, তাহলে ৬০০০ টাকা খরচ হতো। মেঝাটির প্রস্থ কত?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1368 (ET: BUET)]*
- **A man could buy a certain number of notebooks for Rs.300. If each notebook cost is Rs.5 more, he could have bought 10 notebooks less for the same amount. Find the price of each notebook?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 559 (ET: BIBM)]*
- **Students of a class are made to stand in rows. If students are extra in each row, then there would be 2 rows less. If four students are less in each row, then there would be 4 more rows. What is the number of students in the class?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 439 (ET: BIBM)]*
- **দুইটি সংখ্যার যোগফল ১১২০ এবং বিয়োগফল বড় সংখ্যাটির ২/৩ অংশ। সংখ্যা দুইটি কত?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*
- **If x is an Integer and x + \frac{1}{x} = \frac{17}{4}, then value of x - \frac{1}{x} = ?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 439 (ET: BIBM)]*
- **x + y = 7 এবং xy = 10 হলে এর মান কত?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*
- **২. x + \frac{1}{x} = 4 হলে, x^2 + \frac{1}{x^2} এর মান কত?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 943 (ET: N/A)]*
- **২. x + \frac{1}{x} = \sqrt{3} হলে x^3 + \frac{1}{x^3} এর মান কত?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 946 (ET: N/A)]*

## Geometry & Mensuration (19, 9)

### What this topic is about
- **Geometry** studies shapes: points, lines, angles, triangles, circles.
- **Mensuration** means *measuring* those shapes: length (perimeter), area (2-D space) and volume (3-D space).
- Units: length in m/cm, area in **square** units (m², sq cm), volume in **cubic** units (m³, mm³).
- **Dimensions:** a line is 1-D (only length), a square / circle is 2-D (length + breadth), a cube / sphere / cylinder / cone / prism is **3-D (ত্রিমাত্রিক)** — it has length, breadth and height.
- Real-life analogy: perimeter = the fence around a field, area = the grass inside, volume = the water a tank can hold.

### Angles and lines
```
   Straight angle       = 180 degrees
   Right angle          =  90 degrees
   Acute  < 90   Obtuse 90-180   Reflex 180-360
   Angles on a straight line add to 180
   Angles around a point add to 360
```
An angle of **181°** is more than a straight angle, so it is a **reflex angle**.

| Angle name (Bangla) | Range |
|---|---|
| সূক্ষ্মকোণ (acute) | 0° to < 90° |
| সমকোণ (right) | exactly 90° |
| স্থূলকোণ (obtuse) | > 90° and < 180° |
| সরলকোণ (straight) | exactly 180° |
| প্রবৃদ্ধ কোণ (reflex) | > 180° and < 360° |
| পূর্ণকোণ (complete) | exactly 360° |

- **Complementary** angles add to 90°; **supplementary** angles add to 180°.
- When two lines cross, **vertically opposite angles are equal**.
- With parallel lines and a transversal: alternate angles equal, corresponding angles equal, co-interior angles add to 180°.

### Triangle
```
   Sum of interior angles = 180
   Exterior angle = sum of the two opposite interior angles
   Sum of any two sides > the third side
   Pythagoras (right triangle):  hyp^2 = base^2 + height^2

   Area = 1/2 x base x height
   Hero's formula: Area = sqrt( s(s-a)(s-b)(s-c) ),  s = (a+b+c)/2
   Equilateral: Area = (sqrt3/4) a^2 ,  Height = (sqrt3/2) a
   Isosceles right triangle with hypotenuse h: Area = h^2 / 4
```
Symbols: `a, b, c` = the three sides; `s` = semi-perimeter (half of the perimeter); `hyp` = hypotenuse (the side opposite the 90° angle, always the longest side).

**Triangle inequality (তিন বাহু a, b, c):** a triangle exists only if `a + b > c`, `b + c > a` and `c + a > b`. Equivalently `|a - b| < c < a + b`. So 2, 3, 6 cannot make a triangle (2 + 3 < 6).

**Types by sides:** equilateral (all equal, each angle 60°), isosceles (two equal), scalene (none equal).
**Types by angles:** acute, right, obtuse.

**Example.** Isosceles right triangle, hypotenuse 12 cm. Area = `12^2 / 4 = 36` sq cm.
Why: legs are `12/sqrt2` each, so area = `1/2 × (12/sqrt2)^2 = 1/2 × 72 = 36`.

**Example.** Right triangle, hypotenuse 10, one side 6 → other side = `sqrt(100-36) = 8`. (The 3-4-5, 5-12-13, 8-15-17, 7-24-25 triples save time.)

**Pythagorean triples to memorise:** 3-4-5, 6-8-10, 5-12-13, 8-15-17, 7-24-25, 9-12-15, 20-21-29. Any multiple of a triple is also a triple.

**Worked example (algebra + Pythagoras).** The hypotenuse is 2 cm more than the longer side; the shorter side is 7 cm less than the longer side. Find the hypotenuse.
```
   Let longer side = x.  Hypotenuse = x + 2.  Shorter = x - 7.
   (x - 7)^2 + x^2 = (x + 2)^2
   x^2 - 14x + 49 + x^2 = x^2 + 4x + 4
   x^2 - 18x + 45 = 0  ->  (x - 15)(x - 3) = 0
   x = 3 gives shorter side -4 (impossible), so x = 15
   Hypotenuse = 17 cm   (8-15-17 triple ✓)
```
**Worked example (ladder).** Foot of ladder 4 m from the wall, top 3 m high → ladder = `sqrt(16 + 9) = 5 m`.

### Polygons
```
   Sum of interior angles of an n-sided polygon = (n - 2) x 180
   Sum of EXTERIOR angles of ANY polygon       = 360   (always!)
   Each interior angle of a regular n-gon      = (n-2)180 / n
   Each exterior angle of a regular n-gon      = 360 / n
   Number of diagonals                         = n(n - 3) / 2
```
A hexagon's exterior angles add to **360°** — the number of sides does not matter.

| Polygon | n | Interior sum | Each interior (regular) |
|---|---|---|---|
| Triangle | 3 | 180° | 60° |
| Quadrilateral | 4 | 360° | 90° |
| Pentagon | 5 | 540° | 108° |
| Hexagon | 6 | 720° | 120° |
| Octagon | 8 | 1080° | 135° |

### Quadrilaterals
| Shape | Area | Perimeter |
|---|---|---|
| Square (side a) | `a^2` | `4a` |
| Rectangle (l × b) | `l x b` | `2(l + b)` |
| Parallelogram | `base x height` | `2(a + b)` |
| Rhombus (diagonals d1, d2) | `1/2 x d1 x d2` | `4a` |
| Trapezium | `1/2 x (sum of parallel sides) x height` | sum of sides |

Extra: diagonal of a square = `a·sqrt2`; diagonal of a rectangle = `sqrt(l^2 + b^2)`; area of a square from its diagonal d = `d^2/2`.

- A **cyclic quadrilateral** has opposite angles adding to **180°**. So if one angle is 80°, the opposite is **100°**.
- The only **cyclic parallelogram** is a **rectangle** (a square is a special rectangle) — because opposite angles of a parallelogram are equal, and equal angles summing to 180 makes each 90.

**Worked example (square ↔ rectangle).** Square S has perimeter 24 ft; rectangle R (width 4 ft) has the same area. Perimeter of R?
```
   Side of S = 24/4 = 6  ->  area = 36
   Length of R = 36/4 = 9
   Perimeter of R = 2(9 + 4) = 26 ft
```
**Worked example (fraction of an area).** Square area = 3/5 of a rectangle; rectangle length 25 cm, breadth 10 cm less than length (= 15 cm).
```
   Rectangle area = 25 × 15 = 375
   Square area    = 3/5 × 375 = 225  ->  side = 15  ->  perimeter = 60 cm
```
(If the breadth is read as plain 10 cm: rectangle 250, square 150, side `sqrt150 = 5sqrt6 ≈ 12.25`, perimeter `20sqrt6 ≈ 49 cm`. Read the wording carefully.)

**Worked example (irregular plot).** Two sides 32 m and 24 m with a right angle between them; the other two sides are 25 m each.
```
   Step 1: Split by the diagonal. Diagonal = sqrt(32^2 + 24^2) = sqrt(1600) = 40 m
   Step 2: Right triangle area = 1/2 × 32 × 24 = 384 m^2
   Step 3: Other triangle has sides 25, 25, 40 (isosceles).
           s = (25 + 25 + 40)/2 = 45
           Area = sqrt(45 × 20 × 20 × 5) = sqrt(90000) = 300 m^2
           (or: height on base 40 = sqrt(25^2 - 20^2) = 15 -> 1/2 × 40 × 15 = 300)
   Total = 384 + 300 = 684 m^2
```

### Circle
```
   Circumference = 2 pi r = pi d
   Area          = pi r^2
   Arc length    = (theta/360) x 2 pi r
   Sector area   = (theta/360) x pi r^2
   Semicircle perimeter = pi r + 2r
```
Symbols: `r` = radius, `d` = diameter = 2r, `theta` = central angle in degrees, `pi ≈ 22/7 ≈ 3.1416`.

**Example.** Circumference 22 cm → `2 pi r = 22` → `r = 22/(2 x 22/7) = 3.5` → Area = `(22/7)(3.5)^2 = 38.5` sq cm.

**Two circles replaced by one of the same area:**
```
   r_new^2 = r1^2 + r2^2
   Diameters 16 and 12 -> radii 8 and 6 -> r_new = sqrt(64+36) = 10 m
```
This is just Pythagoras in disguise.

Circle facts: the angle in a semicircle is 90°; the angle at the centre is twice the angle at the circumference on the same arc; a tangent is perpendicular to the radius at the point of contact.

### Percentage change in area — a favourite trap
If every length is multiplied by `k`, the area is multiplied by `k^2` and the volume by `k^3`.
```
   Radius increased by 100%  -> r becomes 2r -> area becomes 4x -> increase = 300%
   Side increased by 10%     -> area becomes 1.21x -> increase = 21%
   Side decreased by 10%     -> area becomes 0.81x -> decrease = 19%
```
Shortcut for x% increase of each side: area change = `2x + x^2/100` %. For 10%: `20 + 1 = 21%`.

### Solids (quick list)
```
   Cube:     V = a^3            Surface = 6a^2        Diagonal = a sqrt3
   Cuboid:   V = l b h          Surface = 2(lb + bh + hl)   Diagonal = sqrt(l^2+b^2+h^2)
   Cylinder: V = pi r^2 h       Curved surface = 2 pi r h   Total = 2 pi r(r + h)
   Cone:     V = 1/3 pi r^2 h   Curved surface = pi r l     l = sqrt(r^2 + h^2)
   Sphere:   V = 4/3 pi r^3     Surface = 4 pi r^2
   Hemisphere: V = 2/3 pi r^3   Total surface = 3 pi r^2
   Prism:    V = area of base x height
```
`l` in the cone = slant height. A cone has 1/3 the volume of a cylinder with the same base and height.

**Example.** A prism has a right-triangle base with sides `a` and `2a`, height 10 mm, volume 40 mm³.
```
   V = (1/2)(a)(2a)(10) = 10a^2 = 40  ->  a = 2 mm, so the sides are 2 and 4 mm
```

| Shape | Area | Perimeter / other |
|---|---|---|
| **Triangle** | **½ × base × height**; **Heron: √[s(s−a)(s−b)(s−c)]** | sum of angles **180°** |
| **Equilateral triangle** | **(√3/4)a²** | height = **(√3/2)a** |
| **Rectangle** | **l × b** | **2(l + b)**; diagonal **√(l²+b²)** |
| **Square** | **a²** | **4a**; diagonal **a√2** |
| **Circle** | **πr²** | circumference **2πr** |
| **Parallelogram** | **base × height** | |
| **Trapezium** | **½(a + b) × h** | |

| Solid | Volume | Surface area |
|---|---|---|
| **Cube** | **a³** | **6a²**; diagonal **a√3** |
| **Cuboid** | **lbh** | **2(lb + bh + hl)**; diagonal **√(l²+b²+h²)** |
| **Cylinder** | **πr²h** | curved **2πrh**, total **2πr(r + h)** |
| **Cone** | **⅓πr²h** | curved **πrl**, with **l = √(r²+h²)** |
| **Sphere** | **⁴⁄₃πr³** | **4πr²** |
| **Hemisphere** | **⅔πr³** | curved **2πr²**, total **3πr²** |

**The scaling rule answers a whole family of questions:** if every length is multiplied by
**k**, then **area is multiplied by k²** and **volume by k³**. So doubling the radius of a
sphere makes the surface **4×** and the volume **8×**.

**Pythagoras — a² + b² = c²** — and the triples worth recognising instantly:
**3-4-5, 5-12-13, 8-15-17, 7-24-25**.
Almost every geometry MCQ is one formula plus one of these two checks.

### Figure-based questions (no picture in the paper copy)
Several written questions say "in the figure". The method is always the same:
1. Mark every given length and angle on your own sketch.
2. Look for right angles → Pythagoras.
3. Split odd shapes into rectangles and triangles; add or subtract areas.
4. "Area of EBFD = half of ABCD": write both areas in terms of the unknown (e.g. AD = x) and set `area(EBFD) = 1/2 · area(ABCD)`.
5. "Square on a side of a right triangle": area of square = side², and side² comes straight from Pythagoras.

### Common mistakes
- Using the **diameter** where the formula wants the **radius**.
- Thinking a 10% rise in side gives a 10% rise in area (it gives 21%).
- Forgetting that exterior angles always total 360°, whatever the polygon.
- Mixing units — convert everything to one unit first (1 m = 100 cm, 1 m² = 10,000 cm²).
- Taking the negative root of a quadratic as a length.
- Using Pythagoras on a triangle that is not right-angled.

### Common exam traps & quick MCQ facts
- Exterior angle sum of any polygon = **360°**.
- 181° = **reflex** angle (প্রবৃদ্ধ কোণ).
- Cyclic parallelogram = **rectangle**.
- Opposite angles of a cyclic quadrilateral sum to **180°**.
- Radius doubled → area ×4 (increase 300%), volume ×8.
- Isosceles right triangle area = `hyp^2 / 4`.
- Square: area 400 → side 20 → perimeter 80.
- Triangle area with base 12 and height 8 = **48**.
- Circumference 22 → r = 3.5 → area 38.5.
- A cube, sphere, cylinder, cone, prism are 3-D (ত্রিমাত্রিক); a square or circle is 2-D.
- In any triangle, the largest side is opposite the largest angle.
- Diagonals of a rhombus bisect each other at 90°.

### How to answer the previous questions
- **Hexagon exterior angles (ষড়ভুজ বহিঃস্থ কোণ):** always **360°**.
- **Two parks of diameter 16 m and 12 m → one park:** radii 8, 6 → `sqrt(64 + 36)` = **10 m**.
- **Rectangle width 4 = area of square with perimeter 24:** area 36 → length 9 → perimeter **26 ft**.
- **Square = 3/5 of rectangle (25 × 15):** 225 → side 15 → perimeter **60 cm** (if breadth is plain 10 cm: `20sqrt6 ≈ 49 cm`).
- **Radius up 100% → area up 300%.**
- **Triangle with sides a, b, c:** use triangle inequality (`a + b > c`) or Hero's formula `s = (a+b+c)/2`.
- **181° angle:** **reflex** (প্রবৃদ্ধ কোণ).
- **ত্রিমাত্রিক বস্তু:** the option with volume (cube, sphere, box, cylinder).
- **বৃত্তস্থ সামান্তরিক:** **rectangle (আয়তক্ষেত্র)**.
- **Circle with circumference 22 cm:** **38.5 sq cm**.
- **Prism with right-triangle base a, 2a, h = 10, V = 40:** **a = 2 mm, b = 4 mm**.
- **Hypotenuse 2 more than longer side, shorter 7 less:** **17 cm**.
- **Ladder 4 m from wall, 3 m high:** **5 m**.
- **Triangle base 12, height 8:** **48 sq inch**.
- **Square area 400 → perimeter 80 m.**
- **Hypotenuse 10, one side 6 → 8.**
- **Plot 32, 24 (right angle), 25, 25:** **684 m²**.
- **EBFD / PQT-square / longest side "in the figure":** use the figure method above — sketch, Pythagoras, split areas.
- **Isosceles right triangle with hypotenuse 12:** **36 sq cm**.
- **Cyclic quadrilateral angle 80° → opposite 100°.**
- **Square side up 10% → area up 21%.**
- **Legs 3 and 4 → hypotenuse 5.**

*Source: own knowledge*

**Previous MCQ questions:**
- **একটি ষড়ভুজের বাহুগুলোকে একই দিকে বর্ধিত করলে উৎপন্ন বহিঃস্থ কোণসমূহের সমষ্টি কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*
- **Two small circular parks of diameter 16 meter and 12 meter are to be replaced by a bigger circular park. What would be the radius of this new park, if the new park has to occupy the same space as the two small parks?** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)]*
- **The area of a rectangle R with width 4 feet is equal to the area of a square S, which has a perimeter of 24 feet. The perimeter of the rectangle R is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)]*
- **The area of a square is three-fifths the area of a rectangle. The length of the rectangle is 25 cm and its breadth is 10 cm less than its length. What is the perimeter of the square?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 19 (ET: BIBM)]*
- **If the radius is increased by 100% then by how much will the area of circle be increased?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
- **ত্রিভুজের তিন বাহুর দৈর্ঘ্য যথাক্রমে a,b এবং c** *[BPSC Instructor 31.10.2022 compact it 65 (ET: N/A)]*
- **একটি কোণের পরিমাপ ১৮১° হলে তাকে কি কোণ বলে?** *[BPSC Instructor 31.10.2022 compact it 65 (ET: N/A)]*
- **কোনটি ত্রিমাত্রিক বস্তু?** *[BPSC Instructor 31.10.2022 compact it 66 (ET: N/A)]*
- **বৃত্তস্থ সামান্তরিক কোনটি?** *[BPSC Instructor 31.10.2022 compact it 67 (ET: N/A)]*
- **Find the area of a circle whose circumference is 22\text{ cm}?** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*
- **The triangular base of a prism is a right triangle of sides a and b =2a. The height h of the prism is equal to 10mm and its volume is equal to 40 mm³. What will be the lengths of the sides a and b of the triangle?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*
- **The hypotenuse of a right triangle is 2 centimeters more than the longer side of the triangle. The shorter side of the triangle is 7 centimeters less than the longer side. Find the length of the hypotenuse.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 110 (ET: N/A)]*
- **A ladder against a wall that tis perpendicular to the ground. If the bottom of the ladder is 4m away from the bottom of the wall, while the tip of the ladders is at a height of 3m, what is the length of the ladder?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*
- **When base is 12 inch and height is 8inch of a triangle, its area?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*
- **What is the perimeter of a square, if its area is 400sq-m?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*
- **The area of a square is three-fifths the area of a rectangle. The length of the rectangle is 25 cm and its breadth is 10 cm. What is the perimeter of the square? [ একটি বর্গক্ষেত্রের ক্ষেত্রফল একটি আয়তক্ষেত্রের ক্ষেত্রফলের তিন-পঞ্চমাংশ। আয়তক্ষেত্রটির দৈর্ঘ্য ২৫ সেমি এবং প্রস্থ ১০ সেমি হলে বর্গক্ষেত্রটির পরিসীমা কত? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 345]]*
- **সমকোণী ত্রিভুজের অতিভুজ 10 অপর বাহুদ্বয়ের একটি 6 হলে, অপরটি কত?** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 448]]*
- **Two small circular parks of diameter 16 meter and 12 meter are to be replaced by a bigger circular park. What would be the radius of this new park, if the new park has to occupy the same space as the two small parks? [ দুইটি ছোট বৃত্তাকার পার্কের ব্যাসার্ধ 16m এবং 12m। এই দুটি পার্ক মিলিয়ে নতুন বড় পার্ক বানালে নতুন পার্কের ব্যাসার্ধ কত হবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 497]]*
- **The area of a rectangle R with width 4 feet is equal to the area of a square S, which has a perimeter of 24 feet. The perimeter of the rectangle R is— [ একটি আয়তক্ষেত্র R যার প্রস্থ 4 ft, এটি একটি বর্গক্ষেত্র S এর সমান এলাকা যার পরিধি 24 ft। আয়তক্ষেত্র R এর পরিধি কত? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 497]]*

**Previous Written questions:**
- **Math : Geometry** *[Combined Bank Assistant Programmer 09.02.2024 compact it 299 (ET: BIBM)]*
- **In the figure, ABCD is a rectangle. The area of quadrilateral EBFD is one-half the area of the rectangle ABCD. Which one of the following is the value of AD?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 312 (ET: BIBM)]*
- **Two sides of a plot 32m and 24m and the angle between them a perfect right angle. The other two sides measure 25m each and the other three angles are not right angles. What is the area of the plot?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 559 (ET: BIBM)]*
- **In the given figure, PQT is a right triangle then what is the area of square QRST.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 439 (ET: BIBM)]*
- **AD is the longest side of the triangle ABD shown in the figure, what is the length of longest side of \Delta\text{ABC}?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 447 (ET: BIBM)]*
- **একটি সমদ্বিবাহু সমকোণী ত্রিভুজের অতিভুজ ১২ সেমি হলে, ত্রিভুজটির ক্ষেত্রফল কত বর্গ সেমি?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*
- **বৃত্তস্থ চতুর্ভুজের একটি কোণ ৮০° হলে তার বিপরীত কোণের মান কত?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*
- **কোন বর্গক্ষেত্রের ক্ষেত্রফল ১০০ বর্গমিটার। এর বাহুর দৈর্ঘ্য ১০% বৃদ্ধি পেলে এর ক্ষেত্রফলের শতকরা বৃদ্ধির হার কত?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 923 (ET: N/A)]*
- **৫. সমকোণী ত্রিভুজের সমকোণ সংলগ্ন দুই বাহুর মান ৩ এবং ৪ হলে। ইহার অতিভুজ এর মান কত?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 943 (ET: N/A)]*

## Percentage, Profit & Loss (18, 9)

### What this topic is about
- **Percent (শতকরা)** means "per hundred". `25%` = 25 out of 100 = `25/100` = `0.25` = `1/4`.
- **Cost price (CP, ক্রয়মূল্য)** = the price at which you buy.
- **Selling price (SP, বিক্রয়মূল্য)** = the price at which you sell.
- **Marked price (MP, list / tag price)** = the price written on the tag before any discount.
- **Profit (লাভ)** happens when SP > CP; **loss (ক্ষতি)** when SP < CP.
- Real-life analogy: a shopkeeper buys a shirt at Tk 400 (CP), puts a tag of Tk 600 (MP), gives 10% off (discount) and sells at Tk 540 (SP). Profit = 140, profit% = 140/400 × 100 = 35%.

### Fraction ↔ percent table (saves time)
| Fraction | % | Fraction | % |
|---|---|---|---|
| 1/2 | 50% | 1/8 | 12.5% |
| 1/3 | 33 1/3% | 1/9 | 11 1/9% |
| 1/4 | 25% | 1/10 | 10% |
| 1/5 | 20% | 1/12 | 8 1/3% |
| 1/6 | 16 2/3% | 1/16 | 6.25% |
| 1/7 | 14 2/7% | 1/20 | 5% |

### Percentage basics
```
   x% of N = (x/100) x N
   What % is a of b ?  = (a/b) x 100
   Increase from a to b = ((b - a)/a) x 100       (always divide by the OLD value a)
   Decrease from a to b = ((a - b)/a) x 100
```
Symbols: `x` = the percentage, `N` = the base number, `a` = old value, `b` = new value.

**Example.** 3% of 0.07 = `0.03 x 0.07 = 0.0021`.
**Example.** 1% of 0.025 (০.০২৫ এর শতকরা ১ অংশ) = `0.025/100 = 0.00025`.
**Example.** 37% of a number minus 37 equals 37 → `0.37x = 74` → `x = 200`.
**Example (percent of a group).** n students, r% are 12 or younger → older than 12 = `n(100 - r)/100`.

### The "remaining part" method
When several percentages are taken away, work with what is **left**.
**Example.** Mr X spends 30%, 20% and 10% of his salary; Tk 12,000 is left.
```
   Left = 100 - (30 + 20 + 10) = 40%
   40% = 12000   ->   total = 12000 x 100/40 = Tk 30,000
```
**Example.** 25% to wife, 45% to son, the rest Tk 72,000 to daughter.
```
   Rest = 100 - 70 = 30%  ->  total = 72000 x 100/30 = Tk 2,40,000
```
(The 58% + 12% version is the same: 70% given, 30% = 72,000 → Tk 2,40,000.)

**Chain of "remainders" (multiply the remaining fractions).** Some eggs; 10% rotten; 80% of the rest given away; 36 left.
```
   Left fraction = 0.90 x 0.20 = 0.18
   0.18 x N = 36   ->   N = 200 eggs
```
**Tank example.** A tank is 40% full; adding 16 L makes it 4/5 (= 80%) full.
```
   80% - 40% = 40% of capacity = 16 L   ->   capacity = 40 L
```

### Price rise and consumption cut — the standard formula
If price rises by `r%` and total spending must stay the same, consumption must fall by:
```
   reduction % = ( r / (100 + r) ) x 100
```
**Example.** Price rises 25% → `25/125 x 100 = 20%` cut.
**Example.** Price rises 20% → `20/120 x 100 = 16 2/3 %` cut.

The reverse (price falls by `r%`, consumption can rise): `r/(100 - r) x 100`.

**"Same money, less quantity" → price rise.** Earlier the money bought 7 L of oil, now 5 L.
```
   Price ∝ 1/quantity.  Old price per L = M/7, new = M/5
   Rise = (M/5 - M/7)/(M/7) x 100 = (7 - 5)/5 x 100 = 40%
```
Shortcut: rise % = (old qty − new qty) / new qty × 100.

### Profit and loss
```
   Profit  = SP - CP            Loss = CP - SP
   Profit% = (Profit / CP) x 100        (ALWAYS on cost price)
   Loss%   = (Loss / CP) x 100
   SP = CP x (100 + profit%) / 100
   SP = CP x (100 - loss%) / 100
   CP = SP x 100 / (100 + profit%)
   CP = SP x 100 / (100 - loss%)
```
**Example.** A pen sold at Tk 55 gives 10% profit. `CP = 55 x 100/110 = Tk 50`.
**Example.** A t-shirt sold at Tk 810 with 8% gain → `CP = 810 x 100/108 = Tk 750`.
**Example.** A radio sold at Tk 1950 at 25% loss. `CP = 1950 x 100/75 = 2600`. For 30% profit, `SP = 2600 x 1.30 = Tk 3380`.
**Example (change the profit rate).** A lamp sells for $35 at 25% profit. New price for 15% profit?
```
   CP = 35 / 1.25 = $28
   New SP = 28 x 1.15 = $32.20
```
**Example (compare profit %).** A: 200 → 250 (25%); B: 150 → 180 (20%). Always divide profit by **each own CP** — the bigger profit in taka is not always the bigger profit %.

### The "buy x for a taka, sell y for a taka" shortcut
```
   Profit % = ( (buy rate) - (sell rate) ) / (sell rate) x 100
              using items per taka
```
**Example.** Buy 5 for Tk 4, sell 4 for Tk 5.
```
   CP of 1 = 4/5 = 0.8 ,  SP of 1 = 5/4 = 1.25
   Profit% = (1.25 - 0.8)/0.8 x 100 = 56.25%
```
**Example.** Buy 25 lemons for Tk 100, sell 20 for Tk 100.
```
   CP of 1 = 4, SP of 1 = 5  ->  profit = 25%
```
**Example.** Buy 12 bananas for Tk 100, sell 10 for Tk 120.
```
   CP of 1 = 100/12 = 25/3 ,  SP of 1 = 12
   Profit% = (12 - 25/3)/(25/3) x 100 = (11/3)/(25/3) x 100 = 44%
```
**Example ("how many per taka").** Selling 10 lemons per taka gives 30% loss. How many per taka for 40% profit?
```
   SP of 10 lemons = 1 = 70% of CP  ->  CP of 10 = 1/0.7
   Wanted SP of 10 = 1.4 x (1/0.7) = 2 taka  ->  per taka = 10/2 = 5 lemons
   Shortcut: new count = old count x (100 - loss)/(100 + profit) = 10 x 70/140 = 5
```

### Equal profit% and loss% at two prices
If the profit% at SP₁ equals the loss% at SP₂, then
```
   CP = (SP1 + SP2) / 2
```
**Example.** 1920 and 1280 → `CP = 1600`. For 25% profit, sell at `1600 x 1.25 = Tk 2000`.

### Marked price and discount
```
   SP = MP x (100 - discount%) / 100
   SP = CP x (100 + profit%)  / 100
```
**Example.** 20% profit after a 20% discount. Take CP = 100 → SP = 120. Then `MP x 0.8 = 120` → `MP = 150` → marked **50% above cost**.

### Successive percentage change
```
   Net change = a + b + (ab/100)          (a, b in %, use minus for a fall)
```
**Example.** +20% then −20% → `20 - 20 - 400/100 = -4%` — a net 4% **loss**, not zero.
**Example (chain of sellers).** Wholesaler cost = 100 → sells to retailer at 120 (20% profit). Customer pays 80% more than wholesaler's cost = 180. Retailer's profit = `(180 - 120)/120 x 100 = 50%`.

**Two items of equal price, different rises.** Eggs and apples both cost P. Eggs +10%, apples +2%. Extra = `0.10P + 0.02P = 0.12P` on a total of `2P` → **6%** more (simple average of 10 and 2, because the weights are equal).

### Exam / marks problems
A scored 30% and failed by 15 marks; B scored 40% and got 35 more than the pass mark.
```
   Pass mark = 0.30T + 15 = 0.40T - 35
   0.10T = 50  ->  T = 500 total marks
   Pass mark = 150 + 15 = 165  ->  pass % = 165/500 x 100 = 33%
```
**Season / target problem.** A team won 15, lost 9 (24 games) and these are 16 2/3% (= 1/6) of all games.
```
   Total games = 24 x 6 = 144
   75% wins needed = 108
   More wins needed = 108 - 15 = 93
```

| Quantity | Formula |
|---|---|
| **Profit** | **SP − CP** |
| **Profit %** | **(Profit / CP) × 100** — **always on the cost price** |
| **SP from profit%** | **SP = CP × (100 + P%)/100** |
| **CP from SP** | **CP = SP × 100/(100 + P%)** |
| **Discount** | on the **marked price**: **SP = MP × (100 − d%)/100** |

**The technique that makes these fast is to assume CP = 100**, because every figure then
reads directly as a percentage.

**The traps that are deliberately planted:**
- **Profit % is calculated on CP, discount % on MP** — mixing the bases is the commonest
  error.
- **Selling two articles at the same price, one at +x% and one at −x%, always gives a NET
  LOSS of x²/100 %**, never break-even.
- **Successive discounts do not add:** 20% then 10% is **not** 30% but
  **20 + 10 − (20×10)/100 = 28%**.
- A **false weight** gives **gain % = (error / (true value − error)) × 100**.

**Percentage change in general:** **increase then decrease by the same x%** leaves a **net
decrease of x²/100 %**. And if a quantity rises by x%, to bring it back the reduction
needed is **(100x)/(100 + x) %** — not x%.
Assuming CP = 100 turns almost every profit–loss word problem into simple arithmetic.

### Shortcuts & tricks
- Multiply by `1.x` instead of adding a percentage: +25% = ×1.25, −25% = ×0.75.
- "x% of y = y% of x" — e.g. 4% of 75 = 75% of 4 = 3.
- If a value goes up by x% and you want back the original, divide (do not subtract x%).
- In "per taka" questions, convert to price of ONE item first.

### Common mistakes
- Taking profit% on the **selling** price. It is always on the **cost** price unless stated otherwise.
- Adding a 20% rise and a 20% fall and getting 0.
- In "price up r%, cut consumption", dividing by 100 instead of by (100 + r).
- Finding CP by subtracting the profit% from SP (810 − 8% ≠ 750 exactly; correct is 810/1.08).
- Mixing "x% more than A" with "x% of A".

### Common exam traps & quick MCQ facts
- Price +25% → consumption −20%; price +20% → consumption −16 2/3%.
- +20% then −20% → net −4%.
- Equal profit%/loss% at SP₁, SP₂ → CP = average of the two.
- 20% discount + 20% profit → MP is 50% above CP.
- 4 for 5 / 5 for 4 → 56.25% profit.
- Percentage change is always on the **original** value.
- 1% of a number = number ÷ 100.
- A loss of 25% means SP = 75% of CP.
- Two equal-priced items rising a% and b% → total rises (a + b)/2 %.
- "16 2/3%" = 1/6; "33 1/3%" = 1/3; "12.5%" = 1/8.

### How to answer the previous questions
- **Eggs +10%, apples +2%, same price:** **6%** more (or 0.12P in money).
- **n students, r% ≤ 12 years → older:** `n(100 - r)/100`.
- **Spends 30+20+10%, Tk 12,000 left:** **Tk 30,000**.
- **37% of a number − 37 = 37:** **200**.
- **Eggs: 10% rotten, 80% of rest given, 36 left:** **200 eggs**.
- **৪ টাকায় ৫টি কিনে ৫ টাকায় ৪টি বিক্রি:** **56.25%** profit.
- **তেলের দাম ২৫% বৃদ্ধি → ব্যবহার কমাতে হবে:** **20%**.
- **Tank 40% → 4/5 after 16 L:** **40 L**.
- **১০০ টাকায় ১২টি কিনে ১২০ টাকায় ১০টি বিক্রি:** **44%** profit.
- **Radio Tk 1950 at 25% loss → for 30% profit:** **Tk 3380**.
- **10 lemons/taka at 30% loss → for 40% profit:** **5 lemons per taka**.
- **Lamp $35 at 25% → at 15%:** **$32.20**.
- **Products A, B, C — max profit %:** A = 25%, B = 20%, C (1000 → 110) is a heavy loss (if 1100 was meant, 10%). **A** is the answer.
- **Wholesaler 20%, customer pays 80% over wholesaler cost:** retailer profit **50%**.
- **T-shirt Tk 810 with 8% gain:** **Tk 750**.
- **20% profit after 20% discount → marked up:** **50%**.
- **Pen Tk 55 at 10% profit:** **Tk 50**.
- **3% of 0.07:** **0.0021**.
- **১০০ টাকায় ২৫টি কিনে ১০০ টাকায় ২০টি বিক্রি:** **25%** profit.
- **২৫% স্ত্রী, ৪৫% ছেলে, বাকি ৭২০০০:** **Tk 2,40,000**.
- **A 30% failed by 15, B 40% passed by 35:** pass mark 165 of 500 → **33%**.
- **Basketball 15 won, 9 lost = 16 2/3% of season:** **93 more wins**.
- **Profit% at 1920 = loss% at 1280, sell for 25% profit:** **Tk 2000**.
- **৭ লিটারের টাকায় এখন ৫ লিটার:** price up **40%**.
- **০.০২৫ এর শতকরা ১ অংশ:** **0.00025**.
- **চিনির দাম ২০% বৃদ্ধি:** cut **16 2/3%**.
- **স্ত্রীকে ৫৮%, ছেলেকে ১২%, বাকি ৭২০০০:** **Tk 2,40,000**.

*Source: own knowledge*

**Previous MCQ questions:**
- **One dozen eggs and ten pounds of apples are currently of the same price. If the price of a dozen eggs rises by 10% and that of apples rises by 2% how much more will it cost to buy a dozen of eggs and ten pounds of apples?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 108 (ET: N/A)]*
- **There are n students in a school. If r % among the students are 12 years or younger, which of the following expressions represents the number of students who are older than 12?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 109 (ET: N/A)]*
- **Mr. X uses 30% of his salary for one expense, 20% for another, and 10% for another. His remaining amount is 12,000 Taka. What is his total salary?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)]*
- **কোন সংখ্যার ৩৭% থেকে ৩৭ বিয়োগ করলে বিয়োগফল ৩৭ হয়?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*
- **A man bought some eggs of which 10% are rotten. He gives 80% of the remainder to his neighbors. Now he is left with 36 eggs. How many eggs he bought?** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)]*
- **৪ টাকায় ৫ টি করে কিনে ৫ টাকায় ৪ টি করে বিক্রি করলে শতকরা কত লাভ হবে?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*
- **যদি তেলের মূল্য ২৫% বৃদ্ধি পায় তবে তেলের ব্যবহার শতকরা কত কমালে তেল বাবদ খরচ বৃদ্ধি পাবে না?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*
- **A tank is 40% full. If 16 liters of water is added to the tank, it becomes 4/5 full. The capacity of the tank is:** *[Petrobangla; Assistant Engineer 16/12/2022 compact it 72 (ET: N/A)]*
- **১০০ টাকায় ১২টি কলা ক্রয় করে, ১২০ টাকায় ১০টি কলা বিক্রয় করলে শতকরা লাভ হবে?** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 74 (ET: N/A)]*
- **Alom sold a radio at the cost of 1950 taka at a loss of 25%. At what cost will he have to sell it to get a profit of 30%?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 133 (ET: N/A)]*
- **The loss is 30% when 10 lemons are sold per taka. How many lemons are to be sold per taka to make a profit of 40%?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 133 (ET: N/A)]*
- **A lamp is manufactured to sell for $35.00, which yields a profit of 25% of cost. If the profit is to be reduced to 15% of cost, what will be the new retail price of the lamp?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*
- **A manufacturer sells three products i.e. A, B and C Product A costs 200 and sells for 250. Product B costs 150 and sells for 180, product C costs 1000 and sells for 110. On which product, he has maximum percentage of profit?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*
- **A wholesaler sells goods to a retailer at a profit of 20%. The retailer sells to the customer, who pays 80% more than the cost of the wholesaler. What is the retailer's profit?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 109 (ET: N/A)]*
- **Ahmed sold a t-shirt for TK. 810, and gain 8%. How much did he purchase it for?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 123 (ET: N/A)]*
- **A restaurant makes 20% profit after selling a set menu at a discount of 20%. What is the percentage increase of marked price?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 123 (ET: N/A)]*
- **If a pen is sold at taka 55 it makes a profit of 10%. What is its purchase cost?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*
- **What is 3% of 0.07?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*

**Previous Written questions:**
- **১০০ টাকার ২৫টি করে লেবু ক্রয় করে ১০০ টাকায় ২০টি করে লেবু বিক্রি করলে শতকরা কত লাভ হবে?** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 597 (ET: N/A)]*
- **জনাব রহিম তার সম্পদের ২৫% স্ত্রীকে, ৪৫% ছেলেকে এবং অবশিষ্ট ৭২০০০ টাকা মেয়েকে দিলেন। তার সম্পদের মোট মূল কত?** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 597 (ET: N/A)]*
- **A scored 30% marks and failed by 15 marks. B scored 40% marks and obtained 35 marks more than those required to pass. The pass percentage is?** *[BARC Programmer 04.08.2023 compact it 598 (ET: N/A)]*
- **A basketball team has won 15 games and lost 9. If these games represent 16\frac{2}{3}\% of the games to be played, then how many more games must the team win to average 75% for the season?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 439 (ET: BIBM)]*
- **The percentage profit earned by selling an artical for Tk. 1920 is equal to the percentage loss incurred by selling the same artical for Tk. 1280. At what price should the artical be sold to make 25\% profit?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 447 (ET: BIBM)]*
- **আগে যে টাকায় ৭ লিটার সয়াবিন তেল পাওয়া যেত, এখন সে টাকায় ৫ লিটার সয়াবিন তেল পাওয়া যায়। সয়াবিন তেলের দাম শতকরা কত ভাগ বৃদ্ধি পেল?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*
- **০.০২৫ এর শতকরা ১ অংশ কত?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*
- **৩. চিনির মূল্য ২০% বৃদ্ধির পাওয়ার পর চিনির ব্যবহার শতকরা কত কমালে মোট খরচের কোনো পরিবর্তন হবে না।** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 943 (ET: N/A)]*
- **মিঃ কবির সাহেব তার স্ত্রীকে ৫৮%, ছেলেকে ১২% সম্পত্তি দান করেন। দান করার পর তার কাছে অবশিষ্ট সম্পত্তির পরিমাণ ৭২,০০০ টাকা। তার মোট সম্পত্তির পরিমান কত?** *[BREB Junior Assistant Manager (ICT) 2021 compact it 949 (ET: N/A)]*

## Set Theory & Venn Diagrams (9, 7)

### What this topic is about
- A **set (সেট)** is a group of clearly defined, different objects. "Vowels of English" is a set; "good students" is not (not well-defined).
- Objects inside a set are called **elements** or **members**. `3 ∈ A` means 3 belongs to A.
- A **Venn diagram** draws each set as a circle inside a rectangle (the universal set). Overlaps show common elements.
- Real-life analogy: two WhatsApp groups. Some people are in both groups (intersection). Counting everyone without counting the common people twice is exactly the union formula.

### Ways to write a set
| Form | Example |
|---|---|
| Roster / tabular | `A = {2, 4, 6, 8}` |
| Set-builder | `A = {x : x is even, 0 < x < 10}` |

### Basic terms
- **Set** — a well-defined collection of distinct objects. `A = {1, 2, 3}`.
- **Empty (null) set** `∅` or `{}` — has no element. `n(∅) = 0`. Note `{0}` is NOT empty (it has one element, 0).
- **Singleton set** — exactly one element, e.g. `{5}`.
- **Finite / infinite set** — countable end vs. no end (`{1, 2, 3, ...}` is infinite).
- **Equal sets** — same elements (`{1,2} = {2,1}`); **equivalent sets** — same number of elements.
- **Subset** `A ⊆ B` — every element of A is in B.
- **Proper subset** `A ⊂ B` — A is a subset of B but A ≠ B.
- **Power set** `P(A)` — the set of **all** subsets of A, including `∅` and A itself. If `n(A) = n`, then `n(P(A)) = 2^n`, and the number of **proper** subsets is `2^n − 1`.
- **Disjoint sets** — two sets whose **intersection** is the empty set.
- **Universal set** `U` — everything under discussion. **Complement** `A'` = `U − A`.
- The empty set is a subset of every set; every set is a subset of itself.

**Example.** `A = {1,2,3}` → `P(A)` has `2^3 = 8` members: `{}, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}`. Proper subsets = 7.

### Operations
```
   A U B  (union)         : in A or B or both
   A n B  (intersection)  : in both
   A - B  (difference)    : in A but not in B
   A' = U - A             : not in A
   A Δ B (symmetric diff) : (A - B) U (B - A)   -> in exactly one of them
   A x B (Cartesian)      : all ordered pairs (a, b);  n(A x B) = n(A) · n(B)
```
**Example.** `A = {1,2,3}`, `B = {1,2,5}` → `A − B = {3}`, `B − A = {5}`, `A ∪ B = {1,2,3,5}`, `A ∩ B = {1,2}`.

```
        +-----------------------------------+  U
        |   +-----------+                   |
        |   |   A       |                   |
        |   |      +----+------+            |
        |   | only |  both     |  only      |
        |   |  A   | A and B   |   B        |
        |   +------+----+------+            |
        |          |     B     |            |
        |          +-----------+            |
        |                     neither       |
        +-----------------------------------+

   only A = n(A) - n(A∩B)        only B = n(B) - n(A∩B)
   n(A∪B) = n(A) + n(B) - n(A∩B)
   neither = n(U) - n(A∪B)
```

**The subtraction in the union formula exists because the overlap would otherwise be
counted twice** — that is the whole idea of inclusion-exclusion.

**For three sets:**
> **n(A∪B∪C) = n(A) + n(B) + n(C) − n(A∩B) − n(B∩C) − n(C∩A) + n(A∩B∩C)**

**Other results that get asked:** a set with **n elements has 2ⁿ subsets** and
**2ⁿ − 1 proper subsets**; **De Morgan: (A∪B)′ = A′∩B′** and **(A∩B)′ = A′∪B′**;
two sets are **disjoint** when **n(A∩B) = 0**, in which case n(A∪B) = n(A) + n(B).
A two-set Venn diagram has exactly these four regions; every two-set question asks for one of them.

### The counting formulas — the heart of exam questions
```
   Two sets:
     n(A U B) = n(A) + n(B) - n(A n B)
     Neither  = Total - n(A U B)
     Only A   = n(A) - n(A n B)
     Exactly one = n(A) + n(B) - 2 n(A n B)

   Three sets:
     n(AUBUC) = n(A)+n(B)+n(C) - n(AnB) - n(BnC) - n(CnA) + n(AnBnC)
```
Symbols: `n(X)` = number of elements in X.

**Example.** `n(A) = 20`, `n(B) = 30`, `n(A∪B) = 40`. Then
```
   n(A n B) = 20 + 30 - 40 = 10
```
**Example.** Of 100 students, 90 passed Bangla, 85 Maths, 80 both. Passed at least one = `90 + 85 − 80 = 95`, so **5 failed both**.

**Example.** 52% failed Bangla, 42% failed English, 17% failed both.
```
   Failed at least one = 52 + 42 - 17 = 77%
   Passed both = 100 - 77 = 23%
```
**Example.** 72% and 40%, both 30% → union = 82% → neither = **18%**.

**Example.** In a class of 24, half take higher maths (12), one third take physics (8), one quarter take both (6).
```
   At least one = 12 + 8 - 6 = 14   ->   neither = 24 - 14 = 10
```
**Example ("neither" given, find "both").** 15 people; 7 Spanish, 8 French, 3 neither.
```
   Speak at least one = 15 - 3 = 12
   Both = 7 + 8 - 12 = 3   ->   fraction = 3/15 = 1/5
```
Same idea: 10 families, 6 dogs, 4 cats, 2 neither → `6 + 4 - 8 = 2` have both.

**Example (everybody in at least one group).** 36 people, 20 play chess, 28 play poker → both = `20 + 28 - 36 = 12`.

**Three-set example.** In 100 students: 50 like A, 40 B, 30 C; 15 A&B, 10 B&C, 12 C&A, 5 all three.
```
   n(AUBUC) = 50 + 40 + 30 - 15 - 10 - 12 + 5 = 88   ->  neither = 12
```

### Building sets from the three pieces
`A − B`, `B − A` and `A ∩ B` together describe everything.
```
   A = (A - B) U (A n B)
   B = (B - A) U (A n B)
   A U B = (A - B) U (A n B) U (B - A)
```
**Example.** `A−B = {1,5,7,8}`, `B−A = {2,10}`, `A∩B = {3,6,9}`.
```
   A = {1,3,5,6,7,8,9}      B = {2,3,6,9,10}
```
**Example (union given).** `X ∪ Y = {1,2,3,5,6,8,9,10}`, `X ∩ Y = {1,5}`, `Y − X = {2,6,9,10}`.
```
   Y     = (Y - X) U (X n Y) = {1,2,5,6,9,10}
   X - Y = (X U Y) - Y       = {3,8}
   X     = (X - Y) U (X n Y) = {1,3,5,8}
```

### Maximum and minimum of a union
```
   n(A U B) is MAXIMUM when the sets are disjoint   -> n(A) + n(B)
   n(A U B) is MINIMUM when the smaller sits inside -> max(n(A), n(B))
   n(A n B) is MAXIMUM -> min(n(A), n(B));  MINIMUM -> 0 (or n(A)+n(B)-Total)
```
**Example.** `n(A) = 4`, `n(B) = 8` → minimum 8, maximum 12.

### Counting with divisibility (inclusion–exclusion)
**Example.** How many numbers from 1 to 100 are divisible by **neither** 3 nor 4?
```
   by 3      : floor(100/3)  = 33
   by 4      : floor(100/4)  = 25
   by 12     : floor(100/12) =  8      (12 = LCM of 3 and 4)
   by 3 or 4 : 33 + 25 - 8   = 50
   neither   : 100 - 50      = 50
```
Use the **LCM** for "divisible by both" (for 4 and 6 use 12, not 24).

### Set laws
```
   Commutative : A U B = B U A
   Associative : (A U B) U C = A U (B U C)
   Distributive: A U (B n C) = (A U B) n (A U C)
                 A n (B U C) = (A n B) U (A n C)
   De Morgan   : (A U B)' = A' n B'     (A n B)' = A' U B'
   Identity    : A U ∅ = A,  A n U = A
   Complement  : A U A' = U,  A n A' = ∅,  (A')' = A
   Idempotent  : A U A = A,  A n A = A
```
A **membership table** proves these: make a column for each region, write 1 if the element belongs, and check both sides give the same column.

### Membership table — fully worked
Question (BPSC): prove with a membership table that `A ∪ (B ∩ C)` and `(C̄ ∪ B̄) ∩ Ā` are related. By De Morgan, the right side equals `(A ∪ (B ∩ C))'`, i.e. the **complement** of the left side. (The printed question likely lost a bar over the left side (verify): the true identity is `complement of [A ∪ (B ∩ C)] = (C̄ ∪ B̄) ∩ Ā`.)

| A | B | C | B∩C | A∪(B∩C) | Ā | B̄∪C̄ | (C̄∪B̄)∩Ā |
|---|---|---|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 1 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 1 | 1 | 1 | 0 | 0 |
| 0 | 1 | 0 | 0 | 0 | 1 | 1 | 1 |
| 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

The last column is exactly the opposite (1 ↔ 0) of the `A∪(B∩C)` column in every row, so `(C̄ ∪ B̄) ∩ Ā = (A ∪ (B ∩ C))'`. Hence proved.

Steps to make any membership table:
1. List all `2^k` rows of 0/1 for k sets (3 sets → 8 rows).
2. Add one column per sub-expression, inner brackets first.
3. Union = 1 if either is 1; intersection = 1 only if both are 1; complement flips.
4. Compare the two final columns.

| Step | What to do |
|---|---|
| 1 | **Write down n(A), n(B) and n(A∩B)** from the wording |
| 2 | Apply **n(A∪B) = n(A) + n(B) − n(A∩B)** |
| 3 | **Neither = n(U) − n(A∪B)** |
| 4 | For “**only A**” use **n(A) − n(A∩B)**, not n(A) |

**Reading the wording correctly is where marks are won or lost:**

| The question says | It means |
|---|---|
| “both A and B” | **n(A∩B)** |
| “A or B”, “at least one” | **n(A∪B)** |
| “**only** A”, “A but not B” | **n(A) − n(A∩B)** |
| “neither” | **n(U) − n(A∪B)** |
| “exactly one” | **n(A) + n(B) − 2·n(A∩B)** |

**Worked example:** in a class of **100**, **60** play cricket, **45** football and **25**
both. Then **n(A∪B) = 60 + 45 − 25 = 80**, so **neither = 100 − 80 = 20**,
**only cricket = 60 − 25 = 35**, **only football = 45 − 25 = 20**, and
**exactly one = 35 + 20 = 55**.

**A quick check:** only-A + both + only-B + neither must equal n(U) — here
35 + 25 + 20 + 20 = 100. ✓
Nearly every set question in these papers is this one chain, in some order.

### Common mistakes
- Forgetting to subtract the intersection, so the overlap is counted twice.
- Reading "both" as "only one of them".
- Confusing "neither" (outside the union) with "only A" (`n(A) − n(A∩B)`).
- Writing `{∅}` as empty — it has one element (∅ itself).
- Using the product instead of the LCM for "divisible by both".
- Forgetting the "+ n(A∩B∩C)" term in the three-set formula.

### Common exam traps & quick MCQ facts
- Disjoint sets → **intersection** is empty.
- `n(P(A)) = 2^n`; proper subsets = `2^n − 1`; non-empty proper subsets = `2^n − 2`.
- `∅` is a subset of every set.
- `A − B ≠ B − A` (difference is not commutative).
- `n(A ∪ B)` min = larger set's size, max = sum of sizes.
- De Morgan: complement of union = intersection of complements.
- Percentages work exactly like counts (take total = 100).
- `n(A × B) = n(A) × n(B)`.
- Symmetric difference `A Δ B` = union minus intersection.
- Numbers 1-100 divisible by neither 3 nor 4 = 50.

### How to answer the previous questions
- **24 students, 1/2 higher math, 1/3 physics, 1/4 both → neither:** `24 - (12 + 8 - 6)` = **10**.
- **৫২% বাংলায়, ৪২% ইংরেজিতে ফেল, ১৭% উভয়ে → উভয়ে পাস:** **23%**.
- **Disjoint if their ___ is empty:** **intersection**.
- **100 students, 90 Bangla, 85 Maths, 80 both:** **5 failed both** (80 passed both).
- **15 people, 7 Spanish, 8 French, 3 neither → both fraction:** **1/5**.
- **36 people, 20 chess, 28 poker → both:** **12**.
- **A = {1,2,3}, B = {1,2,5}, A − B:** **{3}**.
- **n(A) = 4, n(B) = 8 → min, max of A∪B:** **8 and 12**.
- **n(A) = 20, n(B) = 30, n(A∪B) = 40 → n(A∩B):** **10**.
- **72%, 40%, both 30%:** neither **18%**.
- **X∪Y, X∩Y, Y−X given:** **X = {1,3,5,8}, Y = {1,2,5,6,9,10}**.
- **১ থেকে ১০০ — ৩ ও ৪ দ্বারা বিভাজ্য নয়:** **50**.
- **Set, power set, proper set + membership table:** give the three definitions (above), then draw the 8-row table and show the two columns are complements (De Morgan).
- **A−B, B−A, A∩B given → A, B:** **A = {1,3,5,6,7,8,9}, B = {2,3,6,9,10}**.
- **10 families, 6 dogs, 4 cats, 2 neither → both:** **2**.

*Source: own knowledge*

**Previous MCQ questions:**
- **In a class of 24 students, one half of the student take higher math & one third take physics and one fourth take both. How many take neither?** *[Petrobangla; Assistant Engineer 16/12/2022 compact it 72 (ET: N/A)]*
- **একটি পরীক্ষায় ৫২% শিক্ষার্থী বাংলায় এবং ৪২% শিক্ষার্থী ইংরেজীতে অকৃতকার্য হয়। উভয় বিষয়ে অকৃতকার্য শিক্ষার্থী ১৭% হলে উভয় বিষয়ে কৃতকার্য শিক্ষার্থী?** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 74 (ET: N/A)]*
- **Two sets are called disjoint if their ______ is an empty set.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*
- **Of 100 students 90 passed in Bangla, 85 in Mathematics and 80 in both subjects. How many students fasted in both subjects?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 133 (ET: N/A)]*
- **In a Group of 15, 7 can speak Spanish, 8 can speak French and 3 can speak neither. What fraction of the group can speak both French and Spanish?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*
- **In a room of 36 people, 20 players play chess while 28 players play poker. How many players pay both?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*
- **If A= {1,2,3} and B= {1,2,5} then A-B=?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*
- **If A has 4 elements and B has 8 elements, then the minimum and maximum number of elements is A \cup B respectively?** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)]*
- **Two sets are called disjoint if the ________ is an empty set.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*

**Previous Written questions:**
- **Given, n(A) = 20, n(B) = 30 and n(A \cup B) = 40 what is n(A \cap B)?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*
- **Math: Set related (72%, 40% and both 30%)** *[Combined Bank Assistant Programmer 09.02.2024 compact it 299 (ET: BIBM)]*
- **Find the sets X and Y if X \cup Y = \{1, 2, 3, 5, 6, 8, 9, 10\}, X \cap Y = \{1, 5\} and Y - X = \{2, 6, 9, 10\}.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 419 (ET: BIBM)]*
- **১ থেকে ১০০ পর্যন্ত কয়টি সংখ্যা রয়েছে যা ৩ ও ৪ দ্বারা বিভাজ্য নয়?** *[BTCL - JAM ( Technical) 05.04.2024 compact it 382 (ET: BUET)]*
- **(ক) Set, Power set এবং Proper set কী? Membership table এর মাধ্যমে প্রমাণ করুন যে, A \cup (B \cap C) = (\bar{C} \cup \bar{B}) \cap \bar{A}. এখানে A, B, C এগুলো Sets.** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 779 (ET: N/A)]*
- **(খ) যদি A-B = \{1, 5, 7, 8\}, B-A = \{2, 10\} এবং A \cap B = \{3, 6, 9\} হয়, তবে A, B Set এর মান কত?** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 779 (ET: N/A)]*
- **(a) Out of ten families, six families have dogs, four have cats and two have neither cats nor dogs. Find the number of families that have both cats and dogs?** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 806 (ET: N/A)]*

## Average & Age Problems (9, 5)

### What this topic is about
- **Average (গড়)** = one single number that represents a group. It is the "fair share" value: if everybody had the same amount, how much would each get?
- Technical name: **arithmetic mean**.
- **Age problems** are word problems about present, past and future ages. They are really linear equations in disguise.
- Real-life analogy: 4 friends spend Tk 100, 200, 300 and 400 on a trip. Total 1000; fair share = 1000/4 = Tk 250 each. That fair share is the average.

### Average basics
```
   Average = (sum of all values) / (number of values)
   Sum     = Average x Count
```
That second line is the one that solves most problems — convert every average into a **total** first.

**Example.** Average of 1 to 49.
For consecutive numbers the average is the **middle** value: `(1 + 49)/2 = 25`.

**Example.** Average of the numbers 1 to 30 → `(1+30)/2 = 15.5`.

**Useful ready-made averages**
| Set | Average |
|---|---|
| First n natural numbers (1..n) | `(n + 1)/2` |
| First n even numbers (2, 4, ..., 2n) | `n + 1` |
| First n odd numbers (1, 3, ..., 2n−1) | `n` |
| Squares of first n natural numbers | `(n + 1)(2n + 1)/6` |
| Cubes of first n natural numbers | `n(n + 1)^2 / 4` |

### Evenly spaced numbers
For any arithmetic sequence (consecutive numbers, consecutive even numbers, etc.):
```
   Average = (first + last) / 2 = the middle term
```
**Example.** Seven consecutive even numbers with average 62 → the middle (4th) is 62, so the numbers are 56, 58, 60, **62**, 64, 66, 68.
The first is 56 and the sixth is 66.
```
   One fourth of twice their total = (1/4) x 2 x (56 + 66) = (1/2)(122) = 61
```

### Weighted average (groups of different sizes)
```
   Combined average = (n1·a1 + n2·a2 + ...) / (n1 + n2 + ...)
```
Symbols: `n1, n2` = sizes of the groups; `a1, a2` = their averages.

**Example.** 30 boys average 60 marks, 20 girls average 70. Class average = `(30·60 + 20·70)/50 = (1800 + 1400)/50 = 64` (not 65!).

### Change in average
```
   New average = (old sum + new value) / (old count + 1)
```
**Example.** A batsman averages 44.5 in 10 innings. What must he score in the 11th to average 50?
```
   Old sum  = 10 x 44.5 = 445
   New sum  = 11 x 50   = 550
   Required = 550 - 445 = 105 runs
```
**Shortcut:** he must make up the shortfall for the old innings plus the new target:
`(50 − 44.5) × 10 + 50 = 55 + 50 = 105`.

**Replacement shortcut.** When one member of a group of n is replaced and the average rises by d:
`new member = old member + n × d`.
Example: 8 men, one aged 40 is replaced, average rises by 2 → new man = `40 + 16 = 56`.

### Overlapping averages
**Example.** Average temperature of the first 4 days of a week is 40.2°C, of the last 4 days is 41.3°C, of the whole week is 40.6°C. Find the 4th day.
```
   First 4 + Last 4 counts the 4th day TWICE.
   4(40.2) + 4(41.3) - 7(40.6) = 160.8 + 165.2 - 284.2 = 41.8 C
```

### Hidden-subject average (sum trick)
**Example.** Physics + Chemistry + Maths = Chemistry + 120. Average of Physics and Maths?
```
   P + C + M = C + 120   ->   P + M = 120   ->   average = 120/2 = 60
```

### Two-number average
If the average of two numbers is `m` and one of them is `x`, the other is `2m − x`.
**Example.** Average is `xy`, one number is `x` → other = `2xy − x`.

### Average speed (special case)
```
   Same distance at speeds a and b:  average speed = 2ab / (a + b)   (harmonic mean)
   Same time at speeds a and b:      average speed = (a + b) / 2
```
Example: 60 km/h going, 40 km/h returning → `2·60·40/100 = 48 km/h`, not 50.

### Age problems — the two rules
```
   1. Everyone ages at the same rate: add t to every age for "t years later",
      subtract t for "t years ago".
   2. Turn each sentence into one equation.
```
Useful facts:
- The **difference** between two people's ages never changes.
- A group of k people: after t years the **total** age rises by `k·t`, the **average** rises by `t`.

**Example.** Father 36, son 16. How many years ago was father 3× the son?
```
   36 - t = 3(16 - t)
   36 - t = 48 - 3t
   2t = 12  ->  t = 6 years ago
```
Check: 6 years ago father 30, son 10 → 30 = 3 × 10 ✓.

**Example.** Father's present age is 3× the son's; 5 years ago it was 4×.
```
   f = 3s  and  f - 5 = 4(s - 5)
   3s - 5 = 4s - 20  ->  s = 15, f = 45
```
**Example.** 5 years ago father : son = 5 : 1; 2 years later father will be 3× son.
```
   Let ages 5 years ago be 5x and x.
   Now: 5x+5 and x+5. In 2 more years: 5x+7 and x+7.
   5x + 7 = 3(x + 7)  ->  2x = 14  ->  x = 7
   Present ages 40 and 12  ->  ratio 10 : 3
```
**Example (family average with time shift).** 3 years ago the average age of husband, wife and child was 27. 5 years ago the average of wife and child was 20. Husband's present age?
```
   3 years ago total = 3 x 27 = 81   ->  now total = 81 + 3·3 = 90
   5 years ago (wife + child) = 2 x 20 = 40  ->  now = 40 + 2·5 = 50
   Husband = 90 - 50 = 40 years
```

### Average of a group when one member changes
**Example.** The average age of father + 3 sons is 2.5 years more than that of mother + 3 sons. The father is 50.
```
   The 3 sons cancel out. The difference of the two totals = 4 x 2.5 = 10
   So father - mother = 10  ->  mother = 40 years
```
This "the common members cancel" idea is the fastest route in every mixed-group question.

### Ordering / inequality age questions
"M is older than N but younger than O" → `n < m < o`, i.e. **o > m > n**. Translate each phrase into `<` or `>` and chain them. Any option that breaks the chain is false.

| Step | Why |
|---|---|
| 1 | **Turn every average into a total: sum = average × count** |
| 2 | **Add or remove the members** the question describes |
| 3 | **Divide by the new count** to get the new average |

**Averages cannot be added or averaged directly — totals can.** That single idea solves
almost every question in this topic.

**The standard results:**
- If a new member changes the average of **n** members by **d**, the new member’s value is
  **old average + (n + 1)d**.
- If replacing one member changes the average by **d**, the difference between the two
  members is **n × d**.
- Average of the first **n** natural numbers = **(n + 1)/2**.
- Average speed for equal **distances** is the **harmonic mean**: **2ab/(a + b)** —
  **not** (a + b)/2, which applies only to equal **times**.

**Age problems** follow one rule: **every person ages by the same amount**, so if the
difference between two ages is **d** now, it was **d** ten years ago and will be **d** in
ten years — **the difference never changes**, only the ratio does. Let the present age be
**x**, write the past as **x − t** and the future as **x + t**, and form the equation from
the ratio given.
Averages are handled through totals; ages are handled by shifting everyone equally.

### Common mistakes
- Averaging two averages directly when the group sizes differ. Use totals, or weight them.
- Forgetting that "t years ago" changes **both** ages, not just one.
- Averaging speeds by adding and halving — that only works if the **times** are equal, not the distances.
- In family-total problems, adding t only once instead of `t × number of people`.
- In overlapping averages, forgetting the middle day is counted twice.

### Common exam traps & quick MCQ facts
- Average of 1..n = `(n + 1)/2`; 1..49 → 25.
- Average of consecutive numbers = middle term.
- If every value increases by k, the average increases by k.
- If every value is multiplied by k, the average is multiplied by k.
- Age difference stays constant forever.
- After t years, the average age of a group rises by exactly t.
- Required score = new avg × new count − old total.
- Average of a and b is m → other number = `2m − a`.
- Equal distances → harmonic mean `2ab/(a+b)`.
- Ratio of ages changes with time; difference does not.

### How to answer the previous questions
- **P + C + M = C + 120 → average of P and M:** **60**.
- **Father 36, son 16 → when 3×:** **6 years ago**.
- **পিতা ও ৩ পুত্রের গড় ২.৫ বেশি, পিতা ৫০:** sons cancel, difference 10 → মাতা **40 বছর**.
- **First 4 days 40.2, last 4 days 41.3, week 40.6:** 4th day **41.8°C**.
- **M older than N, younger than O:** **o > m > n**.
- **"If age is P times ... after 6 years ... 17" (garbled wording):** set present ages as unknowns, write one equation per sentence (e.g. `x = P·y`, `x + 6 = 17`), and solve for y in terms of P (e.g. `y = 11/P`) (verify the exact wording).
- **5 years ago 5:1, 2 years later 3×:** present **40 and 12 → 10 : 3**.
- **স্বামী-স্ত্রী-সন্তান গড় ২৭ (৩ বছর আগে), স্ত্রী-সন্তান গড় ২০ (৫ বছর আগে):** স্বামী **40 বছর**.
- **পিতা = ৩ × পুত্র, ৫ বছর আগে ৪ গুণ:** **45 and 15**.
- **Average of 1 to 49:** **25**.
- **Seven consecutive even numbers, average 62:** **61**.
- **10 innings avg 44.5 → 11th innings for avg 50:** **105 runs**.
- **Average of two numbers is xy, one is x:** **2xy − x**.

*Source: own knowledge*

**Previous MCQ questions:**
- **The total number obtained by a student in Physics, Chemistry and Mathematics together is 120 more than the marks obtained by him in Chemistry. What is the average mark obtained by him in Physics and Mathematics together?** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)]*
- **The father's age is 36 and the son's age is 16. How many years ago was the father's age three times the son's age?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)]*
- **মাতা ও তিন পুত্রের বয়সের গড় অপেক্ষা পিতা ও তিন পুত্রের বয়সের গড় ২.৫ বছর বেশি। পিতার বয়স ৫০ বছর হলে মাতার বয়স কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*
- **The average temperature for the first 4-days of a week is 40.2° C and that of the last 4-days is 41.3° C. If the average temperature for the whole week is 40.6° C, then temperature on the fourth day is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)]*
- **M is older than N but younger than O. If m, n and o are the ages of M, N and O respectively, then which of the following is true?** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)]*
- **If age is P times then y after 6 years x age is 17 then find the age of y with respect to p.** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 73 (ET: N/A)]*
- **5 years ago the ration of father's age to son's age was 5:1 and 2 years later father's age will be 3 times his son's age. What is the ration of their present age?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*
- **তিন বছর আগে স্বামী, স্ত্রী ও তাদের সন্তানের গড় বয়স ছিল ২৭ বছর এবং পাঁচ বছর আগে স্ত্রী ও সন্তানের গড় বয়স ছিল ২০ বছর। স্বামীর বর্তমান বয়স কত?** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 48]]*
- **M is older than N but younger than O. If m, n and o are the ages of M, N and O respectively, then which of the following is true? [ M বয়সে N থেকে বড়, O থেকে ছোট। M, N, O-এর বয়স m, n, o। কোনটি সঠিক? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 497]]*

**Previous Written questions:**
- **পিতার বর্তমান বয়স পুত্রের বয়সের ৩ গুণ। ৫ বছর আগে পিতার বয়স পুত্রের বয়সের ৪ গুণ ছিল। পিতা ও পুত্রের বর্তমান বয়স কত?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*
- **What is the Average of 1 to 49 numbers?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*
- **If the average of seven consecutive even numbers is 62, then the one-fourth of twice of total of first and sixth number is?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **৩. একজনন ক্রিকেটারের 10 ইনিংসে রানের গড় 44.5. 11 তম ইনিংসে কত রান করে আউট হলে, সব ইনিংস মিলিয়ে তার রানের গড় 50 হবে?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 946 (ET: N/A)]*
- **৫. দুইটি সংখ্যার গড় xy. একটি সংখ্যা x হলে অপর সংখ্যাটি কি?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 946 (ET: N/A)]*

## Number Theory — Primes, GCD, LCM & Divisibility (7, 4)

### What this topic is about
- **Number theory** studies whole numbers (integers): which numbers divide which, primes, common factors and common multiples.
- **Factor (গুণনীয়ক / উৎপাদক)** of n = a number that divides n with no remainder. Factors of 12: 1, 2, 3, 4, 6, 12.
- **Multiple (গুণিতক)** of n = n × (any whole number). Multiples of 4: 4, 8, 12, 16, ...
- **GCD / HCF (গ.সা.গু)** = the **greatest** common factor. **LCM (ল.সা.গু)** = the **least** common multiple.
- Real-life analogy: GCD = the biggest tile size that fits two room lengths exactly; LCM = the first time two buses with different schedules leave the station together again.

### Kinds of numbers (quick glossary)
| Term | Meaning | Example |
|---|---|---|
| Natural numbers | 1, 2, 3, ... | 7 |
| Whole numbers | 0, 1, 2, ... | 0 |
| Integers | ..., −2, −1, 0, 1, 2, ... | −5 |
| Prime (মৌলিক) | exactly 2 factors | 2, 3, 5, 7 |
| Composite (যৌগিক) | more than 2 factors | 4, 6, 9 |
| Co-prime | GCD = 1 | 8 and 15 |
| Twin primes | primes differing by 2 | (11, 13) |
| Perfect number | sum of proper factors = itself | 6, 28 |

### Prime numbers
- A **prime** has exactly two factors: 1 and itself.
- **1 is not prime** (only one factor) and **not composite** either.
- **2 is the only even prime**. Every other even number is divisible by 2.
```
   Primes 1 to 30 : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29   -> 10 primes
   Primes 1 to 10 : 2, 3, 5, 7                           ->  4 primes
   Primes 1 to 50 : 15 primes      Primes 1 to 100 : 25 primes
   Primes 31-100  : 31 37 41 43 47 53 59 61 67 71 73 79 83 89 97
```
**Example.** Primes between 60 and 80: 61, 67, 71, 73, 79. Largest − smallest = `79 − 61 = 18`.

**To test if n is prime:** try dividing by every prime up to `sqrt(n)`. For 97, `sqrt(97) ≈ 9.8`, so test 2, 3, 5, 7 only — none divides, so 97 is prime.
**"Which is not prime?" trap numbers:** 51 (= 3 × 17), 57 (= 3 × 19), 87 (= 3 × 29), 91 (= 7 × 13), 119 (= 7 × 17), 1. They *look* prime but are not.

### Prime factorisation and number of factors
```
   n = p^a × q^b × r^c     (p, q, r are primes; a, b, c their powers)
   Number of factors      = (a + 1)(b + 1)(c + 1)
   Sum of factors         = [(p^(a+1) - 1)/(p - 1)] × [(q^(b+1) - 1)/(q - 1)] × ...
```
**Example.** `72 = 2^3 × 3^2` → number of factors = `(3+1)(2+1) = 12`.

### Divisibility rules
| Divisor | Rule |
|---|---|
| 2 | Last digit even |
| 3 | Digit sum divisible by 3 |
| 4 | Last two digits divisible by 4 |
| 5 | Last digit 0 or 5 |
| 6 | Divisible by 2 **and** 3 |
| 8 | Last three digits divisible by 8 |
| 9 | Digit sum divisible by 9 |
| 10 | Last digit 0 |
| 11 | (Sum of odd-place digits) − (sum of even-place digits) divisible by 11 |
| 12 | Divisible by 3 **and** 4 |

**Example.** Is 918,082 divisible by 11? Odd places (from right) 2+0+1+... — take digits 9 1 8 0 8 2: (2 + 0 + 1) − (8 + 8 + 9) = 3 − 25 = −22 → divisible by 11 ✓.

### GCD (গ.সা.গু) and LCM (ল.সা.গু)
How to find them by prime factorisation:
1. Factorise each number into primes.
2. **GCD** = product of common primes with the **smallest** power.
3. **LCM** = product of all primes with the **largest** power.

```
   96  = 2^5 × 3
   36  = 2^2 × 3^2
   GCD = 2^2 × 3   = 12
   LCM = 2^5 × 3^2 = 288
```
```
   GCD x LCM = product of the two numbers        (for TWO numbers only)
```
**Example.** GCD = 11, LCM = 7700, one number = 275. Other = `11 × 7700 / 275 = 308`.
**Example.** GCD = 12, LCM = 288, one number = 96. Other = `12 × 288 / 96 = 36`.
**Example.** GCD = 12 and LCM = 15 → product = `12 × 15 = 180`.

> Note: the GCD must divide the LCM. "GCD 12, LCM 15" is not actually possible for real numbers, but the exam wants the product formula applied. Answer with the formula and, if asked to comment, say the pair is inconsistent.

**Euclid's algorithm for GCD:**
```
   gcd(a, b) = gcd(b, a mod b), stopping when the remainder is 0
   gcd(48, 18) -> gcd(18, 12) -> gcd(12, 6) -> gcd(6, 0) = 6
```
**Fractions:** `HCF of fractions = HCF of numerators / LCM of denominators`; `LCM of fractions = LCM of numerators / HCF of denominators`.

### Remainder problems
**Example.** Smallest number that leaves remainder 1 when divided by 3, 5 and 6.
```
   LCM(3, 5, 6) = 30   ->   answer = 30 + 1 = 31
```
General rule: if the remainder is the **same** `r` every time, the answer is `LCM + r`. (The trivial value 1 also leaves remainder 1, but exams expect the smallest number greater than the divisors, i.e. 31.)

**Different remainders, same gap:** divided by 4, 5, 6 leaves 3, 4, 5 (each is divisor − 1) → answer = `LCM − 1 = 60 − 1 = 59`.

**Greatest number dividing a, b, c leaving the same remainder** = GCD of the differences `(b − a), (c − b)`.

**Example.** How many positive integers below 10,000 are multiples of both 8 and 18?
```
   LCM(8, 18) = 72        (8 = 2^3, 18 = 2 × 3^2 -> 2^3 × 3^2)
   floor(9999 / 72) = 138
```

### Division algorithm & nested division
```
   Dividend = Divisor × Quotient + Remainder,   0 <= Remainder < Divisor
```
**Example.** 3 divides `a` giving quotient `b` remainder 2; 3 divides `b` giving quotient 2 remainder 1.
```
   b = 3(2) + 1 = 7
   a = 3(7) + 2 = 23
```
Always work from the **inside out** — find `b` first.

### Unit (last) digit tricks
- Last digit of a product depends only on the last digits.
- Powers of 2 cycle 2, 4, 8, 6; of 3 cycle 3, 9, 7, 1; of 7 cycle 7, 9, 3, 1; 0, 1, 5, 6 never change.
- Example: last digit of `7^23`: 23 mod 4 = 3 → third in cycle → **3**.

### Even / odd rules
`even ± even = even`, `odd ± odd = even`, `even ± odd = odd`, `odd × odd = odd`, anything × even = even.

### Numbers of digits
```
   Smallest 2-digit number = 10    Largest 2-digit number = 99
   Smallest 3-digit number = 100   Largest 3-digit number = 999
   Difference for 3 digits = 999 - 100 = 899
   Count of n-digit numbers = 9 × 10^(n-1)    (3-digit: 900)
```

| Case | Answer |
|---|---|
| **Same remainder r each time** | **LCM(divisors) × k + r** |
| **Divisor − remainder is the same each time** | **LCM(divisors) × k − (that common difference)** |
| Largest number dividing a, b, c leaving the **same remainder** | **HCF of the differences** (a−b, b−c, c−a) |
| Largest number dividing a, b, c **exactly** | **HCF(a, b, c)** |
| Smallest number divisible by a, b, c | **LCM(a, b, c)** |

**The key identity: HCF × LCM = product of the two numbers** (for two numbers only).

**Divisibility tests worth memorising:**
**2** last digit even · **3** digit sum divisible by 3 · **4** last **two** digits ·
**5** ends in 0 or 5 · **6** by 2 **and** 3 · **8** last **three** digits ·
**9** digit sum divisible by 9 · **11** difference of alternate digit sums divisible by 11.

**Number of factors:** if **N = p^a × q^b × r^c**, the number of factors is
**(a+1)(b+1)(c+1)**; their **sum** is **(p^(a+1)−1)/(p−1) × …**

**Primes:** **1 is not prime**; **2 is the only even prime**; to test whether n is prime it
is enough to divide by primes up to **√n**. **Unit-digit (cyclicity) questions** use the
repeating pattern of the last digit, which has a cycle of length **4** for most digits.
Almost every number-theory MCQ is either the LCM rule or the GCD×LCM product rule.

### Common mistakes
- Counting 1 as prime, or forgetting 2 is prime.
- Using `GCD × LCM = product` for **three** numbers — it only holds for two.
- Writing "smallest 3-digit number = 001". It is 100.
- Forgetting that the GCD always divides both numbers **and** the LCM.
- "Multiples of both 8 and 18" — using `8 × 18 = 144` instead of the LCM 72.
- Including the upper limit when the question says "less than".

### Common exam traps & quick MCQ facts
- 1 is neither prime nor composite.
- 2 is the only even prime; 25 primes below 100; 10 primes up to 30; 4 primes up to 10.
- 91 = 7 × 13 is NOT prime (favourite trap).
- GCD of two co-prime numbers = 1, and then LCM = their product.
- GCD always divides LCM.
- Number of factors of `p^a q^b` = `(a+1)(b+1)`.
- A number divisible by 9 is always divisible by 3 (not the reverse).
- Count of multiples of k up to N = `floor(N/k)`.
- Same remainder r → answer `LCM + r`; remainder = divisor − 1 each time → `LCM − 1`.
- Primes between 60 and 80: 61, 67, 71, 73, 79.

### How to answer the previous questions
- **3 divides a → quotient b, rem 2; 3 divides b → quotient 2, rem 1:** `b = 7`, `a = 23`.
- **Which is not a prime?** Test each option with primes up to its square root; watch 1, 51, 57, 87, 91.
- **৬০ থেকে ৮০ এর মধ্যে বৃহত্তম ও ক্ষুদ্রতম মৌলিক সংখ্যার অন্তর:** `79 − 61` = **18**.
- **Multiples of both 8 and 18 below 10,000:** LCM 72 → **138**.
- **HCF 12, LCM 288, one number 96:** **36**.
- **Primes from 1 to 10:** **4** (2, 3, 5, 7).
- **গ.সা.গু ১১, ল.সা.গু ৭৭০০, একটি ২৭৫:** **308**.
- **৩, ৫, ৬ দ্বারা ভাগ করলে ভাগশেষ ১:** **31**.
- **গ.সা.গু ১২, ল.সা.গু ১৫ → গুণফল:** **180** (formula; note the pair is inconsistent).
- **১ থেকে ৩০ পর্যন্ত মৌলিক সংখ্যা:** **10 টি** — 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.

*Source: own knowledge*

**Previous MCQ questions:**
- **The number 3 divides ‘a’ with a result of ‘b’ and a remainder of 2. The number 3 divides ‘b’ with a result of 2 and a remainder of 1. What is the value of ‘a’? [ ৩ দিয়ে ‘a’-কে ভাগ করলে ভাগফল হয় ‘b’ এবং ভাগশেষ ২। ৩ দিয়ে ‘b’-কে ভাগ করলে ভাগফল ২ এবং ভাগশেষ ১। ‘a’ এর মান কত? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 345]]*
- **The number 3 divides 'a' with a result of 'b' and a reminder of 2. The number 3 divides 'b' with a result of 2 and 'a' reminder of 1. What is the value of 'a'?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 19 (ET: BIBM)]*
- **A prime number is a number that is divisible only by itself and 1. Which of the following is not a prime number?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 19 (ET: BIBM)], [Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
- **৬০ থেকে ৮০ এর মধ্যে বৃহত্তর ও ক্ষুদ্রতম মৌলিক সংখ্যার অন্তর কত?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*
- **How many positive integers less than ten thousand are multiples of both eight and eighteen?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*
- **The H.S.F and L.C.M of two number are 12 and 288 respectively. If one of the numbers is 96, find the other.** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*
- **How many prime numbers are there from 1 to 10?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*

**Previous Written questions:**
- **দুইটি সংখ্যার গ.সা.গু. ১১ এবং ল.সা.গু. ৭৭০০। একটি সংখ্যা ২৭৫ হলে অপর সংখ্যাটি কত?** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 597 (ET: N/A)]*
- **কোন ক্ষুদ্রতম সংখ্যাকে ৩, ৫ এবং ৬ দ্বারা ভাগ করলে ভাগশেষ ১ হবে?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*
- **৪. দুইটি সংখ্যার গ. সা. গু ও ল. সা. গু যথাক্রমে ১২ ও ১৫। সংখ্যা দুইটির গুনফল কত?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 943 (ET: N/A)]*
- **১. ১ থেকে ৩০ পর্যন্ত মৌলিক সংখ্যা কয়টি ও কি কি?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 946 (ET: N/A)]*

## Permutation & Combination (5, 6)

### What this topic is about
- This topic is about **counting ways** without listing every case one by one.
- Real-life analogy: choosing 3 friends to invite is a **combination** (who comes matters, not the order). Giving them gold, silver and bronze medals is a **permutation** (who gets which position matters).

### The difference in one line
- **Permutation (বিন্যাস)** — order **matters** (arrangement, sajano).
- **Combination (সমাবেশ)** — order does **not** matter (selection, bachai).

```
   nPr = n! / (n - r)!
   nCr = n! / ( r! (n - r)! )
   nPr = nCr x r!
   nCr = nC(n-r)          nC0 = nCn = 1
   nC1 = n                nCr + nC(r-1) = (n+1)Cr      (Pascal's rule)
   0! = 1
```
Symbols: `n` = total number of different objects; `r` = how many we pick / arrange; `n!` (n factorial) = `n × (n−1) × ... × 2 × 1`.

**Factorials to remember**
| n | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| n! | 1 | 1 | 2 | 6 | 24 | 120 | 720 | 5040 | 40320 |

**Quick nCr values:** `4C2 = 6`, `5C2 = 10`, `6C3 = 20`, `7C5 = 7C2 = 21`, `8C4 = 70`, `10C2 = 45`, `10C4 = 210`.

**Fast way to compute nCr:** multiply r numbers downward from n, divide by r!.
`8C3 = (8 × 7 × 6)/(3 × 2 × 1) = 56`.

### Counting principles
- **Multiplication rule (AND):** if one job can be done in `m` ways and then another in `n` ways, together `m × n` ways.
- **Addition rule (OR):** if a job can be done in `m` ways **or** `n` ways (never both), total `m + n` ways.

**Example (AND).** 3 shirts and 4 trousers → `3 × 4 = 12` outfits.
**Example (OR).** Travel by 3 buses or 2 trains → `3 + 2 = 5` ways.

### Arranging letters of a word
```
   All letters distinct          : n!
   Some letters repeat           : n! / (p! q! ...)
   A group must stay TOGETHER    : treat the group as one block,
                                   then multiply by the arrangements inside it
   Group NEVER together          : total - together
```
`p, q` = how many times each repeated letter appears.

**Example.** DIGITAL — 7 letters, vowels I, I, A must stay together.
```
   DIGITAL has I twice.
   Block (IIA) + the 4 consonants D, G, T, L  = 5 units -> 5! = 120
   Inside the block: 3 letters with I twice -> 3!/2! = 3
   Total = 120 x 3 = 360
```
(All arrangements of DIGITAL = `7!/2! = 2520`; so vowels **not** all together = `2520 − 360 = 2160`.)

**Example.** CARBON — vowels A, O must sit in **odd** positions.
```
   6 letters, positions 1..6, odd positions are 1, 3, 5 (three of them)
   Place 2 vowels in 3 odd places: 3P2 = 6
   Place 4 consonants in the remaining 4 places: 4! = 24
   Total = 6 x 24 = 144
```
**Example.** PROBLEMS with P first and S last.
```
   P and S are fixed. The middle 6 letters R,O,B,L,E,M are all different.
   6! = 720 words
```
**Example (repeated letters).** Arrangements of BANANA = `6!/(3! 2!) = 720/12 = 60` (A three times, N twice).

### Forming numbers from digits
- Digits 1-5, 3-digit numbers, **no repetition**: `5 × 4 × 3 = 60`.
- **With repetition** allowed: `5 × 5 × 5 = 125`.
- If 0 is among the digits, the first place cannot be 0: digits 0-4, 3-digit, no repetition → `4 × 4 × 3 = 48`.
- Even numbers: fix the last digit first (it must be even), then fill the rest.

### Selection problems
**Example.** Choose 5 men from 7 and 2 women from 3.
```
   7C5 x 3C2 = 21 x 3 = 63
```
**Example.** From 10 books choose 4, but 2 particular books must always be left out.
```
   Only 8 books are available -> 8C4 = 70
```
(If 2 particular books must always be **included**, choose the other 2 from 8: `8C2 = 28`.)

**Example.** Bit strings of length 4 with exactly two 1s.
```
   Choose which 2 of the 4 positions hold the 1s: 4C2 = 6
   (0011, 0101, 0110, 1001, 1010, 1100)
```
Total bit strings of length n = `2^n`; with exactly k ones = `nCk`.

### "At least one" — use the complement
```
   At least one = Total - none
```
**Example.** 6 hospitals and 4 police stations; choose 4 stations with **at least one hospital**.
```
   Total ways        = 10C4 = 210
   No hospital (all 4 from police) = 4C4 = 1
   At least one hospital = 210 - 1 = 209
```
Direct check: `6C1·4C3 + 6C2·4C2 + 6C3·4C1 + 6C4·4C0 = 24 + 90 + 80 + 15 = 209` ✓.

### Handshake problems
Every handshake needs 2 people and order does not matter:
```
   Handshakes among n people = nC2 = n(n-1)/2
   10 people -> 10 x 9 / 2 = 45
```
The same formula counts lines through n points, matches in a round-robin league, and connections in a fully linked network.
- Diagonals of an n-gon = `nC2 − n`.
- Triangles from n points (no 3 collinear) = `nC3`.

### Identical objects
Distributing **identical** objects is a combination, not a permutation.
**Example.** 3 identical green shirts and 3 identical red shirts to 6 different people, one each.
```
   Choose which 3 people get green: 6C3 = 20
   The other 3 automatically get red.
   Total = 20
```
Same as arranging GGGRRR: `6!/(3! 3!) = 20`.

**Identical items into boxes (stars and bars):** n identical items into r different boxes (empty allowed) = `(n + r − 1)C(r − 1)`.

### Circular arrangements
```
   n distinct objects in a circle = (n - 1)!
   If clockwise and anticlockwise count as the same = (n - 1)! / 2   (necklace, garland)
```
Example: 5 people round a table → `4! = 24`.

### Reliability (often asked with counting by BUET)
A system of independent parts, each working with probability R:
```
   Series   (all must work):       R_sys = R1 × R2 × ... × Rn
   Parallel (at least one works):  R_sys = 1 - (1 - R1)(1 - R2)...(1 - Rn)
```
Example: two parts with R = 0.9. Series → 0.81. Parallel → `1 − 0.1 × 0.1 = 0.99`. "At least one works" is the same complement idea as above.

| Question | Use | Formula |
|---|---|---|
| **Does order matter?** → **yes** | **Permutation** | **nPr = n! / (n − r)!** |
| **Does order matter?** → **no** | **Combination** | **nCr = n! / [r!(n − r)!]** |

**The one-line test: an arrangement, a ranking, a seating or a password is a PERMUTATION;
a selection, a committee, a team or a handshake is a COMBINATION.**

**Standard results:**
- **nCr = nC(n−r)** · **nC0 = nCn = 1** · **nPr = nCr × r!**
- Arrangements of **n** distinct items = **n!**
- With **repeated** items (like MISSISSIPPI): **n! / (p! q! r!)**
- **Circular** arrangements = **(n − 1)!** — and **(n − 1)!/2** if clockwise and
  anticlockwise count as the same (e.g. a necklace).
- Items that **must stay together**: treat the block as **one item**, then multiply by the
  arrangements **within** the block.
- **“At least one”** is almost always easiest as **total − none**.

**Worked example:** a committee of 3 from 5 men and 4 women with **at least one woman** =
**9C3 − 5C3 = 84 − 10 = 74** — far quicker than adding the three separate cases.
Deciding "order or not" first removes almost all the confusion.

### Permutation vs combination — comparison
| Point | Permutation | Combination |
|---|---|---|
| Order | matters | does not matter |
| Key words | arrange, order, word, number, rank, seat | choose, select, team, committee, group |
| Formula | `n!/(n−r)!` | `n!/(r!(n−r)!)` |
| Size | bigger | smaller (divided by r!) |
| Example (ABC, pick 2) | AB, BA, AC, CA, BC, CB = 6 | AB, AC, BC = 3 |

### Common mistakes
- Using `nPr` for a committee. A committee has no order — use `nCr`.
- Forgetting to divide by the factorials of repeated letters.
- In "at least one" problems, trying to add up cases instead of subtracting the single "none" case.
- Forgetting the internal arrangement of a block in "must stay together" questions.
- Letting 0 stand in the first place of a number.
- Treating identical shirts as different (giving `6!` instead of 20).

### Common exam traps & quick MCQ facts
- `0! = 1`, `nC0 = 1`, `nCn = 1`, `nC1 = n`.
- `nCr = nC(n−r)`, so `10C8 = 10C2 = 45`.
- n people in a circle → `(n−1)!`.
- Handshakes / matches / lines → `nC2`.
- Words from a word with repeated letters → divide by repeats' factorials.
- MISSISSIPPI → `11!/(4! 4! 2!) = 34650`.
- Bit strings of length 4 with two 1s → 6.
- "At least one" → total minus none.
- Book left out → reduce n; book always in → reduce both n and r.
- `nPn = n!`.

### How to answer the previous questions
- **5 men from 7 and 2 women from 3:** `7C5 × 3C2` = **63**.
- **১০টি বইয়ের মধ্যে ৪টি, নির্দিষ্ট ২টি সর্বদা বাদ:** `8C4` = **70**.
- **DIGITAL, স্বরবর্ণ একত্রে:** `5! × 3!/2!` = **360**.
- **Bit strings of length 4 with two 1s:** `4C2` = **6**.
- **CARBON, vowels in odd positions:** `3P2 × 4!` = **144**.
- **PROBLEMS with P first, S last:** `6!` = **720**.
- **3 identical green + 3 identical red shirts to 6 people:** `6C3` = **20**.
- **6 hospitals + 4 police stations, choose 4, at least one hospital:** `10C4 − 4C4` = **209**.
- **Reliability / permutation (unknown question):** use series `R1·R2` and parallel `1 − (1−R1)(1−R2)`; for counting use the order test.
- **10 people, handshakes:** `10C2` = **45**.

*Source: own knowledge*

**Previous MCQ questions:**
- **In how many ways can a group of 5 men and 2 women be made out of a total of 7 men and 3 women? [ ৭ জন পুরুষ এবং ৩ জন মহিলার মধ্য থেকে ৫ জন পুরুষ ও ২ জন মহিলার একটি দল কতভাবে গঠন করা যাবে? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 345]]*
- **In how many ways can a group of 5 men and 2 women be made out of a total of 7 men and 3 women?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 19 (ET: BIBM)]*
- **১০ টি বইয়ের মধ্যে ৪টি বই কত প্রকারে বাছাই করা যায়, যাতে নির্দিষ্ট দুইটি বই সর্বদা বাদ থাকে?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 147 (ET: IBA)]*
- **DIGITAL শব্দটি বর্ণগুলিকে কত প্রকারে সাজানো যায় যাতে স্বরবর্ণগুলি একত্রে থাকে?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*
- **How many bits string of length 4 bit possible such that they contain 2 ones and 2 zeros?** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)]*

**Previous Written questions:**
- **CARBON word permutations that vowel must occupy odd positions?** *[BCIC Assistant Programmer 14.02.2025 compact it 1329 (ET: BUET)]*
- **PROBLEMS শব্দটির P ও S কে প্রথমে এবং শেষে যথাক্রমে রেখে কতগুলো শব্দ গঠন করা যায়?** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 402 (ET: BUET)]*
- **In how many ways you can distribute 3 identical green shirt and 3 identical red shirt among 6 individual persons.** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 402 (ET: BUET)]*
- **Suppose we have 6 hospital and 4 police station. Need to select a 4 stations for interrupted power supply. How many ways can we select where at least one hospital on the uninterrupted power supply list?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 454 (ET: BUET)]*
- **Reliability, Permutation related math. (প্রশ্ন সংগ্রহ করা সম্ভব হয়নি)** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1038 (ET: BUET)]*
- **If 10 people meet each other and each shakes hands only once with each of the others, how many handshakes will there be?** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1173 (ET: N/A)]*

## Propositional Logic, Truth Tables & Predicate Logic (1, 10)

### What this topic is about
- **Logic** is the maths of true/false reasoning. It is the base of digital circuits, programming `if` conditions, database queries and AI.
- **Propositional logic** works with whole sentences (p, q) joined by words like *and, or, not, if-then*.
- **Predicate logic** goes inside the sentence: it talks about objects (x, y), their properties `P(x)` and the words **all** / **some**.
- Real-life analogy: "If it rains, I take an umbrella" is a rule `p → q`. The only way I break the rule is when it rains and I do **not** take the umbrella.

### Propositions and connectives
A **proposition** is a sentence that is either **true** or **false**, never both. "4 is odd" is a proposition (false). "Close the door" is not (it is a command). "x + 2 = 5" is not, until x is known (it is a predicate).

| Name | Symbol | Read as | True when |
|---|---|---|---|
| Negation | `¬p` | not p | p is false |
| Conjunction | `p ∧ q` | p and q | both are true |
| Disjunction | `p ∨ q` | p or q | at least one is true |
| Implication | `p → q` | if p then q | **false only when p is true and q is false** |
| Biconditional | `p ↔ q` | p if and only if q | both have the same value |
| XOR | `p ⊕ q` | p or q but not both | values differ |

```
   p   q  | p^q  pvq  p->q  p<->q  p(+)q
   T   T  |  T    T     T     T      F
   T   F  |  F    T     F     F      T
   F   T  |  F    T     T     F      T
   F   F  |  F    F     T     T      F
```
In implication `p → q`: p is the **hypothesis / antecedent**, q is the **conclusion / consequent**. English forms: "if p then q", "p only if q", "q whenever p", "p is sufficient for q", "q is necessary for p".

**Operator precedence (highest first):** `¬`, `∧`, `∨`, `→`, `↔`.

### How to build a truth table (step by step)
1. Count the variables n → the table has `2^n` rows (2 vars → 4 rows, 3 vars → 8 rows).
2. Fill the first variable column half T / half F, the next alternating in quarters, and so on.
3. Add one column per sub-expression, innermost brackets first.
4. Fill the final column. Read the result: all T → tautology; all F → contradiction; mixed → contingency.

**Example — truth table of `p ∧ (¬p ∨ q)`.**
```
   p   q | ¬p | ¬p v q | p ^ (¬p v q)
   T   T |  F |   T    |     T
   T   F |  F |   F    |     F
   F   T |  T |   T    |     F
   F   F |  T |   T    |     F
```
The final column equals `p ∧ q` (true only in row 1) — a **contingency**.

### Three kinds of formula
- **Tautology** — true in **every** row. Example: `p ∨ ¬p`.
- **Contradiction** — false in every row. Example: `p ∧ ¬p`.
- **Contingency** — true in some rows, false in others. Example: `p → q`.
- A formula is **satisfiable** if at least one row is true (tautologies and contingencies are satisfiable).

**Example.** Show `(p ∧ q) → (p ∨ q)` is a tautology.
```
   p   q | p^q | pvq | (p^q) -> (pvq)
   T   T |  T  |  T  |  T
   T   F |  F  |  T  |  T
   F   T |  F  |  T  |  T
   F   F |  F  |  F  |  T      <- F -> F is TRUE
```
All rows true → tautology. **Reasoning shortcut:** whenever `p ∧ q` is true, `p ∨ q` must also be true, so the implication can never fail.

**Example.** Prove `[(A → B) ∧ A] → A` is a tautology.
```
   A   B | A->B | (A->B)^A | [(A->B)^A] -> A
   T   T |  T   |    T     |       T
   T   F |  F   |    F     |       T
   F   T |  T   |    F     |       T
   F   F |  T   |    F     |       T
```
All T → tautology. (Logic: "X ∧ A → A" is always true, because if the left side is true, A is true.)
The famous one is **modus ponens**: `[(A → B) ∧ A] → B` — also a tautology (check: the only row with left side T is A = T, B = T).

**Example.** Check `p → (p ∨ ¬(p ∧ q))`.
```
   p   q | p^q | ¬(p^q) | p v ¬(p^q) | p -> (...)
   T   T |  T  |   F    |     T      |    T
   T   F |  F  |   T    |     T      |    T
   F   T |  F  |   T    |     T      |    T
   F   F |  F  |   T    |     T      |    T
```
Every row is T → it is a **tautology, not a contradiction**. (The question wording asks "is it a contradiction?" — the table proves it is not.) Shortcut: `p → (p ∨ anything)` is always true.

### Simplifying expressions
**Example.** `p ∧ (¬p ∨ q)`.
```
   Distribute: (p ^ ¬p) v (p ^ q) = F v (p ^ q) = p ^ q
```
**Example.** `¬(¬q ∧ (¬p ∨ q)) ∨ ¬p`.
```
   Inside : ¬q ^ (¬p v q) = (¬q ^ ¬p) v (¬q ^ q) = (¬p ^ ¬q) v F = ¬p ^ ¬q
   Negate : ¬(¬p ^ ¬q) = p v q            (De Morgan)
   Whole  : (p v q) v ¬p = (p v ¬p) v q = T v q = TRUE  -> a tautology
```

### Key logical equivalences
```
   p -> q        = ¬p v q                    (very important)
   ¬(p -> q)     = p ^ ¬q
   p <-> q       = (p -> q) ^ (q -> p)
   p <-> q       = (p ^ q) v (¬p ^ ¬q)
   Contrapositive: p -> q = ¬q -> ¬p         (always equivalent)
   Converse      : q -> p                    (NOT equivalent)
   Inverse       : ¬p -> ¬q                  (NOT equivalent; equals the converse)

   De Morgan : ¬(p ^ q) = ¬p v ¬q     ¬(p v q) = ¬p ^ ¬q
   Double negation : ¬¬p = p
   Distributive : p ^ (q v r) = (p ^ q) v (p ^ r)
   Absorption   : p v (p ^ q) = p      p ^ (p v q) = p
   Identity     : p ^ T = p,  p v F = p
   Domination   : p v T = T,  p ^ F = F
   Negation laws: p v ¬p = T,  p ^ ¬p = F
```

**Example.** Negate "4 is odd **or** −9 is positive".
```
   ¬(p v q) = ¬p ^ ¬q
   = "4 is not odd AND -9 is not positive"
```
(In MCQ the answer reads like "4 is even and −9 is negative/not positive".)

**Example.** Show `p ↔ q` and `(p ∧ q) ∨ (¬p ∧ ¬q)` are logically equivalent.
```
   p   q | p<->q | p^q | ¬p^¬q | (p^q) v (¬p^¬q)
   T   T |   T   |  T  |   F   |       T
   T   F |   F   |  F  |   F   |       F
   F   T |   F   |  F  |   F   |       F
   F   F |   T   |  F  |   T   |       T
```
The two columns match in every row → equivalent.

### Rules of inference (quick list)
| Rule | Form |
|---|---|
| Modus ponens | p, p → q ⊢ q |
| Modus tollens | ¬q, p → q ⊢ ¬p |
| Hypothetical syllogism | p → q, q → r ⊢ p → r |
| Disjunctive syllogism | p ∨ q, ¬p ⊢ q |
| Addition | p ⊢ p ∨ q |
| Simplification | p ∧ q ⊢ p |

### Predicate logic
Propositional logic cannot look **inside** a sentence. Predicate logic can.
- A **predicate** `P(x)` is a statement about a variable: `P(x)` = "x is a parent".
- **Domain (universe of discourse)** = the set of values x can take (e.g. all people).
- **Quantifiers:**
  - `∀x P(x)` — **universal**: "for all x, P(x)". True only if P is true for every x.
  - `∃x P(x)` — **existential**: "there exists an x with P(x)". True if at least one x works.
- Pattern: "All A are B" → `∀x (A(x) → B(x))`; "Some A are B" → `∃x (A(x) ∧ B(x))`.

**Example.** "If someone is female and is a parent, then this person is someone's mother."
```
   ∀x [ ( F(x) ^ P(x) ) -> ∃y M(x, y) ]

   F(x)    : x is female
   P(x)    : x is a parent
   M(x, y) : x is the mother of y
```
Read it as: for every person x, if x is female and x is a parent, then there is some y such that x is the mother of y.

**Negating quantifiers:**
```
   ¬∀x P(x) = ∃x ¬P(x)      "not everyone passed" = "someone failed"
   ¬∃x P(x) = ∀x ¬P(x)      "nobody cheated"     = "everyone did not cheat"
```

| Point | Propositional logic | Predicate logic |
|---|---|---|
| Smallest unit | A whole statement (p, q) | Predicate + object `P(x)` |
| Variables | None | Yes |
| Quantifiers | None | `∀` and `∃` |
| Power | Limited | Can express "all", "some" |
| Example | `p → q` | `∀x (Man(x) → Mortal(x))` |

**Classic example to write in exams.** "All men are mortal. Socrates is a man. So Socrates is mortal." Propositional logic sees three unrelated letters p, q, r and cannot prove r. Predicate logic writes `∀x (Man(x) → Mortal(x))`, `Man(Socrates)` and derives `Mortal(Socrates)`.

| Connective | Symbol | True when |
|---|---|---|
| **NOT** | **¬p** | p is false |
| **AND** | **p ∧ q** | **both** are true |
| **OR** | **p ∨ q** | **at least one** is true |
| **IMPLIES** | **p → q** | **false ONLY when p is true and q is false** |
| **IFF** | **p ↔ q** | both have the **same** truth value |

**The implication row is the one that catches people: p → q is TRUE whenever p is false**,
whatever q is — a false premise implies anything.

**A truth table with n variables has 2ⁿ rows.**

**The three forms derived from p → q:**

| Name | Form | Equivalent to the original? |
|---|---|---|
| **Converse** | q → p | **no** |
| **Inverse** | ¬p → ¬q | **no** |
| **Contrapositive** | **¬q → ¬p** | **YES — always logically equivalent** |

**Key equivalences:** **p → q ≡ ¬p ∨ q**; **De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q** and
**¬(p ∨ q) ≡ ¬p ∧ ¬q**.

**Terms:** a **tautology** is always true, a **contradiction** always false, a
**contingency** neither. In **predicate logic**, **∀** is “for all” and **∃** is “there
exists”, and negation swaps them: **¬∀x P(x) ≡ ∃x ¬P(x)**.
A truth table with `2^n` rows settles any propositional question; quantifiers are needed only when the sentence talks about "all" or "some".

### Common mistakes
- Thinking `F → F` is false. It is **true**; an implication fails only for `T → F`.
- Confusing the converse with the contrapositive. Only the contrapositive is equivalent.
- Negating `∀` into `∀ ¬` instead of `∃ ¬`.
- Drawing fewer than `2^n` rows in a truth table.
- Negating "p or q" as "¬p or ¬q" (must become **and**).
- Using `∧` with `∀` ("∀x (Man(x) ∧ Mortal(x))" wrongly says everything is a man).

### Common exam traps & quick MCQ facts
- `p → q` is false in exactly one row (T, F).
- `p → q ≡ ¬p ∨ q ≡ ¬q → ¬p`.
- `¬(p → q) ≡ p ∧ ¬q`.
- `p ∨ ¬p` is the standard tautology; `p ∧ ¬p` the standard contradiction.
- n variables → `2^n` rows; 3 variables → 8 rows.
- Converse and inverse are equivalent to each other, not to the original.
- `p ↔ q` is true when both sides are the same; XOR is its negation.
- `¬∀ = ∃¬`, `¬∃ = ∀¬`.
- "p only if q" means `p → q`.
- `p → (p ∨ q)` and `(p ∧ q) → p` are always tautologies.

### How to answer the previous questions
- **Negation of "4 is odd or −9 is positive":** De Morgan → **"4 is not odd and −9 is not positive"**.
- **"If someone is female and is a parent, then this person is someone's mother":** `∀x [(F(x) ∧ P(x)) → ∃y M(x, y)]`, define F, P, M.
- **Truth table of p ∧ (¬p ∨ q):** 4-row table above; simplifies to `p ∧ q` (contingency).
- **Show (p ∧ q) → (p ∨ q) is a tautology:** 4-row table, last column all T.
- **p → (p ∨ ¬(p ∧ q)) — contradiction?** Table shows all T → it is a **tautology**, so not a contradiction.
- **Propositional vs predicate logic with examples:** definitions + comparison table + Socrates example.
- **p ↔ q ≡ (p ∧ q) ∨ (¬p ∧ ¬q):** 4-row table, columns match.
- **Simplify ¬(¬q ∧ (¬p ∨ q)) ∨ ¬p:** → `p ∨ q ∨ ¬p` → **T (tautology)**.
- **What is a tautology? Give an example:** always-true formula; `p ∨ ¬p` or `(p ∧ q) → p`.
- **Prove [(A → B) ∧ A] → A is a tautology:** 4-row table above, all T.

*Source: own knowledge*

**Previous MCQ questions:**
- **Which of the following statements is the negation of the statements “4 is odd or -9 is positive”?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*

**Previous Written questions:**
- **Express the following statement as a logical expression, “If someone is female and is a parent, then this person is someone's mother”.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 664 (ET: N/A)]*
- **(ক) p \land (\neg p \lor q) - logical expression টির জন্য Truth table প্রস্তুত করুন। যেখানে p, q- Boolean variable.** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 706 (ET: N/A)]*
- **(খ) দেখাও যে, (p \land q) \rightarrow (p \lor q) is a tautology.** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 774 (ET: N/A)]*
- **(c) Using truth table finds which of the following implications are equivalent to p \to (p \lor \neg(p \land q)) is a contradiction.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 890 (ET: N/A)]*
- **(ii) Propositional logic ও Predicate Logic উদাহরণসহ বর্ণনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 952-953 (ET: N/A)]*
- **Propositional Logic and Predicate Logic উদাহরণসহ বুঝিয়ে লিখুন?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1020 (ET: N/A)]*
- **(খ) দেখান যে, p ↔ q এবং (p ∧ q) ∨ (¬p ∧ ¬q) logically equivalent.** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **(d) Simplify the following expression: $\neg(\neg q \land (\neg p \lor q)) \lor \neg p$.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1132-1134 (ET: N/A)]*
- **What is tautology? Write an example of a tautology.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1150 (ET: KUET)]*
- **What is tautology? A statement like $[(A \rightarrow B) \land A] \rightarrow A$ was given and said to prove it is a tautology by using truth table.** *[Bangladesh Bank Assistant Programmer 2016 compact it 1264 (ET: N/A)]*

## Indices, Surds & Logarithms (7, 3)

### What this topic is about
- **Index / power / exponent (সূচক):** `a^n` means a multiplied by itself n times. `2^5 = 2 × 2 × 2 × 2 × 2 = 32`. Here `a` = **base**, `n` = **index / exponent**.
- **Surd (করণী):** a root that cannot be written as an exact fraction, e.g. `sqrt2`, `sqrt3`, `cube-root 5`. `sqrt4 = 2` is not a surd.
- **Logarithm (লগারিদম):** the reverse of a power. `log_2 32 = 5` because `2^5 = 32`. It answers: "to what power must I raise the base to get this number?"
- Real-life analogy: a power asks "if I double money 5 times, how much do I get?" A log asks "how many doublings did it take to reach 32 times?"

### Laws of indices
```
   a^m x a^n = a^(m+n)          a^m / a^n = a^(m-n)
   (a^m)^n   = a^(mn)           (ab)^n = a^n b^n
   (a/b)^n   = a^n / b^n
   a^0 = 1  (a not 0)           a^(-n) = 1 / a^n
   a^(1/n) = nth root of a      a^(m/n) = (nth root of a)^m
   If a^x = a^y (a > 0, a ≠ 1) then x = y
```
Symbols: `a, b` = bases (non-zero), `m, n` = indices (any real numbers).

**Example.** `3^20 + 3^20 + 3^20 = 3 × 3^20 = 3^21`.
**Example.** `2^30 + 2^30 + 2^30 + 2^30 = 4 × 2^30 = 2^2 × 2^30 = 2^32`.
> The trick: adding `k` copies of `a^n` gives `k · a^n` — convert `k` into a power of the same base.

**Example.** `32^(x+y) = 16^(x+y)`.
```
   2^(5(x+y)) = 2^(4(x+y))
   5(x+y) = 4(x+y)  ->  x + y = 0   ->  x = -y
```
(Any power is 1 only when the index is 0, because 32 ≠ 16.)

**Example (solve for x).** `2^(x+3) = 32`.
```
   32 = 2^5   ->   x + 3 = 5   ->   x = 2
```
**Example (fractional index).** `27^(2/3) = (cube-root 27)^2 = 3^2 = 9`; `16^(-3/4) = 1/(fourth-root 16)^3 = 1/8`.

**Example.** `M^0 + cube-root(8) + log_5(125) + (0100)^2 + 5`
```
   = 1 + 2 + 3 + 10000 + 5 = 10011
```
(If `0100` is read as a **binary** number = 4, then `(0100)^2 = 16` and the total is `1 + 2 + 3 + 16 + 5 = 27` (verify which reading the paper meant). In normal decimal, a leading 0 does nothing, so 100² = 10000.)

### Surds (মূলদ–অমূলদ)
```
   sqrt(a) x sqrt(b) = sqrt(ab)          (a, b >= 0)
   sqrt(a) / sqrt(b) = sqrt(a/b)
   (sqrt a)^2 = a
   m sqrt a + n sqrt a = (m + n) sqrt a  (only LIKE surds add)
   sqrt(a^2 b) = a sqrt b                e.g. sqrt12 = 2 sqrt3, sqrt50 = 5 sqrt2
```
**Rationalising the denominator** — multiply top and bottom by the conjugate:
```
   1 / (a + sqrt b)  ->  multiply by (a - sqrt b)
   (2 + sqrt3)/(2 - sqrt3) x (2 + sqrt3)/(2 + sqrt3)
     = (2 + sqrt3)^2 / (4 - 3) = 7 + 4sqrt3
```
Why it works: `(x + y)(x − y) = x² − y²`, and squaring removes the root.

**Example.** `4(√6+√2)/(√6−√2) − (2+√3)/(2−√3)`.
```
   First term : multiply top and bottom by (sqrt6 + sqrt2)
      numerator   (sqrt6+sqrt2)^2 = 6 + 2 + 2sqrt12 = 8 + 4sqrt3
      denominator (sqrt6)^2 - (sqrt2)^2 = 6 - 2 = 4
      first term = 4 × (8 + 4sqrt3)/4 = 8 + 4sqrt3
   Second term = 7 + 4sqrt3
   Difference  = (8 + 4sqrt3) - (7 + 4sqrt3) = 1
```

**Square root of a surd expression.** `sqrt(7 + 4sqrt3)`: find two numbers with sum 7 and product 12 (because `4sqrt3 = 2sqrt12`) → 4 and 3 → `sqrt4 + sqrt3 = 2 + sqrt3`.

**Comparing surds.** Which is bigger, `cube-root 4` or `sqrt 3`? Raise both to the LCM power 6: `4^2 = 16` vs `3^3 = 27` → `sqrt3` is bigger.

**Square roots of negatives.** `sqrt(-4) = 2i`, so
```
   sqrt(-4) x sqrt(-4) = 2i x 2i = 4i^2 = -4
```
> Warning: `sqrt(a)·sqrt(b) = sqrt(ab)` is **only valid for non-negative a and b**. Writing `sqrt(-4)·sqrt(-4) = sqrt(16) = 4` is the classic trap; the answer is **−4**.

### Logarithms
```
   log_a(x) = y   means   a^y = x        (a > 0, a ≠ 1, x > 0)

   log(mn)    = log m + log n
   log(m/n)   = log m - log n
   log(m^k)   = k log m
   log_a(a)   = 1        log_a(1) = 0
   a^(log_a x) = x
   Base change : log_a(x) = log_b(x) / log_b(a)
   log_a(x)   = 1 / log_x(a)
   log_(a^k)(x) = (1/k) log_a(x)
```
Symbols: `a` = base; `x` = the number; `log` with no base = base 10 (common log); `ln` = base e ≈ 2.718 (natural log).

**Handy values:** `log 2 ≈ 0.3010`, `log 3 ≈ 0.4771`, `log 5 ≈ 0.6990`, `log 10 = 1`, `log 1 = 0`, `log 2 + log 5 = 1`.

**Example.** `log_3(1/81)`.
```
   1/81 = 3^(-4)   ->   log_3(3^-4) = -4
```
**Example.** `log 2 = a`, `log 5 = b`. Find `log 50`.
```
   50 = 2 x 5^2   ->   log 50 = log 2 + 2 log 5 = a + 2b
   (Or: log 50 = log 100 - log 2 = 2 - a, since a + b = 1.)
```
**Example.** `log_4 x = 12`. Find `log_2 (x/4)`.
```
   x = 4^12 = 2^24
   log_2(x/4) = log_2(2^24 / 2^2) = log_2(2^22) = 22
```
**Example (reversed fraction).** Same data, find `log_2 (4/x)`:
```
   log_2(4/x) = log_2(2^2 / 2^24) = log_2(2^-22) = -22
```
**Number of digits using log.** Digits in `2^100` = `floor(100 × 0.3010) + 1 = 30 + 1 = 31`.

| Law | Indices | Logarithms |
|---|---|---|
| product | **a^m × a^n = a^(m+n)** | **log(xy) = log x + log y** |
| quotient | **a^m ÷ a^n = a^(m−n)** | **log(x/y) = log x − log y** |
| power | **(a^m)^n = a^(mn)** | **log(x^n) = n log x** |
| zero | **a⁰ = 1** | **logₐ 1 = 0** |
| identity | **a¹ = a** | **logₐ a = 1** |
| negative | **a^(−n) = 1/aⁿ** | — |
| root | **a^(1/n) = ⁿ√a** | — |

**The definition linking them: logₐ x = y means a^y = x** — a logarithm is just an index
written the other way round, which is why the two columns mirror each other.

**Change of base: logₐ b = log b / log a = 1 / log_b a.**

**The first move in almost every question is to write everything to the same base** — once
the bases match, the indices can be equated directly.

**Surds:** rationalise a denominator by multiplying by the **conjugate** —
**1/(√a + √b) × (√a − √b)/(√a − √b) = (√a − √b)/(a − b)**.

**Common log (base 10)** is used for digit-counting: the number of digits in **N** is
**⌊log₁₀ N⌋ + 1**. **Natural log (base e)** appears in growth and compound interest.
Getting every term onto a common base is the single move that solves nearly all of these.

### Comparison: index vs log
| Point | Index form | Log form |
|---|---|---|
| Statement | `2^5 = 32` | `log_2 32 = 5` |
| Multiply numbers | add indices | add logs |
| Divide numbers | subtract indices | subtract logs |
| Power of power | multiply indices | bring index to the front |

### Common mistakes
- `log(m + n) = log m + log n` — **wrong**. The rule is for a product, not a sum.
- `a^m + a^n = a^(m+n)` — wrong. Addition is not multiplication.
- Applying `sqrt(a)·sqrt(b) = sqrt(ab)` to negative numbers.
- Forgetting that `a^0 = 1` for any non-zero `a`, including a whole bracket raised to 0.
- Writing `sqrt2 + sqrt3 = sqrt5` (unlike surds do not add).
- Mixing `log_2(x/4)` and `log_2(4/x)` — they differ only in sign.
- Taking log of 0 or a negative number (undefined).

### Common exam traps & quick MCQ facts
- `a^0 = 1`; `0^0` is undefined.
- `k` copies of `a^n` = `k·a^n`; `3 · 3^20 = 3^21`, `4 · 2^30 = 2^32`.
- `sqrt(-4) × sqrt(-4) = -4`, not 4. `i^2 = -1`.
- `log_a 1 = 0`, `log_a a = 1`.
- `log 2 + log 5 = log 10 = 1`.
- `log_3(1/81) = -4`; `log_5 125 = 3`; `log_2 1024 = 10`.
- Conjugate of `a + sqrt b` is `a − sqrt b`.
- `(2 + sqrt3)(2 − sqrt3) = 1`, so they are reciprocals.
- `sqrt(7 + 4sqrt3) = 2 + sqrt3`.
- `log_4 x = 12` → `x = 2^24`.

### How to answer the previous questions
- **3^20 + 3^20 + 3^20:** **3^21**.
- **32^(x+y) = 16^(x+y), value of x:** `x + y = 0` → **x = −y** (if y is 0 then x = 0).
- **√−4 × √−4:** `2i × 2i` = **−4**.
- **log₄x = 12 → log₂(4/x):** **−22**.
- **2^30 + 2^30 + 2^30 + 2^30:** **2^32**.
- **log₄x = 12 → log₂(x/4):** **22**.
- **log 2 = a, log 5 = b → log 50:** **a + 2b** (= 2 − a).
- **4(√6+√2)/(√6−√2) − (2+√3)/(2−√3):** **1**.
- **log₃(1/81):** **−4**.
- **M⁰ + ∛8 + log₅125 + (0100)² + 5:** decimal reading **10011**; binary reading 27 (verify).

*Source: own knowledge*

**Previous MCQ questions:**
- **3^{20}+3^{20}+3^{20}=?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*
- **32^{x+y} = 16^{x+y}, what is the value x?** *[Petrobangla; Assistant Engineer 16/12/2022 compact it 73 (ET: N/A)]*
- **\sqrt{-4} \times \sqrt{-4} = কত?** *[BTRC Assistant Director (Technical) 2022 compact it 65 (ET: MIST)]*
- **If \log_4(x)=12 then find \log_2(4/x)** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 73 (ET: N/A)]*
- **2^{30}+2^{30}+2^{30}+2^{30}= কত?** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 74 (ET: N/A)]*
- **If \log_4 x = 12, then \log_2 \frac{x}{4} = ?** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*
- **If \log 2 = a and \log 5 = b, then \log 50 =?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*

**Previous Written questions:**
- **\frac{4(\sqrt{6}+\sqrt{2})}{\sqrt{6}-\sqrt{2}} - \frac{2+\sqrt{3}}{2-\sqrt{3}} = ?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 447 (ET: BIBM)]*
- **\log_3 \frac{1}{81} এর মান কত?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*
- **M^0 + \sqrt[3]{8} + \text{Logs}_5{125} + (0100)^2 + 5** *[BREB Junior Assistant Manager (ICT) 2021 compact it 949 (ET: N/A)]*

## Simple & Compound Interest (5, 5)

### What this topic is about
- **Interest (সুদ / মুনাফা)** = the extra money paid for using someone else's money for some time.
- **Principal (আসল, P)** = the money borrowed or deposited.
- **Amount (সুদাসল / সবৃদ্ধিমূল, A)** = principal + interest.
- **Simple interest (সরল সুদ):** interest is calculated only on the original principal, so it is the same every year.
- **Compound interest (চক্রবৃদ্ধি সুদ):** each year's interest is added to the principal, and next year's interest is calculated on the bigger amount — "interest on interest".
- Real-life analogy: simple interest is a fixed salary; compound interest is a salary that grows by a percentage each year.

### Simple interest
```
   I = P x r x t                (r as a decimal)   or   I = Pnr/100 (r as %)
   A = P + I = P(1 + rt)

   P = principal (mula/asol),  r = rate per year,  t = time in years
```
Simple interest is the **same amount every year**, because it is always worked out on the original principal.

Rearranged forms (memorise):
```
   P = I / (r t)      r = I / (P t)      t = I / (P r)
```

**Example.** Tk 300 for 4 years plus Tk 500 for 5 years gives Tk 148 total interest at the same rate. Find the rate.
```
   300 x 4 x r + 500 x 5 x r = 148
   1200r + 2500r = 148
   3700r = 148  ->  r = 0.04 = 4%
```

**Example.** Borrowed for 120 days; the bank charged Tk 360 at 6% per year.
```
   t = 120/360 year = 1/3 year   (banks often use a 360-day year)
   360 = P x 0.06 x (1/3) = 0.02 P
   P = Tk 18,000
```
> If a 365-day year is used, `t = 120/365` and `P ≈ Tk 18,250`. State the convention you use. MCQ options usually contain 18,000.

**Example.** A sum grows to Tk 10,000 in 5 years and Tk 12,000 in 10 years at simple interest.
```
   Interest for the second 5 years = 12000 - 10000 = 2000
   So interest for the first 5 years is also 2000
   Principal = 10000 - 2000 = Tk 8,000
   Rate = 2000 / (8000 x 5) = 5% per year
```
This "equal blocks" idea is the fastest way to handle two-amount simple-interest questions.

**Example.** 12% per year; Tk 200 earns Tk 96 interest in how many years?
```
   96 = 200 x 0.12 x t = 24t   ->   t = 4 years
```

**Doubling under SI.** A sum doubles when I = P, i.e. `rt = 1`. At 8% it doubles in `100/8 = 12.5` years.

### Compound interest
```
   A  = P (1 + r)^t                  compounded yearly
   CI = A - P = P[(1 + r)^t - 1]

   Compounded n times a year :  A = P (1 + r/n)^(nt)
   Half-yearly : rate r/2, periods 2t      Quarterly : rate r/4, periods 4t
```
Symbols: `n` = number of compounding periods per year; other symbols as above.

**Example.** P = 10,000, r = 10%, t = 3 years.
```
   SI = 10000 x 0.10 x 3 = Tk 3,000
   CI = 10000(1.1)^3 - 10000 = 13310 - 10000 = Tk 3,310
```
Year by year: 10000 → 11000 → 12100 → 13310 (interest 1000, 1100, 1210 — it grows).

**Handy powers:** `1.1^2 = 1.21`, `1.1^3 = 1.331`, `1.05^2 = 1.1025`, `1.08^2 = 1.1664`, `1.03^3 = 1.092727`, `1.2^2 = 1.44`.

**Rule of 72 (approximate doubling time under CI):** years ≈ `72 / rate%`. At 8% → about 9 years.

### Difference between CI and SI
```
   For 2 years :  CI - SI = P r^2
   For 3 years :  CI - SI = P r^2 (3 + r)
```
**Example.** P = 10,000, r = 10%, 2 years → difference = `10000 × 0.01 = Tk 100`. Check: `2100 − 2000 = 100`. ✓

### SI vs CI — comparison
| Point | Simple interest | Compound interest |
|---|---|---|
| Interest is on | original principal only | principal + earlier interest |
| Yearly interest | same every year | grows every year |
| Formula | `P r t` | `P[(1 + r)^t − 1]` |
| Growth shape | straight line | curve (exponential) |
| 1st year | equal to CI | equal to SI |
| Used for | short loans, bank 120-day loans | savings, FDR, population |

### Mixed SI and CI
**Example (BB question).** A father divides Tk 25,000 between sons A and B. A invests at 8% compound, B at 10% simple. After 2 years B's interest is Tk 1,336 more than A's. Find A's share.
```
   Let A's share = x,  B's share = 25000 - x
   A's CI (2 yrs) = x[(1.08)^2 - 1] = 0.1664 x
   B's SI (2 yrs) = (25000 - x) × 0.10 × 2 = 0.2(25000 - x) = 5000 - 0.2x
   (5000 - 0.2x) - 0.1664x = 1336
   5000 - 0.3664x = 1336  ->  0.3664x = 3664  ->  x = 10,000
   A's share = Tk 10,000, B's share = Tk 15,000
```
Check: A's CI = 1664, B's SI = 3000, difference 1336 ✓.

**Variant (equal amounts).** If instead both final **amounts** are equal:
```
   x(1.08)^2 = y(1 + 0.10 x 2)
   1.1664 x = 1.2 y     ->     x/y = 1.2 / 1.1664 = 1.0288
```
So A must receive about **2.88% more** than B.

### Population growth — the same formula
Population growth uses the compound formula, with the growth rate written as a fraction.
**Example.** A country of 80 lakh has 30 births per 1000 people per year. Population after 3 years?
```
   r = 30/1000 = 0.03
   P = 80,00,000 x (1.03)^3 = 80,00,000 x 1.092727 = 87,41,816 (approx)
```
> This counts births only. If a death rate is also given, use the **net** rate (births − deaths).
Decrease (depreciation) uses `(1 − r)^t`: a machine worth Tk 1,00,000 losing 10% a year is worth `1,00,000 × 0.9^2 = 81,000` after 2 years.

### Splitting a loan at two rates
**Example.** A person borrows at 4% and at 6%; total loan `L` and total interest `I` are given.
```
   Let the 4% part be x, so the 6% part is (L - x).
   0.04x + 0.06(L - x) = I
   -0.02x = I - 0.06L    ->    x = (0.06L - I) / 0.02
```
Numeric example: L = Tk 10,000, yearly interest I = Tk 520.
```
   x = (600 - 520) / 0.02 = 4,000 at 4%   ->   6,000 at 6%
   Check: 160 + 360 = 520 ✓
```
This single equation solves every "two rates, one total" question.

| | **Simple interest** | **Compound interest** |
|---|---|---|
| Interest is paid on | **the original principal only** | **principal + accumulated interest** |
| Formula | **I = P·r·t / 100** | **A = P(1 + r/100)^t**, and **CI = A − P** |
| Growth | **linear** | **exponential** |

**The decision question is simply whether interest earns interest.** If it does, it is
compound.

**Compounded more than once a year:** divide the rate and multiply the time —
**A = P(1 + r/(100n))^(nt)**, where n = 2 for half-yearly and 4 for quarterly.

**Results worth memorising:**
- **CI − SI for 2 years = P(r/100)²** — this single formula answers a whole class of
  questions.
- For **3 years**, **CI − SI = P(r/100)² × (3 + r/100)**.
- Money **doubles** under simple interest when **rt = 100**.
- Under compound interest, the **doubling time ≈ 72/r years** (the rule of 72).

**Note that CI is always greater than SI for the same P, r and t beyond the first period**,
and that for **one year compounded annually the two are equal** — a detail examiners use to
catch careless candidates.
Deciding simple vs compound first is the only real decision in these questions.

### Common mistakes
- Using `r = 6` instead of `r = 0.06` in the formula (or mixing the two forms).
- Forgetting to convert days or months into **years** (120 days = 1/3 year with 360 days; 8 months = 2/3 year).
- Reporting the amount `A` when the question asked for the interest `I`, or the reverse.
- Using the yearly formula when interest compounds half-yearly — then `r` halves and `t` doubles.
- Reading "profit received" as the final amount.
- Applying CI to population but forgetting to subtract the death rate when given.

### Common exam traps & quick MCQ facts
- For 1 year (yearly compounding) CI = SI.
- CI − SI for 2 years = `P r²`.
- SI doubles a sum when `r × t = 100` (in %).
- Rule of 72 for CI doubling time.
- `1.08² = 1.1664`, `1.1³ = 1.331`, `1.03³ ≈ 1.0927`.
- Equal-gap amounts under SI → each gap is the same interest.
- 120 days at 6% → factor 0.02 (360-day year).
- Population growth and depreciation use the CI formula with `+r` or `−r`.
- Interest "per annum" (p.a.) = per year.
- Half-yearly compounding always gives a bit more than yearly.

### How to answer the previous questions
- **৮০ লক্ষ জনসংখ্যা, প্রতি হাজারে ৩০ জন জন্ম, ৩ বছর পর:** `80,00,000 × 1.03³` ≈ **87,41,816**.
- **120 days, Tk 360 interest at 6%:** **Tk 18,000** (360-day year).
- **৫ বছরে ১০,০০০ ও ১০ বছরে ১২,০০০ (সরল সুদ):** আসল **Tk 8,000** (rate 5%).
- **১২% হারে ২০০ টাকার মুনাফা ৯৬ টাকা:** **4 years**.
- **৪% ও ৬% দুটি ঋণ, মোট ঋণ ও মোট সুদ দেওয়া:** `x = (0.06L − I)/0.02` at 4%, rest at 6%.
- **"Interest related" (unknown):** decide SI or CI, write the formula, solve for the unknown.
- **Father's Tk 25,000, A 8% CI, B 10% SI, B's profit 1336 more:** A's share **Tk 10,000**.
- **৩০০ টাকার ৪ বছর + ৫০০ টাকার ৫ বছর সুদ = ১৪৮:** **4%**.

*Source: own knowledge*

**Previous MCQ questions:**
- **৮০ লক্ষ জনসংখ্যার একটি দেশে প্রতি হাজারে ৩০ জন মানুষ জন্মগ্রহণ করে। ৩ বছর পর দেশটির মোট জনসংখ্যা কত হবে?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1 (ET: BUET)]*
- **A man borrowed some money for 120 days. He asked the banker for the money and the banker charged Tk.360 interest @6% per annum. What was the amount heborrowed?** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)]*
- **কোন আসল ৫ বছরে সরল সুদে বৃদ্ধি পেয়ে ১০,০০০ টাকা এবং ১০ বছরে বৃদ্ধি পেয়ে ১২,০০০ টাকা হবে?** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 74 (ET: N/A)]*
- **১২% এর মুনাফা ২০০ টাকার মুনাফা ৯৬ টাকা হয় কত বছরে?** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 448]]*
- **A man borrowed some money for 120 days. He asked the banker for the money and the banker charged Tk. 360 interest @ 6% per annum. What is the amount he borrowed?[ একজন ব্যক্তি ১২০ দিনের জন্য কিছু টাকা ধার নিলেন। ব্যাংক 6% বার্ষিক হারে 360 টাকা সুদ চার্জ করল। তিনি কত টাকা ধার নিয়েছিলেন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 496]]*

**Previous Written questions:**
- **৮০ লক্ষ জনসংখ্যার একটি দেশে প্রতি হাজারে ৩০ জন মানুষ জন্মগ্রহণ করে। ৩ বছর পর দেশটির মোট জনসংখ্যা কত হবে?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1368 (ET: BUET)]*
- **একজন ৪% ও ৬% সুদে দুটি ঋণ নিয়েছে। মোট ঋণ এবং মোট সুদের মান দেওয়া আছে। ৪% ও ৬% হারে নেওয়া ঋণের পরিমাণ কত ছিল? [সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 239]]*
- **Math: Interest realated** *[Combined Bank Assistant Programmer 09.02.2024 compact it 299 (ET: BIBM)]*
- **A father has divided his property between his two sons A and B. A invests the amount at a compound profit of 8\% p.a. B invests the amount of 10\% p.a. simple profit. At the end of 2 years, the profit received by B is Taka 1336 more than the interest received by A. Find A's share in the fathers property of Taka 25000.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 446 (ET: BIBM)]*
- **৪. একই হার সুদে ৩০০ টাকার ৪ বছরের সুদ এবং ৫০০ টাকার ৫ বছরের সুদ একতে ১৪৮ টাকা হলে, শতকনা বার্ষিক সুদের হার কত?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 946 (ET: N/A)]*

## Number Series, Sequences & Progressions (7, 3)

### What this topic is about
- A **sequence (অনুক্রম)** is a list of numbers that follow a rule: 2, 4, 6, 8, ...
- A **series (ধারা)** is the **sum** of a sequence: 2 + 4 + 6 + 8 + ...
- A **progression** is a sequence with a simple fixed rule: add the same number (AP) or multiply by the same number (GP).
- Real-life analogy: saving Tk 100 more every month (100, 200, 300, ...) is an AP; a bacteria colony doubling every hour (1, 2, 4, 8, ...) is a GP.

### Arithmetic progression (AP / সমান্তর ধারা)
A sequence where each term is the previous one plus a fixed **common difference** `d`.
```
   nth term :  a_n = a + (n - 1)d
   Sum      :  S_n = (n/2)[ 2a + (n - 1)d ]
            :  S_n = (n/2)(first + last)
   Number of terms : n = (last - first)/d + 1
   d = (any term) - (term before it)
```
Symbols: `a` = first term, `d` = common difference, `n` = **position / number of terms**, `a_n` = nth term, `S_n` = sum of the first n terms.

**Useful AP facts**
- Middle term of three numbers in AP: `b = (a + c)/2` (arithmetic mean).
- Three numbers in AP: take them as `a − d, a, a + d` (sum = 3a).
- Average of an AP = (first + last)/2.

**Example.** In 5, 8, 11, 14, … which term is 383?
```
   a = 5, d = 3
   383 = 5 + (n-1)3  ->  378 = 3(n-1)  ->  n = 127th term
```
**Example.** How many terms in 5, 8, 11, …, 50?
```
   n = (50 - 5)/3 + 1 = 15 + 1 = 16 terms
```
**Example.** `9 + 7 + 5 + …` sums to −144. Find `n`.
```
   a = 9, d = -2
   -144 = (n/2)[18 + (n-1)(-2)] = (n/2)(20 - 2n) = n(10 - n)
   n^2 - 10n - 144 = 0  ->  (n - 18)(n + 8) = 0  ->  n = 18
```
(n = −8 is rejected because the number of terms cannot be negative.)

**Example (find the 20th term).** 3, 7, 11, ... → `a_20 = 3 + 19 × 4 = 79`.

### Standard sums (memorise)
```
   1 + 2 + 3 + ... + n          = n(n + 1) / 2
   1 + 3 + 5 + ... (first n odd) = n^2
   2 + 4 + 6 + ... (first n even)= n(n + 1)
   1^2 + 2^2 + ... + n^2        = n(n+1)(2n+1) / 6
   1^3 + 2^3 + ... + n^3        = [ n(n+1)/2 ]^2
```
**Example.** Sum of the first `n` odd natural numbers = **n²**. (1=1, 1+3=4, 1+3+5=9 …) In Bangla: প্রথম n (বা ক) সংখ্যক বিজোড় স্বাভাবিক সংখ্যার সমষ্টি = **n²** (বা ক²).
Proof by AP: `a = 1`, `d = 2`, `S = (n/2)[2 + (n−1)2] = (n/2)(2n) = n²`.

**Example.** `1 + 2 + … + 30 = 30 × 31 / 2 = 465`.
**Example.** `1² + 2² + … + 7² = 7 × 8 × 15 / 6 = 140`.
**Example.** `1³ + 2³ + ... + 5³ = (5 × 6/2)² = 15² = 225`.
**Example.** Six family members pay their membership numbers 1 to 6 → `6 × 7 / 2 = 21`.

**Example.** `99 + 98 + 97 + … + 40`.
```
   Sum(1..99) - Sum(1..39) = 4950 - 780 = 4170
   Or: n = 99 - 40 + 1 = 60 terms, S = (60/2)(99 + 40) = 30 x 139 = 4170
```

### Geometric progression (GP / গুণোত্তর ধারা)
Each term is the previous one **multiplied** by a fixed ratio `r`.
```
   nth term : a_n = a r^(n-1)
   Sum      : S_n = a(r^n - 1)/(r - 1)   for r != 1
   Infinite sum (|r| < 1) : S = a / (1 - r)
   Geometric mean of a and c : b = sqrt(ac)
```
Symbols: `a` = first term, `r` = common ratio = (any term) ÷ (term before it).

**Example.** 3, 6, 12, ... → 8th term = `3 × 2^7 = 384`; sum of 8 terms = `3(2^8 − 1)/(2 − 1) = 765`.
**Example (infinite).** `1 + 1/2 + 1/4 + ... = 1/(1 − 1/2) = 2`.
**Example (recurring decimal).** `0.333... = 3/10 + 3/100 + ... = (3/10)/(1 − 1/10) = 1/3`.

### AP vs GP — comparison
| Point | AP | GP |
|---|---|---|
| Rule | add `d` | multiply by `r` |
| nth term | `a + (n−1)d` | `a r^(n−1)` |
| Sum | `(n/2)(first + last)` | `a(r^n − 1)/(r − 1)` |
| Mean of neighbours | arithmetic mean `(a+c)/2` | geometric mean `sqrt(ac)` |
| Example | 2, 5, 8, 11 | 2, 6, 18, 54 |
| Grows | linearly | exponentially |

### The "trees along a road" pattern
Objects planted at equal gaps along a line:
```
   number of gaps = number of objects - 1     (open line, both ends planted)
   number of gaps = number of objects         (closed loop, e.g. around a field)
```
**Example.** 201 trees on a 2 km road → 200 gaps → gap = `2000/200 = 10 m`.
On a 50 km road with the same gap: `50000/10 = 5000` gaps → **5001 trees**.

### Spotting the pattern in a series MCQ
```
   1. Take the differences between consecutive terms.
      Constant difference        -> AP
   2. Take the ratios.
      Constant ratio             -> GP
   3. Second differences constant -> quadratic (n^2 type)
   4. Check for squares, cubes, primes, alternate patterns
```
Common "missing number" patterns:
| Series | Rule | Next |
|---|---|---|
| 2, 6, 12, 20, 30 | `n(n+1)` | 42 |
| 1, 4, 9, 16, 25 | squares | 36 |
| 1, 8, 27, 64 | cubes | 125 |
| 2, 3, 5, 7, 11 | primes | 13 |
| 1, 1, 2, 3, 5, 8 | Fibonacci (add last two) | 13 |
| 3, 5, 9, 17, 33 | `×2 − 1` | 65 |
| 1, 3, 2, 6, 3, 9 | two series alternate | 4 |

| Pattern in the series | Type | Formula |
|---|---|---|
| **constant difference** | **AP** | **aₙ = a + (n−1)d**; **Sₙ = n/2[2a + (n−1)d] = n/2(a + l)** |
| **constant ratio** | **GP** | **aₙ = ar^(n−1)**; **Sₙ = a(rⁿ−1)/(r−1)**; **S∞ = a/(1−r)** for \|r\| < 1 |
| reciprocals form an AP | **HP** | work with the reciprocals as an AP |
| differences of differences constant | quadratic | fit **an² + bn + c** |

**The method is mechanical: take the differences. Constant → AP. Not constant → take the
ratios. Constant → GP. Neither → take the second differences, or look for squares, cubes,
primes or an alternating pattern.**

**Standard sums worth knowing:**
- **1 + 2 + … + n = n(n+1)/2**
- **1² + 2² + … + n² = n(n+1)(2n+1)/6**
- **1³ + 2³ + … + n³ = [n(n+1)/2]²** — the square of the first sum
- sum of the first n **odd** numbers = **n²**; first n **even** = **n(n+1)**

**Means:** **AM = (a+b)/2**, **GM = √(ab)**, **HM = 2ab/(a+b)**, and always
**AM ≥ GM ≥ HM**, with **GM² = AM × HM**.
Differences first, ratios second — that order identifies almost every exam series.

### Common mistakes
- Using `n` as the last term instead of the position. In `a + (n−1)d`, `n` is the **position**.
- Counting objects instead of gaps in "trees / poles / fence" problems.
- Forgetting `+1` in `n = (last − first)/d + 1`.
- Using the AP sum formula on a GP.
- Sign error when `d` is negative (9, 7, 5 → d = −2).
- Forgetting that "first n odd numbers" sum to n², not `n(n+1)/2`.

### Common exam traps & quick MCQ facts
- Sum 1..n = `n(n+1)/2`; 1..30 = 465; 1..100 = 5050.
- Sum of first n odd numbers = `n²`; first n even = `n(n+1)`.
- Sum of squares 1..7 = 140; 1..10 = 385.
- Sum of cubes = (sum of numbers)².
- Number of terms = `(last − first)/d + 1`.
- Infinite GP converges only if `|r| < 1`.
- 201 trees → 200 gaps.
- AM ≥ GM for positive numbers.
- In an AP, the sum of terms equidistant from both ends is constant.

### How to answer the previous questions
- **প্রথম n (বা ক) সংখ্যক বিজোড় স্বাভাবিক সংখ্যার সমষ্টি:** **n²** (ক²).
- **১ থেকে ৩০ পর্যন্ত যোগফল:** **465**.
- **1² + 2² + ... + 7²:** **140**.
- **201 trees on 2 km → trees on 50 km:** gap 10 m → **5001 trees**.
- **5 + 8 + 11 + 14 ... which term is 383:** **127th**.
- **Six members pay 1 to 6:** **21**.
- **Number of terms in 5, 8, ..., 50:** **16**.
- **9 + 7 + 5 + ... = −144, n:** **18**.
- **৯৯ + ৯৮ + ... + ৪০:** **4170**.

*Source: own knowledge*

**Previous MCQ questions:**
- **প্রথম n সংখ্যক বিজোড় স্বাভাবিক সংখ্যার সমষ্টি কত?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1 (ET: BUET)]*
- **১ থেকে ৩০ পর্যন্ত সংখ্যাসমূহের যোগফল কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*
- **1^2 + 2^2 + 3^2 + ................ + 7^2 ধারাটির সমষ্টি কত?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 9 (ET: BIBM)]*
- **On a2 km road, a total of 201 trees are planted on the side of the road at equal distances. How many such trees will be planted on a 50 km road such that the distance between two consecutive trees is the same as that of the consecutive trees on the 2 km road?** *[Combined Bank Officer (IT) 04.10.2024 compact it 10 (ET: BIBM)]*
- **Of the series 5+8+11+14 ________ which term is 383?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 133 (ET: N/A)]*
- **If each of the six members of a family gives money as per their membership number, then what will be the total amount?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*
- **In the given AP series find the number of items 5,8,11,14,17,20, .......,50** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)]*

**Previous Written questions:**
- **প্রথম ক সংখ্যক বিজোড় স্বাভাবিক সংখ্যার সমষ্টি কত?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1368 (ET: BUET)]*
- **9+7+5+.......ধারাটির যোগফল -১৪৪ হলে, n = কত?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*
- **৯৯ + ৯৮ + ৯৭ + ------+৪০ = কত?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*

## Speed, Time, Distance, Trains & Boats (6, 4)

### What this topic is about
- **Speed (গতিবেগ)** tells how fast something moves = distance covered per unit time.
- **Distance (দূরত্ব)** = how far; **time (সময়)** = how long.
- Special versions of the same idea: **trains** (the train itself has length), **boats** (the river current helps or fights), **relative speed** (two moving objects).
- Real-life analogy: a bus at 60 km/h covers 60 km in 1 hour, 30 km in half an hour. Double the time → double the distance.

### The base formula
```
   Distance = Speed x Time        Speed = Distance / Time       Time = Distance / Speed

   km/h  ->  m/s  :  multiply by 5/18
   m/s   ->  km/h :  multiply by 18/5
```
Why 5/18: 1 km/h = 1000 m / 3600 s = 5/18 m/s.

**Quick conversions:** 18 km/h = 5 m/s, 36 km/h = 10 m/s, 45 km/h = 12.5 m/s, 54 km/h = 15 m/s, 72 km/h = 20 m/s, 90 km/h = 25 m/s.

**Proportion facts (use them to skip algebra):**
- Same time → distance ∝ speed.
- Same distance → time ∝ 1/speed (speed ratio 3:4 → time ratio 4:3).
- Same speed → distance ∝ time.

### Average speed
```
   Average speed = TOTAL distance / TOTAL time
```
**Never** average the two speeds directly. For equal distances at speeds `u` and `v`:
```
   Average speed = 2uv / (u + v)          (harmonic mean)
```
**Example.** 300 km at 100 km/h one way; the average for the whole trip is 120 km/h. Find the return speed.
```
   Total distance = 600 km,  total time = 600/120 = 5 h
   Time out = 300/100 = 3 h   ->   time back = 2 h
   Return speed = 300/2 = 150 km/h
```
Check with the formula: `2·100·150/250 = 120` ✓.

### Trains
A train must cover its **own length** as well as the object's length.
```
   Passing a pole / man / signal post : distance = length of train
   Passing a platform, bridge, tunnel : distance = train + platform
   Two trains passing each other      : distance = L1 + L2, speed = relative speed
```
**Example.** Train 170 m long at 63 km/h crosses a bridge in 30 s.
```
   63 km/h = 63 x 5/18 = 17.5 m/s
   Distance = 17.5 x 30 = 525 m
   Bridge = 525 - 170 = 355 m
```
**Example.** Train 220 m at 45 km/h crossing a 260 m tunnel.
```
   45 km/h = 12.5 m/s ,  distance = 220 + 260 = 480 m
   Time = 480 / 12.5 = 38.4 s
```
**Example (two trains).** Trains of 100 m and 150 m run in opposite directions at 40 and 50 km/h.
```
   Relative speed = 90 km/h = 25 m/s,  distance = 250 m
   Time to cross each other = 250/25 = 10 s
```

### Relative speed
```
   Same direction     : relative speed = u - v
   Opposite direction : relative speed = u + v
   Time to meet       = gap / relative speed
```
**Example.** Two trucks 300 km apart move towards each other; A does 50 km/h and B does 50 km/h (equal speeds).
```
   Relative speed = 100 km/h   ->   time = 300/100 = 3 hours
```
> If only A's speed is given, the question is incomplete — say so and state the formula `t = 300/(50 + v)`. "Constant speed" for both with equal speeds is the usual intended reading → **3 hours** (verify the options).

**Example (chase).** A thief runs at 8 km/h; a police officer starts 1 km behind at 10 km/h. Time to catch = `1/(10 − 8) = 0.5 h`.

### Boats and streams
```
   Downstream speed (stream helping) : D = b + s
   Upstream speed   (against stream) : U = b - s

   Boat speed in still water : b = (D + U)/2
   Stream speed              : s = (D - U)/2
```
Symbols: `b` = speed of boat in still water, `s` = speed of stream (current), `D` = downstream speed, `U` = upstream speed.

**Example.** A man rows at 5 km/h in still water and 3.5 km/h against the current.
```
   s = 5 - 3.5 = 1.5 km/h
   Downstream = 5 + 1.5 = 6.5 km/h
```
**Example.** 24 km upstream in 6 h, downstream in 4 h.
```
   U = 24/6 = 4 km/h,  D = 24/4 = 6 km/h
   s = (6 - 4)/2 = 1 km/h,  b = 5 km/h
```
**Example.** Boat covers 143 km upstream in 13 h and downstream in 11 h.
```
   U = 143/13 = 11 km/h ,  D = 143/11 = 13 km/h
   b = (13 + 11)/2 = 12 km/h ,  s = (13 - 11)/2 = 1 km/h
```
**Example.** Boat 15 km/h, stream 5 km/h, travel 30 km and return.
```
   Down = 20 km/h -> 30/20 = 1.5 h
   Up   = 10 km/h -> 30/10 = 3.0 h
   Total = 4.5 hours
```
**Example.** A boat goes 15 km upstream and 22 km downstream in 5 hours. With `b` and `s` unknown this gives one equation in two unknowns:
```
   15/(b - s) + 22/(b + s) = 5
```
A second condition is needed for a unique answer — if the paper gives only this, state the equation and any assumption you make. This is half of the classic question "30 km up + 44 km down in 10 h; 40 km up + 55 km down in 13 h", whose answer is `U = 5`, `D = 11` → `b = 8`, **s = 3 km/h**. Check: `15/5 + 22/11 = 3 + 2 = 5` ✓ (verify the missing second condition).

Solving the two-equation version: let `p = 1/U`, `q = 1/D`.
```
   30p + 44q = 10
   40p + 55q = 13
   Multiply 1st by 4, 2nd by 3:  120p + 176q = 40 ; 120p + 165q = 39
   Subtract: 11q = 1 -> q = 1/11 -> D = 11
   30p = 10 - 4 = 6 -> p = 1/5 -> U = 5
```

### Late departure problems
**Example.** A plane starts 30 minutes late for a 1500 km trip and must still arrive on time by raising its speed by 250 km/h.
```
   Let usual speed = v.
   1500/v - 1500/(v + 250) = 1/2
   1500 × 250 × 2 = v(v + 250)
   v^2 + 250v - 750000 = 0
   (v + 1000)(v - 750) = 0  ->  v = 750 km/h
```
Usual (scheduled) speed = **750 km/h**; speed actually flown during the journey = 750 + 250 = **1000 km/h**. Read which one the question asks. Check: 1500/750 = 2 h, 1500/1000 = 1.5 h, difference 0.5 h ✓.

### Circular track
- Two runners on a circular track of length L, speeds u and v.
- Same direction: they meet every `L/(u − v)`; opposite direction: every `L/(u + v)`.

| Situation | Rule |
|---|---|
| basic | **Distance = Speed × Time** |
| unit change | **1 km/h = 5/18 m/s**; **1 m/s = 18/5 km/h** |
| train passing a **pole** | distance = **length of the train** |
| train passing a **platform/bridge** | distance = **train length + platform length** |
| two trains **opposite** directions | relative speed = **a + b** |
| two trains **same** direction | relative speed = **a − b** |
| boat **downstream** | **b + s** |
| boat **upstream** | **b − s** |

**From the two boat speeds:** **boat speed = (down + up)/2** and
**stream speed = (down − up)/2**.

**Average speed over equal DISTANCES is the harmonic mean: 2ab/(a + b)** — the single most
common trap in this topic, since (a + b)/2 applies only when the **times** are equal.

**Other standard results:** if the speed ratio is **a : b** over the same distance, the
**time ratio is b : a** (inverse). If two bodies start from A and B towards each other and
after meeting take **t₁** and **t₂** to finish, then **speed ratio = √t₂ : √t₁**.

**Always convert units first** — mixing km/h with metres and seconds is the most frequent
arithmetic error here.
Convert units first, then pick the right distance — that is where most marks are lost.

### Comparison of situations
| Situation | Distance to use | Speed to use |
|---|---|---|
| Train passes pole | train length | train speed |
| Train passes platform | train + platform | train speed |
| Two trains, opposite | sum of lengths | `u + v` |
| Two trains, same direction | sum of lengths | `u − v` |
| Boat downstream | given | `b + s` |
| Boat upstream | given | `b − s` |

### Common mistakes
- Averaging two speeds by adding and halving (only correct when the **times** are equal).
- Forgetting the train's own length when it crosses a bridge.
- Mixing km/h with metres and seconds.
- Swapping upstream and downstream.
- Writing 30 minutes as 30 instead of 1/2 hour.
- Giving the usual speed when the question asks the increased speed (or the reverse).

### Common exam traps & quick MCQ facts
- km/h × 5/18 = m/s; 63 km/h = 17.5 m/s; 45 km/h = 12.5 m/s.
- Equal distances → average speed `2uv/(u+v)`.
- Still-water speed = average of D and U; stream = half their difference.
- Opposite directions → add speeds; same direction → subtract.
- Train + bridge distance includes the train length.
- If speed ratio is a:b, time ratio is b:a (same distance).
- 100 km/h one way, 150 km/h back → average 120 km/h.
- "Against the current" = upstream.

### How to answer the previous questions
- **Rows 5 km/h still, 3.5 km/h against current → along current:** **6.5 km/h**.
- **300 km at 100 km/h, whole-trip average 120:** return **150 km/h**.
- **24 km against stream in 6 h, with stream in 4 h → stream speed:** **1 km/h**.
- **170 m train at 63 km/h passes bridge in 30 s:** bridge **355 m**.
- **Trucks 300 km apart, 50 km/h each, towards each other:** **3 hours** (formula `300/(50 + v)` if B's speed differs).
- **220 m train at 45 km/h through 260 m tunnel:** **38.4 s**.
- **15 km up + 22 km down in 5 h → stream speed:** equation `15/(b−s) + 22/(b+s) = 5`; with the classic second condition → **3 km/h** (verify).
- **143 km up in 13 h, down in 11 h → still water speed:** **12 km/h**.
- **Plane 30 min late, 1500 km, speed +250:** usual **750 km/h**, actual flight **1000 km/h**.
- **নৌকা ১৫, স্রোত ৫, ৩০ কিমি গিয়ে ফিরে আসা:** **4.5 ঘণ্টা**.

*Source: own knowledge*

**Previous MCQ questions:**
- **If a man rows at 5km/hr in still water and 3.5 km/hr against the current, find his rate along the current.** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 133 (ET: N/A)]*
- **A train went 300 km from city X to city Y at an average speed of 100 km/h. At what speed did it travel on the way back if its average speed for the whole trip was 120 km/h.** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*
- **A boat sailing against a stream of river takes 6 hours to travel 24 kms, while sailing with the stream it takes 4 hours to travel the same distance. What is the speed of the stream?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*
- **Length of a train is 170 meters and speed of train is 63 km/hour. This train can pass a bridge in 30 seconds, then find the length of the bridge.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 109 (ET: N/A)]*
- **Two trucks 300 km away are travelling towards each other with a constant speed. Truck A is moving at a constant speed of 50 km/h. How long does it take for them to meet?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 123 (ET: N/A)]*
- **A train 220 m long is moving at 45km/h. The time taken by the train to cross a tunnel 260m long. Is** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*

**Previous Written questions:**
- **A boat travels 15 km upstream and 22 km downstream in 5 hr. find out the speed of the stream.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 312 (ET: BIBM)]*
- **A boat covers 143 km upstream in 13 hours and the same distance downstream in 11 hours. What is the speed (in km/hr) of the boat in still (without stream) water?** *[BARC Programmer 04.08.2023 compact it 597 (ET: N/A)]*
- **An aeroplane started 30 minutes later than the scheduled time from a place 1500 km away from its destination. To reach the destination at the scheduled time the pilot had to increase the speed by 250 km/h. What was the speed of the aeroplane per hour during the journey?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 559 (ET: BIBM)]*
- **নৌকার গতিবেগ ঘন্টায় ১৫কিমি ও স্রোতের গতিবেগ ঘন্টায় ৫কিমি। ৩০কিমি গিয়ে ফিরে আসতে মোট সময় কত?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 923 (ET: N/A)]*

## Analytical Reasoning, Puzzles & Magic Squares (5, 4)

### What this topic is about
- **Analytical reasoning** = solving a problem using only the given facts and careful logic, not formulas.
- Exams mix several small families: direction sense, weighing (balance) puzzles, syllogism, verbal analogy, order and ranking, seating arrangement, knights and knaves, magic squares and number-placement puzzles.
- Real-life analogy: a detective. He writes every clue down, fixes what is certain first, and throws away every possibility that breaks a clue.
- Golden rule for all of them: **draw it**. A picture (path, circle, grid, Venn) turns a confusing paragraph into simple bookkeeping.

### General method (works for every puzzle)
1. Read the whole question once; list every condition as a short line (`D = A + 2`, `E between F and G`).
2. Draw the frame: a compass, a circle of seats, a row, a grid or Venn circles.
3. Fix the **most constrained** item first (the person named in most clues, the corner that appears in two sides).
4. Apply the other conditions one by one. Write alternatives as Case 1 / Case 2 when a clue allows two places.
5. Delete any case that breaks a condition.
6. Check the final answer against **every** condition again.

| Step | What to do |
|---|---|
| 1 | **Draw it** — a path, a circle for seating, a grid for matching |
| 2 | **Fix the most constrained item first** — the clue with the fewest possibilities |
| 3 | Use a **grid of ✓ and ✗** for matching puzzles, filling in what is ruled **out** |
| 4 | **Re-read every clue after each deduction** — a clue that gave nothing before may now resolve |

**Starting from the most restrictive clue is what turns a long puzzle into a short one** —
beginning with a vague clue forces you to branch into many cases.

**Direction sense:** facing **north**, a right turn faces **east**, then **south**, then
**west**. The net displacement is found with **Pythagoras**. Remember that at **sunrise the
shadow falls west** and at **sunset it falls east**.

**Blood relations:** draw a family tree with **□ for male, ○ for female**, a horizontal
line for marriage and a vertical line for a child. Work **from the speaker outwards**,
and note that “*X’s father’s only son*” means X himself when X is male.

**Magic square:** every row, column and diagonal sums to the same **magic constant**
**= n(n² + 1)/2**. For a **3×3** square of 1-9 the constant is **15**, and the **centre
must be 5** — which is the fastest way to start one.

**Seating in a circle:** decide first whether people face **inward** (then left/right are
reversed from your view) or **outward**.
Drawing and fixing the most-constrained element first turns reasoning puzzles into bookkeeping.

### Direction sense
Draw the path on paper. North is up, east is right. Cancel opposite movements, then use Pythagoras for the straight-line distance.
```
              N
              |
        W ----+---- E
              |
              S
   Turning RIGHT from North -> East, from East -> South,
           from South -> West, from West -> North (clockwise)
   Turning LEFT is anticlockwise.
   NE, NW, SE, SW sit exactly halfway (45 degrees) between two main directions.
```
**Example 1.** 5 m north, 3 m east, 2 m south.
```
   North-south : 5 - 2 = 3 m north
   East-west   : 3 m east
   Distance = sqrt(3^2 + 3^2) = 3 sqrt2 = 4.24 m (approx)
   Direction from start: North-East
```
**Example 2.** A man walks 10 km east, turns left and walks 6 km, turns left again and walks 18 km. Where is he?
```
   East 10, then left = North 6, then left = West 18
   East-west : 10 - 18 = 8 km West
   North     : 6 km
   Distance = sqrt(8^2 + 6^2) = sqrt(100) = 10 km, towards North-West
```
- Shadow trick: in the **morning** the sun is in the east, so shadows fall to the **west**; in the evening shadows fall to the east.

### Weighing puzzles (balance scale)
A balance gives **three** outcomes (left heavier, right heavier, equal), so each weighing splits the items into 3 groups.
```
   With k weighings you can find the odd item among up to 3^k items
   (when you already know the odd one is HEAVIER, or already know it is LIGHTER)
   3^1 = 3, 3^2 = 9, 3^3 = 27, 3^4 = 81

   Minimum weighings = smallest k with 3^k >= n
```
**Example 3.** 8 balls, one heavier. `3^2 = 9 ≥ 8`, so **2 weighings** are enough.
```
   Weighing 1 : 3 vs 3   (2 kept aside)
       balanced   -> the heavy ball is in the remaining 2
       unbalanced -> it is in the heavier group of 3
   Weighing 2 : compare 1 vs 1 from that group of 2 or 3
       (with 3 balls: weigh 1 vs 1; if equal, the third is heavy)
```
- Common wrong answer: **3** weighings (by halving 8 → 4 → 2 → 1). Halving ignores the "equal" outcome.
- 9 balls, one heavy → still **2**. 27 balls → **3**.
- Famous 12-coin problem (odd coin may be heavier OR lighter, and you must say which): **3** weighings (verify the general formula `(3^k − 3)/2 ≥ n` for the "unknown heavier/lighter" case).

### Syllogism
A **syllogism** draws a conclusion from two given statements (premises).
```
   All birds have beaks.        (major premise)
   All sparrows are birds.      (minor premise)
   Therefore all sparrows have beaks.   (conclusion)
```
Use Venn circles: draw the premises, then check whether the conclusion **must** follow. A conclusion that is merely *possible* is not valid.

| Statement | Venn picture | Valid conversion |
|---|---|---|
| All A are B | circle A fully inside B | Some B are A |
| No A is B | A and B do not touch | No B is A |
| Some A are B | circles overlap | Some B are A |
| Some A are not B | part of A outside B | no conversion |

Rules of thumb:
- All + All → All (`All A are B, All B are C → All A are C`).
- All + No → No (`All A are B, No B is C → No A is C`).
- Some + All → Some (`Some A are B, All B are C → Some A are C`).
- Two "Some" premises → **no definite conclusion**.
- Two negative premises → no definite conclusion.

Common invalid pattern (converse error):
```
   All A are B.  ->  does NOT give  All B are A.
   (All sparrows are birds, but not all birds are sparrows.)
```
- Other reasoning words exams use: **deduction** (general rule → particular case, like the bird example), **induction** (many particular cases → general rule), **analogy** (similar relation), **fallacy** (an error in reasoning).

### Verbal analogy
Find the **relationship** in the first pair, make a sentence of it, then test each option with the same sentence.
```
   OATH : PROMISE
   Sentence: "An oath is a solemn (formal, serious) kind of promise."
   Look for a pair where the first word is a stronger / more formal version of the second.
   Good fits: VOW : PLEDGE, DECREE : ORDER, ROAR : SOUND (verify against the actual options)
```
Common relationship types:

| Type | Example |
|---|---|
| Synonym | big : large |
| Antonym | hot : cold |
| Part – whole | page : book |
| Worker – tool | carpenter : saw |
| Cause – effect | virus : disease |
| Degree / intensity | warm : hot, like : love |
| Type of | sparrow : bird |
| Product – raw material | bread : flour |
| Young one | cow : calf |

Trap: the order matters. If the stem is `part : whole`, an option `whole : part` is wrong.

### Order and ranking
Write the given comparisons as one chain.
**Example 4.** M is older than N but younger than O.
```
   N < M < O        (in age)
   So: n < m < o
```
Anything not implied by the chain is unknown — do not assume it.

Rank formulas (row of people):
```
   Total = (rank from left) + (rank from right) - 1
   Rank from right = Total - rank from left + 1
```
Example: Rahim is 7th from the left and 12th from the right → total = 7 + 12 − 1 = **18**.

### Seating arrangement
**Linear (row):** decide which way the people face. Facing north → their right is your right (east).

**Circular (facing centre):**
```
   1. Draw the circle and mark the seats.
   2. Fix ONE person first (the one with the most information).
   3. Facing the centre: "right" = anticlockwise, "left" = clockwise
      (as seen from above). Decide the convention once and keep it.
   4. "Two seats to the right" means skip one seat.
   5. Fill in only what is forced; keep alternatives as Case 1 / Case 2.
```
- With `n` people around a round table, the number of different arrangements is `(n − 1)!` (only relative position matters).

**Worked example (the PGCB cap puzzle).** A–G sit in a circle; colours red/blue/green; A green, C blue, E red; D two seats right of A; C two seats left of B; E between F and G; neighbours never share a colour.
```
   Number the seats 0..6 going one way round. Put A at 0, so D is at 2.
   Free seats: 1, 3, 4, 5, 6 for B, C, E, F, G.
   F-E-G need three seats in a row  ->  {3,4,5} or {4,5,6}.
   Seat 1 must then hold B or C.
     Case 1: C = 1, B = 3, and F/E/G = 4,5,6 (E at 5)
     Case 2: B = 1, C = 6, and F/E/G = 3,4,5 (E at 4)
   Now colour with the rule "neighbours differ":
     Case 1 order: A(g) C(b) D  B  F/G  E(r)  G/F
       seat 6 sits between E(red) and A(green) -> must be BLUE
       D sits between C(blue) and B -> green or red, and so on.
```
- Seven seats in a circle with 3 colours leave more than one valid colouring with only these clues, so write the case table, apply "neighbours differ" to each seat, and state every forced colour (for example the person between E and A must wear **blue**). If the exam version had an extra clue, it decides the remaining seats (verify the original wording).
- Note: an odd circle (7 seats) can never be coloured with only 2 colours, which is why a third colour is needed.

### Knights and knaves
A classic logic puzzle (made famous by Raymond Smullyan):
- **Knights** always tell the truth.
- **Knaves** always lie.

Method: assume a person is a knight, follow the consequences, and see whether anything contradicts. If it does, the person is a knave. Then check the other case too.
```
   A says: "I am a knave."
   If A is a knight, the sentence is true, so A is a knave - contradiction.
   If A is a knave, the sentence is false, so A is not a knave - contradiction.
   -> No inhabitant can say this. The statement is impossible.
```
**Example 5.** A says: "We are both knaves." What are A and B?
```
   Suppose A is a knight -> statement true -> A is a knave. Contradiction.
   So A is a knave -> statement false -> NOT both knaves.
   A is a knave, so B must be a KNIGHT.
   Answer: A = knave, B = knight.
```
**Example 6.** A says: "B is a knave." B says: "A and I are the same type."
```
   Try A knight -> B is a knave -> B's statement is a lie -> A and B differ. Consistent.
   Try A knave  -> B is a knight -> B's statement true -> A and B same. But A knave, B knight. Contradiction.
   Answer: A = knight, B = knave.
```
- Truth-table link: knight/knave puzzles are propositional logic. Let `p` = "A is a knight"; then "A says S" means `p ↔ S`.
- The useful general result: nobody on the island can say "I am a knave". Anybody can say "I am a knight".

### Magic squares
A **magic square** of order `n` holds the numbers `1` to `n²` once each, and every row, column and main diagonal adds to the same **magic constant** (magic number, ম্যাজিক সংখ্যা).
```
   Magic constant M = n (n^2 + 1) / 2
      n   = order (number of rows = number of columns)
      n^2 = how many numbers are used (1 to n^2)
   Why: total of 1..n^2 = n^2(n^2+1)/2, shared equally by n rows.

   n = 3 -> 3(9+1)/2  = 15
   n = 4 -> 4(16+1)/2 = 34
   n = 5 -> 5(25+1)/2 = 65
   n = 6 -> 6(36+1)/2 = 111
```
The 3×3 magic square (magic number **15**), with 5 always at the centre:
```
       +---+---+---+
       | 2 | 7 | 6 |
       +---+---+---+
       | 9 | 5 | 1 |
       +---+---+---+
       | 4 | 3 | 8 |
       +---+---+---+
```
- Centre of a 3×3 square = middle number = `(n² + 1)/2` = 5. Even numbers sit in the corners, odd numbers on the edges.
- Siamese (de la Loubère) method for odd `n`: put 1 in the middle of the top row; move one up and one right (wrapping around); if that cell is full, move one down instead.
- No magic square of order 2 exists.
- If the square uses other numbers (e.g. a starting number `a` and step `d`), magic constant = (sum of all entries) / n.

### Number-placement puzzles
**Example 7.** Place 1–9 on a triangle (4 numbers per side, corners shared) so that each side adds to 17.
```
   1. Each CORNER belongs to two sides, so corners are counted twice.
   2. Sum of all three sides = 45 + (sum of corners) = 3 x 17 = 51
   3. So the corners must add to 51 - 45 = 6  ->  corners are 1, 2, 3
   4. Middle pairs needed:
        side with corners 1 and 3 : 17 - 4 = 13
        side with corners 1 and 2 : 17 - 3 = 14
        side with corners 2 and 3 : 17 - 5 = 12
      from the numbers 4..9 (sum 39 = 13 + 14 + 12, good)
   5. 13 = 4 + 9,  14 = 6 + 8,  12 = 5 + 7
```
```
                1
              4   6
            9       8
          3   7   5   2

   Side 1-4-9-3 = 17,  side 1-6-8-2 = 17,  side 3-7-5-2 = 17
```
The "corners counted twice" idea solves every puzzle of this family (same for 1–6 with side sum 9, 10, 11 or 12).

### Comparison: which tool for which puzzle
| Puzzle family | Key tool | Typical trap |
|---|---|---|
| Direction | cancel opposites + Pythagoras | turning left/right wrongly |
| Weighing | groups of 3, `3^k ≥ n` | halving instead of thirds |
| Syllogism | Venn circles | accepting a "possible" conclusion |
| Analogy | make a sentence of the relation | reversed order |
| Ranking | one chain, `L + R − 1` | assuming unknown order |
| Seating | fix one, then cases | left/right in a circle |
| Knights/knaves | assume and look for contradiction | checking only one case |
| Magic square | `n(n²+1)/2` | using `n²` instead of `n` in the formula |
| Number placement | corners counted twice | trying random numbers |

### Common mistakes
- Assuming extra information that the puzzle never stated.
- In syllogisms, accepting a conclusion that is only possible, not forced.
- Mixing up left and right in circular seating (decide the viewpoint once and stick to it).
- Forgetting that corners are double-counted in border-sum puzzles.
- Weighing puzzles: dividing into 2 groups instead of 3.
- Magic constant for n = 3 written as 45 (that is the total of all nine numbers, not one row).

### Common exam traps & quick MCQ facts
- Magic constant of order 3 = **15**, order 4 = **34**, order 5 = **65**.
- Centre of the 3×3 magic square is always **5**.
- 8 balls, one heavier → **2** weighings; 9 balls → 2; 27 balls → 3.
- "All birds have beaks; all sparrows are birds; so sparrows have beaks" is a **syllogism** (deductive reasoning).
- 5 N, 3 E, 2 S → distance **3√2 ≈ 4.24 m**.
- Round table with n people → `(n − 1)!` arrangements.
- Total in a row = left rank + right rank − 1.
- A statement "I am a knave" can be said by **nobody**.
- Two "Some" premises give no valid conclusion.
- OATH : PROMISE = a solemn/formal kind of something (degree relation).
- 1–9 triangle, side 17 → corners 1, 2, 3.
- Morning shadow points west.

### How to answer the previous questions
- **তিন ক্রমের ম্যাজিক বর্গে ম্যাজিক সংখ্যা (MCQ and written):** `M = n(n²+1)/2 = 3×10/2 =` **15**; draw the 2-7-6 / 9-5-1 / 4-3-8 square as proof in the written version.
- **5 m N, 3 m E, 2 m S – distance:** net 3 m N and 3 m E → `√18 =` **3√2 ≈ 4.24 m**.
- **8 balls, one heavier – weighings:** `3² = 9 ≥ 8` → **2**; show the 3-3-2 split.
- **Birds/beaks/sparrows – name the reasoning:** **Syllogism** (deductive).
- **OATH : PROMISE analogy:** relation = "a solemn, formal form of"; choose the option with the same relation and same order (e.g. VOW : PLEDGE type) (verify against the given options).
- **Seven people in a circle with coloured caps:** fix A, place D two seats away, build Case 1 / Case 2 for B–C and F–E–G, then colour seat by seat with "neighbours differ"; state the forced colours and the remaining alternatives.
- **Explain knight–knave problem:** define knights (always truth) and knaves (always lie), give the assume-and-contradict method and one worked example (A says "We are both knaves" → A knave, B knight).
- **1–9 on a triangle, each side 17:** corners = 51 − 45 = 6 → 1, 2, 3; sides 1-4-9-3, 1-6-8-2, 3-7-5-2.

*Source: own knowledge*

**Previous MCQ questions:**
- **তিন ক্রমের ম্যাজিক বর্গে ম্যাজিক সংখ্যা কোনটি?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1 (ET: BUET)]*
- **A went 5 meters to the north, then 3 meters to the east, and then 2 meters to the south. What is the distance from A's starting point to his final position?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)]*
- **There are 8 balls, and one of them is heavier than the other 7, which are of the same weight. How many weddings are required to guarantee finding the heavier ball?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)]*
- **All birds have beaks, and all sparrows are birds, so all sparrows must have beaks. **Ans: Syllogism**** *[EGCB Assistant Engineer (ICT) 2022 compact it 72 (ET: BUET)]*
- **Which of the following resembles OATH: PROMISE? [ নিচের কোনটি OATH : PROMISE-এর মতো সম্পর্ক প্রকাশ করে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 493]]*

**Previous Written questions:**
- **তিন ক্রমের ম্যাজিক সংখ্যা কোনটি?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1368 (ET: BUET)]*
- **A, B, C, D, E, F, G are sitting in a circular arrangement. Each of them wears caps of either red, blue, or green color. Conditions are (i) D sits two seats right of A. A is wearing green cap (ii) C sits two seats left of B. C is wearing blue cap (iii) E sits in between F and G. E is wearing red cap (iv) No two person sitting next to each other can have same color cap Find the cap color of everyone.** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 402 (ET: BUET)]*
- **Explain knight knave problem.** *[Teletalk Assistant Manager (IT) 2023 compact it 465 (ET: N/A)]*
- **Suppose You've [1-9] ordering number, put the appropriate number below this figure such as each side have 17 up.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1174 (ET: N/A)]*

## Ratio, Proportion & Mixtures (6, 3)

### What this topic is about
- A **ratio (অনুপাত)** compares two quantities of the same kind by division: "for every 2 boys there are 3 girls" is boys : girls = 2 : 3.
- A **proportion (সমানুপাত)** says two ratios are equal: `2 : 3 = 4 : 6`.
- A **mixture (মিশ্রণ)** question asks what happens to a ratio when liquids, metals or groups are combined, added or removed.
- Real-life analogy: a tea recipe of 1 cup milk to 3 cups water. Double the pot → 2 cups milk to 6 cups water; the taste (ratio) is the same.
- A ratio has **no unit**, and both parts must be in the same unit before comparing (convert 1 kg : 250 g to 1000 : 250 = 4 : 1).

### Ratio basics
```
   a : b  means  a/b.  Multiplying or dividing BOTH parts by the same
   non-zero number does not change the ratio.

   If a : b = 2 : 3, write a = 2k and b = 3k.
      k = the "multiplier" (how many times the ratio was scaled up)
```
Introducing `k` is the single most useful move in ratio questions.

How to solve any ratio question (step by step):
1. Write each quantity as (ratio part) × `k`.
2. Use the extra fact (total, difference, one known share, a change) to make **one equation** in `k`.
3. Solve for `k`, then multiply back.

Useful conversions:
```
   Share of a in a total T when a : b = m : n   ->   a = T x m/(m+n)
   Combining a:b and b:c  ->  make the common term b equal
      a:b = 2:3, b:c = 4:5  ->  a:b = 8:12, b:c = 12:15  ->  a:b:c = 8:12:15
   Compound ratio of a:b and c:d  =  ac : bd
   Duplicate ratio of a:b = a^2 : b^2        Sub-duplicate = sqrt(a) : sqrt(b)
   Inverse ratio of a:b = b:a  (= 1/a : 1/b)
```

**Example 1 (one share known).** Three boys have marbles in the ratio 19 : 5 : 3, and the smallest share is 9.
```
   3k = 9  ->  k = 3
   Largest = 19k = 57 marbles
```
**Example 2 (total known, with extra people).** Male : female = 13 : 19 in a class of 224 people, which also includes 1 teacher, 1 administrator and 30 evaluators.
```
   Students = 224 - 32 = 192
   13k + 19k = 192  ->  32k = 192  ->  k = 6
   Males = 78, females = 114
```
Trap: using 224 directly gives `224/32 = 7` and males = 91 — wrong, because the non-students are not part of the ratio.

### Proportion
```
   a : b = c : d      means      a d = b c      (cross multiplication)
      a, d = extremes        b, c = means
   Fourth proportional to a, b, c : d = bc / a
   Third proportional to a and b : b^2 / a      (a : b = b : x)
   Mean proportional between a and b : sqrt(ab) (a : x = x : b)
```
- **Direct proportion:** one goes up, the other goes up at the same rate (more pens → more cost). `y = kx`.
- **Inverse proportion:** one goes up, the other goes down (more workers → fewer days). `xy = k`.
- Example: mean proportional of 4 and 9 = √36 = **6**; third proportional to 4 and 6 = 36/4 = **9**.

### Mixtures — the milk-and-water type
Track the **quantity of each part**, not the ratio, while things are being added.

**Example 3 (water added to change the ratio).** 64 litres of milk and water in the ratio 5 : 3. How much water must be added to make it 3 : 5?
```
   Milk  = 64 x 5/8 = 40 L        Water = 64 x 3/8 = 24 L
   Milk does not change. We need milk : water = 3 : 5.
   40 / (24 + x) = 3/5
   200 = 72 + 3x   ->   x = 42.67 L  (approximately 42.7 litres)
```
> Check it: 40 : 66.67 = 3 : 5. ✔

**Example 4 (combining several jars).** Three jars with milk : water = 1:2, 2:3 and 3:4 are poured into one jar (equal volumes, say 1 unit each).
```
   Fraction of milk in each jar = part/(sum of parts)
   Milk  = 1/3 + 2/5 + 3/7 = 35/105 + 42/105 + 45/105 = 122/105
   Water = 2/3 + 3/5 + 4/7 = 70/105 + 63/105 + 60/105 = 193/105
   Ratio = 122 : 193
```
> If the jars are not equal in size, weight each fraction by its volume.
> Check: 122 + 193 = 315 = 3 x 105, i.e. 3 jars in total. ✔

**Replacement formula (remove and refill).** A container holds `x` litres of pure liquid. `y` litres are taken out and replaced by water, `n` times.
```
   Pure liquid left = x (1 - y/x)^n
```
Example: 40 L milk, 4 L removed and replaced by water, 2 times → `40 × (36/40)² = 40 × 0.81 = 32.4 L` milk.

### Rule of alligation
Used when two things of different "strength" are mixed to a target strength:
```
       Cheaper (c)              Dearer (d)
              \                  /
               \                /
                 Mean price (m)
               /                \
     (d - m)  /                  \  (m - c)

   Quantity of cheaper : Quantity of dearer = (d - m) : (m - c)
```
This works for price, purity, percentage of milk, or marks — anything measured per unit.

**Example 5.** Rice at Tk 60/kg and Tk 75/kg is mixed to sell at Tk 66/kg (no profit). Ratio?
```
   cheaper 60, dearer 75, mean 66
   cheaper : dearer = (75 - 66) : (66 - 60) = 9 : 6 = 3 : 2
```

### Gold purity (karat)
```
   Purity % = (Karat / 24) x 100        24K = 100% pure
      Karat = parts of pure gold out of 24 parts

   22K = 22/24 = 91.67%   ->  gold : alloy = 11 : 1
   21K = 21/24 = 87.5%    ->  gold : alloy =  7 : 1
   18K = 18/24 = 75.00%   ->  gold : alloy =  3 : 1
   14K = 14/24 = 58.33%
```
To mix two purities into a target, apply alligation with karat values.

**Example 6 (gold purity).** How many grams of 24K gold must be mixed with 30 g of 18K gold to get 22K gold?
```
   Alligation:  18K (cheaper)  and  24K (dearer), mean 22K
   18K : 24K = (24 - 22) : (22 - 18) = 2 : 4 = 1 : 2
   30 g of 18K -> 24K needed = 30 x 2 = 60 g
   Check: pure gold = 30 x 18/24 + 60 = 22.5 + 60 = 82.5 g out of 90 g
          82.5/90 x 24 = 22K  ✔
```
**Example 7.** A 22K ornament weighs 12 g. How much pure gold is in it? `12 × 22/24 =` **11 g** (1 g is alloy, usually copper/silver).

### Equivalence problems
**Example 8.** One quart of milk fills either 3 large tumblers or 5 small ones.
```
   3 large = 5 small  ->  1 large = 5/3 small
   So 1 large tumbler's milk fills 5/3 = 1 2/3 small tumblers.
```
**Example 9.** Equal amounts of water make one jar 1/4 full and another 1/3 full.
```
   Let the water be W.
   Jar A capacity = 4W (the one that is 1/4 full) - the LARGER jar
   Jar B capacity = 3W (1/3 full)               - the SMALLER jar
   Pour the smaller jar into the larger: larger now holds W + W = 2W
   Fraction of the larger jar filled = 2W / 4W = 1/2
```
> Read carefully: the larger jar already had W of water, so the answer is **1/2**. If a question asks only "what fraction does the poured water fill", it is 1/4.

### Adding to change a ratio
**Example 10.** White : red : green = 2 : 3 : 5. Six more green marbles make it 2 : 3 : 7.
```
   White and red do not change, so their parts stay 2k and 3k.
   Green: 5k + 6 = 7k    ->    2k = 6    ->    k = 3
   White = 2k = 6 marbles
```
The key: the **unchanged** parts keep the same multiplier `k`.

**Group-comparison type (boys and girls).** When a question gives "a out of the girls and b out of the boys" have some property, convert each to a fraction or a count, add, and compare the two groups (with the property vs without). Always write: total with property = (girls × their fraction) + (boys × their fraction), and compare with the remaining total.

| Step | What to do |
|---|---|
| 1 | **Introduce k**: a : b = 2 : 3 becomes **a = 2k, b = 3k** |
| 2 | Apply whatever is **added or removed** |
| 3 | **Equate to the new ratio** and solve for k |
| 4 | Put k back to get the actual values |

**Introducing k is what turns a ratio into an equation** — without it there is nothing to
solve.

**Proportion:** if **a : b = c : d** then **ad = bc** (product of the means = product of
the extremes). The **mean proportional** between a and b is **√(ab)**, and the **third
proportional** to a and b is **b²/a**.

**Mixture and alligation** — the rule that saves the most time:
> **(cheaper quantity) : (dearer quantity) = (dearer price − mean) : (mean − cheaper price)**

**The repeated-replacement formula:** if **x** units are removed from **a** units of pure
liquid and replaced by water, **n** times over, the liquid left is
> **a × (1 − x/a)ⁿ**

**Worked check:** from 100 litres of milk, 20 litres are replaced by water twice. Milk left
= 100 × (0.8)² = **64 litres**, so the ratio of milk to water is **64 : 36 = 16 : 9**.
Turning a ratio into `k` converts every such question into one linear equation.

### Ratio vs proportion vs fraction
| Idea | Meaning | Example |
|---|---|---|
| Ratio | compares two quantities | 2 : 3 |
| Fraction | part of one whole | 2/5 of the class |
| Proportion | two equal ratios | 2 : 3 = 6 : 9 |
| Percentage | ratio with 100 as base | 40% = 2 : 5 of the whole |

Link: if boys : girls = 2 : 3, then boys are 2/5 of the class (not 2/3).

### Common mistakes
- Adding ratios directly: 1:2 plus 2:3 is **not** 3:5. Convert to actual quantities first.
- Forgetting that adding water changes the total but not the milk.
- Using the ratio parts as if they were the real numbers.
- In alligation, subtracting in the wrong order (the cheaper side takes `d − m`).
- Turning 2 : 3 into the fraction 2/3 of the whole (it is 2/5).
- Including people who are not in the ratio (teacher, evaluators) in the total.

### Common exam traps & quick MCQ facts
- `a : b = 2 : 3` → `a = 2k, b = 3k`.
- Share = Total × part / (sum of parts).
- 24K = 100% pure; 22K = 91.67%; 18K = 75%.
- 22K gold : alloy = 11 : 1.
- Mean proportional of a and b = √(ab); third proportional = b²/a.
- Alligation: cheaper : dearer = (d − m) : (m − c).
- Replacement: pure left = x(1 − y/x)ⁿ.
- Ratio has no unit; convert units first.
- 64 L at 5:3 → 40 L milk, 24 L water.
- In "add something" problems, the unchanged items keep their `k`.
- Duplicate ratio of 2 : 3 = 4 : 9.

### How to answer the previous questions
- **64 L milk : water = 5 : 3, add water to get 3 : 5:** milk 40, water 24; `40/(24+x) = 3/5` → **x ≈ 42.67 L**.
- **Marbles 19 : 5 : 3, least has 9:** k = 3 → highest = **57**.
- **A quart fills 3 large or 5 small tumblers:** 1 large = **5/3 (1⅔) small** tumblers.
- **White : red : green 2:3:5, +6 green → 2:3:7:** 2k = 6 → k = 3 → white = **6**.
- **Equal water makes jars 1/4 and 1/3 full, pour smaller into larger:** larger = 4W, final water 2W → **1/2** of the larger jar.
- **Male : female 13 : 19, 224 people incl. 32 staff:** students 192 → k = 6 → males **78**.
- **Gold purity (written):** state `purity = karat/24 × 100%`, give 22K = 91.67%, then solve the mixing part by alligation (as in Example 6).
- **Boys/girls group comparison (12 years younger):** convert each group's given part to counts, add, and compare "younger" vs "older" totals; answer which group is larger with the numbers.
- **Three jars 1:2, 2:3, 3:4 mixed:** milk fractions 1/3 + 2/5 + 3/7, water 2/3 + 3/5 + 4/7 → **122 : 193** (equal-volume jars).

*Source: own knowledge*

**Previous MCQ questions:**
- **The ratio of milk and water in 64 liters of a mixture is 5:3. What amount of water is added to make the ratio 3:5?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 133 (ET: N/A)]*
- **Three boys have marbles in the ration of 19:5:3. If the boy with the least number has 9 marbles, how many marbles does the boy with the highest number have?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*
- **In distributing milk at a summer camp, it is found that a quart of milk will fill wither 3 large glass tumblers or 5 small glass tumblers. How many small glass tumblers can be filled with one large glass tumbler?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*
- **A jar contains white, red and green marbles in the ratios 2:3:5 Six more green marbles are added to the jars, and then the ratio becomes 2:3:7. How many white marbles are there in the jar?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 108 (ET: N/A)]*
- **Equal amounts of water were poured into two empty jars of different capacities, which made one jar 1/4 full and the other jar 1/3 full. If the water in the jar with the lesser capacity is then poured into the jar with the greater capacity, what fraction of the larger jar will be filled with water?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 110 (ET: N/A)]*
- **The ratio of male students to female students in a class is 13 to 19. If there are 224 people in the class, including one teacher, one administrator, and thirty evaluators, how many people in the class are male students?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*

**Previous Written questions:**
- **Math : Gold purity** *[Combined Bank Assistant Programmer 09.02.2024 compact it 299 (ET: BIBM)]*
- **In the group of boys and girls, 4 of girls and 13 of boys are 12 years younger. If the members are girls from total members then what would be the strongest group between 12 years younger or more?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 312 (ET: BIBM)]*
- **In the three jars, milk and water are mixed with the ratio 1:2, 2:3, and 3:4. If all are mixed into one jar, what will be the ratio of milk and water?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 312 (ET: BIBM)]*

## Trigonometry & Heights and Distances (7, 0)

### What this topic is about
- **Trigonometry (ত্রিকোণমিতি)** studies the relation between the **angles** and the **sides** of a triangle, mainly a right-angled triangle.
- **Heights and distances** is its practical use: finding the height of a tower, a pole or a billboard without climbing it, just by measuring an angle and a distance.
- Real-life analogy: you stand 40 m from a building and tilt your head up 30° to see the top. Those two numbers are enough to know the building's height.

### Parts of a right triangle
```
                    C
                   /|
       hypotenuse / |  opposite (perpendicular, লম্ব)
                 /  |
                /A__|B
                adjacent (base, ভূমি)

   Hypotenuse (অতিভুজ) = the longest side, opposite the 90-degree angle
   Opposite  = the side facing angle A
   Adjacent  = the side touching angle A (not the hypotenuse)
   Pythagoras: hypotenuse^2 = opposite^2 + adjacent^2
```

### Basic ratios
For a right triangle with angle A:
```
   sin A = opposite / hypotenuse
   cos A = adjacent / hypotenuse
   tan A = opposite / adjacent = sin A / cos A

   cosec A = 1/sin A     sec A = 1/cos A     cot A = 1/tan A
```
Memory aid: **SOH-CAH-TOA**.
- `sin` and `cos` are never more than 1 (because the hypotenuse is the longest side). `tan` can be any value.
- Useful Pythagorean triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25, 6-8-10.

### Standard values
| Angle | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | ∞ (undefined) |

Memory trick for sin: write `√0/2, √1/2, √2/2, √3/2, √4/2` → 0, 1/2, 1/√2, √3/2, 1. cos is the same list backwards.

Decimals worth remembering: `√3 ≈ 1.732`, `1/√3 ≈ 0.577`, `√2 ≈ 1.414`, `1/√2 ≈ 0.707`.

### Signs in the four quadrants (ASTC)
```
        II  (90-180)   |   I  (0-90)
        Sin positive    |   All positive
       ----------------+----------------
        III (180-270)  |   IV (270-360)
        Tan positive    |   Cos positive
   Memory: "All Students Take Coffee"
```
Example: `sin 150° = sin(180° − 30°) = +1/2`; `cos 120° = −1/2`.

### Radians
```
   pi radians = 180 degrees        1 radian = 57.3 degrees (approx)
   pi/6 = 30,  pi/4 = 45,  pi/3 = 60,  pi/2 = 90
```

### Key identities
```
   sin^2 A + cos^2 A = 1
   1 + tan^2 A = sec^2 A        ->   sec^2 A - tan^2 A = 1
   1 + cot^2 A = cosec^2 A      ->   cosec^2 A - cot^2 A = 1

   sin(90 - A) = cos A          cos(90 - A) = sin A
   tan(90 - A) = cot A          sec(90 - A) = cosec A

   sin 2A = 2 sin A cos A
   cos 2A = cos^2 A - sin^2 A = 1 - 2 sin^2 A = 2 cos^2 A - 1
   sin(A + B) = sin A cos B + cos A sin B
   cos(A + B) = cos A cos B - sin A sin B
```

### Inverse trigonometric functions
- `sin⁻¹x` means "the angle whose sine is x". Its value lies between −π/2 and π/2, and `x` must be between −1 and 1.
- `sin⁻¹(1/2) = π/6`, `cos⁻¹(1/2) = π/3`, `tan⁻¹(1) = π/4`.
- `sin⁻¹x + cos⁻¹x = π/2`.

### Worked examples (different question styles)

**Example 1 (product-equals-one trick).** `sec A + tan A = 5/2`. Find `sec A − tan A`.
```
   (sec A + tan A)(sec A - tan A) = sec^2 A - tan^2 A = 1
   So  sec A - tan A = 1 / (5/2) = 2/5
```
This "product equals 1" trick appears constantly. The same works for `cosec A + cot A`.
Bonus: adding the two equations gives `2 sec A = 5/2 + 2/5 = 29/10`, so `sec A = 29/20`.

**Example 2 (one ratio given, find another).** `tan A = 5/12`. Find `sin A`.
```
   Opposite = 5, adjacent = 12  ->  hypotenuse = sqrt(25 + 144) = 13
   sin A = 5/13      cos A = 12/13
```
(The 5-12-13 triple saves the square root.)

**Example 3 (symmetry type).** `sin A + cos A = sin B + cos B` (with A ≠ B, both acute). What is `A + B`?
```
   sin x + cos x = sqrt2 sin(x + 45)
   sqrt2 sin(A + 45) = sqrt2 sin(B + 45)
   Two different angles with the same sine add to 180:
   (A + 45) + (B + 45) = 180   ->   A + B = 90 degrees
```
Quick check: A = 30°, B = 60° → `1/2 + √3/2` on both sides ✔.

**Example 4 (inverse trig equation).** `6 sin⁻¹(x² − 6x + 8.5) = π`.
```
   sin^-1( ... ) = pi/6   ->   x^2 - 6x + 8.5 = sin(pi/6) = 1/2
   x^2 - 6x + 8 = 0   ->   (x - 2)(x - 4) = 0   ->   x = 2 or 4
```

**Example 5 (simplify).** Find the value of `sin²30° + cos²60° + tan²45°`.
```
   = (1/2)^2 + (1/2)^2 + 1^2 = 1/4 + 1/4 + 1 = 3/2
```

### Heights and distances
- **Angle of elevation (উন্নতি কোণ)** — you look **up** from the horizontal.
- **Angle of depression (অবনতি কোণ)** — you look **down** from the horizontal.
- The angle of elevation of B seen from A **equals** the angle of depression of A seen from B (alternate angles).

```
   tan(angle) = height / horizontal distance
   height = distance x tan(angle)
   distance = height / tan(angle)
```
**Example 6 (find the angle).** A pole 6 m high casts a shadow of `2√3` m. Find the sun's elevation.
```
   tan(theta) = 6 / (2 sqrt3) = 3/sqrt3 = sqrt3
   theta = 60 degrees
```
Shortcut: if the shadow equals the height, the angle is 45°; if the shadow is √3 × height, the angle is 30°.

**Example 7 (find the height).** A billboard 40 m away is seen at an elevation of 30°.
```
   height = 40 x tan 30 = 40/sqrt3 = 23.09 m (approx)
```
(Add the observer's eye height if the question gives it.)

**Example 8 (two angles, one tower).** From a point the top of a tower is at 30°; walking 20 m closer, it is at 60°. Height?
```
   Let height h, near distance x.
   tan 60 = h/x         ->  h = x sqrt3
   tan 30 = h/(x + 20)  ->  h = (x + 20)/sqrt3
   x sqrt3 = (x + 20)/sqrt3  ->  3x = x + 20  ->  x = 10
   h = 10 sqrt3 = 17.32 m
```
Shortcut for 30° and 60°: the walked distance equals the hypotenuse of the near triangle, so `h = d × √3/2 = 20 × 0.866 = 17.32 m`.

### Broken pole problems
When a pole breaks but stays attached, the broken part becomes the **hypotenuse**.
**Example 9.** A 48 m pole breaks and the top touches the ground at 30°.
```
   Let the standing part be h, the broken (slanted) part be L.
   h + L = 48
   sin 30 = h / L   ->   h = L/2   ->   L = 2h
   h + 2h = 48   ->   h = 16 m
```
So it broke at **16 m** above the ground.
General shortcut at 30°: standing part = total/3. At 45°: standing part `h`, broken part `h√2`, so `h = total/(1 + √2)`. At 60°: `h = L√3/2`.

### Ladder problems
A ladder against a wall makes a right triangle with the ground.
**Example 10.** Foot 4 m from the wall, top at 3 m height.
```
   Ladder length = sqrt(4^2 + 3^2) = 5 m
```
A 10 m ladder making 60° with the ground reaches `10 sin 60 = 5√3 ≈ 8.66 m` up the wall, and its foot is `10 cos 60 = 5 m` away.

| Step | What to do |
|---|---|
| 1 | **Draw the right-angled triangle** |
| 2 | Mark the **angle**, the **height (opposite)** and the **base (adjacent)** |
| 3 | Choose the ratio that uses **what you know and what you want** |
| 4 | Solve, and check the answer is physically sensible |

**SOH-CAH-TOA:** **sin = opposite/hypotenuse**, **cos = adjacent/hypotenuse**,
**tan = opposite/adjacent**. For heights and distances **tan is used most often**, because
the height and the ground distance are the two sides usually involved.

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| **sin** | 0 | **1/2** | **1/√2** | **√3/2** | 1 |
| **cos** | 1 | **√3/2** | **1/√2** | **1/2** | 0 |
| **tan** | 0 | **1/√3** | **1** | **√3** | ∞ |

**Identities:** **sin²θ + cos²θ = 1** · **1 + tan²θ = sec²θ** · **1 + cot²θ = cosec²θ**.

**Angle of elevation vs depression** is the definition that must be right: elevation is
measured **upward from the horizontal** when looking **up**; depression is measured
**downward from the horizontal** when looking **down**. The two are **equal** between the
same pair of points (alternate angles), which is the step most solutions depend on.

**A useful shortcut:** at **45° the height equals the base**, since tan 45° = 1.
Drawing the triangle and labelling which side is which decides the ratio for you.

### Which ratio to use
| You know / need | Use |
|---|---|
| height and horizontal distance | tan |
| height and slanted length (ladder, broken pole, kite string) | sin |
| horizontal distance and slanted length | cos |
| two angles from two points | two tan equations |

### Common mistakes
- Mixing up elevation and depression (they are equal in size but measured from different points).
- Using `sin` where the problem gives the base, not the hypotenuse.
- Forgetting that a broken pole's slanted piece is the hypotenuse, so the **total** length is `h + L`.
- Writing `sin²A` as `sin(A²)`. They are different.
- Using degrees in one place and radians in another (π means 180° only when it is an angle).
- Forgetting the observer's height when the question says "a man 1.5 m tall".

### Common exam traps & quick MCQ facts
- `sin 30 = cos 60 = 1/2`; `tan 45 = 1`; `tan 60 = √3`.
- `sec²A − tan²A = 1`, so `(sec A + tan A)(sec A − tan A) = 1`.
- `sin²A + cos²A = 1` for every angle.
- Maximum value of `sin A` and `cos A` is 1; maximum of `sin A + cos A` is √2.
- `tan 90°` is undefined.
- Shadow = height → sun at **45°**.
- Broken pole at 30° → breaks at **one-third** of the total height.
- π radians = 180°.
- `sin(90° − A) = cos A`, so `sin 40° = cos 50°`.
- 5-12-13 triangle: `tan = 5/12 → sin = 5/13, cos = 12/13`.
- Angle of elevation from A to B = angle of depression from B to A.

### How to answer the previous questions
- **`6 sin⁻¹(x² − 6x + 8.5) = π`:** divide by 6, take sine → `x² − 6x + 8 = 0` → **x = 2 or 4**.
- **6 m pole, shadow 2√3 m, sun's elevation:** `tan θ = 6/(2√3) = √3` → **60°**.
- **Billboard 40 m away at 30°:** `40 tan 30 = 40/√3 ≈` **23.09 m**.
- **`sec A + tan A = 5/2` → `sec A − tan A`:** product is 1 → **2/5**.
- **৪৮ মিটার খুঁটি ভেঙে ভূমির সাথে 30° কোণ:** `h + 2h = 48` → **16 m** উচ্চতায় ভেঙেছিল.
- **`tan A = 5/12` → `sin A`:** 5-12-13 triangle → **5/13**.
- **`sin A + cos A = sin B + cos B` → A + B:** symmetric about 45° → **90°** (when A ≠ B).

*Source: own knowledge*

**Previous MCQ questions:**
- **If 6\sin^{-1}(x^2-6x+8.5) = \pi, then the value of x is ______ ?** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*
- **A pole 6\text{m} high casts a shadow 2\sqrt{3}\text{ m} long on the ground, they find the angle of elevation of sun.** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*
- **You are looking at a billboard 40m away with an angle of elevation of 30⁰. At what height is the billboard?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*
- **\sec A + \tan A = 5/2 হলে \sec A - \tan A = ?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*
- **একটি ৪৮ মিটার লম্বা খুঁটি ভেঙ্গে সম্পূর্ণভাবে বিচ্ছিন্ন না হয়ে ভূমির সাথে 30^\circ কোন উৎপন্ন করে। খুঁটিটি কত উচুতে ভেঙ্গে ছিল?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*
- **\tan A = 5/12 হলে, \sin A এর মান কত?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*
- **\sin A + \cos A = \sin B + \cos B এবং A + B = ?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*

## Time & Work, Pipes & Cisterns (6, 1)

### What this topic is about
- **Time and work (সময় ও কাজ)** asks how long a job takes when one or more people (or machines) work at known speeds.
- **Pipes and cisterns (নল ও চৌবাচ্চা)** is the same idea with water: inlet pipes fill a tank (positive work), outlet pipes or leaks empty it (negative work).
- Real-life analogy: if you paint 1 wall per hour and your friend paints 2 walls per hour, together you paint 3 walls per hour. **Speeds (rates) add**; hours do not.

### The rate idea
Never think in "days". Think in **work per day**.
```
   If A finishes a job in x days, A's rate = 1/x of the job per day.
   Rates ADD when people work together.

   Together : 1/x + 1/y = (x + y)/xy   ->   time = xy / (x + y)
      x, y = time each one takes ALONE
```
- Three people: time together = `1 / (1/x + 1/y + 1/z)`.
- Work done in `t` days = rate × `t`. Work left = 1 − work done.
- If A is twice as efficient as B, A takes **half** the time of B (efficiency ∝ 1/time).

**Example 1 (two pipes together).** A pipe fills a tank in 4 h, another in 6 h.
```
   Together = 4 x 6 / (4 + 6) = 24/10 = 2.4 hours = 2 h 24 min
```
Check by LCM: tank = 12 units, rates 3 + 2 = 5 units/h → 12/5 = 2.4 h ✔.

### The LCM method (fastest for exams)
Set total work = LCM of the given times, then every rate is a whole number.
1. Total work = LCM of all the times.
2. Each rate = total ÷ own time (negative for an emptying pipe).
3. Net rate = sum of rates.
4. Time = total ÷ net rate.

**Example 2 (fill and empty together).** Machine A fills in 5 h, B in 10 h, C empties in 20 h. All three open.
```
   Total work = LCM(5, 10, 20) = 20 units
   A = 20/5 = +4 units/h
   B = 20/10 = +2 units/h
   C = 20/20 = -1 unit/h   (emptying, so negative)
   Net = 4 + 2 - 1 = 5 units/h
   Time = 20 / 5 = 4 hours
```

**Example 3 (one leaves midway).** A can do a job in 10 days, B in 15 days. They start together, but A leaves after 3 days. When is the job finished?
```
   Work = LCM(10, 15) = 30 units;  A = 3/day, B = 2/day
   3 days together = 3 x 5 = 15 units  -> 15 units left
   B alone: 15 / 2 = 7.5 days
   Total time = 3 + 7.5 = 10.5 days
```

**Leak formula.** A pipe fills in `a` hours, but with a leak it takes `b` hours (b > a). Leak alone empties the full tank in `ab/(b − a)` hours.
Example: fills in 6 h, with leak 8 h → leak empties in `48/2 = 24 h`.

### Men–days (inverse proportion)
More workers → fewer days. `Men × Days = constant`.
```
   M1 x D1 = M2 x D2
```
**Example 4 (written, Bangla).** ১২ জন লোক একটি কাজ ৯ দিনে করে। ১৮ জনে কত দিনে করবে?
```
   12 x 9 = 18 x D   ->   D = 108/18 = 6 days
```
Sense-check: more men → fewer days (9 → 6) ✔.

**Example 5 (extra info to ignore).** Two workers tile a floor in 2 h 30 min. With 3 more workers (5 in total):
```
   2 x 2.5 = 5 x D   ->   D = 1 hour
```
The floor's size (20 ft × 35 ft) is extra information that is not needed.

**Full form with efficiency:**
```
   (M1 x D1 x H1) / W1 = (M2 x D2 x H2) / W2
   M = men, D = days, H = hours per day, W = amount of work
```
Example: 10 men working 8 h/day build 40 m of wall in 6 days. How many days for 12 men, 10 h/day, 60 m?
```
   (10 x 6 x 8)/40 = (12 x D x 10)/60  ->  12 = 2D  ->  D = 6 days
```

### Men and boys of different efficiency
Set up two equations and solve for the two rates.
**Example 6.** 6 men + 8 boys finish in 10 days; 26 men + 48 boys finish in 2 days. How long for 15 men + 20 boys?
```
   Let one man do m per day and one boy b per day. Total work = 1.
   10(6m + 8b) = 1      ->  60m + 80b = 1
    2(26m + 48b) = 1    ->  52m + 96b = 1

   Subtract: 8m - 16b = 0  ->  m = 2b   (one man = two boys)
   Put back: 60(2b) + 80b = 1  ->  200b = 1  ->  b = 1/200, m = 1/100

   15 men + 20 boys = 15/100 + 20/200 = 0.15 + 0.10 = 0.25 per day
   Time = 1 / 0.25 = 4 days
```
Shortcut: after finding 1 man = 2 boys, convert everything to boys: 6m + 8b = 20 boys need 10 days → 200 boy-days. 15m + 20b = 50 boys → 200/50 = **4 days**.

### Different efficiencies given as groups
**Example 7.** 12 men take 24 days; 12 women take 12 days. All 24 work together.
```
   Men's rate   = 1/24 per day (for the group of 12)
   Women's rate = 1/12 per day (for the group of 12)
   Together = 1/24 + 1/12 = 3/24 = 1/8
   Time = 8 days
```
Trap: the answer is **not** the average of 24 and 12 (18), and not 24 × 12 / 36.

### The climbing-pole puzzle
An object that goes up `a` and slips back `b` each cycle.
**Example 8.** A monkey climbs 4 ft in one minute and slips 1 ft the next, on a 22 ft pole.
```
   Net gain per 2 minutes = 3 ft
   Careful: once it can REACH the top in an up-minute, it does not slip back.
   After 12 minutes (6 cycles) it is at 18 ft.
   In minute 13 it climbs 4 ft -> 22 ft, the top. Done.
   Answer: 13 minutes
```
General method:
```
   Height to cover before the last climb = H - a = 22 - 4 = 18 ft
   Cycles needed = 18 / (a - b) = 18 / 3 = 6 cycles = 12 minutes
   Add the last climb: 12 + 1 = 13 minutes
```
The whole trick is the **last climb**, which never slips. Naive answer `22/3 × 2 ≈ 15` is wrong.

| Step | What to do |
|---|---|
| 1 | **Turn every time into a rate**: if A finishes in **n** days, A does **1/n** per day |
| 2 | **Add the rates** for people working together |
| 3 | **Time = 1 ÷ combined rate** |
| *or* | **Set total work = LCM of the times** and work in whole units |

**Rates add; times do not.** That is the whole topic in one line — adding the days is the
classic wrong answer.

**The LCM method is usually faster and avoids fractions.** If A takes 10 days and B takes
15, let the total work be **LCM(10,15) = 30 units**. Then A does **3 units/day**, B does
**2 units/day**, together **5 units/day**, so they finish in **30/5 = 6 days**.

**Standard results:**
- Together: **T = ab/(a + b)** for two workers.
- If A is **n times** as fast as B, the time ratio is **1 : n**.
- **Pipes and cisterns is the same topic with signs:** an inlet is **positive**, an
  **outlet (leak) is negative**, so the net rate is the sum.
- If a full tank empties in b hours while filling in a hours, the net time is
  **ab/(b − a)** — and if **b < a** the tank never fills.

**Man-days:** **M₁D₁H₁ / W₁ = M₂D₂H₂ / W₂** handles questions mixing the number of workers,
days, hours per day and amount of work.
Rates add; times do not. That one sentence prevents most errors here.

### Work vs speed-distance (same maths)
| Time & work | Speed, time, distance |
|---|---|
| Work = rate × time | Distance = speed × time |
| Rate = 1/(time alone) | Speed = distance/time |
| Working together → add rates | Moving towards each other → add speeds |
| Outlet pipe → subtract rate | Upstream → subtract stream |

### Wages
Wages are shared in the ratio of **work done** (= rate × days worked), not the ratio of days.
Example: A (10 days) and B (15 days) finish together and get Tk 5000 → rates 3 : 2 → A gets 3000, B gets 2000.

### Common mistakes
- Adding the days (4 h + 6 h = 10 h). Add the **rates**, not the times.
- Forgetting that an outlet pipe has a **negative** rate.
- In the slipping-pole puzzle, applying the slip after the final climb.
- Using direct proportion for men and days — it is **inverse**.
- Forgetting to convert 2 h 30 min to 2.5 h.
- Using extra data (floor area) that the question does not need.

### Common exam traps & quick MCQ facts
- Together time = `xy/(x + y)`; 4 h and 6 h → **2.4 h (2 h 24 min)**.
- 5 h, 10 h fill and 20 h empty → **4 h**.
- `M1D1 = M2D2`; 12 men 9 days → 18 men **6 days**.
- 12 men 24 days + 12 women 12 days → **8 days** together.
- Twice as efficient = half the time.
- If both pipes are equal (each `x` hours), together = `x/2`.
- Inlet `x` hours, outlet `y` hours (y > x), both open → fills in `xy/(y − x)`.
- Wages follow work done.
- Climbing pole: subtract the last climb first.

### How to answer the previous questions
- **Pipes fill in 4 h and 6 h, together:** `24/10 =` **2.4 h = 2 h 24 min**.
- **Monkey 4 ft up, 1 ft down, 22 ft pole:** `(22 − 4)/3 = 6` cycles = 12 min, plus 1 → **13 minutes**.
- **2 workers tile in 2.5 h; 5 workers:** `2 × 2.5 = 5 × D` → **1 hour** (floor size is not needed).
- **A 5 h, B 10 h fill, C 20 h empties:** LCM 20, net 4 + 2 − 1 = 5 → **4 hours**.
- **12 men 24 days, 12 women 12 days, together:** `1/24 + 1/12 = 1/8` → **8 days**.
- **৬ পুরুষ + ৮ ছেলে ১০ দিন, ২৬ পুরুষ + ৪৮ ছেলে ২ দিন → ১৫ পুরুষ + ২০ ছেলে:** 1 man = 2 boys → **৪ দিন**.
- **১২ জন ৯ দিন → ১৮ জন (written):** `12 × 9 = 18 × D` → **৬ দিন**; write the inverse-proportion reason.

*Source: own knowledge*

**Previous MCQ questions:**
- **A pipe can fill a tank in 4 hours, and another pipe can fill it in 6 hours. How much time will they take to fill the tank together?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)]*
- **একটি বানর তৈলাক্ত বাঁশ বেয়ে ১ মিনিটে ৪ ফুট উঠে, পরের মিনিটে ১ ফুট নামে। এক ক্ষেত্রে ২২ ফুট লম্বা বাঁশের শীর্ষে পৌঁছাতে কত সময় লাগবে?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*
- **A floor with dimension of 20 feet to 35 feet is needed to be tiled. Two workers can tile that floor in 2 hours and 30 minutes. If they are joined by three other workers of similar ability. How many hours will it take to tile the floor?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*
- **It takes 5 hours to fill a container using machine A. The same container can be filled suing Machin B in 10 hours. When the container is full, Machine C can fully empty the container in 20 containers how long will it take for the container to be completely filled?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 123 (ET: N/A)]*
- **If 12 men work on a particular task. it takes them 24 days to complete it. On the other hand, 12 women can complete the same task in 12 days. How many days it takes if the 12 men and 12 women cooperated with each other to finish to finish the same task?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 123 (ET: N/A)]*
- **যদি ৬ জন পুরুষ ও ৮ জন ছেলে একটি কাজ ১০ দিনে শেষ করতে পারে, এবং ২৬ জন পুরুষ ও ৪৮ জন ছেলে সেই একই কাজ ২ দিনে শেষ করতে পারে, তবে ১৫ জন পুরুষ ও ২০ জন ছেলে ঐ কাজ কত দিনে শেষ করতে পারবে?** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 47]]*

**Previous Written questions:**
- **১২ জন লোক একটি কাজ ৯ দিনে করতে পারে। একই হারে কাজ করলে ১৮ জনে কাজটি কত দিনে করতে পারবে?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*

## Probability (4, 3)

### What this topic is about
- **Probability (সম্ভাবনা)** measures how likely an event is, as a number from 0 (impossible) to 1 (certain).
- An **experiment** is any action with uncertain result (tossing a coin, rolling a die). The set of all possible results is the **sample space** `S`. An **event** `E` is any group of results we care about.
- Real-life analogy: a weather report saying "70% chance of rain" means P(rain) = 0.7.
- Probability = careful **counting**. If you count the total and the favourable cases correctly, the division is trivial.

### Definition
```
   P(E) = (number of favourable outcomes) / (total number of outcomes)
          (valid when all outcomes are equally likely)

   0 <= P(E) <= 1
   P(impossible) = 0      P(certain) = 1
   P(not E) = 1 - P(E)
```
The complement rule `P(not E) = 1 − P(E)` is the fastest route for "at least one" questions.
- Odds in favour of E = favourable : unfavourable. If P(E) = 1/4, odds in favour = 1 : 3.

### Key terms
| Term | Meaning | Example |
|---|---|---|
| Sample space | all outcomes | coin: {H, T}; die: {1..6} |
| Equally likely | each outcome has the same chance | a fair die |
| Mutually exclusive | cannot happen together | getting 2 and 5 on one die |
| Exhaustive | together cover the whole sample space | odd or even |
| Independent | one does not change the other | two different coin tosses |
| Dependent | first result changes the second | drawing cards without replacement |
| Complement | "not E" | not a six = {1..5} |

Sizes of common sample spaces:
```
   1 coin: 2      2 coins: 4      3 coins: 8      n coins: 2^n
   1 die : 6      2 dice : 36     3 dice : 216    n dice : 6^n
   Deck of cards: 52 (4 suits x 13), 26 red, 26 black, 12 face cards, 4 aces
```

### Addition and multiplication rules
```
   P(A or B)  = P(A) + P(B) - P(A and B)
   Mutually exclusive (cannot both happen): P(A or B) = P(A) + P(B)

   P(A and B) = P(A) x P(B)               if independent
   P(A and B) = P(A) x P(B | A)           in general

   Conditional : P(B | A) = P(A and B) / P(A)
      P(B | A) = probability of B GIVEN that A has happened
```
- "or" → add (and subtract the overlap). "and" → multiply.
- `P(A ∪ B)` = A or B; `P(A ∩ B)` = A and B.

**Example 1 (rules with conditional).** `P(A) = 0.6`, `P(B) = 0.4`, `P(B|A) = 0.2`.
```
   P(A and B) = P(A) x P(B|A) = 0.6 x 0.2 = 0.12
   P(A or B)  = 0.6 + 0.4 - 0.12 = 0.88
```

### Coins
**Example.** Three coins. P(at least one head)?
```
   P(no head) = P(TTT) = 1/8
   P(at least one head) = 1 - 1/8 = 7/8
```
P(exactly 2 heads in 3 tosses) = `3C2 / 8 = 3/8`.

### Dice
Two dice → `6 × 6 = 36` equally likely outcomes.
```
   Sum :   2  3  4  5  6  7  8  9 10 11 12
   Ways:   1  2  3  4  5  6  5  4  3  2  1
```
- Ways for sum `s` (2 ≤ s ≤ 7) = `s − 1`; for 8 ≤ s ≤ 12 it is `13 − s`.

**Example 2 (sum of 7, written with explanation).** P(sum = 7) = `6/36 = 1/6`. The six ways are (1,6)(2,5)(3,4)(4,3)(5,2)(6,1). The most likely sum is always **7**.

**Example 3.** P(sum = 6) = `5/36`. The five ways are (1,5)(2,4)(3,3)(4,2)(5,1).

**Example 4 (overlap, one die).** One die: P(odd **or** less than 4).
```
   Odd        = {1, 3, 5}
   Less than 4 = {1, 2, 3}
   Union      = {1, 2, 3, 5}  ->  4/6 = 2/3
   By formula : 3/6 + 3/6 - 2/6 = 4/6 = 2/3
```
Notice the overlap {1, 3} must not be counted twice.

- P(doublet with two dice) = 6/36 = 1/6. P(sum > 10) = 3/36 = 1/12.

### Selection without replacement
**Example 5.** 4 boys and 4 girls; pick 2 at random. P(both girls)?
```
   Total ways = 8C2 = 28
   Both girls = 4C2 = 6
   P = 6/28 = 3/14
```
**Sequential view (same answer):** `4/8 × 3/7 = 12/56 = 3/14`. The denominator drops because one person is already taken.
- With replacement it would be `4/8 × 4/8 = 1/4`.
- P(one boy and one girl) = `(4C1 × 4C1)/28 = 16/28 = 4/7`.

### Binary / bit-string probability
Each bit is 0 or 1 with probability 1/2, independently.
**Example 6.** A random 10-bit number — P(all bits are 1)?
```
   (1/2)^10 = 1/1024
```
Equivalently: 1 favourable string out of `2^10 = 1024`.
- P(exactly k ones in n bits) = `nCk / 2^n`. Example: exactly 5 ones in 10 bits = 252/1024.
- P(at least one 0) = 1 − 1/1024 = 1023/1024.

### Two-stage problems (the bag-selection type)
**Example 7.** 6 Assistant Directors each bring a bag; only half of the 4 Deputy Directors bring one. A bag is picked at random — whose is it likely to be?
```
   Bags from ADs = 6
   Bags from DDs = 4 x 1/2 = 2
   Total bags = 8
   P(DD's bag) = 2/8 = 1/4         P(AD's bag) = 6/8 = 3/4
```
The key is to count **bags**, not people. The written question asks for the **Deputy Director** → answer **1/4**.

### Bayes' theorem (for "given that" reversals)
```
   P(A | B) = P(B | A) P(A) / P(B)
   P(B) = P(B|A)P(A) + P(B|not A)P(not A)     (total probability)
```
Use it when the question gives you the effect and asks for the probability of the cause.
**Example 8.** Machine X makes 60% of bulbs (2% defective), machine Y 40% (5% defective). A bulb is defective. P(it came from Y)?
```
   P(D) = 0.6 x 0.02 + 0.4 x 0.05 = 0.012 + 0.020 = 0.032
   P(Y | D) = 0.020 / 0.032 = 0.625 = 5/8
```

### Expected value (short)
```
   E(X) = sum of (value x its probability)
   Fair die: E = (1+2+3+4+5+6)/6 = 3.5
```

> **P(E) = favourable outcomes / total outcomes**, and **0 ≤ P(E) ≤ 1**

| Rule | Formula |
|---|---|
| **Complement** | **P(not E) = 1 − P(E)** |
| **Addition** | **P(A∪B) = P(A) + P(B) − P(A∩B)** |
| **Mutually exclusive** | P(A∩B) = 0, so **P(A∪B) = P(A) + P(B)** |
| **Independent events** | **P(A∩B) = P(A) × P(B)** |
| **Conditional** | **P(A\|B) = P(A∩B) / P(B)** |

**“At least one” is nearly always solved as 1 − P(none)** — the single most useful
shortcut in the topic.

**The counts you need constantly:** a **die** has 6 outcomes and **two dice** have **36**;
a **coin** has 2 and **n coins** have **2ⁿ**; a **pack of cards** has **52 = 4 suits × 13**,
with **26 red and 26 black**, **12 face cards** (J, Q, K) and **4 aces**.

**Mutually exclusive vs independent is the distinction examiners test:** *mutually
exclusive* means they **cannot happen together** (P(A∩B) = 0); *independent* means **one
does not affect the other**. Two events with non-zero probability **cannot be both** — if
they are mutually exclusive, knowing A happened tells you B did not, so they are dependent.

**With replacement → independent; without replacement → dependent**, and the second draw’s
denominator falls by one.
Counting correctly is the whole job; the division is trivial.

### Mutually exclusive vs independent
| | Mutually exclusive | Independent |
|---|---|---|
| Meaning | cannot happen together | one does not affect the other |
| P(A and B) | 0 | P(A) × P(B) |
| P(A or B) | P(A) + P(B) | P(A) + P(B) − P(A)P(B) |
| Example | 2 and 5 on one roll | head on coin 1, head on coin 2 |

Two events with non-zero probability cannot be both mutually exclusive and independent.

### Common mistakes
- Adding probabilities of events that can happen together, without subtracting the overlap.
- Treating draws **without** replacement as independent.
- Forgetting that the 36 dice outcomes are ordered, so (2,4) and (4,2) are different.
- Giving an answer greater than 1 (or negative) — always a sign of a counting error.
- Counting people instead of the items actually chosen (bags).
- Writing "sum of 6" as 6/36 (it is 5/36).

### Common exam traps & quick MCQ facts
- Two dice: total 36; P(sum 7) = **1/6**; P(sum 6) = **5/36**; P(sum 12) = 1/36.
- Most likely sum of two dice = **7**.
- Three coins: 8 outcomes; P(at least one head) = 7/8.
- P(odd or < 4 on a die) = **2/3**.
- 4 boys + 4 girls, choose 2 both girls = **3/14**.
- 10-bit all ones = **1/1024**.
- `P(A ∪ B) = P(A) + P(B) − P(A ∩ B)`.
- `P(A ∩ B) = P(A) P(B|A)`.
- Probability of a sure event = 1, impossible = 0.
- Deck: P(king) = 4/52 = 1/13; P(red card) = 1/2.
- "At least one" → 1 − P(none).

### How to answer the previous questions
- **4 boys, 4 girls, both chosen are girls:** `4C2/8C2 = 6/28 =` **3/14**.
- **P(A)=0.6, P(B)=0.4, P(B|A)=0.2 → P(A ∪ B):** `P(A∩B) = 0.12` → `0.6 + 0.4 − 0.12 =` **0.88**.
- **Sum of six with two dice:** 5 ways out of 36 → **5/36**.
- **Odd or less than 4 on one die:** {1,2,3,5} → **2/3**.
- **Bangladesh Bank bags (6 ADs, half of 4 DDs bring bags) → P(DD's bag):** bags 6 + 2 = 8 → **2/8 = 1/4**.
- **Sum 7 with two dice, explain (written):** list the 36 outcomes as a 6×6 grid, mark the diagonal (1,6)…(6,1) → **6/36 = 1/6**.
- **10-bit number, all bits 1:** `(1/2)^10 =` **1/1024**.

*Source: own knowledge*

**Previous MCQ questions:**
- **In a class there are 4 boys and 4 girls. Two students are selected at random, what is the probability that both will be girls?** *[Petrobangla; Assistant Engineer 16/12/2022 compact it 73 (ET: N/A)]*
- **If P(A) = 0.6, P(B) = 0.4, P(B/A) = 0.2 then find P(A \cup B) = ?** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*
- **What is the probability of getting a sum of six if two dices are thrown at one?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*
- **A fair six-sided die is rolled. Find the probability of getting an odd number or a number less than 4.** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*

**Previous Written questions:**
- **(b)** In Bangladesh Bank, there are 6 Assistant Directors (ADs) and 4 Deputy Directors (DDs). Each AD brings a bag, while only half of the DDs bring a bag. If a bag is selected at random from all the bags, what is the probability that the chosen bag belongs to a Deputy Director (DD)? *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1324 (ET: DU)]*
- **If you throw two unbiased dice (each with six sides) together, what is the probability that the sum of two upward faces will be 7? Explain your answer.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 421 (ET: BIBM)]*
- **10-bits number taken randomly, find the probability that all the bits are 1.** *[Bangladesh Bank Assistant Programmer 2019 compact it 1155 (ET: DU)]*

## Number System, Fractions & Decimals (3, 2)

### What this topic is about
- The **number system (সংখ্যা পদ্ধতি)** is the family tree of numbers: natural, whole, integer, rational, irrational, real and complex.
- **Fractions (ভগ্নাংশ)** and **decimals (দশমিক)** are two ways of writing parts of a whole: 1/4 = 0.25.
- Exams ask quick things: smallest/largest numbers with a given number of digits, decimal multiplication, comparing fractions, unit conversion, and BODMAS simplification.
- Real-life analogy: money. Tk 2.50 is a decimal, "half a taka" is a fraction, and 50 poisa is the same value in a smaller unit.

### Types of numbers
```
   Natural numbers  N : 1, 2, 3, ...        (some books include 0)
   Whole numbers      : 0, 1, 2, 3, ...
   Integers         Z : ..., -2, -1, 0, 1, 2, ...
   Rational         Q : can be written a/b with b != 0 (includes 0.5, 1/3, 7)
   Irrational         : cannot - sqrt2, pi, e
   Real             R : rational + irrational
   Complex          C : a + bi
```
Nesting: `N ⊂ W ⊂ Z ⊂ Q ⊂ R ⊂ C`. Every natural number is also an integer, a rational and a real number.

Other families exams use:
| Type | Meaning | Examples |
|---|---|---|
| Even | divisible by 2 | 0, 2, 4, 6 |
| Odd | not divisible by 2 | 1, 3, 5 |
| Prime | exactly two factors (1 and itself) | 2, 3, 5, 7, 11 |
| Composite | more than two factors | 4, 6, 8, 9 |
| Co-prime | HCF = 1 | (8, 15) |
| Perfect square | n × n | 1, 4, 9, 16, 25 |
| Perfect number | sum of proper factors = number | 6, 28, 496 |

- 1 is **neither prime nor composite**. 2 is the only even prime. 0 is even.
- Rational numbers give **terminating** (0.25) or **recurring** (0.333…) decimals. Irrational numbers give non-terminating, non-recurring decimals (π = 3.14159…).
- A fraction `a/b` in lowest terms terminates only if `b` has no prime factor other than 2 and 5 (1/8 terminates, 1/6 recurs).

### Digit facts
```
   Smallest 1-digit natural number = 1     Largest = 9
   Smallest 2-digit number = 10            Largest = 99
   Smallest 3-digit number = 100           Largest = 999
   Largest 3-digit - smallest 3-digit = 999 - 100 = 899
   How many n-digit numbers?  9 x 10^(n-1)   (2-digit: 90, 3-digit: 900)
```
- Largest 3-digit number with **different digits** = 987; smallest = 102.
- Place value vs face value: in 5**7**34, the face value of 7 is 7, its place value is 700.

### Decimal arithmetic
Count the decimal places in the factors; the product has the sum of those places.
**Example 1.** `0.1 × 0.01 + 1`.
```
   0.1 x 0.01 = 0.001        (1 place + 2 places = 3 places)
   0.001 + 1 = 1.001
```
Note the BODMAS order: multiply first, then add.

**Example 2.** 1% of 0.025.
```
   0.025 x 1/100 = 0.00025
```
**Division of decimals:** make the divisor a whole number by shifting both decimal points the same way: `0.36 ÷ 0.012 = 360 ÷ 12 = 30`.

**Recurring decimal to fraction:**
```
   0.333... = 3/9 = 1/3
   0.1212... = 12/99 = 4/33
   0.1666... (only 6 repeats) = (16 - 1)/90 = 15/90 = 1/6
   Rule: (all digits - non-repeating digits) / (one 9 per repeating digit,
          then one 0 per non-repeating digit after the point)
```

### Comparing fractions — which is smallest?
Three reliable methods:
```
   1. Cross multiply two at a time:
      a/b vs c/d  ->  compare  a x d  with  b x c
   2. Convert all to decimals.
   3. Same numerator: the one with the BIGGEST denominator is smallest.
      Same denominator: the one with the SMALLEST numerator is smallest.
```
**Example 3.** Compare 3/7 and 4/9 → `3 × 9 = 27` vs `7 × 4 = 28`. Since 27 < 28, **3/7 is smaller**.

**Example 4 (list of options).** Which is smallest: 2/3, 3/5, 5/8, 7/11?
```
   Decimals: 0.667, 0.600, 0.625, 0.636   ->  3/5 is the smallest
```
- Shortcut: for fractions just below 1 (like 2/3, 3/4, 4/5), the one whose gap to 1 is biggest is smallest: 2/3 < 3/4 < 4/5.
- Negative numbers flip it: −1/2 is smaller than −1/3.

### Fraction arithmetic
```
   a/b + c/d = (ad + bc) / bd           (or use the LCM of b and d)
   a/b x c/d = ac / bd
   a/b ÷ c/d = a/b x d/c                 (flip and multiply)
   Mixed number: 2 3/4 = (2 x 4 + 3)/4 = 11/4
```
Types: **proper** (numerator < denominator, 3/5), **improper** (7/4), **mixed** (1 3/4), **unit** (1/n), **equivalent** (1/2 = 2/4).

### Unit conversion
```
   Length : 1 m = 100 cm = 1000 mm ,  1 km = 1000 m
   Area   : 1 m^2 = 10,000 cm^2         (100^2)
   Volume : 1 m^3 = 10^6 cm^3           (100^3)

   So  1 cm^3 = 10^-6 m^3 = 0.000001 m^3
```
The rule: for **area** square the linear factor, for **volume** cube it. This is the single most common conversion mistake.

```
   Mass   : 1 kg = 1000 g ,  1 tonne = 1000 kg ,  1 quintal = 100 kg
   Volume : 1 litre = 1000 cm^3 = 1000 ml ,  1 m^3 = 1000 litres
   Time   : 1 hour = 3600 s
   Land (Bangladesh, approx): 1 acre = 100 decimal (shotangsho) = 43,560 sq ft;
                             1 hectare = 2.47 acres (verify local units)
```
**Example 5.** 1 cm³ in m³: `1 cm = 0.01 m`, so `1 cm³ = (0.01)³ = 0.000001 m³ = 10⁻⁶ m³`.

### Fractions, decimals and percentages
| Fraction | Decimal | Percent |
|---|---|---|
| 1/2 | 0.5 | 50% |
| 1/3 | 0.333… | 33⅓% |
| 1/4 | 0.25 | 25% |
| 1/5 | 0.2 | 20% |
| 1/6 | 0.1667 | 16⅔% |
| 1/7 | 0.1429 | 14 2/7 % |
| 1/8 | 0.125 | 12.5% |
| 1/9 | 0.111… | 11 1/9 % |
| 1/10 | 0.1 | 10% |
| 3/4 | 0.75 | 75% |
| 2/3 | 0.667 | 66⅔% |

Learning this table makes percentage questions much faster — `16⅔%` is simply `1/6`.

### Order of operations
```
   BODMAS : Brackets, Order (powers/roots), Division, Multiplication,
            Addition, Subtraction
```
Multiplication and division rank equally, left to right; so do addition and subtraction.
**Example 6.** `8 + 4 × 3 − 6 ÷ 2 = 8 + 12 − 3 = 17` (not 33).
Brackets order: `( )` first, then `{ }`, then `[ ]`; a bar (vinculum) over numbers is solved before everything.

```
                        REAL NUMBERS
                   /                    \
            RATIONAL (a/b)            IRRATIONAL
           /          \               √2, π, e
     INTEGERS      fractions          (non-terminating,
     /     \       1/2, 0.75           non-recurring)
  WHOLE   negative
  0,1,2..
    |
 NATURAL 1,2,3..
```

| Type | Definition | Decimal form |
|---|---|---|
| **Rational** | can be written **a/b** with b ≠ 0 | **terminating or recurring** |
| **Irrational** | cannot | **non-terminating, non-recurring** |

**The decimal test is the practical one: terminating or repeating → rational; endless
without a pattern → irrational.**

**A fraction a/b in lowest terms gives a terminating decimal exactly when b has no prime
factors other than 2 and 5** — which is why 1/8 terminates but 1/3 does not.

**Converting a recurring decimal:** let x = 0.333…, then 10x = 3.333…, so **9x = 3** and
**x = 1/3**. The general shortcut: **0.̅a̅b̅ = ab/99**, and **0.a̅b̅ = (ab − a)/90**.

**Fraction arithmetic reminders:** to add, use the **LCM** of the denominators; to divide,
**multiply by the reciprocal**. To compare fractions quickly, **cross-multiply**. And the
**BODMAS/BIDMAS** order — Brackets, Orders, Division/Multiplication, Addition/Subtraction —
decides every mixed-operation question.
Classifying the number and fixing the units first removes most of the difficulty.

### Common mistakes
- Writing `1 m³ = 100 cm³`. It is `10^6 cm³`.
- Counting 0 as a natural number when the question means counting numbers.
- Misplacing the decimal point when multiplying.
- Doing addition before multiplication in a mixed expression.
- Calling 1 a prime number.
- Thinking 22/7 is π (it is only an approximation; π is irrational).

### Common exam traps & quick MCQ facts
- `0.1 × 0.01 + 1 =` **1.001**.
- `1 cm³ =` **10⁻⁶ m³**; `1 m² = 10⁴ cm²`.
- Largest 2-digit natural number = **99**; smallest = 10.
- 999 − 100 = **899** (largest minus smallest 3-digit).
- Number of 3-digit numbers = 900.
- Smallest prime = 2; smallest composite = 4; smallest natural = 1; smallest whole = 0.
- √2, π, e are irrational; 0.5, 1/3, −7 are rational.
- 0.999… = 1.
- Product of a non-zero rational and an irrational is irrational.
- Same numerator → bigger denominator means smaller fraction.

### How to answer the previous questions
- **`0.1 × 0.01 + 1`:** multiply first (0.001), then add → **1.001**.
- **1 cm³ কত m³:** `(1/100)³ =` **10⁻⁶ m³ (0.000001 m³)**.
- **Which one is the smallest? (fractions/decimals):** convert to decimals or cross-multiply in pairs; same numerator → largest denominator wins as smallest.
- **Largest two-digit natural number:** **99** (natural numbers start at 1; two-digit range 10–99).
- **তিন অংকের বৃহত্তম ও ক্ষুদ্রতম সংখ্যার পার্থক্য:** `999 − 100 =` **899**.

*Source: own knowledge*

**Previous MCQ questions:**
- **0.1 \times 0.01 + 1 = ?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*
- **1\text{ cm}^3 কত \text{m}^3 এর সমান?** *[BPSC Instructor 31.10.2022 compact it 66 (ET: N/A)]*
- **Which one is the smallest?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*

**Previous Written questions:**
- **What is the largest two-digit natural number (a part of the number system, which includes all positive integers from 1 to infinity)?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **১. তিন অংকের বৃহত্তম সংখ্যা ও ক্ষুদ্রতম সংখ্যার পার্থক্য কত?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 943 (ET: N/A)]*

## Functions, Matrices & Vectors (4, 0)

### What this topic is about
- A **function (ফাংশন)** is a machine: put in an input `x`, get exactly one output `f(x)`.
- A **matrix (ম্যাট্রিক্স)** is a rectangular table of numbers, used to solve linear equations and in computer graphics.
- A **vector (ভেক্টর)** is a quantity with both size (magnitude) and direction, such as velocity or force.
- Real-life analogy: a vending machine is a function (button → one item); a marks sheet is a matrix (students × subjects); a push of 10 N towards north is a vector.

### Functions
A **function** `f` assigns exactly one output to each input.
- **Domain** — the set of all allowed **inputs** (x-values).
- **Codomain** — the set the outputs are drawn from.
- **Range** — the set of values actually produced (range ⊆ codomain).

```
   f(x) = 1/x        : domain = all real x except 0
   f(x) = sqrt(x)    : domain = x >= 0
   f(x) = x^2        : domain = all reals, range = y >= 0
   f(x) = log x      : domain = x > 0
   f(x) = 1/(x - 2)  : domain = all reals except 2
```
So "domain of a function" is **the set of input values for which the function is defined**.

How to find a domain (step by step):
1. Remove values that make a **denominator zero**.
2. Keep only values that make what is under an **even root ≥ 0**.
3. Keep only values that make the inside of a **log > 0**.

**Types:**
- **One-to-one (injective)** — different inputs give different outputs (`f(x) = 2x`).
- **Onto (surjective)** — every element of the codomain is hit.
- **Bijective** — both; only a bijection has an inverse.
- **Many-to-one** — two inputs share an output (`x²`: 2 and −2 both give 4). Still a function.
- **One-to-many** is **not** a function.

**Composition and inverse:**
```
   (f o g)(x) = f(g(x))      usually f(g(x)) != g(f(x))
   Inverse: swap x and y, solve for y.
   f(x) = 2x + 3  ->  y = 2x + 3  ->  x = (y - 3)/2  ->  f^-1(x) = (x - 3)/2
```
**Example 1.** `f(x) = x² + 1`, `g(x) = 2x`. Then `f(g(3)) = f(6) = 37`, but `g(f(3)) = g(10) = 20`.

- **Even function:** `f(−x) = f(x)` (x², cos x). **Odd function:** `f(−x) = −f(x)` (x³, sin x).

### Matrices
A **matrix** is a rectangular array of numbers, written `m × n` (rows × columns).

```
   Addition : same size only, element by element
   Scalar multiplication : multiply every element
   Multiplication A(m x n) x B(n x p) = C(m x p)
       -- the inner dimensions must match
       -- C(i, j) = row i of A  dot  column j of B
   AB is generally NOT equal to BA
   Transpose A^T : rows become columns
```
**Example 2 (multiplication).**
```
   [1 2]   [5 6]   [1x5 + 2x7   1x6 + 2x8]   [19 22]
   [3 4] x [7 8] = [3x5 + 4x7   3x6 + 4x8] = [43 50]
```

**Determinant of a 2 × 2 matrix:**
```
   A = [ a  b ]        det(A) = ad - bc
       [ c  d ]
```
**Determinant of a 3 × 3 matrix** (expand along the first row):
```
   | a b c |
   | d e f | = a(ei - fh) - b(di - fg) + c(dh - eg)
   | g h i |
```
Properties: swapping two rows changes the sign; two equal rows → det = 0; `det(AB) = det(A) det(B)`; `det(A^T) = det(A)`; `det(kA) = kⁿ det(A)` for an `n × n` matrix.

**Singular matrix** — a square matrix with `det = 0`. It has **no inverse**.
**Example 3 (singular, find k).** For what `k` is `[[k, 8], [4, 2k]]` singular?
```
   det = k(2k) - 8(4) = 2k^2 - 32 = 0
   k^2 = 16   ->   k = 4 or k = -4
```

**Special matrices:**
| Name | Condition |
|---|---|
| Square | rows = columns |
| Diagonal | non-zero only on the main diagonal |
| Identity `I` | 1 on the diagonal, 0 elsewhere; `AI = A` |
| Zero / null | all elements 0 |
| Symmetric | `A^T = A` |
| Skew-symmetric | `A^T = −A` (diagonal must be 0) |
| Singular | `det(A) = 0` |
| **Idempotent** | `A² = A` |
| Involutory | `A² = I` |
| Nilpotent | `A^k = 0` for some k |
| Orthogonal | `A^T A = I` |
| Upper triangular | all entries below the diagonal are 0 |

**Example 4.** A square matrix with `A² = A` is called **idempotent** (e.g. the identity matrix and the zero matrix are idempotent).

**Inverse of a 2 × 2 matrix:**
```
   A^-1 = (1/det A) [  d  -b ]
                    [ -c   a ]
   Swap a and d, change the signs of b and c, divide by det.
```
Example: `A = [[4, 7], [2, 6]]`, det = 24 − 14 = 10 → `A⁻¹ = (1/10)[[6, −7], [−2, 4]]`.

**Rank:** the number of linearly independent rows (or columns). A non-singular `n × n` matrix has rank `n`.

**Solving equations (Cramer's rule, 2 variables):**
```
   a1 x + b1 y = c1
   a2 x + b2 y = c2
   D = a1 b2 - a2 b1,  Dx = c1 b2 - c2 b1,  Dy = a1 c2 - a2 c1
   x = Dx / D,  y = Dy / D        (D = 0 -> no unique solution)
```

### Vectors
A vector has both **magnitude** and **direction**, written `a = x i + y j + z k` (`i, j, k` are unit vectors along the x, y, z axes).
- **Scalar** = only size (mass, time, speed, temperature). **Vector** = size + direction (velocity, force, displacement).

**Magnitude and unit vector:**
```
   |a| = sqrt(x^2 + y^2 + z^2)
   Unit vector in the direction of a = a / |a|
```
Example: `a = 3i + 4j` → `|a| = 5`, unit vector = `(3/5)i + (4/5)j`.

**Dot (scalar) product** — gives a **number**:
```
   a . b = a1 b1 + a2 b2 + a3 b3 = |a| |b| cos(theta)
   Perpendicular vectors  ->  a . b = 0
   i.i = j.j = k.k = 1      i.j = j.k = k.i = 0
```
**Example 5 (scalar product).** `(5i + j − 3k) · (3i − 4j + 7k)`.
```
   = 5(3) + 1(-4) + (-3)(7)
   = 15 - 4 - 21 = -10
```
A negative dot product means the angle between them is more than 90°.

**Example 6 (angle between vectors).** `a = i + j`, `b = i`.
```
   a.b = 1,  |a| = sqrt2,  |b| = 1
   cos(theta) = 1/sqrt2  ->  theta = 45 degrees
```

**Cross (vector) product** — gives a **vector** perpendicular to both:
```
   |a x b| = |a| |b| sin(theta)
   Parallel vectors  ->  a x b = 0
   i x j = k,  j x k = i,  k x i = j     (reverse order -> minus sign)
   a x b = -(b x a)
             | i   j   k  |
   a x b =   | a1  a2  a3 |
             | b1  b2  b3 |
```
- `|a × b|` = area of the parallelogram made by `a` and `b`; half of it = triangle area.

| Result | Meaning |
|---|---|
| **det(A) = 0** | **singular** — **no inverse exists** |
| **det(A) ≠ 0** | **non-singular** — the inverse exists |
| **A⁻¹ = adj(A) / det(A)** | the inverse formula |

**For a 2×2 matrix [[a, b], [c, d]]:** **det = ad − bc**, and the inverse is
**1/(ad−bc) × [[d, −b], [−c, a]]** — swap a and d, negate b and c, divide by the
determinant.

**Matrix rules that are examined:**
- **Multiplication is NOT commutative: AB ≠ BA** in general.
- AB is defined only when the **columns of A equal the rows of B**; the result is
  **rows(A) × cols(B)**.
- **(AB)⁻¹ = B⁻¹A⁻¹** and **(AB)ᵀ = BᵀAᵀ** — note the **reversed order**.
- **det(AB) = det(A) × det(B)**.

**Types:** **symmetric** (Aᵀ = A), **skew-symmetric** (Aᵀ = −A, so the diagonal is all
zero), **identity**, **diagonal**, **orthogonal** (Aᵀ = A⁻¹).

**Functions:** a function is **one-one (injective)** if different inputs give different
outputs, **onto (surjective)** if every element of the codomain is reached, and
**bijective** if both — which is exactly the condition for an **inverse function** to exist.
**Vectors:** **dot product a·b = \|a\|\|b\|cosθ** (a scalar, **zero when perpendicular**);
**cross product** gives a vector perpendicular to both, **zero when parallel**.
For a matrix the determinant decides everything; for vectors, "dot gives a number, cross gives a vector" is the whole distinction.

### Dot vs cross product
| | Dot product | Cross product |
|---|---|---|
| Result | scalar (number) | vector |
| Formula | `|a||b| cos θ` | `|a||b| sin θ` (direction by right-hand rule) |
| Zero when | perpendicular | parallel |
| Order | `a·b = b·a` | `a×b = −b×a` |
| Use | angle, work done | area, torque |

### Common mistakes
- Multiplying matrices of mismatched sizes, or assuming `AB = BA`.
- Writing the dot product as a vector. It is a **scalar**.
- Forgetting the minus signs in the 2×2 inverse formula.
- Thinking a singular matrix is one full of zeros — it only needs `det = 0`.
- Mixing up domain (inputs) with range (outputs).
- Forgetting the negative root (`k² = 16` gives k = ±4).

### Common exam traps & quick MCQ facts
- Domain = set of allowed **inputs**; range = set of actual outputs.
- `A² = A` → **idempotent**; `A² = I` → involutory; `Aᵏ = 0` → nilpotent.
- Singular ⇔ `det = 0` ⇔ no inverse.
- `[[k, 8], [4, 2k]]` singular → **k = ±4**.
- `(5i + j − 3k)·(3i − 4j + 7k) =` **−10**.
- `(AB)ᵀ = BᵀAᵀ`; `(AB)⁻¹ = B⁻¹A⁻¹`.
- An `m × n` matrix has `mn` elements.
- `i × i = 0`, `i · i = 1`.
- Perpendicular → dot = 0; parallel → cross = 0.
- Only bijective functions have inverses.

### How to answer the previous questions
- **k for which `[[k, 8], [4, 2k]]` is singular:** set `2k² − 32 = 0` → **k = ±4**.
- **Scalar product of `5i + j − 3k` and `3i − 4j + 7k`:** multiply matching components and add → **−10**.
- **Square matrix with `A² = A`:** **idempotent matrix**.
- **Domain of a function is:** the **set of all input values (x) for which the function is defined**.

*Source: own knowledge*

**Previous MCQ questions:**
- **Value for k, for which A = \begin{bmatrix} k & 8 \\ 4 & 2k \end{bmatrix} is a singular matrix is---?** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*
- **The scalar product of 5\hat{i}+\hat{j}-3\hat{k} and 3\hat{i}-4\hat{j}+7\hat{k} is ______ ?** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*
- **If for a square matrix A, A^2 = A then such a matrix known as-** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)]*
- **Domain of a function is-** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*

## Numerical Methods, Root Finding & Optimization (2, 2)

### What this topic is about
- **Numerical methods (নিউমেরিক্যাল মেথড)** find approximate answers step by step when an exact formula is impossible or too hard (e.g. `x³ − x − 1 = 0`, `x = cos x`).
- A **root** of `f(x) = 0` is a value of `x` that makes `f(x)` zero — where the graph cuts the x-axis.
- **Optimization** (here: linear programming and the simplex method) finds the best value (maximum profit, minimum cost) under limits.
- Real-life analogy: guessing a number between 1 and 100 by asking "higher or lower?" — each answer halves the range. That is exactly the bisection method.

### Why numerical methods
Many equations cannot be solved exactly. Numerical methods find the root step by step, to any accuracy you want.
- **Iteration** = repeating the same rule, each time using the last answer.
- **Convergence** = the answers get closer and closer to the true root.
- **Tolerance** = how close is "close enough" (e.g. 0.001).
- **Intermediate Value Theorem:** if `f` is continuous and `f(a)`, `f(b)` have opposite signs, at least one root lies between `a` and `b`. This is the foundation of bracketing methods.

**Methods for finding a root of `f(x) = 0` (names often asked):**
1. **Bisection method** (interval halving) — bracketing
2. **False position (Regula Falsi)** — bracketing
3. **Newton–Raphson method** — open, uses the derivative
4. **Secant method** — open, no derivative
5. **Fixed-point (simple) iteration** — rewrite as `x = g(x)`
6. Graphical method and Muller's method (less common)

### Bisection method
Needs two starting points `a` and `b` with `f(a)` and `f(b)` of **opposite signs** — then a root must lie between them.
```
   1. Check f(a) x f(b) < 0
   2. Take the midpoint  c = (a + b)/2
   3. If f(a) x f(c) < 0, the root is in [a, c], so set b = c
      Otherwise the root is in [c, b], so set a = c
      (If f(c) = 0 exactly, c is the root - stop.)
   4. Repeat until |b - a| is smaller than the required accuracy
```
It is **slow but always works** (guaranteed convergence), and the error halves each step:
```
   error after n steps <= (b - a) / 2^n
   steps needed for accuracy e :  n >= log2( (b - a) / e )
```
Example: interval length 1, accuracy 0.001 → `2ⁿ ≥ 1000` → **n = 10** steps.

**Worked example 1 (written question).** Find a root of `x² − 3 = 0` in [1, 2].
```
   f(1) = -2  (negative)      f(2) = 1  (positive)   -> a root is inside

   step   a        b        c = mid    f(c)       new interval
   1      1        2        1.5       -0.75       [1.5, 2]
   2      1.5      2        1.75      +0.0625     [1.5, 1.75]
   3      1.5      1.75     1.625     -0.3594     [1.625, 1.75]
   4      1.625    1.75     1.6875    -0.1523     [1.6875, 1.75]
   5      1.6875   1.75     1.71875   -0.0459     [1.71875, 1.75]
   6      1.71875  1.75     1.734375  +0.0081     [1.71875, 1.734375]
   7      1.71875  1.734375 1.7265625 -0.0190     [1.7265625, 1.734375]
   ...converging to  sqrt(3) = 1.7320508...
```
Answer: root ≈ **1.732** (true value √3).

How to explain it in a written answer (বাইসেকশান পদ্ধতি): state the condition `f(a)f(b) < 0`, the midpoint rule, the interval-replacement rule, the stopping rule, then show 4–6 rows of the table.

### False position (Regula Falsi)
Instead of the midpoint, use the point where the straight line joining `(a, f(a))` and `(b, f(b))` cuts the x-axis:
```
   c = ( a f(b) - b f(a) ) / ( f(b) - f(a) )
```
**Example 2.** `x² − 3` on [1, 2]: `c = (1×1 − 2×(−2))/(1 − (−2)) = 5/3 = 1.667`; f(1.667) = −0.222 → new interval [1.667, 2]. Faster than bisection here.

### Newton–Raphson method
```
   x_(n+1) = x_n - f(x_n) / f'(x_n)
      x_n    = current guess
      f(x_n) = function value at the guess
      f'(x_n)= slope (derivative) at the guess
```
Idea: draw the tangent at the current point and slide down it to where it meets the x-axis.

Fast — it has **quadratic convergence**, which means the number of correct digits roughly **doubles** at every iteration. So after `k` iterations the number of correct digits is multiplied by about `2^k`.

For a square root, `f(x) = x² − N` gives the famous formula:
```
   x_(n+1) = (1/2)( x_n + N / x_n )
```
**Example 3.** `√3` starting from `x₀ = 2`:
```
   x1 = (2 + 1.5)/2       = 1.75
   x2 = (1.75 + 1.7143)/2 = 1.732143
   x3 = 1.7320508...      -> already about 8 correct digits
   correct digits roughly: 1 -> 2 -> 4 -> 8  (doubling)
```
**Example 4 (non-square-root).** `f(x) = x³ − 2x − 5`, `x₀ = 2`.
```
   f(2) = 8 - 4 - 5 = -1,   f'(x) = 3x^2 - 2,  f'(2) = 10
   x1 = 2 - (-1)/10 = 2.1
   f(2.1) = 9.261 - 4.2 - 5 = 0.061,  f'(2.1) = 11.23
   x2 = 2.1 - 0.061/11.23 = 2.0946
```
Weakness: it needs the derivative, and it fails or diverges if `f'(x)` is near zero or the starting guess is poor.

### Secant and fixed-point (short)
```
   Secant : x_(n+1) = x_n - f(x_n) (x_n - x_(n-1)) / ( f(x_n) - f(x_(n-1)) )
            (Newton-Raphson with the derivative replaced by a slope of two points)
   Fixed point : rewrite f(x) = 0 as x = g(x), then x_(n+1) = g(x_n)
                 converges if |g'(x)| < 1 near the root
```

### Comparison
| Method | Needs | Speed (order) | Always converges? |
|---|---|---|---|
| Bisection | Two points bracketing the root | Slow (linear, order 1) | Yes |
| False position | Two bracketing points | Medium (linear, usually faster) | Yes |
| Newton–Raphson | One point + derivative | Very fast (quadratic, order 2) | No |
| Secant | Two points, no derivative | Fast (about 1.62) | No |
| Fixed-point | `x = g(x)` form | Linear | Only if `|g'| < 1` |

### Simplex method (linear programming)
**Linear programming (LP):** maximise or minimise a linear **objective function** (e.g. `Z = 3x + 5y`) subject to linear **constraints** (`x + y ≤ 4`, `x, y ≥ 0`).
- The **feasible region** is the area that satisfies all constraints. The optimum is always at a **corner (vertex)**.
- **Graphical method** (2 variables): draw the constraints, find the corners, evaluate `Z` at each, pick the best.
- **Simplex method** (any number of variables, by G. B. Dantzig, 1947): moves from corner to corner of the feasible region until no improvement is possible.
- **Slack variable** is added to a `≤` constraint, **surplus** is subtracted from a `≥` constraint, **artificial** variables are used in Big-M / two-phase methods.
- **Basic variables** are those currently in the solution; **non-basic** variables are set to zero.

Reading the table at any iteration (maximisation), with `Δⱼ = Zⱼ − Cⱼ`:
```
   Some Delta_j < 0                 -> the solution can still be improved
                                       (most negative Delta_j enters the basis)
   All  Delta_j >= 0                -> optimal solution reached
   Delta_j = 0 for a NON-BASIC var  -> the solution is optimal but NOT unique;
                                       there are ALTERNATIVE optimal solutions
   Entering column with no positive entry -> UNBOUNDED solution
   Artificial variable still positive at the end -> INFEASIBLE problem
```
That `Δⱼ = 0` line is the standard exam point: a zero `Δⱼ` on a non-basic variable means that variable can enter the basis without changing the objective value, so **multiple (alternative) optimal solutions** exist.

**Example 5 (graphical LP).** Maximise `Z = 3x + 2y` subject to `x + y ≤ 4`, `x ≤ 3`, `x, y ≥ 0`.
```
   Corners: (0,0) Z=0 ; (3,0) Z=9 ; (3,1) Z=11 ; (0,4) Z=8
   Maximum Z = 11 at x = 3, y = 1
```

| Method | Idea | Convergence |
|---|---|---|
| **Bisection** | **bracket a root with f(a)·f(b) < 0**, then halve the interval repeatedly | **slow but guaranteed** |
| **False position (Regula Falsi)** | like bisection but uses the chord | slow, guaranteed |
| **Newton-Raphson** | **xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)** | **fast (quadratic)** but **can fail** |
| **Secant** | Newton without needing f′ | fast, not guaranteed |

**The bracketing condition f(a)·f(b) < 0 means the function changes sign, so by the
intermediate value theorem a root must lie between** — that is why bisection can never fail.

**Newton-Raphson is the fastest and the most often asked**, but its failure modes are
examinable: it **breaks down when f′(x) = 0** (division by zero), it can **diverge** from a
poor starting guess, and it may **oscillate** between two values.

**Numerical integration:**
- **Trapezoidal rule:** **h/2 [y₀ + 2(y₁+…+yₙ₋₁) + yₙ]**
- **Simpson’s 1/3 rule:** **h/3 [y₀ + 4(odd) + 2(even) + yₙ]** — needs an **even number of
  intervals**, and is **more accurate** than the trapezoidal rule.

**Errors:** **absolute error = \|true − approximate\|**; **relative error = absolute/true**;
**round-off** error comes from limited precision, **truncation** error from cutting an
infinite process short.
Bisection trades speed for safety; Newton–Raphson trades safety for speed.

### Errors (short)
- **Absolute error** = |true − approximate|. **Relative error** = absolute error / |true|. **Percentage error** = relative × 100.
- **Round-off error** comes from limited digits; **truncation error** comes from stopping an infinite process early.

### Common mistakes
- Starting bisection without checking that the signs differ.
- Forgetting that Newton–Raphson needs `f'(x)`, not `f(x)`, in the denominator.
- Rounding too early — keep extra digits until the final answer.
- Reading `Δⱼ = 0` on a **basic** variable as an alternative optimum; it must be a **non-basic** variable.
- Replacing the wrong end of the interval in bisection (keep the half where the sign changes).

### Common exam traps & quick MCQ facts
- Bisection always converges; it is the slowest of the common methods.
- Bisection error after n steps ≤ (b − a)/2ⁿ.
- Newton–Raphson: order 2 (quadratic); digits roughly **double** each iteration.
- Newton's square-root formula: `x_(n+1) = (x_n + N/x_n)/2`.
- Secant order ≈ 1.618; needs no derivative.
- Regula falsi = method of false position.
- Simplex: `Δⱼ = 0` for a non-basic variable → **alternative (multiple) optimal solutions**.
- All `Δⱼ ≥ 0` (maximisation) → optimal.
- LP optimum lies at a corner point of the feasible region.
- Simplex method was developed by George Dantzig (1947).

### How to answer the previous questions
- **Simplex: `Δⱼ` = 0 for a non-basic variable:** the solution is **optimal but not unique — alternative optimal solutions exist**.
- **k Newton–Raphson iterations for a square root — accuracy:** quadratic convergence → correct digits roughly **double each iteration** (about `2ᵏ` times the starting digits).
- **Root of `x² − 3 = 0` in [1, 2]:** show `f(1) < 0 < f(2)`, then a bisection table (or Newton from x₀ = 2) → **x ≈ 1.732**.
- **মূল নির্ণয়ের পদ্ধতির নাম ও বাইসেকশান পদ্ধতি ব্যাখ্যা:** list Bisection, False position, Newton–Raphson, Secant, Fixed-point iteration; then explain bisection's 4 steps, error formula, and a short worked table.

*Source: own knowledge*

**Previous MCQ questions:**
- **At any iteration of simplex method, if \Delta_j\ (Z_j - C_j) corresponding to any non-basic variable X_j is obtained as zero, the solution under the test is-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*
- **K iteration by Newton-Raphson of a following square root of a number increases accuracy in number of digits?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*

**Previous Written questions:**
- **Determine the root of the given equation x^2 - 3 = 0 for x \in [1, 2]** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 458 (ET: BUET)]*
- **(ক) কোন একটি সমীকরণের মূল নির্ণয়ের জন্য নিউমেরিক্যাল এনালাইসিসে ব্যবহৃত বিভিন্ন পদ্ধতির নাম লিখুন এবং বাইসেকশান পদ্ধতি ব্যবহার করে সমীকরণটির মূল নির্ণয়ের পদ্ধতি ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1073 (ET: N/A)]*

## Clock Angles & Angular Measure (4, 0)

### What this topic is about
- **Clock problems (ঘড়ির সমস্যা)** ask the angle between the hour hand and the minute hand at a given time, or the time when they make a given angle.
- **Angular measure** is the general idea of measuring turning in degrees or radians — used for wheels, fans and gears too.
- Real-life analogy: a race on a circular track. The minute hand is the fast runner, the hour hand is the slow runner. How far apart they are is the angle.

### The basic numbers
```
   A full circle          = 360 degrees
   The dial has 12 hours  -> each hour mark = 360/12 = 30 degrees
   The dial has 60 minutes -> each minute mark = 360/60 = 6 degrees

   Minute hand : 360 degrees in 60 minutes  =  6 degrees per minute
   Hour hand   : 360 degrees in 12 hours    =  0.5 degrees per minute
                 (= 30 degrees per hour)
   Relative speed of minute over hour = 6 - 0.5 = 5.5 degrees per minute
   Second hand : 6 degrees per second (360 degrees per minute)
```

### Position of each hand (measured clockwise from 12)
```
   Hour hand position   = 30H + 0.5M     degrees
   Minute hand position = 6M             degrees
      H = hour on the dial (12 counts as 0), M = minutes past the hour
```

### The angle formula
```
   Angle = | 30 H - 5.5 M |

   H = hour reading, M = minutes past the hour
   If the result is more than 180, take  360 - result  (the smaller angle).
   The two angles always add up to 360 (smaller + reflex).
```
How it comes: `(30H + 0.5M) − 6M = 30H − 5.5M`.

**Example 1 (whole hour).** At exactly 4 o'clock (H = 4, M = 0):
```
   Angle = |30(4) - 5.5(0)| = 120 degrees
```
Shortcut at an exact hour: angle = 30 × H (if > 180, use 360 − it). 4 o'clock = 120°, 9 o'clock = 270° → **90°**.

**Example 2 (half past — the classic trap).** At 6:30 (H = 6, M = 30):
```
   Angle = |30(6) - 5.5(30)| = |180 - 165| = 15 degrees
```
Note the trap: at 6:30 the hour hand is **not** on 6 — it has moved half way to 7 (15° past 6). Beginners answer 0° or 180°; the answer is **15°** (সাড়ে ছয়টায় ক্ষুদ্রতম কোণ ১৫°).

**Example 3.** At 3:20:
```
   Angle = |30(3) - 5.5(20)| = |90 - 110| = 20 degrees
```

**Example 4 (needs the 360 rule).** At 10:10:
```
   Angle = |300 - 55| = 245  ->  smaller angle = 360 - 245 = 115 degrees
```

**Example 5 (with seconds).** At 2:15:30 → M = 15.5: `|60 − 85.25| = 25.25°`.

### Standard clock situations
```
   Hands together (0 degrees)  : 11 times in 12 hours (22 times a day)
   Hands opposite (180 degrees): 11 times in 12 hours (22 times a day)
   Hands at right angles       : 22 times in 12 hours (44 times a day)
   Hands in a straight line (0 or 180): 22 times in 12 hours (44 a day)

   The hands overlap every 720/11 = 65 5/11 minutes
```
The reason there are 11, not 12, overlaps is that between 11 and 12 o'clock the hands meet only at 12.
- Hands coincide between 3 and 4 at `M = 30×3/5.5 = 16 4/11` minutes past 3.

### Time for a given angle
Rearranging the formula:
```
   M = ( 30H -+ Angle ) / 5.5   =  (2/11)(30H -+ Angle)
   Use both signs; keep answers between 0 and 60.
```
**Example 6.** After 4 o'clock, when are the hands at 90°?
```
   M = (120 - 90)/5.5 = 5.45 min   ->  about 4:05:27
   M = (120 + 90)/5.5 = 38.18 min  ->  about 4:38:11
```

### Faulty clocks (gaining / losing time)
- A clock that gains 5 minutes per hour shows 65 minutes for every 60 true minutes. True time = shown time × 60/65.
- A correct clock shows the hands together every 65 5/11 min; if they meet every 64 min, the clock is **gaining** time (verify the direction with the formula: gain per day = (720/11 − 64)/64 × 1440 minutes).

### Angular measure in general
The same idea applies to any rotating object.
```
   1 revolution = 360 degrees = 2 pi radians
   Degrees = revolutions x 360
   rpm = revolutions per minute ;  rps = rpm / 60
   Angular speed (degrees/s) = rps x 360
   Angular speed (rad/s)     = omega = 2 pi x rps
```
**Example 7 (wheel).** A wheel turns 90 times per minute. How many degrees per second?
```
   90 revolutions / 60 seconds = 1.5 revolutions per second
   1.5 x 360 = 540 degrees per second
   (in radians: 1.5 x 2pi = 3pi rad/s)
```
**Example 8 (distance by a wheel).** A wheel of radius 35 cm makes 100 turns. Distance = `100 × 2πr = 100 × 2 × 22/7 × 35 = 22,000 cm = 220 m`.

**Degrees and radians:**
```
   180 degrees = pi radians
   1 radian    = 180/pi = 57.3 degrees (approx)
   degrees -> radians : multiply by pi/180
   radians -> degrees : multiply by 180/pi
   Arc length  = r x theta   (theta in radians)
   Sector area = (1/2) r^2 theta
```
Other units: 1 degree = 60 minutes (′), 1 minute = 60 seconds (″). A **grade (gon)**: right angle = 100 grades.

| Hand | Speed | Position at H:M |
|---|---|---|
| **Minute hand** | **6° per minute** (360° ÷ 60) | **6M** |
| **Hour hand** | **0.5° per minute** (30° per hour) | **30H + 0.5M** |

> **Angle = \|30H − 5.5M\|**, and if the result exceeds 180°, subtract it from 360°

**That formula comes straight from the two rows:** (30H + 0.5M) − 6M = 30H − 5.5M. The
**relative speed of the minute hand over the hour hand is 5.5° per minute**, which is the
number every clock question turns on.

**Standard results:**
- The hands **coincide 11 times in 12 hours** (22 times a day), every **65µ₁₁ minutes**.
- They are **opposite (180°) 11 times in 12 hours**.
- They are at **right angles 22 times in 12 hours** (44 times a day).

**Worked example — the angle at 3:40:** |30×3 − 5.5×40| = |90 − 220| = **130°**.

**Faulty clocks:** if a clock gains or loses time, compare it against the **true elapsed
time** and scale proportionally — a clock gaining 5 minutes a day covers 24 h 5 min of
“clock time” in 24 h of real time.
The hour hand keeps moving during the hour — remembering that solves almost every clock question.

### Quick angle table (exact hours)
| Time | Angle | Time | Angle |
|---|---|---|---|
| 1:00 | 30° | 7:00 | 150° |
| 2:00 | 60° | 8:00 | 120° |
| 3:00 | 90° | 9:00 | 90° |
| 4:00 | 120° | 10:00 | 60° |
| 5:00 | 150° | 11:00 | 30° |
| 6:00 | 180° | 12:00 | 0° |

### Common mistakes
- Treating the hour hand as fixed on the hour mark.
- Forgetting to convert a result above 180° into the smaller angle.
- Saying the hands overlap 12 times in 12 hours (it is 11).
- Mixing up degrees per minute for the two hands (6 vs 0.5).
- In wheel questions, forgetting to convert per minute to per second.

### Common exam traps & quick MCQ facts
- Minute hand 6°/min; hour hand 0.5°/min; relative 5.5°/min.
- 4:00 → **120°**; 6:30 → **15°**; 3:00 → 90°; 3:30 → 75°; 12:30 → 165°.
- Hands overlap 11 times in 12 h, 22 times a day.
- Right angle 44 times a day.
- Overlap interval = 65 5/11 minutes.
- 90 rpm = 1.5 rps = **540°/s**.
- π rad = 180°, 1 rad ≈ 57.3°.
- Hour hand turns 30° per hour, 720° per day.

### How to answer the previous questions
- **চাকা প্রতি মিনিটে ৯০ বার ঘুরলে ১ সেকেন্ডে কত ডিগ্রি:** `90/60 = 1.5` rps × 360 → **540°**.
- **সাড়ে ছয়টায় ক্ষুদ্রতম কোণ:** `|180 − 165| =` **15°**.
- **৪টায় দুই কাঁটার কোণ (both versions):** `30 × 4 =` **120°**.

*Source: own knowledge*

**Previous MCQ questions:**
- **একটি গাড়ির ঢাকা প্রতি মিনিটে ৯০ বার ঘুরলে ১ সেকেন্ডে কত ডিগ্রি ঘুরবে?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*
- **সাড়ে ছয়টার সময় ঘণ্টা ও মিনিটের কাঁটার মধ্যে ক্ষুদ্রতম কোণের পরিমাণ কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*
- **ঘড়িতে এখন ৪ টা বাজে, ঘণ্টার কাটা ও মিনিটের কাটার মধ্যকার কোণ কত? ১২০ ডিগ্রি** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*
- **ঘড়িতে এখন ৪ টা বাজে, ঘণ্টার কাঁটা ও মিনিটের কাঁটার মধ্যকার কোণ কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*

## Calculus — Differentiation & Integration (1, 2)

### What this topic is about
- **Calculus (ক্যালকুলাস)** is the maths of change.
- **Differentiation (অন্তরীকরণ)** finds how fast something changes — the **slope** of a curve at a point (speed from distance, growth rate from population).
- **Integration (যোগজীকরণ)** does the reverse — it adds up tiny pieces to get a **total** (area under a curve, distance from speed).
- Real-life analogy: a car's speedometer shows the derivative of distance; the odometer shows the integral of speed.
- **Fundamental theorem of calculus:** integration and differentiation undo each other — `d/dx ∫f(x)dx = f(x)`.

### Differentiation basics
The derivative `f'(x)` (also written `dy/dx`) is the **rate of change**, or the slope of the tangent.
```
   Definition: f'(x) = limit as h -> 0 of [ f(x + h) - f(x) ] / h

   d/dx (x^n)    = n x^(n-1)
   d/dx (c)      = 0                (c = constant)
   d/dx (c f)    = c f'
   d/dx (e^x)    = e^x
   d/dx (a^x)    = a^x ln a
   d/dx (ln x)   = 1/x
   d/dx (sin x)  = cos x
   d/dx (cos x)  = -sin x
   d/dx (tan x)  = sec^2 x
   d/dx (sqrt x) = 1/(2 sqrt x)

   Sum rule     : (u + v)' = u' + v'
   Product rule : (uv)'   = u'v + uv'
   Quotient rule: (u/v)'  = (u'v - uv') / v^2
   Chain rule   : d/dx f(g(x)) = f'(g(x)) . g'(x)
```
**Example 1 (chain rule).** `y = (3x² + 1)⁵`.
```
   outer: u^5 -> 5u^4 ;  inner: 3x^2 + 1 -> 6x
   dy/dx = 5(3x^2 + 1)^4 x 6x = 30x (3x^2 + 1)^4
```
**Example 2 (product rule).** `y = x² sin x` → `y' = 2x sin x + x² cos x`.

### Increasing or decreasing
```
   f'(x) > 0 everywhere  ->  the function is strictly INCREASING
   f'(x) < 0 everywhere  ->  strictly DECREASING
   f'(x) >= 0 and zero only at isolated points -> still INCREASING
   f'(x) = 0             ->  a stationary point (max, min or inflection)
```
**Example 3 (MCQ style).** Is `f(x) = x + cos x` increasing or decreasing?
```
   f'(x) = 1 - sin x
   sin x never exceeds 1, so 1 - sin x >= 0 for every x.
   It equals 0 only at isolated points (x = pi/2 + 2k pi).
   -> f is an INCREASING function (monotonically increasing) on all real x.
```
Similar: `x − sin x` is increasing; `cos x − x` is decreasing (`−sin x − 1 ≤ 0`).

### Maxima and minima
```
   1. Solve f'(x) = 0 to find the critical points
   2. f''(x) > 0  ->  minimum   (curve holds water, like a cup)
      f''(x) < 0  ->  maximum   (curve spills water, like a cap)
      f''(x) = 0  ->  test fails; check the sign of f' on both sides
```
**Example 4.** `f(x) = x³ − 3x`.
```
   f'(x) = 3x^2 - 3 = 0  ->  x = 1 or x = -1
   f''(x) = 6x
   x = 1  : f'' = 6 > 0  -> minimum, f(1) = -2
   x = -1 : f'' = -6 < 0 -> maximum, f(-1) = 2
```
Application: a rectangle with fixed perimeter `P` has the largest area when it is a **square** (side `P/4`).

### Limits (short)
- `lim (sin x)/x = 1` as `x → 0`.
- `lim (1 + 1/n)ⁿ = e ≈ 2.718` as `n → ∞`.
- For `0/0` forms, factor and cancel, or use **L'Hôpital's rule**: `lim f/g = lim f'/g'`.

### Integration basics
```
   ∫ x^n dx = x^(n+1)/(n+1) + C      (n != -1)
   ∫ 1/x dx = ln|x| + C
   ∫ e^x dx = e^x + C
   ∫ a^x dx = a^x / ln a + C
   ∫ sin x dx = -cos x + C
   ∫ cos x dx =  sin x + C
   ∫ sec^2 x dx = tan x + C
   ∫ k f(x) dx = k ∫ f(x) dx
      C = constant of integration (any constant differentiates to 0)
```
Definite integral:
```
   ∫ from a to b of f(x) dx = F(b) - F(a)      where F' = f
   No "+ C" is needed for a definite integral.
   ∫ from a to a = 0          ∫ from b to a = - ∫ from a to b
```

**Worked example 5 (definite integral, written).** `∫₀² (2x² + 3x) dx`.
```
   Antiderivative F(x) = 2x^3/3 + 3x^2/2

   F(2) = 2(8)/3 + 3(4)/2 = 16/3 + 6 = 34/3
   F(0) = 0

   Answer = 34/3 = 11 1/3 = 11.333...
```

### Integration by substitution
Put the "inside" function equal to `t`.
**Example 6.** `∫ 2x (x² + 1)³ dx`.
```
   Let t = x^2 + 1, dt = 2x dx
   ∫ t^3 dt = t^4/4 + C = (x^2 + 1)^4 / 4 + C
```

### Integration by parts
```
   ∫ u dv = uv - ∫ v du
```
Choose `u` by **LIATE**: Logarithmic, Inverse trig, Algebraic, Trigonometric, Exponential — the one earlier in the list becomes `u`.

**Example 7.** `∫ x eˣ dx`: `u = x`, `dv = eˣ dx` → `x eˣ − ∫ eˣ dx = eˣ(x − 1) + C`.

**Worked example 8 (written).** `∫ eˣ cos x dx`.
This needs parts **twice** and then a rearrangement.
```
   Let I = ∫ e^x cos x dx

   Step 1: u = cos x, dv = e^x dx  ->  du = -sin x dx, v = e^x
       I = e^x cos x + ∫ e^x sin x dx

   Step 2: for ∫ e^x sin x dx, take u = sin x, dv = e^x dx
       ∫ e^x sin x dx = e^x sin x - ∫ e^x cos x dx = e^x sin x - I

   Substitute back:
       I = e^x cos x + e^x sin x - I
      2I = e^x (sin x + cos x)
       I = (e^x / 2)(sin x + cos x) + C
```
This "bring I to the other side" trick is worth memorising — the same pattern handles `∫ eˣ sin x dx = (eˣ/2)(sin x − cos x) + C`.
Check by differentiating: `d/dx [eˣ(sin x + cos x)/2] = eˣ(sin x + cos x)/2 + eˣ(cos x − sin x)/2 = eˣ cos x` ✔.

### Useful integration results
```
   ∫ e^(ax) sin(bx) dx = e^(ax)(a sin bx - b cos bx)/(a^2 + b^2) + C
   ∫ e^(ax) cos(bx) dx = e^(ax)(a cos bx + b sin bx)/(a^2 + b^2) + C
   ∫ 1/(1 + x^2) dx   = tan^-1 x + C
   ∫ 1/sqrt(1 - x^2) dx = sin^-1 x + C
```
Checking the worked example with `a = b = 1` gives `eˣ(cos x + sin x)/2`. ✔

### Area under a curve
```
   Area between the curve y = f(x) and the x-axis from a to b = ∫ f(x) dx
```
If the curve dips below the axis, split the integral at the crossing points and take the absolute value of each piece, otherwise the parts cancel.
Example: area under `y = x²` from 0 to 3 = `[x³/3]₀³ = 9` square units.

| | **Differentiation** | **Integration** |
|---|---|---|
| Gives | **rate of change / slope of the tangent** | **area under the curve / total** |
| Power rule | **d/dx(xⁿ) = n·xⁿ⁻¹** | **∫xⁿ dx = xⁿ⁺¹/(n+1) + C** |

**The two are inverse operations** — the fundamental theorem of calculus — which is why the
power rule reverses so neatly. **Never omit the constant C** in an indefinite integral.

**Standard derivatives:** **d/dx(sin x) = cos x** · **d/dx(cos x) = −sin x** ·
**d/dx(eˣ) = eˣ** · **d/dx(ln x) = 1/x** · constant → **0**.

**Rules:** **product (uv)′ = u′v + uv′** · **quotient (u/v)′ = (u′v − uv′)/v²** ·
**chain dy/dx = dy/du × du/dx**.

**Maxima and minima — the standard application:** set **f′(x) = 0** to find the critical
points, then use the second derivative: **f″(x) < 0 → maximum**, **f″(x) > 0 → minimum**,
**f″(x) = 0 → possible point of inflection**.

**Definite integral:** **∫ₐᵇ f(x)dx = F(b) − F(a)**, which gives the **area between the
curve and the x-axis** — counting area below the axis as negative.
Differentiation breaks a total into a rate; integration builds a rate back into a total.

### Differentiation vs integration
| | Differentiation | Integration |
|---|---|---|
| Finds | rate / slope | total / area |
| `xⁿ` becomes | `n xⁿ⁻¹` | `xⁿ⁺¹/(n+1) + C` |
| `sin x` becomes | `cos x` | `−cos x + C` |
| Constant | disappears | `+ C` appears |
| Physics | distance → speed | speed → distance |

### Common mistakes
- Forgetting `+ C` in an indefinite integral.
- Applying `x^(n+1)/(n+1)` when `n = −1` — that case gives `ln|x|`.
- Substituting the limits in the wrong order (it is `F(b) − F(a)`).
- Stopping after one round of integration by parts when the problem needs two.
- Getting the sign of `d/dx cos x` (−sin x) or `∫ sin x` (−cos x) wrong.
- Forgetting the inner derivative in the chain rule.

### Common exam traps & quick MCQ facts
- `x + cos x` is **increasing** (`f' = 1 − sin x ≥ 0`).
- `d/dx(eˣ) = eˣ`; `∫eˣ dx = eˣ + C`.
- `d/dx(ln x) = 1/x`; `∫(1/x) dx = ln|x| + C`.
- `∫₀² (2x² + 3x) dx = 34/3`.
- `∫ eˣ cos x dx = (eˣ/2)(sin x + cos x) + C`.
- `f' = 0` → critical point; `f'' > 0` → minimum, `f'' < 0` → maximum.
- Derivative of a constant = 0.
- `lim (sin x)/x = 1` as x → 0.
- LIATE decides `u` in integration by parts.

### How to answer the previous questions
- **The function `f(x) = x + cos x` is ___:** `f'(x) = 1 − sin x ≥ 0` → **increasing (monotonically increasing)** for all real x.
- **`∫₀² (2x² + 3x) dx`:** antiderivative `2x³/3 + 3x²/2`, put 2 and 0 → **34/3 ≈ 11.33**.
- **`∫ eˣ cos x dx`:** integrate by parts twice, move `I` to the left → **(eˣ/2)(sin x + cos x) + C**; check by differentiating.

*Source: own knowledge*

**Previous MCQ questions:**
- **The function f(x)=x+\cos x is ______ ?** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*

**Previous Written questions:**
- **(a)** $\int_0^2 (2x^2+3x)dx$ *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1324 (ET: DU)]*
- **Solve the problem: \int e^x \cos x\,dx** *[BREB Assistant General Manager (IT) 2021 compact it 935 (ET: N/A)]*

## Coordinate Geometry & Straight Lines (2, 1)

### What this topic is about
- **Coordinate geometry (স্থানাংক জ্যামিতি)** places shapes on an x–y grid so that geometry becomes algebra.
- Every point is a pair `(x, y)`: `x` = distance along the horizontal axis, `y` = distance along the vertical axis. The meeting point `(0, 0)` is the **origin**.
- Exams ask: distance, midpoint, centroid, area of a triangle, slope and equation of a line, distance between parallel lines, and equations of circles and tangents.
- Real-life analogy: a city map with streets numbered east–west and north–south. "Go to 3rd street, 4th avenue" is a coordinate.

### Quadrants
```
          y
     II   |   I
   (-,+)  |  (+,+)
   -------+-------- x
    III   |   IV
   (-,-)  |  (+,-)
```

### Points
```
   Distance between (x1,y1) and (x2,y2) = sqrt( (x2-x1)^2 + (y2-y1)^2 )
   Distance from origin to (x, y)       = sqrt( x^2 + y^2 )

   Midpoint = ( (x1+x2)/2 , (y1+y2)/2 )

   Section formula (divides in m : n internally):
       ( (m x2 + n x1)/(m+n) , (m y2 + n y1)/(m+n) )
```
**Example 1.** Distance between (1, 2) and (4, 6) = `√(9 + 16) =` **5**; midpoint = (2.5, 4).

**Centroid of a triangle** — the average of the three vertices (meeting point of the medians, divides each median 2 : 1):
```
   G = ( (x1+x2+x3)/3 , (y1+y2+y3)/3 )
```
**Example 2 (MCQ).** Vertices (0,0), (1,4), (−7,8).
```
   G = ( (0+1-7)/3 , (0+4+8)/3 ) = ( -6/3 , 12/3 ) = (-2, 4)
```
For a uniform thin plate, the centroid is also the centre of mass (centre of gravity).

**Area of a triangle from its vertices:**
```
   Area = (1/2) | x1(y2-y3) + x2(y3-y1) + x3(y1-y2) |
   Area = 0  ->  the three points are COLLINEAR (on one line)
```
Example: (0,0), (1,4), (−7,8) → `½|0 + 1(8 − 0) + (−7)(0 − 4)| = ½|8 + 28| = 18` sq units.

### Straight lines
```
   Slope through two points : m = (y2 - y1)/(x2 - x1)   (= tan of the angle with x-axis)
   Slope-intercept form     : y = mx + c        (c = y-intercept)
   Point-slope form         : y - y1 = m(x - x1)
   Two-point form           : (y - y1)/(y2 - y1) = (x - x1)/(x2 - x1)
   Intercept form           : x/a + y/b = 1     (a, b = x- and y-intercepts)
   General form             : Ax + By + C = 0,  slope = -A/B

   Parallel lines      : same slope, m1 = m2
   Perpendicular lines : m1 x m2 = -1
   Horizontal line y = k : slope 0      Vertical line x = k : slope undefined
```
**Example 3 (line through two points).** Through (1, 2) and (3, 8):
```
   m = (8 - 2)/(3 - 1) = 3
   y - 2 = 3(x - 1)  ->  y = 3x - 1
```
**Angle between two lines:** `tan θ = |(m₁ − m₂)/(1 + m₁m₂)|`.

**Distance from a point to a line:**
```
   d = | A x0 + B y0 + C | / sqrt(A^2 + B^2)
```
Example: from (1, 2) to `3x + 4y − 1 = 0` → `|3 + 8 − 1|/5 = 2`.

**Distance between two PARALLEL lines** `Ax + By + C₁ = 0` and `Ax + By + C₂ = 0`:
```
   d = | C1 - C2 | / sqrt(A^2 + B^2)
```
**Example 4 (MCQ).** `8x + 6y = 17` and `8x + 6y − 37 = 0`.
```
   Write both in the same form:
       8x + 6y - 17 = 0    and    8x + 6y - 37 = 0
   d = |-17 - (-37)| / sqrt(64 + 36) = 20 / 10 = 2 units
```
> The coefficients of `x` and `y` must be **identical** before you subtract the constants. If they are not, multiply one equation through first (e.g. `4x + 3y = 5` must be doubled to compare with `8x + 6y = 17`).

### Circles
```
   Centre (0,0), radius r      :  x^2 + y^2 = r^2
   Centre (h,k), radius r      :  (x-h)^2 + (y-k)^2 = r^2
   General form                :  x^2 + y^2 + 2gx + 2fy + c = 0
       centre = (-g, -f)      radius = sqrt(g^2 + f^2 - c)
```
**Example 5 (find centre and radius).** `x² + y² − 4x + 6y − 12 = 0`:
```
   2g = -4 -> g = -2 ;  2f = 6 -> f = 3 ;  c = -12
   centre = (2, -3) ,  radius = sqrt(4 + 9 + 12) = 5
```

**Tangent to a circle at a point on it.** For the circle `x² + y² = r²` at the point `(x₁, y₁)`:
```
   x x1 + y y1 = r^2
```
For the general circle `x² + y² + 2gx + 2fy + c = 0` at `(x₁, y₁)`:
```
   x x1 + y y1 + g(x + x1) + f(y + y1) + c = 0
```
**Rule of thumb ("T = 0" rule):** replace `x²` by `x·x₁`, `y²` by `y·y₁`, `2x` by `(x + x₁)`, `2y` by `(y + y₁)`, and leave the constant.

**Alternative route:** the tangent is perpendicular to the radius. Find the slope of the radius from the centre to `(x₁, y₁)`, take the negative reciprocal, and use the point-slope form.

**Example 6.** Tangent to `x² + y² = 25` at (3, 4):
```
   3x + 4y = 25
```
Check: the radius from (0,0) to (3,4) has slope 4/3, so the tangent's slope is −3/4. From `3x + 4y = 25`, slope = −3/4. ✔

**Example 7 (general circle).** Tangent to `x² + y² − 4x + 6y − 12 = 0` at (5, 1) (check: 25 + 1 − 20 + 6 − 12 = 0 ✔, so the point is on the circle).
```
   g = -2, f = 3, c = -12
   5x + 1y - 2(x + 5) + 3(y + 1) - 12 = 0
   5x + y - 2x - 10 + 3y + 3 - 12 = 0
   3x + 4y - 19 = 0
```
Check: centre (2, −3) to (5, 1) has slope 4/3; tangent slope −3/4 ✔.

- A line touches a circle (is a tangent) when the distance from the centre to the line **equals** the radius.
- Length of the tangent from an outside point `(x₁, y₁)` = `√(x₁² + y₁² + 2gx₁ + 2fy₁ + c)`.

| Quantity | Formula |
|---|---|
| **Distance** | **√[(x₂−x₁)² + (y₂−y₁)²]** |
| **Midpoint** | **((x₁+x₂)/2, (y₁+y₂)/2)** |
| **Slope** | **m = (y₂−y₁)/(x₂−x₁)** |
| **Section (ratio m:n)** | **((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n))** |
| **Area of a triangle** | **½\|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)\|** |

**Forms of a straight line:**
**slope-intercept y = mx + c** · **point-slope y − y₁ = m(x − x₁)** ·
**two-point** · **intercept x/a + y/b = 1** · **general ax + by + c = 0**, whose slope is
**−a/b**.

**The two conditions that answer most questions:**
**parallel → m₁ = m₂**; **perpendicular → m₁ × m₂ = −1**.

**Distance from a point to a line:** **\|ax₁ + by₁ + c\| / √(a² + b²)**.

**Circle:** centre (h, k) and radius r gives **(x−h)² + (y−k)² = r²**. In the general form
**x² + y² + 2gx + 2fy + c = 0**, the centre is **(−g, −f)** and the radius
**√(g² + f² − c)**.

**Collinearity:** three points are collinear when the **area of the triangle is zero**, or
equivalently when the slopes between pairs are equal.
Coordinate geometry converts a picture into algebra; picking the right formula is the only real step.

### Centre points of a triangle (compare)
| Point | Meeting of | Note |
|---|---|---|
| Centroid | medians | average of vertices; divides median 2 : 1 |
| Circumcentre | perpendicular bisectors | centre of the circle through the vertices |
| Incentre | angle bisectors | centre of the inscribed circle |
| Orthocentre | altitudes | right triangle → at the right-angle vertex |

### Common mistakes
- Using the point-to-line distance formula without first writing the line as `Ax + By + C = 0`.
- Subtracting constants of two parallel lines whose coefficients are not yet matched.
- Reading the centre of `x² + y² + 2gx + 2fy + c = 0` as `(g, f)` instead of `(−g, −f)`.
- Forgetting that a vertical line has an undefined slope, so `m₁m₂ = −1` does not apply.
- Forgetting the ½ in the triangle-area formula.
- Not checking whether the given point actually lies on the circle before using the tangent formula.

### Common exam traps & quick MCQ facts
- Centroid of (0,0), (1,4), (−7,8) = **(−2, 4)**.
- Distance between `8x + 6y = 17` and `8x + 6y − 37 = 0` = **2 units**.
- Tangent to `x² + y² = r²` at `(x₁, y₁)`: `xx₁ + yy₁ = r²`.
- Centre of `x² + y² + 2gx + 2fy + c = 0` = `(−g, −f)`.
- Parallel → equal slopes; perpendicular → product −1.
- Slope of `Ax + By + C = 0` = `−A/B`.
- Area = 0 → collinear points.
- Distance of (3, 4) from origin = 5.
- x-axis: `y = 0`; y-axis: `x = 0`.

### How to answer the previous questions
- **Centroid of plate with vertices (0,0), (1,4), (−7,8):** average the coordinates → **(−2, 4)**.
- **Distance between `8x + 6y = 17` and `8x + 6y − 37 = 0`:** same coefficients → `|−17 + 37|/√100 =` **2 units**.
- **Circle equation given, tangent at a point (written):** check the point is on the circle, apply the T = 0 rule (`xx₁ + yy₁ + g(x + x₁) + f(y + y₁) + c = 0`), simplify, and confirm with "tangent ⟂ radius" as in Example 7.

*Source: own knowledge*

**Previous MCQ questions:**
- **With reference to a 2 dimensional coordinate system, the vertices of a uniform and thin triangular pate are given by (0,0), (1,4) and (-7, 8) points. The centroid of the plate is-** *[RPGCL Assistant Engineer 2022 compact it 37 (ET: MIST)]*
- **What is the distance between the line 8x+6y=17 and 8x+6y-37=0?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*

**Previous Written questions:**
- **একটি বৃত্তের সমীকরণ দেয়া ছিল এবং একটি বিন্দুতে স্পর্শক এর সমীকরণ চাওয়া হয়েছিল** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 402 (ET: BUET)]*

## Mixed Formula Recap (Comprehensive Exam Sets) (1, 2)

### Why this topic exists
Some papers do not name a topic at all. They simply say "Math: 15 marks" or "5 mathematical questions", and then set three to five unrelated problems drawn from across the syllabus. The questions in this section are of that kind. The right preparation is a single sheet holding the formula from every area, so that whatever comes can be started immediately.
- Typical mix in such a set (bank / BIDS / BSEC style): one percentage or profit-loss sum, one time-work or speed sum, one algebra or indices sum, one geometry/mensuration sum, and one probability or counting sum.
- Each sum is usually short (3–5 marks). Speed and a clean method matter more than tricks.
- Use this page as a last-day revision sheet; each block points to the full topic above.

### Arithmetic, profit and interest
```
   Profit% = (SP - CP)/CP x 100          SP = CP(1 + p%)
   Loss%   = (CP - SP)/CP x 100          SP = CP(1 - l%)
   SP = MP (1 - discount%)
   Two successive changes a% and b% : net = a + b + ab/100
   Simple interest   : I = P n r          (r as a decimal per year)
   Compound interest : A = P (1 + r)^n ;  CI = A - P
   CI - SI for 2 years = P (r)^2
   Price up r%, keep spending same -> cut use by r/(100+r) x 100
   x is what % of y  ->  x/y x 100
```

### Time, work and speed
```
   A in x days, B in y days -> together xy/(x+y) days
   M1 D1 = M2 D2                       (more men, fewer days)
   Pipes: inlet +, outlet -  (LCM method)
   Distance = Speed x Time
   Average speed for equal distances = 2uv/(u+v)
   Boat : downstream = b + s , upstream = b - s
          b = (D + U)/2 ,  s = (D - U)/2
   Train crossing pole: its own length; platform: train + platform
   km/h to m/s : multiply by 5/18
```

### Algebra, indices and sets
```
   (a + b)^2 = a^2 + 2ab + b^2      (a - b)^2 = a^2 - 2ab + b^2
   a^2 - b^2 = (a+b)(a-b)
   a^3 + b^3 = (a + b)(a^2 - ab + b^2)
   x^2 + 1/x^2 = (x + 1/x)^2 - 2
   Quadratic root : x = [-b +- sqrt(b^2-4ac)] / 2a
   Sum of roots = -b/a ,  product = c/a
   a^m . a^n = a^(m+n)    (a^m)^n = a^(mn)    a^0 = 1
   log(mn) = log m + log n      log(m^n) = n log m
   n(A U B) = n(A) + n(B) - n(A n B)
   Neither = Total - n(A U B)
   Number of subsets of an n-element set = 2^n
```

### Number theory and series
```
   HCF x LCM = product of the two numbers
   AP: nth term a + (n-1)d ; sum n/2 [2a + (n-1)d]
   GP: nth term a r^(n-1) ; sum a(r^n - 1)/(r - 1)
   1 + 2 + ... + n = n(n+1)/2
   Divisible by 3 / 9 : digit sum divisible by 3 / 9
```

### Geometry and mensuration
```
   Right triangle : h^2 = b^2 + p^2 ,  Area = 1/2 b h
   Equilateral    : Area = (sqrt3/4) a^2
   Hero's formula : Area = sqrt(s(s-a)(s-b)(s-c)) , s = (a+b+c)/2
   Rectangle      : Area = l b ,  Perimeter = 2(l+b) , diagonal = sqrt(l^2 + b^2)
   Square         : Area = a^2 = d^2/2
   Circle         : Area = pi r^2 ,  Circumference = 2 pi r
   Cylinder       : V = pi r^2 h ;  Cone : V = (1/3) pi r^2 h ;  Sphere : V = (4/3) pi r^3
   Cube           : V = a^3 , surface 6a^2
   Sum of interior angles of an n-gon = (n - 2) x 180
   Cyclic quadrilateral : opposite angles add to 180
   Scale all lengths by k -> area scales by k^2, volume by k^3
```

### Permutation, combination and probability
```
   nPr = n!/(n-r)!        nCr = n!/(r!(n-r)!)
   Letters with repeats : n!/(p! q!)
   Round table : (n - 1)!
   Handshakes among n people = nC2
   Diagonals of an n-gon = n(n-3)/2
   P(E) = favourable / total          P(not E) = 1 - P(E)
   At least one = 1 - P(none)
   Two dice: 36 outcomes, sum 7 is most likely (6/36)
```

### Averages and mixtures
```
   Sum = Average x Count
   Weighted average = (n1 a1 + n2 a2)/(n1 + n2)
   Average of first n natural numbers = (n + 1)/2
   Alligation : cheaper : dearer = (d - m) : (m - c)
   Gold purity % = Karat/24 x 100
   Ratio a:b -> a = mk, b = nk
```

### Trigonometry, clock and calculus (one line each)
```
   sin^2 + cos^2 = 1 ;  sec^2 - tan^2 = 1 ;  tan = height/base
   Clock angle = |30H - 5.5M|
   d/dx x^n = n x^(n-1) ;  ∫ x^n dx = x^(n+1)/(n+1) + C
```

### Worked pieces from these papers (different styles)
**1. Indices (algebra style).** If `xᵃ = yᵇ = zᶜ` and `xyz = 1`, find `ab + bc + ca`.
```
   Let x^a = y^b = z^c = k
   Then x = k^(1/a), y = k^(1/b), z = k^(1/c)
   xyz = k^(1/a + 1/b + 1/c) = 1 = k^0
   So  1/a + 1/b + 1/c = 0
   Multiply by abc :  bc + ca + ab = 0
```
**Answer: 0.**

**2. Mensuration.** A circle has radius 2 cm. Find the area of the square inscribed in it.
```
   The square's diagonal is the circle's diameter = 4 cm
   Side = diagonal / sqrt2 = 4/sqrt2 = 2 sqrt2
   Area = (2 sqrt2)^2 = 8 sq cm        (shortcut: area = d^2/2 = 16/2 = 8)
```

**3. Percentage.** A price rises by 25%. By what % must consumption fall to keep spending the same?
```
   r/(100 + r) x 100 = 25/125 x 100 = 20%
```

**4. Time and work.** A does a job in 12 days, B in 18 days. Together?
```
   12 x 18 / (12 + 18) = 216/30 = 7.2 days
```

**5. Interest.** Difference between CI and SI on Tk 10,000 for 2 years at 5%:
```
   P r^2 = 10000 x (0.05)^2 = Tk 25
```

**6. Probability.** Two coins tossed; P(at least one head) = `1 − 1/4 = 3/4`.

| Step | Why it matters |
|---|---|
| 1 | **Scan the whole paper first** — you cannot plan time for questions you have not seen |
| 2 | **Solve the easy, certain ones first** — bank the marks |
| 3 | **Mark the medium ones** to return to |
| 4 | **Leave the long or unfamiliar ones last** |
| 5 | **Keep the last few minutes for checking** units, signs and transcription |

**The commonest avoidable loss of marks is spending too long on one hard question**, which
costs several easy ones later. In an MCQ with negative marking, the matching rule is to
**guess only after eliminating at least one option**.

**The formulas most worth having at instant recall across the whole paper:**
- **Profit% on CP**, **discount% on MP**; net of successive changes **= a + b + ab/100**
- **Average speed (equal distances) = 2ab/(a+b)**
- **Work: rates add**; total work = **LCM** of the times
- **n(A∪B) = n(A) + n(B) − n(A∩B)**
- **SI = Prt/100**; **CI: A = P(1 + r/100)ᵗ**; **CI − SI (2 yr) = P(r/100)²**
- **AP: a + (n−1)d**, **Sₙ = n/2(a + l)**; **GP: arⁿ⁻¹**, **S∞ = a/(1−r)**
- **nPr = n!/(n−r)!**, **nCr = n!/[r!(n−r)!]**
- **Clock angle = \|30H − 5.5M\|**
- **1 km/h = 5/18 m/s**

**Always write the unit with the answer** — marks are routinely deducted for a bare number.
In a mixed paper, marks come from finishing the certain questions first — never start at question 1 by default.

### Exam strategy for these sets
- Read every part before writing. Do the shortest one first.
- Write the formula on the script before substituting — many papers give partial marks for the correct formula.
- Keep the units with the numbers so a unit slip is visible.
- Re-read the final line of the question: it often asks for the **rate**, the **other** number, or the **remaining** amount, not the quantity you just calculated.
- Box the final answer with its unit.
- For a 3-mark sum, 4–6 clean lines are enough; do not write an essay.
- Budget time: about 1.5–2 minutes per mark in a written paper (verify against the paper's total time).

### Which topic does a question belong to?
| Words in the question | Go to |
|---|---|
| cost price, selling price, discount, % | Percentage, Profit & Loss |
| days, workers, pipe, tank | Time & Work |
| km/h, train, boat, stream | Speed, Time, Distance |
| ratio, mixture, milk–water, karat | Ratio, Proportion & Mixtures |
| interest, principal, compounded | Simple & Compound Interest |
| arrange, select, committee | Permutation & Combination |
| chance, dice, coin, at random | Probability |
| area, volume, radius, triangle | Geometry & Mensuration |
| average, age, years ago | Average & Age |
| Venn, both, neither | Set Theory |

### Common mistakes
- Spending too long on one hard sum and leaving easy ones blank.
- Using a formula from the wrong topic because two questions look similar.
- Forgetting units or converting units halfway.
- Not answering exactly what is asked (e.g. giving the profit when the question asks the selling price).

### Common exam traps & quick MCQ facts
- `xᵃ = yᵇ = zᶜ`, `xyz = 1` → `ab + bc + ca = 0`.
- Square inscribed in a circle of radius r → area `2r²`.
- Successive +20% and −20% → net −4%.
- CI − SI (2 years) = `P r²`.
- Average speed for equal distances is the harmonic mean `2uv/(u+v)`.
- `nC0 = nCn = 1`; `0! = 1`.
- Sum of interior angles of a hexagon = 720°.

### How to answer the previous questions
- **"Math: 15 marks" (BIDS) / "Math: 3 × 5 = 15 marks" (BSEC) / "৫ টা ম্যাথ সংক্রান্ত প্রশ্ন" (BRiCM):** these are mixed sets — identify each sub-question's topic with the table above, write the formula, substitute, box the answer; revise this sheet plus the full topics (percentage, time-work, speed, ratio, interest, algebra, mensuration, probability) above.

*Source: own knowledge*

**Previous MCQ questions:**
- **Math: 15 marks** *[Bangladesh Institute of Development Studies Programmer; Date: 06 July, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [bitbox it book 486]]*

**Previous Written questions:**
- **৫ টা ম্যাথ সংক্রান্ত প্রশ্নাবলি।** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 405 (ET: N/A)]*
- **Math: 3 \times 5 = 15 Marks** *[BSEC Assistant Director (MIS) 2021 compact it 938 (ET: IBA)]*

## Mathematical Induction & Recurrence Relations (0, 3)

### What this topic is about
- **Mathematical induction (গাণিতিক আরোহ)** is a method to **prove** that a statement is true for every natural number `n` (1, 2, 3, …) without checking infinitely many cases.
- A **recurrence relation (পুনরাবৃত্ত সম্পর্ক)** defines each term of a sequence using earlier terms — e.g. "each Fibonacci number is the sum of the two before it".
- They are two sides of one idea: a recurrence **builds** a sequence step by step; induction **proves** a fact about it step by step.
- Both are core discrete-maths topics for CSE/IT posts because recursion in programs (factorial, Fibonacci, Tower of Hanoi, merge sort) is exactly a recurrence.

### Mathematical induction
A proof method for statements about every natural number `n`.
```
   Step 1 (Base case)      : show the statement is true for n = 1
                             (or for the smallest n in the claim)
   Step 2 (Inductive hyp.) : assume it is true for n = k
   Step 3 (Inductive step) : prove it is then true for n = k + 1
   Conclusion              : true for all n
```
Picture a row of dominoes: the base case knocks the first one over, the inductive step guarantees each one knocks over the next.

Why both steps are needed:
- Without the base case, nothing starts falling. (Example: "n = n + 1" passes the inductive step but is never true.)
- Without the inductive step, only the first case is known.

**Strong induction:** in step 2, assume the statement for **all** values 1, 2, …, k (not only k). Useful for recurrences that look back two or more steps.

**Worked example 1 (sum formula).** Prove `1 + 2 + 3 + … + n = n(n+1)/2`.
```
   Base : n = 1  ->  LHS = 1 ,  RHS = 1(2)/2 = 1.  True.

   Assume : 1 + 2 + ... + k = k(k+1)/2

   Step   : add (k+1) to both sides
       1 + 2 + ... + k + (k+1) = k(k+1)/2 + (k+1)
                               = (k+1)[ k/2 + 1 ]
                               = (k+1)(k+2)/2

   This is exactly the formula with n = k+1.  Proved.
```

**Worked example 2 (divisibility).** Prove `3ⁿ − 1` is a multiple of 2 for `n ≥ 1`.
```
   Base : n = 1  ->  3 - 1 = 2, a multiple of 2.  True.

   Assume : 3^k - 1 = 2m for some integer m,  so 3^k = 2m + 1

   Step   : 3^(k+1) - 1 = 3 . 3^k - 1
                        = 3(2m + 1) - 1
                        = 6m + 3 - 1
                        = 6m + 2
                        = 2(3m + 1)

   That is a multiple of 2.  Proved.
```
The technique in step 3 is always the same: write the `(k+1)` case so that the `k` case appears inside it, then substitute the assumption.

**Worked example 3 (sum of odd numbers).** Prove `1 + 3 + 5 + … + (2n − 1) = n²`.
```
   Base : n = 1 -> 1 = 1^2.  True.
   Assume : 1 + 3 + ... + (2k - 1) = k^2
   Step   : add the next odd number (2k + 1)
            k^2 + (2k + 1) = (k + 1)^2.  Proved.
```

**Worked example 4 (inequality).** Prove `2ⁿ > n` for all `n ≥ 1`.
```
   Base : 2^1 = 2 > 1.  True.
   Assume : 2^k > k
   Step   : 2^(k+1) = 2 . 2^k > 2k = k + k >= k + 1   (since k >= 1)
            so 2^(k+1) > k + 1.  Proved.
```

Standard sum formulas (all provable by induction):
```
   1 + 2 + ... + n           = n(n+1)/2
   1^2 + 2^2 + ... + n^2     = n(n+1)(2n+1)/6
   1^3 + 2^3 + ... + n^3     = [n(n+1)/2]^2
   1 + 3 + 5 + ... + (2n-1)  = n^2
   1 + 2 + 4 + ... + 2^(n-1) = 2^n - 1
```

How to write an induction answer in the exam (layout):
1. Let `P(n)` be the statement …
2. **Basis:** show `P(1)` is true.
3. **Inductive hypothesis:** assume `P(k)` is true for some `k ≥ 1`.
4. **Inductive step:** show `P(k+1)` using the hypothesis (say clearly "by the hypothesis").
5. **Conclusion:** "Hence by the principle of mathematical induction, `P(n)` is true for all `n ≥ 1`."

### Recurrence relations
A **recurrence relation** defines each term from earlier terms, plus **initial conditions** to start it off.
```
   Fibonacci : a_n = a_(n-1) + a_(n-2) ,  a_1 = 1, a_2 = 1
   Factorial : a_n = n . a_(n-1)       ,  a_0 = 1
   Tower of Hanoi : a_n = 2 a_(n-1) + 1 , a_1 = 1   ->  a_n = 2^n - 1
   Compound interest : A_n = 1.05 A_(n-1) , A_0 = P  ->  A_n = P(1.05)^n
   Binary search time : T(n) = T(n/2) + 1  ->  O(log n)
   Merge sort time    : T(n) = 2T(n/2) + n ->  O(n log n)
```
- **Order** of a recurrence = how many steps back it looks (Fibonacci is order 2).
- **Linear homogeneous** = each term is a constant multiple sum of earlier terms, nothing extra (Fibonacci). `+1` in Hanoi makes it **non-homogeneous**.

**Worked example 5 (written question).** Find a recurrence for the number of bit strings of length `n` with **no two consecutive 0s**.

Think about the **last bit**:
```
   If the string ends in 1 : the first n-1 bits can be any valid string
                             of length n-1          -> a_(n-1) ways
   If the string ends in 0 : the bit before it MUST be 1, and the first
                             n-2 bits are any valid string of length n-2
                                                    -> a_(n-2) ways

   Therefore   a_n = a_(n-1) + a_(n-2)      for n >= 3
```
**Initial conditions:**
```
   n = 1 : strings are 0, 1          ->  a_1 = 2
   n = 2 : strings are 01, 10, 11    ->  a_2 = 3   (00 is not allowed)
```
So the counts are 2, 3, 5, 8, 13, … — the **Fibonacci numbers**, shifted (`a_n = F(n+2)`).
Check `n = 3`: valid strings 010, 011, 101, 110, 111 → 5 ✔ (`3 + 2 = 5`).

Similar classic: bit strings that **contain** two consecutive 0s = `2ⁿ − a_n`.

**Worked example 6 (Tower of Hanoi).** Move `n` discs: move `n − 1` discs aside, move the biggest, move `n − 1` back on top.
```
   H_n = 2 H_(n-1) + 1,  H_1 = 1
   H_2 = 3, H_3 = 7, H_4 = 15  ->  H_n = 2^n - 1
   Proof by induction: H_(k+1) = 2(2^k - 1) + 1 = 2^(k+1) - 1.
```

### Solving a linear recurrence
For `a_n = c₁a_(n−1) + c₂a_(n−2)`:
```
   1. Write the characteristic equation : r^2 = c1 r + c2
   2. Solve for the roots r1, r2
   3. Distinct roots : a_n = A r1^n + B r2^n
      Equal roots    : a_n = (A + Bn) r^n
   4. Use the initial conditions to find A and B
```
**Example 7.** `a_n = 5a_(n−1) − 6a_(n−2)`, `a_0 = 1`, `a_1 = 4`.
```
   r^2 = 5r - 6  ->  r^2 - 5r + 6 = 0  ->  r = 2, 3
   a_n = A 2^n + B 3^n
   n = 0 : A + B = 1
   n = 1 : 2A + 3B = 4   ->  B = 2, A = -1
   a_n = 2 . 3^n - 2^n      (check a_2 = 18 - 4 = 14 = 5x4 - 6x1 ✔)
```

| Step | What you must write |
|---|---|
| **1. Base case** | show the statement is **true for n = 1** (or the stated starting value) |
| **2. Inductive hypothesis** | **assume** it is true for **n = k** |
| **3. Inductive step** | **prove** it then holds for **n = k + 1**, using the assumption |
| **4. Conclusion** | therefore it is true **for all n** by the principle of induction |

**All four steps must be written out** — marks are given for the structure, not only the
algebra. Omitting the **base case** is the classic failure, and it matters: without it, a
false statement can appear to “induct” perfectly.

**Worked example — prove 1 + 2 + … + n = n(n+1)/2:**
**Base:** n = 1 gives LHS = 1 and RHS = 1(2)/2 = 1. ✓
**Assume:** 1 + … + k = k(k+1)/2.
**Step:** 1 + … + k + (k+1) = k(k+1)/2 + (k+1) = (k+1)(k+2)/2, which is the formula with
n = k+1. ✓

**Strong induction** assumes the statement for **all values up to k**, not just k, and is
used where the recurrence looks back more than one step.

**Recurrence relations:** solve a **linear homogeneous** relation by forming the
**characteristic equation** — for **aₙ = c₁aₙ₋₁ + c₂aₙ₋₂** it is **r² = c₁r + c₂**, and the
general solution is **A·r₁ⁿ + B·r₂ⁿ** (with **(A + Bn)rⁿ** for a repeated root), fixing
A and B from the initial conditions. **Fibonacci** is the standard example.
Induction proves a formula; a recurrence discovers one by looking at the last element.

### Induction vs recursion vs iteration
| Idea | What it does | Example |
|---|---|---|
| Recurrence relation | defines a term from earlier terms | `F(n) = F(n−1) + F(n−2)` |
| Recursion (programming) | a function calls itself | `fact(n) = n * fact(n-1)` |
| Iteration | a loop computes terms one by one | `for` loop for Fibonacci |
| Induction | proves a statement for all n | prove `ΣF` formula |

Base case in recursion ↔ base case in induction ↔ initial condition in a recurrence — the same idea three times.

### Common mistakes
- Skipping the base case, or checking it for the wrong starting value.
- "Proving" the `k+1` case without ever using the assumption — that is not induction.
- Giving a recurrence with no initial conditions. The relation alone does not define the sequence.
- Using `a₁ = 1, a₂ = 2` for the bit-string problem out of habit; count the actual strings.
- Assuming what you must prove (writing `P(k+1)` as true at the start).

### Common exam traps & quick MCQ facts
- Induction has two parts: **basis** and **inductive step**.
- `1 + 2 + … + n = n(n+1)/2`; sum of first n odd numbers = n².
- Bit strings with no "00": 2, 3, 5, 8, … (`a_n = a_(n−1) + a_(n−2)`, `a₁ = 2`, `a₂ = 3`).
- Tower of Hanoi minimum moves = `2ⁿ − 1` (3 discs → 7 moves).
- Fibonacci: 1, 1, 2, 3, 5, 8, 13, 21, …
- `3ⁿ − 1` is even for all n ≥ 1; `n³ − n` is divisible by 6.
- Characteristic equation of `a_n = a_(n−1) + a_(n−2)` is `r² = r + 1`.
- Merge sort recurrence `T(n) = 2T(n/2) + n` → `O(n log n)`.

### How to answer the previous questions
- **Recurrence for bit strings of length n with no two consecutive 0s:** case on the last bit → `a_n = a_(n−1) + a_(n−2)`, initial conditions **a₁ = 2, a₂ = 3**; mention the Fibonacci link.
- **Induction: `3ⁿ − 1` is a multiple of 2:** base n = 1 gives 2; assume `3ᵏ = 2m + 1`; then `3ᵏ⁺¹ − 1 = 2(3m + 1)`; conclude.
- **Prove `1 + 2 + … + n = n(n+1)/2`:** base n = 1; assume for k; add `(k+1)` to get `(k+1)(k+2)/2`; conclude with the induction principle.

*Source: own knowledge*

**Previous Written questions:**
- **Find a recurrence relation and give initial conditions for the number of bit strings of length n that do not have two consecutive 0s.** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 592 (ET: BUET)]*
- **(b) Using mathematical induction, show that 3^n-1 is multiple of 2 for n>=1.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 806 (ET: N/A)]*
- **Proved that $1+2+3+4+\dots\dots\dots\dots+n = \frac{n(n+1)}{2}$** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1121 (ET: BUET)]*

## Statistics — Mean, Median & Mode (1, 1)

### What this topic is about
- **Statistics (পরিসংখ্যান)** collects, arranges and summarises data.
- **Measures of central tendency (কেন্দ্রীয় প্রবণতা)** — mean (গড়), median (মধ্যমা) and mode (প্রচুরক) — give one number that represents the whole data set.
- Real-life analogy: a class's "average mark" (mean), the mark of the student standing exactly in the middle of a sorted line (median), and the most common mark (mode).
- Exams ask: compute all three from a list, use the empirical relation, and say which one suits a situation.

### The three averages
```
   MEAN   = sum of all values / number of values        (x-bar = Σx / n)
   MEDIAN = the middle value after sorting
            odd count  -> the single middle value, position (n+1)/2
            even count -> the average of the two middle values,
                          positions n/2 and n/2 + 1
   MODE   = the value that occurs most often
            (no repeat -> no mode; two winners -> bimodal; more -> multimodal)
```

**Worked example 1 (written question).** Data: 24, 24, 23, 25, 28, 30, 22, 12.
```
   Sorted : 12, 22, 23, 24, 24, 25, 28, 30      (8 values)

   Mean   = (12+22+23+24+24+25+28+30) / 8 = 188 / 8 = 23.5
   Median = average of the 4th and 5th = (24 + 24)/2 = 24
   Mode   = 24   (it appears twice, everything else once)
```
Notice mean (23.5) < median (24): the low outlier 12 pulls the mean down.

**Worked example 2 (odd count).** 7, 3, 9, 5, 3.
```
   Sorted : 3, 3, 5, 7, 9   (n = 5, middle position 3)
   Mean = 27/5 = 5.4 ,  Median = 5 ,  Mode = 3
```

### Properties of the mean
- Sum of deviations from the mean is always **zero**: `Σ(x − x̄) = 0`.
- Add a constant `c` to every value → mean increases by `c` (median and mode too).
- Multiply every value by `k` → mean is multiplied by `k`.
- Combined mean of two groups: `(n₁x̄₁ + n₂x̄₂)/(n₁ + n₂)`.
- **Weighted mean** = `Σ(w x)/Σw`.
- Other means: geometric mean `(x₁x₂…xₙ)^(1/n)`, harmonic mean `n / Σ(1/x)`. For positive data **AM ≥ GM ≥ HM**.

### The empirical relation
For a moderately skewed distribution (Karl Pearson's relation):
```
   Mode = 3 x Median - 2 x Mean

   Rearranged :  Median = (Mode + 2 x Mean) / 3
                 Mean   = (3 x Median - Mode) / 2
   Also written : Mean - Mode = 3 (Mean - Median)
```
**Example 3 (MCQ).** Mode = 7, Mean = 8.
```
   Median = (7 + 2 x 8)/3 = 23/3 = 7.67  (7 2/3)
```
**Example 4.** Mean = 20, median = 18 → mode = `3 × 18 − 2 × 20 = 14`.

### Skewness and the order of the averages
| Shape | Order | Picture |
|---|---|---|
| Symmetric (normal) | mean = median = mode | bell, balanced |
| Positively (right) skewed | mode < median < mean | long tail to the right (incomes) |
| Negatively (left) skewed | mean < median < mode | long tail to the left (easy-exam marks) |

### Which average to use
| Situation | Best average | Why |
|---|---|---|
| Data is symmetric, no outliers | Mean | Uses every value |
| Data has extreme outliers (income, house price) | Median | Not dragged by extremes |
| Data is categories (shoe size, favourite colour) | Mode | Mean has no meaning |
| Open-ended classes ("60 and above") | Median | mean cannot be computed |

A single huge value ruins the mean but barely moves the median — that is why income is always reported as a median.

### Measures of spread
```
   Range    = maximum - minimum
   Variance sigma^2 = sum( (x - mean)^2 ) / n
   Standard deviation sigma = sqrt(variance)
   Coefficient of variation = sigma / mean x 100%
```
For the data above, range = `30 − 12 = 18`. (Full details in the Standard Deviation topic.)

### Other positional measures
```
   Quartiles : Q1 (25%), Q2 = median (50%), Q3 (75%)
   Interquartile range IQR = Q3 - Q1
   Deciles divide into 10 parts, percentiles into 100
```
The IQR describes the middle half of the data and ignores outliers entirely.

### Grouped data (frequency table)
```
   Mean   = sum(f x x) / sum(f)      f = frequency, x = class midpoint

   Median = L + [ (N/2 - cf) / f ] x h
      L  = lower boundary of the median class
      N  = total frequency
      cf = cumulative frequency BEFORE the median class
      f  = frequency of the median class
      h  = class width

   Mode   = L + [ (f1 - f0) / (2 f1 - f0 - f2) ] x h
      f1 = frequency of the modal class, f0 = class before, f2 = class after
```
**Example 5 (grouped).**
```
   Class   0-10  10-20  20-30  30-40
   f        5     8      12     5        N = 30
   Midpoint 5    15      25     35
   Mean = (25 + 120 + 300 + 175)/30 = 620/30 = 20.67
   Median class: N/2 = 15 -> cumulative 5, 13, 25 -> class 20-30
   Median = 20 + (15 - 13)/12 x 10 = 20 + 1.67 = 21.67
   Modal class 20-30: Mode = 20 + (12 - 8)/(24 - 8 - 5) x 10 = 20 + 3.64 = 23.64
```

| Measure | How | Note |
|---|---|---|
| **Mean** | **Σx / n** | uses every value, but is **distorted by outliers** |
| **Median** | **sort**, then the middle value (the **average of the two middle** if n is even) | **unaffected by outliers** |
| **Mode** | the **most frequent** value | a data set may have **none, one or several** |

**Sorting first is compulsory for the median** — forgetting to sort is the most common
error in this topic.

**Which to use, and why it is asked:** for **income or house prices the median is
preferred**, because a few very large values pull the mean upwards and misrepresent the
typical case. The mode is the only measure usable for **categorical** data (the most common
blood group).

**For grouped data:**
**Mean = Σfx / Σf** ·
**Median = L + [(n/2 − cf)/f] × h** ·
**Mode = L + [(f₁−f₀)/(2f₁−f₀−f₂)] × h**

**The empirical relation** worth memorising: **Mode ≈ 3 × Median − 2 × Mean**.

**In a symmetric distribution mean = median = mode.** In a **positively skewed** one
**mean > median > mode**; in a **negatively skewed** one the order reverses — which is a
standard one-mark question.
Sorting first makes the median and mode immediate and prevents most slips.

### Mean vs median vs mode
| | Mean | Median | Mode |
|---|---|---|---|
| Uses all values | yes | no | no |
| Affected by outliers | strongly | hardly | no |
| Always exists | yes | yes | not always |
| Unique | yes | yes | may be several |
| Works for categories | no | no (unless ordered) | yes |
| Found graphically by | — | ogive | histogram |

### Common mistakes
- Finding the median without sorting the data first.
- With an even count, picking one middle value instead of averaging the two.
- Saying there is "no mode" when two values tie — that is **bimodal**.
- Mixing up the empirical relation; the mode has the coefficient 3 on the median and 2 on the mean (`Mode = 3Md − 2M`).
- Dividing by the wrong count when a value repeats (count every occurrence).

### Common exam traps & quick MCQ facts
- Mode = 7, mean = 8 → median = **23/3 ≈ 7.67**.
- `Mode = 3 Median − 2 Mean`.
- 24, 24, 23, 25, 28, 30, 22, 12 → mean **23.5**, median **24**, mode **24**.
- Symmetric distribution: mean = median = mode.
- Median = second quartile = 50th percentile.
- Sum of deviations from the mean = 0.
- AM ≥ GM ≥ HM; for two numbers `GM² = AM × HM`.
- Median is best for skewed data (income).
- Mode is the only average for nominal (category) data.

### How to answer the previous questions
- **Mode 7, mean 8 → median:** `Median = (Mode + 2 Mean)/3 = 23/3 ≈` **7.67**.
- **Mean, median, mode of 24, 24, 23, 25, 28, 30, 22, 12:** sort first; mean `188/8 =` **23.5**; median `(24 + 24)/2 =` **24**; mode **24**. Show the sorted list and the formulas in the written answer.

*Source: own knowledge*

**Previous MCQ questions:**
- **The mode and mean is given by 7 and 8 respectively. Then the median is:** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*

**Previous Written questions:**
- **(b) Find out the mean, median, mode from the following sequence: 24, 24, 23, 25, 28, 30, 22, 12.** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 433 (ET: BUET)]*

## Number Base Conversion (Binary, Octal, Hexadecimal) (0, 0)

**Why it may come:** this is a government **IT** exam, and base conversion sits on the border of maths and computer fundamentals. The paper already asks about bit strings and `2^n` type indices, so a direct "convert 1011 to decimal" or "add two binary numbers" question is very likely.

### What this topic is about
- A **number system** is a way to write numbers using a fixed set of digits. The **base (radix)** = how many different digits it uses.
- Humans use **decimal** (base 10) because we have ten fingers. Computers use **binary** (base 2) because a circuit is either OFF (0) or ON (1).
- **Octal** (base 8) and **hexadecimal** (base 16) are short-hand ways to write long binary strings (memory addresses, colour codes like `#FF0000`, MAC addresses).
- Real-life analogy: a car odometer. In decimal each wheel goes 0–9 then rolls over; in binary each wheel goes only 0–1.

### The bases
| Base | Name | Digits used | Example |
|---|---|---|---|
| 2 | Binary | 0, 1 | (1011)₂ |
| 8 | Octal | 0–7 | (237)₈ |
| 10 | Decimal | 0–9 | (159)₁₀ |
| 16 | Hexadecimal | 0–9, A–F (A=10 … F=15) | (2AF)₁₆ |

Place values (positional system): each place is the base raised to a power, starting from 0 on the right.
```
   Binary places : ... 128  64  32  16  8  4  2  1
   Octal places  : ... 512  64   8   1
   Hex places    : ... 4096 256  16  1
```

### Quick reference table (0–15)
| Dec | Bin | Oct | Hex | Dec | Bin | Oct | Hex |
|---|---|---|---|---|---|---|---|
| 0 | 0000 | 0 | 0 | 8 | 1000 | 10 | 8 |
| 1 | 0001 | 1 | 1 | 9 | 1001 | 11 | 9 |
| 2 | 0010 | 2 | 2 | 10 | 1010 | 12 | A |
| 3 | 0011 | 3 | 3 | 11 | 1011 | 13 | B |
| 4 | 0100 | 4 | 4 | 12 | 1100 | 14 | C |
| 5 | 0101 | 5 | 5 | 13 | 1101 | 15 | D |
| 6 | 0110 | 6 | 6 | 14 | 1110 | 16 | E |
| 7 | 0111 | 7 | 7 | 15 | 1111 | 17 | F |

### Any base → decimal
Multiply each digit by its place value and add.
```
   (1011)_2  = 1x2^3 + 0x2^2 + 1x2^1 + 1x2^0 = 8 + 0 + 2 + 1 = 11
   (237)_8   = 2x64 + 3x8 + 7 = 128 + 24 + 7 = 159
   (2AF)_16  = 2x256 + 10x16 + 15 = 512 + 160 + 15 = 687
```
For fractions the places continue as `2^-1, 2^-2, …`:
```
   (101.101)_2 = 4 + 0 + 1 + 0.5 + 0 + 0.125 = 5.625
```

### Decimal → any base
Divide repeatedly and read the remainders **upward** (last remainder = most significant digit).
```
   45 to binary:
      45 / 2 = 22  r 1
      22 / 2 = 11  r 0
      11 / 2 =  5  r 1
       5 / 2 =  2  r 1
       2 / 2 =  1  r 0
       1 / 2 =  0  r 1
   Read upward: 101101
```
**Example (decimal → hex).** 687 to hex:
```
   687 / 16 = 42 r 15 (F)
    42 / 16 =  2 r 10 (A)
     2 / 16 =  0 r 2
   Read upward: 2AF  ✔ (matches the earlier example)
```
For the fractional part, multiply by the base repeatedly and read the integer parts **downward**:
```
   0.625 to binary:  0.625x2 = 1.25 -> 1
                     0.25 x2 = 0.5  -> 0
                     0.5  x2 = 1.0  -> 1     =>  0.101
```
Some fractions never end in binary: 0.1 (decimal) = 0.000110011… (that is why `0.1 + 0.2 ≠ 0.3` exactly in many programming languages).

### Binary ↔ octal ↔ hexadecimal (the fast route)
Never go through decimal. Group the bits.
```
   Binary -> Octal : group in 3s from the right
   Binary -> Hex   : group in 4s from the right

   110101110  ->  110 101 110  ->  (656)_8
   110101110  ->  0001 1010 1110  ->  (1AE)_16
```
Reverse: replace each octal digit by 3 bits, each hex digit by 4 bits.
```
   (7F)_16 -> 0111 1111 -> (1111111)_2 = 127
   (57)_8  -> 101 111   -> (101111)_2 = 47
   Octal -> Hex: go through binary.  (57)_8 = 101111 = 0010 1111 = (2F)_16
```
For fractions, group from the binary point outward: `0.1011 → 0.1011 (hex B)`, `0.101 1 → 0.101 100 → octal 0.54`.

### Binary arithmetic
```
   Addition       : 0+0 = 0 ,  0+1 = 1 ,  1+1 = 10 (write 0, carry 1),  1+1+1 = 11
   Subtraction    : 0-0 = 0 ,  1-0 = 1 ,  1-1 = 0 ,  0-1 = 1 (borrow 1)
   Multiplication : like decimal, digits are only 0 or 1 (shift and add)

       1011   (11)
     + 1101   (13)
     ------
      11000   (24)

       1101   (13)
     -  110   (6)
     ------
        111   (7)
```
Multiplying by 2 = shift left by one bit; dividing by 2 = shift right.

### Signed numbers
```
   Sign-magnitude : first bit 0 = +, 1 = -, rest = size  (+5 = 0000 0101, -5 = 1000 0101)
   1's complement : flip every bit
   2's complement : flip every bit, then add 1

   +5 in 8 bits :  0000 0101
   -5 in 8 bits :  1111 1011   (2's complement)

   Range of an n-bit 2's-complement number : -2^(n-1) to 2^(n-1) - 1
   8 bits -> -128 to +127
   Unsigned n bits : 0 to 2^n - 1   (8 bits -> 0 to 255)
```
Subtraction is done by adding the 2's complement, which is why computers need only an adder.
**Example.** `7 − 5` in 4 bits: `0111 + 1011 = 1 0010` → drop the carry → `0010 = 2` ✔.
- 1's complement has two zeros (+0 and −0); 2's complement has only one zero.

### Other codes (MCQ favourites)
- **BCD (8421):** each decimal digit in 4 bits. 59 → `0101 1001` (not the binary of 59, which is 111011).
- **Gray code:** consecutive numbers differ in one bit. Binary → Gray: first bit same, then XOR neighbouring bits (`1011 → 1110`).
- **Excess-3:** BCD + 3 (5 → 1000).
- **ASCII:** 7-bit code; 'A' = 65, 'a' = 97, '0' = 48.

### Counting facts worth remembering
```
   n bits      -> 2^n different values
   2^10 = 1024 (1 K)    2^20 = 1 M    2^30 = 1 G
   1 byte = 8 bits ,  1 nibble = 4 bits
   1 hex digit = 4 bits ,  1 octal digit = 3 bits
   Largest n-digit number in base b = b^n - 1   (3-digit octal: 511)
```

| Conversion | Method |
|---|---|
| **Decimal → any base** | **divide repeatedly by the base; read the remainders UPWARDS** |
| **Any base → decimal** | **multiply each digit by its place value** (base⁰, base¹, …) and add |
| **Binary → octal** | group the bits in **3s** from the right |
| **Binary → hex** | group the bits in **4s** from the right |
| **Octal/hex → binary** | expand each digit to **3** or **4** bits |

**Octal and hexadecimal exist precisely because 8 = 2³ and 16 = 2⁴**, which is why the
grouping shortcuts work and why no arithmetic is needed in either direction.

**The base is the number of digits available, so the largest digit is always base − 1** —
there is no 8 in octal and no 2 in binary. In hex, **A = 10, B = 11, C = 12, D = 13,
E = 14, F = 15**.

**Worth knowing by sight:** **(1010)₂ = (12)₈ = (10)₁₀ = (A)₁₆**.

**For the fractional part, multiply by the base instead of dividing, and read the integer
parts downwards.**

**Binary arithmetic:** 1 + 1 = **10** (carry 1). Negative numbers use **two’s complement** —
invert all bits and add 1 — which is why subtraction can be done by addition. With **n
bits**, two’s complement represents **−2ⁿ⁻¹ to +2ⁿ⁻¹ − 1**.
Binary is the hub — convert into binary first, then regroup the bits.

### Base-x equation type
**Example.** If `(25)_x = (21)_10`, find x: `2x + 5 = 21` → **x = 8**. Also check every digit is smaller than the base.

### Common mistakes
- Reading the division remainders downward instead of upward.
- Grouping bits from the **left**; grouping must start from the right (for whole numbers).
- Forgetting to pad the leftmost group with zeros (`110` → `0110` for hex).
- Using digits 8 or 9 in an octal number.
- Confusing BCD with plain binary.
- Forgetting the "+1" in 2's complement.

### Common exam traps & quick MCQ facts
- (1011)₂ = 11; (1111)₂ = 15; (11111111)₂ = 255.
- (FF)₁₆ = 255; (10)₁₆ = 16; (10)₈ = 8.
- 1 hex digit = 4 bits; 1 octal digit = 3 bits.
- 8-bit 2's complement range: −128 to +127.
- 2's complement of 0101 = 1011.
- `1 + 1 = 10` in binary.
- Base of hexadecimal = 16; it uses 16 symbols.
- BCD of 25 = 0010 0101.
- 0.1 (decimal) has no exact binary form.

### How to answer the previous questions
No question from this topic has appeared yet. Likely patterns and approach:
- **Convert binary/octal/hex to decimal:** multiply each digit by its place value and add.
- **Convert decimal to binary/hex:** repeated division, read remainders upward (fraction: repeated multiplication, read downward).
- **Binary ↔ octal/hex:** group 3 or 4 bits from the right.
- **Add/subtract binary numbers or find 2's complement:** use the rules above and check by converting to decimal.
- **Find the base x:** expand both sides with place values and solve.

*Source: own knowledge*

## Standard Deviation, Variance & Dispersion (0, 0)

**Why it may come:** the paper has already asked for mean, median and mode. Standard deviation is the natural next question, and it also appears in the statistics sections of bank IT papers and in data-science style questions.

### What this topic is about (simple first)
- The **mean** tells you the centre of the data. It does **not** tell you how scattered the values are.
- **Dispersion** (also called **spread** or **variability**) = how far the values lie from the centre.
- Small dispersion → values are packed close together → data is **consistent / reliable**.
- Large dispersion → values are spread out → data is **inconsistent / risky**.
- Real-life analogy: two batsmen both average 50 runs. One scores 48, 50, 52 every match; the other scores 0, 100, 50. The averages match, but the first batsman is far more **consistent**. Standard deviation is the number that captures this difference.

### Why spread matters
Two data sets can have the **same mean** and be completely different.
```
   A : 49, 50, 51        mean = 50, values are tightly packed
   B : 10, 50, 90        mean = 50, values are widely spread
```
A measure of **dispersion** describes that difference.

### Types of measures of dispersion
| Type | What it is | Example use |
|---|---|---|
| **Absolute measures** | Have the same unit as the data (Tk, cm, marks) | Range, quartile deviation, mean deviation, SD |
| **Relative measures** | Unit-free ratios or percentages, so two different data sets can be compared | Coefficient of range, coefficient of variation |

The individual measures, from the roughest to the best:
- **Range** — largest minus smallest. Quick, but uses only two values, so one extreme value distorts it.
- **Quartile deviation (semi-interquartile range)** — `(Q3 − Q1)/2`. Ignores the top and bottom 25%, so it is not disturbed by extreme values.
- **Mean deviation (average deviation)** — the average of the absolute distances from the mean (or median). Uses all values but the absolute sign makes algebra awkward.
- **Variance** — the average of the **squared** distances from the mean. Unit is the square of the data unit (Tk²).
- **Standard deviation (SD, σ)** — the square root of variance. Same unit as the data. The most used measure.
- **Coefficient of variation (CV)** — SD as a percentage of the mean. Used to compare consistency of two groups.

### The measures (formulas)
```
   Range = maximum - minimum
   Coefficient of range = (max - min) / (max + min)

   Quartile deviation QD = (Q3 - Q1) / 2
   Interquartile range IQR = Q3 - Q1

   Mean deviation = sum | x - mean | / n

   Variance (population)  sigma^2 = sum (x - mean)^2 / n
   Variance (sample)      s^2     = sum (x - mean)^2 / (n - 1)

   Standard deviation = sqrt(variance)

   Coefficient of variation CV = (sigma / mean) x 100 %
```
Symbols explained:
- `x` = each individual value; `n` = number of values.
- `mean` (written `x̄` for a sample, `μ` for a population) = sum of values ÷ n.
- `Σ` (sum) = add the quantity for every value.
- `|x − mean|` = distance ignoring the sign (absolute value).
- `σ²` (sigma squared) = population variance; `σ` = population SD.
- `s²`, `s` = sample variance and sample SD.
- `Q1`, `Q3` = first and third quartiles (25% and 75% points of the sorted data).

The sample version divides by `n − 1` (Bessel's correction) because a sample underestimates the true spread.

### How to compute SD — step by step
1. Find the mean.
2. Subtract the mean from every value (these are the **deviations**). Their sum is always **0** — a quick check.
3. Square every deviation (this removes the minus signs).
4. Add the squares.
5. Divide by `n` (population) or `n − 1` (sample) → variance.
6. Take the square root → standard deviation.

### Worked example 1 — direct method
Data: 2, 4, 4, 4, 5, 5, 7, 9.
```
   n = 8,  sum = 40,  mean = 5

   deviations : -3, -1, -1, -1, 0, 0, 2, 4     (sum = 0, check)
   squares    :  9,  1,  1,  1, 0, 0, 4, 16   -> total 32

   Population variance = 32 / 8 = 4
   Standard deviation  = sqrt(4) = 2
   Coefficient of variation = 2/5 x 100 = 40%
```

### The shortcut formula
```
   sigma^2 = ( sum x^2 ) / n  -  (mean)^2
   In words: "mean of the squares minus square of the mean"
```
Using the same data: `Σx² = 4+16+16+16+25+25+49+81 = 232`.
```
   232/8 - 25 = 29 - 25 = 4     (same answer, less work)
```
Use this whenever the mean is not a whole number.

### Worked example 2 — shortcut with a non-integer mean
Find the SD of 1, 2, 3, 4, 5, 6 (population).
```
   n = 6, sum = 21, mean = 3.5
   sum x^2 = 1 + 4 + 9 + 16 + 25 + 36 = 91
   variance = 91/6 - 3.5^2 = 15.1667 - 12.25 = 2.9167
   SD = sqrt(2.9167) = 1.708 (approx)
```
**Shortcut for the first n natural numbers:** variance = `(n² − 1)/12`. For n = 6: `35/12 = 2.9167` ✔.

### Worked example 3 — frequency table
| x | f | f·x | f·x² |
|---|---|---|---|
| 10 | 2 | 20 | 200 |
| 20 | 3 | 60 | 1200 |
| 30 | 5 | 150 | 4500 |
| **Total** | **10** | **230** | **5900** |
```
   mean = sum(f x)/sum(f) = 230/10 = 23
   variance = sum(f x^2)/sum(f) - mean^2 = 590 - 529 = 61
   SD = sqrt(61) = 7.81 (approx)
```
For grouped data (class intervals), use the **class mid-point** as `x`.

### Worked example 4 — mean deviation and range
Data: 3, 7, 8, 10, 12.
```
   mean = 40/5 = 8
   |x - 8| : 5, 1, 0, 2, 4  -> sum = 12
   Mean deviation = 12/5 = 2.4
   Range = 12 - 3 = 9
   Coefficient of range = 9/15 = 0.6
```

### Worked example 5 — sample vs population
Data 4, 8, 6 (a sample).
```
   mean = 6, squared deviations = 4, 4, 0 -> total 8
   Population variance = 8/3 = 2.67
   Sample variance     = 8/2 = 4      -> s = 2
```
If the question says "sample", divide by `n − 1`. If it says nothing, most bank/govt MCQs expect `n` (verify against the options — usually only one matches).

### Properties worth memorising
| Change to the data | Effect on mean | Effect on SD | Effect on variance |
|---|---|---|---|
| Add `c` to every value | Mean increases by `c` | **Unchanged** | Unchanged |
| Subtract `c` from every value | Mean decreases by `c` | **Unchanged** | Unchanged |
| Multiply every value by `c` | Mean × `c` | SD × `|c|` | Variance × `c²` |
| Divide every value by `c` | Mean ÷ `c` | SD ÷ `|c|` | Variance ÷ `c²` |
| All values identical | Mean = that value | **SD = 0** | 0 |

Adding a constant shifts the whole data set but does not stretch it, so the spread cannot change. This is a favourite MCQ.

**Example.** SD of 2, 4, 6 is `1.633`. SD of 102, 104, 106 is also `1.633`. SD of 20, 40, 60 is `16.33` (10 times).

Other facts:
- SD and variance are **never negative**.
- SD is **zero only** when all values are equal.
- For two values `a, b`, the population SD = `|a − b|/2`.
- For a roughly normal data set: `QD ≈ (2/3) SD`, `MD ≈ (4/5) SD` (verify).

### Normal distribution — the empirical rule
For roughly bell-shaped data:
```
   about 68% of values lie within  1 SD of the mean
   about 95% within  2 SD
   about 99.7% within 3 SD
```
**Example.** Exam marks have mean 60 and SD 8. About 95% of students scored between `60 − 16 = 44` and `60 + 16 = 76`.

**z-score** (standard score) = `(x − mean)/SD` — tells how many SDs a value lies from the mean. A mark of 76 above has `z = 2`.

### Comparing two groups
Use the **coefficient of variation**, not the raw SD, when the means differ.
```
   Group A : mean 50, SD 5   -> CV = 10%
   Group B : mean 200, SD 10 -> CV = 5%
   Group B is MORE consistent, even though its SD is larger.
```
Rule: **lower CV = more consistent / more uniform / less variable**.

### Comparison: dispersion measures
| Measure | Uses all values? | Affected by extremes? | Unit | Best for |
|---|---|---|---|---|
| Range | No (2 values) | Very much | Data unit | Quick rough idea, quality control |
| Quartile deviation | No (middle 50%) | No | Data unit | Skewed data, open-ended classes |
| Mean deviation | Yes | Somewhat | Data unit | Simple average spread |
| Standard deviation | Yes | Yes | Data unit | Most statistical work |
| Variance | Yes | Yes | Unit squared | Theory, adding spreads |
| Coefficient of variation | Yes | Yes | None (%) | Comparing two groups |

### Mean vs variance vs SD — quick distinction
| | Mean | Variance | SD |
|---|---|---|---|
| Measures | Centre | Spread (squared) | Spread |
| Can be negative? | Yes | No | No |
| Changes when a constant is added? | Yes | No | No |

| Step | Formula |
|---|---|
| 1. Mean | **x̄ = Σx / n** |
| 2. Deviations | **x − x̄** for each value |
| 3. Square and average | **Variance σ² = Σ(x − x̄)² / n** |
| 4. Square root | **Standard deviation σ = √(variance)** |

**The deviations are squared because they would otherwise always sum to zero** — the
positive and negative differences cancel exactly. Squaring also penalises large deviations
more heavily.

**Why the square root is taken at the end:** the variance is in **squared units** (taka
squared, marks squared), which is meaningless to interpret; **σ is back in the original
units**, so it can be compared with the mean.

**The shortcut formula** is faster in an exam: **σ² = (Σx²/n) − x̄²**.

**Sample vs population** is examinable: divide by **n** for a population, by **n − 1** for
a **sample** (Bessel’s correction).

**Measures of dispersion, in order of usefulness:** **range** (max − min — simplest, but
uses only two values), **quartile deviation**, **mean deviation**, and **standard
deviation**, which is the most reliable. **Coefficient of variation = (σ/x̄) × 100** is used
to **compare the variability of two data sets with different units or very different**
**means**.

**Useful properties:** adding a constant to every value **leaves σ unchanged**; multiplying
every value by k **multiplies σ by k**.
Deviation, square, average, root — the four steps never change.

### Applications
- **Finance / banking:** SD of returns = risk (volatility) of a share or fund.
- **Quality control:** a machine filling 500 g packets should have a very small SD.
- **Exams:** comparing consistency of two students or two classes (use CV).
- **IT / data science:** feature scaling (z-score normalisation), anomaly detection (values beyond 3 SD).

### Common mistakes
- Forgetting the square root at the end, and reporting the variance as the SD.
- Dividing by `n` when the question says "sample" (use `n − 1`).
- Thinking SD changes when a constant is added to every value.
- Comparing SDs of two groups with very different means, instead of comparing CVs.
- In a frequency table, dividing by the number of rows instead of `Σf`.
- Squaring the sum (`(Σx)²`) when the formula wants the sum of squares (`Σx²`).

### Common exam traps & quick MCQ facts
- SD is the **square root** of variance; variance = SD².
- SD of a constant data set (5, 5, 5) = **0**.
- Adding 10 to every value: mean +10, SD **same**.
- Multiplying every value by 3: SD × 3, variance × 9.
- SD and variance can never be negative.
- Sum of deviations from the mean is always **0**.
- Sum of **squared** deviations is least when taken about the **mean**.
- Mean deviation is least when taken about the **median**.
- CV is unit-free; lower CV → more consistent.
- Variance of the first n natural numbers = `(n² − 1)/12`.
- Empirical rule: 68 – 95 – 99.7.
- Range is the simplest measure; SD is the most reliable and most widely used.
- Quartile deviation is not affected by extreme values.
- Unit of variance = square of the data unit.

### How to answer the previous questions
No question from this topic has appeared yet. Likely patterns and approach:
- **"Find the SD/variance of these numbers":** mean → deviations → square → average → root (Examples 1, 2). Use the shortcut `Σx²/n − mean²` when the mean is a decimal.
- **"Find the SD from a frequency table":** build `f·x` and `f·x²` columns; divide by `Σf` (Example 3).
- **"If every value is increased by k / multiplied by k, the new SD is…":** use the properties table (add → same, multiply → × |k|).
- **"Which group is more consistent?":** compute CV = SD/mean × 100; smaller CV wins.
- **"Find mean deviation / range / coefficient of range":** Example 4.
- **"Sample SD":** divide by `n − 1` (Example 5).
- **"What percentage lies within 2 SD?":** empirical rule → about 95%.

*Source: own knowledge*

## Data Interpretation (Tables, Charts & Graphs) (0, 0)

**Why it may come:** every bank recruitment paper (BIBM, ANZA, IBA) carries a data-interpretation set, and this bank's papers are largely bank-exam papers. It is pure percentage-and-ratio work dressed up as a table, so it is high scoring once the method is fixed.

### What this topic is about
- **Data interpretation (DI)** means reading numbers presented as a table, bar chart, line graph or pie chart, and answering questions about them.
- The maths is simple (percentage, ratio, average, growth). The skill is **reading carefully** and **calculating fast**.
- Real-life analogy: reading a bank statement or a cricket scorecard — you pick the needed numbers and compare them.

### What a DI question set looks like
A table, bar chart, line graph or pie chart is given, followed by 4–5 questions: totals, percentages, ratios, averages, growth rates and "by how much more".

| Chart type | Best for | What to read |
|---|---|---|
| Table | exact values | row × column cells |
| Bar chart | comparing items | bar heights (check the scale) |
| Stacked bar | parts of a total | each segment = top − bottom |
| Line graph | change over time | slope = rate of change |
| Pie chart | share of a whole | angle or percent |
| Mixed (table + chart) | two related data sets | link them through a common item |

### The method
```
   1. Read the TITLE and the UNITS first (lakh? crore? thousand?)
   2. Read what each row and each column means
   3. Do NOT calculate anything until you read the question
   4. Answer question by question, using only the cells you need
   5. Approximate where the options are far apart
```
Most time is lost by computing every cell in advance. Never do that.

### Core formulas
```
   Percentage share       = part / total x 100
   Percentage change      = (new - old) / old x 100
   Percentage point change = new% - old%        (a DIFFERENT thing)
   Ratio                  = a : b  (simplify)
   Average                = total / number of items
   CAGR = [ (final/initial)^(1/n) - 1 ] x 100   (n = number of years)
   "A is what % more than B" = (A - B)/B x 100   (base = B)
   "B is what % less than A" = (A - B)/A x 100   (base = A)
```

### Worked example 1 (table)
Sales of a company (Tk in lakh):

| Year | Product A | Product B | Total |
|---|---|---|---|
| 2022 | 120 | 80 | 200 |
| 2023 | 150 | 90 | 240 |
| 2024 | 180 | 120 | 300 |

**(i) Percentage growth in total sales from 2022 to 2024**
```
   (300 - 200)/200 x 100 = 50%
```
**(ii) Ratio of A to B in 2024**
```
   180 : 120 = 3 : 2
```
**(iii) Average yearly sales of Product A**
```
   (120 + 150 + 180)/3 = 150 lakh
```
**(iv) In which year was B's share of the total the highest?**
```
   2022 : 80/200  = 40%
   2023 : 90/240  = 37.5%
   2024 : 120/300 = 40%
   -> 2022 and 2024 tie at 40%
```
**(v) By what percent are A's 2024 sales more than B's?**
```
   (180 - 120)/120 x 100 = 50%      (B's sales are 33.3% less than A's)
```
**(vi) Year-on-year growth of A:** 2023: `30/120 = 25%`; 2024: `30/150 = 20%`. Same absolute rise (30), smaller percentage — the base grew.

### Pie charts
```
   Each sector's angle = (value / total) x 360 degrees
   Each sector's percent = (value / total) x 100

   1% of the pie = 3.6 degrees
   So a 90 degree sector is 25% of the total.
```
Convert degrees to percent immediately — that single step makes every pie question a percentage question.

**Worked example 2 (pie).** A family's monthly budget is Tk 40,000. Food takes 108°, rent 90°, education 72°, others 90°.
```
   Food      = 108/360 = 30%  -> Tk 12,000
   Rent      =  90/360 = 25%  -> Tk 10,000
   Education =  72/360 = 20%  -> Tk 8,000
   Others    =  90/360 = 25%  -> Tk 10,000
   Food is how much more than education? 12,000 - 8,000 = Tk 4,000 (50% more)
```

### Bar and line graphs
**Worked example 3 (line graph).** A bank's deposits (Tk crore): 2020: 500, 2021: 550, 2022: 660, 2023: 726.
```
   Growth 2021 = 50/500 = 10%
   Growth 2022 = 110/550 = 20%   <- steepest rise in percentage terms
   Growth 2023 = 66/660 = 10%
   CAGR 2020-2023 = (726/500)^(1/3) - 1 = (1.452)^(1/3) - 1 = about 13.2%
```
- In a line graph, the steepest segment shows the biggest **absolute** change; the biggest **percentage** change may be elsewhere (check the base).
- In a bar chart, always check whether the axis starts at zero — a cut axis exaggerates differences.

### Growth and change
If a share rises from 20% to 25%, that is a **5 percentage point** rise but a **25% increase**. Examiners test this difference often.

### Speed tricks
```
   Fraction shortcuts : 1/8 = 12.5%   1/6 = 16.67%   1/3 = 33.33%
                        1/7 = 14.29%  1/9 = 11.11%   1/12 = 8.33%
   To find 15% : take 10% then add half of it
   To find 35% : 25% + 10%
   Comparing two fractions a/b and c/d : compare a.d with b.c
   For "approximately", round to 2 significant figures first
   Successive growth a% then b% : a + b + ab/100
```

| Step | Why |
|---|---|
| 1 | **Read the title, the units and the scale first** — figures may be in thousands, lakhs or percentages |
| 2 | **Read ONE question at a time** and go back to the chart for it |
| 3 | **Do only the arithmetic the question needs** — do not compute the whole table |
| 4 | **Approximate where options are far apart**; compute exactly where they are close |

**Misreading the unit is the single biggest source of wrong answers here** — a value
“in lakh taka” read as taka is wrong by a factor of 100,000, and the wrong answer will
usually be among the options.

**The formulas these questions rely on:**
- **Percentage = (part / whole) × 100**
- **Percentage change = (new − old)/old × 100**
- **Ratio = a : b**; **average = total / count**
- **Pie chart: 1% = 3.6°**, so a sector of x° is **x/3.6 %**

**Chart types and what each is for:** a **bar chart compares categories**, a **line graph
shows a trend over time**, a **pie chart shows composition of one whole**, and a **table
gives exact values**.

**Two traps to watch:** a **percentage increase on a small base can look dramatic while the
absolute change is tiny** — always check whether the question asks for the percentage or
the actual amount; and the question **“by what percent is A more than B”** divides by **B**,
not by A.
Reading the units first and computing only on demand is what turns DI into easy marks.

### Data sufficiency inside DI
Some DI questions say "cannot be determined". Choose it only when the needed value is truly absent (e.g. the table gives percentages but no total, and the question asks an absolute number).

### Common mistakes
- Missing the unit (answering 300 when the table is in lakh and the options are in crore).
- Confusing percentage change with percentage-point change.
- Calculating the whole table before reading the questions.
- Using the wrong base year for growth — the denominator is always the **old** value.
- Mixing "A more than B" (base B) with "B less than A" (base A).
- Adding percentages of different totals as if they had the same base.

### Common exam traps & quick MCQ facts
- 1% of a pie chart = **3.6°**; 90° = 25%; 72° = 20%; 36° = 10%.
- Percentage change base = old value.
- 20% → 25% is +5 percentage points but +25%.
- A is 50% more than B ⇒ B is 33⅓% less than A.
- Average of a row = row total ÷ number of columns.
- 1 crore = 100 lakh = 10 million; 1 lakh = 100,000.
- Same absolute increase on a bigger base = smaller percentage growth.

### How to answer the previous questions
No question from this topic has appeared yet. Likely patterns and approach:
- **Percentage growth / decline between two years:** `(new − old)/old × 100`.
- **Ratio between two items:** pick the two cells, simplify.
- **Average over years:** add the row, divide by the number of years.
- **Pie chart value:** `angle/360 × total`.
- **Highest/lowest share:** compute each share as a percent (or compare fractions by cross-multiplying).

*Source: own knowledge*

## Calendar Problems (Odd Days & Day of the Week) (0, 0)

**Why it may come:** the paper already contains clock-angle questions. Calendar questions are the twin of clock questions in every reasoning syllabus, and they need only one concept — odd days.

### What this topic is about
- **Calendar problems (ক্যালেন্ডার সমস্যা)** ask the day of the week for a given date, or which future/past date falls on a given day, or when a calendar repeats.
- Real-life analogy: if today is Monday, then 7 days later is Monday again, and 8 days later is Tuesday. Only the **extra** days beyond full weeks change the weekday.
- The whole subject rests on two facts: a week has 7 days, and years/months have a known number of "extra" days.

### The idea of odd days
A week has 7 days. Only the **remainder after dividing by 7** matters. That remainder is called the number of **odd days**.
```
   Ordinary year = 365 days = 52 weeks + 1  ->  1 odd day
   Leap year     = 366 days = 52 weeks + 2  ->  2 odd days
```
Example: 20 days = 2 weeks + 6 → 6 odd days.

### Leap year rule
```
   Divisible by 4          -> leap year
   BUT divisible by 100    -> not a leap year
   UNLESS divisible by 400 -> leap year after all

   1900 : divisible by 100, not by 400  -> NOT a leap year
   2000 : divisible by 400              -> leap year
   2024 : divisible by 4                -> leap year
   2100 : divisible by 100, not by 400  -> NOT a leap year
```
- A leap year has 366 days; February has 29 days.
- A century has 24 leap years (25 if the century year itself is divisible by 400 and is counted).

### Odd days in a century
```
   100 years = 76 ordinary + 24 leap = 76 + 48 = 124 days = 17 weeks + 5
      -> 100 years have 5 odd days
      -> 200 years -> 10 -> 3 odd days
      -> 300 years -> 15 -> 1 odd day
      -> 400 years -> 20 + 1 (extra leap day of the 400th year) = 21 -> 0 odd days
```
The calendar repeats exactly every **400 years**.
- So the **last day of a century** can only be Monday, Wednesday, Friday or Sunday — never Tuesday, Thursday or Saturday (classic MCQ).
- The last days of the 1st, 2nd, 3rd and 4th centuries (5, 3, 1, 0 odd days) are Friday, Wednesday, Monday and Sunday. So the **first** day of a new century (one day later) can only be Saturday, Thursday, Tuesday or Monday.

### Odd days in each month
```
   Jan 3, Feb 0 (1 in a leap year), Mar 3, Apr 2, May 3, Jun 2,
   Jul 3, Aug 3, Sep 2, Oct 3, Nov 2, Dec 3
```
(31 days → 3 odd days, 30 days → 2, 28 days → 0.)

Cumulative odd days at the end of each month (ordinary year): Jan 3, Feb 3, Mar 6, Apr 1, May 4, Jun 6, Jul 2, Aug 5, Sep 0, Oct 3, Nov 5, Dec 1.

### Day codes
```
   0 = Sunday, 1 = Monday, 2 = Tuesday, 3 = Wednesday,
   4 = Thursday, 5 = Friday, 6 = Saturday
```
(This code works when you count odd days from 1 January of year 1, which was a Monday in the proleptic Gregorian calendar.)

### Method — day of the week for a date
1. Split the year before the date into: complete 400s + remaining centuries + remaining years.
2. Find odd days for each part (400s → 0; centuries → 5, 3, 1; years → ordinary × 1 + leap × 2).
3. Add the odd days of the complete months of the current year, plus the date itself.
4. Total mod 7 → day code.

### Worked example 1 — what day was 15 August 1947?
```
   Break it up:  1600 years + 300 years + 46 years + days up to 15 Aug 1947

   1600 years -> 0 odd days   (a multiple of 400)
    300 years -> 1 odd day
     46 years -> among 1901..1946 there are 11 leap years and 35 ordinary
                 = 11 x 2 + 35 x 1 = 57 -> 57 mod 7 = 1 odd day
   1947 up to 15 Aug :
        Jan 31 + Feb 28 + Mar 31 + Apr 30 + May 31 + Jun 30 + Jul 31 + 15
      = 227 days -> 227 mod 7 = 3 odd days

   Total = 0 + 1 + 1 + 3 = 5  ->  FRIDAY
```
15 August 1947 was indeed a Friday.

### Worked example 2 — 26 March 1971
```
   1600 years -> 0
    300 years -> 1
     70 years (1901..1970): leap years 1904..1968 = 17 ; ordinary 53
                 17 x 2 + 53 = 87 -> 87 mod 7 = 3
   1971 up to 26 March: Jan 31 + Feb 28 + 26 = 85 -> 85 mod 7 = 1
   Total = 0 + 1 + 3 + 1 = 5  ->  FRIDAY
```
26 March 1971 was a Friday (verify with a perpetual calendar).

### Worked example 3 — counting forward from a known day
If today is Wednesday, what day is it after 100 days?
```
   100 mod 7 = 2  ->  Wednesday + 2 = FRIDAY
```
And 61 days **ago**? `61 mod 7 = 5` → Wednesday − 5 = **Friday**.

### Shortcut for "same date, different year"
```
   Next year is 1 day later (2 days later if February 29 falls in between)
```
**Worked example 4.** If 1 March 2023 is a Wednesday, then 1 March 2024 is a **Friday** (2024 is a leap year and 29 February falls between the two dates).
- If 1 January 2024 (leap year) was a Monday, then 1 January 2025 was a **Wednesday** (2 odd days), and 31 December 2024 was a Tuesday.

### Repeating calendars
```
   Two years have the same calendar if:
     (1) both are ordinary or both are leap, and
     (2) the total odd days between them is a multiple of 7.

   Year just after a leap year (e.g. 2025)  -> repeats after 6 years  (2031)
   Second year after a leap year (2026)     -> repeats after 11 years (2037)
   Third year after a leap year (2027)      -> repeats after 11 years (2038)
   A leap year (2024)                       -> repeats after 28 years (2052)
```
Check 2025 → 2031: odd days from 2025..2030 = 1+1+1+2+1+1 = 7 ✔.

| Step | Rule |
|---|---|
| 1 | Count the **odd days** — the **remainder when the total days are divided by 7** |
| 2 | An **ordinary year = 365 days = 1 odd day**; a **leap year = 366 = 2 odd days** |
| 3 | Add the **month** odd days, then the date |
| 4 | Map the total to the day: **0 = Sunday, 1 = Monday, … 6 = Saturday** |

**“Odd days” simply means days left over after whole weeks**, which is why the whole topic
reduces to arithmetic modulo 7.

**Leap-year rule:** divisible by **4**, **except** century years, which must be divisible
by **400**. So **1900 was not a leap year but 2000 was** — the detail most often tested.

**Odd days in a century — memorise these:**
**100 years = 5 odd days** · **200 = 3** · **300 = 1** · **400 = 0**.
Because 400 years give 0 odd days, **the calendar repeats every 400 years**.

**Month odd days (ordinary year):** Jan 3, Feb 0, Mar 3, Apr 2, May 3, Jun 2, Jul 3,
Aug 3, Sep 2, Oct 3, Nov 2, Dec 3.

**A calendar repeats** for an ordinary year after **6, 11 or 11 years** depending on leap
placement, and the same **date falls on the same day again** when the accumulated odd days
total a multiple of 7.
Everything reduces to one remainder — that is the whole subject.

### Clock vs calendar (twin topics)
| | Clock | Calendar |
|---|---|---|
| Cycle | 12 hours / 360° | 7 days |
| Key quantity | angle per minute | odd days |
| Core trick | hour hand moves too | only the remainder mod 7 matters |

### Common mistakes
- Treating 1900 as a leap year. It is not.
- Forgetting the extra day for February in a leap year when the target date is **after** February.
- Counting the leap years in a range incorrectly — count multiples of 4 **within** the range only.
- Mixing up the day codes (many books start from Monday = 0; state your convention).
- Counting the start day itself when going "after n days".

### Common exam traps & quick MCQ facts
- Ordinary year = 1 odd day; leap year = 2 odd days.
- 100 years = 5 odd days; 400 years = 0 odd days.
- Last day of a century cannot be Tuesday, Thursday or Saturday.
- 1900 is not a leap year; 2000 is.
- A leap year calendar repeats after 28 years.
- The year after a leap year repeats after 6 years.
- 15 August 1947 = Friday.
- If a year starts on Monday and is ordinary, the next year starts on Tuesday.
- A leap year has 53 of the two weekdays it starts on (e.g. starts Monday → 53 Mondays and 53 Tuesdays).

### How to answer the previous questions
No question from this topic has appeared yet. Likely patterns and approach:
- **Day of the week for a historical date:** split years (400s, centuries, years), add month and date odd days, take mod 7.
- **Day after/before n days:** `n mod 7`, count forward/back.
- **Same date next year:** +1 day (+2 if 29 February is crossed).
- **When will the calendar of year X repeat:** use the 6 / 11 / 11 / 28 rule and check odd days total 7.
- **Is year X a leap year:** apply the 4 / 100 / 400 rule.

*Source: own knowledge*

## Partnership & Profit Sharing (0, 0)

**Why it may come:** the paper already carries ratio, percentage and profit questions from bank exams. Partnership is the standard bank-exam combination of all three, and it appears in almost every arithmetic syllabus.

### What this topic is about (simple first)
- A **partnership (অংশীদারি কারবার)** is a business run by two or more people who put in money (capital) and share the profit or loss.
- The person who puts in more money, or keeps it in the business for longer, deserves a bigger share.
- So profit is shared in proportion to **how much** money was invested **and for how long**.
- Real-life analogy: two friends rent a car. One uses it for 3 days, the other for 1 day. They split the rent 3 : 1. In partnership the "days of use" become "Taka × months".

### The basic rule
Profit is shared in the ratio of **capital × time**.
```
   Profit ratio = (C1 x T1) : (C2 x T2) : (C3 x T3)

   C = capital (money invested by a partner)
   T = time for which that money stayed in the business
   C x T is sometimes called "equivalent capital for 1 month"
```
If everyone invests for the **same** time, this reduces to the ratio of the capitals.
If everyone invests the **same** capital, it reduces to the ratio of the times.

A **loss** is shared in exactly the same ratio as a profit.

### Types of partnership and partner
- **Simple partnership** — all partners invest for the same period. Share by capital only.
- **Compound partnership** — partners invest for different periods, or change their capital during the year. Share by capital × time.
- **Active (working) partner** — runs the business; often gets a salary or a fixed share first, and the rest is divided by capital.
- **Sleeping (dormant) partner** — only invests money; takes no part in management.

### How to solve — step by step
1. Write each partner's capital and the number of months it stayed (use **months** for everyone).
2. If a capital changes mid-year, split the year into blocks and add `capital × months` for each block.
3. Form the ratio and simplify (cancel common zeros/factors).
4. Remove any salary, commission or interest that is paid **before** sharing.
5. Divide the remaining profit in the ratio: share = `profit × (own part / sum of parts)`.

### Worked example 1 — same time (simple partnership)
A invests Tk 40,000, B invests Tk 60,000, both for one year. Profit is Tk 25,000.
```
   Ratio = 40000 : 60000 = 2 : 3
   A gets 25000 x 2/5 = Tk 10,000
   B gets 25000 x 3/5 = Tk 15,000
```

### Worked example 2 — different times
A invests Tk 30,000 for 12 months; B joins later with Tk 45,000 for only 8 months. Profit Tk 34,000.
```
   A : 30000 x 12 = 3,60,000
   B : 45000 x  8 = 3,60,000
   Ratio = 1 : 1   ->   each gets Tk 17,000
```
B's larger capital is exactly cancelled by his shorter time. This is the classic trap.

### Worked example 3 — capital withdrawn part way
A puts in Tk 20,000; after 6 months he withdraws Tk 5,000. B puts in Tk 25,000 for the whole year.
```
   A : 20000 x 6 + 15000 x 6 = 120000 + 90000 = 2,10,000
   B : 25000 x 12 = 3,00,000
   Ratio = 210 : 300 = 7 : 10
```
Whenever the capital changes, split the year into blocks and add the `capital × months` of each block.

### Worked example 4 — working partner's salary
A and B invest Tk 50,000 each. A also manages the business and gets 20% of the profit as salary; the rest is split by capital. Total profit Tk 60,000.
```
   A's salary = 20% of 60000 = Tk 12,000
   Remaining  = Tk 48,000, split 1:1 -> Tk 24,000 each
   A total = 12000 + 24000 = Tk 36,000
   B total = Tk 24,000
```

### Worked example 5 — three partners, one share given
A, B and C invest Tk 12,000, Tk 16,000 and Tk 20,000 for the same time. C's share of the profit is Tk 5,000. Find the total profit.
```
   Ratio = 12 : 16 : 20 = 3 : 4 : 5   (sum = 12)
   C's part = 5/12 of profit = 5000
   Profit = 5000 x 12/5 = Tk 12,000
   A = 3000, B = 4000, C = 5000
```

### Finding a missing investment
**Example.** A invests Tk 24,000. B joins after 4 months. At the end of the year profits are shared 3 : 2. Find B's capital.
```
   A : 24000 x 12 = 2,88,000
   B : x x 8 = 8x
   288000 / 8x = 3/2
   576000 = 24x   ->   x = Tk 24,000
```

### Finding a missing time
**Example.** A and B invest in the ratio 3 : 5. Profits are shared 9 : 10. A's money stayed 12 months. For how long was B's money used?
```
   (3 x 12) : (5 x t) = 9 : 10
   36/5t = 9/10   ->   360 = 45t   ->   t = 8 months
```
General shortcut: `time ratio = (profit ratio) ÷ (capital ratio)` → `(9/3) : (10/5) = 3 : 2` → if A's time is 12, B's is 8.

### Useful shortcuts
```
   Capital ratio = profit ratio / time ratio
   Time ratio    = profit ratio / capital ratio
   Profit ratio  = capital ratio x time ratio

   If A's share is a/b of the profit, others together get 1 - a/b.
```
**Example.** Capitals 2 : 3, times 4 : 5 → profits `8 : 15`.

### Comparison with simple interest
| Point | Partnership | Simple interest |
|---|---|---|
| Quantity shared | Profit | Interest |
| Key product | Capital × Time | Principal × Rate × Time |
| Rate | Same for all partners | Given per year |
| Result | A ratio | An amount |

### Simple vs compound partnership
| | Simple | Compound |
|---|---|---|
| Time | Same for all | Different |
| Sharing basis | Capital ratio | Capital × time ratio |
| Typical clue | "for a year", "together" | "joined after", "withdrew", "left after" |

| Case | Profit is divided in the ratio of |
|---|---|
| **Same time period** | the **capitals** — **C₁ : C₂** |
| **Different time periods** | **capital × time** — **C₁T₁ : C₂T₂** |

**The product capital × time is the whole idea** — it measures how much money was working
for how long, and is sometimes called the **monthly equivalent investment**.

**Worked example:** A invests **৳15,000 for 8 months** and B **৳12,000 for 10 months**.
Ratio = 15,000×8 : 12,000×10 = 120,000 : 120,000 = **1 : 1** — so despite the different
capitals and periods they share the profit **equally**, which is exactly the kind of result
that makes the question worth setting.

**Types of partner:** an **active (working) partner** manages the business and may take a
**salary or commission before the profit is divided**; a **sleeping partner** only invests.
When a salary is mentioned, **deduct it first** and divide only the remainder in the ratio.

**If capital changes during the year**, break the year into periods and **sum the
capital × time products** for each partner.

**Losses are shared in the same ratio as profits** unless the question says otherwise.
Capital times months, then share — nothing else is needed.

### Common mistakes
- Sharing by capital alone when the investment periods differ.
- Forgetting to split the year into blocks when someone adds or withdraws money.
- Dividing the **whole** profit by the ratio when a working partner's salary should come out first.
- Using months for one partner and years for another — pick one unit.
- "B joins after 4 months" means B's money works for **8** months, not 4.
- Mixing the order of the ratio (A : B) when the question asks for B : A.

### Common exam traps & quick MCQ facts
- Profit ratio = capital × time ratio.
- Same time → ratio of capitals; same capital → ratio of times.
- Loss is shared in the same ratio as profit.
- A sleeping partner invests money but does not manage.
- Joining after `k` months in a 12-month year → money works `12 − k` months.
- Salary/commission of a working partner is deducted **before** dividing.
- Doubling everyone's capital does **not** change the ratio.
- If capital ratio is 1 : 2 and time ratio is 2 : 1 → profit ratio is 1 : 1.
- Share of one partner = profit × (his part ÷ sum of parts).

### How to answer the previous questions
No question from this topic has appeared yet. Likely patterns and approach:
- **"A and B invest X and Y; find each one's share of profit P":** ratio of capitals (× time if different) → divide P (Examples 1, 2).
- **"A partner withdraws/adds money after some months":** split into blocks, add `capital × months` (Example 3).
- **"Working partner gets a salary/percentage first":** subtract first, then divide the rest (Example 4).
- **"One partner's share is given, find total profit or others' shares":** share ÷ (part/sum) (Example 5).
- **"Find the missing capital or missing time":** set up the ratio equation, cross-multiply (missing-investment / missing-time examples).

*Source: own knowledge*

## Counting Principles — Pigeonhole & Inclusion–Exclusion (0, 0)

**Why it may come:** the paper already has permutation, combination and set questions, and it is an IT paper where discrete mathematics is part of the syllabus. Pigeonhole and inclusion–exclusion are the two standard "prove/count" questions of that chapter.

### What this topic is about (simple first)
- **Counting principles** are rules for counting how many ways something can happen **without listing every case**.
- Four tools cover almost every question:
  1. **Sum rule** and **product rule** (the basic counting rules).
  2. **Pigeonhole principle** — proves that something **must** happen.
  3. **Inclusion–exclusion** — counts things when groups **overlap**.
  4. **Stars and bars** — distributes **identical** objects into boxes.
- Real-life analogy: a hostel has 10 rooms and 11 students arrive. Without knowing anything else, you can be sure some room has at least two students. That certainty is the pigeonhole principle.

### The basic counting rules
```
   SUM RULE (OR)      : task can be done in m ways OR n ways (no overlap)
                        -> m + n ways
   PRODUCT RULE (AND) : task has step 1 in m ways AND step 2 in n ways
                        -> m x n ways
```
**Example.** A menu has 3 rice dishes and 4 noodle dishes. Choosing **one** dish: `3 + 4 = 7`. Choosing one rice **and** one noodle: `3 × 4 = 12`.

**Example (IT).** How many 8-bit strings exist? Each bit has 2 choices → `2⁸ = 256`. How many 4-character passwords from 26 letters and 10 digits? `36⁴ = 1,679,616`.

### The pigeonhole principle
```
   If n + 1 objects are put into n boxes, at least one box holds
   two or more objects.

   Generalised : if N objects go into k boxes, some box holds at least
                 ceil(N / k) objects.

   ceil(x) = smallest integer >= x    (ceil(13/12) = 2, ceil(25/4) = 7)
```
Symbols: `N` = number of objects (pigeons), `k` = number of boxes (holes), `ceil` = round **up**.

Simple to state, surprisingly powerful. It tells you **that** something exists, not **which** box it is.

**Reverse form (minimum objects needed):** to guarantee at least `r` objects in some box out of `k` boxes, you need `k(r − 1) + 1` objects.

**Example 1.** Among any 13 people, at least two were born in the same month.
```
   13 people, 12 months  ->  ceil(13/12) = 2
```
**Example 2.** In a group of 367 people, two share a birthday (366 possible dates including 29 February).

**Example 3.** A drawer holds 10 black and 10 white socks in the dark. How many must you take to be sure of a matching pair?
```
   2 colours = 2 boxes.  Taking 3 socks forces two of one colour.
   Answer: 3
```
**Example 4.** How many must you take to be sure of a **black** pair?
```
   Worst case: all 10 white first, then 2 black.  Answer: 12
```
Always ask "what is the **worst** case?" — that is how these are solved.

**Example 5.** Any 5 points inside a 2×2 square include two points at most `√2` apart.
```
   Split the square into four 1x1 cells. Five points, four cells
   -> two points share a cell -> their distance is at most the
   cell's diagonal = sqrt2.
```

**Example 6 (generalised).** 100 students, 7 grades (A+ to F). Some grade is held by at least `ceil(100/7) = 15` students.

**Example 7 (reverse form).** How many students are needed to be sure that at least 5 share the same grade out of 4 grades?
```
   k(r - 1) + 1 = 4 x 4 + 1 = 17
```

### Inclusion–exclusion
```
   Two sets :
     |A U B| = |A| + |B| - |A n B|

   Three sets :
     |AUBUC| = |A|+|B|+|C| - |AnB| - |BnC| - |CnA| + |AnBnC|

   General : add the singles, subtract the pairs, add the triples,
             subtract the quadruples, and so on - signs alternate.

   Neither / none = Total - |A U B (U C)|
```
Symbols: `|A|` = number of elements in A; `U` = union (in A **or** B); `n` = intersection (in A **and** B).

Why subtract? Elements in both A and B were counted **twice** (once in |A|, once in |B|), so one copy is removed.

**Worked example 1 — two sets (survey type).** In a class of 60, 35 like cricket, 28 like football and 10 like both. How many like neither?
```
   |C U F| = 35 + 28 - 10 = 53
   Neither = 60 - 53 = 7
   Only cricket = 35 - 10 = 25 ;  only football = 28 - 10 = 18
```

**Worked example 2 — three sets (divisibility).** How many numbers from 1 to 1000 are divisible by 2, 3 or 5?
```
   by 2  : 500      by 3 : 333      by 5 : 200
   by 6  : 166      by 10: 100      by 15: 66
   by 30 : 33

   |AUBUC| = 500 + 333 + 200 - 166 - 100 - 66 + 33 = 734
   Divisible by none = 1000 - 734 = 266
```
Rule: count of multiples of `d` in 1..N = `floor(N/d)`. For "divisible by both 2 and 3" use the **LCM** (6).

**Worked example 3 — two sets (numbers).** How many integers from 1 to 100 are divisible by 3 or 7?
```
   by 3 : 33   by 7 : 14   by 21 : 4
   33 + 14 - 4 = 43
```

### Derangements
**Derangements** (nothing in its own place) come from the same principle:
```
   D_n = n! [ 1 - 1/1! + 1/2! - 1/3! + ... + (-1)^n / n! ]
   Recurrence : D_n = (n - 1)(D_(n-1) + D_(n-2))

   D_1 = 0 , D_2 = 1 , D_3 = 2 , D_4 = 9 , D_5 = 44
```
**Example.** 4 letters into 4 addressed envelopes, none correct → **9 ways**. Probability that none is correct = `9/24 = 3/8`. For large n this probability approaches `1/e ≈ 0.368`.

### Distributing identical objects (stars and bars)
```
   n identical objects into r distinct boxes, empty boxes allowed:
       C(n + r - 1, r - 1)

   With every box getting at least one:
       C(n - 1, r - 1)
```
Why: line the n objects up as stars and place `r − 1` bars to cut them into r groups.

**Example.** 10 identical chocolates among 4 children, each getting at least one:
```
   C(9, 3) = 84
```
**Example.** Non-negative integer solutions of `x + y + z = 7`: `C(7 + 2, 2) = C(9, 2) = 36`.

### Tool comparison
| Tool | Question wording | Answer type |
|---|---|---|
| Product rule | "and", "then", steps in sequence | Exact count |
| Sum rule | "or" with no overlap | Exact count |
| Pigeonhole | "at least", "must", "guarantee", "minimum to be sure" | A guaranteed minimum |
| Inclusion–exclusion | "or", "either", "neither", overlapping groups | Exact count |
| Stars and bars | identical items, distribution, integer solutions | Exact count |
| Derangement | "none in its correct place" | Exact count |

| The question asks | Use |
|---|---|
| “how many to **guarantee**…”, “**at least**… must…” | **Pigeonhole principle** — think of the **worst case** |
| overlapping groups, “**how many in A or B**” | **Inclusion-exclusion** |

**Pigeonhole principle:** if **n items** go into **m containers** and **n > m**, some
container holds **at least two**. More generally, some container holds at least
**⌈n/m⌉** items.

**The method is always to construct the worst case deliberately**, then add one.
**Worked example:** a drawer holds 10 red and 10 blue socks; how many must be drawn in the
dark to **guarantee a matching pair**? Worst case: 1 red and 1 blue — still no pair. One
more **must** match, so the answer is **3**.

**A second example:** to guarantee **two people share a birth month**, you need **13**
people (12 months + 1).

**Inclusion-exclusion:**
> **n(A∪B) = n(A) + n(B) − n(A∩B)**
> **n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(B∩C) − n(C∩A) + n(A∩B∩C)**

**The two other counting rules** that underpin permutations and combinations: the
**multiplication principle** (if a task has m ways then n ways, together **m × n**) and the
**addition principle** (either-or, mutually exclusive, **m + n**).
The wording tells you the tool: "must be", "at least", "guarantee" → pigeonhole; "or", "either", "neither" → inclusion–exclusion.

### Applications in IT
- **Hashing:** more keys than slots → collisions are **guaranteed** (pigeonhole).
- **Lossless compression:** no algorithm can shrink **every** file (pigeonhole — fewer short strings than long ones).
- **Database queries:** counting records matching condition A OR B (inclusion–exclusion).
- **Password / key space** sizes (product rule).

### Common mistakes
- In pigeonhole problems, taking the best case instead of the **worst** case.
- Forgetting the `+1` — `n` objects in `n` boxes guarantees nothing.
- Getting the signs wrong in three-set inclusion–exclusion (subtract pairs, **add** the triple back).
- Using `C(n+r−1, r−1)` when the objects are actually distinct (distinct objects into r boxes = `rⁿ`).
- Using the product of two divisors instead of their LCM (divisible by 4 and 6 → use 12, not 24).
- Rounding `N/k` down instead of up in the generalised pigeonhole.

### Common exam traps & quick MCQ facts
- 13 people → at least 2 share a birth month.
- 367 people → at least 2 share a birthday (366 days incl. 29 Feb).
- Socks of 2 colours → 3 draws guarantee a pair; `c` colours → `c + 1` draws.
- Generalised pigeonhole: `ceil(N/k)`.
- Minimum to guarantee `r` in one of `k` boxes: `k(r − 1) + 1`.
- `|A ∪ B| = |A| + |B| − |A ∩ B|`.
- Three sets: + singles − pairs + triple.
- D₃ = 2, D₄ = 9, D₅ = 44.
- Identical into r boxes (empty allowed): `C(n + r − 1, r − 1)`.
- Number of n-bit strings = 2ⁿ.
- Hash collision is guaranteed when keys > slots.

### How to answer the previous questions
No question from this topic has appeared yet. Likely patterns and approach:
- **"Minimum number to be sure of …":** imagine the worst case, then add one (sock / grade examples, reverse form `k(r−1)+1`).
- **"Prove that at least two … share …":** name the boxes and objects, show objects > boxes, apply pigeonhole.
- **"How many like neither / at least one" (survey):** two- or three-set inclusion–exclusion, then subtract from the total.
- **"How many numbers from 1 to N are divisible by a or b (or c)":** `floor(N/d)` counts with LCMs, inclusion–exclusion.
- **"Letters in wrong envelopes":** derangement Dₙ.
- **"Distribute identical items / integer solutions":** stars and bars.

*Source: own knowledge*

## Relations, Functions & Mappings (Discrete Math) (0, 0)

**Why it may come:** the paper already asks "what is the domain of a function" and carries a full set-theory and logic section. Relations — reflexive, symmetric, transitive, equivalence — are the next chapter of the same book and a standard short question.

### What this topic is about (simple first)
- A **relation** tells which elements of one set are "connected" to which elements of another set. Example: "student → course he takes".
- A **function (mapping)** is a strict kind of relation: every input has **exactly one** output. Example: "student → roll number".
- Real-life analogy: a relation is like a friendship list (one person can have many friends, or none). A function is like a vending machine — press one button, get exactly one item, never two and never nothing.
- Why it matters in IT: database tables are literally called **relations**; hash functions, keys and mappings in programming are **functions**.

### Cartesian product and relation
```
   A x B = { (a, b) : a in A, b in B }       -- all ordered pairs
   |A x B| = |A| x |B|

   A RELATION R from A to B is any subset of A x B.
   Number of relations from A to B = 2^(|A| x |B|)
   Number of relations ON a set A (|A| = n) = 2^(n^2)
```
Symbols: `(a, b)` is an **ordered** pair — `(1, 2) ≠ (2, 1)`. `|A|` = number of elements. `a R b` means `(a, b) ∈ R`.

**Example.** `A = {1,2}`, `B = {x,y}` → `A × B = {(1,x),(1,y),(2,x),(2,y)}` has 4 pairs → `2⁴ = 16` possible relations. Note `A × B ≠ B × A` (unless A = B or one is empty).

### Ways to represent a relation
Let `A = {1, 2, 3}` and `R = {(1,1), (1,2), (2,3)}`.
- **Roster (set of pairs):** as written above.
- **Matrix:** row `a`, column `b` = 1 if `(a, b) ∈ R`.
```
         1  2  3
     1 [ 1  1  0 ]
     2 [ 0  0  1 ]
     3 [ 0  0  0 ]
```
- **Digraph:** draw an arrow from a to b for each pair; a loop for `(a, a)`.
- **Domain of R** = set of first elements `{1, 2}`; **range of R** = set of second elements `{1, 2, 3}`.

### Properties of a relation on a set A
| Property | Condition | Plain meaning | Matrix test |
|---|---|---|---|
| **Reflexive** | `(a,a) ∈ R` for every a | everything relates to itself | all diagonal entries 1 |
| **Irreflexive** | `(a,a) ∉ R` for every a | nothing relates to itself | all diagonal entries 0 |
| **Symmetric** | `(a,b) ∈ R → (b,a) ∈ R` | the relation works both ways | matrix = its transpose |
| **Antisymmetric** | `(a,b)` and `(b,a)` both in R → `a = b` | both ways only for equals | no 1 in both (i,j) and (j,i), i ≠ j |
| **Transitive** | `(a,b)` and `(b,c)` in R → `(a,c)` in R | chains carry through | check every 2-step path |

```
   "is equal to"        : reflexive, symmetric, transitive
   "is less than"       : not reflexive, not symmetric, transitive
   "is less or equal"   : reflexive, antisymmetric, transitive
   "is a sibling of"    : symmetric, transitive?*, NOT reflexive
   "is divisible by"    : reflexive, antisymmetric, transitive (on positive integers)
   "is perpendicular to": symmetric only (not reflexive, not transitive)
   "is parallel to"     : symmetric, transitive (reflexive if a line counts as parallel to itself)
```
*Most textbooks call "sibling of" transitive. Strictly it fails in one case: A is B's sibling and B is A's sibling, but A is not his own sibling. Follow your book's convention (verify).

### Worked example 1 — test the properties
`A = {1, 2, 3}`, `R = {(1,1), (2,2), (3,3), (1,2), (2,1)}`.
```
   Reflexive?   (1,1),(2,2),(3,3) all present         -> YES
   Symmetric?   (1,2) present and (2,1) present        -> YES
   Transitive?  (1,2),(2,1) -> need (1,1): present
                (2,1),(1,2) -> need (2,2): present     -> YES
   So R is an EQUIVALENCE relation.
   Classes: {1, 2} and {3}
```

### Worked example 2 — failing transitivity
`R = {(1,2), (2,3)}` on `{1,2,3}`.
```
   (1,2) and (2,3) are in R but (1,3) is not -> NOT transitive
   Not reflexive (no (1,1)), not symmetric (no (2,1)),
   antisymmetric: YES (no pair appears both ways)
```

### Two important kinds
- **Equivalence relation** — reflexive **and** symmetric **and** transitive. It cuts the set into disjoint **equivalence classes** (a **partition**). Example: "has the same remainder mod 3" splits the integers into three classes `[0], [1], [2]`.
- **Partial order** — reflexive, antisymmetric, transitive. Example: `≤` on numbers, `⊆` on sets, "divides" on positive integers. A set with a partial order is a **poset**, drawn as a **Hasse diagram** (no loops, no arrows implied by transitivity, smaller elements lower).
- **Total (linear) order** — a partial order where every two elements are comparable (`≤` on real numbers). "Divides" is **not** total: 2 and 3 are not comparable.

### Counting special relations on an n-element set
```
   All relations                   : 2^(n^2)
   Reflexive relations             : 2^(n^2 - n)
   Symmetric relations             : 2^( n(n+1)/2 )
   Reflexive AND symmetric         : 2^( n(n-1)/2 )
   Antisymmetric relations         : 2^n x 3^( n(n-1)/2 )
```
**Example.** n = 3: all relations `2⁹ = 512`; reflexive `2⁶ = 64`; symmetric `2⁶ = 64`.

### Functions
A **function** `f : A → B` is a special relation: every element of the domain is mapped to **exactly one** element.
```
   Domain   = A (all allowed inputs)
   Codomain = B (the set outputs are allowed to come from)
   Range    = the outputs actually produced (subset of the codomain)

   Injective (one-to-one) : different inputs -> different outputs
   Surjective (onto)      : every element of the codomain is used (range = codomain)
   Bijective              : both. Only a bijection has an inverse.
```
Two failure cases that make a relation **not** a function:
- An element of A with **no** image.
- An element of A with **two** images.

**Vertical line test:** a graph is a function if every vertical line cuts it at most once. **Horizontal line test:** a function is one-to-one if every horizontal line cuts it at most once.

**Counting functions from A (m elements) to B (n elements):**
```
   Total functions   = n^m
   Injective (m<=n)  = n! / (n - m)!  = nPm
   Bijective (m=n)   = n!
   Surjective (m>=n) = sum_{k=0..n} (-1)^k C(n,k) (n-k)^m
```
**Example.** `|A| = 3`, `|B| = 2`: total `2³ = 8`; injective `0` (3 > 2); onto = `8 − 2 = 6` (remove the 2 constant functions).

### Composition and inverse
```
   (g o f)(x) = g( f(x) )         -- apply f first
   (f o g) is generally NOT (g o f)

   If f is a bijection,  f^-1( f(x) ) = x
   (g o f)^-1 = f^-1 o g^-1       -- reverse order
```
**Worked example 3.** `f(x) = 2x + 3`, `g(x) = x²`.
```
   (g o f)(x) = g(2x + 3) = (2x + 3)^2
   (f o g)(x) = f(x^2)    = 2x^2 + 3        -> different
   (g o f)(1) = 25 ,  (f o g)(1) = 5
```
**Finding an inverse.** `f(x) = 2x + 3`:
```
   y = 2x + 3  ->  x = (y - 3)/2   ->   f^-1(x) = (x - 3)/2
   Check: f^-1(f(4)) = f^-1(11) = 4  ✔
```

### Domain and range reminders
```
   f(x) = 1/(x - 2)    : domain = all reals except 2
   f(x) = sqrt(x - 1)  : domain = x >= 1 ,  range = y >= 0
   f(x) = x^2          : domain = all reals, range = y >= 0
                         (not injective: f(2) = f(-2) = 4)
   f(x) = log(x)       : domain = x > 0
   f(x) = 1/(x^2 - 9)  : domain = all reals except 3 and -3
```
**Worked example 4.** Domain of `f(x) = √(4 − x²)`: need `4 − x² ≥ 0` → `−2 ≤ x ≤ 2`. Range `0 ≤ y ≤ 2`.

Rules: denominator ≠ 0; expression under an even root ≥ 0; argument of a log > 0.

### Special functions
- **Identity** `f(x) = x`; **constant** `f(x) = c` (not injective if domain has 2+ elements).
- **Floor** `⌊x⌋` (greatest integer ≤ x) and **ceiling** `⌈x⌉`: `⌊2.7⌋ = 2`, `⌈2.1⌉ = 3`, `⌊−2.7⌋ = −3`.
- **Even** `f(−x) = f(x)` (e.g. x²); **odd** `f(−x) = −f(x)` (e.g. x³).

### Relation vs function
| Point | Relation | Function |
|---|---|---|
| Each input has | 0, 1 or many outputs | exactly 1 output |
| Every function is a relation? | — | Yes |
| Every relation is a function? | No | — |
| Inverse always exists? | Yes (reverse the pairs) | Only if bijective |

| Property | Holds when | Example |
|---|---|---|
| **Reflexive** | **(a, a) ∈ R for every a** | “is equal to”, “divides” |
| **Symmetric** | **(a,b) ∈ R ⇒ (b,a) ∈ R** | “is a sibling of” |
| **Anti-symmetric** | (a,b) and (b,a) ∈ R ⇒ **a = b** | **“≤”**, “is a subset of” |
| **Transitive** | (a,b) and (b,c) ∈ R ⇒ **(a,c) ∈ R** | “is less than” |

**An EQUIVALENCE relation is reflexive + symmetric + transitive** — and it **partitions the
set into disjoint equivalence classes**, which is the result usually being tested.

**A PARTIAL ORDER is reflexive + anti-symmetric + transitive** — “≤” on numbers and “⊆” on
sets are the standard examples.

**Symmetric and anti-symmetric are not opposites** — a common misconception. A relation can
be **both** (for instance equality) or **neither**.

**Functions:** a relation is a **function** when **every element of the domain maps to
exactly one element** of the codomain. It is **one-one (injective)** if distinct inputs give
distinct outputs, **onto (surjective)** if every codomain element is hit, and
**bijective** if both — which is exactly when an **inverse function exists**.

**Counting:** the number of functions from a set of size m to one of size n is **nᵐ**;
the number of **relations** on a set of size n is **2^(n²)**, since a relation is any subset
of the n² ordered pairs.
Test the three properties in order — that single check answers most relation questions.

### Common mistakes
- Confusing symmetric with antisymmetric. They are not opposites; `=` is both, and some relations are neither.
- Calling a relation reflexive when only *some* elements relate to themselves. It must be **all**.
- Reading `(g ∘ f)` as "g first". The **inner** function acts first.
- Saying `x²` has an inverse over all reals — it must be restricted to `x ≥ 0` first.
- Mixing up codomain and range.
- Forgetting that the empty relation is symmetric and transitive (vacuously) but not reflexive on a non-empty set.

### Common exam traps & quick MCQ facts
- `|A × B| = |A|·|B|`; relations from A to B = `2^(|A||B|)`.
- Relations on a 3-element set = `2⁹ = 512`.
- Equivalence = reflexive + symmetric + transitive.
- Partial order = reflexive + antisymmetric + transitive.
- "<" is transitive only; "≤" is a partial order.
- Equivalence classes are disjoint and cover the whole set.
- Functions from m-set to n-set = `nᵐ`.
- Bijections from n-set to itself = `n!`.
- Only bijective functions have inverses.
- `(g∘f)(x) = g(f(x))`; composition is not commutative.
- `⌊−2.7⌋ = −3`.
- Domain of `1/(x − a)` excludes `a`; domain of `√x` is `x ≥ 0`.

### How to answer the previous questions
The paper's question on this theme so far is "find the domain of a function" (see Functions, Matrices & Vectors). Likely patterns and approach:
- **"Find the domain/range of f(x)":** apply the three rules (no zero denominator, no negative under even root, log argument positive) (Worked example 4).
- **"Is R reflexive/symmetric/transitive/equivalence?":** check each property pair by pair (Worked examples 1, 2).
- **"How many relations/functions/one-one functions…":** use the counting formulas.
- **"Find g∘f or f⁻¹":** substitute the inner function; for the inverse, swap x and y and solve (Worked example 3).
- **"Which is a function?":** each input must have exactly one output (vertical line test).

*Source: own knowledge*

## Graph Theory Basics (Euler, Hamiltonian & Trees) (0, 0)

**Why it may come:** this is an IT exam with a discrete-mathematics section, and the paper already contains recurrence relations and logic. Graph theory shares that chapter, and "difference between Euler and Hamiltonian path" or "how many edges in a tree" are standard one-mark questions.

### What this topic is about (simple first)
- A **graph** is a picture of **things** (dots, called vertices) and **connections** between them (lines, called edges).
- Real-life analogy: a road map. Cities are vertices, roads are edges. Facebook friends, computer networks, web pages with links — all are graphs.
- Graph theory began in 1736 when **Leonhard Euler** solved the **Königsberg bridge problem** (can you walk across all 7 bridges exactly once?).
- In IT, graphs are behind routing (shortest path), social networks, compilers (dependency graphs), and data structures (trees).

### Basic terms
- **Graph** `G = (V, E)` — a set of **vertices** `V` and a set of **edges** `E`. `|V| = n`, `|E| = m` (or e).
- **Adjacent** vertices — joined by an edge. An edge is **incident** on its two end vertices.
- **Degree** `deg(v)` of a vertex — the number of edges touching it. A loop counts **twice**.
- **Isolated vertex** — degree 0. **Pendant (leaf) vertex** — degree 1.
- **Simple graph** — no loops, no repeated (parallel) edges. **Multigraph** — parallel edges allowed.
- **Directed graph (digraph)** — edges have arrows. Each vertex has **in-degree** and **out-degree**.
- **Weighted graph** — each edge carries a number (distance, cost).
- **Walk** — any sequence of connected edges. **Trail** — no repeated edge. **Path** — no repeated vertex.
- **Cycle (circuit)** — a path that returns to its start.
- **Connected graph** — there is a path between every pair of vertices.
- **Subgraph** — a graph formed from some vertices and edges of another graph.

### Handshaking theorem
```
   Sum of all degrees = 2 x (number of edges)
   sum deg(v) = 2m

   Directed graph: sum of in-degrees = sum of out-degrees = m
```
Because every edge adds 1 to each of its two endpoints. Two immediate results:
- The sum of degrees is always **even**.
- The number of **odd-degree** vertices is always **even**.

**Worked example 1.** A graph has 6 vertices each of degree 3. Edges = `(6 × 3)/2 = 9`.

**Worked example 2.** Can a graph have degrees 3, 3, 3, 2, 2? Sum = 13 (odd) → **impossible**.

**Worked example 3.** A graph has 21 edges, 3 vertices of degree 4 and all other vertices of degree 3. How many vertices?
```
   sum of degrees = 2 x 21 = 42
   3 x 4 + 3k = 42  ->  3k = 30  ->  k = 10
   total vertices = 3 + 10 = 13
```

### Special graphs
```
   Complete graph K_n  : every pair joined.  Edges = n(n-1)/2 = nC2
                         Each vertex has degree n - 1
   Complete bipartite K_(m,n) : edges = m x n
   Bipartite graph     : vertices split into two sets, edges only across
   Regular graph       : every vertex has the same degree k
                         Edges = n k / 2
   Cycle graph C_n     : n vertices, n edges, every degree 2
   Tree                : connected with NO cycle
   Null graph          : no edges at all
```
**Example.** `K₅` has `5 × 4 / 2 = 10` edges. `K₃,₃` has 9 edges. Maximum edges in a simple graph with n vertices = `n(n − 1)/2`.

### Trees
```
   A tree with n vertices has exactly (n - 1) edges.
   There is exactly ONE path between any two vertices.
   Adding any edge creates a cycle; removing any edge disconnects it.
   Every tree with n >= 2 vertices has at least 2 leaves.
   A forest with n vertices and c trees has n - c edges.

   Binary tree of height h : at most 2^(h+1) - 1 nodes (root at height 0)
   Full binary tree with i internal nodes : 2i + 1 nodes, i + 1 leaves
   Number of labelled trees on n vertices (Cayley) : n^(n-2)
```
**Spanning tree** — a subgraph that is a tree and includes **all** vertices. A connected graph with n vertices has a spanning tree with `n − 1` edges. `K_n` has `n^(n−2)` spanning trees (`K₄` → 16).

**Minimum spanning tree (MST)** — spanning tree with the least total weight. Found by **Kruskal's** (pick cheapest edges, avoid cycles) or **Prim's** (grow from one vertex) algorithm.

### Euler vs Hamiltonian — the classic comparison
| | **Euler** | **Hamiltonian** |
|---|---|---|
| Covers | Every **edge** exactly once | Every **vertex** exactly once |
| Circuit condition | Connected **and every vertex has even degree** | No simple necessary-and-sufficient rule known |
| Path condition | Connected and **exactly 0 or 2** odd-degree vertices | No simple rule |
| Checking | Easy — just count degrees | Hard (NP-complete) |
| Famous problem | Königsberg bridges | Travelling salesman |

```
   Euler CIRCUIT exists : connected, all vertices even degree
   Euler PATH  exists   : connected, exactly 2 vertices of odd degree
                          (start and finish at those two)
```
The famous **Königsberg bridge problem** had four vertices all of odd degree, so no Euler path exists — this is where graph theory began.

**Dirac's condition (sufficient, not necessary)** for a Hamiltonian cycle: if `n ≥ 3` and every vertex has degree `≥ n/2`, a Hamiltonian cycle exists. **Ore's condition**: `deg(u) + deg(v) ≥ n` for every non-adjacent pair.

**Worked example 4.** Degrees of a connected graph: A 2, B 3, C 4, D 3, E 2.
```
   Odd-degree vertices: B and D -> exactly 2
   -> Euler PATH exists (start at B, end at D), Euler circuit does not.
```
**Worked example 5.** `K₅`: every vertex degree 4 (even) → Euler circuit ✔. `K₄`: every degree 3 → four odd vertices → no Euler path. Every `K_n` (n ≥ 3) has a Hamiltonian cycle.

### Representing a graph
```
   Adjacency matrix : n x n, entry 1 if an edge exists.
                      Space O(n^2). Fast edge lookup O(1).
                      Undirected graph -> symmetric matrix.
                      Row sum = degree of that vertex.
   Adjacency list   : each vertex keeps a list of neighbours.
                      Space O(V + E). Better for sparse graphs.
   Incidence matrix : n x m, entry 1 if vertex is on that edge.
```
Example for the triangle A–B–C plus pendant D on C:
```
        A  B  C  D
    A [ 0  1  1  0 ]
    B [ 1  0  1  0 ]
    C [ 1  1  0  1 ]
    D [ 0  0  1  0 ]
```

### Traversal and shortest path (IT link)
| Algorithm | Purpose | Uses | Time |
|---|---|---|---|
| BFS | level-by-level visit, shortest path in unweighted graph | Queue | O(V + E) |
| DFS | go deep first, detect cycles, topological sort | Stack / recursion | O(V + E) |
| Dijkstra | shortest path, non-negative weights | Priority queue | O((V + E) log V) |
| Bellman-Ford | shortest path with negative weights | Relaxation | O(VE) |
| Kruskal / Prim | minimum spanning tree | Union-find / heap | O(E log V) |

### Other standard facts
```
   Planar graph (drawable with no crossings):
       Euler's formula   V - E + F = 2      (F = faces incl. outer face)
       Simple planar graph: E <= 3V - 6
   K_5 and K_(3,3) are NOT planar (Kuratowski).
   Chromatic number : fewest colours so that no two joined
                      vertices share a colour.
   Four colour theorem : every planar map needs at most 4 colours.
   Bipartite graph  <-> no odd-length cycle  <-> 2-colourable
   Chromatic number of K_n = n ; of a tree (n>=2) = 2 ;
   of an even cycle = 2 ; of an odd cycle = 3
```
**Worked example 6.** A connected planar graph has 10 vertices and 15 edges. Faces = `2 − V + E = 2 − 10 + 15 = 7`.

### Isomorphism (quick test)
Two graphs are **isomorphic** if they are the same graph drawn differently. Necessary checks: same number of vertices, same number of edges, same degree sequence. Matching these does not prove isomorphism, but any mismatch disproves it.

| Property | Condition |
|---|---|
| **Euler circuit** (every **edge** once, returning to start) | **connected** and **every vertex has even degree** |
| **Euler path** (every edge once, not returning) | connected and **exactly two** vertices of odd degree |
| **Hamiltonian circuit** (every **vertex** once) | **no simple test exists** — an NP-complete problem |

**The Euler-vs-Hamiltonian distinction is the heart of the topic: Euler is about EDGES,
Hamiltonian is about VERTICES** — and while Euler has a trivial degree test, deciding
Hamiltonicity is computationally hard.

**Handshaking lemma:** **Σ degrees = 2 × number of edges**, from which it follows that the
**number of odd-degree vertices is always even**.

**Counts worth remembering:** a **complete graph Kₙ** has **n(n−1)/2** edges; a **tree** with
n vertices has exactly **n − 1** edges and **no cycle**; a **bipartite** graph has no
**odd-length** cycle.

**Planar graphs:** **Euler’s formula V − E + F = 2**. **K₅** and **K₃,₃** are the two
non-planar graphs at the heart of Kuratowski’s theorem. The **four-colour theorem** says
every planar graph can be coloured with at most **4** colours.

**Representation:** an **adjacency matrix** costs **O(V²)** space with **O(1)** edge
lookup; an **adjacency list** costs **O(V + E)** and is better for sparse graphs — which is
also why **BFS/DFS run in O(V + E)** with a list.
Counting degrees answers every Euler question instantly; Hamiltonian questions have no such shortcut.

### Common mistakes
- Swapping Euler and Hamiltonian. **E**uler = **E**dges is the memory hook.
- Forgetting that a loop adds **2** to a vertex's degree.
- Saying a tree with `n` vertices has `n` edges. It has `n − 1`.
- Assuming Dirac's condition is necessary — a Hamiltonian cycle can exist without it.
- Forgetting the outer face in Euler's formula `V − E + F = 2`.
- Forgetting the "connected" condition for Euler paths.

### Common exam traps & quick MCQ facts
- Sum of degrees = 2 × edges; odd-degree vertices are even in number.
- `K_n` has `n(n−1)/2` edges; `K₁₀` → 45.
- Tree with n vertices → `n − 1` edges.
- Euler circuit ⇔ all degrees even (connected graph).
- Euler path ⇔ exactly 0 or 2 odd-degree vertices.
- Hamiltonian cycle problem is NP-complete.
- Königsberg: 4 land masses, 7 bridges, no Euler path.
- `V − E + F = 2` for connected planar graphs.
- `K₅` and `K₃,₃` are non-planar.
- Bipartite ⇔ no odd cycle ⇔ 2-colourable.
- Cayley: `n^(n−2)` labelled trees.
- BFS uses a queue; DFS uses a stack.
- Adjacency matrix of an undirected graph is symmetric.

### How to answer the previous questions
No question from this topic has appeared yet. Likely patterns and approach:
- **"How many edges / vertices…":** handshaking theorem `Σdeg = 2m` (Worked examples 1–3), `K_n` and tree formulas.
- **"Does this graph have an Euler path/circuit?":** count odd-degree vertices (Worked examples 4, 5).
- **"Difference between Euler and Hamiltonian":** write the comparison table (edges vs vertices, easy vs NP-complete).
- **"Number of faces / is it planar?":** `V − E + F = 2`, `E ≤ 3V − 6` (Worked example 6).
- **"Represent the graph":** draw the adjacency matrix or list.
- **"Properties of a tree / spanning tree":** n − 1 edges, unique path, Kruskal/Prim for MST.

*Source: own knowledge*

## Boolean Algebra & De Morgan's Laws (0, 0)

**Why it may come:** the paper already carries truth tables, tautologies and De Morgan's laws in the propositional-logic section, and this is an IT exam where digital-logic simplification appears regularly. A "simplify this Boolean expression" question is a short, high-value item.

### What this topic is about (simple first)
- **Boolean algebra** is algebra with only two values: **0 (false/OFF)** and **1 (true/ON)**. It was introduced by **George Boole** (1854); **Claude Shannon** (1938) applied it to switching circuits.
- Instead of `+ − × ÷` on numbers, it uses **OR, AND, NOT** on 0/1 values.
- Why it exists: every digital circuit (CPU, memory, calculator) is made of gates that work on 0 and 1. Simplifying a Boolean expression means **fewer gates → cheaper, faster, lower-power circuit**.
- Real-life analogy: two switches in **series** = AND (light on only if both are on); two switches in **parallel** = OR (light on if either is on).

### The connection to logic
Boolean algebra is the same subject as propositional logic, written with different symbols.
```
   Logic          Boolean        Gate
   p ^ q     ->   A . B  (AND)   AND
   p v q     ->   A + B  (OR)    OR
   ¬p        ->   A'     (NOT)   NOT
   TRUE      ->   1
   FALSE     ->   0
```
Symbols: `A · B` (or `AB`) = AND; `A + B` = OR; `A'` (or `Ā`) = NOT A (complement); `⊕` = XOR.

### Basic truth table
| A | B | A·B (AND) | A+B (OR) | A' | A⊕B (XOR) | (A·B)' NAND | (A+B)' NOR | XNOR |
|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 | 1 | 0 | 0 |
| 1 | 0 | 0 | 1 | 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 |

Note: in Boolean algebra `1 + 1 = 1` (OR), not 2.

### The laws
```
   Identity      : A + 0 = A          A . 1 = A
   Null          : A + 1 = 1          A . 0 = 0
   Idempotent    : A + A = A          A . A = A
   Complement    : A + A' = 1         A . A' = 0
   Double neg.   : (A')' = A
   Commutative   : A + B = B + A      A . B = B . A
   Associative   : (A+B)+C = A+(B+C)
   Distributive  : A(B + C) = AB + AC
                   A + BC = (A + B)(A + C)     <- only true in Boolean algebra
   Absorption    : A + AB = A         A(A + B) = A
   Redundancy    : A + A'B = A + B    A(A' + B) = AB
   Consensus     : AB + A'C + BC = AB + A'C

   DE MORGAN     : (A + B)' = A' . B'
                   (A . B)' = A' + B'
   Extended      : (A + B + C)' = A'B'C'     (ABC)' = A' + B' + C'
```
De Morgan's laws in words: **break the bar, change the sign**.

**Duality principle:** swap `+ ↔ ·` and `0 ↔ 1` in any true identity and you get another true identity (`A + 0 = A` ↔ `A · 1 = A`). Variables are **not** complemented in the dual.

**Proof of the redundancy law** (common written question):
```
   A + A'B = (A + A')(A + B)     (distributive A + BC = (A+B)(A+C))
           = 1 . (A + B)
           = A + B
```

**Proving De Morgan by truth table:**
| A | B | A+B | (A+B)' | A' | B' | A'·B' |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 0 | 0 |

Columns `(A+B)'` and `A'·B'` match → proved.

### Worked simplification 1
```
   F = AB + A(B + C) + B(B + C)

     = AB + AB + AC + BB + BC          (distribute)
     = AB + AC + B + BC                (AB+AB = AB ; BB = B)
     = AB + AC + B                     (B + BC = B, absorption)
     = B + AC                          (B + AB = B, absorption)

   F = B + AC
```
From 3 terms and 6 literals down to 2 terms and 3 literals — that is the whole point of simplification.

### Worked simplification 2 — using redundancy
```
   F = A'B + A          =  A + B        (redundancy law)
   F = (A + B)(A + B')  =  A + BB' = A + 0 = A
```

### Worked simplification 3 — using De Morgan
```
   F = ( A'B + C )'
     = (A'B)' . C'            (De Morgan on the OR)
     = (A + B') . C'          (De Morgan on the AND, (A')' = A)
     = AC' + B'C'
```

### Worked simplification 4 — three variables
```
   F = A'B'C + A'BC + AB'C + ABC
     = A'C(B' + B) + AC(B' + B)
     = A'C + AC
     = C(A' + A) = C
```

### Canonical forms
```
   SOP (Sum of Products) : F = A'B + AB'      -- minterms, where F = 1
   POS (Product of Sums) : F = (A + B)(A' + B')  -- maxterms, where F = 0

   Minterm m_i : product term, variable primed where the bit is 0
   Maxterm M_i : sum term, variable primed where the bit is 1
   F = sum m(1, 2)  <->  F = product M(0, 3)
   n variables -> 2^n minterms ; number of Boolean functions = 2^(2^n)
```
Every function can be written in either form. SOP is read straight off the 1-rows of a truth table.

**Example.** For 2 variables, row `A=0, B=1` → minterm `A'B` (m1), maxterm `A + B'` (M1). Number of Boolean functions of 2 variables = `2⁴ = 16`.

### Karnaugh map (K-map)
A visual way to simplify up to 4 or 5 variables.
```
   1. Draw the map in GRAY CODE order (00, 01, 11, 10) so that
      neighbouring cells differ in exactly one bit
   2. Enter a 1 in each cell where the function is 1
   3. Group the 1s in blocks of 1, 2, 4, 8 - as LARGE as possible
   4. Groups may overlap and may wrap around the edges
   5. Write one product term per group, dropping the variable
      that changes inside the group
   6. "Don't care" (X) cells may be grouped as 1 if that helps
```
**Worked K-map example.** `F(A,B,C) = Σm(1, 3, 5, 7)`.
```
            BC=00  01  11  10
   A = 0  [  0    1   1   0 ]
   A = 1  [  0    1   1   0 ]

   The four 1s form one group of 4 (columns 01 and 11).
   Inside the group A changes and B changes; C = 1 stays.
   F = C
```
Group size 2 removes 1 variable, size 4 removes 2, size 8 removes 3.

### Universal gates
**NAND** and **NOR** are called universal gates because any circuit can be built from either one alone.
```
   NOT from NAND  : A NAND A
   AND from NAND  : (A NAND B) NAND (A NAND B)
   OR  from NAND  : (A NAND A) NAND (B NAND B)

   NOT from NOR   : A NOR A
   OR  from NOR   : (A NOR B) NOR (A NOR B)
   AND from NOR   : (A NOR A) NOR (B NOR B)
```
This matters in hardware because a chip needs only one gate type to be fabricated. Gate counts: NOT = 1, AND = 2, OR = 3 NAND gates.

### XOR
```
   A XOR B = A'B + AB'          true when the inputs DIFFER
   A XNOR B = AB + A'B'         true when the inputs are EQUAL
   A XOR A = 0        A XOR 0 = A        A XOR 1 = A'
   A XOR B XOR B = A  (used in swapping and simple encryption)
```
XOR is the basis of parity checking, binary addition (half adder: Sum = A⊕B, Carry = AB) and simple encryption.

### Boolean algebra vs ordinary algebra
| Point | Ordinary algebra | Boolean algebra |
|---|---|---|
| Values | Any number | Only 0, 1 |
| 1 + 1 | 2 | 1 |
| A + A | 2A | A |
| A · A | A² | A |
| A + BC = (A+B)(A+C)? | False | True |
| Subtraction / division | Yes | Not defined |

| Law | Form |
|---|---|
| **De Morgan** | **(A·B)′ = A′ + B′** and **(A + B)′ = A′·B′** |
| **Identity** | A + 0 = A · A·1 = A |
| **Null** | A + 1 = 1 · A·0 = 0 |
| **Idempotent** | A + A = A · A·A = A |
| **Complement** | **A + A′ = 1** · **A·A′ = 0** |
| **Absorption** | **A + A·B = A** · **A·(A + B) = A** |
| **Distributive** | A(B + C) = AB + AC · **A + BC = (A+B)(A+C)** |

**De Morgan’s laws in words: break the bar and change the sign** — an AND under a bar
becomes an OR of the complements, and vice versa. That is the first move in almost every
simplification.

**The second distributive law, A + BC = (A+B)(A+C), has no equivalent in ordinary algebra**
and is the one students most often forget.

**Duality:** swap **AND ↔ OR** and **0 ↔ 1**, and any valid identity remains valid — which
is why the laws above come in pairs.

**Canonical forms:** **SOP (sum of products)** is built from the **minterms** where the
output is **1**; **POS (product of sums)** from the **maxterms** where it is **0**.

**A K-map is the systematic way to simplify**: group adjacent 1s in blocks of **1, 2, 4, 8
or 16**, using **Gray-code ordering (00, 01, 11, 10)** so that neighbouring cells differ by
one variable — which is exactly what allows a variable to be eliminated.
Algebraic laws and the K-map reach the same minimal expression — the K-map is faster and less error-prone by hand.

### Common mistakes
- Writing `(A + B)' = A' + B'`. De Morgan **flips** the operator: it is `A'·B'`.
- Using `A + BC = (A+B)(A+C)` in ordinary algebra, where it is false. It holds only in Boolean algebra.
- Making K-map groups of 3 or 6. Group sizes must be powers of 2.
- Forgetting that K-map edges wrap around, so corner cells are neighbours.
- Writing K-map columns as 00, 01, 10, 11 (binary order) instead of Gray order 00, 01, 11, 10.
- Complementing variables when taking the dual.

### Common exam traps & quick MCQ facts
- `A + 1 = 1`, `A · 0 = 0`, `A + A = A`, `A · A' = 0`.
- `A + AB = A`; `A + A'B = A + B`.
- `(AB)' = A' + B'`; `(A + B)' = A'B'`.
- NAND and NOR are universal gates.
- XOR output is 1 when inputs differ; XNOR when equal (equivalence gate).
- Number of Boolean functions of n variables = `2^(2^n)` (n = 2 → 16).
- n-variable K-map has `2ⁿ` cells.
- K-map uses Gray code ordering.
- Half adder: Sum = A⊕B, Carry = A·B.
- Dual of `A + 0 = A` is `A · 1 = A`.
- Boolean algebra was given by George Boole; applied to circuits by Claude Shannon.

### How to answer the previous questions
The paper has asked De Morgan's laws and truth tables under Propositional Logic. Likely patterns and approach:
- **"State and prove De Morgan's law":** state both forms, prove with the 4-row truth table.
- **"Simplify the Boolean expression":** distribute, then apply idempotent, absorption, redundancy and complement laws (Worked simplifications 1–4).
- **"Simplify using a K-map":** Gray-order map, largest power-of-2 groups, drop changing variables.
- **"Implement AND/OR/NOT using only NAND (or NOR)":** use the universal-gate table.
- **"Write SOP/POS from a truth table":** 1-rows → minterms (SOP), 0-rows → maxterms (POS).
- **"What is the output of the gate…":** read the basic truth table.

*Source: own knowledge*

## Complex Numbers (0, 0)

**Why it may come:** the paper already contains `√(−4) × √(−4)`, which is a complex-number trap. A direct question on `i`, on the modulus, or on the powers of `i` is a small step further and fits the algebra section.

### What this topic is about (simple first)
- No real number squared gives a negative answer (`2² = 4`, `(−2)² = 4`). So `x² = −1` has **no real solution**.
- Mathematicians invented a new number `i` with `i² = −1`. Numbers built from it are called **complex numbers (জটিল সংখ্যা)**.
- Real-life analogy: real numbers live on a **line**; complex numbers live on a **plane** (a map with east–west and north–south). The extra direction is the "imaginary" axis.
- Why it matters: electrical engineering (AC current, impedance — engineers write `j` instead of `i`), signal processing (Fourier transform), control systems and quantum computing all use complex numbers.

### The imaginary unit
```
   i = sqrt(-1)       so       i^2 = -1
   sqrt(-a) = i sqrt(a)   for a > 0      (sqrt(-9) = 3i)
```
A **complex number** is `z = a + bi`, where `a` is the **real part** `Re(z)` and `b` the **imaginary part** `Im(z)` (b itself is a real number; the imaginary part of `3 + 4i` is **4**, not `4i`).
- If `b = 0` → purely **real** (every real number is a complex number).
- If `a = 0, b ≠ 0` → purely **imaginary** (e.g. `5i`).
- Two complex numbers are **equal** only if both real parts and imaginary parts are equal: `a + bi = c + di ⇔ a = c and b = d`.

### Powers of i — a cycle of 4
```
   i^1 = i     i^2 = -1     i^3 = -i     i^4 = 1
   Then it repeats.

   To find i^n : take n mod 4
      remainder 0 -> 1 ; 1 -> i ; 2 -> -1 ; 3 -> -i
      i^50 : 50 mod 4 = 2  ->  i^50 = -1
      i^2024 : 2024 mod 4 = 0 -> i^2024 = 1
      i^(-1) = 1/i = -i
```
**Worked example 1.** `i + i² + i³ + i⁴ = i − 1 − i + 1 = 0`. So the sum of **any four consecutive** powers of i is 0.
```
   i + i^2 + ... + i^102 :
   100 terms (25 full cycles) give 0, remaining i^101 + i^102 = i + (-1)
   Answer = -1 + i
```

### The square-root trap
The rule `√a · √b = √(ab)` holds **only when a and b are not both negative**.
```
   WRONG : sqrt(-4) x sqrt(-4) = sqrt(16) = 4
   RIGHT : sqrt(-4) = 2i ,  so  2i x 2i = 4 i^2 = -4
   Similarly sqrt(-2) x sqrt(-8) = (i sqrt2)(i sqrt8) = i^2 x 4 = -4
```
Always convert to `i` form **first**, then multiply. This is the single most-tested point about complex numbers.

### Arithmetic
```
   Addition    : (a+bi) + (c+di) = (a+c) + (b+d)i
   Subtraction : (a+bi) - (c+di) = (a-c) + (b-d)i
   Multiplication : (a+bi)(c+di) = (ac - bd) + (ad + bc)i
   Square      : (a+bi)^2 = (a^2 - b^2) + 2abi
```
**Worked example 2.** `(3 + 2i)(1 − 4i) = 3 − 12i + 2i − 8i² = 3 − 10i + 8 = 11 − 10i`.

**Example.** `(1 + i)² = 1 + 2i + i² = 2i`. Hence `(1 + i)⁴ = (2i)² = −4` and `(1 + i)⁸ = 16`.

### Conjugate and division
```
   Conjugate of z = a + bi  is  z* (or z-bar) = a - bi
   z + z* = 2a  (real)        z - z* = 2bi
   z . z* = a^2 + b^2   (always a real number, = |z|^2)
   conj(z1 z2) = conj(z1) . conj(z2)
```
To divide, multiply top and bottom by the conjugate of the denominator:
**Worked example 3.**
```
   (3 + 2i)/(1 + i) = (3 + 2i)(1 - i) / (1 + i)(1 - i)
                    = (3 - 3i + 2i - 2i^2) / (1 + 1)
                    = (3 - i + 2)/2
                    = (5 - i)/2 = 2.5 - 0.5i
```
**Example.** `1/i = −i` (multiply top and bottom by `−i`: `−i/(−i²) = −i/1`).

### Modulus and argument
```
   Modulus  |z| = r = sqrt(a^2 + b^2)       -- the distance from the origin
   Argument arg(z) = theta = arctan(b/a)    -- the angle from the positive x-axis
                     (adjust for the quadrant)

   Polar form      : z = r(cos t + i sin t)     (often written r cis t)
   Exponential form: z = r e^(it)               (Euler's formula e^(it) = cos t + i sin t)

   |z1 z2| = |z1| |z2|        |z1 / z2| = |z1| / |z2|
   arg(z1 z2) = arg z1 + arg z2
```
**Worked example 4.** `z = 3 + 4i` → `|z| = √(9 + 16) = 5`, `arg(z) = arctan(4/3) ≈ 53.13°`.

**Example.** `z = 1 + i` → `|z| = √2`, `arg = 45° = π/4` → `z = √2 (cos 45° + i sin 45°)`.

**Example.** `z = −1 + i√3` (second quadrant) → `r = 2`, reference angle `60°`, so `arg = 180° − 60° = 120°`.

Quadrant rule for the argument: Q1 → θ; Q2 → 180° − θ; Q3 → −(180° − θ) (or 180° + θ); Q4 → −θ, where θ = arctan|b/a|.

Famous identity: `e^(iπ) + 1 = 0` (Euler's identity).

### De Moivre's theorem
```
   [ r(cos t + i sin t) ]^n = r^n ( cos nt + i sin nt )
```
This makes high powers easy — raise the modulus, multiply the angle.

**Worked example 5.** `(1 + i)⁸`:
```
   1 + i = sqrt2 (cos 45 + i sin 45)
   (1 + i)^8 = (sqrt2)^8 (cos 360 + i sin 360) = 16 (1 + 0) = 16
```
Matches the algebraic result above.

### Roots of unity
The n-th roots of 1 are `cos(2πk/n) + i sin(2πk/n)`, k = 0, 1, …, n − 1.
- Cube roots of unity: `1, ω, ω²` where `ω = (−1 + i√3)/2`.
- `ω³ = 1` and `1 + ω + ω² = 0` (favourite MCQ).
- The sum of all n-th roots of unity is 0 (n ≥ 2).

### Complex roots of a quadratic
When `D = b² − 4ac < 0`, the two roots are complex conjugates.
```
   x^2 + 2x + 5 = 0
   x = [ -2 +- sqrt(4 - 20) ] / 2 = [ -2 +- 4i ] / 2 = -1 +- 2i
```
For a quadratic with **real** coefficients, complex roots always come in conjugate pairs.

**Reverse question.** Form the quadratic with one root `3 + 2i` (real coefficients):
```
   Other root = 3 - 2i
   Sum = 6, Product = 9 + 4 = 13
   x^2 - 6x + 13 = 0
```

### The Argand diagram
Plot `a` on the x-axis and `b` on the y-axis. Then:
- Adding complex numbers is vector addition.
- Multiplying by `i` **rotates** the point 90° anticlockwise (`i(3 + 4i) = −4 + 3i`).
- The conjugate is the **mirror image** in the real axis.
- `|z₁ − z₂|` is the distance between the two points.

| Form | Looks like | Best for |
|---|---|---|
| Rectangular (Cartesian) | `a + bi` | Adding, subtracting |
| Polar | `r(cos θ + i sin θ)` | Multiplying, powers, roots |
| Exponential | `r e^(iθ)` | Calculus, engineering |

| Term | Meaning |
|---|---|
| **z = a + bi** | **a** is the **real part**, **b** the **imaginary part**, **i = √−1** |
| **Conjugate z̄** | **a − bi** |
| **Modulus \|z\|** | **√(a² + b²)** |
| **Argument θ** | **tan⁻¹(b/a)** |
| **Polar form** | **r(cosθ + i sinθ) = re^(iθ)** |

**Powers of i cycle with period 4:** **i¹ = i, i² = −1, i³ = −i, i⁴ = 1** — so any power
reduces by taking the **exponent modulo 4**.

**Arithmetic:** add and subtract the real and imaginary parts separately; multiply as
ordinary binomials and replace **i² with −1**. **To divide, multiply numerator and
denominator by the conjugate of the denominator** — which works because
**z · z̄ = a² + b²**, a real number.

**Useful results:** **\|z₁z₂\| = \|z₁\|\|z₂\|** · **arg(z₁z₂) = arg z₁ + arg z₂**.

**De Moivre’s theorem:** **(cosθ + i sinθ)ⁿ = cos nθ + i sin nθ**, which is how powers and
**n-th roots** of complex numbers are found — the n roots being equally spaced around a
circle of radius **\|z\|^(1/n)**.

**Why complex numbers are needed:** they make **every** polynomial equation solvable — the
**fundamental theorem of algebra** — and for a real-coefficient equation, **complex roots
always occur in conjugate pairs**.
Every operation is ordinary algebra with the single extra rule `i² = −1`.

### Common mistakes
- Applying `√a·√b = √(ab)` to two negative numbers.
- Writing `i² = 1`. It is `−1`.
- Forgetting that `i⁴ = 1`, and computing high powers the long way.
- Leaving `i` in a denominator instead of multiplying by the conjugate.
- Saying the imaginary part of `3 + 4i` is `4i` — it is `4`.
- Taking `arctan(b/a)` without checking the quadrant.

### Common exam traps & quick MCQ facts
- `√(−4) × √(−4) = −4`, not 4.
- `i² = −1`, `i³ = −i`, `i⁴ = 1`; `i^n` depends on `n mod 4`.
- Sum of four consecutive powers of i = 0.
- `1/i = −i`.
- `(1 + i)² = 2i`; `(1 − i)² = −2i`.
- `|3 + 4i| = 5`; `|z|² = z·z̄`.
- Conjugate of `a + bi` is `a − bi`.
- `1 + ω + ω² = 0`, `ω³ = 1`.
- Complex roots of real quadratics come in conjugate pairs.
- Multiplying by i = rotation by 90°.
- `e^(iπ) = −1`.
- Every real number is a complex number (with b = 0).

### How to answer the previous questions
The paper's question so far is the `√(−4) × √(−4)` trap (in the Indices/Algebra topics). Likely patterns and approach:
- **"Find √(−a) × √(−b)":** convert each to `i√a` form first, then multiply; `i² = −1`.
- **"Find iⁿ / sum of powers of i":** reduce n mod 4; four consecutive powers sum to 0 (Worked example 1).
- **"Multiply / divide complex numbers":** FOIL with `i² = −1`; divide by multiplying with the conjugate (Worked examples 2, 3).
- **"Find modulus / argument / polar form":** `r = √(a² + b²)`, `θ = arctan(b/a)` with quadrant check (Worked example 4).
- **"High power like (1 + i)ⁿ":** De Moivre (Worked example 5).
- **"Roots of a quadratic with negative discriminant / form the equation":** `−1 ± 2i` style; sum & product of conjugate roots.

*Source: own knowledge*

## Data Sufficiency (0, 0)

**Why it may come:** data sufficiency is a fixed section in IBA, BIBM and ANZA bank papers, and several exams in this bank are set by exactly those bodies. It uses the same arithmetic already in the paper, but tests whether you can judge when a question is answerable.

### What this topic is about (simple first)
- In normal maths you are asked "find x". In **data sufficiency (DS)** you are asked "**do we have enough information** to find x?"
- You do **not** need the final number — only a yes/no judgement about the information.
- Real-life analogy: a detective deciding whether the clues are enough to name the thief. He does not need to arrest anyone yet; he only checks whether the clues point to exactly one person.
- It tests logic, careful reading and knowing when a quantity is **uniquely fixed** — exactly what a bank officer needs when checking whether a document is enough to approve a loan.

### The format
A question is given, followed by two statements labelled (1) and (2). You must decide **whether the statements are enough** — you are **not** asked for the number itself.

The standard five options (GMAT / IBA style):
```
   A : Statement (1) ALONE is sufficient, but (2) alone is not.
   B : Statement (2) ALONE is sufficient, but (1) alone is not.
   C : BOTH together are sufficient, but neither alone is.
   D : EACH statement alone is sufficient.
   E : Both together are still NOT sufficient.
```
Some Bangladeshi bank papers reorder these letters or use "I alone / II alone / either / both / neither" wording — always read the option list once (verify for the specific paper).

### Two kinds of DS questions
| Kind | Example | "Sufficient" means |
|---|---|---|
| **Value** question | "What is x?" | exactly **one** value is possible |
| **Yes/No** question | "Is x > 5?" | the answer is **always yes** or **always no** |

### The method
```
   1. Read the question and note exactly WHAT is asked.
   2. Simplify the question first if you can ("Is x/y > 1?" with y > 0 -> "Is x > y?").
   3. Test statement (1) ALONE. Forget (2) completely.
   4. Test statement (2) ALONE. Forget (1) completely.
   5. Only if both fail alone, test them TOGETHER.
   6. Stop as soon as you know the answer - never compute the value.
```
Step 3 and step 4 must be independent. Carrying information from (1) into (2) is the single biggest error in this section.

### Decision table (AD / BCE grid)
```
   (1) alone sufficient?
       YES -> answer is A or D -> test (2): YES -> D,  NO -> A
       NO  -> answer is B, C or E -> test (2): YES -> B
                                    NO  -> test together: YES -> C, NO -> E
```

### Worked example 1 — value question, two roots
**What is the value of x?**
```
   (1) x^2 = 16
   (2) x > 0
```
```
   (1) alone : x = 4 or x = -4   -> two answers -> NOT sufficient
   (2) alone : x could be anything positive -> NOT sufficient
   Together  : x = 4  -> sufficient
   Answer : C
```

### Worked example 2 — each alone works
**Is n an even integer?**
```
   (1) n is divisible by 4
   (2) n = 2k for some integer k
```
```
   (1) alone : divisible by 4 -> certainly even -> SUFFICIENT
   (2) alone : n = 2k -> even by definition     -> SUFFICIENT
   Answer : D
```

### Worked example 3 — geometry
**What is the area of the rectangle?**
```
   (1) The perimeter is 20 cm
   (2) The length is twice the breadth
```
```
   (1) alone : 4x6 = 24 or 5x5 = 25 - different areas -> NOT sufficient
   (2) alone : no actual size at all -> NOT sufficient
   Together  : 2(2b + b) = 20 -> b = 10/3, l = 20/3, area fixed
             -> SUFFICIENT
   Answer : C
```

### Worked example 4 — linear equations
**What is the value of x + y?**
```
   (1) 2x + 2y = 18
   (2) x - y = 3
```
```
   (1) alone : divide by 2 -> x + y = 9 -> SUFFICIENT (no need for x, y separately)
   (2) alone : infinitely many pairs -> NOT sufficient
   Answer : A
```
Trap: many students think they need two equations to find two unknowns. But the question asks only for `x + y`, which (1) gives directly.

### Worked example 5 — averages / ages
**How old is Rahim?**
```
   (1) The average age of Rahim and Karim is 30.
   (2) Karim is 6 years older than Rahim.
```
```
   (1) alone : R + K = 60, many splits -> NOT sufficient
   (2) alone : K = R + 6, no actual value -> NOT sufficient
   Together  : R + R + 6 = 60 -> R = 27 -> SUFFICIENT
   Answer : C
```

### Worked example 6 — both together still fail
**What is the profit made by the shopkeeper on a shirt?**
```
   (1) The shirt was sold for Tk 500.
   (2) The profit percentage is more than 20%.
```
```
   (1) alone : cost unknown -> NOT sufficient
   (2) alone : no amounts -> NOT sufficient
   Together  : cost < 500/1.2 = 416.67, so profit > Tk 83.33,
               but it is a RANGE, not a single value -> NOT sufficient
   Answer : E
```

### A "yes/no" question is sufficient if the answer is ALWAYS yes or ALWAYS no
```
   Is x > 5 ?
   (1) x > 10   ->  always YES  -> sufficient
   (2) x > 3    ->  sometimes yes, sometimes no -> NOT sufficient
   Answer : A

   Is x > 5 ?
   (1) x < 2    ->  always NO   -> sufficient too!
```
A statement that reliably gives "no" is just as sufficient as one that gives "yes".

### Testing with numbers (plug-in technique)
For yes/no questions with variables, try **two or three different numbers** that satisfy the statement — include 0, negatives, fractions and 1.
```
   Is x^2 > x ?
   (1) x > 0
     try x = 2  -> 4 > 2   YES
     try x = 1/2 -> 1/4 > 1/2  NO     -> NOT sufficient
   (2) x < 0
     any negative x: x^2 positive > negative x -> always YES -> sufficient
   Answer : B
```

### Traps to watch
- **Square roots** — `x² = 9` gives two values unless a sign is fixed.
- **Averages** — an average does not fix the individual values.
- **Ratios without a total** — `3 : 2` does not tell you the actual numbers.
- **Statements that repeat each other** — if (2) only restates (1), the answer cannot be C.
- **Extra knowledge** — never use a real-world fact that the question did not give.
- **Integer vs any number** — "x is an integer" may turn an insufficient statement into a sufficient one.
- **Unknown sign** — dividing an inequality by a variable of unknown sign is not allowed.
- **Percentages without a base** — "price rose 20%" gives no amount.

### DS vs normal problem solving
| Point | Normal problem | Data sufficiency |
|---|---|---|
| Goal | Find the value | Judge if the value can be found |
| Calculation | Complete | Stop as early as possible |
| Extra unknowns | Must be solved | Only matter if they block a unique answer |
| Typical time | Long | Short, if the method is fixed |

| Step | What to decide |
|---|---|
| 1 | Can the question be answered using **statement (1) ALONE**? |
| 2 | Can it be answered using **statement (2) ALONE**? |
| 3 | If neither alone works, do they work **TOGETHER**? |
| 4 | If not even together, the data is **insufficient** |

**The standard answer options:**
**(A)** (1) alone is sufficient, (2) alone is not ·
**(B)** (2) alone is sufficient, (1) alone is not ·
**(C)** **both together** are sufficient, but **neither alone** ·
**(D)** **each alone** is sufficient ·
**(E)** even together they are **not** sufficient.

**The golden rule: you must decide whether the question CAN be answered — not actually
answer it.** Doing the full calculation wastes the time the format is designed to save.

**Test each statement in complete isolation first.** The commonest error is letting
information from statement (1) influence your judgement of statement (2) — cover it up
mentally before assessing the other.

**A statement is sufficient only if it gives a UNIQUE answer.** If it narrows the
possibilities to two values, it is **not** sufficient. Conversely, for a yes/no question, a
**definite “no” is just as sufficient as a definite “yes”** — a point candidates
frequently miss.
Judge sufficiency, never compute the answer — that is what saves the time this section is designed to test.

### Common mistakes
- Solving for the actual value instead of judging sufficiency.
- Letting statement (1) influence the test of statement (2).
- Forgetting the negative root, so a statement looks sufficient when it is not.
- Choosing C out of caution when each statement alone already works (the answer is D).
- Thinking a "no" answer means "not sufficient".
- Assuming variables are positive integers when the question does not say so.

### Common exam traps & quick MCQ facts
- DS asks "is it enough?", not "what is it?".
- Value question: sufficient = exactly one value.
- Yes/No question: sufficient = always yes OR always no.
- Test each statement alone first; combine only if both fail.
- If (1) alone works → answer is A or D, never B, C or E.
- `x² = k` (k > 0) alone is never sufficient for x.
- Two equations that are multiples of each other = only one equation.
- An average alone never fixes individual values.
- A ratio alone never fixes actual quantities.
- "x + y = …" can be sufficient for a question asking `x + y`, even without x and y.

### How to answer the previous questions
No question from this topic has appeared yet. Likely patterns and approach:
- **"What is the value of …?" with two statements:** test (1), then (2), then both; one unique value = sufficient (Worked examples 1, 3, 4, 5).
- **"Is … ?" (yes/no):** plug in several numbers; always-yes or always-no = sufficient (yes/no and plug-in examples).
- **Age / average / profit stories:** convert each statement into an equation and count unknowns vs independent equations (Worked examples 5, 6).
- **Both statements identical in content:** answer is D (each alone works) or E (neither works), never C.

*Source: own knowledge*

## Differential Equations & Applications of Derivatives (0, 0)

**Why it may come:** the paper already contains definite integration and integration by parts, and asks whether `x + cos x` is increasing. Maxima–minima and a first-order differential equation are the standard next questions in the same calculus section of engineering-post papers.

### What this topic is about (simple first)
- The **derivative** `dy/dx` tells how fast `y` changes when `x` changes a little — the **slope** of the curve at a point.
- **Applications of derivatives** use that slope to find where a function rises, falls, peaks or bottoms out (maxima–minima), and to relate rates (how fast a balloon's volume grows when its radius grows).
- A **differential equation (DE)** is an equation that contains a derivative. Solving it means finding the **function** itself.
- Real-life analogy: a speedometer shows the derivative (speed). If you only know the speed at every moment, working back to "where is the car?" is solving a differential equation.
- Applications: population growth, radioactive decay, cooling of a CPU, charging of a capacitor, interest compounded continuously, motion of a spring.

### Applications of the derivative
```
   f'(x) = slope of the tangent = rate of change
   f'(x) > 0 -> increasing        f'(x) < 0 -> decreasing
   f'(x) = 0 -> stationary (critical) point
   f''(x) > 0 -> minimum (curve holds water, concave up)
   f''(x) < 0 -> maximum (curve spills water, concave down)
   f''(x) = 0 and sign changes -> point of inflection

   Tangent at (x1, y1) :  y - y1 = m (x - x1),    m = f'(x1)
   Normal  at (x1, y1) :  y - y1 = (-1/m)(x - x1)
```
Symbols: `f'(x)` = first derivative; `f''(x)` = second derivative; `m` = slope.

### Worked example 1 — increasing or decreasing (the paper's own style)
Is `f(x) = x + cos x` increasing?
```
   f'(x) = 1 - sin x
   Since -1 <= sin x <= 1,   1 - sin x >= 0 for every x
   f'(x) = 0 only at isolated points (x = pi/2 + 2k pi)
   -> f is increasing (non-decreasing) on all real numbers
```
**Example.** `f(x) = x³ − 3x`: `f'(x) = 3x² − 3 = 3(x − 1)(x + 1)`. Increasing for `x < −1` and `x > 1`; decreasing for `−1 < x < 1`.

### Worked example 2 — local maximum and minimum
Find the extreme values of `f(x) = x³ − 6x² + 9x + 1`.
```
   f'(x)  = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0  ->  x = 1, 3
   f''(x) = 6x - 12
   x = 1 : f'' = -6 < 0 -> MAXIMUM,  f(1) = 1 - 6 + 9 + 1 = 5
   x = 3 : f'' =  6 > 0 -> MINIMUM,  f(3) = 27 - 54 + 27 + 1 = 1
```

### Worked example 3 — optimisation (word problem)
A rectangular field is fenced on three sides with 100 m of fence (one side is a wall). Find the largest possible area.
```
   Let the two equal sides be x and the third be y.
   2x + y = 100   ->   y = 100 - 2x
   Area A = x y = x(100 - 2x) = 100x - 2x^2

   A' = 100 - 4x = 0   ->   x = 25
   A'' = -4 < 0        ->   maximum

   y = 50 , Area = 25 x 50 = 1250 square metres
```
The pattern: write the quantity to be maximised as a function of **one** variable, differentiate, set to zero.

Standard results worth remembering:
- Of all rectangles with a fixed perimeter, the **square** has the largest area.
- Two numbers with a fixed sum `S` have the largest product when each is `S/2`.

### Worked example 4 — rate of change (related rates)
A balloon's radius grows at 2 cm/s. How fast does the volume grow when `r = 10` cm?
```
   V = (4/3) pi r^3
   dV/dt = 4 pi r^2 . dr/dt = 4 pi (100)(2) = 800 pi cm^3/s
```
**Example.** A particle moves with `s = t³ − 6t²` (metres). Velocity `v = ds/dt = 3t² − 12t`; acceleration `a = 6t − 12`. At `t = 2` the acceleration is 0; velocity is 0 at `t = 0` and `t = 4`.

### Worked example 5 — tangent line
Tangent to `y = x²` at `(2, 4)`:
```
   dy/dx = 2x = 4 at x = 2
   y - 4 = 4(x - 2)  ->  y = 4x - 4
   Normal: y - 4 = -(1/4)(x - 2)
```

### What a differential equation is
An equation containing a derivative.
```
   Order  = the highest derivative present
   Degree = the power of that highest derivative (after clearing
            radicals and fractions); not defined if the derivative
            sits inside sin, log, e^ etc.

   dy/dx + 3y = 6                 order 1, degree 1
   (d2y/dx2)^3 + y = 0            order 2, degree 3
   d2y/dx2 = sqrt(1 + (dy/dx)^2)  square both sides -> order 2, degree 2
```
- **Ordinary DE (ODE)** — one independent variable. **Partial DE (PDE)** — several, uses `∂`.
- **Linear DE** — `y` and its derivatives appear only to the first power and are not multiplied together.
- **General solution** — contains arbitrary constants (as many as the order). **Particular solution** — constants fixed by initial conditions.

**Forming a DE:** eliminate the constants by differentiating. Example: `y = Ax` → `dy/dx = A` → `y = x dy/dx`. The number of constants = order of the DE.

### Variables separable
The simplest type: get all the `y` terms on one side and all the `x` terms on the other, then integrate.
```
   dy/dx = f(x) g(y)   ->   dy/g(y) = f(x) dx
```
**Worked example 6.** `dy/dx = 2xy`.
```
   dy/y = 2x dx
   ln|y| = x^2 + C
   y = A e^(x^2)          (A = e^C)
```
**With an initial condition.** If `y(0) = 3`, then `A = 3` → `y = 3e^(x²)`.

### Linear first-order equations
```
   dy/dx + P(x) y = Q(x)

   Integrating factor  IF = e^( integral of P dx )
   Solution : y . IF = integral of ( Q . IF ) dx + C
```
**Worked example 7.** `dy/dx + 2y = 6`.
```
   P = 2  ->  IF = e^(2x)
   y e^(2x) = integral of 6 e^(2x) dx = 3 e^(2x) + C
   y = 3 + C e^(-2x)
```
As `x` grows, `y` settles at 3 — the steady state.

**Worked example 8.** `dy/dx + y/x = x²` (x > 0).
```
   P = 1/x  ->  IF = e^(ln x) = x
   x y = integral of x^3 dx = x^4/4 + C
   y = x^3/4 + C/x
```

### Growth and decay
```
   dN/dt = k N        ->       N = N0 e^(kt)

   k > 0 : growth (population, compound interest, bacteria)
   k < 0 : decay  (radioactive decay, cooling, depreciation)

   Half-life : t = ln 2 / |k|        Doubling time : t = ln 2 / k
   Newton's law of cooling : dT/dt = -k (T - Ts)  ->  T = Ts + (T0 - Ts) e^(-kt)
```
This one equation covers population growth, radioactive decay, Newton's law of cooling and continuously compounded interest — which is why it appears so often.

**Example.** A bacteria culture doubles every 3 hours. Starting with 500, after 12 hours: `500 × 2^(12/3) = 500 × 16 = 8000`.

### Homogeneous second-order equations
```
   a y'' + b y' + c y = 0
   Auxiliary equation : a m^2 + b m + c = 0

   Real distinct roots m1, m2 : y = A e^(m1 x) + B e^(m2 x)
   Equal roots m              : y = (A + Bx) e^(mx)
   Complex roots p +- qi      : y = e^(px)( A cos qx + B sin qx )
```
**Example.** `y'' − 5y' + 6y = 0` → `m² − 5m + 6 = 0` → `m = 2, 3` → `y = Ae^(2x) + Be^(3x)`.
**Example.** `y'' + 4y = 0` → `m = ±2i` → `y = A cos 2x + B sin 2x` (simple harmonic motion).

### Method chooser
| DE looks like | Method |
|---|---|
| `dy/dx = f(x)g(y)` | Separate variables, integrate |
| `dy/dx + P(x)y = Q(x)` | Integrating factor `e^(∫P dx)` |
| `dy/dx = kN` | Exponential growth/decay formula |
| `ay'' + by' + cy = 0` | Auxiliary equation |

| Type | Form | Method |
|---|---|---|
| **Separable** | **dy/dx = f(x)g(y)** | separate to **dy/g(y) = f(x)dx** and **integrate both sides** |
| **Linear first order** | **dy/dx + Py = Q** | multiply by the **integrating factor I = e^∫P dx**, then **y·I = ∫Q·I dx** |
| **Homogeneous** | dy/dx = f(y/x) | substitute **y = vx** |
| **Exact** | M dx + N dy = 0 with **∂M/∂y = ∂N/∂x** | find F with dF = M dx + N dy |

**Always test for separability first** — it is by far the quickest route, and many exam
equations are separable even when they do not look it at a glance.

**Order and degree** are definition questions: the **order** is the **highest derivative**
present; the **degree** is the **power of that highest derivative**, once the equation is
free of radicals and fractions in the derivatives.

**General vs particular solution:** the **general** solution contains the arbitrary
constants (**as many as the order**); a **particular** solution fixes them from the
**initial conditions**.

**Applications of integration** that accompany this topic:
- **Area under a curve** = **∫ₐᵇ f(x)dx**; between two curves, **∫(upper − lower)dx**
- **Volume of revolution about the x-axis** = **π∫ₐᵇ y² dx**
- **Growth and decay: dN/dt = kN** gives **N = N₀e^(kt)** — with **k > 0** growth and
  **k < 0** decay, which models population, radioactivity and compound interest.
Separable first, integrating factor second — those two methods cover almost every first-order equation in these papers.

### Common mistakes
- Forgetting the constant of integration, so the general solution is lost.
- Confusing order with degree.
- Computing the integrating factor as `e^(∫Q dx)` instead of `e^(∫P dx)`.
- In maxima–minima problems, leaving two variables in the function instead of substituting the constraint first.
- Concluding "maximum" from `f'(x) = 0` alone without checking `f''` or the sign change.
- Forgetting to divide by the coefficient of `dy/dx` before reading off `P(x)`.

### Common exam traps & quick MCQ facts
- `f' > 0` → increasing; `f' < 0` → decreasing.
- `f'' < 0` at a critical point → maximum; `f'' > 0` → minimum.
- `x + cos x` is increasing because `1 − sin x ≥ 0`.
- Fixed perimeter → square gives maximum area.
- Order = highest derivative; degree = its power.
- An n-th order DE has n arbitrary constants in its general solution.
- IF of `y' + Py = Q` is `e^(∫P dx)`.
- Solution of `dy/dx = ky` is `y = Ce^(kx)`.
- Half-life = `ln 2 / k` ≈ `0.693 / k`.
- `y'' + y = 0` → `y = A cos x + B sin x`.
- Velocity = ds/dt, acceleration = dv/dt = d²s/dt².

### How to answer the previous questions
The paper has asked "is `x + cos x` increasing?" (Calculus topic). Likely patterns and approach:
- **"Is f increasing/decreasing?":** find `f'(x)` and check its sign everywhere (Worked example 1).
- **"Find maximum/minimum value":** `f' = 0`, then `f''` test, then substitute back (Worked example 2).
- **"Largest area / least cost" word problems:** constraint → one variable → differentiate (Worked example 3).
- **"Rate at which volume/area changes":** chain rule `dV/dt = dV/dr · dr/dt` (Worked example 4).
- **"Find order and degree":** highest derivative and its power after clearing radicals.
- **"Solve the differential equation":** separable (Worked example 6) or integrating factor (Worked examples 7, 8); second order → auxiliary equation.
- **"Growth/decay/half-life":** `N = N₀e^(kt)`, `t½ = ln 2/k`.

*Source: own knowledge*
