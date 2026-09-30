# C Programming — Short Suggestion (Bangladesh Bank AD)

Extracted from `hand-note/c-programming.md` — only the topics from Sir's short suggestion list. Counts are written as **(MCQ count, Written count)**.

## Topics

1. Pointers, Pointer Arithmetic & Dynamic Memory Allocation (11, 9)
2. Arrays & Multidimensional Arrays (1D, 2D matrices) (9, 49)
3. Strings & String Library Functions (0, 20)
4. Functions, Parameters & Call by Value/Reference (5, 15)
5. Recursion (Base Case, Recursive Case, Tower of Hanoi) (6, 34)
6. Output Tracing & Control Flow (36, 57)

---

## Pointers, Pointer Arithmetic & Dynamic Memory Allocation (11, 9)

### What is a pointer?
- A **pointer** is a variable that stores the **memory address** of another variable, instead of storing a value directly.
- Declaration: `data_type *pointer_name;` — e.g. `int *ptr;`.
- **`&` (address-of)**: gets a variable's address, e.g. `ptr = &var;`.
- **`*` (dereference)**: gets the value **stored at** the address the pointer holds, e.g. `*ptr` gives `var`'s value.
- Pointer **size** depends on the system (commonly 4 bytes on 32-bit, 8 bytes on 64-bit) — **not** on what type it points to, since it always just stores an address.

```mermaid
flowchart LR
    A["var = 10 (address 1000)"]
    B["ptr (holds 1000)"] -->|"* dereference"| A
    A -->|"& address-of"| B
```
`ptr` does not hold `10`; it holds the *address* where `10` lives.

### Types of pointers
| Type | Meaning |
|---|---|
| **NULL pointer** | Explicitly points to nothing (`ptr = NULL;`), used to mark "not pointing anywhere yet" |
| **Void pointer** | Generic pointer (`void *`) that can hold the address of any type, but must be cast before dereferencing |
| **Wild pointer** | Declared but never initialised — its address is garbage; dereferencing it is dangerous |
| **Dangling pointer** | Still points to memory that has already been freed |
| **Function pointer** | Stores the address of a **function** instead of a variable |

### Pointer arithmetic
- Pointer arithmetic moves by the **size of the pointed-to type**, not by 1 byte. Formula: `new_address = current_address ± (n × size_of_type)`.
- `ptr + 1` on an `int *` moves 4 bytes ahead (on a system with 4-byte ints), landing on the **next array element**, not the next byte.
- **Subtracting two pointers** of the same type gives the number of **elements** between them, not the byte difference.
- Adding two pointers together is **not allowed** — it has no meaningful address.
- Because array names decay to a pointer to their first element, `arr[i]` and `*(arr + i)` mean exactly the same thing.

### Pointers and arrays / functions
- An array's name, when used in most expressions, behaves like a pointer to its first element. This is why **arrays are always passed to functions as pointers** — the function can change the caller's array.
- `int a[5]; int *p = a; p[4]` and `*(p+4)` and `a[4]` all reach the same element.

### Dynamic memory allocation (`<stdlib.h>`)
| Function | Job |
|---|---|
| `malloc(size)` | Allocates `size` bytes on the **heap**; contents are **uninitialised** (garbage); returns `NULL` on failure |
| `calloc(n, size)` | Allocates memory for `n` elements of `size` bytes each, and **initialises everything to 0** |
| `realloc(ptr, new_size)` | Resizes a previously allocated block (grow or shrink) |
| `free(ptr)` | Releases memory allocated by malloc/calloc/realloc |
- **Always check for `NULL`** after `malloc`/`calloc` — allocation can fail.
- **Always `free()` what you allocate**, and it is good practice to set the pointer to `NULL` right after freeing it, so it cannot be used by accident (a dangling pointer).
- Forgetting to `free()` causes a **memory leak**; using memory after `free()` causes a **dangling pointer** bug.

### Common exam gotchas
- `int a[5]; int *p; printf("%d", *p);` — dereferencing an **uninitialised** pointer is undefined behaviour, often shown as a classic runtime-error example.
- `int *p = &a + 2;` moving a pointer past the end of a declared object and then writing through it is undefined behaviour, even though it compiles.
- Array of pointers to strings, e.g. `char *f[] = {"Ronaldo","Messi",...};`, lets you do pointer arithmetic on each string like `f[1]+2` to skip the first two characters.

