<!-- TOC START -->
**Table of Contents** — 10 subtopics · 303 questions

| # | Subtopic | Questions |
|---|---|---|
| 1 | [Basic Programs & Control Statements](#basic-programs--control-statements-135) | 135 |
| 2 | [Output Tracing & Control Flow](#output-tracing--control-flow-57) | 57 |
| 3 | [Recursion & Functions](#recursion--functions-39) | 39 |
| 4 | [Operators, Data Types & Language Concepts](#operators-data-types--language-concepts-26) | 26 |
| 5 | [Flowcharts & Algorithms](#flowcharts--algorithms-16) | 16 |
| 6 | [String Manipulation & Algorithms](#string-manipulation--algorithms-16) | 16 |
| 7 | [Formula-Based Series (Practice)](#formula-based-series-practice-5) | 5 |
| 8 | [File Handling](#file-handling-4) | 4 |
| 9 | [Pointers](#pointers-4) | 4 |
| 10 | [Command Line Arguments & Basic Programs](#command-line-arguments--basic-programs-1) | 1 |

<!-- TOC END -->

---

## Basic Programs & Control Statements (135)

1. **Write a C program to check the number in EVEN or ODD.** *[BCC CA Monitoring System Project 2021 compact it 830 (ET: N/A)], [BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

   Answer:

   The logic
   - A number is **even** if dividing it by 2 leaves remainder 0, and **odd** otherwise. In C the remainder operator is `%`.

   ```c
      #include <stdio.h>

      int main(void) {
          int n;
          printf("Enter a number: ");
          scanf("%d", &n);

          if (n % 2 == 0)
              printf("%d is EVEN\n", n);
          else
              printf("%d is ODD\n", n);

          return 0;
      }
   ```

   Sample runs
   ```
      Enter a number: 8
      8 is EVEN

      Enter a number: 15
      15 is ODD

      Enter a number: 0
      0 is EVEN        (0 % 2 == 0, and 0 is indeed even)
   ```

   How `%` behaves

   | n | n % 2 | Result |
   |---|---|---|
   | 8 | 0 | EVEN |
   | 15 | 1 | ODD |
   | 0 | 0 | EVEN |
   | −7 | **−1** in C | the `== 0` test still works correctly |

   The bitwise alternative
   ```c
      if (n & 1)
          printf("ODD\n");
      else
          printf("EVEN\n");
   ```
   ```
      Every odd number has its LAST BIT set to 1 :

          8 = 1000  ->  last bit 0  ->  even
         15 = 1111  ->  last bit 1  ->  odd

      `n & 1` keeps only that last bit, so it is 1 for odd
      and 0 for even.
   ```
   - This is faster than `%` (a single AND instruction instead of a division) and it is **safer for negative numbers**: `-7 % 2` gives `-1` in C, so a careless test like `if (n % 2 == 1)` would wrongly call −7 even. `if (n & 1)` has no such problem.

   Points to note
   - Write `if (n % 2 == 0)`, **not** `if (n % 2 == 1)`. The first works for negatives; the second does not.
   - Time complexity **O(1)** — one division, no loop.

2. **Write a C/Java program to determine if a given year is a leap year nor not.** *[DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1440 (ET: BUET)]*

   Answer:

   The leap year rule, in order
   ```
      1. Divisible by 4       ->  leap year,  EXCEPT
      2. Divisible by 100     ->  NOT a leap year,  EXCEPT
      3. Divisible by 400     ->  leap year after all
   ```
   Written as one condition:
   ```
      (year % 4 == 0  AND  year % 100 != 0)   OR   (year % 400 == 0)
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int year;
          printf("Enter a year: ");
          scanf("%d", &year);

          if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))
              printf("%d is a Leap Year\n", year);
          else
              printf("%d is NOT a Leap Year\n", year);

          return 0;
      }
   ```

   Tracing the four important cases

   | Year | ÷4? | ÷100? | ÷400? | Verdict | Why |
   |---|---|---|---|---|---|
   | **2024** | Yes | No | — | **Leap** | Divisible by 4, not a century year |
   | **2023** | No | — | — | Not leap | Fails the first test |
   | **1900** | Yes | **Yes** | No | **Not leap** | A century year **not** divisible by 400 |
   | **2000** | Yes | Yes | **Yes** | **Leap** | A century year **that is** divisible by 400 |

   Why the rule is so odd
   ```
      A real year is 365.2422 days, not 365.25.

      Adding one day every 4 years over-corrects slightly.
      Skipping the century years removes too much.
      Adding back every 400th year gets it almost exact.

      Result: the calendar drifts by only about 1 day in 3,300 years.
   ```

   The same logic as a function
   ```c
      int isLeap(int year) {
          if (year % 400 == 0) return 1;
          if (year % 100 == 0) return 0;
          return (year % 4 == 0);
      }
   ```
   - This version reads top-down in the same order as the rule, which many find clearer than the single compound condition.

   Points to note
   - **1900 and 2100 are not leap years; 2000 and 2400 are.** Examiners choose these exact years to test whether you remembered the 100/400 part.
   - Time complexity **O(1)**.

3. **Write a structured program (in C or Python) that takes an integer input n and prints the sum of all even numbers from 1 to n.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1423 (ET: E-Zone)]*

   Answer:

   The logic
   - Start at 2 (the first even number) and step forward by **2** each time, adding each value to a running total. Stepping by 2 means no `if` test is needed at all.

   ```c
      #include <stdio.h>

      int sumOfEven(int n) {
          int i, sum = 0;
          for (i = 2; i <= n; i += 2)      /* only even values of i */
              sum += i;
          return sum;
      }

      int main(void) {
          int n;
          printf("Enter n: ");
          scanf("%d", &n);
          printf("Sum of even numbers from 1 to %d = %d\n", n, sumOfEven(n));
          return 0;
      }
   ```

   Dry run for `n = 10`

   | Step | i | sum before | sum after |
   |---|---|---|---|
   | 1 | 2 | 0 | **2** |
   | 2 | 4 | 2 | **6** |
   | 3 | 6 | 6 | **12** |
   | 4 | 8 | 12 | **20** |
   | 5 | 10 | 20 | **30** |
   | — | 12 | loop ends (12 > 10) | **30** |

   ```
      Enter n: 10
      Sum of even numbers from 1 to 10 = 30
   ```

   The alternative with an `if` test
   ```c
      for (i = 1; i <= n; i++)
          if (i % 2 == 0)
              sum += i;
   ```
   - This works, but it examines **every** number and throws half of them away. The `i += 2` version does half the work.

   The O(1) closed form
   ```
      Even numbers up to n :  2 + 4 + 6 + ... + 2k   where k = n / 2

      = 2 x (1 + 2 + 3 + ... + k)
      = 2 x k(k+1)/2
      = k(k+1)

      For n = 10 :  k = 5 ,  sum = 5 x 6 = 30   ✓
   ```
   ```c
      int k = n / 2;
      sum = k * (k + 1);        /* O(1) - no loop at all */
   ```

   Points to note
   - Three solutions with three complexities: `if` test **O(n)**, step-by-2 **O(n)** but half the iterations, closed formula **O(1)**. Mentioning the formula shows you understand the mathematics, not just the loop.
   - The equivalent for **odd** numbers up to n is `k²` where `k = (n + 1) / 2`.

4. **(a) Difference between a while loop and do-while loop.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1446 (ET: N/A)]*

Answer:

   | Point | while loop | do-while loop |
   |---|---|---|
   | Control type | Entry controlled | Exit controlled |
   | Condition check | Checked first, then the body runs | Body runs first, then the condition is checked |
   | Minimum iterations | Zero, if the condition is false at the start | At least one, always |
   | Syntax | `while (condition) { ... }` | `do { ... } while (condition);` |
   | Semicolon | Not needed after the condition | Required after the closing `while (condition)` |
   | Used when | The number of repetitions may be zero | The body must run at least once, e.g. a menu |

   Example showing the difference — `int i = 15;`
   ```c
   while (i < 10) { printf("Output"); i++; }     // prints nothing
   do    { printf("Output"); i++; } while (i < 10);  // prints "Output" once
   ```
   - The `while` loop tests `15 < 10` first, finds it false and never enters the body. The `do-while` executes the body once before testing.

5. **Write down a program is any high level language to read an integer and display a pattern like below. For example, if the given integer number is 1234, then the following pattern will be printed.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1354 (ET: N/A)]*
```
1 2 3 4
2 3 4
3 4
4
```

   Answer: Reading the number **as a string** makes this easy — row `i` simply prints the digits from position `i` to the end, so each row drops one digit from the left.

   Reading the pattern
   ```
      input 1234

      row 0 :  1 2 3 4      start at digit 0
      row 1 :    2 3 4      start at digit 1
      row 2 :      3 4      start at digit 2
      row 3 :        4      start at digit 3

      RULE : row i prints digits from index i to len-1
   ```

   ```c
      #include <stdio.h>
      #include <string.h>

      int main(void) {
          char num[20];
          int i, j, len;

          printf("Enter an integer: ");
          scanf("%s", num);              /* read it as a STRING */
          len = strlen(num);

          for (i = 0; i < len; i++) {          /* row i starts at digit i */
              for (j = i; j < len; j++)
                  printf("%c ", num[j]);
              printf("\n");
          }
          return 0;
      }
   ```

   Tracing the loops for `1234`

   | i | j runs from … to | Characters printed |
   |---|---|---|
   | 0 | 0 → 3 | `1 2 3 4` |
   | 1 | 1 → 3 | `2 3 4` |
   | 2 | 2 → 3 | `3 4` |
   | 3 | 3 → 3 | `4` |

   ```
      Enter an integer: 1234
      1 2 3 4
      2 3 4
      3 4
      4
   ```

   **Why read it as a string**
   ```
      As a NUMBER, getting digit i out means dividing and
      taking remainders - fiddly, and the digits come out
      backwards.

      As a STRING, num[i] IS digit i. The whole problem
      reduces to "print from index i onwards".
   ```

   If the digits must line up under each other instead
   ```c
      for (i = 0; i < len; i++) {
          for (j = 0; j < i; j++) printf("  ");   /* leading spaces */
          for (j = i; j < len; j++) printf("%c ", num[j]);
          printf("\n");
      }
   ```
   ```
      1 2 3 4
        2 3 4
          3 4
            4
   ```

   Points to note
   - Complexity: the characters printed total `n + (n−1) + … + 1 = n(n+1)/2`, so **O(n²)** in the number of digits.
   - `%c` prints a **character**. Using `%d` on `num[j]` would print the ASCII code (49 for '1'), not the digit.

6. **a) Suppose you are working with an array of size 10. It contains all the numbers from 1 to 10 exactly once in a random order. But accidentally, one of the numbers in the array got replaced by a zero (0). Write a C/C++ programme using functions, to restore the lost number.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1343 (ET: N/A)]*

Answer: The sum of 1 to 10 is fixed at 55. Whatever is missing equals 55 minus the current sum of the array.

   ```c
   #include <stdio.h>

   int findMissing(int a[], int n) {
       int i, expected, actual = 0;
       expected = n * (n + 1) / 2;       // sum of 1..n
       for (i = 0; i < n; i++)
           actual += a[i];               // the 0 contributes nothing
       return expected - actual;
   }

   void restore(int a[], int n) {
       int missing = findMissing(a, n);
       int i;
       for (i = 0; i < n; i++)
           if (a[i] == 0) { a[i] = missing; break; }
   }

   int main(void) {
       int a[10] = {3, 7, 1, 0, 5, 9, 2, 10, 6, 4};
       int i;
       restore(a, 10);
       printf("Restored array: ");
       for (i = 0; i < 10; i++) printf("%d ", a[i]);
       return 0;
   }
   ```

   - Here `expected = 55` and `actual = 47`, so the lost number is `55 − 47 = 8`.
   - Time complexity `O(n)`, space `O(1)` — a single pass with no extra array.
   - The XOR method also works and avoids any risk of integer overflow on large `n`.

7. **Find biggest elements in an array of 10 components.** *[BCC Assistant Programmer 18.10.2025 compact it 1442 (ET: BCC)]*

   Answer:

   The algorithm
   ```
      1. Assume the FIRST element is the largest.
      2. Walk through the rest of the array.
      3. Whenever an element beats the current maximum, replace it.
      4. After one full pass, max holds the largest value.
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int a[10], i, max;

          printf("Enter 10 elements: ");
          for (i = 0; i < 10; i++)
              scanf("%d", &a[i]);

          max = a[0];                      /* assume the first is largest */
          for (i = 1; i < 10; i++)
              if (a[i] > max)
                  max = a[i];

          printf("Largest element = %d\n", max);
          return 0;
      }
   ```

   Dry run on `{5, 2, 7, 6, 1, 9, 3, 8, 4, 0}`

   | i | a[i] | a[i] > max? | max after |
   |---|---|---|---|
   | init | — | — | **5** |
   | 1 | 2 | No | 5 |
   | 2 | 7 | **Yes** | **7** |
   | 3 | 6 | No | 7 |
   | 4 | 1 | No | 7 |
   | 5 | 9 | **Yes** | **9** |
   | 6 | 3 | No | 9 |
   | 7 | 8 | No | 9 |
   | 8 | 4 | No | 9 |
   | 9 | 0 | No | **9** |

   ```
      Largest element = 9
   ```

   **Why `max = a[0]` and not `max = 0`**
   ```
      Array : {-3, -8, -1, -20}      all negative

      Starting with max = 0 :
         no element is greater than 0, so max stays 0
         -> answer 0, which is NOT EVEN IN THE ARRAY.   WRONG

      Starting with max = a[0] = -3 :
         -1 beats -3, so max = -1
         -> answer -1.   CORRECT
   ```
   This is the single most common mistake in this program.

   Complexity
   ```
      Comparisons : n - 1 = 9
      Time        : O(n)   - each element examined once
      Space       : O(1)   - only max and i
   ```
   - **O(n) is optimal.** You cannot find the largest element without looking at every one of them at least once.

   Points to note
   - For the **second largest**, keep two variables and update carefully: if an element beats `max`, the old `max` becomes `second`; otherwise, if it beats `second` and differs from `max`, it becomes `second`.
   - Sorting the array first would also work, but that costs **O(n log n)** to answer a question that needs only **O(n)**.

8. **Write a C program that accepts 10 elements in an array and finds the maximum elements from the array.** *[BBA Assistant Programmer 12.07.2025 compact it 1433 (ET: BUET)]*

   Answer:

   The same scan, written as a reusable function so `main` stays short.

   ```c
      #include <stdio.h>

      int findMax(int a[], int n) {
          int i, max = a[0];               /* assume the first is largest */
          for (i = 1; i < n; i++)
              if (a[i] > max)
                  max = a[i];
          return max;
      }

      int main(void) {
          int a[10], i;

          printf("Enter 10 elements: ");
          for (i = 0; i < 10; i++)
              scanf("%d", &a[i]);

          printf("Maximum element = %d\n", findMax(a, 10));
          return 0;
      }
   ```

   Sample run
   ```
      Enter 10 elements: 23 7 91 45 12 68 3 55 80 19
      Maximum element = 91
   ```

   Dry run on the first few elements

   | i | a[i] | a[i] > max? | max after |
   |---|---|---|---|
   | init | — | — | **23** |
   | 1 | 7 | No | 23 |
   | 2 | 91 | **Yes** | **91** |
   | 3 | 45 | No | 91 |
   | … | … | none beat 91 | **91** |

   **Why the function takes `n` as a separate parameter**
   ```
      int findMax(int a[], int n)
                      ^
            In C an array parameter DECAYS into a pointer.
            Inside the function, sizeof(a) is the size of a
            POINTER (8 bytes), not the size of the array.

      So the function CANNOT work out the length by itself -
      the caller must pass it. Forgetting this is one of the
      classic C bugs.
   ```

   Complexity
   ```
      Time  : O(n)   - one pass, n - 1 comparisons
      Space : O(1)   - only max and i
   ```

   Points to note
   - Initialise `max` to **`a[0]`, never to 0**. With an all-negative array, starting at 0 returns 0 — a value not even present in the array.
   - The function assumes `n ≥ 1`. A defensive version would check that first, since `a[0]` on an empty array is undefined behaviour.

9. **Write a function to find minimum number from an array, return minimum value as argument.** *[Bangladesh Satellite Company Limited Assistant Engineer (CSE) 23.08.2025 compact it 1430 (ET: BUET)]*

   Answer: The question says *"return minimum value as argument"* — so the result is written back through a **pointer parameter** instead of being returned by `return`.

   ```c
      #include <stdio.h>

      void findMin(int a[], int n, int *min) {
          int i;
          *min = a[0];                     /* assume the first is smallest */
          for (i = 1; i < n; i++)
              if (a[i] < *min)
                  *min = a[i];             /* written back through the pointer */
      }

      int main(void) {
          int a[] = {45, 12, 78, 3, 56};
          int result;

          findMin(a, 5, &result);           /* pass the ADDRESS of result */
          printf("Minimum element = %d\n", result);
          return 0;
      }
   ```

   ```
      Minimum element = 3
   ```

   **How the pointer parameter works**
   ```
      main                            findMin
      +------------------+            +--------------------+
      | result  [ ? ]    |<-----------| int *min           |
      |   at address 1000|   &result  |   holds 1000       |
      +------------------+            +--------------------+

      `*min = a[0]`  writes INTO main's `result` variable,
      because min points at it.

      Without the pointer, the function would only change its
      own local copy and main would never see the answer.
   ```

   Dry run on `{45, 12, 78, 3, 56}`

   | i | a[i] | a[i] < *min? | *min after |
   |---|---|---|---|
   | init | — | — | **45** |
   | 1 | 12 | **Yes** | **12** |
   | 2 | 78 | No | 12 |
   | 3 | 3 | **Yes** | **3** |
   | 4 | 56 | No | **3** |

   The simpler version, returning the value normally
   ```c
      int findMin(int a[], int n) {
          int i, min = a[0];
          for (i = 1; i < n; i++)
              if (a[i] < min) min = a[i];
          return min;
      }
      /* called as:  result = findMin(a, 5);  */
   ```
   - Use the **pointer form** when a function must return **more than one** value — for example, finding the minimum **and** its index at the same time.

   Complexity
   ```
      Time  : O(n)   -  n - 1 comparisons
      Space : O(1)
   ```

   Points to note
   - Initialise with `a[0]`, not with 0 or a large constant. Starting at 0 breaks on an all-positive array; starting at `a[0]` is always correct.
   - C passes **everything by value**. The only way a function can change a caller's variable is to be given its **address** — that is exactly what `&result` and `int *min` do here.

10. **Write a C/Java program to check Armstrong number or not.** *[BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)], [BREB Assistant Programmer (AP) 21.02.2025 compact it 1334 (ET: N/A)]*

   Answer: A number is an **Armstrong number** (also called a narcissistic number) when the sum of its digits, **each raised to the power of the number of digits**, equals the number itself.
   ```
      153  has 3 digits  ->  1^3 + 5^3 + 3^3  =  1 + 125 + 27  =  153   ✓
      9474 has 4 digits  ->  9^4 + 4^4 + 7^4 + 4^4  =  9474            ✓
      123  has 3 digits  ->  1 + 8 + 27 = 36  !=  123                  ✗
   ```

   ```c
      #include <stdio.h>
      #include <math.h>

      int main(void) {
          int n, temp, digit, digits = 0, sum = 0;

          printf("Enter a number: ");
          scanf("%d", &n);

          /* PASS 1 : count how many digits */
          temp = n;
          while (temp != 0) { digits++; temp /= 10; }

          /* PASS 2 : add each digit raised to that power */
          temp = n;
          while (temp != 0) {
              digit = temp % 10;
              sum += (int)pow(digit, digits);
              temp /= 10;
          }

          if (sum == n) printf("%d IS an Armstrong number\n", n);
          else          printf("%d is NOT an Armstrong number\n", n);

          return 0;
      }
   ```

   Dry run for `n = 153`
   ```
      PASS 1 - count digits
         153 -> 15 -> 1 -> 0      digits = 3

      PASS 2 - sum of digit^3
   ```

   | temp | digit | digit³ | sum |
   |---|---|---|---|
   | 153 | 3 | 27 | 27 |
   | 15 | 5 | 125 | 152 |
   | 1 | 1 | 1 | **153** |

   ```
      sum (153) == n (153)  ->  Armstrong number
   ```

   **Why two passes are needed**
   ```
      The exponent is the DIGIT COUNT, and you cannot know
      the digit count until you have been through the number
      once. So pass 1 counts, pass 2 computes.

      Note that `n` itself must be saved - both passes destroy
      the copy they work on by dividing it down to 0.
   ```

   The Armstrong numbers worth knowing
   ```
      1 digit  :  1 2 3 4 5 6 7 8 9     (trivially, d^1 = d)
      3 digits :  153 , 370 , 371 , 407
      4 digits :  1634 , 8208 , 9474
   ```

   Points to note
   - Use an integer power loop instead of `pow()` if you want to be exact — `pow()` returns a `double` and can give 124.99999 where 125 is meant, which then truncates to 124.
   - Compile with **`-lm`** when using `math.h`: `gcc prog.c -lm`.
   - Complexity: **O(d log d)** where d is the digit count — two short passes plus the power computation.

11. **Write a program from the following series: $e^x = 1 + \frac{x}{1} + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots$** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 316 (ET: N/A)]*

   Answer: This is the **Taylor series for `e^x`**. The key trick is that each term can be built from the previous one, so no power or factorial has to be computed separately.

   The recurrence
   ```
      term(0) = 1
      term(1) = x/1!      = term(0) x (x/1)
      term(2) = x^2/2!    = term(1) x (x/2)
      term(3) = x^3/3!    = term(2) x (x/3)
      ...
      term(i) = term(i-1) x (x / i)
   ```
   ```
      Why it works :

         term(i)     x^i / i!        x^i      (i-1)!      x
         --------  = -----------  =  ------ x -------  =  ---
         term(i-1)   x^(i-1)/(i-1)!  x^(i-1)    i!         i
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          float x, term = 1.0, sum = 1.0;   /* the first term is 1 */
          int i, n;

          printf("Enter value of x and number of terms n: ");
          scanf("%f %d", &x, &n);

          for (i = 1; i < n; i++) {
              term = term * x / i;          /* term(i) = term(i-1) * x / i */
              sum += term;
          }

          printf("e^%.2f = %.4f\n", x, sum);
          return 0;
      }
   ```

   Dry run for `x = 1, n = 6`

   | i | term = term × x/i | term | sum |
   |---|---|---|---|
   | init | — | 1.0000 | **1.0000** |
   | 1 | 1 × 1/1 | 1.0000 | 2.0000 |
   | 2 | 1 × 1/2 | 0.5000 | 2.5000 |
   | 3 | 0.5 × 1/3 | 0.1667 | 2.6667 |
   | 4 | 0.1667 × 1/4 | 0.0417 | 2.7083 |
   | 5 | 0.0417 × 1/5 | 0.0083 | **2.7167** |

   ```
      True value of e = 2.71828...
      6 terms already give 2.7167 - accurate to 3 decimal places.
   ```

   **Why not compute `pow(x,i) / factorial(i)` directly?**
   ```
      - factorial(i) OVERFLOWS quickly : 13! already exceeds int
      - pow() and factorial() each cost a loop, so the program
        becomes O(n^2) instead of O(n)
      - the recurrence keeps every intermediate value small
        and needs just ONE multiply and ONE divide per term
   ```

   Points to note
   - Complexity: **O(n)** time, **O(1)** space — one pass, two variables.
   - The same recurrence idea solves every factorial series in these papers: `sin x`, `cos x`, `e^x`. Work out `term(i)/term(i−1)` once and the program writes itself.

12. **Write a C program to find sum of: $X - \frac{X^3}{3!} + \frac{X^5}{5!} - \frac{X^7}{7!} \dots N$** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 397 (ET: BUET)]*

   Answer: This is the **Taylor series for `sin(x)`** (with x in radians). Only odd powers appear, and the signs alternate.
   ```
      sin x  =  x  -  x^3/3!  +  x^5/5!  -  x^7/7!  + ...
   ```

   The recurrence
   ```
      term(0) = x

      Going from one term to the next, the power rises by 2,
      the factorial gains two more factors, and the sign flips:

         term(i)                  -x^2
         --------  =  ---------------------------
         term(i-1)      (2i) x (2i + 1)

      So :  term = -term * x * x / ((2*i) * (2*i + 1))
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          float x, term, sum;
          int i, n;

          printf("Enter value of x (in radians) and number of terms n: ");
          scanf("%f %d", &x, &n);

          term = x;            /* the first term is x */
          sum  = x;

          for (i = 1; i < n; i++) {
              term = -term * x * x / ((2 * i) * (2 * i + 1));
              sum += term;
          }

          printf("Sum of the series = %.5f\n", sum);
          return 0;
      }
   ```

   Dry run for `x = 1.0, n = 5`

   | i | multiplier | term | sum |
   |---|---|---|---|
   | init | — | **1.00000** | 1.00000 |
   | 1 | −1/(2×3) = −1/6 | −0.16667 | 0.83333 |
   | 2 | −1/(4×5) = −1/20 | +0.00833 | 0.84167 |
   | 3 | −1/(6×7) = −1/42 | −0.00020 | 0.84147 |
   | 4 | −1/(8×9) = −1/72 | +0.0000028 | **0.84147** |

   ```
      sin(1 radian) = 0.841471...
      Five terms already match to five decimal places.
   ```

   Checking the denominators
   ```
      i = 1 : (2x1)(2x1+1) = 2 x 3 =  6   ->  3!/1!  ✓
      i = 2 : (2x2)(2x2+1) = 4 x 5 = 20   ->  5!/3!  ✓
      i = 3 : (2x3)(2x3+1) = 6 x 7 = 42   ->  7!/5!  ✓
   ```

   Points to note
   - **x must be in radians**, not degrees. To use degrees, convert first: `x = deg * 3.14159265 / 180;`
   - The `-term` in the recurrence is what creates the alternating `+ − + −` pattern. Writing `term * x * x` without the minus gives `sinh(x)` instead.
   - The companion series is **cos x = 1 − x²/2! + x⁴/4! − …**, whose recurrence is `term = -term * x * x / ((2*i - 1) * (2*i))` starting from `term = 1`.
   - Complexity: **O(n)** time, **O(1)** space.

13. **Salary Range and Tax Calculation are given:**

| Salary Range | Tax |
|---|---|
| 0-250000 | 0 |
| 250001-5000000 | 10% |
| 500001-100000 | 20% |
| >10,00000 | 30% |

   * **a. Write a program using any language to the calculate the total tax of employee.** *[NWPGCL Assistant Manager (ICT) 12.01.2024 compact it 290 (ET: BUET)]*
   * **b. From the three employee salary find the highest tax paying employee.** *[NWPGCL Assistant Manager (ICT) 12.01.2024 compact it 290 (ET: BUET)]*

   Answer: The slab boundaries in the printed table have typing errors, so the standard reading is used: 0–2,50,000 → 0%; 2,50,001–5,00,000 → 10%; 5,00,001–10,00,000 → 20%; above 10,00,000 → 30%. Tax is charged slab by slab, not on the whole salary at one rate.

   ```c
   #include <stdio.h>

   double calculateTax(double salary) {
       double tax = 0;

       if (salary > 1000000) {
           tax += (salary - 1000000) * 0.30;
           salary = 1000000;
       }
       if (salary > 500000) {
           tax += (salary - 500000) * 0.20;
           salary = 500000;
       }
       if (salary > 250000) {
           tax += (salary - 250000) * 0.10;
       }
       return tax;                      // first 250000 is tax free
   }

   int main(void) {
       double salary[3], tax[3];
       int i, highest = 0;

       printf("Enter salary of 3 employees: ");
       for (i = 0; i < 3; i++) {
           scanf("%lf", &salary[i]);
           tax[i] = calculateTax(salary[i]);
           printf("Employee %d: salary = %.2f, tax = %.2f\n", i + 1, salary[i], tax[i]);
           if (tax[i] > tax[highest]) highest = i;
       }

       printf("Highest tax paid by Employee %d = %.2f\n", highest + 1, tax[highest]);
       return 0;
   }
   ```

   - Example: a salary of 12,00,000 pays `0 + 25,000 + 1,00,000 + 60,000 = 1,85,000`.
   - Part (b) is handled inside the same loop by keeping the index of the largest tax so far.

14. **Write a C program find prime number 1 to n.** *[NSDA Assistant Maintenance Engineer 11.05.2024 compact it 384 (ET: N/A)]*

   Answer:

   What a prime number is
   - A number greater than 1 whose only divisors are **1 and itself**. So 2, 3, 5, 7, 11 … are prime; 1 is **not** prime (it has only one divisor), and 4, 6, 8 … are composite.

   ```c
      #include <stdio.h>

      int isPrime(int num) {
          int i;
          if (num < 2) return 0;              /* 0 and 1 are not prime */
          for (i = 2; i * i <= num; i++)      /* check only up to sqrt(num) */
              if (num % i == 0)
                  return 0;                   /* found a divisor -> not prime */
          return 1;
      }

      int main(void) {
          int n, i;
          printf("Enter n: ");
          scanf("%d", &n);

          printf("Prime numbers from 1 to %d: ", n);
          for (i = 2; i <= n; i++)
              if (isPrime(i))
                  printf("%d ", i);
          printf("\n");
          return 0;
      }
   ```

   ```
      Enter n: 30
      Prime numbers from 1 to 30: 2 3 5 7 11 13 17 19 23 29
   ```

   **Why `i * i <= num` is enough — the key idea**
   ```
      Suppose num = a x b.

      If BOTH a and b were greater than sqrt(num), then
         a x b  >  sqrt(num) x sqrt(num)  =  num
      which is impossible.

      So at least ONE factor is always <= sqrt(num).
      Checking up to sqrt(num) therefore finds a factor if one exists.

      Example :  36 = 1x36, 2x18, 3x12, 4x9, 6x6, 9x4, 12x3, 18x2, 36x1
                                            ^
                              after 6 = sqrt(36) the pairs just repeat
   ```
   - This takes the work from **O(n)** per number down to **O(√n)** — for n = 1,000,000 that is 1,000 checks instead of a million.

   Dry run of `isPrime(29)`

   | i | i × i | i×i ≤ 29? | 29 % i | Divisor found? |
   |---|---|---|---|---|
   | 2 | 4 | Yes | 1 | No |
   | 3 | 9 | Yes | 2 | No |
   | 4 | 16 | Yes | 1 | No |
   | 5 | 25 | Yes | 4 | No |
   | 6 | 36 | **No** → loop ends | — | **29 is PRIME** |

   A faster version — skip even divisors
   ```c
      int isPrime(int num) {
          if (num < 2)      return 0;
          if (num == 2)     return 1;
          if (num % 2 == 0) return 0;         /* reject all other evens */
          for (int i = 3; i * i <= num; i += 2)   /* test only ODD divisors */
              if (num % i == 0) return 0;
          return 1;
      }
   ```
   - This halves the number of candidates tested.

   Points to note
   - **Write `i * i <= num`, not `i <= sqrt(num)`.** Calling `sqrt()` every iteration is slower and brings floating-point rounding into an integer problem.
   - Complexity: **O(n√n)** for the whole 1-to-n loop. For large n the **Sieve of Eratosthenes** is far better at **O(n log log n)** — it marks multiples instead of testing each number.

15. **Write a program in any language to find the sum of rows and columns of a m \times n matrix, where m and n is taken input from the user. Give the output in the following format:**
   **Sample Input matrix:**
```
1 3 4 2
2 4 5 3
3 2 2 1
```
   **Sample Output:**
```
1 3 4 2 10
2 4 5 3 14
3 2 2 1 8
```
   *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 331 (ET: BIBM)]*

   Answer:

   ```c
   #include <stdio.h>

   int main(void) {
       int a[20][20], m, n, i, j, rowSum, colSum, grand = 0;

       printf("Enter m and n: ");
       scanf("%d %d", &m, &n);

       printf("Enter matrix elements:\n");
       for (i = 0; i < m; i++)
           for (j = 0; j < n; j++)
               scanf("%d", &a[i][j]);

       /* print each row, then its row sum at the end of the same line */
       for (i = 0; i < m; i++) {
           rowSum = 0;
           for (j = 0; j < n; j++) {
               printf("%d ", a[i][j]);
               rowSum += a[i][j];
           }
           printf("%d\n", rowSum);           // row total in the last column
           grand += rowSum;
       }

       /* extra bottom line: the sum of every column */
       for (j = 0; j < n; j++) {
           colSum = 0;
           for (i = 0; i < m; i++) colSum += a[i][j];
           printf("%d ", colSum);
       }
       printf("%d\n", grand);                // grand total
       return 0;
   }
   ```

   Output for the sample matrix
   ```
   1 3 4 2 10
   2 4 5 3 14
   3 2 2 1 8
   6 9 11 6 32
   ```

   - The format is the whole question here. Printing `Sum of row 1 = 10` on separate lines loses marks — the row total must be appended as an extra column on the same line as the row itself.
   - Row sum: the row index `i` stays fixed while `j` moves across. Column sum: the roles are swapped — `j` is fixed and `i` moves down.
   - The last line holds the column totals. Its final value (32) is the grand total, and it works out the same whether you add the row sums (10+14+8) or the column sums (6+9+11+6) — a quick way to check your answer.
   - Time complexity `O(m × n)`, space `O(m × n)` for the matrix.

16. **Write a program in any language to find the prime numbers between 1.......n, where n is taken as user input.**
   **Sample input:**
   **Enter value of n: 20**
   **Sample Output:**
   **Prime Numbers: 2, 3, 5, 7, 11, 13, 17, 19** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 332 (ET: BIBM)]*

   Answer: The Sieve of Eratosthenes is used here, since it is far faster when all primes up to `n` are needed.

   ```c
   #include <stdio.h>

   int main(void) {
       int n, i, j, first = 1;
       int prime[1001];

       printf("Enter value of n: ");
       scanf("%d", &n);

       for (i = 0; i <= n; i++) prime[i] = 1;   // assume all are prime
       prime[0] = prime[1] = 0;

       for (i = 2; i * i <= n; i++)
           if (prime[i])
               for (j = i * i; j <= n; j += i)  // strike out the multiples
                   prime[j] = 0;

       printf("Prime Numbers: ");
       for (i = 2; i <= n; i++)
           if (prime[i]) {
               if (!first) printf(", ");
               printf("%d", i);
               first = 0;
           }
       return 0;
   }
   ```

   - For `n = 20` the output is `Prime Numbers: 2, 3, 5, 7, 11, 13, 17, 19`.
   - Marking starts at `i * i` because every smaller multiple of `i` already has a smaller prime factor.
   - Time complexity `O(n log log n)`, space `O(n)`.

17. **Write a Program Prime number print from 1 to n.** *[Combined Bank Assistant Programmer 09.02.2024 compact it 294 (ET: BIBM)]*

   Answer: The same task as a single program, with the primality test written inline using a flag instead of a separate function.

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i, j, isPrime;

          printf("Enter n: ");
          scanf("%d", &n);

          printf("Prime numbers from 1 to %d:\n", n);
          for (i = 2; i <= n; i++) {            /* start at 2 */
              isPrime = 1;                      /* assume prime */
              for (j = 2; j * j <= i; j++) {
                  if (i % j == 0) {
                      isPrime = 0;              /* found a divisor */
                      break;                    /* stop checking */
                  }
              }
              if (isPrime)
                  printf("%d ", i);
          }
          printf("\n");
          return 0;
      }
   ```

   ```
      Enter n: 20
      Prime numbers from 1 to 20:
      2 3 5 7 11 13 17 19
   ```

   The two details that matter

   | Detail | Why |
   |---|---|
   | Outer loop starts at **2** | 0 and 1 are **not prime** by definition. 1 has only one divisor, not two |
   | `break` after a divisor is found | Once a single divisor exists the number is settled. Without `break` the loop keeps testing pointlessly — correct, but slower |
   | `j * j <= i` | Only divisors up to √i need checking (see below) |

   Dry run of the inner loop for `i = 9` and `i = 11`
   ```
      i = 9 :
         j = 2 : 2x2=4 <= 9 , 9 % 2 = 1 , continue
         j = 3 : 3x3=9 <= 9 , 9 % 3 = 0 -> isPrime = 0 , BREAK
         -> 9 is NOT prime

      i = 11 :
         j = 2 : 4 <= 11 , 11 % 2 = 1 , continue
         j = 3 : 9 <= 11 , 11 % 3 = 2 , continue
         j = 4 : 16 > 11 -> loop ends with isPrime still 1
         -> 11 IS prime
   ```

   Why √i is the right limit
   ```
      If i = a x b and both a, b > sqrt(i), then a x b > i -
      impossible. So one factor is always <= sqrt(i).
   ```

   Points to note
   - The `flag` pattern — set it to 1, clear it inside the loop, test it after — is the standard C idiom for "did anything happen in that loop?" and appears in dozens of exam programs.
   - Complexity: **O(n√n)**. For large n use the **Sieve of Eratosthenes**, which is **O(n log log n)**.

18. **Write a Program Floyds triangle n=5**
```text
1
01
101
0101
10101
```
*[Combined Bank Assistant Programmer 09.02.2024 compact it 295 (ET: BIBM)]*

   Answer: Each row `i` holds `i` characters, and the digits alternate between 1 and 0.

   Finding the rule
   ```
      row 1 :  1
      row 2 :  0 1
      row 3 :  1 0 1
      row 4 :  0 1 0 1
      row 5 :  1 0 1 0 1

      Look at position (row i, column j) :

         i=3, j=1 -> 1    (3+1 = 4, even)
         i=3, j=2 -> 0    (3+2 = 5, odd)
         i=3, j=3 -> 1    (3+3 = 6, even)

      RULE :  print 1 when (i + j) is EVEN , 0 when ODD
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int n = 5, i, j;

          for (i = 1; i <= n; i++) {          /* row */
              for (j = 1; j <= i; j++)        /* i characters in row i */
                  printf("%d", (i + j) % 2 == 0 ? 1 : 0);
              printf("\n");
          }
          return 0;
      }
   ```

   Output
   ```
      1
      01
      101
      0101
      10101
   ```

   Checking each row against the rule

   | Row i | j values | (i+j) | Printed |
   |---|---|---|---|
   | 1 | 1 | 2 (even) | `1` |
   | 2 | 1, 2 | 3, 4 | `01` |
   | 3 | 1, 2, 3 | 4, 5, 6 | `101` |
   | 4 | 1, 2, 3, 4 | 5, 6, 7, 8 | `0101` |
   | 5 | 1 … 5 | 6, 7, 8, 9, 10 | `10101` |

   The same pattern written another way
   ```c
      int val = 1;
      for (i = 1; i <= n; i++) {
          val = (i % 2 == 1) ? 1 : 0;      /* odd rows start with 1 */
          for (j = 1; j <= i; j++) {
              printf("%d", val);
              val = !val;                   /* flip for the next column */
          }
          printf("\n");
      }
   ```

   Points to note
   - The real **Floyd's triangle** normally prints consecutive natural numbers (1 / 2 3 / 4 5 6 / …). The pattern asked for here is the **binary** variant, so follow the printed sample rather than the textbook definition — the sample always wins.
   - Complexity: the total characters printed are `1+2+…+n = n(n+1)/2`, so the program is **O(n²)**.
   - **Every pattern question is solved the same way**: write down the row and column indices beside the characters, and look for the arithmetic rule connecting them.

19. **Write a C Program Find sum of the series: 1+2+4+7+11+..........+N** *[Combined Bank Assistant Programmer 09.02.2024 compact it 295 (ET: BIBM)]*

   Answer:

   Finding the rule
   ```
      Series :  1   2   4   7   11  16  ...
                 \  /  \  /  \  /  \  /
      Differences: 1    2    3    4    5

      Each term is the PREVIOUS TERM + the term index.

         term(1) = 1
         term(i) = term(i-1) + (i-1)
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i, term = 1, sum = 0;

          printf("Enter number of terms: ");
          scanf("%d", &n);

          printf("Series: ");
          for (i = 1; i <= n; i++) {
              printf("%d ", term);
              sum += term;
              term += i;                    /* next term = current + i */
          }

          printf("\nSum = %d\n", sum);
          return 0;
      }
   ```

   Dry run for `n = 6`

   | i | term printed | sum after | term becomes |
   |---|---|---|---|
   | 1 | **1** | 1 | 1 + 1 = 2 |
   | 2 | **2** | 3 | 2 + 2 = 4 |
   | 3 | **4** | 7 | 4 + 3 = 7 |
   | 4 | **7** | 14 | 7 + 4 = 11 |
   | 5 | **11** | 25 | 11 + 5 = 16 |
   | 6 | **16** | **41** | — |

   ```
      Enter number of terms: 6
      Series: 1 2 4 7 11 16
      Sum = 41
   ```

   The closed form
   ```
      term(i) = 1 + (1 + 2 + ... + (i-1))
              = 1 + (i-1)i/2

      Check :  i = 5  ->  1 + (4 x 5)/2  =  1 + 10  =  11   ✓

      These numbers are called the CENTRAL POLYGONAL NUMBERS
      (the "lazy caterer's sequence") - the greatest number of
      pieces a pancake can be cut into with i-1 straight cuts.
   ```

   Points to note
   - For any series question, **write the differences underneath first**. If the differences are constant it is arithmetic; if they grow by 1 each time (as here) the term is quadratic; if they multiply it is geometric.
   - Complexity: **O(n)** time, **O(1)** space.

20. **Write a function which receives an array of integers as parameter and print the numbers divisible by 3 in the array.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 428 (ET: BIBM)]*

   Answer:

   ```c
      #include <stdio.h>

      void printDivisibleByThree(int arr[], int n) {
          int i, found = 0;

          printf("Numbers divisible by 3: ");
          for (i = 0; i < n; i++) {
              if (arr[i] % 3 == 0) {
                  printf("%d ", arr[i]);
                  found = 1;
              }
          }
          if (!found)
              printf("None");
          printf("\n");
      }

      int main(void) {
          int arr[] = {12, 7, 9, 20, 33, 5, 18};
          int n = sizeof(arr) / sizeof(arr[0]);

          printDivisibleByThree(arr, n);
          return 0;
      }
   ```

   Dry run on `{12, 7, 9, 20, 33, 5, 18}`

   | i | arr[i] | arr[i] % 3 | Divisible? | Printed |
   |---|---|---|---|---|
   | 0 | 12 | 0 | **Yes** | `12` |
   | 1 | 7 | 1 | No | — |
   | 2 | 9 | 0 | **Yes** | `9` |
   | 3 | 20 | 2 | No | — |
   | 4 | 33 | 0 | **Yes** | `33` |
   | 5 | 5 | 2 | No | — |
   | 6 | 18 | 0 | **Yes** | `18` |

   ```
      Numbers divisible by 3: 12 9 33 18
   ```

   **Why `n` must be passed separately**
   ```
      void printDivisibleByThree(int arr[], int n)
                                     ^
      In C an array parameter DECAYS into a pointer.
      Inside the function, sizeof(arr) gives the size of a
      POINTER (8 bytes), not the array.

      So this would be WRONG inside the function :
            int n = sizeof(arr) / sizeof(arr[0]);   /* gives 2, not 7 */

      It works only in main(), where arr is a real array.
   ```

   The `found` flag
   - Without it, an array containing no multiples of 3 would print just the label and nothing else, which looks like a bug. The flag lets the function print `None` instead — a small touch that makes the output honest.

   Points to note
   - Complexity: **O(n)** time, **O(1)** space — one pass over the array.
   - `0 % 3 == 0`, so **zero counts as divisible by 3**. If the question means positive multiples only, add `arr[i] != 0` to the test.

21. **Write a C program: ax^2+bx+c=0** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 390 (ET: BUET)]*

Answer: The roots come from the quadratic formula `x = (−b ± √(b² − 4ac)) / 2a`. The discriminant `D = b² − 4ac` decides which of three cases applies.

    ```c
    #include <stdio.h>
    #include <math.h>

    int main(void) {
        float a, b, c, d, r1, r2, real, imag;

        printf("Enter a, b, c: ");
        scanf("%f %f %f", &a, &b, &c);

        if (a == 0) { printf("Not a quadratic equation\n"); return 0; }

        d = b * b - 4 * a * c;

        if (d > 0) {                               // two distinct real roots
            r1 = (-b + sqrt(d)) / (2 * a);
            r2 = (-b - sqrt(d)) / (2 * a);
            printf("Real and distinct roots: %.2f and %.2f\n", r1, r2);
        }
        else if (d == 0) {                         // two equal real roots
            r1 = -b / (2 * a);
            printf("Real and equal roots: %.2f and %.2f\n", r1, r1);
        }
        else {                                     // complex conjugate roots
            real = -b / (2 * a);
            imag = sqrt(-d) / (2 * a);
            printf("Complex roots: %.2f + %.2fi and %.2f - %.2fi\n",
                   real, imag, real, imag);
        }
        return 0;
    }
    ```

    - Example: `a=1, b=-5, c=6` gives `D = 25 − 24 = 1 > 0`, so the roots are 3 and 2.
    - The `a == 0` guard prevents division by zero, since the equation is then linear, not quadratic.

22. **Write a program that take a number as input and output should be sum of digits of that number using python/C also draw its flow chart.** *[BKSP Assistant Programmer 13.07.2024 compact it 1457 (ET: N/A)]*

   Answer:

   The logic
   ```
      Repeatedly take the LAST digit with  n % 10 ,
      add it to the total, then REMOVE it with  n / 10 .
      Stop when n becomes 0.
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int n, digit, sum = 0;

          printf("Enter a number: ");
          scanf("%d", &n);

          while (n != 0) {
              digit = n % 10;              /* take the last digit   */
              sum += digit;                /* add it to the total   */
              n = n / 10;                  /* remove the last digit */
          }

          printf("Sum of digits = %d\n", sum);
          return 0;
      }
   ```

   Dry run for `n = 1234`

   | Pass | n | digit = n % 10 | sum | n = n / 10 |
   |---|---|---|---|---|
   | 1 | 1234 | **4** | 4 | 123 |
   | 2 | 123 | **3** | 7 | 12 |
   | 3 | 12 | **2** | 9 | 1 |
   | 4 | 1 | **1** | **10** | 0 → loop ends |

   ```
      Enter a number: 1234
      Sum of digits = 10
   ```

   **Flowchart**
   ```
                 +-----------+
                 |   START   |
                 +-----------+
                       |
                       v
               /----------------/
              /   Read  n      /
             /----------------/
                       |
                       v
                 +-----------+
                 |  sum = 0  |
                 +-----------+
                       |
                       v
                  .-----------.
                 /  n != 0 ?   \
                 \             /---- No ----+
                  '-----------'             |
                       | Yes                |
                       v                    |
                 +---------------+          |
                 | digit = n % 10|          |
                 +---------------+          |
                       |                    |
                       v                    |
                 +-------------------+      |
                 | sum = sum + digit |      |
                 +-------------------+      |
                       |                    |
                       v                    |
                 +---------------+          |
                 |   n = n / 10  |          |
                 +---------------+          |
                       |                    |
                       +--------------------|--> back to the test
                                            |
                                            v
                                     /----------------/
                                    /  Print  sum    /
                                   /----------------/
                                            |
                                            v
                                      +-----------+
                                      |   STOP    |
                                      +-----------+
   ```

   Handling negative input
   ```c
      if (n < 0) n = -n;        /* otherwise the loop never runs,
                                   because n != 0 is true but
                                   n % 10 is negative in C */
   ```

   Points to note
   - Complexity: the loop runs once per digit, so it is **O(log₁₀ n)** — about 10 passes even for a number in the billions.
   - A related exam question asks for the **digital root** — keep summing until a single digit remains. There is a shortcut: for `n > 0` the digital root is `1 + (n − 1) % 9`.

23. **Find the output from the following: take input and looks the output:**
   **Suppose Input: 6789; Output: 9876** *[BGDCL Assistant Manager (CSE) 15.03.2024 compact it 379 (ET: BUET)]*

   Answer: The program reverses the digits of the number. Each digit is peeled off from the right and appended to the result from the left.

   ```c
   #include <stdio.h>

   int main(void) {
       int n, digit, rev = 0;

       printf("Enter a number: ");
       scanf("%d", &n);

       while (n != 0) {
           digit = n % 10;
           rev = rev * 10 + digit;      // shift left, then add the digit
           n = n / 10;
       }

       printf("Reversed number = %d\n", rev);
       return 0;
   }
   ```

   Dry run for input 6789

   | Step | n | digit | rev |
   |---|---|---|---|
   | 1 | 6789 | 9 | 0×10 + 9 = 9 |
   | 2 | 678 | 8 | 9×10 + 8 = 98 |
   | 3 | 67 | 7 | 98×10 + 7 = 987 |
   | 4 | 6 | 6 | 987×10 + 6 = 9876 |

   - Output: `9876`. Time complexity `O(d)`.

24. **(b) Print the output:** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 433 (ET: BUET)]*
```c
#include<stdio.h>
int main() {
    int a[] = {0,1,2,3,4};
    int b[] = {10,20,30,40,50};
    printf("%d", b[a[2]]);
    return 0;
}
```

   Answer: The output is **`30`**.

   The program
   ```c
      int a[] = {0, 1, 2, 3, 4};
      int b[] = {10, 20, 30, 40, 50};
      printf("%d", b[a[2]]);
   ```

   Working from the inside out
   ```
      Step 1 :  a[2]
                index :  0  1  2  3  4
                a     :  0  1 [2] 3  4
                -> a[2] = 2

      Step 2 :  the expression becomes  b[2]

      Step 3 :  b[2]
                index :   0   1   2   3   4
                b     : 10  20 [30] 40  50
                -> b[2] = 30

      Step 4 :  printf prints  30   (with NO newline, since
                the format string has no \n)
   ```

   The two arrays side by side

   | index | a[index] | b[index] |
   |---|---|---|
   | 0 | 0 | 10 |
   | 1 | 1 | 20 |
   | **2** | **2** | **30** |
   | 3 | 3 | 40 |
   | 4 | 4 | 50 |

   **What is being tested here**
   - A **nested subscript**. The inner `a[2]` is evaluated **first**, and its *value* becomes the index for the outer array. It is exactly the same as writing:
   ```c
      int idx = a[2];     /* idx = 2  */
      printf("%d", b[idx]);
   ```

   A variation to watch for
   ```
      If a[] were {4, 3, 2, 1, 0} instead, then
         a[2] = 2  ->  b[2] = 30     (same answer by coincidence)

      But a[0] would be 4  ->  b[4] = 50 , not 10.

      Always evaluate the INNER subscript first and write down
      its value before touching the outer array.
   ```

   Points to note
   - Because the format string is `"%d"` with no `\n`, the shell prompt will appear on the same line as the output. Examiners sometimes ask about this detail too.
   - Array indices in C start at **0**, so `b[2]` is the **third** element, not the second. Mixing this up is the most common error in output-tracing questions.

25. **Given a code with a variable value "a=85" and finds its output a=85**
```c
if a>=90 point A;
if a>=80 point B;
if a>=70 point C;
if a>=60 point D;
else print F;
```
*[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1454 (ET: BUET)]*

   Answer: Output is `B C D`.

   Reason
   - These are four separate `if` statements, not an `if ... else if` chain. Each one is tested independently, so more than one can fire.
   - `a >= 90` → `85 >= 90` is false → nothing printed.
   - `a >= 80` → true → prints `B`.
   - `a >= 70` → true → prints `C`.
   - `a >= 60` → true → prints `D`. The `else` belongs only to this last `if`, so `F` is not printed.

   Correct version using else-if, which prints only one grade
   ```c
   if      (a >= 90) printf("A");
   else if (a >= 80) printf("B");
   else if (a >= 70) printf("C");
   else if (a >= 60) printf("D");
   else              printf("F");
   ```
   - With `a = 85` this prints only `B`, which is what a grading program actually needs.

26. **(ক) C ভাষায় ব্যবহৃত বিভিন্ন ধরনের Data Type বর্ণনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 407 (ET: N/A)]*

Answer: A data type tells the compiler what kind of value a variable holds and how much memory to give it. C data types fall into three groups.

    (a) Primary (basic) data types

    | Type | Size | Range | Format specifier |
    |---|---|---|---|
    | char | 1 byte | −128 to 127 | %c |
    | int | 4 bytes | −2,147,483,648 to 2,147,483,647 | %d |
    | float | 4 bytes | 1.2e−38 to 3.4e+38 (6 digits) | %f |
    | double | 8 bytes | 2.3e−308 to 1.7e+308 (15 digits) | %lf |
    | void | 0 byte | no value | — |

    (b) Derived data types
    - Array — a collection of elements of the same type, e.g. `int a[10];`
    - Pointer — holds a memory address, e.g. `int *p;`
    - Function — a block of code that may return a value.

    (c) User-defined data types
    - `struct` — groups variables of different types under one name.
    - `union` — like a struct, but all members share the same memory.
    - `enum` — a set of named integer constants.
    - `typedef` — gives a new name to an existing type.

    - Modifiers `signed`, `unsigned`, `short` and `long` change the size or range, for example `unsigned int` (0 to 4,294,967,295).
    - Sizes depend on the machine architecture, so `sizeof()` should be used to check them rather than assuming fixed values.

27. **(খ) একটি ধনাত্মক পূর্ণ সংখ্যার Factorial নির্ণয়ের C program লিখুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 408 (ET: N/A)]*

   Answer:

   Factorial-এর সংজ্ঞা
   ```
      n!  =  n x (n-1) x (n-2) x ... x 2 x 1

      5!  =  5 x 4 x 3 x 2 x 1  =  120
      0!  =  1    (সংজ্ঞা অনুযায়ী - এটি মনে রাখা জরুরি)
   ```

   ```c
      #include <stdio.h>

      unsigned long long factorial(int n) {
          int i;
          unsigned long long fact = 1;       /* 1 দিয়ে শুরু, 0 দিয়ে নয় */
          for (i = 2; i <= n; i++)
              fact *= i;
          return fact;
      }

      int main(void) {
          int n;
          printf("Enter a positive integer: ");
          scanf("%d", &n);

          if (n < 0)
              printf("Factorial is not defined for negative numbers\n");
          else
              printf("Factorial of %d = %llu\n", n, factorial(n));

          return 0;
      }
   ```

   Dry run — `n = 5`

   | ধাপ | i | fact = fact × i | fact |
   |---|---|---|---|
   | শুরু | — | — | **1** |
   | ১ | 2 | 1 × 2 | 2 |
   | ২ | 3 | 2 × 3 | 6 |
   | ৩ | 4 | 6 × 4 | 24 |
   | ৪ | 5 | 24 × 5 | **120** |

   ```
      Enter a positive integer: 5
      Factorial of 5 = 120
   ```

   Recursive সংস্করণ
   ```c
      unsigned long long factorial(int n) {
          if (n == 0 || n == 1) return 1;       /* base case */
          return n * factorial(n - 1);          /* n! = n x (n-1)! */
      }
   ```
   ```
      factorial(4)
         -> 4 x factorial(3)
         -> 4 x (3 x factorial(2))
         -> 4 x (3 x (2 x factorial(1)))
         -> 4 x (3 x (2 x 1))  =  24
   ```

   **Overflow — সবচেয়ে গুরুত্বপূর্ণ সতর্কতা**

   | ধরন | সর্বোচ্চ নিরাপদ n | কারণ |
   |---|---|---|
   | `int` (32-bit) | **12** | 12! = 479,001,600 আঁটে; 13! = 6,227,020,800 আঁটে না |
   | `long long` (64-bit) | **20** | 20! = 2,432,902,008,176,640,000 আঁটে; 21! আঁটে না |
   | `unsigned long long` | **20** | একই সীমা |

   - এর চেয়ে বড় factorial বের করতে হলে **big-integer** পদ্ধতি লাগে — অ্যারেতে অঙ্ক ধরে রেখে হাতে গুণ করার মতো।

   Points to note
   - `fact` অবশ্যই **1 দিয়ে শুরু** করতে হবে। 0 দিয়ে শুরু করলে সব গুণফল 0 হয়ে যাবে।
   - লুপ `i = 2` থেকে শুরু করলেই চলে, কারণ 1 দিয়ে গুণ করে কিছু বদলায় না — আর এতে `n = 0` ও `n = 1` দুটোতেই লুপ চলে না, ফলে উত্তর ঠিক **1** থাকে।
   - জটিলতা: iterative **O(n)** সময়, **O(1)** জায়গা। Recursive **O(n)** সময় কিন্তু **O(n)** জায়গা (call stack)।

28. **Write a program swap two numbers without using 3rd variable.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 501 (ET: N/A)]*

   Answer: Two numbers can be exchanged **without a temporary variable** using arithmetic.

   ```c
      #include <stdio.h>

      int main(void) {
          int a, b;

          printf("Enter two numbers: ");
          scanf("%d %d", &a, &b);
          printf("Before swap: a = %d, b = %d\n", a, b);

          a = a + b;        /* a now holds the SUM          */
          b = a - b;        /* sum - old b  =  old a        */
          a = a - b;        /* sum - old a  =  old b        */

          printf("After swap:  a = %d, b = %d\n", a, b);
          return 0;
      }
   ```

   Dry run for `a = 5, b = 3`

   | Statement | Calculation | a | b |
   |---|---|---|---|
   | start | — | **5** | **3** |
   | `a = a + b` | 5 + 3 = 8 | **8** | 3 |
   | `b = a - b` | 8 − 3 = 5 | 8 | **5** ← old a |
   | `a = a - b` | 8 − 5 = 3 | **3** ← old b | 5 |

   ```
      Before swap: a = 5, b = 3
      After swap:  a = 3, b = 5
   ```

   **Method 2 — the XOR swap**
   ```c
      a = a ^ b;
      b = a ^ b;
      a = a ^ b;
   ```
   ```
      XOR works because  x ^ x = 0  and  x ^ 0 = x .

      a = 5 = 0101 , b = 3 = 0011

      a = 0101 ^ 0011 = 0110  (6)
      b = 0110 ^ 0011 = 0101  (5)   <- old a
      a = 0110 ^ 0101 = 0011  (3)   <- old b
   ```
   - No risk of overflow, but it works only on integers.

   **Method 3 — the one-liner**
   ```c
      a = a + b - (b = a);      /* clever, but UNDEFINED BEHAVIOUR in C */
   ```
   - Avoid this. Modifying and reading `b` without a sequence point between them is undefined; different compilers give different answers.

   **The dangers of the arithmetic method**

   | Problem | What happens | Example |
   |---|---|---|
   | **Overflow** | `a + b` may exceed the range of `int` | a = b = 2,000,000,000 |
   | **Same variable** | `swap(&x, &x)` sets x to 0 | a=a+a, b=a-b=0, a=a-0=0 |

   Points to note
   - In real code, **use a temporary variable**. It is clearer, has no overflow risk, and modern compilers produce identical machine code. The no-third-variable trick is an exam exercise, not good practice.
   - The safest no-temp method is **XOR**, because it cannot overflow — but it still fails if both arguments are the same variable.

29. **Find the output from this code-** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 590 (ET: BUET)]*
```c
#include <stdio.h>
void PrintArray(int num[], int n) {
    int i;
    for(i=0;i<n;i++)
    {
        printf("%d", num[i]);
    }
    printf("\n");
}
void FunctionArray(int num[], int n) {
    int i, j, key;
    for (i=1;i<n;i++)
    {
        key=num[i];
        j--;
        while(j>=0 && j<=n){
            num[j] = num[j+1];
            key=num[j];
        }
        num[i-1]=key;
        PrintArray(num,n);
    }}
int main() {
    int num[]={11,2,3,4,5};
    PrintArray(num,5);
    FunctionArray(num,5);
    return 0;
}
```

    Answer: The first line printed is `112345`. After that the program has undefined behaviour and, when compiled and run, it hangs in an infinite loop.

    Why
    - `PrintArray(num, 5)` in `main` prints the array without separators, giving `112345`.
    - Inside `FunctionArray`, the variable `j` is declared but never assigned before `j--` is executed. Reading an uninitialised local variable is undefined behaviour in C — `j` holds whatever garbage was on the stack.
    - The condition `while (j >= 0 && j <= n)` is then tested against that garbage value. If it happens to be true, the loop body never modifies `j`, so the condition can never become false and the loop runs forever.
    - The body also does `num[j] = num[j+1]`, which can read and write outside the array bounds — another undefined behaviour.

    Corrected version — this is a broken insertion sort, and the intended code is:
    ```c
    void FunctionArray(int num[], int n) {
        int i, j, key;
        for (i = 1; i < n; i++) {
            key = num[i];
            j = i - 1;                       // j must be initialised here
            while (j >= 0 && num[j] > key) { // and moved inside the loop
                num[j + 1] = num[j];
                j--;
            }
            num[j + 1] = key;
            PrintArray(num, n);
        }
    }
    ```
    - With this fix the output would be the insertion sort passes ending at `12345`.

30. **Write a program for following sequence and analyze complexity of the program** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 522 (ET: MIST)]*

   Answer: *(The sequence was not printed with the question. The **Fibonacci sequence** is used below, since it is the one these papers almost always intend, and the complexity analysis the question asks for is given for all three ways of computing it.)*

   The Fibonacci sequence
   ```
      F(0) = 0 ,  F(1) = 1
      F(n) = F(n-1) + F(n-2)     for n >= 2

      0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, ...
   ```

   **Program — the iterative version**
   ```c
      #include <stdio.h>

      int main(void) {
          int n, i;
          long long a = 0, b = 1, next;

          printf("Enter number of terms: ");
          scanf("%d", &n);

          printf("Sequence: ");
          for (i = 0; i < n; i++) {
              printf("%lld ", a);
              next = a + b;
              a = b;
              b = next;
          }
          printf("\n");
          return 0;
      }
   ```
   ```
      Enter number of terms: 10
      Sequence: 0 1 1 2 3 5 8 13 21 34
   ```

   Dry run for the first five terms

   | i | printed a | next = a+b | a becomes | b becomes |
   |---|---|---|---|---|
   | 0 | **0** | 0+1 = 1 | 1 | 1 |
   | 1 | **1** | 1+1 = 2 | 1 | 2 |
   | 2 | **1** | 1+2 = 3 | 2 | 3 |
   | 3 | **2** | 2+3 = 5 | 3 | 5 |
   | 4 | **3** | 3+5 = 8 | 5 | 8 |

   **Complexity analysis — the part the question is really asking for**

   | Method | Time | Space | Why |
   |---|---|---|---|
   | **Iterative** (above) | **O(n)** | **O(1)** | One loop, two variables |
   | **Naive recursion** | **O(2ⁿ)** | O(n) | Each call spawns two more; the same values are recomputed thousands of times |
   | **Memoised recursion / DP** | **O(n)** | O(n) | Each value computed once and stored |
   | Matrix power / Binet | O(log n) | O(1) | Advanced |

   Why naive recursion is so bad
   ```c
      int fib(int n) {
          if (n <= 1) return n;
          return fib(n-1) + fib(n-2);     /* exponential! */
      }
   ```
   ```
      fib(5)
         fib(4)                    fib(3)
         fib(3)   fib(2)        fib(2)  fib(1)
       fib(2) fib(1) ...      ...

      fib(3) is computed TWICE, fib(2) THREE times.
      For n = 50 this makes over 2 billion calls and takes minutes.
      The iterative version answers the same question instantly.
   ```

   Points to note
   - Use `long long`. Fibonacci grows fast — **F(47) already overflows a 32-bit `int`**.
   - The general method for analysing a loop program: **count how many times the innermost statement runs**. One loop to n is O(n); a loop inside a loop is O(n²); halving each time is O(log n).

31. **Write a C/C++ program to count the prime number up to N.** *[Sheikh Kamal IT Training & Incubation Center Assistant Programmer/Instructor 04.08.2023 compact it 599 (ET: N/A)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i, j, count = 0, isPrime;

          printf("Enter N: ");
          scanf("%d", &n);

          for (i = 2; i <= n; i++) {             /* 0 and 1 are not prime */
              isPrime = 1;
              for (j = 2; j * j <= i; j++)
                  if (i % j == 0) { isPrime = 0; break; }
              if (isPrime) count++;
          }

          printf("Total prime numbers up to %d = %d\n", n, count);
          return 0;
      }
   ```

   ```
      Enter N: 20
      Total prime numbers up to 20 = 8
      (they are 2, 3, 5, 7, 11, 13, 17, 19)
   ```

   Useful counts to know

   | Up to N | Number of primes |
   |---|---|
   | 10 | 4 |
   | 20 | **8** |
   | 50 | 15 |
   | **100** | **25** |
   | 1,000 | 168 |

   **The faster way — the Sieve of Eratosthenes**

   Instead of testing each number, **mark off the multiples** of each prime.
   ```c
      #include <stdio.h>
      #include <string.h>

      int main(void) {
          int n, i, j, count = 0;
          printf("Enter N: ");
          scanf("%d", &n);

          char prime[1000001];
          memset(prime, 1, sizeof(prime));   /* assume all are prime */
          prime[0] = prime[1] = 0;

          for (i = 2; (long long)i * i <= n; i++)
              if (prime[i])
                  for (j = i * i; j <= n; j += i)   /* cross out multiples */
                      prime[j] = 0;

          for (i = 2; i <= n; i++)
              if (prime[i]) count++;

          printf("Total primes up to %d = %d\n", n, count);
          return 0;
      }
   ```
   ```
      How the sieve works for N = 20 :

         start : 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20
         cross multiples of 2 :  4 6 8 10 12 14 16 18 20
         cross multiples of 3 :  9 15        (6,12,18 already gone)
         4 is already crossed, 5x5 = 25 > 20 so stop

         left standing : 2 3 5 7 11 13 17 19   ->  8 primes
   ```

   Comparing the two methods

   | Method | Time | Best for |
   |---|---|---|
   | Trial division per number | **O(n√n)** | Small N, or testing **one** number |
   | **Sieve of Eratosthenes** | **O(n log log n)** | Counting or listing **all** primes up to N |
   | | | Needs O(n) memory |

   Points to note
   - `j = i * i` rather than `j = 2 * i` in the sieve: every smaller multiple of `i` has already been crossed out by a smaller prime, so starting at `i²` saves work.
   - For N up to a few thousand, trial division is perfectly fine and is what examiners expect. Mentioning the sieve shows you know the better algorithm exists.

32. **Write a C/C++ program for check out a leap year program.** *[Sheikh Kamal IT Training & Incubation Center Assistant Programmer/Instructor 04.08.2023 compact it 599 (ET: N/A)]*

   Answer:

   The rule, in order
   ```
      1. Divisible by 400  ->  LEAP
      2. else divisible by 100  ->  NOT leap
      3. else divisible by 4    ->  LEAP
      4. otherwise              ->  NOT leap
   ```

   ```c
      #include <stdio.h>

      int isLeapYear(int year) {
          if (year % 400 == 0) return 1;      /* divisible by 400 -> leap      */
          if (year % 100 == 0) return 0;      /* century, not by 400 -> not    */
          if (year % 4   == 0) return 1;      /* divisible by 4 -> leap        */
          return 0;
      }

      int main(void) {
          int year;
          printf("Enter a year: ");
          scanf("%d", &year);

          if (isLeapYear(year))
              printf("%d is a Leap Year\n", year);
          else
              printf("%d is NOT a Leap Year\n", year);

          return 0;
      }
   ```

   Tracing the four cases that matter

   | Year | %400 | %100 | %4 | Returns at | Verdict |
   |---|---|---|---|---|---|
   | **2000** | 0 | — | — | line 1 | **Leap** |
   | **1900** | ≠0 | **0** | — | line 2 | **Not leap** |
   | **2024** | ≠0 | ≠0 | **0** | line 3 | **Leap** |
   | **2023** | ≠0 | ≠0 | ≠0 | line 4 | **Not leap** |

   The equivalent single condition
   ```c
      if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))
   ```
   - Both forms are correct. The **step-by-step version is easier to read**, because it follows the rule in the same order a person would say it out loud.

   **The order of the three `if`s is critical**
   ```
      If you test  % 4  FIRST, then 1900 returns LEAP immediately
      and the %100 rule never gets a chance to run.

      The tests must go from the MOST specific (400) to the
      LEAST specific (4).
   ```

   Why the rule exists
   ```
      A solar year is 365.2422 days, not 365.25.

      +1 day every 4 years      -> slightly too much
      skip the century years    -> slightly too little
      add back every 400th year -> almost exact

      Drift : about 1 day in 3,300 years.
   ```

   Points to note
   - The years examiners pick are **1900 (not leap)** and **2000 (leap)** — the two that separate people who memorised the rule from people who only remember "divisible by 4".
   - Complexity: **O(1)** — three divisions, no loop.

33. **Write a Program:** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 506 (ET: N/A)]*
   a) **Sample Output:**
   ```text
   1
   1 2
   1 2 3
   ```
   b) **Sample Output:**
   ```text
   Start
   Start
   Start
   Start
   ```

**a) Sample Output:**
   ```text
   1
   1 2
   1 2 3
   1 2 3 4
   ```
   **b) Write a C or C++ Program to print an array of five fruits.**

   Answer:

   (a) Number triangle of 4 rows
   ```c
   #include <stdio.h>

   int main(void) {
       int n = 4, i, j;
       for (i = 1; i <= n; i++) {
           for (j = 1; j <= i; j++)
               printf("%d ", j);
           printf("\n");
       }
       return 0;
   }
   ```

   (b) Array of five fruit names — an array of string pointers
   ```c
   #include <stdio.h>

   int main(void) {
       char *fruits[5] = {"Mango", "Banana", "Jackfruit", "Litchi", "Guava"};
       int i;

       printf("List of fruits:\n");
       for (i = 0; i < 5; i++)
           printf("%d. %s\n", i + 1, fruits[i]);
       return 0;
   }
   ```

   - `char *fruits[5]` is an array of five pointers, each pointing to a string literal. A 2-D form `char fruits[5][20]` would also work and allows the strings to be modified.

34. **Find the output of the following program including time and space complexity.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 542 (ET: MIST)]*
```cpp
#include<iostream>
int main(){
int n;
std::cout <<"Enter the number of terms for the fibonacci series: ";
std::cin >> n;
int first = 0, second =1;
if (n>=1){
std::cout <<"Fibonacci Series:"<< first;
if(n>=2){
std::cout<< second;
}
for(int i=2;i<n ;i++){
int next = first + second;
std::cout<<","<<next;
first = second;
second = next;
}
}
std::cout<<std::endl;
return 0;
}
```

```cpp
#include<iostream>
int main(){
int n;
std::cout <<"Enter the number of terms for the fibonacci series: ";
std::cin >> n;
int first = 0, second =1;
if (n>=1){
std::cout <<"Fibonacci Series:"<< first;
if(n>=2){
std::cout<< second;
}
for(int i=2;i<n ;i++){
int next = first + second;
std::cout<<","<<next;
first = second;
second = next;
}
}
std::cout<<std::endl;
return 0;
}
```

    Answer: The program prints the first `n` Fibonacci numbers.

    Output for input `n = 7`
    ```
    Enter the number of terms for the fibonacci series: 7
    Fibonacci Series:01,1,2,3,5,8
    ```

    Trace
    - `first = 0` and `second = 1` are printed first, with no comma between them — note the formatting quirk, `01` appears joined.
    - The loop then runs for `i = 2` to `6`, printing `,1 ,2 ,3 ,5 ,8`.
    - Other cases: `n = 0` prints only the prompt; `n = 1` prints `0`; `n = 2` prints `01`.

    Complexity
    - Time complexity `O(n)` — the loop runs `n − 2` times with constant work each pass.
    - Space complexity `O(1)` — only `first`, `second` and `next` are stored, regardless of `n`. Nothing is saved in an array.

35. **Write a program find prime number between 1 to 100?** *[NPCBL Executive Trainee (Software) 26.05.2023 compact it 499 (ET: IBA)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int i, j, isPrime;

          printf("Prime numbers between 1 and 100:\n");
          for (i = 2; i <= 100; i++) {         /* start at 2 */
              isPrime = 1;
              for (j = 2; j * j <= i; j++)
                  if (i % j == 0) { isPrime = 0; break; }
              if (isPrime)
                  printf("%d ", i);
          }
          printf("\n");
          return 0;
      }
   ```

   Output
   ```
      Prime numbers between 1 and 100:
      2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 53 59 61 67 71 73 79 83 89 97
   ```

   **There are exactly 25 primes below 100** — a number worth memorising, because MCQs ask for it directly.

   The 25 primes, grouped for easy recall
   ```
      1-10   :  2  3  5  7            (4 primes)
      11-20  : 11 13 17 19            (4)
      21-30  : 23 29                  (2)
      31-40  : 31 37                  (2)
      41-50  : 41 43 47               (3)
      51-60  : 53 59                  (2)
      61-70  : 61 67                  (2)
      71-80  : 71 73 79               (3)
      81-90  : 83 89                  (2)
      91-100 : 97                     (1)
                                      ---
                                       25
   ```

   Why the loop starts at 2
   - **1 is not prime.** A prime must have *exactly two* distinct divisors; 1 has only one. (And 2 is the only **even** prime.)

   Why `j * j <= i` is enough
   ```
      If i = a x b with both a, b > sqrt(i), then a x b > i -
      impossible. So one factor is always <= sqrt(i), and
      checking that far is enough.

      For i = 97 the loop only tests j = 2..9, because 10x10 > 97.
   ```

   Points to note
   - Complexity: **O(n√n)**, which for n = 100 is trivial. For much larger limits the **Sieve of Eratosthenes** is the right tool.
   - A common trap: writing `for (i = 1; ...)` makes the program print 1 as prime, which is wrong.

36. **Write a C program sum of 1 to 100.** *[Mongla Port Authority Assistant Programmer 2023 compact it 571 (ET: N/A)]*

   Answer:

   **Method 1 — the loop**
   ```c
      #include <stdio.h>

      int main(void) {
          int i, sum = 0;

          for (i = 1; i <= 100; i++)
              sum += i;

          printf("Sum of 1 to 100 = %d\n", sum);
          return 0;
      }
   ```
   ```
      Sum of 1 to 100 = 5050
   ```

   Dry run of the first and last few steps

   | i | sum before | sum after |
   |---|---|---|
   | 1 | 0 | 1 |
   | 2 | 1 | 3 |
   | 3 | 3 | 6 |
   | … | … | … |
   | 99 | 4950 | 4950 + 99 = 5049 |
   | 100 | 5049 | **5050** |

   **Method 2 — the formula, O(1)**
   ```
      Sum of 1 to n  =  n(n + 1) / 2

      For n = 100 :  100 x 101 / 2  =  10100 / 2  =  5050
   ```
   ```c
      int n = 100;
      int sum = n * (n + 1) / 2;       /* no loop at all */
   ```

   Where the formula comes from — Gauss's trick
   ```
      Write the series forwards and backwards and add:

          1 +   2 +   3 + ... +  98 +  99 + 100
        100 +  99 +  98 + ... +   3 +   2 +   1
        ---------------------------------------
        101 + 101 + 101 + ... + 101 + 101 + 101

      That is 100 pairs, each summing to 101.

          2 x sum = 100 x 101
              sum = 100 x 101 / 2 = 5050
   ```

   Comparison

   | Method | Time | Steps for n = 100 | Steps for n = 1,000,000 |
   |---|---|---|---|
   | Loop | **O(n)** | 100 | 1,000,000 |
   | Formula | **O(1)** | **1** | **1** |

   Points to note
   - The story goes that Carl Friedrich Gauss worked this out as a schoolboy when his teacher set the class to add 1 to 100 as busywork.
   - Related formulas worth knowing: sum of squares `n(n+1)(2n+1)/6`, sum of cubes `[n(n+1)/2]²`, sum of the first n odd numbers `n²`.

37. **Write a Program:** *[DESCO Assistant Engineer 20.05.2023 compact it 579 (ET: DESCO)]*
   **a) Sample Output:**
   ```text
   1
   1 2
   1 2 3
   1 2 3 4
   ```
   **b) Write a C or C++ Program to print an array of five fruits.**

   Answer:

   **(a) The number triangle**

   Reading the pattern
   ```
      row 1 :  1              1 number
      row 2 :  1 2            2 numbers
      row 3 :  1 2 3          3 numbers
      row 4 :  1 2 3 4        4 numbers

      RULE : row i prints 1 up to i
   ```
   ```c
      #include <stdio.h>

      int main(void) {
          int n = 4, i, j;

          for (i = 1; i <= n; i++) {        /* row number        */
              for (j = 1; j <= i; j++)      /* print 1 .. i      */
                  printf("%d ", j);
              printf("\n");
          }
          return 0;
      }
   ```
   ```
      1
      1 2
      1 2 3
      1 2 3 4
   ```

   | i | j runs | Line |
   |---|---|---|
   | 1 | 1 | `1` |
   | 2 | 1, 2 | `1 2` |
   | 3 | 1, 2, 3 | `1 2 3` |
   | 4 | 1 … 4 | `1 2 3 4` |

   **(b) An array of five fruit names**

   An array of **string pointers** — each element points to a string literal.
   ```c
      #include <stdio.h>

      int main(void) {
          char *fruits[5] = {"Mango", "Banana", "Jackfruit", "Litchi", "Guava"};
          int i;

          printf("Five fruits:\n");
          for (i = 0; i < 5; i++)
              printf("%d. %s\n", i + 1, fruits[i]);

          return 0;
      }
   ```
   ```
      Five fruits:
      1. Mango
      2. Banana
      3. Jackfruit
      4. Litchi
      5. Guava
   ```

   **The other way — a 2-D character array**
   ```c
      char fruits[5][20] = {"Mango", "Banana", "Jackfruit", "Litchi", "Guava"};
   ```

   | | `char *fruits[5]` | `char fruits[5][20]` |
   |---|---|---|
   | Memory | Five pointers to string literals | A fixed 5 × 20 block = 100 bytes |
   | Can the text be changed? | **No** — string literals are read-only | **Yes** |
   | Can a name be reassigned? | **Yes** — `fruits[0] = "Papaya";` | No — must use `strcpy` |
   | Length limit | None | 19 characters + the `\0` |

   Points to note
   - `%s` prints a whole string; `%c` prints one character. Mixing them up is a common slip.
   - Writing `fruits[0][0] = 'P';` with the **pointer** version is undefined behaviour and usually crashes, because string literals live in read-only memory.

38. **Write a program in any language that takes two matrices A and B as inputs ensure your code handles matrices of different dimensions—**
   **A) Find matrices C that is multiplication A and B.**
   **B) Find average in A and B.**
   **C) Max from matrices C** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 515 (ET: MIST)]*

   Answer: Matrix multiplication is possible only when the columns of A equal the rows of B, so that check comes first.

   ```c
   #include <stdio.h>

   int main(void) {
       int A[20][20], B[20][20], C[20][20];
       int m, n, p, q, i, j, k;
       int sumA = 0, sumB = 0, max;

       printf("Enter rows and columns of A: ");
       scanf("%d %d", &m, &n);
       printf("Enter rows and columns of B: ");
       scanf("%d %d", &p, &q);

       if (n != p) {                      // dimension check
           printf("Multiplication not possible: columns of A must equal rows of B\n");
           return 0;
       }

       printf("Enter elements of A:\n");
       for (i = 0; i < m; i++)
           for (j = 0; j < n; j++) { scanf("%d", &A[i][j]); sumA += A[i][j]; }

       printf("Enter elements of B:\n");
       for (i = 0; i < p; i++)
           for (j = 0; j < q; j++) { scanf("%d", &B[i][j]); sumB += B[i][j]; }

       // (A) multiplication
       for (i = 0; i < m; i++)
           for (j = 0; j < q; j++) {
               C[i][j] = 0;
               for (k = 0; k < n; k++)
                   C[i][j] += A[i][k] * B[k][j];
           }

       printf("Matrix C = A x B:\n");
       for (i = 0; i < m; i++) {
           for (j = 0; j < q; j++) printf("%d ", C[i][j]);
           printf("\n");
       }

       // (B) averages
       printf("Average of A = %.2f\n", (float)sumA / (m * n));
       printf("Average of B = %.2f\n", (float)sumB / (p * q));

       // (C) maximum of C
       max = C[0][0];
       for (i = 0; i < m; i++)
           for (j = 0; j < q; j++)
               if (C[i][j] > max) max = C[i][j];
       printf("Maximum element of C = %d\n", max);

       return 0;
   }
   ```

   - Matrix C has dimensions `m × q`.
   - Time complexity `O(m × n × q)` for the multiplication, which dominates the `O(m×n)` average and `O(m×q)` maximum scans.

39. **Write a function to find the smallest element from an array.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 492 (ET: N/A)]*

   Answer:

   ```c
      #include <stdio.h>

      int findSmallest(int a[], int n) {
          int i, min = a[0];              /* start with the FIRST element */
          for (i = 1; i < n; i++)
              if (a[i] < min)
                  min = a[i];
          return min;
      }

      int main(void) {
          int a[] = {45, 12, 78, 3, 56, 91};
          int n = sizeof(a) / sizeof(a[0]);

          printf("Smallest element = %d\n", findSmallest(a, n));
          return 0;
      }
   ```

   ```
      Smallest element = 3
   ```

   Dry run on `{45, 12, 78, 3, 56, 91}`

   | i | a[i] | a[i] < min? | min after |
   |---|---|---|---|
   | init | — | — | **45** |
   | 1 | 12 | **Yes** | **12** |
   | 2 | 78 | No | 12 |
   | 3 | 3 | **Yes** | **3** |
   | 4 | 56 | No | 3 |
   | 5 | 91 | No | **3** |

   **Why `min = a[0]` and not a large constant**
   ```
      Some people write :   int min = 999999;

      That breaks the moment the array contains a value larger
      than 999999 - the function then returns 999999, which is
      not even in the array.

      Starting with a[0] is ALWAYS correct, whatever the values,
      because a[0] is guaranteed to be a real element.
   ```

   Complexity
   ```
      Comparisons : n - 1
      Time        : O(n)   - optimal; you must see every element
      Space       : O(1)
   ```

   Finding the minimum **and** its position
   ```c
      void findMinAndIndex(int a[], int n, int *min, int *pos) {
          *min = a[0];  *pos = 0;
          for (int i = 1; i < n; i++)
              if (a[i] < *min) { *min = a[i]; *pos = i; }
      }
   ```
   - When a function must return **two** values, pointers are the C way to do it.

   Points to note
   - The function needs `n` as a separate parameter because an **array parameter decays into a pointer** in C — inside the function, `sizeof(a)` gives the size of a pointer, not of the array.
   - The same loop with `>` instead of `<` finds the **largest** element.

40. **Suppose you have an array. The array contains elements from 0 to 10. This array also contains 0. To replace these 0s, write a program in C/C++ language.** *[BTCL Assistant Manager (Technical) 2023 compact it 593 (ET: BUET)]*

Answer: The array should hold 1 to 10 once each, but some entries were replaced by 0. The missing values are found by marking which numbers are present, then the zeros are filled with the missing ones.

    ```c
    #include <stdio.h>

    int main(void) {
        int a[10] = {3, 0, 1, 7, 5, 0, 2, 10, 6, 4};
        int present[11] = {0};
        int i, j = 1;

        for (i = 0; i < 10; i++)          // mark what is already present
            if (a[i] != 0) present[a[i]] = 1;

        for (i = 0; i < 10; i++) {        // fill each zero with a missing value
            if (a[i] == 0) {
                while (j <= 10 && present[j]) j++;
                a[i] = j;
                present[j] = 1;
            }
        }

        printf("Restored array: ");
        for (i = 0; i < 10; i++) printf("%d ", a[i]);
        return 0;
    }
    ```

    - Sample output: `3 8 1 7 5 9 2 10 6 4` — the missing values 8 and 9 fill the two zeros in order.
    - If exactly one zero exists, the simpler `sum` trick works: the missing number is `55 − (current sum)`.
    - Time complexity `O(n)`, space `O(n)` for the marker array.

41. **Write a function int equilibrium (int[] arr, int n); that given a sequence arr[] of size n, returns an equilibrium index (if any) or -1 if no equilibrium indexes exist. The equilibrium index of an array is an index such that the sum of elements at lower indexes is equal to the sum of elements at higher indexes. Foe example:** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 455 (ET: BUET)]*
   **Input: A[] = {-7, 1, 5, 2, -4, 3, 0}**
   **Output: 3**
   **3 is an equilibrium index, because: A[0] + A[1] + A[2] = A[4] + A[5] + A[6]**
   **Input: A[] = {1, 2, 3}**
   **Output: -1**

   Answer: Compute the total sum once, then sweep left to right keeping a running left sum. At each index the right sum is `total − leftSum − arr[i]`.

   ```c
   #include <stdio.h>

   int equilibrium(int arr[], int n) {
       int i, total = 0, leftSum = 0;

       for (i = 0; i < n; i++)
           total += arr[i];              // total sum, one pass

       for (i = 0; i < n; i++) {
           total -= arr[i];              // total now holds the right sum
           if (leftSum == total)
               return i;
           leftSum += arr[i];            // include arr[i] on the left for the next step
       }
       return -1;                        // no equilibrium index found
   }

   int main(void) {
       int a[] = {-7, 1, 5, 2, -4, 3, 0};
       int b[] = {1, 2, 3};
       printf("%d\n", equilibrium(a, 7));   // 3
       printf("%d\n", equilibrium(b, 3));   // -1
       return 0;
   }
   ```

   Verification for the first array
   - Total sum = `−7 + 1 + 5 + 2 − 4 + 3 + 0 = 0`
   - At `i = 3`: left sum = `−7 + 1 + 5 = −1`, right sum = `−4 + 3 + 0 = −1`. They match, so 3 is returned.

   - Time complexity `O(n)` — two single passes. Space `O(1)`.
   - The brute-force method of recomputing both sums for every index would cost `O(n²)`.

42. **Write a C program to print the following pattern:**
```text
0
010
01010

```
*[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 457 (ET: BUET)]*

   Answer: Each row grows by two characters, and the digits alternate between 0 and 1 starting with 0.

   Reading the pattern
   ```
      row 1 :  0              1 character   = 2(1) - 1
      row 2 :  010            3 characters  = 2(2) - 1
      row 3 :  01010          5 characters  = 2(3) - 1

      RULE : row i has (2i - 1) characters.
             Column j is 0 when j is ODD, 1 when j is EVEN.
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int n = 3, i, j;

          for (i = 1; i <= n; i++) {
              for (j = 1; j <= 2 * i - 1; j++)          /* 1, 3, 5 chars */
                  printf("%d", j % 2 == 1 ? 0 : 1);     /* odd j -> 0    */
              printf("\n");
          }
          return 0;
      }
   ```

   Output
   ```
      0
      010
      01010
   ```

   Checking each row

   | Row i | 2i − 1 | j values | j odd/even | Printed |
   |---|---|---|---|---|
   | 1 | 1 | 1 | odd | `0` |
   | 2 | 3 | 1, 2, 3 | odd, even, odd | `010` |
   | 3 | 5 | 1 … 5 | o,e,o,e,o | `01010` |

   The same thing with a toggling variable
   ```c
      for (i = 1; i <= n; i++) {
          int val = 0;                      /* every row starts with 0 */
          for (j = 1; j <= 2 * i - 1; j++) {
              printf("%d", val);
              val = !val;                   /* flip for the next column */
          }
          printf("\n");
      }
   ```

   **Compare with the other common alternating pattern**
   ```
      THIS question :  depends on j only       ->  0 / 010 / 01010
         printf("%d", j % 2 == 1 ? 0 : 1);

      Floyd-style   :  depends on (i + j)      ->  1 / 01 / 101 / 0101
         printf("%d", (i + j) % 2 == 0 ? 1 : 0);

      The difference is whether the starting digit changes
      from row to row. Here it does not - every row starts at 0.
   ```

   Points to note
   - Complexity: the characters printed total `1 + 3 + 5 + … + (2n−1) = n²`, so **O(n²)**.
   - **The method for every pattern**: write the row index beside each line, count the characters per row (that gives the inner loop's limit), then work out what decides each character (that gives what goes inside).

43. **Write a C code that show factorial of a number.** *[BITAC Assistant Programmer 27.10.2023 compact it 561 (ET: BUTEX)]*

   Answer:

   What factorial means
   ```
      n!  =  n x (n-1) x (n-2) x ... x 2 x 1

      5!  =  5 x 4 x 3 x 2 x 1  =  120
      0!  =  1   (by definition)
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i;
          unsigned long long fact = 1;       /* must start at 1, not 0 */

          printf("Enter a number: ");
          scanf("%d", &n);

          if (n < 0) {
              printf("Factorial is not defined for negative numbers\n");
              return 0;
          }

          for (i = 1; i <= n; i++)
              fact *= i;

          printf("Factorial of %d = %llu\n", n, fact);
          return 0;
      }
   ```

   Dry run for `n = 5`

   | i | fact = fact × i | fact |
   |---|---|---|
   | start | — | **1** |
   | 1 | 1 × 1 | 1 |
   | 2 | 1 × 2 | 2 |
   | 3 | 2 × 3 | 6 |
   | 4 | 6 × 4 | 24 |
   | 5 | 24 × 5 | **120** |

   ```
      Enter a number: 5
      Factorial of 5 = 120
   ```
   ```
      Enter a number: 0
      Factorial of 0 = 1       <- the loop never runs, so fact stays 1.
                                  This is WHY fact must start at 1.
   ```

   The recursive version
   ```c
      unsigned long long factorial(int n) {
          if (n == 0 || n == 1) return 1;      /* base case */
          return n * factorial(n - 1);         /* n! = n x (n-1)! */
      }
   ```

   | | Iterative | Recursive |
   |---|---|---|
   | Time | O(n) | O(n) |
   | Space | **O(1)** | **O(n)** — one stack frame per call |
   | Risk | None | Stack overflow for very large n |

   **Overflow limits — the most important practical point**

   | Type | Largest safe n | Reason |
   |---|---|---|
   | `int` (32-bit) | **12** | 13! = 6,227,020,800 does not fit |
   | `long long` (64-bit) | **20** | 21! does not fit |

   Points to note
   - Always use `unsigned long long` and print it with **`%llu`**. Using `%d` with a `long long` prints garbage.
   - `0! = 1` is not a quirk — it is what makes formulas like `nCr = n! / (r!(n−r)!)` work when r = 0.

44. **Write a C Program to delete duplicate element from array.** *[BEPZA Programmer 03.11.2023 compact it 561 (ET: N/A)]*

Answer:

    ```c
    #include <stdio.h>

    int removeDuplicates(int a[], int n) {
        int i, j, k;
        for (i = 0; i < n; i++) {
            for (j = i + 1; j < n; ) {
                if (a[j] == a[i]) {
                    for (k = j; k < n - 1; k++)   // shift the rest left
                        a[k] = a[k + 1];
                    n--;                          // array is now one shorter
                } else {
                    j++;
                }
            }
        }
        return n;                                 // new size
    }

    int main(void) {
        int a[] = {10, 20, 10, 30, 20, 40, 30};
        int n = 7, i;

        n = removeDuplicates(a, n);

        printf("Array after removing duplicates: ");
        for (i = 0; i < n; i++) printf("%d ", a[i]);
        return 0;
    }
    ```

    - Output: `10 20 30 40`, with the new size 4.
    - Note that `j` is not incremented after a deletion, because the shifted element now sits at index `j` and must also be checked.
    - Time complexity `O(n²)`. If the array is sorted first, a single pass removes duplicates and the total cost drops to `O(n log n)`.

45. **Given two integers A and B as input write a program to compute the least common multiple of A and B.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 436 (ET: BIBM)]*

   Answer: The fastest route to the **LCM** is through the **GCD**, using the identity
   ```
      LCM(a, b)  x  GCD(a, b)  =  a x b

      ->  LCM(a, b)  =  (a x b) / GCD(a, b)
   ```

   ```c
      #include <stdio.h>

      int gcd(int a, int b) {
          while (b != 0) {                 /* Euclid's algorithm */
              int temp = b;
              b = a % b;
              a = temp;
          }
          return a;
      }

      int main(void) {
          int a, b;
          long long lcm;

          printf("Enter two integers: ");
          scanf("%d %d", &a, &b);

          lcm = (long long)(a / gcd(a, b)) * b;   /* divide FIRST */

          printf("GCD = %d\n", gcd(a, b));
          printf("LCM = %lld\n", lcm);
          return 0;
      }
   ```

   Worked example — `a = 12, b = 18`
   ```
      GCD by Euclid :
         gcd(12, 18) -> gcd(18, 12) -> gcd(12, 6) -> gcd(6, 0) = 6

      LCM = 12 x 18 / 6 = 216 / 6 = 36

      Check : 36 is divisible by 12 (3x) and by 18 (2x),
              and no smaller number is.    ✓
   ```

   The Euclid loop, step by step

   | Pass | a | b | a % b | next a | next b |
   |---|---|---|---|---|---|
   | 1 | 12 | 18 | 12 | 18 | 12 |
   | 2 | 18 | 12 | 6 | 12 | 6 |
   | 3 | 12 | 6 | 0 | 6 | **0** → stop |

   **Why divide before multiplying**
   ```
      WRONG :  lcm = (a * b) / gcd(a, b);

               a * b is computed FIRST. For a = b = 100000 that
               is 10^10, which OVERFLOWS a 32-bit int before the
               division ever happens.

      RIGHT :  lcm = (a / gcd(a, b)) * b;

               a / gcd is always exact (gcd divides a), and the
               intermediate value stays small.
   ```

   The naive alternative, for comparison
   ```c
      int lcm = (a > b) ? a : b;
      while (1) {
          if (lcm % a == 0 && lcm % b == 0) break;
          lcm++;
      }
   ```
   - Correct, but it may loop millions of times. The GCD method is **O(log min(a,b))**.

   Points to note
   - The identity `LCM × GCD = a × b` holds for **two** numbers only. For three or more, apply it pairwise: `lcm(a,b,c) = lcm(lcm(a,b), c)`.
   - If either number is 0, LCM is undefined (and the code would divide by zero), so a defensive version checks for that first.

46. **(খ) এমন একটি C program লিখুন যা একটি array তৈরি করে কতগুলো ডেটা রাখবে, তারপর ফলাফল হিসেবে ডেটাগুলোকে বিপরীত দিক থেকে print করবে।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 600 (ET: N/A)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int a[100], n, i;

          printf("How many elements? ");
          scanf("%d", &n);

          printf("Enter %d elements: ", n);
          for (i = 0; i < n; i++)
              scanf("%d", &a[i]);

          printf("Elements in reverse order: ");
          for (i = n - 1; i >= 0; i--)        /* start at the LAST index */
              printf("%d ", a[i]);
          printf("\n");

          return 0;
      }
   ```

   ```
      How many elements? 5
      Enter 5 elements: 10 20 30 40 50
      Elements in reverse order: 50 40 30 20 10
   ```

   **কেন `i = n - 1` থেকে শুরু**
   ```
      C-তে array index 0 থেকে শুরু হয় :

         a[0]  a[1]  a[2]  a[3]  a[4]
          10    20    30    40    50
                                   ^
                      শেষ উপাদানের index = n - 1 = 4 , n নয়

      `a[n]` লিখলে array-র সীমার বাইরে চলে যাবে - এটি
      undefined behaviour, এবং C কোনো সতর্কবার্তাও দেবে না।
   ```

   Dry run — n = 5

   | i | a[i] | ছাপা হলো |
   |---|---|---|
   | 4 | 50 | `50` |
   | 3 | 40 | `40` |
   | 2 | 30 | `30` |
   | 1 | 20 | `20` |
   | 0 | 10 | `10` |
   | −1 | — | লুপ শেষ |

   **Array-টিকে সত্যিই উল্টে দিতে চাইলে** (শুধু উল্টো করে ছাপা নয়)
   ```c
      int start = 0, end = n - 1, temp;
      while (start < end) {
          temp     = a[start];
          a[start] = a[end];
          a[end]   = temp;
          start++;
          end--;
      }
      /* এখন a নিজেই উল্টে গেছে */
   ```
   - দুই প্রান্ত থেকে এগিয়ে এসে অদলবদল করা হয়, তাই মাত্র **n/2** বার swap লাগে। সব উপাদান ঘুরিয়ে দিলে array আবার আগের অবস্থায় ফিরে যেত।

   Points to note
   - জটিলতা: **O(n)** সময়, **O(1)** জায়গা।
   - এখানে array-র আকার 100 ধরা হয়েছে। ব্যবহারকারী 100-এর বেশি দিলে **buffer overflow** হবে, তাই বাস্তব প্রোগ্রামে `if (n > 100) ...` যাচাই বা `malloc()` ব্যবহার করা উচিত।

47. **(খ) প্রথম দশটি Fibonacci number প্রদর্শনের জন্য একটি C program লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 601 (ET: N/A)]*

   Answer:

   Fibonacci-র নিয়ম
   ```
      F(0) = 0 ,  F(1) = 1
      F(n) = F(n-1) + F(n-2)

      অর্থাৎ প্রতিটি সংখ্যা তার আগের দুটি সংখ্যার যোগফল।
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int i, first = 0, second = 1, next;

          printf("First 10 Fibonacci numbers:\n");
          printf("%d %d ", first, second);      /* প্রথম দুটি আলাদাভাবে */

          for (i = 3; i <= 10; i++) {
              next = first + second;
              printf("%d ", next);
              first  = second;                  /* এক ধাপ এগোও */
              second = next;
          }
          printf("\n");
          return 0;
      }
   ```

   Output
   ```
      First 10 Fibonacci numbers:
      0 1 1 2 3 5 8 13 21 34
   ```

   Dry run

   | i | next = first + second | ছাপা হলো | first | second |
   |---|---|---|---|---|
   | শুরু | — | 0, 1 | 0 | 1 |
   | 3 | 0 + 1 = 1 | **1** | 1 | 1 |
   | 4 | 1 + 1 = 2 | **2** | 1 | 2 |
   | 5 | 1 + 2 = 3 | **3** | 2 | 3 |
   | 6 | 2 + 3 = 5 | **5** | 3 | 5 |
   | 7 | 3 + 5 = 8 | **8** | 5 | 8 |
   | 8 | 5 + 8 = 13 | **13** | 8 | 13 |
   | 9 | 8 + 13 = 21 | **21** | 13 | 21 |
   | 10 | 13 + 21 = 34 | **34** | 21 | 34 |

   আরও পরিচ্ছন্ন একটি সংস্করণ
   ```c
      long long a = 0, b = 1, next;
      for (int i = 0; i < 10; i++) {
          printf("%lld ", a);
          next = a + b;
          a = b;
          b = next;
      }
   ```
   - এখানে প্রথম দুটি সংখ্যা আলাদা করে ছাপতে হয় না — লুপই সব সামলায়।

   Recursive সংস্করণ ও তার সমস্যা
   ```c
      int fib(int n) {
          if (n <= 1) return n;
          return fib(n-1) + fib(n-2);
      }
   ```
   ```
      এটি সহজ দেখায়, কিন্তু জটিলতা O(2^n) -
      একই মান বারবার হিসাব হয়।

      fib(5) গণনায় fib(3) দুবার, fib(2) তিনবার হিসাব হয়।
      n = 50 হলে ২০০ কোটিরও বেশি কল লাগে - মিনিটের পর মিনিট।

      Iterative সংস্করণ O(n) - সঙ্গে সঙ্গে উত্তর দেয়।
   ```

   Points to note
   - Fibonacci খুব দ্রুত বড় হয় — **F(47) ৩২-বিট `int`-এ আর আঁটে না**। তাই `long long` ব্যবহার করা নিরাপদ।
   - পরপর দুটি Fibonacci সংখ্যার অনুপাত **সোনালি অনুপাত (golden ratio) ≈ 1.618**-এর দিকে এগোয়।

48. **Write a C program: x - \frac{x^3}{3} + \frac{x^5}{5} - \dots** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 650 (ET: BUET)]*

   Answer: This is the **arctan series** (the Gregory–Leibniz series). The denominators are **odd numbers**, not factorials, and the signs alternate.
   ```
      arctan(x)  =  x  -  x^3/3  +  x^5/5  -  x^7/7  + ...
                          ^^^^^      ^^^^^
                       denominator is 3, not 3!
   ```

   ```c
      #include <stdio.h>
      #include <math.h>

      int main(void) {
          float x, sum = 0;
          int i, n, sign = 1, power = 1;

          printf("Enter x and number of terms n: ");
          scanf("%f %d", &x, &n);

          for (i = 1; i <= n; i++) {
              sum += sign * pow(x, power) / power;
              sign  = -sign;                /* flip + / -          */
              power += 2;                   /* 1, 3, 5, 7, ...     */
          }

          printf("Sum of the series = %.6f\n", sum);
          return 0;
      }
   ```

   Dry run for `x = 1, n = 5`

   | i | sign | power | term = sign · x^p / p | sum |
   |---|---|---|---|---|
   | 1 | + | 1 | +1/1 = +1.00000 | **1.00000** |
   | 2 | − | 3 | −1/3 = −0.33333 | 0.66667 |
   | 3 | + | 5 | +1/5 = +0.20000 | 0.86667 |
   | 4 | − | 7 | −1/7 = −0.14286 | 0.72381 |
   | 5 | + | 9 | +1/9 = +0.11111 | **0.83492** |

   ```
      True value of arctan(1) = pi/4 = 0.785398...
   ```

   **A famous use — computing π**
   ```
      arctan(1) = pi / 4

      So :  pi = 4 x (1 - 1/3 + 1/5 - 1/7 + 1/9 - ...)

      But this converges VERY slowly - about 500 terms are
      needed for just 2 correct decimal places. It is famous
      for its elegance, not its speed.
   ```

   Avoiding `pow()` with a recurrence
   ```c
      float term = x, x2 = x * x;
      sum = 0;
      for (i = 1; i <= n; i++) {
          sum += sign * term / (2 * i - 1);
          term *= x2;                     /* x^1 -> x^3 -> x^5 ... */
          sign = -sign;
      }
   ```
   - This replaces a `pow()` call per term with one multiplication, making the program **O(n)** instead of O(n log n), and it avoids `pow()`'s rounding error.

   Points to note
   - **Do not confuse this with the `sin x` series**, which looks similar but has **factorials** in the denominators: `x − x³/3! + x⁵/5! − …`. Here it is just 3, 5, 7.
   - The series only converges for **|x| ≤ 1**. For larger x it diverges and the program returns nonsense.
   - Compile with **`-lm`** when using `math.h`.

49. **C program to find sum of odd numbers from 1 to n.** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 656 (ET: N/A)]*

   Answer:

   The logic
   - Start at 1 (the first odd number) and step by **2**, so every value visited is odd. No `if` test is needed.

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i, sum = 0;

          printf("Enter n: ");
          scanf("%d", &n);

          for (i = 1; i <= n; i += 2)      /* 1, 3, 5, 7, ... */
              sum += i;

          printf("Sum of odd numbers from 1 to %d = %d\n", n, sum);
          return 0;
      }
   ```

   Dry run for `n = 10`

   | Step | i | sum before | sum after |
   |---|---|---|---|
   | 1 | 1 | 0 | **1** |
   | 2 | 3 | 1 | **4** |
   | 3 | 5 | 4 | **9** |
   | 4 | 7 | 9 | **16** |
   | 5 | 9 | 16 | **25** |
   | — | 11 | loop ends (11 > 10) | **25** |

   ```
      Enter n: 10
      Sum of odd numbers from 1 to 10 = 25
   ```

   **A beautiful property — the answer is always a perfect square**
   ```
      1                   = 1  = 1^2
      1 + 3               = 4  = 2^2
      1 + 3 + 5           = 9  = 3^2
      1 + 3 + 5 + 7       = 16 = 4^2
      1 + 3 + 5 + 7 + 9   = 25 = 5^2

      The sum of the first k odd numbers is exactly  k^2.
   ```
   Seen as a picture:
   ```
      * . . . .      Each new odd number adds an L-shaped
      * * . . .      border to a square, turning a k x k
      * * * . .      square into a (k+1) x (k+1) square.
      * * * * .      The added border has 2k + 1 cells -
      * * * * *      which is the next odd number.
   ```

   So the whole program collapses to **O(1)**
   ```c
      int k = (n + 1) / 2;        /* how many odd numbers up to n */
      sum = k * k;
   ```
   ```
      n = 10 :  k = 5 ,  sum = 25   ✓
      n = 9  :  k = 5 ,  sum = 25   ✓  (same, since 10 is even)
   ```

   Points to note
   - The companion result for **even** numbers up to n is `k(k+1)` where `k = n/2`.
   - Writing the closed formula alongside the loop shows you understand the mathematics, which earns more than the loop alone.

50. **Determine whwther a given number is prime or not?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 682 (ET: N/A)]*

   Answer:

   What makes a number prime
   - It must be **greater than 1** and divisible **only by 1 and itself**. So 1 is not prime, 2 is the only even prime, and 4, 6, 8, 9 … are composite.

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i, isPrime = 1;

          printf("Enter a number: ");
          scanf("%d", &n);

          if (n < 2)
              isPrime = 0;                     /* 0, 1 and negatives are not prime */
          else
              for (i = 2; i * i <= n; i++)     /* test up to sqrt(n) */
                  if (n % i == 0) { isPrime = 0; break; }

          if (isPrime) printf("%d is a prime number\n", n);
          else         printf("%d is NOT a prime number\n", n);

          return 0;
      }
   ```

   Dry run for `n = 29`

   | i | i × i | i×i ≤ 29? | 29 % i | Action |
   |---|---|---|---|---|
   | 2 | 4 | Yes | 1 | continue |
   | 3 | 9 | Yes | 2 | continue |
   | 4 | 16 | Yes | 1 | continue |
   | 5 | 25 | Yes | 4 | continue |
   | 6 | 36 | **No** | — | loop ends → **PRIME** |

   Dry run for `n = 91` (a number that *looks* prime)

   | i | 91 % i | Action |
   |---|---|---|
   | 2 | 1 | continue |
   | 3 | 1 | continue |
   | 4 | 3 | continue |
   | 5 | 1 | continue |
   | 6 | 1 | continue |
   | **7** | **0** | **divisor found → NOT prime** (91 = 7 × 13) |

   **Why testing up to √n is enough**
   ```
      If n = a x b and BOTH a > sqrt(n) and b > sqrt(n),
      then a x b > n - which is impossible.

      So at least one factor is always <= sqrt(n).

      For n = 10000, that means testing 100 numbers instead
      of 10000 - a hundredfold saving.
   ```

   An even faster version
   ```c
      if (n < 2)      return 0;
      if (n == 2)     return 1;
      if (n % 2 == 0) return 0;              /* all other evens rejected */
      for (int i = 3; i * i <= n; i += 2)    /* only ODD divisors */
          if (n % i == 0) return 0;
      return 1;
   ```

   Points to note
   - Use **`i * i <= n`**, not `i <= sqrt(n)`. Calling `sqrt()` every iteration is slower and mixes floating-point rounding into an integer problem.
   - Complexity: **O(√n)** time, **O(1)** space.

51. **Find the most significant number in an array of N elements.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 683 (ET: N/A)]*

   Answer: "Most significant" here means the **largest value** in the array.

   ```c
      #include <stdio.h>

      int main(void) {
          int a[100], n, i, max;

          printf("Enter number of elements: ");
          scanf("%d", &n);

          printf("Enter %d elements: ", n);
          for (i = 0; i < n; i++)
              scanf("%d", &a[i]);

          max = a[0];                      /* assume the first is largest */
          for (i = 1; i < n; i++)
              if (a[i] > max)
                  max = a[i];

          printf("Largest (most significant) element = %d\n", max);
          return 0;
      }
   ```

   Sample run
   ```
      Enter number of elements: 6
      Enter 6 elements: 34 7 92 15 68 23
      Largest (most significant) element = 92
   ```

   Dry run

   | i | a[i] | a[i] > max? | max after |
   |---|---|---|---|
   | init | — | — | **34** |
   | 1 | 7 | No | 34 |
   | 2 | 92 | **Yes** | **92** |
   | 3 | 15 | No | 92 |
   | 4 | 68 | No | 92 |
   | 5 | 23 | No | **92** |

   **Why `max = a[0]` and not `max = 0`**
   ```
      Array of all negative numbers : {-5, -2, -9}

         max = 0  ->  nothing beats 0, so the answer is 0,
                      a value NOT IN THE ARRAY.     WRONG
         max = a[0] = -5  ->  -2 beats it, answer -2.  CORRECT
   ```

   Complexity
   ```
      Comparisons : n - 1
      Time        : O(n)   - and this is OPTIMAL. You cannot name
                             the largest element without looking
                             at every one of them.
      Space       : O(1)
   ```

   Points to note
   - If the question had meant the **most significant digit** of a number instead, the method is different — keep dividing by 10 until a single digit remains: `while (n >= 10) n /= 10;`. Read the wording carefully.
   - Sorting the array and taking the last element also works, but costs **O(n log n)** to answer a question that needs only **O(n)**.

52. **Determine even or odd numbers.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 684 (ET: N/A)]*

   Answer:

   The test
   - `n % 2` gives the remainder on division by 2. A remainder of **0 means even**, anything else means **odd**.

   **(a) For a single number**
   ```c
      #include <stdio.h>

      int main(void) {
          int n;
          printf("Enter a number: ");
          scanf("%d", &n);

          if (n % 2 == 0)
              printf("%d is EVEN\n", n);
          else
              printf("%d is ODD\n", n);

          return 0;
      }
   ```

   **(b) Separating all numbers from 1 to n**
   ```c
      #include <stdio.h>

      int main(void) {
          int n, i;
          printf("Enter n: ");
          scanf("%d", &n);

          printf("Even numbers: ");
          for (i = 2; i <= n; i += 2)       /* step by 2 - no test needed */
              printf("%d ", i);

          printf("\nOdd numbers:  ");
          for (i = 1; i <= n; i += 2)
              printf("%d ", i);
          printf("\n");

          return 0;
      }
   ```

   ```
      Enter n: 10
      Even numbers: 2 4 6 8 10
      Odd numbers:  1 3 5 7 9
   ```

   Two ways to write the loop

   | Method | Code | Work done |
   |---|---|---|
   | Test every number | `for (i=1;i<=n;i++) if (i%2==0) ...` | n iterations, half wasted |
   | **Step by 2** | `for (i=2;i<=n;i+=2) ...` | **n/2** iterations, none wasted |

   The bitwise alternative
   ```
      Every odd number has its LAST BIT set to 1 :

          8 = 1000  ->  last bit 0  ->  even
         15 = 1111  ->  last bit 1  ->  odd

      if (n & 1)   ->  odd
   ```
   - This is faster than `%` and **safer with negatives**: in C, `-7 % 2` is `-1`, so a test written as `if (n % 2 == 1)` would wrongly call −7 even. `n & 1` never has that problem.

   Points to note
   - Always write the test as **`if (n % 2 == 0)`** (checking for even), not `if (n % 2 == 1)`.
   - Complexity: **O(1)** for a single number, **O(n)** for the range.

53. **Print the following matrix using for loop.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 682 (ET: N/A)]*
```text
1
22
333
4444
55555
```

   Answer: Row `i` prints the **digit `i`**, exactly **`i` times**.

   Reading the pattern
   ```
      row 1 :  1          1 character,  the digit 1
      row 2 :  22         2 characters, the digit 2
      row 3 :  333        3 characters, the digit 3
      row 4 :  4444       4 characters, the digit 4
      row 5 :  55555      5 characters, the digit 5

      RULE :  row i  ->  print i , i times
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int n = 5, i, j;

          for (i = 1; i <= n; i++) {          /* row number    */
              for (j = 1; j <= i; j++)        /* i characters  */
                  printf("%d", i);            /* print i, NOT j */
              printf("\n");
          }
          return 0;
      }
   ```

   Output
   ```
      1
      22
      333
      4444
      55555
   ```

   Tracing the loops

   | i (row) | j runs | printed each time | Line |
   |---|---|---|---|
   | 1 | 1 | `1` | `1` |
   | 2 | 1, 2 | `2` | `22` |
   | 3 | 1, 2, 3 | `3` | `333` |
   | 4 | 1 … 4 | `4` | `4444` |
   | 5 | 1 … 5 | `5` | `55555` |

   **The one line that decides the pattern**
   ```
      printf("%d", i);    ->   1 / 22 / 333 / 4444    (this question)
      printf("%d", j);    ->   1 / 12 / 123 / 1234    (a different pattern)

      The inner loop CONTROLS HOW MANY characters;
      what is printed inside it decides WHICH character.
   ```

   Three variations of the same two loops

   | Printed inside | Result |
   |---|---|
   | `printf("%d", i)` | `1 / 22 / 333 / 4444` |
   | `printf("%d", j)` | `1 / 12 / 123 / 1234` |
   | `printf("*")` | `* / ** / *** / ****` |

   Points to note
   - Complexity: the total characters printed are `1+2+…+n = n(n+1)/2`, so **O(n²)**.
   - **The method for every pattern question**: write the row index beside each line, count the characters per row, then ask what is printed in each position. Those two answers give you the two loops.

54. **ইউজার হতে 10 টি integer data input করে যে data গুলো 5 দ্বারা বিভাজ্য তাদের গড় মান নির্ণয় এর একটি program লিখুন।** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 698 (ET: DPI)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int a[10], i, sum = 0, count = 0;
          float average;

          printf("Enter 10 integers: ");
          for (i = 0; i < 10; i++)
              scanf("%d", &a[i]);

          for (i = 0; i < 10; i++) {
              if (a[i] % 5 == 0) {         /* ৫ দ্বারা বিভাজ্য */
                  sum   += a[i];
                  count++;
              }
          }

          if (count == 0)
              printf("No number is divisible by 5\n");
          else {
              average = (float)sum / count;      /* cast অপরিহার্য */
              printf("Count = %d, Sum = %d\n", count, sum);
              printf("Average = %.2f\n", average);
          }
          return 0;
      }
   ```

   Dry run — ইনপুট `10 7 25 3 40 11 15 8 50 9`

   | i | a[i] | a[i] % 5 | বিভাজ্য? | sum | count |
   |---|---|---|---|---|---|
   | 0 | 10 | 0 | ✓ | 10 | 1 |
   | 1 | 7 | 2 | ✗ | 10 | 1 |
   | 2 | 25 | 0 | ✓ | 35 | 2 |
   | 3 | 3 | 3 | ✗ | 35 | 2 |
   | 4 | 40 | 0 | ✓ | 75 | 3 |
   | 5 | 11 | 1 | ✗ | 75 | 3 |
   | 6 | 15 | 0 | ✓ | 90 | 4 |
   | 7 | 8 | 3 | ✗ | 90 | 4 |
   | 8 | 50 | 0 | ✓ | 140 | 5 |
   | 9 | 9 | 4 | ✗ | **140** | **5** |

   ```
      Average = 140 / 5 = 28.00
   ```

   **দুটি জিনিস না করলে প্রোগ্রাম ভুল হবে**
   ```
      ১. count == 0 পরীক্ষা
         কোনো সংখ্যাই ৫ দ্বারা বিভাজ্য না হলে sum/count মানে
         শূন্য দিয়ে ভাগ - প্রোগ্রাম ক্র্যাশ করবে বা `inf`/`nan` দেবে।

      ২. (float) cast
         sum ও count দুটোই int, তাই cast ছাড়া C INTEGER DIVISION
         করবে।  142 / 5 = 28  (28.4 নয়) - দশমিক অংশ হারিয়ে যাবে।
   ```

   Points to note
   - **`0 % 5 == 0`**, তাই শূন্যও ৫ দ্বারা বিভাজ্য হিসেবে গণ্য হবে। প্রশ্নে কেবল ধনাত্মক গুণিতক চাইলে `a[i] != 0` শর্তটিও যোগ করুন।
   - আসলে array রাখার দরকারই নেই — input নেওয়ার সময়েই যোগ করে ফেলা যায়, তখন জায়গা **O(1)** হয়ে যায়। array রাখা হয়েছে কেবল প্রশ্নের ভাষা অনুসরণ করতে।
   - জটিলতা: **O(n)** সময়।

55. **Write a function in C/C++ that return kth largest number of an array. The function has three parameters array_name, size, k.** *[EGCB Assistant Engineer (CSE) 2022 compact it 714 (ET: BUET)]*

Answer: Sort the array in descending order and return the element at index `k − 1`.

    ```c
    #include <stdio.h>

    int kthLargest(int arr[], int size, int k) {
        int i, j, temp;

        if (k < 1 || k > size) return -1;        // invalid k

        for (i = 0; i < size - 1; i++)           // selection sort, descending
            for (j = i + 1; j < size; j++)
                if (arr[j] > arr[i]) {
                    temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
                }

        return arr[k - 1];                       // kth largest
    }

    int main(void) {
        int a[] = {12, 45, 7, 89, 23, 56};
        printf("3rd largest = %d\n", kthLargest(a, 6, 3));
        return 0;
    }
    ```

    - Sorted descending the array becomes `89, 56, 45, 23, 12, 7`, so the 3rd largest is `45`.
    - Time complexity `O(n²)` with this simple sort. Using a min-heap of size `k` reduces it to `O(n log k)`, and Quickselect gives `O(n)` on average.
    - Note this version modifies the caller's array; copying it first would preserve the original.

56. **Write a C/C++ program to find out the prime from 1 to N.** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 718 (ET: N/A)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i, j, isPrime;

          printf("Enter N: ");
          scanf("%d", &n);

          printf("Prime numbers from 1 to %d:\n", n);
          for (i = 2; i <= n; i++) {          /* 0 and 1 are not prime */
              isPrime = 1;                    /* assume prime */
              for (j = 2; j * j <= i; j++)
                  if (i % j == 0) {
                      isPrime = 0;
                      break;                  /* one divisor settles it */
                  }
              if (isPrime)
                  printf("%d ", i);
          }
          printf("\n");
          return 0;
      }
   ```

   ```
      Enter N: 30
      Prime numbers from 1 to 30:
      2 3 5 7 11 13 17 19 23 29
   ```

   Why each piece is there

   | Piece | Reason |
   |---|---|
   | `i = 2` | 0 and 1 are **not prime**; a prime needs exactly two distinct divisors |
   | `isPrime = 1` | The flag starts as "assume prime" and is cleared only if a divisor turns up |
   | `j * j <= i` | A factor larger than √i always pairs with one smaller than √i, so checking to √i is enough |
   | `break` | Once one divisor is found the answer is settled. Without `break` the loop still works, but wastes time |

   Tracing two numbers
   ```
      i = 15 :
         j = 2 : 15 % 2 = 1 , continue
         j = 3 : 15 % 3 = 0 -> isPrime = 0 , BREAK
         -> not prime

      i = 17 :
         j = 2 : 17 % 2 = 1
         j = 3 : 17 % 3 = 2
         j = 4 : 4x4 = 16 <= 17 , 17 % 4 = 1
         j = 5 : 5x5 = 25 > 17 -> loop ends, isPrime still 1
         -> PRIME
   ```

   Points to note
   - Complexity: **O(n√n)**. Each of the n numbers costs up to √n divisions.
   - For large N the **Sieve of Eratosthenes** is far better at **O(n log log n)** — instead of testing each number, it starts with all numbers marked prime and crosses out the multiples of each prime it finds.
   - There are **25 primes below 100** and **168 below 1000** — figures worth remembering for MCQs.

57. **Write a C/C++ program to find the reverse number of a number.** *[CAAB Programmer 2022 compact it 721 (ET: N/A)]*

   Answer:

   The logic
   ```
      Take the last digit of n , append it to rev , drop it from n.

         digit = n % 10          take the last digit
         rev   = rev * 10 + digit    shift rev left, put digit at the end
         n     = n / 10          remove the last digit
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int n, digit, rev = 0;

          printf("Enter a number: ");
          scanf("%d", &n);

          while (n != 0) {
              digit = n % 10;              /* last digit            */
              rev = rev * 10 + digit;      /* shift left and append */
              n /= 10;                     /* drop the last digit   */
          }

          printf("Reversed number = %d\n", rev);
          return 0;
      }
   ```

   Dry run for `n = 12345`

   | Pass | n | digit = n % 10 | rev = rev×10 + digit | n = n/10 |
   |---|---|---|---|---|
   | start | 12345 | — | **0** | — |
   | 1 | 12345 | 5 | 0×10 + 5 = **5** | 1234 |
   | 2 | 1234 | 4 | 5×10 + 4 = **54** | 123 |
   | 3 | 123 | 3 | 54×10 + 3 = **543** | 12 |
   | 4 | 12 | 2 | 543×10 + 2 = **5432** | 1 |
   | 5 | 1 | 1 | 5432×10 + 1 = **54321** | 0 → stop |

   ```
      Enter a number: 12345
      Reversed number = 54321
   ```

   **Why `rev * 10` is the whole trick**
   ```
      Multiplying by 10 shifts every existing digit one place to
      the LEFT, leaving a zero in the units place for the new digit.

         rev = 54      ->  rev * 10 = 540  ->  + 3  =  543
                                       ^              ^
                                   empty slot     new digit
   ```

   Two things to watch

   | Issue | What happens | Fix |
   |---|---|---|
   | **Negative input** | `n != 0` is true but `n % 10` is negative in C, giving a wrong result | `if (n < 0) { sign = -1; n = -n; }` then multiply back at the end |
   | **Overflow** | Reversing 2,147,483,647 overflows `int` | Use `long long`, or check `rev > INT_MAX/10` before each multiply |
   | **Trailing zeros** | 1200 reverses to 21, not 0021 | Expected — leading zeros have no meaning in a number |

   Points to note
   - Complexity: **O(d)** where d is the number of digits — about 10 passes even for a value in the billions.
   - The same loop answers the **palindrome** question: reverse the number and compare with the original. `121` reversed is `121`, so it is a palindrome.

58. **Write a C/C++ program to find the HCF.** *[CAAB Programmer 2022 compact it 721 (ET: N/A)]*

   Answer: `HCF` (Highest Common Factor) এবং `GCD` (Greatest Common Divisor) একই জিনিসের দুটি নাম। সবচেয়ে কার্যকর পদ্ধতি **Euclid's algorithm**।

   The rule
   ```
      gcd(a, b) = gcd(b, a mod b)      and      gcd(a, 0) = a

      Why : any number dividing both a and b also divides
            (a mod b), so the common divisors never change -
            but the numbers shrink very fast.
   ```

   ```c
      #include <stdio.h>

      int hcf(int a, int b) {
          while (b != 0) {
              int remainder = a % b;
              a = b;
              b = remainder;
          }
          return a;                     /* when b hits 0, a is the HCF */
      }

      int main(void) {
          int a, b;
          printf("Enter two numbers: ");
          scanf("%d %d", &a, &b);
          printf("HCF of %d and %d = %d\n", a, b, hcf(a, b));
          return 0;
      }
   ```

   Dry run for `a = 48, b = 18`

   | Pass | a | b | remainder = a % b | new a | new b |
   |---|---|---|---|---|---|
   | 1 | 48 | 18 | **12** | 18 | 12 |
   | 2 | 18 | 12 | **6** | 12 | 6 |
   | 3 | 12 | 6 | **0** | 6 | **0** → stop |

   ```
      Enter two numbers: 48 18
      HCF of 48 and 18 = 6
   ```

   The recursive one-liner
   ```c
      int hcf(int a, int b) {
          return (b == 0) ? a : hcf(b, a % b);
      }
   ```

   Comparing the methods

   | Method | How | Steps for a = 48, b = 18 |
   |---|---|---|
   | Naive | Try every number from 18 downwards | up to 18 |
   | Euclid by subtraction | Repeatedly subtract the smaller | 5 |
   | **Euclid by modulo** | `gcd(b, a % b)` | **3** |

   - For large numbers the gap is dramatic: with a near a million, the naive loop may take a million steps while Euclid takes about **30**.

   LCM comes free
   ```
      LCM(a, b) = (a x b) / HCF(a, b)

      LCM(48, 18) = 864 / 6 = 144
   ```

   Points to note
   - Complexity: **O(log min(a, b))**.
   - The function works whichever order the arguments arrive in. `hcf(18, 48)` simply wastes one pass turning itself into `hcf(48, 18)`.

59. **Write a C/C++ program to find the sum of digits.** *[CAAB Assistant Programmer (AP) 2022 compact it 725 (ET: N/A)]*

   Answer:

   The logic
   ```
      Repeatedly take the last digit with  n % 10 ,
      add it to the total, then remove it with  n / 10 .
      Stop when n reaches 0.
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int n, sum = 0;

          printf("Enter a number: ");
          scanf("%d", &n);

          if (n < 0) n = -n;               /* handle negative input */

          while (n != 0) {
              sum += n % 10;               /* add the last digit    */
              n /= 10;                     /* remove it             */
          }

          printf("Sum of digits = %d\n", sum);
          return 0;
      }
   ```

   Dry run for `n = 4567`

   | Pass | n | n % 10 | sum | n = n / 10 |
   |---|---|---|---|---|
   | 1 | 4567 | **7** | 7 | 456 |
   | 2 | 456 | **6** | 13 | 45 |
   | 3 | 45 | **5** | 18 | 4 |
   | 4 | 4 | **4** | **22** | 0 → stop |

   ```
      Enter a number: 4567
      Sum of digits = 22
   ```

   **Why the negative check matters**
   ```
      In C,  -4567 % 10  gives  -7 , not 7.

      Without `if (n < 0) n = -n;` the program would return -22
      for input -4567. Taking the absolute value first fixes it.
   ```

   The recursive version
   ```c
      int sumDigits(int n) {
          if (n == 0) return 0;
          return (n % 10) + sumDigits(n / 10);
      }
   ```
   ```
      sumDigits(4567)
         = 7 + sumDigits(456)
         = 7 + 6 + sumDigits(45)
         = 7 + 6 + 5 + sumDigits(4)
         = 7 + 6 + 5 + 4 + sumDigits(0)
         = 22
   ```

   Points to note
   - Complexity: **O(d)** time where d is the digit count, **O(1)** space for the loop (the recursive version uses **O(d)** stack).
   - A follow-up often asked is the **digital root** — keep summing until one digit remains (4567 → 22 → 4). There is a shortcut: for `n > 0` the digital root is **`1 + (n − 1) % 9`**.

60. **Write a program to find this is Leap year or not, using function.** *[BKSP Assistant Programmer 03.12.2022 compact it 729 (ET: N/A)]*

   Answer:

   ```c
      #include <stdio.h>

      int isLeapYear(int year) {
          if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))
              return 1;                    /* leap year     */
          return 0;                        /* not a leap year */
      }

      int main(void) {
          int year;

          printf("Enter a year: ");
          scanf("%d", &year);

          if (isLeapYear(year))
              printf("%d is a Leap Year\n", year);
          else
              printf("%d is NOT a Leap Year\n", year);

          return 0;
      }
   ```

   Reading the condition
   ```
      ( year % 4 == 0  AND  year % 100 != 0 )   OR   ( year % 400 == 0 )
        \________________________________/            \______________/
         divisible by 4 but NOT a century year          century year
         -> ordinary leap year                          divisible by 400
                                                        -> still a leap year
   ```

   Testing the four cases

   | Year | `%4==0` | `%100!=0` | Left side | `%400==0` | Result |
   |---|---|---|---|---|---|
   | **2024** | T | T | **T** | F | **Leap** |
   | **2023** | F | — | F | F | Not leap |
   | **1900** | T | **F** | F | **F** | **Not leap** |
   | **2000** | T | F | F | **T** | **Leap** |

   **Why putting it in a function is the right design**
   ```
      - The logic is written ONCE and tested ONCE.
      - main() reads like plain English : if (isLeapYear(year)) ...
      - The function can be reused by any other program that needs
        it - for example, a routine that counts the days in February.
   ```

   A use for the function
   ```c
      int daysInFebruary(int year) {
          return isLeapYear(year) ? 29 : 28;
      }
   ```

   Points to note
   - Returning **1 for true and 0 for false** is the standard C convention, because C has no built-in boolean type in its older standards. In C99 and later you may `#include <stdbool.h>` and return `true` / `false`.
   - Complexity: **O(1)** — at most three divisions.
   - **1900 is not a leap year, 2000 is.** These are the two years examiners use to test whether the 100/400 rules were remembered.

61. **Write a C program using array, here N is the number of total students. Take the input and find the average marks. Find out the students who got the above marks or low marks according to average marks.** *[BOF Assistant Programmer 2022 compact it 732 (ET: MIST)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int marks[100], n, i, sum = 0;
          float average;

          printf("Enter number of students: ");
          scanf("%d", &n);

          printf("Enter marks of %d students: ", n);
          for (i = 0; i < n; i++) {
              scanf("%d", &marks[i]);
              sum += marks[i];
          }

          average = (float)sum / n;        /* cast is essential */
          printf("\nAverage marks = %.2f\n\n", average);

          printf("Students ABOVE average:\n");
          for (i = 0; i < n; i++)
              if (marks[i] > average)
                  printf("  Student %d : %d\n", i + 1, marks[i]);

          printf("\nStudents BELOW average:\n");
          for (i = 0; i < n; i++)
              if (marks[i] < average)
                  printf("  Student %d : %d\n", i + 1, marks[i]);

          printf("\nStudents exactly ON the average:\n");
          for (i = 0; i < n; i++)
              if (marks[i] == average)
                  printf("  Student %d : %d\n", i + 1, marks[i]);

          return 0;
      }
   ```

   Worked example — 5 students with marks `75 60 85 50 90`
   ```
      sum     = 75 + 60 + 85 + 50 + 90 = 360
      average = 360 / 5 = 72.00
   ```

   | Student | Marks | vs 72.00 | Group |
   |---|---|---|---|
   | 1 | 75 | above | **Above** |
   | 2 | 60 | below | Below |
   | 3 | 85 | above | **Above** |
   | 4 | 50 | below | Below |
   | 5 | 90 | above | **Above** |

   ```
      Average marks = 72.00

      Students ABOVE average:
        Student 1 : 75
        Student 3 : 85
        Student 5 : 90

      Students BELOW average:
        Student 2 : 60
        Student 4 : 50
   ```

   **Why the array is genuinely needed here**
   ```
      The average cannot be known until EVERY mark has been read.
      But the comparison needs every mark AGAIN, after the average
      is known.

      So the marks must be STORED - this is one of the few simple
      programs where an array is unavoidable, unlike a plain
      "find the sum" program.
   ```

   The two details that decide correctness
   - **`(float)sum / n`** — without the cast, C does integer division and `360/7` would give 51 instead of 51.43.
   - **The third group.** A student exactly on the average is neither above nor below. Printing only two lists silently loses them.

   Points to note
   - Complexity: **O(n)** time (three passes, still linear), **O(n)** space for the array.
   - `i + 1` is printed because array indices start at 0 while students are numbered from 1.

62. **Write down a function int reverse (int n) that takes a positive integer as input parameter and returns the reverse of the given integer. For example, if input integer N=2579, then reversed output is= 9752** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 748 (ET: N/A)]*

   Answer:

   ```c
      #include <stdio.h>

      int reverse(int n) {
          int rev = 0;
          while (n != 0) {
              rev = rev * 10 + (n % 10);   /* append n's last digit to rev */
              n /= 10;                     /* drop that digit from n       */
          }
          return rev;
      }

      int main(void) {
          printf("reverse(2579) = %d\n", reverse(2579));   /* 9752 */
          printf("reverse(1200) = %d\n", reverse(1200));   /* 21   */
          printf("reverse(7)    = %d\n", reverse(7));      /* 7    */
          return 0;
      }
   ```

   Dry run for `n = 2579`

   | Pass | n | n % 10 | rev = rev×10 + digit | n = n/10 |
   |---|---|---|---|---|
   | start | 2579 | — | **0** | — |
   | 1 | 2579 | 9 | 0×10 + 9 = **9** | 257 |
   | 2 | 257 | 7 | 9×10 + 7 = **97** | 25 |
   | 3 | 25 | 5 | 97×10 + 5 = **975** | 2 |
   | 4 | 2 | 2 | 975×10 + 2 = **9752** | 0 → stop |

   ```
      reverse(2579) = 9752      ✓  matches the question
   ```

   **The two operations that do all the work**
   ```
      rev * 10   shifts every digit in rev one place LEFT,
                 opening an empty units slot

      + (n % 10) drops the new digit into that slot

         rev = 97   ->  970  ->  970 + 5  =  975
                        ^                ^
                   empty slot       new digit
   ```

   Edge cases

   | Input | Output | Why |
   |---|---|---|
   | 2579 | 9752 | the normal case |
   | 1200 | **21** | trailing zeros become leading zeros, which have no meaning in a number |
   | 7 | 7 | single digit — one pass |
   | 0 | 0 | the loop never runs, `rev` stays 0 |
   | −2579 | **−9752** with a sign fix; wrong without one | in C, `-2579 % 10` is `-9` |

   Handling negatives properly
   ```c
      int reverse(int n) {
          int sign = (n < 0) ? -1 : 1;
          int rev = 0;
          n = (n < 0) ? -n : n;
          while (n != 0) { rev = rev * 10 + n % 10; n /= 10; }
          return sign * rev;
      }
   ```

   Points to note
   - The question says *"takes a positive integer"*, so the simple version is what is being asked for — but mentioning the sign and the overflow cases shows a complete understanding.
   - **Overflow:** reversing 2,147,483,647 does not fit in an `int`. A safe version uses `long long` or checks `rev > INT_MAX / 10` before each multiplication.
   - Complexity: **O(d)** time, **O(1)** space, where d is the number of digits.

63. **Consider int num[20][4] holds the marks of four class test(CT) of a class of 20 students. Write a program to find out the sum of best three CT marks for each student.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 748 (ET: N/A)]*

   Answer: The **best three out of four** is simply the total of all four **minus the lowest one** — no sorting is needed.

   ```c
      #include <stdio.h>

      int main(void) {
          int num[20][4], i, j, total, min;

          printf("Enter marks of 20 students (4 CTs each):\n");
          for (i = 0; i < 20; i++)
              for (j = 0; j < 4; j++)
                  scanf("%d", &num[i][j]);

          for (i = 0; i < 20; i++) {
              total = 0;
              min   = num[i][0];
              for (j = 0; j < 4; j++) {
                  total += num[i][j];
                  if (num[i][j] < min)
                      min = num[i][j];          /* this student's lowest CT */
              }
              printf("Student %2d: best three total = %d\n", i + 1, total - min);
          }
          return 0;
      }
   ```

   Worked example for one student

   | CT 1 | CT 2 | CT 3 | CT 4 | Total | Lowest | Best three |
   |---|---|---|---|---|---|---|
   | 15 | 18 | 12 | 20 | 65 | **12** | 65 − 12 = **53** |
   | 20 | 20 | 20 | 20 | 80 | 20 | **60** |
   | 5 | 25 | 25 | 25 | 80 | **5** | **75** |

   **Why "total minus the minimum" is enough**
   ```
      The best three are ALL FOUR except the worst one.

         best three  =  (sum of all four)  -  (the smallest)

      This needs ONE pass per student. Sorting the four marks
      and adding the top three would also work, but costs more
      for no benefit.
   ```

   **Why `min` starts at `num[i][0]` and is reset inside the outer loop**
   ```
      - Starting at 0 would break if a student scored only
        positive marks : min would stay 0 and nothing would
        be subtracted.

      - `total = 0; min = num[i][0];` MUST sit inside the outer
        loop. Leaving them outside would carry one student's
        running total into the next student's - a very common bug.
   ```

   Reading a 2-D array
   ```
      num[20][4]

         num[i][j]  ->  student i , class test j
         i runs 0..19   (20 students)
         j runs 0..3    (4 CTs)

      The outer loop walks the students, the inner loop walks
      that student's four marks.
   ```

   Points to note
   - Complexity: **O(n × m)** = 20 × 4 = 80 operations — linear in the number of marks, which is optimal.
   - To drop the **two** lowest instead, you would need the two smallest values — keep `min1` and `min2` and subtract both, still in one pass.

64. **(ক) নিচের সিরিজ টি ক্যালকুলেটর এবং প্রিন্ট করার জন্য একটি C Program লিখুন। 1 + 2 + 3 + \dots + 100** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 776 (ET: N/A)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int i, sum = 0;

          for (i = 1; i <= 100; i++) {
              printf("%d", i);
              if (i < 100) printf(" + ");   /* no " + " after the last term */
              sum += i;
          }

          printf("\nSum = %d\n", sum);
          return 0;
      }
   ```

   Output
   ```
      1 + 2 + 3 + 4 + ... + 99 + 100
      Sum = 5050
   ```

   কীভাবে কাজ করে

   | ধাপ | i | ছাপা হলো | sum |
   |---|---|---|---|
   | ১ | 1 | `1 + ` | 1 |
   | ২ | 2 | `2 + ` | 3 |
   | ৩ | 3 | `3 + ` | 6 |
   | … | … | … | … |
   | ৯৯ | 99 | `99 + ` | 4950 |
   | ১০০ | 100 | `100` (` + ` ছাড়া) | **5050** |

   **`if (i < 100)` কেন দরকার**
   ```
      এটি না দিলে শেষে একটি বাড়তি " + " ছাপা হবে :
         1 + 2 + 3 + ... + 100 +
                                ^ অর্থহীন
   ```

   সূত্র দিয়ে মিলিয়ে দেখা — O(1) সমাধান
   ```
      1 থেকে n পর্যন্ত যোগফল  =  n(n + 1) / 2

      n = 100  ->  100 x 101 / 2  =  10100 / 2  =  5050   ✓
   ```
   ```c
      int n = 100;
      int sum = n * (n + 1) / 2;       /* কোনো লুপ ছাড়াই */
   ```

   সূত্রটি কোথা থেকে এলো — Gauss-এর কৌশল
   ```
      সিরিজটি সোজা ও উল্টো করে লিখে যোগ করুন :

          1 +   2 +   3 + ... +  99 + 100
        100 +  99 +  98 + ... +   2 +   1
        -------------------------------------
        101 + 101 + 101 + ... + 101 + 101

      ১০০টি জোড়া, প্রতিটির যোগফল ১০১

         2 x sum = 100 x 101
             sum = 5050
   ```

   Points to note
   - লুপ **O(n)**, সূত্র **O(1)**। উত্তরে দুটোই লিখলে বোঝা যায় আপনি কেবল লুপ নয়, গণিতটিও বোঝেন।
   - সম্পর্কিত সূত্র: বর্গের যোগফল `n(n+1)(2n+1)/6`, ঘনের যোগফল `[n(n+1)/2]²`, প্রথম n-টি বিজোড় সংখ্যার যোগফল `n²`।

65. **(খ) তোমার ক্লাসের ছাত্রদের তালিকা Sort করার জন্য একটি C Program লিখ।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 776 (ET: N/A)]*

   Answer: Student names are strings, so they must be compared with **`strcmp()`** and swapped with **`strcpy()`** — `<` and `=` do not work on C strings.

   ```c
      #include <stdio.h>
      #include <string.h>

      int main(void) {
          char names[50][30], temp[30];
          int n, i, j;

          printf("How many students? ");
          scanf("%d", &n);

          printf("Enter %d names:\n", n);
          for (i = 0; i < n; i++)
              scanf("%s", names[i]);

          for (i = 0; i < n - 1; i++)                 /* bubble sort */
              for (j = 0; j < n - 1 - i; j++)
                  if (strcmp(names[j], names[j + 1]) > 0) {
                      strcpy(temp,        names[j]);
                      strcpy(names[j],    names[j + 1]);
                      strcpy(names[j + 1], temp);
                  }

          printf("\nSorted list:\n");
          for (i = 0; i < n; i++)
              printf("%d. %s\n", i + 1, names[i]);

          return 0;
      }
   ```

   Sample run
   ```
      How many students? 5
      Enter 5 names:
      Rahim Karim Abdul Zahid Mamun

      Sorted list:
      1. Abdul
      2. Karim
      3. Mamun
      4. Rahim
      5. Zahid
   ```

   **What `strcmp()` returns**
   ```
      strcmp(a, b) <  0    ->  a comes BEFORE b
      strcmp(a, b) == 0    ->  identical
      strcmp(a, b) >  0    ->  a comes AFTER b

      It compares character by character by ASCII value and
      stops at the first difference.

         strcmp("Abdul", "Karim")  ->  negative  ('A' < 'K')
         strcmp("Rahim", "Rah")    ->  positive  (longer)
   ```

   **Why `=` cannot be used to swap**
   ```c
      char a[30] = "Karim", b[30];

      b = a;            /* COMPILE ERROR - arrays cannot be assigned */
      strcpy(b, a);     /* correct - copies character by character  */
   ```

   One trap worth knowing
   ```
      ASCII puts EVERY uppercase letter before EVERY lowercase one :

         'A' = 65 ... 'Z' = 90 ,  'a' = 97 ... 'z' = 122

      So "Zahid" sorts BEFORE "abdul".

      For a true alphabetical sort regardless of case, compare
      with strcasecmp() (POSIX) or lowercase copies.
   ```

   Points to note
   - Complexity: **O(n² × L)**, where L is the name length — `strcmp` and `strcpy` are themselves O(L).
   - `char names[50][30]` fixes a 29-character limit per name (plus the `'\0'`). Longer input overflows the array; `fgets` with a length limit is the safe way to read names that may contain spaces.

66. **(b) Write a program in C/C++/Java to identify the largest number of given 3 numbers.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 791 (ET: N/A)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int a, b, c, max;

          printf("Enter three numbers: ");
          scanf("%d %d %d", &a, &b, &c);

          max = a;                     /* assume the first is the largest */
          if (b > max) max = b;
          if (c > max) max = c;

          printf("Largest number = %d\n", max);
          return 0;
      }
   ```

   Dry run for `a = 15, b = 42, c = 8`

   | Step | Test | Result | max |
   |---|---|---|---|
   | init | — | — | **15** |
   | 1 | `42 > 15 ?` | Yes | **42** |
   | 2 | `8 > 42 ?` | No | **42** |

   ```
      Enter three numbers: 15 42 8
      Largest number = 42
   ```

   **Why the running-maximum style is better than a nested `if`**
   ```
      Nested-if version :

         if (a > b && a > c)       printf("%d", a);
         else if (b > a && b > c)  printf("%d", b);
         else                      printf("%d", c);

      It works for 3 numbers, but for 4 numbers it needs
      4 branches with 3 conditions each, and for 10 numbers
      it is unwritable.

      The running-maximum version grows by just ONE LINE
      per extra number - and becomes a simple loop for an array.
   ```

   The same idea scaled up to an array
   ```c
      int max = a[0];
      for (int i = 1; i < n; i++)
          if (a[i] > max) max = a[i];
   ```

   The ternary one-liner
   ```c
      int max = (a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c);
   ```
   - Shorter, but much harder to read — and impossible to extend. The three-line version is the better answer in an exam.

   Points to note
   - Complexity: **O(1)** here (two comparisons), **O(n)** for the array version.
   - A careless `if (a > b > c)` is **always wrong** in C. It parses as `(a > b) > c`, which compares 0 or 1 against c.

67. **(b) Write down a program in C language that will find the maximum of four integer gives as inputs.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 804 (ET: N/A)]*

   Answer: Putting the four integers in an array lets the same loop handle any number of inputs.

   ```c
      #include <stdio.h>

      int main(void) {
          int a[4], i, max;

          printf("Enter four integers: ");
          for (i = 0; i < 4; i++)
              scanf("%d", &a[i]);

          max = a[0];                     /* assume the first is largest */
          for (i = 1; i < 4; i++)
              if (a[i] > max)
                  max = a[i];

          printf("Maximum = %d\n", max);
          return 0;
      }
   ```

   Dry run for input `23 7 91 45`

   | i | a[i] | a[i] > max? | max after |
   |---|---|---|---|
   | init | — | — | **23** |
   | 1 | 7 | No | 23 |
   | 2 | 91 | **Yes** | **91** |
   | 3 | 45 | No | **91** |

   ```
      Enter four integers: 23 7 91 45
      Maximum = 91
   ```

   **Why the array version is the right design**
   ```
      Without an array, four separate variables need :

         max = a;
         if (b > max) max = b;
         if (c > max) max = c;
         if (d > max) max = d;

      That is one extra line for every extra number.
      With the array, changing 4 to 100 means changing ONE
      number in two places - the code itself does not grow.
   ```

   The version without an array, for comparison
   ```c
      int a, b, c, d, max;
      scanf("%d %d %d %d", &a, &b, &c, &d);
      max = a;
      if (b > max) max = b;
      if (c > max) max = c;
      if (d > max) max = d;
   ```
   - Both are correct; the array version is the one that scales.

   Points to note
   - Complexity: **O(n)** with **n − 1 = 3** comparisons, space **O(1)**.
   - Initialise `max` with **`a[0]`, never with 0** — otherwise an all-negative input returns 0, a value not present among the inputs.

68. **We are given an array of integers and a range, we need to find whether the subarray which falls in this range has values in the form of a mountain or not. All values of the subarray are said to be in the form of a mountain if either all values are increasing or decreasing or first increasing and then decreasing. Write a C/C++ Program that shows input is a Mountain sequence or Not Mountain sequence.** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 833 (ET: N/A)]*

Answer: Walk up while values increase, then walk down while they decrease. If the whole range is consumed, it is a mountain.

    ```c
    #include <stdio.h>

    int isMountain(int a[], int L, int R) {
        int i = L;

        while (i < R && a[i] < a[i + 1]) i++;      // climb up
        while (i < R && a[i] > a[i + 1]) i++;      // slide down

        return (i == R);                           // reached the end -> mountain
    }

    int main(void) {
        int a[] = {2, 3, 5, 8, 6, 4, 1};
        int b[] = {2, 3, 1, 4, 5};

        printf("%s\n", isMountain(a, 0, 6) ? "Mountain sequence" : "Not Mountain sequence");
        printf("%s\n", isMountain(b, 0, 4) ? "Mountain sequence" : "Not Mountain sequence");
        return 0;
    }
    ```

    - Array `a` climbs 2→3→5→8 and then falls 8→6→4→1, so `i` reaches the end and it is a mountain.
    - Array `b` climbs 2→3, falls 3→1, then rises again at 1→4, so the walk stops early and it is not a mountain.
    - A strictly increasing or strictly decreasing sequence also passes, because one of the two loops simply does not run.
    - Time complexity `O(R − L)`, space `O(1)`.

69. **Write a programme in C/C++/Java what finds sum of digits of a number until sum becomes single digit, simple input/output is: Input: 12345 Output: 6** *[RAKUB Programmer (PO) 12.10.2021 compact it 844 (ET: N/A)], [Sonali Bank Ltd. Officer IT 2021 compact it 908 (ET: N/A)]*

   Answer: The value asked for is called the **digital root** — keep adding the digits until only one digit is left.
   ```
      12345  ->  1+2+3+4+5 = 15  ->  1+5 = 6      Answer : 6
   ```

   ```c
      #include <stdio.h>

      int digitalRoot(int n) {
          while (n > 9) {                   /* repeat while more than 1 digit */
              int sum = 0;
              while (n != 0) {
                  sum += n % 10;            /* add the last digit */
                  n /= 10;                  /* remove it          */
              }
              n = sum;                      /* start again on the sum */
          }
          return n;
      }

      int main(void) {
          int n;
          printf("Enter a number: ");
          scanf("%d", &n);
          printf("Digital root = %d\n", digitalRoot(n));
          return 0;
      }
   ```

   Dry run for `n = 12345`

   | Round | n at start | digits added | sum | n becomes |
   |---|---|---|---|---|
   | 1 | 12345 | 5+4+3+2+1 | **15** | 15 |
   | 2 | 15 | 5+1 | **6** | 6 |
   | — | 6 | `6 > 9` is false | — | **stop, answer 6** |

   ```
      Enter a number: 12345
      Digital root = 6
   ```

   **The O(1) shortcut — no loop at all**
   ```
      For any n > 0 :

         digital root  =  1 + (n - 1) % 9

      Check :  n = 12345
               1 + (12344 % 9)  =  1 + 5  =  6     ✓

      Why it works : 10 leaves remainder 1 when divided by 9,
      so a number and its digit sum always leave the SAME
      remainder mod 9. Repeated digit-summing therefore
      converges to that remainder - except that a multiple
      of 9 gives 9 rather than 0, which the "1 + (n-1)%9"
      form handles automatically.
   ```
   ```c
      int digitalRoot(int n) {
          if (n == 0) return 0;
          return 1 + (n - 1) % 9;        /* O(1) */
      }
   ```

   A few checks

   | n | Long way | Formula `1 + (n−1)%9` |
   |---|---|---|
   | 12345 | 15 → 6 | 1 + 5 = **6** ✓ |
   | 99 | 18 → 9 | 1 + 8 = **9** ✓ |
   | 100 | 1 | 1 + 0 = **1** ✓ |
   | 9 | 9 | 1 + 8 = **9** ✓ |

   Points to note
   - The loop version is **O(log n)** per round and converges in two or three rounds; the formula is **O(1)**.
   - The digital root is the basis of **casting out nines**, an old way of checking arithmetic by hand.

70. **Pattern this print using C++ program-** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 862 (ET: BUET)]*
```text
1 2 3 4 5
1 2 3 4
1 2 3
1 2
1
```

   Answer: This is an **inverted number triangle** — the rows get shorter from top to bottom.

   Reading the pattern
   ```
      row 1 :  1 2 3 4 5      5 numbers
      row 2 :  1 2 3 4        4 numbers
      row 3 :  1 2 3          3 numbers
      row 4 :  1 2            2 numbers
      row 5 :  1              1 number

      Each row always STARTS at 1; only the length changes,
      shrinking from n down to 1.
   ```

   ```cpp
      #include <iostream>
      using namespace std;

      int main() {
          int n = 5;

          for (int i = n; i >= 1; i--) {       /* row length: 5,4,3,2,1 */
              for (int j = 1; j <= i; j++)     /* always start at 1     */
                  cout << j << " ";
              cout << endl;
          }
          return 0;
      }
   ```

   Output
   ```
      1 2 3 4 5
      1 2 3 4
      1 2 3
      1 2
      1
   ```

   Tracing the loops

   | Outer i | Inner j runs | Line printed |
   |---|---|---|
   | 5 | 1 2 3 4 5 | `1 2 3 4 5` |
   | 4 | 1 2 3 4 | `1 2 3 4` |
   | 3 | 1 2 3 | `1 2 3` |
   | 2 | 1 2 | `1 2` |
   | 1 | 1 | `1` |

   **The one change that inverts a triangle**
   ```
      NORMAL triangle   :  for (i = 1; i <= n; i++)     1 / 12 / 123 / 1234
      INVERTED triangle :  for (i = n; i >= 1; i--)     1234 / 123 / 12 / 1

      The inner loop is identical in both. Only the OUTER
      loop's direction changes.
   ```

   The same program in C
   ```c
      #include <stdio.h>
      int main(void) {
          int n = 5;
          for (int i = n; i >= 1; i--) {
              for (int j = 1; j <= i; j++) printf("%d ", j);
              printf("\n");
          }
          return 0;
      }
   ```

   Points to note
   - Complexity: the total numbers printed are `n + (n−1) + … + 1 = n(n+1)/2`, so **O(n²)**.
   - **Every pattern question is solved the same way**: write the row number beside each line, count the items per row, then work out what is printed at each position. Those two facts give you the two loops.

71. **(a) Write down a function in C Programming language, that will take an n\times n matrix as parameter and the dimension n as another parameter, then compute the sum of main diagonal elements of the matrix.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 884 (ET: N/A)]*

   Answer: On the **main diagonal** of a square matrix the row index equals the column index, so one single loop is enough — there is no need to visit every element.

   ```c
      #include <stdio.h>
      #define MAX 20

      int diagonalSum(int matrix[][MAX], int n) {
          int i, sum = 0;
          for (i = 0; i < n; i++)
              sum += matrix[i][i];         /* row index == column index */
          return sum;
      }

      int main(void) {
          int matrix[MAX][MAX], n, i, j;

          printf("Enter the order n: ");
          scanf("%d", &n);

          printf("Enter %d x %d elements:\n", n, n);
          for (i = 0; i < n; i++)
              for (j = 0; j < n; j++)
                  scanf("%d", &matrix[i][j]);

          printf("Sum of main diagonal = %d\n", diagonalSum(matrix, n));
          return 0;
      }
   ```

   Which elements the loop touches
   ```
      n = 4

               col0  col1  col2  col3
      row0    [ 1 ]   2     3     4
      row1      5   [ 6 ]   7     8
      row2      9    10  [ 11 ]  12
      row3     13    14    15  [ 16 ]

      Only the boxed elements are visited :
         matrix[0][0] = 1
         matrix[1][1] = 6
         matrix[2][2] = 11
         matrix[3][3] = 16

      Sum = 1 + 6 + 11 + 16 = 34
   ```

   | i | matrix[i][i] | sum after |
   |---|---|---|
   | 0 | 1 | **1** |
   | 1 | 6 | **7** |
   | 2 | 11 | **18** |
   | 3 | 16 | **34** |

   **Why the parameter is `int matrix[][MAX]` and not `int matrix[][]`**
   ```
      To work out the address of matrix[i][j], the compiler needs
      to know the ROW LENGTH :

         address = base + (i * COLUMNS + j) * sizeof(int)
                              ^^^^^^^
                     this must be known at compile time

      So the FIRST dimension may be left empty, but the SECOND
      must always be given. `int matrix[][]` will not compile.
   ```

   The secondary (anti) diagonal, for comparison
   ```c
      for (i = 0; i < n; i++)
          sum += matrix[i][n - 1 - i];     /* 4, 7, 10, 13 in the example */
   ```

   Points to note
   - Complexity: **O(n)** for the sum — not O(n²). Only n of the n² elements lie on the diagonal. (Reading the matrix in is of course O(n²).)
   - The sum of the main diagonal has a name in mathematics: the **trace** of the matrix.

72. **(b) Write down a program to find sum of diagonal elements of a two dimensional matrix.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 895 (ET: N/A)]*

   Answer: A square matrix has **two** diagonals.
   ```
      MAIN diagonal      :  a[i][i]           top-left  -> bottom-right
      SECONDARY diagonal :  a[i][n-1-i]       top-right -> bottom-left
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int a[20][20], n, i, j;
          int mainSum = 0, secSum = 0;

          printf("Enter order of the square matrix: ");
          scanf("%d", &n);

          printf("Enter elements:\n");
          for (i = 0; i < n; i++)
              for (j = 0; j < n; j++)
                  scanf("%d", &a[i][j]);

          for (i = 0; i < n; i++) {
              mainSum += a[i][i];              /* main diagonal      */
              secSum  += a[i][n - 1 - i];      /* secondary diagonal */
          }

          printf("Main diagonal sum      = %d\n", mainSum);
          printf("Secondary diagonal sum = %d\n", secSum);

          if (n % 2 == 1)                      /* odd order: the centre */
              printf("Sum of both (centre counted once) = %d\n",
                     mainSum + secSum - a[n/2][n/2]);
          else
              printf("Sum of both = %d\n", mainSum + secSum);

          return 0;
      }
   ```

   Worked example — a 4 × 4 matrix
   ```
               col0  col1  col2  col3
      row0    [ 1 ]   2     3    (4)
      row1      5   [ 6 ]  (7)    8
      row2      9   (10) [ 11 ]  12
      row3    (13)   14    15  [ 16 ]

      [ ] = main diagonal      1 + 6 + 11 + 16 = 34
      ( ) = secondary diagonal 4 + 7 + 10 + 13 = 34
   ```

   | i | main `a[i][i]` | secondary `a[i][n−1−i]` |
   |---|---|---|
   | 0 | a[0][0] = 1 | a[0][3] = 4 |
   | 1 | a[1][1] = 6 | a[1][2] = 7 |
   | 2 | a[2][2] = 11 | a[2][1] = 10 |
   | 3 | a[3][3] = 16 | a[3][0] = 13 |
   | | **34** | **34** |

   **Where the `n - 1 - i` comes from**
   ```
      On the secondary diagonal the row and column indices
      always add up to n - 1 :

         i + j = n - 1     ->     j = n - 1 - i

      For n = 4 :  (0,3) (1,2) (2,1) (3,0)   - each pair sums to 3
   ```

   **The odd-order trap**
   ```
      When n is ODD the two diagonals CROSS at the centre
      element a[n/2][n/2], which belongs to BOTH.

      For n = 3, the centre a[1][1] is counted twice if you
      simply add mainSum + secSum. Subtract it once.
   ```

   Points to note
   - Complexity: **O(n)** for both sums in a single loop. Reading the matrix is **O(n²)**.
   - The main-diagonal sum is called the **trace** of the matrix.

73. **(i) Write a C/C++ program up to series n: \frac{1}{2\times 3} + \frac{2}{3\times 4} + \frac{3}{4\times 5} \dots\dots\dots\dots\dots** *[NESCO Assistant Manager (ICT) 2021 compact it 907 (ET: BUET)]*

   Answer:

   Finding the general term
   ```
      Series :   1        2        3
               -----  + -----  + -----  + ...
               2 x 3    3 x 4    4 x 5

      Term i :  numerator   = i
                denominator = (i + 1) x (i + 2)

      So :   term(i) = i / ((i+1)(i+2))
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int i, n;
          float sum = 0;

          printf("Enter number of terms: ");
          scanf("%d", &n);

          for (i = 1; i <= n; i++)
              sum += (float)i / ((i + 1) * (i + 2));

          printf("Sum of the series = %.5f\n", sum);
          return 0;
      }
   ```

   Checking the general term against the printed series

   | i | numerator | denominator (i+1)(i+2) | term | matches? |
   |---|---|---|---|---|
   | 1 | 1 | 2 × 3 = 6 | 1/6 = 0.16667 | ✓ `1/(2×3)` |
   | 2 | 2 | 3 × 4 = 12 | 2/12 = 0.16667 | ✓ `2/(3×4)` |
   | 3 | 3 | 4 × 5 = 20 | 3/20 = 0.15000 | ✓ `3/(4×5)` |

   Running total for `n = 4`
   ```
      i = 1 :  sum = 0.16667
      i = 2 :  sum = 0.33333
      i = 3 :  sum = 0.48333
      i = 4 :  sum = 0.61667      (4 / (5 x 6) = 0.13333)
   ```

   **The one detail that decides whether the program works**
   ```
      WRONG :   sum += i / ((i + 1) * (i + 2));

                i, (i+1) and (i+2) are all int, so C performs
                INTEGER DIVISION.  1 / 6 becomes 0, and the
                whole sum comes out as 0.

      RIGHT :   sum += (float)i / ((i + 1) * (i + 2));

                The cast makes the numerator a float, so C
                promotes the whole expression to floating point.
   ```
   This is the single commonest bug in every fractional-series program.

   Points to note
   - Complexity: **O(n)** time, **O(1)** space.
   - Use `double` rather than `float` if many terms are summed — `float` carries only about 7 significant digits, and the rounding error builds up.

74. **Write a C program to compute the perimeter and area of a circle with a given radius.** *[Sonali Bank Ltd. Officer IT 2021 compact it 909-910 (ET: N/A)]*

   Answer:

   The two formulas
   ```
      Circumference (perimeter) :  C = 2 x pi x r
      Area                      :  A = pi x r^2
   ```

   ```c
      #include <stdio.h>
      #define PI 3.14159265

      int main(void) {
          float radius, perimeter, area;

          printf("Enter the radius: ");
          scanf("%f", &radius);

          if (radius <= 0) {
              printf("Radius must be positive\n");
              return 0;
          }

          perimeter = 2 * PI * radius;        /* C = 2(pi)r  */
          area      = PI * radius * radius;   /* A = (pi)r^2 */

          printf("Perimeter (circumference) = %.2f\n", perimeter);
          printf("Area = %.2f\n", area);
          return 0;
      }
   ```

   Worked example for `radius = 7`
   ```
      Perimeter = 2 x 3.14159 x 7      =  43.98
      Area      = 3.14159 x 7 x 7      = 153.94
   ```
   ```
      Enter the radius: 7
      Perimeter (circumference) = 43.98
      Area = 153.94
   ```

   A table of results

   | r | Perimeter 2πr | Area πr² |
   |---|---|---|
   | 1 | 6.28 | 3.14 |
   | 5 | 31.42 | 78.54 |
   | 7 | 43.98 | 153.94 |
   | 10 | 62.83 | 314.16 |

   **Why `#define PI` rather than typing 3.14159 twice**
   ```
      #define PI 3.14159265

      - The value appears ONCE, so it cannot be mistyped in
        one place and not the other.
      - Changing the precision means changing one line.
      - The name says what the number IS, which the digits do not.

      The alternative from <math.h> is  M_PI , which carries
      full double precision.
   ```

   Using `M_PI` instead
   ```c
      #include <math.h>
      area = M_PI * radius * radius;     /* more precise than 3.14159 */
   ```

   Points to note
   - Use `%.2f` to print two decimal places. Printing a `float` with `%d` prints garbage — the format specifier must match the type.
   - Complexity: **O(1)**. Two multiplications and nothing else.

75. **A হলো মিটার নং, B হলো ব্যবহৃত ইউনিট। 300 ইউনিটের বেশী তাদের মিটার নং এবং ইউনিটের যোগফল বের কর।** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 912 (ET: BUET)]*

   Answer: মিটার নম্বর ও ব্যবহৃত ইউনিট পড়ে, যেগুলোর ব্যবহার ৩০০ ইউনিটের বেশি সেগুলোর তালিকা ও ইউনিটের যোগফল বের করতে হবে।

   ```c
      #include <stdio.h>

      int main(void) {
          int meter[100], unit[100], n, i;
          int totalUnit = 0, totalMeterNo = 0, count = 0;

          printf("How many meters? ");
          scanf("%d", &n);

          printf("Enter meter number and units used:\n");
          for (i = 0; i < n; i++)
              scanf("%d %d", &meter[i], &unit[i]);

          printf("\nMeters using MORE than 300 units:\n");
          for (i = 0; i < n; i++) {
              if (unit[i] > 300) {               /* "বেশী" = strictly greater */
                  printf("  Meter No: %d , Units: %d\n", meter[i], unit[i]);
                  totalUnit    += unit[i];
                  totalMeterNo += meter[i];
                  count++;
              }
          }

          if (count == 0)
              printf("  None\n");
          else {
              printf("\nTotal such meters       = %d\n", count);
              printf("Sum of their meter numbers = %d\n", totalMeterNo);
              printf("Sum of their units         = %d\n", totalUnit);
          }
          return 0;
      }
   ```

   Worked example

   | Meter No | Units | > 300? | Counted |
   |---|---|---|---|
   | 101 | 250 | No | — |
   | 102 | **450** | **Yes** | ✓ |
   | 103 | 180 | No | — |
   | 104 | **520** | **Yes** | ✓ |
   | 105 | 300 | **No** — not *more* than 300 | — |

   ```
      Meters using MORE than 300 units:
        Meter No: 102 , Units: 450
        Meter No: 104 , Units: 520

      Total such meters          = 2
      Sum of their meter numbers = 206      (102 + 104)
      Sum of their units         = 970      (450 + 520)
   ```

   **প্রশ্নের ভাষায় দুটি সূক্ষ্ম দিক**
   ```
      ১. "৩০০ ইউনিটের বেশী"  ->  unit > 300 , unit >= 300 নয়।
         তাই ঠিক ৩০০ ইউনিট ব্যবহারকারী বাদ পড়বে।

      ২. "মিটার নং এবং ইউনিটের যোগফল" - দুটোরই যোগফল চাওয়া
         হয়েছে, তাই দুটি আলাদা accumulator রাখা হয়েছে।
   ```

   Points to note
   - `count == 0` পরীক্ষাটি রাখা হয়েছে যাতে কেউ ৩০০-র বেশি ব্যবহার না করলে প্রোগ্রাম খালি তালিকা না দেখিয়ে স্পষ্টভাবে "None" বলে।
   - জটিলতা: **O(n)** সময়, **O(n)** জায়গা। শুধু যোগফল দরকার হলে array-ই লাগত না — input নেওয়ার সময়েই হিসাব করা যেত, তখন জায়গা **O(1)**।

76. **Write the code for second highest maximum from given three number in c/c++.** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 920-921 (ET: N/A)]*

   Answer: Among three numbers, the second highest is the one that is **neither the maximum nor the minimum**.

   ```c
      #include <stdio.h>

      int main(void) {
          int a, b, c, max, min, second;

          printf("Enter three numbers: ");
          scanf("%d %d %d", &a, &b, &c);

          max = a;
          if (b > max) max = b;
          if (c > max) max = c;

          min = a;
          if (b < min) min = b;
          if (c < min) min = c;

          second = (a + b + c) - max - min;    /* what is left over */

          printf("Largest        = %d\n", max);
          printf("Second largest = %d\n", second);
          printf("Smallest       = %d\n", min);
          return 0;
      }
   ```

   Dry run for `a = 15, b = 42, c = 8`
   ```
      max : 15 -> 42 -> 42
      min : 15 -> 15 ->  8

      second = (15 + 42 + 8) - 42 - 8
             =  65 - 50
             =  15      ✓
   ```
   ```
      Enter three numbers: 15 42 8
      Largest        = 42
      Second largest = 15
      Smallest       = 8
   ```

   **The sum trick explained**
   ```
      a + b + c  contains all three values exactly once.
      Removing the largest and the smallest leaves the middle one.

      It is elegant, but it has one risk: with very large values,
      a + b + c can OVERFLOW an int.
   ```

   A safer version using explicit comparisons
   ```c
      int second;
      if ((a >= b && a <= c) || (a <= b && a >= c))      second = a;
      else if ((b >= a && b <= c) || (b <= a && b >= c)) second = b;
      else                                                second = c;
   ```

   **What about duplicates?**
   ```
      Input 5 5 3 :
         max = 5 , min = 3
         second = (5+5+3) - 5 - 3 = 5

      So "second highest" here means the second VALUE in sorted
      order (5, 5, 3), not the second DISTINCT value (which
      would be 3). If the question wants distinct values, the
      method must change - say so in the answer.
   ```

   Points to note
   - Complexity: **O(1)** — four comparisons and some arithmetic.
   - For an **array** of n numbers, do one pass keeping two variables: when an element beats `first`, the old `first` slides down to `second`; otherwise, if it beats `second` and is not equal to `first`, it becomes `second`. That is **O(n)** and beats sorting, which is O(n log n).

77. **Write a simple output C program to check odd-even number.** *[BMA Signal Assistant Engineer (Computer) 2021 compact it 932 (ET: BUET)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int n;

          printf("Enter a number: ");
          scanf("%d", &n);

          if (n % 2 == 0)
              printf("%d is EVEN\n", n);
          else
              printf("%d is ODD\n", n);

          return 0;
      }
   ```

   Sample runs
   ```
      Enter a number: 7
      7 is ODD

      Enter a number: 12
      12 is EVEN

      Enter a number: 0
      0 is EVEN         (zero is an even number)
   ```

   How the test works
   ```
      n % 2  gives the REMAINDER when n is divided by 2.

         remainder 0  ->  n divides exactly by 2  ->  EVEN
         remainder 1  ->  something is left over  ->  ODD
   ```

   | n | n / 2 | n % 2 | Verdict |
   |---|---|---|---|
   | 12 | 6 | **0** | EVEN |
   | 7 | 3 | **1** | ODD |
   | 0 | 0 | **0** | EVEN |
   | −7 | −3 | **−1** (in C) | ODD — the `== 0` test still works |

   The bitwise alternative
   ```c
      if (n & 1) printf("ODD\n");
      else       printf("EVEN\n");
   ```
   ```
      Every odd number ends in binary 1 :

          12 = 1100  ->  last bit 0  ->  even
           7 = 0111  ->  last bit 1  ->  odd

      `n & 1` isolates that last bit.
   ```
   - Faster (one AND instruction instead of a division) and safe for negative numbers.

   Points to note
   - Write the test as **`if (n % 2 == 0)`**, not `if (n % 2 == 1)`. In C a negative odd number gives `−1`, so the second form wrongly calls it even.
   - Complexity: **O(1)** — one operation.

78. **Write a C program for prime numbers between 1 to N.** *[BMA Signal Assistant Engineer (Computer) 2021 compact it 932 (ET: BUET)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i, j, isPrime;

          printf("Enter N: ");
          scanf("%d", &n);

          printf("Prime numbers between 1 and %d:\n", n);
          for (i = 2; i <= n; i++) {        /* 0 and 1 are not prime */
              isPrime = 1;                  /* assume prime          */
              for (j = 2; j * j <= i; j++)
                  if (i % j == 0) {
                      isPrime = 0;
                      break;                /* one divisor settles it */
                  }
              if (isPrime)
                  printf("%d ", i);
          }
          printf("\n");
          return 0;
      }
   ```

   ```
      Enter N: 25
      Prime numbers between 1 and 25:
      2 3 5 7 11 13 17 19 23
   ```

   What each part does

   | Part | Why it is there |
   |---|---|
   | `i = 2` | **1 is not prime** — a prime needs exactly two distinct divisors |
   | `isPrime = 1` | The flag starts as "assume prime" and is cleared only if a divisor appears |
   | `j * j <= i` | Any factor above √i pairs with one below it, so √i is far enough |
   | `break` | Once a divisor is found, nothing more needs checking |

   Tracing two values
   ```
      i = 21 :
         j = 2 : 21 % 2 = 1 , continue
         j = 3 : 21 % 3 = 0 -> isPrime = 0 , BREAK
         -> NOT prime  (21 = 3 x 7)

      i = 23 :
         j = 2 : 23 % 2 = 1
         j = 3 : 23 % 3 = 2
         j = 4 : 4x4 = 16 <= 23 , 23 % 4 = 3
         j = 5 : 5x5 = 25 > 23  -> loop ends, flag still 1
         -> PRIME
   ```

   Why √i is enough
   ```
      If i = a x b with both a, b > sqrt(i), then a x b > i -
      impossible. So one factor is always at or below sqrt(i).
   ```

   Points to note
   - Complexity: **O(n√n)**. For large N the **Sieve of Eratosthenes** is better at **O(n log log n)** — it crosses out multiples instead of testing each number.
   - Useful counts: **25 primes below 100**, **168 below 1000**.

79. **Write a program for the following series: 1^2+2^2+3^2+4^2+\dots\dots\dots\dots+N^2** *[BREB Junior Assistant Manager (ICT) 2021 compact it 948 (ET: N/A)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i;
          long long sum = 0;              /* long long: squares grow fast */

          printf("Enter N: ");
          scanf("%d", &n);

          for (i = 1; i <= n; i++)
              sum += (long long)i * i;

          printf("Sum of squares up to %d = %lld\n", n, sum);
          return 0;
      }
   ```

   Dry run for `n = 5`

   | i | i² | sum after |
   |---|---|---|
   | 1 | 1 | **1** |
   | 2 | 4 | **5** |
   | 3 | 9 | **14** |
   | 4 | 16 | **30** |
   | 5 | 25 | **55** |

   ```
      Enter N: 5
      Sum of squares up to 5 = 55
   ```

   **The closed formula — an O(1) solution**
   ```
      1^2 + 2^2 + 3^2 + ... + n^2  =  n(n + 1)(2n + 1) / 6

      Check for n = 5 :

         5 x 6 x 11 / 6  =  330 / 6  =  55   ✓
   ```
   ```c
      long long sum = (long long)n * (n + 1) * (2 * n + 1) / 6;
   ```

   The three formulas worth memorising

   | Series | Formula | n = 5 |
   |---|---|---|
   | 1 + 2 + … + n | `n(n+1)/2` | 15 |
   | 1² + 2² + … + n² | **`n(n+1)(2n+1)/6`** | **55** |
   | 1³ + 2³ + … + n³ | `[n(n+1)/2]²` | 225 |

   A pleasing fact
   ```
      The sum of CUBES is the SQUARE of the sum :

         1^3 + 2^3 + 3^3 = 1 + 8 + 27 = 36  =  6^2  =  (1+2+3)^2
   ```

   Points to note
   - Use **`long long`** and the `(long long)` cast. With `int`, `n = 2000` already overflows, because the sum is about 2.7 billion.
   - Loop is **O(n)**, formula is **O(1)**. Showing the formula as a cross-check is what separates a full-mark answer from a passing one.

80. **(i) Formatted Input/Output Statement কাকে বলে? Key-Board থেকে কিভাবে input নেয়া যায়? %d এর অর্থ কী?** *[BPSC Assistant Network Engineer 2020 compact it 954-955 (ET: N/A)]*

Answer:

    Formatted input/output statement
    - A statement that reads or writes data in a specified format, controlled by format specifiers. In C these are `scanf()` for input and `printf()` for output.
    - "Formatted" means the programmer states the type and layout of each value, for example how many decimal places a float should show.

    Taking input from the keyboard
    - `scanf("%d", &n);` reads an integer from the keyboard into the variable `n`.
    - The `&` operator passes the address of the variable, which is how `scanf` writes the value back into it. Omitting `&` is the most common beginner error.
    - Several values can be read at once: `scanf("%d %f %c", &a, &b, &c);`
    - Other input functions: `getchar()` for a single character, `gets()` and `fgets()` for a full line.

    Meaning of %d
    - `%d` is the format specifier for a signed decimal integer.
    - In `printf("%d", n)` it prints `n` as a decimal number; in `scanf("%d", &n)` it reads a decimal number into `n`.

    Common format specifiers

    | Specifier | Data type |
    |---|---|
    | %d or %i | int |
    | %f | float |
    | %lf | double |
    | %c | char |
    | %s | string |
    | %u | unsigned int |
    | %x | hexadecimal |

81. **(ii) if......else statement এর format লিখ। 1+3+5+7+\dots+n সিরিজটির যোগফল নির্ণয়ের জন্য C-language এ একটি প্রোগ্রাম লিখ।** *[BPSC Assistant Network Engineer 2020 compact it 955 (ET: N/A)]*

   Answer:

   **Part 1 — the format of an `if…else` statement**
   ```c
      if (condition) {
          /* runs when the condition is TRUE  (non-zero) */
      }
      else {
          /* runs when the condition is FALSE (zero)     */
      }
   ```
   - The condition must evaluate to true (**non-zero**) or false (**zero**). C has no separate boolean type in its older standards — any non-zero value counts as true.
   - The `else` part is **optional**.
   - For more than two paths, an `else if` ladder is used:
   ```c
      if (marks >= 80)       printf("A+");
      else if (marks >= 70)  printf("A");
      else if (marks >= 60)  printf("A-");
      else                   printf("Fail");
   ```
   - For a single statement the braces may be omitted, but **always writing them** prevents the classic bug where a second line silently falls outside the `if`.

   **Part 2 — the program for `1 + 3 + 5 + 7 + … + n`**
   ```c
      #include <stdio.h>

      int main(void) {
          int n, i, sum = 0;

          printf("Enter n: ");
          scanf("%d", &n);

          for (i = 1; i <= n; i += 2)        /* step by 2 -> only odd numbers */
              sum += i;

          if (sum > 0)
              printf("Sum of the odd series = %d\n", sum);
          else
              printf("No terms to add\n");

          return 0;
      }
   ```

   Dry run for `n = 9`

   | Step | i | sum before | sum after |
   |---|---|---|---|
   | 1 | 1 | 0 | **1** |
   | 2 | 3 | 1 | **4** |
   | 3 | 5 | 4 | **9** |
   | 4 | 7 | 9 | **16** |
   | 5 | 9 | 16 | **25** |
   | — | 11 | 11 > 9 → stop | **25** |

   ```
      Enter n: 9
      Sum of the odd series = 25
   ```

   **A striking property — the answer is always a perfect square**
   ```
      1                   = 1  = 1^2
      1 + 3               = 4  = 2^2
      1 + 3 + 5           = 9  = 3^2
      1 + 3 + 5 + 7       = 16 = 4^2
      1 + 3 + 5 + 7 + 9   = 25 = 5^2

      The sum of the first k odd numbers is exactly  k^2 .
   ```
   ```c
      int k = (n + 1) / 2;      /* how many odd numbers up to n */
      sum = k * k;              /* O(1) - no loop at all        */
   ```

   Points to note
   - Stepping `i += 2` is better than testing `if (i % 2 != 0)` inside a step-by-1 loop — it does half the work for the same result.
   - Complexity: loop **O(n)**, closed formula **O(1)**. Giving both shows you understand the mathematics behind the loop.

82. **An employee’s total weekly pay is calculated by multiplying the hourly wage and number of regular hours plus any overtime pays which in turn is calculated as total overtime hours multiplied by 1.5 times the hourly wage. Write a program that takes as inputs the hourly wage, total regular hours, and total overtime hours and prints an employee’s total weekly pay.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 985 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

   Answer:

   The pay rule
   ```
      Regular pay  =  hourly wage  x  regular hours
      Overtime pay =  overtime hours  x  (1.5 x hourly wage)
      -------------------------------------------------------
      TOTAL pay    =  regular pay  +  overtime pay
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          float wage, regularHours, overtimeHours;
          float regularPay, overtimePay, totalPay;

          printf("Enter hourly wage: ");
          scanf("%f", &wage);
          printf("Enter total regular hours: ");
          scanf("%f", &regularHours);
          printf("Enter total overtime hours: ");
          scanf("%f", &overtimeHours);

          regularPay  = wage * regularHours;
          overtimePay = overtimeHours * (1.5f * wage);   /* 1.5x rate */
          totalPay    = regularPay + overtimePay;

          printf("\nRegular pay  = %.2f\n", regularPay);
          printf("Overtime pay = %.2f\n", overtimePay);
          printf("TOTAL weekly pay = %.2f\n", totalPay);
          return 0;
      }
   ```

   Worked example
   ```
      Hourly wage    : 200.00
      Regular hours  :  40
      Overtime hours :   8

      Regular pay  = 200 x 40            =  8000.00
      Overtime pay = 8 x (1.5 x 200)
                   = 8 x 300             =  2400.00
      ----------------------------------------------
      TOTAL        =                       10400.00
   ```
   ```
      Enter hourly wage: 200
      Enter total regular hours: 40
      Enter total overtime hours: 8

      Regular pay  = 8000.00
      Overtime pay = 2400.00
      TOTAL weekly pay = 10400.00
   ```

   A few more cases

   | Wage | Regular hrs | Overtime hrs | Regular pay | Overtime pay | Total |
   |---|---|---|---|---|---|
   | 100 | 40 | 0 | 4,000 | 0 | **4,000** |
   | 100 | 40 | 10 | 4,000 | 1,500 | **5,500** |
   | 250 | 35 | 5 | 8,750 | 1,875 | **10,625** |

   **Reading the question carefully**
   ```
      "overtime pays ... calculated as total overtime hours
       multiplied by 1.5 times the hourly wage"

      So the 1.5 multiplies the WAGE, not the hours :

         CORRECT :  overtimeHours x (1.5 x wage)
         WRONG   :  (1.5 x overtimeHours) x wage

      (They happen to give the same number here, but the second
       misreads the rule - and would be wrong the moment the
       rule became "1.5x for the first 5 hours, 2x after that".)
   ```

   Points to note
   - Use `float` or `double` for money in an exam, with `%.2f` for two decimal places. In real software, store **paisa as an integer** — binary floating point cannot represent 0.10 exactly.
   - Complexity: **O(1)**.

83. **Write a C program: 1+2^n+3^n+4^n+\dots\dots\dots\dots+n^n (where n>0).** *[NACTAR Assistant Instructor (ICT) 2020 compact it 990-991 (ET: N/A)]*

   Answer: Read the series carefully — the **exponent stays `n` for every term**, while only the base changes.
   ```
      1 + 2^n + 3^n + 4^n + ... + n^n

      For n = 3 :  1 + 2^3 + 3^3  =  1 + 8 + 27  =  36
                      ^^^^^ ^^^^^
                      exponent is 3 in BOTH, not 2 and 3
   ```

   ```c
      #include <stdio.h>
      #include <math.h>

      int main(void) {
          int n, i;
          double sum = 0;

          printf("Enter n (n > 0): ");
          scanf("%d", &n);

          for (i = 1; i <= n; i++)
              sum += pow(i, n);            /* i raised to the power n */

          printf("Sum = %.0lf\n", sum);
          return 0;
      }
   ```

   Dry run for `n = 4`

   | i | i^n = i⁴ | sum after |
   |---|---|---|
   | 1 | 1 | **1** |
   | 2 | 16 | **17** |
   | 3 | 81 | **98** |
   | 4 | 256 | **354** |

   ```
      Enter n (n > 0): 4
      Sum = 354
   ```

   Doing it without `pow()` — safer with integers
   ```c
      long long power(int base, int exp) {
          long long result = 1;
          for (int k = 0; k < exp; k++)
              result *= base;
          return result;
      }
      ...
      for (i = 1; i <= n; i++)
          sum += power(i, n);
   ```
   ```
      Why avoid pow() for integers :

      pow() returns a DOUBLE. For large values the rounding
      can give 124.99999999 instead of 125, and casting to
      int then truncates it to 124.

      An integer power loop is exact.
   ```

   **Overflow grows very fast here**
   ```
      n = 5  :  sum =       3,413
      n = 10 :  sum = about 1.4 x 10^10   -> already past int
      n = 15 :  sum = about 4.4 x 10^17   -> near the long long limit
      n = 20 :  overflows long long
   ```

   Points to note
   - Compile with **`-lm`** on Linux when using `math.h`: `gcc prog.c -lm`. Forgetting it gives "undefined reference to pow".
   - Complexity: **O(n log n)** with fast exponentiation, or **O(n²)** with the simple power loop (n terms × up to n multiplications each).

84. **X is an integer stream of N numbers. You have to select 2 data P and Q such that A <= (P+Q) <= B. Write an algorithm / pseudo code/ C program how many ways you can select P & Q. The time complexity must be n log n.** *[Combined 4 Banks Assistant Programmer 2020 compact it 1005-1006 (ET: DU)]*

Answer: Sort the array first, then for each element use binary search to find the valid range of partners. Sorting costs `O(n log n)` and the `n` binary searches cost `O(n log n)` as well.

    ```c
    #include <stdio.h>
    #include <stdlib.h>

    int cmp(const void *x, const void *y) { return (*(int*)x - *(int*)y); }

    // first index > lo with value >= target
    int lowerBound(int a[], int lo, int hi, int target) {
        int mid, ans = hi + 1;
        while (lo <= hi) {
            mid = lo + (hi - lo) / 2;
            if (a[mid] >= target) { ans = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        return ans;
    }

    // first index > lo with value > target
    int upperBound(int a[], int lo, int hi, int target) {
        int mid, ans = hi + 1;
        while (lo <= hi) {
            mid = lo + (hi - lo) / 2;
            if (a[mid] > target) { ans = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        return ans;
    }

    int countPairs(int a[], int n, int A, int B) {
        int i, count = 0, left, right;

        qsort(a, n, sizeof(int), cmp);           // O(n log n)

        for (i = 0; i < n; i++) {
            // partner must lie in [A - a[i], B - a[i]], and sit after index i
            left  = lowerBound(a, i + 1, n - 1, A - a[i]);
            right = upperBound(a, i + 1, n - 1, B - a[i]) - 1;
            if (right >= left) count += (right - left + 1);
        }
        return count;
    }

    int main(void) {
        int a[] = {1, 3, 5, 7, 9};
        printf("Number of ways = %d\n", countPairs(a, 5, 8, 12));
        return 0;
    }
    ```

    - For `a = {1,3,5,7,9}` with `A = 8, B = 12`, the valid pairs are (1,7), (1,9), (3,5), (3,7), (3,9), (5,7) — that is 6 ways.
    - Searching only from `i + 1` onwards prevents counting the same pair twice.
    - Total time complexity `O(n log n)`, space `O(1)` beyond the input.

85. **Write a code in C/C++ that will output the 2nd largest number. (If N>=1)** *[Combined 4 Banks Assistant Programmer 2020 compact it 1008-1009 (ET: DU)]*

   Answer: One pass through the array, keeping **two** running values — the largest and the second largest.

   ```c
      #include <stdio.h>
      #include <limits.h>

      int main(void) {
          int a[100], n, i;
          int first = INT_MIN, second = INT_MIN;

          printf("Enter n: ");
          scanf("%d", &n);
          printf("Enter %d numbers: ", n);
          for (i = 0; i < n; i++)
              scanf("%d", &a[i]);

          for (i = 0; i < n; i++) {
              if (a[i] > first) {
                  second = first;          /* the old champion steps down */
                  first  = a[i];           /* the new champion takes over */
              }
              else if (a[i] > second && a[i] != first) {
                  second = a[i];           /* a new runner-up             */
              }
          }

          if (second == INT_MIN)
              printf("No second largest element exists\n");
          else
              printf("Second largest = %d\n", second);

          return 0;
      }
   ```

   Dry run on `{12, 35, 1, 10, 34, 1}`

   | i | a[i] | Condition met | first | second |
   |---|---|---|---|---|
   | init | — | — | −∞ | −∞ |
   | 0 | 12 | `> first` | **12** | −∞ |
   | 1 | 35 | `> first` | **35** | **12** |
   | 2 | 1 | neither | 35 | 12 |
   | 3 | 10 | neither | 35 | 12 |
   | 4 | 34 | `> second` | 35 | **34** |
   | 5 | 1 | neither | **35** | **34** |

   ```
      Second largest = 34
   ```

   **The two lines that must be in the right order**
   ```
      if (a[i] > first) {
          second = first;      <- FIRST save the old champion
          first  = a[i];       <- THEN crown the new one
      }

      Reversing these two lines destroys the old value of
      `first` before it can be saved, and `second` ends up
      equal to `first`.
   ```

   **Why `a[i] != first` is needed**
   ```
      Array : {5, 5, 3}

      Without the check :
         a[0]=5 -> first=5
         a[1]=5 -> not > first , but > second -> second = 5
         Result : second largest = 5 , same as the largest.

      With the check, second becomes 3 - the second DISTINCT value.

      Which behaviour is wanted depends on the question. State
      your assumption.
   ```

   Edge cases

   | Input | Output |
   |---|---|
   | n = 1, `{7}` | "No second largest element exists" |
   | `{5, 5, 5}` | "No second largest element exists" (no distinct runner-up) |
   | `{3, 9}` | 3 |

   Points to note
   - Complexity: **O(n)** time, **O(1)** space — a single pass. Sorting the array and taking the second-last element also works but costs **O(n log n)**.
   - `INT_MIN` from `<limits.h>` is the correct starting value, because it is smaller than any possible `int` in the array.

86. **0 থেকে n সংখ্যক পর্যন্ত Fibonacci Series লেখার জন্য প্রোগ্রাম লিখুন।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1040-1041 (ET: DPI)]*

   Answer:

   Fibonacci-র নিয়ম
   ```
      F(0) = 0 ,  F(1) = 1
      F(n) = F(n-1) + F(n-2)

      0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, ...
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i;
          long long a = 0, b = 1, next;

          printf("Enter number of terms: ");
          scanf("%d", &n);

          printf("Fibonacci Series: ");
          for (i = 0; i < n; i++) {
              printf("%lld ", a);
              next = a + b;
              a = b;
              b = next;
          }
          printf("\n");
          return 0;
      }
   ```

   Dry run — প্রথম ছয়টি পদ

   | i | ছাপা হলো (a) | next = a+b | a নতুন | b নতুন |
   |---|---|---|---|---|
   | 0 | **0** | 0+1 = 1 | 1 | 1 |
   | 1 | **1** | 1+1 = 2 | 1 | 2 |
   | 2 | **1** | 1+2 = 3 | 2 | 3 |
   | 3 | **2** | 2+3 = 5 | 3 | 5 |
   | 4 | **3** | 3+5 = 8 | 5 | 8 |
   | 5 | **5** | 5+8 = 13 | 8 | 13 |

   ```
      Enter number of terms: 10
      Fibonacci Series: 0 1 1 2 3 5 8 13 21 34
   ```

   **"০ থেকে n পর্যন্ত" দুভাবে পড়া যায়**
   ```
      (ক) প্রথম n-টি পদ          ->  উপরের প্রোগ্রাম
      (খ) মান n ছাড়ানোর আগ পর্যন্ত সব পদ :

          long long a = 0, b = 1, next;
          while (a <= n) {
              printf("%lld ", a);
              next = a + b;  a = b;  b = next;
          }

          n = 20 হলে :  0 1 1 2 3 5 8 13
   ```
   - পরীক্ষায় **কোনটি ধরে নিলেন তা এক লাইনে লিখে দিন** — তাহলে যেটিই চাওয়া হোক নম্বর নিরাপদ।

   Recursive সংস্করণ কেন খারাপ
   ```c
      int fib(int n) {
          if (n <= 1) return n;
          return fib(n-1) + fib(n-2);     /* O(2^n) - ভয়াবহ ধীর */
      }
   ```
   ```
      একই মান বারবার হিসাব হয়। n = 50-এ ২০০ কোটিরও বেশি কল।
      Iterative সংস্করণ O(n) - সঙ্গে সঙ্গে উত্তর দেয়।
   ```

   Points to note
   - **`long long` ব্যবহার করুন** — F(47) ৩২-বিট `int`-এ আর আঁটে না।
   - পরপর দুটি Fibonacci সংখ্যার অনুপাত **সোনালি অনুপাত ≈ 1.618**-এর দিকে এগোয়।

87. **Write a program in C to find the sum of following series: $1^2+2^2+3^2+\dots\dots\dots\dots+n^2$** *[Bangladesh Competition Commission Programmer 2019 compact it 1061 (ET: DU)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i;
          long long sum = 0;

          printf("Enter n: ");
          scanf("%d", &n);

          for (i = 1; i <= n; i++)
              sum += (long long)i * i;

          printf("Sum = %lld\n", sum);
          printf("Formula check n(n+1)(2n+1)/6 = %lld\n",
                 (long long)n * (n + 1) * (2 * n + 1) / 6);
          return 0;
      }
   ```

   Dry run for `n = 5`

   | i | i² | sum after |
   |---|---|---|
   | 1 | 1 | **1** |
   | 2 | 4 | **5** |
   | 3 | 9 | **14** |
   | 4 | 16 | **30** |
   | 5 | 25 | **55** |

   ```
      Enter n: 5
      Sum = 55
      Formula check n(n+1)(2n+1)/6 = 55
   ```

   **The closed formula**
   ```
      1^2 + 2^2 + ... + n^2  =  n(n + 1)(2n + 1) / 6

      n = 5  :  5 x 6 x 11 / 6  =  330 / 6  =  55   ✓
      n = 10 :  10 x 11 x 21 / 6 = 2310 / 6 = 385   ✓
   ```
   - The division by 6 is always exact, because among `n`, `n+1` and `2n+1` the product is always divisible by 6.

   Related formulas

   | Series | Formula |
   |---|---|
   | 1 + 2 + … + n | `n(n+1)/2` |
   | **1² + 2² + … + n²** | **`n(n+1)(2n+1)/6`** |
   | 1³ + 2³ + … + n³ | `[n(n+1)/2]²` |
   | 1 + 3 + 5 + … (k odd numbers) | `k²` |

   **Why `long long` and the cast matter**
   ```
      With plain int :
         n = 2000  ->  true sum is about 2.7 billion
                       int holds only up to 2.147 billion
                       -> silent OVERFLOW, wrong answer, no warning

      (long long)i * i  forces the multiplication itself to be
      done in 64 bits, not just the addition.
   ```

   Points to note
   - Printing a `long long` needs **`%lld`**. Using `%d` prints garbage.
   - Loop **O(n)**, formula **O(1)**. Computing both and showing they agree is a good habit — it catches arithmetic mistakes instantly.

88. **A prim number is a number that is evenly divided by only 1 and itself. Write a program to your favorite language to print the first 100 prime numbers.** *[Bangladesh Competition Commission Programmer 2019 compact it 1062 (ET: DU)]*

   Answer: Read the wording carefully — the question asks for **the first 100 prime numbers**, not the primes **up to 100**. Those are very different.
   ```
      primes UP TO 100      ->  2, 3, 5, ... 97      (25 numbers)
      the FIRST 100 primes  ->  2, 3, 5, ... 541     (100 numbers)
   ```

   ```c
      #include <stdio.h>

      int isPrime(int n) {
          int i;
          if (n < 2) return 0;
          for (i = 2; i * i <= n; i++)
              if (n % i == 0) return 0;
          return 1;
      }

      int main(void) {
          int count = 0, num = 2;

          printf("The first 100 prime numbers:\n");
          while (count < 100) {            /* keep going until 100 are found */
              if (isPrime(num)) {
                  printf("%d ", num);
                  count++;
                  if (count % 10 == 0) printf("\n");   /* 10 per line */
              }
              num++;
          }
          return 0;
      }
   ```

   Output
   ```
      2   3   5   7  11  13  17  19  23  29
     31  37  41  43  47  53  59  61  67  71
     73  79  83  89  97 101 103 107 109 113
    127 131 137 139 149 151 157 163 167 173
    179 181 191 193 197 199 211 223 227 229
    233 239 241 251 257 263 269 271 277 281
    283 293 307 311 313 317 331 337 347 349
    353 359 367 373 379 383 389 397 401 409
    419 421 431 433 439 443 449 457 461 463
    467 479 487 491 499 503 509 521 523 541
   ```
   - **The 100th prime is 541.**

   **The structural difference from "primes up to N"**
   ```
      PRIMES UP TO N :         a FOR loop with a known end
         for (i = 2; i <= N; i++) ...

      FIRST K PRIMES :         a WHILE loop with a COUNTER
         while (count < K) { ... num++; }

      The second cannot be a for loop, because you do not know
      in advance how far you must search.
   ```

   Why `i * i <= n` is enough
   ```
      If n = a x b with both a, b > sqrt(n), then a x b > n -
      impossible. So one factor is always at or below sqrt(n).
   ```

   Points to note
   - Complexity: roughly **O(k · √p)** where p is the k-th prime. For k = 100 this is instant; for k = 1,000,000 a **segmented sieve** would be needed.
   - `if (count % 10 == 0) printf("\n")` formats the output ten per line — a small touch that makes 100 numbers readable instead of one long wrapped line.

89. **(গ) Array processor কী? $1+\frac{1}{2}+\frac{1}{3}+\dots\dots\dots\dots+\frac{1}{N}$ ধারাটির যোগফল নির্ণয়ের জন্য C ভাষায় একটি প্রোগ্রাম লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1072-1073 (ET: N/A)]*

Answer:

    Array processor
    - A processor designed to perform the same operation on many data elements at the same time, using multiple processing elements that work in lock step under one control unit.
    - It belongs to the SIMD class (Single Instruction, Multiple Data) of Flynn's classification.
    - Instead of adding two arrays element by element in a loop, an array processor adds all elements in one instruction cycle.
    - Uses: weather forecasting, image and signal processing, matrix and vector computation, scientific simulation. Modern GPUs follow the same principle.

    Program for the harmonic series `1 + 1/2 + 1/3 + ... + 1/N`
    ```c
    #include <stdio.h>

    int main(void) {
        int n, i;
        float sum = 0;

        printf("Enter N: ");
        scanf("%d", &n);

        for (i = 1; i <= n; i++)
            sum += 1.0 / i;              // 1.0 forces floating point division

        printf("Sum of the series = %.5f\n", sum);
        return 0;
    }
    ```

    - Writing `1 / i` instead of `1.0 / i` would give integer division and a wrong answer of 1.
    - For `N = 5` the sum is about `2.28333`. This harmonic series grows very slowly and diverges as `N → ∞`.

90. **(ক) একটি Array তে পাঁচটি সংখ্যা Input হিসেবে নিয়ে তাদের গড় বের করার জন্য C প্রোগ্রামিং ল্যাঙ্গুয়েজে কোড লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1082-1083 (ET: N/A)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int a[5], i, sum = 0;
          float average;

          printf("Enter 5 numbers: ");
          for (i = 0; i < 5; i++) {
              scanf("%d", &a[i]);
              sum += a[i];               /* input ও যোগ একসাথেই */
          }

          average = (float)sum / 5;      /* cast ছাড়া integer division হবে */

          printf("Sum = %d\n", sum);
          printf("Average = %.2f\n", average);
          return 0;
      }
   ```

   Dry run — ইনপুট `10 25 30 15 20`

   | i | a[i] | sum |
   |---|---|---|
   | 0 | 10 | 10 |
   | 1 | 25 | 35 |
   | 2 | 30 | 65 |
   | 3 | 15 | 80 |
   | 4 | 20 | **100** |

   ```
      average = 100 / 5 = 20.00
   ```
   ```
      Enter 5 numbers: 10 25 30 15 20
      Sum = 100
      Average = 20.00
   ```

   **`(float)` cast-টি কেন অপরিহার্য**
   ```
      ভুল :   average = sum / 5;

              sum ও 5 দুটোই int, তাই C INTEGER DIVISION করে।
              sum = 102 হলে  102 / 5 = 20  (20.4 নয়) -
              দশমিক অংশটি নিঃশব্দে কেটে যায়।

      ঠিক :   average = (float)sum / 5;

              cast-এর ফলে পুরো হিসাবটি floating point-এ হয়।
   ```
   - এটিই C-তে গড় বের করার সবচেয়ে সাধারণ ভুল।

   ব্যবহারকারীর দেওয়া সংখ্যক উপাদানের জন্য
   ```c
      int a[100], n, i, sum = 0;
      printf("How many numbers? ");
      scanf("%d", &n);
      for (i = 0; i < n; i++) { scanf("%d", &a[i]); sum += a[i]; }
      printf("Average = %.2f\n", (float)sum / n);
   ```

   Points to note
   - জটিলতা: **O(n)** সময়, **O(n)** জায়গা (array রাখার জন্য)। শুধু গড় দরকার হলে array-ই লাগে না — একটি `sum` চলকই যথেষ্ট, তখন জায়গা **O(1)**।
   - `%.2f` দিয়ে দুই দশমিক ঘর ছাপা হয়। `%d` দিয়ে float ছাপলে অর্থহীন সংখ্যা আসবে।

91. **(খ) $ax^2+bx+c=0$ সমীকরণটির x চলকের মান নির্ণয়ের জন্য C প্রোগ্রামিং ল্যাঙ্গুয়েজে একটি কোড লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1084-1085 (ET: N/A)]*

Answer: The roots come from `x = (−b ± √(b² − 4ac)) / 2a`, and the discriminant `D = b² − 4ac` selects one of three cases.

    ```c
    #include <stdio.h>
    #include <math.h>

    int main(void) {
        float a, b, c, d, x1, x2;

        printf("Enter a, b, c: ");
        scanf("%f %f %f", &a, &b, &c);

        if (a == 0) { printf("Not a quadratic equation\n"); return 0; }

        d = b * b - 4 * a * c;

        if (d > 0) {
            x1 = (-b + sqrt(d)) / (2 * a);
            x2 = (-b - sqrt(d)) / (2 * a);
            printf("Roots are real and different: x1 = %.2f, x2 = %.2f\n", x1, x2);
        }
        else if (d == 0) {
            x1 = -b / (2 * a);
            printf("Roots are real and equal: x1 = x2 = %.2f\n", x1);
        }
        else {
            printf("Roots are imaginary: %.2f + %.2fi and %.2f - %.2fi\n",
                   -b / (2 * a), sqrt(-d) / (2 * a),
                   -b / (2 * a), sqrt(-d) / (2 * a));
        }
        return 0;
    }
    ```

    - Example: `a=1, b=-7, c=12` gives `D = 49 − 48 = 1`, so the roots are 4 and 3.
    - `sqrt(-d)` is used in the imaginary branch because `d` itself is negative there.

92. **What is the equivalant code of the following statement in while loop format?** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1107 (ET: AUST)]*
```c
for(a=1; a<=100; a++)
    printf("%d\n", a*a);
```

   Answer:

   The original `for` loop
   ```c
      for (a = 1; a <= 100; a++)
          printf("%d\n", a * a);
   ```

   The equivalent `while` loop
   ```c
      a = 1;                       /* initialisation moves BEFORE the loop */
      while (a <= 100) {           /* condition stays in the header        */
          printf("%d\n", a * a);
          a++;                     /* increment moves to the END of body   */
      }
   ```

   **How the three parts of a `for` loop map across**

   | `for` part | Where it goes in `while` |
   |---|---|
   | **Initialisation** `a = 1` | A statement **before** the `while` |
   | **Condition** `a <= 100` | Inside the `while (...)` header |
   | **Increment** `a++` | The **last statement inside** the body |

   ```
      for ( INIT ; COND ; INCR )          INIT;
          BODY                 <===>      while ( COND ) {
                                              BODY
                                              INCR;
                                          }
   ```

   Both print the same thing
   ```
      1
      4
      9
      16
      ...
      10000           (100 x 100)
   ```

   **The one place where the two are NOT identical**
   ```
      If the body contains  continue :

         for (a = 1; a <= 100; a++) {
             if (a % 2) continue;      /* jumps to a++  -> fine */
             printf("%d\n", a);
         }

         a = 1;
         while (a <= 100) {
             if (a % 2) continue;      /* jumps to the CONDITION,
                                          skipping a++  -> INFINITE LOOP */
             printf("%d\n", a);
             a++;
         }

      In a `for` loop, `continue` still runs the increment.
      In a `while` loop it does not.
   ```
   This is a classic interview question and a real source of bugs.

   The `do-while` version, for completeness
   ```c
      a = 1;
      do {
          printf("%d\n", a * a);
          a++;
      } while (a <= 100);
   ```
   - Equivalent **only because** the condition is true at the start. A `do-while` always runs its body **at least once**, even when the condition is false from the beginning.

   Points to note
   - All three loops are interchangeable in C. Use **`for`** when the number of repetitions is known, **`while`** when it depends on a condition, and **`do-while`** when the body must run at least once (a menu, for example).
   - Complexity is **O(n)** in every version — the choice of loop changes readability, never speed.

93. **(a) Write a Java/C program to find the sum of the following series? $\frac{1}{1!} + \frac{2}{2!} + \frac{3}{3!} + \dots\dots\dots\dots + \frac{N}{N!}$** *[BPSC Assistant Programmer (ICT) 2019 compact it 1139 (ET: N/A)]*

   Answer:

   Reading the series
   ```
       1      2      3            N
      --- + ---- + ---- + ... + ----
      1!     2!     3!           N!

      Term i  =  i / i!
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i;
          double fact = 1, sum = 0;

          printf("Enter N: ");
          scanf("%d", &n);

          for (i = 1; i <= n; i++) {
              fact *= i;                   /* fact now holds i!     */
              sum  += (double)i / fact;    /* add i / i!            */
          }

          printf("Sum of the series = %.6lf\n", sum);
          return 0;
      }
   ```

   Dry run for `N = 5`

   | i | fact = fact × i (= i!) | term = i / i! | sum |
   |---|---|---|---|
   | 1 | 1 | 1/1 = 1.000000 | **1.000000** |
   | 2 | 2 | 2/2 = 1.000000 | **2.000000** |
   | 3 | 6 | 3/6 = 0.500000 | **2.500000** |
   | 4 | 24 | 4/24 = 0.166667 | **2.666667** |
   | 5 | 120 | 5/120 = 0.041667 | **2.708333** |

   ```
      Enter N: 5
      Sum of the series = 2.708333
   ```

   **Why carrying `fact` forward matters**
   ```
      WRONG approach : call a factorial() function inside the loop

         for (i = 1; i <= n; i++)
             sum += (double)i / factorial(i);     /* O(n^2) */

      Each call recomputes the whole product from 1 again.

      RIGHT approach : fact *= i;

         i! = (i-1)! x i , so one multiplication per term.
         The loop stays O(n), and no value is ever recomputed.
   ```

   **A pleasing simplification**
   ```
         i        i              1
      ------  =  --------  =  --------
        i!       i x (i-1)!    (i-1)!

      So the series is really :

         1/0! + 1/1! + 1/2! + 1/3! + ... + 1/(N-1)!

      which is the Taylor series for  e  (= 2.71828...)

      That is why the sum above is converging on 2.718 -
      at N = 5 it has already reached 2.7083.
   ```

   Points to note
   - Use **`double`**, not `int`, for `fact` — factorials overflow quickly, and `double` keeps going far longer (though it loses exactness past 2⁵³).
   - The `(double)` cast on `i` is essential; without it `i / fact` would still work here because `fact` is a double, but writing the cast makes the intent explicit and protects against a later change of type.
   - Complexity: **O(n)** time, **O(1)** space.

94. **একটি ৯ ধার বিশিষ্ট বহুভুজের প্রতিটির ধার সমান। উক্ত বহুভুজের অভ্যন্তরীণ কোন ডিগ্রিতে প্রকাশের C Program লিখুন।** *[NPCBL Junior Technical Engineer 2019 compact it 1148 (ET: BUET)]*

   Answer: একটি **সুষম বহুভুজের (regular polygon)** প্রতিটি অভ্যন্তরীণ কোণ:
   ```
      অভ্যন্তরীণ কোণ  =  (n - 2) x 180 / n    ডিগ্রি

      এখানে n = বাহুর সংখ্যা
   ```

   ৯ বাহুর বহুভুজের (nonagon) জন্য
   ```
      (9 - 2) x 180 / 9  =  7 x 180 / 9  =  1260 / 9  =  140 ডিগ্রি
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int n;
          float interiorAngle, exteriorAngle, sumOfAngles;

          printf("Enter number of sides: ");
          scanf("%d", &n);

          if (n < 3) {
              printf("A polygon must have at least 3 sides\n");
              return 0;
          }

          sumOfAngles   = (float)(n - 2) * 180;        /* সব কোণের যোগফল */
          interiorAngle = sumOfAngles / n;             /* প্রতিটি কোণ     */
          exteriorAngle = 360.0 / n;                   /* বহিঃস্থ কোণ     */

          printf("Sum of interior angles = %.2f degrees\n", sumOfAngles);
          printf("Each interior angle    = %.2f degrees\n", interiorAngle);
          printf("Each exterior angle    = %.2f degrees\n", exteriorAngle);
          return 0;
      }
   ```

   ```
      Enter number of sides: 9
      Sum of interior angles = 1260.00 degrees
      Each interior angle    = 140.00 degrees
      Each exterior angle    = 40.00 degrees
   ```

   সূত্রটি কোথা থেকে এলো
   ```
      n বাহুর যেকোনো বহুভুজকে কেন্দ্র থেকে কর্ণ টেনে
      (n - 2)টি ত্রিভুজে ভাগ করা যায়।

      প্রতিটি ত্রিভুজের কোণের যোগফল 180 ডিগ্রি
      -> সব কোণের যোগফল = (n - 2) x 180

      সুষম হলে সব কোণ সমান, তাই প্রতিটি = (n-2) x 180 / n
   ```

   কয়েকটি বহুভুজ

   | বাহু n | নাম | কোণের যোগফল | প্রতিটি কোণ |
   |---|---|---|---|
   | 3 | ত্রিভুজ | 180° | 60° |
   | 4 | বর্গ | 360° | 90° |
   | 5 | পঞ্চভুজ | 540° | 108° |
   | 6 | ষড়ভুজ | 720° | 120° |
   | **9** | **নবভুজ** | **1260°** | **140°** |

   Points to note
   - **অভ্যন্তরীণ কোণ + বহিঃস্থ কোণ সব সময় 180°।** এখানে 140 + 40 = 180 ✓ — উত্তর যাচাইয়ের দ্রুততম উপায়।
   - বহিঃস্থ কোণগুলোর যোগফল যেকোনো বহুভুজে সব সময় **360°**, বাহু যতগুলোই হোক।
   - `(float)` cast না দিলে `(n-2) * 180 / n` integer division করবে এবং দশমিক অংশ হারাবে।

95. **Write a program to find the GCD using C/C++.** *[NWPGCL Assistant Engineer (CSE) 2019 compact it 1153 (ET: RUET)]*

   Answer: `GCD` (Greatest Common Divisor, বাংলায় গ.সা.গু) বের করার সবচেয়ে কার্যকর উপায় **Euclid's algorithm**।

   The rule
   ```
      gcd(a, b)  =  gcd(b, a mod b)       and    gcd(a, 0) = a

      Why it works : any number that divides both a and b also
      divides (a mod b), so the set of common divisors never
      changes - but the numbers shrink fast.
   ```

   ```c
      #include <stdio.h>

      int gcd(int a, int b) {
          if (b == 0) return a;            /* base case */
          return gcd(b, a % b);            /* Euclid's step */
      }

      int main(void) {
          int a, b;
          printf("Enter two numbers: ");
          scanf("%d %d", &a, &b);
          printf("GCD of %d and %d = %d\n", a, b, gcd(a, b));
          return 0;
      }
   ```

   Dry run for `a = 54, b = 24`

   | Call | a | b | a mod b | Next call |
   |---|---|---|---|---|
   | 1 | 54 | 24 | 54 % 24 = **6** | gcd(24, 6) |
   | 2 | 24 | 6 | 24 % 6 = **0** | gcd(6, 0) |
   | 3 | 6 | **0** | — | **return 6** |

   ```
      Enter two numbers: 54 24
      GCD of 54 and 24 = 6
   ```

   The iterative version (no recursion, no stack risk)
   ```c
      int gcd(int a, int b) {
          while (b != 0) {
              int r = a % b;
              a = b;
              b = r;
          }
          return a;
      }
   ```

   **LCM comes free once you have the GCD**
   ```
      lcm(a, b)  =  (a x b) / gcd(a, b)

      lcm(54, 24) = 54 x 24 / 6 = 1296 / 6 = 216
   ```
   ```c
      int lcm = (a / gcd(a, b)) * b;    /* divide FIRST to avoid overflow */
   ```

   Comparing the methods

   | Method | Idea | Time |
   |---|---|---|
   | Naive loop | Try every number down from min(a,b) | **O(min(a,b))** |
   | Euclid by subtraction | Repeatedly subtract the smaller | O(min(a,b)) |
   | **Euclid by modulo** | `gcd(b, a % b)` | **O(log min(a,b))** |

   Points to note
   - The modulo version is dramatically faster: for a = 1,000,000 the naive loop may take a million steps; Euclid takes about **30**.
   - The function works whichever order the arguments come in. `gcd(24, 54)` immediately becomes `gcd(54, 24 % 54 = 24)` — one wasted step, then it proceeds normally.

96. **Write a c program to find max price from 20 items.** *[Bangladesh Bank Assistant Programmer 2019 compact it 1155 (ET: DU)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          float price[20], max;
          int i, index = 0;

          printf("Enter prices of 20 items:\n");
          for (i = 0; i < 20; i++)
              scanf("%f", &price[i]);

          max = price[0];                 /* assume the first is highest */
          for (i = 1; i < 20; i++)
              if (price[i] > max) {
                  max = price[i];
                  index = i;              /* remember WHICH item it was */
              }

          printf("Maximum price = %.2f (item number %d)\n", max, index + 1);
          return 0;
      }
   ```

   Sample run (shortened to 5 items to show the idea)
   ```
      Prices : 120.50  89.00  245.75  310.00  99.99

      i=0 : max = 120.50 , index = 0
      i=1 :  89.00 > 120.50 ? No
      i=2 : 245.75 > 120.50 ? Yes -> max = 245.75 , index = 2
      i=3 : 310.00 > 245.75 ? Yes -> max = 310.00 , index = 3
      i=4 :  99.99 > 310.00 ? No

      Maximum price = 310.00 (item number 4)
   ```

   **Why `index + 1` when printing**
   ```
      C arrays are numbered from 0 :

         price[0]  price[1]  price[2]  price[3]
          item 1    item 2    item 3    item 4

      The user thinks in terms of item 1, 2, 3 ...
      so the stored index must be shifted by one when shown.
   ```

   Why `float` and not `int`
   - Prices carry paisa, so an integer type would silently discard them. Use `float` (or better, `double`) and read with `%f`, print with `%.2f`.

   Points to note
   - Complexity: **O(n)** time with `n − 1` comparisons, **O(1)** extra space.
   - Initialise `max` to **`price[0]`, never to 0**. With 0 the program still "works" for positive prices, but it fails the moment any value could be negative (a refund or an adjustment), and it is simply the wrong habit.
   - For money in real software, avoid `float` altogether — store **paisa as an integer** (`long long`), because binary floating point cannot represent 0.10 exactly.

97. **Write a program to calculate GPA, Avg and total marks.** *[Probashi Kallyan Bank Programmer 2019 compact it 1158 (ET: AUST)]*

Answer: Marks are converted to grade points using the standard Bangladeshi grading scale, and the GPA is the average of those points.

    ```c
    #include <stdio.h>

    float getGradePoint(int marks) {
        if (marks >= 80) return 5.0;
        if (marks >= 70) return 4.0;
        if (marks >= 60) return 3.5;
        if (marks >= 50) return 3.0;
        if (marks >= 40) return 2.0;
        if (marks >= 33) return 1.0;
        return 0.0;
    }

    int main(void) {
        int marks[10], n, i, total = 0;
        float gradePointSum = 0, average, gpa;

        printf("Enter number of subjects: ");
        scanf("%d", &n);

        printf("Enter marks of %d subjects: ", n);
        for (i = 0; i < n; i++) {
            scanf("%d", &marks[i]);
            total += marks[i];
            gradePointSum += getGradePoint(marks[i]);
        }

        average = (float)total / n;
        gpa     = gradePointSum / n;

        printf("\nTotal marks = %d\n", total);
        printf("Average = %.2f\n", average);
        printf("GPA = %.2f\n", gpa);
        return 0;
    }
    ```

    - Example: marks `85, 75, 62, 90, 55` give total 367, average 73.40 and GPA `(5+4+3.5+5+3)/5 = 4.10`.
    - A grade point of 0 in any subject normally means the student fails overall, which a real system would check separately.

98. **Write a program of find Prime number in 1 to 100 number. (Using any language)** *[BCC-4TDC Assistant Programmer 2019 compact it 1161 (ET: BCC)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int i, j, isPrime, count = 0;

          printf("Prime numbers from 1 to 100:\n");
          for (i = 2; i <= 100; i++) {        /* 1 is not prime */
              isPrime = 1;
              for (j = 2; j * j <= i; j++)
                  if (i % j == 0) { isPrime = 0; break; }
              if (isPrime) { printf("%d ", i); count++; }
          }
          printf("\nTotal = %d prime numbers\n", count);
          return 0;
      }
   ```

   Output
   ```
      Prime numbers from 1 to 100:
      2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 53 59 61 67 71 73 79 83 89 97
      Total = 25 prime numbers
   ```

   **There are exactly 25 primes below 100** — a figure worth memorising.

   The same program in Python, if any language is allowed
   ```python
      primes = []
      for i in range(2, 101):
          is_prime = True
          for j in range(2, int(i ** 0.5) + 1):
              if i % j == 0:
                  is_prime = False
                  break
          if is_prime:
              primes.append(i)

      print(primes)
      print("Total =", len(primes))
   ```

   Why each piece is there

   | Piece | Reason |
   |---|---|
   | `i = 2` | 1 is **not** prime — a prime needs exactly two distinct divisors |
   | `isPrime = 1` | A flag that starts as "assume prime" and is cleared only on finding a divisor |
   | `j * j <= i` | A factor above √i always pairs with one below, so √i is far enough |
   | `break` | The moment one divisor is found, the answer is settled |

   The primes grouped by ten, for recall
   ```
      1-10   : 2 3 5 7          (4)
      11-20  : 11 13 17 19      (4)
      21-30  : 23 29            (2)
      31-40  : 31 37            (2)
      41-50  : 41 43 47         (3)
      51-60  : 53 59            (2)
      61-70  : 61 67            (2)
      71-80  : 71 73 79         (3)
      81-90  : 83 89            (2)
      91-100 : 97               (1)
                                ---
                                 25
   ```

   Points to note
   - Complexity: **O(n√n)**. For much larger limits use the **Sieve of Eratosthenes** at **O(n log log n)**.
   - **2 is the only even prime.** Every other even number has 2 as a divisor.

99. **Write a program of find max from 20 item price. (Using any language)** *[BCC-4TDC Assistant Programmer 2019 compact it 1161 (ET: BCC)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          float price[20], max;
          int i;

          printf("Enter prices of 20 items:\n");
          for (i = 0; i < 20; i++)
              scanf("%f", &price[i]);

          max = price[0];                 /* assume the first is the highest */
          for (i = 1; i < 20; i++)
              if (price[i] > max)
                  max = price[i];

          printf("Maximum price = %.2f\n", max);
          return 0;
      }
   ```

   The algorithm in words
   ```
      1. Take the FIRST price as the current maximum.
      2. Compare each remaining price with it.
      3. Whenever a bigger price appears, it becomes the new maximum.
      4. After one pass the maximum is the answer.
   ```

   Dry run on a short list `{120.50, 89.00, 245.75, 310.00, 99.99}`

   | i | price[i] | > max? | max after |
   |---|---|---|---|
   | init | — | — | **120.50** |
   | 1 | 89.00 | No | 120.50 |
   | 2 | 245.75 | **Yes** | **245.75** |
   | 3 | 310.00 | **Yes** | **310.00** |
   | 4 | 99.99 | No | **310.00** |

   The same program in Python, if any language is allowed
   ```python
      prices = []
      for i in range(20):
          prices.append(float(input()))

      print("Maximum price =", max(prices))
   ```

   **Why `max = price[0]` and not `max = 0`**
   ```
      With max = 0 the program appears to work for ordinary
      prices - but it is wrong in principle, because 0 is not
      one of the prices. The moment a negative value appears
      (a refund, an adjustment), the answer becomes 0, which
      is not in the list at all.

      Starting with price[0] is always correct.
   ```

   Points to note
   - Complexity: **O(n)** time, **O(1)** space. This is optimal — the maximum cannot be known without examining every value.
   - To also report **which** item was dearest, keep an `index` variable and update it in the same `if`.

100. **Write program for following pattern:** *[BCC-4TDC Assistant Programmer 2019 compact it 1161 (ET: BCC)]*
```text
12345
1234
123
12
1
```

   Answer: An **inverted number triangle** — each row starts at 1 and the rows get shorter.

   Reading the pattern
   ```
      row 1 :  12345     5 digits
      row 2 :  1234      4 digits
      row 3 :  123       3 digits
      row 4 :  12        2 digits
      row 5 :  1         1 digit

      Every row STARTS at 1; only the length changes,
      shrinking from n down to 1. No spaces between digits.
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int n = 5, i, j;

          for (i = n; i >= 1; i--) {        /* row length: 5,4,3,2,1 */
              for (j = 1; j <= i; j++)      /* always start at 1     */
                  printf("%d", j);          /* no space -> "12345"   */
              printf("\n");
          }
          return 0;
      }
   ```

   Output
   ```
      12345
      1234
      123
      12
      1
   ```

   Tracing the loops

   | Outer i | Inner j runs | Line |
   |---|---|---|
   | 5 | 1 2 3 4 5 | `12345` |
   | 4 | 1 2 3 4 | `1234` |
   | 3 | 1 2 3 | `123` |
   | 2 | 1 2 | `12` |
   | 1 | 1 | `1` |

   **The two details that decide the shape**
   ```
      1. OUTER loop DIRECTION
            i from n down to 1   ->  inverted (this question)
            i from 1 up to n     ->  normal:  1 / 12 / 123 / 1234

      2. The SPACE in the printf
            printf("%d",  j)  ->  12345
            printf("%d ", j)  ->  1 2 3 4 5
   ```

   Three related patterns from the same two loops

   | Code change | Output |
   |---|---|
   | `for(i=n;i>=1;i--)` + `printf("%d",j)` | `12345 / 1234 / 123 / 12 / 1` |
   | `for(i=1;i<=n;i++)` + `printf("%d",j)` | `1 / 12 / 123 / 1234 / 12345` |
   | `for(i=1;i<=n;i++)` + `printf("%d",i)` | `1 / 22 / 333 / 4444 / 55555` |

   Points to note
   - Complexity: the digits printed total `n + (n−1) + … + 1 = n(n+1)/2`, so **O(n²)**.
   - **The method for any pattern question**: number the rows, count the characters in each row, then ask what is printed at each position. The first answer gives the inner loop's limit, the second gives what goes inside it.

101. **Write a c program to verify a perfect number. Perfect number is a positive integer which is equal to the sum of its proper positive divisors.** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1190 (ET: N/A)]*

Answer: A proper divisor of `n` is a divisor smaller than `n` itself. If those divisors add up to `n`, it is a perfect number.

     ```c
     #include <stdio.h>

     int main(void) {
         int n, i, sum = 0;

         printf("Enter a positive integer: ");
         scanf("%d", &n);

         for (i = 1; i <= n / 2; i++)     // proper divisors cannot exceed n/2
             if (n % i == 0)
                 sum += i;

         if (sum == n && n > 0)
             printf("%d is a Perfect number\n", n);
         else
             printf("%d is not a Perfect number\n", n);
         return 0;
     }
     ```

     Example — n = 28
     - Proper divisors: `1, 2, 4, 7, 14`
     - Sum = `1 + 2 + 4 + 7 + 14 = 28`, which equals `n`, so 28 is perfect.

     - The loop stops at `n/2` because no proper divisor can be larger than half of `n`.
     - The first few perfect numbers are 6, 28, 496 and 8128.
     - Time complexity `O(n)`; checking only up to `√n` and adding divisor pairs reduces it to `O(√n)`.

102. **Write a program check a number is prime or not prime.** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1211-1212 (ET: N/A)]*

   Answer:

   What makes a number prime
   - It must be **greater than 1** and have **no divisor except 1 and itself**.

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i, isPrime = 1;

          printf("Enter a number: ");
          scanf("%d", &n);

          if (n <= 1)
              isPrime = 0;                 /* 0, 1 and negatives are not prime */
          else
              for (i = 2; i * i <= n; i++)
                  if (n % i == 0) { isPrime = 0; break; }

          if (isPrime) printf("%d is a prime number\n", n);
          else         printf("%d is NOT a prime number\n", n);

          return 0;
      }
   ```

   Dry run for `n = 37`

   | i | i × i | i×i ≤ 37? | 37 % i | Action |
   |---|---|---|---|---|
   | 2 | 4 | Yes | 1 | continue |
   | 3 | 9 | Yes | 1 | continue |
   | 4 | 16 | Yes | 1 | continue |
   | 5 | 25 | Yes | 2 | continue |
   | 6 | 36 | Yes | 1 | continue |
   | 7 | 49 | **No** | — | loop ends → **PRIME** |

   Dry run for `n = 51` (a number that looks prime but is not)

   | i | 51 % i | Action |
   |---|---|---|
   | 2 | 1 | continue |
   | 3 | **0** | **divisor found → NOT prime** (51 = 3 × 17) |

   **Why checking up to √n is enough**
   ```
      If n = a x b and BOTH a > sqrt(n) and b > sqrt(n),
      then a x b > n - impossible.

      So at least one factor is always <= sqrt(n), and
      checking that far finds it.

      For n = 1,000,000 that is 1,000 tests instead of a million.
   ```

   The special cases to get right

   | n | Verdict | Why |
   |---|---|---|
   | 0, 1 | **Not prime** | Fewer than two distinct divisors |
   | negative | Not prime | Primality is defined for integers > 1 |
   | **2** | **Prime** | The only even prime |
   | 4, 6, 8 … | Not prime | Divisible by 2 |

   Points to note
   - Write **`i * i <= n`**, not `i <= sqrt(n)`. Calling `sqrt()` every iteration is slower and brings floating-point rounding into an integer problem.
   - Complexity: **O(√n)** time, **O(1)** space.

103. **Suppose an array is {4,5,6,7}. Write a C program that will output like {4,5}, {4,6}, {4,7}, {5,6}, {5,7}, {6,7}.** *[NWPGCL Assistant Engineer (CSE) 2018 compact it 1212-1213 (ET: N/A)]*

   Answer: The task is to print every **unordered pair** — each pair once, with no element paired with itself.

   ```c
      #include <stdio.h>

      int main(void) {
          int a[] = {4, 5, 6, 7};
          int n = sizeof(a) / sizeof(a[0]);
          int i, j, first = 1;

          for (i = 0; i < n - 1; i++) {
              for (j = i + 1; j < n; j++) {      /* start AFTER i */
                  if (!first) printf(", ");
                  printf("{%d,%d}", a[i], a[j]);
                  first = 0;
              }
          }
          printf("\n");
          return 0;
      }
   ```

   Output
   ```
      {4,5}, {4,6}, {4,7}, {5,6}, {5,7}, {6,7}
   ```

   Tracing the loops

   | i | a[i] | j runs | Pairs produced |
   |---|---|---|---|
   | 0 | 4 | 1, 2, 3 | `{4,5} {4,6} {4,7}` |
   | 1 | 5 | 2, 3 | `{5,6} {5,7}` |
   | 2 | 6 | 3 | `{6,7}` |
   | 3 | — | outer loop stops at `n−1` | — |

   **The one line that does all the work: `j = i + 1`**
   ```
      j = 0      ->  would give {4,4} {4,5} ... {5,4} ...
                     i.e. self-pairs AND duplicates in both orders

      j = i      ->  removes the reversed duplicates but keeps
                     the self-pairs {4,4}

      j = i + 1  ->  CORRECT. Each unordered pair appears exactly
                     once, and nothing is paired with itself.
   ```

   How many pairs there are
   ```
      Number of pairs  =  nC2  =  n(n-1) / 2

      For n = 4 :  4 x 3 / 2  =  6     ✓  matches the output
      For n = 10:  10 x 9 / 2 = 45
   ```

   The `first` flag
   - It exists only so that the separator `", "` appears **between** pairs and not before the first one or after the last. Without it the output would start or end with a stray comma.

   Points to note
   - Complexity: **O(n²)** time — the nested loops run `n(n−1)/2` times — and **O(1)** extra space.
   - The same `j = i + 1` pattern generates all pairs in many algorithms: finding duplicates, the two-sum problem, and computing all distances between points.

104. **Write a program using any programming language that reads five numbers from keyboard and display the smaller, larger and average of those numbers.** *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1217-1218 (ET: N/A)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int a[5], i, sum = 0, min, max;
          float average;

          printf("Enter five numbers: ");
          for (i = 0; i < 5; i++) {
              scanf("%d", &a[i]);
              sum += a[i];                 /* add while reading */
          }

          min = max = a[0];                /* both start at the FIRST element */
          for (i = 1; i < 5; i++) {
              if (a[i] < min) min = a[i];
              if (a[i] > max) max = a[i];  /* one pass finds BOTH */
          }

          average = (float)sum / 5;        /* the cast is essential */

          printf("Smallest = %d\n", min);
          printf("Largest  = %d\n", max);
          printf("Average  = %.2f\n", average);
          return 0;
      }
   ```

   Dry run for `25, 10, 48, 7, 30`

   | i | a[i] | min | max | sum |
   |---|---|---|---|---|
   | init | — | **25** | **25** | 120 |
   | 1 | 10 | **10** | 25 | |
   | 2 | 48 | 10 | **48** | |
   | 3 | 7 | **7** | 48 | |
   | 4 | 30 | **7** | **48** | |

   ```
      average = 120 / 5 = 24.00
   ```
   ```
      Enter five numbers: 25 10 48 7 30
      Smallest = 7
      Largest  = 48
      Average  = 24.00
   ```

   **Two details that decide whether the program is correct**
   ```
      1. min = max = a[0]

         Starting min at 0 breaks on an all-positive array
         (min would stay 0, a value not present).
         Starting max at 0 breaks on an all-negative array.
         a[0] is always safe, because it IS an element.

      2. (float)sum / 5

         Without the cast, sum and 5 are both int, so C does
         INTEGER DIVISION : 122/5 would give 24, not 24.4.
   ```

   **Why one loop finds both**
   - Minimum and maximum are independent tests on the same element, so there is no reason to walk the array twice. One pass costs `2(n−1)` comparisons instead of `2(n−1)` spread over two passes — same count, half the memory traffic.

   Points to note
   - Complexity: **O(n)** time, **O(n)** space for the array. If the numbers are not needed afterwards, no array is required at all and the space drops to **O(1)**.
   - `%.2f` prints two decimal places. Using `%d` on a `float` prints garbage.

105. **Write a program to read the coordinates of the end points of a line and to find its length.** *[Multiple Ministry Assistant Programmer 2017 compact it 1231 (ET: N/A)]*

   Answer: The length of a line between two points comes from the **distance formula**, which is simply Pythagoras's theorem.
   ```
      d  =  sqrt( (x2 - x1)^2  +  (y2 - y1)^2 )
   ```
   ```
                      (x2, y2)
                        *
                      / |
                 d  /   | (y2 - y1)
                  /     |
                *-------+
            (x1,y1) (x2-x1)

      The horizontal and vertical gaps form a right-angled
      triangle; the line itself is the hypotenuse.
   ```

   ```c
      #include <stdio.h>
      #include <math.h>

      int main(void) {
          float x1, y1, x2, y2, length;

          printf("Enter coordinates of the first point (x1 y1): ");
          scanf("%f %f", &x1, &y1);
          printf("Enter coordinates of the second point (x2 y2): ");
          scanf("%f %f", &x2, &y2);

          length = sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));

          printf("Length of the line = %.2f\n", length);
          return 0;
      }
   ```

   Worked example — the classic 3-4-5 triangle
   ```
      Point 1 : (1, 2)      Point 2 : (4, 6)

      x2 - x1 = 4 - 1 = 3
      y2 - y1 = 6 - 2 = 4

      d = sqrt(3^2 + 4^2) = sqrt(9 + 16) = sqrt(25) = 5.00
   ```
   ```
      Enter coordinates of the first point (x1 y1): 1 2
      Enter coordinates of the second point (x2 y2): 4 6
      Length of the line = 5.00
   ```

   Using `pow()` instead
   ```c
      length = sqrt(pow(x2 - x1, 2) + pow(y2 - y1, 2));
   ```
   - This reads closer to the formula, but plain multiplication is **faster and more exact** — `pow()` goes through logarithms and can return 8.9999999 instead of 9.

   Points to note
   - **Compile with `-lm` on Linux**: `gcc prog.c -lm`. Without it the linker reports "undefined reference to sqrt" — the single most common error in any program that uses `math.h`.
   - Squaring removes the sign, so the order of the two points does not matter: the distance from A to B equals the distance from B to A.
   - Complexity: **O(1)**.

106. **Write a program in C++ to calculate the sum of the series: $1+(1+2)+(1+2+3)+\dots\dots+(1+2+\dots\dots+n)$.** *[Multiple Ministry Assistant Programmer 2017 compact it 1232 (ET: N/A)]*

Answer: Each group is a triangular number `i(i+1)/2`, so the whole series is the sum of triangular numbers.

     ```cpp
     #include <iostream>
     using namespace std;

     int main() {
         int n, i, term = 0, sum = 0;

         cout << "Enter n: ";
         cin >> n;

         for (i = 1; i <= n; i++) {
             term += i;                   // term now holds 1+2+...+i
             sum  += term;
         }

         cout << "Sum of the series = " << sum << endl;
         cout << "Formula check n(n+1)(n+2)/6 = "
              << n * (n + 1) * (n + 2) / 6 << endl;
         return 0;
     }
     ```

     Verification for `n = 4`
     - Groups: `1`, `1+2 = 3`, `1+2+3 = 6`, `1+2+3+4 = 10`
     - Sum = `1 + 3 + 6 + 10 = 20`
     - Formula: `4 × 5 × 6 / 6 = 20`. Both agree.

     - Carrying `term` forward keeps the loop `O(n)`; a nested loop would make it `O(n²)`.

107. **Write a program to find out the minimum number from a series.** *[BTCL Assistant Manager (Technical) 2017 compact it 1254 (ET: N/A)]*

   Answer: The minimum can be found **without storing the numbers at all** — read the first one as the starting minimum, then compare each new number against it.

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i, num, min;

          printf("How many numbers? ");
          scanf("%d", &n);

          printf("Enter number 1: ");
          scanf("%d", &min);              /* the FIRST number is the initial minimum */

          for (i = 2; i <= n; i++) {
              printf("Enter number %d: ", i);
              scanf("%d", &num);
              if (num < min)
                  min = num;              /* a smaller value takes over */
          }

          printf("Minimum number = %d\n", min);
          return 0;
      }
   ```

   Dry run for the series `45, 12, 78, 3, 56`

   | Step | num read | num < min? | min after |
   |---|---|---|---|
   | 1 | 45 | — (first) | **45** |
   | 2 | 12 | **Yes** | **12** |
   | 3 | 78 | No | 12 |
   | 4 | 3 | **Yes** | **3** |
   | 5 | 56 | No | **3** |

   ```
      Minimum number = 3
   ```

   **Why no array is needed**
   ```
      Finding the minimum requires only ONE value to be
      remembered - the smallest seen so far. Each new number
      is compared once and then thrown away.

      Space : O(1)  instead of  O(n)

      This matters when the "series" is a file with a million
      numbers, or a live data stream that will not fit in memory.
   ```

   The array version, if the numbers are needed again later
   ```c
      int a[100], n, i, min;
      scanf("%d", &n);
      for (i = 0; i < n; i++) scanf("%d", &a[i]);
      min = a[0];
      for (i = 1; i < n; i++) if (a[i] < min) min = a[i];
   ```

   Points to note
   - **Initialise `min` with the first number read, never with 0 or a large constant.** Starting at 0 fails for an all-positive series; starting at 999999 fails if any value is larger.
   - Complexity: **O(n)** time with `n − 1` comparisons — optimal, since the minimum cannot be known without seeing every value.
   - Changing `<` to `>` turns the same program into a maximum finder.

108. **Write a C program to reverse an integer number.** *[BCC Assistant Programmer 2017 compact it 1256-1257 (ET: N/A)]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int n, digit, rev = 0, sign = 1;

          printf("Enter an integer: ");
          scanf("%d", &n);

          if (n < 0) { sign = -1; n = -n; }   /* handle a negative input */

          while (n != 0) {
              digit = n % 10;                  /* take the last digit    */
              rev   = rev * 10 + digit;        /* shift left and append  */
              n    /= 10;                      /* drop the last digit    */
          }

          printf("Reversed number = %d\n", rev * sign);
          return 0;
      }
   ```

   Dry run for `n = 12345`

   | Pass | n | digit = n % 10 | rev = rev×10 + digit | n = n/10 |
   |---|---|---|---|---|
   | start | 12345 | — | **0** | — |
   | 1 | 12345 | 5 | 0×10 + 5 = **5** | 1234 |
   | 2 | 1234 | 4 | 5×10 + 4 = **54** | 123 |
   | 3 | 123 | 3 | 54×10 + 3 = **543** | 12 |
   | 4 | 12 | 2 | 543×10 + 2 = **5432** | 1 |
   | 5 | 1 | 1 | 5432×10 + 1 = **54321** | 0 → stop |

   ```
      Enter an integer: 12345
      Reversed number = 54321

      Enter an integer: -670
      Reversed number = -76
   ```

   **Why `rev * 10` is the whole trick**
   ```
      Multiplying by 10 shifts every digit already collected one
      place to the LEFT, leaving an empty units slot for the
      new digit.

         rev = 543   ->   5430   ->   5430 + 2  =  5432
                            ^                ^
                       empty slot        new digit
   ```

   **Why the sign must be handled separately**
   ```
      In C, -670 % 10  gives  -0  and  -67 % 10 gives -7 .

      Without `if (n < 0) { sign = -1; n = -n; }` the arithmetic
      would still "work" but the intent becomes muddled, and on
      some platforms the result of % with negatives is
      implementation-defined. Taking the absolute value first
      and re-applying the sign at the end is the clean way.
   ```

   Edge cases

   | Input | Output | Why |
   |---|---|---|
   | 12345 | 54321 | the normal case |
   | **1200** | **21** | trailing zeros become leading zeros, which vanish |
   | 7 | 7 | single digit |
   | 0 | 0 | the loop never runs |
   | −670 | −76 | sign preserved |

   Points to note
   - **Overflow:** reversing 2,147,483,647 does not fit in an `int`. A safe version uses `long long`, or checks `rev > INT_MAX/10` before each multiplication.
   - Complexity: **O(d)** time where d is the digit count, **O(1)** space.
   - The same loop answers the **palindrome** question — reverse the number and compare it with the original.

109. **Write a C program to acending (A-Z) using selection sort.** *[BCC Assistant Programmer 2017 compact it 1257 (ET: N/A)]*

   Answer: Selection sort works on characters exactly as it does on numbers, because characters compare by their **ASCII values**.

   ```c
      #include <stdio.h>
      #include <string.h>

      int main(void) {
          char str[100], temp;
          int i, j, min, len;

          printf("Enter a string: ");
          scanf("%s", str);
          len = strlen(str);

          for (i = 0; i < len - 1; i++) {
              min = i;                             /* assume this is smallest */
              for (j = i + 1; j < len; j++)        /* scan the unsorted part  */
                  if (str[j] < str[min])
                      min = j;
              if (min != i) {                      /* one swap per pass       */
                  temp = str[i];
                  str[i] = str[min];
                  str[min] = temp;
              }
          }

          printf("Sorted string (A-Z): %s\n", str);
          return 0;
      }
   ```

   Dry run for `"DBCA"`

   | Pass i | Unsorted part | Smallest found | Swap | String after |
   |---|---|---|---|---|
   | 0 | D B C A | **A** (index 3) | D ↔ A | `ABCD` |
   | 1 | B C D | **B** (index 1) | already in place | `ABCD` |
   | 2 | C D | **C** (index 2) | already in place | `ABCD` |

   ```
      Enter a string: DBCA
      Sorted string (A-Z): ABCD
   ```

   **How selection sort works, in one sentence**
   ```
      Repeatedly find the smallest element in the UNSORTED part
      and swap it into the front of that part.

      After pass i, the first (i+1) positions are final and
      never move again.
   ```

   **An important caution about case**
   ```
      In ASCII :  'A' = 65 ... 'Z' = 90
                  'a' = 97 ... 'z' = 122

      So EVERY uppercase letter sorts before EVERY lowercase one.

         "bAc"  sorts to  "Abc"   - not "Abc" by alphabet,
                                    but by ASCII value.

      For a true case-insensitive A-Z sort, compare
      tolower(str[j]) < tolower(str[min]) instead.
   ```

   Complexity

   | Measure | Value |
   |---|---|
   | Comparisons | `n(n−1)/2` — always, even if already sorted |
   | Swaps | **at most n−1** — the fewest of any simple sort |
   | Time | **O(n²)** |
   | Space | **O(1)** — sorts in place |
   | Stable? | **No** — equal elements can change relative order |

   Points to note
   - Selection sort's one real virtue is its **minimal number of swaps**, which matters when writing is expensive (flash memory, for instance).
   - The `if (min != i)` test avoids a pointless self-swap when the smallest element is already in position.

110. **Write a structured program to display Fibonacci series up to 100 Numbers.** *[Bangladesh Bank Assistant Programmer 2016 compact it 1265 (ET: N/A)]*

   Answer: "Structured" means the logic lives in its own **function** rather than being buried inside `main`.

   ```c
      #include <stdio.h>

      void printFibonacci(int n) {
          int i;
          long long first = 0, second = 1, next;

          if (n >= 1) printf("%lld ", first);
          if (n >= 2) printf("%lld ", second);

          for (i = 3; i <= n; i++) {
              next   = first + second;
              printf("%lld ", next);
              first  = second;
              second = next;
          }
          printf("\n");
      }

      int main(void) {
          printf("Fibonacci series (100 terms):\n");
          printFibonacci(100);
          return 0;
      }
   ```

   The first terms
   ```
      0 1 1 2 3 5 8 13 21 34 55 89 144 233 377 610 987 ...
   ```

   How the three variables rotate

   | i | next = first + second | Printed | first | second |
   |---|---|---|---|---|
   | start | — | 0, 1 | 0 | 1 |
   | 3 | 0 + 1 = 1 | **1** | 1 | 1 |
   | 4 | 1 + 1 = 2 | **2** | 1 | 2 |
   | 5 | 1 + 2 = 3 | **3** | 2 | 3 |
   | 6 | 2 + 3 = 5 | **5** | 3 | 5 |

   **The overflow problem, which this question walks straight into**
   ```
      Fibonacci grows EXPONENTIALLY (by a factor of 1.618 each term).

         F(46)  = 1,836,311,903        fits in a 32-bit int
         F(47)  = 2,971,215,073        OVERFLOWS int
         F(92)  = 7,540,113,804,746,346,429   fits in long long
         F(93)  = 12,200,160,415,121,876,738  OVERFLOWS long long

      So "100 terms" cannot be printed correctly with any
      built-in C integer type. Terms 93 to 100 will be WRONG -
      silently, with no warning.

      To print all 100 correctly you need big-integer arithmetic
      (storing the digits in an array and adding by hand).
   ```

   **Why "structured" matters**
   ```
      - printFibonacci() can be called with any n, from anywhere
      - main() reads as one clear line of intent
      - the function can be tested on its own
      - changing the algorithm touches one place only
   ```

   Points to note
   - The guards `if (n >= 1)` and `if (n >= 2)` make the function correct for `n = 0, 1, 2` as well — without them, calling it with `n = 0` would still print `0 1`.
   - Complexity: **O(n)** time, **O(1)** space. The recursive version would be **O(2ⁿ)** and unusable past about n = 40.

111. **Write a program in any language to find out maximum among three numbers.** *[DESCO Assistant Engineer (CSE) 2016 compact it 1267 (ET: N/A)]*

**Write a program to find the summation and average of an integer and float number.** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 25 April, 2025 Exam Taker: BPSC; Lab [bitbox it book 43]]*

**Write a code to reverse a string.** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 25 April, 2025 Exam Taker: BPSC; Lab [bitbox it book 43-44]]*

**Write a code to print the following pattern.** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 25 April, 2025 Exam Taker: BPSC; Lab [bitbox it book 44]]*
1

1 2

1 2 3

1 2 3 4

1 2 3 4 5

Answer:

     ```c
     #include <stdio.h>

     int main(void) {
         int a, b, c, max;

         printf("Enter three numbers: ");
         scanf("%d %d %d", &a, &b, &c);

         max = a;                         // assume the first is largest
         if (b > max) max = b;
         if (c > max) max = c;

         printf("Maximum = %d\n", max);
         return 0;
     }
     ```

     - Alternative with nested conditions: `if (a >= b && a >= c) max = a; else if (b >= c) max = b; else max = c;`
     - The running-maximum form is preferred because it extends unchanged to any number of values.
     - Only 2 comparisons are needed, which is the minimum for three values. Time complexity `O(1)`.

112. **(a) Write down a program is any high level language to read an integer and display a pattern like below. For example, if the given integer number is 1234, then the following pattern will be printed.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 68]]*
1234
 234
  34
   4

   Answer: Reading the number **as a string** makes this straightforward — row `i` prints `i` leading spaces, then the digits from position `i` to the end.

   Reading the pattern
   ```
      input 1234

      row 0 :  1234       0 spaces , digits 0..3
      row 1 :   234       1 space  , digits 1..3
      row 2 :    34       2 spaces , digits 2..3
      row 3 :     4       3 spaces , digit  3

      RULE : row i  ->  i spaces, then digits from index i onwards
   ```

   ```c
      #include <stdio.h>
      #include <string.h>

      int main(void) {
          char str[100];
          printf("Enter an integer: ");
          scanf("%s", str);              /* read it as a STRING */
          int len = strlen(str);

          for (int i = 0; i < len; i++) {
              for (int s = 0; s < i; s++)       /* i leading spaces  */
                  printf(" ");
              for (int j = i; j < len; j++)     /* digits i .. len-1 */
                  printf("%c", str[j]);
              printf("\n");
          }
          return 0;
      }
   ```

   Output
   ```
      Enter an integer: 1234
      1234
       234
        34
         4
   ```

   Tracing the two inner loops

   | i | Spaces printed | j runs | Digits printed | Line |
   |---|---|---|---|---|
   | 0 | 0 | 0 → 3 | `1234` | `1234` |
   | 1 | 1 | 1 → 3 | `234` | ` 234` |
   | 2 | 2 | 2 → 3 | `34` | `  34` |
   | 3 | 3 | 3 → 3 | `4` | `   4` |

   **The space loop is what creates the staircase**
   ```
      Without  for (s = 0; s < i; s++) printf(" ");  the output
      would be left-aligned :

         1234
         234
         34
         4

      The leading spaces are what keep each digit in its
      original column.
   ```

   **Why read it as a string rather than a number**
   ```
      As a NUMBER, extracting digit i means repeated division
      and remainders - and the digits come out backwards.

      As a STRING, str[i] IS digit i. The problem reduces to
      "print from index i onwards", which is trivial.
   ```

   Points to note
   - Complexity: **O(n²)** in the number of digits — the characters printed total `n + (n−1) + … + 1`.
   - `%c` prints a character. Using `%d` on `str[j]` would print the ASCII code (49 for `'1'`) instead of the digit.

113. **Write a C program to get max element of an array.** *[Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15 [bitbox it book 91]]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int arr[] = {12, 45, 78, 23, 89, 56, 34};
          int n = sizeof(arr) / sizeof(arr[0]);     /* compute the length */
          int max = arr[0];                         /* assume the first  */

          for (int i = 1; i < n; i++) {
              if (arr[i] > max)
                  max = arr[i];
          }

          printf("Maximum element = %d\n", max);
          return 0;
      }
   ```

   Dry run

   | i | arr[i] | arr[i] > max? | max after |
   |---|---|---|---|
   | init | — | — | **12** |
   | 1 | 45 | **Yes** | **45** |
   | 2 | 78 | **Yes** | **78** |
   | 3 | 23 | No | 78 |
   | 4 | 89 | **Yes** | **89** |
   | 5 | 56 | No | 89 |
   | 6 | 34 | No | **89** |

   ```
      Maximum element = 89
   ```

   **The `sizeof` idiom — and its one trap**
   ```
      int n = sizeof(arr) / sizeof(arr[0]);

            total bytes of the array
         =  ------------------------
            bytes in one element

         =  28 / 4  =  7 elements

      THE TRAP : this works ONLY where `arr` is a real array.
      Passed to a function, an array DECAYS into a pointer:

         void f(int arr[]) {
             int n = sizeof(arr)/sizeof(arr[0]);   /* gives 2, not 7! */
         }

      Inside a function, sizeof(arr) is the size of a POINTER.
      That is why every array function must take `n` separately.
   ```

   Reading the array from the user instead
   ```c
      int arr[100], n, i;
      printf("How many elements? ");
      scanf("%d", &n);
      for (i = 0; i < n; i++) scanf("%d", &arr[i]);
      int max = arr[0];
      for (i = 1; i < n; i++) if (arr[i] > max) max = arr[i];
   ```

   Points to note
   - Complexity: **O(n)** time with `n − 1` comparisons, **O(1)** space — and this is optimal.
   - Initialise `max` with **`arr[0]`, never 0** — an all-negative array would otherwise return 0, a value not in the array.

114. **Write a program (in C or any language) to find the sum of even numbers from 1 to n.** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 221]]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int n, sum = 0;

          printf("Enter n: ");
          scanf("%d", &n);

          for (int i = 2; i <= n; i += 2)      /* step by 2 - only evens */
              sum += i;

          printf("Sum of even numbers from 1 to %d = %d\n", n, sum);
          return 0;
      }
   ```

   Dry run for `n = 10`

   | Step | i | sum before | sum after |
   |---|---|---|---|
   | 1 | 2 | 0 | **2** |
   | 2 | 4 | 2 | **6** |
   | 3 | 6 | 6 | **12** |
   | 4 | 8 | 12 | **20** |
   | 5 | 10 | 20 | **30** |
   | — | 12 | 12 > 10 → loop ends | **30** |

   ```
      Enter n: 10
      Sum of even numbers from 1 to 10 = 30
   ```

   Two ways to write the loop

   | Version | Code | Iterations |
   |---|---|---|
   | Test each number | `for(i=1;i<=n;i++) if(i%2==0) sum+=i;` | n — half of them wasted |
   | **Step by 2** | `for(i=2;i<=n;i+=2) sum+=i;` | **n/2** — none wasted |

   The O(1) closed form
   ```
      2 + 4 + 6 + ... + 2k   where k = n / 2

      = 2 x (1 + 2 + ... + k)
      = 2 x k(k+1)/2
      = k(k+1)

      n = 10 :  k = 5 ,  sum = 5 x 6 = 30   ✓
   ```
   ```c
      int k = n / 2;
      sum = k * (k + 1);          /* no loop at all */
   ```

   Points to note
   - The matching result for **odd** numbers up to n is **`k²`** where `k = (n+1)/2`.
   - Complexity: loop **O(n)**, formula **O(1)**. Giving both shows you understand the mathematics behind the loop.

115. **Write a program/code to find the largest number in an array of 10 elements.** *[Bangladesh Computer Council (BCC) Post: AP/TW Mark: 4*10=40; Date: 18 Oct 2025 [bitbox it book 241]]*

   Answer:

   ```c
      #include <stdio.h>

      int main(void) {
          int arr[10];

          printf("Enter 10 integers:\n");
          for (int i = 0; i < 10; i++)
              scanf("%d", &arr[i]);

          int max = arr[0];                   /* assume the first is largest */
          for (int i = 1; i < 10; i++) {
              if (arr[i] > max)
                  max = arr[i];
          }

          printf("Largest number = %d\n", max);
          return 0;
      }
   ```

   The algorithm
   ```
      1. Set max to the FIRST element.
      2. Walk through elements 1 to 9.
      3. Whenever an element beats max, replace max.
      4. After one pass, max is the answer.
   ```

   Dry run on `{12, 45, 7, 89, 23, 56, 3, 67, 91, 34}`

   | i | arr[i] | arr[i] > max? | max after |
   |---|---|---|---|
   | init | — | — | **12** |
   | 1 | 45 | **Yes** | **45** |
   | 2 | 7 | No | 45 |
   | 3 | 89 | **Yes** | **89** |
   | 4 | 23 | No | 89 |
   | 5 | 56 | No | 89 |
   | 6 | 3 | No | 89 |
   | 7 | 67 | No | 89 |
   | 8 | 91 | **Yes** | **91** |
   | 9 | 34 | No | **91** |

   ```
      Largest number = 91
   ```

   **Why `max = arr[0]` and not `max = 0`**
   ```
      Array of all negative numbers : {-5, -12, -3, -40}

         max = 0     ->  nothing beats 0, so the answer is 0,
                         which is NOT IN THE ARRAY.    WRONG
         max = arr[0] = -5  ->  -3 beats it, answer -3.  CORRECT
   ```
   This is the single most common mistake in this program.

   Points to note
   - Complexity: **O(n)** time with `n − 1 = 9` comparisons, **O(1)** space. This is **optimal** — you cannot name the largest element without looking at every one.
   - For the **second largest**, keep two variables: when an element beats `max`, the old `max` becomes `second`; otherwise, if it beats `second` and is not equal to `max`, it becomes `second`.

116. **When the statement numbered 4,5,6,7 are replaced by** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 311-312]]*
{for(S=1,P=-x, I=1; I<a; I++)
P = P*X*X-1;
S = S+P/f(I);
What will be the approximation of f(x)? (05) [প্রশ্নটি অসম্পূর্ণ ছিল, প্রশ্নটি নিচের মত হতে পারত] Consider the following C program used to approximate a mathematical function f(x):
```c
#include <stdio.h>

int f(int n){
    int i, fact = 1;
    for(i = 1; i <= n; i++)
        fact = fact * i;
    return fact;
}

int main(){
    float x, S = 1, P = -x;
    int I, a;
    /* statements numbered 4, 5, 6, 7 */
    printf("%f", S);
    return 0;
}
```
When the statements numbered 4, 5, 6, and 7 are replaced by:
```c
for (S = 1, P = -x, I = 1; I < a; I++) {
    P = P * x * x * (-1);
    S = S + P / f(2 * I);
}
```
What will be the approximation of f(x)?

    Answer: The series computes:
    $$S = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \dots$$
    - This is the standard Maclaurin series expansion of the cosine function: $f(x) = \cos(x)$.
    - Hence, the code produces an approximation of $\cos(x)$.

117. **Write a program that read n number string and print these strings in ascending order.** *[Bangladesh Planning Commission Assistant Programmer; Date: 03 February 2024 Exam taker: BPSC; Sort Question and Broad Question:20+60 [bitbox it book 326]]*

   Answer: C strings cannot be compared with `<` or copied with `=`. They need **`strcmp()`** to compare and **`strcpy()`** to swap.

   ```c
      #include <stdio.h>
      #include <string.h>

      int main(void) {
          int n;
          char str[100][100], temp[100];

          printf("Enter number of strings: ");
          scanf("%d", &n);

          printf("Enter %d strings:\n", n);
          for (int i = 0; i < n; i++)
              scanf("%s", str[i]);

          /* bubble sort, comparing alphabetically */
          for (int i = 0; i < n - 1; i++) {
              for (int j = i + 1; j < n; j++) {
                  if (strcmp(str[i], str[j]) > 0) {   /* out of order */
                      strcpy(temp,   str[i]);
                      strcpy(str[i], str[j]);
                      strcpy(str[j], temp);
                  }
              }
          }

          printf("Strings in ascending order:\n");
          for (int i = 0; i < n; i++)
              printf("%s\n", str[i]);

          return 0;
      }
   ```

   Sample run
   ```
      Enter number of strings: 5
      Enter 5 strings:
      mango banana apple orange grape

      Strings in ascending order:
      apple
      banana
      grape
      mango
      orange
   ```

   **What `strcmp()` returns**
   ```
      strcmp(a, b)  <  0    ->  a comes BEFORE b
      strcmp(a, b)  == 0    ->  they are IDENTICAL
      strcmp(a, b)  >  0    ->  a comes AFTER b

      It compares character by character using ASCII values,
      stopping at the first difference.

         strcmp("apple", "banana")  ->  negative ('a' < 'b')
         strcmp("mango", "man")     ->  positive (longer)
   ```

   **Why `=` does not work on C strings**
   ```
      char a[10] = "hello";
      char b[10];

      b = a;              /* COMPILE ERROR - arrays cannot be assigned */
      strcpy(b, a);       /* correct */

      In C a string is just a char array. `=` works on single
      values, not on whole arrays - so a copy must be done
      element by element, which is what strcpy() does.
   ```

   The case trap
   ```
      ASCII puts ALL uppercase letters before ALL lowercase :

         "Zebra"  sorts BEFORE  "apple"      ('Z' = 90 , 'a' = 97)

      For a case-insensitive sort, use strcasecmp() (POSIX)
      or convert copies to lowercase before comparing.
   ```

   Points to note
   - Complexity: **O(n² × L)** where n is the number of strings and L their length — `strcmp` and `strcpy` are themselves O(L).
   - `char str[100][100]` reserves 10,000 bytes up front. For many long strings, an array of `char *` with `malloc` is far more economical.

118. **(b) What are the rules for calculating the n-th Fibonacci number, and what is the recurrence relation that defines this sequence?** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 339]]*

   Answer:

   **The recurrence relation**
   ```
      F(n) = F(n-1) + F(n-2)        for n >= 2
   ```

   **The base rules**
   ```
      F(0) = 0
      F(1) = 1
   ```

   **The rule in words**
   - Every term after the first two is the **sum of the two terms before it**. The two base values are needed because the recurrence refers back two places, so it cannot start on its own.

   The sequence
   ```
      n   :  0  1  2  3  4  5  6   7   8   9   10
      F(n):  0  1  1  2  3  5  8  13  21  34   55
                 \  /  \  /
                  1+1=2  1+2=3     each term = sum of previous two
   ```

   How each term is produced

   | n | Calculation | F(n) |
   |---|---|---|
   | 0 | base rule | **0** |
   | 1 | base rule | **1** |
   | 2 | F(1) + F(0) = 1 + 0 | **1** |
   | 3 | F(2) + F(1) = 1 + 1 | **2** |
   | 4 | F(3) + F(2) = 2 + 1 | **3** |
   | 5 | F(4) + F(3) = 3 + 2 | **5** |
   | 6 | F(5) + F(4) = 5 + 3 | **8** |

   **Three ways to compute F(n), and why the choice matters**

   | Method | Time | Space | Note |
   |---|---|---|---|
   | Naive recursion | **O(2ⁿ)** | O(n) | Recomputes the same values thousands of times |
   | Memoised recursion | O(n) | O(n) | Each value computed once and stored |
   | **Iterative** | **O(n)** | **O(1)** | Two variables; the practical choice |
   | Matrix power / Binet | O(log n) | O(1) | Advanced |

   ```c
      /* the iterative version - the one to write in an exam */
      long long fib(int n) {
          long long a = 0, b = 1, next;
          if (n == 0) return 0;
          for (int i = 2; i <= n; i++) { next = a + b; a = b; b = next; }
          return b;
      }
   ```

   Points to note
   - Some books start the sequence at `F(1) = 1, F(2) = 1`. **State which convention you are using** — the recurrence is the same, only the indexing shifts.
   - Fibonacci numbers grow exponentially: **F(47) overflows a 32-bit `int`**, so use `long long`.
   - The ratio `F(n)/F(n−1)` approaches the **golden ratio φ ≈ 1.618**, and Binet's formula gives F(n) directly from φ.

119. **Write a code to print the following pattern. You can use C/Java as programming language.** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 353]]*
1
01
101

   Answer: Each row holds `i` characters, and the digits alternate between 1 and 0.

   Finding the rule
   ```
      row 1 :  1          1 character
      row 2 :  0 1        2 characters
      row 3 :  1 0 1      3 characters

      Look at position (row i, column j) :

         i=1, j=1 -> 1   (1+1 = 2, EVEN)
         i=2, j=1 -> 0   (2+1 = 3, ODD)
         i=2, j=2 -> 1   (2+2 = 4, EVEN)
         i=3, j=1 -> 1   (3+1 = 4, EVEN)

      RULE : print 1 when (i + j) is EVEN, 0 when ODD
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int n = 3;

          for (int i = 1; i <= n; i++) {
              for (int j = 1; j <= i; j++) {
                  printf("%d", (i + j) % 2 == 0 ? 1 : 0);
              }
              printf("\n");
          }
          return 0;
      }
   ```

   Output
   ```
      1
      01
      101
   ```

   Checking every position

   | Row i | j | i + j | Even? | Printed | Line |
   |---|---|---|---|---|---|
   | 1 | 1 | 2 | Yes | 1 | `1` |
   | 2 | 1 | 3 | No | 0 | |
   | 2 | 2 | 4 | Yes | 1 | `01` |
   | 3 | 1 | 4 | Yes | 1 | |
   | 3 | 2 | 5 | No | 0 | |
   | 3 | 3 | 6 | Yes | 1 | `101` |

   The toggling version
   ```c
      for (int i = 1; i <= n; i++) {
          int val = (i % 2 == 1) ? 1 : 0;     /* odd rows start with 1 */
          for (int j = 1; j <= i; j++) {
              printf("%d", val);
              val = !val;                      /* flip each column */
          }
          printf("\n");
      }
   ```

   The two alternating patterns to keep apart
   ```
      Depends on (i + j)  ->  1 / 01 / 101 / 0101     (this question)
      Depends on j only   ->  0 / 010 / 01010          (rows all start at 0)

      The giveaway is whether the FIRST character of each row
      changes from row to row. Here it does - so the row index
      must be part of the rule.
   ```

   Points to note
   - Complexity: the characters printed total `1+2+…+n = n(n+1)/2`, so **O(n²)**.
   - **The method for any pattern question**: write the row index beside each line, count the characters per row, then find the arithmetic rule linking (i, j) to the character. Those two facts give you the two loops.

120. **Answer the following Questions** *[National Skills Development Authority – NSDA Post: Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:90 GK:60, T:30 [bitbox it book 375]]*
a) What is call by reference? b) Write a program that indicate the example of reference.

   Answer:

   **(a) What is call by reference?**
   - `Call by reference` is a way of passing arguments in which the **memory address** of the original variable is passed to the function, instead of a copy of its value. Any change the function makes through that address **modifies the caller's own variable**.

   | | Call by value | Call by reference |
   |---|---|---|
   | What is passed | A **copy** of the value | The **address** of the variable |
   | Can the function change the original? | **No** | **Yes** |
   | Parameter type | `int x` | `int *x` |
   | At the call site | `f(a)` | `f(&a)` |
   | Inside the function | `x` | `*x` |
   | Memory cost | Copies the whole object | Just one pointer |
   | Default in C | **Yes** | Must be written explicitly |

   ```
      C is ALWAYS call by value. "Call by reference" in C is
      really "passing a pointer by value" - but because the
      pointer holds the caller's address, the effect is the same.
   ```

   **(b) A program showing it**
   ```c
      #include <stdio.h>

      void swapByValue(int x, int y) {       /* does NOT work */
          int temp = x;  x = y;  y = temp;
      }

      void swapByReference(int *x, int *y) { /* works */
          int temp = *x;
          *x = *y;
          *y = temp;
      }

      int main(void) {
          int a = 10, b = 20;

          printf("Before        : a = %d, b = %d\n", a, b);

          swapByValue(a, b);
          printf("After by VALUE: a = %d, b = %d  (unchanged!)\n", a, b);

          swapByReference(&a, &b);           /* pass the ADDRESSES */
          printf("After by REF  : a = %d, b = %d  (swapped)\n", a, b);

          return 0;
      }
   ```
   ```
      Before        : a = 10, b = 20
      After by VALUE: a = 10, b = 20  (unchanged!)
      After by REF  : a = 20, b = 10  (swapped)
   ```

   **Why one works and the other does not**
   ```
      BY VALUE                        BY REFERENCE

      main    a=10  b=20              main    a=10  b=20
                                                ^     ^
      f gets  x=10  y=20              f gets  x=&a  y=&b
              (copies)                        (addresses)

      f swaps its OWN copies.         *x and *y reach back into
      main never sees it.             main and swap the originals.
   ```

   Where call by reference is essential
   - **Returning more than one value** from a function — `findMinMax(a, n, &min, &max)`.
   - **Passing large structures** without copying them.
   - **`scanf("%d", &n)`** — this is exactly why the `&` is there: scanf must write into *your* variable.

   Points to note
   - Forgetting the `&` in `scanf` is the classic beginner crash: scanf then treats whatever junk is in the variable as an address and writes there.
   - **Arrays are a special case** — an array name already *is* an address, so arrays are effectively always passed by reference, with no `&` needed.

121. **Write a program that takes two inputs, n and k, where n>k. The program should prompt the user to enter n numbers of data and then return the k^\text{th} smallest data.** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5*8=40 [bitbox it book 384-385]]*

   Answer: Sort the numbers in ascending order, then the k-th smallest is simply the element at index `k − 1`.

   ```c
      #include <stdio.h>

      int main(void) {
          int n, k, arr[100], temp;

          printf("Enter n and k (where n > k): ");
          scanf("%d %d", &n, &k);

          printf("Enter %d numbers:\n", n);
          for (int i = 0; i < n; i++)
              scanf("%d", &arr[i]);

          /* bubble sort, ascending */
          for (int i = 0; i < n - 1; i++) {
              for (int j = 0; j < n - i - 1; j++) {
                  if (arr[j] > arr[j + 1]) {
                      temp       = arr[j];
                      arr[j]     = arr[j + 1];
                      arr[j + 1] = temp;
                  }
              }
          }

          printf("The %d-th smallest data is: %d\n", k, arr[k - 1]);
          return 0;
      }
   ```

   Worked example — `n = 6, k = 3`, data `45 12 78 3 56 23`
   ```
      After sorting :  3  12  23  45  56  78
      index         :  0   1   2   3   4   5
                               ^
                        k = 3  ->  index k-1 = 2
   ```
   ```
      Enter n and k (where n > k): 6 3
      Enter 6 numbers:
      45 12 78 3 56 23
      The 3-th smallest data is: 23
   ```

   **Why `arr[k - 1]` and not `arr[k]`**
   ```
      C arrays are indexed from 0 :

         arr[0]  is the 1st smallest
         arr[1]  is the 2nd smallest
         arr[2]  is the 3rd smallest      <- k = 3

      So the k-th smallest sits at index  k - 1 .
      This off-by-one is the commonest mistake in the question.
   ```

   **Validating the input**
   ```c
      if (k < 1 || k > n) {
          printf("k must be between 1 and n\n");
          return 1;
      }
   ```
   - The question guarantees `n > k`, but a real program should check — `arr[k-1]` with a bad `k` reads outside the array.

   **Faster approaches, for larger inputs**

   | Method | Time | When to use |
   |---|---|---|
   | **Sort, then index** (above) | **O(n log n)** with a good sort, O(n²) with bubble sort | Simple, always correct |
   | Min-heap, extract k times | O(n + k log n) | k is small |
   | **Quickselect** | **O(n) average** | Large n, single query |

   Points to note
   - Bubble sort is used here because it is the clearest to write in an exam. Mentioning that `qsort()` or quickselect would be faster shows you know the cost.
   - The **k-th largest** is `arr[n - k]` after the same ascending sort — a very common follow-up.

122. **Write a program for login using database in PHP. Use various parameters (username, hostname, database name and database user)** *[Financial Reporting Council Bangladesh Post: Junior IT Manager; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 403]]*

   Answer:

   ```php
      <?php
      // ---- connection parameters ----
      $hostname = "localhost";      // database server host
      $db_user  = "root";           // database username
      $db_pass  = "";               // database password
      $dbname   = "user_db";        // database name

      $conn = new mysqli($hostname, $db_user, $db_pass, $dbname);
      if ($conn->connect_error) {
          die("Connection failed: " . $conn->connect_error);
      }

      if ($_SERVER["REQUEST_METHOD"] == "POST") {
          $username = $_POST['username'];
          $password = $_POST['password'];

          // PREPARED STATEMENT - prevents SQL injection
          $stmt = $conn->prepare("SELECT id, password FROM users WHERE username = ?");
          $stmt->bind_param("s", $username);
          $stmt->execute();
          $result = $stmt->get_result();

          if ($row = $result->fetch_assoc()) {
              // passwords are stored HASHED, never in plain text
              if (password_verify($password, $row['password'])) {
                  session_start();
                  $_SESSION['user_id'] = $row['id'];
                  echo "Login successful. Welcome, " . htmlspecialchars($username);
              } else {
                  echo "Invalid username or password";
              }
          } else {
              echo "Invalid username or password";
          }
          $stmt->close();
      }
      $conn->close();
      ?>
   ```

   The login form
   ```html
      <form method="POST" action="login.php">
          Username: <input type="text"     name="username" required><br>
          Password: <input type="password" name="password" required><br>
          <input type="submit" value="Login">
      </form>
   ```

   **The four parameters the question asks for**

   | Parameter | Variable | Example | What it is |
   |---|---|---|---|
   | **Hostname** | `$hostname` | `localhost` | Where the MySQL server runs |
   | **Database user** | `$db_user` | `root` | The MySQL account used to connect |
   | **Database name** | `$dbname` | `user_db` | Which database to open |
   | **Username** | `$username` | from the form | The person trying to log in |

   **The three security points that matter most**
   ```
      1. PREPARED STATEMENTS  (the ? placeholder)

         Without them :
            "SELECT ... WHERE username = '$username'"

         A user typing   ' OR '1'='1
         turns the query into one that is ALWAYS TRUE,
         logging them in as anybody.  -> SQL INJECTION

         bind_param() sends the value separately from the SQL,
         so it can never be read as SQL.

      2. HASHED PASSWORDS

         password_hash() when registering,
         password_verify() when logging in.
         A stolen database then exposes no usable passwords.

      3. THE SAME ERROR MESSAGE for both failures

         "Invalid username or password" - never
         "No such user" - which would tell an attacker
         which usernames exist.
   ```

   Creating the user record
   ```php
      $hash = password_hash($password, PASSWORD_DEFAULT);
      $stmt = $conn->prepare("INSERT INTO users (username, password) VALUES (?, ?)");
      $stmt->bind_param("ss", $username, $hash);
      $stmt->execute();
   ```

   Points to note
   - In production the credentials belong in a **separate config file outside the web root**, never hard-coded in a page that users can request.
   - `htmlspecialchars()` on anything echoed back prevents **XSS**, the other classic web vulnerability.
   - Always serve a login page over **HTTPS**; otherwise the password travels in plain text.

123. **Write a program that takes a single alphanumeric string as input. The string may contain both letters (a-z, A-Z) and digits (0-9). Your task is to calculate and print the sum of all numeric digit characters in the string.** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 438]]*

   Answer: Walk through the string character by character; whenever a character is a digit, convert it to its numeric value and add it to the total.

   ```c
      #include <stdio.h>
      #include <ctype.h>

      int main(void) {
          char str[200];
          int sum = 0;

          printf("Enter an alphanumeric string: ");
          scanf("%s", str);

          for (int i = 0; str[i] != '\0'; i++) {
              if (isdigit(str[i]))              /* is it '0' .. '9' ? */
                  sum += str[i] - '0';          /* char -> number     */
          }

          printf("Sum of digits = %d\n", sum);
          return 0;
      }
   ```

   Dry run for `a1b2c3`

   | i | str[i] | isdigit? | str[i] − '0' | sum |
   |---|---|---|---|---|
   | 0 | `a` | No | — | 0 |
   | 1 | `1` | **Yes** | 49 − 48 = 1 | **1** |
   | 2 | `b` | No | — | 1 |
   | 3 | `2` | **Yes** | 50 − 48 = 2 | **3** |
   | 4 | `c` | No | — | 3 |
   | 5 | `3` | **Yes** | 51 − 48 = 3 | **6** |
   | 6 | `\0` | loop ends | — | **6** |

   ```
      Enter an alphanumeric string: a1b2c3
      Sum of digits = 6
   ```

   **The `- '0'` trick — the heart of the program**
   ```
      In ASCII the digit characters are consecutive :

         '0' = 48 , '1' = 49 , '2' = 50 , ... , '9' = 57

      So for any digit character c :

         c - '0'  =  its numeric value

         '7' - '0'  =  55 - 48  =  7      ✓

      Without this, adding str[i] directly would add 55 for
      the character '7' instead of 7.
   ```

   Doing it without `<ctype.h>`
   ```c
      if (str[i] >= '0' && str[i] <= '9')
          sum += str[i] - '0';
   ```
   - Exactly what `isdigit()` does internally.

   Reading a string with spaces
   ```c
      fgets(str, sizeof(str), stdin);    /* scanf("%s") stops at the first space */
   ```

   Points to note
   - Complexity: **O(n)** time where n is the string length, **O(1)** space.
   - `scanf("%s", str)` needs **no `&`**, because an array name already is the address of its first element. Writing `&str` is a common error.

124. **Write a C program that performs this matrices problem. Calculate and display the sum of the elements on the main diagonal and the sum of the elements on the anti-diagonal of the product matrix.** *[compact it 520]*

    Answer:

    ```c
    #include <stdio.h>

    int main(void) {
        int A[10][10], B[10][10], C[10][10];
        int n, main_diag = 0, anti_diag = 0;

        printf("Enter size n of n x n square matrices: ");
        scanf("%d", &n);

        printf("Enter elements of matrix A:\n");
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                scanf("%d", &A[i][j]);

        printf("Enter elements of matrix B:\n");
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                scanf("%d", &B[i][j]);

        // Multiply C = A x B
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                C[i][j] = 0;
                for (int k = 0; k < n; k++)
                    C[i][j] += A[i][k] * B[k][j];
            }
        }

        // Sum of main diagonal and anti-diagonal
        for (int i = 0; i < n; i++) {
            main_diag += C[i][i];
            anti_diag += C[i][n - 1 - i];
        }

        printf("Sum of main diagonal = %d\n", main_diag);
        printf("Sum of anti-diagonal = %d\n", anti_diag);
        return 0;
    }
    ```
125. **Write a program to print the common element between two arrays and the total number of elements found.** *[Bangladesh Bank Assistant Director (ICT) 2025 habib collection 1 (ET: N/A)]*

Answer:

    ```c
    #include <stdio.h>

    int main(void) {
        int a[100], b[100], n, m, i, j, k, count = 0;

        printf("Enter size of first array: ");
        scanf("%d", &n);
        printf("Enter %d elements: ", n);
        for (i = 0; i < n; i++) scanf("%d", &a[i]);

        printf("Enter size of second array: ");
        scanf("%d", &m);
        printf("Enter %d elements: ", m);
        for (j = 0; j < m; j++) scanf("%d", &b[j]);

        printf("Common elements: ");
        for (i = 0; i < n; i++) {
            /* skip a[i] if it was already reported once */
            int already = 0;
            for (k = 0; k < i; k++)
                if (a[k] == a[i]) { already = 1; break; }
            if (already) continue;

            for (j = 0; j < m; j++) {
                if (a[i] == b[j]) {
                    printf("%d ", a[i]);
                    count++;
                    break;                 // count each common value only once
                }
            }
        }
        printf("\nTotal common elements = %d\n", count);
        return 0;
    }
    ```

    Sample run
    ```
    A = 1 2 3 4 5
    B = 4 5 6 7
    Common elements: 4 5
    Total common elements = 2
    ```

    - The nested loop compares every element of `A` against every element of `B` → time complexity O(n×m).
    - The inner `break` stops after the first hit so a value present twice in `B` is not counted twice.
    - The `already` check skips duplicates inside `A` itself, so `A = {2,2,3}` and `B = {2}` reports `2` once, not twice.
    - Faster alternative: sort both arrays and walk them with two pointers → O(n log n + m log m); or use a hash table / frequency array for O(n+m) when the value range is small.

126. **Find the sum of the series: $1 + \frac{1}{2} + \frac{1}{3} + \dots\dots\dots\dots + \frac{1}{n}$** *[Uttara Bank Assistant Programmer 2019 habib collection 13 (ET: N/A)]*

   Answer: This is the **harmonic series**.
   ```
      H(n)  =  1  +  1/2  +  1/3  +  1/4  +  ...  +  1/n
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i;
          double sum = 0.0;

          printf("Enter value of n: ");
          scanf("%d", &n);

          for (i = 1; i <= n; i++)
              sum += 1.0 / i;            /* 1.0 forces FLOATING-POINT division */

          printf("Sum = %.6lf\n", sum);
          return 0;
      }
   ```

   Dry run for `n = 5`

   | i | 1/i | sum after |
   |---|---|---|
   | 1 | 1.000000 | **1.000000** |
   | 2 | 0.500000 | **1.500000** |
   | 3 | 0.333333 | **1.833333** |
   | 4 | 0.250000 | **2.083333** |
   | 5 | 0.200000 | **2.283333** |

   ```
      Enter value of n: 5
      Sum = 2.283333
   ```

   **The single bug that ruins this program**
   ```
      WRONG :   sum += 1 / i;

                1 and i are both int, so C does INTEGER DIVISION.
                   1/1 = 1 , 1/2 = 0 , 1/3 = 0 , 1/4 = 0 ...
                The sum comes out as exactly 1, always.

      RIGHT :   sum += 1.0 / i;

                1.0 is a double, so C promotes the whole
                expression to floating point.
   ```
   This is the commonest mistake in every fractional-series program.

   **How the harmonic series behaves**
   ```
      H(10)        = 2.93
      H(100)       = 5.19
      H(1,000)     = 7.49
      H(1,000,000) = 14.39

      It grows like ln(n) + 0.5772 , so it DIVERGES - it will
      exceed any number you name - but agonisingly slowly.
      To reach 100 you would need about 10^43 terms.

      The 0.5772... is the Euler-Mascheroni constant, gamma.
   ```

   Points to note
   - Use **`double`**, not `float`. `float` carries only about 7 significant digits, and summing many small terms accumulates visible rounding error.
   - Print a `double` with **`%lf`** (or `%f`, which also works for printing).
   - Complexity: **O(n)** time, **O(1)** space.

127. **Find the sum of the series: $1^2 - 2^2 + 3^2 - 4^2 + 5^2 - \dots\dots\dots\dots \pm n^2$** *[Bangladesh Competition Commission Programmer 2019 habib collection 13, 19 (ET: N/A)]*

   Answer: The terms are squares with **alternating signs**, so a `sign` variable that flips each pass is all that is needed.
   ```
      1^2  -  2^2  +  3^2  -  4^2  +  5^2  - ...
       +      -       +       -       +
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i, sign = 1;
          long sum = 0;

          printf("Enter value of n: ");
          scanf("%d", &n);

          for (i = 1; i <= n; i++) {
              sum += sign * (long)i * i;
              sign = -sign;              /* flip + / - on every term */
          }

          printf("Sum = %ld\n", sum);
          return 0;
      }
   ```

   Dry run for `n = 5`

   | i | sign | term = sign · i² | sum after |
   |---|---|---|---|
   | 1 | + | +1 | **1** |
   | 2 | − | −4 | **−3** |
   | 3 | + | +9 | **6** |
   | 4 | − | −16 | **−10** |
   | 5 | + | +25 | **15** |

   ```
      Enter value of n: 5
      Sum = 15
   ```

   **The closed formula — a very pretty result**
   ```
      n = 1 :  1                      =   1
      n = 2 :  1 - 4                  =  -3
      n = 3 :  1 - 4 + 9              =   6
      n = 4 :  1 - 4 + 9 - 16         = -10
      n = 5 :  1 - 4 + 9 - 16 + 25    =  15

      The magnitudes 1, 3, 6, 10, 15 are the TRIANGULAR NUMBERS!

         sum  =  (+/-) n(n+1)/2

         positive when n is ODD, negative when n is EVEN
   ```
   ```c
      long sum = (long)n * (n + 1) / 2;
      if (n % 2 == 0) sum = -sum;        /* O(1) - no loop needed */
   ```

   Why it works
   ```
      Pair the terms from the start :

         (1^2 - 2^2) + (3^2 - 4^2) + ...
       = -(1+2)      + -(3+4)      + ...        using a^2-b^2 = (a-b)(a+b)

      Each pair contributes the negative of a block of
      consecutive integers - and those blocks together make
      up 1 + 2 + ... + n.
   ```

   Points to note
   - `sign = -sign;` is the standard idiom for an alternating series. The alternative `sign = (i % 2) ? 1 : -1;` works too but costs a test every pass.
   - Use **`long`** and the `(long)i * i` cast — the squares grow quickly and a plain `int` overflows past about n = 2000.
   - Complexity: loop **O(n)**, formula **O(1)**.

128. **Find the number of occurrences of a digit in a number.** *[Dutch-Bangla Bank Limited 2018 habib collection 15 (ET: N/A)]*

Answer:

    ```c
    #include <stdio.h>

    int main(void) {
        long n, temp;
        int digit, count = 0;

        printf("Enter a number: ");
        scanf("%ld", &n);
        printf("Enter the digit to search: ");
        scanf("%d", &digit);

        if (n < 0) n = -n;             // handle negative input
        temp = n;

        if (temp == 0) {               // special case: the number 0
            if (digit == 0) count = 1;
        }
        while (temp > 0) {
            if (temp % 10 == digit)    // last digit
                count++;
            temp /= 10;                // drop the last digit
        }

        printf("Digit %d occurs %d time(s) in %ld\n", digit, count, n);
        return 0;
    }
    ```

    Sample run
    ```
    Enter a number: 1220342
    Enter the digit to search: 2
    Digit 2 occurs 3 time(s) in 1220342
    ```

    - `temp % 10` peels off the last digit and `temp /= 10` removes it — the standard digit-extraction idiom in C.
    - The loop runs once per digit, so the complexity is O(log₁₀ n).
    - The `temp == 0` guard matters: `while (temp > 0)` never executes for input 0, so searching for digit 0 in the number 0 would otherwise wrongly report 0 occurrences.

129. **Evaluate the series: $1\times3 + 2\times5 + 3\times7 + \dots\dots\dots\dots + n\times(2n+1)$** *[Dutch-Bangla Bank Limited 2018 habib collection 16 (ET: N/A)]*

   Answer: Spotting the pattern is the whole task.
   ```
      1 x 3  +  2 x 5  +  3 x 7  +  ...  +  n x (2n+1)

      First factor  : 1, 2, 3, ... , n        ->  i
      Second factor : 3, 5, 7, ... , (2n+1)   ->  2i + 1

      So :  term(i) = i x (2i + 1)
   ```

   Checking the general term

   | i | i | 2i + 1 | term | matches? |
   |---|---|---|---|---|
   | 1 | 1 | 3 | 1 × 3 = 3 | ✓ |
   | 2 | 2 | 5 | 2 × 5 = 10 | ✓ |
   | 3 | 3 | 7 | 3 × 7 = 21 | ✓ |
   | 4 | 4 | 9 | 4 × 9 = 36 | ✓ |

   ```c
      #include <stdio.h>

      int main(void) {
          int n, i;
          long sum = 0;

          printf("Enter value of n: ");
          scanf("%d", &n);

          for (i = 1; i <= n; i++)
              sum += (long)i * (2 * i + 1);

          printf("Sum = %ld\n", sum);
          return 0;
      }
   ```

   Dry run for `n = 4`

   | i | term | sum after |
   |---|---|---|
   | 1 | 3 | **3** |
   | 2 | 10 | **13** |
   | 3 | 21 | **34** |
   | 4 | 36 | **70** |

   ```
      Enter value of n: 4
      Sum = 70
   ```

   **The closed formula — an O(1) solution**
   ```
      sum  =  SUM of  i(2i + 1)
           =  SUM of  (2i^2 + i)
           =  2 x SUM(i^2)   +   SUM(i)
           =  2 x n(n+1)(2n+1)/6   +   n(n+1)/2

           =  n(n+1)(2n+1)/3  +  n(n+1)/2

      Check for n = 4 :
         4x5x9/3  +  4x5/2  =  180/3 + 20/2  =  60 + 10  =  70   ✓
   ```

   Points to note
   - The method for **any** series question: write the terms in a column, split each into its factors, and look for the rule linking the factor to the index `i`. Here the second factor goes up by 2 each time, so it must be `2i + c`; checking `i = 1` gives `c = 1`.
   - Use **`long`** with the cast — the sum grows roughly as `2n³/3`, so a plain `int` overflows past about n = 1500.
   - Complexity: loop **O(n)**, formula **O(1)**.

130. **Array - Reverse the whole array.** *[Huo Academy Coding Practice Set habib collection 48 (ET: N/A)]*

   Answer: Reverse the array **in place** using two pointers that walk towards each other from the two ends.

   ```c
      #include <stdio.h>

      int main(void) {
          int arr[100], n, i, start, end, temp;

          printf("Enter size of array: ");
          scanf("%d", &n);
          printf("Enter %d elements: ", n);
          for (i = 0; i < n; i++)
              scanf("%d", &arr[i]);

          /* two-pointer in-place reversal */
          start = 0;
          end   = n - 1;
          while (start < end) {
              temp       = arr[start];
              arr[start] = arr[end];
              arr[end]   = temp;
              start++;
              end--;
          }

          printf("Reversed array: ");
          for (i = 0; i < n; i++)
              printf("%d ", arr[i]);
          printf("\n");

          return 0;
      }
   ```

   Dry run on `{10, 20, 30, 40, 50}`

   | Pass | start | end | Swap | Array after |
   |---|---|---|---|---|
   | 1 | 0 | 4 | 10 ↔ 50 | `50 20 30 40 10` |
   | 2 | 1 | 3 | 20 ↔ 40 | `50 40 30 20 10` |
   | 3 | 2 | 2 | `start < end` false → **stop** | `50 40 30 20 10` |

   ```
      Enter size of array: 5
      Enter 5 elements: 10 20 30 40 50
      Reversed array: 50 40 30 20 10
   ```

   **Why the loop condition is `start < end` and not `start != end`**
   ```
      With an ODD number of elements, start and end meet
      exactly in the middle - that element is already in
      its correct place, so no swap is needed.

      With an EVEN number they cross without ever being equal:

         n = 4 :  (0,3) swap , (1,2) swap , then start=2 end=1
                  `start != end` would be TRUE and the loop
                  would keep going, UNDOING its own work.

      `start < end` handles both cases correctly.
   ```

   Why this and not a second array
   ```
      Copying into a new array backwards also works :

         for (i = 0; i < n; i++) b[i] = arr[n-1-i];

      but it costs O(n) EXTRA memory. The two-pointer method
      needs only one temp variable - O(1) space.
   ```

   Points to note
   - Complexity: **O(n)** time with exactly **n/2** swaps, **O(1)** space.
   - Reversing **twice** returns the array to its original order — a quick way to test the function.
   - The same two-pointer idea reverses a **string**, and is also how a palindrome is checked without any extra memory.

131. **Array - Frequency count of elements.** *[Huo Academy Coding Practice Set habib collection 49 (ET: N/A)]*

Answer:

    ```c
    #include <stdio.h>

    int main(void) {
        int arr[100], counted[100] = {0};
        int n, i, j, count;

        printf("Enter size of array: ");
        scanf("%d", &n);
        printf("Enter %d elements: ", n);
        for (i = 0; i < n; i++) scanf("%d", &arr[i]);

        printf("Element  Frequency\n");
        for (i = 0; i < n; i++) {
            if (counted[i]) continue;      // already reported
            count = 1;
            for (j = i + 1; j < n; j++) {
                if (arr[i] == arr[j]) {
                    count++;
                    counted[j] = 1;        // mark so it is not reported again
                }
            }
            printf("%-8d %d\n", arr[i], count);
        }
        return 0;
    }
    ```

    Sample run
    ```
    Array = 1 2 2 3 1 1
    Element  Frequency
    1        3
    2        2
    3        1
    ```

    - The `counted[]` flag array is what keeps the output clean; without it the element `1` would be printed three times with counts 3, 2 and 1.
    - Complexity O(n²) with O(n) extra space.
    - When the values are small non-negative integers, a counting array is far better: `freq[arr[i]]++` in one pass gives O(n) time, at the cost of an array as large as the maximum value.

132. **Matrix - Sum of two matrices.** *[Huo Academy Coding Practice Set habib collection 52 (ET: N/A)]*

Answer:

    ```c
    #include <stdio.h>

    int main(void) {
        int A[10][10], B[10][10], C[10][10];
        int m, n, i, j;

        printf("Enter rows and columns: ");
        scanf("%d %d", &m, &n);

        printf("Enter elements of matrix A:\n");
        for (i = 0; i < m; i++)
            for (j = 0; j < n; j++)
                scanf("%d", &A[i][j]);

        printf("Enter elements of matrix B:\n");
        for (i = 0; i < m; i++)
            for (j = 0; j < n; j++)
                scanf("%d", &B[i][j]);

        for (i = 0; i < m; i++)
            for (j = 0; j < n; j++)
                C[i][j] = A[i][j] + B[i][j];   // element-wise addition

        printf("Sum matrix C = A + B:\n");
        for (i = 0; i < m; i++) {
            for (j = 0; j < n; j++)
                printf("%d ", C[i][j]);
            printf("\n");
        }
        return 0;
    }
    ```

    - Matrix addition is element-wise: `C[i][j] = A[i][j] + B[i][j]`.
    - Both matrices must have exactly the same dimensions (m×n). This is the key difference from multiplication, which only needs the columns of A to match the rows of B.
    - Time complexity O(m×n) — one pass over every cell.

133. **Matrix - Find the transpose.** *[Huo Academy Coding Practice Set habib collection 54 (ET: N/A)]*

Answer:

    ```c
    #include <stdio.h>

    int main(void) {
        int A[10][10], T[10][10];
        int m, n, i, j;

        printf("Enter rows and columns: ");
        scanf("%d %d", &m, &n);

        printf("Enter elements of the matrix:\n");
        for (i = 0; i < m; i++)
            for (j = 0; j < n; j++)
                scanf("%d", &A[i][j]);

        for (i = 0; i < m; i++)
            for (j = 0; j < n; j++)
                T[j][i] = A[i][j];         // rows become columns

        printf("Transpose (%d x %d):\n", n, m);
        for (i = 0; i < n; i++) {
            for (j = 0; j < m; j++)
                printf("%d ", T[i][j]);
            printf("\n");
        }
        return 0;
    }
    ```

    Example
    ```
    A (2 x 3)        Transpose (3 x 2)
    1 2 3            1 4
    4 5 6            2 5
                     3 6
    ```

    - The whole operation is the single line `T[j][i] = A[i][j]` — row index and column index are swapped, so an m×n matrix becomes n×m.
    - For a square matrix it can be done in place by swapping only the upper triangle: loop `j` from `i+1`, and swap `A[i][j]` with `A[j][i]`. Looping `j` from 0 would swap every pair twice and give back the original matrix.
    - Time O(m×n).

134. **Matrix - Check identity matrix.** *[Huo Academy Coding Practice Set habib collection 56 (ET: N/A)]*

Answer:

    ```c
    #include <stdio.h>

    int main(void) {
        int A[10][10], n, i, j, isIdentity = 1;

        printf("Enter order of the square matrix: ");
        scanf("%d", &n);

        printf("Enter %d x %d elements:\n", n, n);
        for (i = 0; i < n; i++)
            for (j = 0; j < n; j++)
                scanf("%d", &A[i][j]);

        for (i = 0; i < n && isIdentity; i++) {
            for (j = 0; j < n; j++) {
                if (i == j && A[i][j] != 1) { isIdentity = 0; break; }  // diagonal must be 1
                if (i != j && A[i][j] != 0) { isIdentity = 0; break; }  // rest must be 0
            }
        }

        if (isIdentity)
            printf("It is an Identity matrix\n");
        else
            printf("It is NOT an Identity matrix\n");
        return 0;
    }
    ```

    - An identity matrix is square, has 1 on every main-diagonal cell (`i == j`) and 0 everywhere else, for example:
    ```
    1 0 0
    0 1 0   ->  Identity matrix of order 3 (I3)
    0 0 1
    ```
    - The two `break` statements plus the `&& isIdentity` in the outer loop make it exit as soon as one bad cell is found, instead of scanning the rest pointlessly.
    - Multiplying any matrix A by I leaves A unchanged (`A × I = I × A = A`), which is why I is the multiplicative identity for matrices.

135. **Given the following examples, write a program in C, C++, or Java that takes an array of integers as input and determines whether the array is sorted in ascending order, descending order, or is unordered.** *[BUET Msc 03.10.2026 compact it 1465 (ET: BUET)]*
    arr[] = {-3, -2, -1, 0, 1, 2} -> Ascending order
    arr[] = {2, 1, 0, -1, -2, -3} -> Descending order
    arr[] = {2, 1, -3, 0, -2, -1} -> Unordered

    Answer: Idea: scan the array once. Keep two flags, `asc` and `desc`, both 1 at the start. If any element is smaller than the one before it, `asc` becomes 0. If any element is bigger than the one before it, `desc` becomes 0.
    ```c
       #include <stdio.h>

       int main(void) {
           int n, i;
           int asc = 1, desc = 1;
           scanf("%d", &n);
           int arr[n];
           for (i = 0; i < n; i++)
               scanf("%d", &arr[i]);

           for (i = 1; i < n; i++) {
               if (arr[i] < arr[i - 1]) asc = 0;
               if (arr[i] > arr[i - 1]) desc = 0;
           }

           if (asc)       printf("Ascending order\n");
           else if (desc) printf("Descending order\n");
           else           printf("Unordered\n");
           return 0;
       }
    ```
    - Trace for {2, 1, -3, 0, -2, -1}: 1 < 2 sets `asc = 0`; 0 > -3 sets `desc = 0`; both are 0, so the output is Unordered.
    - Time O(n), space O(1). If all elements are equal, the code prints Ascending (non-decreasing).

## Output Tracing & Control Flow (57)

1. **C output problem.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*

Answer: The question is `incomplete` — the paper's code snippet was not captured. The common traps such questions test are set out below with worked examples.

   1. Integer division truncates
   ```c
      printf("%d", 5/2);        // 2   , not 2.5
      printf("%f", 5/2.0);      // 2.500000  - one operand is a double
      printf("%d", -5/2);       // -2  , C truncates TOWARDS ZERO
      printf("%d", -5%2);       // -1  , the remainder takes the sign of the left
   ```

   2. Pre-increment and post-increment
   ```c
      int i = 5;
      printf("%d", i++);        // prints 5 , then i becomes 6
      printf("%d", ++i);        // i becomes 7 first , then prints 7
   ```

   3. Type promotion and format specifiers
   ```c
      char c = 'A';
      printf("%d", c);          // 65  - the ASCII value
      printf("%c", 66);         // B

      float f = 3.7;
      printf("%d", (int)f);     // 3   - the fraction is discarded
   ```

   4. sizeof
   ```c
      printf("%lu", sizeof(int));      // 4 on a typical machine
      printf("%lu", sizeof(char));     // 1, ALWAYS
      printf("%lu", sizeof("hello"));  // 6 - five characters plus '\0'

      int a[10];
      printf("%lu", sizeof(a));        // 40
      void f(int a[]) { sizeof(a); }   // 8 - an array DECAYS to a pointer
   ```

   5. The `=` versus `==` trap
   ```c
      int x = 5;
      if (x = 0)  printf("A");     // ASSIGNS 0, which is false -> nothing
      if (x == 0) printf("B");     // compares
   ```

   6. Missing `break` in a switch — fall-through
   ```c
      int x = 2;
      switch (x) {
          case 1: printf("1");
          case 2: printf("2");     // no break
          case 3: printf("3");     // falls through
          default: printf("D");
      }
      // Output : 23D
   ```

   7. Loop with a misplaced semicolon
   ```c
      for (i = 0; i < 5; i++);     // the semicolon ENDS the loop
          printf("%d", i);         // runs ONCE, printing 5
   ```

   8. Array index out of range
   ```c
      int a[5] = {1,2,3,4,5};
      printf("%d", a[5]);          // UNDEFINED - a[5] does not exist
   ```

   9. String and pointer basics
   ```c
      char s[] = "hello";
      printf("%d", strlen(s));     // 5
      printf("%lu", sizeof(s));    // 6 - includes '\0'
      printf("%c", *(s+1));        // e
      printf("%s", s+1);           // ello
   ```

   10. Static and scope
   ```c
      void f() {
          static int c = 0;        // initialised ONCE, keeps its value
          int d = 0;               // reset on every call
          printf("%d %d", ++c, ++d);
      }
      f(); f(); f();               // 1 1  2 1  3 1
   ```

   - General method: evaluate exactly as C does — apply precedence, watch side effects and sequence points, and check the format specifier matches the argument's type.

2. **What will be the output of following program?**
```c
#include <stdio.h>
int main() {
    int i=-1, j=-1, k=0, l=2, m;
    m= i++ && j++ && k++ || l++;
    printf("%d %d %d %d %d", i, j, k, l, m);
    return 0;
}

```
*[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1438 (ET: BUET)]*

```c
#include <stdio.h>
int main() {
    int i=-1, j=-1, k=0, l=2, m;
    m= i++ && j++ && k++ || l++;
    printf("%d %d %d %d %d", i, j, k, l, m);
    return 0;
}
```

    Answer: Output is `0 0 1 3 1`.

    Evaluation of `m = (i++ && j++ && k++) || l++`
    - `i++` yields the old value `−1`. In C anything non-zero is true, so this is true, and `i` becomes `0`.
    - `j++` yields `−1`, true, and `j` becomes `0`.
    - `k++` yields `0`, which is false, and `k` becomes `1`. The `&&` chain is therefore false.
    - `false || l++` still evaluates the right side. `l++` yields `2`, true, and `l` becomes `3`.
    - `m = 1`.

    | Variable | Final value |
    |---|---|
    | i | 0 |
    | j | 0 |
    | k | 1 |
    | l | 3 |
    | m | 1 |

    - The two traps here: `−1` is true in C (only `0` is false), and post-increment yields the old value while still performing the increment.

3. **(b) Find out the output of this program.**
```c
for (int i= 5; i>=1; i--) {
    for (int j=1; j<=i; j++) {
        printf("%3d", j);
    }
}

```
*[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1444 (ET: N/A)]*

```c
for (int i= 5; i>=1; i--) {
    for (int j=1; j<=i; j++) {
        printf("%3d", j);
    }
}

```
*[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1444 (ET: N/A)]*

   Answer: Output is everything on a single line, because there is no `printf("\n")` anywhere:

   ```
     1  2  3  4  5  1  2  3  4  1  2  3  1  2  1
   ```

   Trace
   - `i = 5` → inner loop prints `1 2 3 4 5`
   - `i = 4` → prints `1 2 3 4`
   - `i = 3` → prints `1 2 3`
   - `i = 2` → prints `1 2`
   - `i = 1` → prints `1`

   - `%3d` right-aligns each number in a field 3 characters wide, so each value is preceded by two spaces.
   - Total numbers printed = `5 + 4 + 3 + 2 + 1 = 15`.
   - Adding `printf("\n")` after the inner loop would turn this into the familiar inverted triangle.

4. **Find the output of the following program:** *[BREB Assistant Programmer (AP) 21.02.2025 compact it 1334 (ET: N/A)]*
A)
```c
char str[20] = "Development";
str[5] = '\0';
int len = strlen(str);
printf("%s", str);

```
B)
```c
int main() {
    int i = 2, j = 2;
    while (i?--i:j++)
        printf("%d", i);
    return 0;
}

```

```c
#include<stdio.h>
int main() {
    int a=2, b=5, c;
    c = a++ + b;
    printf("%d %d %d", a, b, c);
    return 0;
}
```


   Answer: *(The paper prints three code fragments under this question. All three are answered below.)*

   **(A) The string with an injected `'\0'` → output `Devel`, `len = 5`**
   ```c
      char str[20] = "Development";
      str[5] = '\0';
      int len = strlen(str);
      printf("%s", str);
   ```
   ```
      index :  0  1  2  3  4   5   6  7  8  9 10 11
      before:  D  e  v  e  l   o   p  m  e  n  t '\0'
      after :  D  e  v  e  l  '\0' p  m  e  n  t '\0'
                                ^
                     the NEW end of the string
   ```
   - A C string ends at the **first** `'\0'`. Writing one at index 5 makes that the terminator, so both `printf("%s")` and `strlen()` stop there.
   - **Output: `Devel`**, and **`len = 5`**.
   - The characters `p m e n t` are still sitting in memory — they are simply unreachable as part of this string.

   **(B) The conditional inside a `while` → output `1`**
   ```c
      int i = 2, j = 2;
      while (i ? --i : j++)
          printf("%d", i);
   ```
   ```
      The condition is the ternary  i ? --i : j++
         if i is non-zero  ->  evaluate --i  (pre-decrement)
         if i is zero      ->  evaluate j++  (post-increment)
   ```

   | Pass | i | j | `i ?` | Condition value | Loop runs? | Printed |
   |---|---|---|---|---|---|---|
   | 1 | 2 | 2 | true | `--i` → i becomes **1**, value **1** | Yes | `1` |
   | 2 | 1 | 2 | true | `--i` → i becomes **0**, value **0** | **No** | — |

   - **Output: `1`**
   - On the second pass `--i` makes `i` zero, and zero is false in C, so the loop ends immediately without printing.

   **(C) Post-increment in an expression → output `3 5 7`**
   ```c
      int a = 2, b = 5, c;
      c = a++ + b;
      printf("%d %d %d", a, b, c);
   ```
   - `a++` is **post**-increment: the expression uses the **old** value `2`, and only afterwards does `a` become `3`.
   - `c = 2 + 5 = 7`. `b` is never touched, so it stays `5`.
   - **Output: `3 5 7`**

   ```
      Contrast with PRE-increment :

         c = ++a + b;     ->  a becomes 3 FIRST, so c = 3 + 5 = 8
                              output would be  3 5 8
   ```

   Points to note
   - **(A)** teaches that a C string's length is decided by the terminator, not by the array size.
   - **(B)** teaches that `0` is false in C, so a decrement that reaches zero ends the loop.
   - **(C)** teaches the post- versus pre-increment distinction, which is the single most examined point in C output tracing.

5. **Output problem:** *[BREB Assistant Programmer 18.02.2023 compact it 470 (ET: N/A)]*
```c
#include<stdio.h>
int main() {
int i=1,j=1, k=1;

cout<<++i || ++j && ++ km 101

cout<<i<<j<<k;

return 0;
}
```

```c
#include<stdio.h>

int main() {

float p=10.5;

int a=5*p +5.0;

printf("%d", a);

return 0;
}
```


   Answer: *(The paper prints two fragments. The first is garbled in transcription; both are addressed below.)*

   **(A) The garbled fragment**
   ```c
      cout << ++i || ++j && ++ km 101
   ```
   - As printed this **will not compile** — `cout` belongs to C++ (and needs `<iostream>`), `km` is undeclared, and `101` dangles with no operator.
   - The fragment it was transcribed from is almost certainly the classic **short-circuit evaluation** question:
   ```cpp
      int i = 1, j = 1, k = 1;
      cout << (++i || ++j && ++k);
      cout << i << j << k;
   ```
   ```
      Precedence : && binds TIGHTER than ||, so this is
                   ++i  ||  (++j && ++k)

      ++i makes i = 2 , which is TRUE.

      `||` SHORT-CIRCUITS : once the left side is true, the
      right side is NEVER evaluated. So ++j and ++k never run.

      Output :  1 (the value of the || expression)
                then  2 1 1   for i, j, k
   ```

   **(B) Float-to-int truncation → output `57`**
   ```c
      float p = 10.5;
      int a = 5 * p + 5.0;
      printf("%d", a);
   ```

   Step by step

   | Step | Expression | Value | Why |
   |---|---|---|---|
   | 1 | `5 * p` | **52.5** | the `int` 5 is promoted to `float`, 5 × 10.5 |
   | 2 | `52.5 + 5.0` | **57.5** | still floating point |
   | 3 | `int a = 57.5` | **57** | assignment to an `int` **truncates** |

   ```
      Output :  57
   ```

   **Truncation versus rounding — the whole point of the question**
   ```
      C assignment to an int always TRUNCATES towards zero.
      It never rounds.

         57.5  ->  57      (not 58)
         -2.7  ->  -2      (not -3)

      To round, do it explicitly :
         int a = (int)(x + 0.5);        /* for positive x   */
         int a = round(x);              /* from <math.h>    */
   ```

   Points to note
   - **(A)** tests **short-circuit evaluation** — `||` stops as soon as the left side is true, `&&` stops as soon as the left side is false. Side effects on the right side then never happen.
   - **(B)** tests **implicit type conversion**: mixing `int` and `float` promotes everything to `float`, and assigning back to `int` truncates.

6. **Output problem:** *[BREB Assistant Programmer 18.02.2023 (ET: N/A)]*
```c
#include<stdio.h>

int main() {

float p=10.5;

int a=5*p +5.0;

printf("%d", a);

return 0;
}
```


   Answer: Output is **`57`**.

   The program
   ```c
      float p = 10.5;
      int a = 5 * p + 5.0;
      printf("%d", a);
   ```

   Step by step

   | Step | Expression | Type | Value |
   |---|---|---|---|
   | 1 | `5 * p` | `int` × `float` → **float** | 5 × 10.5 = **52.5** |
   | 2 | `52.5 + 5.0` | float + float → float | **57.5** |
   | 3 | `int a = 57.5` | float → **int** | **57** (truncated) |

   ```
      Output :  57
   ```

   **The two rules being tested**

   **1. Implicit type promotion**
   ```
      When an int meets a float in an expression, C promotes
      the int to float - the result is a float.

         5 * 10.5   ->   5.0 * 10.5   ->   52.5
   ```

   **2. Truncation on assignment**
   ```
      Assigning a float to an int DISCARDS the fractional part.
      It does NOT round.

         57.5  ->  57      (not 58)
         99.9  ->  99      (not 100)
         -2.7  ->  -2      (truncation is towards ZERO)
   ```

   How to round instead, if that is what is wanted
   ```c
      int a = (int)(x + 0.5);       /* works for positive x */

      #include <math.h>
      int a = (int)round(x);        /* correct for negatives too */
   ```

   A related trap in the same family
   ```c
      int a = 5, b = 2;
      float f = a / b;          /* f = 2.0 , NOT 2.5 !            */

      /* a / b is int / int, so INTEGER division happens FIRST.
         The result 2 is only then converted to float.            */

      float f = (float)a / b;   /* 2.5 - cast BEFORE dividing      */
   ```

   Points to note
   - The order matters: **the conversion happens at the assignment, after the whole right-hand side has been worked out**. Here the arithmetic is done in floating point and only the final 57.5 is truncated.
   - Printing a `float` with `%d`, or an `int` with `%f`, is **undefined behaviour** and prints garbage. The format specifier must match the type.

7. **Explain following program while part in step for the input 1221 and 3456 and also write the output of the program. (সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয় নি!!)** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 463 (ET: BUET)]*

Answer: The question is `incomplete` — the paper notes the full program could not be collected. The likely program is the `digit-processing while loop` (reverse-and-check-palindrome), traced below for the two given inputs, `1221` and `3456`.

   The usual program — reverse a number, or test it for a palindrome
   ```c
   #include <stdio.h>

   int main() {
       int n, rev = 0, digit, original;

       printf("Enter a number: ");
       scanf("%d", &n);
       original = n;

       while (n > 0) {              // the 'while part' the question refers to
           digit = n % 10;          // take the LAST digit
           rev = rev * 10 + digit;  // append it to the reversed number
           n = n / 10;              // remove the last digit
       }

       printf("Reversed: %d\n", rev);
       if (rev == original)
           printf("It is a PALINDROME\n");
       else
           printf("It is NOT a palindrome\n");

       return 0;
   }
   ```

   Step-by-step trace for input `1221`
   ```
      n=1221, rev=0
      Iter 1: digit=1, rev=1,    n=122
      Iter 2: digit=2, rev=12,   n=12
      Iter 3: digit=2, rev=122,  n=1
      Iter 4: digit=1, rev=1221, n=0   -> loop ends

      Output : Reversed: 1221
               It is a PALINDROME
   ```

   Step-by-step trace for input `3456`
   ```
      n = 3456 , rev = 0 , original = 3456

      Iteration 1 : digit = 6 , rev = 6    , n = 345
      Iteration 2 : digit = 5 , rev = 65   , n = 34
      Iteration 3 : digit = 4 , rev = 654  , n = 3
      Iteration 4 : digit = 3 , rev = 6543 , n = 0   -> loop ends

      Output : Reversed: 6543
               It is NOT a palindrome
   ```

   Summary table
   ```
      Input   Reversed   Palindrome?
      1221      1221        YES
      3456      6543        NO
   ```

   Core loop, once per digit — O(log n):
   ```
      digit = n % 10          extract the LAST digit
      rev   = rev*10 + digit  shift left and append the digit
      n     = n / 10          remove the last digit
   ```

8. **Write the function for which the output is 1 for that input.** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 463 (ET: BUET)]*

Answer: The question is `incomplete` — the required input is not present here. Common candidates are covered below, all returning `1` (true) for a matching input and `0` otherwise.

   If the test is `palindrome number` (matching the previous question's inputs)
   ```c
   int isPalindrome(int n) {
       int rev = 0, original = n;

       while (n > 0) {
           rev = rev * 10 + (n % 10);
           n = n / 10;
       }
       return (rev == original) ? 1 : 0;
   }
   ```
   ```
      isPalindrome(1221)  ->  1        1221 reversed is 1221
      isPalindrome(3456)  ->  0        3456 reversed is 6543
   ```

   If the test is `prime number`
   ```c
   int isPrime(int n) {
       if (n <= 1) return 0;
       for (int i = 2; i * i <= n; i++)
           if (n % i == 0) return 0;
       return 1;
   }
   ```
   ```
      isPrime(17) -> 1 ,  isPrime(18) -> 0
      The loop stops at sqrt(n), so it is O(sqrt n).
   ```

   If the test is `even number`
   ```c
   int isEven(int n) {
       return (n % 2 == 0) ? 1 : 0;
   }
   ```

   If the test is `Armstrong number`
   ```c
   int isArmstrong(int n) {
       int sum = 0, temp = n, digits = 0, t = n;
       while (t > 0) { digits++; t /= 10; }
       t = n;
       while (t > 0) {
           int d = t % 10, p = 1;
           for (int i = 0; i < digits; i++) p *= d;
           sum += p;
           t /= 10;
       }
       return (sum == n) ? 1 : 0;
   }
   ```
   ```
      isArmstrong(153) -> 1     1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153
      isArmstrong(154) -> 0
   ```

   If the test is `string palindrome`
   ```c
   int isStringPalindrome(char s[]) {
       int i = 0, j = strlen(s) - 1;
       while (i < j) {
           if (s[i] != s[j]) return 0;
           i++; j--;
       }
       return 1;
   }
   ```
   ```
      isStringPalindrome("madam") -> 1
      isStringPalindrome("hello") -> 0
   ```

   - Pattern: return 1 when the property holds, 0 otherwise, exiting early on a counter-example. C89 has no bool, so int 0/1 is the convention; C99's `<stdbool.h>` adds `bool`/`true`/`false` (same values).

9. **In the below C code. Write the Output on below table based on code and left side. And also explain the line 7-11 in below code.**
```c
#include <stdio.h>
int main() {
    int n, reversed = 0, remainder, original;
    printf("Enter an integer: ");
    scanf("%d", &n);
    original = n;
    while (n!= 0) {
        remainder = n % 10;
        reversed = reversed * 10 + remainder;
        n /= 10;
    }
    if (original == reversed)
        printf("%d is a palindrome.", original);

```
*[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 464 (ET: BUET)]*

   Answer: The program reverses the digits of the input and checks whether the reversed value equals the original — that is, it tests for a palindrome number.

   Explanation of lines 7 to 11 (the while block)
   - Line 7 `while (n != 0)` — keep looping as long as digits remain in `n`.
   - Line 8 `remainder = n % 10` — take the last digit of `n`.
   - Line 9 `reversed = reversed * 10 + remainder` — shift the digits already collected one place to the left, then append the new digit at the units place.
   - Line 10 `n /= 10` — integer division removes the last digit, shrinking `n` by one digit per pass.
   - Line 11 closes the loop; the loop ends when `n` becomes 0.

   Trace for input `1221`

   | Pass | n | remainder | reversed |
   |---|---|---|---|
   | 1 | 1221 | 1 | 0×10 + 1 = 1 |
   | 2 | 122 | 2 | 1×10 + 2 = 12 |
   | 3 | 12 | 2 | 12×10 + 2 = 122 |
   | 4 | 1 | 1 | 122×10 + 1 = 1221 |
   | end | 0 | — | 1221 |

   - `original = 1221` and `reversed = 1221`, so the output is `1221 is a palindrome.`

   Trace for input `3456`
   - `reversed` becomes 6, 65, 654, then 6543.
   - `3456 != 6543`, so the `if` fails. The code as printed has no `else`, so nothing is printed at all.

   - The program also has no closing brace or `return 0;` in the excerpt, so it would not compile as shown.

10. **C programming output problem.** *[Teletalk Assistant Manager (IT) 2023 compact it 468 (ET: N/A)]*

Answer: The question is `incomplete` — the paper's code snippet was not captured. The common traps such questions are built on are set out below with worked examples.

    1. Operator precedence and associativity
    ```c
       printf("%d", 2 + 3 * 4);         // 14 , not 20 - * binds tighter than +
       printf("%d", (2 + 3) * 4);       // 20
       printf("%d", 10 > 5 == 1);       // 1  - > binds tighter than ==
    ```

    2. Increment operators and their side effects
    ```c
       int i = 5, j;
       j = i++ + ++i;         // UNDEFINED BEHAVIOUR - i is modified twice
                              // between sequence points. Never write this.

       int a = 5;
       printf("%d %d", a++, a);   // the ORDER of evaluation of arguments is
                                  // not specified - also undefined
    ```

    3. Integer division and the modulus sign
    ```c
       printf("%d", 7/2);       // 3
       printf("%d", 7%2);       // 1
       printf("%d", -7/2);      // -3  (truncated towards zero)
       printf("%d", -7%2);      // -1  (sign follows the left operand)
       printf("%f", 7/2);       // GARBAGE - %f with an int argument
    ```

    4. Pointer arithmetic
    ```c
       int a[5] = {10,20,30,40,50};
       int *p = a;

       printf("%d", *p);        // 10
       printf("%d", *(p+2));    // 30
       printf("%d", *p++);      // 10 , then p moves on
       printf("%d", ++*p);      // 11 - increments the VALUE, not the pointer
       printf("%d", p[3]);      // 40 - identical to *(p+3)
    ```

    5. Character and ASCII
    ```c
       char c = 'A';
       printf("%c %d", c, c);       // A 65
       printf("%c", c + 1);         // B
       printf("%d", 'z' - 'a');     // 25
    ```

    6. Strings and the terminating null
    ```c
       char s[] = "hello";
       printf("%lu %d", sizeof(s), (int)strlen(s));   // 6 5
       printf("%s", s + 2);                            // llo
       printf("%c", s[strlen(s)]);                     // '\0' - prints nothing
    ```

    7. Loops with tricky conditions
    ```c
       for (i = 0; i < 5; i++);         // semicolon ends the loop body
           printf("%d", i);             // prints 5, once

       i = 0;
       while (i++ < 3) printf("%d", i); // 123
       // i is compared, THEN incremented
    ```

    8. switch fall-through
    ```c
       switch (2) {
           case 1: printf("A");
           case 2: printf("B");     // no break
           case 3: printf("C");
       }
       // Output : BC
    ```

    9. Static variables
    ```c
       void f() { static int c = 0; printf("%d", ++c); }
       f(); f(); f();               // 123
    ```

    10. Pass by value versus pass by reference
    ```c
       void swap(int a, int b)   { int t=a; a=b; b=t; }      // does NOTHING
       void swap(int *a, int *b) { int t=*a; *a=*b; *b=t; }  // works
    ```

    - Method: trace line by line with a variable table, applying precedence, truncation, and matching the format specifier to the argument type.

11. **What is the output of code snippet?** *[BICIC Assistant Programmer 2022 compact it 631 (ET: BUET)]*

Answer: The question is `incomplete` — the code snippet was not captured. The commonest snippets used in such questions are traced below.

    Snippet type 1 — pointer and array
    ```c
       int a[5] = {1, 2, 3, 4, 5};
       int *p = a;
       printf("%d %d %d", *p, *(p+2), p[4]);
    ```
    ```
       Output : 1 3 5   (*p=a[0]=1, *(p+2)=a[2]=3, p[4]=a[4]=5)
    ```

    Snippet type 2 — increment operators
    ```c
       int i = 5;
       printf("%d ", i++);      // 5 , then i = 6
       printf("%d ", ++i);      // i = 7 , prints 7
       printf("%d ", i--);      // 7 , then i = 6
       printf("%d", --i);       // i = 5 , prints 5
    ```
    ```
       Output : 5 7 7 5
    ```

    Snippet type 3 — string handling
    ```c
       char s[] = "Bangladesh";
       printf("%lu ", sizeof(s));     // 11 - ten characters plus '\0'
       printf("%lu ", strlen(s));     // 10
       printf("%s ", s + 5);          // adesh
       printf("%c", s[2]);            // n
    ```
    ```
       Output : 11 10 adesh n
    ```

    Snippet type 4 — switch fall-through
    ```c
       int x = 2;
       switch (x) {
           case 1: printf("One");
           case 2: printf("Two");
           case 3: printf("Three");
                   break;
           default: printf("Other");
       }
    ```
    ```
       Output : TwoThree
       (no break, so execution falls through into the next case until
       a break or the end of the switch.)
    ```

    Snippet type 5 — static variable
    ```c
       void count() {
           static int c = 0;
           int d = 0;
           c++; d++;
           printf("%d %d | ", c, d);
       }
       int main() { count(); count(); count(); }
    ```
    ```
       Output : 1 1 | 2 1 | 3 1 |
       (static c persists across calls; local d resets to 0 every call.)
    ```

    Snippet type 6 — integer division and type
    ```c
       printf("%d ", 5/2);         // 2
       printf("%.2f ", 5/2.0);     // 2.50
       printf("%d ", (int)2.9);    // 2   - truncates, does not round
       printf("%d", 'A' + 1);      // 66
    ```
    ```
       Output : 2 2.50 2 66
    ```

    Snippet type 7 — the semicolon trap
    ```c
       int i;
       for (i = 0; i < 5; i++);
           printf("%d", i);
    ```
    ```
       Output : 5
       (the semicolon makes the loop body empty; printf runs once, after
       i reaches 5.)
    ```

    - Method: keep a variable table, watch integer truncation, prefix vs
      postfix increment, missing `break`, and format-specifier mismatches.

12. **নিচের পাইথন program এর Output বের কর:** *[BTCL Junior Assistant Manager 2022 compact it 641 (ET: BUET)]*
```python
def main():
    x, y = 8, 4
    if(x < y):
        st= "x is less than y"
    else:
        st= "x is greater than y"
    print (st)
if __name__ == "__main__":
    main()
```


   Answer: Output is
   ```
      x is greater than y
   ```

   Step by step
   ```
      x, y = 8, 4        ->  TUPLE UNPACKING : x = 8 , y = 4

      if (x < y):        ->  8 < 4  is  False
      else:              ->  this branch runs
          st = "x is greater than y"

      print(st)          ->  prints that string
   ```

   | Line | What happens |
   |---|---|
   | `x, y = 8, 4` | Tuple unpacking assigns 8 to `x` and 4 to `y` in one statement |
   | `if (x < y):` | `8 < 4` evaluates to **False** |
   | `else:` | Control jumps here |
   | `st = "x is greater than y"` | The string is stored in `st` |
   | `print(st)` | Writes it to the screen |
   | `if __name__ == "__main__":` | **True** when the file is run directly, so `main()` is called |

   **What `if __name__ == "__main__":` does**
   ```
      Every Python file has a built-in variable __name__ .

         Run the file directly   ->  __name__ == "__main__"
         IMPORT the file         ->  __name__ == the module's name

      So this guard means: "run main() only when this file is
      executed directly, not when it is imported as a module."

      Without it, importing the file would run main() as a side
      effect - almost never what you want.
   ```

   The parentheses in `if(x < y):`
   - Python does **not** need them. `if x < y:` is the normal style. They are harmless here, but they are a habit carried over from C.

   **A small inaccuracy worth noticing**
   ```
      The else branch says "x is greater than y" - but else is
      also taken when x EQUALS y.

      For x = y = 4, the program would wrongly print
      "x is greater than y".

      A correct version needs three branches :

         if x < y:    st = "x is less than y"
         elif x > y:  st = "x is greater than y"
         else:        st = "x is equal to y"
   ```

   Points to note
   - Python uses **indentation**, not braces, to mark a block. Mis-indenting a line changes which branch it belongs to.
   - Tuple unpacking also gives Python its famous one-line swap: `a, b = b, a`.

13. **Output Tracing:** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 657 (ET: N/A)]*
A)
```c
char str[20] = "Development";
str[5] = '\0';
int len = strlen(str);
printf("%s", str);
```
B)
```c
int i;
for (i=0; i<9; i++) {
    if(i==5) continue;
    printf ("%d\n", i);
}
```


   Answer:

   **(A) The injected `'\0'` → output `Devel`, `len = 5`**
   ```c
      char str[20] = "Development";
      str[5] = '\0';
      int len = strlen(str);
      printf("%s", str);
   ```
   ```
      index :  0  1  2  3  4   5   6  7  8  9 10 11 ... 19
      before:  D  e  v  e  l   o   p  m  e  n  t '\0'
      after :  D  e  v  e  l  '\0' p  m  e  n  t '\0'
                                ^
                       the NEW end of the string
   ```
   - A C string ends at the **first** `'\0'` it meets. Putting one at index 5 makes that the terminator.
   - **`printf("%s", str)` prints `Devel`** and **`strlen(str)` returns 5**.
   - The letters `p m e n t` are still in memory, but they are now unreachable through this string — the array is still 20 bytes, only the *string* became shorter.

   **(B) `continue` inside a `for` loop**
   ```c
      for (i = 0; i < 9; i++) {
          if (i == 5) continue;
          printf("%d\n", i);
      }
   ```

   Output
   ```
      0
      1
      2
      3
      4
      6
      7
      8
   ```
   - **5 is missing.** When `i` is 5, `continue` skips the rest of the body — so the `printf` never runs — and jumps straight to the increment `i++`.

   | i | `i == 5`? | Printed |
   |---|---|---|
   | 0–4 | No | 0, 1, 2, 3, 4 |
   | **5** | **Yes** | **skipped** |
   | 6–8 | No | 6, 7, 8 |
   | 9 | `i < 9` false → loop ends | — |

   **`continue` versus `break`**
   ```
      continue : skip the REST OF THIS ITERATION, carry on looping
      break    : leave the loop ENTIRELY

      With `break` instead of `continue`, the output would be
      just  0 1 2 3 4  and the loop would stop at 5.
   ```

   **One trap worth knowing**
   ```
      In a FOR loop, `continue` still runs the increment (i++).

      In a WHILE loop it does NOT - it jumps straight back to
      the condition. So

         while (i < 9) { if (i == 5) continue; printf(...); i++; }

      would loop forever at i = 5.
   ```

   Points to note
   - **(A)** teaches that a C string's length is set by its terminator, not by the array size.
   - **(B)** teaches the difference between `continue` and `break`, and the for-versus-while trap that goes with it.

14. **Find the output of the following program:** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*
```c
#include<stdio.h>
int main() {
    int a=10, b=25;
    a = b++ + a++;
    b = ++b + ++a;
    printf("%d %d\n", a, b);
    return 0;
}
```

```c
#include<stdio.h>
int main() {
    int a=2, b=5, c;
    c = a++ + b;
    printf("%d %d %d", a, b, c);
    return 0;
}
```


   Answer: *(The paper prints two fragments under this question. Both are answered below.)*

   **(A) Mixed pre- and post-increment → output `37 76`**
   ```c
      int a = 10, b = 25;
      a = b++ + a++;
      b = ++b + ++a;
      printf("%d %d\n", a, b);
   ```

   Line 1 — `a = b++ + a++;`
   ```
      Both are POST-increment, so the OLD values are used
      in the sum, and both variables are incremented afterwards.

         sum  = 25 + 10 = 35
         b becomes 26      (from b++)
         a becomes 11      (from a++)
         THEN the assignment overwrites a with 35

      After line 1 :  a = 35 , b = 26
   ```

   Line 2 — `b = ++b + ++a;`
   ```
      Both are PRE-increment, so the variables are incremented
      FIRST and the new values are used.

         ++b : b becomes 27 , value 27
         ++a : a becomes 36 , value 36
         sum = 27 + 36 = 63
         THEN the assignment overwrites b with 63

      After line 2 :  a = 36 , b = 63
   ```

   ```
      Output :  36 63
   ```

   | After | a | b |
   |---|---|---|
   | start | 10 | 25 |
   | line 1 | **35** | 26 |
   | line 2 | **36** | **63** |

   **A serious caveat on (A)**
   ```
      `a = b++ + a++;` modifies `a` twice between sequence
      points - once by a++ and once by the assignment.

      The C standard calls this UNDEFINED BEHAVIOUR. Different
      compilers may legitimately produce different answers.

      The trace above is what GCC produces, and what exam keys
      expect - but say in your answer that the statement is
      undefined, because that is the real lesson.
   ```

   **(B) Post-increment in a simple expression → output `3 5 7`**
   ```c
      int a = 2, b = 5, c;
      c = a++ + b;
      printf("%d %d %d", a, b, c);
   ```
   - `a++` yields the **old** value `2`; `a` becomes `3` afterwards.
   - `c = 2 + 5 = 7`, and `b` is untouched at `5`.
   - **Output: `3 5 7`**
   ```
      With PRE-increment instead :  c = ++a + b;
         a becomes 3 first, so c = 3 + 5 = 8   ->  output  3 5 8
   ```

   Points to note
   - **Post-increment `a++`** uses the value, *then* increments. **Pre-increment `++a`** increments, *then* uses the value. This single distinction accounts for most C output-tracing questions.
   - Fragment **(B)** is well defined; fragment **(A)** is not. In real code, never modify the same variable twice in one expression.

15. **Find the output of the following program:** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*
```c
#include<stdio.h>
int main() {
    int a=2, b=5, c;
    c = a++ + b;
    printf("%d %d %d", a, b, c);
    return 0;
}
```


   Answer: Output is **`3 5 7`**.

   The program
   ```c
      int a = 2, b = 5, c;
      c = a++ + b;
      printf("%d %d %d", a, b, c);
   ```

   Step by step
   ```
      c = a++ + b;
          ^^^
          POST-increment : the expression uses the OLD value of a,
          and a is incremented only AFTERWARDS.

      1. a++ yields 2   (and schedules a -> 3)
      2. c = 2 + 5 = 7
      3. a becomes 3
      4. b was never touched, so it stays 5
   ```

   | Variable | Before | After |
   |---|---|---|
   | a | 2 | **3** |
   | b | 5 | **5** |
   | c | — | **7** |

   ```
      Output :  3 5 7
   ```

   **Pre- versus post-increment — the distinction being tested**
   ```
      POST : a++    use the value, THEN increment
      PRE  : ++a    increment, THEN use the value

      c = a++ + b;    ->   c = 2 + 5 = 7   , a = 3   ->  "3 5 7"
      c = ++a + b;    ->   a = 3 first, c = 3 + 5 = 8 ->  "3 5 8"
   ```

   A small table to keep them apart

   | Statement | Value used | a afterwards | c |
   |---|---|---|---|
   | `c = a++ + b;` | 2 (old) | 3 | **7** |
   | `c = ++a + b;` | 3 (new) | 3 | **8** |
   | `c = a-- + b;` | 2 (old) | 1 | 7 |
   | `c = --a + b;` | 1 (new) | 1 | 6 |

   **Why this statement is safe but some are not**
   ```
      Here `a` is modified ONCE (by a++) and `c` is a different
      variable, so the behaviour is well defined.

      Something like  a = a++ + a++;  modifies `a` several times
      between sequence points and is UNDEFINED BEHAVIOUR -
      different compilers may give different answers.
   ```

   Points to note
   - The increment is applied **to the variable**, never to the expression's result. `c` always receives the sum computed with whichever value the operator decided to supply.
   - `printf("%d %d %d", a, b, c)` prints them in **that order** — `a` first. A common slip is to report them in the order they were assigned.

16. **What will be the output of the program?** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 717 (ET: N/A)]*
```c
#include<stdio.h>
void main() {
    int a[5]={5,1,15,20,25};
    int i,j,m;
    i=++a[1];
    j=a[1]++;
    m=a[i++];
    printf("%d, %d, %d",i,j,m);
}
```


   Answer: Output is **`3, 2, 15`**.

   The program
   ```c
      int a[5] = {5, 1, 15, 20, 25};
      int i, j, m;
      i = ++a[1];
      j = a[1]++;
      m = a[i++];
      printf("%d, %d, %d", i, j, m);
   ```

   Step by step

   **Start:** `a = {5, 1, 15, 20, 25}`

   | Statement | What happens | i | j | m | Array after |
   |---|---|---|---|---|---|
   | `i = ++a[1];` | **Pre**-increment: `a[1]` becomes **2** first, then that value is assigned | **2** | — | — | `{5, 2, 15, 20, 25}` |
   | `j = a[1]++;` | **Post**-increment: the current value **2** is assigned, then `a[1]` becomes **3** | 2 | **2** | — | `{5, 3, 15, 20, 25}` |
   | `m = a[i++];` | **Post**-increment on `i`: the index used is the **old** `i = 2`, so `m = a[2] = 15`; afterwards `i` becomes **3** | **3** | 2 | **15** | unchanged |

   ```
      printf("%d, %d, %d", i, j, m)   ->   3, 2, 15
   ```

   The crucial third line
   ```
      m = a[i++];

      The index is the OLD value of i, which is 2.
         -> m = a[2] = 15

      Only AFTER the array access does i become 3.

      Had it been  m = a[++i]  instead :
         i becomes 3 first, so m = a[3] = 20
         and the output would be  3, 2, 20
   ```

   **Pre versus post, in one table**

   | Form | When the variable changes | Value supplied to the expression |
   |---|---|---|
   | `++x` (pre) | **Before** the expression uses it | The **new** value |
   | `x++` (post) | **After** the expression uses it | The **old** value |

   Points to note
   - `void main()` in the original is non-standard C. The correct signature is **`int main(void)`**, returning 0.
   - These questions always reduce to the same two rules. Write the array out after **every** statement and the answer becomes mechanical.

17. **What is the output of the following code?** *[NWPGCL Junior Assistant Manager (IT) 2022 compact it 731 (ET: N/A)]*
```c
#include <stdio.h>
int isLeapYear(int year);
int main() {
    int a = 1;
    printf("%d %d %d", ++a, a, a++);
    return 0;
}
```

    Answer: On GCC the output is `2 2 2`, but the code is undefined behaviour and the answer is compiler dependent.

    Why the result is not reliable
    - The C standard does not fix the order in which function arguments are evaluated. A compiler may evaluate them left to right, right to left, or in any order.
    - Worse, `a` is modified twice (by `++a` and `a++`) within one expression with no sequence point in between. The standard explicitly calls this undefined behaviour.
    - GCC typically evaluates the arguments right to left: `a++` yields 1 and makes `a = 2`; then `a` reads as 2; then `++a` makes `a = 3` and yields... yet the printed values come out as `2 2 2` on common builds.

    The correct answer in an exam
    - State that the output is undefined behaviour, mention that GCC prints `2 2 2`, and note that the expression should be split into separate statements to be well defined.
    - The declared function `isLeapYear` is never defined or called, which is harmless but pointless here.

18. **Output programs:** *[BOF Assistant Programmer 2022 compact it 733 (ET: MIST)], [Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)]*
```c
#include <stdio.h>
int fun(int n) {
    if (n == 4)
        return n;
    else
        return 2 * fun(n + 1);
}
int main() {
    printf("%d", fun(2));
    return 0;
}
```


   Answer: Output is **`16`**.

   The program
   ```c
      int fun(int n) {
          if (n == 4)
              return n;             /* BASE CASE */
          else
              return 2 * fun(n + 1);
      }

      int main() {
          printf("%d", fun(2));
      }
   ```

   **Going down — the calls being made**
   ```
      fun(2)  ->  n != 4  ->  returns 2 * fun(3)
         fun(3)  ->  n != 4  ->  returns 2 * fun(4)
            fun(4)  ->  n == 4  ->  returns 4        <- BASE CASE
   ```

   **Coming back up — the values returning**
   ```
            fun(4)  =  4
         fun(3)  =  2 x 4   =   8
      fun(2)  =  2 x 8      =  16
   ```

   | Call | Condition | Returns |
   |---|---|---|
   | `fun(2)` | 2 ≠ 4 | 2 × 8 = **16** |
   | `fun(3)` | 3 ≠ 4 | 2 × 4 = 8 |
   | `fun(4)` | **4 == 4** | **4** (base case) |

   ```
      Output :  16
   ```

   **Note the direction of the recursion**
   ```
      This function counts UPWARDS : fun(n+1) , not fun(n-1).

      That still works because n starts BELOW 4 and the base
      case is n == 4 , so each call moves closer to it.

      BUT it is fragile : fun(5) would call fun(6), fun(7), ...
      and never reach 4 - an infinite recursion ending in a
      STACK OVERFLOW.

      A safer base case would be  if (n >= 4) return n;
   ```

   The general pattern of this function
   ```
      fun(n)  =  2^(4-n) x 4     for n <= 4

         fun(2) = 2^2 x 4 = 16   ✓
         fun(3) = 2^1 x 4 =  8   ✓
         fun(4) = 2^0 x 4 =  4   ✓
   ```

   Points to note
   - The two rules of any recursion: there must be a **base case**, and every call must move **closer** to it. Here the second rule holds only for `n ≤ 4`.
   - Recursion depth here is 3, so the call stack is shallow and the cost is **O(1)** in practice.

19. **Write down the output from following statement:** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 758 (ET: N/A)]*
```c
#include <stdio.h>
#define x 9+2/4*3-2*4+(5-4)*3
void main() {
    int i,y;
    y=6+3*3/5;
    i=x*x+y;
    printf("%d", i);
}
```

    Answer: Output is `30`.

    Step 1 - compute y
    - `y = 6 + 3*3/5`. Multiplication and division bind tighter than addition, and both are left-associative.
    - `3*3 = 9`, then `9/5 = 1` by integer division.
    - `y = 6 + 1 = 7`.

    Step 2 - understand what x*x expands to
    - `#define` is a plain textual macro with no parentheses, so `x*x` expands literally to:
    - `9+2/4*3-2*4+(5-4)*3 * 9+2/4*3-2*4+(5-4)*3`
    - This is NOT the square of the macro's value. Only the last term of the first copy and the first term of the second copy get multiplied together.

    Step 3 - evaluate the expanded expression
    - `2/4 = 0` (integer division), so `2/4*3 = 0`.
    - First part: `9 + 0 − 8 + (1)*3*9` — here `(5-4)*3 * 9 = 1×3×9 = 27`.
    - Running total: `9 + 0 − 8 + 27 = 28`.
    - Second part: `+ 0 − 8 + 3` → `28 + 0 − 8 + 3 = 23`.
    - So `x*x = 23`.

    Step 4 - final answer
    - `i = 23 + 7 = 30`.

    - Moral of the question: always wrap a macro body in parentheses — `#define x (9+2/4*3-2*4+(5-4)*3)` — otherwise textual substitution produces surprises like this one.

20. **(ii) নিচের C প্রোগ্রামটির ভুলগুলো সঠিক করুন এবং প্রোগ্রামটির আউটপুট লিখুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 783 (ET: N/A)]*
```c
include<stdio.h>
int main{
    int i, sum=0
    for(i=1,i<=10,i++;{
        sum=sum+i
    }
    printf(Sum of number=d, sum)
    return 0
}
```

    Answer:

    Errors found

    | Line | Error | Correction |
    |---|---|---|
    | 1 | Missing `#` before `include` | `#include<stdio.h>` |
    | 2 | Missing `()` after `main` | `int main()` |
    | 3 | Missing semicolon | `int i, sum = 0;` |
    | 4 | Commas used instead of semicolons in the `for` header; stray `{` after `;` | `for(i=1; i<=10; i++) {` |
    | 5 | Missing semicolon | `sum = sum + i;` |
    | 7 | Format string not quoted, `%` missing before `d`, no semicolon | `printf("Sum of number = %d", sum);` |
    | 8 | Missing semicolon | `return 0;` |

    Corrected program
    ```c
    #include <stdio.h>

    int main() {
        int i, sum = 0;
        for (i = 1; i <= 10; i++) {
            sum = sum + i;
        }
        printf("Sum of number = %d", sum);
        return 0;
    }
    ```

    Output
    ```
    Sum of number = 55
    ```
    - The loop adds 1 through 10, and `10 × 11 / 2 = 55`.

21. **Find the Output of following C Program:** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
```c
#include<stdio.h>
int function(int x[],int i){
    int s=x[i];
    if(i>0){
        s+=function(x,i-1);
    }
    printf("%d",s);
    return s;
}
int main(){
    int y[]={1,3,2,8};
    function(y,2);
    return 0;
}
```

    Answer: Output is `146`.

    The function returns the sum of `x[0]` through `x[i]`, and prints each partial sum on the way back up the recursion.

    Call trace with `y = {1, 3, 2, 8}` and `i = 2`
    - `function(y, 2)` → `s = y[2] = 2`, and since `i > 0` it calls `function(y, 1)` first.
    - `function(y, 1)` → `s = y[1] = 3`, calls `function(y, 0)`.
    - `function(y, 0)` → `s = y[0] = 1`, `i` is not greater than 0, so it prints `1` and returns 1.
    - Back in `function(y, 1)`: `s = 3 + 1 = 4`, prints `4`, returns 4.
    - Back in `function(y, 2)`: `s = 2 + 4 = 6`, prints `6`, returns 6.

    - The prints happen while unwinding, so the order is `1`, then `4`, then `6` — giving `146` with no separators.
    - `y[3] = 8` is never touched, because the call started at index 2.

22. **Write Output from below code:** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 819 (ET: BUET)]*
```c
#include<stdio.h>
int main() {
    int i;
    char s[]="Bangladesh Industrial and Technical Assistant Center";
    char*s1;
    s1=s;
    for(i=0; i<10; i++) {
        printf("%c", s[i]);
        ++s1;
    }
    printf("\n");
    for(i=0; i<10; i++) {
        printf("%c", s1[i]);
        ++s1;
    }
    return 0;
}
```

    Answer: Output is

    ```
    Bangladesh
     nutiladTc
    ```

    First loop
    - Prints `s[0]` to `s[9]`, which is `Bangladesh`.
    - `++s1` runs 10 times, so afterwards `s1` points to `s + 10`, the space after "Bangladesh".

    Second loop — the tricky part
    - Both `i` and `s1` advance on every pass, so the effective index into the original string increases by 2 each time.
    - Pass `i`: it prints `s1[i]`, where `s1` currently equals `s + 10 + i`. So the character printed is `s[10 + 2i]`.

    | i | index into s | character |
    |---|---|---|
    | 0 | 10 | (space) |
    | 1 | 12 | n |
    | 2 | 14 | u |
    | 3 | 16 | t |
    | 4 | 18 | i |
    | 5 | 20 | l |
    | 6 | 22 | a |
    | 7 | 24 | d |
    | 8 | 26 | T |
    | 9 | 28 | c |

    - Result: `" nutiladTc"` — every second character, skipping one each time.

23. **Fill in the gape and find output of the following program:** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 823 (ET: BUET)]*
```c
#include<stdio.h>
int power(int n, int r){
    int sum, i;
    sum=1;
    for(i=1; i<=r; i++)
        sum*=n;
    return sum;
}
int main(){
    int n, r;
    scanf("%d %d", &n, &r);
    printf("%d", power(n, r));
    return 0;
}
```

    Answer: The program computes `n` raised to the power `r`, that is `nʳ`.

    How it works
    - `sum` starts at 1, which is the correct value for `r = 0`.
    - The loop multiplies `sum` by `n` exactly `r` times, so `sum` ends up as `n × n × ... × n` (`r` factors).

    Sample outputs

    | Input (n r) | Calculation | Output |
    |---|---|---|
    | 2 3 | 2 × 2 × 2 | 8 |
    | 5 2 | 5 × 5 | 25 |
    | 3 4 | 3 × 3 × 3 × 3 | 81 |
    | 7 0 | loop never runs | 1 |

    - Time complexity `O(r)`. Fast exponentiation by squaring would reduce it to `O(log r)`.
    - Limitation: `int` overflows quickly — `2³¹` already exceeds the range, so `long long` would be safer.

24. **Find out program output of f(\text{arr}, 2), f(\text{arr}, 3), f(\text{arr}, 5), f(\text{arr}, 8). \text{arr}[] = [0, 1, 1, 0, 1, 1, 0, 1]** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 861-862 (ET: N/A)]*
```c
int f(int *arr, int arrSize) {
    int r = 0;
    for (int i = 0; i < arrSize; ++i) {
        r = r ^ *(arr + i);
    }
    return r;
}
```

    Answer: The function returns the XOR of the first `arrSize` elements. With only 0s and 1s in the array, that equals 1 when the count of 1s is odd and 0 when it is even — this is the parity bit.

    | Call | Elements XORed | Count of 1s | Output |
    |---|---|---|---|
    | f(arr, 2) | 0 ^ 1 | 1 (odd) | 1 |
    | f(arr, 3) | 0 ^ 1 ^ 1 | 2 (even) | 0 |
    | f(arr, 5) | 0 ^ 1 ^ 1 ^ 0 ^ 1 | 3 (odd) | 1 |
    | f(arr, 8) | 0 ^ 1 ^ 1 ^ 0 ^ 1 ^ 1 ^ 0 ^ 1 | 5 (odd) | 1 |

    - XOR properties used: `x ^ 0 = x` and `x ^ x = 0`, so pairs of equal bits cancel out.
    - `*(arr + i)` is pointer arithmetic and is exactly equivalent to `arr[i]`.
    - Time complexity `O(n)`, space `O(1)`.

25. **Output of the following program:** *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 compact it 868 (ET: BUET)]*
```c
#include<stdio.h>
int recursion(int x) {
    int static y=0;
    if(x<=0)
        return 1;
    y=y+x;
    printf("%d\n", y);
    return recursion(x-2)+recursion(x-3);
}
int main() {
    int result;
    result = recursion(5);
    printf("%d\n", result);
    return 0;
}
```

```c
#include<stdio.h>
void func(int arr[], int n) {
    int i,j;
    for(i=0; i<n; i++) {
        for(j=0; j<n-i-1; j++) {
            if(arr[j]>arr[j+1]) {
                int temp;
                temp=arr[j];
                arr[j]= arr[j+1];
                arr[j+1] = temp;
            }
        }
    }
}
int main () {
    int arr[]={39,22,11,34};
    int n,i;
    n=sizeof(arr)/sizeof(arr[0]);
    func(arr,n);
    for(i=0;i<n;i++) {
        printf("%d " ,arr[i]);
    }
    return 0;
}
```

    Answer: Output is `11 22 34 39`.

    What the function does
    - `func` is bubble sort in ascending order — it repeatedly compares adjacent pairs and swaps them when they are out of order.
    - `n = sizeof(arr)/sizeof(arr[0]) = 16/4 = 4`.

    Pass-by-pass trace starting from `{39, 22, 11, 34}`
    - Pass 1: (39,22) swap → `22,39,11,34`; (39,11) swap → `22,11,39,34`; (39,34) swap → `22,11,34,39`
    - Pass 2: (22,11) swap → `11,22,34,39`; (22,34) no swap
    - Pass 3: (11,22) no swap
    - Final array: `11 22 34 39`

    - The array is modified in place, because in C an array parameter decays to a pointer and the function works on the caller's memory directly.
    - Time complexity `O(n²)`.

26. **Find the output of following program:** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 875 (ET: BUET)]*
```c
int i, j, p, sum;
sum=0;
for(i=-1,p=0; i<=10; i=i+2) {
    p=i*i;
    if(i>5)
        break;
    sum=sum+ (i+p);
    printf("i=%d, p=%d, sum=%d\n",i, p, sum);
}
printf("\n Outsite Loop, i=%d, p=%d, sum=%d\n", i, p, sum);
return 0;
```

```c
int F(n) {
    if n == 0
    return 0;
    if n == 1
    return 1;
    return F(n-2)+F(n-1);
}
int main() {
    result F(5);
}
```
*[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 522 (ET: MIST)]*

   Answer: This is the Fibonacci function, and `F(5) = 5`. As written the code does not compile — the `if` conditions are missing parentheses, the parameter has no type, and the call `result F(5);` is not a valid statement.

   Corrected code
   ```c
   #include <stdio.h>

   int F(int n) {
       if (n == 0) return 0;
       if (n == 1) return 1;
       return F(n - 2) + F(n - 1);
   }

   int main(void) {
       printf("%d\n", F(5));
       return 0;
   }
   ```

   Recursion trace
   - `F(5) = F(3) + F(4)`
   - `F(4) = F(2) + F(3)`
   - `F(3) = F(1) + F(2) = 1 + 1 = 2`
   - `F(2) = F(0) + F(1) = 0 + 1 = 1`
   - So `F(4) = 1 + 2 = 3` and `F(5) = 2 + 3 = 5`.

   - Sequence: `F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5`.
   - Time complexity `O(2ⁿ)` because `F(3)` and lower are recomputed many times. Memoization brings this down to `O(n)`.

27. **Output of the following program:** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 878-879 (ET: BUET)]*
```c
#include<stdio.h>
void func(int arr[], int n) {
    int i,j;
    for(i=0; i<n; i++) {
        for(j=0; j<n-i-1; j++) {
            if(arr[j]>arr[j+1]) {
                int temp;
                temp=arr[j];
                arr[j]= arr[j+1];
                arr[j+1] = temp;
            }
        }
    }
}
int main () {
    int arr[]={39,22,11,34};
    int n,i;
    n=sizeof(arr)/sizeof(arr[0]);
    func(arr,n);
    for(i=0;i<n;i++) {
        printf("%d " ,arr[i]);
    }
    return 0;
}
```

```c
#include<stdio.h>
void func(int arr[], int n) {
    int i,j;
    for(i=0; i<n; i++) {
        for(j=0; j<n-i-1; j++) {
            if(arr[j]>arr[j+1]) {
                int temp;
                temp=arr[j];
                arr[j]= arr[j+1];
                arr[j+1] = temp;
            }
        }
    }
}
int main () {
    int arr[]={39,22,11,34};
    int n,i;
    n=sizeof(arr)/sizeof(arr[0]);
    func(arr,n);
    for(i=0;i<n;i++) {
        printf("%d " ,arr[i]);
    }
    return 0;
}
```

    Answer: Output is `11 22 34 39`.

    What the function does
    - `func` is bubble sort in ascending order — it repeatedly compares adjacent pairs and swaps them when they are out of order.
    - `n = sizeof(arr)/sizeof(arr[0]) = 16/4 = 4`.

    Pass-by-pass trace starting from `{39, 22, 11, 34}`
    - Pass 1: (39,22) swap → `22,39,11,34`; (39,11) swap → `22,11,39,34`; (39,34) swap → `22,11,34,39`
    - Pass 2: (22,11) swap → `11,22,34,39`; (22,34) no swap
    - Pass 3: (11,22) no swap
    - Final array: `11 22 34 39`

    - The array is modified in place, because in C an array parameter decays to a pointer and the function works on the caller's memory directly.
    - Time complexity `O(n²)`.

28. **Find Output:** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 911-912 (ET: BUET)]*
```c
#include <stdio.h>
int main() {
    int i, sum=0, x;
    for(i=0, x=0; i<=10; i+=2) {
        x=i+3;
        if(i==2)
            continue;
        if(i>=8)
            break;
        sum+=(i+x);
        printf("i=%d x=%d sum=%d\n", i, x, sum);
    }
    printf("Out site loop:\n i=%d x=%d sum=%d", i, x, sum);
    return(0);
}
```

```cpp
#include<stdio.h>
int main() {
    int i=1,j=1,k=1;
    cout<<++i || ++j && ++k;
    cout<<i<<j<<k;
    return 0;
}
```

    Answer: The program does not compile as written.

    Compilation error
    - `cout` is a C++ stream object declared in `<iostream>`, but only `<stdio.h>` is included and there is no `using namespace std;`.
    - The compiler reports `'cout' was not declared in this scope`.

    Output if the headers are fixed
    - Correcting the includes and adding parentheses, the intended code is `cout << (++i || ++j && ++k);` followed by `cout << i << j << k;`.
    - Precedence: `&&` binds tighter than `||`, so the expression is `++i || (++j && ++k)`.
    - `++i` makes `i = 2`, which is true. Because `||` short-circuits, the right-hand side is never evaluated at all.
    - So `j` and `k` remain `1`.
    - First `cout` prints `1` (the boolean result), then the second prints `211`.
    - Full output: `1211`.

    - A second subtlety: without parentheses, `cout << ++i || ...` would actually parse as `(cout << ++i) || ...` because `<<` binds tighter than `||`. That is why the parentheses matter.

29. **Find the output of the following program. You must show each staps.** *[NRCC Assistant Programmer 2021 compact it 931 (ET: N/A)]*
```c
#include<stdio.h>
int main(){
    int i=0, j=5, x=0, count=0;
    while(j>i){
        if(i==7)
            break;
        x=x+i+count;
        count=count+2;
        i++;
    }
    printf("i=%d, count=%d", i, count);
    printf("j=%d, x=%d", i, x);
    return 0;
}
```

    Answer: Output is `i=5, count=10j=5, x=30`.

    Step-by-step trace

    | Iteration | i | count | x = x + i + count | i after ++ | count after |
    |---|---|---|---|---|---|
    | 1 | 0 | 0 | 0 + 0 + 0 = 0 | 1 | 2 |
    | 2 | 1 | 2 | 0 + 1 + 2 = 3 | 2 | 4 |
    | 3 | 2 | 4 | 3 + 2 + 4 = 9 | 3 | 6 |
    | 4 | 3 | 6 | 9 + 3 + 6 = 18 | 4 | 8 |
    | 5 | 4 | 8 | 18 + 4 + 8 = 30 | 5 | 10 |

    - The loop ends when `i` reaches 5, because `j > i` becomes `5 > 5`, which is false.
    - The `if (i == 7) break;` never fires, since the loop already stops at `i = 5`.
    - Final values: `i = 5`, `count = 10`, `x = 30`, and `j` is still 5.

    - Note a bug in the code: the second `printf` prints `i` where it says `j=%d`. That is why the output shows `j=5` — which coincidentally matches the real `j`, since `i` also ended at 5.
    - Also, neither `printf` has a newline, so the two lines run together as one.

30. **Find out the output of the following program.** *[SGFL Assistant General Engineer 2021 compact it 935 (ET: BUET)]*
```c
#include<stdlib.h>
#include<string.h>
int main(){
    int i=0, length;
    char string[] = "Hello\0 World!!";
    length = strlen(string);
    char*s = string;
    for(i=0; i<length; ++i)
        printf("%c", *++s);
    return 0;
}
```

    Answer: Output is `ello` followed by one invisible null character.

    Step-by-step
    - `"Hello\0 World!!"` contains an explicit `\0` after "Hello". The array still holds all 14 characters plus the final terminator, but `strlen` stops at the first `\0`.
    - So `length = 5`.
    - `s` starts pointing at `string[0]`.
    - `*++s` is pre-increment, so `s` moves first and then the character is read. That means the loop never prints `string[0]`.

    | i | s points to | Character printed |
    |---|---|---|
    | 0 | string[1] | e |
    | 1 | string[2] | l |
    | 2 | string[3] | l |
    | 3 | string[4] | o |
    | 4 | string[5] | `\0` (nothing visible) |

    - Visible output: `ello`.
    - Two traps in one question — the embedded `\0` shortening `strlen`, and `*++s` skipping the first character.
    - The program also omits `<stdio.h>` while calling `printf`, which a strict compiler would flag.

31. **After compilation and execution, what will be output in the following code:** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 972 (ET: BUET)]*

Answer: The question is `incomplete` — the code is not present. Common classes of behaviour such questions test are set out below.

    Case 1 — the program does not compile
    ```c
       int main() {
           int x = 10;
           x = "hello";        // ERROR: assigning char* to int
           return 0;
       }
    ```
    ```
       Output : COMPILATION ERROR — no output at all.
       (common causes: missing semicolon, undeclared variable, type
       mismatch, missing header, wrong argument count.)
    ```

    Case 2 — it compiles but the behaviour is undefined
    ```c
       int main() {
           int a[5];
           printf("%d", a[10]);      // out of bounds
           int *p;
           printf("%d", *p);         // uninitialised pointer
           return 0;
       }
    ```
    ```
       Output : UNDEFINED — garbage, a crash, or apparent success; the
       standard imposes no requirement.
    ```

    Case 3 — it compiles with a warning and prints something surprising
    ```c
       int main() {
           float f = 3.14;
           printf("%d", f);          // WRONG specifier for a float
           return 0;
       }
    ```
    ```
       Output : garbage — %d reads 4 bytes as an int, but a float argument
       is passed differently (promoted to double).
    ```

    Case 4 — it works, and the trick is in the logic
    ```c
       int main() {
           int i = 0;
           while (i++ < 3)
               printf("%d ", i);
           return 0;
       }
    ```
    ```
       Output : 1 2 3
       (i++ < 3 compares the CURRENT value then increments: i goes
       0->1->2->3, printing after each step; loop stops when 3<3 is false.)
    ```

    Case 5 — a runtime error
    ```c
       int main() {
           int a = 10, b = 0;
           printf("%d", a / b);      // division by zero
           return 0;
       }
    ```
    ```
       Output : the program compiles, then crashes.
       On Linux : "Floating point exception (core dumped)"
    ```

    The stages a C program passes through
    ```
       source.c
          |  PREPROCESSOR   - expands #include and #define
          v
       source.i
          |  COMPILER       - checks syntax and types, produces assembly
          v
       source.s
          |  ASSEMBLER      - produces machine code
          v
       source.o
          |  LINKER         - joins the object files and libraries
          v
       a.out                - the executable
    ```
    ```
       A syntax or type fault is caught by the COMPILER  -> no executable
       A missing function body is caught by the LINKER   -> no executable
       A bad pointer is caught at RUN TIME, or not at all
    ```

    - Habit: first ask does it compile, then is any behaviour undefined, and only then trace the logic — many such snippets are designed so the answer is "compilation error", not a value.

32. **Write down the output of following program:** *[NACTAR Assistant Instructor (ICT) 2020 compact it 991 (ET: N/A)]*

Answer: The question is `incomplete` — the program is not present. The programs that appear most often in this position are traced below.

    Program type 1 — nested loop pattern
    ```c
    #include <stdio.h>
    int main() {
        int i, j;
        for (i = 1; i <= 4; i++) {
            for (j = 1; j <= i; j++)
                printf("%d ", j);
            printf("\n");
        }
        return 0;
    }
    ```
    ```
       Output :
       1
       1 2
       1 2 3
       1 2 3 4
    ```

    Program type 2 — recursion
    ```c
    #include <stdio.h>
    int fact(int n) {
        if (n <= 1) return 1;
        return n * fact(n - 1);
    }
    int main() {
        printf("%d", fact(5));
        return 0;
    }
    ```
    ```
       Output : 120   (5*4*3*2*1 = 120, unwinding from fact(1) up)
    ```

    Program type 3 — array and pointer
    ```c
    #include <stdio.h>
    int main() {
        int a[] = {10, 20, 30, 40, 50};
        int *p = a;
        printf("%d %d %d %d", *p, *(p+1), *(p+4), p[2]);
        return 0;
    }
    ```
    ```
       Output : 10 20 50 30
    ```

    Program type 4 — string reversal
    ```c
    #include <stdio.h>
    #include <string.h>
    int main() {
        char s[] = "BANGLADESH";
        int i, n = strlen(s);
        for (i = n - 1; i >= 0; i--)
            printf("%c", s[i]);
        return 0;
    }
    ```
    ```
       Output : HSEDALGNAB
    ```

    Program type 5 — swap by pointer, versus swap by value
    ```c
    #include <stdio.h>
    void swapVal(int a, int b)   { int t = a; a = b; b = t; }
    void swapRef(int *a, int *b) { int t = *a; *a = *b; *b = t; }

    int main() {
        int x = 10, y = 20;
        swapVal(x, y);
        printf("%d %d | ", x, y);      // 10 20 - UNCHANGED
        swapRef(&x, &y);
        printf("%d %d", x, y);         // 20 10 - swapped
        return 0;
    }
    ```
    ```
       Output : 10 20 | 20 10
       (C passes by value: swapVal only changes its own copies; swapRef
       takes addresses, so it modifies the caller's variables.)
    ```

    Program type 6 — Fibonacci
    ```c
    #include <stdio.h>
    int main() {
        int a = 0, b = 1, c, i;
        printf("%d %d ", a, b);
        for (i = 3; i <= 8; i++) {
            c = a + b;
            printf("%d ", c);
            a = b; b = c;
        }
        return 0;
    }
    ```
    ```
       Output : 0 1 1 2 3 5 8 13
    ```

    - The method for any such question: `keep a running table of every variable`, update it line by line, and write down exactly what each `printf` emits, including whether it ends with a newline. Most marks are lost by forgetting integer truncation or by mis-tracing a prefix versus postfix increment.

33. **What will be the output in C and java code? (i) C program:** *[Combined 4 Banks Assistant Programmer 2020 compact it 1003 (ET: DU)]*

Answer: The question is `incomplete` — the actual C/Java code was not captured. The comparison it is testing is set out below.

    Case 1 — integer division
    ```c
       /* C */
       printf("%d", 5/2);          // 2
       printf("%f", 5/2.0);        // 2.500000
    ```
    ```java
       // Java
       System.out.println(5/2);    // 2
       System.out.println(5/2.0);  // 2.5
    ```
    - Both truncate; Java prints `2.5`, C prints `2.500000` (`%f` defaults to six decimals).

    Case 2 — array size
    ```c
       /* C */
       int a[5] = {1,2,3,4,5};
       printf("%lu", sizeof(a)/sizeof(a[0]));   // 5
    ```
    ```java
       // Java
       int[] a = {1,2,3,4,5};
       System.out.println(a.length);            // 5
    ```
    - C computes size via `sizeof`; Java stores `.length` and bounds-checks every access.

    Case 3 — out-of-bounds access
    ```c
       /* C */
       int a[5];
       printf("%d", a[10]);        // UNDEFINED - garbage or a crash
    ```
    ```java
       // Java
       int[] a = new int[5];
       System.out.println(a[10]);  // ArrayIndexOutOfBoundsException
    ```
    - This is the sharpest difference: C does not check, Java always does.

    Case 4 — string comparison
    ```c
       /* C */
       char s1[] = "test", s2[] = "test";
       printf("%d", s1 == s2);          // 0 - two different addresses
       printf("%d", strcmp(s1,s2));     // 0 - contents are equal
    ```
    ```java
       // Java
       String s1 = "test", s2 = "test";
       System.out.println(s1 == s2);        // true  - both from the string pool
       String s3 = new String("test");
       System.out.println(s1 == s3);        // false - a new heap object
       System.out.println(s1.equals(s3));   // true
    ```

    Case 5 — uninitialised variables
    ```c
       /* C */
       int x;
       printf("%d", x);            // GARBAGE - undefined
    ```
    ```java
       // Java
       int x;
       System.out.println(x);      // COMPILE ERROR: variable x might not
                                   // have been initialized
    ```
    - Java fields auto zero-initialise; locals must be assigned before use, enforced by the compiler.

    Case 6 — integer overflow
    ```c
       /* C */
       int x = 2147483647;
       printf("%d", x + 1);        // -2147483648 (implementation defined
                                   // for signed overflow - undefined by the standard)
    ```
    ```java
       // Java
       int x = 2147483647;
       System.out.println(x + 1);  // -2147483648 - DEFINED to wrap around
    ```

    Summary of the differences these questions test

    | Point | C | Java |
    |---|---|---|
    | Array bounds checked | `No` | `Yes` — throws an exception |
    | Pointers | Yes | No — references only |
    | Memory management | Manual `malloc` / `free` | Garbage collector |
    | Uninitialised local | Garbage value | Compile error |
    | String comparison | `strcmp` | `.equals()`, not `==` |
    | Integer overflow | Undefined for signed | Defined to wrap |
    | `sizeof` | Yes | No — use `.length` |
    | Output | `printf` with format specifiers | `System.out.println` |
    | Platform | Compiled to machine code | Compiled to bytecode, runs on the JVM |

    - Rule of thumb: `C trusts the programmer and checks nothing at run time; Java checks everything and throws instead of corrupting memory`.

34. **a) Using Pseudocode give an example of run time error.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1035-1036 (ET: BUET)]*

Answer: A run-time error is an error that the compiler cannot detect. The program compiles successfully but fails or crashes while it is running.

    Example 1 — division by zero
    ```
    BEGIN
        READ a
        READ b
        result = a / b        // crashes when b = 0
        PRINT result
    END
    ```
    - The syntax is perfectly valid, so compilation succeeds. But if the user enters `b = 0`, the program crashes with a divide-by-zero error at run time.

    Example 2 — array index out of bounds
    ```
    BEGIN
        DECLARE arr[5]
        FOR i = 0 TO 5 DO      // should be 0 TO 4
            arr[i] = i
        END FOR
    END
    ```
    - Writing to `arr[5]` touches memory outside the array and causes a segmentation fault or silent corruption.

    Example 3 — null pointer dereference
    ```
    BEGIN
        SET ptr = NULL
        PRINT value at ptr     // crashes here
    END
    ```

    Types of errors compared

    | Error type | When detected | Example |
    |---|---|---|
    | Syntax error | Compile time | Missing semicolon |
    | Semantic error | Compile time | Assigning a string to an int |
    | Run-time error | While running | Division by zero, array overflow |
    | Logical error | Never — the result is just wrong | Using `+` instead of `-` |

    - Run-time errors are handled with input validation, bounds checking, and exception handling (`try...catch` in languages that support it).

35. **Find the Output:** *[Sundharban Gas Assistant Programmer 2020 compact it 1047 (ET: N/A)]*

Answer: The question is `incomplete` — the code is not present. Common snippets in this position are traced below.

    Snippet 1 — prefix and postfix in one expression
    ```c
       int i = 10;
       printf("%d %d %d", i++, ++i, i);
    ```
    ```
       Output : UNDEFINED BEHAVIOUR.
       ('i' is modified more than once between sequence points, and printf's
       argument evaluation order is unspecified — the correct exam answer
       is "undefined", not a number.)
    ```

    Snippet 2 — the comma operator
    ```c
       int x = (1, 2, 3);
       printf("%d", x);            // 3 - the comma operator yields the LAST value

       int a = 5, b;
       b = (a++, a+10);
       printf("%d %d", a, b);      // 6 16
    ```

    Snippet 3 — pointer to a string literal
    ```c
       char *s = "hello";
       printf("%c ", *s);          // h
       printf("%c ", *(s+4));      // o
       printf("%s ", s+2);         // llo
       printf("%lu", strlen(s));   // 5
    ```
    ```
       Output : h o llo 5
    ```

    Snippet 4 — the dangling else
    ```c
       int a = 5, b = 10;
       if (a > 3)
           if (b > 20)
               printf("A");
       else
           printf("B");
    ```
    ```
       Output : B
       (else binds to the NEAREST unmatched if — the inner one, not the
       outer one the indentation suggests. a>3 is true, b>20 is false, so
       the inner else runs. Indentation means nothing to the compiler.)
    ```

    Snippet 5 — the size of things
    ```c
       printf("%lu ", sizeof(int));        // 4
       printf("%lu ", sizeof(char));       // 1 , always
       printf("%lu ", sizeof(double));     // 8
       printf("%lu ", sizeof("abc"));      // 4 - three characters plus '\0'
       printf("%lu", sizeof('a'));         // 4 in C - a character constant
                                           //   has type int
    ```
    ```
       Output : 4 1 8 4 4
    ```

    Snippet 6 — a do-while loop
    ```c
       int i = 10;
       do {
           printf("%d ", i);
           i++;
       } while (i < 5);
    ```
    ```
       Output : 10
       (do-while always runs its body once before testing the condition.)
    ```

    Snippet 7 — bitwise operators
    ```c
       int a = 12, b = 10;              // 1100 and 1010 in binary
       printf("%d ", a & b);            // 8   -> 1000
       printf("%d ", a | b);            // 14  -> 1110
       printf("%d ", a ^ b);            // 6   -> 0110
       printf("%d ", a << 1);           // 24  - shift left = multiply by 2
       printf("%d", a >> 1);            // 6   - shift right = divide by 2
    ```
    ```
       Output : 8 14 6 24 6
    ```

    - Method: keep a variable table updated after each statement; check for undefined behaviour, integer truncation, and format-specifier mismatches.

36. **Find the error of given code** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1055 (ET: AUST)]*
```c
Unsigned inti
For(i=100; i<=0; --i)
    Printf("%d",i);
```

    Answer: The code has both syntax errors and a logic error.

    Syntax errors
    - `Unsigned` should be lowercase `unsigned` — C keywords are case sensitive.
    - `inti` is missing a space; it should be `int i`.
    - The declaration has no terminating semicolon.
    - `For` should be lowercase `for`.
    - `Printf` should be lowercase `printf`.

    Logic error
    - The condition is `i <= 0` while `i` starts at 100, so the condition is false immediately and the loop body never runs. It should be `i >= 0` or `i > 0`.

    A second, subtler trap
    - If the condition were corrected to `i >= 0` with an `unsigned int`, the loop would become infinite. An unsigned value can never be negative, so after `i = 0` the decrement wraps around to a huge positive number and `i >= 0` stays true forever.
    - Either use a signed `int` with `i >= 0`, or keep `unsigned` and write `i > 0`.

    Corrected version
    ```c
    #include <stdio.h>
    int main(void) {
        unsigned int i;
        for (i = 100; i > 0; --i)
            printf("%d ", i);
        return 0;
    }
    ```
    - This prints 100 down to 1.

37. **What is the output of following code?** *[Bangladesh Competition Commission Programmer 2019 compact it 1062 (ET: DU)]*
```c
#include<stdio.h>
void main () {
    char *f [] = {"Ronaldo", "Messi", "Zidan", "Maradona"}, str[20];
    printf("%s\n", f[1]+2);
    printf("%s", f[2]+1);
}
```


   Answer: Output is
   ```
      ssi
      idan
   ```

   The program
   ```c
      char *f[] = {"Ronaldo", "Messi", "Zidan", "Maradona"}, str[20];
      printf("%s\n", f[1] + 2);
      printf("%s",   f[2] + 1);
   ```

   What `f` actually is
   ```
      f is an ARRAY OF FOUR POINTERS. Each one holds the address
      of the first character of a string literal.

         f[0] ----> "Ronaldo"
         f[1] ----> "Messi"
         f[2] ----> "Zidan"
         f[3] ----> "Maradona"
   ```

   **First `printf` — `f[1] + 2`**
   ```
      f[1] points here :   M  e  s  s  i  '\0'
                           ^
                           +0 +1 +2
                                  ^
      f[1] + 2 points here -------+

      printf("%s") prints from that address to the terminator
         ->  "ssi"
   ```

   **Second `printf` — `f[2] + 1`**
   ```
      f[2] points here :   Z  i  d  a  n  '\0'
                           ^
                           +0 +1
                              ^
      f[2] + 1 points here ---+

         ->  "idan"
   ```

   | Expression | Points at | Prints |
   |---|---|---|
   | `f[1]` | `M` of "Messi" | `Messi` |
   | `f[1] + 1` | `e` | `essi` |
   | **`f[1] + 2`** | `s` | **`ssi`** |
   | `f[2]` | `Z` of "Zidan" | `Zidan` |
   | **`f[2] + 1`** | `i` | **`idan`** |

   **The idea being tested — pointer arithmetic**
   ```
      Adding an integer to a char pointer moves it that many
      CHARACTERS forward. `%s` then prints from wherever the
      pointer now points, up to the first '\0'.

      Nothing is copied or modified - the pointer simply starts
      reading from a later position in the same literal.
   ```

   Points to note
   - `str[20]` is declared but **never used** — a deliberate distraction in the question.
   - `void main()` is non-standard; the correct form is `int main(void)`.
   - The string literals are **read-only**. `f[1][0] = 'X';` would compile but crash at run time.

38. **Find the output of a program:** *[DESCO Assistant Engineer (CSE) 2019 compact it 1117 (ET: BUET)]*
```c
#include<stdio.h>
int main() {
    char s[200], s1[200];
    gets(s);
    gets(s1);
    fun(s, s1);
    return 0;
}
int fun(char *s, char *sup) {
    if(s=="\0")
        return;
    else if(s==sup)
        fun(s+1, sup+1);
    else {
        printf("%s\n", s);
        fun(s+1, sup);
    }
}
```

```c
#include<stdio.h>
#define N 7
void main() {
    char str[] = "abpqx";
    for(int i=0; i<N-2; i++)
        if(i%2) printf("%d ", str[i]++);
        else printf("%d ", str[i]--);
}
```

    Answer: Output is `97 98 112 113 120 `.

    Explanation
    - `N - 2 = 5`, so the loop runs for `i = 0` to `4` — exactly the five characters of `"abpqx"`.
    - `%d` prints the ASCII code of the character, not the character itself.
    - Both `str[i]++` and `str[i]--` are post-operators, so the ORIGINAL value is printed and the change happens afterwards. That means the increment or decrement has no effect on what is displayed.

    | i | i % 2 | Operation | Character | ASCII printed | Value after |
    |---|---|---|---|---|---|
    | 0 | 0 (false) | `str[0]--` | 'a' | 97 | 96 |
    | 1 | 1 (true) | `str[1]++` | 'b' | 98 | 99 |
    | 2 | 0 | `str[2]--` | 'p' | 112 | 111 |
    | 3 | 1 | `str[3]++` | 'q' | 113 | 114 |
    | 4 | 0 | `str[4]--` | 'x' | 120 | 119 |

    - Key ASCII values: `'a' = 97`, `'b' = 98`, `'p' = 112`, `'q' = 113`, `'x' = 120`.
    - Had pre-operators been used (`++str[i]`), the modified values 98, 99, 111, 114, 119 would have been printed instead.

39. **Find the output of the code:** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1120 (ET: BUET)]*
```c
#include <stdio.h>
#define x 9+2/4*3-2*4+(5-4)*3
void main() {
    int i,y;
    y=6+3*3/5;
    i=x*x+y;
    printf("%d",i);
}
```

    Answer: Output is `30`.

    Step 1 - value of y
    - `y = 6 + 3*3/5` → `3*3 = 9`, then `9/5 = 1` (integer division), so `y = 6 + 1 = 7`.

    Step 2 - macro substitution
    - `#define` performs plain text replacement with no parentheses added, so `x*x` becomes:
    - `9+2/4*3-2*4+(5-4)*3 * 9+2/4*3-2*4+(5-4)*3`
    - Only the trailing `(5-4)*3` of the first copy and the leading `9` of the second copy actually multiply together.

    Step 3 - evaluate
    - `2/4 = 0`, so `2/4*3 = 0` in both copies.
    - `(5-4)*3*9 = 1 × 3 × 9 = 27`
    - Expression: `9 + 0 − 8 + 27 + 0 − 8 + 3 = 23`
    - So `x*x = 23`.

    Step 4 - final
    - `i = 23 + 7 = 30`.

    - The lesson: a macro must be written as `#define x (9+2/4*3-2*4+(5-4)*3)`. With the parentheses, `x*x` would correctly be `(-2)*(-2) = 4` and `i` would be `11` instead.

40. **What is the output of the following program?** *[NPCBL Junior Technical Engineer 2019 compact it 1148 (ET: BUET)]*
```c
#define x 9+2/4*3-2*4+(5-4)*3
int main() {
    int i;
    int y;
    y=6+3*3/5;
    i=x*x+y;
    printf("%d",i);
    return 0;
}
```


   Answer: Output is **`30`**.

   The program
   ```c
      #define x 9+2/4*3-2*4+(5-4)*3

      int main() {
          int i, y;
          y = 6 + 3*3/5;
          i = x*x + y;
          printf("%d", i);
      }
   ```

   **Step 1 — compute `y`**
   ```
      y = 6 + 3*3/5

        = 6 + (9/5)        * and / before +, left to right
        = 6 + 1            INTEGER division : 9/5 = 1, not 1.8
        = 7
   ```

   **Step 2 — the trap: `#define` is TEXTUAL substitution**
   ```
      `x` is a macro, NOT a variable. The preprocessor replaces
      every `x` with its text, WITHOUT any brackets.

      So  i = x*x + y;   becomes literally :

      i = 9+2/4*3-2*4+(5-4)*3 * 9+2/4*3-2*4+(5-4)*3 + y;
                              ^
                      this * binds only the two terms
                      ON EITHER SIDE of it, not the
                      whole expressions
   ```

   **Step 3 — evaluate the expanded text**
   ```
      9 + 2/4*3 - 2*4 + (5-4)*3 * 9 + 2/4*3 - 2*4 + (5-4)*3

      2/4   = 0      (integer division)
      0*3   = 0
      2*4   = 8
      (5-4) = 1

      = 9 + 0 - 8 + 1*3*9 + 0 - 8 + 1*3
      = 9 + 0 - 8 + 27    + 0 - 8 + 3
      = 23
   ```

   **Step 4 — the final value**
   ```
      i = 23 + y = 23 + 7 = 30
   ```
   ```
      Output :  30
   ```

   **What the question is really teaching**
   ```
      A macro without brackets is a landmine.

         #define x 9+2            ->  x*x  becomes  9+2*9+2  = 29
         #define x (9+2)          ->  x*x  becomes (9+2)*(9+2) = 121

      ALWAYS wrap a macro's body in parentheses :

         #define SQUARE(a) ((a)*(a))      correct
         #define SQUARE(a) a*a            broken for SQUARE(1+2)
   ```

   Points to note
   - Two separate rules combine here: **integer division truncates** (`9/5 = 1`, `2/4 = 0`), and **`#define` substitutes text, not a value**.
   - Macros are expanded by the **preprocessor**, before the compiler ever sees the code — which is why no type checking or bracketing happens automatically.

41. **Find the output of the following code:** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160 (ET: BUET)]*
```c
int a=3; int b=10;
if(a>b)
    printf("A");
else
    printf("B");
```

```c
int i=0; int n=3;
while(i!=n) {
    if(i==3)
        continue;
    printf("%d", i);
    i++;
}
```

    Answer: Output is `012`.

    Trace

    | i | i != n ? | i == 3 ? | Printed | i after |
    |---|---|---|---|---|
    | 0 | 0 != 3, true | No | 0 | 1 |
    | 1 | 1 != 3, true | No | 1 | 2 |
    | 2 | 2 != 3, true | No | 2 | 3 |
    | 3 | 3 != 3, false | — | — | loop ends |

    - The `if (i == 3) continue;` line is dead code — the loop condition already stops the loop the moment `i` reaches 3, so `continue` is never reached.
    - Had the condition been `i != 5`, the `continue` at `i == 3` would have skipped the `i++` as well and caused an infinite loop. That is the classic danger of `continue` inside a `while` loop.

42. **Find the output of the following code:** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160-1161 (ET: BUET)]*
```c
int i=0; int n=3;
while(i!=n) {
    if(i==3)
        continue;
    printf("%d", i);
    i++;
}
```


   Answer: Output is **`012`**.

   The program
   ```c
      int i = 0; int n = 3;
      while (i != n) {
          if (i == 3)
              continue;
          printf("%d", i);
          i++;
      }
   ```

   Trace

   | Pass | i | `i != n` (`i != 3`) | `i == 3`? | Printed | i after |
   |---|---|---|---|---|---|
   | 1 | 0 | true | No | `0` | 1 |
   | 2 | 1 | true | No | `1` | 2 |
   | 3 | 2 | true | No | `2` | 3 |
   | 4 | 3 | **false** → loop ends | — | — | — |

   ```
      Output :  012      (no newline, so they run together)
   ```

   **The `continue` is dead code**
   ```
      The loop condition is  i != 3 .

      So the moment i becomes 3, the loop EXITS at the top -
      the body never runs again, and `if (i == 3) continue;`
      is never reached.

      It is a line that can never execute.
   ```

   **But it would be a disaster if it could**
   ```
      Suppose the condition were  i != 5  instead.

      Then at i = 3 the body WOULD run, `continue` would fire,
      and it would jump straight back to the CONDITION -
      skipping the i++ at the bottom.

      i would stay 3 forever.   INFINITE LOOP.
   ```

   **The for-versus-while trap**
   ```
      FOR loop   :  continue still runs the increment part
                    for (i=0; i<9; i++) { if (i==5) continue; ... }
                    -> safe, i still advances

      WHILE loop :  continue jumps to the CONDITION, skipping
                    anything below it in the body
                    -> if the increment is at the bottom,
                       the loop hangs
   ```
   This is the single most important thing this question teaches.

   Points to note
   - `printf("%d", i)` has no `\n`, so the digits appear as `012` on one line.
   - In a `while` loop, put the increment **before** any `continue`, or use a `for` loop, which handles it automatically.

43. **What is the output of following program?** *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 compact it 1166 (ET: N/A)]*

Answer: The question is `incomplete` — the program is not present. The snippets that appear most often in this position are traced below.

    Snippet 1 — recursion with a printed trace
    ```c
    #include <stdio.h>
    void fun(int n) {
        if (n > 0) {
            printf("%d ", n);
            fun(n - 1);
            printf("%d ", n);       // printed on the way BACK UP
        }
    }
    int main() { fun(3); return 0; }
    ```
    ```
       Output : 3 2 1 1 2 3
       (down: 3,2,1 before the recursive call; up: 1,2,3 after it returns.)
    ```

    Snippet 2 — a function that cannot swap
    ```c
    #include <stdio.h>
    void swap(int a, int b) { int t = a; a = b; b = t; }
    int main() {
        int x = 5, y = 10;
        swap(x, y);
        printf("%d %d", x, y);
        return 0;
    }
    ```
    ```
       Output : 5 10
       (C passes by value: swap works on copies. Passing &x, &y with int*
       params would fix it.)
    ```

    Snippet 3 — array decay in a function
    ```c
    #include <stdio.h>
    void f(int a[]) { printf("%lu ", sizeof(a)); }
    int main() {
        int a[10];
        printf("%lu ", sizeof(a));      // 40
        f(a);                            // 8 - a POINTER, not an array
        return 0;
    }
    ```
    ```
       Output : 40 8
       (an array decays to a pointer when passed to a function, so sizeof
       inside f gives the pointer size, not the array size.)
    ```

    Snippet 4 — static versus automatic storage
    ```c
    #include <stdio.h>
    int counter() {
        static int c = 0;
        return ++c;
    }
    int main() {
        printf("%d %d %d", counter(), counter(), counter());
        return 0;
    }
    ```
    ```
       counter() returns 1, 2, 3 in call order, but printf's argument
       evaluation order is unspecified in C - most compilers go right to
       left, printing "3 2 1" (compiler dependent).
    ```

    Snippet 5 — the goto and label pattern
    ```c
    #include <stdio.h>
    int main() {
        int i = 0;
        loop:
            printf("%d ", i);
            i++;
            if (i < 5) goto loop;
        return 0;
    }
    ```
    ```
       Output : 0 1 2 3 4
    ```

    Snippet 6 — the ternary operator chained
    ```c
    #include <stdio.h>
    int main() {
        int marks = 75;
        char grade = marks >= 80 ? 'A' :
                     marks >= 70 ? 'B' :
                     marks >= 60 ? 'C' : 'F';
        printf("%c", grade);
        return 0;
    }
    ```
    ```
       Output : B
       (ternary is right-associative: 75>=80 false, 75>=70 true -> 'B'.)
    ```

    - Method: trace line by line with a variable table; watch for undefined behaviour, integer truncation, and format-specifier mismatches.

44. **Find the output of following program.** *[Palli Sanchay Bank Assistant Programmer 2018 compact it 1169 (ET: N/A)]*
   i)
```c
int main() {
    int n = 10;
    for(;;)
        printf("%d", n);
    return 0;
}
```
   ii)
```c
int main() {
    int i = 2, j = 2;
    while (i?--i:j++)
        printf("%d", i);
    return 0;
}
```

```c
int F(n) {
    if n == 0
    return 0;
    if n == 1
    return 1;
    return F(n-2)+F(n-1);
}
int main() {
    result F(5);
}
```
*[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 522 (ET: MIST)]*

   Answer: This is the Fibonacci function, and `F(5) = 5`. As written the code does not compile — the `if` conditions are missing parentheses, the parameter has no type, and the call `result F(5);` is not a valid statement.

   Corrected code
   ```c
   #include <stdio.h>

   int F(int n) {
       if (n == 0) return 0;
       if (n == 1) return 1;
       return F(n - 2) + F(n - 1);
   }

   int main(void) {
       printf("%d\n", F(5));
       return 0;
   }
   ```

   Recursion trace
   - `F(5) = F(3) + F(4)`
   - `F(4) = F(2) + F(3)`
   - `F(3) = F(1) + F(2) = 1 + 1 = 2`
   - `F(2) = F(0) + F(1) = 0 + 1 = 1`
   - So `F(4) = 1 + 2 = 3` and `F(5) = 2 + 3 = 5`.

   - Sequence: `F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5`.
   - Time complexity `O(2ⁿ)` because `F(3)` and lower are recomputed many times. Memoization brings this down to `O(n)`.

45. **Find the output following program:** *[Palli Sanchay Bank Assistant Database Administrator 2018 compact it 1170 (ET: N/A)]*
```c
int main() {
    int a=5, b=2, c=1;
    if (a&&b>c)
        printf("Bangladesh");
    else
        break;
}
```


   Answer: **The program does not compile. There is no output.**

   The program
   ```c
      int main() {
          int a = 5, b = 2, c = 1;
          if (a && b > c)
              printf("Bangladesh");
          else
              break;            /* <- the error */
      }
   ```

   **The error**
   ```
      `break` is only legal inside :
         - a for loop
         - a while loop
         - a do-while loop
         - a switch statement

      Here it sits in the `else` branch of a plain `if`, with
      no enclosing loop or switch.

      GCC reports :
         error: break statement not within loop or switch
   ```

   **What the condition would have evaluated to**
   ```
      if (a && b > c)

      Relational operators bind TIGHTER than && , so this parses as

         a && (b > c)

           b > c   ->  2 > 1  ->  TRUE (1)
           a       ->  5      ->  non-zero, so TRUE

         TRUE && TRUE  ->  TRUE

      So the `if` branch would have been taken and the program
      would have printed  Bangladesh  - if only it compiled.
   ```

   | Sub-expression | Value |
   |---|---|
   | `b > c` → `2 > 1` | **1** (true) |
   | `a` → `5` | non-zero → **true** |
   | `a && (b > c)` | **true** |

   Fixing it
   ```c
      int main(void) {
          int a = 5, b = 2, c = 1;
          if (a && b > c)
              printf("Bangladesh");
          else
              printf("Not printed");     /* or simply remove the else */
          return 0;
      }
      /* now it compiles and prints : Bangladesh */
   ```

   Points to note
   - The question is testing two separate things: **where `break` is allowed**, and **operator precedence** (`>` binds tighter than `&&`).
   - In C **any non-zero value is true**. `a` being 5 makes `a` true, even though it is not 1.
   - When a question's answer is "it does not compile", **name the exact error and say what the code would have done otherwise** — that shows you understood both the bug and the logic.

46. **Find the output of following program.** *[Palli Sanchay Bank Programmer 2018 compact it 1171 (ET: N/A)]*
   i)
```c
int main() {
    char str[120]= "Digital Bangladesh";
    int n;
    n = strlen(str);
    str[4] = '\0';
    printf("%s", str);
    return 0;
}
```
   ii)
```c
int main() {
    int i;
    for (i=0; i<5; i++) {
        if(i==3)
            continue;
        printf("%d\n", i);
    }
    return 0;
}
```

```c
int F(n) {
    if n == 0
    return 0;
    if n == 1
    return 1;
    return F(n-2)+F(n-1);
}
int main() {
    result F(5);
}
```
*[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 522 (ET: MIST)]*

   Answer: This is the Fibonacci function, and `F(5) = 5`. As written the code does not compile — the `if` conditions are missing parentheses, the parameter has no type, and the call `result F(5);` is not a valid statement.

   Corrected code
   ```c
   #include <stdio.h>

   int F(int n) {
       if (n == 0) return 0;
       if (n == 1) return 1;
       return F(n - 2) + F(n - 1);
   }

   int main(void) {
       printf("%d\n", F(5));
       return 0;
   }
   ```

   Recursion trace
   - `F(5) = F(3) + F(4)`
   - `F(4) = F(2) + F(3)`
   - `F(3) = F(1) + F(2) = 1 + 1 = 2`
   - `F(2) = F(0) + F(1) = 0 + 1 = 1`
   - So `F(4) = 1 + 2 = 3` and `F(5) = 2 + 3 = 5`.

   - Sequence: `F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5`.
   - Time complexity `O(2ⁿ)` because `F(3)` and lower are recomputed many times. Memoization brings this down to `O(n)`.

47. **What will be the output of following program?** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1190 (ET: N/A)]*
```c
#include <stdio.h>
int main() {
    int i=-1, j=-1, k=0, l=2, m;
    m= i++ && j++ && k++ || l++;
    printf("%d %d %d %d %d", i, j, k, l, m);
    return 0;
}
```

    Answer: Output is `0 0 1 3 1`.

    Evaluation of `m = (i++ && j++ && k++) || l++`
    - `i++` yields the old value `−1`. In C anything non-zero is true, so this is true, and `i` becomes `0`.
    - `j++` yields `−1`, true, and `j` becomes `0`.
    - `k++` yields `0`, which is false, and `k` becomes `1`. The `&&` chain is therefore false.
    - `false || l++` still evaluates the right side. `l++` yields `2`, true, and `l` becomes `3`.
    - `m = 1`.

    | Variable | Final value |
    |---|---|
    | i | 0 |
    | j | 0 |
    | k | 1 |
    | l | 3 |
    | m | 1 |

    - The two traps here: `−1` is true in C (only `0` is false), and post-increment yields the old value while still performing the increment.

48. **Write output:** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1212 (ET: N/A)]*
```c
#include<stdio.h>
#include<string.h>
int main() {
    char str1[20]="Bangladesh";
    char str2;
    str1[4]='\0';
    str2=strlen(str1);
    printf("%s",str1);
    return 0;
}
```

```c
#include <stdio.h>
int sum(int i) {
    static int total=0;
    total+=i;
    return total;
}
int main() {
    int i;
    for(i=1; i<10; i++) {
        printf("%d ", sum(i));
    }
}
```

    Answer: Output is `1 3 6 10 15 21 28 36 45 `.

    Why the values accumulate
    - `total` is declared `static`, so it is initialised to 0 only once and keeps its value between calls. It is not recreated on each call the way an ordinary local variable would be.
    - Each call therefore adds the new `i` to the running total from all previous calls.

    | Call | i | total before | total after | Printed |
    |---|---|---|---|---|
    | 1 | 1 | 0 | 1 | 1 |
    | 2 | 2 | 1 | 3 | 3 |
    | 3 | 3 | 3 | 6 | 6 |
    | 4 | 4 | 6 | 10 | 10 |
    | 5 | 5 | 10 | 15 | 15 |
    | 6 | 6 | 15 | 21 | 21 |
    | 7 | 7 | 21 | 28 | 28 |
    | 8 | 8 | 28 | 36 | 36 |
    | 9 | 9 | 36 | 45 | 45 |

    - These are the triangular numbers — the running sum `1+2+...+n`, which equals `n(n+1)/2`.
    - Had `total` been a plain `int total = 0;`, it would have been reset on every call and the output would simply have been `1 2 3 4 5 6 7 8 9`.

49. **Write output:** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1212 (ET: N/A)]*
```c
#include<stdio.h>
int main() {
    int i;
    for(i=0;i<5;++i) {
        if(i==3)
            continue;
        printf("%d ",i);
    }
    return 0;
}
```

```c
#include <stdio.h>
int sum(int i) {
    static int total=0;
    total+=i;
    return total;
}
int main() {
    int i;
    for(i=1; i<10; i++) {
        printf("%d ", sum(i));
    }
}
```

    Answer: Output is `1 3 6 10 15 21 28 36 45 `.

    Why the values accumulate
    - `total` is declared `static`, so it is initialised to 0 only once and keeps its value between calls. It is not recreated on each call the way an ordinary local variable would be.
    - Each call therefore adds the new `i` to the running total from all previous calls.

    | Call | i | total before | total after | Printed |
    |---|---|---|---|---|
    | 1 | 1 | 0 | 1 | 1 |
    | 2 | 2 | 1 | 3 | 3 |
    | 3 | 3 | 3 | 6 | 6 |
    | 4 | 4 | 6 | 10 | 10 |
    | 5 | 5 | 10 | 15 | 15 |
    | 6 | 6 | 15 | 21 | 21 |
    | 7 | 7 | 21 | 28 | 28 |
    | 8 | 8 | 28 | 36 | 36 |
    | 9 | 9 | 36 | 45 | 45 |

    - These are the triangular numbers — the running sum `1+2+...+n`, which equals `n(n+1)/2`.
    - Had `total` been a plain `int total = 0;`, it would have been reset on every call and the output would simply have been `1 2 3 4 5 6 7 8 9`.

50. **Find output:** *[NWPGCL Assistant Engineer (CSE) 2018 compact it 1213 (ET: N/A)]*
```cpp
#include<stdio.h>
int main() {
    int i=1,j=1,k=1;
    cout<<++i || ++j && ++k;
    cout<<i<<j<<k;
    return 0;
}
```

    Answer: The program does not compile as written.

    Compilation error
    - `cout` is a C++ stream object declared in `<iostream>`, but only `<stdio.h>` is included and there is no `using namespace std;`.
    - The compiler reports `'cout' was not declared in this scope`.

    Output if the headers are fixed
    - Correcting the includes and adding parentheses, the intended code is `cout << (++i || ++j && ++k);` followed by `cout << i << j << k;`.
    - Precedence: `&&` binds tighter than `||`, so the expression is `++i || (++j && ++k)`.
    - `++i` makes `i = 2`, which is true. Because `||` short-circuits, the right-hand side is never evaluated at all.
    - So `j` and `k` remain `1`.
    - First `cout` prints `1` (the boolean result), then the second prints `211`.
    - Full output: `1211`.

    - A second subtlety: without parentheses, `cout << ++i || ...` would actually parse as `(cout << ++i) || ...` because `<<` binds tighter than `||`. That is why the parentheses matter.

51. **Find the mistake in the following program and write it correct form.** *[Investment Corporation Bangladesh Assistant Programmer 2017 compact it 1216 (ET: N/A)]*
```c
unsigned int i;
for(i=100; i<=0; --i)
printf("%d",i);
return 0;
```

    Answer:

    Mistakes found
    - Logic error — the condition `i <= 0` is false at the very start, since `i` begins at 100. The loop body never executes, so nothing is printed. It should be `i > 0`.
    - The unsigned trap — if the condition were written as `i >= 0`, the loop would run forever. An `unsigned int` can never be negative, so after `i` reaches 0 the `--i` wraps around to 4,294,967,295 and the condition stays true.
    - Format specifier mismatch — `%d` prints a signed int. For an `unsigned int` the correct specifier is `%u`.
    - The code has no `#include <stdio.h>` and no `main()` function, so `printf` is undeclared and `return 0;` sits outside any function.

    Corrected form
    ```c
    #include <stdio.h>

    int main(void) {
        unsigned int i;
        for (i = 100; i > 0; --i)
            printf("%u ", i);
        return 0;
    }
    ```

    - This prints `100 99 98 ... 2 1` and stops cleanly at zero.
    - If counting down to 0 inclusive is required, use a signed `int` with the condition `i >= 0`.

52. **Find the output of a program.** *[BTCL Assistant Manager (Technical) 2017 compact it 1255 (ET: N/A)]*
```c
#include<stdio.h>
#define N 7
void main() {
    char str[] = "abpqx";
    for(int i=0; i<N-2; i++)
        if(i%2) printf("%d ", str[i]++);
        else printf("%d ", str[i]--);
}
```

    Answer: Output is `97 98 112 113 120 `.

    Explanation
    - `N - 2 = 5`, so the loop runs for `i = 0` to `4` — exactly the five characters of `"abpqx"`.
    - `%d` prints the ASCII code of the character, not the character itself.
    - Both `str[i]++` and `str[i]--` are post-operators, so the ORIGINAL value is printed and the change happens afterwards. That means the increment or decrement has no effect on what is displayed.

    | i | i % 2 | Operation | Character | ASCII printed | Value after |
    |---|---|---|---|---|---|
    | 0 | 0 (false) | `str[0]--` | 'a' | 97 | 96 |
    | 1 | 1 (true) | `str[1]++` | 'b' | 98 | 99 |
    | 2 | 0 | `str[2]--` | 'p' | 112 | 111 |
    | 3 | 1 | `str[3]++` | 'q' | 113 | 114 |
    | 4 | 0 | `str[4]--` | 'x' | 120 | 119 |

    - Key ASCII values: `'a' = 97`, `'b' = 98`, `'p' = 112`, `'q' = 113`, `'x' = 120`.
    - Had pre-operators been used (`++str[i]`), the modified values 98, 99, 111, 114, 119 would have been printed instead.

53. **Write output:** *[BCC Assistant Programmer 2017 compact it 1257 (ET: N/A)]*
```c
#include <stdio.h>
int main() {
    int i=-20, j=-1, k=2,m;
    m=++i && ++j && ++k;
    printf("%d, %d, %d, %d\n", i,j,k,m);
    return 0;
}
```

```c
#include <stdio.h>
int sum(int i) {
    static int total=0;
    total+=i;
    return total;
}
int main() {
    int i;
    for(i=1; i<10; i++) {
        printf("%d ", sum(i));
    }
}
```

    Answer: Output is `1 3 6 10 15 21 28 36 45 `.

    Why the values accumulate
    - `total` is declared `static`, so it is initialised to 0 only once and keeps its value between calls. It is not recreated on each call the way an ordinary local variable would be.
    - Each call therefore adds the new `i` to the running total from all previous calls.

    | Call | i | total before | total after | Printed |
    |---|---|---|---|---|
    | 1 | 1 | 0 | 1 | 1 |
    | 2 | 2 | 1 | 3 | 3 |
    | 3 | 3 | 3 | 6 | 6 |
    | 4 | 4 | 6 | 10 | 10 |
    | 5 | 5 | 10 | 15 | 15 |
    | 6 | 6 | 15 | 21 | 21 |
    | 7 | 7 | 21 | 28 | 28 |
    | 8 | 8 | 28 | 36 | 36 |
    | 9 | 9 | 36 | 45 | 45 |

    - These are the triangular numbers — the running sum `1+2+...+n`, which equals `n(n+1)/2`.
    - Had `total` been a plain `int total = 0;`, it would have been reset on every call and the output would simply have been `1 2 3 4 5 6 7 8 9`.

54. **Write output:** *[BCC Assistant Programmer 2017 compact it 1257-1258 (ET: N/A)]*
```c
#include <stdio.h>
int main() {
    int a=0, b=1, c=2;
    *((a)?&b:&a)=a?b:c;
    printf("%d, %d, %d\n",a,b,c);
    return 0;
}
```

```c
#include <stdio.h>
int sum(int i) {
    static int total=0;
    total+=i;
    return total;
}
int main() {
    int i;
    for(i=1; i<10; i++) {
        printf("%d ", sum(i));
    }
}
```

    Answer: Output is `1 3 6 10 15 21 28 36 45 `.

    Why the values accumulate
    - `total` is declared `static`, so it is initialised to 0 only once and keeps its value between calls. It is not recreated on each call the way an ordinary local variable would be.
    - Each call therefore adds the new `i` to the running total from all previous calls.

    | Call | i | total before | total after | Printed |
    |---|---|---|---|---|
    | 1 | 1 | 0 | 1 | 1 |
    | 2 | 2 | 1 | 3 | 3 |
    | 3 | 3 | 3 | 6 | 6 |
    | 4 | 4 | 6 | 10 | 10 |
    | 5 | 5 | 10 | 15 | 15 |
    | 6 | 6 | 15 | 21 | 21 |
    | 7 | 7 | 21 | 28 | 28 |
    | 8 | 8 | 28 | 36 | 36 |
    | 9 | 9 | 36 | 45 | 45 |

    - These are the triangular numbers — the running sum `1+2+...+n`, which equals `n(n+1)/2`.
    - Had `total` been a plain `int total = 0;`, it would have been reset on every call and the output would simply have been `1 2 3 4 5 6 7 8 9`.

55. **Write output:** *[BCC Assistant Programmer 2017 compact it 1258 (ET: N/A)]*
```c
#include <stdio.h>
int main() {
    float n=2;
    switch(n) {
        case 2:
            printf("Hi");
            break;
        default:
            printf("Hello");
    }
    return 0;
}
```

```c
#include <stdio.h>
int sum(int i) {
    static int total=0;
    total+=i;
    return total;
}
int main() {
    int i;
    for(i=1; i<10; i++) {
        printf("%d ", sum(i));
    }
}
```

    Answer: Output is `1 3 6 10 15 21 28 36 45 `.

    Why the values accumulate
    - `total` is declared `static`, so it is initialised to 0 only once and keeps its value between calls. It is not recreated on each call the way an ordinary local variable would be.
    - Each call therefore adds the new `i` to the running total from all previous calls.

    | Call | i | total before | total after | Printed |
    |---|---|---|---|---|
    | 1 | 1 | 0 | 1 | 1 |
    | 2 | 2 | 1 | 3 | 3 |
    | 3 | 3 | 3 | 6 | 6 |
    | 4 | 4 | 6 | 10 | 10 |
    | 5 | 5 | 10 | 15 | 15 |
    | 6 | 6 | 15 | 21 | 21 |
    | 7 | 7 | 21 | 28 | 28 |
    | 8 | 8 | 28 | 36 | 36 |
    | 9 | 9 | 36 | 45 | 45 |

    - These are the triangular numbers — the running sum `1+2+...+n`, which equals `n(n+1)/2`.
    - Had `total` been a plain `int total = 0;`, it would have been reset on every call and the output would simply have been `1 2 3 4 5 6 7 8 9`.

56. **Write output:** *[DESCO Assistant Engineer (CSE) 2016 compact it 1268 (ET: N/A)]*
```c
#include<stdio.h>
#define max(a,b) (a>b?a:b)
int main() {
    int i=1,j=2,k=0;
    k=max(i++,++j);
    printf("%d",k);
    return 0;
}
```

```c
#include <stdio.h>
int sum(int i) {
    static int total=0;
    total+=i;
    return total;
}
int main() {
    int i;
    for(i=1; i<10; i++) {
        printf("%d ", sum(i));
    }
}
```

    Answer: Output is `1 3 6 10 15 21 28 36 45 `.

    Why the values accumulate
    - `total` is declared `static`, so it is initialised to 0 only once and keeps its value between calls. It is not recreated on each call the way an ordinary local variable would be.
    - Each call therefore adds the new `i` to the running total from all previous calls.

    | Call | i | total before | total after | Printed |
    |---|---|---|---|---|
    | 1 | 1 | 0 | 1 | 1 |
    | 2 | 2 | 1 | 3 | 3 |
    | 3 | 3 | 3 | 6 | 6 |
    | 4 | 4 | 6 | 10 | 10 |
    | 5 | 5 | 10 | 15 | 15 |
    | 6 | 6 | 15 | 21 | 21 |
    | 7 | 7 | 21 | 28 | 28 |
    | 8 | 8 | 28 | 36 | 36 |
    | 9 | 9 | 36 | 45 | 45 |

    - These are the triangular numbers — the running sum `1+2+...+n`, which equals `n(n+1)/2`.
    - Had `total` been a plain `int total = 0;`, it would have been reset on every call and the output would simply have been `1 2 3 4 5 6 7 8 9`.

57. **Write output:** *[DESCO Assistant Engineer (CSE) 2016 compact it 1268 (ET: N/A)]*
```c
#include <stdio.h>
int sum(int i) {
    static int total=0;
    total+=i;
    return total;
}
int main() {
    int i;
    for(i=1; i<10; i++) {
        printf("%d ", sum(i));
    }
}
```

```c
#include <stdio.h>
int sum(int i) {
    static int total=0;
    total+=i;
    return total;
}
int main() {
    int i;
    for(i=1; i<10; i++) {
        printf("%d ", sum(i));
    }
}
```

    Answer: Output is `1 3 6 10 15 21 28 36 45 `.

    Why the values accumulate
    - `total` is declared `static`, so it is initialised to 0 only once and keeps its value between calls. It is not recreated on each call the way an ordinary local variable would be.
    - Each call therefore adds the new `i` to the running total from all previous calls.

    | Call | i | total before | total after | Printed |
    |---|---|---|---|---|
    | 1 | 1 | 0 | 1 | 1 |
    | 2 | 2 | 1 | 3 | 3 |
    | 3 | 3 | 3 | 6 | 6 |
    | 4 | 4 | 6 | 10 | 10 |
    | 5 | 5 | 10 | 15 | 15 |
    | 6 | 6 | 15 | 21 | 21 |
    | 7 | 7 | 21 | 28 | 28 |
    | 8 | 8 | 28 | 36 | 36 |
    | 9 | 9 | 36 | 45 | 45 |

    - These are the triangular numbers — the running sum `1+2+...+n`, which equals `n(n+1)/2`.
    - Had `total` been a plain `int total = 0;`, it would have been reset on every call and the output would simply have been `1 2 3 4 5 6 7 8 9`.

## Recursion & Functions (39)

1. **(a) Microprocessor এবং Microcontroller এর মধ্যে পার্থক্য লিখুন।**
   (b) কোন প্রোগ্রামিং ভাষাকে 'C' programming language বলা হয়? একটি ছোট প্রোগ্রাম লিখুন, যা recursive function ব্যবহার করে ডিসপ্লেতে ৫ এর ফ্যাক্টোরিয়াল গণনা করবে। *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

   Answer:

   (a) Microprocessor vs Microcontroller

   | Point | Microprocessor | Microcontroller |
   |---|---|---|
   | Definition | Only the CPU on a single chip | CPU, RAM, ROM, I/O ports and timers on one chip |
   | Memory | RAM and ROM are external | RAM and ROM are built in |
   | Cost | Higher, because external chips are needed | Lower, a complete system on one chip |
   | Power use | High | Very low |
   | Purpose | General purpose computing | Dedicated, embedded control task |
   | Speed | Very high (GHz range) | Comparatively low (MHz range) |
   | Example | Intel Core i7, AMD Ryzen | 8051, Atmel AVR, PIC, Arduino |
   | Used in | Computers, laptops, servers | Washing machines, microwave ovens, cars, IoT devices |

   (b) Why the language is called 'C'
   - C was developed by Dennis Ritchie at Bell Labs in 1972. It was derived from an earlier language named B (written by Ken Thompson), which itself came from BCPL. Being the successor of B, the next letter of the alphabet was chosen — hence the name 'C'.

   Program — factorial of 5 using recursion
   ```c
   #include <stdio.h>

   int factorial(int n) {
       if (n == 0 || n == 1)
           return 1;                    // base case
       return n * factorial(n - 1);     // recursive case
   }

   int main(void) {
       printf("Factorial of 5 = %d\n", factorial(5));
       return 0;
   }
   ```

   - Call chain: `5 × factorial(4)` → `4 × factorial(3)` → `3 × factorial(2)` → `2 × factorial(1)` → `1`.
   - Unwinding gives `1 × 2 × 3 × 4 × 5 = 120`.
   - Output: `Factorial of 5 = 120`.

2. **Write a C program to find the sum of digits of an integer number using "recursion".** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1338 (ET: N/A)]*

   Answer:

   The recursive idea
   ```
      sum of digits of n  =  (last digit)  +  (sum of digits of the rest)

         sumOfDigits(1234)  =  4  +  sumOfDigits(123)

      Base case : when n becomes 0 there are no digits left, so return 0.
   ```

   ```c
      #include <stdio.h>

      int sumOfDigits(int n) {
          if (n == 0)
              return 0;                           /* BASE CASE      */
          return (n % 10) + sumOfDigits(n / 10);  /* RECURSIVE CASE */
      }

      int main(void) {
          int n;
          printf("Enter a number: ");
          scanf("%d", &n);
          if (n < 0) n = -n;                      /* handle negatives */
          printf("Sum of digits = %d\n", sumOfDigits(n));
          return 0;
      }
   ```

   **How the recursion unfolds for `n = 1234`**
   ```
      GOING DOWN (calls being made):

         sumOfDigits(1234) = 4 + sumOfDigits(123)
            sumOfDigits(123) = 3 + sumOfDigits(12)
               sumOfDigits(12) = 2 + sumOfDigits(1)
                  sumOfDigits(1) = 1 + sumOfDigits(0)
                     sumOfDigits(0) = 0            <- BASE CASE

      COMING BACK UP (values returning):

                     returns 0
                  returns 1 + 0  =  1
               returns 2 + 1     =  3
            returns 3 + 3        =  6
         returns 4 + 6           = 10
   ```

   | Call | n % 10 | n / 10 | Returns |
   |---|---|---|---|
   | sumOfDigits(1234) | 4 | 123 | 4 + 6 = **10** |
   | sumOfDigits(123) | 3 | 12 | 3 + 3 = 6 |
   | sumOfDigits(12) | 2 | 1 | 2 + 1 = 3 |
   | sumOfDigits(1) | 1 | 0 | 1 + 0 = 1 |
   | sumOfDigits(0) | — | — | **0** (base case) |

   **The two rules every recursive function must follow**
   ```
      1. There must be a BASE CASE that returns without calling again.
         Here : n == 0 .

      2. Each recursive call must move CLOSER to that base case.
         Here : n / 10 is always smaller than n , so it must reach 0.

      Break either rule and the stack grows until the program
      crashes with a stack overflow.
   ```

   Points to note
   - Complexity: **O(d)** time where d is the digit count, and **O(d)** space for the call stack — the iterative version uses **O(1)** space.
   - The `if (n < 0) n = -n;` matters: in C, `-1234 % 10` is `-4`, so a negative input would give a negative sum.

3. **What is recursion?** *[BBA Assistant Programmer 12.07.2025 compact it 1432 (ET: BUET)]*

Answer: Recursion is the process in which a function calls itself, directly or indirectly, to solve a smaller instance of the same problem. Such a function is called a recursive function.

   Two parts every recursive function must have
   - Base case — the condition that stops the recursion and returns a value directly. Without it the function calls itself forever and the program crashes with a stack overflow.
   - Recursive case — the function calls itself with a smaller input, moving closer to the base case each time.

   Example
   ```c
   int factorial(int n) {
       if (n == 0) return 1;            // base case
       return n * factorial(n - 1);     // recursive case
   }
   ```

   Advantages
   - Gives clean, short code for problems that are naturally recursive — tree traversal, Tower of Hanoi, backtracking, divide and conquer.

   Disadvantages
   - Slower, because every call carries function-call overhead.
   - Uses extra memory, since each call keeps its own stack frame on the call stack.
   - Deep recursion can overflow the stack.

   - Every recursive solution can be rewritten iteratively, usually with better speed and memory but longer code.

4. **Write recursive way below this program:** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 417 (ET: BUET)]*
```c
for(int i=1, i<n; i++)
    for(int j=0 ; j<i ; j ++)
        For( int k =0; k<i ; k++)
            X=X+1
```

   Answer: The three nested loops increment `X` once for every combination, so `X` grows by `i × i` for each value of `i`. The recursive version replaces each loop with a function that calls itself.

   ```c
   #include <stdio.h>

   int X = 0;

   void loopK(int k, int i) {               // innermost loop
       if (k >= i) return;
       X = X + 1;
       loopK(k + 1, i);
   }

   void loopJ(int j, int i) {               // middle loop
       if (j >= i) return;
       loopK(0, i);
       loopJ(j + 1, i);
   }

   void loopI(int i, int n) {               // outer loop
       if (i >= n) return;
       loopJ(0, i);
       loopI(i + 1, n);
   }

   int main(void) {
       int n = 4;
       loopI(1, n);
       printf("X = %d\n", X);
       return 0;
   }
   ```

   - Each loop becomes a function whose base case is the loop's exit condition and whose recursive call plays the role of the increment.
   - For `n = 4` the total is `1² + 2² + 3² = 1 + 4 + 9 = 14`.
   - Total work is `Σ i²` for `i = 1` to `n−1`, which is `O(n³)` — the same complexity as the loop version, but now with `O(n)` extra stack space.

5. **Output find out from recursion:** *[Combined Bank Assistant Programmer 09.02.2024 compact it 298 (ET: BIBM)]*
```c
#include <stdio.h>
void fun(int x){
    if(x<0) {
        return;
    }
    printf("%d\n",x--);
    fun(--x);
    printf("%d\n",x);
}
int main() {
    fun(5);
    return 0;
}
```

   Answer: Output is

   ```
   5
   3
   1
   -1
   1
   3
   ```

   Trace — note `x` is a local copy in each call, and it is decremented twice per call
   - `fun(5)`: prints `5` (post-decrement leaves `x = 4`), then `--x` makes `x = 3` and calls `fun(3)`.
   - `fun(3)`: prints `3`, `x` becomes 2, then `--x` makes `x = 1` and calls `fun(1)`.
   - `fun(1)`: prints `1`, `x` becomes 0, then `--x` makes `x = -1` and calls `fun(-1)`.
   - `fun(-1)`: `x < 0`, so it returns immediately with no printing.
   - Unwinding — the second `printf` in each frame now runs, showing that frame's own `x`:
   - Back in `fun(1)`: prints `-1`
   - Back in `fun(3)`: prints `1`
   - Back in `fun(5)`: prints `3`

   - The two key points: `printf("%d", x--)` prints the value BEFORE decrementing, and each recursive call has its own separate copy of `x`.

6. **Find the output of following program:**
```c
int F(n) {
    if n == 0
    return 0;
    if n == 1
    return 1;
    return F(n-2)+F(n-1);
}
int main() {
    result F(5);
}
```
*[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 522 (ET: MIST)]*

   Answer: This is the Fibonacci function, and `F(5) = 5`. As written the code does not compile — the `if` conditions are missing parentheses, the parameter has no type, and the call `result F(5);` is not a valid statement.

   Corrected code
   ```c
   #include <stdio.h>

   int F(int n) {
       if (n == 0) return 0;
       if (n == 1) return 1;
       return F(n - 2) + F(n - 1);
   }

   int main(void) {
       printf("%d\n", F(5));
       return 0;
   }
   ```

   Recursion trace
   - `F(5) = F(3) + F(4)`
   - `F(4) = F(2) + F(3)`
   - `F(3) = F(1) + F(2) = 1 + 1 = 2`
   - `F(2) = F(0) + F(1) = 0 + 1 = 1`
   - So `F(4) = 1 + 2 = 3` and `F(5) = 2 + 3 = 5`.

   - Sequence: `F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5`.
   - Time complexity `O(2ⁿ)` because `F(3)` and lower are recomputed many times. Memoization brings this down to `O(n)`.

7. **What is function?** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 507 (ET: N/A)]*

   Answer: A `function` is a **named block of code that performs one specific task**. It is written once and can be called any number of times from anywhere in the program.

   The three parts of a function

   | Part | What it is | Example |
   |---|---|---|
   | **Declaration (prototype)** | Tells the compiler the name, return type and parameter types, before the function is used | `int add(int, int);` |
   | **Definition** | The actual body containing the statements | `int add(int a, int b) { return a+b; }` |
   | **Call** | The statement that invokes it | `result = add(5, 3);` |

   The syntax
   ```c
      return_type  function_name ( parameter_list )
      {
          /* body - the statements */
          return value;
      }
   ```
   ```
         int   add  ( int a , int b )
          ^     ^        ^
          |     |        +--- parameters : the inputs
          |     +------------ name
          +------------------ what it gives back (use `void` for nothing)
   ```

   A complete example
   ```c
      #include <stdio.h>

      int add(int a, int b);          /* 1. DECLARATION */

      int main(void) {
          int result = add(5, 3);     /* 3. CALL        */
          printf("Sum = %d\n", result);
          return 0;
      }

      int add(int a, int b) {         /* 2. DEFINITION  */
          return a + b;
      }
   ```
   ```
      Sum = 8
   ```

   **Why functions exist**

   | Benefit | Explanation |
   |---|---|
   | **Reusability** | Write the logic once, call it a hundred times |
   | **Modularity** | A large program splits into small, manageable pieces |
   | **Readability** | `isLeapYear(y)` says what it does; twelve lines of `%` tests do not |
   | **Easier testing** | A small function can be tested on its own |
   | **Easier maintenance** | Fix a bug in one place, not in every copy |
   | **Abstraction** | The caller needs to know *what* it does, not *how* |

   Two kinds of function
   - **Library functions** — supplied with the compiler: `printf()`, `scanf()`, `strlen()`, `sqrt()`. The matching header must be included.
   - **User-defined functions** — written by the programmer.

   Four forms of a user-defined function
   ```
      1. no arguments, no return value     void greet(void);
      2. arguments, no return value        void show(int n);
      3. no arguments, returns a value     int getInput(void);
      4. arguments and a return value      int add(int a, int b);
   ```

   Points to note
   - C passes arguments **by value** — the function gets a copy, so changing a parameter does not change the caller's variable. To change it, pass a **pointer** (`&x`).
   - **`main()` is itself a function** — the one the operating system calls to start the program.

8. **Write a C/C++ program to calculte factorial of N using recursive function.** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 472 (ET: N/A)]*

   Answer:

   The recursive definition of factorial
   ```
      n!  =  n x (n-1)!            for n > 1
      1!  =  1                     BASE CASE
      0!  =  1                     BASE CASE
   ```

   ```c
      #include <stdio.h>

      unsigned long long factorial(int n) {
          if (n <= 1)
              return 1;                    /* BASE CASE: 0! = 1! = 1 */
          return n * factorial(n - 1);     /* RECURSIVE CASE         */
      }

      int main(void) {
          int n;
          printf("Enter N: ");
          scanf("%d", &n);

          if (n < 0)
              printf("Factorial is not defined for negative numbers\n");
          else
              printf("Factorial of %d = %llu\n", n, factorial(n));

          return 0;
      }
   ```

   **How the recursion unfolds for `n = 5`**
   ```
      GOING DOWN :

         factorial(5) = 5 x factorial(4)
            factorial(4) = 4 x factorial(3)
               factorial(3) = 3 x factorial(2)
                  factorial(2) = 2 x factorial(1)
                     factorial(1) = 1            <- BASE CASE

      COMING BACK UP :

                     returns 1
                  returns 2 x 1   =   2
               returns 3 x 2      =   6
            returns 4 x 6         =  24
         returns 5 x 24           = 120
   ```

   | Call | Returns |
   |---|---|
   | factorial(5) | 5 × 24 = **120** |
   | factorial(4) | 4 × 6 = 24 |
   | factorial(3) | 3 × 2 = 6 |
   | factorial(2) | 2 × 1 = 2 |
   | factorial(1) | **1** (base case) |

   Recursive versus iterative

   | | Recursive | Iterative |
   |---|---|---|
   | Time | O(n) | O(n) |
   | Space | **O(n)** — one stack frame per call | **O(1)** |
   | Readability | Matches the mathematical definition | A plain loop |
   | Risk | **Stack overflow** for very large n | None |

   **Overflow limits — the practical ceiling**

   | Type | Largest safe n |
   |---|---|
   | `int` (32-bit) | **12** |
   | `long long` (64-bit) | **20** |

   Points to note
   - The base case must cover **both 0 and 1**. Writing only `if (n == 1)` makes `factorial(0)` recurse forever into negative numbers.
   - Print `unsigned long long` with **`%llu`**. Using `%d` prints garbage.

9. **Write the recursive function of the below problem and find the recurrence relation of the function. F(n) = 1+2+3+..........+(n-1)+n** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 472 (ET: N/A)]*

   Answer:

   **The recursive function**
   ```c
      int F(int n) {
          if (n == 0)
              return 0;                /* BASE CASE      */
          return n + F(n - 1);         /* RECURSIVE CASE */
      }
   ```

   **The recurrence relation for the VALUE**
   ```
      F(n) = n + F(n - 1)        for n > 0
      F(0) = 0                   base case
   ```

   Expanding it
   ```
      F(n) = n + F(n-1)
           = n + (n-1) + F(n-2)
           = n + (n-1) + (n-2) + F(n-3)
           = ...
           = n + (n-1) + (n-2) + ... + 2 + 1 + F(0)
           = n(n+1) / 2
   ```

   **The recurrence relation for the TIME**
   ```
      T(n) = T(n - 1) + O(1)
      T(0) = O(1)

      Each call does ONE addition and makes ONE smaller call.

      Solving :  T(n) = T(n-1) + c
                      = T(n-2) + 2c
                      = ...
                      = T(0) + nc
                      = O(n)
   ```

   How it unfolds for `n = 5`
   ```
      F(5) = 5 + F(4)
         F(4) = 4 + F(3)
            F(3) = 3 + F(2)
               F(2) = 2 + F(1)
                  F(1) = 1 + F(0)
                     F(0) = 0        <- base case

      Coming back :  0 -> 1 -> 3 -> 6 -> 10 -> 15

      Check :  5 x 6 / 2 = 15   ✓
   ```

   | Call | Returns |
   |---|---|
   | F(5) | 5 + 10 = **15** |
   | F(4) | 4 + 6 = 10 |
   | F(3) | 3 + 3 = 6 |
   | F(2) | 2 + 1 = 3 |
   | F(1) | 1 + 0 = 1 |
   | F(0) | **0** |

   Summary of the three answers

   | Quantity | Result |
   |---|---|
   | **Value recurrence** | `F(n) = n + F(n−1)`, `F(0) = 0` |
   | **Closed form** | `n(n+1)/2` |
   | **Time recurrence** | `T(n) = T(n−1) + O(1)` |
   | **Time complexity** | **O(n)** |
   | **Space complexity** | **O(n)** — the call stack |

   Points to note
   - The closed form `n(n+1)/2` computes the same value in **O(1)**, with no recursion at all. Mentioning it shows you see past the mechanics.
   - Keep the two recurrences apart: one describes **what the function returns**, the other **how long it takes**. Exam questions often ask for both and mark them separately.

10. **(a) Mention two basic differences between ‘Call by Value’ and ‘Call by Reference’. Write a simple program in C to swap two integer values using ‘Call by value’.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 487 (ET: N/A)]*

Answer:

    Two basic differences
    - What is passed — call by value passes a copy of the variable, while call by reference passes its address.
    - Effect on the original — call by value cannot change the caller's variable, because the function works on a duplicate. Call by reference can change it, because both names refer to the same memory location.

    Program using call by value
    ```c
    #include <stdio.h>

    void swap(int a, int b) {            // receives copies
        int temp = a;
        a = b;
        b = temp;
        printf("Inside function: a = %d, b = %d\n", a, b);
    }

    int main(void) {
        int x = 10, y = 20;

        printf("Before swap: x = %d, y = %d\n", x, y);
        swap(x, y);
        printf("After swap:  x = %d, y = %d\n", x, y);
        return 0;
    }
    ```

    Output
    ```
    Before swap: x = 10, y = 20
    Inside function: a = 20, b = 10
    After swap:  x = 10, y = 20
    ```

    - The swap works inside the function but the caller's `x` and `y` are unchanged — this is exactly what "call by value" means.
    - To make the swap stick, pointers are needed: `void swap(int *a, int *b)` called as `swap(&x, &y)`.
    - Strictly, C only supports call by value; the call-by-reference effect is achieved by passing pointers, which are themselves passed by value.

11. **(b) Write a program in C using recursion to find the factorial of an integer.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 492 (ET: N/A)]*

   Answer:

   The recursive definition
   ```
      n!  =  n x (n-1)!     for n > 1
      0!  =  1!  =  1       BASE CASE
   ```

   ```c
      #include <stdio.h>

      long long factorial(int n) {
          if (n == 0 || n == 1)
              return 1;                    /* BASE CASE      */
          return n * factorial(n - 1);     /* RECURSIVE CASE */
      }

      int main(void) {
          int n;
          printf("Enter an integer: ");
          scanf("%d", &n);

          if (n < 0)
              printf("Factorial is not defined for negative numbers\n");
          else
              printf("Factorial of %d = %lld\n", n, factorial(n));

          return 0;
      }
   ```

   **Tracing `factorial(4)`**
   ```
      GOING DOWN - each call waits for the next:

         factorial(4)  ->  4 x factorial(3)
            factorial(3)  ->  3 x factorial(2)
               factorial(2)  ->  2 x factorial(1)
                  factorial(1)  ->  1            BASE CASE

      COMING BACK UP - the waiting calls now finish:

                  returns 1
               returns 2 x 1  =  2
            returns 3 x 2     =  6
         returns 4 x 6        = 24
   ```

   What the **call stack** looks like at its deepest
   ```
      +---------------------+  <- top
      | factorial(1)  n = 1 |
      +---------------------+
      | factorial(2)  n = 2 |
      +---------------------+
      | factorial(3)  n = 3 |
      +---------------------+
      | factorial(4)  n = 4 |
      +---------------------+
      |       main()        |
      +---------------------+

      Each frame holds its own copy of n. They unwind from the
      top down as each call returns.
   ```

   The two rules every recursive function must satisfy
   ```
      1. A BASE CASE that returns without recursing.
      2. Every recursive call moves CLOSER to it.

      Here : n - 1 strictly decreases, so it must reach 1.
   ```

   Points to note
   - Complexity: **O(n)** time, **O(n)** space (the stack). The iterative loop is O(n) time but **O(1)** space, so it is the better choice in practice.
   - **Overflow:** `long long` handles up to **20!**; a plain `int` only up to **12!**.
   - Covering both 0 and 1 in the base case is essential — with only `n == 1`, `factorial(0)` would recurse forever.

12. **When a function is called more than one time that is called?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*

   Answer: When a function **calls itself**, that is called **recursion**, and such a function is a **recursive function**.

   ```c
      int factorial(int n) {
          if (n <= 1) return 1;          /* base case      */
          return n * factorial(n - 1);   /* it calls ITSELF */
      }
   ```

   **Two forms of recursion**

   | Form | How it works | Example |
   |---|---|---|
   | **Direct recursion** | A function calls **itself** inside its own body | `A()` calls `A()` |
   | **Indirect recursion** | A calls B, and B calls A back (possibly through more functions) | `A()` → `B()` → `A()` |

   ```c
      /* INDIRECT recursion */
      void isEven(int n);
      void isOdd(int n);

      void isEven(int n) { if (n == 0) printf("even"); else isOdd(n - 1);  }
      void isOdd (int n) { if (n == 0) printf("odd");  else isEven(n - 1); }
   ```

   **The other reading of the question**
   - If "called more than one time" means a function **invoked several times from different places** in a program, that is simply **reusability** — and it is the main reason functions exist at all. Writing the logic once and calling it many times is the whole point.
   ```c
      printf("Hello");        /* printf is called */
      printf("World");        /* ... again        */
      printf("Done");         /* ... and again    */
   ```

   **What every recursive function must have**
   ```
      1. A BASE CASE  - a condition that returns WITHOUT calling again
      2. A RECURSIVE CASE - which moves CLOSER to the base case

      Miss either one and the calls never stop. The call stack
      grows until the program dies with a STACK OVERFLOW.
   ```

   Recursion versus iteration

   | | Recursion | Iteration (loop) |
   |---|---|---|
   | Memory | Extra — one stack frame per call | Fixed |
   | Speed | Slower (call overhead) | Faster |
   | Readability | Natural for trees, Tower of Hanoi, DFS | Natural for simple counting |
   | Risk | Stack overflow | Infinite loop |

   Points to note
   - Every recursive program can be rewritten iteratively, and vice versa. Recursion is chosen when it makes the code **clearer**, not faster.
   - Problems that are naturally recursive: **tree traversal, Tower of Hanoi, depth-first search, divide-and-conquer sorts** (merge sort, quick sort).

13. **(e) Write about the syntax of function.** *[BARC Programmer 04.08.2023 compact it 598 (ET: N/A)]*

   Answer: A function in C has three parts — **declaration, definition and call**.

   **(a) Function declaration (prototype)**
   ```c
      return_type function_name(parameter_type_list);
   ```
   ```c
      int add(int, int);          /* parameter names are optional here */
      int add(int a, int b);      /* names allowed, and clearer        */
   ```
   - Written **before `main()`**, so the compiler knows the function exists, what it returns, and what arguments it expects — before it ever sees a call to it.
   - Ends with a **semicolon**. There is no body.

   **(b) Function definition**
   ```c
      return_type function_name(parameter_list)
      {
          /* body - the statements */
          return value;
      }
   ```
   ```c
      int add(int a, int b) {
          return a + b;
      }
   ```
   - **No semicolon** after the closing brace.

   **(c) Function call**
   ```c
      variable = function_name(arguments);
   ```
   ```c
      int result = add(5, 3);     /* result becomes 8 */
   ```

   Everything together
   ```c
      #include <stdio.h>

      int add(int a, int b);          /* DECLARATION */

      int main(void) {
          int result = add(5, 3);     /* CALL        */
          printf("Sum = %d\n", result);
          return 0;
      }

      int add(int a, int b) {         /* DEFINITION  */
          return a + b;
      }
   ```

   Reading the syntax piece by piece
   ```
         int        add      (  int a , int b  )   {  ...  }
          ^          ^              ^
          |          |              +--- PARAMETERS (inputs).
          |          |                   Write `void` if there are none.
          |          +------------------ NAME, following identifier rules
          +----------------------------- RETURN TYPE.
                                         Write `void` if nothing is returned.
   ```

   **The four forms a function can take**

   | Form | Prototype | Example |
   |---|---|---|
   | No arguments, no return | `void greet(void);` | prints a banner |
   | Arguments, no return | `void show(int n);` | prints a value |
   | No arguments, returns | `int getInput(void);` | reads and returns a number |
   | Arguments and return | `int add(int, int);` | the usual case |

   Points to note
   - **Declaration needs a semicolon; definition does not.** Adding one after the definition's `)` turns it into a declaration and causes "undefined reference" at link time.
   - If a function is **defined above** the point where it is called, the separate declaration can be omitted. Prototypes are written so that functions can be defined in any order.
   - C passes arguments **by value** — the function receives copies. To let a function change the caller's variable, pass a **pointer**.

14. **(ক) C প্রোগ্রামিং ল্যাঙ্গুয়েজে user defined function এবং library function এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 600 (ET: N/A)]*

   Answer:

   | বিষয় | Library function | User-defined function |
   |---|---|---|
   | কে লিখেছে | কম্পাইলারের সাথে দেওয়া থাকে | প্রোগ্রামার নিজে লেখেন |
   | কোথায় আছে | আগে থেকেই কম্পাইল করা লাইব্রেরি ফাইলে | প্রোগ্রামারের নিজের সোর্স ফাইলে |
   | Header লাগে? | **হ্যাঁ** — সংশ্লিষ্ট header include করতে হয় | শুধু একটি prototype, একই ফাইলে |
   | পরিবর্তন করা যায়? | **না** — সোর্স কোড নেই | **হ্যাঁ** — যখন খুশি |
   | উদ্দেশ্য | সাধারণ, বহুল ব্যবহৃত কাজ | ঐ প্রোগ্রামের নিজস্ব নির্দিষ্ট কাজ |
   | নাম নির্ধারণ | আগে থেকেই ঠিক করা | প্রোগ্রামার নিজে দেন |
   | উদাহরণ | `printf()`, `scanf()`, `strlen()`, `sqrt()`, `malloc()` | `add()`, `isLeapYear()`, `calculateTax()` |

   Library function-এর উদাহরণ
   ```c
      #include <stdio.h>      /* printf, scanf-এর জন্য   */
      #include <string.h>     /* strlen, strcpy-এর জন্য   */
      #include <math.h>       /* sqrt, pow-এর জন্য        */

      int main(void) {
          printf("%d\n", 10);              /* stdio.h   */
          printf("%zu\n", strlen("abc"));  /* string.h  */
          printf("%.2f\n", sqrt(16.0));    /* math.h    */
          return 0;
      }
   ```

   User-defined function-এর উদাহরণ
   ```c
      #include <stdio.h>

      int add(int a, int b);          /* prototype   */

      int main(void) {
          printf("Sum = %d\n", add(5, 3));
          return 0;
      }

      int add(int a, int b) {         /* definition  */
          return a + b;
      }
   ```

   বহুল ব্যবহৃত কয়েকটি library function

   | Header | Function | কাজ |
   |---|---|---|
   | `stdio.h` | `printf`, `scanf`, `fopen`, `fgets` | ইনপুট-আউটপুট |
   | `string.h` | `strlen`, `strcpy`, `strcmp`, `strcat` | স্ট্রিং |
   | `math.h` | `sqrt`, `pow`, `sin`, `abs` | গণিত |
   | `stdlib.h` | `malloc`, `free`, `atoi`, `rand` | স্মৃতি ও রূপান্তর |
   | `ctype.h` | `isdigit`, `isalpha`, `toupper` | অক্ষর পরীক্ষা |

   Points to note
   - `math.h`-এর ফাংশন ব্যবহার করলে লিনাক্সে কম্পাইল করতে হয় **`gcc prog.c -lm`** দিয়ে। নাহলে "undefined reference to sqrt" ত্রুটি আসে।
   - দুটোকে একইভাবে ডাকা হয় — পার্থক্য কেবল **কে লিখেছে ও কোথায় আছে**, ব্যবহারে নয়।

15. **(ক) Call by Value এবং Call by Reference এর মধ্যে পার্থক্য কী?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 617 (ET: N/A)]*

Answer:

    | Point | Call by Value | Call by Reference |
    |---|---|---|
    | What is passed | A copy of the variable | The address of the variable |
    | Parameter type | Ordinary variable — `void f(int x)` | Pointer — `void f(int *x)` |
    | Original variable | Cannot be changed | Can be changed |
    | Memory | Two separate locations, original plus copy | One shared location |
    | Memory cost | Higher for large data, since it is duplicated | Lower, only an address is passed |
    | Safety | Safer — the original is protected | Riskier — the original can be modified accidentally |
    | Use when | The original must not be altered | The function must alter the original, or return several values |

    Example
    ```c
    void byValue(int x)  { x = 100; }        // caller unaffected
    void byRef(int *x)   { *x = 100; }       // caller's variable changes

    int a = 5, b = 5;
    byValue(a);        // a is still 5
    byRef(&b);         // b becomes 100
    ```

    - Strictly, C supports only call by value. Passing a pointer gives the effect of call by reference, but the pointer itself is still passed by value.
    - Arrays are an exception — an array name decays to a pointer, so array arguments always behave like call by reference.

16. **(ঘ) উদাহরণসহ Parameter Passing ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 617 (ET: N/A)]*

Answer: Parameter passing is the mechanism by which data is sent from a calling function to a called function.

    Two kinds of parameter
    - Formal parameter — the variable listed in the function definition. It exists only inside the function.
    - Actual parameter (argument) — the value or variable supplied at the call site.

    ```c
    int add(int a, int b) { ... }    // a, b are formal parameters
    sum = add(5, 3);                 // 5, 3 are actual parameters
    ```

    Method 1 — Call by value
    ```c
    #include <stdio.h>

    void increase(int x) {
        x = x + 10;
        printf("Inside: %d\n", x);   // 20
    }

    int main(void) {
        int a = 10;
        increase(a);
        printf("Outside: %d\n", a);  // 10, unchanged
        return 0;
    }
    ```
    - A copy of `a` is sent, so changes inside the function do not reach `main`.

    Method 2 — Call by reference (using pointers)
    ```c
    #include <stdio.h>

    void increase(int *x) {
        *x = *x + 10;
    }

    int main(void) {
        int a = 10;
        increase(&a);
        printf("Outside: %d\n", a);  // 20, changed
        return 0;
    }
    ```
    - The address of `a` is sent, so `*x` and `a` refer to the same memory and the change persists.

    - Arrays are always passed as pointers, so modifying an array inside a function changes the caller's array too.

17. **(খ) উদাহরণসহ recursion ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 619 (ET: N/A)]*

Answer: Recursion is the technique in which a function solves a problem by calling itself on a smaller version of the same problem.

    Two required parts
    - Base case — stops the recursion by returning a value directly.
    - Recursive case — the function calls itself with an input closer to the base case.

    Example — factorial
    ```c
    int factorial(int n) {
        if (n == 0)                  // base case
            return 1;
        return n * factorial(n - 1); // recursive case
    }
    ```

    How `factorial(4)` works

    | Stage | Call | Waiting for | Returns |
    |---|---|---|---|
    | Going down | factorial(4) | factorial(3) | — |
    |  | factorial(3) | factorial(2) | — |
    |  | factorial(2) | factorial(1) | — |
    |  | factorial(1) | factorial(0) | — |
    | Base reached | factorial(0) | — | 1 |
    | Coming back up | factorial(1) | — | 1 × 1 = 1 |
    |  | factorial(2) | — | 2 × 1 = 2 |
    |  | factorial(3) | — | 3 × 2 = 6 |
    |  | factorial(4) | — | 4 × 6 = 24 |

    - Each call keeps its own copy of `n` in a separate stack frame, which is why the values are remembered while going down and used while coming back up.
    - Other natural uses: Fibonacci, Tower of Hanoi, tree traversal, binary search, merge sort.

18. **(ক) Tower of Hanoi সমস্যাটি সমাধানের জন্যে একটি recursive অ্যালগরিদম লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 622 (ET: N/A)]*

Answer: Tower of Hanoi has three rods and `n` disks of different sizes, all stacked on the source rod in decreasing size. The whole stack must be moved to the destination rod under three rules — move one disk at a time, only the top disk of a rod may be moved, and a larger disk may never sit on a smaller one.

    Recursive idea
    - Move the top `n − 1` disks from source to auxiliary, using destination as the temporary rod.
    - Move the largest disk directly from source to destination.
    - Move those `n − 1` disks from auxiliary to destination, using source as the temporary rod.

    ```c
    #include <stdio.h>

    void towerOfHanoi(int n, char source, char auxiliary, char destination) {
        if (n == 1) {                                   // base case
            printf("Move disk 1 from %c to %c\n", source, destination);
            return;
        }
        towerOfHanoi(n - 1, source, destination, auxiliary);
        printf("Move disk %d from %c to %c\n", n, source, destination);
        towerOfHanoi(n - 1, auxiliary, source, destination);
    }

    int main(void) {
        int n = 3;
        towerOfHanoi(n, 'A', 'B', 'C');
        return 0;
    }
    ```

    Output for n = 3
    ```
    Move disk 1 from A to C
    Move disk 2 from A to B
    Move disk 1 from C to B
    Move disk 3 from A to C
    Move disk 1 from B to A
    Move disk 2 from B to C
    Move disk 1 from A to C
    ```

    - Number of moves = `2ⁿ − 1`. For `n = 3` that is 7 moves, and this is proven to be the minimum.
    - Recurrence: `T(n) = 2T(n−1) + 1`, giving `O(2ⁿ)` time and `O(n)` stack space.

19. **What are the differences between call by value and call by Reference?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 667 (ET: N/A)], [BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 677 (ET: N/A)]*

Answer:

    | Point | Call by Value | Call by Reference |
    |---|---|---|
    | Data passed | A copy of the actual value | The address of the variable |
    | Formal parameter | Ordinary variable | Pointer variable |
    | Change reflected in caller | No | Yes |
    | Memory locations used | Two — original and copy | One, shared |
    | Efficiency for large data | Poor, the whole object is copied | Good, only an address is copied |
    | Risk | None, the original is protected | Accidental modification is possible |
    | Returning multiple values | Not possible | Possible, through several pointers |
    | Syntax | `void f(int x)` … `f(a);` | `void f(int *x)` … `f(&a);` |

    - Classic demonstration: a swap function written with call by value appears to work inside the function but leaves the caller's variables unchanged; the pointer version actually swaps them.
    - In C, arrays are always effectively passed by reference, because an array name decays into a pointer to its first element.

20. **Distinguish between Call by value and Call by referee in C/C++.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 670 (ET: N/A)]*

Answer:

    | Point | Call by Value | Call by Reference |
    |---|---|---|
    | What is sent | Copy of the value | Address (C) or alias (C++ reference) |
    | Original variable | Unchanged | Can be modified |
    | Memory | Extra copy created | No copy, same location used |
    | Speed for large structures | Slow | Fast |
    | C support | Native and default | Simulated using pointers |
    | C++ support | Native and default | Native, using the `&` reference syntax |

    C++ reference syntax, which C does not have
    ```cpp
    void swap(int &a, int &b) {      // & makes these references
        int temp = a;
        a = b;
        b = temp;
    }
    // called simply as swap(x, y);  — no & needed at the call site
    ```

    C pointer equivalent
    ```c
    void swap(int *a, int *b) {
        int temp = *a;
        *a = *b;
        *b = temp;
    }
    // called as swap(&x, &y);
    ```

    - The C++ reference version is safer and easier to read, since it cannot be NULL and needs no dereferencing.

21. **Write a recursive algorithm to find the factorial of a positive integer from 1 to N.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 674 (ET: N/A)]*


   Answer:

   **The recursive algorithm**
   ```
      ALGORITHM FACTORIAL(n)
      Input : a non-negative integer n
      Output: n!

      Step 1: if n = 0 or n = 1 then
                  return 1                       // BASE CASE
      Step 2: else
                  return n x FACTORIAL(n - 1)    // RECURSIVE CASE
   ```

   **Printing the factorial of every number from 1 to N**
   ```c
      #include <stdio.h>

      unsigned long long factorial(int n) {
          if (n <= 1) return 1;                  /* base case      */
          return n * factorial(n - 1);           /* recursive case */
      }

      int main(void) {
          int N, i;
          printf("Enter N: ");
          scanf("%d", &N);

          for (i = 1; i <= N; i++)
              printf("%d! = %llu\n", i, factorial(i));

          return 0;
      }
   ```

   Output for `N = 6`
   ```
      1! = 1
      2! = 2
      3! = 6
      4! = 24
      5! = 120
      6! = 720
   ```

   **How `factorial(4)` unfolds**
   ```
      GOING DOWN :

         factorial(4)  ->  4 x factorial(3)
            factorial(3)  ->  3 x factorial(2)
               factorial(2)  ->  2 x factorial(1)
                  factorial(1)  ->  1        <- BASE CASE

      COMING BACK UP :

                  1
               2 x 1  =  2
            3 x 2     =  6
         4 x 6        = 24
   ```

   | Call | Returns |
   |---|---|
   | factorial(4) | 4 × 6 = **24** |
   | factorial(3) | 3 × 2 = 6 |
   | factorial(2) | 2 × 1 = 2 |
   | factorial(1) | **1** |

   **A note on efficiency**
   ```
      Calling factorial(i) inside the loop recomputes everything
      from scratch each time - the total cost is O(N^2).

      Since i! = (i-1)! x i , the whole table can be built in
      O(N) by carrying the previous value forward :

         unsigned long long f = 1;
         for (i = 1; i <= N; i++) { f *= i; printf("%d! = %llu\n", i, f); }
   ```

   Points to note
   - The base case must cover **both 0 and 1**; with only `n == 1`, `factorial(0)` would recurse into negative numbers forever.
   - **Overflow:** `unsigned long long` holds up to **20!**; a plain `int` only to **12!**.
   - Recursive: **O(n)** time, **O(n)** stack. Iterative: **O(n)** time, **O(1)** space.

22. **What do you mean by recursion? Calculate factorial function using recursion with C programming code.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 679 (ET: N/A)]*

Answer: Recursion means a function calling itself, directly or indirectly, to solve a smaller instance of the same problem. It needs a base case to stop and a recursive case that shrinks the input each time.

    ```c
    #include <stdio.h>

    unsigned long long factorial(int n) {
        if (n == 0 || n == 1)
            return 1;                    // base case stops the recursion
        return n * factorial(n - 1);     // recursive case
    }

    int main(void) {
        int n;
        printf("Enter a number: ");
        scanf("%d", &n);
        printf("Factorial of %d = %llu\n", n, factorial(n));
        return 0;
    }
    ```

    How factorial(5) is computed
    - Going down: `5 × f(4)` → `4 × f(3)` → `3 × f(2)` → `2 × f(1)`
    - Base case: `f(1) = 1`
    - Coming back: `2 × 1 = 2`, `3 × 2 = 6`, `4 × 6 = 24`, `5 × 24 = 120`
    - Output: `120`

    - Why it works here: `n! = n × (n−1)!`, so the problem naturally reduces to a smaller version of itself — the definition of optimal recursive structure.

23. **Write a program with a recursive function that shows the sum of its digits. For example, input =3426, output will be 3+4+2+6=15.** *[GTCL Assistant Engineer (CSE) 2022 compact it 684 (ET: BUET)]*

   Answer:

   **Part 1 — the recursive sum**
   ```
      sum of digits of n  =  (last digit)  +  (sum of digits of the rest)

      Base case : n == 0  ->  return 0
   ```
   ```c
      int sumDigits(int n) {
          if (n == 0)
              return 0;                        /* base case */
          return (n % 10) + sumDigits(n / 10);
      }
   ```

   **Part 2 — printing it in `3+4+2+6` form**

   The digits must appear **left to right**, but `n % 10` gives them **right to left**. The fix is to recurse **first** and print **afterwards**, so the printing happens on the way back up.
   ```c
      void showExpression(int n) {
          if (n < 10) { printf("%d", n); return; }   /* leftmost digit */
          showExpression(n / 10);                     /* recurse FIRST  */
          printf("+%d", n % 10);                      /* print AFTER    */
      }
   ```

   The complete program
   ```c
      #include <stdio.h>

      int sumDigits(int n) {
          if (n == 0) return 0;
          return (n % 10) + sumDigits(n / 10);
      }

      void showExpression(int n) {
          if (n < 10) { printf("%d", n); return; }
          showExpression(n / 10);
          printf("+%d", n % 10);
      }

      int main(void) {
          int n;
          printf("Enter a number: ");
          scanf("%d", &n);
          if (n < 0) n = -n;

          showExpression(n);
          printf(" = %d\n", sumDigits(n));
          return 0;
      }
   ```
   ```
      Enter a number: 3426
      3+4+2+6 = 15
   ```

   **Tracing `showExpression(3426)` — note where the printing happens**
   ```
      showExpression(3426)
         calls showExpression(342)         nothing printed yet
            calls showExpression(34)       nothing printed yet
               calls showExpression(3)
                  3 < 10 -> prints "3"              -> 3

            back in showExpression(34)  : prints "+4"   -> 3+4
         back in showExpression(342) : prints "+2"      -> 3+4+2
      back in showExpression(3426): prints "+6"         -> 3+4+2+6
   ```

   Tracing `sumDigits(3426)`

   | Call | Returns |
   |---|---|
   | sumDigits(3426) | 6 + 9 = **15** |
   | sumDigits(342) | 2 + 7 = 9 |
   | sumDigits(34) | 4 + 3 = 7 |
   | sumDigits(3) | 3 + 0 = 3 |
   | sumDigits(0) | **0** |

   Points to note
   - **Printing before the recursive call reverses the output** (`6+2+4+3`); printing after it keeps the natural order. This "do the work on the way back up" trick is worth remembering — it is how a linked list is printed in reverse, too.
   - Complexity: **O(d)** time and **O(d)** stack space, where d is the number of digits.

24. **(a) Write down a recursive function to find out number of digits is an integer number (n). Draw the recursion tree when n= 5396.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 690 (ET: N/A)]*

Answer:

    ```c
    #include <stdio.h>

    int countDigits(int n) {
        if (n == 0)
            return 0;                    // base case
        return 1 + countDigits(n / 10);  // one digit + digits of the rest
    }

    int main(void) {
        printf("%d\n", countDigits(5396));   // 4
        return 0;
    }
    ```

    Recursion tree for n = 5396 — this recursion is a straight chain, not a branching tree

    ```
          countDigits(5396)  =  1 + countDigits(539)
                  |
                  v
          countDigits(539)   =  1 + countDigits(53)
                  |
                  v
          countDigits(53)    =  1 + countDigits(5)
                  |
                  v
          countDigits(5)     =  1 + countDigits(0)
                  |
                  v
          countDigits(0)     =  0        <- BASE CASE, recursion stops

          Now the answers travel back up :
             0  ->  1  ->  2  ->  3  ->  4
    ```

    Unwinding the calls

    | Call | Returns |
    |---|---|
    | countDigits(0) | 0 |
    | countDigits(5) | 1 + 0 = 1 |
    | countDigits(53) | 1 + 1 = 2 |
    | countDigits(539) | 1 + 2 = 3 |
    | countDigits(5396) | 1 + 3 = 4 |

    - Answer: 5396 has `4` digits.
    - Depth of recursion equals the number of digits, so time is `O(d)` and stack space is `O(d)`.
    - Note the base case must be `n == 0` returning 0; if the input itself is 0, this function returns 0 rather than 1, which should be handled separately if 0 must count as one digit.

25. **(খ) Recursion কি? Recursion পদ্ধতিতে একটি Integer সংখ্যার Factorial নির্ণয়ের জন্য C-Language এ একটি Program লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 767 (ET: N/A)]*

Answer: Recursion is the process where a function calls itself to solve a smaller instance of the same problem. It must have a base case that ends the calls, and a recursive case that moves toward that base case.

    ```c
    #include <stdio.h>

    long long factorial(int n) {
        if (n == 0 || n == 1)
            return 1;                    // base case
        else
            return n * factorial(n - 1); // recursive case
    }

    int main(void) {
        int n;
        printf("Enter an integer: ");
        scanf("%d", &n);

        if (n < 0)
            printf("Factorial does not exist for negative numbers\n");
        else
            printf("Factorial of %d = %lld\n", n, factorial(n));
        return 0;
    }
    ```

    - For input 5 the output is `Factorial of 5 = 120`.
    - Advantage: the code mirrors the mathematical definition `n! = n × (n−1)!` exactly.
    - Disadvantage: each call consumes a stack frame, so very large `n` risks a stack overflow. An iterative loop avoids that.

26. **Given an integer number the following C program finds the sum of the digits of the number using recursion. You need to complete the recursive function in the following program. So that it does the intended task.** *[BTCL Assistant Manager (Technical) 2021 compact it 764 (ET: BUET)]*
```c
#include<stdio.h>
int someDigits(int num) {
    if(num==0)
        return 0;
    else
        return num%10+sumDigits(num/10);
}
int main() {
    int n;
    scanf("%d",&n);
    printf("%d", sumDigits(n));
    return 0;
}
```

    Answer: The logic is already correct; the bug is a name mismatch. The function is DEFINED as `someDigits` but is CALLED as `sumDigits`, both inside itself and in `main`. The compiler reports an undefined reference.

    Corrected program
    ```c
    #include <stdio.h>

    int sumDigits(int num) {             // renamed to match the calls
        if (num == 0)
            return 0;
        else
            return num % 10 + sumDigits(num / 10);
    }

    int main(void) {
        int n;
        scanf("%d", &n);
        printf("%d", sumDigits(n));
        return 0;
    }
    ```

    How the recursion works
    - `num % 10` extracts the last digit.
    - `num / 10` removes it, and the function recurses on what is left.
    - `num == 0` is the base case that stops the chain.

    Trace for input 1234
    - `4 + sumDigits(123)` → `3 + sumDigits(12)` → `2 + sumDigits(1)` → `1 + sumDigits(0)` → `0`
    - Unwinding: `1, 3, 6, 10`. Output: `10`.

27. **(b) Write down a pseudocode/program to generate all possible permutation for a given word.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 793 (ET: N/A)]*

Answer: The standard method is backtracking — fix one character at each position by swapping, recurse on the rest, then swap back to restore the original order.

    Pseudocode
    ```
    PERMUTE(str, left, right)
        if left = right
            print str
        else
            for i = left to right
                swap str[left] and str[i]
                PERMUTE(str, left + 1, right)
                swap str[left] and str[i]        // backtrack
    ```

    C program
    ```c
    #include <stdio.h>
    #include <string.h>

    void swap(char *a, char *b) { char t = *a; *a = *b; *b = t; }

    void permute(char *str, int left, int right) {
        int i;
        if (left == right) {
            printf("%s\n", str);
            return;
        }
        for (i = left; i <= right; i++) {
            swap(&str[left], &str[i]);
            permute(str, left + 1, right);
            swap(&str[left], &str[i]);       // undo the swap
        }
    }

    int main(void) {
        char str[] = "ABC";
        permute(str, 0, strlen(str) - 1);
        return 0;
    }
    ```

    Output for "ABC"
    ```
    ABC
    ACB
    BAC
    BCA
    CBA
    CAB
    ```

    - Number of permutations = `n!`. For 3 characters that is 6.
    - The backtracking swap is essential — without it the string would be left scrambled and later branches would produce wrong results.
    - Time complexity `O(n × n!)`, space `O(n)` for the recursion stack.

28. **Paython এ Recursive function ব্যবহার করে একটি ধনাত্মক সংখ্যার factorial মান বের করার function লিখ?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 866 (ET: BUET)]*

   Answer:

   ```python
      def factorial(n):
          if n < 0:
              return "Factorial is not defined for negative numbers"
          if n == 0 or n == 1:
              return 1                     # base case
          return n * factorial(n - 1)      # recursive case


      # driver code
      num = int(input("Enter a positive number: "))
      print("Factorial of", num, "is", factorial(num))
   ```

   ```
      Enter a positive number: 5
      Factorial of 5 is 120
   ```

   **`factorial(5)` কীভাবে চলে**
   ```
      নিচে নামা :

         factorial(5)  ->  5 * factorial(4)
            factorial(4)  ->  4 * factorial(3)
               factorial(3)  ->  3 * factorial(2)
                  factorial(2)  ->  2 * factorial(1)
                     factorial(1)  ->  1          <- BASE CASE

      উপরে ফেরা :

                     1
                  2 * 1   =   2
               3 * 2      =   6
            4 * 6         =  24
         5 * 24           = 120
   ```

   | Call | Returns |
   |---|---|
   | factorial(5) | 5 × 24 = **120** |
   | factorial(4) | 4 × 6 = 24 |
   | factorial(3) | 3 × 2 = 6 |
   | factorial(2) | 2 × 1 = 2 |
   | factorial(1) | **1** (base case) |

   **Python-এ একটি বড় সুবিধা — overflow নেই**
   ```
      C-তে :  long long-এ সর্বোচ্চ 20! পর্যন্ত আঁটে, এরপর overflow

      Python-এ : পূর্ণসংখ্যার কোনো সীমা নেই

         factorial(100) = 9332621544394415268169923885626670049...
                          (158 অঙ্কের সংখ্যা, নিখুঁতভাবে)
   ```

   Python-এর recursion সীমা
   ```python
      import sys
      sys.setrecursionlimit(3000)    # ডিফল্ট প্রায় 1000
   ```
   - 1000-এর বেশি গভীরে গেলে Python `RecursionError` দেয়। এটি আসলে সুরক্ষা — stack overflow-এ ক্র্যাশ করার বদলে পরিষ্কার একটি ত্রুটি।

   Iterative বিকল্প
   ```python
      def factorial(n):
          result = 1
          for i in range(2, n + 1):
              result *= i
          return result
   ```
   - সময় একই **O(n)**, কিন্তু জায়গা **O(1)** — recursion-এর **O(n)** stack লাগে না।

   Points to note
   - base case-এ **0 ও 1 দুটোই** ধরা থাকতে হবে। শুধু `n == 1` লিখলে `factorial(0)` ঋণাত্মক দিকে অসীম পর্যন্ত চলতে থাকবে।
   - Python-এর নিজস্ব `math.factorial(n)` ফাংশনও আছে, যা C-তে লেখা এবং অনেক দ্রুত।

29. **Write a program in C/Java to find out the factorial of a number using recursion also write its iterative program.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 915 (ET: N/A)]*

Answer:

    Recursive version
    ```c
    long long factorialRecursive(int n) {
        if (n <= 1) return 1;
        return n * factorialRecursive(n - 1);
    }
    ```

    Iterative version
    ```c
    long long factorialIterative(int n) {
        long long fact = 1;
        int i;
        for (i = 2; i <= n; i++)
            fact *= i;
        return fact;
    }
    ```

    Complete program
    ```c
    #include <stdio.h>

    long long factorialRecursive(int n) {
        if (n <= 1) return 1;
        return n * factorialRecursive(n - 1);
    }

    long long factorialIterative(int n) {
        long long fact = 1;
        for (int i = 2; i <= n; i++) fact *= i;
        return fact;
    }

    int main(void) {
        int n;
        printf("Enter a number: ");
        scanf("%d", &n);
        printf("Recursive: %lld\n", factorialRecursive(n));
        printf("Iterative: %lld\n", factorialIterative(n));
        return 0;
    }
    ```

    Comparison

    | Point | Recursive | Iterative |
    |---|---|---|
    | Time complexity | O(n) | O(n) |
    | Space complexity | O(n) — call stack | O(1) |
    | Code length | Shorter, closer to the maths | Slightly longer |
    | Speed | Slower, function-call overhead | Faster |
    | Risk | Stack overflow for large n | None |

30. **১. পাইথন প্রোগ্রামিং এর রিকার্সিভ ফাংশন ব্যবহার করে ১০টি সংখ্যার যোগফল বের করার প্রোগ্রাম লিখ।** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 946 (ET: BUET)]*

   Answer:

   ```python
      def recursive_sum(numbers, index=0):
          if index == len(numbers):        # base case: শেষ উপাদান পেরিয়ে গেছি
              return 0
          return numbers[index] + recursive_sum(numbers, index + 1)


      # driver code
      numbers = []
      for i in range(10):
          numbers.append(int(input(f"Enter number {i+1}: ")))

      print("Sum of the 10 numbers =", recursive_sum(numbers))
   ```

   **কীভাবে কাজ করে**
   ```
      তালিকা : [10, 20, 30, 40, 50]  (সহজ করে ৫টি দেখানো হলো)

      নিচে নামা :

         recursive_sum(L, 0) = 10 + recursive_sum(L, 1)
            recursive_sum(L, 1) = 20 + recursive_sum(L, 2)
               recursive_sum(L, 2) = 30 + recursive_sum(L, 3)
                  recursive_sum(L, 3) = 40 + recursive_sum(L, 4)
                     recursive_sum(L, 4) = 50 + recursive_sum(L, 5)
                        recursive_sum(L, 5) = 0      <- BASE CASE

      উপরে ফেরা :

                        0
                     50 + 0    =  50
                  40 + 50      =  90
               30 + 90         = 120
            20 + 120           = 140
         10 + 140              = 150
   ```

   | Call | index | numbers[index] | Returns |
   |---|---|---|---|
   | 1 | 0 | 10 | 10 + 140 = **150** |
   | 2 | 1 | 20 | 20 + 120 = 140 |
   | 3 | 2 | 30 | 30 + 90 = 120 |
   | 4 | 3 | 40 | 40 + 50 = 90 |
   | 5 | 4 | 50 | 50 + 0 = 50 |
   | 6 | 5 | — | **0** (base case) |

   **`index=0` ডিফল্ট প্যারামিটারটি কেন**
   ```
      এতে প্রথম ডাকটি পরিষ্কার থাকে :

         recursive_sum(numbers)          <- index দিতে হয় না

      Python নিজেই index = 0 ধরে নেয়, আর পরের প্রতিটি কলে
      index + 1 পাঠানো হয়।
   ```

   আরেকটি উপায় — slicing দিয়ে
   ```python
      def recursive_sum(numbers):
          if not numbers:                  # খালি তালিকা
              return 0
          return numbers[0] + recursive_sum(numbers[1:])
   ```
   - পড়তে সহজ, কিন্তু **ধীর** — প্রতিবার `numbers[1:]` নতুন একটি তালিকা বানায়, তাই জায়গা **O(n²)**। index-ভিত্তিক সংস্করণটিই ভালো।

   Points to note
   - জটিলতা: **O(n)** সময়, **O(n)** জায়গা (call stack)।
   - Python-এ এটি এক লাইনেই হয় — `sum(numbers)` — কিন্তু প্রশ্নে recursion চাওয়া হয়েছে, তাই উপরের সংস্করণটিই উত্তর।

31. **(ii) Recursion কী? Recursion পদ্ধতির একটি Simple C-programming এর Code লিখুন।** *[BPSC Assistant Network Engineer 2020 compact it 954 (ET: N/A)]*

Answer: Recursion is a technique in which a function calls itself to solve a smaller version of the same problem, until a base case is reached that can be answered directly.

    Two mandatory parts
    - Base case — the stopping condition.
    - Recursive case — the self-call on a smaller input.

    Simple example — sum of the first n natural numbers
    ```c
    #include <stdio.h>

    int sum(int n) {
        if (n == 0)
            return 0;                    // base case
        return n + sum(n - 1);           // recursive case
    }

    int main(void) {
        int n;
        printf("Enter n: ");
        scanf("%d", &n);
        printf("Sum of 1 to %d = %d\n", n, sum(n));
        return 0;
    }
    ```

    Trace for n = 4
    - `sum(4) = 4 + sum(3) = 4 + 3 + sum(2) = 4 + 3 + 2 + sum(1) = 4 + 3 + 2 + 1 + sum(0)`
    - `sum(0) = 0`, so the total unwinds to `10`.

    - Every recursive call keeps its own stack frame, which is why the intermediate values are remembered.
    - Recursion gives shorter, clearer code for naturally recursive problems, at the cost of extra memory and slower execution.

32. **Usually, recursion involves a function calling itself until specified condition is met and it is very useful to find out the factorial. Write a recursive algorithm to find the factorial of a number.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 985 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

Answer:

    Algorithm
    ```
    Algorithm FACTORIAL(n)
    Input : a non-negative integer n
    Output: the value of n!

    Step 1: Start
    Step 2: if n < 0 then
                print "Not defined" and stop
    Step 3: if n = 0 or n = 1 then
                return 1                       // base case
    Step 4: else
                return n × FACTORIAL(n − 1)    // recursive case
    Step 5: Stop
    ```

    Implementation
    ```c
    unsigned long long factorial(int n) {
        if (n == 0 || n == 1) return 1;
        return n * factorial(n - 1);
    }
    ```

    Why recursion suits factorial
    - The mathematical definition is itself recursive: `n! = n × (n−1)!` with `0! = 1`.
    - The code therefore reads exactly like the definition, which makes it easy to verify as correct.

    - Time complexity `O(n)` — one multiplication per level.
    - Space complexity `O(n)` — `n` stack frames stay open until the base case is reached.
    - For large `n` the value overflows quickly: `21!` already exceeds a 64-bit integer.

33. **(a) Write down a function to compute the sum of the row an $n \times m$ matrix of integer.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1130-1131 (ET: N/A)]*

Answer:

    ```c
    #include <stdio.h>
    #define MAXM 20

    // stores the sum of each row into rowSum[]
    void rowSums(int matrix[][MAXM], int n, int m, int rowSum[]) {
        int i, j;
        for (i = 0; i < n; i++) {
            rowSum[i] = 0;
            for (j = 0; j < m; j++)
                rowSum[i] += matrix[i][j];
        }
    }

    int main(void) {
        int matrix[20][MAXM], rowSum[20];
        int n, m, i, j;

        printf("Enter n and m: ");
        scanf("%d %d", &n, &m);

        printf("Enter matrix elements:\n");
        for (i = 0; i < n; i++)
            for (j = 0; j < m; j++)
                scanf("%d", &matrix[i][j]);

        rowSums(matrix, n, m, rowSum);

        for (i = 0; i < n; i++)
            printf("Sum of row %d = %d\n", i + 1, rowSum[i]);
        return 0;
    }
    ```

    Example
    - For the matrix `{{1,2,3},{4,5,6}}` the row sums are `6` and `15`.

    - In C the second dimension of a 2-D array parameter must be a compile-time constant, which is why `MAXM` is used in the signature.
    - Passing `rowSum[]` lets the function return `n` values at once, since a C function can return only one value directly.
    - Time complexity `O(n × m)`, space `O(n)` for the result array.

34. **What is recursive function? Give an example of recursive function.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1152 (ET: KUET)]*

Answer: A recursive function is a function that calls itself, either directly or indirectly, in order to solve a smaller instance of the same problem.

    Requirements
    - A base case, which returns a value without calling the function again. This is what terminates the recursion.
    - A recursive case, which calls the function with an argument that is closer to the base case.

    Example — Fibonacci numbers
    ```c
    #include <stdio.h>

    int fibonacci(int n) {
        if (n == 0) return 0;            // base case 1
        if (n == 1) return 1;            // base case 2
        return fibonacci(n - 1) + fibonacci(n - 2);
    }

    int main(void) {
        int i;
        for (i = 0; i < 10; i++)
            printf("%d ", fibonacci(i));
        return 0;
    }
    ```

    Output
    ```
    0 1 1 2 3 5 8 13 21 34
    ```

    Types of recursion
    - Direct — the function calls itself, as above.
    - Indirect — function A calls B, and B calls A back.
    - Tail recursion — the recursive call is the very last operation, which some compilers optimise into a loop.

    - Note this Fibonacci version is `O(2ⁿ)` because it recomputes the same values repeatedly. Adding memoization reduces it to `O(n)`.

35. **Difference between call by value and call by reference with example.** *[Palli Sanchay Bank Assistant Programmer 2018 compact it 1166-1167 (ET: N/A)]*

Answer:

    | Point | Call by Value | Call by Reference |
    |---|---|---|
    | What is passed | A copy of the value | The address of the variable |
    | Original variable | Cannot be changed | Can be changed |
    | Parameter declared as | `int x` | `int *x` |
    | Call written as | `f(a)` | `f(&a)` |
    | Memory | Two copies exist | One shared location |
    | Efficiency for large data | Poor | Good |

    Example showing both
    ```c
    #include <stdio.h>

    void swapByValue(int a, int b) {
        int t = a; a = b; b = t;
    }

    void swapByReference(int *a, int *b) {
        int t = *a; *a = *b; *b = t;
    }

    int main(void) {
        int x = 10, y = 20;

        swapByValue(x, y);
        printf("After call by value:     x = %d, y = %d\n", x, y);

        swapByReference(&x, &y);
        printf("After call by reference: x = %d, y = %d\n", x, y);
        return 0;
    }
    ```

    Output
    ```
    After call by value:     x = 10, y = 20
    After call by reference: x = 20, y = 10
    ```

    - The value version swaps only its own local copies, which vanish when the function returns.
    - The reference version works through addresses, so it modifies the caller's actual variables.

36. **Write Algorithm of Fibonacci series.** *[Palli Sanchay Bank Programmer 2018 compact it 1171-1172 (ET: N/A)]*

Answer: The Fibonacci series starts with 0 and 1, and every later term is the sum of the two before it: `F(n) = F(n−1) + F(n−2)`.

    Iterative algorithm — the efficient one
    ```
    Algorithm FIBONACCI(n)
    Step 1: Start
    Step 2: set a = 0, b = 1
    Step 3: if n >= 1, print a
    Step 4: if n >= 2, print b
    Step 5: for i = 3 to n
                next = a + b
                print next
                a = b
                b = next
            end for
    Step 6: Stop
    ```

    Recursive algorithm
    ```
    Algorithm FIB(n)
    Step 1: if n = 0 then return 0
    Step 2: if n = 1 then return 1
    Step 3: return FIB(n − 1) + FIB(n − 2)
    ```

    - Series: `0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, ...`
    - The iterative version runs in `O(n)` time and `O(1)` space.
    - The recursive version is `O(2ⁿ)` in time because branches recompute the same values; memoization or a DP table reduces it to `O(n)`.

37. **Write the performance of a non-recursive function which is written in recursive way.** *[Agrani Bank Ltd. Officer (ICT) 2017 compact it 1224 (ET: N/A)]*

Answer: When an iterative (non-recursive) task is rewritten recursively, correctness stays the same but performance normally gets worse.

    Comparison for the same problem

    | Aspect | Iterative version | Recursive version |
    |---|---|---|
    | Time complexity | Same order, e.g. O(n) | Same order, but a larger constant |
    | Actual speed | Faster | Slower — every call has overhead |
    | Space complexity | O(1) | O(n) for the call stack |
    | Overhead per step | Loop counter update | Push arguments, return address and locals; then pop |
    | Risk | None | Stack overflow when the depth is large |
    | Code readability | Longer but explicit | Shorter and closer to the definition |

    Example — sum of 1 to n
    ```c
    int sumIterative(int n) { int s = 0; for (int i = 1; i <= n; i++) s += i; return s; }
    int sumRecursive(int n) { return (n == 0) ? 0 : n + sumRecursive(n - 1); }
    ```
    - Both are `O(n)` in time, but the recursive one uses `O(n)` stack space and will crash for `n` around a million, whereas the iterative one handles it easily.

    Where recursion is still worth it
    - Problems that are naturally recursive — tree traversal, Tower of Hanoi, backtracking, divide and conquer. There the clarity gained outweighs the overhead.
    - Tail-recursive functions can be optimised by the compiler into a loop, removing the stack cost entirely.

38. **Write a program in C with recursive function to compute the value $X^n$ where n is a positive integer and x has real value.** *[Multiple Ministry Assistant Programmer 2017 compact it 1235-1236 (ET: N/A)]*

Answer:

    ```c
    #include <stdio.h>

    double power(double x, int n) {
        if (n == 0)
            return 1.0;                  // base case: x^0 = 1
        return x * power(x, n - 1);      // recursive case
    }

    int main(void) {
        double x;
        int n;

        printf("Enter x (real) and n (positive integer): ");
        scanf("%lf %d", &x, &n);

        printf("%.2lf ^ %d = %.4lf\n", x, n, power(x, n));
        return 0;
    }
    ```

    Trace for `x = 2.5`, `n = 3`
    - `power(2.5, 3) = 2.5 × power(2.5, 2)`
    - `power(2.5, 2) = 2.5 × power(2.5, 1)`
    - `power(2.5, 1) = 2.5 × power(2.5, 0)`
    - `power(2.5, 0) = 1.0` — base case
    - Unwinding: `2.5`, `6.25`, `15.625`

    Faster version — exponentiation by squaring
    ```c
    double fastPower(double x, int n) {
        if (n == 0) return 1.0;
        double half = fastPower(x, n / 2);
        if (n % 2 == 0) return half * half;
        return x * half * half;
    }
    ```

    - The simple version is `O(n)`; the squaring version is `O(log n)`, since it halves the exponent at every step.
    - `double` is used because `x` may be a real number and the result grows fast.

39. **a) Using recursion, develop a computer program to find the n-th Fibonacci number using this rule. [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 340]]*

   Answer: A recursive function computes the n-th Fibonacci number directly from the mathematical recurrence.
   ```
      Base cases    :  F(0) = 0 ,  F(1) = 1
      Recursive case:  F(n) = F(n-1) + F(n-2)     for n >= 2
   ```

   ```c
      #include <stdio.h>

      int fibonacci(int n) {
          if (n <= 1)
              return n;                                  /* base case */
          return fibonacci(n - 1) + fibonacci(n - 2);    /* recursive */
      }

      int main(void) {
          int n;
          printf("Enter n: ");
          scanf("%d", &n);
          printf("F(%d) = %d\n", n, fibonacci(n));
          return 0;
      }
   ```

   **Tracing `fibonacci(5)` — and seeing the problem**
   ```
                            fib(5)
                           /      \
                      fib(4)        fib(3)
                     /     \        /     \
                fib(3)   fib(2)  fib(2)  fib(1)
                /    \    /   \   /   \
            fib(2) fib(1) ..  ..  ..  ..
            /   \
        fib(1) fib(0)

      Count the repeats :
         fib(3) is computed TWICE
         fib(2) is computed THREE times
         fib(1) is computed FIVE times

      The same work is done over and over.
   ```

   **Why this matters — the complexity**
   ```
      T(n) = T(n-1) + T(n-2) + O(1)      ->   O(2^n)   EXPONENTIAL

      n = 10  ->      177 calls       instant
      n = 30  ->  2.7 million calls   about a second
      n = 50  ->  2.5 BILLION calls   several minutes
   ```

   **The fix — memoisation**
   ```c
      long long memo[100];              /* 0 = not computed yet */

      long long fib(int n) {
          if (n <= 1) return n;
          if (memo[n] != 0) return memo[n];      /* already known? */
          return memo[n] = fib(n-1) + fib(n-2);  /* compute and store */
      }
   ```
   - Each value is now computed **once**, bringing it down to **O(n)**.

   Comparing the three approaches

   | Method | Time | Space | Verdict |
   |---|---|---|---|
   | Naive recursion | **O(2ⁿ)** | O(n) | Elegant, unusable past n ≈ 40 |
   | Memoised recursion | O(n) | O(n) | Good |
   | **Iterative loop** | **O(n)** | **O(1)** | **Best in practice** |

   ```c
      /* the iterative version */
      long long fib(int n) {
          long long a = 0, b = 1, next;
          if (n == 0) return 0;
          for (int i = 2; i <= n; i++) { next = a + b; a = b; b = next; }
          return b;
      }
   ```

   Points to note
   - The question explicitly asks for **recursion**, so the recursive version is the answer — but noting its exponential cost and the memoised fix is what earns full marks.
   - Use **`long long`**: F(47) already overflows a 32-bit `int`.

## Operators, Data Types & Language Concepts (26)

1. **(b) What is the difference between sizeof c+1 and sizeof (c+1)?** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 483 (ET: N/A)]*

Answer: The difference is operator precedence and integer promotion. Assume `char c;` on a machine where `char` is 1 byte and `int` is 4 bytes.

   `sizeof c + 1`
   - `sizeof` applied to a variable does not need parentheses, and it binds tighter than `+`.
   - So this parses as `(sizeof c) + 1` = `1 + 1` = `2`.
   - The `+ 1` is ordinary arithmetic done AFTER the size is found.

   `sizeof (c + 1)`
   - Here the parentheses make `c + 1` the operand of `sizeof`.
   - In C, a `char` in an arithmetic expression is promoted to `int` — this is called integer promotion.
   - So the type of `c + 1` is `int`, and the result is `4`.

   | Expression | Parsed as | Result |
   |---|---|---|
   | `sizeof c + 1` | `(sizeof c) + 1` | 2 |
   | `sizeof (c + 1)` | size of an `int` expression | 4 |

   - Extra point: `sizeof` never evaluates its operand at run time, so `sizeof(c++)` does not actually increment `c`. The size is decided entirely at compile time.

2. **What is the difference between Null and Void?** *[BCC Assistant Programmer 11.11.2023 compact it 546 (ET: N/A)]*

Answer:

   | Point | NULL | void |
   |---|---|---|
   | What it is | A macro constant, defined as `((void*)0)` | A data type keyword |
   | Represents | A pointer that points to nothing | The absence of any type or value |
   | Where used | Assigned to a pointer variable | Function return type, parameter list, generic pointer |
   | Value | A pointer value, numerically 0 | Not a value at all |
   | Defined in | `<stddef.h>`, `<stdio.h>` and others | Built into the language |
   | Example | `int *p = NULL;` | `void display(void) { ... }` |

   - `NULL` is used to mark a pointer as "not pointing anywhere yet". Dereferencing it causes a run-time crash, so it should always be checked: `if (p != NULL)`.
   - `void` has three uses: a function that returns nothing (`void f()`), a function that takes no parameters (`f(void)`), and a generic pointer (`void *p`) that can hold the address of any type but must be cast before dereferencing.
   - `'\0'` is a third, different thing — the null character that terminates a C string.

3. **What can be used to terminate for(;;)?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*


   Answer: `for(;;)` has **no condition**, so it is an **infinite loop** — C treats a missing condition as permanently true.
   ```c
      for (;;) {
          /* runs forever unless something inside stops it */
      }
   ```

   **The ways to terminate it**

   | Method | What it does | Scope |
   |---|---|---|
   | **`break`** | Exits the loop immediately; control goes to the statement after it | The loop |
   | **`return`** | Ends the whole **function**, so the loop stops with it | The function |
   | **`goto label;`** | Jumps to a label outside the loop | Anywhere in the function |
   | **`exit(0)`** | Terminates the entire **program** (`<stdlib.h>`) | The program |
   | A **signal** | `Ctrl+C` from the user, or a crash | The program |

   **`break` — the normal way**
   ```c
      for (;;) {
          printf("Enter a number (0 to quit): ");
          scanf("%d", &n);
          if (n == 0) break;            /* <- exits the loop */
          printf("You entered %d\n", n);
      }
      printf("Done\n");                 /* control lands here */
   ```

   **`return` — when the loop is the whole job of the function**
   ```c
      int findIndex(int a[], int n, int key) {
          for (int i = 0; ; i++) {
              if (i >= n)      return -1;    /* not found */
              if (a[i] == key) return i;     /* found     */
          }
      }
   ```

   **`goto` — works, but discouraged**
   ```c
      for (;;) {
          if (error) goto cleanup;
      }
      cleanup:
          free(buffer);
   ```

   **What does NOT terminate the loop**
   ```
      `continue` does NOT end the loop.

      It only skips the rest of the CURRENT iteration and
      goes straight back to the top. In a for(;;) with no
      condition, that means the loop carries on forever.
   ```

   The equivalent infinite loops
   ```c
      for (;;)        { }      /* idiomatic, no warning          */
      while (1)       { }      /* equally common                 */
      while (true)    { }      /* C99 with <stdbool.h>           */
      do { } while (1);
   ```

   Points to note
   - `for(;;)` is preferred by many C programmers over `while(1)` because some older compilers warn about a constant condition in `while(1)` but never about an empty `for`.
   - An infinite loop with a `break` inside is the standard way to write a **menu** or a **server loop** — the exit condition sits naturally in the middle of the body rather than at the top.

4. **What will occur when an array is declared without size?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*


   Answer: It depends entirely on whether an **initializer** is given.

   **Case 1 — no size but WITH an initializer: legal**
   ```c
      int  a[] = {10, 20, 30, 40};     /* size becomes 4           */
      char s[] = "Hello";              /* size becomes 6, incl '\0' */
      int  b[] = {1, 2, 3, 4, 5, 6};   /* size becomes 6           */
   ```
   - The compiler **counts the initializers** and fixes the size at compile time. From then on the array behaves exactly as if the size had been written out.
   ```c
      int n = sizeof(a) / sizeof(a[0]);     /* 16 / 4 = 4 */
   ```

   **Case 2 — no size and NO initializer: compile error**
   ```c
      int a[];          /* error: array size missing in 'a' */
   ```
   - The compiler has no way to know how much memory to reserve, so it refuses.

   **Case 3 — as a function parameter: legal, and the size is ignored**
   ```c
      void f(int a[])    { ... }     /* legal */
      void f(int a[10])  { ... }     /* the 10 is ignored too! */
      void f(int *a)     { ... }     /* all three are identical */
   ```
   ```
      An array parameter DECAYS into a pointer. Inside the
      function, `a` is just an address.

      So sizeof(a) gives the size of a POINTER (8 bytes),
      not of the array - which is why every array function
      must also receive the length `n` separately.
   ```

   Summary

   | Declaration | Legal? | Result |
   |---|---|---|
   | `int a[] = {1,2,3};` | **Yes** | Size 3, decided by the compiler |
   | `char s[] = "Hi";` | **Yes** | Size 3 (`'H'`, `'i'`, `'\0'`) |
   | `int a[];` | **No** | Compile error — size missing |
   | `extern int a[];` | **Yes** | Allowed — the size is defined in another file |
   | `void f(int a[])` | **Yes** | Becomes `int *a` |

   The `char` case worth watching
   ```c
      char s1[] = "Hello";     /* 6 bytes : 5 letters + '\0' */
      char s2[5] = "Hello";    /* 5 bytes : NO terminator - dangerous! */
      char s3[6] = "Hello";    /* 6 bytes : correct           */
   ```
   - `s2` compiles but has no `'\0'`, so `printf("%s", s2)` reads past the end of the array.

   Points to note
   - The rule in one line: **the compiler must be able to work out the size at compile time**, either from an explicit number or by counting an initializer.
   - For a size decided at **run time**, use `malloc()`: `int *a = malloc(n * sizeof(int));`

   An array in memory
   ![An array stored as a contiguous block of memory cells with consecutive indices, each element located from the base address plus index times element size](images/c-array-access-gfg.webp)

   *Declaring `int a[] = {1,2,3};` is legal because the initialiser fixes the size. Declaring `int a[];` with no size and no initialiser is **not** — the compiler cannot know how much memory to reserve, so it is an incomplete type. (Diagram: GeeksforGeeks, "Arrays in C".)*

5. **(ক) Local variable এবং Global variable এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 601 (ET: N/A)]*

Answer:

   | Point | Local variable | Global variable |
   |---|---|---|
   | Declared | Inside a function or block | Outside all functions |
   | Scope | Visible only inside that function or block | Visible throughout the whole program |
   | Lifetime | Created on entry, destroyed on exit | Exists for the entire program run |
   | Storage | Stack | Data segment |
   | Default value | Garbage, if not initialised | Automatically 0 |
   | Access from other functions | Not possible | Possible |
   | Name reuse | The same name may be reused in different functions | One name for the whole program |
   | Memory use | Freed as soon as the function ends | Occupied for the full run |

   Example
   ```c
   #include <stdio.h>
   int g = 10;                      // global

   void show(void) {
       int l = 20;                  // local to show()
       printf("%d %d\n", g, l);     // both visible here
   }

   int main(void) {
       show();
       printf("%d\n", g);           // g visible, l is not
       return 0;
   }
   ```

   - If a local variable has the same name as a global one, the local shadows the global inside that block.
   - Global variables should be used sparingly, because any function can change them, which makes bugs hard to trace.

   ভেরিয়েবল কোথায় বাঁচে
   ![C storage classes auto, register, static and extern shown with their storage location, default value, scope and lifetime](images/c-storage-classes-gfg.webp)

   ***Local variable** — ফাংশনের ভেতরে ঘোষিত, কেবল সেই ফাংশনেই দেখা যায়, ফাংশন শেষ হলেই নষ্ট হয়ে যায়, প্রাথমিক মান অনির্ধারিত (garbage)। **Global variable** — সব ফাংশনের বাইরে ঘোষিত, পুরো প্রোগ্রামে দেখা যায়, প্রোগ্রাম শেষ না হওয়া পর্যন্ত টিকে থাকে, প্রাথমিক মান **0**। (Diagram: GeeksforGeeks, "Storage Classes in C".)*

6. **(খ) আমি কী ৩২৬৭৮ মান সংরক্ষণ করতে ‘int’ ডাটা টাইপ ব্যবহার করতে পারি? না পারলে কেন?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 617 (ET: N/A)]*

Answer: Yes, 32678 can be stored in an `int`, but the margin depends on the machine.

   On a modern 32-bit `int` (the usual case today)
   - Range is `−2,147,483,648` to `2,147,483,647`.
   - 32678 is far inside that range, so there is no problem at all.

   On an older 16-bit `int`
   - Range is `−32,768` to `32,767`.
   - 32678 is still less than 32767, so it fits — but only by 89. Any value from 32768 upward would overflow and wrap round to a negative number.

   | Type | Size | Range | Can hold 32678? |
   |---|---|---|---|
   | short int | 2 bytes | −32,768 to 32,767 | Yes, barely |
   | int (32-bit) | 4 bytes | −2.1 billion to 2.1 billion | Yes, easily |
   | unsigned short | 2 bytes | 0 to 65,535 | Yes |

   - Practical advice: since the C standard only guarantees `int` to be at least 16 bits, a value this close to the 16-bit limit is safer stored in a `long int`, or checked with `sizeof(int)` and `<limits.h>` first.

   int-এর সীমা কোথায়
   ![C data types shown with their categories, and the size and range of each primary type](images/c-data-types-gfg.webp)

   *২ বাইটের `int`-এর সীমা **−32,768 থেকে +32,767**, তাই **32,678 ধরা গেলেও 32,768 বা তার বেশি ধরা যায় না** — overflow হয়ে ঋণাত্মক মান দেখাবে। সমাধান: `unsigned int` (0–65,535) বা `long int` ব্যবহার করা। আধুনিক ৩২-বিট `int`-এ অবশ্য সমস্যা হয় না। (Diagram: GeeksforGeeks, "C Data Types".)*

7. **(গ) ‘++i’ এবং ‘i++’ অভিব্যক্তি দুটির মধ্যে পার্থক্য কী? উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 617 (ET: N/A)]*

Answer: Both add 1 to `i`. The difference is WHEN the new value becomes visible to the surrounding expression.

   | Point | ++i (pre-increment) | i++ (post-increment) |
   |---|---|---|
   | Order | Increment first, then use the value | Use the old value first, then increment |
   | Value of the expression | The NEW value | The OLD value |
   | Effect on i | Same — i increases by 1 either way | Same |
   | Speed | Marginally faster, no temporary copy needed | Needs to keep the old value |

   Example
   ```c
   int i = 5, a, b;

   a = ++i;     // i becomes 6, then a = 6   → i = 6, a = 6
   
   int j = 5;
   b = j++;     // b = 5 (old value), then j becomes 6 → j = 6, b = 5
   ```

   Another common case
   ```c
   int i = 5;
   printf("%d", ++i);   // prints 6
   
   int k = 5;
   printf("%d", k++);   // prints 5, but k is 6 afterwards
   ```

   - When used alone as a whole statement (`i++;` or `++i;`) the two are identical, because the expression value is discarded.
   - The difference only matters when the value is used — in an assignment, a condition, a function argument or an array subscript.

8. **What is the main difference between structure and array in C programming? Explain with examples.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 635 (ET: N/A)]*

Answer: The main difference is the data type of the members — an array holds elements of the SAME type, while a structure holds members of DIFFERENT types.

   | Point | Array | Structure |
   |---|---|---|
   | Data type of members | All the same | May be different |
   | Memory | Always contiguous | Contiguous, but padding may be inserted |
   | Access | By index, `a[0]` | By member name, `s.name` |
   | Declaration keyword | None needed | `struct` |
   | Size | `elements × size of one element` | Sum of member sizes plus padding |
   | Pointer arithmetic | Supported | Not meaningful across members |
   | Assignment as a whole | Not allowed (`a = b` fails) | Allowed (`s1 = s2` works) |

   Array example
   ```c
   int marks[5] = {85, 90, 78, 92, 88};
   printf("%d", marks[2]);              // 78
   ```

   Structure example
   ```c
   struct Student {
       int roll;                        // int member
       char name[30];                   // char array member
       float cgpa;                      // float member
   };

   struct Student s1 = {101, "Rahim", 3.75};
   printf("%d %s %.2f", s1.roll, s1.name, s1.cgpa);
   ```

   - Use an array when many items of one kind must be stored; use a structure when one entity has several different attributes.
   - The two combine naturally: `struct Student class[50];` is an array of structures.

   Array against structure
   ![An array as a contiguous block of identical elements accessed by index](images/c-array-access-gfg.webp)

   ***Array** — many items of the **same** type, reached by **index**, laid out contiguously. (Diagram: GeeksforGeeks, "Arrays in C".)*

   ![C data types classified into primary, derived and user-defined groups, with structure and union among the user-defined types](images/c-data-types-gfg.webp)

   ***Structure** — items of **different** types grouped under one name and reached by the **member operator** `.`, so it models a real-world record such as a student with a name, a roll number and a CGPA. (Diagram: GeeksforGeeks, "C Data Types".)*

9. **Difference between array and structure data type.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 679 (ET: N/A)]*

Answer:

   | Point | Array | Structure |
   |---|---|---|
   | Definition | A collection of elements of the same data type stored contiguously | A single variable grouping members that may be of different data types |
   | Members | Homogeneous | Heterogeneous |
   | Accessing | Index based, `arr[i]` | Name based, using the dot operator `s.member` |
   | Keyword | None | `struct` |
   | Whole-object assignment | Not allowed | Allowed |
   | Passing to a function | Passed as a pointer, so it behaves like call by reference | Passed by value by default, so a copy is made |
   | Memory | Exactly `n × sizeof(element)` | Sum of members plus padding for alignment |
   | Example | `int a[5];` | `struct Book { char title[50]; float price; };` |

   - Padding is worth noting: `struct { char c; int i; };` often occupies 8 bytes rather than 5, because the `int` must start on a 4-byte boundary.
   - Arrays give fast index arithmetic; structures give meaningful field names for related but differently typed data.

10. **Write down the types of errors which can occur the execution of a program.** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*

Answer: Programming errors fall into four types.

    (a) Syntax errors
    - Violations of the language's grammar rules, caught by the compiler.
    - Examples: missing semicolon, unbalanced brace, misspelled keyword.
    - The program does not compile at all.

    (b) Semantic errors
    - The statement is grammatically valid but meaningless to the compiler.
    - Examples: using an undeclared variable, assigning a string to an `int`, calling a function with the wrong argument types.

    (c) Run-time errors
    - The program compiles and starts, then fails while executing.
    - Examples: division by zero, array index out of bounds, null pointer dereference, opening a file that does not exist, memory exhaustion.
    - Prevented by input validation and bounds checking.

    (d) Logical errors
    - The program runs to completion but produces the wrong answer. The compiler cannot detect these at all.
    - Examples: using `+` where `-` was meant, a loop that runs one time too many (off-by-one), wrong operator precedence.
    - Found only by testing and careful dry runs, and fixed by debugging.

    | Error type | Detected by | Program runs? | Result |
    |---|---|---|---|
    | Syntax | Compiler | No | Compilation fails |
    | Semantic | Compiler | No | Compilation fails |
    | Run-time | While executing | Starts, then crashes | Abnormal termination |
    | Logical | Nothing automatic | Yes, fully | Wrong output |

    - Logical errors are the hardest to find, because nothing warns you — only comparing the output with the expected result reveals them.

   The stages where things go wrong
   ![The C build pipeline from source file through preprocessor, compiler, assembler and linker to the final executable](images/c-compilation-gfg.png)

   *Four kinds worth naming: **syntax** errors (caught by the compiler), **linker** errors (a function declared but never defined), **run-time** errors (division by zero, bad pointer) and **logical** errors — which the computer never complains about at all, because the program runs perfectly and simply computes the wrong answer. (Diagram: GeeksforGeeks, "Compiling a C Program: Behind the Scenes".)*

11. **Write the syntax of while and do while loop.** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*

   Answer:

   **`while` loop — entry controlled**
   ```c
      while (condition) {
          /* statements */
      }
   ```
   - The condition is tested **before** the body runs.
   - If the condition is false at the very start, the body **never executes** — minimum **0** iterations.
   - **No semicolon** after `while (condition)`.

   **`do-while` loop — exit controlled**
   ```c
      do {
          /* statements */
      } while (condition);
   ```
   - The body runs **first**, then the condition is tested.
   - The body always executes **at least once** — minimum **1** iteration.
   - A **semicolon is required** after `while (condition)`.

   The difference drawn out
   ```
      WHILE                              DO-WHILE

        .-----------.                     +-------------+
       /  condition  \-- false --> exit   |  body       |
       \             /                    +-------------+
        '-----------'                           |
             | true                             v
             v                            .-----------.
      +-------------+                    /  condition  \-- false --> exit
      |    body     |                    \             /
      +-------------+                     '-----------'
             |                                  | true
             +-- back to the test               +-- back to the BODY
   ```

   The same code in both forms, with `i = 15`
   ```c
      int i = 15;
      while (i < 10) { printf("%d ", i); i++; }
      /* prints NOTHING - the condition is false from the start */

      int i = 15;
      do { printf("%d ", i); i++; } while (i < 10);
      /* prints 15 - the body ran once BEFORE the test */
   ```

   | Point | `while` | `do-while` |
   |---|---|---|
   | Control type | **Entry** controlled | **Exit** controlled |
   | Condition checked | Before the body | After the body |
   | Minimum iterations | **0** | **1** |
   | Semicolon | Not after the condition | **Required** |
   | Typical use | Repetitions may be zero | The body must run at least once |

   **When `do-while` is the right choice**
   ```c
      int choice;
      do {
          printf("1. Add  2. Delete  3. Exit\n");
          printf("Enter choice: ");
          scanf("%d", &choice);
          /* act on the choice */
      } while (choice != 3);
   ```
   - A **menu** must be shown at least once before the user can possibly choose to leave. The same applies to input validation — you must read a value before you can judge it.

   Points to note
   - Writing `while (condition);` with a stray semicolon creates an **empty body** and usually an infinite loop. In `do-while` the semicolon is required; in `while` it is a bug.
   - All three loops — `for`, `while`, `do-while` — are interchangeable. Choose by intent: `for` for a known count, `while` for a condition, `do-while` when the body must run first.

   while against do-while
   ![Flowcharts of the while loop, which checks its condition before executing the body, and the do-while loop, which executes the body first and then checks](images/c-loops-gfg.webp)

   *The difference is where the diamond sits. `while` puts the test **first**; `do-while` puts it **last** — and so is the right choice for a menu that must be displayed once before the user can choose to quit. Note the semicolon after `while (condition);` in do-while. (Diagram: GeeksforGeeks, "C Loops".)*

12. **What is nested structure in C programming? Explain with example.** *[SPCB Sub-Assistant Programmer 2022 compact it 741 (ET: N/A)]*

   Answer: A **nested structure** is a structure that contains **another structure as one of its members**. It is used when one entity naturally contains another.

   ```c
      #include <stdio.h>

      struct Date {                        /* the inner structure */
          int day;
          int month;
          int year;
      };

      struct Employee {                    /* the outer structure */
          int   id;
          char  name[30];
          float salary;
          struct Date joinDate;            /* <- NESTED member    */
      };

      int main(void) {
          struct Employee e = {101, "Karim", 45000.0, {15, 3, 2020}};

          printf("ID     : %d\n",   e.id);
          printf("Name   : %s\n",   e.name);
          printf("Salary : %.2f\n", e.salary);
          printf("Joined : %d/%d/%d\n",
                 e.joinDate.day, e.joinDate.month, e.joinDate.year);
          return 0;
      }
   ```
   ```
      ID     : 101
      Name   : Karim
      Salary : 45000.00
      Joined : 15/3/2020
   ```

   **Accessing a nested member — the dot is used twice**
   ```
      e . joinDate . day
      ^      ^        ^
      |      |        +--- member of the INNER structure
      |      +------------ the nested member
      +------------------- the outer variable

      Each level of nesting adds one more dot.
   ```

   How it sits in memory
   ```
      struct Employee e
      +----------------------------------------+
      | id      : 101                          |
      | name    : "Karim"                       |
      | salary  : 45000.00                     |
      | joinDate +---------------------------+ |
      |          | day   : 15                | |
      |          | month : 3                 | |
      |          | year  : 2020              | |
      |          +---------------------------+ |
      +----------------------------------------+

      The inner structure is stored INSIDE the outer one,
      not pointed to - so there is only one allocation.
   ```

   **Why nesting is better than flattening**
   ```
      WITHOUT nesting :
         struct Employee { int id; char name[30]; float salary;
                           int joinDay, joinMonth, joinYear; };

      WITH nesting :
         struct Date is reusable - joinDate, birthDate,
         promotionDate all use the same type, and any function
         written for a Date works on all of them.
   ```

   Initialising with braces
   ```c
      struct Employee e = {101, "Karim", 45000.0, {15, 3, 2020}};
                                                  ^^^^^^^^^^^^^
                                   the inner braces hold the Date
   ```

   Points to note
   - Nesting can go **deeper than two levels**, and each level simply adds another dot: `company.manager.joinDate.year`.
   - With a **pointer** to a structure, use the arrow operator instead: `ptr->joinDate.day`.
   - The inner `struct Date` must be **declared before** it is used inside `struct Employee`, or the compiler will not know its size.

13. **(ii) C Programming Language এ Array and Structure এর মধ্যে পার্থক্য লিখুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 784 (ET: N/A)]*

Answer:

    | Point | Array | Structure |
    |---|---|---|
    | Member data types | All identical (homogeneous) | May differ (heterogeneous) |
    | Keyword required | None | `struct` |
    | Element access | By index — `a[0]`, `a[1]` | By member name — `s.roll`, `s.name` |
    | Memory layout | Strictly contiguous, no gaps | Contiguous but padding may be added for alignment |
    | Whole assignment | `a = b;` is illegal | `s1 = s2;` is legal |
    | Function argument | Decays to a pointer, behaves like call by reference | Copied by value unless a pointer is passed |
    | Size | `n × sizeof(element)` | Sum of members plus padding |
    | Purpose | Many values of one kind | Several attributes of one entity |

    Example
    ```c
    int marks[3] = {80, 75, 90};              // array

    struct Book {                              // structure
        char title[50];
        char author[30];
        float price;
        int pages;
    };
    struct Book b = {"C Programming", "Ritchie", 550.0, 272};
    ```

    - The two are often combined — `struct Book library[100];` is an array of structures, which is how records are usually stored.

14. **Write some default data type in C.** *[BCC CA Monitoring System Project 2021 compact it 830 (ET: N/A)]*

Answer: The built-in (primary) data types of C are:

    | Data type | Size | Range | Format specifier |
    |---|---|---|---|
    | `char` | 1 byte | −128 to 127 | %c |
    | `int` | 4 bytes | −2,147,483,648 to 2,147,483,647 | %d |
    | `float` | 4 bytes | 1.2e−38 to 3.4e+38, 6 decimal digits | %f |
    | `double` | 8 bytes | 2.3e−308 to 1.7e+308, 15 decimal digits | %lf |
    | `void` | 0 byte | no value | — |

    With modifiers
    - `short int` (2 bytes), `long int` (8 bytes on 64-bit Linux), `long long int` (8 bytes)
    - `unsigned int` (0 to 4,294,967,295), `signed char`, `unsigned char` (0 to 255)
    - `long double` (usually 12 or 16 bytes)

    - These sizes are typical but not guaranteed by the standard; they depend on the compiler and architecture. Use `sizeof()` and `<limits.h>` to check.
    - Beyond these, C provides derived types (array, pointer, function) and user-defined types (`struct`, `union`, `enum`, `typedef`).

   The built-in types
   ![C data types classified into primary, derived and user-defined categories](images/c-data-types-gfg.webp)

   *The default (primary) types are **int, char, float, double** and **void**. Typical sizes on a 64-bit system: char 1 byte, int 4, float 4, double 8 — but the standard guarantees only minimum ranges, which is why `sizeof` exists. (Diagram: GeeksforGeeks, "C Data Types".)*

15. **Write the difference between Structure and Array.** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 922 (ET: N/A)]*

Answer:

    | Point | Structure | Array |
    |---|---|---|
    | Members | Different data types allowed | All the same data type |
    | Declared with | `struct` keyword | Just the type and `[]` |
    | Accessed by | Member name and the `.` operator | Numeric index |
    | Assignment of whole object | Allowed | Not allowed |
    | Default passing to function | By value (a full copy) | By reference (pointer decay) |
    | Memory | Members laid out in order, with padding | Elements packed with no gaps |
    | Typical use | One record with several fields | A list of similar values |

    Quick example
    ```c
    struct Student { int roll; char name[20]; float gpa; };  // structure
    int rolls[50];                                            // array
    ```

    - A structure describes ONE thing with many properties; an array describes MANY things of one property.
    - Note that `sizeof` on a structure can exceed the sum of its members because of alignment padding, whereas an array's size is always exact.

16. **Short question: (i) Difference between ++i and i++ (ii) Difference between Overloading and Overriding (iii) Polymorphism in Java (iv) String variable (v) Control structure in C programming (vi) Stack (vii) Debugging (viii) Increment and Decrement process in C programming (ix) Object in C++ (x) Data encapsulation** *[National University Assistant Programmer 2020 compact it 978-980 (ET: DU)]*

Answer:

    (i) ++i vs i++
    - `++i` increments first and gives the new value; `i++` gives the old value and increments afterwards. Both change `i` by 1.

    (ii) Overloading vs Overriding

    | Point | Overloading | Overriding |
    |---|---|---|
    | Where | Same class | Base class and derived class |
    | Signature | Must differ | Must be identical |
    | Binding | Compile time (static) | Run time (dynamic) |
    | Also called | Compile-time polymorphism | Run-time polymorphism |

    (iii) Polymorphism in Java
    - "One name, many forms." A method call takes different behaviour depending on the object.
    - Compile-time polymorphism through method overloading; run-time polymorphism through method overriding with a base-class reference pointing to a derived object.

    (iv) String variable
    - In C, a string is a `char` array ending with the null character `'\0'`, for example `char name[20] = "Rahim";`. There is no separate string type.
    - In Java and C++ there is a proper `String` / `std::string` class with built-in operations.

    (v) Control structures in C
    - Sequential — statements run one after another.
    - Selection — `if`, `if-else`, nested `if`, `switch`.
    - Iteration — `for`, `while`, `do-while`.
    - Jump — `break`, `continue`, `goto`, `return`.

    (vi) Stack
    - A linear data structure following LIFO (Last In, First Out). Insertion and deletion both happen at one end called the top.
    - Operations: `push`, `pop`, `peek`, `isEmpty`, each `O(1)`.
    - Uses: function call management, expression evaluation, undo operations, backtracking.

    (vii) Debugging
    - The process of finding and removing errors from a program.
    - Techniques: print statements, a debugger with breakpoints and step execution, code review, unit tests, dry runs.

    (viii) Increment and decrement in C
    - `++` adds 1 and `--` subtracts 1. Each has a prefix and a postfix form, which differ in the value returned to the expression.

    (ix) Object in C++
    - An instance of a class. The class is the blueprint; the object is the actual variable that occupies memory and holds real data.
    - `Student s1;` creates an object `s1` of class `Student`.

    (x) Data encapsulation
    - Binding data and the functions that operate on it into a single unit (the class), and hiding the internal data from outside access.
    - Achieved with `private` members and `public` getter and setter methods. It protects data integrity and is one of the four pillars of OOP.

17. **নিচের if-else কে switch case এ পরিনত করুন। if(ch== 'A':: ch== 'E' :: ch== 'I' :: ch == 'O':: ch== 'U')** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1021 (ET: N/A)]*

   Answer: The condition checks whether `ch` is a **vowel**. The `::` in the printed question is a transcription of `||` (logical OR).

   **Original `if-else` form**
   ```c
      if (ch == 'A' || ch == 'E' || ch == 'I' || ch == 'O' || ch == 'U')
          printf("%c is a vowel\n", ch);
      else
          printf("%c is a consonant\n", ch);
   ```

   **Converted to `switch-case`**
   ```c
      switch (ch) {
          case 'A':
          case 'E':
          case 'I':
          case 'O':
          case 'U':
              printf("%c is a vowel\n", ch);
              break;

          default:
              printf("%c is a consonant\n", ch);
      }
   ```

   **Why the cases have no code between them — fall-through**
   ```
      case 'A':
      case 'E':
      case 'I':
      case 'O':
      case 'U':
          printf(...);        <- ALL FIVE reach this line
          break;

      Without a `break`, control FALLS THROUGH into the next
      case. Here that is exactly what is wanted: any of the
      five labels leads to the same statement.

      This is how an OR condition is expressed in a switch.
   ```

   Covering lowercase too
   ```c
      switch (ch) {
          case 'a': case 'e': case 'i': case 'o': case 'u':
          case 'A': case 'E': case 'I': case 'O': case 'U':
              printf("%c is a vowel\n", ch);
              break;
          default:
              printf("%c is a consonant\n", ch);
      }
   ```

   `if-else` versus `switch`

   | Point | `if-else` | `switch` |
   |---|---|---|
   | Condition type | **Any** expression — ranges, `&&`, `<`, `>` | Only **equality** against constants |
   | Value type | Any | `int` or `char` only (no `float`, no strings) |
   | Case labels | — | Must be **compile-time constants**, and unique |
   | Readability for many fixed values | Poor | **Excellent** |
   | Speed | Tests one by one | Often a **jump table** — O(1) |
   | Fall-through | Not applicable | Happens unless `break` is written |

   **The three things that go wrong with `switch`**
   ```
      1. A missing `break` - control falls into the next case.
      2. A `float` or a string in the switch - will not compile.
      3. A range like `case 1..5:` - not valid standard C.
   ```

   Points to note
   - `default` plays the role of `else`. It is optional, but leaving it out means unmatched values do nothing at all.
   - `switch` is the natural choice here because the test is **equality against a small set of fixed constants** — exactly what it was designed for.

18. **Answer the following question:** *[Bangladesh Competition Commission Programmer 2019 compact it 1063 (ET: DU)]*
   a. Polymorphism refers to \_\_\_\_\_\_\_?
   b. What is the simplest method to prove that a graph is bipartite?
   c. In C what is the correct syntax to a send a 3- dimension array as a parameter?
   d. The Size of the character variable in C is \_\_\_\_\_?
   e. In Java what is true about private constructor?

   Answer:

   (a) Polymorphism refers to the ability of one interface or name to take many forms — a single function name or operator behaving differently depending on the object or the arguments. In Greek it literally means "many forms".

   (b) The simplest method is 2-colouring using BFS. Colour the starting vertex, then colour every neighbour with the opposite colour as BFS proceeds. If an edge is ever found joining two vertices of the same colour, the graph is not bipartite. Equivalently, a graph is bipartite if and only if it contains no odd-length cycle. The check runs in `O(V + E)`.

   (c) All dimensions except the first must be specified:
   ```c
   void func(int arr[][10][20], int x);
   // or equivalently
   void func(int (*arr)[10][20], int x);
   ```
   - The first dimension may be left empty because the array decays into a pointer; the remaining dimensions are needed so the compiler can compute the address arithmetic.

   (d) The size of a `char` variable in C is 1 byte (8 bits). This is fixed by the standard — `sizeof(char)` is always exactly 1. Its range is −128 to 127 for `signed char` and 0 to 255 for `unsigned char`.

   (e) A private constructor in Java means the class cannot be instantiated from outside itself. Consequences:
   - `new ClassName()` from another class causes a compile error.
   - The class cannot be subclassed, because a subclass constructor cannot call the private parent constructor.
   - It is used to implement the Singleton pattern, utility classes with only static methods, and factory-method-only creation.

19. **Coding এর সময় সংঘটিত ভুলসমূহ উদাহরণসহ ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1080 (ET: N/A)]*

Answer: Errors made while coding fall into four categories.

    (a) Syntax error — breaking the grammar of the language, caught by the compiler.
    ```c
    int a = 10        // missing semicolon
    printf("%d", a)   // missing semicolon
    ```
    - The program will not compile until fixed.

    (b) Semantic error — grammatically valid but meaningless.
    ```c
    int a;
    a = "Hello";      // assigning a string to an int
    printf("%d", b);  // b was never declared
    ```

    (c) Run-time error — appears only while the program is executing.
    ```c
    int a = 10, b = 0;
    printf("%d", a / b);        // division by zero, crashes

    int arr[5];
    arr[10] = 100;              // index out of bounds
    ```

    (d) Logical error — the program runs perfectly but gives a wrong result.
    ```c
    // intended: average of two numbers
    average = a + b / 2;        // wrong, should be (a + b) / 2
    
    for (i = 1; i <= 10; i++)   // off-by-one if 1 to 9 was intended
    ```
    - Nothing warns the programmer; only testing against expected output reveals it.

    - Prevention: compile with warnings enabled (`gcc -Wall`), validate all input, use a debugger, and dry-run the logic on paper before coding.

   ভুলগুলো কোন ধাপে ধরা পড়ে
   ![The compilation pipeline of a C program, from preprocessing through compiling and assembling to linking](images/c-compilation-gfg.png)

   *চার ধরনের ভুল — **Syntax error** (ব্যাকরণগত, কম্পাইলার ধরে ফেলে), **Linker error** (ফাংশন ঘোষিত কিন্তু সংজ্ঞায়িত নয়), **Runtime error** (চলার সময় — শূন্য দিয়ে ভাগ, ভুল পয়েন্টার) এবং **Logical error** (প্রোগ্রাম চলে, কিন্তু ভুল ফল দেয় — সবচেয়ে বিপজ্জনক, কারণ কেউ অভিযোগ করে না)। (Diagram: GeeksforGeeks, "Compiling a C Program: Behind the Scenes".)*

20. **উদাহরণসহ i++ and ++i এর মধ্যে পার্থক্য লিখুন। Nested if কী?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1082 (ET: N/A)]*

Answer:

    Part 1 — i++ vs ++i
    - `i++` (post-increment): the expression yields the OLD value, then `i` is incremented.
    - `++i` (pre-increment): `i` is incremented first, and the expression yields the NEW value.

    ```c
    int i = 5, a;
    a = i++;        // a = 5, i = 6
    
    int j = 5, b;
    b = ++j;        // b = 6, j = 6
    ```
    - In both cases the variable ends up at 6. Only the value handed to the expression differs.
    - As a standalone statement (`i++;`) the two are identical.

    Part 2 — Nested if
    - A nested `if` is an `if` statement written inside the body of another `if` or `else`. The inner condition is tested only when the outer one is true.

    ```c
    if (marks >= 40) {
        if (marks >= 80)
            printf("Grade A+");
        else if (marks >= 60)
            printf("Grade A");
        else
            printf("Grade B");
    }
    else {
        printf("Fail");
    }
    ```

    - Use it when a decision depends on a previous decision — here the grade is only worked out for a student who has already passed.
    - Caution: an `else` always binds to the nearest unmatched `if`, so braces should be used to make the intent explicit.

21. **(খ) C প্রোগ্রামিং ল্যাঙ্গুয়েজে Structure ও Union এর মধ্যে পার্থক্য কী? উদাহরণসহ লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1083 (ET: N/A)]*

Answer: The key difference is memory. A structure gives every member its own space, while a union makes all members share one space.

    | Point | Structure | Union |
    |---|---|---|
    | Keyword | `struct` | `union` |
    | Memory allocated | Sum of all members, plus padding | Size of the LARGEST member only |
    | Members holding a value | All at the same time | Only one at a time |
    | Writing to one member | Others are unaffected | Others are overwritten |
    | Initialisation | All members may be initialised | Only the first member can be initialised |
    | Use case | A record with several independent fields | Saving memory when only one field is needed at a time |

    Example
    ```c
    #include <stdio.h>

    struct S { int i; char c; float f; };
    union  U { int i; char c; float f; };

    int main(void) {
        printf("sizeof(struct S) = %zu\n", sizeof(struct S));  // 12 (4+1+3 padding+4)
        printf("sizeof(union U)  = %zu\n", sizeof(union U));   // 4  (largest member)

        union U u;
        u.i = 65;
        printf("u.i = %d\n", u.i);        // 65
        u.c = 'A';
        printf("u.i = %d\n", u.i);        // changed — same memory was overwritten
        return 0;
    }
    ```

    - In the union, writing `u.c` corrupts `u.i`, because both occupy the same bytes.
    - Unions are used in embedded systems and protocol parsing, where a field may hold one of several types depending on a separate tag.

   Structure বনাম Union
   ![C data types with structure and union shown among the user-defined types](images/c-data-types-gfg.webp)

   *সবচেয়ে বড় পার্থক্য **মেমরিতে**: `struct`-এর প্রতিটি সদস্যের জন্য আলাদা জায়গা বরাদ্দ হয় (মোট আকার = সব সদস্যের যোগফল), কিন্তু `union`-এর সব সদস্য **একই জায়গা ভাগ করে নেয়** (আকার = সবচেয়ে বড় সদস্যের আকার)। তাই union-এ একসঙ্গে কেবল **একটি** সদস্যের মানই বৈধ থাকে। (Diagram: GeeksforGeeks, "C Data Types".)*

22. **Which of the following is the correct order of evaluation?** *[BREB Assistant Hardware & Network Engineer 2019 compact it 1124 (ET: BREB)]*

Answer: The options were not printed with the question, so the standard C operator precedence order is given, from highest to lowest.

    | Level | Operators | Associativity |
    |---|---|---|
    | 1 | `()` `[]` `->` `.` | Left to right |
    | 2 | `!` `~` `++` `--` unary `+` `-` `*` `&` `sizeof` | Right to left |
    | 3 | `*` `/` `%` | Left to right |
    | 4 | `+` `-` | Left to right |
    | 5 | `<<` `>>` | Left to right |
    | 6 | `<` `<=` `>` `>=` | Left to right |
    | 7 | `==` `!=` | Left to right |
    | 8 | `&` then `^` then `\|` | Left to right |
    | 9 | `&&` | Left to right |
    | 10 | `\|\|` | Left to right |
    | 11 | `?:` | Right to left |
    | 12 | `=` `+=` `-=` and other assignments | Right to left |
    | 13 | `,` | Left to right |

    Common memory aid: BODMAS extended — brackets, unary, multiplicative, additive, shift, relational, equality, bitwise, logical, conditional, assignment, comma.

    - Example: `a = 2 + 3 * 4` gives 14, not 20, because `*` outranks `+`.
    - Example: `a && b || c` is `(a && b) || c`, because `&&` outranks `||`.
    - Important caution: precedence decides how an expression is GROUPED, not the ORDER in which operands are evaluated. The evaluation order of function arguments and of most operands is unspecified in C.

23. **(c) Is it possible to convert all if-else code into switch code block? Give an example.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1130-1131 (ET: N/A)]*

Answer: No. Not every `if-else` can be converted into a `switch`.

    Why not — the restrictions of switch
    - The controlling expression must be of integer or character type. Floating-point values and strings are not allowed.
    - Each `case` label must be a compile-time CONSTANT. Variables and expressions cannot be used.
    - Only equality is tested. Ranges and relational comparisons cannot be expressed directly.

    Example that CAN be converted — testing equality against constants
    ```c
    // if-else version
    if (day == 1) printf("Sunday");
    else if (day == 2) printf("Monday");
    else if (day == 3) printf("Tuesday");
    else printf("Invalid");

    // switch version
    switch (day) {
        case 1: printf("Sunday");  break;
        case 2: printf("Monday");  break;
        case 3: printf("Tuesday"); break;
        default: printf("Invalid");
    }
    ```

    Example that CANNOT be converted — a range test
    ```c
    if (marks >= 80)      printf("A+");
    else if (marks >= 70) printf("A");
    else if (marks >= 60) printf("A-");
    else                  printf("F");
    ```
    - A `switch` cannot express `marks >= 80`. A workaround is `switch (marks / 10)` with cases 10, 9, 8 and so on, but that only works because the ranges happen to be uniform.

    Other cases that cannot be converted
    - Conditions on `float` or `double` values.
    - Conditions comparing two variables, such as `if (a > b)`.
    - Conditions using `&&` or `||` between different variables.

    - Rule of thumb: `switch` suits a single variable compared against a fixed set of constants; `if-else` handles everything else.

24. **Using examples explain data types used in C language.** *[Multiple Ministry Assistant Programmer 2017 compact it 1231 (ET: N/A)]*

Answer: A data type tells the compiler what kind of value a variable holds and how much memory to reserve for it. C data types fall into three groups.

    (a) Primary (basic) data types
    ```c
    char grade = 'A';           // 1 byte,  −128 to 127
    int age = 25;               // 4 bytes, about ±2.1 billion
    float price = 99.50;        // 4 bytes, 6 decimal digits
    double pi = 3.14159265358;  // 8 bytes, 15 decimal digits
    void display(void);         // no value
    ```

    (b) Derived data types
    ```c
    int marks[5] = {80, 75, 90, 65, 88};   // array
    int *ptr = &age;                        // pointer
    int add(int a, int b);                  // function
    ```

    (c) User-defined data types
    ```c
    struct Student { int roll; char name[30]; };   // structure
    union Data { int i; float f; };                // union
    enum Day { SUN, MON, TUE };                    // enumeration
    typedef unsigned int uint;                     // type alias
    ```

    Modifiers that change size or range
    ```c
    short int s;        // 2 bytes
    long int l;         // 8 bytes on 64-bit Linux
    unsigned int u;     // 0 to 4,294,967,295
    ```

    - Actual sizes depend on the compiler and machine, so `sizeof()` should be used rather than assuming them.
    - Choosing the right type matters: using `int` where `char` suffices wastes memory, and using `float` where `double` is needed loses precision.

   The data types of C
   ![A classification chart of C data types, branching into primary types such as int, char, float and double, derived types such as array, pointer and function, and user-defined types such as structure, union and enum](images/c-data-types-gfg.webp)

   *Four families: **primary** (int, char, float, double, void), **derived** (array, pointer, function), **user-defined** (struct, union, enum, typedef) and the **void** type. Each primary type has size modifiers — short, long, signed, unsigned — which change its range, not its meaning. (Diagram: GeeksforGeeks, "C Data Types".)*

25. **Explain in details the different forms of looping statement in C language.** *[Multiple Ministry Assistant Programmer 2017 compact it 1233-1235 (ET: N/A)]*

Answer: A loop repeats a block of statements while a condition holds. C provides three loop statements.

    (a) for loop — used when the number of repetitions is known
    ```c
    for (initialization; condition; increment) {
        // statements
    }
    ```
    ```c
    for (i = 1; i <= 5; i++)
        printf("%d ", i);        // 1 2 3 4 5
    ```
    - All three parts sit in one line, which keeps counter-driven loops compact and readable.
    - Any part may be omitted; `for(;;)` is an infinite loop.

    (b) while loop — entry controlled, used when the count is not known in advance
    ```c
    while (condition) {
        // statements
    }
    ```
    ```c
    i = 1;
    while (i <= 5) { printf("%d ", i); i++; }
    ```
    - The condition is checked first, so the body may run zero times.
    - The programmer must remember to update the control variable inside the body, otherwise the loop never ends.

    (c) do-while loop — exit controlled, body always runs at least once
    ```c
    do {
        // statements
    } while (condition);
    ```
    ```c
    i = 1;
    do { printf("%d ", i); i++; } while (i <= 5);
    ```
    - Used for menus and input validation, where the prompt must appear at least once.
    - The semicolon after the closing `while` is mandatory.

    Comparison

    | Point | for | while | do-while |
    |---|---|---|---|
    | Control | Entry | Entry | Exit |
    | Minimum iterations | 0 | 0 | 1 |
    | Best when | Count is known | Count is unknown | Body must run once |
    | Init and update | In the header | Written separately | Written separately |

    Loop control statements
    - `break` — leaves the loop immediately.
    - `continue` — skips the rest of the current iteration and starts the next.
    - `goto` — jumps to a label; works but is discouraged.

    - Nested loops are loops inside loops, used for matrices and pattern printing. The inner loop completes fully for each single pass of the outer loop.

   The three loops
   ![The three looping constructs of C drawn as flowcharts: the for loop with its initialisation, condition and update, the while loop testing before the body, and the do-while loop testing after the body](images/c-loops-gfg.webp)

   ***for** — when the number of repetitions is known in advance; initialisation, condition and update sit together on one line. **while** — entry-controlled, tests **before** the body, so it may run **zero** times. **do-while** — exit-controlled, tests **after** the body, so it always runs **at least once**. (Diagram: GeeksforGeeks, "C Loops".)*


26. **Describe run time error vs compile time error.** *[RAKUB Assistant Network Engineer 05-06-2026]*

    Answer: Compile-time errors occur during the translation of source code into machine code before program execution, whereas run-time errors occur while the program is actively executing after successful compilation.

    | Feature | Compile-Time Error | Run-Time Error |
    |---|---|---|
    | Detection Time | Detected by compiler during compilation | Detected by OS or runtime environment during execution |
    | Cause | Syntax errors, semantic violations, missing semicolons, undeclared variables | Illegal operations like division by zero, null pointer dereference, out-of-bounds array access |
    | Program Execution | Prevents executable file from being generated | Executable is generated but crashes or terminates unexpectedly during run |
    | Detection Ease | Easy to detect and locate via compiler line numbers | Harder to detect; often depends on specific user inputs or dynamic states |
    | Prevention / Handling | Fix source code syntax and type mismatches | Input validation, exception handling (`try-catch`), defensive checks |

    - Example of Compile-Time Error:
      `int x = 10` (missing semicolon) or using an undeclared variable `y = 5;`.
    - Example of Run-Time Error:
      `int a = 10 / 0;` (division by zero) or accessing `arr[100]` on an array of size 10.

   Where each error is caught
   ![The stages of turning C source into an executable: preprocessing, compiling, assembling and linking, with the object and executable files produced along the way](images/c-compilation-gfg.png)

   *A **compile-time error** is caught by the compiler before any machine code exists — a missing semicolon, an undeclared variable, a type mismatch. A **run-time error** happens only while the finished program is executing — division by zero, dereferencing a null pointer, running off the end of an array. The first stops the build; the second crashes the user. (Diagram: GeeksforGeeks, "Compiling a C Program: Behind the Scenes".)*

## Flowcharts & Algorithms (16)

1. **Draw and clearly describe a step-by-step flowchart for a User Login system. Your login must include: Taking a Username and Password as input. Checking the database. If correct: Granting access. If wrong: Adding 1 to a failed attempt counter. Access denied and block the account if the counter reaches 3.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*

Answer:

   ```
                      +-----------+
                      |   START   |
                      +-----------+
                            |
                            v
                      +-------------+
                      |  count = 0  |
                      +-------------+
                            |
             +------------->|
             |              v
             |     /-------------------------/
             |    /  Read Username, Password /
             |   /-------------------------/
             |              |
             |              v
             |        .-------------------.
             |       /  Match found in     \
             |       \  the database ?     /
             |        '-------------------'
             |          |             |
             |      No  |             | Yes
             |          v             v
             |   +---------------+  +----------------+
             |   | count=count+1 |  | Grant access   |
             |   +---------------+  +----------------+
             |          |                    |
             |          v                    v
             |     .-----------.      +----------------+
             |    /  count>=3 ? \     | Reset count=0  |
             |    \             /     +----------------+
             |     '-----------'              |
             |       |       |                |
             |   No  |       | Yes            |
             |       v       v                |
             | /-----------/ +-------------+  |
             | / "Invalid" / | Block the   |  |
             | /-----------/ |  account    |  |
             |       |       +-------------+  |
             +-------+              |         |
                                    v         v
                                 +-----------------+
                                 |      STOP       |
                                 +-----------------+
   ```

   Step-by-step description
   - Step 1 — Start, and set the failed-attempt counter `count = 0`.
   - Step 2 — Read the username and password from the user.
   - Step 3 — Query the database for that username and compare the stored password.
   - Step 4 — If they match, grant access, reset the counter to 0 and stop.
   - Step 5 — If they do not match, increase `count` by 1.
   - Step 6 — If `count` has reached 3, block the account and stop.
   - Step 7 — Otherwise show an error message and go back to Step 2 for another attempt.

   - In a real system the password would never be compared in plain text; a salted hash of the entered password is compared with the stored hash.
   - The counter should be stored against the account in the database, not in memory, otherwise restarting the client resets it.

2. **Draw a Flow chart for print odd number for 1 to N.** *[BCC Assistant Programmer 18.10.2025 compact it 1442 (ET: BCC)]*

Answer:

   ```
            +-----------+
            |   START   |
            +-----------+
                  |
                  v
          /----------------/
         /    Read  N     /
        /----------------/
                  |
                  v
            +-----------+
            |   i = 1   |
            +-----------+
                  |
        +-------->|
        |         v
        |    .-----------.
        |   /  i <= N  ?  \---- No ----> +-----------+
        |   \             /              |   STOP    |
        |    '-----------'               +-----------+
        |         | Yes
        |         v
        |  /----------------/
        | /    Print  i    /
        |/----------------/
        |         |
        |         v
        |   +-----------+
        |   | i = i + 2 |
        |   +-----------+
        |         |
        +---------+
   ```

   Explanation
   - `i` starts at 1, the first odd number.
   - Each pass prints `i` and then adds 2, so only odd values are ever reached — no divisibility test is needed.
   - The loop ends as soon as `i` exceeds `N`.

   - For `N = 10` the output is `1 3 5 7 9`.
   - An alternative is `i = i + 1` with a check `if (i % 2 != 0)`, but stepping by 2 is half the work.

3. **১ থেকে ১০০ পর্যন্ত নাম্বার প্রদর্শনের ফ্লোচার্ট আক।** *[BTCL - JAM ( Technical) 05.04.2024 compact it 381 (ET: BUET)]*

Answer:

   ```
            +-----------+
            |   START   |
            +-----------+
                  |
                  v
            +-----------+
            |   i = 1   |
            +-----------+
                  |
        +-------->|
        |         v
        |    .-------------.
        |   /  i <= 100  ?  \---- No ----> +-----------+
        |   \               /              |   STOP    |
        |    '-------------'               +-----------+
        |         | Yes
        |         v
        |  /----------------/
        | /    Print  i    /
        |/----------------/
        |         |
        |         v
        |   +-----------+
        |   | i = i + 1 |
        |   +-----------+
        |         |
        +---------+
   ```

   Explanation
   - Initialise the counter `i` to 1.
   - Check whether `i` is still within 100. If not, stop.
   - Print `i`, increase it by 1, and go back to the check.
   - The loop body runs exactly 100 times.

   Equivalent C code
   ```c
   for (i = 1; i <= 100; i++)
       printf("%d ", i);
   ```

4. **দুইটি সংখ্যার গ.সা.গু নির্ণয়ের জন্য ফ্লোচার্ট অঙ্কন করুন ও অ্যালগরিদম লিখুন।** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 406 (ET: N/A)]*

Answer: GCD (HCF) is found by Euclid's algorithm, which repeatedly replaces the pair `(a, b)` with `(b, a mod b)`.

   Algorithm
   ```
   Step 1: Start
   Step 2: Read a and b
   Step 3: while b != 0 do
               r = a mod b
               a = b
               b = r
           end while
   Step 4: Print a as the GCD
   Step 5: Stop
   ```

   Flowchart
   ```
            +-----------+
            |   START   |
            +-----------+
                  |
                  v
         /--------------------/
        /   Read  a  and  b  /
       /--------------------/
                  |
        +-------->|
        |         v
        |    .--------------.
        |   /   b != 0  ?    \--- No ---> /------------------------/
        |   \                /           /  Print  a  as the GCD  /
        |    '--------------'           /------------------------/
        |         | Yes                            |
        |         v                                v
        |   +---------------+                +-----------+
        |   |  r = a mod b  |                |   STOP    |
        |   +---------------+                +-----------+
        |         |
        |         v
        |   +-----------+
        |   |   a = b   |
        |   +-----------+
        |         |
        |         v
        |   +-----------+
        |   |   b = r   |
        |   +-----------+
        |         |
        +---------+
   ```

   Dry run with a = 48, b = 18
   - `r = 48 mod 18 = 12` → a = 18, b = 12
   - `r = 18 mod 12 = 6` → a = 12, b = 6
   - `r = 12 mod 6 = 0` → a = 6, b = 0
   - Loop ends, GCD = `6`.

   - Euclid's rule works because `gcd(a, b) = gcd(b, a mod b)`, and the numbers shrink fast, giving `O(log(min(a,b)))`.

5. **Write Algorithm and flowchart to find odd numbers between 1 to n where n is a positive integer.** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 596 (ET: N/A)]*

Answer:

   Algorithm
   ```
   Step 1: Start
   Step 2: Read n
   Step 3: set i = 1
   Step 4: while i <= n do
               print i
               i = i + 2
           end while
   Step 5: Stop
   ```

   Flowchart
   ```
            +-----------+
            |   START   |
            +-----------+
                  |
                  v
          /----------------/
         /    Read  n     /
        /----------------/
                  |
                  v
            +-----------+
            |   i = 1   |
            +-----------+
                  |
        +-------->|
        |         v
        |    .-----------.
        |   /  i <= n  ?  \---- No ----> +-----------+
        |   \             /              |   STOP    |
        |    '-----------'               +-----------+
        |         | Yes
        |         v
        |  /----------------/
        | /    Print  i    /
        |/----------------/
        |         |
        |         v
        |   +-----------+
        |   | i = i + 2 |
        |   +-----------+
        |         |
        +---------+
   ```

   - Starting at 1 and stepping by 2 guarantees every value visited is odd.
   - For `n = 9` the output is `1 3 5 7 9`.
   - Time complexity `O(n/2)`, which simplifies to `O(n)`.

6. **Write Algorithm and flowchart for printing 1+3+5+ \dots + N.** *[NPCBL Junior Assistant Manager (ICT) 2022 compact it 643 (ET: BUET)]*

Answer:

   Algorithm
   ```
   Step 1: Start
   Step 2: Read N
   Step 3: set i = 1, sum = 0
   Step 4: while i <= N do
               sum = sum + i
               i = i + 2
           end while
   Step 5: Print sum
   Step 6: Stop
   ```

   Flowchart
   ```
            +-----------+
            |   START   |
            +-----------+
                  |
                  v
          /----------------/
         /    Read  N     /
        /----------------/
                  |
                  v
         +------------------+
         |  i = 1 , sum = 0 |
         +------------------+
                  |
        +-------->|
        |         v
        |    .-----------.
        |   /  i <= N  ?  \--- No ---> /----------------/
        |   \             /           /  Print  sum    /
        |    '-----------'           /----------------/
        |         | Yes                       |
        |         v                           v
        |  +-----------------+          +-----------+
        |  | sum = sum + i   |          |   STOP    |
        |  +-----------------+          +-----------+
        |         |
        |         v
        |   +-----------+
        |   | i = i + 2 |
        |   +-----------+
        |         |
        +---------+
   ```

   - For `N = 9`: `1 + 3 + 5 + 7 + 9 = 25`.
   - Useful property: the sum of the first `k` odd numbers is exactly `k²`. Here `k = 5`, so the sum is `5² = 25`.

7. **Write an Algorithm to check a number is Prime or not Prime.** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 656 (ET: N/A)]*

Answer:

   Algorithm
   ```
   Step 1: Start
   Step 2: Read n
   Step 3: if n < 2 then
               print "Not Prime" and go to Step 8
   Step 4: set i = 2, flag = 1
   Step 5: while i × i <= n do
               if n mod i = 0 then
                   set flag = 0
                   break
               i = i + 1
           end while
   Step 6: if flag = 1 then print "Prime"
   Step 7: else print "Not Prime"
   Step 8: Stop
   ```

   Flowchart
   ```
            +-----------+
            |   START   |
            +-----------+
                  |
                  v
          /----------------/
         /    Read  n     /
        /----------------/
                  |
                  v
             .-----------.
            /  n < 2  ?   \---- Yes ----------------+
            \             /                         |
             '-----------'                          |
                  | No                              |
                  v                                 |
         +--------------------+                     |
         |  i = 2 , flag = 1  |                     |
         +--------------------+                     |
                  |                                 |
        +-------->|                                 |
        |         v                                 |
        |    .---------------.                      |
        |   /  i * i <= n  ?  \--- No --+            |
        |   \                 /         |            |
        |    '---------------'          |            |
        |         | Yes                 |            |
        |         v                     |            |
        |    .---------------.          |            |
        |   /  n mod i = 0 ?  \-- Yes -->+           |
        |   \                 /    (flag = 0)        |
        |    '---------------'          |            |
        |         | No                  |            |
        |         v                     v            |
        |   +-----------+          .-----------.     |
        |   | i = i + 1 |         /  flag = 1 ? \    |
        |   +-----------+         \             /    |
        |         |                '-----------'     |
        +---------+                 |         |      |
                                Yes |         | No   |
                                    v         v      v
                         /-------------/   /----------------/
                        / Print PRIME /   / Print NOT PRIME/
                       /-------------/   /----------------/
                                |                 |
                                +--------+--------+
                                         v
                                   +-----------+
                                   |   STOP    |
                                   +-----------+
   ```

   - Testing divisors only up to `√n` is enough, because any factor larger than `√n` must pair with a smaller one already checked.
   - Time complexity `O(√n)`.

8. **Write down the algorithm and draw the flowchart of Quadratic equation.** *[CAAB Programmer 2022 compact it 722 (ET: N/A)]*

Answer: The roots of `ax² + bx + c = 0` come from `x = (−b ± √D) / 2a` where the discriminant `D = b² − 4ac`.

   Algorithm
   ```
   Step 1: Start
   Step 2: Read a, b, c
   Step 3: if a = 0 then print "Not a quadratic equation" and stop
   Step 4: D = b² − 4ac
   Step 5: if D > 0 then
               x1 = (−b + √D) / (2a)
               x2 = (−b − √D) / (2a)
               print "Real and distinct roots", x1, x2
   Step 6: else if D = 0 then
               x1 = −b / (2a)
               print "Real and equal roots", x1
   Step 7: else
               real = −b / (2a),  imag = √(−D) / (2a)
               print "Complex roots", real ± imag i
   Step 8: Stop
   ```

   Flowchart
   ```
            +-----------+
            |   START   |
            +-----------+
                  |
                  v
        /----------------------/
       /   Read  a , b , c    /
      /----------------------/
                  |
                  v
             .-----------.
            /  a = 0  ?   \--- Yes ---> /--------------------------/
            \             /            / Print "Not a quadratic"  /
             '-----------'            /--------------------------/
                  | No                            |
                  v                               |
        +----------------------+                  |
        |  D = b*b - 4*a*c     |                  |
        +----------------------+                  |
                  |                               |
                  v                               |
             .-----------.                        |
            /  D > 0  ?   \--- Yes --> /---------------------------/
            \             /           / Print two REAL DISTINCT   /
             '-----------'           / roots: (-b +- sqrt(D))/2a  /
                  | No              /---------------------------/
                  v                             |
             .-----------.                      |
            /  D = 0  ?   \--- Yes --> /---------------------------/
            \             /           / Print two REAL EQUAL      /
             '-----------'           / roots: -b / 2a             /
                  | No              /---------------------------/
                  v                             |
        /-------------------------------/       |
       / Print COMPLEX roots :          /       |
       /  -b/2a  +-  (sqrt(-D)/2a) i    /       |
      /-------------------------------/        |
                  |                             |
                  +--------------+--------------+
                                 v
                           +-----------+
                           |   STOP    |
                           +-----------+
   ```

   - Example: `a=1, b=-5, c=6` gives `D = 25 − 24 = 1 > 0`, so the roots are 3 and 2.

9. **Draw a flowchart and write algorithm for finding Factorial value of an integer number.** *[CAAB Assistant Maintenance Engineer (AME) 2022 compact it 723 (ET: N/A)]*

Answer:

   Algorithm
   ```
   Step 1: Start
   Step 2: Read n
   Step 3: if n < 0 then print "Not defined" and stop
   Step 4: set fact = 1, i = 1
   Step 5: while i <= n do
               fact = fact × i
               i = i + 1
           end while
   Step 6: Print fact
   Step 7: Stop
   ```

   Flowchart
   ```
            +-----------+
            |   START   |
            +-----------+
                  |
                  v
          /----------------/
         /    Read  n     /
        /----------------/
                  |
                  v
             .-----------.
            /  n < 0  ?   \--- Yes ---> /----------------------/
            \             /            / Print "Not defined"  /
             '-----------'            /----------------------/
                  | No                           |
                  v                              |
         +---------------------+                 |
         |  fact = 1 , i = 1   |                 |
         +---------------------+                 |
                  |                              |
        +-------->|                              |
        |         v                              |
        |    .-----------.                       |
        |   /  i <= n  ?  \--- No ---> /----------------/
        |   \             /           /  Print  fact   /
        |    '-----------'           /----------------/
        |         | Yes                      |          |
        |         v                          |          |
        |  +------------------+              |          |
        |  | fact = fact * i  |              |          |
        |  +------------------+              |          |
        |         |                          |          |
        |         v                          v          v
        |   +-----------+               +-----------------+
        |   | i = i + 1 |               |      STOP       |
        |   +-----------+               +-----------------+
        |         |
        +---------+
   ```

   - `fact` starts at 1 so that `0!` correctly returns 1 without a special case — the loop simply never runs.
   - For `n = 5` the value becomes `1 × 1 × 2 × 3 × 4 × 5 = 120`.
   - Time complexity `O(n)`.

10. **Draw a flowchart of the following series: 1+3+5+7+\dots+N** *[CAAB Assistant Programmer (AP) 2022 compact it 725 (ET: N/A)]*

Answer:

    ```
             +-----------+
             |   START   |
             +-----------+
                   |
                   v
           /----------------/
          /    Read  N     /
         /----------------/
                   |
                   v
          +------------------+
          |  i = 1 , sum = 0 |
          +------------------+
                   |
         +-------->|
         |         v
         |    .-----------.
         |   /  i <= N  ?  \--- No ---> /----------------/
         |   \             /           /  Print  sum    /
         |    '-----------'           /----------------/
         |         | Yes                       |
         |         v                           v
         |  +-----------------+          +-----------+
         |  | sum = sum + i   |          |   STOP    |
         |  +-----------------+          +-----------+
         |         |
         |         v
         |   +-----------+
         |   | i = i + 2 |
         |   +-----------+
         |         |
         +---------+
    ```

    Trace for N = 7

    | i | sum before | sum after | next i |
    |---|---|---|---|
    | 1 | 0 | 1 | 3 |
    | 3 | 1 | 4 | 5 |
    | 5 | 4 | 9 | 7 |
    | 7 | 9 | 16 | 9 → loop ends |

    - Result: `16`, which matches `k² = 4² = 16` for the first 4 odd numbers.

11. **(খ) Algorithm কি? Algorithm প্রকাশের তিনটি পদ্ধতির নাম লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 770 (ET: N/A)]*

Answer: An algorithm is a finite, ordered sequence of unambiguous steps that takes some input and produces the required output in a finite amount of time.

    Properties every algorithm must have
    - Input — zero or more inputs.
    - Output — at least one output.
    - Definiteness — every step is clear and unambiguous.
    - Finiteness — it terminates after a finite number of steps.
    - Effectiveness — every step is simple enough to be carried out.

    Three methods of expressing an algorithm
    - Natural language (step-form) — the steps written in plain English or Bangla, numbered Step 1, Step 2 and so on. Easy to read but can be imprecise.
    - Flowchart — a diagram using standard symbols: oval for start/stop, parallelogram for input/output, rectangle for process, diamond for decision, arrows for flow. Very easy to follow visually.
    - Pseudocode — a mix of programming structure and plain language. It is precise like code but not tied to any particular language, so it converts directly into a program.

12. **Three types of control statements and their graphical presentation using flowchart or flow graph.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1037-1038 (ET: BUET)]*

Answer: Control statements decide the order in which statements execute. There are three basic types.

    (a) Sequence — statements execute one after another
    ```
          +---------------+
          |  Statement 1  |
          +---------------+
                  |
                  v
          +---------------+
          |  Statement 2  |
          +---------------+
                  |
                  v
          +---------------+
          |  Statement 3  |
          +---------------+

          One after another, top to bottom. No branch, no loop.
    ```

    (b) Selection (branching) — one path is chosen based on a condition. In C: `if`, `if-else`, `switch`.
    ```
                    .-------------.
                   /  Condition ?  \
                   \               /
                    '-------------'
                     |           |
               True  |           |  False
                     v           v
          +------------------+ +------------------+
          | Statement block 1| | Statement block 2|
          +------------------+ +------------------+
                     |           |
                     +-----+-----+
                           v
                     +------------+
                     |  Continue  |
                     +------------+
    ```

    (c) Iteration (looping) — a block repeats while a condition holds. In C: `for`, `while`, `do-while`.
    ```
              +-------->  .-------------.
              |          /  Condition ?  \--- False ---> +--------------+
              |          \               /               |  Exit loop   |
              |           '-------------'                +--------------+
              |                | True
              |                v
              |        +---------------+
              |        |   Loop body   |
              |        +---------------+
              |                |
              +----------------+
    ```

    - Jump statements — `break`, `continue`, `goto` and `return` — are a fourth group that transfer control unconditionally.
    - The structured programming theorem states that any program can be written using only these three constructs, which is why `goto` is discouraged.

13. **(ক) Loop কী? প্রবাহচিত্রসহ এর গঠন ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1084 (ET: N/A)]*

Answer: A loop is a control structure that repeats a block of statements as long as a given condition remains true. It removes the need to write the same statements many times.

    Four parts of every loop
    - Initialization — set the control variable to its starting value.
    - Condition — tested before or after each pass; the loop continues while it is true.
    - Body — the statements that are repeated.
    - Update — change the control variable so the condition eventually becomes false.

    Entry-controlled loop (for, while) — condition tested first
    ```
             +-----------+
             |   START   |
             +-----------+
                   |
                   v
          +------------------+
          |  Initialization  |      e.g.  i = 1
          +------------------+
                   |
         +-------->|
         |         v
         |    .--------------.
         |   /  Condition ?   \--- False ---> +-----------+
         |   \                /               |   EXIT    |
         |    '--------------'                +-----------+
         |         | True
         |         v
         |  +---------------+
         |  |   Loop body   |
         |  +---------------+
         |         |
         |         v
         |   +-----------+
         |   |  Update   |            e.g.  i = i + 1
         |   +-----------+
         |         |
         +---------+

          The CONDITION is tested BEFORE the body, so the body
          may run ZERO times.   (while / for loop)
    ```

    Exit-controlled loop (do-while) — body runs first
    ```
             +-----------+
             |   START   |
             +-----------+
                   |
                   v
          +------------------+
          |  Initialization  |
          +------------------+
                   |
         +-------->|
         |         v
         |  +---------------+
         |  |   Loop body   |        <- runs FIRST, always
         |  +---------------+
         |         |
         |         v
         |   +-----------+
         |   |  Update   |
         |   +-----------+
         |         |
         |         v
         |    .--------------.
         |   /  Condition ?   \--- False ---> +-----------+
         |   \                /               |   EXIT    |
         |    '--------------'                +-----------+
         |         | True
         +---------+

          The CONDITION is tested AFTER the body, so the body
          always runs AT LEAST ONCE.   (do-while loop)
    ```

    - An entry-controlled loop may run zero times; an exit-controlled loop always runs at least once.
    - If the update step is missing or the condition never becomes false, the result is an infinite loop.

14. **Write a pesudcode that takes in one positive number only and returns the factor for that number.** *[Combined Bank Senior Officer (IT/ICT) 2019 compact it 1113 (ET: DU)]*

Answer:

    Pseudocode
    ```
    ALGORITHM FindFactors(n)
    Input : a positive integer n
    Output: all factors (divisors) of n

    Step 1: Start
    Step 2: Read n
    Step 3: if n <= 0 then
                print "Please enter a positive number"
                go to Step 7
    Step 4: set i = 1
    Step 5: while i <= n do
                if n mod i = 0 then
                    print i           // i divides n exactly
                i = i + 1
            end while
    Step 6: (all factors printed)
    Step 7: Stop
    ```

    C implementation
    ```c
    void printFactors(int n) {
        int i;
        if (n <= 0) { printf("Enter a positive number\n"); return; }
        printf("Factors of %d: ", n);
        for (i = 1; i <= n; i++)
            if (n % i == 0) printf("%d ", i);
    }
    ```

    - For `n = 12` the factors are `1 2 3 4 6 12`.
    - Time complexity `O(n)`. It can be reduced to `O(√n)` by looping to `√n` and printing both `i` and `n/i` for each divisor found.

15. **Write down the psudo-code that accepts i, n is integer and value as input, store all n integers in an array, called pairs and return all pairs where the summation of individual's pair=value.** *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 compact it 1165 (ET: N/A)]*

| Length: | Input | Output |
|---|---|---|
| Array | 5 | {1,5}, {7,-1} |
| Summation value: | 1 7 -1 5 -7 |  |
|  | 6 |  |

    Answer:

    Pseudocode — brute force, `O(n²)`
    ```
    ALGORITHM FindPairs(n, arr[], value)
    Input : n = number of elements, arr[] = the n integers, value = target sum
    Output: every pair of elements whose sum equals value

    Step 1: Start
    Step 2: Read n
    Step 3: for i = 0 to n-1
                read arr[i]
            end for
    Step 4: Read value
    Step 5: for i = 0 to n-2
                for j = i+1 to n-1
                    if arr[i] + arr[j] = value then
                        print "{", arr[i], ",", arr[j], "}"
                end for
            end for
    Step 6: Stop
    ```

    Verification with the sample data
    - Array = `1, 7, -1, 5, -7`, target value = `6`
    - `1 + 5 = 6` → pair `{1, 5}`
    - `7 + (-1) = 6` → pair `{7, -1}`
    - Output: `{1,5}, {7,-1}` — matching the expected output.

    Faster version using a hash set, `O(n)`
    ```
    create an empty set S
    for i = 0 to n-1
        complement = value - arr[i]
        if complement is in S then
            print "{", complement, ",", arr[i], "}"
        add arr[i] to S
    end for
    ```
    - Each element is checked against the set once, so the whole scan is linear at the cost of `O(n)` extra memory.

16. **Draw flowchart to input five positive numbers and sort them is ascending order.** *[Combined 3 Banks Assistant Programmer 2018 compact it 1199 (ET: N/A)]*

Answer: Bubble sort is used, since it is the easiest to draw as a flowchart.

    ```
             +-----------+
             |   START   |
             +-----------+
                   |
                   v
        /--------------------------------/
       /  Read 5 numbers into arr[0..4]  /
      /--------------------------------/
                   |
                   v
             +-----------+
             |   i = 0   |
             +-----------+
                   |
         +-------->|
         |         v
         |    .-----------.
         |   /  i < 4  ?   \--- No ---> /-----------------------/
         |   \             /           /  Print sorted array   /
         |    '-----------'           /-----------------------/
         |         | Yes                        |
         |         v                            v
         |   +-----------+                +-----------+
         |   |   j = 0   |                |   STOP    |
         |   +-----------+                +-----------+
         |         |
         |  +----->|
         |  |      v
         |  |  .---------------.
         |  | /  j < 4 - i  ?   \--- No ---+
         |  | \                 /          |
         |  |  '---------------'           |
         |  |      | Yes                   v
         |  |      v                 +-----------+
         |  | .---------------------.| i = i + 1 |
         |  |/ arr[j] > arr[j+1] ?   \+-----------+
         |  |\                       /     |
         |  | '---------------------'      |
         |  |   |              |           |
         |  |Yes|              | No        |
         |  |   v              |           |
         |  | +----------------------+     |
         |  | | Swap arr[j], arr[j+1]|     |
         |  | +----------------------+     |
         |  |   |              |           |
         |  |   +------+-------+           |
         |  |          v                   |
         |  |    +-----------+             |
         |  |    | j = j + 1 |             |
         |  |    +-----------+             |
         |  |          |                   |
         |  +----------+                   |
         |                                 |
         +---------------------------------+
    ```

    Explanation
    - The outer loop runs 4 times, since 5 elements need at most `n − 1` passes.
    - The inner loop compares each adjacent pair and swaps them when they are out of order.
    - The bound `4 - i` shrinks each pass, because after pass `i` the largest `i` elements are already in place at the end.

    - Example: `5 2 9 1 7` becomes `1 2 5 7 9`.
    - Time complexity `O(n²)`, space `O(1)`.

## String Manipulation & Algorithms (16)

1. **Write a C or Java program to convert string to integer without using any built-in function.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1362 (ET: BUET)]*

Answer: Walk through the string one character at a time. Each digit's numeric value is `ch - '0'`, and the running result is shifted left by multiplying by 10.

   ```c
   #include <stdio.h>

   int stringToInt(char str[]) {
       int i = 0, result = 0, sign = 1;

       if (str[0] == '-') { sign = -1; i = 1; }   // handle a leading minus
       else if (str[0] == '+') { i = 1; }

       for (; str[i] != '\0'; i++) {
           if (str[i] < '0' || str[i] > '9')
               return 0;                          // not a valid digit
           result = result * 10 + (str[i] - '0');
       }
       return sign * result;
   }

   int main(void) {
       char s[] = "-1234";
       printf("%d\n", stringToInt(s));            // -1234
       return 0;
   }
   ```

   Trace for `"1234"`
   - `'1' - '0' = 1` → result = 1
   - `'2' - '0' = 2` → result = 1×10 + 2 = 12
   - `'3'` → 12×10 + 3 = 123
   - `'4'` → 123×10 + 4 = 1234

   - Why `ch - '0'` works: ASCII digits are consecutive, `'0'` is 48 and `'9'` is 57, so subtracting `'0'` gives the numeric value.
   - Time complexity `O(n)`, space `O(1)`. This is essentially what the library `atoi()` does.

2. **Write a C program to check whether a string is a Palindrome.** *[BUET Assistant Programmer 21.06.2025 compact it 1433 (ET: BUET)]*

   Answer: Compare characters from **both ends moving inward**. If every pair matches, the string is a palindrome.

   ```c
      #include <stdio.h>
      #include <string.h>

      int isPalindrome(char str[]) {
          int left = 0, right = strlen(str) - 1;

          while (left < right) {
              if (str[left] != str[right])
                  return 0;                   /* mismatch -> not a palindrome */
              left++;
              right--;
          }
          return 1;                           /* every pair matched */
      }

      int main(void) {
          char str[100];
          printf("Enter a string: ");
          scanf("%s", str);

          if (isPalindrome(str))
              printf("\"%s\" IS a palindrome\n", str);
          else
              printf("\"%s\" is NOT a palindrome\n", str);

          return 0;
      }
   ```

   Dry run for `"madam"`
   ```
      index :  0  1  2  3  4
      chars :  m  a  d  a  m
               ^           ^
             left        right
   ```

   | Pass | left | right | str[left] | str[right] | Match? |
   |---|---|---|---|---|---|
   | 1 | 0 | 4 | `m` | `m` | ✓ |
   | 2 | 1 | 3 | `a` | `a` | ✓ |
   | 3 | 2 | 2 | `left < right` false → **stop** | | **palindrome** |

   Dry run for `"hello"`
   ```
      Pass 1 : left=0 'h' , right=4 'o'  ->  MISMATCH, return 0
   ```
   - Notice it stops at the **first** mismatch — it does not scan the whole string.

   **Why `left < right` and not `left != right`**
   ```
      ODD length  : the middle character has nothing to compare
                    against itself, and left meets right exactly.
      EVEN length : left and right CROSS without ever being equal,
                    so `left != right` would loop past the end.

      `left < right` handles both correctly.
   ```

   Making it case-insensitive and ignoring spaces
   ```c
      #include <ctype.h>
      while (left < right) {
          while (left < right && !isalnum(str[left]))  left++;
          while (left < right && !isalnum(str[right])) right--;
          if (tolower(str[left]) != tolower(str[right])) return 0;
          left++; right--;
      }
      /* now "A man, a plan, a canal: Panama" is a palindrome */
   ```

   Points to note
   - Complexity: **O(n)** time, **O(1)** space. The alternative — reverse the string and `strcmp` — also works but needs **O(n)** extra memory.
   - `scanf("%s", str)` stops at the first space. Use **`fgets(str, sizeof(str), stdin)`** to read a phrase.

   The array behind the string
   ![A string stored as consecutive characters in an array with a terminating null character](images/c-string-gfg.webp)

   *A palindrome check is just two indices walking towards each other — one from 0, one from `strlen(s) - 1` — comparing as they go. (Diagram: GeeksforGeeks, "Strings in C".)*

3. **Write a C program upper case to lower case conversion.** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 475 (ET: N/A)]*

   Answer: In ASCII a lowercase letter is exactly **32 more** than its uppercase counterpart.
   ```
      'A' = 65        'a' = 97        97 - 65 = 32
      'B' = 66        'b' = 98
      ...
      'Z' = 90        'z' = 122

      uppercase + 32  =  lowercase
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          char str[100];
          int i;

          printf("Enter a string: ");
          scanf("%s", str);

          for (i = 0; str[i] != '\0'; i++) {
              if (str[i] >= 'A' && str[i] <= 'Z')     /* only letters */
                  str[i] = str[i] + 32;               /* to lowercase */
          }

          printf("Lowercase: %s\n", str);
          return 0;
      }
   ```

   Dry run for `"HeLLo123"`

   | i | str[i] | Uppercase? | Becomes |
   |---|---|---|---|
   | 0 | `H` | Yes | `h` |
   | 1 | `e` | No | `e` |
   | 2 | `L` | Yes | `l` |
   | 3 | `L` | Yes | `l` |
   | 4 | `o` | No | `o` |
   | 5–7 | `1 2 3` | No | unchanged |

   ```
      Enter a string: HeLLo123
      Lowercase: hello123
   ```

   **Why the `if` test is essential**
   ```
      Without it, EVERY character gets 32 added :

         '1' (49) + 32  =  'Q' (81)      digits become letters
         '!' (33) + 32  =  'A' (65)      punctuation becomes letters

      The test makes sure only A-Z are touched.
   ```

   Using the library function instead
   ```c
      #include <ctype.h>
      for (i = 0; str[i] != '\0'; i++)
          str[i] = tolower(str[i]);     /* leaves non-letters alone */
   ```
   - `tolower()` already ignores anything that is not an uppercase letter, so no `if` is needed.

   The clearer arithmetic
   ```c
      str[i] = str[i] - 'A' + 'a';      /* same thing, but self-explanatory */
   ```
   - This says "take its position in the alphabet, and apply it to the lowercase alphabet" — far better than a bare `32`, which only works because ASCII happens to be laid out that way.

   Points to note
   - Complexity: **O(n)** time, **O(1)** space.
   - For the reverse direction, **subtract** 32: `if (str[i] >= 'a' && str[i] <= 'z') str[i] -= 32;` — or simply use `toupper()`.

4. **String reverse program but without without using the library function.** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 660 (ET: N/A)], [BREB Assistant Programmer 18.02.2023 compact it 468 (ET: N/A)]*

   Answer: Without library functions, the length must be found by hand and the characters swapped from the two ends inward.

   ```c
      #include <stdio.h>

      int main(void) {
          char str[100], temp;
          int len = 0, i;

          printf("Enter a string: ");
          scanf("%s", str);

          while (str[len] != '\0')          /* find the length - no strlen() */
              len++;

          for (i = 0; i < len / 2; i++) {   /* swap outer pairs inward */
              temp = str[i];
              str[i] = str[len - 1 - i];
              str[len - 1 - i] = temp;
          }

          printf("Reversed string: %s\n", str);
          return 0;
      }
   ```

   Dry run for `"HELLO"` (len = 5)
   ```
      index :  0  1  2  3  4
      chars :  H  E  L  L  O
   ```

   | i | Swap positions | Characters swapped | String after |
   |---|---|---|---|
   | 0 | 0 ↔ 4 | `H` ↔ `O` | `OELLH` |
   | 1 | 1 ↔ 3 | `E` ↔ `L` | `OLLEH` |
   | — | `i < 5/2 = 2` is false → **stop** | | `OLLEH` |

   ```
      Enter a string: HELLO
      Reversed string: OLLEH
   ```

   **Why the loop runs only to `len / 2`**
   ```
      Each pass swaps TWO characters, so n/2 passes cover all n.

      Running the loop all the way to len would swap every pair
      TWICE - putting the string back exactly as it started.

      With an ODD length, integer division drops the middle
      character, which is correct: it stays where it is.
   ```

   **How the length is found**
   ```
      Every C string ends with a hidden NULL character '\0' :

         'H' 'E' 'L' 'L' 'O' '\0'
                                ^ this is what stops the loop

      That terminator is why strlen() is O(n) and not O(1) -
      C does not store the length anywhere.
   ```

   Points to note
   - Complexity: **O(n)** time, **O(1)** space — the reversal happens **in place**, with only a single `temp` character.
   - A common mistake is writing `str[len - i]` instead of `str[len - 1 - i]`. The last valid index is `len − 1`; `str[len]` is the `'\0'` terminator.
   - The same two-pointer idea also checks a palindrome, without reversing anything.

5. **Write a C program to remove given character from string: Example input: programming and we want to remove: gram now output: proming without having the gram from string.** *[RPGCL Assistant Manager (ICT) 2022 compact it 652 (ET: BUET)]*

Answer: The example removes the substring `"gram"` from `"programming"`, leaving `"proming"`. So the task is substring removal.

   ```c
   #include <stdio.h>
   #include <string.h>

   void removeSubstring(char str[], char sub[]) {
       char *pos;
       int len = strlen(sub);

       while ((pos = strstr(str, sub)) != NULL) {   // find the substring
           // shift the tail left over the matched part
           strcpy(pos, pos + len);
       }
   }

   int main(void) {
       char str[100] = "programming";
       char sub[20]  = "gram";

       removeSubstring(str, sub);
       printf("Result: %s\n", str);       // proming
       return 0;
   }
   ```

   Version without any library function
   ```c
   void removeChars(char str[], char remove[]) {
       int i, j, k = 0;
       char result[100];
       int subLen = 0;
       while (remove[subLen] != '\0') subLen++;

       for (i = 0; str[i] != '\0'; ) {
           for (j = 0; j < subLen && str[i + j] == remove[j]; j++) ;
           if (j == subLen) i += subLen;          // match found, skip it
           else result[k++] = str[i++];
       }
       result[k] = '\0';
       for (i = 0; i <= k; i++) str[i] = result[i];
   }
   ```

   - `"programming"` minus `"gram"` gives `pro` + `ming` = `proming`.
   - The `while` loop in the first version removes every occurrence, not just the first.
   - Time complexity `O(n × m)` where `m` is the substring length.

6. **Write a program IPv4 IP validation from given IP with valid and not valid.** *[RPGCL Assistant Manager (ICT) 2022 compact it 653 (ET: BUET)]*

Answer: A valid IPv4 address has exactly four parts separated by dots, each part is a number from 0 to 255, and no part is empty or has extra leading zeros.

   ```c
   #include <stdio.h>
   #include <string.h>

   int isValidIPv4(char ip[]) {
       int i = 0, num = 0, dots = 0, digits = 0;

       if (ip[0] == '.' || ip[strlen(ip) - 1] == '.') return 0;

       for (i = 0; ip[i] != '\0'; i++) {
           if (ip[i] == '.') {
               if (digits == 0) return 0;         // empty part like "1..2.3"
               if (num > 255) return 0;
               dots++;
               num = 0;
               digits = 0;
           }
           else if (ip[i] >= '0' && ip[i] <= '9') {
               num = num * 10 + (ip[i] - '0');
               digits++;
               if (digits > 3) return 0;
           }
           else {
               return 0;                          // any other character
           }
       }
       if (dots != 3 || digits == 0 || num > 255) return 0;
       return 1;
   }

   int main(void) {
       char ip[50];
       printf("Enter an IP address: ");
       scanf("%s", ip);
       printf("%s is %s\n", ip, isValidIPv4(ip) ? "Valid" : "Not Valid");
       return 0;
   }
   ```

   Test cases

   | Input | Result | Reason |
   |---|---|---|
   | 192.168.1.1 | Valid | four parts, all 0-255 |
   | 255.255.255.255 | Valid | maximum allowed |
   | 256.1.1.1 | Not Valid | 256 exceeds 255 |
   | 192.168.1 | Not Valid | only 2 dots |
   | 192.168.1.1.1 | Not Valid | 4 dots |
   | 192.168.a.1 | Not Valid | non-digit character |

   - Time complexity `O(n)` where `n` is the length of the string.

7. **Find occurrence of a Character in a string. String: Bangladesh is a big country. Sample Input: b, Output: 2 times Sample Input p, Output: Not foud this letter** *[BKSP Assistant Programmer 03.12.2022 compact it 729 (ET: N/A)]*

   Answer: The sample output shows the search is **case-insensitive** — searching for `'b'` matches both the capital `B` of "Bangladesh" and the small `b` of "big", which is why the answer is 2.

   ```c
      #include <stdio.h>
      #include <ctype.h>

      int main(void) {
          char str[] = "Bangladesh is a big country";
          char ch;
          int i, count = 0;

          printf("Enter a character to search: ");
          scanf(" %c", &ch);                   /* note the leading space */

          for (i = 0; str[i] != '\0'; i++) {
              if (tolower(str[i]) == tolower(ch))     /* case-insensitive */
                  count++;
          }

          if (count > 0)
              printf("%d times\n", count);
          else
              printf("Not found this letter\n");

          return 0;
      }
   ```

   Checking against the samples
   ```
      String : "Bangladesh is a big country"
                ^                 ^
                B                 b

      Input 'b'  ->  2 times              ✓ matches the sample
      Input 'p'  ->  Not found this letter ✓ matches the sample
   ```

   A few more searches

   | Character | Occurrences | Where |
   |---|---|---|
   | `b` / `B` | **2** | **B**angladesh, **b**ig |
   | `a` | 3 | B**a**nglades**h**… (Bangladesh ×2, "a") |
   | `n` | 3 | Ba**n**gladesh, cou**n**try… |
   | `p` | **0** | "Not found this letter" |

   **The space in `scanf(" %c", &ch)`**
   ```
      Without the leading space, scanf reads the NEWLINE left
      behind by the previous input, and `ch` becomes '\n'.

      The space tells scanf to SKIP all whitespace first.
      This is one of the most common beginner bugs in C.
   ```

   For a **case-sensitive** count instead
   ```c
      if (str[i] == ch) count++;        /* 'b' would then give 1 */
   ```
   - Which behaviour is wanted depends on the question. Here the sample output settles it: 2 means case-insensitive.

   Points to note
   - Complexity: **O(n)** time, **O(1)** space — one pass through the string.
   - `tolower()` comes from **`<ctype.h>`** and leaves non-letters unchanged, so it is safe to apply to every character.

8. **What is the purpose of '\0' character in C?** *[BCC CA Monitoring System Project 2021 compact it 830 (ET: N/A)]*

Answer: `'\0'` is the null character, and its purpose is to mark the END of a string in C.

   - C has no separate string type. A string is just a `char` array, and `'\0'` is what tells every string function where the data stops.
   - Its ASCII value is 0, and it is written as `'\0'` — a single character, not two.
   - Functions like `strlen()`, `printf("%s")`, `strcpy()` and `strcmp()` all keep reading until they hit `'\0'`.

   Consequence for array sizing
   - An `n`-character string needs an array of at least `n + 1` bytes.
   - `char s[] = "Hello";` occupies 6 bytes — `H e l l o \0` — even though `strlen(s)` returns 5.

   What happens without it
   - Reading past the end of the array continues into unrelated memory until a zero byte happens to appear, producing garbage output or a crash.

   Do not confuse three similar things

   | Symbol | Meaning | Value |
   |---|---|---|
   | `'\0'` | Null character, string terminator | 0 |
   | `'0'` | The digit character zero | 48 |
   | `NULL` | Null pointer constant | `((void*)0)` |

   Why the null character matters
   ![A C string stored as an array of characters ending with the null character backslash zero, which marks where the string stops](images/c-string-gfg.webp)

   *C has no string type — a string is just a `char` array, and `'\0'` is the **only** marker of where it ends. Every library function (`strlen`, `strcpy`, `printf("%s")`) walks forward until it meets that byte. This is why `char s[5] = "hello";` is a bug: there is no room for the terminator, and the functions run off the end. (Diagram: GeeksforGeeks, "Strings in C".)*

9. **(c) Write down a program to find length of a string without using any library function.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 892 (ET: N/A)]*

   Answer: Count characters until the **null terminator** `'\0'` is reached.

   ```c
      #include <stdio.h>

      int stringLength(char str[]) {
          int count = 0;
          while (str[count] != '\0')       /* stop at the terminator */
              count++;
          return count;
      }

      int main(void) {
          char str[100];
          printf("Enter a string: ");
          scanf("%s", str);
          printf("Length = %d\n", stringLength(str));
          return 0;
      }
   ```

   Dry run for `"HELLO"`
   ```
      memory :  'H'  'E'  'L'  'L'  'O'  '\0'
      index  :   0    1    2    3    4     5
                                           ^
                                   the loop stops here
   ```

   | count | str[count] | Is it `'\0'`? | Action |
   |---|---|---|---|
   | 0 | `H` | No | count → 1 |
   | 1 | `E` | No | count → 2 |
   | 2 | `L` | No | count → 3 |
   | 3 | `L` | No | count → 4 |
   | 4 | `O` | No | count → 5 |
   | 5 | `\0` | **Yes** | **return 5** |

   ```
      Enter a string: HELLO
      Length = 5
   ```

   **What the null terminator actually is**
   ```
      C does NOT store a string's length anywhere. Instead,
      every string ends with a hidden character '\0' (value 0).

      That single convention explains a great deal of C :

      - strlen() is O(n), not O(1) - it must walk to the end
      - a char[6] is needed to hold "HELLO" (5 + the '\0')
      - forgetting the terminator makes functions read past
        the end of the array - a classic buffer overrun
   ```

   The pointer version
   ```c
      int stringLength(char *str) {
          char *p = str;
          while (*p) p++;          /* walk to the terminator */
          return p - str;          /* pointer difference = length */
      }
   ```

   Points to note
   - Complexity: **O(n)** time, **O(1)** space.
   - The library equivalent is **`strlen()`** from `<string.h>`, which returns a `size_t` — printed with `%zu`, not `%d`.
   - `while (str[count] != '\0')` can be written simply as `while (str[count])`, since `'\0'` is zero and therefore false.

   What strlen is really doing
   ![A character array holding a string, terminated by the null character, with the index of each character marked](images/c-string-gfg.webp)

   *Counting the length means walking from index 0 until `str[i] == '\0'` and returning `i`. The terminator itself is **not** counted, which is why a string of n characters needs an array of n+1 bytes. (Diagram: GeeksforGeeks, "Strings in C".)*

10. **Write a program to read a character “lower case ” and convert it into upper case.** *[BAUST Assistant Programmer 2021 compact it 918-919 (ET: N/A)]*

   Answer: In ASCII an uppercase letter is exactly **32 less** than its lowercase counterpart.
   ```
      'a' = 97        'A' = 65        97 - 65 = 32
      'z' = 122       'Z' = 90

      lowercase - 32  =  uppercase
   ```

   ```c
      #include <stdio.h>

      int main(void) {
          char ch;

          printf("Enter a lowercase character: ");
          scanf(" %c", &ch);                  /* note the leading space */

          if (ch >= 'a' && ch <= 'z') {
              ch = ch - 32;                   /* convert to uppercase */
              printf("Uppercase: %c\n", ch);
          }
          else {
              printf("Not a lowercase letter\n");
          }

          return 0;
      }
   ```

   Sample runs
   ```
      Enter a lowercase character: g
      Uppercase: G                    ('g' = 103 , 103 - 32 = 71 = 'G')

      Enter a lowercase character: K
      Not a lowercase letter

      Enter a lowercase character: 5
      Not a lowercase letter
   ```

   **The leading space in `scanf(" %c", &ch)`**
   ```
      Without it, scanf picks up the NEWLINE character left in
      the input buffer by a previous read, and ch becomes '\n'.

      The space tells scanf "skip any whitespace first".
      This is one of the most common beginner bugs in C, and
      it affects %c only - %d and %s skip whitespace already.
   ```

   The clearer arithmetic
   ```c
      ch = ch - 'a' + 'A';       /* same result, self-explanatory */
   ```
   - This says "find its position in the lowercase alphabet, then apply that position to the uppercase alphabet" — far better than a bare `32`, which only works because of how ASCII happens to be arranged.

   The library version
   ```c
      #include <ctype.h>
      printf("Uppercase: %c\n", toupper(ch));    /* leaves non-letters alone */
   ```

   Points to note
   - Complexity: **O(1)** — a single subtraction.
   - To convert a whole **string**, loop over it: `for (i = 0; s[i]; i++) s[i] = toupper(s[i]);`
   - For the opposite direction, **add** 32, or use `tolower()`.

11. **Given a IPv4 address string, write C/C++/JAVA code to show the class the IP address belongs to.** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 923-924 (ET: CTI)]*
   Sample Input: 192.168.0.0
   Sample Output: Class C

   Answer: The class is decided entirely by the FIRST octet.

   | Class | First octet range | Purpose |
   |---|---|---|
   | A | 1 – 126 | Very large networks |
   | B | 128 – 191 | Medium networks |
   | C | 192 – 223 | Small networks |
   | D | 224 – 239 | Multicast |
   | E | 240 – 255 | Reserved / experimental |

   ```c
   #include <stdio.h>

   int main(void) {
       char ip[20];
       int a, b, c, d;

       printf("Enter IPv4 address: ");
       scanf("%s", ip);
       sscanf(ip, "%d.%d.%d.%d", &a, &b, &c, &d);

       if      (a >= 1   && a <= 126) printf("Class A\n");
       else if (a == 127)             printf("Loopback address\n");
       else if (a >= 128 && a <= 191) printf("Class B\n");
       else if (a >= 192 && a <= 223) printf("Class C\n");
       else if (a >= 224 && a <= 239) printf("Class D (Multicast)\n");
       else if (a >= 240 && a <= 255) printf("Class E (Reserved)\n");
       else                           printf("Invalid IP address\n");
       return 0;
   }
   ```

   - For `192.168.0.0` the first octet is 192, which falls in 192–223, so the output is `Class C` — matching the sample.
   - 127.x.x.x is excluded from Class A because it is reserved for loopback (`127.0.0.1` is localhost).
   - `sscanf` parses the four octets out of the string in one call.

12. **(b) Write down a C function to sort a list of strings in alphabetic order.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1130-1131 (ET: N/A)]*

Answer: Strings are compared with `strcmp()` and swapped with `strcpy()`, because `=` does not work on C strings.

    ```c
    #include <stdio.h>
    #include <string.h>

    void sortStrings(char list[][30], int n) {
        char temp[30];
        int i, j;

        for (i = 0; i < n - 1; i++)
            for (j = 0; j < n - 1 - i; j++)
                if (strcmp(list[j], list[j + 1]) > 0) {   // out of order
                    strcpy(temp, list[j]);
                    strcpy(list[j], list[j + 1]);
                    strcpy(list[j + 1], temp);
                }
    }

    int main(void) {
        char names[5][30] = {"Rahim", "Abul", "Karim", "Babu", "Salam"};
        int i;

        sortStrings(names, 5);

        for (i = 0; i < 5; i++)
            printf("%s\n", names[i]);
        return 0;
    }
    ```

    Output
    ```
    Abul
    Babu
    Karim
    Rahim
    Salam
    ```

    - `strcmp(a, b)` returns a positive value when `a` should come after `b`, which is exactly the swap condition.
    - Comparison is by ASCII value, so all uppercase letters sort before all lowercase ones. Use `strcasecmp()` for case-insensitive ordering.
    - Time complexity `O(n² × L)` where `L` is the average string length.

13. **(a) Write an algorithm to find Palindrome number.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1140 (ET: N/A)]*

   Answer: A **palindrome number** reads the same forwards and backwards — 121, 1331, 12321, 7.

   **Algorithm**
   ```
      Step 1: Start
      Step 2: Read n
      Step 3: set original = n , reversed = 0
      Step 4: while n != 0 do
                   remainder = n mod 10
                   reversed  = reversed x 10 + remainder
                   n         = n / 10
              end while
      Step 5: if original = reversed then
                   print "Palindrome"
              else
                   print "Not a palindrome"
      Step 6: Stop
   ```

   **Why `original` must be saved first**
   ```
      The loop DESTROYS n by dividing it down to 0.
      Without a saved copy there is nothing left to compare
      the reversed value against.
   ```

   Dry run for `n = 121`

   | Pass | n | remainder | reversed = rev×10 + r | n = n/10 |
   |---|---|---|---|---|
   | start | 121 | — | **0** | — |
   | 1 | 121 | 1 | 0×10 + 1 = **1** | 12 |
   | 2 | 12 | 2 | 1×10 + 2 = **12** | 1 |
   | 3 | 1 | 1 | 12×10 + 1 = **121** | 0 → stop |

   ```
      original = 121 , reversed = 121   ->  PALINDROME
   ```

   Dry run for `n = 123`
   ```
      reversed builds up as 3 -> 32 -> 321
      original = 123 , reversed = 321   ->  NOT a palindrome
   ```

   The program
   ```c
      #include <stdio.h>

      int main(void) {
          int n, original, reversed = 0, remainder;

          printf("Enter a number: ");
          scanf("%d", &n);
          original = n;                    /* save a copy */

          while (n != 0) {
              remainder = n % 10;
              reversed = reversed * 10 + remainder;
              n /= 10;
          }

          if (original == reversed)
              printf("%d is a palindrome\n", original);
          else
              printf("%d is NOT a palindrome\n", original);

          return 0;
      }
   ```

   A few examples

   | Number | Reversed | Palindrome? |
   |---|---|---|
   | 121 | 121 | **Yes** |
   | 1331 | 1331 | **Yes** |
   | 7 | 7 | **Yes** (single digit) |
   | 123 | 321 | No |
   | 10 | 1 | No |

   Points to note
   - Complexity: **O(d)** time where d is the digit count, **O(1)** space.
   - **Negative numbers are never palindromes** under this definition, because the minus sign is at the front only. A careful program rejects them first.
   - A **string** palindrome is checked differently and more cheaply — two pointers moving inward, with no reversal needed at all.

14. **Check string str2 is superscript of string str1.** *[NESCO Manager (Software) 2018 compact it 1209-1210 (ET: N/A)]*

| Input | Output |
|---|---|
| str1=x str2=x^x | Yes |
| str1=x str2=x^2 | No |

    Answer: From the sample data, `str2` is a "superscript" of `str1` only when `str2` has the exact form `str1 ^ str1` — that is, the base and the exponent are both `str1`.

    - `str1 = "x"`, `str2 = "x^x"` → base `x` and exponent `x` both equal `str1` → Yes.
    - `str1 = "x"`, `str2 = "x^2"` → exponent is `2`, not `x` → No.

    ```c
    #include <stdio.h>
    #include <string.h>

    int isSuperscript(char str1[], char str2[]) {
        char expected[200];

        // build the expected pattern:  str1 + "^" + str1
        strcpy(expected, str1);
        strcat(expected, "^");
        strcat(expected, str1);

        return (strcmp(str2, expected) == 0);
    }

    int main(void) {
        printf("%s\n", isSuperscript("x", "x^x") ? "Yes" : "No");   // Yes
        printf("%s\n", isSuperscript("x", "x^2") ? "Yes" : "No");   // No
        return 0;
    }
    ```

    Version that splits at the caret instead of building a pattern
    ```c
    int isSuperscript2(char str1[], char str2[]) {
        char *caret = strchr(str2, '^');
        if (caret == NULL) return 0;                 // no caret at all
        *caret = '\0';                               // split into base and exponent
        int ok = (strcmp(str2, str1) == 0) && (strcmp(caret + 1, str1) == 0);
        *caret = '^';                                // restore the string
        return ok;
    }
    ```

    - Time complexity `O(n)`, space `O(n)` for the pattern buffer.
    - Note: the question wording is ambiguous and only two sample cases were given, so this reading is inferred from them.

15. **String - Find frequency of each character.** *[Huo Academy Coding Practice Set habib collection 60 (ET: N/A)]*

Answer:

   ```c
   #include <stdio.h>
   #include <string.h>

   int main(void) {
       char str[200];
       int freq[256] = {0};          // one slot per ASCII code
       int i;

       printf("Enter a string: ");
       fgets(str, sizeof(str), stdin);

       for (i = 0; str[i] != '\0'; i++) {
           if (str[i] == '\n') continue;            // ignore the newline fgets keeps
           freq[(unsigned char)str[i]]++;
       }

       printf("Character  Frequency\n");
       for (i = 0; i < 256; i++)
           if (freq[i] > 0)
               printf("   %c       %d\n", i, freq[i]);

       return 0;
   }
   ```

   Sample run
   ```
   Enter a string: programming
   Character  Frequency
      a       1
      g       2
      i       1
      m       2
      n       1
      o       1
      p       1
      r       2
   ```

   - This is the counting / hashing technique: the character itself is used as the array index, so `freq['a']` is `freq[97]`. One pass over the string is enough → O(n) time and O(1) extra space (a fixed 256-slot table).
   - The cast `(unsigned char)` matters. `char` is signed on most compilers, so a byte above 127 becomes negative and `freq[-56]++` writes outside the array — undefined behaviour.
   - Printing in index order gives the characters sorted alphabetically for free.
   - To make the count case-insensitive, fold the case first with `tolower(str[i])` from `<ctype.h>`.

16. **Write a function that takes a string as input and changes each alphabetic character to the next character. Non-alphabetic characters should remain unchanged while maintaining case sensitivity. Also mention the time complexity of your solution.** *[ICB Securities Trading Company Limited Assistant Programmer 27.06.2026 debug it (ET: N/A)]*

   Answer:

   ```c
      #include <stdio.h>

      void shiftChars(char *str) {
          for (int i = 0; str[i] != '\0'; i++) {
              char c = str[i];
              if (c >= 'a' && c <= 'z')
                  str[i] = (c == 'z') ? 'a' : c + 1;    /* wrap z -> a */
              else if (c >= 'A' && c <= 'Z')
                  str[i] = (c == 'Z') ? 'A' : c + 1;    /* wrap Z -> A */
              /* non-alphabetic characters are left untouched */
          }
      }

      int main(void) {
          char str[200];
          printf("Enter a string: ");
          fgets(str, sizeof(str), stdin);

          shiftChars(str);
          printf("Shifted: %s", str);
          return 0;
      }
   ```

   Worked example
   ```
      Input  :  Hello, World! xyz XYZ 123
      Output :  Ifmmp, Xpsme! yza YZA 123
   ```

   | Character | Category | Becomes | Why |
   |---|---|---|---|
   | `H` | uppercase | `I` | `H` + 1 |
   | `e` | lowercase | `f` | `e` + 1 |
   | `,` | other | `,` | unchanged |
   | `z` | lowercase, last | **`a`** | wraps around |
   | `Z` | uppercase, last | **`A`** | wraps around |
   | `1` | digit | `1` | unchanged |

   **The three requirements, each handled by one piece of code**
   ```
      1. "changes each alphabetic character to the next"
             ->   c + 1

      2. "maintaining case sensitivity"
             ->   two SEPARATE ranges, a-z and A-Z, so that
                  'z' wraps to 'a' and not to 'A'

      3. "non-alphabetic characters remain unchanged"
             ->   no `else` branch at all - anything that
                  matches neither range is simply skipped
   ```

   **Why the wrap-around matters**
   ```
      Without the z -> a check :

         'z' is 122 ,  122 + 1 = 123 = '{'

      The string would gain a brace instead of a letter.
      The same applies to 'Z' (90) becoming '[' (91).
   ```

   A shorter form using modulo
   ```c
      if (c >= 'a' && c <= 'z') str[i] = 'a' + (c - 'a' + 1) % 26;
      if (c >= 'A' && c <= 'Z') str[i] = 'A' + (c - 'A' + 1) % 26;
   ```
   - Generalises immediately to a **Caesar cipher** with any shift: replace the `1` with `k`.

   **Time complexity**
   ```
      Time  : O(n)   - each character is visited exactly once,
                       and the work per character is constant
      Space : O(1)   - the string is modified IN PLACE;
                       no extra array is allocated
   ```

   Points to note
   - `fgets` is used instead of `scanf("%s")` because the string may contain **spaces**, which `scanf("%s")` would cut at.
   - This is exactly a **Caesar cipher with shift 1**. Shift 13 gives ROT13, which is its own inverse.

## Formula-Based Series (Practice) (5)

1. **Sum of Cubes — find the sum of the series $1^3 + 2^3 + 3^3 + \dots\dots\dots\dots + n^3$ using its closed-form formula.** *[Huo Academy Coding Practice Set habib collection 25 (ET: N/A)]*

Answer:

   ```c
   #include <stdio.h>

   int main(void) {
       int n, i;
       long loop_sum = 0, formula_sum;

       printf("Enter value of n: ");
       scanf("%d", &n);

       /* method 1 - loop, O(n) */
       for (i = 1; i <= n; i++)
           loop_sum += (long)i * i * i;

       /* method 2 - closed form, O(1) */
       formula_sum = ((long)n * (n + 1) / 2) * ((long)n * (n + 1) / 2);

       printf("By loop    = %ld\n", loop_sum);
       printf("By formula = %ld\n", formula_sum);
       return 0;
   }
   ```

   - Formula: `1³ + 2³ + … + n³ = [n(n+1)/2]²`
   - Notice that this is exactly the square of the sum of the first n natural numbers, i.e. `(1+2+…+n)²`.
   - n = 4 → 1 + 8 + 27 + 64 = 100, and [4×5/2]² = 10² = 100 ✓
   - The formula answers in O(1) while the loop needs O(n).
   - Divide before squaring (`n(n+1)/2` first) to keep the intermediate value small; `n(n+1)` is always even so the division is exact and no precision is lost.

2. **Geometric Progression (GP) — find the sum of a geometric series using its closed-form formula.** *[Huo Academy Coding Practice Set habib collection 28 (ET: N/A)]*

Answer:

   ```c
   #include <stdio.h>
   #include <math.h>

   int main(void) {
       double a, r, sum;
       int n, i;

       printf("Enter first term a, common ratio r and number of terms n: ");
       scanf("%lf %lf %d", &a, &r, &n);

       if (r == 1.0)
           sum = a * n;                              // special case, formula divides by zero
       else
           sum = a * (pow(r, n) - 1) / (r - 1);      // closed form

       printf("Sum of %d terms = %.6lf\n", n, sum);

       /* verification by loop */
       double t = a, loop = 0;
       for (i = 0; i < n; i++) { loop += t; t *= r; }
       printf("By loop        = %.6lf\n", loop);

       return 0;
   }
   ```

   - A GP multiplies by a fixed ratio each step: `a, ar, ar², ar³, …`
   - Formula: `Sₙ = a(rⁿ − 1) / (r − 1)` for r ≠ 1, and `Sₙ = a·n` when r = 1.
   - a = 2, r = 3, n = 4 → 2 + 6 + 18 + 54 = 80, and 2(81−1)/(3−1) = 160/2 = 80 ✓
   - Infinite GP: when |r| < 1 the series converges to `S∞ = a / (1 − r)`.
   - The `r == 1.0` guard is essential — without it the program divides by zero. This is the case examiners look for.
   - Compile with `-lm` on Linux/Mac because `pow()` lives in the math library.

3. **Arithmetic Progression (AP) — find the sum of an arithmetic series using its closed-form formula.** *[Huo Academy Coding Practice Set habib collection 29 (ET: N/A)]*

Answer:

   ```c
   #include <stdio.h>

   int main(void) {
       double a, d, last, sum;
       int n, i;

       printf("Enter first term a, common difference d and number of terms n: ");
       scanf("%lf %lf %d", &a, &d, &n);

       last = a + (n - 1) * d;            // nth term
       sum  = n / 2.0 * (2 * a + (n - 1) * d);

       printf("nth term = %.2lf\n", last);
       printf("Sum      = %.2lf\n", sum);

       /* verification by loop */
       double t = a, loop = 0;
       for (i = 0; i < n; i++) { loop += t; t += d; }
       printf("By loop  = %.2lf\n", loop);

       return 0;
   }
   ```

   - An AP adds a fixed difference each step: `a, a+d, a+2d, a+3d, …`
   - nth term: `aₙ = a + (n−1)d`
   - Sum: `Sₙ = n/2 × [2a + (n−1)d]`, which can also be written `Sₙ = n/2 × (first term + last term)`.
   - a = 3, d = 2, n = 5 → 3 + 5 + 7 + 9 + 11 = 35, and 5/2 × (3 + 11) = 2.5 × 14 = 35 ✓
   - Write `n / 2.0` and not `n / 2`. With two `int` operands C truncates, so n = 5 would give 2 instead of 2.5 and the answer would be wrong.
   - The familiar `1 + 2 + … + n = n(n+1)/2` is just this formula with a = 1 and d = 1.

4. **Factorial Sum — find the sum of the series $1! + 2! + 3! + \dots\dots\dots\dots + n!$** *[Huo Academy Coding Practice Set habib collection 30 (ET: N/A)]*

Answer:

   ```c
   #include <stdio.h>

   int main(void) {
       int n, i;
       unsigned long long fact = 1, sum = 0;

       printf("Enter value of n: ");
       scanf("%d", &n);

       for (i = 1; i <= n; i++) {
           fact *= i;              // reuse the previous factorial: i! = (i-1)! x i
           sum  += fact;
       }

       printf("Sum of factorials = %llu\n", sum);
       return 0;
   }
   ```

   - There is no closed-form formula for this series, so it must be computed term by term.
   - The efficient trick is to carry the factorial forward instead of recomputing it: since `i! = (i−1)! × i`, one multiplication per term is enough. The whole program is O(n). Calling a `factorial()` function inside the loop would make it O(n²).
   - n = 5 → 1 + 2 + 6 + 24 + 120 = 153
   - Factorials overflow fast. `unsigned long long` (64-bit) holds up to 20!; plain `int` overflows already at 13!. Beyond that, big-integer arithmetic with an array of digits is needed.

5. **Fibonacci Series Sum — find the sum of the first n terms of the Fibonacci series.** *[Huo Academy Coding Practice Set habib collection 31 (ET: N/A)]*

Answer:

   ```c
   #include <stdio.h>

   int main(void) {
       int n, i;
       long long a = 1, b = 1, next, sum = 0;

       printf("Enter number of terms: ");
       scanf("%d", &n);

       for (i = 1; i <= n; i++) {
           sum += a;
           next = a + b;          // slide the window forward
           a = b;
           b = next;
       }

       printf("Sum of first %d Fibonacci terms = %lld\n", n, sum);
       return 0;
   }
   ```

   - The Fibonacci series is `1, 1, 2, 3, 5, 8, 13, …` where each term is the sum of the previous two: `F(n) = F(n−1) + F(n−2)`.
   - Identity: `F(1) + F(2) + … + F(n) = F(n+2) − 1`
   - n = 5 → 1 + 1 + 2 + 3 + 5 = 12, and F(7) − 1 = 13 − 1 = 12 ✓
   - Only two variables are kept instead of a whole array, so the program uses O(n) time and O(1) space.
   - Never compute this with a naive recursive `fib()` inside a loop — that is exponential, O(2ⁿ), because the same subproblems are recomputed over and over.

## File Handling (4)

1. **Name Top C 5 File Management Function Name.** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

Answer: The five most used file management functions in C are:

   | Function | Purpose | Syntax |
   |---|---|---|
   | `fopen()` | Opens a file and returns a `FILE *` | `fp = fopen("data.txt", "r");` |
   | `fclose()` | Closes an open file and flushes the buffer | `fclose(fp);` |
   | `fprintf()` | Writes formatted data to a file | `fprintf(fp, "%d %s", n, name);` |
   | `fscanf()` | Reads formatted data from a file | `fscanf(fp, "%d %s", &n, name);` |
   | `fgets()` | Reads one line from a file safely | `fgets(buf, 100, fp);` |

   File opening modes
   - `"r"` read, `"w"` write (erases existing content), `"a"` append
   - `"r+"` read and write, `"w+"` read and write with truncation, `"a+"` read and append
   - Adding `b` (as in `"rb"`) opens the file in binary mode.

   Other important file functions
   - `fputs()`, `fgetc()`, `fputc()` — line and character level input/output
   - `fread()`, `fwrite()` — binary block read and write
   - `fseek()`, `ftell()`, `rewind()` — move and report the file position
   - `feof()` — test for end of file; `remove()` and `rename()` — delete and rename

   - `fopen()` returns `NULL` when the file cannot be opened, so the return value must always be checked before use.

   Where files sit among the types
   ![C data types including the derived and user-defined families, with pointer types among them](images/c-data-types-gfg.webp)

   *The five essential functions are **`fopen`** (open and get a `FILE *`), **`fclose`** (close and flush), **`fprintf`/`fscanf`** (formatted write and read), **`fgets`/`fputs`** (line read and write) and **`fread`/`fwrite`** (binary block transfer). `FILE *` is itself a pointer to a structure, which is why file handling and pointers are always taught together. (Diagram: GeeksforGeeks, "C Data Types".)*

2. **Write a function in Python programming language which takes a filename as parameter, orders first 10 line in output.** *[BCC Assistant Programmer 12.02.2021 compact it 814 (ET: BUET)]*

Answer: Read the file, take the first 10 lines, sort them and print the result.

   ```python
   def first_ten_sorted(filename):
       try:
           with open(filename, 'r') as f:
               lines = f.readlines()[:10]        # first 10 lines only
       except FileNotFoundError:
           print("File not found:", filename)
           return []

       lines = [line.rstrip('\n') for line in lines]
       lines.sort()                              # alphabetical order

       for line in lines:
           print(line)
       return lines


   # driver code
   first_ten_sorted("data.txt")
   ```

   Explanation
   - `with open(...)` closes the file automatically, even if an error occurs inside the block.
   - `readlines()[:10]` slices the first ten lines; if the file has fewer, Python simply returns what exists rather than raising an error.
   - `rstrip('\n')` removes the trailing newline so the sort compares only the text.
   - `sort()` orders them alphabetically. Use `sort(key=int)` for numeric lines, or `reverse=True` for descending order.

   - For a very large file, reading line by line with `itertools.islice(f, 10)` avoids loading the whole file into memory.

3. **You have a file name accounts.txt which contain the following information. Now write a C/C++/Java program to find the following: Total balance of saving account, Find the highest and second highest balance of saving account.** *[NRCC Assistant Programmer 2021 compact it 931-932 (ET: N/A)]*

Answer: The file contents were not printed with the question, so the format `accountNo accountType balance` is assumed, one record per line.

   Sample `accounts.txt`
   ```
   1001 saving 25000
   1002 current 40000
   1003 saving 78000
   1004 saving 15000
   1005 current 32000
   1006 saving 92000
   ```

   ```c
   #include <stdio.h>

   int main(void) {
       FILE *fp;
       int accNo;
       char type[20];
       double balance, total = 0;
       double highest = -1, second = -1;

       fp = fopen("accounts.txt", "r");
       if (fp == NULL) {
           printf("Cannot open file\n");
           return 1;
       }

       while (fscanf(fp, "%d %s %lf", &accNo, type, &balance) == 3) {
           if (strcmp(type, "saving") == 0) {
               total += balance;

               if (balance > highest) {
                   second = highest;          // old highest drops to second
                   highest = balance;
               }
               else if (balance > second && balance != highest) {
                   second = balance;
               }
           }
       }
       fclose(fp);

       printf("Total saving balance   = %.2f\n", total);
       printf("Highest saving balance = %.2f\n", highest);
       printf("Second highest balance = %.2f\n", second);
       return 0;
   }
   ```

   Output for the sample file
   ```
   Total saving balance   = 210000.00
   Highest saving balance = 92000.00
   Second highest balance = 78000.00
   ```

   - The highest and second highest are tracked in a single pass, so no sorting is needed — `O(n)` time and `O(1)` space.
   - `fscanf` returning 3 confirms all three fields were read; the loop stops cleanly at end of file.
   - `<string.h>` must be included for `strcmp`.

4. **Folder থেকে একটি Image নিয়ে ঐ Image এর নামের .jpeg extention কে .png extention এ convert করার জন্য Python language এর Function লিখুন?** *[PGCB Sub-Assistant Engineer (CSE) 2020 compact it 1046 (ET: BUET)]*

Answer: Two things could be meant — renaming the extension only, or actually converting the image format. Both are shown.

   Version 1 — rename the extension only
   ```python
   import os

   def rename_extension(folder, filename):
       old_path = os.path.join(folder, filename)

       name, ext = os.path.splitext(filename)
       if ext.lower() not in ['.jpeg', '.jpg']:
           print("Not a JPEG file")
           return None

       new_name = name + '.png'
       new_path = os.path.join(folder, new_name)

       os.rename(old_path, new_path)
       print("Renamed:", filename, "->", new_name)
       return new_path
   ```

   Version 2 — actually convert the image data (the correct approach)
   ```python
   from PIL import Image
   import os

   def convert_jpeg_to_png(folder, filename):
       old_path = os.path.join(folder, filename)

       name, ext = os.path.splitext(filename)
       if ext.lower() not in ['.jpeg', '.jpg']:
           print("Not a JPEG file")
           return None

       new_path = os.path.join(folder, name + '.png')

       img = Image.open(old_path)
       img.save(new_path, 'PNG')          # re-encodes the pixel data
       print("Converted:", filename, "->", name + '.png')
       return new_path


   # convert every JPEG in a folder
   def convert_all(folder):
       for f in os.listdir(folder):
           if f.lower().endswith(('.jpeg', '.jpg')):
               convert_jpeg_to_png(folder, f)
   ```

   - Important difference: `os.rename` only changes the filename. The bytes inside are still JPEG, so some programs will refuse to open it as a PNG.
   - `Image.save()` from the Pillow library actually re-encodes the pixels into PNG format, which is what "convert" really means.
   - Pillow is installed with `pip install Pillow`.

## Pointers (4)

1. **অথবা, (ক) Pointer কী? Pointer ব্যবহারের সুবিধাগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 600 (ET: N/A)]*

Answer: A pointer is a variable that stores the memory address of another variable instead of storing a value directly.

   ```c
   int x = 10;
   int *p;          // p is a pointer to an int
   p = &x;          // p now holds the address of x
   printf("%d", *p) // prints 10 — the value AT that address
   ```
   - `&` is the address-of operator; `*` is the dereference operator that reads the value stored at an address.

   Advantages of using pointers
   - Direct memory access — memory can be read and written efficiently, which is essential for systems and embedded programming.
   - Dynamic memory allocation — `malloc()`, `calloc()` and `realloc()` return pointers, so arrays can grow at run time instead of being fixed at compile time.
   - Returning multiple values from a function — pass several pointers and the function writes results into all of them.
   - Efficient parameter passing — for a large structure, passing an 8-byte address is far cheaper than copying the whole object.
   - Building dynamic data structures — linked lists, trees, graphs, stacks and queues all depend on pointers to link nodes.
   - Array and string handling — an array name is itself a pointer to its first element, so pointer arithmetic walks through arrays quickly.
   - Function pointers — allow callbacks and jump tables, which makes flexible, table-driven code possible.

   - Risks to note: dereferencing a NULL or uninitialised pointer crashes the program, and forgetting to `free()` allocated memory causes a memory leak.

   পয়েন্টার আসলে কী
   ![A pointer variable holding the memory address of another variable, with an arrow from the pointer to the location it points at](images/c-pointer-gfg.png)

   *পয়েন্টার এমন একটি চলক যা অন্য চলকের **ঠিকানা** ধরে রাখে। `&` দিয়ে ঠিকানা নেওয়া হয় এবং `*` দিয়ে সেই ঠিকানার **মান** পড়া হয়। সুবিধা — ফাংশনে বড় ডেটা অনুলিপি না করে পাঠানো যায়, ডায়নামিক মেমরি ব্যবহার করা যায়, অ্যারে ও স্ট্রিং দক্ষভাবে ব্যবহার করা যায়, এবং ফাংশন থেকে একাধিক মান ফেরত দেওয়া যায়। (Diagram: GeeksforGeeks, "C Pointers".)*

2. **(গ) পয়েন্টার কী? Malloc( ) এবং Calloc( ) এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 619 (ET: N/A)]*

Answer: A pointer is a variable that holds the memory address of another variable. It is declared with `*` and is used with `&` to take an address and `*` to read the value at that address.

   malloc() vs calloc()

   | Point | malloc() | calloc() |
   |---|---|---|
   | Full form | memory allocation | contiguous allocation |
   | Number of arguments | 1 — total bytes | 2 — number of blocks and size of each |
   | Syntax | `p = (int*)malloc(n * sizeof(int));` | `p = (int*)calloc(n, sizeof(int));` |
   | Initialisation | Memory is left uninitialised (garbage) | Every byte is set to 0 |
   | Speed | Faster, no zero-filling step | Slower, because it clears the memory |
   | Returns | `void *` to the block, or `NULL` on failure | Same |
   | Use when | The data will be overwritten immediately | A clean, zeroed block is needed |

   Example
   ```c
   int *a = (int *) malloc(5 * sizeof(int));   // 5 ints, values are garbage
   int *b = (int *) calloc(5, sizeof(int));    // 5 ints, all set to 0

   if (a == NULL || b == NULL) { printf("Allocation failed\n"); return 1; }

   free(a);
   free(b);
   ```

   Related functions
   - `realloc(ptr, newSize)` — resizes an already allocated block, keeping the existing contents.
   - `free(ptr)` — releases the memory back to the system. Every successful `malloc` or `calloc` must be matched by exactly one `free`, otherwise memory leaks.

   ঠিকানা ধরে রাখা
   ![A pointer holding the address of another variable, shown with an arrow pointing to that variable's memory cell](images/c-pointer-gfg.png)

   *`malloc(n)` এক টুকরো **অপ্রাথমিকীকৃত** মেমরি দেয়; `calloc(count, size)` দুটি আর্গুমেন্ট নেয় এবং পুরো ব্লক **শূন্য দিয়ে ভরে** দেয়। দুটোই ব্যর্থ হলে `NULL` ফেরত দেয়, তাই ব্যবহারের আগে পরীক্ষা করা জরুরি। (Diagram: GeeksforGeeks, "C Pointers".)*

3. **Describe Dynamic memory allocation in programming in C?** *[SPCB Sub-Assistant Programmer 2022 compact it 738 (ET: N/A)]*

Answer: Dynamic memory allocation means reserving memory while the program is RUNNING, rather than fixing the amount at compile time. The memory comes from the heap and is accessed through pointers.

   Why it is needed
   - A static array such as `int a[100];` fixes the size before the program starts. If only 5 elements are used, 95 slots are wasted; if 200 are needed, the program fails.
   - Dynamic allocation asks for exactly as much memory as the input requires, and releases it when it is no longer needed.

   The four functions, all declared in `<stdlib.h>`

   | Function | Purpose | Example |
   |---|---|---|
   | `malloc(size)` | Allocates `size` bytes, uninitialised | `p = (int*)malloc(n*sizeof(int));` |
   | `calloc(n, size)` | Allocates `n × size` bytes, all set to 0 | `p = (int*)calloc(n, sizeof(int));` |
   | `realloc(p, size)` | Resizes an existing block, keeping its contents | `p = (int*)realloc(p, 2*n*sizeof(int));` |
   | `free(p)` | Releases the block back to the heap | `free(p);` |

   Complete example
   ```c
   #include <stdio.h>
   #include <stdlib.h>

   int main(void) {
       int n, i, *arr;

       printf("How many elements? ");
       scanf("%d", &n);

       arr = (int *) malloc(n * sizeof(int));    // exactly n integers
       if (arr == NULL) {                        // always check
           printf("Memory allocation failed\n");
           return 1;
       }

       for (i = 0; i < n; i++) scanf("%d", &arr[i]);
       for (i = 0; i < n; i++) printf("%d ", arr[i]);

       free(arr);                                // release the memory
       arr = NULL;                               // avoid a dangling pointer
       return 0;
   }
   ```

   Common mistakes
   - Not checking for `NULL` — allocation can fail when memory is exhausted.
   - Memory leak — allocating without ever calling `free()`.
   - Dangling pointer — using a pointer after `free()`. Setting it to `NULL` afterwards prevents this.
   - Double free — calling `free()` twice on the same pointer, which corrupts the heap.

   - Static vs dynamic: static memory lives on the stack, is freed automatically and has a fixed size; dynamic memory lives on the heap, must be freed manually and can be sized at run time.

   Dynamic memory needs a pointer
   ![A pointer variable holding the address of a memory location it refers to](images/c-pointer-gfg.png)

   *Memory taken with `malloc`, `calloc` or `realloc` lives on the **heap** and has no name — the only way to reach it is through a pointer. It also has no automatic end of life, so every allocation must be matched by a `free()`, or the program leaks. `malloc` leaves the block uninitialised; `calloc` takes a count and a size and zeroes it. (Diagram: GeeksforGeeks, "C Pointers".)*

4. **(a) What is the difference between array and pointer?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 891-892 (ET: N/A)]*

Answer:

   | Point | Array | Pointer |
   |---|---|---|
   | What it is | A block of contiguous memory holding several elements | A variable holding one memory address |
   | Memory allocated | At compile time (static), size fixed | Can point to static or dynamically allocated memory |
   | Reassignment | Not possible — `a = b;` is illegal | Possible — `p = q;` is fine |
   | `sizeof` | Gives the total size of the whole array | Gives the size of the pointer itself (8 bytes on 64-bit) |
   | Address arithmetic | The name is a constant address, cannot be incremented | Can be incremented and decremented freely |
   | Initialisation | `int a[3] = {1,2,3};` | `int *p = &x;` or `p = malloc(...)` |
   | Deallocation | Automatic when it goes out of scope | Must be freed manually if dynamically allocated |

   Example showing the sizeof difference
   ```c
   int a[10];
   int *p = a;

   printf("%zu\n", sizeof(a));    // 40 — ten ints
   printf("%zu\n", sizeof(p));    // 8  — just the pointer
   ```

   How they are related
   - An array name decays into a pointer to its first element in most expressions, so `a[i]` and `*(a + i)` mean exactly the same thing.
   - That is why an array passed to a function arrives as a pointer, and why `sizeof` inside the function no longer gives the array size — the length must be passed separately.

   - Key distinction to remember: an array name is a constant address that cannot be changed, while a pointer is a variable that can be pointed anywhere.

   Array against pointer
   ![A pointer variable storing the address of another variable and referring to it with an arrow](images/c-pointer-gfg.png)

   *A pointer is a **variable** that holds an address and can be reassigned. (Diagram: GeeksforGeeks, "C Pointers".)*

   ![An array laid out as a contiguous block of memory cells, each element reachable from the base address by its index](images/c-array-access-gfg.webp)

   *An array name is a **constant** address — you cannot assign to it, `sizeof` gives the whole block rather than one address, and the memory is allocated at declaration rather than at run time. They behave alike in expressions, which is what makes the difference easy to miss. (Diagram: GeeksforGeeks, "Arrays in C".)*

## Command Line Arguments & Basic Programs (1)

1. **Write a C program that takes inputs integer values from command line interface and print the summation of the integers.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1361 (ET: BUET)]*

Answer: Command line arguments reach the program through `main(int argc, char *argv[])`. They arrive as strings, so each must be converted to an integer with `atoi()`.

   ```c
   #include <stdio.h>
   #include <stdlib.h>

   int main(int argc, char *argv[]) {
       int i, sum = 0;

       if (argc < 2) {
           printf("Usage: %s num1 num2 num3 ...\n", argv[0]);
           return 1;
       }

       for (i = 1; i < argc; i++) {       // start at 1, skip the program name
           sum += atoi(argv[i]);
       }

       printf("Sum of %d integers = %d\n", argc - 1, sum);
       return 0;
   }
   ```

   Understanding the parameters
   - `argc` — argument count, including the program name itself.
   - `argv[]` — argument vector, an array of strings. `argv[0]` is the program name, `argv[1]` onward are the actual arguments, and `argv[argc]` is `NULL`.

   Sample run
   ```
   $ gcc sum.c -o sum
   $ ./sum 10 20 30 40
   Sum of 4 integers = 100
   ```
   - Here `argc = 5` and `argv` holds `{"./sum", "10", "20", "30", "40", NULL}`.
   - The loop starts at `i = 1` because `argv[0]` is the program name, not a number.

   Safer version using `strtol` instead of `atoi`
   ```c
   char *end;
   long v = strtol(argv[i], &end, 10);
   if (*end != '\0') { printf("'%s' is not a valid integer\n", argv[i]); return 1; }
   sum += (int)v;
   ```
   - `atoi()` silently returns 0 for invalid input such as `"abc"`, whereas `strtol()` reports where parsing stopped, so bad input can be detected.
