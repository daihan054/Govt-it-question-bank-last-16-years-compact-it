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
- **Simple idea:** every variable lives in a numbered "house" in memory. The house number is its **address**. A **pointer** is a variable that stores such a house number.
- **Technical definition (GfG):** "A pointer is a variable that stores the memory address of another variable." It does not hold a normal value directly; it holds the location of the value.
- **Real-life analogy:** a contact list does not hold your friend; it holds your friend's address. Going to that address (dereferencing) lets you meet the friend (the value).
- Declaration: `data_type *pointer_name;` — e.g. `int *ptr;`. The `data_type` says what kind of value lives at the stored address.
- **`&` (address-of)**: gets a variable's address, e.g. `ptr = &var;`.
- **`*` (dereference / indirection)**: gets the value **stored at** the address the pointer holds, e.g. `*ptr` gives `var`'s value.
- Pointer **size** depends on the system (commonly 4 bytes on 32-bit, 8 bytes on 64-bit) — **not** on what type it points to, since it always just stores an address. So `sizeof(int*) == sizeof(char*)` on the same machine.
- Print an address with `%p` (hexadecimal); print the value with `%d`.
- The address itself is a whole number, so MCQs say "the address stored in a pointer is of type **integer**" (an unsigned integer value).

```mermaid
flowchart LR
    A["var = 10 (address 1000)"]
    B["ptr (holds 1000)"] -->|"* dereference"| A
    A -->|"& address-of"| B
```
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

## Arrays & Multidimensional Arrays (1D, 2D matrices) (9, 49)

### What is an array?
- An **array** is a fixed-size group of elements of the **same data type**, stored in **contiguous** (side-by-side) memory.
- Real-life analogy: a row of numbered post boxes. All boxes are the same size, they stand side by side, and you open one by its number.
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

## Strings & String Library Functions (0, 20)

### What is a string in C?
- C has **no built-in string type** — a string is simply a **character array terminated by the null character `'\0'`**.
- `char str[] = "Geeks";` internally becomes `{'G','e','e','k','s','\0'}` — the compiler adds the `'\0'` automatically. So it needs **6 bytes**, not 5.
- The `'\0'` is what tells string functions **where the string ends**; without it, functions like `strlen()` or `printf("%s", ...)` would keep reading into unrelated memory.
- Real-life analogy: a sentence ends with a full stop. `'\0'` is the full stop of a C string.

```mermaid
flowchart LR
    A["'G'"] --> B["'e'"] --> C["'e'"] --> D["'k'"] --> E["'s'"] --> F["'\\0'"]
```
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

## Functions, Parameters & Call by Value/Reference (5, 15)

### What is a function?
- A **function** is a named block of code that performs one task. It may take **parameters** (inputs), run statements, and optionally **return** a result.
- Real-life analogy: a juice machine. You put fruit in (arguments), it does the work (body), and gives juice back (return value). You can use the same machine again and again.
- Syntax: `return_type function_name(parameter_list) { body }`. Use `void` as the return type if nothing is returned.
- **Declaration** (also called a **prototype**) tells the compiler the function's name, return type and parameters **before** it is used — no body, ends with `;`. **Definition** provides the full body.

```mermaid
flowchart LR
    A["Caller: main"] -->|passes arguments| B["Function"]
    B -->|does work| B
    B -->|returns a value or void| A
```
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

## Recursion (Base Case, Recursive Case, Tower of Hanoi) (6, 34)

### What is recursion?
- **Recursion** is a technique where a function **calls itself** to solve a smaller version of the same problem, until it reaches a **base case** that stops the calls.
- GfG definition: "a programming technique where a function calls itself repeatedly until a specific base condition is met."
- An algorithm (or function) that calls itself **directly or indirectly** is called a **recursive algorithm / recursive function**.
- Real-life analogy: Russian dolls. You open a doll, find a smaller doll inside, open it again... until the smallest doll (base case) cannot be opened. Then you put them back together one by one (returning).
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

## Output Tracing & Control Flow (36, 57)

### What "output tracing" means
- These questions do not test one concept — they give a short C program and ask **"what does this print?"**. To answer, you read the code exactly like the compiler does: line by line, applying C's exact rules for precedence, evaluation order, and type conversion.
- Most mistakes come from **assuming** how C behaves instead of **checking the rule**. The sub-sections below cover the rules that trip students up most often in this exam bank.
- Analogy: you are a "human CPU". You keep a small notebook (a **trace table**) with one column per variable and update it after every statement.

```mermaid
flowchart TD
    A["Read the code line by line"] --> B["Substitute the current value of every variable"]
    B --> C["Apply operator precedence & associativity"]
    C --> D["Apply type conversion rules (char/int/float mixing)"]
    D --> E["Update variables in the exact order the operators run"]
    E --> F["Write down what printf/cout actually prints"]
```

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