*Source (GfG): Pointers in C, Pointer Arithmetic in C, Dynamic Memory Allocation in C using malloc(), calloc(), free() and realloc() — https://www.geeksforgeeks.org/c/c-pointers/ , https://www.geeksforgeeks.org/c/pointer-arithmetics-in-c-with-examples/ , https://www.geeksforgeeks.org/c/dynamic-memory-allocation-in-c-using-malloc-calloc-free-and-realloc/*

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

## Arrays & Multidimensional Arrays (1D, 2D matrices) (9, 49)

### What is an array?
- An **array** is a fixed-size group of elements of the **same data type**, stored in **contiguous** (side-by-side) memory.
- Indexing starts at **0**, so the first element is `arr[0]` and the last is `arr[size-1]`.
- Declaration: `data_type array_name[size];` — e.g. `int arr[5];`.
- Initialization: `int arr[5] = {2, 4, 8, 12, 16};`. An **uninitialized local array holds garbage**; a static/global array defaults to 0.

```mermaid
flowchart LR
    A[Array arr] --> B["arr[0]"]
    A --> C["arr[1]"]
    A --> D["arr[2]"]
    A --> E["... arr[n-1]"]
```
All elements sit one after another in memory, which is why index-based access is instant (random access).

### Basic operations
- **Access**: `array_name[index]`. Going outside the valid range is **undefined behaviour** (garbage value or a crash), not an error C catches for you.
- **Update**: `array_name[index] = value;`
- **Traversal**: visit every element with a loop.
- **Size**: `sizeof(array) / sizeof(array[0])` gives the element count (only works while the array is still in scope, not once it has decayed to a pointer in a function).

### Passing arrays to functions
- In C, arrays are **always passed as pointers** — the function receives the address of the first element, not a copy of the whole array.
- Consequence: **changes made inside the function affect the original array** (unlike passing a plain `int`, which is copied).
- A function declared as `void f(int arr[], int n)` is treated by the compiler exactly like `void f(int *arr, int n)`.

### Multidimensional arrays (2D, 3D)
- A **2D array** stores rows and columns: `type arr[m][n];` (m rows, n columns).
- Initialization: `int arr[3][4] = {{0,1,2,3},{4,5,6,7},{8,9,10,11}};` or as one flat list — the compiler fills it row by row.
- Access: `arr[i][j]` — row `i`, column `j`.
- Traversal needs **two nested loops** — outer loop for rows, inner loop for columns.
- **Memory layout**: C stores multidimensional arrays in **row-major order** — the whole first row, then the whole second row, and so on, in one contiguous block.
- **3D arrays** (`type arr[x][m][n];`) add a third "layer" index: `arr[depth][row][col]`, and need **three nested loops** to traverse.
- Total elements = product of all the dimension sizes; total memory = elements × size of one element.
- When passing a multidimensional array to a function, **every dimension except the first must be given**, e.g. `void f(int arr[][3], int rows)`.

### Common exam program patterns
- Find max/min/second-largest in an array, sum/average, reverse an array, remove duplicates, frequency count, search a value, find the equilibrium index, replace/rotate elements — all are **single-loop or double-nested-loop** traversals.
- Matrix problems: sum of two matrices, transpose, identity check, sum of diagonal, sum of a row/column — all use **nested loops** over `arr[i][j]`.
- Sorting (like bubble sort) shown as a function taking `arr[]` and `n` demonstrates that **the function changes the caller's array directly**, because arrays decay to pointers when passed.

*Source (GfG): Arrays in C, Multidimensional Arrays in C - 2D and 3D Arrays — https://www.geeksforgeeks.org/c/c-arrays/ , https://www.geeksforgeeks.org/c/multidimensional-arrays-in-c/*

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

## Strings & String Library Functions (0, 20)

### What is a string in C?
- C has **no built-in string type** — a string is simply a **character array terminated by the null character `'\0'`**.
- `char str[] = "Geeks";` internally becomes `{'G','e','e','k','s','\0'}` — the compiler adds the `'\0'` automatically.
- The `'\0'` is what tells string functions **where the string ends**; without it, functions like `strlen()` or `printf("%s", ...)` would keep reading into unrelated memory.

```mermaid
flowchart LR
    A["'G'"] --> B["'e'"] --> C["'e'"] --> D["'k'"] --> E["'s'"] --> F["'\\0'"]
```
The null character is the "stop sign" every string function looks for.

