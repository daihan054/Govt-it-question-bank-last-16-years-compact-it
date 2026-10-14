# Algorithm — Hand Note

Source: `all-previous-year-answer/written-answers/algorithm.md` and `all-previous-year-answer/mcq-answers/algorithm.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Binary Search (11, 12)](#binary-search-11-12)
2. [BFS & DFS (Graph Traversal) (2, 15)](#bfs--dfs-graph-traversal-2-15)
3. [Algorithm Complexity & Asymptotic Notation (Time, Space, Big-O) (3, 14)](#algorithm-complexity--asymptotic-notation-time-space-big-o-3-14)
4. [Bubble, Selection & Insertion Sort (4, 12)](#bubble-selection--insertion-sort-4-12)
5. [Sorting Algorithms Overview (Complexity, Stability, In-place, Choosing) (10, 4)](#sorting-algorithms-overview-complexity-stability-in-place-choosing-10-4)
6. [Shortest Path (Dijkstra, Bellman-Ford, Floyd-Warshall) (4, 10)](#shortest-path-dijkstra-bellman-ford-floyd-warshall-4-10)
7. [Dynamic Programming (Memoization, Tabulation, Fibonacci, Kadane) (6, 6)](#dynamic-programming-memoization-tabulation-fibonacci-kadane-6-6)
8. [Merge Sort (2, 9)](#merge-sort-2-9)
9. [Graph Basics & Terminology (Types, Eulerian, Bipartite, Tree) (4, 7)](#graph-basics--terminology-types-eulerian-bipartite-tree-4-7)
10. [Quick Sort (2, 8)](#quick-sort-2-8)
11. [Greedy Algorithms (Activity Selection, Fractional Knapsack) (0, 9)](#greedy-algorithms-activity-selection-fractional-knapsack-0-9)
12. [Linear Search & Hashing-based Search (6, 2)](#linear-search--hashing-based-search-6-2)
13. [Divide & Conquer (incl. Matrix Multiplication, Strassen) (4, 4)](#divide--conquer-incl-matrix-multiplication-strassen-4-4)
14. [Minimum Spanning Tree (Kruskal & Prim) (1, 6)](#minimum-spanning-tree-kruskal--prim-1-6)
15. [Algorithm Definition & Basics (5, 1)](#algorithm-definition--basics-5-1)
16. [Heap Sort & Binary Heap (0, 5)](#heap-sort--binary-heap-0-5)
17. [Graph Representation (Adjacency Matrix vs List) (1, 4)](#graph-representation-adjacency-matrix-vs-list-1-4)
18. [Greedy vs Dynamic Programming vs Divide & Conquer (Comparison) (0, 5)](#greedy-vs-dynamic-programming-vs-divide--conquer-comparison-0-5)
19. [Topological Sort & Cycle Detection (2, 2)](#topological-sort--cycle-detection-2-2)
20. [Huffman Coding (Data Compression) (2, 1)](#huffman-coding-data-compression-2-1)
21. [Recurrence Relations (Substitution & Recursion Tree) (0, 2)](#recurrence-relations-substitution--recursion-tree-0-2)
22. [NP-Hard, NP-Complete & Reduction (1, 1)](#np-hard-np-complete--reduction-1-1)
23. [Radix Sort (0, 1)](#radix-sort-0-1)

# TOPIC which may come in future exam

1. [Master Theorem (Solving Divide & Conquer Recurrences)](#master-theorem-solving-divide--conquer-recurrences-0-0)
2. [0/1 Knapsack & Longest Common Subsequence (Classic DP)](#01-knapsack--longest-common-subsequence-classic-dp-0-0)
3. [Backtracking (N-Queens, Sudoku, Rat in a Maze)](#backtracking-n-queens-sudoku-rat-in-a-maze-0-0)
4. [Disjoint Set (Union-Find)](#disjoint-set-union-find-0-0)
5. [Tower of Hanoi & Recursion](#tower-of-hanoi--recursion-0-0)
6. [Counting Sort & Bucket Sort](#counting-sort--bucket-sort-0-0)
7. [Jump Search & Interpolation Search](#jump-search--interpolation-search-0-0)
8. [String Matching (Naive & KMP)](#string-matching-naive--kmp-0-0)
9. [Branch and Bound](#branch-and-bound-0-0)
10. [Floyd–Warshall & Johnson (All-Pairs Shortest Path)](#floydwarshall--johnson-all-pairs-shortest-path-0-0)
11. [Two Pointer Technique](#two-pointer-technique-0-0)

---

## Binary Search (11, 12)

### Idea
Binary search finds a target in a **sorted** array by repeatedly **halving** the search range. Compare the target with the **middle** item. If equal, done. If the target is smaller, search the left half. If larger, search the right half.

- **Simple definition:** "Look in the middle, throw away the half that cannot contain the answer, repeat."
- **GfG definition:** Binary Search is a searching algorithm that works on a **sorted (or monotonic) search space**, repeatedly dividing it into halves to find a target value in **logarithmic time O(log N)**.
- **Real-life analogy:** finding a word in a printed dictionary. You open near the middle, see the page is "M", your word starts with "D", so you ignore the right half and open the middle of the left half. You never read every page.
- **Category:** it is a **Divide & Conquer** style algorithm (really "decrease and conquer" — only one half is kept). Also called **half-interval search** or **logarithmic search**.

### Required conditions
1. The data must be **sorted**.
2. Any element must be reachable in **constant time** (random access, like an array). So it does **not** suit a plain linked list.
- The question "which is **not** a required condition?" → a mechanism to **insert or delete** elements is **not** needed. Binary search only reads the list. It needs sorted data and direct access to the middle element.
- If the data is unsorted, you must sort first (O(n log n)). That is only worth it if you will search many times.

### How it works — step by step
1. Set `low = 0` and `high = n - 1` (the whole array is the search space).
2. While `low <= high`:
   1. Find the middle: `mid = low + (high - low) / 2`.
   2. If `A[mid] == x` → return `mid` (found).
   3. If `x < A[mid]` → the target can only be on the left, so set `high = mid - 1`.
   4. If `x > A[mid]` → the target can only be on the right, so set `low = mid + 1`.
3. If the loop ends (`low > high`), the search space is empty → return `-1` (not found).

**Why `low + (high - low)/2` and not `(low + high)/2`?** Both give the same middle. But `low + high` can **overflow** a 32-bit int when both are very large. The first form never overflows. (Classic interview/written point.)

### Algorithm (iterative)
```
BinarySearch(A, low, high, x)
  while low <= high
    mid = low + (high - low) / 2
    if A[mid] == x : return mid
    else if x < A[mid] : high = mid - 1
    else low = mid + 1
  return -1
```
### Recursive pseudocode `binarySearch(array, target, low, high)`
```
binarySearch(array, target, low, high)
  if low > high : return -1
  mid = (low + high) / 2
  if array[mid] == target : return mid
  if target < array[mid] : return binarySearch(array, target, low, mid-1)
  return binarySearch(array, target, mid+1, high)
```
- **Base case:** `low > high` → empty range → not found.
- **Recursive case:** call itself on **one** half only. So there is only one recursive call per level.

### C program (iterative + recursive) — asked as "Write a C/C++ program for binary search"
```c
#include <stdio.h>

/* Iterative version: O(log n) time, O(1) space */
int binarySearch(int arr[], int n, int x) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;   /* safe middle */
        if (arr[mid] == x) return mid;      /* found */
        if (arr[mid] < x) low = mid + 1;    /* go right */
        else high = mid - 1;                /* go left  */
    }
    return -1;                              /* not found */
}

/* Recursive version: O(log n) time, O(log n) stack space */
int binarySearchRec(int arr[], int low, int high, int x) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (arr[mid] == x) return mid;
    if (arr[mid] > x) return binarySearchRec(arr, low, mid - 1, x);
    return binarySearchRec(arr, mid + 1, high, x);
}

int main(void) {
    int a[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int n = sizeof(a) / sizeof(a[0]);
    printf("%d\n", binarySearch(a, n, 23));          /* 5  */
    printf("%d\n", binarySearchRec(a, 0, n - 1, 7)); /* -1 */
    return 0;
}
```
**Output:**
```
5
-1
```
Line by line: `low/high` mark the live range; `mid` is the probe; each `if` throws away half; returning `-1` is the "not found" signal the question asks for.

### Java version (same logic)
```java
static int binarySearch(int[] a, int key) {
    int low = 0, high = a.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == key) return mid;
        else if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}
```
Java also has a ready method: `Arrays.binarySearch(arr, key)` (array must be sorted) (not from GfG).

### Worked example 1 — target found
Array `[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]`, target 23.
- low=0, high=9 → mid=4 (16) → 23 > 16 → low=5
- low=5, high=9 → mid=7 (56) → 23 < 56 → high=6
- low=5, high=6 → mid=5 (23) → **found at index 5**. Only 3 comparisons.

### Worked example 2 — target not found
Same array, target 40.
| Step | low | high | mid | A[mid] | Decision |
|---|---|---|---|---|---|
| 1 | 0 | 9 | 4 | 16 | 40 > 16 → low = 5 |
| 2 | 5 | 9 | 7 | 56 | 40 < 56 → high = 6 |
| 3 | 5 | 6 | 5 | 23 | 40 > 23 → low = 6 |
| 4 | 6 | 6 | 6 | 38 | 40 > 38 → low = 7 |
| 5 | 7 | 6 | — | — | low > high → **return -1** |

4 comparisons for a 10-item array: `⌊log₂ 10⌋ + 1 = 4`.

### Worked example 3 — small array (DPDC style "take any array")
Array `[10, 20, 30, 40, 50, 60, 70]` (n = 7), target 60.
- low=0, high=6 → mid=3 (40) → 60 > 40 → low=4
- low=4, high=6 → mid=5 (60) → **found at index 5** (2 comparisons).
- Time complexity: O(log n); here at most `⌊log₂ 7⌋ + 1 = 3` comparisons.

### Complexity
| Case | Time |
|---|---|
| Best | O(1) (middle item is the target) |
| Average | **O(log n)** |
| Worst | **O(log n)** |
- Space: iterative **O(1)**, recursive **O(log n)** (call stack).
- **Recurrence:** `T(n) = T(n/2) + O(1)` → `T(n) = O(log n)`. Each step throws away half the items, so after k steps `n/2^k = 1`, so `k = log₂ n`.
- **1 million items:** `log₂(1,000,000) ≈ 19.9` → **about 20 comparisons** in the worst case. (Linear search may need 1,000,000.)
- Average comparisons for a list of n items is about `log₂ n`.

**Average-case derivation (GfG):**
- 1 element (index N/2) is found with 1 comparison.
- 2 elements (N/4, 3N/4) need 2 comparisons.
- 4 elements need 3 comparisons … in general **2^(x−1) elements need x comparisons**, x = 1 … log N.
- Total comparisons ≈ `N × (log N − 1) + 1`; dividing by the number of cases (N + 1) gives ≈ **log N** → average **O(log N)**.

**Quick table: maximum comparisons = ⌊log₂ n⌋ + 1**
| n | Max comparisons (binary) | Linear (worst) |
|---|---|---|
| 10 | 4 | 10 |
| 100 | 7 | 100 |
| 1,000 | 10 | 1,000 |
| 1,000,000 | 20 | 1,000,000 |
| 1,000,000,000 | 30 | 1,000,000,000 |

Memory trick: 2¹⁰ ≈ 1 thousand, 2²⁰ ≈ 1 million, 2³⁰ ≈ 1 billion.

### Which search for one million sorted integers? (asked twice)
**Binary search.** The array is sorted and random access is available. It needs ~20 comparisons and O(1) space. Linear search is O(n) and hashing needs extra memory and a build step.

Model justification (write in 4 points):
1. Data is already **sorted** → binary search's precondition is met, no extra sorting cost.
2. Array gives **O(1) random access** to the middle element.
3. Worst case `⌈log₂ 10⁶⌉ = 20` comparisons vs 10⁶ for linear search — about **50,000 times fewer**.
4. Needs only **O(1) extra memory** (iterative); a hash table would need O(n) extra space and build time.

### Linear vs binary search
| Point | Linear | Binary |
|---|---|---|
| Data order | Any | **Sorted** |
| Time (worst) | O(n) | **O(log n)** |
| Best time | O(1) | O(1) |
| Extra structure | None | Random access (array) |
| Linked list | Works | Poor |
| Code | Very simple | Slightly harder |
| Approach | Sequential, one by one | Divide & conquer (halving) |
| Best for | Small / unsorted data | Large sorted data |

### Binary search vs binary search tree (BST)
| Point | Binary search (array) | BST search |
|---|---|---|
| Structure | Sorted array | Linked tree nodes |
| Search | O(log n) always | O(log n) if balanced, **O(n) if skewed** |
| Insert/delete | O(n) (shifting) | O(log n) if balanced |

### Variants (often asked as "modify binary search")
- **First / last occurrence:** when `A[mid] == x`, store `mid` and keep searching left (first) or right (last). Count of x = last − first + 1, all in O(log n).
- **Lower bound / upper bound:** first index with value ≥ x / > x.
- **Search in a rotated sorted array:** one half is always sorted; check which half and whether x lies in it.
- **Binary search on the answer:** e.g. integer square root — search in range [0, n] for the largest m with m² ≤ n.
- **Unbounded search:** size unknown → double the range (1, 2, 4, 8 …) until it passes x, then binary search inside (exponential search).

### Advantages and disadvantages
| Advantages | Disadvantages |
|---|---|
| Very fast: O(log n) | Needs **sorted** data |
| Few comparisons even for huge data | Needs **random access** (bad for linked lists) |
| O(1) extra space (iterative) | Inserting/deleting in a sorted array costs O(n) |
| Simple to code | For very small arrays linear search can be just as good |

### Applications (GfG list)
- Searching sorted arrays; first/last occurrence; closest match.
- **Database indexing** (B-trees).
- **`git bisect`** — find the commit that introduced a bug.
- **Network routing / IP lookup.**
- File system and library searches; collision detection in games/graphics.
- Machine-learning hyperparameter tuning; optimization problems (e.g. "aggressive cows"); square root; minimum in a rotated array.

### Other facts often asked
- For a sorted array of distinct items, **delete an element is not O(1)**: the items after it must shift, which costs O(n). Reading the i-th smallest/largest by index is O(1). Searching by value is O(log n).
- **Majority element check (more than n/2 times) in a sorted array:** such an element must sit at index `n/2`. Take `A[n/2]`, then use binary search to find its first and last position. Total **Θ(log n)** comparisons. (Written by me, not from GfG.)
- Sorted by the search key (student number) is the arrangement suited to binary search.
- Uses: database indexes (B-trees), `git bisect`, IP routing tables, square root, rotated-array search.
- Other search: **jump search** and **interpolation search** are in the "future" topics.

![Binary search step 1 on the sorted array 2, 5, 8, 12, 16, 23, 38, 56, 72, 91: low = 0, high = 9, mid = 4 holding 16; the key 23 is larger, so the search moves to the right half](images/binary-search-step1-gfg.webp)

![Binary search step 2: low = 5, high = 9, mid = 7 holding 56; the key 23 is smaller, so the search moves to the left half](images/binary-search-step2-gfg.webp)

*The loop above, traced on real numbers while searching for 23. **Step 1:** `mid = (0 + 9) / 2 = 4`, `arr[4] = 16`, and because 23 > 16 the whole left half (indexes 0-4) is thrown away in **one comparison**. **Step 2:** `mid = (5 + 9) / 2 = 7`, `arr[7] = 56`, and because 23 < 56 the right part goes too. Each comparison removes half of what is left, so **k comparisons cover 2^k elements** and the worst case is **log2 n = O(log n)**. (Diagrams: GeeksforGeeks, "Binary Search".)*
Each comparison removes half of the remaining items.

### Common exam traps & quick MCQ facts
- Binary search needs **sorted** data + **random access**; insert/delete support is **not** required.
- Best case **O(1)**, average **O(log n)**, worst **O(log n)**.
- Space: iterative **O(1)**, recursive **O(log n)**.
- Recurrence `T(n) = T(n/2) + c` → **O(log n)**.
- 1 million sorted items → about **20** comparisons (2²⁰ = 1,048,576).
- Max comparisons = **⌊log₂ n⌋ + 1**.
- On a **linked list** binary search loses its advantage (finding the middle is O(n)).
- "Fastest algorithm to find a location in a sorted linear array" → **binary search**.
- Data arrangement suited to binary search → **sorted by the search key**.
- In a sorted array, **insert/delete is O(n)**, access by index O(1), search O(log n).
- Integer appears more than n/2 times in a sorted array → **Θ(log n)** comparisons.
- `mid = low + (high − low)/2` avoids integer **overflow**.
- Binary search is a **divide and conquer** (decrease-and-conquer) technique.
- Interpolation search can beat it (O(log log n)) only on **uniformly distributed** data.

### How to answer the previous questions
- **"Not a required condition"** → pick "insertion/deletion mechanism"; required = sorted + constant-time access.
- **Average comparisons / average complexity / complexity / worst complexity** → all **O(log n)** (≈ log₂ n comparisons); best O(1).
- **Max comparisons for 1 million items** → **20**.
- **Arrangement for student-number search** → sorted by student number (the key).
- **Not O(1) on a sorted array** → deleting (or inserting) an element.
- **More than n/2 times check** → Θ(log n).
- **Fastest for a sorted linear array** → binary search.
- **Written: "one million sorted integers — which algorithm? justify"** → binary search + the 4-point justification above.
- **Written: pseudocode / recursive function `binarySearch(array, target, low, high)`** → copy the recursive pseudocode; state base case and O(log n).
- **Written: C/C++/Java program** → write the C (or Java) code above, show output, mention complexity.
- **Written: explain / show steps with example / "take any array"** → write the step list, then a trace table like worked example 1 or 3, then "Time O(log n)".
- **Written: Linear vs Binary difference (NTRCA)** → the comparison table (5-6 rows is enough).
- **Written: return index or -1** → iterative code; `return -1` after the loop.

*Source (GfG): binary-search (and search summary of complexity-analysis-of-binary-search). The 1-million calculation, the sample trace and the majority-element hint are worked out by me (not from GfG).* Additional GfG pages: https://www.geeksforgeeks.org/dsa/binary-search/ , https://www.geeksforgeeks.org/dsa/complexity-analysis-of-binary-search/ (overflow-safe mid, max-comparison table, Java `Arrays.binarySearch`, variants list wording: not from GfG).

**Previous MCQ questions:**
- **Which of the following is not the required condition for a binary search algorithm?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*
- **In binary search, what is the average number of comparison required for search an element in a list is the element number is–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **The Average-case Time Complexity of the binary search algorithm is-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*
- **The binary search algorithm is used to search for a given item when items are sorted. If the number of items is 1 million, which of the following is the closest to the maximum number of comparisons required to find the item.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*
- **Suppose you searching student data using student number as the key. Which of following arrangement of the student data is suited for binary search?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*
- **Which of the following operations is not O(1) for an array of sorted data. You may assume that array elements are distinct.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*
- **The minimum number of comparisons required to determine if an integer appears more than n/2 times in a sorted array of n integers is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)]*
- **The complexity of Binary search algorithm is-** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)], [Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*
- **The time complexity of binary search is -----** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)]*
- **Binary search worst time complexity is-** *[DESCO Assistant Engineer (CSE) 2016 compact it 256 (ET: N/A)]*
- **For s sorted linear array, which is the fastest algorithm to find the location?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*

**Previous Written questions:**
- **An array contains one million sorted integers. Which searching algorithm would you choose to find a given element? Justify your answer.** [SO IT 25-07-2026]
- **Write down the Pseudo Code for recursive binary search algorithm. Use the following function definition: binarySearch(array, target, low, high).** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1338 (ET: N/A)]*
- **What is the complexity of Binary algorithm?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **6.14 An array contains one million sorted integers. Which searching algorithm would you choose to find a given element? Justify your answer.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **Explain Algorithm of Binary search.** *[BEPZA Programmer 03.11.2023 compact it 562 (ET: N/A)]*
- **Binary search using recursive function.** *[Teletalk Assistant Manager (IT) 2023 compact it 466 (ET: N/A)]*
- **(খ) Linear Search এবং Binary Search এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 605 (ET: N/A)]*
- **Write a C/C++ program for binary search.** *[Petrobangla Assistant Manager (IT) 16.09.2022 compact it 712 (ET: BUET)]*
- **(a) Write a program in C/C++/Java to perform binary search on a list of integer members.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 791 (ET: N/A)]*
- **যে কোন একটা array নাও, সেই array থেকে একটি সংখ্যার binary search করার step গুলো লিখ এবং এর time complexity কত হবে তা বের কর।** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 973-974 (ET: BUET)]*
- **(খ) Binary Search কিভাবে করা হয়? উদাহরণসহ দেখান।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1087 (ET: N/A)]*
- **You are given a sorted array of integers. Write an algorithm using Binary Search to search for a given key element in the array. If the element is found, return its index; otherwise, return -1.** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 319]]*

## BFS & DFS (Graph Traversal) (2, 15)

### What is graph traversal?
- **Traversal** = visiting every vertex of a graph (or tree) exactly once in a fixed, systematic order.
- Two basic ways: **BFS (Breadth First Search)** and **DFS (Depth First Search)**.
- **Real-life analogy:**
  - BFS = ripples in water. A stone drops at the source; the ring of distance 1 is touched first, then distance 2, and so on.
  - DFS = walking in a maze with your hand on the wall. You go down one corridor to the end, and only when it is a dead end do you walk back (backtrack) and try the next corridor.
- Unlike a tree, a graph can have **cycles**, so both need a **`visited` array** — otherwise a node is processed again and again (infinite loop).

### Breadth First Search (BFS)
- Explore **level by level**. Visit the source, then all its neighbours, then their neighbours. Nodes are visited in **increasing distance** from the source.
- Uses a **Queue** (FIFO). A `visited` array stops repeats.
- GfG: BFS is the base of other famous algorithms — **Dijkstra's shortest path, Kahn's topological sort, Prim's MST**.
- **Steps:**
  1. Mark the source visited and enqueue it.
  2. While the queue is not empty: dequeue `u`, process `u`.
  3. For each unvisited neighbour of `u`: mark visited and enqueue.
- For a disconnected graph, start BFS again from every unvisited vertex.
- **Mark visited when you enqueue** (not when you dequeue). Otherwise one node can enter the queue twice.

### Depth First Search (DFS)
- Go **as deep as possible** along one branch, then **backtrack**.
- Uses a **Stack** (or recursion). Works like tree **preorder**.
- **Steps:** mark `u` visited and process it → for each unvisited neighbour `v`, call DFS(v) → when there is none, go back.
- Example (GfG): edges 0-1, 0-2, 1-2, 2-3, 2-4. DFS from 0 gives **0, 1, 2, 3, 4**.
- The order depends on how neighbours are listed. A graph can have several valid DFS orders.
- For a disconnected graph, loop over all vertices and call DFS on each unvisited one (GfG).

### Worked example 1 — BFS step by step (GfG graph)
Adjacency list: `0:[1,2]  1:[0,2]  2:[0,1,3,4]  3:[2]  4:[2]`, source 0.

| Step | Dequeue | Newly enqueued | Queue after | Output so far |
|---|---|---|---|---|
| 0 | — | 0 | [0] | — |
| 1 | 0 | 1, 2 | [1, 2] | 0 |
| 2 | 1 | (0, 2 already visited) | [2] | 0 1 |
| 3 | 2 | 3, 4 | [3, 4] | 0 1 2 |
| 4 | 3 | — | [4] | 0 1 2 3 |
| 5 | 4 | — | [] | **0 1 2 3 4** |

BFS tree: 0 → 1, 0 → 2, 2 → 3, 2 → 4. Levels: L0 = {0}, L1 = {1, 2}, L2 = {3, 4}.

### Worked example 2 — BFS and DFS from A with alphabetical order
Graph edges: A–B, A–C, B–D, B–E, C–E, C–F, E–F (undirected). Rule: take neighbours alphabetically.

**BFS from A** (queue):
- Visit A → enqueue B, C
- Dequeue B → enqueue D, E
- Dequeue C → enqueue F (E already visited)
- Dequeue D, E, F → nothing new
- **BFS order: A B C D E F.** BFS tree edges: A-B, A-C, B-D, B-E, C-F.

**DFS from A** (recursion):
- A → B (first neighbour) → D (first unvisited of B) → dead end, back to B → E → from E go to C (alphabetically C < F, C unvisited) → from C go to F → all done.
- **DFS order: A B D E C F.** DFS tree edges: A-B, B-D, B-E, E-C, C-F.

```
BFS tree            DFS tree
    A                  A
   / \                 |
  B   C                B
 / \   \              / \
D   E   F            D   E
                          \
                           C
                            \
                             F
```
(Graph and traces made by me for practice, not from GfG.)

### Traversal of a binary tree
- BFS = **level order** (root, then level 1 left to right, …). DFS = **preorder** (root, left, right) in the usual tree version. With alphabetical ordering rule: when a node has many neighbours, take them in alphabetical order.
- Example tree A → (B, C), B → (D, E), C → (F). BFS: A B C D E F. DFS (preorder): A B D E C F.
- DFS on a tree has three classic forms: **preorder** (Root-L-R), **inorder** (L-Root-R), **postorder** (L-R-Root). If an exam just says "DFS of a binary tree", give **preorder** and you may also list in/post order for safety.

### C code — BFS and DFS on an adjacency matrix
```c
#include <stdio.h>
#define N 5
int adj[N][N] = {          /* GfG graph: 0-1, 0-2, 1-2, 2-3, 2-4 */
  {0,1,1,0,0},{1,0,1,0,0},{1,1,0,1,1},{0,0,1,0,0},{0,0,1,0,0}};
int visited[N];

void bfs(int s) {
    int q[N], front = 0, rear = 0;
    for (int i = 0; i < N; i++) visited[i] = 0;
    visited[s] = 1; q[rear++] = s;          /* enqueue source      */
    while (front < rear) {
        int u = q[front++];                 /* dequeue             */
        printf("%d ", u);
        for (int v = 0; v < N; v++)
            if (adj[u][v] && !visited[v]) { visited[v] = 1; q[rear++] = v; }
    }
}

void dfs(int u) {                           /* recursive DFS       */
    visited[u] = 1;
    printf("%d ", u);
    for (int v = 0; v < N; v++)
        if (adj[u][v] && !visited[v]) dfs(v);
}

int main(void) {
    bfs(0); printf("\n");
    for (int i = 0; i < N; i++) visited[i] = 0;
    dfs(0); printf("\n");
    return 0;
}
```
**Output:**
```
0 1 2 3 4
0 1 2 3 4
```
(Same order here because the graph is small; on Worked example 2 they differ.) With an adjacency matrix the inner loop scans all N columns, so time becomes **O(V²)**.

### Complexity
| | BFS | DFS |
|---|---|---|
| Time | **O(V + E)** (adjacency list) | **O(V + E)** |
| Space | O(V) (queue) | O(V) (stack / recursion depth); GfG writes O(V + E) counting the graph |
| Adjacency matrix | O(V²) | O(V²) |
- Why O(V + E)? GfG: "each vertex and edge is processed only once" — each vertex is enqueued/visited once (V) and each adjacency list is scanned once (total E, or 2E for undirected).
- **AI-search form (tree with branching factor b, depth d, max depth m):** BFS time & space O(b^d); DFS time O(b^m), space **O(b·m)** — this is why DFS needs less memory (not from GfG).

### BFS vs DFS (very common)
| Point | BFS | DFS |
|---|---|---|
| Full form | Breadth First Search | Depth First Search |
| Data structure | **Queue** | **Stack / recursion** |
| Order | Level by level (FIFO) | Deep first, then backtrack (LIFO) |
| Tree built | Level by level | Sub-tree by sub-tree |
| Shortest path (unweighted) | **Yes** | No |
| Memory | Can be large (widest level) | Usually smaller (only the current path) |
| Complete (finds a solution if one exists, finite graph) | Yes | Yes on finite graph; can get lost on infinite depth |
| Backtracking | Not used | Used |
| Best when | Answer is near the source | Answer is far / deep, or exploring all paths |
| Uses | Shortest path, bipartite check, network broadcast, level order, peer-to-peer, GPS neighbours, web crawler | Cycle detection, topological sort, connected components, SCC, mazes, puzzle solving |
- **Which is faster?** Both are O(V+E). In practice BFS is faster if the goal is near; DFS if it is deep. **Which needs more memory?** Usually **BFS** (it stores a whole level). In the MCQ "which search algorithm requires less memory?" the answer is **DFS**.
- **Why DFS can be better than BFS:** it uses less memory on wide graphs, is simple by recursion, and suits problems that need a full path or backtracking (cycles, topological order, connected components).

### Applications (GfG)
- **BFS:** shortest path in unweighted graphs, cycle detection, connected components, network routing / broadcasting, base of Dijkstra, Prim, Kahn.
- **DFS:** topological sorting, cycle detection, connected components, path finding, strongly connected components (directed graphs).
- **BFS limitations (GfG):** cannot handle weighted edges directly (use Dijkstra), needs the whole graph in memory.

### Dijkstra on an unweighted graph in linear time
- If every edge has weight 1, the priority queue of Dijkstra is not needed. Nodes come out in distance order anyway if we use a plain **queue** → this is exactly **BFS**, time O(V + E).
- MCQ answer: **Queue**.

### DFS edge types in a directed graph (for true/false questions)
| Edge (u → v) | Meaning |
|---|---|
| Tree edge | v discovered first time from u (part of DFS tree) |
| Back edge | v is an ancestor of u still on the stack → **cycle** |
| Forward edge | v is a descendant of u but already visited |
| Cross edge | v is in another finished branch / tree |
- A directed graph is **acyclic (DAG) iff DFS finds no back edge**.
- Undirected graph DFS has only tree and back edges.
- In DFS, a vertex finishes (post-order time) after all its descendants; sorting by decreasing finish time gives a **topological order** of a DAG. (Edge-type table: not from GfG.)

### DFS limitations and fixes
- **Deep or infinite branches** can cause **stack overflow** or endless search. Fix: **depth-limited DFS** or **iterative deepening**, or use an explicit stack.
- Does **not** guarantee the shortest path. Fix: use BFS (or Dijkstra for weights).
- Can revisit nodes in cyclic graphs. Fix: keep a `visited` array.
- Result depends on neighbour order.
- **Iterative Deepening DFS (IDDFS):** run DFS with depth limit 0, 1, 2, … until the goal is found. It gets BFS's shortest-path guarantee with DFS's small memory (not from GfG).

### BFS cost with branching factor (worked)
Branching factor b = 4, goal at depth d = 5.
- Nodes generated up to depth 5: `1 + 4 + 4² + 4³ + 4⁴ + 4⁵ = (4⁶ − 1)/3 = 1365`.
- **Time complexity O(b^d) = O(4⁵) ≈ 1024** (order), exact worst count 1365 nodes.
- **Space complexity O(b^d)** (the frontier holds about 4⁵ = 1024 nodes).
- At 10,000 nodes per second: `1365 / 10000 ≈ 0.14 second`. (Written by me, not from GfG. The general "BFS = O(V+E)" formula is from GfG.)
- **Memory if each node needs 1 KB:** BFS keeps all generated nodes → `1365 × 1 KB ≈ 1365 KB ≈ 1.33 MB` (about 1 MB if you count only the 1024 frontier nodes) (not from GfG).

### Cycle detection with DFS (short)
- **Directed graph:** keep `visited[]` and `recStack[]`. If DFS meets a vertex already in the current recursion stack, there is a **back edge → cycle**. See the "Topological Sort & Cycle Detection" topic.
- **Undirected graph:** a visited neighbour that is **not the parent** means a cycle. BFS can also detect it the same way.

![BFS on a graph with vertices 0 to 4: source vertex 0 is marked visited, written to res[] and pushed into a queue whose front points at 0](images/bfs-graph-gfg.webp)

![DFS on a graph with vertices 0 to 4: source vertex 0 is marked visited in visited[] and written to res[], and the recursion stack holds dfsRec(0)](images/dfs-graph-gfg.webp)

*Same idea, different container — and that is the only real difference between the two. The top picture is **BFS**: the next vertex to expand comes out of a **queue**, so the walk fans out level by level and the first time BFS reaches a vertex it has used the fewest edges — that is why **BFS gives the shortest path in an unweighted graph**. The bottom picture is **DFS**: the next vertex comes off a **stack** (here the recursion stack, `dfsRec(0)`), so the walk plunges as deep as it can and only then backtracks — which is what exposes structure such as cycles, topological order and connected components. Both keep a **visited[] array** so a cycle cannot trap them, and both run in **O(V + E)** with an adjacency list. (Diagrams: GeeksforGeeks, "BFS for a Graph" and "DFS for a Graph".)*
Same start, two strategies. Pick BFS for nearest answers and DFS for structure problems.

### Common exam traps & quick MCQ facts
- BFS → **Queue**; DFS → **Stack** (or recursion).
- Both run in **O(V + E)** with an adjacency list, **O(V²)** with a matrix.
- BFS gives the **shortest path in an unweighted graph**; DFS does not.
- Less memory → **DFS**; more memory → **BFS**.
- Dijkstra on an unweighted graph in linear time → use a **Queue** (= BFS).
- BFS of a tree = **level-order**; DFS of a tree = **preorder** (also in/post order).
- A directed graph has a cycle **iff** DFS finds a **back edge**.
- Topological sort uses **DFS** (or Kahn's BFS with in-degrees).
- Multiple valid DFS/BFS orders exist; follow the given neighbour (alphabetical / numeric) order.
- Disconnected graph → restart BFS/DFS from each unvisited vertex.
- BFS is **level-order**; DFS uses **backtracking**.
- AI search: BFS space O(b^d), DFS space O(b·m).
- Prim, Dijkstra and Kahn are built on the BFS idea (GfG).

### How to answer the previous questions
- **"Which search algorithm requires less memory?"** → **DFS**.
- **"Dijkstra on unweighted graphs in linear time, data structure?"** → **Queue** (BFS).
- **"Why DFS better than BFS?"** → less memory (only current path), natural recursion/backtracking, needed for cycle detection, topological sort, SCC, maze; reaches deep goals quickly. Add that BFS is better for shortest path to be balanced.
- **BFS / DFS value of a binary tree (figure)** → BFS = level order left-to-right; DFS = preorder (root-left-right). Write each order as a list.
- **"What are BFS and DFS for a binary tree?"** → define both, data structure, order, one small example tree with both outputs.
- **Difference BFS vs DFS (NTRCA, BPSC)** → the comparison table (6-8 rows).
- **"Explain BFS with example" (NTRCA)** → definition, 3 steps, queue trace table like Worked example 1, complexity O(V+E).
- **"DFS traversal from node A" / "Draw BFS and DFS tree from A" / "BFS from vertex 1, draw BFS tree" / alphabetical order** → do traces like Worked example 2: keep a queue (BFS) or stack (DFS), list visit order, then draw only the edges used to discover new nodes — that is the BFS/DFS tree.
- **"Limitations of DFS and fixes"** → stack overflow / infinite depth → depth-limited DFS / IDDFS / explicit stack; no shortest path → BFS; revisits → visited array.
- **"DFS complexity (approximate)"** → O(V + E) (list), O(V²) (matrix).
- **"Which is faster? which needs more memory?"** → same O(V+E); BFS faster for near goals, DFS for deep; BFS needs more memory.
- **BFS with branching factor 4, goal at level 5, 10,000 nodes/sec, 1 KB per node** → 1365 nodes, O(b^d), ≈ 0.14 s, ≈ 1.33 MB.
- **True/false on DFS of a directed graph** → use the edge-type table: back edge ⇔ cycle; DAG ⇔ no back edge; topological order = decreasing finish time.

*Source (GfG): breadth-first-search-or-bfs-for-a-graph, depth-first-search-or-dfs-for-a-graph, difference-between-bfs-and-dfs — https://www.geeksforgeeks.org/dsa/difference-between-bfs-and-dfs/. The BFS branching-factor calculation, the sample tree and the DFS fixes (depth-limited, iterative deepening) are (not from GfG).* Additional GfG pages: https://www.geeksforgeeks.org/dsa/breadth-first-search-or-bfs-for-a-graph/ , https://www.geeksforgeeks.org/dsa/depth-first-search-or-dfs-for-a-graph/ (C matrix code, alphabetical-order trace, edge types, memory calculation: not from GfG).

**Previous MCQ questions:**
- **Which of the following search algorithm requires less memory?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)]*
- **To implement Dijkstra's shortest path algorithm on unweighted graphs so that it runs in linear time, the data structure to be used is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)]*

**Previous Written questions:**
- **Why DFS better than BFS, Explain?** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **What are the BFS and DFS value for the Binary tree from the following figure?** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 459 (ET: BUET)]*
- **What are BFS and DFS for Binary Tree?** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 464 (ET: BUET)]*
- **(খ) BFS ও DFS এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 604 (ET: N/A)]*
- **অথবা, (ক) BFS অ্যালগরিদম উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 622 (ET: N/A)]*
- **(খ) Node A থেকে শুরু করে নিম্নোক্ত গ্রাফটির DFS Traversal লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 622 (ET: N/A)]*
- **Difference between depth first and breadth first search.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 682 (ET: N/A)]*
- **(b) What are the main limitation of Depth First Search (DFS)? Is there any way to solve these issues?** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 687 (ET: N/A)]*
- **DFS complexity (Approximate)** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 718 (ET: N/A)]*
- **Follow alphabetical ordering while considering the order of nodes traversed. (Find BFS and DFS)** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 823 (ET: BUET)]*
- **True false (DFS/ Directed graph related) [হুবহু প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 858 (ET: N/A)]*
- **Draw BFS and DFS tree starting node A-** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 878 (ET: BUET)]*
- **(c) Between Depths first search (DFS) and Breath first search (BFS). Which one is faster? Which one requires more memory?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 887 (ET: N/A)]*
- **Find the time and space complexity of BFS which has branch 4 branch and the target at level 5? If cpu can explore 10000 nodes per second find the time required and if the memory 1KB find the required memory.** *[NRCC Assistant Programmer 2021 compact it 931 (ET: N/A)]*
- **Run the BFS algorithm from vertex 1 and draw the BFS tree.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1033-1034 (ET: BUET)]*

## Algorithm Complexity & Asymptotic Notation (Time, Space, Big-O) (3, 14)

### What is complexity?
The **complexity of an algorithm** tells how much **time** (time complexity) and **memory** (space complexity) it needs as the **input size n** grows. It counts **how many times statements run**, not seconds (real time depends on the machine).
- **Time complexity:** number of basic steps as a function of n.
- **Space complexity:** extra memory used (variables, arrays, recursion stack).
- Two main measures of efficiency = **time and space**.
- Types by case: **best**, **average**, **worst** case.
- **Computational complexity** (the NTRCA / Passport-office wording) = the amount of resources (time and memory) an algorithm needs, written as a function of the input size n. **Algorithm** = the step-by-step method; **computational complexity** = the cost of running that method. That is the "difference" asked.
- **Real-life analogy:** finding a name in a phone book. Reading every page = linear time; opening in the middle each time = logarithmic time. Same task, different growth.

### Why asymptotic analysis? (GfG)
- Actual seconds depend on the computer, compiler and language. **Asymptotic notations** measure growth "without depending on machine-specific constants".
- We look at **large n** only, so constants and small terms are ignored.
- This lets us compare two algorithms fairly: an O(n log n) sort beats an O(n²) sort for large n on any machine.

### Factors that affect complexity (the "describe factors" question)
1. **Input size n** (main factor).
2. **Nature of the input** (sorted, reverse, random: quick sort O(n log n) on random data, O(n²) on sorted data with a bad pivot).
3. **Algorithm design** (loops, recursion, data structure used).
4. **Data structure used.**
5. **Machine and language** (speed, compiler) – affect actual time but not the growth rate.
6. **Memory available / cache.**
7. **Number of basic operations** per step (comparisons, swaps, arithmetic) and **recursion depth** (stack space).

### Asymptotic notations
| Notation | Meaning | Bound | Used for |
|---|---|---|---|
| **Big-O  O(g)** | `f(n) ≤ c·g(n)` for large n | **Upper bound** | **Worst case** |
| **Big-Omega  Ω(g)** | `f(n) ≥ c·g(n)` | **Lower bound** | **Best case** |
| **Big-Theta  Θ(g)** | `c1·g(n) ≤ f(n) ≤ c2·g(n)` | **Tight (both) bound** | Exact growth / average case |
- **Θ in asymptotic evaluation represents the tight (exact) bound** (both upper and lower). GfG labels Θ as the **average case** notation, Big-O as **worst case** and Ω as **best case** — so in the MCQ "Θ represents—" choose **Average case** if "tight bound" is not an option.
- How to get Θ: **drop the low-order terms and constants**. `3n² + 5n + 2 → Θ(n²)`.
- Properties: reflexive, transitive, Θ is symmetric, `f = O(g)` and `f = Ω(g)` together mean `f = Θ(g)`.
- Insertion sort: best Θ(n), worst Θ(n²). Big-O simply says O(n²).
- **Order of growth (small → big):** `1 < log n < n < n log n < n² < n³ < 2ⁿ < n!`.

### Formal definitions (GfG) — every symbol explained
- **Big-O:** `O(g(n)) = { f(n) : there exist positive constants c and n₀ such that 0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀ }`.
  - `f(n)` = actual running time; `g(n)` = simple comparison function (n, n², log n…); `c` = a constant multiplier; `n₀` = the point after which the inequality always holds.
- **Big-Omega:** `Ω(g(n)) = { f(n) : 0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀ }`.
- **Big-Theta:** `Θ(g(n)) = { f(n) : 0 ≤ c₁·g(n) ≤ f(n) ≤ c₂·g(n) for all n ≥ n₀ }`.
- **Little-o** = strict upper bound (`<` instead of `≤`); **little-omega (ω)** = strict lower bound.

**Worked proof 1:** show `f(n) = 3n + 2` is O(n).
- Need `3n + 2 ≤ c·n`. Take c = 4: `3n + 2 ≤ 4n` ⇔ `2 ≤ n`. So with **c = 4, n₀ = 2** it holds → `3n + 2 = O(n)`.
- Also `3n + 2 ≥ 3n` for all n ≥ 1 → Ω(n) with c = 3. Both hold → **Θ(n)**.

**Worked proof 2:** show `f(n) = 2n² + 5n + 1` is Θ(n²).
- Upper: for n ≥ 1, `2n² + 5n + 1 ≤ 2n² + 5n² + n² = 8n²` → c₂ = 8.
- Lower: `2n² + 5n + 1 ≥ 2n²` → c₁ = 2. n₀ = 1. Hence Θ(n²).

**GfG example sets:**
| Functions | Θ class |
|---|---|
| 100, log(2000), 10⁴ | Θ(1) |
| n/4, 2n + 3, n/100 + log n | Θ(n) |
| n² + n, 2n², n² + log n | Θ(n²) |
| 3n³ + 6n² + 6000 | Θ(n³) |

### Properties (GfG)
| Property | Rule | Example |
|---|---|---|
| General | f = O(g) ⇒ a·f = O(g) | 7(2n² + 5) is O(n²) |
| Transitive | f = O(g), g = O(h) ⇒ f = O(h) | n = O(n²), n² = O(n³) ⇒ n = O(n³) |
| Reflexive | f = O(f) | n² = O(n²) |
| Symmetric (Θ only) | f = Θ(g) ⇔ g = Θ(f) | — |
| Transpose symmetric (O and Ω) | f = O(g) ⇔ g = Ω(f) | n = O(n²) ⇒ n² = Ω(n) |
| Sum | f + d = O(max(g, e)) | n + n² = O(n²) |
| Product | f·d = O(g·e) | n · n² = O(n³) |

### How to find the complexity of code
GfG 4-step method: (1) count how many times the loop runs, (2) count work per iteration, (3) write total as a function of n, (4) keep only the order of growth.

| Code pattern | Time |
|---|---|
| Statements without loops | O(1) |
| Loop with a **constant** bound (`for i = 1..10`) | O(1) |
| Loop `for i in 1..n` (or `i += c`) | O(n) |
| Two nested loops both to n | **O(n²)** |
| Three nested loops both to n | **O(n³)** |
| Loop where `i` doubles or halves (`i = i*2`, `i = i/c`) | **O(log n)** |
| Loop where `i = i^c` or `i = √i` | O(log log n) |
| Loop over N with inner loop over M | **O(N·M)** |
| Two loops one after another | O(m) + O(n) = O(m + n) (if m = n, O(n)) |
| Outer loop n, inner `j = 1; j < n; j *= 2` | O(n log n) |
| Recursive call halving input, one call | O(log n) |
| Recursive call on n−1 with 2 calls | O(2ⁿ) |
- **If-else:** for worst case take the branch that costs more (GfG).
- **Space:** counts extra memory. A few variables → O(1). An extra array of size n → O(n). Recursion depth d → O(d) stack.

### Worked code questions
- `for(i<n) for(j<n) for(k<n) count++;` → three nested loops → **time O(n³)**, **space O(1)**.
- `for i in N: for j in M:` (two nested loops) → **time O(N·M)**, **space O(1)**.
- **findDuplicates(arr, n)** with `for i in 0..n-1, for j in i+1..n-1, if arr[i]==arr[j] print` → inner loop runs (n−1)+(n−2)+…+1 = `n(n−1)/2` times → **time O(n²)**, **space O(1)** (only i, j).
- **Write an algorithm with O(log n)** complexity: **binary search**, or a loop like `i = 1; while (i < n) { i = i * 2; }` (runs log₂ n times).
- **Complexity of algorithms:** Bubble sort O(n²), Quick sort O(n log n) avg / O(n²) worst, Merge sort O(n log n), Binary search O(log n), DFS O(V+E), BFS O(V+E). (For the "best, worst of binary search, quick sort, DFS": Binary: O(1) / O(log n). Quick: O(n log n) / O(n²). DFS: O(V+E) both.)
- **`O(N²)` for a data-structure/algorithm:** typical examples are bubble/selection/insertion sort and nested-loop pair checks (the exam sentence was cut off).
- **Worst-case complexity of Bubble, Quick, Merge:** O(n²), O(n²), O(n log n).

**Worked example A — the DPDC function, explained in full**
```c
void findDuplicates(int arr[], int n) {
    for (int i = 0; i < n; i++)            /* runs n times            */
        for (int j = i + 1; j < n; j++)    /* runs n-i-1 times        */
            if (arr[i] == arr[j])          /* O(1) work               */
                printf("Duplicate found: %d\n", arr[i]);
}
```
- i = 0 → inner runs n−1; i = 1 → n−2; … ; i = n−1 → 0.
- Total = `(n−1) + (n−2) + … + 1 + 0 = n(n−1)/2 = (n² − n)/2`.
- Drop constant ½ and lower term n → **O(n²)**. Best case is also Θ(n²) (loops always run fully).
- Space: only `i`, `j` → **O(1)**. (`printf` output is not counted as extra memory.)

**Worked example B — log loop inside a linear loop**
```c
for (i = 1; i <= n; i++)         /* n times          */
    for (j = 1; j <= n; j *= 2)  /* log2 n + 1 times */
        sum++;
```
Total ≈ n·log₂ n → **O(n log n)**, space O(1). (Example built by me, not from GfG.)

**Worked example C — recursion**
```c
int fact(int n) { if (n <= 1) return 1; return n * fact(n - 1); }
```
- Recurrence `T(n) = T(n−1) + c` → **O(n)** time.
- n stack frames are alive at the deepest point → **O(n)** space.

**Worked example D — O(log n) algorithm (DESCO question)**
```
Algorithm PowerOfTwoCount(n)      // how many times can n be halved?
1. count ← 0
2. while n > 1 do
3.     n ← n / 2
4.     count ← count + 1
5. return count
```
n is halved each pass, so after k passes n/2^k = 1 → k = log₂ n → **O(log n)**. Binary search is the standard answer too.

### Best, average and worst case — meaning
| Case | Meaning | Example (linear search for x) |
|---|---|---|
| Best | Input that needs the **fewest** steps | x is the first element → O(1) |
| Average | Expected steps over all inputs | about n/2 comparisons → O(n) |
| Worst | Input that needs the **most** steps | x is last or absent → O(n) |
- Worst case is used most because it gives a **guarantee** (GfG: Big-O is "the most widely used" notation).

### Complexity of common sorting algorithms (NTRCA "mention some")
| Algorithm | Best | Average | Worst | Space |
|---|---|---|---|---|
| Bubble | O(n) | O(n²) | O(n²) | O(1) |
| Selection | O(n²) | O(n²) | O(n²) | O(1) |
| Insertion | O(n) | O(n²) | O(n²) | O(1) |
| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) |
| Quick | O(n log n) | O(n log n) | O(n²) | O(log n) |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) |

### Categories of complexity
Constant O(1), logarithmic O(log n), linear O(n), linearithmic O(n log n), quadratic O(n²), cubic O(n³), exponential O(2ⁿ), factorial O(n!).

| Category | Example algorithm | n = 1000 approx. steps |
|---|---|---|
| O(1) | Array access by index | 1 |
| O(log n) | Binary search | 10 |
| O(n) | Linear search | 1,000 |
| O(n log n) | Merge sort | 10,000 |
| O(n²) | Bubble sort | 1,000,000 |
| O(n³) | Naive matrix multiplication | 10⁹ |
| O(2ⁿ) | Naive recursive Fibonacci, subsets | astronomically large |
| O(n!) | Brute-force travelling salesman | even larger |

![A graph showing f(n) staying below c times g(n) after a point n0, illustrating f(n) = O(g(n))](images/big-o-notation-gfg.png)

![A graph showing f(n) sandwiched between c1 times g(n) and c2 times g(n) after a point n0, illustrating Theta notation](images/asymptotic-notation-gfg.png)

*This is what the three notations actually mean. In the first graph **f(n) stays under c·g(n) for every n beyond n0** — g is an **upper bound**, written **f(n) = O(g(n))**, and that is the worst case. In the second graph f(n) is **trapped between c1·g(n) and c2·g(n)** — g is a **tight bound**, written **Θ(g(n))**, the average or exact case. Flip the first picture (f staying **above** c·g(n)) and you have **Ω**, the lower bound or best case. Two things the pictures make obvious and exams test: the bound only has to hold **after some n0**, so small inputs do not matter, and **constants are swallowed by c**, which is why O(3n² + 5n) is just O(n²). The same best/average/worst split applies to **space complexity** as well as time. (Graphs: GeeksforGeeks, "Types of Asymptotic Notations in Complexity Analysis of Algorithms".)*
Complexity is measured for time and space, and each is given for best, average and worst case.

### Time vs space complexity
| Point | Time complexity | Space complexity |
|---|---|---|
| Measures | Number of steps | Extra memory |
| Counted by | Loops, recursion calls | Variables, arrays, call stack |
| Example (merge sort) | O(n log n) | O(n) |
| Trade-off | Can be reduced by using more memory (memoization, hashing) | Can be reduced by recomputing |

### Common exam traps & quick MCQ facts
- Two main measures of efficiency → **time and space**.
- Big-O = **upper bound / worst case**; Ω = **lower bound / best case**; Θ = **tight bound** (GfG and exam keys: **average case**).
- Drop constants and lower terms: `5n³ + 100n² + 7 = O(n³)`.
- Order: `1 < log n < √n < n < n log n < n² < n³ < 2ⁿ < n! < nⁿ`.
- Nested loops multiply; consecutive loops add (keep the larger).
- Loop variable multiplied/divided by a constant → **O(log n)**.
- A loop with a fixed bound (like 10) is **O(1)**, not O(n).
- Recursion adds **stack space** equal to its depth.
- Sum `1 + 2 + … + n = n(n+1)/2 = O(n²)`.
- "NP-class sorting algorithm time" (BIBM key) → **O(n²)** (odd wording; sorting is actually in P).
- If f = O(g) and f = Ω(g) then f = Θ(g).
- Base of log does not matter in Big-O: log₂ n and log₁₀ n differ by a constant.

### How to answer the previous questions
- **"NP-class sorting algorithm time"** → O(n²) (exam key).
- **"Θ notation represents"** → tight bound; among best/base/average/worst choose **average case**.
- **"Two main measures of efficiency"** → time and space.
- **Algorithm vs computational complexity / define computational complexity** → definitions in the first section; algorithm = method, complexity = resources it uses as a function of n.
- **Analyze given C function / code (DPDC, Bangladesh Bank, NPCBL)** → count iterations of each loop, multiply nested loops, add sequential loops, write the sum, drop constants; space = extra variables/arrays/stack. Use worked examples A–C as the model.
- **"What is complexity? Categorize"** → definition + time/space + best/avg/worst + the category table.
- **"What is Big O and Big Omega?"** → formal definitions + upper/lower bound + one proof (worked proof 1).
- **"Complexity of some sorting algorithms"** → the sorting table.
- **Best/worst of binary search, quick sort, DFS** → O(1)/O(log n); O(n log n)/O(n²); O(V+E)/O(V+E).
- **"Complexity O(N²)" (partial question)** → explain nested loops and name bubble/selection/insertion sort.
- **"Describe the algorithm complexity factors"** → the 7-point factor list.
- **"Write an algorithm with O(log n)"** → worked example D or binary search, with the halving argument.

*Source (GfG): types-of-asymptotic-notations-in-complexity-analysis-of-algorithms, understanding-time-complexity-simple-examples (fetched page was short: only O(1), O(n), O(log n) examples) — https://www.geeksforgeeks.org/dsa/types-of-asymptotic-notations-in-complexity-analysis-of-algorithms/. The loop-pattern table, code answers, factors list and space rules are (not from GfG).* Additional GfG page: https://www.geeksforgeeks.org/dsa/analysis-of-algorithms-set-4-analysis-of-loops/ (loop rules, O(log log n), consecutive loops, if-else rule). Worked proofs, examples B–D, n = 1000 table and time-vs-space table: not from GfG.

**Previous MCQ questions:**
- **The time taken by NP-class sorting algorithm is-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*
- **The \Theta notation in asymptotic evaluation represents—** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*
- **Two main measures for the efficiency of an algorithm are?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*

**Previous Written questions:**
- **(a) Algorithm এর Computational Complexity এর মধ্যে পার্থক্য**
- **Analyze the following C function and determine its Big O Time Complexity and Space Complexity. Explain your reasoning.** *[Dhaka Power Distribution Company (DPDC) Post: Junior Assistant Manager Exam Taker: BUET Date: 27.06.2025 [bitbox it book 83-84]]*
- **Analyze the time and space complexity of the following code:**
- **What is complexity of Algorithm? Categorize complexity of Algorihm.** *[BKSP Assistant Programmer 13.07.2024 compact it 1458 (ET: N/A)]*
- **(ক) Algorithm-এর Computational Complexity এর সংজ্ঞা লিখুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **Including Time and Space complexity....** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 553 (ET: BIBM)]*
- **What is complexity? Find the Complexity from code and explain.** *[NPCBL Executive Trainee (Software) 26.05.2023 compact it 501 (ET: IBA)]*
- **What is Big O and Big Omega?** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 498 (ET: N/A)]*
- **(খ) অ্যালগরিদমের complexity বলতে কী বোঝায়? কয়েকটি Sorting algorithm এর complexity উল্লেখ করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 606 (ET: N/A)]*
- **Find out Best case, Worst case complexity of Binary search, Quick sort, Depth First Search.** *[RPGCL Assistant Manager (ICT) 2022 compact it 653 (ET: BUET)]*
- **Data structure: Complexity O(N^2). [Full question collect সম্ভব হয় নি]** *[RAKUB Programmer (PO) 12.10.2021 compact it 853 (ET: N/A)]*
- **There are no well-defined standards for writing algorithms. Efficiency of an algorithm depends on several factors. Similarly, complexity of an algorithm also depends of several factors. Describe the algorithm complexity factors.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 983-984 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **Write an algorithm which complexity is O(logn).** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1122 (ET: BUET)]*
- **Find time and space complexity like below pseudo code.** *[Bangladesh Bank Assistant Programmer 2016 compact it 1266 (ET: N/A)]*

## Bubble, Selection & Insertion Sort (4, 12)

### Why learn these three?
- They are the three **simple, comparison-based, in-place O(n²)** sorts. Every exam asks to trace one of them by hand.
- **Sorting** = arranging items in ascending (small → big) or descending (big → small) order.
- Terms used below:
  - **Pass** = one full sweep of the outer loop.
  - **In-place** = needs only O(1) extra memory.
  - **Stable** = equal items keep their original relative order.
  - **Adaptive** = runs faster when input is already (nearly) sorted.
  - **Inversion** = a pair (i < j) with A[i] > A[j]. Number of inversions = how "unsorted" the array is.

### Bubble sort
- Repeatedly compare **adjacent** items and swap if they are in the wrong order. After pass 1 the **largest** item is at the end. After k passes the k largest are in place.
- Name: big items "bubble up" to the end like air bubbles rising in water.
- Optimisation: keep a `swapped` flag. If a full pass has no swap, stop. This gives **O(n) best case**.
- **Algorithm:**
```
for i = 0 to n-2
  swapped = false
  for j = 0 to n-2-i
    if A[j] > A[j+1] : swap(A[j], A[j+1]); swapped = true
  if swapped == false : break
```
- Time: best O(n) (with flag), average and worst **O(n²)**. Space **O(1)**. Stable, in-place.
- **Number of comparisons (no flag):** `(n−1) + (n−2) + … + 1 = n(n−1)/2` → **O(n²) comparisons** (MCQ "Bubble sort sorts n items using O(n²) comparisons").
- **Number of swaps** = number of inversions (0 when sorted, n(n−1)/2 when reverse sorted).
- **Worked example (swap count):** `5, 8, 3, 6, 2` (ascending)
  - Pass 1: (8,3) swap → 5,3,8,6,2; (8,6) swap → 5,3,6,8,2; (8,2) swap → 5,3,6,2,8. Swaps: 3
  - Pass 2: (5,3) swap → 3,5,6,2,8; (6,2) swap → 3,5,2,6,8. Swaps: 2
  - Pass 3: (5,2) swap → 3,2,5,6,8. Swaps: 1
  - Pass 4: (3,2) swap → 2,3,5,6,8. Swaps: 1
  - **Total swaps = 7** (equal to the number of inversions).
- Good: simple, no extra memory, stable. Bad: very slow for big data, mostly used for teaching.

**Full comparison-by-comparison trace of `5, 8, 3, 6, 2`** (use this format for "show every step"):

| Pass | Compare | Swap? | Array after |
|---|---|---|---|
| 1 | 5,8 | No | 5 8 3 6 2 |
| 1 | 8,3 | Yes | 5 3 8 6 2 |
| 1 | 8,6 | Yes | 5 3 6 8 2 |
| 1 | 8,2 | Yes | 5 3 6 2 **8** |
| 2 | 5,3 | Yes | 3 5 6 2 8 |
| 2 | 5,6 | No | 3 5 6 2 8 |
| 2 | 6,2 | Yes | 3 5 2 **6 8** |
| 3 | 3,5 | No | 3 5 2 6 8 |
| 3 | 5,2 | Yes | 3 2 **5 6 8** |
| 4 | 3,2 | Yes | **2 3 5 6 8** |

10 comparisons = n(n−1)/2 = 5·4/2, 7 swaps. Inversion check: (5,3)(5,2)(8,3)(8,6)(8,2)(3,2)(6,2) = 7 ✓.

**C program (GfG optimised version):**
```c
#include <stdio.h>
#include <stdbool.h>

void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }

void bubbleSort(int arr[], int n) {
    bool swapped;
    for (int i = 0; i < n - 1; i++) {          /* n-1 passes            */
        swapped = false;
        for (int j = 0; j < n - i - 1; j++) {  /* last i items in place */
            if (arr[j] > arr[j + 1]) {
                swap(&arr[j], &arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;                   /* already sorted: stop  */
    }
}

int main(void) {
    int a[] = {5, 8, 3, 6, 2}, n = 5;
    bubbleSort(a, n);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);   /* 2 3 5 6 8 */
    return 0;
}
```
**Time complexity derivation (BPSC "find time complexity"):** outer loop n−1 times, inner loop n−1−i times → total n(n−1)/2 comparisons → worst/average **O(n²)**. With the flag, a sorted input needs one pass of n−1 comparisons → best **O(n)**.

### Selection sort
- Find the **minimum** of the unsorted part and swap it to the front. Repeat.
- GfG: "repeatedly identifies the smallest (or largest) element from the unsorted portion and moves it to its correct position."
- **Algorithm:**
```
for i = 0 to n-2
  min = i
  for j = i+1 to n-1
    if A[j] < A[min] : min = j
  swap(A[i], A[min])
```
- Time: **O(n²) in all cases** (best, average, worst). Space O(1). **Not stable**. Only **n−1 swaps**.
- Why O(n²) even when sorted? The inner loop must still scan the whole unsorted part to be sure it found the minimum: (n−1) + (n−2) + … + 1 = n(n−1)/2 comparisons **always**.
- **Best / average / worst (Cadet College question):** best Θ(n²), average Θ(n²), worst Θ(n²); swaps O(n).
- **Worked example:** `45, 72, 80, 65, 84, 52, 37` (ascending)
  - Pass 1: min 37 ↔ 45 → 37, 72, 80, 65, 84, 52, 45
  - Pass 2: min 45 ↔ 72 → 37, 45, 80, 65, 84, 52, 72
  - Pass 3: min 52 ↔ 80 → 37, 45, 52, 65, 84, 80, 72
  - Pass 4: min 65 already there
  - Pass 5: min 72 ↔ 84 → 37, 45, 52, 65, 72, 80, 84
  - Pass 6: 80 in place → **37, 45, 52, 65, 72, 80, 84**
  - For **descending** order (the Bangla question asks for marks from high to low) pick the **maximum** each time: 84, 80, 72, 65, 52, 45, 37.

**Descending trace of the same marks (NTRCA "নিম্নক্রমানুযায়ী"):**
| Pass | Max of unsorted part | Swap with position | Array after |
|---|---|---|---|
| 1 | 84 | 45 (pos 0) | **84**, 72, 80, 65, 45, 52, 37 |
| 2 | 80 | 72 (pos 1) | 84, **80**, 72, 65, 45, 52, 37 |
| 3 | 72 | already at pos 2 | 84, 80, **72**, 65, 45, 52, 37 |
| 4 | 65 | already at pos 3 | 84, 80, 72, **65**, 45, 52, 37 |
| 5 | 52 | 45 (pos 4) | 84, 80, 72, 65, **52**, 45, 37 |
| 6 | 45 | already at pos 5 | **84, 80, 72, 65, 52, 45, 37** |

**C function (GfG):**
```c
void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min_idx = i;                       /* assume first is min  */
        for (int j = i + 1; j < n; j++)
            if (arr[j] < arr[min_idx]) min_idx = j;
        int temp = arr[i];                     /* one swap per pass    */
        arr[i] = arr[min_idx];
        arr[min_idx] = temp;
    }
}
/* 64 25 12 22 11  ->  11 12 22 25 64 */
```
- **Why not stable?** Example `4a, 4b, 1`: pass 1 swaps 4a with 1 → `1, 4b, 4a`. The two 4s changed order (example not from GfG).
- GfG pros: simple, in-place, **fewest swaps** → good when memory **writes are costly** (e.g. flash memory). It is the base idea of **heap sort**.

### Insertion sort
- Like sorting playing cards in your hand. The left part is sorted. Take the next item and **insert** it at the right place by shifting bigger items right.
- **Algorithm:**
```
for i = 1 to n-1
  key = A[i]; j = i-1
  while j >= 0 and A[j] > key : A[j+1] = A[j]; j = j-1
  A[j+1] = key
```
- Time: best **O(n)** (already sorted), average and worst **O(n²)**. Space O(1). Stable, in-place, **adaptive, online**.
- Worst case = **reverse sorted** input (every key moves to the front). **Online** = it can sort items as they arrive one by one.
- **Worked example:** `14, 33, 27, 10, 35, 19, 48, 44`
  - Insert 33 → 14, 33
  - Insert 27 → 14, 27, 33
  - Insert 10 → 10, 14, 27, 33
  - Insert 35 → 10, 14, 27, 33, 35
  - Insert 19 → 10, 14, 19, 27, 33, 35
  - Insert 48 → 10, 14, 19, 27, 33, 35, 48
  - Insert 44 → **10, 14, 19, 27, 33, 35, 44, 48**
- Used inside hybrid sorts (IntroSort, TimSort) and bucket sort. Best for small or nearly sorted lists.

**Full array after every pass (BREB format):**
| Pass (i) | key | Shifts | Array after pass |
|---|---|---|---|
| start | — | — | 14 33 27 10 35 19 48 44 |
| 1 | 33 | 0 | 14 33 27 10 35 19 48 44 |
| 2 | 27 | 1 (33) | 14 27 33 10 35 19 48 44 |
| 3 | 10 | 3 (33, 27, 14) | 10 14 27 33 35 19 48 44 |
| 4 | 35 | 0 | 10 14 27 33 35 19 48 44 |
| 5 | 19 | 3 (35, 33, 27) | 10 14 19 27 33 35 48 44 |
| 6 | 48 | 0 | 10 14 19 27 33 35 48 44 |
| 7 | 44 | 1 (48) | **10 14 19 27 33 35 44 48** |

**C program (GfG) — "Write a program to sort numbers using insertion sort":**
```c
#include <stdio.h>

void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; ++i) {
        int key = arr[i];          /* card to insert                    */
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];   /* shift bigger item one step right  */
            j = j - 1;
        }
        arr[j + 1] = key;          /* drop the card in the gap          */
    }
}

void printArray(int arr[], int n) {
    for (int i = 0; i < n; ++i) printf("%d ", arr[i]);
    printf("\n");
}

int main(void) {
    int arr[] = {12, 11, 13, 5, 6};
    int n = sizeof(arr) / sizeof(arr[0]);
    insertionSort(arr, n);
    printArray(arr, n);            /* Output: 5 6 11 12 13 */
    return 0;
}
```

### Side-by-side
| Point | Bubble | Selection | Insertion |
|---|---|---|---|
| Idea | Swap neighbours | Pick minimum | Insert into sorted part |
| Best | O(n) | O(n²) | O(n) |
| Average | O(n²) | O(n²) | O(n²) |
| Worst | O(n²) | O(n²) | O(n²) |
| Space | O(1) | O(1) | O(1) |
| Stable | Yes | No | Yes |
| In-place | Yes | Yes | Yes |
| Swaps | Many | Fewest (n−1) | Shifts |
| Adaptive | Yes | No | Yes |
| Online | No | No | Yes |
| Speed in test of 10,000 random ints (GfG) | slowest (0.13 s) | 0.035 s | fastest (0.018 s) |

![Bubble sort first pass on 5, 6, 1, 3: 6 and 1 are swapped, then 6 and 3 are swapped, leaving 6 at the end as the first sorted element](images/bubble-sort-gfg.webp)

![Selection sort step 1 on 64, 25, 12, 22, 11: the minimum element 11 is found and swapped with the current element 64 at index 0](images/selection-sort-gfg.webp)

![Insertion sort on 23, 1, 10, 5, 2 over four passes, each pass taking the next element and sliding it back into its place in the sorted left part](images/insertion-sort-gfg.png)

*The three simple sorts, side by side, doing the same job three different ways. **Bubble** compares **neighbours** and swaps them, so after one pass the largest value has bubbled to the end. **Selection** scans the unsorted part for the **minimum** and swaps it into the front — note it does **one swap per pass, at most n-1 in total**, the fewest of any of these. **Insertion** takes the next element and **slides it back** into the already-sorted left part, which is why it finishes in **O(n) on already-sorted input** and why it is the only **online** sort of the three (it can sort data as it arrives). All three are **O(n²)** in the worst case; bubble and insertion are **stable**, selection is **not**. (Diagrams: GeeksforGeeks, "Bubble Sort", "Selection Sort" and "Insertion Sort".)*
All three are simple O(n²) sorts. They differ in how they move items.

### Advantages, disadvantages, uses (GfG)
| Sort | Advantages | Disadvantages | Use when |
|---|---|---|---|
| Bubble | Easiest to code, stable, no extra memory, detects sorted input | Slowest in practice, many swaps | Teaching, tiny or almost-sorted data |
| Selection | Fewest swaps, in-place, simple | Always O(n²), not stable | Writes are expensive; small data |
| Insertion | Stable, adaptive, online, fast on small/nearly sorted data | O(n²) on big random data | Small lists, nearly sorted lists, inside TimSort/IntroSort/bucket sort |

### Common exam traps & quick MCQ facts
- Bubble sort complexity → **O(n²)** (average/worst); best O(n) only with the swapped flag.
- Bubble sort uses **O(n²) comparisons**: exactly n(n−1)/2 without the flag.
- Selection sort correct characteristic → **time complexity O(n²)**; it **is** comparison-based and **is** in-place.
- Selection sort is **O(n²) even on sorted input** and is **not stable**.
- Selection sort makes the **minimum number of swaps** (at most n−1).
- Insertion sort best case **O(n)** (sorted input); worst case reverse-sorted input.
- Bubble and insertion are **stable**; selection is not.
- Number of bubble-sort swaps = number of **inversions** (5, 8, 3, 6, 2 → 7).
- After k bubble passes the **k largest** items are at the end; after k selection passes the **k smallest** are at the front.
- All three need **O(1)** extra space.
- Insertion sort is **online** and used inside **TimSort** and **IntroSort**.
- Max passes needed by bubble sort = **n − 1**.

### How to answer the previous questions
- **"Correct characteristic of selection sort"** → Time complexity O(n²).
- **"Complexity of bubble sort"** → O(n²) (best O(n) with flag).
- **"Bubble sort sorts n items using?"** → O(n²) comparisons.
- **Selection sort algorithm + best/avg/worst (Cadet College)** → pseudocode/C function + "all three cases Θ(n²) because the inner scan always runs fully; swaps O(n)".
- **Insertion sort of 14, 33, 27, 10, 35, 19, 48, 44 (BREB)** → the per-pass table above.
- **Bubble sort with every step (Passport, NTRCA 5,8,3,6,2)** → the comparison-by-comparison table; final 2 3 5 6 8.
- **Number of swaps for 5, 8, 3, 6, 2** → **7**.
- **Bubble sort algorithm + time complexity (BPSC)** → algorithm + the n(n−1)/2 derivation.
- **Program for insertion sort (Sonali/Janata, Bangladesh Bank)** → the C program with output.
- **"How does bubble sort work, with example" / "write bubble sort with example"** → definition, algorithm, one traced example, complexity, stable/in-place.
- **Selection sort of 45, 72, 80, 65, 84, 52, 37 (NWPGCL ascending; NTRCA descending)** → ascending pass list or descending table above.
- **"Write selection sort algorithm" (NTRCA)** → the pseudocode with min index and one swap per pass.

*Source (GfG): bubble-sort-algorithm, insertion-sort-algorithm, comparison-among-bubble-sort-selection-sort-and-insertion-sort, analysis-of-different-sorting-techniques — https://www.geeksforgeeks.org/dsa/bubble-sort-algorithm/. The selection-sort pseudocode and my step-by-step traces of the exam arrays are worked out by me (not from GfG).* Additional GfG pages: https://www.geeksforgeeks.org/dsa/selection-sort-algorithm-2/ , https://www.geeksforgeeks.org/dsa/insertion-sort-algorithm/ (trace tables of exam arrays, stability counter-example, inversion check: not from GfG).

**Previous MCQ questions:**
- **Which is correct characteristic of Selection Sort?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*
- **The complexity of Bubble short algorithm is-** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Probashi Kallyan Bank Assistant Programmer: 2019 compact it 217 (ET: AUST)]*
- **Bubble sort algorithm sorts n data items using?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*
- **The complexity of Bubble sort algorithm is-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*

**Previous Written questions:**
- **(b) Write down the selection sort algorithm. Find out the best case, average case, and worst case time completely.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1448 (ET: N/A)]*
- **Sort the following array using Insertion sort. 14, 33, 27, 10, 35, 19, 48, 44.** *[BREB Assistant Programmer (AP) 21.02.2025 compact it 1334 (ET: N/A)]*
- **(খ) Bubble sort algorithm ব্যবহার করে নিচের সংখ্যাগুলো sort করুন। প্রতিটি ধাপ প্রদর্শন করতে হবে।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **How many member of swapping is needed to sort the number sequence 5, 8, 3, 6, 2 in ascending order using bubble sort.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 672 (ET: N/A)]*
- **(i) Bubble sort Algorithm লিখুন। এ অ্যালগরিদমটির Time Complexity বের করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 783 (ET: N/A)]*
- **Insertion sort is a simple sorting algorithm. Write a program to sort some given numbers using insertion sort algorithm.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 989-990 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **Bubble Sort কীভাবে কাজ করে উদাহরণসহ বুঝিয়ে লিখুন?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1021 (ET: N/A)]*
- **Selection Sort টেকনিক ব্যবহার করে নিম্নোক্ত ডাটা গুলোকে সর্টিং করুন। 45, 72, 80, 65, 84, 52, 37** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1039-1040 (ET: DPI)]*
- **(গ) উদাহরনসহ Bubble sort algorithm লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1076-1077 (ET: N/A)]*
- **(ক) নিম্নের সংখ্যাগুলোকে ঊর্ধ্বক্রমানুসারে সাজানোর জন্য Bubble Sort কিভাবে কাজ করবে তা ধাপে ধাপে প্রদর্শন করুন। 5, 8, 3, 6, 2** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1087 (ET: N/A)]*
- **(ক) Selection sort পদ্ধতির Algorithm লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1087-1088 (ET: N/A)]*
- **(খ) ৭ জন ছাত্রের পরীক্ষার প্রাপ্ত Marks দেওয়া আছে: 45, 72, 80, 65, 84, 52, 37 Selection short ব্যবহার করে নম্বরগুলো নিম্নক্রমানুযায়ী সাজানোর প্রক্রিয়া ধাপে ধাপে লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1088 (ET: N/A)]*

## Sorting Algorithms Overview (Complexity, Stability, In-place, Choosing) (10, 4)

### What is sorting?
Sorting means arranging data in order (ascending or descending). Sorting algorithms are grouped as **comparison-based** (compare two items) and **non-comparison** (count or use digits: Counting, Radix, Bucket).
- **Why sort?** Sorted data makes searching (binary search), finding duplicates, finding median/min/max, merging lists and printing reports easy.
- **Real-life analogy:** arranging exam scripts by roll number before entering marks, or arranging playing cards in your hand.

### Classification (GfG)
| Basis | Group 1 | Group 2 |
|---|---|---|
| How order is decided | **Comparison-based:** Bubble, Insertion, Selection, Merge, Heap, Quick | **Non-comparison:** Radix, Counting, Bucket |
| Extra memory | **In-place:** Bubble, Selection, Insertion, Quick, Heap | **Out-of-place:** Merge (extra array); all non-comparison sorts |
| Equal keys | **Stable:** Bubble, Insertion, Merge, Counting, Radix, Bucket | **Unstable:** Selection, Quick, Heap, Shell |
| Data arrival | **Online:** Insertion only | **Offline:** all others |
| Where data lives | **Internal:** all data in RAM | **External:** data on disk (external merge sort) |
| Method | **Iterative / simple:** Bubble, Selection, Insertion | **Divide & conquer:** Merge, Quick |
- **Lower bound fact (not from GfG):** any comparison-based sort needs **Ω(n log n)** comparisons in the worst case. Only non-comparison sorts (counting, radix, bucket) can be linear, and only for special data (small integer range, fixed-length keys).

### Master complexity table (learn this!)
| Algorithm | Best | Average | Worst | Extra space | Stable? | In-place? |
|---|---|---|---|---|---|---|
| Bubble | O(n) | O(n²) | O(n²) | O(1) | Yes | Yes |
| Selection | O(n²) | O(n²) | O(n²) | O(1) | No | Yes |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | Yes | Yes |
| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes | No |
| Quick | O(n log n) | O(n log n) | **O(n²)** | O(log n) | No | Yes |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | No | Yes |
| Radix | O(nk) | O(nk) | O(nk) | O(n+k) | Yes | No |
| Counting | O(n+k) | O(n+k) | O(n+k) | O(k) | Yes | No |
| Bucket | O(n+k) | O(n+k) | O(n²) | O(n) | Yes | No |
- Bubble and insertion get O(n) best case only when the array is already sorted (bubble needs the "swapped" flag).
- k = number of digits (radix) or range of values (counting, bucket). GfG writes best as Ω, average as Θ and worst as O in this table.

### Passes and stability table (GfG)
| Algorithm | Efficiency | Passes | Stability |
|---|---|---|---|
| Bubble | O(n²) | n−1 | Stable |
| Selection | O(n²) | n−1 | Unstable |
| Insertion | O(n) to O(n²) | n−1 | Stable |
| Quick | O(n log n) to O(n²) | log n to n−1 | Unstable |
| Merge | O(n log n) | log n | Stable |
| Shell | O(n) to O(n²) | log n | Unstable |
| Radix | O(n) | number of digits | Stable |

### Key definitions
- **Stable sort:** equal keys keep their original order. Bubble, Insertion, Merge (and Counting, Radix) are stable. Selection, Quick, Heap are **not**.
  - Selection sort example: `[4, 4, 1, 3]` → swapping 1 with the first 4 puts the two 4s in a new order.
  - **Why it matters (GfG):** sorting records like (Dave, A), (Alice, B), (Ken, A), (Eric, B), (Carol, A) by section. If they were first sorted by name, a **stable** sort by section gives (Carol, A), (Dave, A), (Ken, A), (Alice, B), (Eric, B) — names stay alphabetical inside each section. An unstable sort may give (Eric, B) before (Alice, B).
  - For plain integers stability does not matter; it matters for **key–value records**.
  - Any unstable comparison sort can be made stable by adding the **original position** as a tie-breaker (costs about O(n) extra space) (GfG).
- **In-place sort:** uses no (or only O(1)/O(log n)) extra array. Merge sort is **not** in-place, it needs an extra array.
- **Online sort:** can sort while data keeps arriving. Only **Insertion sort** is online.
- **Adaptive:** faster when data is nearly sorted (Bubble with flag, Insertion).
- **Inversion:** a pair `i < j` with `A[i] > A[j]`. The **maximum inversions** happen when the array is **reverse (descending) sorted**: `n(n−1)/2`. A sorted array has 0 inversions. Insertion sort's running time is about `n + inversions`.
  - Example: `[5, 4, 3, 2, 1]` has 5·4/2 = **10** inversions; `[1, 2, 3, 8, 15, 10]` has only **1** inversion (15, 10).

### Which sort should I choose? (exam favourites)
| Situation | Best choice | Why |
|---|---|---|
| Nearly sorted / already sorted data (`1,2,3,8,15,10`) | **Insertion sort** | About O(n); Quick sort degrades to O(n²) |
| All elements equal | **Insertion sort** | O(n) |
| Unknown data, need guaranteed speed and stability | **Merge sort** | Always O(n log n) |
| Random linked list, fastest | **Merge sort** | Needs no random access, no extra array for lists |
| Very little extra memory, many items | **Heap sort** (or Quick) | In-place, O(1) extra |
| 1 GB data but only 100 MB RAM | **External merge sort** | Sort 100 MB chunks, write them out, then merge the sorted chunks |
| Least dependent on initial order | **Merge / Heap sort** | Same time for every input |
| Small integers in a small range | **Counting / Radix** | Linear time |
| Slowest of the usual set | **Bubble sort** (O(n²), many swaps) | |
| Memory writes are costly | **Selection sort** | At most n−1 swaps |
| Data arrives as a stream | **Insertion sort** | Online |
- "Fastest" in practice on random data: **Quick sort** (average O(n log n), small constants, cache-friendly). Merge sort is guaranteed. Radix is linear for fixed-length keys.
- Selection sort makes only **O(n) swaps** (minimum writes). Insertion sort does fewer comparisons than selection in practice.
- Merge sort is a **divide and conquer** sort. Quick sort is also divide and conquer (and can be seen as a randomised algorithm when the pivot is random). Its **randomised** version still has worst case O(n²) (very unlikely).

### External merge sort — worked example (1 GB data, 100 MB RAM)
1. Read 100 MB of data into RAM, sort it with an internal sort (quick/heap sort), write it to disk as **run 1**.
2. Repeat → 10 sorted runs of 100 MB each.
3. **k-way merge:** open all 10 runs, keep a small buffer (≈ 9 MB) per run plus an output buffer, repeatedly pick the smallest front item (a min-heap of 10 items helps) and write it to the output file.
4. Result: one sorted 1 GB file, each item read and written about twice. (not from GfG)

### Describe four sorting algorithms with example (DU written)
Use one short array `[29, 10, 14, 37, 13]` for all four.
1. **Bubble sort** — swap neighbours; pass 1 → `10, 14, 29, 13, 37` (largest at end); repeat → `10, 13, 14, 29, 37`. O(n²), stable.
2. **Selection sort** — pick minimum and swap to front; pass 1 swaps 10 and 29 → `10, 29, 14, 37, 13`; pass 2 swaps 13 and 29 → `10, 13, 14, 37, 29`; … → sorted. O(n²), not stable.
3. **Insertion sort** — insert each item into the sorted left part: `[29]` → `[10, 29]` → `[10, 14, 29]` → `[10, 14, 29, 37]` → `[10, 13, 14, 29, 37]`. O(n²), best O(n).
4. **Merge sort** — split `[29, 10]` `[14, 37, 13]` → sort halves `[10, 29]` `[13, 14, 37]` → merge `[10, 13, 14, 29, 37]`. O(n log n), stable, O(n) space.
(Quick sort can replace any of them: pivot 13 → `[10] 13 [29, 14, 37]` → recurse.) (traces not from GfG)

### Passes and swaps
- Bubble, Selection, Insertion all take up to **n−1 passes**. Merge sort has about **log n** levels.
- Bubble sort swaps = number of inversions.

### Time complexity from a recurrence
- Merge sort `T(n) = 2T(n/2) + n` → `O(n log n)`. Quick sort worst case `T(n) = T(n−1) + n` → `O(n²)`.
- Quick sort best/average `T(n) = 2T(n/2) + n` → O(n log n) (balanced pivot).
- Heap sort: build heap O(n) + n deletions × O(log n) → O(n log n).

| Family | Algorithms | Time | Why it is in this family |
|---|---|---|---|
| **Comparison, simple** | Bubble, Selection, Insertion | **O(n²)** | They decide order by asking "is a > b?" and move elements one position at a time. |
| **Comparison, divide & conquer / heap** | Merge, Quick, Heap | **O(n log n)** | Still comparison based, but each comparison settles a whole half or a whole heap level, not one neighbour. |
| **Non-comparison** | Counting, Radix, Bucket | **O(n + k)**, **O(nk)**, **O(n + k)** avg | They never compare two elements — the **value itself is used as an index**, which is the only way to beat the bound below. |

**The line that matters:** any sort that decides order purely by comparing pairs cannot
do better than **Ω(n log n)** in the worst case — that is a proven lower bound, not a
missing idea. Counting, radix and bucket sort escape it only because they stop comparing
and start indexing, which is why they need to know the **range of the values (k)** in advance.
Simple sorts are O(n²). Divide-and-conquer or heap sorts are O(n log n). Counting, radix and bucket avoid comparisons.

### Common exam traps & quick MCQ facts
- **Not in-place** (comparison sorts) → **Merge sort**.
- **Not stable** → **Selection, Quick, Heap** (and Shell).
- **Only online sort** → **Insertion sort**.
- Maximum inversions → array in **reverse (descending) order**, count n(n−1)/2.
- Quick sort worst case **O(n²)** (sorted/reverse input with first/last pivot); merge and heap are **O(n log n) always**.
- Least dependent on input order → **Merge sort** (also heap sort; selection sort's time is also input-independent at O(n²)).
- Linked list, minimum time → **Merge sort**.
- Small extra memory, many items → **Heap sort**.
- 1 GB data, 100 MB RAM → **external (merge) sort**.
- Fastest in general practice → **Quick sort**; slowest → **Bubble sort**.
- Nearly sorted `{1, 2, 3, 8, 15, 10}` → **Insertion sort**.
- Comparison sorts cannot beat **Ω(n log n)** worst case; counting sort is O(n + k).
- Merge sort space O(n); quick sort O(log n) stack; heap sort O(1).
- Radix sort uses a **stable** sort (counting sort) per digit.

### How to answer the previous questions
- **Random linked list, minimum time** → Merge sort.
- **Least dependent on initial ordering** → Merge sort.
- **Very small extra memory, many items** → Heap sort.
- **Not an in-place algorithm** → Merge sort.
- **Maximum inversions** → reverse (descending) sorted array.
- **S = {1, 2, 3, 8, 15, 10}, fastest** → Insertion sort (nearly sorted, 1 inversion).
- **"কোন Algorithm দ্রুত sorting করে?" / "Fastest sorting algorithm?"** → Quick sort in practice (average O(n log n)); mention merge/heap guarantee O(n log n) and counting/radix linear for small integer keys.
- **Not stable in typical implementation** → Quick sort / Heap sort / Selection sort (whichever is in the options).
- **1 GB with 100 MB RAM** → External merge sort (explain the 4 steps for written).
- **Slowest algorithm** → Bubble sort.
- **Best/worst/average of given sorting algorithms (DPDC)** → copy rows from the master table.
- **Worst case of bubble, quick, merge (BTCL)** → O(n²), O(n²), O(n log n).
- **Describe four types of sorting with example** → the four-algorithm section above.

*Source (GfG): analysis-of-different-sorting-techniques, comparison-among-bubble-sort-selection-sort-and-insertion-sort — https://www.geeksforgeeks.org/dsa/analysis-of-different-sorting-techniques/. The external-sort recipe and the maximum-inversion formula `n(n−1)/2` are (not from GfG).* Additional GfG page: https://www.geeksforgeeks.org/dsa/stable-and-unstable-sorting-algorithms/ (student-record stability example, making unstable sorts stable). Classification table rows on internal/external, Ω(n log n) lower bound, four-algorithm traces: not from GfG.

**Previous MCQ questions:**
- **Which of the following sorting algorithms can be used to sort a random linked list with minimum time complexity?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*
- **Which of the following sort algorithms has execution time that is least dependent on initial ordering of the input?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*
- **If we have a very small amount of additional memory, but a large number of items to sort, which of the following sorting algorithm should we use?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)]*
- **Which of the following is not an in-place algorithm?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
- **An inversion in a an array A[] is a pair (A[i], A[j] such that A[i]>A[j} and i<j. An array will have maximum number of inversions if it is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
- **Given a sequence, S= {1, 2, 3, 8, 15, 10}; which of the following algorithms will be the fasted to sort this sequence in ascending order?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
- **কোন Algorithm টি দ্রুত sorting করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*
- **Which of the following is not a stable sorting algorithm in its typical implementation?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*
- **You have to sort 1GB of data with only 100MB of available main memory. Which sorting technique will be more appropriate?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*
- **Which is the slowest algorithm?** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*

**Previous Written questions:**
- **Write the Best case, worst case and average case time complexity for the following sorting algorithms.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1365 (ET: BUET)]*
- **Fastest sorting algorithms?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **Bubble sort, Quick sort and Merge sort algorithm এর Worst case complexity নির্ণয় কর।** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*
- **Describe four types sorting algorithm with example.** *[Combined Bank Senior Officer (IT/ICT) 2019 compact it 1114-1115 (ET: DU)]*

## Shortest Path (Dijkstra, Bellman-Ford, Floyd-Warshall) (4, 10)

### What is the shortest path problem?
- A **weighted graph** has a number (weight/cost) on every edge — distance, time, money, power loss.
- **Shortest path** from u to v = the path whose **total weight is smallest** (not the one with fewest edges, unless the graph is unweighted).
- **Variants:**
  - **Single-source:** from one source to every other vertex (Dijkstra, Bellman-Ford, BFS).
  - **Single-pair:** from one source to one target (run single-source and stop at the target; A\*).
  - **All-pairs:** between every pair (Floyd-Warshall, Johnson, or Dijkstra from every vertex).
- **Real-life analogy:** Google Maps choosing the fastest road route; a router choosing the cheapest path for a packet.
- **Relaxation** (the heart of all these algorithms): for an edge u → v with weight w, **if `dist[u] + w < dist[v]` then `dist[v] = dist[u] + w`** and set `parent[v] = u`. "Can I reach v cheaper by going through u?"

### Choosing an algorithm (exam favourite)
| Graph | Use | Time |
|---|---|---|
| **Unweighted** | **BFS** (queue) | O(V + E) |
| Weighted, **non-negative** weights, single source | **Dijkstra** | O(E log V) (with a heap) |
| Weighted, **negative** edges allowed, single source | **Bellman–Ford** | O(V · E) |
| **All pairs** | **Floyd–Warshall** | O(V³), space O(V²) |
| DAG | Topological order | O(V + E) |
| With a heuristic | A\* | O(E log V) |
- "Most efficient shortest path between two nodes in an undirected weighted graph" → **Dijkstra**.
- "Dijkstra in **linear** time on an **unweighted** graph" → use a **Queue** (that is BFS).

### Dijkstra's algorithm (greedy)
1. Set `dist[source] = 0`, all other `dist = ∞`. No vertex is finalised yet.
2. Pick the **unfinished vertex `u` with the smallest `dist`**. Mark it finalised.
3. **Relax** every edge `(u, v)`: if `dist[u] + w(u,v) < dist[v]`, set `dist[v] = dist[u] + w(u,v)`.
4. Repeat until all vertices are finalised (or the target is finalised).
- Uses a **priority queue** (min-heap). Time `O(E log V)`, space O(V).
- GfG time detail: heap version **O((V + E) log V)**; simple **array** version **O(V²)** (better for dense graphs where E ≈ V²).
- **Fails with negative edges** because a finalised vertex is never revisited, but a negative edge later could give a shorter path.
  - GfG wording: Dijkstra "assumes that once a vertex u is picked from the priority queue … its shortest distance is finalized — it will never change in the future."
  - Tiny counter-example (not from GfG): A→B 2, A→C 3, C→B −2. Dijkstra finalises B = 2, but the true shortest A→C→B = 1.
- **Own small example:** vertices A, B, C, D. Edges A-B 4, A-C 1, C-B 2, B-D 5, C-D 8. From A: dist A=0. Pick A: B=4, C=1. Pick C(1): B=min(4, 1+2=3)=3, D=9. Pick B(3): D=min(9, 3+5=8)=8. Pick D. Shortest A→D = **8** via A-C-B-D.
- **Write-the-steps template for "pathfinding robot / substations" questions:** model places as vertices and roads as weighted edges → run Dijkstra → read the path back with a `parent[]` array.

**Worked example 2 (GfG graph) — full distance table.** Edges 0→1 (4), 0→2 (8), 1→2 (3), 1→4 (6), 2→3 (2), 3→4 (10); source 0.

| Step | Picked (finalised) | d[0] | d[1] | d[2] | d[3] | d[4] |
|---|---|---|---|---|---|---|
| init | — | 0 | ∞ | ∞ | ∞ | ∞ |
| 1 | 0 | **0** | 4 | 8 | ∞ | ∞ |
| 2 | 1 (4) | 0 | **4** | min(8, 4+3)=7 | ∞ | 4+6=10 |
| 3 | 2 (7) | 0 | 4 | **7** | 7+2=9 | 10 |
| 4 | 3 (9) | 0 | 4 | 7 | **9** | min(10, 19)=10 |
| 5 | 4 (10) | 0 | 4 | 7 | 9 | **10** |

**Answer:** `[0, 4, 7, 9, 10]`. Paths: 0→1 = 4; 0→1→2 = 7; 0→1→2→3 = 9; 0→1→4 = 10.

**C program — Dijkstra with an adjacency matrix (O(V²) array version):**
```c
#include <stdio.h>
#include <limits.h>
#define V 5

int minDist(int dist[], int done[]) {            /* pick smallest unfinished */
    int min = INT_MAX, idx = -1;
    for (int v = 0; v < V; v++)
        if (!done[v] && dist[v] < min) { min = dist[v]; idx = v; }
    return idx;
}

void dijkstra(int g[V][V], int src) {
    int dist[V], done[V];
    for (int i = 0; i < V; i++) { dist[i] = INT_MAX; done[i] = 0; }
    dist[src] = 0;
    for (int c = 0; c < V - 1; c++) {
        int u = minDist(dist, done);
        done[u] = 1;                              /* finalise u */
        for (int v = 0; v < V; v++)               /* relax u's edges */
            if (!done[v] && g[u][v] && dist[u] != INT_MAX
                && dist[u] + g[u][v] < dist[v])
                dist[v] = dist[u] + g[u][v];
    }
    for (int i = 0; i < V; i++) printf("%d %d\n", i, dist[i]);
}

int main(void) {
    int g[V][V] = { {0,4,8,0,0}, {0,0,3,0,6}, {0,0,0,2,0},
                    {0,0,0,0,10}, {0,0,0,0,0} };
    dijkstra(g, 0);
    return 0;
}
```
**Output:** `0 0`, `1 4`, `2 7`, `3 9`, `4 10` (one per line). A `0` in the matrix means "no edge".

### Bellman–Ford algorithm
1. `dist[source] = 0`, others `∞`.
2. **Relax all edges V−1 times:** if `dist[u] + w < dist[v]` then update.
3. **Extra V-th pass:** if any edge still relaxes → there is a **negative-weight cycle**.
- **Why V−1 passes?** A shortest path has at most V−1 edges.
- Time O(V·E), space O(V). Handles negative edges. Slower than Dijkstra.
- **Example (GfG):** V=5, edges 0→1 (5), 1→2 (1), 1→3 (2), 2→4 (1), 4→3 (−1), src 0 → distances `[0, 5, 6, 6, 7]`.
  - Iteration 1: d[1] = 5. Iteration 2: d[2] = 6 (and d[3] = 7 via 1→3). Iteration 3: d[4] = 7, then d[3] = min(7, 7 − 1) = 6.
- **Negative cycle example (GfG):** edges 0→1 (4), 1→2 (−6), 2→3 (5), 3→1 (−2). Cycle 1→2→3→1 has weight −6+5−2 = **−3** → negative cycle, no shortest path.
- **Pseudocode:**
```
BellmanFord(V, edges, src)
  for each v: dist[v] = INF ;  dist[src] = 0
  repeat V-1 times:
     for each edge (u, v, w):
        if dist[u] != INF and dist[u] + w < dist[v]: dist[v] = dist[u] + w
  for each edge (u, v, w):                 // V-th check
     if dist[u] != INF and dist[u] + w < dist[v]: report "negative cycle"
  return dist
```

### How to determine if a weighted graph has a negative cycle?
Run **Bellman–Ford**. If a **V-th round** can still reduce any distance, there is a negative cycle reachable from the source. (For all pairs: after **Floyd–Warshall**, any `dist[i][i] < 0` shows a negative cycle — not from GfG.)
**Single-source shortest path with a negative cycle:** if a negative cycle is reachable, the shortest path is **not defined** (it keeps getting smaller: −∞). Bellman–Ford reports this instead of giving a path.
- GfG: "with each traversal of the cycle shortest path keeps decreasing", so no shortest path exists.
- **Justification to write (Petrobangla):** (1) Dijkstra cannot be used — it finalises vertices greedily and never revisits; (2) Bellman-Ford relaxes all edges V−1 times, which is enough because a simple shortest path has ≤ V−1 edges; (3) if a V-th pass still improves some distance, a path with ≥ V edges is cheaper, so it must repeat a vertex → a cycle with negative total weight; (4) vertices reachable from that cycle get distance −∞; others get normal values.
- In the MCQ with options 0, 4, −5, −∞ the given answer is **−5**. That graph has a negative edge but no reachable negative cycle. **−∞** would be right only if a negative cycle is reachable from the source.

### Floyd–Warshall (all pairs, dynamic programming)
1. Start with the distance matrix of the graph.
2. For each vertex `k` as an **intermediate** vertex: for every pair `(i, j)`: if `dist[i][k] + dist[k][j] < dist[i][j]`, update.
3. Time **O(V³)**, space O(V²).
- It is a **Dynamic Programming** algorithm (answer to "which technique finds all-pairs shortest distances?").
- Best stored as an **Adjacency Matrix** (answer to the representation MCQ).
- Cannot be used to detect cycles in an undirected graph.
- Formula: `D_k[i][j] = min( D_{k-1}[i][j], D_{k-1}[i][k] + D_{k-1}[k][j] )`. Full worked example is in the "Floyd–Warshall & Johnson" topic.

### Comparison
| Point | BFS | Dijkstra | Bellman-Ford | Floyd-Warshall |
|---|---|---|---|---|
| Source | Single | Single | Single | All pairs |
| Weights | Unweighted | Non-negative | Any | Any |
| Negative edges | — | No | Yes | Yes |
| Negative cycle detect | — | No | Yes | Yes (diagonal < 0) |
| Time | O(V+E) | O(E log V) / O(V²) | O(VE) | O(V³) |
| Space | O(V) | O(V) | O(V) | O(V²) |
| Style | Level order | Greedy | DP / relaxation | DP |
| Data structure | Queue | Min-heap (priority queue) | Edge list | Adjacency matrix |

### Worked example 3 — power transmission between substations (NESCO style)
Substations S1…S5, costs: S1-S2 2, S1-S3 6, S2-S3 3, S2-S4 8, S3-S4 2, S3-S5 7, S4-S5 3 (numbers assumed for practice).
- Dijkstra from S1: S1=0 → S2=2, S3=6 → pick S2: S3=min(6, 5)=5, S4=10 → pick S3(5): S4=min(10, 7)=7, S5=12 → pick S4(7): S5=min(12, 10)=10 → pick S5.
- Shortest costs from S1: S2 = 2, S3 = 5, S4 = 7, S5 = 10. Path to S5: S1-S2-S3-S4-S5.
- **Average cost** from S1 to the other four = (2 + 5 + 7 + 10) / 4 = **6**.
- If the question means "connect all substations with minimum cable" it is an **MST** problem (Kruskal/Prim), not shortest path — say this in one line. (Example not from GfG.)

### Advantages, disadvantages, applications (GfG)
- **Dijkstra +:** fast with a heap on sparse graphs; optimal answer for non-negative weights; one run gives all destinations. **−:** no negative edges; O(V²) with array on dense graphs; not for all pairs directly.
- **Bellman-Ford +:** negative edges; detects negative cycles; simple edge-list code. **−:** slower O(VE).
- **Applications:** GPS navigation and maps, network routing protocols (OSPF uses Dijkstra; RIP uses the Bellman-Ford / distance-vector idea), social networks, game pathfinding, telecom optimisation, flight planning, power transmission, robot motion.

### Uses
GPS and maps, network routing (OSPF uses Dijkstra), flight planning, power-transmission cost between substations, robot pathfinding.

![Dijkstra's algorithm finished on a weighted graph with vertices 0 to 4: the priority queue is empty and dist[] holds 0, 4, 8, 10, 10 as the final shortest distances from source 0](images/dijkstra-gfg.webp)

*Dijkstra finished, from source vertex 0. The **dist[] array is the answer**: 0 to 1 costs 4, 0 to 2 costs 8, 0 to 3 and 0 to 4 cost 10 each. The algorithm repeatedly pulls the **nearest unfinished vertex out of a priority queue**, which is why it runs in **O((V + E) log V)** — and also why it **breaks on negative edges**: once a vertex is popped Dijkstra assumes its distance is final, and a negative edge found later would contradict that. Keep the choice rule in mind: **unweighted graph → BFS**; **weighted, no negative edge → Dijkstra**; **negative edges → Bellman-Ford** (O(V·E), and it also detects negative cycles); **every pair at once → Floyd-Warshall** (O(V³)). (Diagram: GeeksforGeeks, "Dijkstra's Shortest Path Algorithm".)*
Pick the algorithm by whether the graph is weighted and whether it has negative edges.

### Common exam traps & quick MCQ facts
- Floyd-Warshall graph representation → **Adjacency matrix**; technique → **Dynamic Programming**; time **O(V³)**.
- Dijkstra → **greedy**, **min-priority queue**, fails on **negative edges**.
- Dijkstra time: **O(V²)** array, **O((V+E) log V)** binary heap.
- Bellman-Ford: **V−1** relaxation rounds; V-th round detects a **negative cycle**; time **O(VE)**.
- Unweighted shortest path → **BFS**; Dijkstra on unweighted graph in linear time → **Queue**.
- Negative cycle reachable → shortest path is **undefined (−∞)**.
- Negative **edge** alone does not make shortest paths undefined — only a negative **cycle** does.
- Shortest path is not the same as the **minimum spanning tree**.
- OSPF uses **Dijkstra** (link-state); RIP uses **Bellman-Ford** (distance-vector).
- A\* = Dijkstra + heuristic; it is used in games and robots.
- Shortest path in a DAG → topological order + relaxation, **O(V + E)**, works even with negative edges.

### How to answer the previous questions
- **Floyd-Warshall representation** → Adjacency matrix.
- **Cost of shortest path node 1 → 4 (figure)** → run Dijkstra (or Bellman-Ford if a negative edge appears) with a distance table like worked example 2; the recorded answer for the 6-Banks figure is **−5** (negative edge, no negative cycle).
- **Most efficient between two nodes, undirected weighted** → Dijkstra.
- **Pathfinding robot (DPDC)** → choose Dijkstra (or A\* with a distance heuristic) because weights are non-negative; write the 4 Dijkstra steps + complexity.
- **"Find shortest path from the graph" / "Dijkstra's algorithm" (BTCL, BPDB)** → steps + distance table + final path read from parent[].
- **Single-source shortest path with negative weighted cycle (Petrobangla)** → Bellman-Ford + the 4-point justification.
- **Substations / SGFL algorithm** → model as a weighted graph, write Dijkstra pseudocode/C code, return path via parent[].
- **"Shortest path algorithm" (general)** → definition, variants, the choosing table, Dijkstra steps.
- **How to determine negative cycle** → Bellman-Ford V-th pass; or Floyd-Warshall dist[i][i] < 0.
- **"Any one algorithm to find the shortest path" (Sundarban Gas)** → Dijkstra with full table.
- **NESCO S1..S5, average cost** → worked example 3 method: shortest costs from source, then average = sum / count.

*Source (GfG): shortest-path-algorithms-a-complete-guide, bellman-ford-algorithm-dp-23, why-does-dijkstras-algorithm-fail-on-negative-weights (search summary) — https://www.geeksforgeeks.org/dsa/shortest-path-algorithms-a-complete-guide/. My Dijkstra numeric example, the diagonal negative-cycle check and the "−∞" note are (not from GfG).* Additional GfG pages: https://www.geeksforgeeks.org/dsa/dijkstras-shortest-path-algorithm-greedy-algo-7/ , https://www.geeksforgeeks.org/dsa/bellman-ford-algorithm-dp-23/ . C matrix code, negative-edge counter-example, substation example, OSPF/RIP and A\* notes: not from GfG.

**Previous MCQ questions:**
- **Which of the following data structures is more suitable for graph representation in Floyd Warshall Algorithm?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*
- **In the following graph, determine the cost of the shortest path between node 1 to node 4.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)]*
- **In the following graph, determine the cost of the shortest path between node 1 to node 4** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
- **Which algorithm will be the most efficient to find out the shortest path between two given nodes in an undirected weighted graph?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)]*

**Previous Written questions:**
- **A pathfinding robot is searching for shortest path. Which algorithm you will select? Why? Write the steps how your chosen algorithm works.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1365 (ET: BUET)]*
- **Shortest path বের করা : Dijkstra's Algorithm** *[BTCL - JAM ( Technical) 05.04.2024 compact it 383 (ET: BUET)]*
- **Find the shortest path from following graph starts from:** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 394 (ET: BUET)]*
- **How to find single source shortest path from negative weighted cycle. Justify and how you find it is negative weighted graph.** *[Petrobangla Assistant Manager (IT) 16.09.2022 compact it 713 (ET: BUET)]*
- **Shortest path algorithm (Djikstra's algorithm)** *[BPDB Assistant Engineer (CSE) 2021 compact it 817 (ET: BUET)]*
- **Several substations of SGFL Company exist in different places of the city. You have to travel from one substation to another. Write an algorithm to travel using the shortest path between two substations for SGFL Company.** *[SGFL Assistant General Engineer 2021 compact it 935-936 (ET: BUET)]*
- **Shortest Path Algorithm.** *[Janata Bank Assistant System Administrator 2021 compact it 940 (ET: N/A)]*
- **How to Determine the weighted graph has negative cycle?** *[Combined 4 Banks Assistant Programmer 2020 compact it 1006-1007 (ET: DU)]*
- **নিচের Graph থেকে যে কোন একটি algorithm ব্যবহার করে sortest path বের করার পদ্ধতি ব্যাখ্যা কর।** *[Sundharban Gas Assistant Programmer 2020 compact it 1048 (ET: N/A)]*
- **S1, S2, S3, S4, S5 are five nodes and a value on lines denotes the cost to transmit power. (i) Draw a graph to find the shortest path to transmit power. (ii) Calculates the average cost.** *[NESCO Assistant Manager (MIS & ICT) 2018 compact it 1177 (ET: N/A)]*

## Dynamic Programming (Memoization, Tabulation, Fibonacci, Kadane) (6, 6)

### What is Dynamic Programming (DP)?
DP is a technique to **speed up recursive solutions** where the same sub-problems repeat. **Store the answer of each sub-problem once** and reuse it. It turns many exponential algorithms into polynomial ones.
- GfG: DP "optimizes recursive solutions when same subproblems are called again".
- **Real-life analogy:** someone asks you 1+1+1+1+1+1 = ? You count: 6. They add one more "+1". You do not recount — you remember 6 and say 7. That memory is DP.
- The word "programming" here means **planning with a table**, not writing code (not from GfG).

### When can we use DP? (two properties)
1. **Optimal substructure:** the best answer of the big problem is built from best answers of smaller problems.
2. **Overlapping sub-problems:** the same sub-problems are needed again and again (Fibonacci needs F(n−2) many times).
- **Principle of optimality:** "an optimal solution's sub-solutions are also optimal". It is what separates DP from plain greedy: DP checks all choices and combines sub-answers, greedy commits to one choice.
- If sub-problems **do not overlap** (e.g. merge sort), storing them gives no gain → that is plain **divide and conquer**.

### How to solve a DP problem (GfG 4 steps, exam-friendly form)
1. **Identify sub-problems** — define the state, e.g. `dp[i]` = answer for the first i items.
2. **Write the recurrence** — how `dp[i]` comes from smaller states (e.g. `dp[i] = dp[i−1] + dp[i−2]`).
3. **Store solutions** — memo table (top-down) or fill a table in order (bottom-up); set base cases.
4. **Build the final answer** — read `dp[n]` (or the max over the table). Each sub-problem is solved exactly once.

### Two ways
| | **Memoization (top-down)** | **Tabulation (bottom-up)** |
|---|---|---|
| Style | Recursion + a memo table | Loops filling a table |
| Start from | The main problem | Smallest sub-problems |
| Solves | Only needed sub-problems | Usually all sub-problems |
| Overhead | Recursion stack | No recursion |
| Easier to write | Yes (add a cache to recursion) | Needs the order of filling |
- MCQ: "which technique uses memoization?" → **Dynamic programming**. "An algorithm that uses previous step results to calculate" → **Dynamic programming**.
- **Space-optimised** version: keep only the last few values → O(1) space for Fibonacci.
- Spelling note: it is **memoization** (from "memo"), not "memorization" — exam papers often misspell it.

### Fibonacci by DP
`F(0)=0, F(1)=1, F(n)=F(n−1)+F(n−2)`
```
FibDP(n)             // tabulation
  dp[0] = 0; dp[1] = 1
  for i = 2 to n : dp[i] = dp[i-1] + dp[i-2]
  return dp[n]
```
| Method | Time | Space |
|---|---|---|
| Plain recursion | **O(2ⁿ)** | O(n) stack |
| Memoization | **O(n)** | O(n) table + O(n) stack |
| Tabulation | **O(n)** | O(n) |
| Space-optimised (3 variables) | O(n) | **O(1)** |

**Why plain recursion is O(2ⁿ):** fib(5) calls fib(4) and fib(3); fib(4) again calls fib(3) … fib(3) is computed 2 times, fib(2) 3 times, fib(1) 5 times. The call tree roughly doubles each level.

```
               fib(5)
            /         \
        fib(4)        fib(3)   <- repeated
        /    \        /    \
    fib(3)  fib(2) fib(2) fib(1)
    /   \
 fib(2) fib(1)
```

**C code — all three DP styles:**
```c
#include <stdio.h>
int memo[100];

int fibMemo(int n) {                 /* top-down */
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n];          /* already solved   */
    return memo[n] = fibMemo(n - 1) + fibMemo(n - 2);
}

int fibTab(int n) {                  /* bottom-up */
    int dp[100];
    dp[0] = 0; dp[1] = 1;
    for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
    return dp[n];
}

int fibOpt(int n) {                  /* O(1) space */
    if (n <= 1) return n;
    int a = 0, b = 1, c;
    for (int i = 2; i <= n; i++) { c = a + b; a = b; b = c; }
    return b;
}

int main(void) {
    for (int i = 0; i < 100; i++) memo[i] = -1;
    printf("%d %d %d\n", fibMemo(10), fibTab(10), fibOpt(10));   /* 55 55 55 */
    return 0;
}
```
Table for n = 7: `dp = [0, 1, 1, 2, 3, 5, 8, 13]` → F(7) = 13.

### Classic DP problems
| Problem | Idea |
|---|---|
| **0/1 Knapsack** | Take or skip each item; `dp[i][w]` |
| **LCS** (longest common subsequence) | Compare two strings |
| **Edit distance** | Min changes to turn one string into another ("Did you mean?") |
| Longest increasing subsequence | Best increasing order |
| **Floyd–Warshall** | All-pairs shortest paths |
| **Bellman–Ford** | Single-source shortest path with negative edges |
| **Matrix-chain multiplication** | Best bracket order |
| **Maximum subarray (Kadane)** | Best contiguous sum |
| Coin change, rod cutting | Count / maximise ways |
- **Answer to "name of algorithm for (a) Matrix multiplication (b) Knapsack":** (a) **Matrix-chain multiplication (DP)** (or Strassen's for the fast method), (b) **0/1 Knapsack (DP)** / Fractional knapsack (Greedy).
- Not DP: **Dijkstra, Kruskal, Prim** are **greedy**. (MCQ "DP is used to solve: Dijkstra / Kruskal / Prim / none" → **none of these**.)
- Real-world (GfG): inventory control, job scheduling, resource allocation, sequence alignment (DNA), file comparison (`diff` uses LCS).

### Maximum subarray (Kadane's algorithm)
- At each index: `currentMax = max(A[i], currentMax + A[i])`, `maxSoFar = max(maxSoFar, currentMax)`. One pass, **O(n) time, O(1) space**.
- GfG idea: "for each element, find the maximum sum among all subarrays ending at that element" — either **extend** the previous subarray or **start fresh** at A[i].
- Naive way: two nested loops over all start/end pairs → **O(n²)**.
- For `A = [−2, 1, −3, −1, 2, 1, −5, 4]`: currentMax goes −2, 1, −2, −1, 2, 3, −2, 4 → **maximum subarray sum = 4** (subarray `[4]`). (My working, not from GfG.)

| i | A[i] | currentMax = max(A[i], prev + A[i]) | maxSoFar |
|---|---|---|---|
| 0 | −2 | −2 | −2 |
| 1 | 1 | max(1, −1) = 1 | 1 |
| 2 | −3 | max(−3, −2) = −2 | 1 |
| 3 | −1 | max(−1, −3) = −1 | 1 |
| 4 | 2 | max(2, 1) = 2 | 2 |
| 5 | 1 | max(1, 3) = 3 | 3 |
| 6 | −5 | max(−5, −2) = −2 | 3 |
| 7 | 4 | max(4, 2) = 4 | **4** |

Note: `[2, 1]` = 3 is the second best; `[4]` alone gives 4.

**GfG example:** `[2, 3, −8, 7, −1, 2, 3]` → maxEnding: 2, 5, −3, 7, 6, 8, 11 → answer **11** (subarray `[7, −1, 2, 3]`).

**C code (GfG):**
```c
int maxSubarraySum(int arr[], int size) {
    int res = arr[0], maxEnding = arr[0];
    for (int i = 1; i < size; i++) {
        maxEnding = (maxEnding + arr[i] > arr[i]) ? maxEnding + arr[i] : arr[i];
        res = (res > maxEnding) ? res : maxEnding;
    }
    return res;
}
```
To also print the subarray, remember `start` when you restart (`maxEnding = arr[i]`) and save `start`/`i` whenever `res` improves (not from GfG).

### DP word problem — repeaters between Cox's Bazar and Kuakata (BUET style)
Stations M₁ … Mₙ in a line; gap between Mᵢ₋₁ and Mᵢ is Pᵢ > 0; two chosen repeaters must be ≥ K km apart. Maximise the number of repeaters. (Solution worked out by me, not from GfG.)
1. **Positions:** `x₁ = 0`, `xᵢ = xᵢ₋₁ + Pᵢ` (prefix sums).
2. **State:** `dp[i]` = maximum repeaters among M₁…Mᵢ (Mᵢ may or may not be used).
3. **Recurrence:** let `j` = the last station with `xᵢ − xⱼ ≥ K` (0 if none). Then
   `dp[i] = max( dp[i−1],  1 + dp[j] )` — skip Mᵢ, or put a repeater at Mᵢ and add the best answer that ends far enough before it.
4. **Base:** `dp[0] = 0`. **Answer:** `dp[n]`.
5. **Complexity:** finding j by a moving pointer (positions increase) → **O(n)** time, O(n) space (O(n log n) with binary search, O(n²) with a plain inner loop).
- **Tiny example:** gaps → positions 0, 3, 5, 9, 12, K = 4. dp: M₁ → 1; M₂ (3 < 4) → max(1, 1+0) = 1; M₃ (x=5, j = M₁) → max(1, 1+1) = 2; M₄ (x=9, j = M₃) → max(2, 1+2) = 3; M₅ (x=12, last station with x ≤ 12−4 = 8 is M₃) → max(3, 1+2) = 3. **Answer 3** (e.g. M₁, M₃, M₄).

### Time and space of the DP Fibonacci algorithm
See the table: **O(n) time**, **O(n) space** (or O(1) when optimised).

### Advantages / disadvantages
- Good: no repeated work, gives an **optimal** answer, changes exponential into polynomial time.
- Bad: needs extra memory for tables, design of the recurrence is hard, useless if sub-problems do not overlap.

### DP vs Divide & Conquer vs Greedy (short)
D&C sub-problems are **independent** (no repeat). DP sub-problems **overlap**, so results are stored. See the "Greedy vs DP vs D&C" topic for the full table.

| Point | DP | Greedy | Divide & Conquer |
|---|---|---|---|
| Sub-problems | Overlapping | One choice each step | Independent |
| Optimal? | Always (if properties hold) | Only for some problems | Yes (exact) |
| Example | 0/1 knapsack, LCS, Floyd-Warshall | Dijkstra, Prim, Kruskal, fractional knapsack | Merge sort, quick sort, binary search |

![Dynamic Programming splits into a Top Down Approach which uses Memoization and a Bottom Up Approach which uses Tabulation](images/dp-memo-vs-tab-gfg.webp)

![A recursion tree for the 0/1 knapsack problem with wt = {1,1,1}, W = 2 and val = {10,20,30}, branching at every item into choose and not-choose, with several identical sub-calls such as K(1,1) and K(0,0) appearing more than once](images/knapsack-gfg.webp)

*The first picture names the **two DP styles**: **top-down = recursion plus a cache (memoization)**, **bottom-up = fill a table in order (tabulation)**. The second picture shows **why either is needed**. In that recursion tree `K(1,1)` appears twice and `K(0,0)` and `K(0,1)` appear three times each — these are the **overlapping sub-problems**. Plain recursion recomputes every one of them, giving exponential time; DP solves each **exactly once** and reuses the answer, which is what collapses the cost to polynomial. Memoization only computes the states it actually reaches and so can be lazier; tabulation avoids recursion-stack space and is usually faster in practice. (Diagrams: GeeksforGeeks, "Tabulation vs Memoization" and "0/1 Knapsack Problem".)*
Both DP styles solve each sub-problem only once.

### Common exam traps & quick MCQ facts
- Technique that uses **memoization** → **Dynamic Programming**.
- Algorithm that uses results of **previous steps** → **Dynamic Programming**.
- All-pairs shortest path design technique → **Dynamic Programming** (Floyd-Warshall).
- Dijkstra, Prim, Kruskal → **greedy**, not DP.
- Two DP properties → **optimal substructure + overlapping sub-problems**.
- Memoization = **top-down**; tabulation = **bottom-up**.
- Recursive Fibonacci **O(2ⁿ)** → DP **O(n)**; space-optimised **O(1)** space.
- Kadane's algorithm: **O(n)** time, **O(1)** space.
- 0/1 knapsack → **DP**; fractional knapsack → **greedy**.
- 0/1 knapsack DP time **O(n·W)**; LCS **O(m·n)**; matrix-chain **O(n³)**.
- Bellman-Ford is also counted as a DP algorithm.
- Merge sort is D&C, **not** DP (no overlapping sub-problems).

### How to answer the previous questions
- **"Example of dynamic programming approach"** → pick Floyd-Warshall / 0/1 knapsack / LCS / Fibonacci with memo (whichever is listed).
- **"All pairs shortest distances — technique"** → Dynamic Programming.
- **"Which algorithm/technique uses memoization"** → Dynamic Programming.
- **"Algorithm which uses previous step"** → Dynamic Programming.
- **"DP is used to solve: Dijkstra/Kruskal/Prim/none"** → none of these (all greedy).
- **Name the algorithm: matrix multiplication, knapsack** → Matrix-chain multiplication (DP) / Strassen; 0/1 knapsack (DP) or fractional (greedy).
- **Repeater stations, at least K apart, maximise (BUET)** → the 5-step DP above: prefix positions, dp[i] = max(dp[i−1], 1 + dp[j]), O(n).
- **"What is DP? Explain with example"** → definition + 2 properties + Fibonacci recursion tree vs table.
- **Maximum subarray for [−2, 1, −3, −1, 2, 1, −5, 4]** → Kadane table → **4**.
- **DP algorithm for Fibonacci + time/space** → tabulation pseudocode; O(n) time, O(n) space (O(1) optimised).

*Source (GfG): introduction-to-dynamic-programming-data-structures-and-algorithm-tutorials, tabulation-vs-memoization — https://www.geeksforgeeks.org/dsa/introduction-to-dynamic-programming-data-structures-and-algorithm-tutorials/. The Kadane trace, matrix-chain answer and the "principle of optimality" wording are (not from GfG).* Additional GfG page: https://www.geeksforgeeks.org/dsa/largest-sum-contiguous-subarray/ (Kadane idea, C code, [2, 3, −8, 7, −1, 2, 3] example). The repeater DP, recursion-tree picture, analogy and complexity of knapsack/LCS/matrix-chain: not from GfG.

**Previous MCQ questions:**
- **Which of the following is an example of dynamic programming approach?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*
- **Which one of the following algorithm design techniques is used in finding all pairs of shortest distances in a graph?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*
- **Which algorithm used in memorization?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*
- **Which of the following technique uses memorizations?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **An algorithm which is use previous step for calculation-** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*
- **Dynamic programming approach is used to solve-** *[DESCO Assistant Engineer (CSE) 2016 compact it 256 (ET: N/A)]*

**Previous Written questions:**
- **Write the name of Algorithm: (a) Matrix multiplication (b) Knapsack is _____** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 879-880 (ET: BUET)]*
- **A communication link is established from Cox’s Bazar to Kuakata through a sequence of stations M_1, M_2, M_3, \dots, M_n. Each location can have at most one repeater, and the distance between consecutive locations is given by P_i > 0. For reliable communication, two selected repeater stations must be at least K kilometers apart. Using Dynamic Programming, determine the maximum number of repeaters that can be installed while maintaining the required minimum distance between any two selected stations.** [BSCCPL AME 21-08-2026 (BUET)]
- **What is Dynamic programming? Explain with example.** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 474 (ET: N/A)]*
- **The maximum subarray is the task of finding a contiguous subarray with the largest sum within a given one dimentional array of numbers. Suppose the array is: A: [-2, 1, -3, -1, 2, 1, -5, 4]** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 448 (ET: BUET)]*
- **Write down the Algorithm for determining Fibonacci number through dynamic programming.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 665 (ET: N/A)]*
- **What will be the time and space complexity of the above algorithm?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 665 (ET: N/A)]*

## Merge Sort (2, 9)

### What is merge sort?
- **Simple idea:** cut the list into two halves, sort each half, then **merge** (zip together) the two sorted halves.
- **Technical term:** merge sort is a **comparison-based, stable, divide and conquer** sorting algorithm. GfG: "Merge sort is a popular sorting algorithm known for its efficiency and stability. It follows the Divide and Conquer approach."
- **Real-life analogy:** two teachers each hold a pile of exam scripts already sorted by roll number. To make one sorted pile, they look only at the **top** script of each pile, take the smaller roll, and repeat. They never need to look deep into the piles. That "look at the two tops" step is the **merge**.

### Idea (three phases)
Merge sort uses **divide and conquer**:
1. **Divide:** split the array into two halves until each part has 1 element.
2. **Conquer:** each half is sorted by the same method (a 1-element array is already sorted).
3. **Merge:** join two sorted halves into one sorted array.

- The **real work is done in the merge (combine) step.** The divide step only computes `mid = (left + right) / 2`.
- In quick sort it is the opposite: the work is in the partition (divide) step.

### Step-by-step algorithm
```
MERGE-SORT(A, left, right)
1. if left >= right : return            // 0 or 1 element -> already sorted
2. mid = floor((left + right) / 2)
3. MERGE-SORT(A, left, mid)             // sort left half
4. MERGE-SORT(A, mid + 1, right)        // sort right half
5. MERGE(A, left, mid, right)           // join the two sorted halves
```
- First call: `MERGE-SORT(A, 0, n-1)`.
- Recursion stops at the **base case** (one element).

### Merging two sorted lists in linear time
```
merge(L, R)
  i = j = 0; result = []
  while i < len(L) and j < len(R)
    if L[i] <= R[j] : append L[i]; i++
    else            : append R[j]; j++
  append the rest of L or R
```
- Every step puts **one** item into the result and moves one pointer forward. Total steps ≤ n1 + n2, so merging is **O(n)**. Each element is looked at once.
- **Why exactly O(n)? (written-answer form)**
  1. Each comparison writes exactly one element to the output.
  2. A pointer (i or j) only moves forward, never back.
  3. The output has n1 + n2 = n places, so at most **n − 1 comparisons** and **n copies** happen.
  4. Work = c·n → **O(n)** (linear). Extra space for the output = O(n).
- `L[i] <= R[j]` (with `<=`, not `<`) takes the **left** item first when equal → this is what makes merge sort **stable**.

**Merge trace:** L = [1, 5, 9], R = [2, 3, 10]

| Step | Compare | Taken | Result so far |
|---|---|---|---|
| 1 | 1 vs 2 | 1 | [1] |
| 2 | 5 vs 2 | 2 | [1, 2] |
| 3 | 5 vs 3 | 3 | [1, 2, 3] |
| 4 | 5 vs 10 | 5 | [1, 2, 3, 5] |
| 5 | 9 vs 10 | 9 | [1, 2, 3, 5, 9] |
| 6 | L empty | copy 10 | [1, 2, 3, 5, 9, 10] |

5 comparisons for 6 items → linear.

### C code (based on the GfG merge / mergeSort functions)
```c
#include <stdio.h>

void merge(int arr[], int left, int mid, int right) {
    int n1 = mid - left + 1, n2 = right - mid;
    int L[n1], R[n2];                       /* temporary arrays: O(n) space */
    for (int i = 0; i < n1; i++) L[i] = arr[left + i];
    for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

    int i = 0, j = 0, k = left;
    while (i < n1 && j < n2) {              /* pick the smaller front item */
        if (L[i] <= R[j]) arr[k++] = L[i++];
        else              arr[k++] = R[j++];
    }
    while (i < n1) arr[k++] = L[i++];       /* copy leftovers of L */
    while (j < n2) arr[k++] = R[j++];       /* copy leftovers of R */
}

void mergeSort(int arr[], int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;  /* avoids overflow */
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}

int main(void) {
    int a[] = {38, 27, 43, 10};
    mergeSort(a, 0, 3);
    for (int i = 0; i < 4; i++) printf("%d ", a[i]);   /* 10 27 38 43 */
    return 0;
}
```
Line by line:
- `n1`, `n2` = sizes of the left part `[left..mid]` and right part `[mid+1..right]`.
- Copy both parts into `L` and `R` (this copy is why merge sort is **not in-place**).
- The main `while` picks the smaller front item; the last two loops copy whatever is left.
- `mergeSort` calls itself on both halves, then merges. **Output:** `10 27 38 43`.

### Worked examples
- `[38, 27, 43, 10]` → split `[38, 27] [43, 10]` → `[38] [27] [43] [10]` → merge `[27, 38] [10, 43]` → `[10, 27, 38, 43]`.
- `12, 45, 23, 6, 80, 20` → split `[12,45,23] [6,80,20]` → sort halves `[12,23,45] [6,20,80]` → merge → **6, 12, 20, 23, 45, 80**.
- `5, 1, 6, 3, 7, 2, 8, 4` → split `[5,1,6,3] [7,2,8,4]` → `[5,1] [6,3] [7,2] [8,4]` → sorted pairs `[1,5] [3,6] [2,7] [4,8]` → merge `[1,3,5,6] [2,4,7,8]` → **1, 2, 3, 4, 5, 6, 7, 8**.

**Full tree for `12, 45, 23, 6, 80, 20` (6 items, odd halves)** (trace written by me, not from GfG):
```
Divide:
              [12 45 23 6 80 20]
             /                  \
       [12 45 23]            [6 80 20]
        /     \               /     \
    [12 45]   [23]        [6 80]   [20]
     /   \                 /   \
  [12]  [45]             [6]  [80]

Merge (bottom-up):
  [12] + [45]        -> [12 45]
  [12 45] + [23]     -> [12 23 45]
  [6] + [80]         -> [6 80]
  [6 80] + [20]      -> [6 20 80]
  [12 23 45] + [6 20 80] -> [6 12 20 23 45 80]
```

**Example `[3, 13, 25, 7, 15, 2, 5, 35]` (NPCBL question)** (trace written by me, not from GfG):
| Level | Pieces |
|---|---|
| Divide 1 | [3 13 25 7] [15 2 5 35] |
| Divide 2 | [3 13] [25 7] [15 2] [5 35] |
| Divide 3 | [3] [13] [25] [7] [15] [2] [5] [35] |
| Merge 1 | [3 13] [7 25] [2 15] [5 35] |
| Merge 2 | [3 7 13 25] [2 5 15 35] |
| Merge 3 | **[2 3 5 7 13 15 25 35]** |

- n = 8 → log₂8 = **3 levels** of merging. Each level touches all 8 items.

### Recurrence and complexity
- `T(n) = 2T(n/2) + n`. **Why?** Two recursive calls, each on n/2 items (`2T(n/2)`), plus the merge which costs linear time `n`.
- GfG form: `T(n) = Θ(1)` if n = 1; `T(n) = 2T(n/2) + Θ(n)` if n > 1.
  - `T(n)` = time to sort n items; `2T(n/2)` = two half-size sorts; `Θ(n)` = merge cost (divide is only O(1)).
- The recursion tree has **log₂ n levels**, each level costs n → **O(n log n)**.

**Deriving the solution (substitution, take n = 2ᵏ)** (not from GfG):
```
T(n) = 2T(n/2) + n
     = 2[2T(n/4) + n/2] + n   = 4T(n/4) + 2n
     = 4[2T(n/8) + n/4] + 2n  = 8T(n/8) + 3n
     ...
     = 2^k T(n/2^k) + k·n
put 2^k = n  (k = log2 n):
     = n·T(1) + n·log2 n  = O(n log n)
```
- **Master theorem check:** a = 2, b = 2, f(n) = n, n^(log_b a) = n¹ → case 2 → **Θ(n log n)**.

**Recursion tree picture:**
```
level 0:            n                      cost n
level 1:      n/2       n/2                cost n
level 2:   n/4 n/4   n/4 n/4               cost n
 ...                                       ...
level log n:  1 1 1 ... 1  (n leaves)      cost n
Total = n x (log2 n + 1) = O(n log n)
```

| Case | Time | When |
|---|---|---|
| Best | **O(n log n)** | already sorted (still splits and merges everything) |
| Average | **O(n log n)** | random order |
| Worst | **O(n log n)** | reverse sorted |
| Auxiliary space | **O(n)** | temporary arrays for merging (+ O(log n) stack) |

- Best = average = worst = **O(n log n)**. Space **O(n)** (extra array). **Stable. Not in-place.**
- Number of comparisons for n items is at most about `n log₂ n` (not from GfG).

### Variants
- **Top-down (recursive)** merge sort — the version above.
- **Bottom-up (iterative)** merge sort — no recursion; merge runs of size 1, then 2, then 4 … until size ≥ n (GfG lists it as a variant).
- **External merge sort** — data too big for RAM: sort chunks that fit in memory, write them to disk, then merge the chunks (k-way merge).
- **TimSort** — hybrid of merge sort + insertion sort; GfG: "Its variation TimSort is used in Python, Java Android and Swift".
- **Merge sort on a linked list** — needs **no extra array** (just relink nodes), which is why it is the preferred sort for linked lists.

### Advantages / disadvantages / applications (GfG)
| Advantages | Disadvantages |
|---|---|
| **Stable** — keeps order of equal items | **Not in-place** — needs O(n) extra memory |
| **Guaranteed O(n log n)** even in the worst case | Usually **slower than quick sort** in RAM (less cache friendly) |
| Simple divide and conquer design | Does full work even if input already sorted |
| **Naturally parallel** — halves are independent | Recursion overhead for small arrays |

**Applications:** sorting large data sets and **external sorting**, **inversion counting**, "count smaller elements on the right", **sorting linked lists**, union/intersection of sorted arrays, parallel sorting.

### Quick sort vs Merge sort (very common question)
| Point | Quick sort | Merge sort |
|---|---|---|
| Strategy | Partition around a pivot, then sort parts | Split in halves, sort, then merge |
| Where the work is | In the divide step (partition) | In the combine step (merge) |
| Division of array | Any ratio (depends on pivot) | Always at the middle (n/2) |
| Best / average time | O(n log n) | O(n log n) |
| **Worst time** | **O(n²)** | **O(n log n)** |
| Extra space | O(log n) (in-place) | **O(n)** |
| Stable | No | Yes |
| Speed in practice | Usually faster (cache friendly) | Slightly slower |
| Locality of reference | Good | Poor |
| Recursion | Tail recursive (can be optimised) | Not tail recursive |
| Best for | Arrays in memory | Linked lists, external sorting, stability needed |

GfG summary: quick sort is usually faster but can fall to O(n²); merge sort "sacrifices memory for predictable performance".

### Merge sort vs Heap sort
| Point | Merge | Heap |
|---|---|---|
| Time | O(n log n) always | O(n log n) always |
| Space | O(n) | O(1) |
| Stable | Yes | No |
| Uses | Merge of sorted halves | Binary heap |
| Cache | Good | Poor |

![Merge sort step 1: the array 38, 27, 43, 10 is split into the halves 38, 27 and 43, 10](images/merge-sort-divide-gfg.webp)

![Merge sort step 3: single cells are merged in pairs, 38 and 27 into 27, 38, and 43 and 10 into 10, 43](images/merge-sort-steps-gfg.webp)

![Merge sort step 4: the sorted halves 27, 38 and 10, 43 are merged into the final sorted array 10, 27, 38, 43](images/merge-sort-final-gfg.webp)

*The same array as the note above, traced end to end. **Divide:** keep halving until each piece is a single element — single elements are sorted by definition. **Conquer:** merge pairs back together, always taking the smaller front element first, so 38 and 27 become 27, 38. **Combine:** merge the two sorted halves into the final 10, 27, 38, 43. Halving takes **log2 n levels** and each level merges all **n** elements once, which is the **O(n log n)** — and it holds in the best, average **and** worst case, unlike quick sort. The merging needs somewhere to put the result, so merge sort costs **O(n) extra space**; it is **stable** because equal elements are taken from the left half first. (Diagrams: GeeksforGeeks, "Merge Sort".)*
The array is split down to single items, then sorted pairs are merged back up.

### Common exam traps & quick MCQ facts
- Merge sort complexity → **O(n log n)** in best, average **and** worst case.
- Recurrence → **T(n) = 2T(n/2) + n** (or + Θ(n)).
- Design technique → **divide and conquer**.
- Extra space → **O(n)**; therefore **not in-place**.
- **Stable** → yes (because of `<=` in merge).
- Merging two sorted lists of sizes m and n → **O(m + n)** time, at most m + n − 1 comparisons.
- Best sort for **linked lists** and **external sorting** → merge sort.
- Number of levels in the recursion → **log₂ n** (8 items → 3 levels).
- Merge sort does **not** become faster on sorted input (unlike insertion sort's O(n)).
- Worst case of quick sort is O(n²), of merge sort O(n log n) — classic "which is correct" MCQ.
- Python's `sorted()` / Java object sort use **TimSort**, a merge sort hybrid.
- Merge sort is **not** dynamic programming — the halves do not overlap.

### How to answer the previous questions
- **"Complexity of merge sort?"** → O(n log n) (all cases); space O(n).
- **"Which is correct for merge sort?"** → pick the option saying stable / O(n log n) worst case / divide and conquer / needs extra O(n) space; reject "in-place" or "O(n²) worst".
- **"Sort 12, 45, 23, 6, 80, 20" / "[3, 13, 25, 7, 15, 2, 5, 35]" / "5, 1, 6, 3, 7, 2, 8, 4"** → draw the divide tree down to single items, then show merge levels (use the traces above); final answers 6 12 20 23 45 80; 2 3 5 7 13 15 25 35; 1 2 3 4 5 6 7 8.
- **"Sort … and mention best and worst case"** → trace + table: best = worst = O(n log n).
- **"Write a linear algorithm to merge two sorted lists; why O(n)?"** → the merge pseudocode + 4-point argument (each step outputs one item, pointers only move forward, ≤ n − 1 comparisons).
- **"Explain how T(n) = 2T(n/2) + n is derived"** → 2 sub-problems of size n/2 + linear merge (divide O(1)); then substitution → n log n.
- **"Compare quick sort and merge sort (time and space)"** → the comparison table: worst O(n²) vs O(n log n); space O(log n) vs O(n); stable no vs yes.
- **"Write the merge sort algorithm and its time complexity"** → MERGE-SORT pseudocode + merge function (or the C code) + O(n log n).

*Source (GfG): merge-sort, analysis-of-different-sorting-techniques — https://www.geeksforgeeks.org/dsa/merge-sort/. The merge pseudocode, the "why linear" argument and the `1..8` trace are written by me (not from GfG). Quick vs Merge and Merge vs Heap tables combine GfG facts.* Additional GfG page: https://www.geeksforgeeks.org/dsa/quick-sort-vs-merge-sort/ (division ratio, locality, tail recursion, linked lists). The substitution derivation, the [3, 13, …] and [12, 45, …] traces, the merge trace table and the comparison count are (not from GfG).

**Previous MCQ questions:**
- **What is the complexity of Merge sort?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*
- **Which is correct for Merge sort–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*

**Previous Written questions:**
- **Sort this array using merge sort 12, 45, 23, 6, 80, 20.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **Write a liner algorithm two sorted item merge. Why this algorithm takes O(n) time complexity?** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 591 (ET: BUET)]*
- **(a) The complexity of merge sort is T(n) = 2T\left(\frac{n}{2}\right) + n. Explain how the above equation is derived?** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 479 (ET: N/A)]*
- **Sort the following data using merge sort. Also mention best and worst case of the algorithm.** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 459 (ET: BUET)]*
- **(a) Compaire and contrast between Quick sort and Merge sort in terms of their time and space complexity.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 793 (ET: N/A)]*
- **Analize and compare the Quick-sort and Merge-sort algorithms in term of their time and space complexity.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 915 (ET: N/A)]*
- **(a) Write down the Merge sort algorithm. What is the time complexity of this algorithm?** *[BPSC Assistant Programmer (CSE) 2019 compact it 1125-1127 (ET: N/A)]*
- **Marge sort Algorithm ব্যবহার করে নিম্নের Data গুলো sorting করুন। [3, 13, 25, 7, 15, 2, 5, 35]** *[NPCBL Junior Technical Engineer 2019 compact it 1148 (ET: BUET)]*
- **Apply the Merge Sort algorithm using the divide and conquer approach to sort the following list of numbers: 5, 1, 6, 3, 7, 2, 8, and 4.** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 438]]*

## Graph Basics & Terminology (Types, Eulerian, Bipartite, Tree) (4, 7)

### What is a graph?
A graph `G = (V, E)` has a set of **vertices (nodes)** `V` and a set of **edges (links)** `E`. Example: V = {a,b,c,d,e,f}, E = {ab, af, bc, cd, de, ef}.
- GfG: "A graph is a mathematical structure used to model pairwise relations between objects."
- **Real-life analogy:** a road map. Cities are vertices, roads are edges. A one-way road is a **directed** edge; the road length is a **weight**.
- `|V|` = number of vertices (often n), `|E|` = number of edges (often m or e).

### Basic terms
| Term | Meaning |
|---|---|
| **Degree** of a vertex | Number of **edges incident to (touching)** the vertex. (In a digraph: in-degree + out-degree.) |
| Loop | An edge that starts and ends at the same vertex |
| Multiple (parallel) edges | Two or more edges between the same pair |
| Path | Sequence of vertices joined by edges |
| Cycle | Closed path (starts and ends at the same vertex) |
| Connected graph | There is a path between every pair of vertices |
| Adjacent vertices | Joined by an edge |
| Subgraph | Graph made from a subset of the vertices and edges |
| Isolated vertex | Degree 0 |
| Pendant (leaf) vertex | Degree 1 |
| Walk / trail | Walk: any sequence of edges (repeats allowed). Trail: no edge repeated (not from GfG) |

- **Degree details:** a **loop adds 2** to the degree of its vertex (not from GfG). In a directed graph, **in-degree** = edges coming in, **out-degree** = edges going out.
- Degree example for V = {a..f}, E = {ab, af, bc, cd, de, ef}: every vertex has degree 2 → it is a **cycle graph C₆** (a 2-regular graph). Sum of degrees = 12 = 2 × 6 edges.

### Types of graphs
| Type | Idea |
|---|---|
| Simple graph | No loops and no parallel edges |
| Undirected / Directed | Edges have no direction / have direction |
| Weighted | Each edge has a cost |
| Null graph | Vertices but no edges |
| Trivial graph | A single vertex and no edge (GfG) |
| **Complete graph Kₙ** | Every vertex is joined to every other vertex |
| Bipartite | Vertices split into two sets. Edges go **only between** the sets |
| Complete bipartite K(m,n) | Every vertex of one set joined to every vertex of the other → m·n edges |
| Regular (k-regular) | Every vertex has the same degree k (GfG) |
| Cycle graph | Every vertex has exactly two neighbours, one closed loop |
| **Tree** | **Connected and acyclic** |
| DAG | Directed graph with no cycle |
| Biconnected | Stays connected after removing any one vertex (GfG) |
| Multigraph | Parallel edges allowed |

### Important formulas
- **Complete graph Kₙ has `n(n−1)/2` edges.** K₅ → 5×4/2 = **10** edges.
- **Handshaking rule:** sum of all degrees = `2 × (number of edges)` (not from GfG).
  - Consequence: the **number of odd-degree vertices is always even**.
  - Example: 4 vertices with degrees 3, 3, 2, 2 → sum 10 → **5 edges**.
  - Directed graph: sum of in-degrees = sum of out-degrees = |E|.
- **A tree with n vertices has exactly `n−1` edges.** Proof idea: a tree is connected and has no cycle. Remove a leaf again and again. Each removal deletes one vertex and one edge. One vertex is left with 0 edges, so edges = n − 1. Adding any extra edge creates a cycle.
- **Adjacency matrix of a simple graph:** at most `n(n−1)` non-zero entries (no loops, so the diagonal is 0; every ordered pair may be 1). See "Graph Representation".
- **Number of spanning trees of Kₙ = nⁿ⁻²** (Cayley's formula, not from GfG). K₄ has 4² = **16**, so a complete graph with 4 equal-weight edges can have up to **16** minimum spanning trees.
- Each vertex of Kₙ has degree **n − 1**; maximum edges in a simple directed graph = **n(n − 1)** (not from GfG).

### Proof: a tree with n vertices has n − 1 edges (written answer, by induction) (not from GfG)
1. **Base:** n = 1 → one vertex, 0 edges = 1 − 1. True.
2. **Hypothesis:** every tree with k vertices has k − 1 edges.
3. **Step:** take a tree T with k + 1 vertices. A finite tree with ≥ 2 vertices has at least one **leaf** (degree 1) — follow a longest path; its end must be a leaf, otherwise there is a cycle or a longer path.
4. Remove that leaf and its single edge. What is left is still connected and acyclic → a tree with k vertices → it has k − 1 edges (by hypothesis).
5. Put the leaf back: edges = (k − 1) + 1 = **k** = (k + 1) − 1. Proved.

### Connectivity terms
- **Strongly connected (directed graph):** there is a directed path from **every vertex to every other vertex**. A **strongly connected component (SCC)** is a maximal such part.
- **Weakly connected:** connected if you ignore edge directions.
- MCQ note: "a graph having an edge from each vertex to every other vertex" is called a **complete graph**. In the given options (Tightly / Strongly / Weakly / Loosely connected) the accepted answer is **Strongly connected**.
- Example (my own): A→B, B→C, C→A is strongly connected (you can go round the cycle). A→B, B→C only is **weakly** connected (no way back from C to A).
- **Vertex connectivity** = minimum number of vertices whose removal disconnects the graph; **edge connectivity** = same for edges (GfG search summary).
- SCCs are found by **Kosaraju's** or **Tarjan's** algorithm in O(V + E) (not from GfG).

### Euler and Hamilton
- **Eulerian path:** a path that uses **every edge exactly once**. **Eulerian circuit:** same, but it ends where it started.
- **Conditions for an undirected graph (necessary and sufficient):**
  - All vertices with non-zero degree are in **one connected component**, and
  - **Eulerian circuit:** **every vertex has even degree.**
  - **Eulerian path (not circuit):** **exactly two vertices have odd degree** (the path starts at one and ends at the other).
  - More than two odd-degree vertices → no Eulerian path.
- Why: when a walk passes through a middle vertex it must enter and leave, using edges in pairs, so middle vertices need even degree. GfG: "whenever we enter a vertex (except start and end), we must also leave it. So all intermediate vertices must have even degree."
- Checking is easy: O(V+E) (count degrees + DFS for connectivity).
- **Semi-Eulerian graph:** has an Euler path but no Euler circuit.
- **Hamiltonian path/cycle:** visits every **vertex** exactly once. Finding it is **NP-complete** (hard). Eulerian is about edges, Hamiltonian is about vertices.

**GfG check algorithm (returns 2 / 1 / 0):**
1. Build an adjacency list.
2. Run DFS from the first vertex with non-zero degree.
3. If some non-zero-degree vertex is not visited → **0** (neither).
4. Count odd-degree vertices: 0 → **2 (Euler circuit)**, 2 → **1 (Euler path)**, more than 2 → **0**.
- Time **O(V + E)**, space O(V + E).
- **Directed graph** version (not from GfG page I read): circuit if in-degree = out-degree for every vertex and the graph is strongly connected (on non-zero-degree vertices); path if exactly one vertex has out − in = 1 (start) and one has in − out = 1 (end).

**Worked example (Königsberg bridges, not from GfG):** 4 land areas with degrees 3, 3, 3, 5 → **4 odd vertices** → no Euler path and no Euler circuit. That is why the famous "cross each of the 7 bridges once" walk is impossible.

| Point | Eulerian | Hamiltonian |
|---|---|---|
| Visits | Every **edge** exactly once | Every **vertex** exactly once |
| Easy test? | Yes — degrees + connectivity, O(V + E) | No simple test — NP-complete |
| Circuit condition | All degrees even, connected | No simple condition |

### Other terms asked
- **Bipartite graph:** 2-colourable. It has **no odd cycle**. Can be tested with BFS colouring.
- **Chromatic number:** the **smallest number of colours** needed to colour the vertices so that no two adjacent vertices share a colour. Bipartite graph → 2 (if it has an edge).
- **Clique:** a set of vertices in which **every two are adjacent** (a complete subgraph). **Clique number ω(G)** = size of the largest clique.
- **DAG:** contains **no back edge**. (A back edge points to an ancestor in DFS and creates a cycle.)
- **Graph isomorphism:** two graphs are isomorphic if a one-to-one vertex mapping keeps adjacency. Quick checks: same number of vertices, same number of edges, same **degree sequence**, same cycle lengths. If any check fails, they are **not** isomorphic. (Not from GfG.) GfG search summary: an isomorphism is "a bijection between the vertex sets of two graphs that preserves the adjacency relationship".
- Statement checks from the True/False questions: "A DAG contains a back edge" → **False**. "DFS finds shortest path in an unweighted graph" → **False** (use BFS). "Unique path even when weights differ" is not guaranteed.

**Chromatic numbers of standard graphs (GfG table):**
| Graph | χ(G) |
|---|---|
| Graph with no edges | 1 |
| Complete graph Kₙ | **n** |
| Cycle, even length | 2 |
| Cycle, odd length | **3** |
| Bipartite (with an edge), tree, star | **2** |
| Wheel, even number of vertices | 3 |
| Wheel, odd number of vertices | 4 |
| Any planar graph | **≤ 4** (Four Colour Theorem) |
- **Lower bound:** χ(G) ≥ ω(G) (size of the largest clique). **Upper bound (Brooks):** χ(G) ≤ maximum degree, except complete graphs and odd cycles.
- Finding χ(G) exactly is hard: greedy colouring O(V + E) is fast but not always optimal; backtracking is exact but exponential (GfG).
- Applications of colouring (GfG): map colouring, exam/time-table scheduling, **register allocation** in compilers.

**Isomorphism check — worked example (not from GfG):**
| Check | Graph G1 | Graph G2 | Same? |
|---|---|---|---|
| Vertices | 5 | 5 | yes |
| Edges | 6 | 6 | yes |
| Degree sequence | 3,3,2,2,2 | 3,3,3,2,1 | **no** |
→ **Not isomorphic**, because the degree sequences differ ("one-sentence justification" style). If all checks pass, give an explicit mapping, e.g. `a→1, b→3, c→2 …`, and show each edge maps to an edge.

**Bipartite test by BFS colouring (not from GfG page I read in full):** colour the start vertex red; colour all its neighbours blue; continue level by level. If an edge ever joins two same-coloured vertices → **not bipartite** (odd cycle found). Time O(V + E).

### Uses of graphs
Social networks (people = vertices), maps and routes, computer networks, dependency graphs, recommendation systems. GfG also lists operating systems (resource graphs), compiler design, biological networks and the web graph used by search engines.

![A weighted directed graph with edge costs 5, 2, 7, 3 and 4 beside an unweighted undirected graph on four vertices](images/graph-weighted-gfg.webp)

![A cyclic graph in which V1, V2, V5 and V4 form a closed loop, beside an acyclic graph on the same vertices with no loop](images/graph-cyclic-gfg.webp)

*Four of the graph types in one place. The first pair: in a **weighted** graph every edge carries a cost (so "shortest" means cheapest, not fewest edges), while in an **unweighted** graph every edge counts as 1. Note the arrows on the left graph — it is also **directed**, so an edge V1→V2 does not let you travel V2→V1; the right one is **undirected**. The second pair: the left graph is **cyclic** (V1-V2-V5-V4-V1 returns to its start), the right one is **acyclic**. Those two ideas combine into the names you need: a **tree** is a connected, undirected, acyclic graph with exactly **n-1 edges**, and a **DAG** is a directed acyclic graph — the only kind a topological sort can be run on. (Diagrams: GeeksforGeeks, "Graph Data Structure and Algorithms".)*
A graph can be undirected, directed or weighted. Trees and complete graphs are special undirected graphs. DAGs are special directed graphs.

### Common exam traps & quick MCQ facts
- Edges in Kₙ → **n(n − 1)/2** (K₅ = 10, K₆ = 15, K₁₀ = 45).
- Degree of a vertex → number of **edges incident** on it (a loop counts 2).
- Sum of degrees = **2|E|**; number of odd-degree vertices is **always even** (true for every undirected graph).
- Tree with n vertices → **n − 1** edges; connected + acyclic; exactly **one path** between any two vertices.
- Euler circuit → **all degrees even**; Euler path → **0 or 2 odd vertices**.
- Hamiltonian cycle problem → **NP-complete**; Euler check → **O(V + E)**.
- Bipartite ⇔ **no odd-length cycle** ⇔ 2-colourable.
- χ(Kₙ) = n; χ(odd cycle) = 3; χ(tree) = 2; planar ≤ 4.
- Strongly connected → directed path **both ways** between every pair.
- Number of spanning trees of Kₙ → **nⁿ⁻²** (Cayley).
- DAG → no back edge; shortest path in an unweighted graph → **BFS**, not DFS.

### How to answer the previous questions
- **"Number of edges in a complete graph with 5 nodes"** → 5 × 4 / 2 = **10**.
- **"Which statements are TRUE for an undirected graph?"** → sum of degrees is even (= 2|E|) and the number of odd-degree vertices is even — both true.
- **"Edge from each vertex to every other vertex is called"** → complete graph (from the given options: **strongly connected**).
- **"Degree of any vertex is"** → the number of edges incident on the vertex.
- **"Are these two graphs isomorphic? justify in one sentence"** → compare vertex count, edge count and degree sequence; if any differs → "not isomorphic because …"; if all match, give a vertex mapping that preserves every edge.
- **"Define chromatic number, bipartite graph, clique"** → the three definitions + one example each (K₃ needs 3 colours; even cycle is bipartite; triangle is a clique of size 3).
- **"Show a tree with n vertices has n − 1 edges"** → leaf-removal or induction proof above.
- **"Define Eulerian path; necessary and sufficient conditions"** → definition + (connected non-zero-degree part) + (0 or 2 odd vertices) + the enter/leave reason.
- **"What is a strongly connected graph?"** → directed path from every vertex to every other; example A→B→C→A; contrast with weakly connected.
- **True/False on graphs** → DAG has back edge (F); DFS gives shortest path in unweighted graph (F, BFS does); tree has n − 1 edges (T); sum of degrees odd (F).

*Source (GfG): fundamentals-of-graph-theory, eulerian-path-and-circuit — https://www.geeksforgeeks.org/maths/fundamentals-of-graph-theory/. Handshake rule, Cayley's formula, chromatic number, clique, bipartite/isomorphism checks and the tree-edge proof are (not from GfG).* Additional GfG pages: https://www.geeksforgeeks.org/dsa/eulerian-path-and-circuit/ (check algorithm, 2/1/0 return, O(V+E)), https://www.geeksforgeeks.org/dsa/chromatic-number-of-a-graph-graph-colouring/ (chromatic number table, clique bound, Brooks, applications), https://www.geeksforgeeks.org/maths/mathematics-graph-theory-basics-set-1/ (regular, biconnected, complete bipartite). The induction proof, Königsberg example, isomorphism table, directed Euler rule, loop-counts-2 and the trees' degree example are (not from GfG).

**Previous MCQ questions:**
- **What is the number of edges in a complete graph with 5 nodes?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*
- **Which of the following statements is/are TRUE for an undirected graph?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
- **A graph having an edge from each vertex to every other vertex is called:** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*
- **The degree of any vertex of a graph is:** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*

**Previous Written questions:**
- **Determine whether the following pair of graphs are isomorphic, and justify your answer in one sentence.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1419 (ET: E-Zone)]*
- **(b) Define the following terms- (i) Chromatic number (ii) Bipartite Graph (iii) Clique** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 488 (ET: N/A)]*
- **(খ) দেখান যে, n সংখ্যক vertex এর একটি tree এর ঠিক n-1 সংখ্যক edge আছে।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 623 (ET: N/A)]*
- **(b) Define Eulerian path. What are the necessary and sufficient conditions for the Eulerian path? Expalin.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 690 (ET: N/A)]*
- **(c) What is a strongly connected graph?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 895 (ET: N/A)]*
- **True False with explanation about Graph related (Two).** *[Sonali Bank Ltd. Officer IT 2021 compact it 910 (ET: N/A)]*
- **State whether the following are True or False:** *[6 Banks & Financial Institutions Assistant Programmer 2021 (ET: N/A)]*

## Quick Sort (2, 8)

### Idea
Quick sort is a **divide and conquer** sort. Pick a **pivot**, put smaller items on its left and bigger items on its right (**partition**). Then sort the two sides in the same way. After partition the pivot is in its **final sorted position**.
- GfG definition: QuickSort "picks an element as a pivot and partitions the given array around the picked pivot" so the pivot lands in its correct sorted place.
- **Real-life analogy:** a teacher lines up students by height. She picks one student (the pivot), sends everyone shorter to the left and everyone taller to the right. That student is now standing in the exact right spot. Then she repeats the same thing for the left group and the right group.
- **Category (MCQ):** quick sort = **divide and conquer**, **comparison-based**, **in-place**, **not stable**, **internal** sort.

### Steps
1. Choose a pivot (first, last, random or median).
2. **Partition:** rearrange so `left < pivot ≤ right`.
3. Recursively sort the left part and the right part.
4. Stop when a part has 0 or 1 items.
- Divide = partition (all real work), conquer = two recursive calls, **combine = nothing** (the array is already in order once both sides are sorted).

### Pivot selection strategies (GfG)
| Strategy | Note |
|---|---|
| **First / last element** | Simplest. But on an **already sorted** (or reverse sorted) array it gives the **worst case O(n²)**. |
| **Random element** | Preferred. No fixed input can force the worst case every time. |
| **Median element** | Best split in theory (always halves); finding the true median costs extra, so rarely used. |
| **Median-of-three** | Median of first, middle, last — a cheap approximation of the median (not from GfG page). |

### Partition methods
- **Naive:** copies to a temp array (O(n) extra space).
- **Lomuto:** one index `i` tracks the smaller-item boundary; swap smaller items to it. Simple.
- **Hoare:** two pointers from both ends. Fastest in practice.
- All partitions take **O(n)**.

| Aspect (GfG) | Hoare | Lomuto |
|---|---|---|
| Pivot usually | First element | Last element |
| Pointers | Two, from both ends towards each other | Two, both from the left |
| Swaps | About **3× fewer** | More |
| Ease | Harder | Easier to write |
| Pivot at returned index? | **Not guaranteed** | **Yes**, fixed there |
| Many equal values | Handles well | Degrades |
| Time / extra space | O(n) / O(1) | O(n) / O(1) |
- Both are **unstable** and both degrade to **O(n²)** on sorted input with a bad pivot.

### Pseudocode (recursive, Lomuto)
```
QuickSort(A, low, high)
  if low < high
    p = Partition(A, low, high)
    QuickSort(A, low, p-1)
    QuickSort(A, p+1, high)

Partition(A, low, high)
  pivot = A[high]; i = low - 1
  for j = low to high-1
    if A[j] <= pivot : i++; swap(A[i], A[j])
  swap(A[i+1], A[high]); return i+1
```

**Hoare partition (GfG pseudocode, pivot = first element):**
```
partition(arr[], lo, hi)
   pivot = arr[lo]
   i = lo - 1 ; j = hi + 1
   loop forever
      do i = i + 1 while arr[i] < pivot
      do j = j - 1 while arr[j] > pivot
      if i >= j then return j
      swap arr[i] with arr[j]
// recursion is then on (lo..p) and (p+1..hi)
```

### C code (GfG Lomuto version)
```c
#include <stdio.h>

void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }

int partition(int arr[], int low, int high) {
    int pivot = arr[high];          /* last element as pivot          */
    int i = low - 1;                /* end of the "smaller" region    */
    for (int j = low; j <= high - 1; j++) {
        if (arr[j] < pivot) {       /* smaller item found             */
            i++;
            swap(&arr[i], &arr[j]); /* move it into the smaller region*/
        }
    }
    swap(&arr[i + 1], &arr[high]);  /* put pivot right after region   */
    return i + 1;                   /* pivot's final index            */
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);    /* left of pivot  */
        quickSort(arr, pi + 1, high);   /* right of pivot */
    }
}

int main(void) {
    int a[] = {10, 7, 8, 9, 1, 5};
    quickSort(a, 0, 5);
    for (int i = 0; i < 6; i++) printf("%d ", a[i]);   /* 1 5 7 8 9 10 */
    return 0;
}
```
- `i` marks the last position of the "less than pivot" region; `j` scans every other element once → partition is **O(n)**.
- After the loop, the pivot is swapped to `i + 1`, its final position. **Output (GfG):** `1 5 7 8 9 10`.

### Worked example: `10, 7, 8, 9, 1, 5` (pivot = last element 5)
- Scan: 10>5, 7>5, 8>5, 9>5, 1≤5 → swap with first slot → `1, 7, 8, 9, 10, 5`. Then put pivot in place → `1, 5, 8, 9, 10, 7`.
- Pivot 5 is fixed. Left `[1]` is done. Right `[8, 9, 10, 7]` (pivot 7) → `7, 9, 10, 8` → then `[9,10,8]` (pivot 8) → `8, 10, 9` … and so on.
- Result: **1, 5, 7, 8, 9, 10**.

**Full Lomuto trace of the first partition** (my trace, not from GfG):
| j | A[j] | A[j] < 5? | i | Array after step |
|---|---|---|---|---|
| start | – | – | −1 | 10 7 8 9 1 5 |
| 0 | 10 | no | −1 | 10 7 8 9 1 5 |
| 1 | 7 | no | −1 | 10 7 8 9 1 5 |
| 2 | 8 | no | −1 | 10 7 8 9 1 5 |
| 3 | 9 | no | −1 | 10 7 8 9 1 5 |
| 4 | 1 | **yes** | 0 | **1** 7 8 9 **10** 5 |
| final | swap A[1], A[5] | | | 1 **5** 8 9 10 7 |

### Second example (first element as pivot, hand method) (not from GfG)
Array `35, 33, 42, 10, 14, 19, 27, 44`, pivot = 35.
1. Smaller than 35: 33, 10, 14, 19, 27. Larger: 42, 44.
2. After partition: `[33 10 14 19 27] 35 [42 44]` → 35 is in its final place (index 5).
3. Left part, pivot 33 → `[10 14 19 27] 33`. Then pivot 10 → `10 [14 19 27]` … (already sorted part → skewed splits).
4. Right part `[42 44]`, pivot 42 → `42 [44]`.
5. Result: **10 14 19 27 33 35 42 44**.
- Notice step 3: the left part was already sorted, so each pivot (first element) split it as 0 : rest — a small taste of the worst case.

### Time complexity
| Case | Time | When |
|---|---|---|
| Best | O(n log n) | Pivot splits the array into two equal halves: `T(n) = 2T(n/2) + n` |
| Average | O(n log n) | Reasonably balanced splits (even 1/5 : 4/5 gives `T(n) = T(n/5) + T(4n/5) + cn` = O(n log n)) |
| **Worst** | **O(n²)** | Pivot is always the smallest or largest: `T(n) = T(n−1) + n` |
- **Space:** best O(log n) (balanced recursion), worst **O(n)** (skewed recursion stack).
- GfG notation: best **Ω(n log n)**, average **θ(n log n)**, worst **O(n²)**.

**Solving the recurrences** (not from GfG):
```
Best:  T(n) = 2T(n/2) + n   -> log2 n levels x n work = O(n log n)
Worst: T(n) = T(n-1) + n
            = T(n-2) + (n-1) + n
            = ...
            = 1 + 2 + ... + n = n(n+1)/2 = O(n^2)
```
- Average case: expected number of comparisons ≈ **1.39 n log₂ n** (≈ 2n ln n) (not from GfG).

### Why is the worst case O(n²)? (with example)
- Take the pivot as the **first (or last) element** and an array that is **already sorted**, e.g. `1, 2, 3, 4, 5`.
- Pivot 1 splits into `[]` and `[2,3,4,5]` (n−1 items). Next pivot 2 splits into `[]` and `[3,4,5]`, and so on.
- Splits are 0 : n−1 every time. Work per level: n, n−1, n−2, … 1 → sum = `n(n+1)/2` = **O(n²)**. Recursion depth n.
- The same happens for **reverse sorted** arrays (`5,4,3,2,1` with the largest as pivot) and arrays with **all equal** elements.
- So "all elements are sorted / reverse sorted and the first element is pivot" → **O(n²)**.

**Comparison count table for sorted `1 2 3 4 5`, first-element pivot** (my working):
| Call | Sub-array | Pivot | Comparisons | Split |
|---|---|---|---|---|
| 1 | 1 2 3 4 5 | 1 | 4 | [] , [2 3 4 5] |
| 2 | 2 3 4 5 | 2 | 3 | [] , [3 4 5] |
| 3 | 3 4 5 | 3 | 2 | [] , [4 5] |
| 4 | 4 5 | 4 | 1 | [] , [5] |
| Total | | | **10 = 5·4/2** | depth 4 ≈ n |
- In general (n−1) + (n−2) + … + 1 = **n(n−1)/2 → O(n²)** comparisons, and stack depth **O(n)** → worst space **O(n)**.

### How to avoid the worst case
- **Random pivot**, **middle element**, or **median-of-three** (median of first, middle, last).
- Tail-call optimisation makes the stack O(log n) (not from GfG page I read: it appeared in search results). GfG: quick sort is "tail recursive and hence all the tail call optimization can be done".
- For tiny sub-arrays (say < 10 items) switch to insertion sort (not from GfG).

### Randomised quick sort
- Pivot chosen **randomly** (or swap a random element to the end, then Lomuto).
- **Expected** time O(n log n) for **every** input.
- **Worst case is still O(n²)** — bad luck can still pick the min/max every time, but the chance is tiny.

### Advantages / disadvantages
- Good: very fast on average, in-place, cache-friendly, used in library sort functions.
- Bad: O(n²) worst case, **not stable**, poor on tiny arrays, result depends on the pivot.
- Uses: sorting big in-memory arrays, quickselect (k-th smallest), database sorting.
- **Randomised quicksort:** pivot chosen randomly. Expected time O(n log n). **Worst case is still O(n²)** but very unlikely.
- GfG extra points: "**Cache friendly** as we work on the same array to sort and do not copy data to any auxiliary array"; used in **C++ `std::sort`** and **Java `Arrays.sort` for primitives**; preprocessing for binary search / two pointers; convex hull; "inefficient for small datasets"; "vulnerable to already sorted data".

### Quick sort vs merge sort vs heap sort
| Point | Quick | Merge | Heap |
|---|---|---|---|
| Best | O(n log n) | O(n log n) | O(n log n) |
| Average | O(n log n) | O(n log n) | O(n log n) |
| Worst | **O(n²)** | O(n log n) | O(n log n) |
| Extra space | O(log n) stack | O(n) | O(1) |
| Stable | No | Yes | No |
| In-place | Yes | No | Yes |
| Work done in | Divide (partition) | Combine (merge) | Heapify |

![Quick sort on 10, 30, 40, 90, 80 with pivot 40: after partitioning, 10 and 30 lie to its left and 90 and 80 to its right, and quickSort is then called recursively on each side](images/quick-sort-gfg.webp)

![The recursive partitioning of 4, 3, 1, 2, 5, 9, 7, 10, 6, showing the pivot chosen at each level until every sub-array is a single element](images/quick-sort-recursion-gfg.webp)

*The first picture is one **partition** step: the pivot 40 is placed so that **everything smaller sits to its left and everything larger to its right**. That is the key fact — after partitioning, **the pivot is already in its final sorted position** and never moves again. The second picture repeats this on both sides, level after level, until every piece is one element. If the pivot splits roughly in half each time there are **log n levels** of **n** work, giving **O(n log n)** on average; if the pivot is always the smallest or largest value (for example, taking the first element of an already-sorted array) the split is 1 and n-1, giving **n levels and O(n²)** — quick sort's famous worst case. Quick sort is **in-place** (only O(log n) stack space) but **not stable**. (Diagrams: GeeksforGeeks, "Quick Sort".)*
The pivot lands in its final place. The two sides are then sorted the same way.

### Common exam traps & quick MCQ facts
- Quick sort category → **divide and conquer** (not greedy, not DP).
- Worst case → **O(n²)**; best/average → **O(n log n)**.
- **Randomised** quick sort worst case → still **O(n²)** (expected O(n log n)).
- Worst case happens when the pivot is always the **smallest or largest** → sorted / reverse-sorted input with first/last pivot, or all equal keys.
- Worst-case recurrence `T(n) = T(n−1) + n`; best `T(n) = 2T(n/2) + n`.
- Worst-case comparisons **n(n−1)/2**.
- Space: **O(log n)** average stack, **O(n)** worst stack.
- Partition time → **O(n)** for naive, Lomuto and Hoare.
- Lomuto uses the **last** element as pivot; Hoare usually the **first**.
- Quick sort is **in-place** but **not stable**.
- Combine step of quick sort does **nothing**; merge sort's divide step does almost nothing.
- Quickselect (k-th smallest) average **O(n)** — uses the same partition.

### How to answer the previous questions
- **"Randomised quicksort worst-case complexity?"** → **O(n²)** (only the expected time is O(n log n)).
- **"Quicksort can be categorised as"** → **divide and conquer** (in-place, unstable, comparison sort).
- **"Explain quick sort with an example; analyse best, average, worst"** → definition + 4 steps + the `10 7 8 9 1 5` Lomuto trace table + the time table with the three recurrences.
- **"Under what conditions is the worst case, and why?"** → pivot is always min/max (sorted / reverse sorted with first/last pivot, all equal) → splits 0 : n−1 → `T(n) = T(n−1) + n` → n(n+1)/2.
- **"Worst-case time and space"** → **O(n²)** time, **O(n)** stack space (skewed recursion), with the `1 2 3 4 5` table.
- **"First element pivot, already sorted input — analyse"** → comparisons (n−1) + (n−2) + … + 1 = n(n−1)/2 = **O(n²)**, depth n.
- **"Recursive pseudocode + average complexity"** → QuickSort + Partition pseudocode above; average **O(n log n)**.
- **"How is quick sort implemented? complexity?"** → pivot choice + Lomuto/Hoare partition + recursion (C code); O(n log n) average, O(n²) worst.

*Source (GfG): quick-sort-algorithm, when-does-the-worst-case-of-quicksort-occur, analysis-of-different-sorting-techniques — https://www.geeksforgeeks.org/dsa/quick-sort-algorithm/. The pseudocode, the `n(n+1)/2` sum and the trace are written by me (not from GfG).* Additional GfG page: https://www.geeksforgeeks.org/dsa/hoares-vs-lomuto-partition-scheme-quicksort/ (Hoare pseudocode, Hoare vs Lomuto table). The Lomuto trace table, the 35-pivot example, the comparison-count table, the 1.39 n log n fact and the 3-way comparison table are (not from GfG).

**Previous MCQ questions:**
- **Randomized quicksort is an extension of quicksort where the pivot is chosen randomly. What is the worst-case complexity of sorting n numbers using randomized quicksort?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*
- **Quicksort can be categorized as:** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*

**Previous Written questions:**
- **Explain the **QuickSort** algorithm with an example. Analyze its best-case, average-case, and worst-case time complexities.** *[Officer (IT) 31 Jul 2026 bscs 03 (ET: N/A)]*
- **Explain the Quick Sort algorithm with a suitable example. Under what conditions does Quick Sort exhibit its worst-case time complexity, and why does this situation occur?** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1420 (ET: E-Zone)]*
- **What is the worst-case time and space complexity of quicksort? Briefly explain how this worst-case behavior can occur.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 428 (ET: BIBM)]*
- **Why Quick sort worst complexity in O(n^2)? Explain with example.** *[BKSP Assistant Programmer 13.07.2024 compact it 1458 (ET: N/A)]*
- **In a quicksort algorithm taking the first element as a pivot element. Now Analyze the time complexity of the quicksort algorithm when all services of the quicks sort algorithm are already sorted.** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1455 (ET: BUET)]*
- **Write down the pseudocode of quick sort algorithm through recursive algorithm. Express the arrange complexity off this algorithm.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 667 (ET: N/A)]*
- **(a) How the quick sort is implemented? What is the complexity of quick sort?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 892, 895 (ET: N/A)]*
- **Explain the Quick Sort algorithm with a suitable example. What is the worst-case time complexity, and in which scenario does it occur?** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 220]]*

## Greedy Algorithms (Activity Selection, Fractional Knapsack) (0, 9)

### What is a greedy algorithm?
A greedy algorithm builds the solution **piece by piece**, always choosing the option that looks **best right now**. It never goes back to change a choice.
- GfG: it "builds up a solution piece by piece, always choosing the next piece that offers the most obvious and immediate benefit."
- **Real-life analogy:** giving change at a shop. To return 39 taka with notes 10, 5, 2, 1 you first give the biggest note that fits (10, 10, 10 → 9 left), then 5 (4 left), then 2, 2. You always grab the biggest note possible and you never take a note back.
- The choice is **local** (best for this step only). The hope is that many good local choices give a good **global** answer.

### It works only if the problem has
1. **Greedy-choice property:** the best local choice can be part of a global optimum. (GfG: "The optimal solution can be constructed by making the best local choice at each step.")
2. **Optimal substructure:** (GfG) "The optimal solution to the problem contains the optimal solutions to its sub-problems."

### How a greedy algorithm works (GfG 5 steps)
1. Start from the initial state of the problem.
2. Look at all options available **at this moment**.
3. Pick the **most advantageous** option, without thinking about the future.
4. Move to the new state; it becomes the start for the next step.
5. Repeat until the goal is reached or no more progress is possible.
- In practice step 0 is usually **"sort the items by the greedy rule"** (ratio, finish time, weight, frequency …) → that is why most greedy algorithms cost **O(n log n)**.

### Coin change example (GfG)
- Coins {1, 2, 5, 10}, amount **39**.
- GfG rule: take the largest coin ≤ remaining amount, subtract, repeat; move to a smaller coin when the big one no longer fits.
- Walk: 10 → 29 left, 10 → 19, 10 → 9; 5 → 4; 2 → 2; 2 → 0. So 10+10+10+5+2+2 = 39 → **6 coins** (GfG's answer is also 6 coins).
- For this "standard" coin system greedy is optimal.

### Does greedy always give the optimal answer? **No.**
- It is optimal **only when the greedy-choice property holds**.
- **Coin-change counter example (GfG):** coins {18, 1, 10}, make 20. Greedy takes 18 + 1 + 1 = **3 coins**, but 10 + 10 = **2 coins** is optimal.
- **0/1 knapsack:** greedy by ratio can fail. Fractional knapsack: greedy is optimal.
- Greedy is optimal for: fractional knapsack, activity selection, Huffman coding, Kruskal, Prim, Dijkstra (non-negative), coin change with "standard" coin systems.
- Greedy also gives **approximate** answers for NP-hard problems like TSP.
- **Exam answer template — "When does greedy achieve the optimal solution?"**
  1. When the problem has the **greedy-choice property** (a locally best choice is safe).
  2. And **optimal substructure** (after the choice, the rest is a smaller instance of the same problem).
  3. This is usually shown by an **exchange argument**: take any optimal solution, swap its first choice with the greedy choice, and show it does not get worse (not from GfG).
  4. If either property fails (0/1 knapsack, odd coin sets, longest path) → use **dynamic programming**.

### Fractional knapsack
- **Problem:** items with value and weight, a bag with capacity W. **Items may be broken** (fractions allowed). Maximise total value.
- **Greedy rule:** highest **value/weight ratio** first.
- **Steps:** (1) compute ratio for each item, (2) sort by ratio descending, (3) take whole items while they fit, (4) take a **fraction** of the next item to fill the bag.
- **Example (GfG):** values 60, 100, 120; weights 10, 20, 30; capacity 50. Ratios 6, 5, 4. Take item 1 (60, cap 40 left), item 2 (100, cap 20 left), then **20/30 of item 3** → 80. **Total = 240.**
- **Example 2 (GfG):** value [500], weight [30], capacity 10 → take 10/30 of it → **166.667**.
- Time **O(n log n)** (sorting), space O(n).
- Why not "smallest weight first" or "highest value first"? Both can be wrong (example: values [10,10,10,100], weights [10,10,10,30], capacity 30 → best is the single 100-value item). GfG also shows "highest value first" failing: values [10,10,10,20], weights [10,10,10,30], capacity 30 → picks 20, but three 10s give **30**.

**Code (C, based on GfG's Python version):**
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct { double val, wt; } Item;

int cmp(const void *a, const void *b) {            /* sort by ratio, high first */
    double r1 = ((Item*)a)->val / ((Item*)a)->wt;
    double r2 = ((Item*)b)->val / ((Item*)b)->wt;
    return (r1 < r2) - (r1 > r2);
}

double fractionalKnapsack(Item it[], int n, double cap) {
    qsort(it, n, sizeof(Item), cmp);
    double res = 0.0;
    for (int i = 0; i < n && cap > 0; i++) {
        if (it[i].wt <= cap) {                      /* whole item fits     */
            res += it[i].val;  cap -= it[i].wt;
        } else {                                    /* take a fraction     */
            res += it[i].val / it[i].wt * cap;  cap = 0;
        }
    }
    return res;
}

int main(void) {
    Item it[] = {{60,10},{100,20},{120,30}};
    printf("%.1f\n", fractionalKnapsack(it, 3, 50));   /* 240.0 */
    return 0;
}
```

**Worked question 1 (table):** Items 1–5, values 20, 15, 12, 14, 20; weights 4, 3, 2, 2, 5; capacity 25.
- Ratios: 5.0, 5.0, 6.0, 7.0, 4.0. Total weight of all items = 4+3+2+2+5 = 16, which is less than 25. So **all items fit** and no fraction is needed.
- (i) Maximum weight that can be placed = **16** (9 units of the bag stay empty). Total value = 20+15+12+14+20 = **81**.
- (ii) Order of placing (highest ratio first): **Item 4 (7.0) → Item 3 (6.0) → Item 1 (5.0) → Item 2 (5.0) → Item 5 (4.0)**. Items 1 and 2 tie at 5.0, so either can come first.

**Worked question 2 (table):** values 18, 2.5, 12, 14, 20; weights 4, 3, 1, 2, 5. The capacity is missing in the question, so assume capacity = 10.
- Ratios: 4.5, 0.83, 12, 7, 4. Sorted: Item 3 (12), Item 4 (7), Item 1 (4.5), Item 5 (4), Item 2 (0.83).
- Fill: item 3 (weight 1, left 9, value 12) → item 4 (weight 2, left 7, value 14) → item 1 (weight 4, left 3, value 18) → **3/5 of item 5** (weight 3, left 0, value 12).
- Total value = 12 + 14 + 18 + 12 = **56**, total weight = 10.
- Trap: the first part of that exam question is about vector vs raster graphics (off-topic). Only the knapsack part is in this note.

| Item (sorted) | Ratio | Weight taken | Value added | Capacity left |
|---|---|---|---|---|
| 3 | 12 | 1 | 12 | 9 |
| 4 | 7 | 2 | 14 | 7 |
| 1 | 4.5 | 4 | 18 | 3 |
| 5 | 4 | 3 of 5 | 20 × 3/5 = 12 | 0 |
| 2 | 0.83 | 0 | 0 | 0 |
| **Total** | | **10** | **56** | |

**Cost difference: greedy vs optimal (incomplete question):** for **fractional** knapsack greedy by ratio **is optimal**, so the difference is **0**. For **0/1** knapsack greedy can be lower than the DP optimum. Example: values [60, 100, 120], weights [10, 20, 30], capacity 50. Greedy by ratio takes items 1 and 2 (weight 30, value 160, item 3 does not fit whole). The DP optimum takes items 2 and 3 (weight 50, value 220). Difference = 220 − 160 = **60**. (My working; the "greedy works for fractional" reason is from GfG.)
- Same style for coins {18, 10, 1}, amount 20: greedy cost 3 coins, optimal 2 → difference **1 coin**.

### Activity selection problem
- **Problem:** given activities with start `s[]` and finish `f[]`, choose the **maximum number of non-overlapping activities**. Same as: **serve the maximum customers** with time slots [start, end], or **maximum number of non-overlapping jobs** from start time `n[]` and duration `d[]` (finish = start + duration).
- **Greedy rule:** always pick the activity that **finishes earliest**. It leaves the most room for the rest. GfG: "Whenever multiple activities overlap, we should pick the one that finishes earliest, because finishing sooner leaves the most room to schedule upcoming activities."
- **Steps:** (1) sort by finish time, (2) pick the first, (3) go through the rest and pick each one whose **start ≥ last picked finish**, (4) count.
- **Example (GfG):** start = [1,3,0,5,8,5], finish = [2,4,6,7,9,9]. After sorting by finish: (1,2), (3,4), (0,6), (5,7), (8,9), (5,9). Pick (1,2), (3,4), (5,7), (8,9) → **4 activities**.
- Time **O(n log n)** (sorting), space O(n). A brute-force check of all subsets is 2ⁿ.
- Note: GfG's code uses a strict `start > last finish` test (an activity may not start at the exact moment the previous one ends). Many textbooks use `>=`. State your assumption in the exam.
```
MaxActivities(start[], end[], n)
  sort activities by end time
  count = 1; last = end[0]
  for i = 1 to n-1
    if start[i] >= last : count++; last = end[i]
  return count
```

**Trace of the GfG example:**
| Sorted (s, f) | start > last finish? | Chosen? | last finish |
|---|---|---|---|
| (1, 2) | first | yes | 2 |
| (3, 4) | 3 > 2 | yes | 4 |
| (0, 6) | 0 > 4? no | no | 4 |
| (5, 7) | 5 > 4 | yes | 7 |
| (8, 9) | 8 > 7 | yes | 9 |
| (5, 9) | 5 > 9? no | no | 9 |
Answer **4**.

**Jobs with start n[] and duration d[] (6 Banks question):** compute `finish[i] = n[i] + d[i]`, then run the same algorithm. Example (my own): n = [1, 2, 4, 6], d = [3, 1, 3, 2] → finish = [4, 3, 7, 8] → sorted by finish: (2,3), (1,4), (4,7), (6,8) → pick (2,3), (4,7) → **2 jobs** (my working, not from GfG).

**Activity selection approaches (GfG):**
| Approach | Time | Space |
|---|---|---|
| Try all subsets | O(2ⁿ) | O(n) |
| Greedy after sorting by finish | **O(n log n)** | O(n) |
| Min-heap (priority queue) on finish time | O(n log n) | O(n) |

### Other greedy examples
Huffman coding, Kruskal, Prim, Dijkstra, job sequencing.

| Problem | Greedy rule | Time |
|---|---|---|
| Fractional knapsack | max value/weight ratio | O(n log n) |
| Activity selection | earliest finish time | O(n log n) |
| Huffman coding | merge two lowest frequencies | O(n log n) |
| Kruskal MST | cheapest edge that makes no cycle | O(E log E) |
| Prim MST | cheapest edge leaving the tree | O(E log V) |
| Dijkstra | nearest unvisited vertex | O((V + E) log V) |
| Job sequencing with deadlines | highest profit first, latest free slot | O(n²) simple |
| Coin change (standard coins) | largest coin that fits | O(n) |

### Two problems solvable by greedy (for the Bangla question)
1. **Fractional knapsack.** 2. **Activity selection** (or Huffman coding, MST).

### Greedy vs dynamic programming (short)
| Point | Greedy | Dynamic programming |
|---|---|---|
| Choice | One local choice, never changed | Tries all choices, keeps the best |
| Optimal? | Only with greedy-choice property | Always (with optimal substructure + overlap) |
| Speed | Faster, less memory | Slower, uses a table |
| Example | Fractional knapsack, Dijkstra | 0/1 knapsack, Bellman-Ford |
- GfG: "Greedy Algorithms are typically preferred over Dynamic Programming for the problems where both are applied" (e.g. Dijkstra vs Bellman-Ford).

### Good and bad
- Good: simple, fast, easy to code.
- Bad: may not give the best answer; cannot reconsider earlier choices.
- GfG limits: cannot look ahead; choices are irrevocable; does badly when the immediate gain does not match the global goal.
- **Applications (GfG):** network routing and spanning trees, compression (Huffman), scheduling, resource allocation, path finding.

![Activity selection: the array of activities is sorted by finish time as [1,2], [3,4], [0,6], [5,7], [5,9], [8,9], the first activity [1,2] is selected, and the answer count is 1](images/activity-selection-gfg.webp)

*The greedy loop above, running on the activity-selection problem. The **greedy rule here is "sort by finish time"** — notice the array is ordered 2, 4, 6, 7, 9, 9 by second value, not by start time or by length. Then the algorithm simply **takes the first activity and walks right, taking any activity whose start is at least the last finish**. That is the pattern of every greedy algorithm: **sort by one rule, then take the best local choice without ever reconsidering it**. It works only when the problem has the **greedy-choice property** — a locally best choice is part of some globally best answer. That holds for activity selection, fractional knapsack, Huffman, Kruskal and Prim; it **fails** for 0/1 knapsack, which is why that one needs DP. (Diagram: GeeksforGeeks, "Activity Selection Problem".)*
Sort by a rule, then keep taking the best choice that still fits.

### Common exam traps & quick MCQ facts
- Greedy = **locally optimal** choice at each step, **no backtracking**.
- Two required properties → **greedy-choice property + optimal substructure**.
- Fractional knapsack → greedy (**optimal**); 0/1 knapsack → **DP** (greedy may fail).
- Fractional knapsack rule → **value/weight ratio, descending**; time **O(n log n)**.
- Activity selection rule → **earliest finish time** (not earliest start, not shortest duration).
- Activity selection brute force O(2ⁿ) → greedy O(n log n).
- Dijkstra, Prim, Kruskal, Huffman → **greedy**; Floyd-Warshall, Bellman-Ford → **DP**.
- Coins {18, 10, 1} for 20 → greedy 3 coins, optimal 2 → greedy is **not always optimal**.
- Greedy gives only an **approximation** for NP-hard problems such as TSP.
- GfG fractional answer for values 60/100/120, weights 10/20/30, W = 50 → **240**; 0/1 answer → **220**.

### How to answer the previous questions
- **"Does greedy always achieve optimal? When does it?"** → No (coin {18,10,1} example); optimal when greedy-choice property + optimal substructure hold (fractional knapsack, activity selection, MST, Huffman).
- **"Greedy algorithm উদাহরণসহ ব্যাখ্যা"** → definition + 5 steps + one full example (fractional knapsack 240 or activity selection 4).
- **"Greedy কাকে বলে? দুটি সমস্যা"** → definition; fractional knapsack and activity selection (each with its greedy rule).
- **Knapsack table questions (passport office)** → compute ratios, sort, fill, show the fill table (answers 16/81 and order 4-3-1-2-5; or 56 with capacity 10).
- **BPDB customers [start, end] / jobs with start + duration / activities s[], f[]** → activity selection: (finish = start + duration), sort by finish, pick if start ≥ last finish; O(n log n); give the trace table.
- **"Difference between greedy cost and optimal cost"** → fractional: 0; 0/1 knapsack example: 220 − 160 = 60 (or coin example: 1 coin).

*Source (GfG): introduction-to-greedy-algorithm-data-structures-and-algorithm-tutorials, fractional-knapsack-problem, activity-selection-problem-greedy-algo-1 — https://www.geeksforgeeks.org/dsa/introduction-to-greedy-algorithm-data-structures-and-algorithm-tutorials/. The table-based knapsack answers, the customer/job mapping and pseudocode are my working (not from GfG).* Additional GfG pages: https://www.geeksforgeeks.org/dsa/fractional-knapsack-problem/ (second example, "highest value first" failure, code), https://www.geeksforgeeks.org/dsa/activity-selection-problem-greedy-algo-1/ (approach table, strict start > finish test, min-heap approach). The C knapsack code, the jobs example, the exchange-argument line and the greedy-problems time table are (not from GfG).

**Previous Written questions:**
- **(b) Does greedy algorithm always achieve optimal solution? If not, when does greedy approach achieve optimal solution?** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 485 (ET: N/A)]*
- **Greedy algorithm উদাহরণসহ ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1080 (ET: N/A)]*
- **(খ) Greedy Algorithm কাকে বলে? দুটি এমন সমস্যা বর্ণনা করুন যা Greedy Algorithm দিয়ে সমাধান করা যায়।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1088 (ET: N/A)]*
- **(a) Vector এবং Raster graphics এর মধ্যে প্রধান পার্থক্য গুলি লেখ।**
- **(খ) নিচের সারণীটি বিবেচনা করুন:** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **BPDB can provide service one customer at a time. BPDB want to provide service multiple customers at same time. If n number of customer at a time requesting for service with the time slot [start, end]. If two customers requesting for the same time slot then only one customer can receive the service. Write an algorithm such that BPDB can provide service maximum number of customer at a time.** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 453 (ET: BUET)]*
- **Given n jobs starting time n[] and duration d[], print maximum number of jobs that don't overlap between each other.** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 834 (ET: N/A)]*
- **You are given a set of activities with their starting time s[] and finishing time f[].** *[RAKUB Programmer (PO) 12.10.2021 compact it 852 (ET: N/A)]*
- **What is the difference between the cost increased in the greedy algorithm and the optimal cost? Show your calculation. [Full question collect সম্ভব হয় নি]** *[RAKUB Programmer (PO) 12.10.2021 compact it 853 (ET: N/A)]*

## Linear Search & Hashing-based Search (6, 2)

### Linear search (sequential search)
- Check each element **one by one** from the start until the target is found or the list ends. Return the index, or −1 if absent.
- GfG: "a sequential search technique that iterates through all array elements to find a target value."
- **Real-life analogy:** looking for your friend's name in an **unsorted** attendance sheet. You read name 1, name 2, name 3 … until you find it or reach the bottom.
- **Algorithm:**
```
LinearSearch(A, n, x)
  for i = 0 to n-1
    if A[i] == x : return i
  return -1
```
- **Time:** best **O(1)** (target is first), average **O(n)**, worst **O(n)** (last or absent). **Space O(1).**
- **Average comparisons in a successful search:** about **(n + 1)/2** (roughly n/2).

### Step by step (GfG)
1. Start at the first element.
2. Compare the current element with the target (key).
3. If they match → return the current index.
4. If not → move to the next element.
5. Repeat until found or the array ends.
6. Not found → return −1.

**Worked example (GfG):** array `[10, 50, 30, 70, 80, 20, 90, 40]`, key = 30.
| Index | Element | = 30? |
|---|---|---|
| 0 | 10 | no |
| 1 | 50 | no |
| 2 | 30 | **yes → return 2** |
- 3 comparisons. Searching 25 (absent) would need all **8** comparisons and return −1.

### C code
```c
#include <stdio.h>

int linearSearch(int arr[], int n, int x) {
    for (int i = 0; i < n; i++)      /* visit every element in order */
        if (arr[i] == x)             /* match found                  */
            return i;                /* return its index             */
    return -1;                       /* reached the end: not present */
}

int main(void) {
    int a[] = {10, 50, 30, 70, 80, 20, 90, 40};
    printf("%d\n", linearSearch(a, 8, 30));   /* 2  */
    printf("%d\n", linearSearch(a, 8, 25));   /* -1 */
    return 0;
}
```

### Complexity analysis (why (n + 1)/2?)
| Case | Comparisons | Time | When |
|---|---|---|---|
| Best | 1 | **O(1)** | key at index 0 |
| Average (successful) | (n + 1)/2 | **O(n)** | key equally likely at any position |
| Worst | n | **O(n)** | key at last place or absent |
| Space | – | **O(1)** | only the loop variable |

**Derivation (not from GfG):** if the key is equally likely to be at position 1, 2, …, n, the comparisons needed are 1, 2, …, n.
```
Average = (1 + 2 + ... + n) / n = [n(n + 1)/2] / n = (n + 1)/2
```
- Example: n = 9 → average = 10/2 = **5 comparisons**.
- Unsuccessful search always takes **n** comparisons.

### Sentinel linear search (GfG)
- Idea: put the key itself at the **end** of the array (the "sentinel"). Now the loop is sure to stop, so it does **not** need the `i < n` boundary check each time.
- Steps: save the last element → write the key there → loop `while (arr[i] != key) i++` → restore the last element → if `i < n-1` or the saved last element equals the key, it is found, else −1.
- Still **O(n)** time, O(1) space; it only saves one comparison per step (GfG: about N + 2 comparisons in the worst case vs about 2N checks in normal search, counting the bound checks).

### When to use linear search (advantages over binary search)
- Works on **unsorted** data. **No sorting or preprocessing** needed.
- Works on any data type and on **linked lists** (no random access needed).
- Very simple to code and understand.
- Better for **small lists**, or a search done only once.
- Uses **no extra memory** (O(1)), the least memory of the common searches.
- Disadvantage: slow for big data, O(n).

| Advantages (GfG) | Disadvantages (GfG) |
|---|---|
| Simple to understand and code | Inefficient for large data sets |
| Works on unsorted arrays | Slower than binary search on sorted arrays |
| Suitable for linked lists | Must check every element in the worst case |
| No extra space | – |
- **Applications (GfG):** searching unsorted arrays/lists, searching linked lists (no direct indexing), small data sets, teaching.

### Names
Linear search is also called **sequential search**.

### Linear search vs binary search
| Point | Linear search | Binary search |
|---|---|---|
| Data must be sorted? | **No** | **Yes** |
| Method | Check one by one | Halve the range each step |
| Best | O(1) | O(1) |
| Worst | **O(n)** | **O(log n)** |
| Works on linked list? | Yes (natural) | Not efficiently (no random access) |
| n = 1,000,000 worst comparisons | 1,000,000 | about 20 |
| Code | Very simple | A bit tricky (mid, bounds) |

### Hashing: O(1) search
- A **hash table** maps a key to an array index by a **hash function**, so lookup takes **O(1) on average**. This is the answer to "which searching can take O(1) time?" (Hashing).
- Worst case is O(n) when many keys collide. (Hash collisions and their handling are in the data-structure chapter; this line is not from the GfG pages I read.)
- GfG: "Hashing involves mapping data to a specific index in a hash table (an array of items) using a hash function." Example hash function: **`H(x) = x % 10`** maps any number to 0–9.
- GfG: "we can achieve all three operations (search, insert and delete) in **O(1) time on average**."
- **Collision** = two keys get the same index. Handled by **separate chaining** (a linked list at each slot) or **open addressing** (find another empty slot: linear probing, quadratic probing, double hashing).

**Worked example (my own):** table size 10, `H(x) = x % 10`, insert 23, 45, 61, 33.
| Index | 0 | 1 | 2 | 3 | 4 | 5 | … |
|---|---|---|---|---|---|---|---|
| Chaining | – | 61 | – | 23 → 33 | – | 45 | |
- Search 45 → H(45) = 5 → look at slot 5 only → found in **1 step** (O(1)).
- Search 33 → slot 3 → walk the chain 23 → 33 → 2 steps (collision cost).
- If every key fell into the same slot, search would degrade to **O(n)**.

| Search | Data must be sorted? | Time |
|---|---|---|
| Linear | No | O(n) |
| Binary | Yes | O(log n) |
| Hashing | No | O(1) average |

### Second highest element in an array (linear scan idea)
- Keep `max` and `second`. Scan once: if `A[i] > max` then `second = max; max = A[i]`; else if `A[i] > second` and `A[i] != max` then `second = A[i]`. Time O(n). (See "Algorithm Basics" topic for the full answer.)

![Linear search for key 30 in the array 10, 50, 30, 70, 80, 60, 20, 90, 40: the current position is index 1 holding 50, which is not equal to the key, so the search moves on](images/linear-search-gfg.webp)

*The loop above on real data: start at index 0, compare, and on a mismatch simply **move one step right**. Here index 1 holds 50, which is not 30, so `i` becomes 2 — where it will find the key on the next comparison. Everything about linear search follows from this picture: it needs **no sorted order and no random access**, so it works on a **linked list** where binary search cannot; the worst case is **n comparisons (O(n))**, the best case is **1 (O(1))** when the key is first, and the average is about **n/2**. (Diagram: GeeksforGeeks, "Linear Search".)*
Check every item in order. Stop at the first match or at the end.

### Common exam traps & quick MCQ facts
- Linear search = **sequential search**.
- Worst case → **O(n)**; best → **O(1)**; space → **O(1)**.
- Average comparisons (successful) → **(n + 1)/2**; unsuccessful → **n**.
- Linear search needs **no sorted data**; binary search **needs sorted** data.
- Best search for a **linked list** / **unsorted** data → linear search.
- Search in **O(1)** (average) → **hashing**.
- Hashing worst case → **O(n)** (all keys collide).
- Binary search worst → O(log n) — about 20 comparisons for a million items.
- Sentinel search removes the **boundary check**, but is still O(n).
- Linear search is an example of **brute force**, not divide and conquer.

### How to answer the previous questions
- **"Advantages of linear search over binary search"** → works on unsorted data, no sorting needed, works on linked lists, simple, O(1) space, good for small lists.
- **"Linear search is also called"** → **sequential search**.
- **"Worst-case time of linear search"** → **O(n)**.
- **"Which search can take O(1) time?"** → **hashing** (hash table lookup, average case).
- **"Average comparisons in a successful sequential search of length n"** → **(n + 1)/2** (derivation above).
- **"When is linear search used?"** → unsorted / small data, linked lists, one-time search.
- **"Linear Search অ্যালগরিদম কী? best ও worst case"** → definition + 6 steps + pseudocode; best O(1) (first item), worst O(n) (last / absent).
- **"Linear search কী? সুবিধা ও অসুবিধা"** → definition + the advantages/disadvantages table.

*Source (GfG): linear-search (and search summary of what-is-linear-search-useful-for). Hashing O(1) and the average-comparisons value (n+1)/2 are (not from GfG).* Additional GfG pages: https://www.geeksforgeeks.org/dsa/linear-search/ (steps, worked example, advantages/disadvantages, applications), https://www.geeksforgeeks.org/dsa/sentinel-linear-search/, https://www.geeksforgeeks.org/dsa/hashing-data-structure/ (H(x) = x % 10, O(1) average, chaining / open addressing). The (n + 1)/2 derivation, chaining example table and linear vs binary table are (not from GfG).

**Previous MCQ questions:**
- **What are the advantages of Linear Search over Binary Search?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*
- **Linear search is also called _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*
- **What is the worst case time complexity of linear search algorithm?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*
- **Which searching algorithm can take O (1) time to find a data from a list?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **The average number of key comparisons done in a successful sequential search in a list of length n, it is-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*
- **When the linear search used?** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*

**Previous Written questions:**
- **(ক) Linear Search অ্যালগরিদম কী? এই অ্যালগরিদম এর best case এবং wrose case complexity বর্ণনা করুন।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 772 (ET: N/A)]*
- **(ক) Liner search কী? উহার সুবিধা ও অসুবিধা গুলো লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1088-1089 (ET: N/A)]*

## Divide & Conquer (incl. Matrix Multiplication, Strassen) (4, 4)

### Definition
Divide and Conquer (D&C) solves a problem by **dividing** it into smaller **independent** sub-problems, **solving** each (usually by recursion), and **combining** the answers.
- GfG: "a problem-solving technique used to solve problems by dividing the main problem into subproblems, solving them individually and then merging them to find solution to the original problem."
- **Real-life analogy:** a head teacher must check 400 exam scripts. She gives 100 to each of 4 teachers (divide), each teacher checks his pile (conquer), then she adds up the 4 mark sheets (combine).
- **Algorithm paradigm** = a general design method. The main paradigms are **divide and conquer, greedy, dynamic programming, backtracking, branch and bound, brute force**.

### Three steps
1. **Divide:** split the problem into smaller parts (stop at a **base case**).
2. **Conquer:** solve each part. A tiny part is solved directly.
3. **Combine (merge):** join the small answers into the answer of the whole problem.
- Merge sort: divide = split in halves, combine = merge (real work). Quick sort: divide = partition (real work), combine = nothing much.

**Generic pseudocode (not from GfG):**
```
DAC(P)
  if P is small enough            // base case
      return SOLVE_DIRECTLY(P)
  divide P into P1, P2, ..., Pa   // a sub-problems, each of size n/b
  for each Pi : Si = DAC(Pi)      // conquer (recursion)
  return COMBINE(S1, ..., Sa)     // merge the answers
```

### General recurrence
`T(n) = a·T(n/b) + f(n)` where `a` = number of sub-problems, `n/b` = size of each, `f(n)` = cost to divide and combine. (Solved by Master theorem: see the "Master Theorem" topic.)
- Example readings: merge sort a = 2, b = 2, f(n) = n → O(n log n). Binary search a = 1, b = 2, f(n) = 1 → O(log n).

### Classic D&C algorithms
| Algorithm | Recurrence | Time |
|---|---|---|
| **Merge sort** | 2T(n/2) + n | O(n log n) |
| **Quick sort** | T(k) + T(n−k−1) + n | O(n log n) avg, O(n²) worst |
| **Binary search** | T(n/2) + 1 | O(log n) |
| Strassen matrix multiplication | 7T(n/2) + n² | O(n^2.81) |
| Karatsuba (big number multiply) | 3T(n/2) + n | O(n^1.59) |
| Closest pair of points | 2T(n/2) + n | O(n log n) |
| FFT (Cooley-Tukey) | 2T(n/2) + n | O(n log n) |
| Tower of Hanoi (recursion) | 2T(n−1) + 1 | O(2ⁿ) |
| Power function xⁿ (fast exponent) | T(n/2) + 1 | O(log n) |
| Max and min of an array | 2T(n/2) + 2 | O(n), about 3n/2 − 2 comparisons |
- MCQ answers: "Quick sort is an example of" → **Divide and conquer**. "Which sort is divide and conquer?" → Merge sort and Quick sort. "Which of these belongs to the algorithm paradigm?" → Merge sort (D&C paradigm).
- **Not D&C:** bubble, selection, insertion sort (incremental / brute force); heap sort (uses a heap); Dijkstra, Prim (greedy).

### Worked D&C example: power function (not from GfG page text)
`power(x, n)`: if n = 0 return 1; `half = power(x, n/2)`; if n even return half·half else return x·half·half.
- 2¹⁰ → power(2,5) → power(2,2) → power(2,1) → power(2,0) = 1 → 2 → 4 → 32 → 1024. Only **5 calls** instead of 10 multiplications → **O(log n)**.

### Matrix multiplication
**Normal method:** 3 nested loops → `O(n³)`.
```
for i in 0..n-1: for j in 0..n-1: C[i][j]=0; for k in 0..n-1: C[i][j] += A[i][k]*B[k][j]
```
- GfG: `C[i][j] = Σ A[i][k] × B[k][j]` for k = 0..m−1. For an n×m matrix times an m×q matrix: time **O(n·m·q)**, space O(n·q).
- Rule: A (n×m) × B (m×q) is possible only if the **columns of A = rows of B**; the result is **n×q**.

**C code — normal matrix multiplication (written answer "write an algorithm for matrix multiplication"):**
```c
#include <stdio.h>
#define N 2

void multiply(int A[N][N], int B[N][N], int C[N][N]) {
    for (int i = 0; i < N; i++)            /* each row of A      */
        for (int j = 0; j < N; j++) {      /* each column of B   */
            C[i][j] = 0;
            for (int k = 0; k < N; k++)    /* dot product        */
                C[i][j] += A[i][k] * B[k][j];
        }
}

int main(void) {
    int A[N][N] = {{1, 2}, {3, 4}}, B[N][N] = {{5, 6}, {7, 8}}, C[N][N];
    multiply(A, B, C);
    printf("%d %d\n%d %d\n", C[0][0], C[0][1], C[1][0], C[1][1]);
    return 0;   /* prints: 19 22 / 43 50 */
}
```
- Check: C[0][0] = 1·5 + 2·7 = 19; C[0][1] = 1·6 + 2·8 = 22; C[1][0] = 3·5 + 4·7 = 43; C[1][1] = 3·6 + 4·8 = 50.
- Count: n³ multiplications and n³ − n² additions → **O(n³)**.

**D&C method:** split each `n×n` matrix into four `n/2 × n/2` blocks.
```
C11 = A11·B11 + A12·B21      C12 = A11·B12 + A12·B22
C21 = A21·B11 + A22·B21      C22 = A21·B12 + A22·B22
```
- That needs **8** block multiplications: `T(n) = 8T(n/2) + O(n²)` → still **O(n³)**.
- GfG note: the plain D&C version has the **same complexity as the naive method**; it only frames the work as sub-problems.

**Strassen's method** uses only **7** multiplications:
- `P1 = A11(B12−B22)`, `P2 = (A11+A12)B22`, `P3 = (A21+A22)B11`, `P4 = A22(B21−B11)`, `P5 = (A11+A22)(B11+B22)`, `P6 = (A12−A22)(B21+B22)`, `P7 = (A11−A21)(B11+B12)`
- `C11 = P5+P4−P2+P6`, `C12 = P1+P2`, `C21 = P3+P4`, `C22 = P5+P1−P3−P7`
- `T(n) = 7T(n/2) + O(n²)` → **O(n^log₂7) ≈ O(n^2.81)**.
- Good: faster for very large matrices. Bad: big constants, more memory, complex, not good for small matrices. Non-power-of-2 sizes are padded with zeros.
- GfG writes the same 7 products with other names (M1 = (A11+A22)(B11+B22) = our P5, M2 = (A21+A22)B11 = P3, M3 = A11(B12−B22) = P1, M4 = A22(B21−B11) = P4, M5 = (A11+A12)B22 = P2, M6 = (A21−A11)(B11+B12) = −P7, M7 = (A12−A22)(B21+B22) = P6), with C11 = M1+M4−M5+M7, C12 = M3+M5, C21 = M2+M4, C22 = M1−M2+M3+M6. Both sets are correct.

**Strassen numeric check (my working):** A = [[1,2],[3,4]], B = [[5,6],[7,8]] (each block is a 1×1 number).
| Product | Value |
|---|---|
| P1 = 1·(6−8) | −2 |
| P2 = (1+2)·8 | 24 |
| P3 = (3+4)·5 | 35 |
| P4 = 4·(7−5) | 8 |
| P5 = (1+4)·(5+8) | 65 |
| P6 = (2−4)·(7+8) | −30 |
| P7 = (1−3)·(5+6) | −22 |
- C11 = 65 + 8 − 24 − 30 = **19**, C12 = −2 + 24 = **22**, C21 = 35 + 8 = **43**, C22 = 65 − 2 − 35 + 22 = **50** → same as the normal method, with 7 multiplications instead of 8.

| Method | Multiplications per level | Recurrence | Time |
|---|---|---|---|
| Naive loops | – | – | O(n³) |
| Simple D&C | 8 | 8T(n/2) + n² | O(n³) |
| Strassen | **7** | 7T(n/2) + n² | **O(n^2.807)** |
- GfG: "Strassen's Method is often not preferred in practice due to its high constant factors" — the naive method is faster for normal sizes; Strassen also suffers floating-point error build-up and is poor for sparse matrices.

### "Two 16×16 matrices, but the processor supports only 8×8"
1. Split A and B into four 8×8 blocks each (A11, A12, A21, A22 and B11, …).
2. Compute each 8×8 product with the hardware (8 block multiplications, or 7 with Strassen).
3. **Add** the 8×8 results as in the formulas above to build the four 8×8 blocks of C.
4. Place the four blocks together to get the 16×16 result.
- Cost: 8 block products + 4 block additions (normal D&C).

**Algorithm form (not from GfG):**
```
BLOCK-MULTIPLY-16(A, B)            // A, B are 16x16
  split A into A11 A12 A21 A22     // each 8x8: rows/cols 0-7 and 8-15
  split B into B11 B12 B21 B22
  C11 = MUL8(A11,B11) + MUL8(A12,B21)
  C12 = MUL8(A11,B12) + MUL8(A12,B22)
  C21 = MUL8(A21,B11) + MUL8(A22,B21)
  C22 = MUL8(A21,B12) + MUL8(A22,B22)
  return [ C11 C12 ; C21 C22 ]     // join into 16x16
// MUL8 = the processor's 8x8 multiply; '+' = 8x8 matrix addition (64 adds)
```
- With Strassen: 7 calls to MUL8 and 18 block additions/subtractions.

### Advantages and disadvantages
- Good: solves hard problems simply (Tower of Hanoi), gives fast algorithms (merge/quick sort, FFT), **easy to run in parallel**, cache friendly.
- Bad: recursion overhead, extra memory for sub-results, poor when sub-problems **overlap** (use dynamic programming then).
- GfG extra: hard to implement when the way to divide the problem is complex; memory for intermediate results with big data.

### D&C vs DP vs Greedy (short)
| Point | Divide & conquer | Dynamic programming | Greedy |
|---|---|---|---|
| Sub-problems | **Independent** | **Overlapping** (stored) | One choice at a time |
| Direction | Top-down recursion | Bottom-up table or memo | Step by step |
| Examples | Merge sort, quick sort, binary search, Strassen | Fibonacci, 0/1 knapsack, LCS | Prim, Kruskal, Dijkstra |
- GfG: "Use Divide and Conquer for independent subproblems. When subproblems overlap, employ Dynamic Programming instead."

### One problem that D&C solves (for "describe one problem")
Sorting `[38, 27, 43, 10]` with merge sort: divide into `[38,27]` and `[43,10]`, sort each, merge into `[10,27,38,43]`.
- Another good one: **binary search** for 23 in `[2, 5, 8, 12, 16, 23, 38]` → mid 12 → right half → mid 23 → found in 2 steps.

![Divide and conquer illustrated by merge sort on 70, 30, 50, 10: the Divide phase halves the array down to single elements and the Conquer and Merge phase builds the sorted array 10, 30, 50, 70 back up](images/merge-sort-gfg.webp)

*Divide and conquer in its three labelled phases, shown through merge sort. **Divide:** split the problem of size n into sub-problems of size n/2. **Conquer:** solve each one recursively until the pieces are trivial (a single element). **Combine:** merge the answers back into the answer for the whole. Every divide-and-conquer algorithm fits the recurrence **T(n) = a·T(n/b) + f(n)** — here a = 2, b = 2 and f(n) = n for the merging, which the Master Theorem solves as **O(n log n)**. The crucial difference from dynamic programming: here the **sub-problems do not overlap**, so there is nothing to cache. The same shape gives binary search (a = 1), quick sort, Strassen's matrix multiplication (**7 multiplications instead of 8, O(n^2.81)**) and Karatsuba. (Diagram: GeeksforGeeks, "Divide and Conquer".)*
Split, solve the pieces, then combine.

### Common exam traps & quick MCQ facts
- Quick sort, merge sort, binary search → **divide and conquer**.
- D&C three steps → **divide, conquer, combine**.
- D&C recurrence form → **T(n) = aT(n/b) + f(n)**.
- Sub-problems in D&C are **independent**; overlapping → DP.
- Strassen → **7** multiplications, **O(n^2.81)** (log₂7 ≈ 2.807); normal → 8, O(n³).
- Naive matrix multiply of n×m by m×q → **O(n·m·q)**.
- Karatsuba → 3 multiplications, **O(n^1.585)**.
- Binary search recurrence T(n) = T(n/2) + 1 → O(log n).
- Bubble/insertion/selection sort are **not** D&C.
- Strassen needs **square, power-of-2** size (pad with zeros otherwise).
- D&C is naturally **parallel** (sub-problems on different processors).

### How to answer the previous questions
- **"Which sorting algorithm is divide and conquer?" / "Which short uses D&C?"** → **merge sort** (and quick sort).
- **"Which belongs to the algorithm paradigm?"** → merge sort (D&C); paradigms = D&C, greedy, DP, backtracking.
- **"Quick sort is an example of"** → **divide and conquer**.
- **"D&C method is used in"** → merge sort, quick sort, binary search, Strassen, FFT, closest pair.
- **"Two 16×16 matrices, processor only 8×8 — write the algorithm"** → BLOCK-MULTIPLY-16 above (4 blocks each, 8 MUL8 + 4 additions, or 7 with Strassen).
- **"D&C technique কী? একটি সমস্যা বর্ণনা"** → definition + 3 steps + merge sort (or binary search) example.
- **"Write an algorithm for matrix multiplication"** → triple-loop pseudocode / C code + O(n³); mention Strassen O(n^2.81) for extra marks.

*Source (GfG): introduction-to-divide-and-conquer-algorithm, strassens-matrix-multiplication-algorithm-implementation — https://www.geeksforgeeks.org/dsa/introduction-to-divide-and-conquer-algorithm/. The 16×16 → 8×8 walk-through is (not from GfG).* Additional GfG page: https://www.geeksforgeeks.org/dsa/strassens-matrix-multiplication/ (naive O(n·m·q), M1–M7 form, padding, practical drawbacks). The generic pseudocode, power-function trace, C matrix code, numeric Strassen check, BLOCK-MULTIPLY-16 pseudocode and max-min/Karatsuba facts are (not from GfG).

**Previous MCQ questions:**
- **Which of the following sorting algorithms is a divide and conquer algorithm?** *[NPCBL Executive Trainee (Software) 2023 compact it 41 (ET: N/A)]*
- **Which of the following belongs to the algorithm paradigm?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*
- **Quick sort algorithm is an example of –** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*
- **Divide and Conquer method is used in-** *[DESCO Assistant Engineer (CSE) 2016 compact it 256 (ET: N/A)]*

**Previous Written questions:**
- **Which short uses divide and conquer technique?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **You have given two 16 \times 16 metrics but your processor support 8 \times 8 matrices how can you multiply write algorithm?** *[BGDCL Assistant Manager (CSE) 15.03.2024 compact it 378 (ET: BUET)]*
- **(খ) Divide and Conquer technique কী? একটি সমস্যা বর্ণনা করুন যা Divide and Conquer Technique এ সমাধান করা যায়।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1089 (ET: N/A)]*
- **Write an algorithm for matrix multiplication.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1151 (ET: KUET)]*

## Minimum Spanning Tree (Kruskal & Prim) (1, 6)

### What is an MST?
A **spanning tree** of a connected, weighted, **undirected** graph connects **all V vertices** with **V−1 edges and no cycle**. The **minimum spanning tree (MST)** is the spanning tree with the **smallest total weight**. Both Kruskal and Prim are **greedy** algorithms. They do not work as-is on directed graphs.
- A graph with all distinct weights has a **unique** MST. With equal weights there can be many MSTs (K₄ with equal weights can have up to 16).
- GfG: "A minimum spanning tree (MST) or minimum weight spanning tree for a weighted, connected, and undirected graph is a spanning tree (no cycles and connects all vertices) that has minimum weight."
- **Real-life analogy:** a power company must connect 6 villages with cable. Any cable plan that reaches every village with no loop is a spanning tree. The **cheapest** such plan is the MST.

### Key properties (exam facts)
| Property | Meaning |
|---|---|
| Edges in a spanning tree | Exactly **V − 1** |
| Cycle | None (adding any extra edge makes exactly one cycle) |
| Number of spanning trees of Kₙ | **nⁿ⁻²** (Cayley) — K₄ → **16** (not from GfG) |
| Unique MST | Guaranteed when all edge weights are **distinct** |
| Cut property | The lightest edge crossing any cut is in some MST (GfG, Prim page) |
| Cycle property | The heaviest edge on any cycle is not in the MST (if unique) (not from GfG) |
| Disconnected graph | No spanning tree; Kruskal gives a **minimum spanning forest** |

**Why "maximum MSTs of complete graph with 4 nodes" = 16:** if all 6 edges of K₄ have the **same weight**, every spanning tree has the same total weight, so every one of the 4⁴⁻² = **16** spanning trees is an MST.

### Kruskal's algorithm (edge based)
1. **Sort all edges** by weight (smallest first).
2. Take the next smallest edge. If it **does not form a cycle** with the edges already chosen, **add** it. Otherwise skip it.
3. Stop when **V−1 edges** are chosen.
- Cycle check uses **Disjoint Set (Union-Find)**: an edge is added only if its two ends are in **different sets**; then union the sets.
- **Time O(E log E)** (= O(E log V)), space O(E + V). Good for **sparse** graphs.
- **Worked example (GfG):** edges (0,1)=10, (1,3)=15, (2,3)=4, (2,0)=6, (0,3)=5.
  - Sorted: (2,3)=4, (0,3)=5, (2,0)=6, (0,1)=10, (1,3)=15.
  - Take (2,3)=4 ✓. Take (0,3)=5 ✓. Take (2,0)=6 ✗ (2,3,0 already connected → cycle). Take (0,1)=10 ✓. Now 3 edges = V−1 → stop.
  - **MST cost = 4 + 5 + 10 = 19.**
- **Exam recipe** when a graph is drawn: (1) list all edges with weights, (2) sort them, (3) pick edges, writing "cycle → reject" where needed, (4) add weights, (5) check you have V−1 edges.
- GfG time breakdown: sorting O(E log E) + find/union for each edge O(E log V) → **O(E log E)**; since E ≤ V², log E ≤ 2 log V, so O(E log E) = O(E log V).

**Bigger worked example (6 vertices, my own graph):**
Vertices A, B, C, D, E, F. Edges (weight): A-B 4, A-C 4, B-C 2, C-D 3, C-E 2, C-F 4, D-F 3, E-F 3.
```
    A
   / \
  4   4
 /     \
B---2---C
      / | \
     3  2  4
    /   |   \
   D    E    F
   D-F = 3,  E-F = 3   (edges along the bottom)
```
| Step | Edge (sorted) | Weight | Sets before | Action |
|---|---|---|---|---|
| 1 | B-C | 2 | all separate | **take** |
| 2 | C-E | 2 | {B,C} | **take** |
| 3 | C-D | 3 | {B,C,E} | **take** |
| 4 | D-F | 3 | {B,C,D,E} | **take** |
| 5 | E-F | 3 | E and F both in {B,C,D,E,F} | **reject (cycle)** |
| 6 | A-B | 4 | A alone | **take** → 5 edges = V − 1, stop |
- **MST = {B-C, C-E, C-D, D-F, A-B}, cost = 2 + 2 + 3 + 3 + 4 = 14.**

**Kruskal in C (union-find, based on GfG's DSU idea):**
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct { int u, v, w; } Edge;
int parent[100], rnk[100];

int find(int x) {                         /* with path compression */
    if (parent[x] != x) parent[x] = find(parent[x]);
    return parent[x];
}
void unite(int a, int b) {                /* union by rank */
    a = find(a); b = find(b);
    if (rnk[a] < rnk[b]) { int t = a; a = b; b = t; }
    parent[b] = a;
    if (rnk[a] == rnk[b]) rnk[a]++;
}
int cmp(const void *x, const void *y) { return ((Edge*)x)->w - ((Edge*)y)->w; }

int kruskal(Edge e[], int V, int E) {
    qsort(e, E, sizeof(Edge), cmp);        /* 1. sort edges        */
    for (int i = 0; i < V; i++) { parent[i] = i; rnk[i] = 0; }
    int cost = 0, taken = 0;
    for (int i = 0; i < E && taken < V - 1; i++)
        if (find(e[i].u) != find(e[i].v)) {/* 2. no cycle?          */
            unite(e[i].u, e[i].v);
            cost += e[i].w; taken++;
        }
    return cost;                           /* 3. V-1 edges chosen   */
}

int main(void) {
    Edge e[] = {{0,1,10},{1,3,15},{2,3,4},{2,0,6},{0,3,5}};
    printf("%d\n", kruskal(e, 4, 5));      /* 19 (GfG example) */
    return 0;
}
```

### Prim's algorithm (vertex based)
1. Start from **any vertex**. Keep a set of vertices already in the tree.
2. Repeatedly choose the **cheapest edge that joins a vertex in the tree to a vertex outside**. Add that vertex.
3. Stop when all vertices are in the tree.
- Uses `key[]` values and an `mstSet`. Based on the **cut property** (the lightest edge crossing any cut is in some MST).
- Time: **O(V²)** with an adjacency matrix. **O((E+V) log V)** with a min-heap and adjacency list. Good for **dense** graphs.
- Bad: heap needs extra memory; the start vertex can change which (equal-cost) tree you get.

**GfG key-array method:**
1. `key[start] = 0`, every other `key = ∞`; `mstSet` empty; `parent[start] = −1`.
2. Pick the vertex u **not in mstSet** with the **smallest key**; add it to mstSet.
3. For every neighbour v of u not in mstSet: if `w(u,v) < key[v]` then `key[v] = w(u,v)`, `parent[v] = u`.
4. Repeat until all V vertices are in mstSet. The MST edges are (parent[v], v).
- GfG sample output for its 5-vertex graph: edges 0-1 (2), 1-2 (3), 0-3 (6), 1-4 (5) → total 16.

**Prim on the same 6-vertex graph, start at A (my working):**
| Step | Tree so far | Cheapest edge leaving the tree | Add |
|---|---|---|---|
| 1 | {A} | A-B 4 (tie with A-C 4) | B |
| 2 | {A, B} | B-C 2 | C |
| 3 | {A, B, C} | C-E 2 | E |
| 4 | {A, B, C, E} | C-D 3 (tie with E-F 3) | D |
| 5 | {A, B, C, D, E} | D-F 3 (tie with E-F 3) | F |
- Cost = 4 + 2 + 2 + 3 + 3 = **14** — same total as Kruskal (the edge set may differ only among ties).

### Prim vs Kruskal
| Point | Prim | Kruskal |
|---|---|---|
| Grows | One tree from a start vertex | A forest of trees that merge |
| Picks | Cheapest edge leaving the tree | Cheapest edge overall (no cycle) |
| Needs | Priority queue | Sorting + Union-Find |
| Best for | Dense graphs | Sparse graphs |
| Time | O(E log V) | O(E log E) |
| Works on disconnected graph? | Needs a start; covers one component | Gives a spanning forest |
| Partial result is always | A connected tree | Possibly a forest (several pieces) |

### MST vs shortest path tree (common confusion)
| Point | MST (Prim/Kruskal) | Shortest path tree (Dijkstra) |
|---|---|---|
| Minimises | **Total** weight of all chosen edges | Distance **from one source** to each vertex |
| Source vertex matters? | No (same total) | Yes |
| Graph | Undirected | Directed or undirected |

### Uses
Network design (cables, roads, pipelines, power lines), clustering, approximation for TSP.

![The input graph for Kruskal's algorithm: nine vertices numbered 0 to 8 joined by weighted edges such as 4, 8, 11, 7, 1, 2, 6, 14, 9 and 10](images/kruskal-gfg.webp)

![The same graph after Kruskal's algorithm: the chosen minimum spanning tree edges are highlighted, edge 1-2 of weight 8 is discarded because it would form a cycle, and edge 3-4 of weight 9 is included](images/kruskal-mst-gfg.webp)

*Kruskal on a real graph. Start from the input (first picture), **sort every edge by weight** and keep taking the cheapest one that does **not create a cycle** — the second picture shows exactly that decision: edge 1-2 (weight 8) is **discarded because it would close a cycle**, while edge 3-4 (weight 9) is safe and goes in. Cycle checking is done with a **Disjoint Set (Union-Find)**, which is why Kruskal costs **O(E log E)** — the sort dominates. Stop when the tree has **V-1 edges**. Compare with **Prim**, which instead grows **one connected tree** from a starting vertex, always adding the cheapest edge leaving it — better on **dense** graphs (**O(E log V)** with a heap), while Kruskal suits **sparse** ones. Both always produce the same total weight. (Diagrams: GeeksforGeeks, "Kruskal's Minimum Spanning Tree Algorithm".)*
Kruskal keeps adding the cheapest safe edge until the tree has V−1 edges.

### Common exam traps & quick MCQ facts
- MST edges = **V − 1**; total weight is minimum; **no cycle**.
- Kruskal and Prim are **greedy** (not DP, not D&C).
- Kruskal → sort edges + **union-find**; **O(E log E)**; best for **sparse** graphs.
- Prim → key array / **min-heap**; **O(V²)** matrix, **O(E log V)** heap; best for **dense** graphs.
- Max number of MSTs of K₄ (equal weights) → **16** (nⁿ⁻²).
- All weights distinct → MST is **unique**.
- MST is for **undirected** graphs (directed version = arborescence, other algorithm).
- MST ≠ shortest-path tree.
- Kruskal rejects an edge when both ends have the **same find() root** (cycle).
- Negative edge weights are fine for MST (unlike Dijkstra) (not from GfG).

### How to answer the previous questions
- **"Complete undirected graph with 4 nodes — max number of MSTs?"** → 4⁴⁻² = **16** (when all weights are equal).
- **"Apply Kruskal on the graph; find MST cost" (BPSC, DESCO, RAKUB, Sonali, BAUST)** → follow the 5-step recipe; draw the sorted-edge table with take/reject columns (as in the 6-vertex example), list chosen edges, add the weights, check V − 1 edges, then redraw the tree.
- **"Find the MST" (method not named)** → Kruskal table (easiest to show); optionally confirm with Prim (same cost).

*Source (GfG): kruskals-minimum-spanning-tree-algorithm-greedy-algo-2, prims-minimum-spanning-tree-mst-greedy-algo-5, difference-between-prims-and-kruskals-algorithm-for-mst (search summary) — https://www.geeksforgeeks.org/dsa/kruskals-minimum-spanning-tree-algorithm-greedy-algo-2/. The exam recipe and "up to 16 MSTs" note are (not from GfG).* Additional GfG page: https://www.geeksforgeeks.org/dsa/prims-minimum-spanning-tree-mst-greedy-algo-5/ (key/mstSet steps, cut property, sample output, complexities, pros/cons). The 6-vertex graph, both trace tables, the C Kruskal code layout, cycle property, MST vs SPT table and negative-weight note are (not from GfG).

**Previous MCQ questions:**
- **Suppose you have a complete undirected graph with 4 nodes. What is the maximum number of Minimum Spanning Tree (MST) you can form?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*

**Previous Written questions:**
- **(a) Apply the Kruskal's algorithm for the following graph to find out the cost of the minimum spanning Tree (MST).** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1356 (ET: N/A)]*
- **Find the minimum spanning tree:** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 700 (ET: BUET)]*
- **Find the Minimum Spanning Tree of the following graph using Kruskal's algorithm.** *[RAKUB Programmer (PO) 12.10.2021 compact it 847-849 (ET: N/A)]*
- **Find out minimum spanning tree from a given graph using krushkal algorithm.** *[Sonali Bank Ltd. Officer IT 2021 compact it 908 (ET: N/A)]*
- **Consider the following graph: Now find the minimum spanning tree using Kruskal's algorithm.** *[BAUST Assistant Programmer 2021 compact it 920 (ET: N/A)]*
- **(a) Apply the Krushkal's algorithm for the following graph to find out the cost of the Minimum Spanning Tree (MST).** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 67]]*

## Algorithm Definition & Basics (5, 1)

### What is an algorithm?
An **algorithm** is a **finite, step-by-step set of well-defined instructions** to solve a problem or do a computation. The MCQ "the step-by-step instructions that solve a problem are called?" → **Algorithm**. Also the "sequence of steps which a computer follows" is a **program/algorithm** (the answer is algorithm).
- GfG: "Algorithm is a set of finite, well-defined steps or instructions designed to solve a problem or perform a computation."
- **Real-life analogy:** a cooking **recipe**. Ingredients = input, the numbered steps = the algorithm, the cooked dish = output. If a step says "add some salt", it is not definite; "add 1 teaspoon of salt" is.
- The word comes from the Persian mathematician **al-Khwarizmi** (9th century) (not from GfG).

### Properties (characteristics)
- **Input:** zero or more inputs. **Output:** at least one output.
- **Definiteness:** each step is clear and unambiguous.
- **Finiteness:** it stops after a finite number of steps.
- **Effectiveness:** each step is simple enough to be carried out.
(These five properties are the standard textbook list; the GfG page gives only "finite, well-defined steps" — (not from GfG).)
- GfG adds: a **systematic** method and **repeatable** across similar problems.
- A procedure that may run forever (for example an operating system loop) is a **program**, but not strictly an algorithm, because it breaks finiteness (not from GfG).

### Algorithm vs program vs pseudocode vs flowchart (not from GfG)
| Point | Algorithm | Program | Pseudocode | Flowchart |
|---|---|---|---|---|
| What | Logical steps to solve a problem | Algorithm written in a real programming language | Algorithm in English-like code | Algorithm as a picture |
| Language | Any (English, maths) | C, Java, Python … | No fixed syntax | Standard symbols |
| Runs on a computer? | No | **Yes** (after compile/interpret) | No | No |
| Must be finite? | Yes | Not always | Yes | Yes |
| Written at | Design time | Implementation time | Design time | Design time |

### Why algorithms matter
Solve complex problems efficiently, make work faster and dependable, let computers do repeated tasks, and can be reused.
- GfG uses: database indexing and searching, network routing, AI optimisation, data processing.
- GfG advantages: efficiency, consistency/predictability, reusability, easier maintenance.

### How to write an algorithm — steps (not from GfG)
1. Understand the problem: what are the **inputs** and the expected **output**?
2. Think of a method (brute force first, then a better paradigm).
3. Write the steps in order (numbered English or pseudocode).
4. Check each property: finite? definite? correct for edge cases (empty list, one element, duplicates)?
5. Analyse time and space.

**Small example — largest of three numbers:**
```
Step 1: Start
Step 2: Read a, b, c
Step 3: If a >= b and a >= c, then max = a
Step 4: Else if b >= c, then max = b
Step 5: Else max = c
Step 6: Print max
Step 7: Stop
```

### Two main measures of efficiency
**Time complexity** and **Space complexity** (MCQ answer).
- **A priori analysis** = analysis before running (count steps, Big-O); **a posteriori** = measure after running on a real machine (actual time/memory) (not from GfG).
- Cases: **best, average, worst**; worst case is reported most often.

### Kinds (classification by problem)
Searching, sorting, recursive, string, divide and conquer, greedy, dynamic programming, backtracking, graph, tree, mathematical, bit manipulation.
- These are the **12 types listed by GfG** (search = find an item; sort = put in order; recursive = function calls itself; bit manipulation = work on single bits).

### Design paradigms (by method)
| Paradigm | Idea | Examples |
|---|---|---|
| **Brute force** | Try everything | Linear search, TSP by checking all tours |
| **Greedy** | Best local choice each step | Kruskal, Prim, Huffman, Dijkstra, activity selection |
| **Divide & conquer** | Split → solve → combine | Merge/quick sort, binary search |
| **Dynamic programming** | Store answers of overlapping sub-problems | Fibonacci, LCS, 0/1 knapsack, Floyd-Warshall |
| **Backtracking** | Build step by step, undo on dead end | N-Queens, Sudoku |
| **Branch and bound** | State-space tree with bounds and pruning | 0/1 knapsack, TSP |
| Randomised | Uses random choices | Randomised quick sort |
- **Travelling Salesperson Problem (TSP)** is a classic **NP-hard** problem (MCQ answer NP-Hard). It can be attacked by dynamic programming, branch and bound, or greedy approximation.
- **Algorithms that need recursion:** D&C and backtracking are naturally recursive (an explicit stack can replace recursion, but the recursive structure remains).

### Recursion basics (GfG)
- **Recursion** = a function calls itself **directly** (f calls f) or **indirectly** (f calls g, g calls f).
- **Base case** = the simplest case whose answer is known; it **stops** the recursion. **Recursive case** = the problem written in terms of a smaller input.
- Each call gets its own copy of local variables on the **call stack** (LIFO). Missing base case → **stack overflow**.
- Example: `fact(n) = 1 if n == 0, else n * fact(n-1)`. fact(4) → 4·fact(3) → 4·3·fact(2) → … → 24.
- GfG: "**every recursive program can be written iteratively and vice versa** is also true."
- So for the MCQ **"Which algorithm can NOT be designed without recursion?"** (options like Tower of Hanoi / Fibonacci / tree traversal / none) → the correct answer is **"None of these"**: any recursive algorithm can be rewritten with loops + an explicit stack. Recursion only makes Tower of Hanoi, tree traversals and DFS **easier** to write.

| Point | Recursion | Iteration |
|---|---|---|
| Stops by | Base case | Loop condition false |
| Memory | Extra stack frame per call (more space) | Usually O(1) extra |
| Speed | Slower (call overhead) | Faster |
| Code | Short, clean for trees / Hanoi | Can be longer |
| Error risk | Stack overflow | Infinite loop |

### Example: second highest element of an n-element array (single pass)
```
SecondHighest(A, n)
  max = -infinity; second = -infinity
  for i = 0 to n-1
    if A[i] > max         : second = max; max = A[i]
    else if A[i] > second and A[i] != max : second = A[i]
  return second
```
- One scan → time **O(n)**, space **O(1)**. (Sorting first would cost O(n log n).)
- Example `[12, 35, 1, 10, 34, 1]`: max=35, second=34.

**Trace of `[12, 35, 1, 10, 34, 1]` (my working):**
| i | A[i] | Rule used | max | second |
|---|---|---|---|---|
| start | – | – | −∞ | −∞ |
| 0 | 12 | 12 > max | 12 | −∞ |
| 1 | 35 | 35 > max | 35 | 12 |
| 2 | 1 | neither | 35 | 12 |
| 3 | 10 | neither | 35 | 12 |
| 4 | 34 | 34 > second | 35 | **34** |
| 5 | 1 | neither | 35 | 34 |
- If all elements are equal, `second` stays −∞ → print "no second highest".

**C code:**
```c
#include <stdio.h>
#include <limits.h>

int secondHighest(int a[], int n) {
    int max = INT_MIN, second = INT_MIN;
    for (int i = 0; i < n; i++) {
        if (a[i] > max) { second = max; max = a[i]; }        /* new maximum   */
        else if (a[i] > second && a[i] != max) second = a[i];/* new runner-up */
    }
    return second;                 /* INT_MIN means "does not exist" */
}

int main(void) {
    int a[] = {12, 35, 1, 10, 34, 1};
    printf("%d\n", secondHighest(a, 6));   /* 34 */
    return 0;
}
```

### Pseudocode vs flowchart
There is no fixed standard for writing algorithms. You may use plain English, **pseudocode** or a **flowchart**. Flowchart symbols: oval (start/end), rectangle (process), parallelogram (input/output), diamond (decision), arrows (flow).

![A flow diagram: an Input box feeds an Algorithm diamond described as a set of rules to obtain the expected output from the given input, which feeds an Output box](images/what-is-algorithm-gfg.webp)

*The definition in one line: an algorithm is a **finite, ordered set of rules that turns an input into the expected output**. Every exam definition of the word is just this picture spelled out — it must take **zero or more inputs**, produce **at least one output**, and each step must be **definite** (unambiguous), **effective** (actually doable) and **finite** (it must stop). A procedure that never terminates is **not** an algorithm. How good it is, is measured on two axes only: **time complexity** and **space complexity**. (Diagram: GeeksforGeeks, "Introduction to Algorithms".)*
An algorithm turns an input into an output using clear, finite steps. It is judged by time and space.

### Common exam traps & quick MCQ facts
- Step-by-step instructions that solve a problem → **algorithm**.
- Sequence of steps a computer follows → **algorithm** (a program is its coded form).
- Five properties → **input, output, definiteness, finiteness, effectiveness**.
- Output: **at least one**; input: **zero or more**.
- Efficiency measures → **time complexity and space complexity**.
- Algorithm that can't be designed without recursion → **none** (every recursion can become iteration).
- Pictorial form of an algorithm → **flowchart**; diamond = **decision**; parallelogram = **input/output**.
- TSP → **NP-hard**.
- Missing base case → **infinite recursion / stack overflow**.
- Second largest in one pass → **O(n)**; by sorting → O(n log n).

### How to answer the previous questions
- **"Which algorithm can not be designed without recursion?"** → **none of these** — any recursive algorithm (Tower of Hanoi, tree traversal, DFS) can be written iteratively with a stack (GfG: recursion and iteration are interchangeable).
- **"The step-by-step instructions that solve a problem are called"** (all 3 variants) → **algorithm**.
- **"Sequence of steps which a computer follows"** → **algorithm** (if "program" is the only matching option, choose program).
- **"What is algorithm? Algorithm for the second highest element"** → definition + 5 properties + the single-pass pseudocode (or C code) + trace table + O(n) time, O(1) space.

*Source (GfG): introduction-to-algorithms (what-is-an-algorithm), algorithms-design-techniques (search summary) — https://www.geeksforgeeks.org/dsa/introduction-to-algorithms/. The five properties, the design-paradigm table details, the second-highest algorithm and flowchart symbols are (not from GfG).* Additional GfG page: https://www.geeksforgeeks.org/dsa/introduction-to-recursion-2/ (base case, call stack, direct/indirect recursion, "every recursive program can be written iteratively", pros/cons). The algorithm-vs-program table, a priori/a posteriori, al-Khwarizmi, largest-of-three example, trace table and C code are (not from GfG).

**Previous MCQ questions:**
- **Which of the following algorithms can not be designed without recursion?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*
- **The step-by-step instruction that solve a problem is called:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*
- **The step by step instruction that solved a problem are called ________.** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*
- **The step by step instructions that solve a problem are called?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*
- **What is the name given to the sequence of steps which a computer follows?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*

**Previous Written questions:**
- **What is algorithm? Write down the algorithm to find out the second highest element in an n-element array.** *[ICT Ministry Assistant Programmer 2017 compact it 1236 (ET: N/A)]*

## Heap Sort & Binary Heap (0, 5)

### What is a binary heap? (simple first)
- Think of a **company hierarchy** where every boss earns more than the people directly under them. The top boss (root) earns the most. That is a **max heap**.
- GfG: a binary heap is "a special type of **complete binary tree**, meaning all levels are filled except possibly the last, which is filled from left to right".
- Two rules make a heap:
  1. **Shape rule:** complete binary tree (no gaps, last level filled left to right).
  2. **Order (heap) rule:** **Max heap:** parent ≥ children, root is the **largest**. **Min heap:** parent ≤ children, root is the **smallest**.
- There is **no rule between left and right child** (unlike a BST). So a heap is only "partially ordered".
- Because the tree is complete, it is stored in a plain **array** in level order — no pointers needed.

### Array representation (formulas)
GfG: root is at `arr[0]`.

| Relationship | 0-based index (GfG) | 1-based index (textbook, not from GfG) |
|---|---|---|
| Parent of `i` | `(i − 1) / 2` | `i / 2` |
| Left child of `i` | `2i + 1` | `2i` |
| Right child of `i` | `2i + 2` | `2i + 1` |
| Last non-leaf node | `n/2 − 1` | `n/2` |
| Leaves | `n/2` … `n − 1` | `n/2 + 1` … `n` |

- Height of a heap with n nodes = **⌊log₂ n⌋** (not from GfG). This is why insert and delete are O(log n).
- Example: array `[70, 60, 55, 55, 30, 44, 50, 22]` (0-based). Index 1 (60) has children at 3 and 4 → 55 and 30. Parent of index 6 (50) is (6−1)/2 = 2 → 55.

```
              70            level 0  (index 0)
           /      \
         60        55       level 1  (index 1, 2)
        /  \      /  \
      55    30  44    50    level 2  (index 3..6)
     /
   22                       level 3  (index 7)
```

### Heap operations
| Operation | Steps | Time |
|---|---|---|
| **Get min / max** (peek) | Read `arr[0]` | **O(1)** |
| **Insert** | Add at the end, then **bubble up** (swap with parent while it breaks the rule) | O(log n) |
| **Extract min/max** | Remove root, put the last item at the root, **heapify down** | O(log n) |
| Decrease key | Change value, bubble up | O(log n) |
| Delete key | Decrease to −∞, extract | O(log n) |
| **Build heap** from array | Heapify from index `n/2 − 1` down to 0 | **O(n)** |
| Search any value | Scan the array (no order to use) | O(n) (not from GfG) |
- **Heapify (sift down):** compare a node with its two children; if a child is bigger (max heap), swap with the **bigger** child and continue down from there. Stop when the node is bigger than both children or it is a leaf.
- Uses (GfG): heap sort, **priority queue**, Dijkstra, Prim, k-th largest element, sorting a nearly sorted array, merging k sorted arrays. Huffman coding also uses a min heap.

### Why is build heap O(n) and not O(n log n)? (GfG proof)
- Simple view: n/2 heapify calls × O(log n) each = O(n log n). This bound is **correct but not tight**.
- Heapify cost depends on the **height of the node**, not of the whole tree. Most nodes are near the bottom with small height.
- A heap of size n has at most **⌈n / 2^(h+1)⌉ nodes of height h**.
- T(n) = Σ (h = 0 to log n) ⌈n/2^(h+1)⌉ · O(h) = O(n · Σ h/2^h) = O(n · 2) = **O(n)** (using Σ h·x^h = x/(1−x)² with x = 1/2).

### Heap sort — how it works
GfG: heap sort is a comparison-based sort built on the binary heap; it is an **optimized selection sort** — instead of scanning O(n) to find the max, the heap gives it in O(log n).
1. **Build a max heap** from the array.
2. Swap the root (largest) with the last item. Reduce the heap size by 1. The largest is now in its final place.
3. **Heapify** the root down.
4. Repeat until size is 1.
- Time **O(n log n)** in best, average and worst case. Space O(1) (iterative heapify); O(log n) for the recursive heapify stack (GfG). **In-place, not stable.** About **2–3× slower than good quick sort** in practice, poor cache use.

### Worked example 1: heap sort `[4, 10, 3, 5, 1]` (my trace)
**Build max heap** (n = 5, start at index n/2 − 1 = 1):
- i = 1 (10): children 5, 1 → already fine.
- i = 0 (4): children 10, 3 → swap with 10 → `[10, 4, 3, 5, 1]`; 4 now at index 1, children 5, 1 → swap with 5 → `[10, 5, 3, 4, 1]`.

**Sort phase:**
| Pass | Swap root with last of heap | After heapify | Sorted part |
|---|---|---|---|
| 1 | `[1, 5, 3, 4, 10]` | `[5, 4, 3, 1, 10]` | 10 |
| 2 | `[1, 4, 3, 5, 10]` | `[4, 1, 3, 5, 10]` | 5, 10 |
| 3 | `[3, 1, 4, 5, 10]` | `[3, 1, 4, 5, 10]` | 4, 5, 10 |
| 4 | `[1, 3, 4, 5, 10]` | – | all sorted |
- Final: **1 3 4 5 10**. (GfG sample: `[9, 4, 3, 8, 10, 2, 5]` → `2 3 4 5 8 9 10`.)

### Worked example 2: build a max heap from `44, 30, 50, 22, 60, 55, 70, 55`
**Method A — bottom-up heapify (O(n)).** Array index 0..7. Start heapify at index `n/2−1 = 3`.
- Index 3 (22): child 55 (index 7) bigger → swap → `44, 30, 50, 55, 60, 55, 70, 22`
- Index 2 (50): children 55, 70 → swap with 70 → `44, 30, 70, 55, 60, 55, 50, 22`
- Index 1 (30): children 55, 60 → swap with 60 → `44, 60, 70, 55, 30, 55, 50, 22`
- Index 0 (44): children 60, 70 → swap with 70 → `70, 60, 44, 55, 30, 55, 50, 22`; then 44 (index 2) vs children 55, 50 → swap with 55 → `70, 60, 55, 55, 30, 44, 50, 22`
- **Max heap:** `[70, 60, 55, 55, 30, 44, 50, 22]`.

**Method B — insert one by one (bubble up), O(n log n)** (my trace):
| Insert | Bubble-up swaps | Array after |
|---|---|---|
| 44 | – | 44 |
| 30 | – | 44, 30 |
| 50 | 50↔44 | 50, 30, 44 |
| 22 | – | 50, 30, 44, 22 |
| 60 | 60↔30, 60↔50 | 60, 50, 44, 22, 30 |
| 55 | 55↔44 | 60, 50, 55, 22, 30, 44 |
| 70 | 70↔55, 70↔60 | 70, 50, 60, 22, 30, 44, 55 |
| 55 | 55↔22, 55↔50 | 70, 55, 60, 50, 30, 44, 55, 22 |
- Both answers are **valid max heaps**; they differ because the methods differ. In the exam, say which method you used and show each swap.

### Worked example 3: build a min heap from `12, 29, 33, 56, 66, 99, 100, 344`
The numbers are already in **increasing order**, and a sorted array is a valid min heap (each parent is smaller than its children). Tree: 12 → (29, 33); 29 → (56, 66); 33 → (99, 100); 56 → (344). **No swaps** are needed when inserting them in this order.
```
               12
            /      \
          29        33
         /  \      /  \
       56    66  99    100
      /
    344
```
- Check: every parent ≤ its children (12 ≤ 29, 33; 29 ≤ 56, 66; 33 ≤ 99, 100; 56 ≤ 344). Root = minimum = 12.

### Insert into a max heap (procedure to estimate cost)
1. Put the new item at the next free leaf (end of the array), O(1).
2. Compare with its parent. If bigger, swap. Repeat upward.
3. It moves at most the **height of the tree = ⌊log₂ n⌋** levels → **O(log n)** comparisons and swaps. Best case O(1) (new item is smaller than its parent).
- Example: insert 65 into `[70, 60, 55, 55, 30, 44, 50, 22]` → placed at index 8 (parent index 3 = 55) → swap → parent index 1 = 60 → swap → parent index 0 = 70 → stop. Result `[70, 65, 55, 60, 30, 44, 50, 22, 55]`, 2 swaps, 3 comparisons.

```
MaxHeapInsert(A, n, key)
  n = n + 1
  i = n - 1
  A[i] = key
  while i > 0 and A[(i-1)/2] < A[i]
      swap A[i], A[(i-1)/2]
      i = (i-1)/2
```

### Code (C, adapted from the GfG Python version)
```c
#include <stdio.h>

void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }

void heapify(int arr[], int n, int i) {
    int largest = i;            /* assume the parent is largest   */
    int l = 2 * i + 1;          /* left child                      */
    int r = 2 * i + 2;          /* right child                     */
    if (l < n && arr[l] > arr[largest]) largest = l;
    if (r < n && arr[r] > arr[largest]) largest = r;
    if (largest != i) {         /* a child is bigger: swap, go down */
        swap(&arr[i], &arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--)   /* phase 1: build max heap */
        heapify(arr, n, i);
    for (int i = n - 1; i > 0; i--) {       /* phase 2: extract max   */
        swap(&arr[0], &arr[i]);             /* max goes to the end    */
        heapify(arr, i, 0);                 /* repair smaller heap    */
    }
}

int main(void) {
    int a[] = {9, 4, 3, 8, 10, 2, 5};
    heapSort(a, 7);
    for (int i = 0; i < 7; i++) printf("%d ", a[i]);   /* 2 3 4 5 8 9 10 */
    return 0;
}
```
- For **descending** order, use a **min heap** instead (not from GfG).

### Heap sort vs merge sort vs quick sort
| Point | Heap sort | Merge sort | Quick sort |
|---|---|---|---|
| Best / avg / worst | n log n / n log n / n log n | n log n (all) | n log n / n log n / **n²** |
| Extra space | **O(1)** | **O(n)** | O(log n) stack |
| Stable? | **No** | **Yes** | No |
| In-place? | **Yes** | No (array version) | Yes |
| Paradigm | Selection using a heap | Divide & conquer | Divide & conquer |
| Practical speed | Slower (high constant, poor cache) | Good, best for linked lists / external sort | Usually fastest |
| Good when | Memory is tight and worst case must be n log n | Stability needed, linked list, huge files | General in-memory sort |
(Rows for merge/quick are from the merge-sort and quick-sort topics of this note.)

### Advantages and disadvantages (GfG)
- **Advantages:** guaranteed O(n log n); in-place, minimal extra memory; simple to implement.
- **Disadvantages:** higher constant factors than merge sort; **unstable**; lower practical efficiency than quick sort.

![The array 9, 4, 3, 8, 10, 2, 5 drawn as a complete binary tree, with array index 0 as the root and indexes 1 to 6 as its descendants](images/heap-sort-array-tree-gfg.webp)

![The same data after heapifying into a max heap: the tree has root 10 with children 9 and 5, and the array reads 10, 9, 5, 8, 4, 2, 3](images/heap-sort-remove-max-gfg.webp)

*Heap sort needs no extra array, and the first picture shows why: **the array *is* the tree**. Index 0 is the root, and for index i the children are at **2i+1 and 2i+2** while the parent is at **(i-1)/2** — no pointers anywhere. The second picture is the same data after **build-max-heap**, which costs a surprising **O(n)**, not O(n log n). From there the sort is a loop: **swap the root (the maximum, 10) with the last element, shrink the heap by one, and heapify the root again** — each heapify costs **O(log n)** and there are n of them, giving **O(n log n) guaranteed, in every case**. Heap sort is **in-place (O(1) extra space)** but **not stable**. (Diagrams: GeeksforGeeks, "Heap Sort".)*
The biggest item is repeatedly moved to the end. Then the heap is repaired.

### Common exam traps & quick MCQ facts
- A heap is a **complete** binary tree (not necessarily full / perfect).
- Max heap root = **largest**; min heap root = **smallest**; get max/min = **O(1)**.
- Children of index i (0-based): **2i+1, 2i+2**; parent **(i−1)/2**.
- Build heap = **O(n)**, not O(n log n) (tight bound).
- Insert / delete / extract = **O(log n)**; height = ⌊log₂ n⌋.
- Heap sort time = **O(n log n) in all cases**; space **O(1)**.
- Heap sort is **in-place but not stable**.
- Heap sort is an improved **selection sort**.
- Ascending sort uses a **max heap**; descending uses a min heap.
- Searching an arbitrary key in a heap = **O(n)**.
- Leaves are at indices **n/2 … n−1**; heapify starts at **n/2 − 1**.
- A **sorted ascending array is already a min heap**.
- Priority queue is usually implemented with a **binary heap**.

### How to answer the previous questions
- **"Difference between heap sort and merge sort"** → use the comparison table: both O(n log n); heap sort in-place O(1) space, unstable; merge sort O(n) space, stable, D&C, good for linked lists/external sort.
- **"How does heap sort work? Show with example" (NTRCA)** → define heap → 4 steps (build max heap, swap root with last, shrink, heapify) → Worked example 1 table → complexity O(n log n), in-place, unstable.
- **"What is heap sort? Build a heap tree from 44, 30, 50, 22, 60, 55, 70, 55"** → definition + Worked example 2 (bottom-up gives `[70, 60, 55, 55, 30, 44, 50, 22]`); draw the tree.
- **"Construction of min heap: 12, 29, 33, 56, 66, 99, 100, 344"** → insert one by one; no swap needed because the data is sorted; draw the tree from Worked example 3 and check the parent ≤ child rule.
- **"Describe and estimate the cost of inserting into a binary max-heap"** → the 3-step bubble-up procedure + pseudocode + cost O(log n) worst (height), O(1) best; give the insert-65 example.

*Source (GfG): heap-sort, binary-heap — https://www.geeksforgeeks.org/dsa/heap-sort/, https://www.geeksforgeeks.org/dsa/binary-heap/, https://www.geeksforgeeks.org/dsa/time-complexity-of-building-a-heap/. My step-by-step heap traces for the exam data, the 1-based formulas, the insert-65 example, the one-by-one insertion table and the C translation are worked out by me (not from GfG).*

**Previous Written questions:**
- **(b) Difference between Heap Sort and Merge Sort.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 885 (ET: N/A)]*
- **(ক) Heap sort কিভাবে কাজ করে? উদাহরণসহ দেখান।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1088 (ET: N/A)]*
- **(b) What is heap sort? Build a heap tree from the following list of numbers: [44, 30, 50, 22, 60, 55, 70, 55].** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 67]]*
- **Construction of Min Heap: Given Value 12, 29, 33, 56, 66, 99, 100, and 344** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1321 (ET: DU)]*
- **Describe, and estimate the costs of, a procedure to insert a new item into an existing binary max-heap.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 427 (ET: BIBM)]*

## Graph Representation (Adjacency Matrix vs List) (1, 4)

### What does "representing a graph" mean?
- GfG: "A Graph is a **non-linear** data structure consisting of **vertices and edges**", written **G(V, E)**.
- A drawing of circles and lines is easy for people, but a computer needs the graph in **memory** (arrays / lists). Choosing how to store it = **graph representation**.
- Real-life analogy (not from GfG): a **road distance chart** printed in a map book (every city vs every city) is a **matrix**; a phone contact list where each person lists only their friends is an **adjacency list**.

### Ways to store a graph
1. **Adjacency matrix:** a `V × V` 2D array. `adj[i][j] = 1` if there is an edge from `i` to `j` (or the weight; 0/∞ if none). For an undirected graph it is **symmetric**.
2. **Adjacency list:** an array of lists. The list at index `i` holds all neighbours of vertex `i`. GfG: "an array consisting of the address of all the linked lists".
3. **Incidence matrix:** `V × E` matrix showing which vertex touches which edge (not from GfG detail).
4. **Edge list:** just a list of pairs `(u, v)` or triples `(u, v, w)` — used by Kruskal and Bellman-Ford (not from GfG).

### Adjacency matrix — how to build (GfG steps)
1. Make an `n × n` matrix filled with 0.
2. For every edge u–v of an **undirected** graph set `mat[u][v] = 1` **and** `mat[v][u] = 1`.
3. For a **directed** edge u→v set **only** `mat[u][v] = 1`.
4. For a **weighted** graph store the weight instead of 1 (and 0 or ∞ for "no edge").

GfG examples (vertices 0, 1, 2):

| Undirected {0-1, 0-2, 1-2} | Directed {1→0, 2→0, 1→2} |
|---|---|
| `0 1 1` / `1 0 1` / `1 1 0` | `0 0 0` / `1 0 1` / `1 0 0` |
| symmetric | not symmetric |

### Adjacency list — how to build (GfG steps)
1. Make an array of `n` empty lists.
2. For an undirected edge u–v: add v to `adj[u]` and u to `adj[v]`.
3. For a directed edge u→v: add v to `adj[u]` only.
- GfG output: undirected → `0: 1 2`, `1: 0 2`, `2: 0 1`. Directed → `0:` (empty), `1: 0 2`, `2: 0`.
- Weighted list: store pairs `(neighbour, weight)` in each list.

### Worked example 1: undirected graph with vertices A, B, C, D and edges A-B, A-C, B-C, C-D
Adjacency matrix:

| | A | B | C | D |
|---|---|---|---|---|
| **A** | 0 | 1 | 1 | 0 |
| **B** | 1 | 0 | 1 | 0 |
| **C** | 1 | 1 | 0 | 1 |
| **D** | 0 | 0 | 1 | 0 |

Adjacency list:

| Vertex | Neighbours |
|---|---|
| A | B, C |
| B | A, C |
| C | A, B, D |
| D | C |

- Check: 4 edges → **8 ones** in the matrix (each edge counted twice). Row sum = degree: deg(C) = 3.
- Total list entries = 2E = 8 (undirected).

### Worked example 2: directed, weighted graph (my example)
Edges: 1→2 (5), 1→3 (2), 3→2 (1), 2→4 (3), 4→1 (7).

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| **1** | 0 | 5 | 2 | 0 |
| **2** | 0 | 0 | 0 | 3 |
| **3** | 0 | 1 | 0 | 0 |
| **4** | 7 | 0 | 0 | 0 |

Adjacency list: `1 → (2,5), (3,2)` · `2 → (4,3)` · `3 → (2,1)` · `4 → (1,7)`.
- **Out-degree** = number of non-zeros in the **row**; **in-degree** = non-zeros in the **column**. Vertex 2: out = 1, in = 2.
- Directed: list has exactly **E = 5** entries.

### Worked example 3: complete binary tree with 7 vertices (numbered 1 to 7 level by level, like a binary heap)
- Heap numbering: children of i are **2i** and **2i+1** (1-based). So 1 → 2, 3; 2 → 4, 5; 3 → 6, 7.
- **Adjacency list:** 1 → 2, 3 | 2 → 1, 4, 5 | 3 → 1, 6, 7 | 4 → 2 | 5 → 2 | 6 → 3 | 7 → 3 (undirected).
- **Equivalent adjacency matrix (7×7, symmetric):**

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| **1** | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| **2** | 1 | 0 | 0 | 1 | 1 | 0 | 0 |
| **3** | 1 | 0 | 0 | 0 | 0 | 1 | 1 |
| **4** | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| **5** | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| **6** | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| **7** | 0 | 0 | 1 | 0 | 0 | 0 | 0 |

- There are **6 edges**, so **12 ones** in total in the undirected matrix (or 6 ones if directed parent→child). 49 cells but only 12 used → the tree is **sparse**, so the list is the better choice.

### Incidence matrix (not from GfG)
- Rows = vertices, columns = edges. Entry 1 if the vertex is an end of that edge.
- For example 1 (edges e1 = A-B, e2 = A-C, e3 = B-C, e4 = C-D):

| | e1 | e2 | e3 | e4 |
|---|---|---|---|---|
| A | 1 | 1 | 0 | 0 |
| B | 1 | 0 | 1 | 0 |
| C | 0 | 1 | 1 | 1 |
| D | 0 | 0 | 0 | 1 |
- Every column has exactly **two 1s** (undirected). For directed graphs use +1 (leaves) and −1 (enters). Size V × E.

### Code (Python, from GfG)
```python
def createMatrix(V, edges):            # adjacency matrix, undirected
    mat = [[0 for _ in range(V)] for _ in range(V)]
    for u, v in edges:
        mat[u][v] = 1
        mat[v][u] = 1                  # remove this line for a directed graph
    return mat

def createList(V, edges):              # adjacency list, undirected
    adj = [[] for _ in range(V)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)               # remove this line for a directed graph
    return adj

edges = [(0, 1), (0, 2), (1, 2)]
print(createMatrix(3, edges))   # [[0, 1, 1], [1, 0, 1], [1, 1, 0]]
print(createList(3, edges))     # [[1, 2], [0, 2], [0, 1]]
```

### Comparison
| Point | Adjacency matrix | Adjacency list |
|---|---|---|
| Structure (GfG) | 2D array | Array of lists |
| Space | **O(V²)** | **O(V + E)** |
| Check edge (u,v) | **O(1)** | O(degree of u) (GfG worst: O(V)) |
| List all neighbours of u | O(V) | **O(degree of u)** |
| Add an edge | O(1) | O(1) |
| Add a vertex | O(V²) (rebuild / copy matrix) | **O(1)** |
| Remove an edge | O(1) | O(E) worst (GfG) |
| Remove a vertex | O(V²) | O(V + E) |
| BFS / DFS time | O(V²) | **O(V + E)** |
| Best for | **Dense** graphs, many "is there an edge?" queries, Floyd–Warshall | **Sparse** graphs, traversals, low memory |

### "Problem solved more efficiently in list vs matrix"
- **List is better for:** traversal (BFS/DFS), finding all neighbours, sparse graphs (road networks, social networks, trees), adding vertices, memory saving, Dijkstra with a heap, topological sort.
- **Matrix is better for:** checking if an edge exists in O(1), dense graphs, Floyd–Warshall (all-pairs), simple edge add/remove, matrix-based tricks (A² counts paths of length 2 — not from GfG).
- Example numbers: V = 10,000, E = 20,000. Matrix = 10⁸ cells; list ≈ 10,000 + 40,000 entries. List wins hugely.

### Counting facts for MCQs
- A **simple graph** (no self-loops, no parallel edges) has 0s on the diagonal. The maximum number of non-zero entries in its adjacency matrix = **n² − n = n(n−1)** (every off-diagonal cell can be 1; for undirected that is n(n−1)/2 edges × 2).
- Undirected: number of 1s = **2E**; directed: number of 1s = **E**.
- Sum of a row (undirected) = degree of that vertex.
- Both can store weights (put the weight instead of 1).

![An undirected graph on vertices 0, 1 and 2 converted into a 3 by 3 adjacency matrix of 0s and 1s, symmetric about the diagonal with 0s on the diagonal](images/graph-representation-gfg.webp)

![The same undirected graph converted into an adjacency list, where vertex 0 points to 1 and 2, vertex 1 points to 0 and 2, and vertex 2 points to 0 and 1](images/graph-adj-list-gfg.webp)

*The same little triangle stored two ways. The **adjacency matrix** is a **V x V** grid where `A[i][j] = 1` means an edge exists — checking "is there an edge i-j?" is **O(1)**, but the space is **O(V²)** whether the graph is full or nearly empty, and listing one vertex's neighbours costs **O(V)**. Notice it is **symmetric about the diagonal** with **zeros on the diagonal** — that is the signature of an **undirected graph with no self-loops**. The **adjacency list** instead stores, for each vertex, only the neighbours it actually has: space **O(V + E)** and listing neighbours is instant, but an edge check costs **O(degree)**. That is the whole choice: **dense graph or many edge queries → matrix; sparse graph or lots of traversal → list**, which is why BFS/DFS are **O(V + E)** with a list but **O(V²)** with a matrix. (Diagrams: GeeksforGeeks, "Graph and its representations".)*
Choose the matrix for dense graphs and edge queries. Choose the list for sparse graphs and traversals.

### Common exam traps & quick MCQ facts
- Matrix space **O(V²)**, list space **O(V + E)**.
- Undirected graph matrix is **symmetric**; directed usually not.
- Simple graph → diagonal all **0** (no self-loops).
- Max non-zero entries for a simple graph with n vertices → **n(n−1)**.
- Edge query: matrix **O(1)**; list O(degree).
- BFS/DFS with list **O(V+E)**, with matrix **O(V²)**.
- Sparse → **list**; dense → **matrix**.
- Adding a vertex is costly in a matrix (**O(V²)** copy).
- Row sum = out-degree; column sum = in-degree (directed).
- Incidence matrix size = **V × E**.
- Kruskal and Bellman-Ford like an **edge list**; Floyd-Warshall uses a **matrix**.

### How to answer the previous questions
- **"Maximum number of non-zero values in an adjacency matrix of a simple graph with n vertices"** → **n(n−1)** (= n² − n; diagonal must be 0).
- **"Problems solved more efficiently with adjacency list vs adjacency matrix"** → give the comparison table + the two bullet lists (list: traversal, neighbour listing, sparse; matrix: edge query O(1), dense, Floyd-Warshall).
- **"Adjacency list for a complete binary tree on 7 vertices + equivalent matrix (heap numbering)"** → use children 2i, 2i+1; write the list and the 7×7 matrix of Worked example 3; mention 12 ones.
- **"How can a graph be represented? Explain with example"** → name matrix, list (and incidence matrix / edge list); show Worked example 1 both ways; add the space/time comparison.
- **"Find the adjacency matrix and adjacency list of the given graph" (NPCBL)** → label the vertices, write one row per vertex (1 if edge, else 0; symmetric if undirected), then for each vertex list its neighbours; cross-check that the number of 1s = 2E.

*Source (GfG): comparison-between-adjacency-list-and-adjacency-matrix-representation-of-graph, graph-and-its-representations — https://www.geeksforgeeks.org/dsa/comparison-between-adjacency-list-and-adjacency-matrix-representation-of-graph/, https://www.geeksforgeeks.org/dsa/graph-and-its-representations/. The 7-vertex complete-binary-tree conversion, the weighted directed example, the incidence matrix, edge list and the counting facts are written by me (not from GfG).*

**Previous MCQ questions:**
- **What is the maximum number of possible nonzero values in an adjacency matrix of a simple graph with n vertices?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*

**Previous Written questions:**
- **Problem solved more efficiently in adjacency list representation then adjacency matrix representation and problem solved more effective in adjacency matrix adjacency list.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 495 (ET: N/A)]*
- **Given an adjacency list representation for a complete binary tree on 7 vertices. Given an equivalent adjacency matrix representation. Assume that vertices are numbered from 1 to 7 as in a binary heap.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 437 (ET: BIBM)]*
- **(b) How a graph can be represented? Explain with example.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1125-1127 (ET: N/A)]*
- **নিম্নে উল্লেখিত Graph- এর Adjacency Metrix এবং Adjacency List বের করুন।** *[NPCBL Junior Technical Engineer 2019 compact it 1148-1149 (ET: BUET)]*

## Greedy vs Dynamic Programming vs Divide & Conquer (Comparison) (0, 5)

### Why compare these three?
- All three are **algorithm design paradigms** (general strategies), not single algorithms.
- Exams love "difference between X and Y" questions here: Greedy vs DP, D&C vs DP, and the 3-way table.
- Real-life analogy (not from GfG):
  - **Greedy** = climbing a hill in fog by always stepping to the highest nearby point. Fast, but you may stop on a small hill.
  - **Divide & Conquer** = a teacher splits 100 answer scripts among 4 assistants, each marks separately, then the teacher adds up the results.
  - **DP** = a student writes every solved sum in a notebook, and when the same sum appears again just copies the answer.

### Short definitions (GfG wording)
- **Greedy:** "makes **locally optimal choices** at each step with the hope of finding a global optimum." Pick the best local option at every step. No going back.
- **Divide & Conquer:** "breaks down a problem into smaller subproblems, solves each subproblem recursively, and then **combines** the solutions." The sub-problems are **independent**.
- **Dynamic Programming:** "solves subproblems recursively and **stores their solutions** to avoid repeated calculations." Split into **overlapping** sub-problems, **store** results, build the optimum.
- **Relation of DP and D&C:** both break a problem into smaller sub-problems and combine answers. GfG: both "work by recursively breaking down a problem into two or more sub-problems of the same or related type, until these become simple enough to be solved directly". **The difference:** D&C sub-problems are independent and may be solved again and again if they repeat; DP notices that sub-problems **overlap** and solves each **once** (memoization / tabulation). GfG: "dynamic programming is **based on divide and conquer** principle and may be applied only if the problem has **overlapping sub-problems and optimal substructure**." So DP is like "D&C + memory".

### Two properties that decide the paradigm
| Property | Meaning | Needed by |
|---|---|---|
| **Optimal substructure** | Optimal answer of the big problem is built from optimal answers of sub-problems | DP **and** Greedy |
| **Overlapping sub-problems** | Same sub-problem is needed many times | **DP** (D&C has none) |
| **Greedy-choice property** | A locally best choice is part of some global optimum | **Greedy** only |

### Big comparison table
| Point | Greedy | Divide & Conquer | Dynamic Programming |
|---|---|---|---|
| Idea | Best local choice | Divide, conquer, combine | Solve overlapping sub-problems once |
| Sub-problems | One path only | **Independent** | **Overlapping** |
| Optimal answer? | **Not always** | Not guaranteed (depends) | **Always optimal** |
| Recomputation | Never goes back | May repeat sub-problems | **Stores** results, no repeat |
| Approach (GfG) | Top-down, iterative | Top-down, recursive | Bottom-up (or memoised top-down) |
| Problem type (GfG) | Optimization | Decision | Optimization |
| Speed | Fastest (e.g. Dijkstra O(E log V)) | Medium | Slower, uses more memory |
| Typical time | O(n log n) / O(n) | O(n log n) / O(n²) | O(n²) / O(n³) |
| Space | Small | Some (stack) | More (table) |
| Decision structure (GfG) | Single path | **Tree** (no overlaps) | **Graph** (overlapping nodes) |
| Examples | Huffman, Kruskal, Prim, Dijkstra, Fractional knapsack, Activity selection, Job sequencing | Merge sort, Quick sort, Binary search, Strassen | Fibonacci, LCS, 0/1 Knapsack, Floyd–Warshall, Matrix-chain, Edit distance |

### Greedy vs DP (most asked)
| Feature (GfG) | Greedy | Dynamic Programming |
|---|---|---|
| Optimality | May not be optimal | Guaranteed (when conditions met) |
| Sub-problem reuse | No | **Reuses overlapping sub-problems** |
| Backtracking / revisiting | Never | May revisit (top-down) |
| Implementation | Simpler, faster | More complex, slower |
| Choice | Made **before** solving sub-problems | Made **after** solving sub-problems (not from GfG) |
| Examples | MST, shortest path | Fibonacci, LCS |

- **Principle of optimality** (DP, Richard **Bellman** — name not from GfG): *an optimal solution of the whole problem contains optimal solutions of its sub-problems*. Whatever the first decision is, the remaining decisions must be optimal for the state that results. DP **tries all choices** and combines stored optimal sub-answers. Greedy makes **one irreversible choice** and trusts the greedy-choice property. That is why DP is always right and greedy is only right for special problems.
- **When does greedy give the optimal solution?** When the problem has the **greedy-choice property + optimal substructure**, e.g. fractional knapsack, activity selection, Huffman coding, MST, Dijkstra with non-negative weights. It fails for 0/1 knapsack and coin change with odd coins.
- **Fractional vs 0/1 knapsack:** fractional → greedy. 0/1 → DP.

### Worked example 1: coin change — greedy fails, DP wins (my working)
Coins {1, 3, 4}, amount 6.
- **Greedy** (take the largest coin that fits): 4 → remaining 2 → 1 → 1. Total **3 coins** (4+1+1).
- **DP:** `dp[x] = 1 + min(dp[x−c])` over coins c.

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| dp[x] | 0 | 1 | 2 | 1 | 1 | 2 | **2** |
- dp[6] = 1 + min(dp[5], dp[3], dp[2]) = 1 + 1 = **2 coins (3+3)**. Greedy was not optimal.
- With Bangladeshi/Indian style coins {1, 2, 5, 10} greedy happens to be optimal.

### Worked example 2: 0/1 knapsack — greedy by ratio fails (classic GfG data)
Capacity W = 50. Items (value, weight): (60, 10), (100, 20), (120, 30). Ratios 6, 5, 4.
- **Greedy (0/1, by ratio):** take 10 kg (60) + 20 kg (100) = 160; the 30 kg item does not fit → **160**.
- **Fractional greedy:** 60 + 100 + (20/30)·120 = **240** (optimal for the fractional version).
- **0/1 DP:** best is items 2 + 3 = 100 + 120 = **220** (weight 50). DP finds it, greedy does not.

### Worked example 3: why Fibonacci is DP and binary search is pure D&C (GfG)
```
            fib(5)
          /        \
      fib(4)       fib(3)        <- fib(3) computed twice
     /     \       /    \
  fib(3) fib(2) fib(2) fib(1)    <- fib(2) computed three times
```
- Same nodes repeat → **overlapping** → store them → time drops from **O(2ⁿ)** to **O(n)**.
- Binary search: each half is a new, different range; nothing repeats → **no overlap** → plain D&C. GfG: "decision trees without overlapping nodes indicate pure divide-and-conquer."

### Code: same problem in three styles (GfG pseudocode, written in C)
```c
/* 1. Plain D&C recursion: O(2^n), recomputes sub-problems */
int fib(int n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }

/* 2. DP top-down (memoization): O(n) */
int mem[100];                         /* fill with -1 before use */
int memFib(int n) {
    if (mem[n] == -1)
        mem[n] = (n < 2) ? n : memFib(n - 2) + memFib(n - 1);
    return mem[n];
}

/* 3. DP bottom-up (tabulation): O(n) */
int tabFib(int n) {
    int t[100]; t[0] = 0; t[1] = 1;
    for (int i = 2; i <= n; i++) t[i] = t[i - 2] + t[i - 1];
    return t[n];
}
/* fib(10) = memFib(10) = tabFib(10) = 55 */
```

### Steps of each paradigm
- **Greedy:** (1) sort / order candidates by a rule, (2) pick the best feasible one, (3) never undo, (4) repeat until done.
- **D&C:** (1) **Divide** into sub-problems, (2) **Conquer** each recursively, (3) **Combine**.
- **DP:** (1) define the state, (2) write the recurrence, (3) set base cases, (4) fill the table (or memoise), (5) read the answer (and trace back for the choices).

### Difference in one line each (for the Bangla "Greedy Method ও Dynamic Algorithm" question)
- Greedy: local best, fast, may be wrong. DP: all possibilities via stored sub-answers, always correct, slower.
- D&C vs DP: independent vs overlapping sub-problems.

### Question: "Both D&C and DP solve by breaking into smaller instances. What is the difference?"
Answer: D&C solves each sub-problem separately and does not remember answers. If sub-problems repeat it wastes time. DP remembers each sub-problem answer in a table, so it works when sub-problems overlap.

| Aspect (GfG) | Divide-and-Conquer | Dynamic Programming |
|---|---|---|
| Approach | Top-down (typically) | Bottom-up or top-down with caching |
| Sub-problems | Independent | Overlapping |
| Extra optimisation | None needed | Memoization / tabulation |
| Decision structure | Tree | Graph (shared nodes) |
| Example | Binary search, merge sort | Fibonacci, edit distance ("kitten" → "sitting" = 3) |

| Ask this | If the answer is | Use | Because |
|---|---|---|---|
| **Do the sub-problems repeat?** | **Yes** | **Dynamic Programming** | The same state is reached by many paths, so caching it once turns exponential into polynomial. (0/1 knapsack, LCS, matrix chain, Floyd–Warshall) |
| … if **no**, does one locally best choice always stay in some globally best answer? | **Yes** | **Greedy** | Nothing has to be reconsidered, so one sorted pass is enough. (Activity selection, fractional knapsack, Huffman, Kruskal, Prim, Dijkstra) |
| … if **no** to both | — | **Divide and Conquer** | The pieces are independent, so just split, solve and combine. (Merge sort, quick sort, binary search, Strassen) |

**The one-line test:** *overlapping sub-problems* → DP; *independent sub-problems* →
divide and conquer; *no backtracking ever needed* → greedy. Greedy is the fastest and
the easiest to get wrong — it only works when the **greedy-choice property** and
**optimal substructure** both hold, which is exactly why 0/1 knapsack needs DP while
fractional knapsack does not.
A rough guide to choosing a paradigm.

### Advantages and disadvantages
| Paradigm | Advantages | Disadvantages |
|---|---|---|
| Greedy | Simple, fast, little memory | Often not optimal; must prove correctness |
| D&C | Natural recursion, parallel-friendly, good O(n log n) | Recursion overhead; repeated work if sub-problems overlap |
| DP | Always optimal, removes repeated work | Needs memory for the table; harder to design |

### Common exam traps & quick MCQ facts
- Overlapping sub-problems → **DP**; independent → **D&C**.
- DP needs **optimal substructure + overlapping sub-problems**.
- Greedy needs **greedy-choice property + optimal substructure**.
- Principle of optimality → **Bellman**, basis of **DP**.
- Greedy **never reconsiders** a choice.
- Fractional knapsack → **greedy**; 0/1 knapsack → **DP**.
- Huffman, Prim, Kruskal, Dijkstra → **greedy**.
- Merge sort, quick sort, binary search, Strassen → **D&C**.
- Floyd–Warshall, Bellman-Ford, LCS, matrix-chain → **DP**.
- Memoization = **top-down**; tabulation = **bottom-up**.
- Fibonacci: naive **O(2ⁿ)** → DP **O(n)**.
- Fastest of the three in general → **greedy**; always optimal → **DP**.

### How to answer the previous questions
- **"State the principle of optimality. How does it distinguish DP from greedy?"** → state Bellman's principle; DP checks all choices using stored optimal sub-answers, greedy commits to one local choice; give the coin {1,3,4} example (greedy 3 coins, DP 2).
- **"Difference between Greedy method and Dynamic algorithm" (Bangla)** → Greedy vs DP table + one example each (fractional knapsack / 0/1 knapsack).
- **"Difference between Divide and Conquer and DP"** → D&C vs DP table: independent vs overlapping, no memory vs table, binary search vs Fibonacci.
- **"How does DP relate with D&C?"** → DP is D&C + storing answers; applicable only with overlapping sub-problems and optimal substructure; show the fib(5) tree.
- **"Both solve by breaking into smaller instances — what is the difference?" (BUET)** → same as above; mention top-down vs bottom-up, time O(2ⁿ) → O(n) for Fibonacci.

*Source (GfG): comparison-among-greedy-divide-and-conquer-and-dynamic-programming-algorithm, greedy-approach-vs-dynamic-programming, dynamic-programming-vs-divide-and-conquer — https://www.geeksforgeeks.org/dsa/comparison-among-greedy-divide-and-conquer-and-dynamic-programming-algorithm/, https://www.geeksforgeeks.org/dsa/greedy-approach-vs-dynamic-programming/, https://www.geeksforgeeks.org/dsa/dynamic-programming-vs-divide-and-conquer/. The decision flowchart, the one-line answers, the coin-change example, the analogies, the "Bellman" name and the step lists are (not from GfG).*

**Previous Written questions:**
- **State the Principle of Optimality in Dynamic Programming. How does it distinguish Dynamic Programming from Greedy Algorithms?** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1420 (ET: E-Zone)]*
- **(খ) Greedy Method ও Dynamic Algorithm এর মধ্যে পার্থক্য লিখুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 411 (ET: N/A)]*
- **Write down the difference between Divide and Conquer and Dynamic Programming.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 505 (ET: N/A)]*
- **(a) How does dynamic programming relate with divide and conquer approach?** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 484 (ET: N/A)]*
- **Both the algorithm the Divide and Conquer and Dynamic Programming solve a problem by breaking it into smaller problem instances and by solving them. What are the difference between there two techniques?** *[BCC Assistant Programmer 12.02.2021 compact it 813 (ET: BUET)]*

## Topological Sort & Cycle Detection (2, 2)

### Topological sort — simple idea first
- Think of getting dressed: **socks before shoes**, **shirt before tie**. You need an order of tasks that respects every "before" rule. That order is a **topological order** (analogy not from GfG).
- **Definition (GfG):** a linear order of the vertices of a **directed acyclic graph (DAG)** such that for **every edge `u → v`, `u` comes before `v`**.
- **Only for DAGs.** It cannot be applied to:
  - a graph with a **cycle** (the order is impossible, e.g. u→v→w→u — each must come before the other), or
  - an **undirected** graph (each edge is both u→v and v→u).
- The order is **not unique**. Many valid orders can exist (GfG lists this as the main "disadvantage").
- Exam answer for "In which graph can topological sort be applied?" → **Directed Acyclic Graph (DAG)**.
- Every DAG has **at least one** vertex with in-degree 0 (a source) and at least one with out-degree 0 (a sink) (not from GfG).

### Key words
| Term | Meaning |
|---|---|
| In-degree | Number of edges coming **into** a vertex |
| Out-degree | Number of edges going **out** |
| Source | In-degree 0 — can come first |
| DAG | Directed graph with **no directed cycle** |
| Back edge | DFS edge to a vertex still on the current DFS path → means a **cycle** |

### Method 1: DFS-based
1. Run DFS from every unvisited vertex.
2. When a vertex has **finished** all its neighbours, push it on a stack.
3. Pop the stack. That order is the topological order (GfG: "reversing the stack yields the topological order").

### Method 2: Kahn's algorithm (BFS-based, uses in-degree)
1. Compute the **in-degree** (number of incoming edges) of every vertex.
2. Put all vertices with in-degree 0 in a queue.
3. Remove a vertex, add it to the result, and **decrease** the in-degree of its neighbours. Enqueue those that reach 0.
4. Repeat until the queue is empty.
- **Example (GfG):** edges 0→1, 1→2, 3→2, 3→4. In-degree 0: vertices 0 and 3. One valid order: **0, 3, 1, 4, 2**.
- Time **O(V + E)**, space O(V).

### Worked example (the exam data): edges 5→2, 5→0, 4→0, 4→1, 2→3, 3→1
Adjacency list: `5: 2, 0` · `4: 0, 1` · `2: 3` · `3: 1` · `0: –` · `1: –`.

**DFS method** (start from vertex 0, then 1, 2, … in order):
| DFS call | What happens | Stack (bottom → top) |
|---|---|---|
| dfs(0) | no neighbours, finish 0 | 0 |
| dfs(1) | no neighbours, finish 1 | 0 1 |
| dfs(2) | go to 3 → 3 goes to 1 (visited) → finish 3, then finish 2 | 0 1 3 2 |
| dfs(3) | already visited | – |
| dfs(4) | 0, 1 visited → finish 4 | 0 1 3 2 4 |
| dfs(5) | 2, 0 visited → finish 5 | 0 1 3 2 4 5 |
- Pop from top → **5 4 2 3 1 0** (exactly the expected output).

**Kahn's method** (my trace): in-degrees 0:2, 1:2, 2:1, 3:1, 4:0, 5:0.
| Step | Queue | Removed | In-degree changes | Result |
|---|---|---|---|---|
| 1 | 4, 5 | 4 | 0→1, 1→1 | 4 |
| 2 | 5 | 5 | 2→0 (enqueue), 0→0 (enqueue) | 4 5 |
| 3 | 2, 0 | 2 | 3→0 (enqueue) | 4 5 2 |
| 4 | 0, 3 | 0 | – | 4 5 2 0 |
| 5 | 3 | 3 | 1→0 (enqueue) | 4 5 2 0 3 |
| 6 | 1 | 1 | – | 4 5 2 0 3 1 |
- **4 5 2 0 3 1** is also correct. Two methods, two valid answers.

### C++ program for the exam question (DFS method)
```cpp
#include <bits/stdc++.h>
using namespace std;

void dfs(int u, vector<vector<int>>& adj, vector<bool>& vis, stack<int>& st) {
    vis[u] = true;
    for (int v : adj[u])
        if (!vis[v]) dfs(v, adj, vis, st);
    st.push(u);                      // push only after all neighbours finish
}

int main() {
    int V = 6;
    vector<vector<int>> adj(V);
    int edges[6][2] = {{5,2},{5,0},{4,0},{4,1},{2,3},{3,1}};
    for (auto& e : edges) adj[e[0]].push_back(e[1]);

    vector<bool> vis(V, false);
    stack<int> st;
    for (int i = 0; i < V; i++)
        if (!vis[i]) dfs(i, adj, vis, st);

    while (!st.empty()) { cout << st.top() << " "; st.pop(); }
    return 0;                        // Output: 5 4 2 3 1 0
}
```
- Line by line: build the list → DFS each unvisited vertex → a vertex is pushed **after** its children → popping reverses the finish order.

### Uses (GfG)
Course prerequisites, project task scheduling, build systems / Makefiles and dependency resolution, deadlock detection in OS, cycle detection in directed graphs. Also: spreadsheet formula evaluation, compiler instruction scheduling (not from GfG).

### Cycle detection in a directed graph
**Method A: DFS with recursion stack (GfG)**
1. Keep `visited[]` (ever visited) and `recStack[]` (on the current DFS path).
2. Mark node visited and put it in `recStack`.
3. For each neighbour: if it is in `recStack` → **cycle found** (a back edge). If not visited, recurse.
4. After all neighbours, remove the node from `recStack`.
- Why two arrays: a node may be visited in an earlier branch but is **not on the current path**, and that alone is not a cycle.
- Time **O(V + E)**, space O(V).
- GfG examples: V = 4, edges 0→1, 1→2, 2→0, 2→3 → **true** (cycle 0→1→2→0). Edges 0→1, 0→2, 1→2, 2→3 → **false**.

**Method B: Kahn's algorithm**
- GfG: "A directed graph has a topological ordering only if it is acyclic."
- Run Kahn's. If the number of processed vertices is **less than V**, the leftover vertices lie in a cycle. If equal to V, there is **no cycle**.
- GfG walkthrough (edges 0→1, 0→2, 1→2, 2→3): in-degrees [0, 1, 2, 1]; process 0, 1, 2, 3 → count 4 = V → no cycle.

### Algorithm to detect a cycle in a directed graph (write this in the exam)
```
hasCycle(graph)
  for each vertex v: visited[v] = false; recStack[v] = false
  for each vertex v
    if not visited[v] and dfs(v) : return true
  return false

dfs(u)
  visited[u] = true; recStack[u] = true
  for each neighbour w of u
    if not visited[w] and dfs(w) : return true
    else if recStack[w] : return true
  recStack[u] = false
  return false
```
**Trace on 0→1, 1→2, 2→0, 2→3:** dfs(0) → recStack {0} → dfs(1) → {0,1} → dfs(2) → {0,1,2} → neighbour 0 is in recStack → **cycle**.

### Cycle detection in an undirected graph
Which techniques **can** detect a cycle in an undirected graph? **BFS, DFS, and Disjoint Set (Union-Find)** (Kruskal uses union-find for the same). **Floyd–Warshall cannot** (it finds all-pairs shortest paths). This is the answer to the MCQ.
- **DFS rule (GfG):** keep the **parent**. "If a visited neighbor exists that isn't the parent, a cycle is detected." The parent check is needed because every undirected edge u–v is also v–u.
- **BFS rule (GfG):** store (node, parent) in the queue; a visited neighbour that is not the parent → cycle.
- **Union-Find:** for each edge (u, v): if find(u) == find(v) → cycle; else union them.
- GfG example: adj `[[1,2],[0,2],[0,1,3],[2]]` → **true** (0→2→1→0); adj `[[1],[0,2],[1,3],[2]]` (a path) → **false**.
- Quick check (not from GfG): a connected undirected graph with **E ≥ V** has a cycle (a tree has exactly V − 1 edges).

```python
# undirected cycle by DFS (GfG)
def dfs(v, adj, visited, parent):
    visited[v] = True
    for nb in adj[v]:
        if not visited[nb]:
            if dfs(nb, adj, visited, v):
                return True
        elif nb != parent:          # visited and not the edge we came by
            return True
    return False
```

### Directed vs undirected
| | Directed | Undirected |
|---|---|---|
| Test | Back edge to a vertex on the DFS stack, or Kahn count < V | Visited neighbour that is not the parent, or union-find sees both ends in one set |
| Extra array | `recStack[]` | `parent` |
| Union-Find works? | No | **Yes** |
| Time | O(V + E) | O(V + E) |

### DFS vs Kahn (GfG comparison)
| Aspect | DFS approach | Kahn (topological sort) |
|---|---|---|
| Time / space | O(V + E) / O(V) | O(V + E) / O(V) |
| Method | Recursion + stack tracking | Queue-based BFS with in-degrees |
| Best for | General cycle detection | When you also need the order |

![A directed acyclic graph with edges 0 to 1, 1 to 2, 3 to 4 and 3 to 2](images/topological-sort-gfg.webp)

*A **DAG** — directed, and with no way to return to where you started. Kahn's algorithm reads it like a dependency list. The **in-degree** of each vertex is how many arrows point *at* it: 0 and 3 have in-degree 0, so they have no prerequisites and can go first; 1 has in-degree 1 and 2 has in-degree 2. Queue every in-degree-0 vertex, remove it, **lower its neighbours' in-degrees**, and queue any that drop to 0. A valid order here is **0, 3, 1, 4, 2** — and note it is **not unique**, because 0 and 3 could swap. Two exam points: a topological sort exists **only for a DAG**, and if the loop ends with vertices still unprocessed, those vertices **form a cycle** — which is how Kahn's algorithm doubles as cycle detection. (Diagram: GeeksforGeeks, "Topological Sorting".)*
Kahn's algorithm repeatedly removes vertices that have no remaining dependencies.

### Common exam traps & quick MCQ facts
- Topological sort works only on a **DAG**.
- Topological order is **not unique**.
- Time of topological sort / cycle detection = **O(V + E)**.
- Kahn's algorithm uses **in-degree** and a **queue** (BFS); DFS method uses a **stack**.
- If Kahn processes fewer than V vertices → graph has a **cycle**.
- Directed cycle = **back edge** (to a node in recStack).
- Undirected cycle detection → BFS, DFS, **Union-Find**; **not Floyd–Warshall**.
- Undirected DFS needs the **parent** check.
- First vertex of any topological order has **in-degree 0**.
- Used in **course scheduling, Makefiles, deadlock detection**.

### How to answer the previous questions
- **"In which graph can we apply topological sort?"** → **Directed Acyclic Graph (DAG)**.
- **"Which technique cannot detect cycles in an undirected unweighted graph?"** → **Floyd–Warshall** (BFS, DFS and union-find can).
- **"Write an algorithm to detect a cycle in a directed graph"** → the recStack pseudocode + the 0→1→2→0 trace + O(V + E); optionally mention Kahn's count < V method.
- **"Write a C/C++ program for topological sort; input 5 2, 5 0, 4 0, 4 1, 2 3, 3 1, output 5 4 2 3 1 0"** → the DFS + stack C++ program above with the DFS trace table showing why the output is 5 4 2 3 1 0.

*Source (GfG): topological-sorting, detect-cycle-in-a-graph, detect-cycle-undirected-graph, detect-cycle-in-directed-graph-using-topological-sort — https://www.geeksforgeeks.org/dsa/topological-sorting/, https://www.geeksforgeeks.org/dsa/detect-cycle-in-a-graph/, https://www.geeksforgeeks.org/dsa/detect-cycle-undirected-graph/. The pseudocode, the exam-data traces, the dressing analogy, the E ≥ V check and the C++ program layout are (not from GfG).*

**Previous MCQ questions:**
- **In which of the following graphs can we apply topological sort?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*
- **Which of the following techniques/algorithms cannot be used to detect cycles in an undirected and unweighted graph?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 179 (ET: N/A)]*

**Previous Written questions:**
- **Write an Algorithm to detect a cycle in a directed graph.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1336 (ET: N/A)]*
- **Topological sorting for Directed Acyclic Graph (DAG) is a linear ordering of vertices such that for every directed edge u v, vertex u comes before v in the ordering. Topological Sorting for a graph is not possible if the graph is not a DAG. Now write a C/C++ Program with the following Input and Output. Input: 5 2, 5 0, 4 0, 4 1, 2 3, 3 1 Output: 5 4 2 3 1 0** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 831-833 (ET: N/A)]*

## Huffman Coding (Data Compression) (2, 1)

### What is Huffman coding?
- A **lossless data compression** method (the original data comes back exactly). It gives **shorter binary codes to frequent characters** and **longer codes to rare characters** — **variable-length codes**.
- GfG: "The greedy idea is to assign the **least length code to the most frequent character**." So it is a **greedy** algorithm.
- Invented by **David Huffman (1952)** (not from GfG).
- Analogy (not from GfG): in **Morse code** the common letter E is a single dot, while the rare letter Q is long. Huffman does the same, but in an optimal way.
- The MCQ answer for "popular data compression technique" is **Huffman coding** (not checksum, alpha-beta or red-black tree).

### Fixed-length vs variable-length codes
| Point | Fixed-length (ASCII / 3-bit) | Variable-length (Huffman) |
|---|---|---|
| Bits per char | Same for every char (8 in ASCII; ⌈log₂ k⌉ minimum for k symbols) | Depends on frequency |
| Decoding | Cut every 8 (or k) bits | Walk the tree bit by bit |
| Size | Larger when frequencies are uneven | Smaller (optimal prefix code) |
| Needs a table/tree? | No | **Yes** (must be sent / stored) |

### Prefix code
- GfG: "the code assigned to one character is **not the prefix** of code assigned to any other character." So the bit stream can be decoded **without ambiguity**.
- GfG counter-example: codes a = 00, b = 01, c = 0, d = 1. The stream **0001** could mean "cccd", "ccb", "acd" or "ab" — ambiguous.
- In a Huffman tree **every character is a leaf**, so no code is on the path to another code → prefix property holds automatically.

### Algorithm (two parts, GfG)
**Part 1 — build the Huffman tree (bottom-up, uses a min-heap / priority queue):**
1. Make a **leaf node** for every character with its frequency. Put them in a **min-heap**.
2. Remove the **two nodes with the smallest frequency**.
3. Make a new **internal node** whose frequency = the **sum**. First removed = **left** child, second = **right** child.
4. Insert the new node back into the heap.
5. Repeat 2–4 until **one node** remains (the root).

**Part 2 — assign codes:**
6. Walk from the root, writing **0 for left**, **1 for right**. The path to a leaf is its code.
- n characters → exactly **n − 1 merges** (internal nodes) (not from GfG).

### Worked example 1 (GfG)
Characters a, b, c, d, e, f with frequencies 5, 9, 12, 13, 16, 45.
| Step | Two smallest | New node |
|---|---|---|
| 1 | a5, b9 | 14 |
| 2 | c12, d13 | 25 |
| 3 | 14, e16 | 30 |
| 4 | 25, 30 | 55 |
| 5 | f45, 55 | 100 (root) |
- Codes: **f = 0, c = 100, d = 101, a = 1100, b = 1101, e = 111**.
- Total bits (my working) = 45·1 + 12·3 + 13·3 + 5·4 + 9·4 + 16·3 = 45 + 36 + 39 + 20 + 36 + 48 = **224 bits**. A fixed 3-bit code needs 100 × 3 = **300 bits**. Saving ≈ 25%.

```
                (100)
               0/    \1
             f45     (55)
                    0/    \1
                 (25)      (30)
                 0/ \1     0/  \1
               c12  d13  (14)   e16
                         0/ \1
                        a5   b9
```

### Worked example 2: word "CONNECTION"
- Letter counts: C = 2, O = 2, N = 3, E = 1, T = 1, I = 1 (10 letters).
- Merge: E1 + T1 = **2**. I1 + C2 = **3**. O2 + (ET)2 = **4**. N3 + (IC)3 = **6**. 4 + 6 = **10** (root).
- Codes (0 = left, 1 = right): **O = 00, E = 010, T = 011, N = 10, I = 110, C = 111**.
- Encoded length = N 3×2 + O 2×2 + E 1×3 + T 1×3 + I 1×3 + C 2×3 = **25 bits**. Fixed 8-bit ASCII needs 10 × 8 = **80 bits**; a fixed 3-bit code (6 symbols) needs 30 bits.
- Average code length = 25 / 10 = **2.5 bits per letter**.
- If ties are broken differently the codes change but the **total (25 bits)** stays the same. (My working, not from GfG.)

```
                 (10)
               0/    \1
            (4)        (6)
          0/  \1      0/  \1
        O2    (2)    N3    (3)
             0/ \1        0/ \1
            E1   T1      I1   C2
```

### Encoding and decoding (my example)
- Encode "ONE" with the CONNECTION codes: O = 00, N = 10, E = 010 → **0010010**.
- Decode **0010010**: read 0, 0 → leaf O; read 1, 0 → leaf N; read 0, 1, 0 → leaf E → "ONE". Every time you hit a leaf, output it and restart at the root.

### Worked example 3: compute the saving (exam style, my example)
A 100-character file has A = 50, B = 20, C = 15, D = 15.
- Merge C15 + D15 = 30; B20 + 30 = 50; A50 + 50 = 100.
- Codes: A = 0, B = 10, C = 110, D = 111.
- Bits = 50·1 + 20·2 + 15·3 + 15·3 = 50 + 40 + 45 + 45 = **180 bits**. Fixed 2-bit code = 200 bits; ASCII = 800 bits.

### Code (C++, from GfG — shortened)
```cpp
struct Node {
    int data, index;  Node *left, *right;
    Node(int d, int i) : data(d), index(i), left(nullptr), right(nullptr) {}
    Node(Node* l, Node* r) : data(l->data + r->data),
        index(min(l->index, r->index)), left(l), right(r) {}
};
struct Compare {                       // min-heap by frequency, tie by index
    bool operator()(Node* a, Node* b) {
        if (a->data != b->data) return a->data > b->data;
        return a->index > b->index;
    }
};
void preOrder(Node* root, vector<string>& ans, string curr) {
    if (!root) return;
    if (!root->left && !root->right) {        // leaf -> store its code
        ans.push_back(curr == "" ? "0" : curr);
        return;
    }
    preOrder(root->left,  ans, curr + '0');   // left edge = 0
    preOrder(root->right, ans, curr + '1');   // right edge = 1
}
vector<string> huffmanCodes(string& s, vector<int> freq) {
    priority_queue<Node*, vector<Node*>, Compare> pq;
    for (int i = 0; i < (int)s.length(); i++) pq.push(new Node(freq[i], i));
    while (pq.size() >= 2) {                  // merge two smallest
        Node* l = pq.top(); pq.pop();
        Node* r = pq.top(); pq.pop();
        pq.push(new Node(l, r));
    }
    vector<string> ans;
    preOrder(pq.top(), ans, "");
    return ans;
}
```
- Note: with only **one** distinct character the code is "0" (GfG special case).

### Complexity
- **Time O(n log n)** (n = number of distinct characters; n − 1 merges, each heap operation O(log n)). Space O(n).
- If the frequencies are already **sorted**, a two-queue method builds the tree in **O(n)** (not from GfG).
- MCQ answer: "time complexity of Huffman coding" → **O(n log n)**.

### Uses (GfG)
Fax and text transmission, **ZIP / GZIP / PKZIP**, multimedia codecs (**JPEG, PNG, MP3**), any data with a series of frequently occurring characters.

### Good and bad
- Good: optimal prefix code, lossless, simple, big saving when frequencies are uneven.
- Bad: needs frequency count first (two passes), header/tree must be sent, gives no gain when all frequencies are equal, one flipped bit can garble the rest of the stream (not from GfG).

### Huffman vs other compression ideas (not from GfG)
| Method | Type | Idea |
|---|---|---|
| **Huffman** | Lossless | Variable-length prefix codes by frequency |
| Run-length encoding (RLE) | Lossless | AAAAB → 4A1B |
| LZW / LZ77 | Lossless | Dictionary of repeated strings (ZIP, GIF) |
| JPEG (DCT) | Lossy | Throws away detail the eye misses, then Huffman-codes the rest |

![A Huffman tree whose root is 55, with a left child 25 leading to leaves c (12) and d (13), and a right child 30 leading to an internal node 14 with leaves a (5) and b (9) and to a leaf e (16)](images/huffman-tree-gfg.png)

*The finished Huffman tree for characters with frequencies a=5, b=9, c=12, d=13, e=16. Read the construction bottom-up: the **two smallest frequencies, 5 and 9, were merged first** into 14; then 12 and 13 into 25; then 14 and 16 into 30; then 25 and 30 into the root 55 — which equals the total frequency, a quick way to check your tree. Now read the codes top-down, taking **0 for a left branch and 1 for a right**: c = 00, d = 01, a = 110, b = 111, e = 10. The pattern to notice is that **rare symbols (a, b) sit deepest and get the longest codes while frequent ones (e) sit shallow and get short codes** — that is where the compression comes from. Because **every character is a leaf**, no code is a prefix of another, so the stream decodes without separators. Building it costs **O(n log n)**. (Diagram: GeeksforGeeks, "Huffman Coding".)*
The two rarest symbols are merged again and again. Rare symbols end up deep, so they get long codes.

### Common exam traps & quick MCQ facts
- Huffman coding is **lossless** and **greedy**.
- Data structure used → **min-heap (priority queue)**.
- Time complexity → **O(n log n)**; space O(n).
- Most frequent character → **shortest** code; least frequent → longest.
- Codes are **prefix-free**; every character is a **leaf**.
- n characters → **n − 1** internal nodes; tree is a **full binary tree**.
- Left edge 0, right edge 1 (convention; swapping gives equally good codes).
- Tie-breaking can change codes but **not the total bit count**.
- Huffman is used inside **ZIP, GZIP, JPEG, MP3, PNG**.
- Equal frequencies → no gain over a fixed-length code.

### How to answer the previous questions
- **"Which technique is popular for data compression?"** → **Huffman coding**.
- **"Time complexity of Huffman coding?"** → **O(n log n)** (n distinct characters; heap operations).
- **"Huffman encoding, draw the Huffman tree for CONNECTION" (BUET)** → frequency table → merge steps → draw the tree (Worked example 2) → code table → total 25 bits vs 80 bits ASCII; mention prefix property.
- **Any "find codes / total bits / saving" question** → same steps as Worked examples 1 and 3: merge two smallest repeatedly, read codes, multiply frequency × code length, compare with fixed-length.

*Source (GfG): huffman-coding-greedy-algo-3 — https://www.geeksforgeeks.org/dsa/huffman-coding-greedy-algo-3/. The CONNECTION worked example, total-bit calculations, the A/B/C/D example, the encode/decode example, the ASCII trees, the comparison tables and the O(n) two-queue note are my working (not from GfG).*

**Previous MCQ questions:**
- **Which of the following techniques is popular for Data Compression?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)]*
- **What is time complexity of Huffman coding?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*

**Previous Written questions:**
- **Huffman encoding draw huffman tree. Given word “CONNECTION”.** *[NPCBL Executive Trainee (IT) 2022 compact it 645 (ET: BUET)]*

## Recurrence Relations (Substitution & Recursion Tree) (0, 2)

### What is a recurrence?
- GfG: a recurrence relation is "a mathematical expression that defines a sequence in terms of its **previous terms**". General form: **aₙ = f(aₙ₋₁, aₙ₋₂, …, aₙ₋ₖ)**.
- In algorithms it gives the running time of a **recursive** algorithm: `T(n) = (calls on smaller inputs) + (extra work)`.
- Analogy (not from GfG): "the cost to climb n stairs = cost to climb n − 1 stairs + one more step". You describe the big job using a smaller copy of itself.
- Why it matters (GfG): time complexity analysis, analysing recursive and divide-and-conquer algorithms, and defining DP state transitions.
- A recurrence always needs a **base case** (e.g. T(1) = 1), otherwise it never stops.

### How to write the recurrence from code (step by step)
1. Let T(n) = time for input size n.
2. For each recursive call, add T(size of that call).
3. Add the cost of the non-recursive work (loops, merge, compare).
4. Write the base case.

GfG example code:
```cpp
void fun(int n) {
    if (n <= 1) return;          // base case: T(1) = c
    fun(n / 2);                  // T(n/2)
    fun(n / 2);                  // T(n/2)
    for (int i = 0; i < n; i++)  // n units of work
        cout << "GFG ";
}
// T(n) = 2T(n/2) + O(n)  -> O(n log n)
```

### Where the merge sort recurrence comes from
`T(n) = 2T(n/2) + n`
- `2T(n/2)`: two recursive calls, each sorting half the array.
- `n`: the cost to **merge** two sorted halves (linear).
- Base: `T(1) = Θ(1)`.

### Where the binary search recurrence comes from
```c
int bs(int a[], int lo, int hi, int x) {
    if (lo > hi) return -1;              /* base case: O(1)              */
    int mid = (lo + hi) / 2;             /* O(1) work                    */
    if (a[mid] == x) return mid;
    if (a[mid] < x) return bs(a, mid + 1, hi, x);  /* ONE call on n/2 */
    return bs(a, lo, mid - 1, x);
}
```
- Only **one** half is searched, plus constant work → **T(n) = T(n/2) + 1**, T(1) = 1.

### Common recurrences
| Algorithm | Recurrence | Solution |
|---|---|---|
| Merge sort | T(n) = 2T(n/2) + n | Θ(n log n) |
| **Binary search** | T(n) = T(n/2) + 1 | Θ(log n) |
| Linear search (recursive) / factorial | T(n) = T(n−1) + 1 | O(n) |
| Linear recursion (GfG) | T(n) = T(n−1) + n | O(n²) |
| Fibonacci (plain) | F(n) = F(n−1) + F(n−2) | Exponential, about O(2ⁿ) |
| Tower of Hanoi | H(n) = 2H(n−1) + 1 | 2ⁿ − 1 = O(2ⁿ) |
| Quick sort (worst) | T(n) = T(n−1) + n | O(n²) |
| Quick sort (best) | T(n) = 2T(n/2) + n | O(n log n) |
| Tree traversal | T(n) = 2T(n/2) + 1 | O(n) |
| GfG substitution type | T(n) = T(√n) + 1 | Θ(log log n) |

### Types of recurrences (GfG)
1. **Linear:** T(n) = T(n−1) + n → solved by substitution → O(n²).
2. **Divide and conquer:** T(n) = 2T(n/2) + cn → solved by master method.
3. **Substitution recurrences:** T(n) = T(√n) + 1 → put n = 2ᵐ → Θ(log log n).
4. **Homogeneous:** right side has no extra term, e.g. aₙ = 2aₙ₋₁ − aₙ₋₂.
5. **Non-homogeneous:** has an extra g(n), e.g. aₙ = 2aₙ₋₁ − aₙ₋₂ + 3ⁿ.

### Method 1: Substitution (expand / iterate, then prove)
GfG: make an educated guess, prove it by **mathematical induction**. In exams we often **expand step by step** (also called the iteration or back-substitution method) to find the guess.

**Example A — Binary search:** `T(n) = T(n/2) + 1`
- `T(n) = T(n/4) + 2 = T(n/8) + 3 = … = T(n/2^k) + k`.
- Stop when `n/2^k = 1` → `k = log₂ n`. So `T(n) = T(1) + log₂ n = O(log n)`.
- Check with n = 16: T(16) = T(8)+1 = T(4)+2 = T(2)+3 = T(1)+4 = 1 + 4 = 5 = log₂16 + 1 ✓.

**Example B — the given problem:** `T(n) = 3T(n−1) + 2`, `T(1) = 1`.
- Add 1 to both sides: `T(n) + 1 = 3T(n−1) + 3 = 3(T(n−1) + 1)`.
- Let `U(n) = T(n) + 1`. Then `U(n) = 3U(n−1)` and `U(1) = 2`.
- So `U(n) = 2 · 3^(n−1)`, hence **`T(n) = 2·3^(n−1) − 1`**, which is **Θ(3ⁿ)** (exponential).
- Check: T(2) = 3·1 + 2 = 5, and 2·3¹ − 1 = 5 ✓. T(3) = 3·5 + 2 = 17 and 2·3² − 1 = 17 ✓.
- **Same answer by expansion:** T(n) = 3T(n−1) + 2 = 3[3T(n−2) + 2] + 2 = 9T(n−2) + 3·2 + 2 = 27T(n−3) + 9·2 + 3·2 + 2 = … = 3^(n−1)T(1) + 2(1 + 3 + … + 3^(n−2)) = 3^(n−1) + 2·(3^(n−1) − 1)/2 = 2·3^(n−1) − 1 ✓.

**Example C — T(n) = T(n−1) + n, T(1) = 1:**
- T(n) = T(n−2) + (n−1) + n = … = T(1) + 2 + 3 + … + n = **n(n+1)/2 = O(n²)**.

**Example D — Tower of Hanoi H(n) = 2H(n−1) + 1, H(1) = 1:**
- H(n) = 2²H(n−2) + 2 + 1 = … = 2^(n−1)H(1) + 2^(n−2) + … + 1 = **2ⁿ − 1**. H(3) = 7 moves.

**Example E — proving a guess by induction (merge sort):** guess T(n) ≤ c·n log n.
- Assume true for n/2: T(n/2) ≤ c(n/2)log(n/2).
- Then T(n) ≤ 2·c(n/2)(log n − 1) + n = c·n log n − cn + n ≤ c·n log n when c ≥ 1 ✓.

**Example F — change of variable (GfG type):** T(n) = T(√n) + 1. Put n = 2ᵐ, S(m) = T(2ᵐ): S(m) = S(m/2) + 1 → S(m) = log m → **T(n) = Θ(log log n)**.

### Method 2: Recursion tree (GfG)
GfG: "Each node of the tree represents the work done in a single recursive call, and each level represents one stage of the recursion."
1. Draw the recursion tree.
2. Calculate the **cost of each level** and count the **number of levels**.
3. **Add** the cost of all levels.

**Example 1 (equal parts):** `T(n) = 2T(n/2) + cn`
| Level | Sub-problem sizes | Cost |
|---|---|---|
| 0 | n | cn |
| 1 | n/2, n/2 | cn |
| 2 | n/4 × 4 | cn |
| … | … | cn |
| log n | 1 × n | cn |
- Height = log n → total = cn · log n = **O(n log n)**.

**Example 2 (unequal parts, GfG):** `T(n) = T(n/4) + T(n/2) + cn²`
- Level 0: cn². Level 1: c(n/4)² + c(n/2)² = cn²(1/16 + 1/4) = (5/16)cn². Level 2: (5/16)²cn².
- Total = cn²(1 + 5/16 + (5/16)² + …) — a geometric series with ratio 5/16 < 1, so it converges → **O(n²)**.
- GfG trick: if branches have unequal depth, assume every branch goes to the deepest level — this may overestimate, but it is a correct **upper bound**.

**Example 3 (my working):** `T(n) = 3T(n/4) + cn²` → level costs cn², (3/16)cn², (3/16)²cn², … → decreasing geometric → **O(n²)**.

### Method 3: Master theorem (see the "Master Theorem" topic)
For `T(n) = aT(n/b) + f(n)`, a ≥ 1, b > 1 (GfG):
| Case | Condition (f(n) = n^c) | Answer |
|---|---|---|
| 1 | c < log_b a | Θ(n^(log_b a)) |
| 2 | c = log_b a | Θ(n^c log n) |
| 3 | c > log_b a | Θ(f(n)) |
- Merge sort: a = 2, b = 2, c = 1 = log₂2 → case 2 → Θ(n log n). Binary search: a = 1, b = 2, c = 0 = log₂1 → case 2 → Θ(log n).
- Master theorem **cannot** solve T(n) = 3T(n−1) + 2 (it is not of the form n/b) → use substitution.

### Which method to use?
| Recurrence shape | Best method |
|---|---|
| T(n−1) style (subtract) | Substitution / iteration |
| aT(n/b) + n^c | Master theorem (fastest) |
| Unequal splits, or to "see" the cost | Recursion tree |
| Need a formal proof | Substitution with induction |

```
T(n) = 2T(n/2) + n        cost at this level

                 n                  -->  n
               /   \
            n/2     n/2             -->  2 x n/2 = n
           /   \   /   \
        n/4   n/4 n/4   n/4         -->  4 x n/4 = n
         ...        ...             -->  n

        T(1) T(1) ... T(1)          -->  n leaves

        levels = log2(n) + 1        total = n x log n  =>  O(n log n)
```

*Draw the tree, add up **one row at a time**, and the answer falls out. Every level costs
the same **n** here — the sub-problems halve but there are twice as many of them — and the
tree is **log2 n** levels deep because n must be halved that many times to reach 1. n per
level times log n levels gives **Θ(n log n)**, which is merge sort. The method generalises:
if the per-level cost **shrinks** going down, the root dominates and the answer is Θ(f(n));
if it **grows**, the leaves dominate and the answer is Θ(n^(log_b a)).*
Each level of the recursion tree costs n. There are log n levels.

### Exam tips
- Always show: recurrence → expansion or tree → closed form → big-O.
- Write the base case.
- Check your formula with n = 2 or 3.

### Common exam traps & quick MCQ facts
- Binary search recurrence → **T(n) = T(n/2) + 1 → O(log n)**.
- Merge sort → **T(n) = 2T(n/2) + n → O(n log n)**.
- Quick sort worst → **T(n) = T(n−1) + n → O(n²)**.
- Tower of Hanoi → **2ⁿ − 1** moves.
- T(n) = T(n−1) + 1 → **O(n)**; T(n) = 2T(n−1) + 1 → **O(2ⁿ)**.
- T(n) = T(√n) + 1 → **Θ(log log n)**.
- T(n) = 2T(n/2) + 1 → **O(n)** (tree traversal).
- Master theorem works only for **aT(n/b) + f(n)**, not for T(n−1) forms.
- Recursion-tree total = **sum of all level costs**; height for n/2 splits = **log₂ n**.
- Decreasing geometric level costs → answer is the **root's cost**.

### How to answer the previous questions
- **"Recurrence equation of binary search and solve it"** → show the recursive code → T(n) = T(n/2) + 1, T(1) = 1 → expand to T(n/2^k) + k → k = log₂ n → **O(log n)**; optionally confirm by master theorem case 2.
- **"Solve T(n) = 3T(n−1) + 2, T(1) = 1"** → Example B (add 1 trick or expansion) → **T(n) = 2·3^(n−1) − 1 = Θ(3ⁿ)**; verify with T(2) = 5, T(3) = 17.
- **Any other recurrence** → subtract form → expand (Examples C, D); divide form → master theorem or recursion tree (Examples 1–3).

*Source (GfG): recurrence-relations-a-complete-guide, how-to-solve-time-complexity-recurrence-relations-using-recursion-tree-method — https://www.geeksforgeeks.org/dsa/recurrence-relations-a-complete-guide/, https://www.geeksforgeeks.org/dsa/how-to-solve-time-complexity-recurrence-relations-using-recursion-tree-method/. The full solution of T(n)=3T(n−1)+2, the binary-search expansion and code, Examples C–E, the 3T(n/4)+n² tree, the method-choice table and the analogy are my working (not from GfG).*

**Previous Written questions:**
- **Recurrence equation of binary search and solve it.** *[Petrobangla Assistant Manager (IT) 16.09.2022 compact it 714 (ET: BUET)]*
- **Solve the recurrence relation: T(n) = 3T(n-1) + 2, T(1) = 1.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 915 (ET: N/A)]*

## NP-Hard, NP-Complete & Reduction (1, 1)

### The big idea in simple words
- Some problems are **easy to solve** (sorting 1 lakh numbers takes a blink). Some are **easy to check but seemingly hard to solve**: a completed Sudoku is checked in seconds, but solving a huge one may take ages.
- **Complexity classes** group problems by how hard they are to **solve** and to **verify** (GfG: resources measured are time and space).
- **Polynomial time** = O(nᵏ) (scales well, "efficient", "tractable"). **Exponential time** = O(kⁿ) (scales badly). (GfG)
- Example sizes (not from GfG): n = 50 → n³ = 125,000 steps; 2⁵⁰ ≈ 10¹⁵ steps. That is why polynomial vs exponential matters.

### Decision vs optimisation problems (GfG)
- **Decision problem:** answer is **yes/no**. "Is there a tour of cost ≤ 80?"
- **Optimisation problem:** find the best value. "What is the cheapest tour?"
- NP-completeness is defined **only for decision problems** (GfG): they are easier to compare, and an optimisation problem can be turned into decision questions (ask "≤ k?" for several k).

### Complexity classes
| Class | Meaning |
|---|---|
| **P** | Problems **solved** in polynomial time (efficient). Sorting, shortest path, MST. GfG: GCD, maximum matching, merge sort. |
| **NP** | Problems whose solution can be **verified in polynomial time** (or solved in polynomial time by a non-deterministic machine). GfG: "solutions might be hard to find but easy to verify". Examples: SAT, Hamiltonian path, graph colouring. |
| **Co-NP** | "No" answers can be verified in polynomial time (GfG examples: prime checking, integer factorisation). |
| **NP-Hard** | At least as hard as every problem in NP: **every NP problem reduces to it** in polynomial time. It **need not be in NP**. GfG examples: **Halting problem**, quantified Boolean formulas, "no Hamiltonian cycle". |
| **NP-Complete** | **In NP** and **NP-hard**. The hardest problems in NP. GfG examples: Hamiltonian cycle, satisfiability, vertex cover. |
- **NP-Complete = NP ∩ NP-Hard.** All NP-complete problems are NP-hard, but **not** all NP-hard problems are NP-complete.
- **P ⊆ NP** (if you can solve fast, you can verify fast — just solve it again). Whether **P = NP** is the most famous **open** problem (a Clay Millennium problem — not from GfG).
- If **any** NP-complete problem is solved in polynomial time, **every** NP problem can be (that would give P = NP; it is still open).
- NP stands for **Non-deterministic Polynomial**, **not** "Non-Polynomial" (classic trap).
- Examples: **SAT** (GfG: "the **first** NP-Complete problem proved by **Cook**"), Hamiltonian cycle, graph 3-colouring, subset sum, clique, vertex cover, 0/1 knapsack (decision). **Travelling Salesperson Problem (TSP)** is **NP-hard** (GfG TSP page: "an NP-hard problem with no known polynomial-time solution for the general case"); its decision version ("tour ≤ k?") is NP-complete (not from GfG).
- Sorting is in **P** (the odd MCQ "NP-class sorting" is a badly worded item; the key marks O(n²)).

### Verification example (why a problem is in NP) — my example
Subset sum: set {3, 34, 4, 12, 5, 2}, target 9. Is there a subset with sum 9?
- **Finding** it may need checking up to 2⁶ = 64 subsets (2ⁿ in general).
- **Verifying** a given answer {4, 5}: add 4 + 5 = 9 ✓ — that is O(n). Fast verification → **in NP**.

### Travelling Salesperson Problem (TSP) in detail (GfG)
- **Problem:** given an n×n cost matrix, start at city 0, visit **every city exactly once**, return to city 0 with **minimum total cost**.
- GfG example: cost = `[[0,10,15,20],[10,0,35,25],[15,35,0,30],[20,25,30,0]]` → answer **80**, route **0→2→3→1→0** (15 + 30 + 25 + 10).

All tours from city 0 (my check):
| Tour | Cost |
|---|---|
| 0-1-2-3-0 | 10+35+30+20 = 95 |
| 0-1-3-2-0 | 10+25+30+15 = **80** |
| 0-2-1-3-0 | 15+35+25+20 = 95 |
| 0-2-3-1-0 | 15+30+25+10 = **80** |
| 0-3-1-2-0 | 20+25+35+15 = 95 |
| 0-3-2-1-0 | 20+30+35+10 = 95 |

| TSP approach (GfG) | Time | Space |
|---|---|---|
| Brute force / DFS backtracking (all permutations) | **O(n!)** | O(n) |
| DP with bitmask (Held-Karp) | **O(n² · 2ⁿ)** | O(n · 2ⁿ) |
| Branch and bound / greedy / approximation | Faster in practice, approximation may not be optimal (not from GfG) | – |
- Even the DP is **exponential** → no known polynomial algorithm → NP-hard.

### Polynomial-time reduction: "A reduces to B"
- GfG: reduction is a transformation that lets an **existing algorithm solve a new problem** — convert the unknown problem into a known one. GfG example: by taking the **logarithm of edge weights**, a "maximum product path" type problem is reduced to a **shortest path** problem and solved with Dijkstra.
- **Meaning:** we can turn any instance of problem A into an instance of problem B **in polynomial time**, so an algorithm for B also solves A. Write `A ≤p B`.
- **Which is better/easier?** If **A reduces to B**, then **A is not harder than B**. B is at least as hard as A. If B has a fast (polynomial) algorithm then A also has one. So **A is the "better" (easier) problem**, and B is the harder one.
- Two directions to remember:
  - B is easy (in P) → **A is easy too**.
  - A is hard (NP-hard) → **B is hard too**. (This is how NP-hardness spreads.)
  - B is hard tells us **nothing** about A; A is easy tells us nothing about B.
- Use: to prove a new problem L is **NP-complete** (GfG steps): (1) show L is in NP, (2) take a **known NP-complete problem** and (3) **reduce it to L** in polynomial time; by **transitivity**, L is NP-complete.
- Also useful in coding: reduce a new problem to a library function that is already solved.

### Worked reduction examples (not from GfG)
1. **Hamiltonian cycle ≤p TSP:** given graph G with n vertices, build a complete graph where an edge of G costs 1 and a non-edge costs 2. G has a Hamiltonian cycle **iff** there is a tour of cost ≤ n. The building step is O(n²) → polynomial. So TSP is at least as hard as Hamiltonian cycle (NP-complete) → TSP is NP-hard.
2. **Independent set ≤p vertex cover:** S is an independent set **iff** V − S is a vertex cover. So "independent set of size ≥ k?" = "vertex cover of size ≤ n − k?".
3. **Sorting ≤ finding a convex hull** and similar textbook reductions show a lower bound passes from A to B.

### Relationship picture
```
   +-------------------- NP-Hard ---------------------+
   |   Halting problem, TSP (optimisation)             |
   |        +-------- NP-Complete --------+            |
   |        | SAT, Ham. cycle, vertex cover|           |
 +-|--------+------------------------------+--+        |
 | NP       |                              |  |        |
 |   +--------- P ---------+               |  |        |
 |   | sorting, MST, BFS   |               |  |        |
 |   +---------------------+               |  |        |
 +-----------------------------------------+--+--------+
   (picture assumes P != NP)
```

### Comparison table
| Point | P | NP | NP-Complete | NP-Hard |
|---|---|---|---|---|
| Solvable in poly time? | Yes | Unknown (yes if P = NP) | Not known | Not known (some never, e.g. Halting) |
| Verifiable in poly time? | Yes | **Yes** | Yes | Not necessarily |
| Must be decision problem? | Yes | Yes | Yes | **No** (can be optimisation) |
| In NP? | Yes | Yes | **Yes** | Not necessarily |
| Example | Sorting, Dijkstra | Subset sum | SAT, vertex cover | TSP optimisation, Halting |

### Why it matters
Helps decide whether to look for an exact fast algorithm (P) or use heuristics/approximation (NP-hard), e.g. greedy or branch and bound for TSP. GfG: knowing a problem is NP-complete gives you credibility when you propose an approximate approach instead of an exact fast one.

![An Euler diagram of complexity classes: P sits inside NP, NP-Complete is the overlap of NP and NP-Hard, and NP-Hard extends beyond NP](images/np-complete-classes-gfg.png)

*The standard picture, drawn on the assumption **P ≠ NP**. **P** = problems *solvable* in polynomial time. **NP** = problems whose answer can be *verified* in polynomial time — so P sits inside NP (if you can solve it fast you can certainly check it fast). **NP-Hard** = at least as hard as every problem in NP, and notice it **spills outside NP**, because an NP-hard problem need not even be verifiable quickly (the Halting problem is NP-hard but not in NP). **NP-Complete** is exactly the **overlap: in NP *and* NP-hard** — the hardest problems that are still verifiable, such as SAT, TSP (decision form), vertex cover and graph colouring. The practical consequence: find a polynomial algorithm for **any one** NP-complete problem and **P = NP** for all of them. Membership is proved by **reduction** — converting a known NP-complete problem into yours in polynomial time. (Diagram: GeeksforGeeks, "Introduction to NP-Completeness".)*
P sits inside NP. NP-complete problems are the overlap of NP and NP-hard.

### Common exam traps & quick MCQ facts
- NP = **Non-deterministic Polynomial**, not "non-polynomial".
- **P ⊆ NP**; P = NP is **unsolved**.
- NP-Complete = **NP ∩ NP-Hard**.
- First NP-complete problem → **SAT (Cook's theorem)**.
- TSP (optimisation) → **NP-hard**; TSP decision → NP-complete.
- Halting problem → **NP-hard but not in NP** (undecidable).
- Every NP-complete problem is NP-hard; converse is **false**.
- `A ≤p B` → B is **at least as hard** as A.
- To prove L NP-complete: L ∈ NP + reduce a **known NP-complete problem to L** (not L to it).
- TSP brute force **O(n!)**; Held-Karp DP **O(n²·2ⁿ)**.
- Sorting, MST, shortest path, GCD → class **P**.
- NP-completeness talks about **decision** problems.

### How to answer the previous questions
- **"Travelling Salesperson Problem is an example of —"** → **NP-hard** problem (no known polynomial algorithm; brute force O(n!), DP O(n²·2ⁿ)). If "NP-complete" is the only matching option, choose it (decision version).
- **"A reduces to B in polynomial time. Which is better and why?" (BUET)** → A ≤p B means any A instance converts to a B instance in poly time; so A is **no harder** than B — A is the "better/easier" problem; if B ∈ P then A ∈ P; if A is NP-hard then B is NP-hard; give the Hamiltonian-cycle → TSP example.

*Source (GfG): introduction-to-np-completeness, types-of-complexity-classes-p-np-conp-np-hard-and-np-complete, travelling-salesman-problem-using-dynamic-programming — https://www.geeksforgeeks.org/dsa/introduction-to-np-completeness/, https://www.geeksforgeeks.org/dsa/types-of-complexity-classes-p-np-conp-np-hard-and-np-complete/, https://www.geeksforgeeks.org/dsa/travelling-salesman-problem-using-dynamic-programming/. The "A reduces to B, which is better" explanation, the worked reductions, the subset-sum and tour tables, the ASCII picture, the comparison table and the Millennium-problem note are (not from GfG).*

**Previous MCQ questions:**
- **Travelling Salesperson Problem is an example of-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*

**Previous Written questions:**
- **A reduces to B Polynomial time. Which is better and why?** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 418 (ET: BUET)]*

## Radix Sort (0, 1)

### Idea
- GfG: "Radix Sort is a **linear sorting algorithm** (for fixed length digit counts) that sorts elements by processing them **digit by digit**."
- It is a **non-comparison** sort: it never asks "is a < b?". It sorts numbers **digit by digit**, from the **least significant digit (LSD)** to the most significant. Each digit pass uses a **stable** sort (usually **counting sort**), so the earlier order is kept for equal digits.
- Analogy (not from GfG): sorting a pile of exam scripts by roll number — first make 10 piles by the last digit, stack them, then make 10 piles by the tens digit, and so on. After the last pass the pile is in order.
- **Radix** = the **base** of the number system (10 for decimal, 2 for binary, 26 for letters).

### Steps
1. Find the number of digits `d` of the largest number (GfG `getMax()`).
2. For each digit place (units, tens, hundreds, …) do a stable sort by that digit (GfG `countSort()` with `exp = 1, 10, 100, …`).
3. After the last pass the array is sorted.
- Digit of x at place exp = **(x / exp) % 10**. Example: 768, exp = 10 → (768/10) % 10 = 76 % 10 = 6.

### Why must each pass be stable?
- In pass 2 (tens), 975 and 576 both have tens digit 7. Pass 1 already put 975 (units 5) before 576 (units 6). A stable pass keeps 975 before 576, so the units order is not lost.
- If the per-digit sort were **unstable**, the result after the last pass could be wrong. Counting sort is stable when we place elements **from right to left** using cumulative counts.

### Worked example 1 (from the question): `608, 5, 768, 298, 576, 975, 90, 80` (max has 3 digits → 3 passes)
| Pass | Sort by | Result |
|---|---|---|
| 1 | Units | 90, 80, 5, 975, 576, 608, 768, 298 |
| 2 | Tens | 5, 608, 768, 975, 576, 80, 90, 298 |
| 3 | Hundreds | **5, 80, 90, 298, 576, 608, 768, 975** |
- Check pass 1: units digits are 8,5,8,8,6,5,0,0. Order by digit: 0 → (90, 80); 5 → (5, 975); 6 → 576; 8 → (608, 768, 298). Equal digits keep input order (stable).
- Check pass 2 (tens digits of the pass-1 list: 9, 8, 0, 7, 7, 0, 6, 9): 0 → (5, 608); 6 → 768; 7 → (975, 576); 8 → 80; 9 → (90, 298).
- Check pass 3 (hundreds: treat 5, 80, 90 as 005, 080, 090): 0 → (5, 80, 90); 2 → 298; 5 → 576; 6 → 608; 7 → 768; 9 → 975.

**Bucket view of pass 1 (how to draw it in the answer script):**
| Bucket (digit) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| Items | 90, 80 | – | – | – | – | 5, 975 | 576 | – | 608, 768, 298 | – |
Collect buckets 0 → 9 in order to get the pass-1 list.

### Worked example 2 (GfG): `170, 45, 75, 90, 802, 24, 2, 66`
| Pass | Sort by | Result |
|---|---|---|
| 1 | Units | 170, 90, 802, 2, 24, 45, 75, 66 |
| 2 | Tens | 802, 2, 24, 45, 66, 170, 75, 90 |
| 3 | Hundreds | **2, 24, 45, 66, 75, 90, 170, 802** |
(Max = 802 has 3 digits → 3 passes. Pass rows 1–2 re-checked by me.)

### Worked example 3: strings (my example)
Sort `CAB, ABC, BCA, ACB` (fixed length 3, base 26), last letter first:
- By 3rd letter (stable): A (BCA), B (CAB, ACB), C (ABC) → **BCA, CAB, ACB, ABC**.
- By 2nd letter: A (CAB), B (ABC), C (BCA, ACB) → **CAB, ABC, BCA, ACB**.
- By 1st letter: A (ABC, ACB), B (BCA), C (CAB) → **ABC, ACB, BCA, CAB** ✓.

### Code (C, LSD radix sort with counting sort, following the GfG structure)
```c
#include <stdio.h>

int getMax(int a[], int n) {                 /* largest -> number of digits */
    int mx = a[0];
    for (int i = 1; i < n; i++) if (a[i] > mx) mx = a[i];
    return mx;
}

void countSort(int a[], int n, int exp) {    /* stable sort by one digit */
    int out[n], count[10] = {0};
    for (int i = 0; i < n; i++) count[(a[i] / exp) % 10]++;     /* frequency  */
    for (int d = 1; d < 10; d++) count[d] += count[d - 1];      /* cumulative */
    for (int i = n - 1; i >= 0; i--) {                          /* right->left = stable */
        int d = (a[i] / exp) % 10;
        out[--count[d]] = a[i];
    }
    for (int i = 0; i < n; i++) a[i] = out[i];
}

void radixSort(int a[], int n) {
    int m = getMax(a, n);
    for (int exp = 1; m / exp > 0; exp *= 10)  /* 1, 10, 100, ... */
        countSort(a, n, exp);
}

int main(void) {
    int a[] = {608, 5, 768, 298, 576, 975, 90, 80};
    radixSort(a, 8);
    for (int i = 0; i < 8; i++) printf("%d ", a[i]);  /* 5 80 90 298 576 608 768 975 */
    return 0;
}
```
- `count[]` has 10 slots because base b = 10. The loop runs d = 3 times for max 975.

### Complexity
| Metric | Value (GfG) |
|---|---|
| Time | **O(d · (n + b))** |
| Auxiliary space | **O(n + b)** |
- `d` = number of digits, `n` = items, `b` = base (10 for decimal). For fixed `d` it is **linear** O(n).
- Best = average = worst (no data-dependent branch) (not from GfG).
- **Stable.** Not in-place.
- Because it never compares two items, the `n log n` lower bound of comparison sorts does not apply.
- Example count: n = 8, d = 3, b = 10 → about 3 × (8 + 10) = 54 basic steps.

### LSD vs MSD radix sort (not from GfG)
| Point | LSD (least significant digit first) | MSD (most significant digit first) |
|---|---|---|
| Order of passes | Right → left | Left → right |
| Method | Iterative, one stable pass per digit | Recursive on each bucket |
| Good for | Fixed-length integers | Strings of varying length, lexicographic order |

### Radix vs counting vs comparison sorts (not from GfG)
| Sort | Time | Space | Stable | Comparison? |
|---|---|---|---|---|
| **Radix** | O(d(n + b)) | O(n + b) | Yes | No |
| Counting | O(n + k), k = range | O(n + k) | Yes | No |
| Bucket | O(n + k) average | O(n + k) | Yes (usually) | No |
| Merge | O(n log n) | O(n) | Yes | Yes |
| Quick | O(n log n) avg, O(n²) worst | O(log n) | No | Yes |
- Counting sort alone needs an array as big as the **range** (0..975 → 976 slots); radix uses only 10 slots per pass.

### Good and bad (GfG)
- Good: linear time for fixed-length integers/strings, efficient for large datasets, often faster than quick/merge, no element comparisons.
- Bad: needs fixed-length keys, depends on digit/character representation, extra memory for buckets and temporary arrays, less efficient for small datasets or few digits; awkward for floats and negative numbers (not from GfG).
- Uses: sorting large sets of integers, fixed-length strings, dates, phone numbers, card-sorting machines historically (not from GfG).

![Radix sort first pass on 170, 45, 75, 90, 802, 24, 2, 66: sorting by the units digit produces 170, 90, 802, 2, 24, 45, 75, 66](images/radix-sort-gfg.png)

*The **first pass only**, sorting by the **units digit** (the underlined one). Read the output: 170 and 90 come first (digit 0), then 802 and 2 (digit 2), then 24, then 45 and 75 (digit 5), then 66. Two things make this work. First, radix sort goes **right to left, least significant digit first** — doing it the other way round breaks. Second, each pass must be **stable**, which is why **counting sort** is used inside: when 802 and 2 tie on their units digit, their earlier relative order must survive, or the work of the previous passes is destroyed. With **d digits and n numbers** the cost is **O(d·(n + k))**, usually written **O(nk)** — linear, because radix sort **never compares two numbers**, which is how it escapes the O(n log n) comparison-sort bound. The price is **O(n + k) extra space**. (Diagram: GeeksforGeeks, "Radix Sort".)*
One stable pass per digit place, from the right to the left.

### Common exam traps & quick MCQ facts
- Radix sort is a **non-comparison**, **stable**, **not in-place** sort.
- Time **O(d·(n + b))**; space **O(n + b)**.
- Number of passes = **number of digits of the largest number**.
- LSD radix sort starts from the **units (rightmost) digit**.
- The inner sort must be **stable** — usually **counting sort**.
- Digit at place exp = **(x / exp) % 10**.
- It beats the **Ω(n log n)** comparison lower bound because it does not compare.
- Short numbers are padded with leading zeros (5 = 005).
- Radix = **base** of the number system.
- Poor choice for small arrays or very long keys.

### How to answer the previous questions
- **"Sort 608, 5, 768, 298, 576, 975, 90, 80 with radix sort" (BUET)** → state max = 975 (3 digits → 3 passes) → draw the bucket table for each pass (units, tens, hundreds) → write the list after each pass → final **5, 80, 90, 298, 576, 608, 768, 975** → add time O(d(n + b)), stable, non-comparison.

*Source (GfG): radix-sort — https://www.geeksforgeeks.org/dsa/radix-sort/. The trace for the exam array, the bucket table, the string example, the C program layout, LSD vs MSD and the comparison table are worked out by me (not from GfG).*

**Previous Written questions:**
- **Sorting the value with radix sort: 608, 5, 768, 298, 576, 975, 90, 80** *[DESCO Assistant Engineer (CSE) 2019 compact it 1117-1118 (ET: BUET)]*

## Master Theorem (Solving Divide & Conquer Recurrences) (0, 0)

**Why it may come:** the paper already asks for the merge sort recurrence `T(n) = 2T(n/2) + n` and to "solve the recurrence". The Master theorem is the fastest way to solve such divide-and-conquer recurrences.

### What is the Master theorem? (simple first)
- A **ready-made formula** that gives the Θ answer of a divide-and-conquer recurrence **without drawing a tree or doing induction**.
- GfG: "The master method is mainly derived from the **recurrence tree method**." It compares the work at the **leaves** with the work at the **root**; whichever dominates decides the answer.
- Analogy (not from GfG): a company where every manager splits the job among `a` juniors, each getting `1/b` of the work, and the manager also spends `f(n)` time coordinating. Is the total cost driven by the juniors at the bottom (leaves), by the top boss (root), or equally by every level?

### Form
`T(n) = a·T(n/b) + f(n)`, with `a ≥ 1`, `b > 1`. Compare `f(n)` with `n^(log_b a)`.

| Symbol (GfG) | Meaning | Merge sort value |
|---|---|---|
| n | Problem size | n |
| **a** | Number of sub-problems (recursive calls), a ≥ 1 | 2 |
| **b** | Factor by which size shrinks (each sub-problem is n/b), b > 1 | 2 |
| **f(n)** | Work done outside the recursive calls (divide + combine) | n (merge) |
| n^(log_b a) | Total work at the leaves ("watershed" function) | n¹ = n |
| log_b n | Height of the recursion tree | log₂ n |

### Three cases (GfG form, `c` is the power of n in f(n))
| Case | Condition | Result |
|---|---|---|
| 1 | `f(n) = O(n^c)` with `c < log_b a` (the leaves dominate) | `T(n) = Θ(n^(log_b a))` |
| 2 | `f(n) = Θ(n^c)` with `c = log_b a` (balanced) | `T(n) = Θ(n^c · log n)` |
| 3 | `f(n) = Ω(n^c)` with `c > log_b a` (the root dominates) | `T(n) = Θ(f(n))` |
(For case 3 a regularity condition `a·f(n/b) ≤ k·f(n)`, `k<1` is also required — GfG's master-theorem page states it as `a·f(n/b) ≤ c·f(n)` for some constant c < 1.)

**Formal version (GfG master-theorem page):**
- Case 1: f(n) = O(n^(log_b a − ε)) for some ε > 0 → Θ(n^(log_b a)).
- Case 2: f(n) = Θ(n^(log_b a) · logᵏ n), k ≥ 0 → **Θ(n^(log_b a) · log^(k+1) n)**. (With k = 0 this is the simple "× log n" rule.)
- Case 3: f(n) = Ω(n^(log_b a + ε)) and regularity holds → Θ(f(n)).

**Shortcut "a vs bᵏ" form** (when f(n) = Θ(nᵏ)) — used by GfG in its examples:
| Compare | Case | Answer |
|---|---|---|
| a > bᵏ | 1 | Θ(n^(log_b a)) |
| a = bᵏ | 2 | Θ(nᵏ log n) |
| a < bᵏ | 3 | Θ(nᵏ) |

### Steps to use it in an exam
1. Read a, b and f(n). 2. Compute `n^(log_b a)`. 3. Compare with f(n). 4. Pick the case. 5. Write Θ.

### Examples
| Recurrence | a, b, f(n) | log_b a | Case | Answer |
|---|---|---|---|---|
| Merge sort `2T(n/2) + n` | 2, 2, n | 1 | 2 (c = 1) | **Θ(n log n)** |
| Binary search `T(n/2) + 1` | 1, 2, 1 | 0 | 2 (c = 0) | **Θ(log n)** |
| Strassen `7T(n/2) + n²` | 7, 2, n² | 2.81 | 1 (c = 2 < 2.81) | **Θ(n^2.81)** |
| Naive matrix D&C `8T(n/2) + n²` | 8, 2, n² | 3 | 1 | Θ(n³) |
| `T(n) = 2T(n/2) + n²` | 2, 2, n² | 1 | 3 (c = 2 > 1) | Θ(n²) |
| GfG: `3T(n/2) + n²` | 3, 2, n² | 1.58 | 3 (a = 3 < bᵏ = 4) | **Θ(n²)** |
| `4T(n/2) + n` | 4, 2, n | 2 | 1 | Θ(n²) |
| `4T(n/2) + n²` | 4, 2, n² | 2 | 2 | Θ(n² log n) |
| `4T(n/2) + n³` | 4, 2, n³ | 2 | 3 | Θ(n³) |
| `9T(n/3) + n` | 9, 3, n | 2 | 1 | Θ(n²) |
| `T(2n/3) + 1` | 1, 3/2, 1 | 0 | 2 | Θ(log n) |
| Tree traversal `2T(n/2) + 1` | 2, 2, 1 | 1 | 1 | Θ(n) |
| Karatsuba `3T(n/2) + n` | 3, 2, n | 1.58 | 1 | Θ(n^1.58) |
(Rows after the first five, except the GfG row, are my working — not from GfG.)

### Fully worked examples (exam style)
**Example 1 — Merge sort `T(n) = 2T(n/2) + n`:**
- a = 2, b = 2, f(n) = n. n^(log₂2) = n¹ = n.
- f(n) = n = Θ(n^(log_b a)) → **Case 2** → T(n) = Θ(n log n).

**Example 2 — `T(n) = 9T(n/3) + n`:**
- a = 9, b = 3 → log₃9 = 2 → n^(log_b a) = n².
- f(n) = n = O(n^(2 − ε)) with ε = 1 → **Case 1** → Θ(n²). (Leaves: 9 branches each level beat the linear root work.)

**Example 3 — `T(n) = 3T(n/4) + n log n`:**
- log₄3 ≈ 0.79 → n^0.79. f(n) = n log n = Ω(n^(0.79 + ε)) → **Case 3** candidate.
- Regularity: a·f(n/b) = 3(n/4)log(n/4) ≤ (3/4)·n log n → c = 3/4 < 1 ✓ → **Θ(n log n)**.

**Example 4 — case 2 with a log factor (formal case 2, k = 1):** `T(n) = 2T(n/2) + n log n`
- n^(log_b a) = n; f(n) = n · log¹n → k = 1 → Θ(n log² n) (my working using GfG's formal case 2).

### Why the cases work (recursion-tree view)
```
level 0:            f(n)                       <- root work
level 1:     a  x  f(n/b)
level 2:     a^2 x f(n/b^2)
  ...         (height = log_b n)
leaves:  a^(log_b n) = n^(log_b a) leaves      <- leaf work
```
- If level costs **grow** downward → leaves dominate → Case 1.
- If every level costs the **same** → (cost per level) × (log n levels) → Case 2.
- If level costs **shrink** downward → the root dominates → Case 3.

### Advanced master theorem (GfG) — for `T(n) = aT(n/b) + Θ(nᵏ logᵖ n)`
| Condition | Sub-case | Answer |
|---|---|---|
| a > bᵏ | – | Θ(n^(log_b a)) |
| a = bᵏ | p > −1 | Θ(n^(log_b a) · log^(p+1) n) |
| a = bᵏ | p = −1 | Θ(n^(log_b a) · log log n) |
| a = bᵏ | p < −1 | Θ(n^(log_b a)) |
| a < bᵏ | p ≥ 0 | Θ(nᵏ logᵖ n) |
| a < bᵏ | p < 0 | Θ(nᵏ) |
- Example (my working): `2T(n/2) + n/log n` → a = 2 = 2¹, p = −1 → Θ(n log log n). The plain 3-case theorem cannot solve this one.

### Not solvable by the Master theorem
- `T(n) = T(n−1) + n` (not `n/b`). Use substitution or a recursion tree (result O(n²)).
- `T(n) = 3T(n−1) + 2` (subtract, not divide).
- When `f(n)` is not a polynomial (like n/log n) the plain theorem may fail.
- GfG limitations: T(n) not monotonic (e.g. T(n) = sin n); f(n) not polynomial, e.g. **`2T(n/2) + 2ⁿ`**.
- `a` not a constant (e.g. `2ⁿ T(n/2) + nⁿ`), or `a < 1` (e.g. `0.5T(n/2) + n`) (not from GfG).
- Unequal splits like `T(n/3) + T(2n/3) + n` → use a recursion tree (answer Θ(n log n)) (not from GfG).

### Master theorem vs other methods
| Method | Strength | Weakness |
|---|---|---|
| **Master theorem** | Fastest, mechanical | Only aT(n/b) + f(n) forms |
| Substitution | Works for any form, gives a proof | Needs a good guess |
| Recursion tree | Visual, handles unequal splits | Summation can be messy |

For **T(n) = a·T(n/b) + f(n)** with a ≥ 1 and b > 1, first compute the **watershed**
**n^(log_b a)** — the total work done by the leaves — and then compare f(n), the work done
outside the recursive calls, against it:

| Case | Condition | Who wins | Answer | Example |
|---|---|---|---|---|
| **1** | f(n) is **polynomially smaller** than n^(log_b a) | the **leaves** | **Θ(n^(log_b a))** | T(n) = 8T(n/2) + n² → Θ(n³) |
| **2** | f(n) is **the same order** as n^(log_b a) | **a tie — every level costs the same** | **Θ(f(n)·log n)** | T(n) = 2T(n/2) + n → Θ(n log n) *(merge sort)* |
| **3** | f(n) is **polynomially bigger** (and regular) | the **root** | **Θ(f(n))** | T(n) = 2T(n/2) + n² → Θ(n²) |

**Shortcut to remember:** compare **leaf work n^(log_b a)** with **root work f(n)**; the
**bigger one is the answer**, and if they are **equal, multiply by log n**. Binary search is
T(n) = T(n/2) + 1, so a = 1, b = 2, n^(log₂ 1) = n⁰ = 1, a tie — case 2 — giving **Θ(log n)**.
The bigger of the "leaf work" and the "root work" decides the answer. If equal, multiply by log n.

### Common exam traps & quick MCQ facts
- Applies only to `aT(n/b) + f(n)` with **a ≥ 1, b > 1**.
- Merge sort → **case 2 → Θ(n log n)**; binary search → **case 2 → Θ(log n)**.
- Strassen `7T(n/2) + n²` → **Θ(n^log₂7) ≈ Θ(n^2.81)**.
- The comparison function is **n^(log_b a)** (number of leaves).
- Case 3 needs the **regularity condition** a·f(n/b) ≤ c·f(n), c < 1.
- `T(n) = T(n−1) + …` → **cannot** use master theorem.
- Case 1 = leaves dominate; Case 3 = root dominates; Case 2 = every level equal → extra **log n**.
- log₂ 3 ≈ **1.58**, log₂ 7 ≈ **2.81**, log₃ 9 = 2, log₄ 2 = 0.5.
- Master theorem is derived from the **recursion tree** method (GfG).
- The gap between f(n) and n^(log_b a) must be **polynomial** (n^ε) for cases 1 and 3.

### How to answer the previous questions
- No question has been asked by name yet. If asked **"Solve the merge sort recurrence T(n) = 2T(n/2) + n using the master method"** → write the form, a = 2, b = 2, f(n) = n, n^(log₂2) = n, equal → case 2 → Θ(n log n).
- **"Solve binary search recurrence"** → a = 1, b = 2, f(n) = 1 = n⁰ = n^(log₂1) → case 2 → Θ(log n).
- **"Can the master theorem solve T(n) = 3T(n−1) + 2?"** → No (subtracting form); use substitution → Θ(3ⁿ).
- **"Time of Strassen's algorithm"** → 7T(n/2) + n² → case 1 → Θ(n^2.81).

*Source (GfG): recurrence-relations-a-complete-guide, advanced-master-theorem-for-divide-and-conquer-recurrences, analysis-algorithm-set-4-master-method-solving-recurrences (that page only introduces the three methods) — https://www.geeksforgeeks.org/dsa/recurrence-relations-a-complete-guide/, https://www.geeksforgeeks.org/dsa/advanced-master-theorem-for-divide-and-conquer-recurrences/. The examples table rows marked "my working", the fully worked Examples 2–4, the analogy, the tree sketch and the extra limitations are (not from GfG).*

## 0/1 Knapsack & Longest Common Subsequence (Classic DP) (0, 0)

**Why it may come:** the paper asks "Write the name of the algorithm: knapsack", "Greedy vs DP" and Fibonacci DP. The next classic DP problems are 0/1 knapsack and LCS.

### Big picture — why these two are "classic DP"
- Both problems have the two DP properties:
  - **Optimal substructure** — the best answer for the full problem is built from best answers of smaller problems.
  - **Overlapping subproblems** — plain recursion solves the same small problem again and again.
- So both go the same road: **plain recursion (exponential) → memoization (top-down) → tabulation (bottom-up) → space-optimised table**.
- Simple analogy (not from GfG): packing a travel bag with a weight limit (knapsack) and finding the longest common "story line" in two versions of a document (LCS, as `diff` does).

---

### Part A — 0/1 Knapsack

#### Definition (GfG)
- You have `n` items. Item `i` has value `val[i]` and weight `wt[i]`. The bag (knapsack) has capacity `W`.
- Pick items so that the **total weight ≤ W** and the **total value is maximum**.
- **0/1** means each item is either **taken whole (1) or left (0)**. No fractions, no taking the same item twice.
- GfG example: W = 4, val = [1, 2, 3], wt = [4, 5, 1] → answer **3** (take only the item of weight 1, value 3).

#### Symbols
| Symbol | Meaning |
|---|---|
| n | number of items |
| W | capacity of the knapsack |
| val[i], wt[i] | value and weight of item i |
| dp[i][j] | best value using the **first i items** with capacity **j** |

#### The recursive choice (the heart of the problem)
For the last item there are only two choices:
1. **Skip it** → `knap(W, n−1)`.
2. **Take it** (only if `wt[n−1] ≤ W`) → `val[n−1] + knap(W − wt[n−1], n−1)`.
- Answer = maximum of the two. Base case: `n = 0` or `W = 0` → 0.
- `knap(W, n) = max( val[n−1] + knap(W − wt[n−1], n−1),  knap(W, n−1) )`.

#### Tabulation recurrence (GfG)
- `dp[0][j] = 0` and `dp[i][0] = 0`.
- If item i does **not fit** (`wt[i−1] > j`): `dp[i][j] = dp[i−1][j]`.
- If it **fits**: `dp[i][j] = max( dp[i−1][j],  val[i−1] + dp[i−1][j − wt[i−1]] )`.
- Final answer = `dp[n][W]`.

#### Step-by-step algorithm (bottom-up)
1. Make a table of `(n+1)` rows and `(W+1)` columns, fill row 0 and column 0 with 0.
2. For each item `i = 1..n`, for each capacity `j = 1..W`, apply the recurrence above.
3. Read the answer in the bottom-right cell `dp[n][W]`.
4. (To know **which** items) trace back: if `dp[i][j] ≠ dp[i−1][j]`, item i was taken → `j = j − wt[i−1]`; move to row i−1.

#### Worked example 1 (my working, not from GfG)
Items: wt = [1, 3, 4, 5], val = [1, 4, 5, 7], **W = 7**.

| i (item: wt, val) | j=0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| 0 (none) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 (1, 1) | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 2 (3, 4) | 0 | 1 | 1 | 4 | 5 | 5 | 5 | 5 |
| 3 (4, 5) | 0 | 1 | 1 | 4 | 5 | 6 | 6 | **9** |
| 4 (5, 7) | 0 | 1 | 1 | 4 | 5 | 7 | 8 | **9** |

- Sample cell: `dp[3][7] = max(dp[2][7] = 5, 5 + dp[2][3] = 5 + 4 = 9) = 9`.
- Answer **9**. Trace back: dp[4][7] = dp[3][7] → item 4 not taken; dp[3][7] ≠ dp[2][7] → item 3 taken, j = 3; dp[2][3] ≠ dp[1][3] → item 2 taken, j = 0. Items {wt 3, wt 4} → value 4 + 5 = 9.

#### Worked example 2 — why greedy fails for 0/1 (my working)
- Same items. Value/weight ratios: 1, 1.33, 1.25, **1.4**.
- Greedy-by-ratio takes wt 5 (val 7) first, capacity left 2 → takes wt 1 (val 1) → total **8**.
- DP gives **9**. So **greedy is not optimal for 0/1 knapsack**; it is optimal only for the **fractional** knapsack.

#### Worked example 3 — GfG example
- W = 4, val = [1, 2, 3], wt = [4, 5, 1]. Item 2 (wt 5) never fits. Item 1 (wt 4, val 1) or item 3 (wt 1, val 3) — both together weigh 5 > 4. Best = **3**.

#### Code — space-optimised (GfG "expected solution", C++)
```cpp
int knapsack(int W, vector<int> &val, vector<int> &wt) {
    vector<int> dp(W + 1, 0);                 // dp[j] = best value with capacity j
    for (int i = 1; i <= wt.size(); i++) {    // take items one by one
        for (int j = W; j >= wt[i - 1]; j--) {   // go BACKWARDS over capacity
            dp[j] = max(dp[j], dp[j - wt[i - 1]] + val[i - 1]);  // skip vs take
        }
    }
    return dp[W];
}
```
- Line 2: a single 1-D array of size W+1 replaces the 2-D table.
- Line 4: loop runs from W down to wt — **right to left** so `dp[j − wt]` still holds the **previous row's** value (each item used at most once).
- Line 5: `max(skip, take)`.
- For example 1 the function returns **9**.
- Trap (not from GfG): looping **left to right** lets the same item be used many times — that solves the **unbounded** knapsack instead.

#### Complexity of every approach (GfG)
| Approach | Time | Space |
|---|---|---|
| Plain recursion | O(2ⁿ) | O(n) (call stack) |
| Memoization (top-down) | O(n·W) | O(n·W) |
| Tabulation (bottom-up) | O(n·W) | O(n·W) |
| Space-optimised (1-D array, loop capacity backwards) | O(n·W) | **O(W)** |
- O(n·W) is called **pseudo-polynomial** — it depends on the numeric value W, not on the input size; 0/1 knapsack (decision form) is **NP-complete** (not from GfG).

#### Knapsack variants
| Variant | Rule | Method |
|---|---|---|
| **0/1 knapsack** | each item whole or not, once | **DP** |
| **Fractional knapsack** | can take a fraction of an item | **Greedy** by value/weight ratio, O(n log n) |
| Unbounded knapsack | each item may be taken any number of times | DP, forward capacity loop (not from GfG) |
| Subset sum | is there a subset with sum exactly S? | Same DP table with true/false (not from GfG) |

---

### Part B — Longest Common Subsequence (LCS)

#### Definitions (GfG)
- **Subsequence:** delete zero or more characters **without changing the order** of the rest. Characters need **not** be next to each other. "ACE" is a subsequence of "ABCDE".
- **Substring:** characters must be **next to each other** (contiguous). "BCD" is a substring of "ABCDE"; "ACE" is not.
- A string of length n has **2ⁿ** subsequences (each character in or out).
- **LCS** = the longest subsequence present in **both** strings.

| Input | LCS | Length |
|---|---|---|
| "ABC", "ACD" | "AC" | 2 |
| "AGGTAB", "GXTXAYB" | "GTAB" | 4 |
| "ABC", "CBA" | "A" or "B" or "C" | 1 |
| "ABCDGH", "AEDFHR" | "ADH" | 3 |

#### Recurrence (compare the last characters)
- If either string is empty → 0.
- **Match** (`s1[i−1] == s2[j−1]`): `dp[i][j] = dp[i−1][j−1] + 1` (go diagonal, add 1).
- **No match**: `dp[i][j] = max(dp[i−1][j], dp[i][j−1])` (drop one char from either string, keep the better).
- GfG trace: `LCS("ABX","ACX") = 1 + LCS("AB","AC")`; `LCS("AB","AC") = max(LCS("A","AC"), LCS("AB","A"))` → result 2.

#### Step-by-step (bottom-up)
1. Table of size `(m+1) × (n+1)`; row 0 and column 0 = 0.
2. Fill row by row using the recurrence.
3. `dp[m][n]` = length of the LCS.
4. **To print the LCS**, start at `dp[m][n]`: if the characters match, take the character and move **diagonally**; else move to the **larger** of the upper / left cell. Reverse the collected characters at the end.

#### Worked example (my working, not from GfG): X = "ABCB", Y = "BDCB"
| | Ø | B | D | C | B |
|---|---|---|---|---|---|
| **Ø** | 0 | 0 | 0 | 0 | 0 |
| **A** | 0 | 0 | 0 | 0 | 0 |
| **B** | 0 | **1** | 1 | 1 | 1 |
| **C** | 0 | 1 | 1 | **2** | 2 |
| **B** | 0 | 1 | 1 | 2 | **3** |
- Bottom-right = **3**. Trace back: B=B (diagonal) → C=C (diagonal) → … → B=B. Collected backwards "BCB" → LCS = **"BCB"**.

#### GfG filled table: X = "MZJAWXU", Y = "XMJYAZU" → LCS = **"MJAU"** (length 4)
- Trace back from the bottom-right cell following the matches M, J, A, U.

#### Code — tabulation (GfG, Python)
```python
def lcs(S1, S2):
    m = len(S1)
    n = len(S2)
    dp = [[0] * (n + 1) for x in range(m + 1)]   # (m+1) x (n+1) table of 0s
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if S1[i - 1] == S2[j - 1]:            # characters match
                dp[i][j] = dp[i - 1][j - 1] + 1   # diagonal + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])  # best of up / left
    return dp[m][n]

print(lcs("AGGTAB", "GXTXAYB"))   # Output: 4
```
- Printing version (GfG) outputs: `LCS of AGGTAB and GXTXAYB is GTAB`.

#### Complexity (GfG)
| Approach | Time | Space |
|---|---|---|
| Naive recursion | O(2^min(m,n)) | O(min(m,n)) |
| Memoization | O(m·n) | O(m·n) |
| Tabulation | O(m·n) | O(m·n) |
| Space-optimised (one 1-D row + `prev` diagonal variable) | O(m·n) | **O(n)** |

#### Applications (GfG)
- `diff` utility (find differences between two files), **Git** / version control (track changes), detecting additions, deletions, modifications.
- DNA / protein sequence comparison (not from GfG).
- Related problems: printing LCS, **edit distance**, LCS of 3 strings, longest common **substring**, longest palindromic subsequence, shortest common supersequence, minimum insertions/deletions.

---

### Knapsack vs LCS vs Fibonacci (comparison)
| Point | 0/1 Knapsack | LCS | Fibonacci DP |
|---|---|---|---|
| State | (item i, capacity j) | (prefix i of s1, prefix j of s2) | n |
| Table | (n+1) × (W+1) | (m+1) × (n+1) | 1-D |
| Choice per cell | skip vs take | match → diagonal, else max(up, left) | f(n−1) + f(n−2) |
| Time | O(n·W) | O(m·n) | O(n) |
| Best space | O(W) | O(n) | O(1) |
| Naive recursion | O(2ⁿ) | O(2^min(m,n)) | O(2ⁿ) |

![Recursion tree for 0/1 knapsack with weights {1,1,1}, capacity 2 and values {10,20,30}: every node K(items, capacity) branches into a choose branch and a not-choose branch, and identical states such as K(1,1) and K(0,0) recur in several places](images/knapsack-gfg.webp)

*The decision above, drawn out for `wt[] = {1,1,1}`, `W = 2`, `val[] = {10,20,30}`. At every node **K(remaining items, remaining capacity)** there are exactly **two branches — take the item (green tick) or skip it (red cross)** — and "take" is only allowed while the weight still fits. That is what **0/1** means: an item goes in whole or not at all, unlike fractional knapsack, which is why greedy by value/weight fails here and DP is required. Now look at the repeats: **K(1,1) appears twice and K(0,0) and K(0,1) three times each**. Plain recursion recomputes every one — **O(2^n)**. Caching each state once, by the pair (item, capacity), reduces it to the **O(n·W)** table with **O(n·W)** space that the formula above fills. (Diagram: GeeksforGeeks, "0/1 Knapsack Problem".)*
For each item you choose the better of "skip" and "take".

![Recursion tree for the longest common subsequence of AXYT and AYZX: each node branches by skipping the last character of S1 or of S2, and the state L(AXY, AYZ) appears twice](images/lcs-gfg.webp)

*LCS of **"AXYT"** and **"AYZX"**, worked as recursion. The last characters T and X **do not match**, so the answer is the better of two sub-problems — **drop the last character of S1** or **drop the last character of S2** — which is exactly the `max(up, left)` rule above. (When the last characters *do* match, you instead drop both and add 1 — the diagonal move.) The highlighted boxes show **L("AXY", "AYZ") computed twice** on different paths: the **overlapping sub-problems** that make plain recursion **O(2^n)** and make DP worth it. Filling the (m+1) x (n+1) table instead gives **O(m·n)** time and space, with `dp[m][n]` as the LCS length. Remember the distinction: a **subsequence** keeps order but allows gaps, unlike a substring, which must be contiguous. (Diagram: GeeksforGeeks, "Longest Common Subsequence".)*
LCS: a match moves diagonally and adds 1; a mismatch copies the larger neighbour.

### Advantages / disadvantages of the DP approach
- Advantages: turns O(2ⁿ) into polynomial (or pseudo-polynomial) time; always gives the **optimal** answer; the table also lets you **reconstruct** the chosen items / the LCS string.
- Disadvantages: needs O(n·W) or O(m·n) memory (unless optimised); knapsack DP becomes slow when W is huge; space-optimised versions lose the ability to trace back the actual answer (not from GfG).
- GfG on bottom-up vs top-down: bottom-up is simple and predictable but fills the whole table; top-down solves only the needed subproblems but has recursion overhead.

### Common exam traps & quick MCQ facts
- 0/1 knapsack → **Dynamic Programming**; fractional knapsack → **Greedy**.
- 0/1 knapsack DP time = **O(n·W)** (pseudo-polynomial); space-optimised = **O(W)**.
- Space-optimised knapsack loops capacity **from W down to wt** (backwards).
- Naive recursive knapsack = **O(2ⁿ)**.
- LCS DP time = **O(m·n)**; naive = **O(2^min(m,n))**.
- A string of length n has **2ⁿ** subsequences.
- **Subsequence ≠ substring**: subsequence need not be contiguous.
- LCS("AGGTAB", "GXTXAYB") = **"GTAB"**, length **4** (most quoted example).
- LCS match rule = **diagonal + 1**; mismatch = **max(up, left)**.
- LCS is used by the **diff** utility and **Git**.
- Both problems show **optimal substructure + overlapping subproblems**.
- LCS may not be unique ("ABC" vs "CBA" has three LCS of length 1), but its **length** is unique.

### How to answer the previous questions
- No question has been asked on these by name yet. Likely patterns:
- **"Write the name of the algorithm: knapsack / which technique solves 0/1 knapsack?"** → Dynamic Programming (fractional → Greedy); give the recurrence `max(skip, take)` and O(n·W).
- **"Solve this 0/1 knapsack instance"** → draw the `(n+1) × (W+1)` table as in worked example 1, fill row by row, answer = bottom-right cell, then trace back to list the items.
- **"Why does greedy fail for 0/1 knapsack?"** → show the ratio counter-example (greedy 8, DP 9).
- **"Find the LCS of two strings / its length"** → draw the `(m+1) × (n+1)` table, apply match/mismatch rule, trace back for the string.
- **"Subsequence vs substring"** → contiguous or not; 2ⁿ subsequences.
- **"Time complexity of LCS / knapsack"** → O(m·n) / O(n·W); naive versions exponential.

*Source (GfG): 0-1-knapsack-problem-dp-10, longest-common-subsequence-dp-4, printing-longest-common-subsequence — https://www.geeksforgeeks.org/dsa/0-1-knapsack-problem-dp-10/, https://www.geeksforgeeks.org/dsa/longest-common-subsequence-dp-4/, https://www.geeksforgeeks.org/dsa/printing-longest-common-subsequence/. Worked examples 1–2, the "ABCB/BDCB" table, the analogy, variants marked and the NP-complete remark are (not from GfG).*

## Backtracking (N-Queens, Sudoku, Rat in a Maze) (0, 0)

**Why it may come:** the paper has the design paradigms question ("which algorithm cannot be designed without recursion?"). Backtracking is the next standard paradigm after greedy and DP.

### Definition
- **Simple:** try a choice; if it leads to a dead end, **go back one step and try the next choice** — like walking in a maze and returning to the last junction when you hit a wall.
- **GfG:** "Backtracking is a problem-solving algorithmic technique that involves finding a solution **incrementally** by trying different options and **undoing them if they lead to a dead end**."
- Backtracking builds a solution **step by step**. If a partial choice leads to a **dead end**, it **undoes** (backtracks) and tries another choice.
- It is almost always written with **recursion**: the recursion stack remembers where to come back to.

### General steps (GfG)
1. **Choose** — pick an option that may lead toward a solution.
2. **Explore** — move forward recursively with this choice.
3. **Check validity** — if the state breaks a rule (a constraint), **undo** the choice and try the next option.
4. **Repeat** — until a solution is found or all possibilities are tried.

Short form: 1. Pick a starting choice. 2. Extend it with the next choice. 3. If it is a full valid solution, return it. 4. If it breaks a rule, **undo** and try the next option. 5. Stop when a solution is found or all options are tried.

### General template (pseudocode, not from GfG)
```
solve(state):
    if state is a complete solution:
        record / print it
        return true
    for each choice c available in state:
        if isValid(state, c):          // pruning check
            apply c to state           // CHOOSE
            if solve(state): return true   // EXPLORE (remove this line to find ALL solutions)
            undo c from state          // UNCHOOSE = backtrack
    return false                       // dead end
```
- The pair **apply → recurse → undo** is the signature of backtracking.

### State-space tree (not from GfG)
- Every possible sequence of choices forms a tree: root = empty solution, each level = one decision, leaves = full candidates.
- Backtracking is a **DFS** on this tree. When a node fails `isValid`, its **whole subtree is pruned** (never visited).
- A node that can still lead to a solution is called **promising**; a node that cannot is **non-promising**.

### Types of backtracking problems (not from GfG)
| Type | Question asked | Example |
|---|---|---|
| Decision | Is there **any** solution? | Can this Sudoku be solved? |
| Optimization | Which is the **best** solution? | Longest path in a maze |
| Enumeration | List **all** solutions | All 92 solutions of 8-Queens, all permutations |

### Backtracking vs brute force
- Brute force tries **every** possibility (generate all, then test).
- Backtracking **prunes** (cuts) a branch as soon as a rule is broken, so it checks far fewer cases.
- Worst case is still exponential, but in practice it is much faster.

### Backtracking vs recursion (GfG)
| Aspect | Backtracking | Recursion |
|---|---|---|
| Path exploration | Explores only feasible paths, prunes invalid ones early | Explores all paths without early validation |
| Control | Manages state explicitly (apply / undo) | Managed by the call stack |
| Problem type | Many constrained choices | Breaking a problem into smaller similar ones |
| Examples | N-Queens, Sudoku, Rat in Maze, Knight's Tour, Graph colouring | Tree traversal, Tower of Hanoi, Merge Sort, Divide & Conquer |
- Every backtracking algorithm uses recursion (or an explicit stack), but not every recursive algorithm is backtracking.

### Classic problems (GfG list)
| Problem | Idea |
|---|---|
| **N-Queens** | Place N queens so none attack each other. Place one per row, undo if a column/diagonal clashes |
| **Sudoku** | Try digits 1–9 in empty cells, undo when a row/column/3×3 box rule breaks |
| **Rat in a maze** | Move in 4 directions, back up at a wall or visited cell |
| Knight's tour | Move a knight so it visits every square once |
| **m-colouring** | Colour graph vertices with ≤ m colours so neighbours differ |
| Hamiltonian cycle | Visit every vertex exactly once and return |
| Subset sum, permutations, combinations | Try including/excluding, undo |

### Worked example 1 — N-Queens (GfG)
- Place n queens on an n×n board so that no two share a **row, column or diagonal**.
- n = 4 → **2 solutions**: [2, 4, 1, 3] and [3, 1, 4, 2] (column of the queen in rows 1..4).
- n = 2 and n = 3 → **no solution**; n = 1 → 1; **n = 8 → 92 solutions**.

**Trace for n = 4 (my working, following GfG's row-by-row method):**
1. Row 1 → column 1.
2. Row 2 → columns 1 (same column) and 2 (diagonal) fail → column 3.
3. Row 3 → every column fails (column or diagonal clash) → **backtrack**: row 2 moves to column 4.
4. Row 3 → column 2 is safe. Row 4 → every column fails → backtrack; row 3 has no other safe column; row 2 has no more columns → backtrack to row 1.
5. Row 1 → column 2. Row 2 → column 4. Row 3 → column 1. Row 4 → column 3. **Solution [2, 4, 1, 3]**.
```
. Q . .
. . . Q
Q . . .
. . Q .
```

**isSafe check (GfG):** no queen in the same column above, the upper-left diagonal is clear, the upper-right diagonal is clear (only rows above need checking because we fill row by row).

**C code (my code following GfG's logic):**
```c
#include <stdio.h>
#define N 4
int board[N][N];

int isSafe(int row, int col) {
    for (int i = 0; i < row; i++)                 // same column above
        if (board[i][col]) return 0;
    for (int i = row-1, j = col-1; i >= 0 && j >= 0; i--, j--)  // upper-left diagonal
        if (board[i][j]) return 0;
    for (int i = row-1, j = col+1; i >= 0 && j < N; i--, j++)   // upper-right diagonal
        if (board[i][j]) return 0;
    return 1;
}

int solve(int row) {
    if (row == N) return 1;                       // all queens placed
    for (int col = 0; col < N; col++) {
        if (isSafe(row, col)) {
            board[row][col] = 1;                  // choose
            if (solve(row + 1)) return 1;         // explore
            board[row][col] = 0;                  // undo = backtrack
        }
    }
    return 0;                                     // no column works -> dead end
}

int main() {
    if (solve(0))
        for (int i = 0; i < N; i++) {
            for (int j = 0; j < N; j++) printf("%c ", board[i][j] ? 'Q' : '.');
            printf("\n");
        }
    return 0;
}
```
- Output: the board above with queens at columns 2, 4, 1, 3.
- `board[row][col] = 0;` is the backtracking line.

**N-Queens versions (GfG):**
| Version | Safety check | Time | Space |
|---|---|---|---|
| Naive backtracking | scan column + 2 diagonals | O(n!) | O(n²) |
| With hashing (arrays `cols`, `leftDiagonal[i − j + n − 1]`, `rightDiagonal[i + j]`) | O(1) | O(n!) | O(n) |
| With bitmasks | O(1) bit tests | O(n!) | O(n) |

### Worked example 2 — Subset sum (my working, not from GfG)
- Set {3, 4, 5, 6}, target **9**. Decide each number: include or exclude; stop a branch when the sum exceeds 9.
- 3 → 3+4 = 7 → 7+5 = 12 > 9 ✗ (prune) → 7+6 = 13 ✗ → back: 3+5 = 8 → 8+6 = 14 ✗ → back: 3+6 = **9 ✓** → {3, 6}.
- Continuing for all solutions also finds **{4, 5}**.

### Worked example 3 — All permutations of "ABC" (not from GfG)
```python
def permute(s, l, r):
    if l == r:
        print("".join(s))
        return
    for i in range(l, r + 1):
        s[l], s[i] = s[i], s[l]      # choose: swap
        permute(s, l + 1, r)         # explore
        s[l], s[i] = s[i], s[l]      # undo: swap back (backtrack)

permute(list("ABC"), 0, 2)
```
- Output: `ABC ACB BAC BCA CBA CAB` (n! = 6 lines).

### Complexity (typical worst cases)
| Problem | Time | Note |
|---|---|---|
| N-Queens | **O(n!)** | GfG |
| Permutations of n items | O(n · n!) | not from GfG |
| Subsets / subset sum | O(2ⁿ) | not from GfG |
| Sudoku (9×9) | O(9^(empty cells)) | not from GfG |
| Rat in a maze (n×n) | O(4^(n²)) | not from GfG |
| m-colouring (V vertices) | O(m^V) | not from GfG |
- Space is usually O(depth of recursion) + the board / state.

### Backtracking vs other paradigms
| Point | Backtracking | Branch & Bound | Dynamic Programming | Greedy |
|---|---|---|---|---|
| Search order | DFS on state-space tree | BFS / best-first / DFS | Table of subproblems | One choice per step, never undone |
| Prunes by | constraint violation (feasibility) | bound on cost (optimality) | – | – |
| Typical goal | any / all feasible solutions | optimal solution | optimal value | quick (maybe optimal) answer |
| Example | N-Queens, Sudoku | 0/1 knapsack, TSP | LCS, knapsack | Activity selection |
(not from GfG)

### When to use / not use (GfG)
- **Use:** constraint satisfaction problems, search problems where bad branches can be pruned early, when **all** solutions are needed, combinatorial generation (permutations, subsets).
- **Avoid:** when greedy or DP solves it more directly; when no pruning is possible; very large inputs; when only one optimal answer is needed and DP/greedy/graph search is faster.

### Good and bad
- Good (GfG): prunes impossible branches, explores only viable paths, handles many constraints, **guarantees finding all valid solutions**; finds a solution if one exists; systematic.
- Bad (GfG): **exponential** time in the worst case, needs explicit state management (apply/undo), poor when little pruning is possible, slower than DP/greedy for some problems.

### Uses
Puzzle solving (Sudoku, crosswords), maze navigation, scheduling and resource allocation, network optimisation, generating permutations, combinations and subsets.

![The state space tree of the 4-Queens problem: from an empty board, branches place a queen column by column; most branches end in red dead-end boards, one blue path leads deeper, and a green board at the bottom right is the accepted solution](images/n-queens-gfg.webp)

*The try-check-undo loop above, drawn out for **4-Queens**. Each level of the tree places one more queen; the **blue boards are partial states still worth exploring**, the **red boards are dead ends** where the next queen has no safe square, and the **green board is the accepted solution**. The red nodes are the whole point: as soon as a partial board breaks a rule, backtracking **abandons that entire subtree without ever reaching the leaves** — this is **pruning**, and it is what separates backtracking from brute force, which would examine all 4⁴ = 256 placements. The recursion then **undoes the last queen (backtracks)** and tries the next square. The same shape solves Sudoku, rat-in-a-maze, subset-sum, graph colouring and the Hamiltonian cycle. Worst case stays **exponential** — pruning saves time in practice, not in theory. (Diagram: GeeksforGeeks, "N-Queen Problem".)*
Try, check, and undo when the choice breaks a rule.

### Common exam traps & quick MCQ facts
- Backtracking = **DFS** over the state-space tree + pruning.
- It is implemented with **recursion** (or an explicit stack) — it cannot be written naturally without it.
- 8-Queens has **92** solutions; 4-Queens has **2**; 2- and 3-Queens have **none**.
- N-Queens time complexity: **O(n!)**.
- Backtracking prunes on **feasibility**; Branch & Bound prunes on a **cost bound** (optimisation).
- Worst-case time of backtracking is **exponential**.
- Sudoku, N-Queens, Rat in a Maze, Knight's Tour, m-colouring, Hamiltonian cycle → **backtracking**.
- Activity selection / Huffman → greedy, not backtracking.
- In N-Queens with hashing, left diagonal index = **i − j + n − 1**, right diagonal index = **i + j**.
- The "undo" step is what separates backtracking from plain recursion.
- Backtracking can find **all** solutions; greedy gives only one.

### How to answer the previous questions
- **"Which algorithm cannot be designed without recursion?"** → backtracking (and DFS-style search) depends on recursion / a stack to return to the previous choice; mention the apply → recurse → undo pattern.
- **"Define backtracking / write its steps"** → GfG definition + the 4 steps (choose, explore, check, repeat) + the state-space-tree idea.
- **"Solve the 4-Queens / 8-Queens problem"** → row-by-row placement trace as in worked example 1; answer [2, 4, 1, 3] and [3, 1, 4, 2]; 8-Queens has 92 solutions.
- **"Backtracking vs brute force / vs branch and bound / vs recursion"** → use the comparison tables above.
- **"Name problems solved by backtracking"** → N-Queens, Sudoku, Rat in Maze, Knight's Tour, m-colouring, Hamiltonian cycle, subset sum.

*Source (GfG): backtracking-algorithms, introduction-to-backtracking-2, n-queen-problem-backtracking-3 — https://www.geeksforgeeks.org/dsa/backtracking-algorithms/, https://www.geeksforgeeks.org/dsa/introduction-to-backtracking-2/, https://www.geeksforgeeks.org/dsa/n-queen-problem-backtracking-3/. The pseudocode template, state-space-tree terms, problem types table, subset-sum and permutation examples, C code, complexities marked and the paradigm comparison table are (not from GfG).*

## Disjoint Set (Union-Find) (0, 0)

**Why it may come:** the paper's MCQ lists "Disjoint Set Data Structure" as a cycle-detection method and Kruskal questions appear many times. Union-Find is the engine inside Kruskal.

### Idea
- **Simple:** keep people in **friend groups**. You want two fast answers: "which group is X in?" and "merge X's group with Y's group".
- **GfG:** "Two sets are called **disjoint** sets if they don't have any element in common. The disjoint set data structure is used to store such sets."
- Other names: **Union-Find**, **DSU (Disjoint Set Union)**, merge-find set.

The structure keeps many disjoint sets and supports these operations (GfG):
- **`find(x)`**: return the **representative (root)** of the set that has `x`. (Follow `parent[]` until `parent[i] == i`.)
- **`union(x, y)`**: merge the two sets by making one root the parent of the other.
- **Membership test**: x and y are in the same set **iff** `find(x) == find(y)`.

### GfG friendship example
- 10 people a–j grouped by direct or indirect friendship: G1 = {a, b, d}, G2 = {c, f, i}, G3 = {e, g, j}, G4 = {h}.
- Query "are X and Y connected through any chain?" → compare their representatives.

### How it is stored (GfG)
- **Parent array:** `parent[i]` = parent of element i. Each set is a **tree**; the **root is the representative** and satisfies `parent[i] = i`.
- Initially every element is its own set: `parent[i] = i`.
- With union by rank, a second array `rank[]` (≈ tree height); with union by size, `size[]` (number of elements).

### Basic (naive) version — GfG Python
```python
class UnionFind:
    def __init__(self, size):
        self.parent = list(range(size))     # every element is its own root

    def find(self, i):
        if self.parent[i] == i:              # reached the root
            return i
        return self.find(self.parent[i])     # climb up

    def unite(self, i, j):
        irep = self.find(i)
        jrep = self.find(j)
        self.parent[irep] = jrep             # hang one root under the other
```

### Basic version problem
Trees can become like a **linked list** (skewed), so operations take **O(n)** in the worst case (GfG: "linear worst-case time complexity"). Example: union(0,1), union(1,2), union(2,3)… can build a chain 0→1→2→3….

### Two optimisations
1. **Path compression** (in `find`): after finding the root, point every node on the path **directly to the root**. This flattens the tree. GfG: "It speeds up the data structure by compressing the height of the trees."
2. **Union by rank (or size):** attach the **shorter** tree under the **taller** one. If ranks are equal, pick one and add 1 to its rank.

**Union by rank rules (GfG):**
| Condition | Action | Rank change |
|---|---|---|
| rank[xRoot] < rank[yRoot] | parent[xRoot] = yRoot | none |
| rank[xRoot] > rank[yRoot] | parent[yRoot] = xRoot | none |
| equal | parent[yRoot] = xRoot | rank[xRoot] + 1 |
- GfG note: with path compression, rank can become **larger than the real height** (it is an upper bound).

**Union by size rules (GfG):** smaller-size tree goes under the larger one; the larger root's size += smaller size; equal → any order.

- With both: amortised time **O(α(n))** per operation, where α is the **inverse Ackermann function** (almost constant, ≤ 4 for any practical n). Space O(n). Initialisation O(n).

```
find(i):  if parent[i] != i : parent[i] = find(parent[i]) ; return parent[i]
union(x,y): rx=find(x); ry=find(y); if rx==ry return
            attach lower rank root under higher rank root
```

### Optimised code (GfG, C++) with line notes
```cpp
class DisjointUnionSets {
    vector<int> rank, parent;
public:
    DisjointUnionSets(int n) {
        rank.resize(n, 0);
        parent.resize(n);
        for (int i = 0; i < n; i++) parent[i] = i;     // n single sets
    }
    int find(int i) {
        int root = parent[i];
        if (parent[root] != root)
            return parent[i] = find(root);             // path compression
        return root;
    }
    void unionSets(int x, int y) {
        int xRoot = find(x), yRoot = find(y);
        if (xRoot == yRoot) return;                    // already together
        if (rank[xRoot] < rank[yRoot]) parent[xRoot] = yRoot;
        else if (rank[yRoot] < rank[xRoot]) parent[yRoot] = xRoot;
        else { parent[yRoot] = xRoot; rank[xRoot]++; } // equal ranks
    }
};
// main: union(0,2), union(4,2), union(3,1); find(4)==find(0)? find(1)==find(0)?
```
- Output: `Yes` then `No`.

### Example (GfG)
Five people 0–4. union(0,2), union(4,2), union(3,1). Is 4 a friend of 0? → same root → **yes**. Is 1 a friend of 0? → different roots → **no**.

### Worked example — parent and rank arrays (my working, using GfG's rules)
Elements 0–5, start `parent = [0,1,2,3,4,5]`, `rank = [0,0,0,0,0,0]`.
| Step | Operation | parent[] | rank[] | Note |
|---|---|---|---|---|
| 1 | union(0,1) | [0,0,2,3,4,5] | [1,0,0,0,0,0] | equal ranks → 1 under 0, rank[0]=1 |
| 2 | union(2,3) | [0,0,2,2,4,5] | [1,0,1,0,0,0] | 3 under 2 |
| 3 | union(1,3) | [0,0,0,2,4,5] | [2,0,1,0,0,0] | roots 0 and 2, equal rank → 2 under 0 |
| 4 | union(4,5) | [0,0,0,2,4,4] | [2,0,1,0,1,0] | 5 under 4 |
| 5 | union(5,3) | [0,0,0,0,0,4] | [2,0,1,0,1,0] | find(3): 3→2→0, path compression sets parent[3]=0; rank 2 > 1 → 4 under 0 |
- Now `find(5)` walks 5→4→0 and compresses `parent[5] = 0`. All six are in one set with root 0.

### Union by size example (GfG)
union(0,1), union(2,3), union(0,4) on 5 elements → representatives: 0→0, 1→0, 2→2, 3→2, 4→0.

### Cycle detection in an undirected graph (GfG)
1. Make every vertex its own set.
2. For each edge (u, v): find the roots of u and v.
3. **Same root → cycle**. Different → union them.

GfG trace: vertices {0,1,2}, edges 0-1, 1-2, 0-2.
| Edge | Action | parent[] |
|---|---|---|
| start | – | {0, 1, 2} |
| 0-1 | different sets → union | {1, 1, 2} |
| 1-2 | different → union | {1, 2, 2} |
| 0-2 | find(0): 0→1→2 = 2, find(2) = 2 → **same → cycle** | – |
- Complexity (GfG, simple union without rank): **O(E log V)** time, O(max(V, E)) space.
- Works only for **undirected** graphs (no self-loops). For **directed** graphs use DFS with a recursion stack / colours.

### Kruskal's MST with DSU (not from GfG, short)
1. Sort edges by weight. 2. For each edge (u, v): if `find(u) != find(v)` → take the edge and `union(u, v)`; else skip (it would form a cycle). 3. Stop at V − 1 edges.
- Total time O(E log E) — dominated by sorting; DSU work is almost linear.

### Complexity summary
| Version | find | union | Notes |
|---|---|---|---|
| Naive | O(n) worst | O(n) worst | skewed trees (GfG) |
| Union by rank / size only | O(log n) | O(log n) | height stays ≤ log n (not from GfG) |
| Path compression only | O(log n) amortised | – | (not from GfG) |
| **Both** | **O(α(n))** amortised | **O(α(n))** | GfG; α = inverse Ackermann |
| Space | O(n) | | parent + rank arrays |

### DSU vs BFS/DFS for connectivity (not from GfG)
| Point | Union-Find | BFS / DFS |
|---|---|---|
| Graph changes (edges added online) | Handles each new edge in ~O(1) | must re-run traversal |
| Cycle detection | Undirected only | Undirected and directed |
| Deleting edges | Not supported | re-traverse |
| Finds actual path | No | Yes |

### Uses
- **Kruskal's MST** (add an edge only if both ends are in different sets).
- **Cycle detection in an undirected graph** (if both ends already share a set, the edge makes a cycle).
- Connected components, image processing (labelling connected pixels), network connectivity, friend circles in social networks, percolation.

![After union(1,2): elements 0, 1 and 2 form one circled set while element 3 is still a set of its own](images/disjoint-set-two-sets-gfg.webp)

![After union(2,3): all four elements 0, 1, 2 and 3 are joined into a single set](images/disjoint-set-union-gfg.webp)

*The two operations in action. In the first picture there are **two disjoint sets**, {0, 1, 2} and {3}; each is a **tree whose root is the set's representative**, the node where `Parent[i] = i`. **find(x)** climbs to that root, so "are x and y in the same set?" is just **"do find(x) and find(y) return the same root?"** — and if they already do, the edge you were about to add would **close a cycle**. **union(x, y)** (second picture) simply **hangs one root under the other**. The chain you see is the naive worst case, where find degrades to **O(n)**; **union by rank/size** always attaches the shorter tree under the taller one and **path compression** re-points every node visited straight at the root, which together bring both operations down to an almost-constant **O(α(n))**. This is the engine inside **Kruskal's MST** and undirected cycle detection. (Diagrams: GeeksforGeeks, "Introduction to Disjoint Set (Union-Find)".)*
Union-Find answers "are these two in the same group?" very fast.

### Advantages / disadvantages
- Advantages: near-constant time operations, tiny code, only one or two arrays, perfect for incremental (online) connectivity.
- Disadvantages: no "split / delete" operation, cannot list the path between two nodes, cycle detection only for undirected graphs, naive version can degrade to O(n).

### Common exam traps & quick MCQ facts
- Two sets are **disjoint** when their intersection is empty.
- Representative = root, where **parent[i] == i**.
- Two main operations: **Find** and **Union**.
- Path compression optimises **find**; union by rank/size optimises **union**.
- With both optimisations: **O(α(n))** amortised — α = **inverse Ackermann** function.
- Naive DSU worst case: **O(n)** per operation (chain-like tree).
- DSU detects cycles only in **undirected** graphs.
- **Kruskal** uses DSU; **Prim** uses a priority queue (min-heap).
- Equal ranks → the new root's rank increases by **1**; otherwise ranks do not change.
- With path compression the rank is only an **upper bound** on height.
- DSU space complexity = **O(n)**.

### How to answer the previous questions
- **"Which data structure detects a cycle in an undirected graph?" (MCQ option "Disjoint Set Data Structure")** → yes — for every edge, if both ends have the same root, there is a cycle; else union.
- **"Which data structure is used in Kruskal's algorithm?"** → Disjoint set (Union-Find) to check if an edge joins two different trees.
- **"Explain find and union / path compression / union by rank"** → definitions + rule table + O(α(n)).
- **"Show the parent array after these unions"** → follow the worked-example table: find roots, compare ranks, attach, update rank.

*Source (GfG): introduction-to-disjoint-set-data-structure-or-union-find-algorithm, union-by-rank-and-path-compression-in-union-find-algorithm, detect-cycle-in-graph-using-dsu — https://www.geeksforgeeks.org/dsa/introduction-to-disjoint-set-data-structure-or-union-find-algorithm/, https://www.geeksforgeeks.org/dsa/union-by-rank-and-path-compression-in-union-find-algorithm/, https://www.geeksforgeeks.org/dsa/detect-cycle-in-graph-using-dsu/. The parent/rank worked table, Kruskal sketch, single-optimisation complexities, DSU vs BFS/DFS table and advantages list are (not from GfG).*

## Tower of Hanoi & Recursion (0, 0)

**Why it may come:** the paper asks recursive binary search and "algorithms that cannot be designed without recursion". Tower of Hanoi is the classic recursion example and the recurrence `2T(n−1)+1` is on the recurrence list.

### Part A — Recursion basics

#### Definition (GfG)
- "The process in which a function **calls itself directly or indirectly** is called recursion and the corresponding function is called a **recursive function**."
- Real-life analogy (not from GfG): Russian nesting dolls — open a doll, find a smaller doll, repeat until the smallest doll (the base case).

#### Parts of a recursive function (GfG steps)
1. **Base case** — the simplest input whose answer is known; it **stops** the recursion.
2. **Recursive case** — express the problem through **smaller** sub-problems and call the function on them.
3. **Termination guarantee** — each call must move **toward** the base case.
4. **Combine** — merge the sub-answers into the final answer.
- Every recursive function needs a **base case** and a **recursive case** that moves toward the base case.

#### How memory is used — the call stack (GfG)
- "Recursion uses more memory to store data of every recursive call in an internal **function call stack**."
- Each call pushes a **stack frame**: copies of local variables, function arguments and the return address.
- The stack is **LIFO**. When the base case returns, frames are popped one by one ("unwinding").
- Recursion depth `d` costs **O(d)** extra space.
- GfG trace `printFun(3)` (prints before and after the recursive call): calls go 3 → 2 → 1 → 0 (base), output **`3 2 1 1 2 3`**.

```c
void printFun(int test) {
    if (test < 1) return;          // base case
    printf("%d ", test);           // printed while going DOWN
    printFun(test - 1);            // recursive call
    printf("%d ", test);           // printed while coming back UP
}
// printFun(3) -> 3 2 1 1 2 3
```

#### Stack overflow (GfG)
- "If the base case is not reached or not defined, then the **stack overflow** problem may arise."
- GfG example: base case `if (n == 100)` but call `fact(10)` → n goes 10, 9, 8 … never reaches 100 → infinite recursion → stack overflow. Fix: `if (n == 0)`.

#### Types of recursion
| Type | Meaning | Example |
|---|---|---|
| **Direct** (GfG) | function calls itself | `fact(n)` calls `fact(n−1)` |
| **Indirect** (GfG) | A calls B, B calls A | `isEven(n)` ↔ `isOdd(n−1)` |
| Tail (not from GfG) | recursive call is the **last** action; compilers can turn it into a loop | `printN(n){ print n; printN(n−1); }` |
| Head (not from GfG) | recursive call comes **first**, work after it | print 1..n by calling first |
| Tree (not from GfG) | function makes **2 or more** calls | Fibonacci, Tower of Hanoi |
| Linear (not from GfG) | exactly **one** call per invocation | factorial, sum |

#### GfG examples
| Problem | Base case | Recursive case | Example |
|---|---|---|---|
| Sum of 1..n | n == 1 → 1 | n + sum(n−1) | sum(3) = 6 |
| Factorial | n == 0 → 1 | n × fact(n−1) | 5! = 120 |
| Fibonacci | n ≤ 1 → n | fib(n−1) + fib(n−2) | first 5: 0 1 1 2 3 |

Factorial trace (my working): fact(4) = 4 × fact(3) = 4 × 3 × fact(2) = 4 × 3 × 2 × fact(1) = 4 × 3 × 2 × 1 × fact(0) = 24.

#### Recursion vs iteration (GfG)
| Aspect | Recursion | Iteration |
|---|---|---|
| Code clarity | clean, short | may be longer |
| Memory | higher (call stack) | lower |
| Time | often more (call overhead) | usually faster |
| Natural fit | trees, graphs, backtracking | counters, sequential tasks |
| Debugging | harder (many levels) | easier |
| Failure mode | stack overflow | infinite loop (not from GfG) |

#### Advantages / disadvantages of recursion (GfG)
- Advantages: elegant for naturally recursive problems; readable code; basis of **divide & conquer** and **DP**; ideal for tree/graph traversal, Tower of Hanoi, backtracking.
- Disadvantages: much stack memory for deep recursion; time overhead of calls; harder to understand and debug; **stack overflow** risk.

#### Applications (GfG)
Tree and graph traversal, quick sort and merge sort, binary search (divide & conquer), fractals, backtracking, memoization.

---

### Part B — Tower of Hanoi

#### Problem
Three rods A, B, C and `n` disks of different sizes on rod A (largest at the bottom). Move all disks to rod C.
**Rules:** move one disk at a time; only the top disk can be moved; **never put a larger disk on a smaller one**.

#### Recursive idea (3 steps)
1. Move the top **n−1 disks** from source to the **helper** rod (using the destination).
2. Move the **largest disk** from source to destination.
3. Move the **n−1 disks** from the helper to the destination (using the source).

```
Hanoi(n, from, to, aux)
  if n == 1 : print "move disk 1 from", from, "to", to ; return
  Hanoi(n-1, from, aux, to)
  print "move disk n from", from, "to", to
  Hanoi(n-1, aux, to, from)
```

#### C code (GfG)
```c
#include <stdio.h>

void towerOfHanoi(int n, char fromRod, char toRod, char auxRod) {
    if (n == 0) {                                   // base case: no disk to move
        return;
    }
    towerOfHanoi(n - 1, fromRod, auxRod, toRod);    // step 1: n-1 disks to helper
    printf("Disk %d moved from %c to %c\n", n, fromRod, toRod);  // step 2: biggest disk
    towerOfHanoi(n - 1, auxRod, toRod, fromRod);    // step 3: n-1 disks onto it
}

int main() {
    int n = 3;
    towerOfHanoi(n, 'A', 'C', 'B');
    return 0;
}
```
- Note how the **roles of the rods rotate** in the two recursive calls (to ↔ aux, then aux ↔ from).

#### Example: 3 disks (A → C) — GfG output
1. Disk 1: A→C  2. Disk 2: A→B  3. Disk 1: C→B  4. Disk 3: A→C  5. Disk 1: B→A  6. Disk 2: B→C  7. Disk 1: A→C. **Total 7 moves = 2³ − 1.**

#### Example: 4 disks (GfG) — 15 moves
A→B (1), A→C (2), B→C (1), A→B (3), C→A (1), C→B (2), A→B (1), **A→C (4)**, B→C (1), B→A (2), C→A (1), B→C (3), A→B (1), A→C (2), B→C (1).
- The largest disk (4) moves exactly **once**, in the middle (move 8 = 2³).
- Disk 1 moves **every second** move (8 times); disk k moves 2^(n−k) times (my working).

#### Recursion tree for n = 3 (my working)
```
                 H(3,A,C,B)
           /         |          \
     H(2,A,B,C)   3: A->C    H(2,B,C,A)
     /   |   \               /   |   \
 H(1) 2:A->B H(1)        H(1) 2:B->C H(1)
```
- Each level doubles the calls: 1 + 2 + 4 = 7 moves.

#### Complexity
- Moves: `2ⁿ − 1`. Recurrence `T(n) = 2T(n−1) + 1` → **O(2ⁿ)** time (exponential). Space **O(n)** (recursion depth).
- GfG reason: "There are two possibilities for every disk. Therefore, 2 × 2 × … × 2 (n times) is 2ⁿ."
- Each disk has two "states" it passes through, which gives the exponent.

**Solving the recurrence by substitution (my working):** T(1) = 1, T(n) = 2T(n−1) + 1
- T(n) = 2[2T(n−2) + 1] + 1 = 4T(n−2) + 2 + 1
- = 8T(n−3) + 4 + 2 + 1 = … = 2^(n−1)·T(1) + (2^(n−2) + … + 2 + 1)
- = 2^(n−1) + 2^(n−1) − 1 = **2ⁿ − 1**.

| n | Minimum moves 2ⁿ − 1 |
|---|---|
| 1 | 1 |
| 2 | 3 |
| 3 | 7 |
| 4 | 15 |
| 5 | 31 |
| 10 | 1023 |
| 64 | 2⁶⁴ − 1 ≈ 1.8 × 10¹⁹ (legend of the temple) (not from GfG) |
- Reverse question: "moves = 63 → how many disks?" → 2ⁿ − 1 = 63 → n = **6**.

#### Why it "cannot easily be done without recursion"
- The solution is defined in terms of itself (n disks needs the n−1 disk solution twice).
- An iterative version exists (GfG lists an "iterative solution"), but it simulates the recursion with a stack or a fixed move pattern, so recursion is the natural design.

![The Tower of Hanoi starting position: three discs of decreasing size stacked on peg A, with pegs B and C empty](images/tower-of-hanoi-gfg.webp)

*The starting position: **n discs stacked largest-at-the-bottom on peg A**, with B and C empty, and the standing rules that only **one disc moves at a time** and a **larger disc may never sit on a smaller one**. The recursion above is the whole solution in three lines: **move the top n-1 discs from A to B** (using C as the spare), **move the largest disc from A to C**, then **move those n-1 discs from B to C** (using A as the spare). That gives **T(n) = 2T(n-1) + 1**, which solves to **2ⁿ - 1 moves** — 7 for the three discs shown, 1023 for ten — and the count is **provably minimal**. Time is **O(2ⁿ)**; the only space is the **O(n)** recursion stack. (Diagram: GeeksforGeeks, "Tower of Hanoi".)*
Move n−1 disks aside, move the biggest disk, then bring the n−1 disks back on top.

### Common exam traps & quick MCQ facts
- Minimum moves for n disks = **2ⁿ − 1** (3 disks → 7, 4 → 15, 5 → 31).
- Tower of Hanoi recurrence: **T(n) = 2T(n−1) + 1** → **O(2ⁿ)**; cannot be solved by the Master theorem (subtract form).
- Space of recursive Hanoi = **O(n)** (stack depth), not O(2ⁿ).
- Largest disk moves **once**; smallest disk moves 2^(n−1) times.
- A recursive function without a reachable base case → **stack overflow**.
- Recursion uses the **stack** data structure (LIFO).
- Factorial recursion: time O(n), space O(n). Naive Fibonacci recursion: time **O(2ⁿ)**.
- Direct recursion = calls itself; **indirect** = A → B → A.
- Tail recursion can be optimised into a loop (not from GfG).
- Every recursion can be converted to iteration using an explicit stack (not from GfG).

### How to answer the previous questions
- **"Which algorithms cannot be designed without recursion?"** → naturally recursive ones: Tower of Hanoi, tree traversals, DFS, backtracking; they can be made iterative only by simulating the call stack.
- **"Write a recursive binary search / factorial"** → give base case + recursive case; mention O(log n) / O(n) stack space.
- **"Solve T(n) = 2T(n−1) + 1"** → substitution steps above → 2ⁿ − 1 → O(2ⁿ).
- **"How many moves for n disks? / write the algorithm"** → 2ⁿ − 1; 3-step recursive algorithm and the C code.
- **"Recursion vs iteration / advantages-disadvantages"** → use the GfG tables above.

*Source (GfG): c-program-for-tower-of-hanoi (Tower of Hanoi Algorithm), introduction-to-recursion-2, time-complexity-analysis-tower-hanoi-recursion (search summary), recurrence-relations-a-complete-guide — https://www.geeksforgeeks.org/dsa/c-program-for-tower-of-hanoi/, https://www.geeksforgeeks.org/dsa/introduction-to-recursion-2/. The "recursion basics" bullets, tail/head/tree/linear types, the substitution working, the recursion-tree sketch, moves table beyond GfG examples and analogy are (not from GfG).*

## Counting Sort & Bucket Sort (0, 0)

**Why it may come:** radix sort is asked already and it uses counting sort inside. Linear-time non-comparison sorts are a natural next question.

### Background — why "non-comparison" sorts exist
- Bubble, insertion, merge, quick, heap sort all **compare two items** (`a < b?`). Any comparison sort needs at least **Ω(n log n)** comparisons in the worst case (decision-tree lower bound) (not from GfG).
- **Counting, radix and bucket sort** never compare items directly. They use the **value itself** (as an index or to choose a bucket), so they can run in **linear time** — but only for special kinds of input.
- Analogy (not from GfG): a teacher sorting exam papers by marks 0–10 puts each paper in the pile labelled with its mark, then collects piles 0, 1, 2 … — no paper is ever compared with another.

---

### Part A — Counting sort

#### Definition (GfG)
- "Counting Sort is a **non-comparison-based** sorting algorithm." It works best when the **range of values (M) is small** compared with (or about equal to) the number of items (N).
- It **counts** how many times each value appears, then uses those counts to place every item directly at its final position.

#### Steps (GfG)
1. Make a `count[]` array of size `max+1`, all zeros.
2. Count each value: `count[A[i]]++`.
3. Make **prefix sums** (`count[i] += count[i−1]`). Each entry now says "how many items are ≤ i" — i.e. the **last position** (1-based) of value i in the output.
4. Go through the input from **right to left**; put `A[i]` at `output[count[A[i]] − 1]` and decrease the count. (Right-to-left plus prefix sums makes it **stable**.)
- GfG: "We compute prefix sums to achieve **stability** in the algorithm" — equal values keep their original relative order.

#### Worked example 1 (GfG): `[2, 5, 3, 0, 2, 3, 0, 3]`
| Index (value) | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| count | 2 | 0 | 2 | 3 | 0 | 1 |
| prefix sum | 2 | 2 | 4 | 7 | 7 | 8 |

Backward placement (my trace of GfG's step 3):
| i | A[i] | count[A[i]] before | output index | count after |
|---|---|---|---|---|
| 7 | 3 | 7 | 6 | 6 |
| 6 | 0 | 2 | 1 | 1 |
| 5 | 3 | 6 | 5 | 5 |
| 4 | 2 | 4 | 3 | 3 |
| 3 | 0 | 1 | 0 | 0 |
| 2 | 3 | 5 | 4 | 4 |
| 1 | 5 | 8 | 7 | 7 |
| 0 | 2 | 3 | 2 | 2 |
- Output: **`[0, 0, 2, 2, 3, 3, 3, 5]`**.
- The last `3` of the input (index 7) went to the last `3` slot (index 6) → order of equal keys preserved → stable.

#### Worked example 2 (my working): `[4, 2, 2, 8, 3, 3, 1]`, max = 8
| value | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| count | 0 | 1 | 2 | 2 | 1 | 0 | 0 | 0 | 1 |
| prefix | 0 | 1 | 3 | 5 | 6 | 6 | 6 | 6 | 7 |
- Output `[1, 2, 2, 3, 3, 4, 8]`. Count array size = 9 for only 7 items — fine; but with one value 1,000,000 the array would be huge (the main weakness).

#### Code (GfG, Python) with notes
```python
def count_sort(arr):
    if not arr:
        return []
    n = len(arr)
    maxval = max(arr)
    cntArr = [0] * (maxval + 1)          # step 1: count array of size max+1

    for v in arr:                        # step 2: frequencies
        cntArr[v] += 1

    for i in range(1, maxval + 1):       # step 3: prefix sums
        cntArr[i] += cntArr[i - 1]

    ans = [0] * n
    for i in range(n - 1, -1, -1):       # step 4: right to left (stability)
        v = arr[i]
        ans[cntArr[v] - 1] = v
        cntArr[v] -= 1
    return ans

print(count_sort([2, 5, 3, 0, 2, 3, 0, 3]))   # [0, 0, 2, 2, 3, 3, 3, 5]
```
- Simple (unstable) variant (not from GfG): after counting, just write value i `count[i]` times. Works for plain integers but cannot carry satellite data (records) stably — so radix sort needs the prefix-sum version.

#### Complexity (GfG)
- Time **O(N + M)** (N = items, M = range), space O(N + M). **Stable, not in-place.**
- Same time in best, average and worst case — it does not depend on the input order (not from GfG).

#### Advantages / disadvantages (GfG)
- Good when the range M is about the same as N — then it is **faster than all comparison sorts**; stable.
- Bad when M is huge; it **cannot sort decimals** (values must be usable as indices); not in-place (extra arrays).
- Negative numbers need an offset: index = value − min (not from GfG).

#### Uses (GfG)
Sorting grades, dates, events in a small range; subroutine of **radix sort**; idea behind bucket sort.

---

### Part B — Bucket sort

#### Definition (GfG)
- "Bucket sort is a sorting technique that involves **dividing elements into various groups, or buckets**." Items are spread **uniformly** into buckets, each bucket is sorted separately, then buckets are joined.
- Spread items into **buckets** by value range, sort each bucket (often insertion sort), join the buckets.

#### Steps (GfG, for numbers in [0, 1))
1. Create **n empty buckets**.
2. Put each `arr[i]` into bucket `⌊n × arr[i]⌋`.
3. Sort each bucket with **insertion sort**.
4. Concatenate buckets 0, 1, 2 … in order.

#### Worked example (GfG input, bucket contents my working)
Input `[0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68]`, n = 10 (e.g. 0.23 × 10 = 2.3 → bucket 2).
| Bucket | Items put in | After insertion sort |
|---|---|---|
| 1 | 0.17, 0.12 | 0.12, 0.17 |
| 2 | 0.26, 0.21, 0.23 | 0.21, 0.23, 0.26 |
| 3 | 0.39 | 0.39 |
| 6 | 0.68 | 0.68 |
| 7 | 0.78, 0.72 | 0.72, 0.78 |
| 9 | 0.94 | 0.94 |
| others | empty | – |
- Result: **`[0.12, 0.17, 0.21, 0.23, 0.26, 0.39, 0.68, 0.72, 0.78, 0.94]`**.

#### Code (GfG, Python)
```python
def insertion_sort(bucket):
    for i in range(1, len(bucket)):
        key = bucket[i]
        j = i - 1
        while j >= 0 and bucket[j] > key:
            bucket[j + 1] = bucket[j]
            j -= 1
        bucket[j + 1] = key

def bucket_sort(arr):
    n = len(arr)
    buckets = [[] for _ in range(n)]     # n empty buckets
    for num in arr:
        bi = int(n * num)                # bucket index
        buckets[bi].append(num)
    for bucket in buckets:
        insertion_sort(bucket)           # sort each bucket
    index = 0
    for bucket in buckets:               # join buckets in order
        for num in bucket:
            arr[index] = num
            index += 1
```

#### Complexity (GfG)
| Case | Time | When |
|---|---|---|
| Best | O(n + k) | items spread evenly |
| Average | O(n + k) | uniform data |
| **Worst** | **O(n²)** | all items fall into **one** bucket → insertion sort on everything |
| Auxiliary space | O(n + k) | the buckets |
- **Stable** because insertion sort is stable (GfG).

#### Advantages / disadvantages (GfG)
- Good: linear time on **uniformly distributed** data; stable; natural for floats in [0, 1).
- Bad: O(n²) worst case; extra space for buckets; performance depends heavily on the data distribution.

---

### Counting vs Radix vs Bucket (comparison)
| | Counting | Radix | Bucket |
|---|---|---|---|
| Time | O(n+k) | O(d(n+b)) | O(n+k), worst O(n²) |
| Works on | Small-range integers | Fixed-length keys | Uniform data |
| Idea | count each value | sort digit by digit (LSD first) using counting sort | split into value ranges |
| Stable | Yes | Yes | Yes (with insertion sort) |
| In-place | No | No | No |
| Extra space | O(n + k) | O(n + b) | O(n + k) |
| Worst case | O(n + k) | O(d(n + b)) | O(n²) |
(k = range or number of buckets, d = digits, b = base; extra rows not from GfG)

### Linear sorts vs comparison sorts (not from GfG)
| Point | Comparison sorts (merge, quick, heap) | Non-comparison (counting, radix, bucket) |
|---|---|---|
| Lower bound | Ω(n log n) | can be O(n) |
| Data types | anything comparable | integers / fixed keys / uniform reals |
| Memory | can be in-place (quick, heap) | need extra arrays |

![Counting sort placement step: the input array 2, 5, 3, 0, 2, 3, 0, 3 and the cumulative count array 2, 2, 4, 7, 7, 8 are used to place the last element 3 into position 6 of the output array](images/counting-sort-prefix-gfg.webp)

*The third and fourth steps together. `cntArr[]` no longer holds plain frequencies — it holds **cumulative counts (prefix sums)**, so `cntArr[v]` says **how many elements are ≤ v**, which is exactly one past where the last copy of v belongs. Here the last element of the input is **3**, `cntArr[3] = 7`, so it is written at index **7 - 1 = 6** and the count is then decremented to 6 for the next 3. Two details carry the exam marks. The input is **scanned from right to left** — that is the only reason counting sort is **stable**. And **no two elements are ever compared**: the value itself is used as an index, which is how counting sort beats the O(n log n) comparison bound with **O(n + k)** time. The catch is the **O(k)** space for the count array, so it is only practical when **k (the value range) is not much larger than n**. (Diagram: GeeksforGeeks, "Counting Sort".)*
Counting sort never compares two items. It uses the value as an index.

![Bucket sort: ten fractional values between 0 and 1 are scattered from the input array into ten buckets by their first decimal digit, with buckets holding more than one value shown as linked lists](images/bucket-sort-gfg.png)

*The **scatter** step. Each value x goes into bucket `floor(n * x)`, so 0.17 and 0.12 both land in bucket 1 and 0.26, 0.21, 0.23 all land in bucket 2 — **buckets holding more than one value keep them in a linked list**, as the caption in the picture says. After this, each bucket is sorted on its own (usually with **insertion sort**, since buckets are tiny) and the buckets are simply **read out in order** to give the sorted array — no merging step is needed, because bucket 1 is entirely below bucket 2 by construction. Cost is **O(n + k) on average when the input is uniformly spread**, but **O(n²) in the worst case**, when every value falls into one bucket and the insertion sort inside it has to do all the work. Bucket sort assumes values are **uniformly distributed over a known range**. (Diagram: GeeksforGeeks, "Bucket Sort".)*
Bucket sort = scatter, sort, gather.

### Common exam traps & quick MCQ facts
- Counting sort time = **O(n + k)**; space = **O(n + k)**.
- Counting sort is **stable** but **not in-place**; it is **not** a comparison sort.
- Prefix sums + **right-to-left** placement give stability.
- Counting sort cannot directly sort **decimals**; inefficient when range k ≫ n.
- **Radix sort uses counting sort** as a stable subroutine for each digit.
- Bucket sort worst case = **O(n²)** (everything in one bucket); average O(n + k).
- Bucket sort usually uses **insertion sort** inside each bucket.
- Bucket sort suits **uniformly distributed floating-point numbers in [0, 1)**.
- Comparison-sort lower bound **Ω(n log n)** does not apply to these sorts.
- Count array size = **max + 1** (for values from 0).

### How to answer the previous questions
- No question has been asked by name yet. Likely patterns:
- **"Sort this array using counting sort, show the count array"** → follow worked example 1: count, prefix sums, right-to-left placement table.
- **"Which sorting algorithm runs in linear time / is non-comparison?"** → counting, radix, bucket; give their complexities.
- **"Which sort is used inside radix sort?"** → counting sort (because it is stable).
- **"Worst case of bucket sort and why?"** → O(n²) when all items land in one bucket.
- **"Is counting sort stable / in-place?"** → stable yes, in-place no.

*Source (GfG): counting-sort, bucket-sort-2, analysis-of-different-sorting-techniques (for bucket sort) — https://www.geeksforgeeks.org/dsa/counting-sort/, https://www.geeksforgeeks.org/dsa/bucket-sort-2/. The Ω(n log n) lower-bound remarks, worked example 2, the backward-placement and bucket-content tables (traces of GfG examples), the unstable variant and negative-number offset are (not from GfG).*

## Jump Search & Interpolation Search (0, 0)

**Why it may come:** many searching questions are asked (linear vs binary). Jump and interpolation search are the usual "other searching algorithms" for sorted arrays.

### Big picture
- Linear search looks at **every** item → O(n). Binary search jumps to the **middle** every time → O(log n).
- Jump search and interpolation search are two "in-between / smarter" ideas for a **sorted** array:
  - **Jump search** — skip ahead in **fixed-size blocks**, then scan one block.
  - **Interpolation search** — **guess** the position from the value, like opening a dictionary near "W" for the word "water".

---

### Part A — Jump search

#### Definition (GfG)
- Works on a **sorted** array. It "checks fewer elements (than linear search) by **jumping ahead by fixed steps** or skipping some elements."
- It probes `arr[0], arr[m], arr[2m], …, arr[km]` (m = block size). When `arr[km] ≥ x`, the target must be in the previous block → do a **linear search** in that block.

#### Steps (GfG)
1. Step size `m = √n`.
2. Jump `0, m, 2m …` while the value at the end of the current block is **less than** x (or the end is reached).
3. Go back one block and do a **linear search** inside it.
4. Return the index if found, else −1.

#### Optimal block size (GfG derivation)
- Worst case: `n/m` jumps + `m − 1` linear comparisons → total `f(m) = n/m + m − 1`.
- Minimise: `f'(m) = −n/m² + 1 = 0` → **m = √n**.
- Then worst comparisons = `√n + √n − 1 = 2√n − 1` → **O(√n)**.

#### Worked example 1 (GfG)
`[0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610]`, n = 16, find **55**, step 4:
1. Check index 0 (0) < 55 → jump to 4.
2. Index 4 (3) < 55 → jump to 8.
3. Index 8 (21) < 55 → jump to 12.
4. Index 12 (144) > 55 → go back to index 8.
5. Linear search 8 → 9 → **10** (55) → found at **index 10**.

#### Worked example 2 (my working) — numbers of comparisons
| n | best step √n | worst comparisons ≈ 2√n − 1 | binary search ≈ log₂ n |
|---|---|---|---|
| 16 | 4 | 7 | 4 |
| 100 | 10 | 19 | 7 |
| 10,000 | 100 | 199 | 14 |
| 1,000,000 | 1000 | 1999 | 20 |
- So jump search beats linear search a lot, but binary search is still faster.

#### Code (GfG, Python)
```python
import math

def jumpSearch(arr, x, n):
    step = math.sqrt(n)                          # block size sqrt(n)
    prev = 0
    while arr[int(min(step, n) - 1)] < x:        # jump block by block
        prev = step
        step += math.sqrt(n)
        if prev >= n:
            return -1                            # passed the end
    while arr[int(prev)] < x:                    # linear search in the block
        prev += 1
        if prev == min(step, n):
            return -1
    if arr[int(prev)] == x:
        return prev
    return -1
```
- For worked example 1 it returns **10**.

#### Complexity and points (GfG)
- Time **O(√n)**, space O(1). Order of speed: **linear < jump < binary**.
- Works **only on sorted arrays**; optimal block size **√n**.
- Advantage: needs to **go backward only once** (one back-step), unlike binary search which jumps back and forth → good when going backward / random jumps are costly (e.g. data on tape or a linked structure) (GfG + example not from GfG).
- Simpler than binary/ternary search.

---

### Part B — Interpolation search

#### Definition (GfG)
- An improvement over binary search for **sorted, uniformly distributed** arrays.
- Instead of always checking the middle, it **estimates** where the target lies from its value — like looking up a name in a phone book or a word in a dictionary.

#### Position formula (GfG)
`pos = lo + [(x − arr[lo]) × (hi − lo)] / (arr[hi] − arr[lo])`
| Symbol | Meaning |
|---|---|
| lo, hi | current left and right indices |
| arr[lo], arr[hi] | values at the ends |
| x | target value |
| pos | estimated (probe) index |
- GfG: the formula gives a **higher pos** when x is closer to `arr[hi]` and a **smaller pos** when x is closer to `arr[lo]`.
- If x is near `arr[hi]`, pos is near `hi`.

#### Derivation (GfG) — assume values lie on a straight line `y = m·x + c`
- `arr[hi] = m·hi + c` … (1), `arr[lo] = m·lo + c` … (2), `x = m·pos + c` … (3).
- From (1) − (2): slope `m = (arr[hi] − arr[lo]) / (hi − lo)`.
- From (3) − (2): `x − arr[lo] = m·(pos − lo)` → `pos = lo + (x − arr[lo]) / m` → the formula above.

#### Steps (GfG)
1. Compute pos with the formula (only while `lo ≤ hi` and `arr[lo] ≤ x ≤ arr[hi]`).
2. If `arr[pos] == x` → found.
3. If `x < arr[pos]` → search left part (`hi = pos − 1`); else right part (`lo = pos + 1`).
4. Repeat until found or the sub-array is empty.

#### Worked example 1 (GfG array, my calculation)
`[10, 12, 13, 16, 18, 19, 20, 21, 22, 23, 24, 33, 35, 42, 47]`, find **18**:
- Probe 1: lo = 0, hi = 14 → pos = 0 + (18 − 10)(14 − 0)/(47 − 10) = 112/37 = 3.03 → **3**. arr[3] = 16 < 18 → lo = 4.
- Probe 2: lo = 4, hi = 14 → pos = 4 + (18 − 18)(10)/(47 − 18) = **4**. arr[4] = 18 → **found at index 4** (GfG answer).

#### Worked example 2 — perfectly uniform data (my working)
`[10, 20, 30, 40, 50, 60, 70, 80, 90, 100]`, find **70**:
- pos = 0 + (70 − 10)(9 − 0)/(100 − 10) = 540/90 = **6** → arr[6] = 70 → found in **one probe** (binary search needs 3–4).

#### Worked example 3 — why the worst case is O(n) (my working)
`[1, 2, 3, 4, 5, 6, 7, 8, 9, 1000]`, find **9**:
- pos = 0 + (9 − 1)(9)/(999) = 0.07 → 0 → arr[0] = 1 < 9 → lo = 1.
- pos = 1 + (9 − 2)(8)/(998) ≈ 1 → lo = 2 … each probe moves only **one step** → about n probes → **O(n)**.
- The one huge value (1000) breaks the "uniform" assumption.

#### Code (C, my code from the GfG formula)
```c
int interpolationSearch(int arr[], int n, int x) {
    int lo = 0, hi = n - 1;
    while (lo <= hi && x >= arr[lo] && x <= arr[hi]) {
        if (arr[hi] == arr[lo])                      // avoid divide by zero
            return (arr[lo] == x) ? lo : -1;
        int pos = lo + ((long)(x - arr[lo]) * (hi - lo)) / (arr[hi] - arr[lo]);
        if (arr[pos] == x) return pos;               // found
        if (arr[pos] < x) lo = pos + 1;              // go right
        else hi = pos - 1;                           // go left
    }
    return -1;                                       // not present
}
```
- For worked example 1 it returns **4**. Multiply **before** dividing, otherwise integer division can make the fraction 0.

#### Complexity (GfG)
| Case | Time |
|---|---|
| Best / average (uniform data) | **O(log₂(log₂ n))** |
| Worst (skewed data) | **O(n)** |
| Auxiliary space | O(1) (iterative) |

#### Interpolation vs binary search (GfG)
| Aspect | Interpolation | Binary |
|---|---|---|
| Next probe | value-based estimate | always the middle |
| Best on | uniformly distributed data | any sorted array |
| Average | O(log log n) | O(log n) |
| Worst case | **O(n)** | **O(log n)** |
| Applicability | only uniform data | universal |
| Complexity of code | more (formula, overflow, divide-by-zero) | simple |

#### Advantages / disadvantages (GfG)
- Advantages: faster than binary search on average for uniform data; mimics how humans search.
- Disadvantages: very poor worst case on non-uniform data; assumes uniform distribution; more complex than binary search.

---

### All four searches compared
| Search | Needs sorted? | Time | Space | Probe rule |
|---|---|---|---|---|
| Linear | No | O(n) | O(1) | next item |
| Jump | Yes | O(√n) | O(1) | every √n-th item, then scan |
| Binary | Yes | O(log n) | O(1) iterative | middle |
| Interpolation | Yes (uniform) | O(log log n) avg, O(n) worst | O(1) | value-based estimate |
| Exponential (not from GfG) | Yes | O(log n) | O(1) | 1, 2, 4, 8 … then binary |

| Search | Where it probes next | Time | Best suited to |
|---|---|---|---|
| **Jump** | fixed steps of **√n**, then a linear scan inside the block found | **O(√n)** | data where jumping back is costly, e.g. a sequential medium |
| **Interpolation** | an **estimated** position, from the value's distance between `arr[low]` and `arr[high]` | **O(log log n)** if values are **uniformly spread**, **O(n)** if not | evenly distributed numeric keys |
| **Binary** | always the **middle** of what is left | **O(log n)** always | the safe general choice |

*All three need the array **sorted** — that is what lets them skip elements at all — and all*
*three need **random access**, so none of them is efficient on a linked list. The optimal*
*jump size is **√n**, which is where the O(√n) comes from. Interpolation search is the only*
*one whose speed depends on the **data** rather than just its size: it is the fastest of the*
*three on evenly spread values and the slowest on skewed ones.*
All three use the sorted order to skip items. They differ in how they choose the next probe.

### Common exam traps & quick MCQ facts
- Jump search optimal block size = **√n**; time **O(√n)**.
- Worst comparisons in jump search = **n/m + m − 1** (= 2√n − 1 at m = √n).
- Performance order: **linear < jump < binary**.
- Jump search goes **backward only once**.
- Interpolation search average = **O(log log n)**, worst = **O(n)**.
- Interpolation search needs **sorted + uniformly distributed** data.
- Interpolation formula: `pos = lo + (x − arr[lo])(hi − lo)/(arr[hi] − arr[lo])`.
- Binary search always probes the **middle**; interpolation probes a **calculated** position.
- All of linear, jump, binary, interpolation use **O(1)** extra space (iterative).
- Only **linear search** works on unsorted data.
- For n = 16, jump step = 4; for n = 100, step = 10.

### How to answer the previous questions
- The paper's searching questions are mostly linear vs binary; possible patterns here:
- **"Name searching algorithms for a sorted array / compare them"** → use the 4-row comparison table (linear, jump, binary, interpolation) with times.
- **"What is the optimal jump size and why?"** → minimise n/m + m − 1 → m = √n → O(√n).
- **"Find x using jump / interpolation search"** → show each probe as in worked example 1 of each part.
- **"When is interpolation search better (or worse) than binary search?"** → better on uniform data (O(log log n)); worse on skewed data (O(n)) — show example 3.

*Source (GfG): jump-search, interpolation-search — https://www.geeksforgeeks.org/dsa/jump-search/, https://www.geeksforgeeks.org/dsa/interpolation-search/. The comparisons table for n, interpolation worked examples 2–3 and the probe calculation of example 1, the C code, exponential-search row and tape/linked-structure remark are (not from GfG).*

## String Matching (Naive & KMP) (0, 0)

**Why it may come:** "string" is one of the common algorithm families. KMP is the standard pattern-matching algorithm after searching topics.

### Problem
- Find all positions where a **pattern** (length m) occurs inside a **text** (length n), n ≥ m.
- Example (GfG): text `abcab`, pattern `ab` → indices **0 and 3**. Text `geeksforgeeks`, pattern `geeks` → **0 and 8**.
- Real life: Ctrl+F in an editor, `grep`, searching a gene in DNA, spam word filters.

### Key terms
| Term | Meaning | Example (`"abcab"`) |
|---|---|---|
| Prefix | starting part | a, ab, abc … |
| Suffix | ending part | b, ab, cab … |
| **Proper** prefix/suffix | not the whole string | "abca" is proper, "abcab" is not |
| Window / shift | the text position where the pattern is currently placed | shift 0, 1, 2 … n−m |

---

### Part A — Naive method

#### Idea (GfG)
- Slide the pattern over the text **one position at a time**. At each position compare the pattern characters one by one; on a full match store the index; then move to the next position.

#### Code (GfG, C++)
```cpp
vector<int> search(const string &pat, const string &txt) {
    int m = pat.length(), n = txt.length();
    vector<int> ans;
    for (int i = 0; i <= n - m; i++) {          // every possible shift
        int j;
        for (j = 0; j < m; j++)
            if (txt[i + j] != pat[j]) break;    // stop at first mismatch
        if (j == m) ans.push_back(i);           // whole pattern matched
    }
    return ans;
}
```
- `search("aaba", "aabaacaadaabaaba")` → **[0, 9, 12]** (GfG).

#### Complexity (GfG)
| Case | Time | Example |
|---|---|---|
| **Best** | **O(n)** | first character of pattern never matches: text `AABCCAADDEE`, pattern `FAA` |
| **Worst** | **O(m × (n − m + 1))** ≈ O(n·m) | all same: text `AAAAAAAAAAAAAAAAAA`, pattern `AAAAA`; or mismatch only at the end: text `AAAAAAAAAAAAAAB`, pattern `AAAAB` |
| Space | O(1) | |
- Worked count (my working): n = 18, m = 5 all `A` → (18 − 5 + 1) × 5 = **70** comparisons.

#### Advantages / disadvantages (GfG)
- Simple, easy to verify, no extra space, fine for short texts.
- Slow on repetitive text; makes **redundant comparisons** — it forgets what it already matched.

---

### Part B — KMP (Knuth–Morris–Pratt)

#### Idea
- After a mismatch, KMP **does not restart** comparing from scratch. It uses what it already matched.
- GfG: "when a mismatch occurs after some matches, we already know some characters in the next window", so those comparisons are skipped.
- The text pointer `i` **never moves backward** → the text is scanned once → **O(n + m)**.

#### LPS array (the preprocessing)
- **LPS** = **L**ongest **P**roper **P**refix which is also a **S**uffix. Built from the **pattern** only, before searching.
- `lps[i]` = length of the longest proper prefix of `pat[0..i]` that is also a suffix of it.
- Meaning: after matching `j` characters and then failing, the first `lps[j−1]` characters of the pattern are **already known to match** — continue from there.

**GfG example — pattern `aabaaac`:**
| i | prefix pat[0..i] | longest proper prefix = suffix | lps[i] |
|---|---|---|---|
| 0 | a | – | 0 |
| 1 | aa | a | 1 |
| 2 | aab | – | 0 |
| 3 | aaba | a | 1 |
| 4 | aabaa | aa | 2 |
| 5 | aabaaa | aa | 2 |
| 6 | aabaaac | – | 0 |
- LPS **`[0, 1, 0, 1, 2, 2, 0]`**.

More LPS arrays:
| Pattern | LPS |
|---|---|
| `abcdabca` (GfG) | [0, 0, 0, 0, 1, 2, 3, 1] |
| `AAAA` | [0, 1, 2, 3] |
| `ABCDE` | [0, 0, 0, 0, 0] |
| `aaba` | [0, 1, 0, 1] |
| `ABABCABAB` (my working) | [0, 0, 1, 2, 0, 1, 2, 3, 4] |

**LPS construction algorithm (GfG):**
1. `lps[0] = 0`, `len = 0` (length of the previous longest prefix-suffix), `i = 1`.
2. **Match** (`pat[i] == pat[len]`): `len++`, `lps[i] = len`, `i++`.
3. **Mismatch and len = 0**: `lps[i] = 0`, `i++`.
4. **Mismatch and len > 0**: `len = lps[len − 1]` and compare again (do **not** move i).

#### Search rules (GfG)
- Two pointers `i` (text) and `j` (pattern).
  - Match → `i++`, `j++`. Full match (`j == m`) → record start `i − j`, set `j = lps[j−1]`.
  - Mismatch: if `j > 0`, set `j = lps[j−1]` (do **not** move `i` back); else `i++`.

#### Worked search trace (GfG input, my step-by-step)
Text `aabaacaadaabaaba` (indices 0–15), pattern `aaba`, LPS `[0, 1, 0, 1]`.
| Step | i, j | What happens |
|---|---|---|
| 1 | 0..3 | a a b a all match → j = 4 → **match at 0**; j = lps[3] = 1 |
| 2 | i = 4, j = 1 | txt[4] = a = pat[1] → i = 5, j = 2 |
| 3 | i = 5, j = 2 | c ≠ b → j = lps[1] = 1; c ≠ a → j = lps[0] = 0; c ≠ a, j = 0 → i = 6 |
| 4 | i = 6..8 | a, a match (j = 2); d ≠ b → j = 1 → j = 0 → i = 9 |
| 5 | i = 9..12 | a a b a match → **match at 9**; j = lps[3] = 1 |
| 6 | i = 13..15 | a, b, a match with pat[1..3] → **match at 12** (reused the overlapping "a") |
- Result **[0, 9, 12]**. Notice step 6: KMP found the overlapping match without re-reading txt[12].

#### Code (C, my code following GfG's algorithm)
```c
#include <stdio.h>
#include <string.h>

void computeLPS(char *pat, int m, int *lps) {
    int len = 0, i = 1;
    lps[0] = 0;
    while (i < m) {
        if (pat[i] == pat[len]) lps[i++] = ++len;   // case 1: extend
        else if (len != 0) len = lps[len - 1];      // case 3: fall back
        else lps[i++] = 0;                          // case 2: no prefix
    }
}

void KMPSearch(char *pat, char *txt) {
    int m = strlen(pat), n = strlen(txt), lps[m];
    computeLPS(pat, m, lps);
    int i = 0, j = 0;
    while (i < n) {
        if (txt[i] == pat[j]) { i++; j++; }
        if (j == m) {                                // full match
            printf("Found at index %d\n", i - j);
            j = lps[j - 1];
        } else if (i < n && txt[i] != pat[j]) {      // mismatch
            if (j != 0) j = lps[j - 1];              // text pointer stays
            else i++;
        }
    }
}

int main() {
    KMPSearch("aaba", "aabaacaadaabaaba");
    return 0;
}
```
- Output: `Found at index 0`, `Found at index 9`, `Found at index 12`.

#### Complexity (GfG)
- LPS construction **O(m)** + search **O(n)** → time **O(n + m)** (worst case too); space **O(m)** for the LPS array.

#### Applications (GfG)
Text-editor search, plagiarism detection, DNA matching in bioinformatics, spam filtering, search-engine indexing.

---

### Part C — Rabin-Karp (short, GfG)
- Compares **hash values** instead of characters: hash of the pattern vs hash of the current text window.
- **Rolling hash**: when the window slides, remove the old first character and add the new last character — O(1) update.
- Hash: `hash(s) = (s[0]·d^(m−1) + s[1]·d^(m−2) + … + s[m−1]·d⁰) mod q` (d = alphabet size, e.g. 256; q = a prime).
- Equal hashes but different strings = **spurious hit** → must verify character by character.
- Time: **average O(n + m)**, **worst O(n·m)** (many collisions); space O(1). Good for **multiple-pattern** search and plagiarism detection.

### Comparison table
| Algorithm | Preprocessing | Matching time (worst) | Average | Extra space | Key idea |
|---|---|---|---|---|---|
| Naive | none | O(n·m) | O(n·m) (often near O(n)) | O(1) | try every shift |
| **KMP** | O(m) LPS | **O(n)** → total O(n + m) | O(n + m) | O(m) | never move back in text |
| Rabin-Karp | O(m) hash | O(n·m) | O(n + m) | O(1) | rolling hash |
| Z algorithm (GfG mention) | – | O(n + m) | O(n + m) | O(n + m) | Z array (not from GfG) |
| Boyer-Moore (not from GfG) | O(m + alphabet) | O(n·m) | sub-linear in practice | O(alphabet) | compare right to left, skip |

![KMP pattern searching: the pattern aaba is matched against the text aabaacaadaabaaba and found at indexes 0, 9 and 12, with the three matches highlighted in the text](images/kmp-lps-gfg.webp)

*The pattern **"aaba"** found at indexes **0, 9 and 12** of the text — note that the matches at 9 and 12 **overlap**, which KMP handles without difficulty. The saving comes from the **LPS array** (longest proper prefix that is also a suffix) computed from the pattern alone: for "aaba" it is **[0, 1, 0, 1]**. On a mismatch after j matched characters, KMP shifts the pattern to `lps[j-1]` instead of restarting, so **the text pointer never moves backwards** — every character of the text is read at most once. That gives **O(n + m)** total: **O(m)** to build the LPS plus **O(n)** to scan, against the naive algorithm's **O(n·m)** worst case (think pattern "aaaa" in text "aaaaaaaa"). (Diagram: GeeksforGeeks, "KMP Algorithm for Pattern Searching".)*
KMP pre-computes how far the pattern can safely shift, so the text is scanned only once.

### Common exam traps & quick MCQ facts
- KMP = **Knuth–Morris–Pratt**; time **O(n + m)**, space **O(m)**.
- LPS = **Longest Proper Prefix which is also Suffix**; built from the **pattern**, not the text.
- `lps[0]` is **always 0**.
- KMP's text pointer **never goes backward**.
- Naive worst case **O(m(n − m + 1))** ≈ O(n·m); best case **O(n)**.
- Naive needs **O(1)** extra space.
- Rabin-Karp uses **hashing / rolling hash**; worst O(n·m) due to **spurious hits**.
- LPS of `AAAA` = [0, 1, 2, 3]; of `ABCDE` = all zeros.
- KMP finds **overlapping** occurrences too (e.g. `aaba` at 9 and 12).
- Number of possible shifts in naive search = **n − m + 1**.

### How to answer the previous questions
- No question has been asked by name yet. Likely patterns:
- **"Compute the LPS / failure function of a pattern"** → fill the prefix table row by row as above.
- **"Trace KMP on text T and pattern P"** → build LPS, then show i, j moves; list match indices.
- **"Time complexity of naive vs KMP vs Rabin-Karp"** → use the comparison table; give best/worst examples of naive.
- **"Why is KMP better than naive?"** → reuses matched characters via LPS; never re-reads the text → O(n + m) instead of O(n·m).

*Source (GfG): kmp-algorithm-for-pattern-searching, naive-algorithm-for-pattern-searching, rabin-karp-algorithm-for-pattern-searching — https://www.geeksforgeeks.org/dsa/kmp-algorithm-for-pattern-searching/, https://www.geeksforgeeks.org/dsa/naive-algorithm-for-pattern-searching/, https://www.geeksforgeeks.org/dsa/rabin-karp-algorithm-for-pattern-searching/. The step-by-step search trace, the C code, the `ABABCABAB` LPS, the 70-comparison count, and the Boyer-Moore / Z rows details are (not from GfG).*

## Branch and Bound (0, 0)

**Why it may come:** the paper lists TSP and NP-hard problems. Branch and bound is the standard exact method for TSP and 0/1 knapsack.

### Definition
- **Simple:** explore the tree of choices, but at each node first ask "**even in the best case, can this branch beat the best answer I already have?**" If not, throw the whole branch away.
- **GfG:** "Branch and bound algorithms are used to find the **optimal solution** for combinatory, discrete, and general mathematical **optimization** problems."
- Branch and bound finds the **optimal solution** of combinatorial / discrete optimisation problems by exploring a **state-space tree** and **cutting off** branches that cannot be better than the best solution found so far.
- Analogy (not from GfG): shopping for the cheapest flight — if a route's first leg alone already costs more than the cheapest full trip you found, you do not look at its connecting flights.

### Three parts
- **Branching:** split the problem into smaller sub-problems (children in the tree).
- **Bounding:** for each node compute an **upper or lower bound** on the best answer inside it.
  - Maximisation (knapsack): **upper bound** = most profit this node could possibly reach.
  - Minimisation (TSP, job assignment): **lower bound** = least cost this node could possibly have.
- **Pruning:** if the bound is worse than the best known solution, **discard** the node.

### What B&B needs that backtracking does not (GfG)
1. A way to compute a **bound** on the objective (criterion function) at each node.
2. The **best value found so far** (often called the incumbent, U or maxProfit).

### Solution representation (GfG)
| Form | Example (items A, B chosen out of A, B, C, D) |
|---|---|
| Variable-size | {A, B} |
| Fixed-size (0/1 vector) | {1, 1, 0, 0} |

### Types (GfG)
| Type | Data structure | Order of exploring | Note |
|---|---|---|---|
| **FIFO** B&B | **Queue** | breadth-first (level by level) | simple, may expand many useless nodes |
| **LIFO** B&B | **Stack** | depth-first | memory-light |
| **Least Cost (LC)** B&B | **Priority queue** (min-heap) | expand the node with the best (lowest) cost bound first | GfG calls it the most intelligent; uses a heuristic cost function |
- GfG LC example: live nodes with costs 12, 16, 10 and 315 → expand the node with cost **10** first; a node whose cost is greater than the current best U is never expanded.
- LC cost in 8-puzzle style problems (not from GfG): `c(x) = f(x) + h(x)` — f = cost so far (depth), h = estimated cost to goal (e.g. misplaced tiles).

### General algorithm (pseudocode, not from GfG)
```
best = -infinity                         // for maximisation
insert root into list L (queue / stack / priority queue)
while L is not empty:
    node = remove next node from L
    if bound(node) <= best: continue     // prune
    for each child of node:              // branch
        if child is a complete feasible solution and value(child) > best:
            best = value(child)          // update incumbent
        if feasible(child) and bound(child) > best:
            insert child into L          // keep only promising nodes
return best
```

### Worked example — 0/1 knapsack by FIFO B&B
**How the bound is computed (GfG):** sort items by value/weight ratio; from the node's profit, greedily add whole items while they fit, then add a **fraction** of the next item: `bound = current profit + whole items + remaining capacity × (value/weight of next item)`. GfG: greedy gives the best answer for the **fractional** knapsack, so it is a valid **upper bound** for 0/1.

**Instance (my working, not from GfG):** W = 10.
| Item | w | v | v/w |
|---|---|---|---|
| I1 | 4 | 40 | 10 |
| I2 | 7 | 42 | 6 |
| I3 | 5 | 25 | 5 |
| I4 | 3 | 12 | 4 |

| Step | Node (decisions) | Profit, weight | Upper bound | Action |
|---|---|---|---|---|
| 1 | root | 0, 0 | 40 + 6×6 = **76** | branch |
| 2 | take I1 | 40, 4 | 40 + 6×6 = 76 | best = 40, enqueue |
| 3 | skip I1 | 0, 0 | 42 + 3×5 = 57 | enqueue |
| 4 | I1, take I2 | weight 11 > 10 | – | infeasible, prune |
| 5 | I1, skip I2 | 40, 4 | 40 + 25 + 1×4 = 69 | enqueue |
| 6 | skip I1, take I2 | 42, 7 | 42 + 3×5 = 57 | best = 42, enqueue |
| 7 | skip I1, skip I2 | 0, 0 | 25 + 12 = 37 | 37 < 42 → **prune** |
| 8 | I1, skip I2, take I3 | **65**, 9 | 65 + 1×4 = 69 | **best = 65**, enqueue |
| 9 | I1, skip I2, skip I3 | 40, 4 | 40 + 12 = 52 | 52 < 65 → **prune** |
| 10 | (skip I1, take I2) dequeued | – | 57 | 57 < 65 → **prune** |
| 11 | I1, I3, take I4 | weight 12 > 10 | – | infeasible |
| 12 | I1, I3, skip I4 | 65, 9 | 65 | not better → stop |
- **Answer 65** (items I1 + I3). Only ~12 nodes were looked at instead of all 2⁴ = 16 leaves (31 nodes) of the full tree.

**GfG instance:** W = 10, items (w, v) = (2, 40), (3.14, 50), (1.98, 100), (5, 95), (3, 30) → maximum profit **235** (items of weight 1.98, 5 and 2: 100 + 95 + 40; total weight 8.98).
- GfG point: the **DP solution does not work if weights are not integers** (like 3.14) — B&B does.

### Complexity (GfG, knapsack)
- Worst case **O(2ⁿ)** — the whole tree may need to be built; best case only one path is fully expanded.
- Space: O(n) for the queue (GfG figure); in practice the live-node list can grow large.
- B&B does **not** change the worst-case class; it speeds up the **typical** case through pruning.

### Other classic problems (GfG list) — how B&B applies
| Problem | Goal | Bound used (not from GfG) |
|---|---|---|
| **0/1 Knapsack** | max profit | fractional-knapsack (greedy) upper bound |
| **Travelling Salesman (TSP)** | min tour cost | reduced cost matrix / sum of two cheapest edges per city ÷ 2 (lower bound) |
| **Job assignment** | min total cost | for unassigned jobs take the cheapest worker (lower bound) |
| **8-puzzle** | fewest moves | depth + number of misplaced tiles |
| N-Queens | any valid placement | used mainly for pruning conflicts |
- Also used in 0-1 integer programming, integer linear programming, network flow, SAT (GfG: discrete and combinatorial optimisation).

### Branch and bound vs backtracking
Backtracking only checks rule violations (feasibility). Branch and bound also uses a **bound on the objective** and the **best-known value** to prune, so it is used for **optimisation**.

| Point | Backtracking | Branch and Bound |
|---|---|---|
| Problem type | decision / find all feasible solutions | **optimisation** (min / max) |
| Pruning rule | constraint broken (infeasible) | bound **not better than best** (and infeasible) |
| Search order | **DFS** only | BFS (FIFO), DFS (LIFO) or best-first (LC) |
| Data structure | recursion stack | queue / stack / priority queue |
| Needs bound function | No | **Yes** |
| Typical problems | N-Queens, Sudoku, graph colouring | 0/1 knapsack, TSP, job assignment |
| Stops when | first / all solutions found | the list of live nodes is empty (optimum proven) |
(comparison rows partly not from GfG)

### Knapsack solved four ways (GfG comparison)
| Approach | Note |
|---|---|
| Greedy | correct only for **fractional** knapsack |
| Dynamic Programming | fails if **weights are not integers** |
| Brute force | tries all 2ⁿ subsets |
| Backtracking | prunes infeasible nodes, but has no bound |
| **Branch & Bound** | prunes using bounds → better than backtracking when bounds are tight |

### Good and bad
- Good (GfG): does not explore all nodes, finds the optimum in reasonable time for moderate sizes, does not revisit nodes; avoids repeated nodes.
- Bad (GfG): can still take very long on some inputs; the tree can become huge in the worst case — exponential time and memory on large problems.
- Quality depends on the **tightness of the bound** — a loose bound prunes little (not from GfG).

![A state space tree for 0/1 knapsack solved by branch and bound: each level decides one item IN or OUT, green nodes are feasible and the red nodes are infeasible, with the sub-trees below them pruned](images/branch-and-bound-gfg.jpg)

*A **state space tree** for 0/1 knapsack with capacity W = 10. Each level decides one item — the left branch takes it **IN**, the right branch leaves it **OUT** — so a full search would reach 2⁵ = 32 leaves. The **red nodes are where the bound fails** (here the weight already exceeds the capacity), and the whole sub-tree under a red node is **pruned — never explored at all**. That is the "bound" half of the name, and the only difference from plain backtracking: backtracking prunes a branch when it becomes **infeasible**, while branch and bound also prunes a branch whose **best possible value cannot beat the best answer already found**. The two surviving leaves shown give weight 8.98 for $235 and weight 9.98 for $225, so the first wins. The worst case is still **exponential** — pruning saves time in practice, not in theory — and the node to expand next is chosen by **LIFO (DFS), FIFO (BFS) or least-cost** order. (Diagram: GeeksforGeeks, "0/1 Knapsack using Branch and Bound".)*
Only branches that could beat the current best are explored.

### Common exam traps & quick MCQ facts
- B&B is for **optimisation** problems; backtracking for **feasibility / constraint** problems.
- FIFO B&B uses a **queue** (BFS); LIFO B&B uses a **stack** (DFS); LC B&B uses a **priority queue**.
- **Least Cost (LC)** is the "intelligent" variant — it uses a heuristic cost function.
- Maximisation → **upper bound**; minimisation → **lower bound**.
- Knapsack B&B bound = **greedy fractional knapsack** value.
- Worst-case time is still **exponential** (O(2ⁿ) for knapsack).
- TSP, 0/1 knapsack, job assignment, 8-puzzle → classic **B&B** problems.
- B&B builds a **state-space tree**, like backtracking.
- DP knapsack needs **integer weights**; B&B does not.
- A node is pruned when its bound is **not better** than the best solution found so far.

### How to answer the previous questions
- No question has been asked by name yet; the paper's TSP / NP-hard items connect here.
- **"Which technique solves TSP / 0/1 knapsack exactly?"** → Branch and bound (or DP for knapsack with integer weights); explain branching, bounding, pruning.
- **"Branch and bound vs backtracking"** → use the comparison table (optimisation vs feasibility, BFS/LC vs DFS, bound function).
- **"Types of branch and bound"** → FIFO (queue), LIFO (stack), LC (priority queue) with one line each.
- **"Solve this knapsack by B&B"** → sort by ratio, compute fractional upper bounds, show the node table as in the worked example.

*Source (GfG): introduction-to-branch-and-bound-data-structures-and-algorithms-tutorial, 0-1-knapsack-using-branch-and-bound — https://www.geeksforgeeks.org/dsa/introduction-to-branch-and-bound-data-structures-and-algorithms-tutorial/, https://www.geeksforgeeks.org/dsa/0-1-knapsack-using-branch-and-bound/. The pseudocode, the I1–I4 worked table, the bounds for TSP / job assignment / 8-puzzle, the analogy and some comparison rows are (not from GfG).*

## Floyd–Warshall & Johnson (All-Pairs Shortest Path) (0, 0)

**Why it may come:** the MCQs ask "which technique finds all-pairs shortest distances" and "which data structure suits Floyd–Warshall". A full question on the algorithm is the natural next step.

### Problem
- Find the shortest distance between **every pair** of vertices (not just from one source). Weights may be negative but there must be **no negative cycle**.
- Output is a **V × V distance matrix**: cell (i, j) = shortest distance from i to j.
- Real life (GfG): network routing tables, shortest routes between every pair of airports, road-network analysis.

### Floyd–Warshall (dynamic programming)
**Idea (GfG):** treat each vertex **k** in turn as a possible **intermediate (stop-over) vertex**. "By the time vertex k is considered, all shortest paths using only vertices 0 to k−1 have already been computed."

**Optimal substructure (GfG):** if the shortest path i → j passes through k, then the parts i → k and k → j are also shortest paths.

1. Start with matrix `dist[i][j]` = edge weight (0 on the diagonal, ∞ if no edge).
2. For each vertex `k` (as an **intermediate** vertex), for every pair `(i, j)`:
   `if dist[i][k] + dist[k][j] < dist[i][j] then dist[i][j] = dist[i][k] + dist[k][j]`.
3. After all k, `dist` holds all shortest distances.
```
for k in 0..V-1
  for i in 0..V-1
    for j in 0..V-1
      dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
```
- **The k loop must be the outermost loop.** Putting i or j outside gives wrong answers (not from GfG).
- DP recurrence (not from GfG wording): `D^k[i][j] = min( D^(k−1)[i][j],  D^(k−1)[i][k] + D^(k−1)[k][j] )`, with `D^0` = the weight matrix.
- Time **O(V³)**. Space: **O(V²)** for the matrix (GfG's code updates the input matrix in place, so it counts O(1) *extra*). Uses an **adjacency matrix**.

#### C++ code (GfG)
```cpp
void floydWarshall(vector<vector<int>> &dist) {
    int V = dist.size();
    int INF = 1e8;                                   // "no edge"
    for (int k = 0; k < V; k++)                      // intermediate vertex
        for (int i = 0; i < V; i++)                  // source
            for (int j = 0; j < V; j++)              // destination
                if (dist[i][k] != INF && dist[k][j] != INF)   // avoid INF + x overflow
                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
}
```
- The `!= INF` check stops "∞ + something" from overflowing into a wrong small number.

### Own small example
Vertices 1, 2, 3. Edges: 1→2 = 3, 2→3 = 2, 1→3 = 8.
- Start: d(1,2)=3, d(2,3)=2, d(1,3)=8.
- k = 2: d(1,3) = min(8, d(1,2) + d(2,3) = 5) = **5**.
- Result: 1→3 costs 5 (through vertex 2).

### Full worked example — 4 vertices, every matrix (my working)
Edges: 1→2 = 3, 1→4 = 7, 2→1 = 8, 2→3 = 2, 3→1 = 5, 3→4 = 1, 4→1 = 2.

**D0 (input)**
| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 0 | 3 | ∞ | 7 |
| 2 | 8 | 0 | 2 | ∞ |
| 3 | 5 | ∞ | 0 | 1 |
| 4 | 2 | ∞ | ∞ | 0 |

**D1 (k = 1)** — changes: d(2,4) = 8 + 7 = 15, d(3,2) = 5 + 3 = 8, d(4,2) = 2 + 3 = 5
| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 0 | 3 | ∞ | 7 |
| 2 | 8 | 0 | 2 | 15 |
| 3 | 5 | 8 | 0 | 1 |
| 4 | 2 | 5 | ∞ | 0 |

**D2 (k = 2)** — changes: d(1,3) = 3 + 2 = 5, d(4,3) = 5 + 2 = 7
| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 0 | 3 | 5 | 7 |
| 2 | 8 | 0 | 2 | 15 |
| 3 | 5 | 8 | 0 | 1 |
| 4 | 2 | 5 | 7 | 0 |

**D3 (k = 3)** — changes: d(1,4) = 5 + 1 = 6, d(2,1) = 2 + 5 = 7, d(2,4) = 2 + 1 = 3
| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 0 | 3 | 5 | 6 |
| 2 | 7 | 0 | 2 | 3 |
| 3 | 5 | 8 | 0 | 1 |
| 4 | 2 | 5 | 7 | 0 |

**D4 (k = 4) = final** — changes: d(2,1) = 3 + 2 = 5, d(3,1) = 1 + 2 = 3, d(3,2) = 1 + 5 = 6
| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 0 | 3 | 5 | 6 |
| 2 | 5 | 0 | 2 | 3 |
| 3 | 3 | 6 | 0 | 1 |
| 4 | 2 | 5 | 7 | 0 |
- Exam tip: in D^k, **row k and column k never change** (going through k itself adds nothing), and the diagonal stays 0 — fill only the other cells.

**GfG example (5 vertices):** input rows `[0,4,∞,5,∞] [∞,0,1,∞,6] [2,∞,0,3,∞] [∞,∞,1,0,2] [1,∞,∞,4,0]` → output rows `[0,4,5,5,7] [3,0,1,4,6] [2,6,0,3,5] [3,7,1,0,2] [1,5,5,4,0]`.

### Negative cycles
- Floyd–Warshall works with **negative edges** but **not negative cycles** (a cycle whose total weight is < 0 — then "shortest" is −∞).
- Detection (GfG): after the run, if any **diagonal entry `dist[i][i]` < 0**, a negative cycle exists.
- Example (my working): 1→2 = 1, 2→1 = −3 → at k = 2, d(1,1) = 1 + (−3) = −2 < 0 → negative cycle.

### Getting the actual path (not from GfG)
- Keep `next[i][j]` (first hop) or `pred[i][j]`; whenever dist[i][j] is improved through k, set `next[i][j] = next[i][k]`. Then follow next[][] from i until j.

### Johnson's algorithm
Another all-pairs method for **sparse** graphs. It re-weights edges (using Bellman–Ford) so that Dijkstra can be run from every vertex. Time `O(V² log V + V·E)`, space O(V²).
- GfG: "The idea of Johnson's algorithm is to **re-weight all edges and make them all positive**, then apply **Dijkstra's algorithm for every vertex**."

**Steps (GfG):**
1. Add a new vertex **s** with a 0-weight edge to every vertex.
2. Run **Bellman–Ford** from s → distances `h[v]` (vertex "potentials"). If Bellman–Ford finds a **negative cycle**, stop.
3. **Re-weight** every edge: `w'(u, v) = w(u, v) + h[u] − h[v]` — always ≥ 0.
4. Remove s and run **Dijkstra from every vertex** on the new weights.
5. Convert back: `d(u, v) = d'(u, v) − h[u] + h[v]`.

**Why it is safe (GfG):**
- Non-negative: since h are shortest distances, `h[v] ≤ h[u] + w(u, v)` → `w(u, v) + h[u] − h[v] ≥ 0`.
- Same shortest paths: every s → t path changes by exactly `h[s] − h[t]` (the middle h values cancel), so the **ranking of paths does not change**.

**Small worked example (my working):** edges A→B = −2, B→C = 3, A→C = 2.
- Bellman–Ford from new vertex S: h(A) = 0, h(B) = −2, h(C) = 0.
- New weights: w'(A,B) = −2 + 0 − (−2) = **0**; w'(B,C) = 3 + (−2) − 0 = **1**; w'(A,C) = 2 + 0 − 0 = **2** (all ≥ 0).
- Dijkstra from A: d'(A,C) = min(0 + 1, 2) = 1 → real d(A,C) = 1 − h(A) + h(C) = **1** (path A→B→C = −2 + 3 ✓).
- GfG's 4-vertex example gets h[] = {0, −5, −1, 0}.

**Complexity (GfG):** Bellman–Ford O(VE) + V × Dijkstra → **O(V² log V + VE)**; space O(V²). For a complete graph (E = V²) it equals Floyd–Warshall; for **sparse** graphs it is much faster.

### Floyd–Warshall vs Johnson vs repeated Dijkstra
| Point | Floyd–Warshall | Johnson | Dijkstra from every vertex | Bellman–Ford from every vertex |
|---|---|---|---|---|
| Technique | **Dynamic programming** | Bellman–Ford + Dijkstra (re-weighting) | Greedy | DP / relaxation |
| Negative edges | Yes | Yes | **No** | Yes |
| Negative cycle | detects (diagonal < 0) | detects (in Bellman–Ford) | – | detects |
| Time | **O(V³)** | O(V² log V + VE) | O(V(V + E) log V) | O(V²E) |
| Best for | **dense** graphs, small V | **sparse** graphs | sparse, non-negative | rarely used |
| Representation | adjacency **matrix** | adjacency list | adjacency list | edge list |
| Code size | 3 loops, very short | long | medium | short |
(last two columns not from GfG)

### Choosing
| Need | Use |
|---|---|
| One source, non-negative | Dijkstra |
| One source, negative edges | Bellman–Ford |
| All pairs, dense graph | Floyd–Warshall O(V³) |
| All pairs, sparse graph | Johnson |

### Advantages / disadvantages of Floyd–Warshall (GfG)
- Advantages: handles negative edges; all pairs in one run; very simple code; good for dense graphs.
- Disadvantages: cannot handle negative cycles; O(V³) is too slow for large sparse graphs; needs O(V²) matrix; Johnson is preferred for sparse graphs.
- Related (GfG): **Kleene's algorithm** (a generalisation) converts finite automata to regular expressions; Warshall's algorithm (boolean version) finds **transitive closure** (not from GfG).

![Floyd-Warshall setup: a 5 by 5 distance matrix over vertices A to E holding edge weights, 0 on the diagonal and 10^8 standing for infinity where no direct edge exists, beside the directed weighted graph it came from](images/floyd-warshall-gfg.webp)

*The starting state. **dist[i][j] begins as the direct edge weight**, **0 on the diagonal** (no cost to stay put) and **infinity — written 10⁸ to avoid overflow when two are added — wherever there is no direct edge**. The algorithm is then three nested loops: for each **intermediate vertex k**, for every pair (i, j), ask whether **going i → k → j is shorter than the best i → j found so far**, and keep the smaller. After trying every vertex as a stop-over, the matrix holds the shortest distance between **every pair**. That is **O(V³) time and O(V²) space** — worse than running Dijkstra from one source, but it solves all pairs at once and, unlike Dijkstra, it **tolerates negative edge weights**. A **negative value appearing on the diagonal** afterwards means the graph contains a **negative cycle**. (Diagram: GeeksforGeeks, "Floyd-Warshall Algorithm".)*
Try each vertex as a "stop-over" and keep any shorter route.

| # | Step | Why it is there |
|---|---|---|
| 1 | Add a **new vertex s** with a **0-weight edge to every vertex** | gives a source that can reach everything without changing any existing path |
| 2 | Run **Bellman-Ford from s** to get a potential **h(v)** for each vertex | Bellman-Ford is the only one that tolerates negative edges — and it also **reports a negative cycle**, in which case Johnson stops here |
| 3 | **Reweight** every edge: **w'(u,v) = w(u,v) + h(u) − h(v)** | this is provably **never negative**, yet it changes every path between the same two vertices by the same amount, so the **shortest path does not change** |
| 4 | Run **Dijkstra from every vertex** on the reweighted graph | now legal, because no weight is negative any more |
| 5 | **Undo** the shift: **d(u,v) = d'(u,v) − h(u) + h(v)** | converts the distances back to the original weights |

**Why bother:** Johnson gives all-pairs shortest paths in **O(V·E·log V)**, which beats
Floyd–Warshall's **O(V³)** on a **sparse** graph, while still coping with **negative edges**
(but not negative cycles). On a dense graph, Floyd–Warshall is simpler and just as fast.
Johnson's five steps.

### Common exam traps & quick MCQ facts
- All-pairs shortest path technique: **Floyd–Warshall = Dynamic Programming**.
- Floyd–Warshall data structure: **adjacency matrix** (2-D array).
- Time **O(V³)**, space **O(V²)**; three nested loops with **k outermost**.
- Works with negative **edges**, fails with negative **cycles**; detect via negative **diagonal**.
- Johnson = **Bellman–Ford once + Dijkstra V times**; time **O(V² log V + VE)**.
- Johnson re-weighting: **w' = w + h[u] − h[v]**.
- For **sparse** graphs prefer Johnson; for **dense** graphs Floyd–Warshall.
- Dijkstra alone **cannot** handle negative edges — that is why Johnson re-weights first.
- In D^k, row k and column k stay the same as in D^(k−1).
- Boolean version of the same triple loop = **Warshall's transitive closure** (not from GfG).

### How to answer the previous questions
- **"Which technique finds all-pairs shortest distances?"** → Floyd–Warshall (dynamic programming), O(V³); Johnson for sparse graphs.
- **"Which data structure suits Floyd–Warshall?"** → adjacency matrix / 2-D distance matrix (O(V²) space).
- **"Apply Floyd–Warshall to this graph"** → write D0, then D1 … Dn using `min(d[i][j], d[i][k] + d[k][j])`, as in the 4-vertex example; keep row/column k fixed to save time.
- **"How does Johnson handle negative weights?"** → Bellman–Ford potentials, re-weight to non-negative, Dijkstra from each vertex, convert back.

*Source (GfG): shortest-path-algorithms-a-complete-guide, floyd-warshall-algorithm-dp-16, johnsons-algorithm — https://www.geeksforgeeks.org/dsa/shortest-path-algorithms-a-complete-guide/, https://www.geeksforgeeks.org/dsa/floyd-warshall-algorithm-dp-16/, https://www.geeksforgeeks.org/dsa/johnsons-algorithm/. The 3-vertex and 4-vertex matrix examples, the negative-cycle example, path reconstruction, the Johnson A-B-C example, the D^k recurrence wording, Warshall closure remark and the last two comparison columns are (not from GfG).*

## Two Pointer Technique (0, 0)

### What is the Two Pointer technique?
A technique that uses **two index variables ("pointers")** to scan through an array, list or string — instead of one — so that many problems that would naturally need a **nested loop (O(n²))** can be solved in a **single pass (O(n))** after the data is sorted.
- GfG: "a simple yet powerful strategy where you use two indices (pointers) that traverse a data structure" in the **same or opposite directions**.
- Analogy (not from GfG): two people searching a bookshelf for two books whose prices add to 500 taka — one starts from the cheap end, one from the expensive end, and they walk toward each other.

### When to use it (GfG)
1. **Sorted input** — finding pairs or ranges in a sorted array.
2. **Pairs or sub-arrays** — the question is about two elements or a range, not one element.
3. **Sliding-window problems** — a window grows / shrinks based on a condition.
4. **Linked lists** — **slow–fast pointers** for cycle detection, finding the middle node, palindrome check.
- GfG problem families: searching & optimisation (pair sums, sub-arrays), sorting & manipulation (swaps with opposite pointers), **intersection & merge** of two arrays.

### Two main patterns
```
Opposite-direction pointers  : one pointer starts at the LEFT end, the
    other at the RIGHT end, and they move towards each other
    -> used for problems like "find a pair with a given sum" in a
    SORTED array
Same-direction pointers        : both pointers start together (or nearby)
    and move FORWARD, one usually leading the other
    -> used for sliding-window-style problems (longest substring, etc.)
```
| Pattern | Start | Move rule | Classic problems |
|---|---|---|---|
| Opposite direction | i = 0, j = n − 1 | move i or j depending on a comparison | pair sum, palindrome check, reverse array, container with most water |
| Same direction (read/write) | both at 0 | fast pointer reads, slow pointer writes | remove duplicates, move zeros |
| Sliding window | left = right = 0 | right expands, left shrinks when a rule breaks | longest substring without repeating chars |
| Slow–fast (linked list) | both at head | slow 1 step, fast 2 steps | cycle detection (Floyd), middle node |
| Two arrays | i in A, j in B | advance the smaller side | merge two sorted arrays, intersection |

### Core example (GfG): pair with sum = target in a sorted array
- `arr = [10, 20, 35, 50]`, target 70 → **true** (20 + 50). `arr = [10, 20, 30]`, target 70 → **false**.

**Naive (GfG): O(n²) time, O(1) space**
```
for i = 0 to n-1:
    for j = i+1 to n-1:
        if arr[i] + arr[j] == target:
            return true
return false
```

**Two pointers (GfG): O(n) time, O(1) space**
```python
def two_sum(arr, target):
    left, right = 0, len(arr) - 1
    while left < right:
        sum_val = arr[left] + arr[right]
        if sum_val == target:
            return True          # found
        elif sum_val < target:
            left += 1            # need a bigger sum
        else:
            right -= 1           # need a smaller sum
    return False
```
**Trace (my working)** for [10, 20, 35, 50], target 70:
| left | right | sum | action |
|---|---|---|---|
| 0 (10) | 3 (50) | 60 | 60 < 70 → left++ |
| 1 (20) | 3 (50) | **70** | found → true |

**Why it never misses a pair (GfG):**
- When we move **left** forward: `arr[left] + arr[right]` was too small, and `arr[right]` is the **largest** remaining value — so `arr[left]` cannot reach the target with any other element. Safe to drop it.
- When we move **right** backward: the sum was too large, and `arr[left]` is the **smallest** remaining value — so `arr[right]` is too big with everyone. Safe to drop it.

### Opposite-direction example: pairs with sum in a range [A, B]
Given a sorted array, count how many pairs `(i, j)` have `A ≤ X[i] + X[j] ≤ B`. A brute-force check of every pair costs O(N²). The two-pointer trick brings it to **O(N log N)** (dominated by the initial sort):
```
sort the array first                                  — O(N log N)

atMost(limit):                     // count pairs with sum <= limit
    count = 0; i = 0; j = N - 1
    while i < j:
        if X[i] + X[j] <= limit:
            count += (j - i)   // X[i] paired with EVERY element up to j
                                // all also satisfy the sum, since sorted
            i += 1
        else:
            j -= 1
    return count

answer = atMost(B) - atMost(A - 1)     // pairs with sum <= B, minus
                                        // pairs with sum <= A-1
```
**Why `count += (j - i)` is valid:** because the array is sorted, if `X[i] + X[j] <= limit`, then `X[i]` paired with *any* element between `i+1` and `j` also sums to no more than `limit` (they're all ≤ `X[j]`) — so all `(j - i)` of those pairs can be counted at once, without checking each one individually.
```
Example: X = [1, 3, 5, 7], A = 6, B = 10
atMost(10): pairs summing <= 10 -> (1,3)(1,5)(1,7)(3,5)(3,7) = 5
atMost(5):  pairs summing <= 5  -> (1,3) = 1
answer = 5 - 1 = 4 pairs: (1,5) (1,7) (3,5) (3,7)
```
Pointer trace of `atMost(10)` (my working): i=0, j=3: 1+7=8 ≤ 10 → count += 3 → i=1; 3+7=10 ≤ 10 → count += 2 → i=2; i=2 < j=3: 5+7=12 > 10 → j=2; stop → **5**.

### Why it beats the nested-loop approach
A nested loop checks every one of the `N(N-1)/2` pairs individually — O(N²). The two-pointer sweep only ever moves `i` forward or `j` backward, so together they take at most `N` steps total across the whole pass — O(N) after the O(N log N) sort, so the *overall* complexity is **O(N log N)**, dominated by sorting rather than by the pair-scanning itself.

### Same-direction example 1: remove duplicates from a sorted array in place (not from GfG)
```c
int removeDuplicates(int a[], int n) {
    if (n == 0) return 0;
    int slow = 0;                       // last position of the unique part
    for (int fast = 1; fast < n; fast++)
        if (a[fast] != a[slow])         // new value found
            a[++slow] = a[fast];        // write it next to the unique part
    return slow + 1;                    // number of unique elements
}
// a = {1, 1, 2, 2, 3} -> returns 3, array starts with {1, 2, 3}
```
- `fast` reads every element once, `slow` writes → O(n) time, O(1) space.

### Same-direction example 2: sliding window — longest substring without repeating characters (GfG lists this problem; walkthrough my working)
- `"abcabcbb"` → answer **3** ("abc").
- Right pointer adds a character; if it is already in the window, move the left pointer forward until the repeat is gone; record the best window length.
- Each pointer moves at most n times → **O(n)**.

### Slow–fast pointers on a linked list (GfG mentions; detail not from GfG)
- **Middle node:** slow moves 1, fast moves 2; when fast reaches the end, slow is at the **middle**.
- **Cycle detection (Floyd's tortoise and hare):** if there is a loop, fast eventually **meets** slow; if fast reaches NULL, no loop. O(n) time, O(1) space.

### Palindrome check (opposite direction, not from GfG)
- i = 0, j = n − 1; while i < j: if s[i] ≠ s[j] → not a palindrome; else i++, j−−. `"madam"` → palindrome; O(n).

### Other classic two-pointer problems
Two Sum in a sorted array, **closest two sum**, Three Sum / Four Sum (fix one or two elements, two-pointer the rest), Trapping Rain Water, removing duplicates from a sorted array in place, checking if a string is a palindrome, **moving zeros to the end while keeping order**, longest substring without repeating characters (GfG list).

| Problem | Brute force | With two pointers |
|---|---|---|
| Pair sum (sorted) | O(n²) | **O(n)** |
| Pair sum (unsorted) | O(n²) | O(n log n) (sort first) |
| 3-Sum | O(n³) | **O(n²)** (sort + fix one + two pointers) (not from GfG) |
| Remove duplicates (sorted) | O(n²) shifting | O(n) |
| Merge two sorted arrays (sizes m, n) | – | O(m + n) |
| Cycle in linked list | O(n) extra space with hashing | O(n) time, **O(1)** space |

### Two pointers vs hashing vs binary search for pair sum (not from GfG)
| Method | Time | Extra space | Needs sorted? |
|---|---|---|---|
| Nested loops | O(n²) | O(1) | No |
| Sort + two pointers | O(n log n) | O(1) | sorts it |
| For each element, binary search the other | O(n log n) | O(1) | Yes |
| Hash set | O(n) average | O(n) | No |

### Advantages / limitations
- Advantages (GfG): fewer operations than nested loops, **in-place / O(1) extra memory**, works for searching, sorting and optimisation, simple to write.
- Limitations (not from GfG): opposite-direction version usually needs **sorted** data; sorting destroys the original indices; does not fit problems that need all pairs listed explicitly (output itself can be O(n²)).

![Two pointer technique on the sorted array -8, 1, 4, 6, 10, 45 with target 16: left points at -8 and right at 10, their sum is 2, which is smaller than the target, so the left pointer moves right](images/two-pointer-move-gfg.webp)

*One step of the technique, searching the sorted array for a pair summing to 16. `left` is on **-8**, `right` is on **10**, and their sum is **2 < 16**. Because the array is **sorted**, the only way to make the sum bigger is to **move `left` right** — moving `right` left could only make it smaller. (Symmetrically, if the sum were too big, only moving `right` left could help.) Each step therefore eliminates one element for good, so the scan is **O(n)** after sorting, against **O(n²)** for checking every pair with nested loops, and it uses **O(1)** extra space. Note the prerequisite the first step of this problem relies on: the array must be **sorted** for the reasoning to hold. (Diagram: GeeksforGeeks, "Two Pointers Technique".)*
When the current pair's sum is too small, only moving `i` right can increase it (since the array is sorted); when too large, only moving `j` left can decrease it — this is exactly what lets both pointers together sweep the whole array in one linear pass.

### Common exam traps & quick MCQ facts
- Two pointers turns many **O(n²)** pair scans into **O(n)** (plus O(n log n) if sorting is needed).
- Opposite-direction pair-sum needs a **sorted** array.
- Sum too small → move **left** forward; sum too large → move **right** backward.
- Extra space is **O(1)** — in-place technique.
- Floyd's cycle detection = **slow–fast** two pointers (tortoise and hare).
- Middle of a linked list in one pass: fast moves **2**, slow moves **1**.
- 3-Sum with sorting + two pointers = **O(n²)**.
- Sliding window is a **same-direction** two-pointer method.
- Merging two sorted arrays (merge step of merge sort) is a two-pointer process: **O(m + n)**.
- Counting pairs in [A, B] = atMost(B) − atMost(A − 1).

### How to answer the previous questions
- No previous question is listed for this topic; the [A, B] pair-count example above is built for the "count pairs whose sum lies in a range" style of exam question.
- **"Count pairs with A ≤ X[i] + X[j] ≤ B efficiently"** → sort, then `atMost(B) − atMost(A − 1)` with two pointers → O(N log N).
- **"Find a pair with a given sum in a sorted array"** → left/right pointers, show the trace table, O(n) time O(1) space; compare with the O(n²) nested loop.
- **"Detect a loop / find the middle of a linked list"** → slow–fast pointers.
- **"Remove duplicates / move zeros in place"** → slow (write) and fast (read) pointers.

*Source (GfG): Two Pointers Technique, When should I use two pointer approach? — https://www.geeksforgeeks.org/dsa/two-pointers-technique/, https://www.geeksforgeeks.org/dsa/when-should-i-use-two-pointer-approach/. The A≤(P+Q)≤B worked example and its `atMost(B) - atMost(A-1)` trick are my own working (not from GfG), applying the general GfG technique to this specific exam question. The traces, the remove-duplicates code, sliding-window / slow-fast / palindrome details, the pattern and comparison tables and the analogy are also (not from GfG).*