### Reading and printing strings
- **Print**: `printf("%s", str);` prints characters until the `'\0'`.
- **Read with scanf**: `scanf("%s", str);` — simple, but **stops at the first whitespace** (space/tab/newline), so it cannot read a sentence.
- **Read a full line (with spaces)**: `fgets(str, size, stdin);` reads the whole line, including spaces, until a newline.

### Strings as char arrays / char pointers
- Because a string **is** a char array, it is passed to functions exactly like any other array (its address, not a copy).
- A `char *ptr = str;` can also point at a string's first character and be walked forward with pointer arithmetic (`*ptr`, then `ptr++`) to print or process it one character at a time — this is how many "string without pointer/library function" exam programs are written.
- A **string literal** like `"Hello"` is stored in **read-only memory**; trying to modify it through a `char *` causes undefined behaviour. It is safer to point to it with `const char *`.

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

### Classic exam string programs
- **Palindrome check**: compare characters from both ends moving inward (or compare the string with its own reverse).
- **Reverse a string without a library function**: swap characters from both ends using a loop, or use recursion.
- **Convert case (upper↔lower)**: add/subtract 32 from the ASCII value of a letter, or use `toupper()`/`tolower()`.
- **Count character occurrences / frequency of each character**: loop through the string and use a counter (often a small array indexed by character).
- **Truncating a string early with `'\0'`**: setting `str[k] = '\0';` in the middle of a string makes every later function (like `strlen`, `printf("%s",...)`) see the string as ending at position `k`, even though the original characters are still sitting in memory after it.
- **Sorting an array of strings**: compare pairs with `strcmp()` and swap using `strcpy()` (or swap pointers if using an array of `char *`).

*Source (GfG): Strings in C, C String Functions — https://www.geeksforgeeks.org/c/strings-in-c/ , https://www.geeksforgeeks.org/c/string-functions-in-c/*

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

## Functions, Parameters & Call by Value/Reference (5, 15)

### What is a function?
- A **function** is a named block of code that performs one task. It may take **parameters** (inputs), run statements, and optionally **return** a result.
- Syntax: `return_type function_name(parameter_list) { body }`. Use `void` as the return type if nothing is returned.
- **Declaration** (also called a **prototype**) tells the compiler the function's name, return type and parameters **before** it is used — no body, ends with `;`. **Definition** provides the full body.

```mermaid
flowchart LR
    A[Caller: main] -->|passes arguments| B[Function]
    B -->|does work| B
    B -->|returns a value or void| A
```
A function is called, does its job with its own copy of data, and control returns to the caller.

### Four categories by input/output
| Type | Example |
|---|---|
| No arguments, no return | `void greet(void)` |
| Arguments, no return | `void printSum(int a, int b)` |
| No arguments, return value | `int getRandom(void)` |
| Arguments and return value | `int add(int a, int b)` |

### Library functions vs user-defined functions
- **Library functions** are ready-made, provided by C header files, e.g. `printf()`, `scanf()`, `sqrt()`.
- **User-defined functions** are written by the programmer for a specific task in the program.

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
| Function signature | `void f(int x)` | `void f(int *x)` |
| Use when | You want to protect the original | You want the function to modify the original |
- Classic exam example: **swap two numbers**. Swapping with plain `int` parameters (call by value) does **not** swap the caller's variables; swapping with `int *` parameters does.

### Function memory & why use functions
- Every call gets its **own stack frame** for local variables and parameters; it is freed automatically when the function returns.
- **Benefits**: reusability (write once, call many times), better organisation, easier maintenance and testing.
- **Costs**: a small call overhead each time, and heavy use of many tiny functions can make very time-critical code a bit slower.

### Related exam topics
- **Command-line arguments**: `int main(int argc, char *argv[])` — `argc` is the number of arguments, `argv` is the array of argument strings, with `argv[0]` being the program's own name.

*Source (GfG): Functions in C, Pass by Value Vs Pass by Reference in C — https://www.geeksforgeeks.org/c/c-functions/ , https://www.geeksforgeeks.org/c/difference-between-call-by-value-and-call-by-reference/*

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

## Recursion (Base Case, Recursive Case, Tower of Hanoi) (6, 34)

### What is recursion?
- **Recursion** is a technique where a function **calls itself** to solve a smaller version of the same problem, until it reaches a **base case** that stops the calls.
- Every correct recursive function needs exactly two parts:
  - **Base case** — the simplest input, answered directly, with **no further recursive call**.
  - **Recursive case** — calls the function again with a **smaller/simpler** input, moving it closer to the base case.

```mermaid
flowchart TD
    A["fact(3)"] --> B["fact(2)"]
    B --> C["fact(1)"]
    C --> D["base case: return 1"]
    D --> E["fact(2) returns 2*1=2"]
    E --> F["fact(3) returns 3*2=6"]
```
Calls go **down** to the base case, then answers come back **up**, combining on the way.

### How recursion works internally
- Every call is stored on the **call stack**. Each call gets its own **stack frame** holding its local variables and where to return to.
- There are two phases: the **descending** phase (going deeper into calls) and the **ascending** phase (returning and combining results).
- If the base case is missing or wrong, recursion never stops and the stack fills up, causing a **stack overflow**.

### Types of recursion
| Type | Idea |
|---|---|
| **Direct** | A function calls itself directly inside its own body |
| **Indirect** | `funcA()` calls `funcB()`, and `funcB()` calls `funcA()` back |
| **Head recursion** | The recursive call happens **first**; work is done on the way back up (e.g. printing happens during the return phase) |
| **Tail recursion** | The recursive call is the **last** action; work is done before the call (more memory-efficient, easier for a compiler to optimise) |
| **Tree recursion** | The function calls itself **more than once** per call (e.g. Fibonacci `fib(n-1)+fib(n-2)`), branching like a tree |
| **Nested recursion** | A recursive call's argument is **itself** another recursive call |

### Recursion vs iteration
| Aspect | Recursion | Iteration (loop) |
|---|---|---|
| Code length | Often shorter, more elegant | Usually longer |
| Memory | Extra stack frame per call | No extra memory per round |
| Speed | Slower (function-call overhead) | Faster |
| Best for | Trees, graphs, divide-and-conquer, naturally recursive problems | Simple repeated counting/summing |

### Classic recursive problems in this bank
- **Factorial**: `fact(n) = n * fact(n-1)`, base case `fact(0) = fact(1) = 1`.
- **Fibonacci**: `fib(n) = fib(n-1) + fib(n-2)`, base cases `fib(0)=0, fib(1)=1` (tree recursion, exponential calls).
- **Sum of digits / reverse a number using recursion**: peel one digit per call.
- **Recurrence relation**: a formula that defines a recursive function in terms of itself, e.g. `F(n) = F(n-1) + n`. A **recursion tree** draws every call as a node to visualise how many times each sub-problem repeats.
- **Tower of Hanoi**: move `n` disks from one peg to another using a helper peg, never placing a larger disk on a smaller one; the recursive idea is "move n-1 disks out of the way, move the biggest disk, move the n-1 disks back on top."
- **Call by value vs reference inside recursion**: since C only has call by value, a recursive function that must change the caller's variable (like a running total) needs a **pointer parameter**, or must **return** the accumulated value up the chain.

*Source (GfG): C Recursion, Types of Recursion in C — https://www.geeksforgeeks.org/c/c-recursion/ , https://www.geeksforgeeks.org/c/types-of-recursion-in-c/*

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

## Output Tracing & Control Flow (36, 57)

### What "output tracing" means
- These questions do not test one concept — they give a short C program and ask **"what does this print?"**. To answer, you read the code exactly like the compiler does: line by line, applying C's exact rules for precedence, evaluation order, and type conversion.
- Most mistakes come from **assuming** how C behaves instead of **checking the rule**. The sub-sections below cover the rules that trip students up most often in this exam bank.

```mermaid
flowchart TD
    A["Read the code line by line"] --> B["Substitute the current value of every variable"]
    B --> C["Apply operator precedence & associativity"]
    C --> D["Apply type conversion rules (char/int/float mixing)"]
    D --> E["Update variables in the exact order the operators run"]
    E --> F["Write down what printf/cout actually prints"]
```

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
  ```
- Associativity only fixes the *order operators combine*, **not** the order function calls or operands are evaluated. `f1() + f2()` does not guarantee `f1()` runs before `f2()` — that order is compiler-dependent and is a classic trick question.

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

*Source (GfG): Operator Precedence and Associativity in C, Increment and Decrement Operators in C, Implicit Type Conversion in C with Examples — https://www.geeksforgeeks.org/c/operator-precedence-and-associativity-in-c/ , https://www.geeksforgeeks.org/c/increment-and-decrement-operators-in-c/ , https://www.geeksforgeeks.org/c/implicit-type-conversion-in-c-with-examples/*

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
