<!-- TOC START -->
**Table of Contents** — 15 subtopics · 146 questions

- [Sorting Algorithms & Complexity (40)](#sorting-algorithms--complexity-40)
- [Graph Traversal Algorithms (BFS & DFS) (17)](#graph-traversal-algorithms-bfs--dfs-17)
- [Graph Algorithms (Shortest Path & Minimum Spanning Tree) (16)](#graph-algorithms-shortest-path--minimum-spanning-tree-16)
- [Algorithm Analysis & Asymptotic Complexity (15)](#algorithm-analysis--asymptotic-complexity-15)
- [Searching Algorithms (14)](#searching-algorithms-14)
- [Dynamic Programming & Greedy Algorithms (9)](#dynamic-programming--greedy-algorithms-9)
- [Graph Theory & Isomorphism (7)](#graph-theory--isomorphism-7)
- [Greedy Algorithms (Fractional Knapsack) (6)](#greedy-algorithms-fractional-knapsack-6)
- [Searching & Graph Algorithms (6)](#searching--graph-algorithms-6)
  - [Graph Algorithms (MST) (1)](#graph-algorithms-mst-1)
  - [Searching Algorithms (1)](#searching-algorithms-1)
  - [Number Theory Programs (Prime Numbers) (2)](#number-theory-programs-prime-numbers-2)
  - [General Knowledge (1)](#general-knowledge-1)
  - [Binary Search Tree Construction (1)](#binary-search-tree-construction-1)
- [Dynamic Programming (5)](#dynamic-programming-5)
- [Graph Representation (Adjacency Matrix vs List) (4)](#graph-representation-adjacency-matrix-vs-list-4)
- [Divide and Conquer & Matrix Multiplication (3)](#divide-and-conquer--matrix-multiplication-3)
- [Heap & Priority Queue (2)](#heap--priority-queue-2)
- [Huffman Coding & Data Compression (1)](#huffman-coding--data-compression-1)
- [NP-Completeness & Complexity Reduction (1)](#np-completeness--complexity-reduction-1)

<!-- TOC END -->

---

## Sorting Algorithms & Complexity (40)

1. **(a) Algorithm এর Computational Complexity এর মধ্যে পার্থক্য**
   (b) Bubble sort algorithm প্রয়োগ করে নিম্ন লিখিত সংখ্যানুক্রমিক এবং বর্ণানুক্রমিক ক্রমানুসারে সাজানোর ধাপসমূহ প্রদর্শন করে দেখান: *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

   Answer:

   (a) Algorithm vs Computational Complexity

   | Point | Algorithm | Computational Complexity |
   |---|---|---|
   | Meaning | A finite step-by-step procedure to solve a problem | A measure of the resources that procedure needs |
   | Answers | "How is the problem solved?" | "How costly is that solution?" |
   | Form | Pseudocode, flowchart or program | A function of input size, written in Big-O |
   | Types | Sorting, searching, graph, greedy, DP | Time complexity and space complexity |
   | Example | The steps of bubble sort | Bubble sort is `O(n²)` time, `O(1)` space |

   (b) Bubble sort steps. The data list was not printed with the question, so a numeric list `5, 1, 4, 2` and an alphabetic list `D, B, C, A` are used.

   Numeric — 5, 1, 4, 2
   - Pass 1: `1, 4, 2, 5`
   - Pass 2: `1, 2, 4, 5`
   - Pass 3: `1, 2, 4, 5` (no swap, so sorted)

   Alphabetic — D, B, C, A
   - Pass 1: `B, C, A, D`
   - Pass 2: `B, A, C, D`
   - Pass 3: `A, B, C, D`

   - The rule is identical for both: compare each adjacent pair and swap if the left one is larger. Letters are compared by ASCII value, so `A < B < C < D`.

2. **Explain the **QuickSort** algorithm with an example. Analyze its best-case, average-case, and worst-case time complexities.** *[Officer (IT) 31 Jul 2026 bscs 03 (ET: N/A)]*

Answer: Quick sort is a divide-and-conquer sorting algorithm. It picks one element as pivot, moves all smaller elements to its left and all larger ones to its right, then sorts the two sides recursively.

   Steps
   - Choose a pivot — first, last, middle or a random element.
   - Partition the array so that `left part < pivot < right part`. The pivot now sits at its final sorted position.
   - Apply the same steps recursively on the left part and the right part.
   - Recursion stops when a part holds 0 or 1 element.

   Two partition schemes
   - Lomuto — scan from the left, keeping index `i` of the last smaller element; swap whenever a smaller element is found. Simple to write.
   - Hoare — scan from both ends and swap a larger element on the left with a smaller one on the right. Faster, does fewer swaps.

   Example — sort `10, 80, 30, 90, 40` with the last element as pivot
   - Pivot 40 → `10, 30, [40], 90, 80`
   - Left `10, 30`: pivot 30 → `10, [30]`
   - Right `90, 80`: pivot 80 → `[80], 90`
   - Result: `10, 30, 40, 80, 90`

   Time complexity
   - Best case `Ω(n log n)` — the pivot splits the array into two equal halves every time, giving `T(n) = 2T(n/2) + n`.
   - Average case `Θ(n log n)` — the split is unequal but still reasonable.
   - Worst case `O(n²)` — the pivot is always the smallest or largest element, so one side is empty, giving `T(n) = T(n−1) + n`. This is exactly what happens on an already sorted array with a first- or last-element pivot.
   - Space: `O(log n)` for the recursion stack when partitions are balanced, `O(n)` when they are skewed. Quick sort is not stable.

   How Quick Sort partitions the array
   ![Quick sort partitioning an array around a pivot, moving every element smaller than the pivot to its left and every larger element to its right, with the pivot finishing in its final sorted position](images/quick-sort-partition-gfg.webp)

   *One partition pass puts the pivot where it belongs for ever, and splits the rest into "smaller" and "larger". Nothing crosses that line again. (Diagram: GeeksforGeeks, "Quick Sort".)*

   ![The recursion tree of quick sort, each partition splitting the array into two smaller subarrays which are partitioned again until single elements remain](images/quick-sort-recursion-gfg.webp)

   *Balanced splits give a recursion depth of log n and **O(n log n)**; a pivot that is always the smallest or largest element gives depth n and the **O(n²)** worst case — which is exactly what happens on already-sorted data with a first-element pivot. (Diagram: GeeksforGeeks, "Quick Sort".)*

3. **Write the Best case, worst case and average case time complexity for the following sorting algorithms.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1365 (ET: BUET)]*

| Algorithms | Best Case | Worst Case | Average Case |
|---|---|---|---|
| Selection sort |  |  |  |
| Insertion sort |  |  |  |
| Merge sort |  |  |  |
| Quick sort |  |  |  |
| Heap sort |  |  |  |

   Answer:

   | Algorithms | Best Case | Worst Case | Average Case | Auxiliary space |
   |---|---|---|---|---|
   | Selection sort | O(n²) | O(n²) | O(n²) | O(1) |
   | Insertion sort | O(n) | O(n²) | O(n²) | O(1) |
   | Merge sort | O(n log n) | O(n log n) | O(n log n) | O(n) |
   | Quick sort | O(n log n) | O(n²) | O(n log n) | O(n) |
   | Heap sort | O(n log n) | O(n log n) | O(n log n) | O(1) |

   - Selection sort always scans the whole unsorted part to find the minimum, so the comparison count never changes — all three cases are `O(n²)`.
   - Insertion sort reaches `O(n)` in the best case because on already sorted data the inner while loop never executes.
   - Merge sort and heap sort are independent of how the data is arranged, so their three cases are identical.
   - Quick sort falls to `O(n²)` only when the pivot produces the most unbalanced split possible.
   - Merge sort is the only one here that is not in place; it needs `O(n)` extra memory.

4. **Explain the Quick Sort algorithm with a suitable example. Under what conditions does Quick Sort exhibit its worst-case time complexity, and why does this situation occur?** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1420 (ET: E-Zone)]*

Answer: Quick sort selects a pivot, partitions the array so that smaller elements go left and larger go right, then sorts both sides recursively.

   Example — `7, 2, 9, 4` with the last element as pivot
   - Pivot 4 → `2, [4], 7, 9`
   - Left `2` is already sorted; right `7, 9`: pivot 9 → `7, [9]`
   - Result: `2, 4, 7, 9`

   Worst-case condition
   - It occurs when the pivot turns out to be the smallest or the largest element at every level of recursion.
   - The partition then yields one part with `n−1` elements and one empty part, instead of two halves.

   When this happens in practice
   - The array is already sorted in ascending order and the first or last element is chosen as pivot.
   - The array is sorted in descending order with the same pivot rule.
   - All elements are equal, if the partition scheme does not handle duplicates properly.

   Why it costs O(n²)
   - The recurrence becomes `T(n) = T(n−1) + O(n)`.
   - Expanding gives `n + (n−1) + (n−2) + ... + 1 = n(n+1)/2`, which is `O(n²)`.
   - Recursion depth becomes `n` instead of `log n`, so stack space also rises to `O(n)`.

   How it is avoided
   - Random pivot selection — the preferred fix, because there is no fixed input pattern that triggers the worst case.
   - Median-of-three (first, middle, last) pivot, which is close to ideal but adds a little overhead.
   - Introsort switches to heap sort once recursion goes too deep.

   The partition step
   ![An array being partitioned around a chosen pivot, smaller values collected on the left and larger values on the right](images/quick-sort-partition-gfg.webp)

   *Quick sort degrades to O(n²) when the partitions are maximally unbalanced — sorted or reverse-sorted input with a naive pivot choice. Randomising the pivot, or taking the median of three, makes that case vanishingly unlikely. (Diagram: GeeksforGeeks, "Quick Sort".)*

5. **(b) Write down the selection sort algorithm. Find out the best case, average case, and worst case time completely.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1448 (ET: N/A)]*

Answer: Selection sort repeatedly finds the smallest element in the unsorted part and places it at the front of that part.

   ```
   SelectionSort(A, n)
     for i = 0 to n-2
         min = i
         for j = i+1 to n-1
             if A[j] < A[min]
                 min = j
         swap A[i] and A[min]
   ```

   Complexity analysis
   - The outer loop runs `n−1` times.
   - For a given `i`, the inner loop runs `n−1−i` times.
   - Total comparisons `= (n−1) + (n−2) + ... + 1 = n(n−1)/2`
   - `n(n−1)/2 = (n² − n)/2`, which is `O(n²)`.

   - Best case: `O(n²)` — even on already sorted data the inner loop still scans the entire unsorted part, because the algorithm cannot know the minimum without checking.
   - Average case: `O(n²)`
   - Worst case: `O(n²)`
   - Swaps: only `n−1`, the fewest among the simple sorts, which makes it useful when writing to memory is expensive.
   - Space complexity `O(1)` — it sorts in place. It is not a stable sort, because a swap can jump an equal element over another.

   Selection sort
   ![Selection sort scanning the unsorted part of the array for the smallest element and swapping it into the next position of the sorted part](images/selection-sort-gfg.webp)

   *Find the minimum of the unsorted region, swap it to the front of that region, repeat. The number of comparisons is fixed at n(n−1)/2 no matter how the data is arranged — so best, average and worst are all **O(n²)**. Its one advantage is that it performs at most **n−1 swaps**. (Diagram: GeeksforGeeks, "Selection Sort".)*

6. **Sort the following array using Insertion sort. 14, 33, 27, 10, 35, 19, 48, 44.** *[BREB Assistant Programmer (AP) 21.02.2025 compact it 1334 (ET: N/A)]*

Answer: Insertion sort takes one element at a time and inserts it into its correct place among the elements already sorted on its left.

   Initial: `14, 33, 27, 10, 35, 19, 48, 44`

   | Pass | Key | Array after the pass |
   |---|---|---|
   | 1 | 33 | 14, 33, 27, 10, 35, 19, 48, 44 |
   | 2 | 27 | 14, 27, 33, 10, 35, 19, 48, 44 |
   | 3 | 10 | 10, 14, 27, 33, 35, 19, 48, 44 |
   | 4 | 35 | 10, 14, 27, 33, 35, 19, 48, 44 |
   | 5 | 19 | 10, 14, 19, 27, 33, 35, 48, 44 |
   | 6 | 48 | 10, 14, 19, 27, 33, 35, 48, 44 |
   | 7 | 44 | 10, 14, 19, 27, 33, 35, 44, 48 |

   Final answer
   - Sorted array: `10, 14, 19, 27, 33, 35, 44, 48`
   - In passes 4 and 6 the key was already larger than everything on its left, so no shifting was needed. That is why insertion sort reaches `O(n)` on nearly sorted data.

   Insertion sort
   ![Insertion sort taking the next element and shifting the larger sorted elements one place right to open a gap for it, like arranging playing cards in the hand](images/insertion-sort-gfg.png)

   *Exactly how a card player sorts a hand: pick the next card and slide it back past every larger card already held. Best case on nearly-sorted data is **O(n)**, worst case **O(n²)** — which is why it is used as the base case inside fast hybrid sorts. (Diagram: GeeksforGeeks, "Insertion Sort".)*

7. **Sort this array using merge sort 12, 45, 23, 6, 80, 20.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*


Answer: **Merge sort** is a **divide-and-conquer** algorithm. It splits the array into halves until each part holds a single element — a single element is already sorted — then **merges** the parts back together in order. The real work is in the merge step.

   Given array: `12, 45, 23, 6, 80, 20`

   Divide phase — keep halving until each part has one element
   ```
   [12, 45, 23, 6, 80, 20]
        /              \
   [12, 45, 23]      [6, 80, 20]
     /     \           /     \
   [12]  [45, 23]    [6]   [80, 20]
          /   \             /   \
       [45]  [23]        [80]  [20]
   ```

   Merge phase — combine two sorted lists by always taking the smaller front element

| Step | Merge | Result |
|---|---|---|
| 1 | `[45]` + `[23]` | `[23, 45]` |
| 2 | `[12]` + `[23, 45]` | `[12, 23, 45]` |
| 3 | `[80]` + `[20]` | `[20, 80]` |
| 4 | `[6]` + `[20, 80]` | `[6, 20, 80]` |
| 5 | `[12, 23, 45]` + `[6, 20, 80]` | `[6, 12, 20, 23, 45, 80]` |

   How one merge works — step 5 in detail
   ```
   Left : 12 23 45          Right: 6 20 80          Output: [ ]
   compare 12 vs 6  -> take 6                       Output: [6]
   compare 12 vs 20 -> take 12                      Output: [6, 12]
   compare 23 vs 20 -> take 20                      Output: [6, 12, 20]
   compare 23 vs 80 -> take 23                      Output: [6, 12, 20, 23]
   compare 45 vs 80 -> take 45                      Output: [6, 12, 20, 23, 45]
   left is empty    -> copy the rest of right       Output: [6, 12, 20, 23, 45, 80]
   ```

   **Final answer: `6, 12, 20, 23, 45, 80`**

   Complexity

| Case | Time | Why |
|---|---|---|
| Best | `O(n log n)` | the split is always even, whatever the input |
| Average | `O(n log n)` | same |
| Worst | `O(n log n)` | same |
| Space | `O(n)` | the temporary array used in merging |

   - Recurrence: `T(n) = 2T(n/2) + O(n)` — two halves plus an `O(n)` merge. The recursion tree has `log₂ n` levels, each costing `O(n)`, so the total is `n log n`.
   - With 6 elements: `log₂ 6 ≈ 3` levels of splitting, matching the diagram above.

   Points to note
   - Merge sort is **stable** — equal elements keep their original order — because the merge takes from the **left** half when the two fronts are equal (`<=`).
   - It is **not in place**: the `O(n)` extra array is its main cost, and the reason quick sort is usually faster in practice.
   - It is the right choice for **linked lists** (no extra array needed) and for **external sorting** of data too large for memory.

   Merge sort, divide and then combine
   ![Merge sort dividing an array in half repeatedly until single elements remain](images/merge-sort-divide-gfg.webp)

   ***Divide* — keep halving until every piece holds one element, which is trivially sorted. (Diagram: GeeksforGeeks, "Merge Sort".)*

   ![The merge phase of merge sort, combining pairs of sorted subarrays into larger sorted arrays until the whole array is sorted](images/merge-sort-final-gfg.webp)

   ***Conquer* — merge the sorted pieces back in pairs. Merging two sorted lists of total length n takes exactly n comparisons at most, and there are log n levels, giving **O(n log n)** in every case. (Diagram: GeeksforGeeks, "Merge Sort".)*

8. **What is the worst-case time and space complexity of quicksort? Briefly explain how this worst-case behavior can occur.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 428 (ET: BIBM)]*


Answer:
   - **Worst-case time complexity: `O(n²)`**
   - **Worst-case space complexity: `O(n)`**, from the recursion stack. The partitioning itself is in place and uses only `O(1)` auxiliary memory.

   Why the worst case happens
   - Quick sort's speed depends entirely on the **pivot splitting the array evenly**. The worst case is the **most unbalanced split possible**: the pivot turns out to be the **smallest or the largest** element at every recursive call.
   - Partition then produces one sub-array of size `n−1` and one of size `0` — nothing is thrown away except the pivot itself.

   The arithmetic
   ```
   Recurrence:  T(n) = T(n-1) + T(0) + O(n) = T(n-1) + cn

   Expanding:   T(n) = cn + c(n-1) + c(n-2) + ... + c(1)
                     = c [ n + (n-1) + ... + 1 ]
                     = c . n(n+1)/2
                     = O(n^2)
   ```
   - Compare this with the balanced case, `T(n) = 2T(n/2) + O(n) = O(n log n)`. The only difference is where the pivot lands.
   - Recursion depth becomes `n` instead of `log n`, which is why the **stack** grows to `O(n)` — and on a large array it can actually overflow.

   The common triggers

| Trigger | Why it breaks |
|---|---|
| **Already sorted input**, ascending or descending, with a **first-** or **last-element pivot** | the pivot is always the extreme element |
| **All elements identical**, with a partition scheme that does not handle equal keys | every element goes to one side |
| An adversary who knows the pivot rule | they can construct the worst input deliberately |

   - The irony worth stating: **sorted input is the easiest case for insertion sort and the hardest for quick sort.**

   How it is avoided in practice

| Fix | Effect |
|---|---|
| **Randomised pivot** | no fixed input pattern can trigger the worst case; expected time `O(n log n)` |
| **Median-of-three** (first, middle, last) | cheap, and defeats sorted input |
| **Three-way partition** (`<`, `=`, `>`) | handles arrays with many duplicates |
| **Introsort** — switch to heap sort past a depth limit | guarantees `O(n log n)` worst case; this is what C++ `std::sort` does |

   Points to note
   - Full picture: best `Ω(n log n)`, average `Θ(n log n)`, worst `O(n²)`; space `O(log n)` average and `O(n)` worst.
   - Quick sort is **not stable**, because a swap can move an equal element past another.
   - Despite the `O(n²)` worst case it is usually the **fastest comparison sort in practice** — it is in place and very cache-friendly, and with a random pivot the worst case essentially never occurs.

9. **Why Quick sort worst complexity in O(n^2)? Explain with example.** *[BKSP Assistant Programmer 13.07.2024 compact it 1458 (ET: N/A)]*

Answer: Quick sort reaches `O(n²)` in the worst case because the partition step can fail to divide the array into balanced halves.

   Reason
   - Partition itself costs `O(n)` at every level.
   - If each pivot leaves one side empty, there are `n` levels instead of `log n`.
   - Total work `= n + (n−1) + (n−2) + ... + 1 = n(n+1)/2 = O(n²)`.

   Example — sort `1, 2, 3, 4, 5` taking the first element as pivot
   - Pivot 1 → left empty, right `2, 3, 4, 5` (4 comparisons)
   - Pivot 2 → left empty, right `3, 4, 5` (3 comparisons)
   - Pivot 3 → left empty, right `4, 5` (2 comparisons)
   - Pivot 4 → left empty, right `5` (1 comparison)
   - Total comparisons `= 4 + 3 + 2 + 1 = 10 = n(n−1)/2` for n = 5, which grows as `O(n²)`.

   - Compare with the best case, where a balanced split gives depth `log n` and total cost `O(n log n)`.
   - Remedy: randomised pivot or median-of-three pivot selection.

   Why the worst case is quadratic
   ![The recursion tree of quick sort showing how each level splits the array, with unbalanced splits producing a deep, narrow tree](images/quick-sort-recursion-gfg.webp)

   *If every partition peels off just one element, the tree has **n** levels instead of log n, and each level still costs O(n) comparisons — hence n × n. (Diagram: GeeksforGeeks, "Quick Sort".)*

10. **In a quicksort algorithm taking the first element as a pivot element. Now Analyze the time complexity of the quicksort algorithm when all services of the quicks sort algorithm are already sorted.** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1455 (ET: BUET)]*


    Answer: With the **first element as pivot** on an **already sorted array**, quick sort hits its **worst case** and runs in **`O(n²)`**.

    Why
    - In a sorted array the first element is the **smallest** of that sub-array.
    - So after partitioning, the left side has **0** elements and the right side has **`n−1`** — the most unbalanced split possible. Nothing is discarded except the pivot.
    - The recursion therefore goes `n` levels deep instead of `log n`.

    Step by step on `[1, 2, 3, 4, 5]`
    ```
    pivot = 1 -> left []        right [2,3,4,5]   (4 comparisons)
    pivot = 2 -> left []        right [3,4,5]     (3 comparisons)
    pivot = 3 -> left []        right [4,5]       (2 comparisons)
    pivot = 4 -> left []        right [5]         (1 comparison)
    done
    total comparisons = 4 + 3 + 2 + 1 = 10 = n(n-1)/2
    ```

    The analysis
    ```
    Recurrence:  T(n) = T(0) + T(n-1) + O(n) = T(n-1) + cn

    T(n) = cn + c(n-1) + c(n-2) + ... + c(1)
         = c [ n + (n-1) + ... + 1 ]
         = c . n(n+1)/2
         = O(n^2)
    ```

    Final answer

| | Value |
|---|---|
| **Time complexity** | **`O(n²)`** |
| **Space complexity** | **`O(n)`** — the recursion stack is `n` deep |
| Comparisons | `n(n−1)/2` |
| Partition work | still `O(n)` per level, but there are `n` levels instead of `log n` |

    - On a large sorted array this can actually **overflow the call stack**, not merely run slowly.

    How to restore `O(n log n)`

| Fix | Effect |
|---|---|
| **Random pivot** | the input order no longer matters; expected `O(n log n)` |
| **Median-of-three** (first, middle, last) | on sorted input the middle element is the true median — a perfect split |
| **Introsort** | switch to heap sort past a depth limit, guaranteeing `O(n log n)` |

    Points to note
    - The irony to state in the answer: **already sorted input is the best case for insertion sort and the worst case for quick sort.**
    - A descending sorted array is equally bad — the first element is then always the largest.
    - This is exactly why no production library uses a plain first-element pivot.

11. **(খ) Bubble sort algorithm ব্যবহার করে নিচের সংখ্যাগুলো sort করুন। প্রতিটি ধাপ প্রদর্শন করতে হবে।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
13, 14, 23, 4, 6

    Answer: Bubble sort compares each adjacent pair and swaps them when they are out of order. After every pass the largest remaining element settles at the end.

    Initial: `13, 14, 23, 4, 6`

    Pass 1
    - (13, 14) no swap → `13, 14, 23, 4, 6`
    - (14, 23) no swap → `13, 14, 23, 4, 6`
    - (23, 4) swap → `13, 14, 4, 23, 6`
    - (23, 6) swap → `13, 14, 4, 6, 23`  ← 23 fixed

    Pass 2
    - (13, 14) no swap
    - (14, 4) swap → `13, 4, 14, 6, 23`
    - (14, 6) swap → `13, 4, 6, 14, 23`  ← 14 fixed

    Pass 3
    - (13, 4) swap → `4, 13, 6, 14, 23`
    - (13, 6) swap → `4, 6, 13, 14, 23`  ← 13 fixed

    Pass 4
    - (4, 6) no swap → `4, 6, 13, 14, 23`  ← no swap in this pass, so the array is sorted

    Final answer
    - Sorted array: `4, 6, 13, 14, 23`
    - Total passes 4, total swaps 6.

12. **Write a liner algorithm two sorted item merge. Why this algorithm takes O(n) time complexity?** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 591 (ET: BUET)]*

Answer: Two sorted arrays are merged by comparing their front elements and always taking the smaller one.

    ```
    Merge(A[1..m], B[1..n], C)
      i = 1; j = 1; k = 1
      while i <= m and j <= n
          if A[i] <= B[j]
              C[k] = A[i]; i = i + 1
          else
              C[k] = B[j]; j = j + 1
          k = k + 1
      while i <= m                 // copy whatever remains of A
          C[k] = A[i]; i = i + 1; k = k + 1
      while j <= n                 // copy whatever remains of B
          C[k] = B[j]; j = j + 1; k = k + 1
    ```

    Example: `A = 1, 4, 7` and `B = 2, 5` → `C = 1, 2, 4, 5, 7`

    Why it is O(n)
    - Each comparison moves exactly one element from A or B into C, and that element is never examined again.
    - Both index pointers only move forward; they never go back, so there is no repeated work.
    - The total number of steps therefore equals the total number of elements, `m + n`.
    - Taking `n = m + n` as the combined input size, the running time is `O(n)` — linear.
    - Auxiliary space is `O(m + n)` because the output array C is separate. Using `<=` in the comparison keeps the merge stable, which is why merge sort is a stable sort.

13. **(a) The complexity of merge sort is T(n) = 2T\left(\frac{n}{2}\right) + n. Explain how the above equation is derived?** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 479 (ET: N/A)]*

Answer: The recurrence comes directly from the three steps of divide and conquer.

    Step 1 - Divide
    - The array of size `n` is split into two halves at the middle index.
    - Finding the middle is a single calculation, so this costs `O(1)`.

    Step 2 - Conquer
    - Each half of size `n/2` is sorted by the same merge sort, recursively.
    - Cost of the two recursive calls = `T(n/2) + T(n/2) = 2T(n/2)`.

    Step 3 - Combine
    - The two sorted halves are merged into one sorted array.
    - Merging compares front elements, and each of the `n` elements is copied exactly once, so this costs `cn`, that is `O(n)`.

    Putting them together
    - `T(n) = O(1) + 2T(n/2) + O(n)`
    - The constant is absorbed into the linear term, giving `T(n) = 2T(n/2) + n`
    - Base case: `T(1) = O(1)`, since a single element is already sorted.

    Solving it
    - The recursion tree has `log₂ n` levels, and each level performs `O(n)` merge work.
    - Total `= n × log₂ n`, so `T(n) = O(n log n)`.
    - By the Master Theorem with `a = 2, b = 2, f(n) = n`: `n^(log_b a) = n¹ = n = f(n)`, which is Case 2 and gives `Θ(n log n)`.

   Where the recurrence comes from
   ![An array being split in half at each level of merge sort until single elements are reached](images/merge-sort-divide-gfg.webp)

   *T(n) = 2T(n/2) + n reads straight off the picture: **2** subproblems of size **n/2** (the two halves), plus **n** work to merge them. The tree has log n levels, each costing n, so the total is n log n. (Diagram: GeeksforGeeks, "Merge Sort".)*

14. **Sort the following data using merge sort. Also mention best and worst case of the algorithm.** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 459 (ET: BUET)]*

Answer: The data list was not printed with the question, so `38, 27, 43, 3, 9, 82, 10` is used to show the method.

    Divide phase
    ```
    [38, 27, 43, 3, 9, 82, 10]
        /                  \
    [38, 27, 43]         [3, 9, 82, 10]
      /      \             /        \
    [38]  [27, 43]      [3, 9]    [82, 10]
    ```

    Merge phase
    - `[27] + [43]` → `[27, 43]`
    - `[38] + [27, 43]` → `[27, 38, 43]`
    - `[3] + [9]` → `[3, 9]`, `[82] + [10]` → `[10, 82]`
    - `[3, 9] + [10, 82]` → `[3, 9, 10, 82]`
    - `[27, 38, 43] + [3, 9, 10, 82]` → `[3, 9, 10, 27, 38, 43, 82]`

    Best and worst case
    - Best case: `O(n log n)`
    - Average case: `O(n log n)`
    - Worst case: `O(n log n)`
    - All three are identical, because merge sort always splits into equal halves no matter how the input is arranged. Only the exact number of comparisons varies slightly, not the growth rate.
    - Auxiliary space: `O(n)`, which is its main drawback. It is a stable sort and is the standard choice for linked lists and external sorting.

15. **Which short uses divide and conquer technique?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*


    Answer: **Merge sort** and **Quick sort** use the divide-and-conquer technique.

    What divide and conquer means
    - **Divide** — break the problem into smaller sub-problems of the same kind.
    - **Conquer** — solve each sub-problem recursively, until it is small enough to solve directly.
    - **Combine** — put the sub-solutions together into the answer for the whole.

    How each of the two sorts fits that pattern

| | Merge sort | Quick sort |
|---|---|---|
| **Divide** | split the array into two **equal halves** at the midpoint — trivial work | **partition** around a pivot, so everything smaller is on the left and everything larger on the right — this is the real work |
| **Conquer** | sort each half recursively | sort each side recursively |
| **Combine** | **merge** the two sorted halves — this is the real work | **nothing to do**; the pivot is already in its final place |
| Heavy step | the **combine** | the **divide** |
| Time | `O(n log n)` always | `O(n log n)` average, `O(n²)` worst |
| Space | `O(n)` | `O(log n)` average |
| Stable | yes | no |

    - They are mirror images of each other: merge sort does the easy split and the hard join; quick sort does the hard split and no join at all.

    Other divide-and-conquer algorithms worth naming
    - **Binary search** — `O(log n)`. It divides and conquers but is a **searching** algorithm, not a sorting one, so it is not the answer to this question.
    - **Heap sort** is **not** divide and conquer; it is **selection-based**, using a heap to find the maximum each time.
    - Others: Strassen's matrix multiplication, Karatsuba multiplication, the closest-pair-of-points problem, and the maximum-subarray problem.

    Points to note
    - If the question asks for **one** sorting algorithm, answer **merge sort** — it is the textbook illustration of divide and conquer.
    - Bubble, selection and insertion sort are **not** divide and conquer; they are simple iterative comparison sorts.

16. **Fastest sorting algorithms?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*


    Answer: **Quick sort** is generally the **fastest comparison-based sorting algorithm in practice**, with **`O(n log n)`** average time.

    Why quick sort wins in practice, even though merge sort and heap sort share the same `O(n log n)`
    - **The smallest constant factor.** Big-O hides the constant; quick sort's inner loop is a simple scan-and-swap.
    - **It sorts in place**, so it allocates nothing and copies nothing.
    - **It is cache-friendly** — the partition scan walks through memory sequentially, which modern CPUs handle very fast.
    - Merge sort needs `O(n)` extra memory and copies data between arrays; heap sort jumps all over the array, which defeats the cache.

    The comparison sorts

| Algorithm | Best | Average | Worst | Space | Stable | Note |
|---|---|---|---|---|---|---|
| **Quick sort** | `O(n log n)` | **`O(n log n)`** | `O(n²)` | `O(log n)` | no | fastest in practice |
| Merge sort | `O(n log n)` | `O(n log n)` | **`O(n log n)`** | `O(n)` | **yes** | guaranteed worst case |
| Heap sort | `O(n log n)` | `O(n log n)` | `O(n log n)` | **`O(1)`** | no | in place and guaranteed, but poor cache use |
| Insertion sort | **`O(n)`** | `O(n²)` | `O(n²)` | `O(1)` | yes | best for very small or nearly sorted arrays |

    The theoretical limit
    - **`O(n log n)` is the lower bound for any comparison-based sort.** The proof is a counting argument: `n` items have `n!` possible orders, a binary decision tree needs at least `log₂(n!) ≈ n log n` comparisons to tell them apart. **No comparison sort can beat it.**

    The sorts that go below the bound
    - They are allowed to, because they do not compare elements against each other — they use the **value** of the key directly. They only work on restricted data.

| Algorithm | Time | Works only when |
|---|---|---|
| **Counting sort** | `O(n + k)` | keys are integers in a small range `0..k` |
| **Radix sort** | `O(n · k)` | keys are integers or fixed-length strings of `k` digits |
| **Bucket sort** | `O(n + k)` average | keys are uniformly distributed over a known range |

    Points to note
    - The honest answer: **quick sort for general use; counting or radix sort if the data is small-range integers; insertion sort for tiny arrays.**
    - Real libraries use **hybrids**. C++ `std::sort` uses **introsort** (quick sort, switching to heap sort at a depth limit and insertion sort for small parts); Python and Java use **Timsort** (merge sort plus insertion sort, tuned for partly sorted data).

17. **Bubble sort, Quick sort and Merge sort algorithm এর Worst case complexity নির্ণয় কর।** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*


    Answer: (Answered in English, as required for IT topics.)

| Algorithm | Worst-case time | Auxiliary space | When the worst case happens |
|---|---|---|---|
| **Bubble sort** | **`O(n²)`** | `O(1)` | array sorted in **reverse** order |
| **Quick sort** | **`O(n²)`** | `O(n)` | pivot is always the **smallest or largest** element |
| **Merge sort** | **`O(n log n)`** | `O(n)` | **every** input — the case does not vary |

    Derivation for each

    **Bubble sort**
    ```
    Pass 1 : n-1 comparisons
    Pass 2 : n-2 comparisons
      ...
    Pass n-1 : 1 comparison
    Total = (n-1) + (n-2) + ... + 1 = n(n-1)/2 = O(n^2)
    ```
    - Worst input is a reverse-sorted array, where **every** comparison causes a swap.

    **Quick sort**
    ```
    Unbalanced partition: T(n) = T(n-1) + O(n)
    T(n) = n + (n-1) + ... + 1 = n(n+1)/2 = O(n^2)
    ```
    - Happens when the pivot is always an extreme element — classically a first-element pivot on an already sorted array.
    - Space is `O(n)` because recursion goes `n` levels deep instead of `log n`.

    **Merge sort**
    ```
    T(n) = 2T(n/2) + O(n)
    log2(n) levels, each costing O(n)  ->  T(n) = O(n log n)
    ```
    - The split is **always** at the midpoint, so the input order changes nothing. Best, average and worst are all `O(n log n)`.

    Full picture

| | Best | Average | Worst | Space | Stable |
|---|---|---|---|---|---|
| Bubble sort | `O(n)` with the swapped flag | `O(n²)` | `O(n²)` | `O(1)` | **yes** |
| Quick sort | `O(n log n)` | `O(n log n)` | `O(n²)` | `O(log n)` avg, `O(n)` worst | no |
| Merge sort | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(n)` | **yes** |

    Points to note
    - Quick sort has the **worst** worst case of the three on paper, yet is the **fastest in practice** — because it is in place, cache-friendly, and the worst case is avoided entirely by a random or median-of-three pivot.
    - Merge sort is the one to choose when the worst case must be **guaranteed**, or when stability is needed.
    - Bubble sort's `O(n)` best case exists **only** with the early-stop `swapped` flag. Without it, even a sorted array takes `O(n²)`.

18. **Write down the pseudocode of quick sort algorithm through recursive algorithm. Express the arrange complexity off this algorithm.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 667 (ET: N/A)]*


    Answer:

    Pseudocode
    ```
    QuickSort(A, low, high)
      if low < high
          pi = Partition(A, low, high)      // pivot lands at its final index
          QuickSort(A, low, pi - 1)         // sort the left side
          QuickSort(A, pi + 1, high)        // sort the right side

    Partition(A, low, high)                 // Lomuto scheme
      pivot = A[high]
      i = low - 1                           // index of the last smaller element
      for j = low to high - 1
          if A[j] <= pivot
              i = i + 1
              swap A[i] and A[j]
      swap A[i+1] and A[high]               // put the pivot in its place
      return i + 1
    ```

    How it works
    - `Partition` scans the sub-array once and rearranges it so that everything `<= pivot` comes first, everything larger comes after, and the pivot sits exactly between them — **at its final sorted position**.
    - That element is then never moved again, and the two sides are sorted recursively. There is **no combine step**: when both sides are sorted, the whole array is sorted.

    Dry run of one partition on `[7, 2, 1, 6, 8, 5]`, pivot = 5
    ```
    j=0: A[0]=7 > 5           -> no action            7 2 1 6 8 5
    j=1: A[1]=2 <= 5  i=0     -> swap A[0],A[1]       2 7 1 6 8 5
    j=2: A[2]=1 <= 5  i=1     -> swap A[1],A[2]       2 1 7 6 8 5
    j=3: A[3]=6 > 5           -> no action            2 1 7 6 8 5
    j=4: A[4]=8 > 5           -> no action            2 1 7 6 8 5
    end: swap A[i+1]=A[2] with A[5]                   2 1 5 6 8 7
    pivot index returned = 2 ; 5 is now final
    ```

    Complexity

| Case | Time | Recurrence | When |
|---|---|---|---|
| **Best** | `Ω(n log n)` | `T(n) = 2T(n/2) + O(n)` | the pivot lands at the middle every time |
| **Average** | `Θ(n log n)` | balanced on average over random inputs | the usual case |
| **Worst** | `O(n²)` | `T(n) = T(n−1) + O(n)` | the pivot is always the smallest or largest |

    - In the balanced case the recursion tree has `log₂ n` levels, and every level does `O(n)` partitioning work → `n log n`.
    - In the unbalanced case there are `n` levels → `n + (n−1) + … + 1 = n(n+1)/2 = O(n²)`.
    - **Space:** `O(log n)` average and `O(n)` worst, for the **recursion stack**. Partitioning itself is in place and uses `O(1)` auxiliary memory.

    Points to note
    - Quick sort is **not stable**, because a swap can move an equal element past another.
    - **Hoare's partition** scans from both ends and does fewer swaps than Lomuto's, so libraries prefer it; Lomuto's is easier to write and to explain in an exam.
    - To avoid the worst case: a **random** pivot, or **median-of-three**. To bound it absolutely: **introsort**.

19. **How many member of swapping is needed to sort the number sequence 5, 8, 3, 6, 2 in ascending order using bubble sort.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 672 (ET: N/A)]*


    Answer: **7 swaps are needed.**

    Initial: `5, 8, 3, 6, 2`

| Pass | Comparisons and swaps | Array after the pass | Swaps |
|---|---|---|---|
| 1 | (5,8) no · (8,3) **swap** · (8,6) **swap** · (8,2) **swap** | `5, 3, 6, 2, 8` | 3 |
| 2 | (5,3) **swap** · (5,6) no · (6,2) **swap** | `3, 5, 2, 6, 8` | 2 |
| 3 | (3,5) no · (5,2) **swap** | `3, 2, 5, 6, 8` | 1 |
| 4 | (3,2) **swap** | `2, 3, 5, 6, 8` | 1 |

    - **Sorted array: `2, 3, 5, 6, 8`**
    - **Total swaps = 3 + 2 + 1 + 1 = 7**

    Checking the answer a second way — count the inversions
    - An **inversion** is a pair `(i, j)` with `i < j` but `A[i] > A[j]`. **Bubble sort's swap count is exactly the number of inversions**, because each swap of adjacent elements removes exactly one.
    ```
    Array: 5  8  3  6  2

    pairs with 5 : (5,3) (5,2)                 -> 2
    pairs with 8 : (8,3) (8,6) (8,2)           -> 3
    pairs with 3 : (3,2)                       -> 1
    pairs with 6 : (6,2)                       -> 1
    pairs with 2 : none                        -> 0
                                       total   = 7  ✓
    ```
    - The two methods agree, which confirms the trace.

    Points to note
    - **Swaps ≠ comparisons.** This array makes `4+3+2+1 = 10` comparisons but only **7** swaps. Read the question carefully — it asks for swaps.
    - Minimum swaps = 0 (already sorted); maximum = `n(n−1)/2` = 10 here (reverse sorted).
    - Only **adjacent** elements are ever swapped in bubble sort; that restriction is why it cannot do better than `O(n²)` on average.

20. **(i) Bubble sort Algorithm লিখুন। এ অ্যালগরিদমটির Time Complexity বের করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 783 (ET: N/A)]*


    Answer: (Answered in English, as required for IT topics.)

    Algorithm
    ```
    BubbleSort(A, n)
      for i = 0 to n-2
          swapped = false
          for j = 0 to n-2-i
              if A[j] > A[j+1]
                  swap A[j] and A[j+1]
                  swapped = true
          if swapped == false
              break                // nothing moved: already sorted, stop early
    ```

    How it works
    - Compare each pair of **adjacent** elements and swap them when they are in the wrong order.
    - After pass `i`, the largest `i+1` elements have "bubbled up" to the end and are final — which is why the inner loop stops at `n-2-i`.
    - The `swapped` flag is the optimisation: if a whole pass makes no swap, the array is already sorted and the algorithm stops.

    Time complexity — the derivation
    ```
    Pass 1 : n-1 comparisons
    Pass 2 : n-2 comparisons
      ...
    Pass n-1 : 1 comparison

    Total = (n-1) + (n-2) + ... + 2 + 1
          = n(n-1)/2
          = (n^2 - n)/2
    ```
    - Dropping the constant and the lower-order term gives **`O(n²)`**.

| Case | Time | When |
|---|---|---|
| **Best** | **`O(n)`** | already sorted — one pass, no swap, the flag stops it |
| **Average** | `O(n²)` | random order |
| **Worst** | `O(n²)` | reverse sorted — every comparison causes a swap |
| **Space** | `O(1)` | only a temporary variable for the swap |

    Example — sort `5, 1, 4, 2`
    ```
    Pass 1 : (5,1) swap -> 1,5,4,2 ; (5,4) swap -> 1,4,5,2 ; (5,2) swap -> 1,4,2,5
    Pass 2 : (1,4) no   ;            (4,2) swap -> 1,2,4,5
    Pass 3 : (1,2) no   -> no swap in this pass, so stop
    Result : 1, 2, 4, 5
    ```

    Points to note
    - Bubble sort is **stable** — it only swaps when `A[j] > A[j+1]`, strictly greater, so equal elements never cross.
    - The `O(n)` best case exists **only** with the `swapped` flag. Without it, even a sorted array costs `O(n²)`.
    - It is the slowest of the common sorts and is taught for its clarity, not for use. Insertion sort is better on nearly sorted data, and selection sort does fewer writes.

   প্রতিটি পাসে যা ঘটে
   ![Bubble sort passes, each one pushing the next largest element into its final position at the end of the array](images/bubble-sort-gfg.webp)

   *প্রথম পাসে n−1টি তুলনা, দ্বিতীয় পাসে n−2টি … মোট n(n−1)/2 — তাই Time Complexity **O(n²)**, Space **O(1)**। (Diagram: GeeksforGeeks, "Bubble Sort".)*

21. **(a) Compaire and contrast between Quick sort and Merge sort in terms of their time and space complexity.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 793 (ET: N/A)]*

Answer: Both are divide-and-conquer sorts with `O(n log n)` average time, but they differ sharply in worst case and memory use.

    | Point | Quick sort | Merge sort |
    |---|---|---|
    | Best case | O(n log n) | O(n log n) |
    | Average case | O(n log n) | O(n log n) |
    | Worst case | O(n²) | O(n log n) |
    | Auxiliary space | O(log n) average, O(n) worst — stack only | O(n) — needs a temporary array |
    | Sorts in place | Yes | No |
    | Stable | No | Yes |
    | Heavy work | In the partition (divide) step | In the merge (combine) step |
    | Cache use | Very good, works on nearby memory | Poorer, copies between arrays |
    | Best suited for | Arrays held in main memory | Linked lists and external / disk sorting |

    - In practice quick sort runs faster because of its small constant factor and cache friendliness, even though merge sort has the better worst case.
    - Merge sort is chosen when stability is required, when the worst case must be bounded, or when the data is too large to fit in memory.

22. **(b) Difference between Heap Sort and Merge Sort.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 885 (ET: N/A)]*


    Answer: Both run in `O(n log n)` in every case. The real differences are **memory, stability and cache behaviour**.

| Point | **Heap sort** | **Merge sort** |
|---|---|---|
| Method | build a **max-heap**, then repeatedly remove the root and place it at the end | **divide** into halves, sort each recursively, then **merge** |
| Technique | selection-based, using a heap | divide and conquer |
| Best / Average / Worst | `O(n log n)` for all three | `O(n log n)` for all three |
| **Auxiliary space** | **`O(1)`** — sorts in place | **`O(n)`** — needs a temporary array |
| **Stability** | **not stable** | **stable** |
| Data structure | a binary heap stored inside the array itself | recursion plus a temporary array |
| Cache performance | **poor** — jumps across the array by index `2i+1`, `2i+2` | **good** — merges sequential blocks |
| Recursion | can be written fully iteratively | naturally recursive |
| Parallelisable | hard | easy — the halves are independent |
| Works on linked lists | no (needs random access) | **yes**, and with `O(1)` extra space |
| External sorting | no | **yes** — the standard choice |
| Practical speed | usually slower, despite `O(1)` space | usually faster |
| Best use | memory is very tight, worst case must be bounded | stability needed, linked lists, data too big for memory |

    How heap sort reaches `O(n log n)`
    ```
    1. Build a max-heap from the array        O(n)      (not n log n - a tighter bound)
    2. Repeat n times:
         swap the root (the maximum) with the last element of the heap
         shrink the heap by one
         heapify down from the root            O(log n)
    Total = O(n) + n . O(log n) = O(n log n)
    ```

    How merge sort reaches `O(n log n)`
    ```
    T(n) = 2T(n/2) + O(n)
    log2(n) levels of recursion, each doing O(n) merge work
    Total = O(n log n)
    ```

    Points to note
    - The decisive trade-off: **heap sort saves memory, merge sort preserves order.** Both guarantee the worst case, which quick sort does not.
    - Heap sort's poor cache behaviour is why it is rarely used alone — but it is the safety net inside **introsort**, which starts with quick sort and switches to heap sort if the recursion gets too deep.
    - Merge sort is what makes **Timsort** (used by Python and Java) possible, and it is the only one of the two that can sort data larger than memory.

23. **(a) How the quick sort is implemented? What is the complexity of quick sort?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 892, 895 (ET: N/A)]*

Answer: Quick sort is implemented with a partition routine plus recursion.

    Implementation steps
    - Pick a pivot — commonly the last element, or a random one to avoid the worst case.
    - Partition using the Lomuto scheme: scan the array with index `j`; whenever `A[j] <= pivot`, advance `i` and swap `A[i]` with `A[j]`. Finally place the pivot at position `i+1`.
    - After partitioning the pivot sits at its final sorted position, with smaller elements to its left and larger to its right.
    - Call quick sort recursively on the left part and the right part.
    - Stop when a part has fewer than two elements.

    ```
    QuickSort(A, low, high)
      if low < high
          pi = Partition(A, low, high)
          QuickSort(A, low, pi-1)
          QuickSort(A, pi+1, high)
    ```

    - Hoare's partition is an alternative that scans from both ends at once and performs fewer swaps, so it is faster than Lomuto in practice.

    Complexity
    - Best `O(n log n)`, average `O(n log n)`, worst `O(n²)`.
    - Space `O(log n)` average, `O(n)` worst, from the recursion stack.
    - It sorts in place but is not stable.

   Quick sort in two pictures
   ![Partitioning an array around a pivot so that smaller elements fall left and larger ones right](images/quick-sort-partition-gfg.webp)

   *Step 1 — partition: choose a pivot and split. (Diagram: GeeksforGeeks, "Quick Sort".)*

   ![The recursive calls of quick sort splitting each subarray again until the pieces are of size one](images/quick-sort-recursion-gfg.webp)

   *Step 2 — recurse on both halves. Average **O(n log n)**, worst **O(n²)**, extra space only **O(log n)** for the call stack, which is why it is the fastest in-place sort in practice. (Diagram: GeeksforGeeks, "Quick Sort".)*

24. **Analize and compare the Quick-sort and Merge-sort algorithms in term of their time and space complexity.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 915 (ET: N/A)]*


    Answer: Both are **divide-and-conquer** sorts with `O(n log n)` average time, but they divide the work in opposite ways — and that difference decides everything else.

    The structural difference
    ```
    MERGE SORT   easy split (at the midpoint)   ->   hard join (the merge)
    QUICK SORT   hard split (the partition)     ->   no join at all
    ```

    Quick sort analysis
    - **Balanced partition** (pivot near the median): `T(n) = 2T(n/2) + O(n)` → `log₂ n` levels × `O(n)` each → **`O(n log n)`**.
    - **Unbalanced partition** (pivot always an extreme): `T(n) = T(n−1) + O(n)` → `n + (n−1) + … + 1 = n(n+1)/2` → **`O(n²)`**.
    - **Space:** nothing but the recursion stack — `O(log n)` average, `O(n)` worst. The partition is **in place**.

    Merge sort analysis
    - The split is **always at the midpoint**, so the input order is irrelevant: `T(n) = 2T(n/2) + O(n)` → **`O(n log n)` in every case**.
    - **Space:** `O(n)` for the temporary array used while merging. This is unavoidable for an array.

    Comparison

| Point | **Quick sort** | **Merge sort** |
|---|---|---|
| Best | `O(n log n)` | `O(n log n)` |
| Average | `O(n log n)` | `O(n log n)` |
| **Worst** | **`O(n²)`** | **`O(n log n)`** |
| **Space** | `O(log n)` avg, `O(n)` worst | **`O(n)`** |
| In place | **yes** | no |
| **Stable** | **no** | **yes** |
| Cache behaviour | **very good** — sequential scan | moderate — copies between arrays |
| Practical speed | **usually faster** | slightly slower |
| Linked lists | poor — needs random access | **excellent**, and with `O(1)` extra space |
| External sorting | no | **yes** — the standard choice |
| Parallel | harder | **easy** — the halves are independent |
| Worst case avoidable? | yes — random or median-of-three pivot | not applicable; it has none |

    When to choose which
    - **Quick sort** — general in-memory array sorting, where average speed matters and stability does not. Use a random or median-of-three pivot.
    - **Merge sort** — when the **worst case must be bounded** (real-time or adversarial input), when **stability** matters, for **linked lists**, and for **external sorting** of data larger than memory.

    Points to note
    - The apparent paradox worth stating: quick sort has the **worse worst case** on paper yet is the **faster algorithm in practice**, because it is in place and cache-friendly, and because a randomised pivot makes the worst case essentially impossible.
    - Real libraries use hybrids of both ideas: **introsort** (quick sort → heap sort at a depth limit) in C++, and **Timsort** (merge sort + insertion sort) in Python and Java.

25. **Insertion sort is a simple sorting algorithm. Write a program to sort some given numbers using insertion sort algorithm.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 989-990 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

Answer:

    ```c
    #include <stdio.h>

    void insertionSort(int a[], int n) {
        int i, j, key;
        for (i = 1; i < n; i++) {
            key = a[i];
            j = i - 1;
            while (j >= 0 && a[j] > key) {   // shift larger elements right
                a[j + 1] = a[j];
                j--;
            }
            a[j + 1] = key;                  // drop key into the gap
        }
    }

    int main(void) {
        int a[100], n, i;
        printf("Enter number of elements: ");
        scanf("%d", &n);
        for (i = 0; i < n; i++) scanf("%d", &a[i]);

        insertionSort(a, n);

        printf("Sorted array: ");
        for (i = 0; i < n; i++) printf("%d ", a[i]);
        return 0;
    }
    ```

    - The array is treated as a sorted left part and an unsorted right part.
    - Each `key` is compared backwards; every larger element shifts one place right, and the key drops into the gap.
    - Time: best `O(n)` on sorted data, average and worst `O(n²)`. Space `O(1)`.
    - It is a stable, in-place sort and performs very well on small or nearly sorted arrays, which is why library sorts switch to it for small partitions.

   The shifting idea
   ![An element being inserted into its correct place in the already-sorted left part of the array, with larger elements shifted right](images/insertion-sort-gfg.png)

   *The left part of the array is always sorted; each step grows it by one. (Diagram: GeeksforGeeks, "Insertion Sort".)*

26. **Bubble Sort কীভাবে কাজ করে উদাহরণসহ বুঝিয়ে লিখুন?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1021 (ET: N/A)]*


    Answer: (Answered in English, as required for IT topics.) **Bubble sort** compares every pair of **adjacent** elements and swaps them when they are in the wrong order. After each pass the largest remaining element has "bubbled up" to the end — which is where the name comes from.

    The working rule
    - Compare `A[j]` with `A[j+1]`; if `A[j] > A[j+1]`, swap them.
    - Continue to the end of the **unsorted part** — one pass fixes exactly one element at the end.
    - Repeat for `n−1` passes, **or stop early** if a whole pass makes no swap.

    Algorithm
    ```
    BubbleSort(A, n)
      for i = 0 to n-2
          swapped = false
          for j = 0 to n-2-i          // the last i elements are already final
              if A[j] > A[j+1]
                  swap A[j] and A[j+1]
                  swapped = true
          if swapped == false
              break
    ```

    Example — sort `5, 1, 4, 2`

| Pass | Comparisons | Array after the pass | Fixed |
|---|---|---|---|
| 1 | (5,1) **swap** → `1,5,4,2` · (5,4) **swap** → `1,4,5,2` · (5,2) **swap** → `1,4,2,5` | `1, 4, 2, 5` | `5` |
| 2 | (1,4) no · (4,2) **swap** → `1,2,4,5` | `1, 2, 4, 5` | `4` |
| 3 | (1,2) no — **no swap in this pass** | `1, 2, 4, 5` | stop early |

    - **Result: `1, 2, 4, 5`**

    Complexity

| Case | Time | Why |
|---|---|---|
| **Best** | `O(n)` | already sorted: one pass, no swap, the flag breaks the loop |
| **Average** | `O(n²)` | random order |
| **Worst** | `O(n²)` | reverse sorted: every comparison causes a swap |
| **Space** | `O(1)` | only one temporary variable |

    - Comparisons in the worst case `= (n−1) + (n−2) + … + 1 = n(n−1)/2 = O(n²)`.

    Points to note
    - Bubble sort is **stable**, because it swaps only on a **strict** `>` — equal elements never cross each other.
    - The number of **swaps equals the number of inversions** in the input. That is a useful check on any trace.
    - It is the slowest common sort and is taught for clarity, not for use: insertion sort beats it on nearly sorted data, and selection sort does far fewer writes.

   বাবল সর্ট কীভাবে কাজ করে
   ![Bubble sort comparing each adjacent pair of elements and swapping them when they are out of order, so the largest element bubbles to the end on every pass](images/bubble-sort-gfg.webp)

   *প্রতিটি পাসে পাশাপাশি দুটি উপাদান তুলনা করে দরকার হলে অদলবদল করা হয়, ফলে সবচেয়ে বড় উপাদানটি "বুদবুদের" মতো শেষ প্রান্তে চলে যায়। n−1 পাসে কাজ শেষ হয়; জটিলতা **O(n²)**, তবে একটি পাসে কোনো swap না হলে থেমে গেলে best case **O(n)**। (Diagram: GeeksforGeeks, "Bubble Sort".)*

27. **Selection Sort টেকনিক ব্যবহার করে নিম্নোক্ত ডাটা গুলোকে সর্টিং করুন। 45, 72, 80, 65, 84, 52, 37** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1039-1040 (ET: DPI)]*


    Answer: (Answered in English, as required for IT topics.) **Selection sort** divides the array into a **sorted left part** and an **unsorted right part**. Each pass scans the unsorted part, finds the **smallest** element, and swaps it to the front of that part.

    Initial: `45, 72, 80, 65, 84, 52, 37`

| Pass | Unsorted part scanned | Minimum found | Swapped with | Array after the pass |
|---|---|---|---|---|
| 1 | positions 0–6 | **37** | 45 | `37, 72, 80, 65, 84, 52, 45` |
| 2 | positions 1–6 | **45** | 72 | `37, 45, 80, 65, 84, 52, 72` |
| 3 | positions 2–6 | **52** | 80 | `37, 45, 52, 65, 84, 80, 72` |
| 4 | positions 3–6 | **65** | 65 — already in place | `37, 45, 52, 65, 84, 80, 72` |
| 5 | positions 4–6 | **72** | 84 | `37, 45, 52, 65, 72, 80, 84` |
| 6 | positions 5–6 | **80** | 80 — already in place | `37, 45, 52, 65, 72, 80, 84` |

    - **Sorted array: `37, 45, 52, 65, 72, 80, 84`**
    - Passes 4 and 6 found the minimum already in position, so **no real swap** took place. **Total actual swaps = 4.**

    Algorithm
    ```
    SelectionSort(A, n)
      for i = 0 to n-2
          min = i
          for j = i+1 to n-1
              if A[j] < A[min]
                  min = j
          if min != i
              swap A[i] and A[min]
    ```

    Complexity

| Measure | Value |
|---|---|
| Comparisons | `(n−1) + (n−2) + … + 1 = n(n−1)/2` — here `6+5+4+3+2+1 = 21` |
| Time (best, average, worst) | **`O(n²)` in all three** |
| Swaps | at most `n−1` — **the fewest of the simple sorts** |
| Space | `O(1)` |

    Points to note
    - Unlike bubble sort, selection sort has **no best case**: it scans the whole unsorted part every pass, so a sorted array still costs `O(n²)`.
    - Its one real advantage is the **small number of writes** — at most `n−1` swaps, against up to `n(n−1)/2` for bubble sort. That matters when writing is expensive, as on flash memory.
    - In its basic array form it is **not stable**, because a long-distance swap can move an equal element past another.

28. **(গ) উদাহরনসহ Bubble sort algorithm লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1076-1077 (ET: N/A)]*


    Answer: (Answered in English, as required for IT topics.)

    Algorithm
    ```
    BubbleSort(A, n)
      for i = 0 to n-2
          swapped = false
          for j = 0 to n-2-i           // the last i elements are already final
              if A[j] > A[j+1]
                  swap A[j], A[j+1]
                  swapped = true
          if swapped == false
              break                    // no swap in a whole pass: already sorted
    ```

    How it works
    - It compares **adjacent** pairs only, and swaps a pair that is in the wrong order.
    - Each full pass pushes the **largest remaining element** to the end of the unsorted part, which is why the inner loop can stop one position earlier each time.
    - The `swapped` flag stops the algorithm as soon as a pass makes no change.

    Example — sort `4, 2, 7, 1`

| Pass | Comparisons | Array after | Fixed |
|---|---|---|---|
| 1 | (4,2) **swap** → `2,4,7,1` · (4,7) no · (7,1) **swap** → `2,4,1,7` | `2, 4, 1, 7` | `7` |
| 2 | (2,4) no · (4,1) **swap** → `2,1,4,7` | `2, 1, 4, 7` | `4` |
| 3 | (2,1) **swap** → `1,2,4,7` | `1, 2, 4, 7` | `2` |
| 4 | no comparison left | `1, 2, 4, 7` | done |

    - **Result: `1, 2, 4, 7`** — 3 swaps, 6 comparisons.

    Complexity

| Case | Time | When |
|---|---|---|
| Best | `O(n)` | already sorted — one pass, flag stops it |
| Average | `O(n²)` | random order |
| Worst | `O(n²)` | reverse sorted |
| Space | `O(1)` | only a swap variable |

    - Total comparisons in the worst case `= (n−1) + (n−2) + … + 1 = n(n−1)/2`, so time is `O(n²)`.

    Points to note
    - Bubble sort is **stable** — it swaps only when strictly `A[j] > A[j+1]`, so equal elements never cross.
    - The `O(n)` best case exists **only** because of the `swapped` flag. The textbook version without it is `O(n²)` even on sorted input.
    - The number of swaps always equals the number of **inversions** in the input — a quick way to check your trace.

   বাবল সর্টের নীতি
   ![Adjacent elements being compared and swapped in bubble sort until the largest value reaches the end of the array](images/bubble-sort-gfg.webp)

   *মূল ধারণা একটিই — **পাশাপাশি জোড়া তুলনা করো, উল্টো থাকলে বদলে দাও**। (Diagram: GeeksforGeeks, "Bubble Sort".)*

29. **(ক) নিম্নের সংখ্যাগুলোকে ঊর্ধ্বক্রমানুসারে সাজানোর জন্য Bubble Sort কিভাবে কাজ করবে তা ধাপে ধাপে প্রদর্শন করুন। 5, 8, 3, 6, 2** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1087 (ET: N/A)]*


    Answer: (Answered in English, as required for IT topics.) Bubble sort compares **adjacent** pairs and swaps them when they are out of order. Each pass fixes one more element at the end.

    Initial: `5, 8, 3, 6, 2`

    **Pass 1** — compare positions 0–1, 1–2, 2–3, 3–4
    - (5,8) `5 < 8` → no swap → `5, 8, 3, 6, 2`
    - (8,3) `8 > 3` → **swap** → `5, 3, 8, 6, 2`
    - (8,6) `8 > 6` → **swap** → `5, 3, 6, 8, 2`
    - (8,2) `8 > 2` → **swap** → `5, 3, 6, 2, 8`   ← **8 is now final**

    **Pass 2** — compare positions 0–1, 1–2, 2–3
    - (5,3) **swap** → `3, 5, 6, 2, 8`
    - (5,6) no swap
    - (6,2) **swap** → `3, 5, 2, 6, 8`   ← **6 is now final**

    **Pass 3** — compare positions 0–1, 1–2
    - (3,5) no swap
    - (5,2) **swap** → `3, 2, 5, 6, 8`   ← **5 is now final**

    **Pass 4** — compare positions 0–1
    - (3,2) **swap** → `2, 3, 5, 6, 8`   ← **sorted**

    Summary

| Pass | Array after the pass | Swaps | Element fixed |
|---|---|---|---|
| 1 | `5, 3, 6, 2, 8` | 3 | 8 |
| 2 | `3, 5, 2, 6, 8` | 2 | 6 |
| 3 | `3, 2, 5, 6, 8` | 1 | 5 |
| 4 | `2, 3, 5, 6, 8` | 1 | 3 and 2 |

    - **Sorted array: `2, 3, 5, 6, 8`**
    - **4 passes, 10 comparisons, 7 swaps in total.**

    Points to note
    - The **swap count equals the number of inversions** in the input. Here the inversions are (5,3), (5,2), (8,3), (8,6), (8,2), (3,2), (6,2) = **7** ✓ — a useful way to check the trace.
    - The inner loop gets **one shorter each pass**, because the last `i` elements are already in final position.
    - With the `swapped` flag the algorithm would stop as soon as a pass made no swap — here that would be pass 5.

30. **(ক) Selection sort পদ্ধতির Algorithm লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1087-1088 (ET: N/A)]*


    Answer: (Answered in English, as required for IT topics.)

    Algorithm
    ```
    SelectionSort(A, n)
      for i = 0 to n-2                 // i marks the start of the unsorted part
          min = i                      // assume the first unsorted element is smallest
          for j = i+1 to n-1           // scan the rest of the unsorted part
              if A[j] < A[min]
                  min = j              // remember the index of a smaller one
          if min != i
              swap A[i] and A[min]     // bring the smallest to the front
    ```

    How it works
    - The array is always in two parts: a **sorted left part** `A[0..i-1]` and an **unsorted right part** `A[i..n-1]`.
    - Each pass scans the **whole** unsorted part, finds the index of its smallest element, and swaps that element into position `i`.
    - The sorted part grows by one element per pass, so after `n−1` passes the whole array is sorted.
    ```
    [ sorted      |        unsorted        ]
                  ^ i          ^ find the minimum here, swap it to i
    ```

    Worked example — `64, 25, 12, 22, 11`

| Pass | Minimum of the unsorted part | Array after |
|---|---|---|
| 1 | 11 | `11, 25, 12, 22, 64` |
| 2 | 12 | `11, 12, 25, 22, 64` |
| 3 | 22 | `11, 12, 22, 25, 64` |
| 4 | 25 — already in place | `11, 12, 22, 25, 64` |

    Complexity

| Measure | Value |
|---|---|
| Comparisons | `(n−1) + (n−2) + … + 1 = n(n−1)/2` |
| **Time** | **`O(n²)` in best, average and worst case alike** |
| **Swaps** | at most `n−1` — **the fewest of all the simple sorts** |
| Space | `O(1)` |

    Points to note
    - Selection sort has **no best case**. Even a sorted array costs `O(n²)`, because the inner loop always scans the entire unsorted part. Bubble and insertion sort both have an `O(n)` best case; selection sort does not.
    - Its real advantage is the **number of writes**: at most `n−1` swaps, against up to `n(n−1)/2` for bubble sort. That matters when writing is expensive, as on flash memory.
    - In its basic array form it is **not stable**, because a long swap can carry an equal element past another. A linked-list version that moves nodes instead of swapping values **is** stable.
    - **Heap sort** is the efficient version of the same idea: it uses a heap to find the maximum in `O(log n)` instead of `O(n)`, giving `O(n log n)` overall.

   সিলেকশন সর্টের ধাপ
   ![The smallest remaining element being selected and swapped into its correct position in each pass of selection sort](images/selection-sort-gfg.webp)

   *প্রতিটি পাসে বাকি অংশের **সবচেয়ে ছোট** উপাদানটি খুঁজে এনে সামনে বসানো হয়। তুলনার সংখ্যা সব ক্ষেত্রেই একই, তাই তিনটি কেসেই **O(n²)**। (Diagram: GeeksforGeeks, "Selection Sort".)*

31. **(খ) ৭ জন ছাত্রের পরীক্ষার প্রাপ্ত Marks দেওয়া আছে: 45, 72, 80, 65, 84, 52, 37 Selection short ব্যবহার করে নম্বরগুলো নিম্নক্রমানুযায়ী সাজানোর প্রক্রিয়া ধাপে ধাপে লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1088 (ET: N/A)]*


    Answer: (Answered in English, as required for IT topics.) For **descending** order the rule is reversed — each pass finds the **largest** element of the unsorted part and swaps it to the front of that part.

    Initial marks: `45, 72, 80, 65, 84, 52, 37`

| Pass | Unsorted part | Maximum found | Swapped with | Array after the pass |
|---|---|---|---|---|
| 1 | positions 0–6 | **84** | 45 | `84, 72, 80, 65, 45, 52, 37` |
| 2 | positions 1–6 | **80** | 72 | `84, 80, 72, 65, 45, 52, 37` |
| 3 | positions 2–6 | **72** | 72 — already in place | `84, 80, 72, 65, 45, 52, 37` |
| 4 | positions 3–6 | **65** | 65 — already in place | `84, 80, 72, 65, 45, 52, 37` |
| 5 | positions 4–6 | **52** | 45 | `84, 80, 72, 65, 52, 45, 37` |
| 6 | positions 5–6 | **45** | 45 — already in place | `84, 80, 72, 65, 52, 45, 37` |

    - **Marks in descending order: `84, 80, 72, 65, 52, 45, 37`**
    - Passes 3, 4 and 6 needed **no swap**, because the maximum was already in position. **Total actual swaps = 3.**

    Algorithm for descending order
    ```
    SelectionSortDescending(A, n)
      for i = 0 to n-2
          max = i
          for j = i+1 to n-1
              if A[j] > A[max]         // the ONLY change: > instead of <
                  max = j
          if max != i
              swap A[i] and A[max]
    ```

    Complexity
    - Comparisons `= 6 + 5 + 4 + 3 + 2 + 1 = 21 = n(n−1)/2` with `n = 7`.
    - **Time `O(n²)`** in every case; **space `O(1)`**; at most `n−1 = 6` swaps.

    Points to note
    - Ascending and descending differ by **one character** in the comparison — `<` becomes `>`. Say this explicitly; it is what the question is testing.
    - Watch the count: `n = 7` means **6 passes**, not 7. The last element is left in place automatically.
    - Selection sort has no best case — it scans the whole unsorted part on every pass, whatever the input order.

32. **(ক) Heap sort কিভাবে কাজ করে? উদাহরণসহ দেখান।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1088 (ET: N/A)]*

Answer: Heap sort first turns the array into a max-heap, then repeatedly moves the root — which is always the largest element — to the end of the array.

    Steps
    - Build a max-heap from the array, so every parent is greater than both of its children.
    - Swap the root `A[0]` with the last element of the heap.
    - Reduce the heap size by one and heapify the root again to restore the heap property.
    - Repeat until only one element is left in the heap.

    Example — sort `4, 10, 3, 5, 1`

    Max-heap after building:
    ```
            10
           /  \
          5    3
         / \
        4   1
    ```
    Array form: `10, 5, 3, 4, 1`

    - Swap 10 and 1 → `1, 5, 3, 4, [10]`, heapify → `5, 4, 3, 1, [10]`
    - Swap 5 and 1 → `1, 4, 3, [5, 10]`, heapify → `4, 1, 3, [5, 10]`
    - Swap 4 and 3 → `3, 1, [4, 5, 10]`
    - Swap 3 and 1 → `1, [3, 4, 5, 10]`
    - Result: `1, 3, 4, 5, 10`

    - Building the heap costs `O(n)`; the `n` extract-max steps cost `O(log n)` each, so total time is `O(n log n)` in every case.
    - Space `O(1)` — it sorts in place, but it is not stable.

   হিপ সর্ট
   ![A heap shown both as a complete binary tree and as the flat array that stores it, with the parent-child index relationship marked](images/heap-sort-array-tree-gfg.webp)

   *প্রথমে পুরো অ্যারেকে একটি **max heap**-এ রূপান্তর করা হয়; তখন সবচেয়ে বড় উপাদানটি root-এ থাকে। (Diagram: GeeksforGeeks, "Heap Sort".)*

   ![The root of a max heap being swapped with the last element, the heap size reduced by one and the new root sifted down to restore the heap property](images/heap-sort-remove-max-gfg.webp)

   *এরপর root-কে শেষ উপাদানের সঙ্গে অদলবদল করে হিপের আকার এক কমিয়ে আবার heapify করা হয় — এভাবে প্রতিবার সবচেয়ে বড় উপাদান নিজের জায়গায় বসে যায়। জটিলতা **O(n log n)**, বাড়তি মেমরি **O(1)**। (Diagram: GeeksforGeeks, "Heap Sort".)*

33. **Describe four types sorting algorithm with example.** *[Combined Bank Senior Officer (IT/ICT) 2019 compact it 1114-1115 (ET: DU)]*

Answer:

    (a) Bubble sort
    - Compares adjacent pairs and swaps them if out of order; the largest element moves to the end each pass.
    - Example: `5, 1, 4` → `1, 4, 5`
    - Time `O(n²)`, best `O(n)`, space `O(1)`, stable.

    (b) Selection sort
    - Finds the smallest element of the unsorted part and swaps it to the front.
    - Example: `29, 10, 14` → min 10 swaps with 29 → `10, 29, 14` → `10, 14, 29`
    - Time `O(n²)` in all cases, space `O(1)`, fewest swaps, not stable.

    (c) Insertion sort
    - Takes one element at a time and inserts it into its correct place on the sorted left side.
    - Example: `12, 11, 13` → insert 11 before 12 → `11, 12, 13`
    - Time best `O(n)`, worst `O(n²)`, space `O(1)`, stable. Best for nearly sorted data.

    (d) Merge sort
    - Divide and conquer: split into halves, sort each recursively, then merge.
    - Example: `38, 27, 43, 3` → `[27, 38]` and `[3, 43]` → `3, 27, 38, 43`
    - Time `O(n log n)` in all cases, space `O(n)`, stable.

    - A fifth commonly asked one is quick sort — average `O(n log n)`, worst `O(n²)`, in place but not stable.

   Four sorts at a glance
   ![Bubble sort swapping adjacent out-of-order elements](images/bubble-sort-gfg.webp)

   ***Bubble** — compare neighbours, swap, repeat. O(n²). (Diagram: GeeksforGeeks, "Bubble Sort".)*

   ![Selection sort choosing the smallest remaining element each pass](images/selection-sort-gfg.webp)

   ***Selection** — pick the minimum, swap it forward. O(n²), fewest swaps. (Diagram: GeeksforGeeks, "Selection Sort".)*

   ![Merge sort dividing the array and merging the sorted halves](images/merge-sort-gfg.webp)

   ***Merge** — divide, sort, merge. O(n log n) always, O(n) extra space, stable. (Diagram: GeeksforGeeks, "Merge Sort".)*

   ![Quick sort partitioning the array around a pivot](images/quick-sort-gfg.webp)

   ***Quick** — partition round a pivot, recurse. O(n log n) average, in place, fastest in practice. (Diagram: GeeksforGeeks, "Quick Sort".)*

34. **Sorting the value with radix sort: 608, 5, 768, 298, 576, 975, 90, 80** *[DESCO Assistant Engineer (CSE) 2019 compact it 1117-1118 (ET: BUET)]*

Answer: Radix sort sorts one digit at a time, starting from the least significant digit, using a stable bucket (counting) sort at each pass. The largest number has 3 digits, so 3 passes are needed.

    Initial: `608, 5, 768, 298, 576, 975, 90, 80`

    Pass 1 — sort by the units digit

    | Bucket | Values |
    |---|---|
    | 0 | 90, 80 |
    | 5 | 5, 975 |
    | 6 | 576 |
    | 8 | 608, 768, 298 |

    - After pass 1: `90, 80, 5, 975, 576, 608, 768, 298`

    Pass 2 — sort by the tens digit (5 is treated as 005)

    | Bucket | Values |
    |---|---|
    | 0 | 5, 608 |
    | 6 | 768 |
    | 7 | 975, 576 |
    | 8 | 80 |
    | 9 | 90, 298 |

    - After pass 2: `5, 608, 768, 975, 576, 80, 90, 298`

    Pass 3 — sort by the hundreds digit

    | Bucket | Values |
    |---|---|
    | 0 | 5, 80, 90 |
    | 2 | 298 |
    | 5 | 576 |
    | 6 | 608 |
    | 7 | 768 |
    | 9 | 975 |

    Final answer
    - Sorted list: `5, 80, 90, 298, 576, 608, 768, 975`
    - Time complexity `O(n × k)`, where `k` is the number of digits; auxiliary space `O(n + b)` where `b` is the base (10 here).
    - The bucket sort used in each pass must be stable, otherwise the ordering fixed by earlier passes would be destroyed.

   Radix sort
   ![Radix sort distributing numbers into buckets by their least significant digit, collecting them, and repeating for each more significant digit until the list is sorted](images/radix-sort-gfg.png)

   *Sort by the **ones** digit, then the **tens**, then the **hundreds** — and because each pass is stable, the earlier ordering survives. With d digits and a stable counting sort per pass the cost is **O(d·(n+k))**, which beats O(n log n) when d is small. (Diagram: GeeksforGeeks, "Radix Sort".)*

35. **(a) Write down the Merge sort algorithm. What is the time complexity of this algorithm?** *[BPSC Assistant Programmer (CSE) 2019 compact it 1125-1127 (ET: N/A)]*


    Answer:

    Algorithm
    ```
    MergeSort(A, low, high)
      if low < high
          mid = (low + high) / 2
          MergeSort(A, low, mid)              // sort the left half
          MergeSort(A, mid+1, high)           // sort the right half
          Merge(A, low, mid, high)            // combine the two sorted halves

    Merge(A, low, mid, high)
      i = low ; j = mid+1 ; k = 0
      while i <= mid and j <= high
          if A[i] <= A[j]                     // <= is what keeps it STABLE
              temp[k++] = A[i++]
          else
              temp[k++] = A[j++]
      while i <= mid   temp[k++] = A[i++]     // copy whatever is left
      while j <= high  temp[k++] = A[j++]
      copy temp back into A[low..high]
    ```

    How it works
    - **Divide:** split at the midpoint until each part holds one element — a single element is already sorted. This is the base case.
    - **Conquer:** sort each half recursively.
    - **Combine:** merge two sorted lists by repeatedly taking the smaller of the two front elements. This is where all the real work happens.

    Time complexity — the derivation
    ```
    Recurrence:  T(n) = 2T(n/2) + O(n)
                        ^^^^^^^   ^^^^
                        two halves   the O(n) merge

    Recursion tree:
       level 0 :  1 problem  of size n      -> O(n) merge work
       level 1 :  2 problems of size n/2    -> O(n) merge work
       level 2 :  4 problems of size n/4    -> O(n) merge work
       ...
       level k : 2^k problems of size n/2^k

    The tree stops when n/2^k = 1, i.e. k = log2(n)
    Each of the log2(n)+1 levels does O(n) work
    Total = O(n) x log2(n) = O(n log n)
    ```

| Case | Time | Why |
|---|---|---|
| **Best** | `O(n log n)` | the split is always even |
| **Average** | `O(n log n)` | same |
| **Worst** | `O(n log n)` | same — **the input order is irrelevant** |
| **Space** | `O(n)` | the temporary array used in merging |

    Points to note
    - The reason all three cases are identical: merge sort splits at the **midpoint**, never by value. Quick sort splits by value, which is exactly why *its* cases differ.
    - **Stability** comes from one character: using `<=` in the merge comparison takes from the **left** half when the two fronts are equal, so equal elements keep their original order. Changing it to `<` destroys stability.
    - It is **not in place** — the `O(n)` temporary array is its main cost. But for a **linked list** no extra array is needed, so merge sort is the standard way to sort a linked list.
    - It is also the basis of **external sorting** for data too large to fit in memory, and of **Timsort**, used by Python and Java.

   The two phases
   ![Merge sort recursively dividing the array into halves](images/merge-sort-divide-gfg.webp)

   *Divide to the bottom first. (Diagram: GeeksforGeeks, "Merge Sort".)*

   ![Sorted subarrays being merged upward into one fully sorted array](images/merge-sort-final-gfg.webp)

   *Then merge upward. Merge sort is **stable** and always O(n log n), but needs **O(n)** extra space — that trade-off is the usual exam point against quick sort. (Diagram: GeeksforGeeks, "Merge Sort".)*

36. **Marge sort Algorithm ব্যবহার করে নিম্নের Data গুলো sorting করুন। [3, 13, 25, 7, 15, 2, 5, 35]** *[NPCBL Junior Technical Engineer 2019 compact it 1148 (ET: BUET)]*


    Answer: (Answered in English, as required for IT topics.) Merge sort splits the array at the midpoint until each part holds one element, then merges the parts back in sorted order.

    Given: `3, 13, 25, 7, 15, 2, 5, 35`

    Divide phase
    ```
            [3, 13, 25, 7, 15, 2, 5, 35]
              /                      \
        [3, 13, 25, 7]           [15, 2, 5, 35]
          /       \                /        \
      [3, 13]   [25, 7]        [15, 2]    [5, 35]
       /   \     /   \          /   \      /   \
     [3] [13] [25]  [7]      [15]  [2]   [5]  [35]
    ```

    Merge phase

| Level | Merge | Result |
|---|---|---|
| 1 | `[3]` + `[13]` | `[3, 13]` |
| 1 | `[25]` + `[7]` | `[7, 25]` |
| 1 | `[15]` + `[2]` | `[2, 15]` |
| 1 | `[5]` + `[35]` | `[5, 35]` |
| 2 | `[3, 13]` + `[7, 25]` | `[3, 7, 13, 25]` |
| 2 | `[2, 15]` + `[5, 35]` | `[2, 5, 15, 35]` |
| 3 | `[3, 7, 13, 25]` + `[2, 5, 15, 35]` | `[2, 3, 5, 7, 13, 15, 25, 35]` |

    The final merge, step by step
    ```
    Left : 3 7 13 25        Right: 2 5 15 35        Output: [ ]
    3 vs 2   -> take 2                              [2]
    3 vs 5   -> take 3                              [2, 3]
    7 vs 5   -> take 5                              [2, 3, 5]
    7 vs 15  -> take 7                              [2, 3, 5, 7]
    13 vs 15 -> take 13                             [2, 3, 5, 7, 13]
    25 vs 15 -> take 15                             [2, 3, 5, 7, 13, 15]
    25 vs 35 -> take 25                             [2, 3, 5, 7, 13, 15, 25]
    left empty -> copy 35                           [2, 3, 5, 7, 13, 15, 25, 35]
    ```

    - **Sorted data: `2, 3, 5, 7, 13, 15, 25, 35`**

    Complexity for this input
    - `n = 8`, so there are `log₂ 8 = 3` levels of splitting — exactly the three merge levels in the table.
    - Each level does `O(n)` merge work, so the total is `3 × 8 = 24` basic operations, i.e. `O(n log n)`.
    - **Space `O(n)`** for the temporary array.

    Points to note
    - Best, average and worst are **all** `O(n log n)`, because the split is at the midpoint and never depends on the values.
    - Merge sort is **stable**; the merge takes from the left half on a tie.
    - Note that the two halves are merged by **comparing only the two front elements** — never by re-sorting. That is why the merge is `O(n)` and not `O(n log n)`.

37. **(b) What is heap sort? Build a heap tree from the following list of numbers: [44, 30, 50, 22, 60, 55, 70, 55].** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 67]]*

    Answer: Heap Sort is a comparison-based sorting algorithm that uses a Binary Heap data structure. It first transforms the unsorted array into a Max-Heap, then repeatedly removes the maximum element (root), places it at the end of the array, and heapifies the remaining elements until sorted.
    - Time Complexity: $O(n \log n)$ in all cases (Best, Average, Worst).
    - Space Complexity: $O(1)$ auxiliary space (in-place).

    Building Max-Heap from `[44, 30, 50, 22, 60, 55, 70, 55]`:
    - Step 1 (Initial Binary Tree):
      Index 0: 44, Index 1: 30, Index 2: 50, Index 3: 22, Index 4: 60, Index 5: 55, Index 6: 70, Index 7: 55
    - Step 2 (Heapify bottom-up from last non-leaf node):
      - Node 3 (`22`) with child `55` -> Swap `22` and `55`.
      - Node 2 (`50`) with children `55` and `70` -> Swap `50` and `70`.
      - Node 1 (`30`) with children `55` and `60` -> Swap `30` and `60`.
      - Node 0 (`44`) with children `60` and `70` -> Swap `44` and `70`, then swap `44` with child `55`.

    Final Max-Heap Array: `[70, 60, 55, 55, 30, 44, 50, 22]`

    Max-Heap Tree:
    ```
              70
            /    \
          60      55
         /  \    /  \
       55   30  44   50
      /
     22
    ```

   Building the heap
   ![A heap drawn as a complete binary tree alongside the array that holds it, with children of index i at 2i+1 and 2i+2](images/heap-sort-array-tree-gfg.webp)

   *Insert the numbers in order, then heapify from the last internal node upward. The array form is what makes heap sort in-place. (Diagram: GeeksforGeeks, "Heap Sort".)*

   ![Removing the maximum from a heap by swapping root and last element, then sifting the new root down](images/heap-sort-remove-max-gfg.webp)

   *Each extraction costs O(log n), and there are n of them. (Diagram: GeeksforGeeks, "Heap Sort".)*

38. **Analyze the following C function and determine its Big O Time Complexity and Space Complexity. Explain your reasoning.** *[Dhaka Power Distribution Company (DPDC) Post: Junior Assistant Manager Exam Taker: BUET Date: 27.06.2025 [bitbox it book 83-84]]*
```c
#include <stdio.h>

void findDuplicates(int arr[], int n) {
    // Outer loop to pick an element
    for (int i = 0; i < n; i++) {
        // Inner loop to compare it with the rest of the elements
        for (int j = i + 1; j < n; j++) {
            if (arr[i] == arr[j]) {
                printf("Duplicate found: %d\n", arr[i]);
            }
        }
    }
}
```


    Answer:

    What the function does
    - For each element `arr[i]`, the inner loop compares it against **every element after it**. If two are equal, it prints a message. It is the brute-force way of finding duplicates.

    Time complexity: **`O(n²)`**
    - The outer loop runs `n` times, with `i = 0 … n−1`.
    - For a given `i`, the inner loop runs from `j = i+1` to `n−1`, which is `(n − i − 1)` iterations.
    ```
    i = 0     ->  n-1 comparisons
    i = 1     ->  n-2 comparisons
    i = 2     ->  n-3 comparisons
       ...
    i = n-2   ->  1  comparison
    i = n-1   ->  0  comparisons

    Total = (n-1) + (n-2) + ... + 1
          = n(n-1)/2
          = (n^2 - n)/2
    ```
    - In asymptotic notation the constant `1/2` is dropped and the lower-order term `n` is dominated by `n²`, giving **`O(n²)`**.
    - All three cases are the same: the loops do not break early, so best, average and worst are all `Θ(n²)`.

    Space complexity: **`O(1)`** — constant
    - The function uses only the scalar loop counters `i` and `j`.
    - It allocates **no** dynamic memory and **no** auxiliary data structure that grows with `n`. The input array `arr[]` was allocated by the caller and does not count as auxiliary space.
    - (If the printed output is counted, it could be `O(n²)` in the pathological case of all elements equal — but output is conventionally excluded from space complexity.)

    How it could be made faster

| Approach | Time | Space | Note |
|---|---|---|---|
| Given code — nested loops | `O(n²)` | `O(1)` | simple, no extra memory |
| **Sort first, then scan neighbours** | `O(n log n)` | `O(1)` | changes the order of the array |
| **Hash set / hash map** | **`O(n)`** average | `O(n)` | the usual practical choice |
| Counting array, if values are in a small range `0..k` | `O(n + k)` | `O(k)` | fastest when applicable |

    ```c
    // O(n) average, using a hash set
    void findDuplicates(int arr[], int n) {
        HashSet seen;
        for (int i = 0; i < n; i++) {
            if (contains(seen, arr[i]))
                printf("Duplicate found: %d\n", arr[i]);
            else
                add(seen, arr[i]);
        }
    }
    ```

    Points to note
    - The classic trade-off is visible here: the nested-loop version buys `O(1)` space at the cost of `O(n²)` time; the hash version buys `O(n)` time at the cost of `O(n)` space.
    - A nested loop where the inner one starts at `i+1` is `n(n−1)/2`, **not** `n²` — but both are `O(n²)`, because Big-O ignores the constant factor.
    - The given code also prints a duplicate **more than once** if a value appears three or more times, which is a correctness point worth mentioning.

39. **Explain the Quick Sort algorithm with a suitable example. What is the worst-case time complexity, and in which scenario does it occur?** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 220]]*

    Answer: Quick Sort is a Divide-and-Conquer sorting algorithm. It selects an element as a `pivot`, partitions the array so that elements smaller than the pivot move to the left and larger elements move to the right, and then recursively sorts the left and right subarrays.

    Step-by-step Example on `[10, 80, 30, 90, 40, 50, 70]`:
    - 1. Choose pivot = `70`.
    - 2. Partition array around `70`: elements `< 70` (`10, 30, 40, 50`) move left; elements `> 70` (`80, 90`) move right.
      Array after partition: `[10, 30, 40, 50, 70, 90, 80]`.
    - 3. Recursively apply Quick Sort on `[10, 30, 40, 50]` and `[90, 80]`.
    - 4. Resulting sorted array: `[10, 30, 40, 50, 70, 80, 90]`.

    Complexities:
    - Best & Average Case: $O(n \log n)$
    - Worst-Case Time Complexity: $O(n^2)$
    - Worst-Case Condition: Occurs when the partitioning is unbalanced at every step—i.e., when the chosen pivot is always the smallest or largest element. This happens when the input array is already sorted in ascending or descending order and the first or last element is consistently chosen as the pivot.

40. **Apply the Merge Sort algorithm using the divide and conquer approach to sort the following list of numbers: 5, 1, 6, 3, 7, 2, 8, and 4.** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 438]]*

    Answer: Merge Sort divides the array into halves until single elements remain, then merges sorted subarrays.

    Step-by-Step Execution:
    - 1. Divide Phase:
      - `[5, 1, 6, 3, 7, 2, 8, 4]` splits into `[5, 1, 6, 3]` and `[7, 2, 8, 4]`.
      - `[5, 1, 6, 3]` splits into `[5, 1]` and `[6, 3]` $\to$ `[5]`, `[1]`, `[6]`, `[3]`.
      - `[7, 2, 8, 4]` splits into `[7, 2]` and `[8, 4]` $\to$ `[7]`, `[2]`, `[8]`, `[4]`.

    - 2. Merge Phase:
      - Level 1: Merge `[5]` & `[1]` $\to$ `[1, 5]`; Merge `[6]` & `[3]` $\to$ `[3, 6]`.
      - Level 1: Merge `[7]` & `[2]` $\to$ `[2, 7]`; Merge `[8]` & `[4]` $\to$ `[4, 8]`.
      - Level 2: Merge `[1, 5]` & `[3, 6]` $\to$ `[1, 3, 5, 6]`.
      - Level 2: Merge `[2, 7]` & `[4, 8]` $\to$ `[2, 4, 7, 8]`.
      - Level 3: Merge `[1, 3, 5, 6]` & `[2, 4, 7, 8]` $\to$ `[1, 2, 3, 4, 5, 6, 7, 8]`.

    Final Sorted List: `1, 2, 3, 4, 5, 6, 7, 8`. Total time complexity $O(n \log n)$.

## Graph Traversal Algorithms (BFS & DFS) (17)

1. **Why DFS better than BFS, Explain?** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*

Answer: DFS beats BFS in several situations, mainly because it uses far less memory.

   - Memory — DFS stores only the vertices on the current path, so space is `O(d)` where `d` is the depth. BFS must hold the entire frontier, which is `O(b^d)`. On a wide graph BFS can run out of memory while DFS does not.
   - Deep solutions — DFS is more suitable when the answer lies far from the source, since it dives straight down one branch. BFS must first expand every shallower level.
   - Natural fit for certain problems — cycle detection, topological sorting, strongly connected components (Kosaraju, Tarjan), bridges and articulation points all rely on DFS.
   - Backtracking problems — maze solving, N-Queens, Sudoku and path enumeration are written naturally with DFS recursion.
   - Simpler code — DFS needs only recursion; BFS needs an explicit queue.

   Where BFS is better instead
   - BFS always finds the shortest path in an unweighted graph; DFS does not.
   - BFS is safer on a very deep or infinite graph, since DFS can descend forever.
   - BFS is better when the target is close to the source.

   Why DFS is often cheaper
   ![Depth-first traversal of a graph, following one branch to its end before returning to try another](images/dfs-graph-gfg.webp)

   *DFS keeps only the current path on the stack, so its memory is proportional to the **depth**; BFS must hold a whole level in the queue, so its memory is proportional to the **width**, which grows exponentially in a branching graph. DFS is also the natural fit for cycle detection, topological sort and connected components. (Diagram: GeeksforGeeks, "Depth First Search or DFS for a Graph".)*

2. **Write an Algorithm to detect a cycle in a directed graph.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1336 (ET: N/A)]*

Answer: A directed graph contains a cycle if DFS ever reaches a vertex that is still on the current recursion path. Such an edge is called a back edge.

   ```
   HasCycle(G)
     for each vertex v in G
         visited[v] = false
         inStack[v] = false
     for each vertex v in G
         if visited[v] == false
             if DFS(v) == true
                 return true
     return false

   DFS(v)
     visited[v] = true
     inStack[v] = true                 // v is now on the current path
     for each neighbour u of v
         if visited[u] == false
             if DFS(u) == true
                 return true
         else if inStack[u] == true    // back edge found
             return true
     inStack[v] = false                // remove v from the path
     return false
   ```

   - `visited[]` marks vertices already explored; `inStack[]` marks vertices on the current DFS path.
   - Meeting a visited vertex that is NOT in the stack is a cross or forward edge, which is not a cycle. This is why two arrays are needed.
   - The same idea is often written with three colours: WHITE (unvisited), GRAY (on the current path) and BLACK (fully explored). An edge to a GRAY vertex is a back edge.
   - Time complexity `O(V + E)`, space `O(V)`.

   Alternative — Kahn's algorithm
   - Repeatedly remove vertices whose in-degree is 0. If fewer than `V` vertices come out, the remaining ones form a cycle.
   - Prefer it when a topological order is also wanted, or when the graph is so deep that recursion would overflow the stack.

3. **What are the BFS and DFS value for the Binary tree from the following figure?** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 459 (ET: BUET)]*


Answer: (**The figure was not printed with this question**, so the standard binary tree below is used to show the method. Substitute your paper's tree and the procedure is identical.)

   ```
             A
           /   \
          B     C
         / \   / \
        D   E F   G
   ```

   BFS — Breadth First Search (level order)
   - Visit **level by level**, left to right, using a **queue** (FIFO).
   ```
   Queue [A]        -> visit A, enqueue B, C      -> [B, C]
   Queue [B, C]     -> visit B, enqueue D, E      -> [C, D, E]
   Queue [C, D, E]  -> visit C, enqueue F, G      -> [D, E, F, G]
   visit D, E, F, G -> queue empty, done
   ```
   - Level 0: `A` · Level 1: `B, C` · Level 2: `D, E, F, G`
   - **BFS = `A, B, C, D, E, F, G`**

   DFS — Depth First Search
   - Go as **deep as possible** down one branch first, using a **stack** (LIFO) or recursion. A binary tree gives DFS three standard orders, depending on when the root is visited.

| Order | Rule | Result |
|---|---|---|
| **Preorder** | Root → Left → Right | `A, B, D, E, C, F, G` |
| **Inorder** | Left → Root → Right | `D, B, E, A, F, C, G` |
| **Postorder** | Left → Right → Root | `D, E, B, F, G, C, A` |

   - When a question says simply "DFS" on a binary tree, **preorder** is the expected answer, because that is the order a plain DFS visits the nodes.

   Comparison

| | BFS | DFS |
|---|---|---|
| Data structure | **queue** (FIFO) | **stack** (LIFO) or recursion |
| Order | level by level | branch by branch |
| Time | `O(n)` | `O(n)` |
| Space | `O(w)` — `w` = maximum width | `O(h)` — `h` = height |
| Shortest path (unweighted) | **guaranteed** | not guaranteed |

   Points to note
   - For a **balanced** tree of `n` nodes, `h = log n` but `w ≈ n/2` — so DFS uses far less memory. For a **skewed** tree the reverse is true.
   - Inorder traversal of a **binary search tree** gives the keys in **sorted order** — the single most useful property of inorder.
   - Postorder is the order used to **delete** a tree, because children must go before their parent.

4. **What are BFS and DFS for Binary Tree?** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 464 (ET: BUET)]*

Answer:

   BFS (Breadth First Search)
   - Visits every node of one level before moving to the next, so it is also called level order traversal.
   - Works on the FIFO principle using a queue: enqueue the root, then repeatedly dequeue a node, print it, and enqueue its left and right children.
   - Space `O(w)` where `w` is the widest level — up to `n/2` for the last level of a complete tree.

   DFS (Depth First Search)
   - Goes down one branch as far as possible, then backtracks. It works on the LIFO principle.
   - Uses a stack or recursion, and has three forms: preorder, inorder and postorder.
   - Space `O(h)` where `h` is the height of the tree.

   Example tree
   ```
             1
           /   \
          2     3
         / \
        4   5
   ```
   - BFS = `1, 2, 3, 4, 5`
   - DFS preorder = `1, 2, 4, 5, 3`
   - DFS inorder = `4, 2, 5, 1, 3`
   - DFS postorder = `4, 5, 2, 3, 1`

   - Both take `O(n)` time. BFS is used for shortest path and level-wise work; DFS for path finding, tree height and subtree problems.

5. **(খ) BFS ও DFS এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 604 (ET: N/A)]*

Answer:

   | Point | BFS | DFS |
   |---|---|---|
   | Full form | Breadth First Search | Depth First Search |
   | Data structure | Queue (FIFO) | Stack (LIFO) or recursion |
   | Order of visit | Level by level | One branch fully, then backtrack |
   | Tree built | Level by level | Sub-tree by sub-tree |
   | Space complexity | `O(b^d)` — stores the whole frontier | `O(d)` — stores only the current path |
   | Time complexity | `O(V + E)` | `O(V + E)` |
   | Shortest path | Yes, when every edge has the same weight | No |
   | Suitable when | The target is near the source | The target is far from the source |
   | Applications | Shortest path, level order, bipartite check, network broadcast | Cycle detection, topological sort, SCC, backtracking |

   - Both visit every vertex and edge once, so the time is identical. The real difference is memory use and the order in which nodes are discovered.

   BFS ও DFS পাশাপাশি
   ![Breadth-first search visiting all the neighbours of the start vertex before moving outward level by level, using a queue](images/bfs-graph-gfg.webp)

   ***BFS** — স্তরে স্তরে (level by level) ছড়ায়, **Queue** ব্যবহার করে। ওজনহীন গ্রাফে সবচেয়ে কম ধাপের পথ খুঁজে দেয়। (Diagram: GeeksforGeeks, "Breadth First Search or BFS for a Graph".)*

   ![Depth-first search following one path as deep as possible before backtracking, using a stack or recursion](images/dfs-graph-gfg.webp)

   ***DFS** — এক পথ ধরে যতদূর যাওয়া যায় গিয়ে তারপর পিছিয়ে এসে অন্য পথ ধরে, **Stack**/recursion ব্যবহার করে। চক্র শনাক্তকরণ ও টপোলজিক্যাল সর্টে কাজে লাগে। (Diagram: GeeksforGeeks, "Depth First Search or DFS for a Graph".)*

6. **অথবা, (ক) BFS অ্যালগরিদম উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 622 (ET: N/A)]*

Answer: BFS explores a graph level by level. It visits the source, then all its neighbours, then all of their neighbours, using a queue to remember what to visit next.

   ```
   BFS(G, s)
     for each vertex v            visited[v] = false
     visited[s] = true
     enqueue s into Q
     while Q is not empty
         v = dequeue(Q)
         print v
         for each neighbour u of v
             if visited[u] == false
                 visited[u] = true
                 enqueue u into Q
   ```

   Example graph
   ```
        A --- B
        |     |
        C --- D --- E
   ```

   Trace starting from A
   - Queue `[A]`, visit A. Enqueue B, C → queue `[B, C]`
   - Visit B. Enqueue D → queue `[C, D]`
   - Visit C. D is already marked → queue `[D]`
   - Visit D. Enqueue E → queue `[E]`
   - Visit E. Queue empty, stop.
   - BFS order = `A, B, C, D, E`

   - Time `O(V + E)`, space `O(V)`.
   - A vertex is marked visited at the moment it is enqueued, not when it is dequeued. Skipping that causes duplicates in the queue.
   - Because BFS reaches nodes in increasing order of edge count, it gives the shortest path in an unweighted graph.

   BFS কীভাবে এগোয়
   ![Breadth-first search visiting the source, then all its neighbours, then their unvisited neighbours, level by level](images/bfs-graph-gfg.webp)

   *শুরুর নোডটি queue-তে রাখুন → queue থেকে একটি নোড বের করে visited চিহ্ন দিন → তার অদেখা প্রতিবেশীদের queue-তে ঢোকান → queue খালি না হওয়া পর্যন্ত চালিয়ে যান। জটিলতা **O(V + E)**। (Diagram: GeeksforGeeks, "Breadth First Search or BFS for a Graph".)*

7. **(খ) Node A থেকে শুরু করে নিম্নোক্ত গ্রাফটির DFS Traversal লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 622 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics. **The graph figure was not printed with this question**, so the graph below is used to show the method.)

   ```
        A --- B --- E
        |     |
        C --- D --- F
   ```
   - Adjacency: `A: B, C` · `B: A, D, E` · `C: A, D` · `D: B, C, F` · `E: B` · `F: D`

   The DFS rule
   - Visit a vertex, mark it, then go **deep** into its first unvisited neighbour. When a vertex has no unvisited neighbour left, **backtrack** to the previous one.
   - Neighbours are taken in **alphabetical order** here, so the answer is reproducible.

   Trace from A

| Step | At | Action | Stack | Visited so far |
|---|---|---|---|---|
| 1 | — | visit **A** | `[A]` | A |
| 2 | A | neighbours B, C → go to **B** | `[A, B]` | A, B |
| 3 | B | neighbours A✓, D, E → go to **D** | `[A, B, D]` | A, B, D |
| 4 | D | neighbours B✓, C, F → go to **C** | `[A, B, D, C]` | A, B, D, C |
| 5 | C | neighbours A✓, D✓ → **backtrack** | `[A, B, D]` | — |
| 6 | D | next unvisited is **F** | `[A, B, D, F]` | A, B, D, C, F |
| 7 | F | neighbour D✓ → **backtrack** twice to B | `[A, B]` | — |
| 8 | B | next unvisited is **E** | `[A, B, E]` | A, B, D, C, F, E |
| 9 | E | neighbour B✓ → backtrack; stack empties | `[ ]` | done |

   - **DFS order = `A, B, D, C, F, E`**

   Algorithm
   ```
   DFS(v)
     mark v as visited
     print v
     for each neighbour u of v
         if u is not visited
             DFS(u)
   ```

   Complexity
   - **Time `O(V + E)`** — each vertex is visited once and each edge inspected once (twice in an undirected graph).
   - **Space `O(V)`** for the visited array plus the recursion stack, whose depth is at most `V`.

   Points to note
   - **The traversal order depends on the order the neighbours are listed.** `A, C, D, B, E, F` is equally valid if C is taken before B — which is why the alphabetical rule is stated explicitly before starting.
   - DFS does **not** give shortest paths. Its uses are cycle detection, topological sorting, finding strongly connected components, and backtracking problems such as maze solving.

8. **Difference between depth first and breadth first search.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 682 (ET: N/A)]*


Answer:

| Point | **Depth First Search (DFS)** | **Breadth First Search (BFS)** |
|---|---|---|
| Approach | explores one branch to its end, then **backtracks** | explores **all neighbours** before going deeper |
| Principle | **LIFO** — stack or recursion | **FIFO** — queue |
| Traversal shape | branch by branch, deep and narrow | level by level, wide and shallow |
| **Time** | `O(V + E)` | `O(V + E)` |
| **Space** | `O(h)` or `O(d)` — only the current path | `O(w)` or `O(b^d)` — the whole frontier |
| Memory in practice | **low** | **high** |
| **Shortest path (unweighted)** | **not guaranteed** | **guaranteed** |
| Deep / infinite graphs | can descend forever without finding the goal | safe — it works outward level by level |
| Wide graphs | works fine | can exhaust memory |
| Goal near the source | slower | **faster** |
| Goal far from the source | **faster** | slower |
| Completeness | not complete on an infinite graph | complete |
| Implementation | naturally recursive, very short | needs an explicit queue |
| **Applications** | cycle detection, topological sort, strongly connected components, maze and backtracking problems, path existence | shortest path in an unweighted graph, level-order traversal, peer-to-peer and network broadcasting, web crawling, social-network "degrees of separation", bipartite checking |

   The core difference, in one picture
   ```
   Graph:   A - B - D
            |   |
            C - E

   DFS from A : A, B, D, E, C      (dive deep, then backtrack)
   BFS from A : A, B, C, D, E      (finish each level first)
   ```

   Why the space differs so much
   - **DFS** stores only the vertices on the **current path** — at most the depth of the graph.
   - **BFS** stores the whole **current level** in its queue. On a tree with branching factor `b`, level `d` holds `b^d` nodes, which grows explosively.
   - That is the real trade-off: **BFS spends memory to guarantee the shortest path; DFS gives up that guarantee to run in very little memory.**

   Points to note
   - Both are `O(V + E)` on an **adjacency list** and `O(V²)` on an **adjacency matrix**, because listing one vertex's neighbours then costs `V` steps.
   - **Iterative Deepening DFS** combines the two: DFS's low memory with BFS's shortest-path guarantee, at the cost of repeating the shallow levels.

   The two traversals
   ![Breadth-first search expanding outward one level at a time from the source vertex](images/bfs-graph-gfg.webp)

   ***BFS** uses a **queue** and explores by distance, so the first time it reaches a vertex it has used the fewest edges. Space O(width of the graph). (Diagram: GeeksforGeeks, "Breadth First Search or BFS for a Graph".)*

   ![Depth-first search descending as far as possible along each branch before backtracking](images/dfs-graph-gfg.webp)

   ***DFS** uses a **stack** (or recursion) and explores by depth. Space O(depth), which is usually much smaller — that is DFS's main advantage. (Diagram: GeeksforGeeks, "Depth First Search or DFS for a Graph".)*

9. **(b) What are the main limitation of Depth First Search (DFS)? Is there any way to solve these issues?** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 687 (ET: N/A)]*

Answer:

   Limitations of DFS
   - Not complete — on an infinite or very deep graph it can keep descending one branch and never reach a goal that exists elsewhere.
   - Not optimal — the first path it finds may be far longer than the shortest one.
   - Can loop forever inside a cycle if visited vertices are not marked.
   - Deep recursion can overflow the call stack.
   - The result depends on the order in which neighbours are chosen, so the traversal is not unique.

   How these are solved
   - Cycle trap — keep a `visited[]` array and never re-enter a visited vertex.
   - Infinite depth — use Depth Limited Search (DLS), which refuses to go beyond a fixed depth `L`.
   - Choosing the right limit — use Iterative Deepening DFS (IDDFS), which runs DLS with limit 1, 2, 3 and so on. It keeps the low memory of DFS and gains the completeness and optimality of BFS.
   - Stack overflow — rewrite the recursion as an explicit stack loop.
   - Need for the shortest path — use BFS on unweighted graphs, or Dijkstra on weighted ones.

   DFS-এর সীমাবদ্ধতা
   ![A depth-first traversal following a single branch deep into the graph before backtracking](images/dfs-graph-gfg.webp)

   *DFS may dive down a very long or infinite branch and never reach a goal that lies just one step to the side. The usual cures are a **depth limit**, or **iterative deepening**, which repeats a depth-limited DFS with a growing limit and so gains BFS's completeness at DFS's memory cost. (Diagram: GeeksforGeeks, "Depth First Search or DFS for a Graph".)*

10. **DFS complexity (Approximate)** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 718 (ET: N/A)]*


    Answer:
    - **Time complexity: `O(V + E)`**, where `V` is the number of vertices and `E` the number of edges.
    - **Space complexity: `O(V)`** for the visited array and the recursion stack.

    Why `O(V + E)`
    - Every vertex is **pushed and popped exactly once** → `O(V)`.
    - From each vertex, DFS walks its **entire adjacency list** once → the total over all vertices is `O(E)` for a directed graph, or `O(2E) = O(E)` for an undirected one, since each edge appears in two lists.
    - Adding the two: **`O(V) + O(E) = O(V + E)`**.

    Why `O(V)` space
    - `visited[]` array → `O(V)`.
    - Recursion stack (or the explicit stack) → at most `V` frames, for a path that reaches every vertex → `O(V)`.

    It depends on the graph representation

| Representation | Time | Why |
|---|---|---|
| **Adjacency list** | **`O(V + E)`** | neighbours are read directly |
| **Adjacency matrix** | **`O(V²)`** | finding one vertex's neighbours means scanning a whole row of `V` entries, for all `V` vertices |

   - So quoting `O(V + E)` silently assumes an **adjacency list**. Say so — it is worth a mark.

    In search-tree terms (AI textbooks)
    - Time `O(b^m)` and space `O(b·m)`, where `b` is the branching factor and `m` the maximum depth.
    - Compare BFS: time `O(b^d)` and space `O(b^d)`. DFS's space advantage is the whole reason it is used for large search spaces.

    Points to note
    - `O(V + E)` is **linear in the size of the graph**, and it is the best any traversal can do — you cannot know a graph without looking at all of it.
    - For a **dense** graph `E ≈ V²`, so `O(V + E)` becomes `O(V²)`; for a **sparse** graph `E ≈ V`, so it becomes `O(V)`.
    - BFS has exactly the same `O(V + E)` time; only the space behaviour differs.

11. **Follow alphabetical ordering while considering the order of nodes traversed. (Find BFS and DFS)** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 823 (ET: BUET)]*

Answer: The graph figure was not printed with the question, so this graph is used, with neighbours always taken in alphabetical order.

    ```
        A --- B --- D
        |     |     |
        C --- E --- F
    ```

    BFS from A (queue based)
    - Visit A, enqueue B, C → output `A`
    - Visit B, enqueue D, E → output `A, B`
    - Visit C, E already queued → output `A, B, C`
    - Visit D, enqueue F → output `A, B, C, D`
    - Visit E, then F
    - BFS order = `A, B, C, D, E, F`

    DFS from A (stack / recursion)
    - A → B (first alphabetically) → D → F → E → C, then backtrack
    - DFS order = `A, B, D, F, E, C`

    - The alphabetical rule only fixes which neighbour is picked first; it does not change the complexity, which stays `O(V + E)` for both.
    - Without such a rule the answer would not be unique, which is why exam questions state it.

12. **Topological sorting for Directed Acyclic Graph (DAG) is a linear ordering of vertices such that for every directed edge u v, vertex u comes before v in the ordering. Topological Sorting for a graph is not possible if the graph is not a DAG. Now write a C/C++ Program with the following Input and Output. Input: 5 2, 5 0, 4 0, 4 1, 2 3, 3 1 Output: 5 4 2 3 1 0** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 831-833 (ET: N/A)]*

Answer: The DFS method is used — run DFS on every unvisited vertex, and push a vertex onto a stack only after all of its descendants are finished. Popping the stack then gives the topological order.

    ```c
    #include <stdio.h>

    #define V 6
    int adj[V][V] = {0};
    int visited[V] = {0};
    int stack[V], top = -1;

    void dfs(int v) {
        int u;
        visited[v] = 1;
        for (u = 0; u < V; u++)
            if (adj[v][u] && !visited[u])
                dfs(u);
        stack[++top] = v;          // push only after all descendants are done
    }

    int main(void) {
        int i;
        int edges[6][2] = { {5,2}, {5,0}, {4,0}, {4,1}, {2,3}, {3,1} };

        for (i = 0; i < 6; i++)
            adj[ edges[i][0] ][ edges[i][1] ] = 1;

        for (i = 0; i < V; i++)
            if (!visited[i]) dfs(i);

        while (top >= 0) printf("%d ", stack[top--]);
        return 0;
    }
    ```

    Dry run
    - DFS(0): no outgoing edge → push 0. Stack `[0]`
    - DFS(1): no outgoing edge → push 1. Stack `[0, 1]`
    - DFS(2) → DFS(3) → 1 already visited → push 3, then push 2. Stack `[0, 1, 3, 2]`
    - DFS(4): 0 and 1 already visited → push 4. Stack `[0, 1, 3, 2, 4]`
    - DFS(5): 2 and 0 already visited → push 5. Stack `[0, 1, 3, 2, 4, 5]`
    - Popping gives: `5 4 2 3 1 0`

    Output
    ```
    5 4 2 3 1 0
    ```

    - Time complexity `O(V + E)` with an adjacency list; `O(V²)` with the matrix used above. Space `O(V)`.
    - Kahn's algorithm is the alternative — repeatedly remove vertices of in-degree 0. It also detects whether the graph is really acyclic, because it outputs fewer than `V` vertices when a cycle exists.

   Topological order
   ![A directed acyclic graph with its vertices arranged in a line so that every edge points from left to right](images/topological-sort-gfg.webp)

   *A topological order exists **only** for a directed acyclic graph — a cycle makes it impossible, because each vertex of the cycle would have to come before the others. Both the DFS finishing-time method and Kahn's in-degree method run in **O(V + E)**. (Diagram: GeeksforGeeks, "Topological Sorting".)*

13. **True false (DFS/ Directed graph related) [হুবহু প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 858 (ET: N/A)]*

Answer: The question is `incomplete` — the paper records that the exact statements could not be collected. The true/false statements typically used about DFS and directed graphs are given below with brief reasons.

    ```
     1. DFS uses a STACK (explicit or recursion call stack).            TRUE
     2. DFS always finds the SHORTEST path in an unweighted graph.      FALSE
        (that is BFS; DFS finds A path, not the shortest)
     3. Time complexity of DFS is O(V+E) with an adjacency list.        TRUE
     4. Space complexity of DFS is O(V).                                TRUE
     5. DFS visits every vertex exactly once (with a visited array).    TRUE
     6. One DFS call visits every vertex of a disconnected graph.       FALSE
        (only its own component; outer loop must restart DFS on
         each unvisited vertex)
     7. A directed graph has a CYCLE iff DFS finds a BACK EDGE.         TRUE
     8. DFS on a directed graph classifies edges into 4 kinds:          TRUE
        tree (unvisited), back (ancestor -> cycle),
        forward (finished descendant), cross (other subtree)
     9. DFS on an undirected graph produces only tree and back edges.   TRUE
    10. Topological sort is possible for any directed graph.            FALSE
        (only for a DAG; a cycle makes it impossible)
    11. Topological sort = reverse of DFS finish order.                 TRUE
    12. Directed graph is STRONGLY CONNECTED if every vertex reaches
        every other (tested via Kosaraju's/Tarjan's, both DFS-based).   TRUE
    13. V vertices and V-1 edges implies a tree.                        FALSE
        (may be disconnected + cyclic, e.g. a 3-cycle + isolated vertex)
    14. Reversing every edge preserves strongly connected components.   TRUE
    ```

14. **Draw BFS and DFS tree starting node A-** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 878 (ET: BUET)]*

Answer: The graph figure was not printed with the question, so this graph is used to show the method.

    ```
        A --- B --- D
        |     |
        C --- E
    ```

    BFS tree from A — only the edges that first discover a new vertex become tree edges
    ```
          A
         / \
        B   C        tree edges: A-B, A-C, B-D, B-E
       / \
      D   E
    ```
    - BFS order: `A, B, C, D, E`. The tree has height 2, and every path in it is a shortest path from A.

    DFS tree from A
    ```
        A
        |
        B            tree edges: A-B, B-D, B-E, E-C
       / \
      D   E
          |
          C
    ```
    - DFS order: `A, B, D, E, C`. The DFS tree is deeper and narrower; the edge A-C becomes a back edge, not a tree edge.

    - Both trees contain all `V` vertices and exactly `V−1` tree edges, and both are built in `O(V + E)` time.
    - A BFS tree minimises depth; a DFS tree maximises it. That is exactly why BFS gives shortest paths and DFS does not.

15. **(c) Between Depths first search (DFS) and Breath first search (BFS). Which one is faster? Which one requires more memory?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 887 (ET: N/A)]*


    Answer:

    Which is faster
    - **In asymptotic terms, neither.** Both are **`O(V + E)`** — each visits every vertex once and inspects every edge once. The order of visiting changes; the total work does not.
    - **In practice it depends on where the goal lies:**
      - If the goal is **close to the source**, **BFS** finds it sooner, because it checks the nearest vertices first.
      - If the goal is **deep** in the graph, **DFS** usually finds it sooner, because it dives straight down one branch instead of exhausting every shallow level first.
      - If the goal does **not exist**, both must explore the entire graph and take the same time.

    Which needs more memory
    - **BFS needs more memory.**
    - BFS holds the **entire current level** in its queue. On a tree with branching factor `b`, level `d` holds `b^d` nodes, so its space is **`O(b^d)`** — exponential in the depth.
    - DFS stores only the vertices on the **current path**, which is **`O(d)`** — linear in the depth.
    - On a wide graph the difference is enormous. With `b = 10` and `d = 6`: BFS holds about **1,000,000** nodes; DFS holds **6**.

    Summary

| | DFS | BFS |
|---|---|---|
| Time | `O(V + E)` | `O(V + E)` — **the same** |
| Space | **`O(d)`** — the current path | **`O(b^d)`** — the whole frontier |
| Memory in practice | **much less** | much more |
| Shortest path (unweighted) | **no** | **yes** |
| Faster when | the goal is **deep** | the goal is **near** |

    The honest answer in one sentence
    - **Same asymptotic speed; BFS spends memory to guarantee the shortest path, and DFS gives up that guarantee to run in very little memory.**

    Points to note
    - **Iterative Deepening DFS** gets both: DFS's `O(d)` memory and BFS's shortest-path guarantee. It repeats the shallow levels, but because the deepest level dominates the node count, the repeated work adds only a constant factor.
    - On an **adjacency matrix** both become `O(V²)` instead of `O(V + E)`.

16. **Find the time and space complexity of BFS which has branch 4 branch and the target at level 5? If cpu can explore 10000 nodes per second find the time required and if the memory 1KB find the required memory.** *[NRCC Assistant Programmer 2021 compact it 931 (ET: N/A)]*


    Answer:

    Given
    ```
    Branching factor      b = 4
    Depth of the goal     d = 5
    Exploration speed       = 10,000 nodes per second
    Memory per node         = 1 KB
    ```

    Step 1 — the complexity of BFS
    - BFS explores level by level and must hold the whole frontier in its queue.
    - **Time complexity `= O(b^d)`** and **space complexity `= O(b^d)`** — BFS is unusual in that its memory cost is as bad as its time cost, and memory is the limit that bites first.

    Step 2 — number of nodes at the goal level
    ```
    b^d = 4^5 = 4 x 4 x 4 x 4 x 4 = 1024 nodes
    ```

    Step 3 — time required
    ```
    Time = nodes / speed
         = 1024 / 10,000
         = 0.1024 seconds
    ```

    Step 4 — memory required
    ```
    Memory = nodes x memory per node
           = 1024 x 1 KB
           = 1024 KB
           = 1 MB
    ```

    Final answer

| Quantity | Value |
|---|---|
| Time complexity | `O(b^d) = O(4⁵)` = **1024 nodes** |
| **Time required** | **0.1024 second** (about 0.1 s) |
| Space complexity | `O(b^d)` = 1024 nodes |
| **Memory required** | **1024 KB = 1 MB** |

    A note on the exact count
    - Counting **every level**, not only the deepest, gives
    ```
    1 + 4 + 16 + 64 + 256 + 1024 = 1365 nodes
    -> 1365 / 10,000 = 0.1365 second
    -> 1365 KB approximately 1.33 MB
    ```
    - The standard `O(b^d)` term counts only the **deepest** level, because it dominates the sum — here 1024 out of 1365, about 75%. Either answer is accepted if the working is shown; state which convention you used.

    Points to note
    - The figures explode quickly. At `d = 10` the same tree has `4¹⁰ ≈ 1,048,576` nodes — about 105 seconds and **1 GB** of memory. **BFS runs out of memory long before it runs out of time**, which is its defining practical weakness.
    - **DFS** on the same problem would need only `O(b·d) = 4 × 5 = 20` nodes in memory — but it would not guarantee the shortest path.
    - **Iterative Deepening DFS** gets BFS's shortest-path guarantee with DFS's memory, which is why it is the standard choice for large search trees.

17. **Run the BFS algorithm from vertex 1 and draw the BFS tree.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1033-1034 (ET: BUET)]*

Answer: The graph figure was not printed with the question, so this graph is used to show the method.

    ```
        1 --- 2 --- 5
        |     |
        3 --- 4 --- 6
    ```

    BFS trace from vertex 1
    - Queue `[1]`, visit 1. Enqueue 2, 3 → queue `[2, 3]`
    - Visit 2. Enqueue 4, 5 → queue `[3, 4, 5]`
    - Visit 3. 4 is already queued → queue `[4, 5]`
    - Visit 4. Enqueue 6 → queue `[5, 6]`
    - Visit 5, then 6. Queue empty.
    - BFS order = `1, 2, 3, 4, 5, 6`

    BFS tree
    ```
            1
           / \
          2   3      tree edges: 1-2, 1-3, 2-4, 2-5, 4-6
         / \
        4   5
        |
        6
    ```

    - Level 0: vertex 1. Level 1: vertices 2 and 3. Level 2: vertices 4 and 5. Level 3: vertex 6.
    - Each tree edge is the edge that first discovered that vertex, so the path from 1 to any vertex inside this tree is a shortest path.
    - Edges of the original graph that are not tree edges (here 3-4) are called cross edges.
    - Time `O(V + E)`, space `O(V)`.

## Graph Algorithms (Shortest Path & Minimum Spanning Tree) (16)

1. **A pathfinding robot is searching for shortest path. Which algorithm you will select? Why? Write the steps how your chosen algorithm works.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1365 (ET: BUET)]*

Answer: I would select the A* (A-star) algorithm for a pathfinding robot. If the map offers no useful heuristic, Dijkstra's algorithm is the fallback.

   Why A*
   - It is an informed search — it uses the known goal position as a guide, so it expands far fewer cells than Dijkstra.
   - `f(n) = g(n) + h(n)`, where `g(n)` is the cost already travelled and `h(n)` is the estimated cost still to go (straight-line or Manhattan distance).
   - It is optimal as long as the heuristic never overestimates, that is, as long as it is admissible.
   - It handles obstacles and varying terrain costs naturally, since terrain cost simply goes into `g(n)`.

   Steps of A*
   - Put the start cell in an open list with `g = 0` and `f = h(start)`.
   - Take the cell with the smallest `f` out of the open list and call it current.
   - If current is the goal, stop and rebuild the path by following parent links backwards.
   - Move current into the closed list.
   - For each walkable neighbour: skip it if it is already in the closed list; otherwise compute `g_new = g(current) + cost(current, neighbour)`.
   - If the neighbour is new, or `g_new` improves its stored `g`, update its `g`, `f` and parent and put it in the open list.
   - Repeat until the goal is reached, or until the open list empties, which means no path exists.

   - Time complexity `O(E log V)` with a priority queue — the same as Dijkstra, but with a much smaller constant in practice.

2. **(a) Apply the Kruskal's algorithm for the following graph to find out the cost of the minimum spanning Tree (MST).** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1356 (ET: N/A)]*

Answer: The graph figure was not printed with the question, so this weighted graph is used to show the method.

   Edges: `A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2, D-F 6, E-F 3` (6 vertices)

   Kruskal's rule: sort all edges by weight, then add each edge only if it does not form a cycle. Stop after `V−1 = 5` edges.

   | Step | Edge | Weight | Decision | Running cost |
   |---|---|---|---|---|
   | 1 | B-C | 1 | Take | 1 |
   | 2 | A-C | 2 | Take | 3 |
   | 3 | D-E | 2 | Take | 5 |
   | 4 | E-F | 3 | Take | 8 |
   | 5 | A-B | 4 | Reject — makes cycle A-B-C | 8 |
   | 6 | B-D | 5 | Take — joins the two components | 13 |
   | 7 | D-F, C-D, C-E | 6, 8, 10 | Reject — all form cycles | 13 |

   Final answer
   - MST edges: `B-C (1), A-C (2), D-E (2), E-F (3), B-D (5)`
   - Cost of the minimum spanning tree = `1 + 2 + 2 + 3 + 5 = 13`
   - The MST has `V − 1 = 5` edges, as it must.
   - Cycles are detected with a Disjoint Set Union (union-find) structure. With path compression and union by rank each operation is almost constant time, so the overall cost `O(E log E)` is dominated by the sorting step.

   Kruskal's algorithm
   ![Kruskal's algorithm sorting all edges by weight and adding them one by one to the spanning tree, skipping any edge that would form a cycle](images/kruskal-mst-gfg.webp)

   *Sort every edge by weight, then add each in turn **unless it closes a cycle** — a disjoint-set structure answers that question almost instantly. Stop when V−1 edges have been taken. Cost **O(E log E)**, dominated by the sort. (Diagram: GeeksforGeeks, "Kruskal's Minimum Spanning Tree Algorithm".)*

3. **Shortest path বের করা : Dijkstra's Algorithm** *[BTCL - JAM ( Technical) 05.04.2024 compact it 383 (ET: BUET)]*

Answer: Dijkstra's algorithm finds the shortest path from one source vertex to every other vertex in a graph with non-negative edge weights. It is a greedy algorithm.

   ```
   Dijkstra(G, source)
     for each vertex v      dist[v] = infinity, parent[v] = NIL
     dist[source] = 0
     insert source into a min-priority queue Q
     while Q is not empty
         u = extract-min(Q)
         if the popped distance > dist[u]   continue      // stale entry
         for each neighbour v of u
             if dist[u] + weight(u, v) < dist[v]
                 dist[v] = dist[u] + weight(u, v)         // relaxation
                 parent[v] = u
                 insert v into Q
   ```

   Steps in words
   - Set the source distance to 0 and all others to infinity.
   - Pick the unvisited vertex with the smallest distance — its value is now final.
   - Relax all its outgoing edges: if going through it gives a shorter route to a neighbour, update that neighbour.
   - Repeat until every vertex is settled.

   - Time complexity `O((V + E) log V)` with a min-heap, `O(V²)` with a simple array scan.
   - It works only when all weights are non-negative. The whole method rests on the assumption that once a vertex is popped its distance is final — a negative edge would break that assumption, so use Bellman-Ford there.
   - Applications: GPS navigation, OSPF link-state routing, game pathfinding, network delay calculation.

   Dijkstra's algorithm
   ![Dijkstra's algorithm relaxing edges outward from the source, keeping the tentative shortest distance to each vertex and finalising the nearest unvisited vertex at each step](images/dijkstra-gfg.webp)

   *At every step the algorithm finalises the **nearest unfinished vertex** and relaxes its outgoing edges. That greedy choice is only safe when no edge weight is negative — which is exactly Dijkstra's limitation. With a binary heap it runs in **O((V + E) log V)**. (Diagram: GeeksforGeeks, "Dijkstra's Shortest Path Algorithm".)*

4. **Find the shortest path from following graph starts from:** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 394 (ET: BUET)]*

Answer: The graph figure was not printed with the question, so this graph is used with Dijkstra starting from A.

   Edges: `A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2, D-F 6, E-F 3`

   | Step | Vertex settled | Relaxation performed |
   |---|---|---|
   | 0 | — | A = 0, all others = ∞ |
   | 1 | A (0) | B = 4, C = 2 |
   | 2 | C (2) | B = min(4, 2+1) = 3, D = 10, E = 12 |
   | 3 | B (3) | D = min(10, 3+5) = 8 |
   | 4 | D (8) | E = min(12, 8+2) = 10, F = 14 |
   | 5 | E (10) | F = min(14, 10+3) = 13 |
   | 6 | F (13) | nothing left |

   Final answer — shortest distance and path from A

   | Vertex | Distance | Path |
   |---|---|---|
   | A | 0 | A |
   | B | 3 | A → C → B |
   | C | 2 | A → C |
   | D | 8 | A → C → B → D |
   | E | 10 | A → C → B → D → E |
   | F | 13 | A → C → B → D → E → F |

   - Note that the direct edge A-B costs 4, but the route A → C → B costs only 3, so relaxation replaced it. This is exactly what relaxation is for.

5. **Find the minimum spanning tree:** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 700 (ET: BUET)]*

Answer: The graph figure was not printed with the question, so this graph is used, solved by Prim's algorithm starting at A.

   Edges: `A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2, D-F 6, E-F 3`

   Prim's rule: start from any vertex and repeatedly add the cheapest edge that connects a vertex inside the tree to a vertex outside it.

   | Step | Vertices in tree | Cheapest outgoing edge | Vertex added | Cost |
   |---|---|---|---|---|
   | 1 | A | A-C (2) | C | 2 |
   | 2 | A, C | B-C (1) | B | 1 |
   | 3 | A, C, B | B-D (5) | D | 5 |
   | 4 | A, C, B, D | D-E (2) | E | 2 |
   | 5 | A, C, B, D, E | E-F (3) | F | 3 |

   Final answer
   - MST edges: `A-C (2), B-C (1), B-D (5), D-E (2), E-F (3)`
   - Total cost = `2 + 1 + 5 + 2 + 3 = 13`
   - The tree has `V − 1 = 5` edges and touches all 6 vertices.
   - Prim grows one connected tree from a start vertex and suits dense graphs; Kruskal picks globally cheapest edges and suits sparse graphs. Both give the same total cost here.

6. **How to find single source shortest path from negative weighted cycle. Justify and how you find it is negative weighted graph.** *[Petrobangla Assistant Manager (IT) 16.09.2022 compact it 713 (ET: BUET)]*

Answer: If a negative weight cycle is reachable from the source, the shortest path does not exist — going round the cycle again and again keeps lowering the cost towards minus infinity. So the correct output is to detect and report the cycle, not a distance.

   Algorithm to use — Bellman-Ford
   - Dijkstra cannot be used, because it assumes a settled vertex can never improve, and a negative edge breaks that assumption.

   ```
   BellmanFord(G, source)
     dist[source] = 0, all other dist[v] = infinity
     repeat V-1 times                  // main relaxation rounds
         for each edge (u, v, w)
             if dist[u] + w < dist[v]
                 dist[v] = dist[u] + w
     for each edge (u, v, w)           // the Vth round — the check
         if dist[u] + w < dist[v]
             report "negative weight cycle exists"
   ```

   Justification
   - In a graph with no negative cycle, any shortest path uses at most `V−1` edges, so `V−1` rounds of relaxation are enough to settle every distance.
   - Therefore, if any edge can still be relaxed in the `V`-th round, some walk is still getting shorter — which is only possible when a negative cycle is reachable.

   - Time complexity `O(V × E)`, space `O(V)`.
   - Bellman-Ford only detects cycles reachable from the source. To catch every negative cycle, add a virtual source joined to all vertices with weight 0, or use Floyd-Warshall and check whether any `dist[i][i]` becomes negative.

7. **Shortest path algorithm (Djikstra's algorithm)** *[BPDB Assistant Engineer (CSE) 2021 compact it 817 (ET: BUET)]*

Answer: Dijkstra's algorithm is a greedy single-source shortest path algorithm for graphs whose edge weights are all non-negative.

   Working principle
   - Keep a distance value for every vertex; source = 0, all others = infinity.
   - Repeatedly pick the unvisited vertex with the smallest distance — that value is now final.
   - Relax every outgoing edge: `if dist[u] + w(u,v) < dist[v] then dist[v] = dist[u] + w(u,v)`.
   - Continue until every vertex is settled.

   Small example — source A, edges `A-B 4, A-C 2, B-C 1, B-D 5, D-E 2`
   - Settle A (0) → B = 4, C = 2
   - Settle C (2) → B improves to 3
   - Settle B (3) → D = 8
   - Settle D (8) → E = 10
   - Result: A = 0, C = 2, B = 3, D = 8, E = 10

   - Time `O((V + E) log V)` with a min-heap, `O(V²)` with an array.
   - Limitation: it fails on negative edges; use Bellman-Ford there.
   - Applications: GPS navigation, IP routing (OSPF), network delay calculation, game pathfinding.

   Relaxing edges outward
   ![Dijkstra's shortest-path algorithm progressively settling vertices in order of increasing distance from the source](images/dijkstra-gfg.webp)

   *Keep a distance array initialised to ∞ except the source at 0, repeatedly take the smallest unsettled distance, and update its neighbours if going through it is shorter. (Diagram: GeeksforGeeks, "Dijkstra's Shortest Path Algorithm".)*

8. **Find the Minimum Spanning Tree of the following graph using Kruskal's algorithm.** *[RAKUB Programmer (PO) 12.10.2021 compact it 847-849 (ET: N/A)]*

Answer: The graph figure was not printed with the question, so this graph is used.

   Edges: `A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2, D-F 6, E-F 3`

   Step 1 - sort the edges by weight
   - `B-C (1), A-C (2), D-E (2), E-F (3), A-B (4), B-D (5), D-F (6), C-D (8), C-E (10)`

   Step 2 - add each edge unless it creates a cycle

   | Edge | Weight | Cycle? | Action |
   |---|---|---|---|
   | B-C | 1 | No | Add |
   | A-C | 2 | No | Add |
   | D-E | 2 | No | Add |
   | E-F | 3 | No | Add |
   | A-B | 4 | Yes (A-C-B) | Reject |
   | B-D | 5 | No | Add — 5th edge, stop |

   Final answer
   - MST edges: `B-C (1), A-C (2), D-E (2), E-F (3), B-D (5)`
   - Total weight = `13`
   - Kruskal treats the graph as a forest of single-vertex trees and merges them with the lightest edges until one tree spans everything. Cycle checks use union-find, giving `O(E log E)` overall.

9. **Find out minimum spanning tree from a given graph using krushkal algorithm.** *[Sonali Bank Ltd. Officer IT 2021 compact it 908 (ET: N/A)]*

Answer: Kruskal's algorithm builds the MST by always taking the cheapest edge that does not create a cycle.

   Algorithm
   - Sort all edges in increasing order of weight.
   - Put each vertex in its own set using a union-find structure.
   - Take edges one by one. If the two endpoints lie in different sets, add the edge and union the sets. Otherwise reject it, since it would close a cycle.
   - Stop once `V − 1` edges have been added.

   Worked example — edges `A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2, D-F 6, E-F 3`
   - Take B-C (1), A-C (2), D-E (2), E-F (3)
   - Reject A-B (4) — both ends already in the same set
   - Take B-D (5) — now 5 edges and all 6 vertices are connected
   - MST cost = `1 + 2 + 2 + 3 + 5 = 13`

   - Time complexity `O(E log E)` for the sort, plus nearly constant time per union-find operation when path compression and union by rank are used.
   - Kruskal suits sparse graphs; Prim suits dense ones.

   Edges in weight order
   ![The edges of a weighted graph being considered in increasing order of weight and added to the minimum spanning tree when they do not create a cycle](images/kruskal-mst-gfg.webp)

   *A spanning tree of V vertices always has exactly **V−1** edges — a useful check that you have stopped at the right moment. (Diagram: GeeksforGeeks, "Kruskal's Minimum Spanning Tree Algorithm".)*

10. **Consider the following graph: Now find the minimum spanning tree using Kruskal's algorithm.** *[BAUST Assistant Programmer 2021 compact it 920 (ET: N/A)]*

Answer: The graph figure was not printed with the question, so this graph is used.

    Edges: `A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2, D-F 6, E-F 3`

    Sorted weights: `1, 2, 2, 3, 4, 5, 6, 8, 10`

    | Pass | Edge (weight) | Sets before | Result |
    |---|---|---|---|
    | 1 | B-C (1) | {B}, {C} | Add → {B,C} |
    | 2 | A-C (2) | {A}, {B,C} | Add → {A,B,C} |
    | 3 | D-E (2) | {D}, {E} | Add → {D,E} |
    | 4 | E-F (3) | {D,E}, {F} | Add → {D,E,F} |
    | 5 | A-B (4) | both inside {A,B,C} | Reject, cycle |
    | 6 | B-D (5) | {A,B,C}, {D,E,F} | Add → all joined |

    Final answer
    - MST: `B-C, A-C, D-E, E-F, B-D`
    - Minimum cost = `13`
    - Edge count reaches `V − 1 = 5`, so the algorithm stops and the remaining edges (6, 8, 10) are never examined.

   Building the MST
   ![A minimum spanning tree being constructed edge by edge in order of increasing weight, cycles rejected](images/kruskal-mst-gfg.webp)

   *Kruskal grows a **forest** that gradually merges; Prim grows a **single tree** outward from one vertex. Both give a minimum spanning tree, and on a dense graph Prim is usually faster. (Diagram: GeeksforGeeks, "Kruskal's Minimum Spanning Tree Algorithm".)*

11. **Several substations of SGFL Company exist in different places of the city. You have to travel from one substation to another. Write an algorithm to travel using the shortest path between two substations for SGFL Company.** *[SGFL Assistant General Engineer 2021 compact it 935-936 (ET: BUET)]*

Answer: Model the substations as a weighted graph — each substation is a vertex and each road between two substations is an edge whose weight is the distance or travel time. Then apply Dijkstra's algorithm, since all distances are non-negative.

    ```
    ShortestRoute(G, source S, destination D)
      for each substation v
          dist[v] = infinity
          parent[v] = NIL
      dist[S] = 0
      insert all substations into a min-priority queue Q
      while Q is not empty
          u = extract-min(Q)
          if u == D                     // destination settled, stop early
              break
          for each neighbouring substation v of u
              if dist[u] + road(u, v) < dist[v]
                  dist[v] = dist[u] + road(u, v)
                  parent[v] = u
      // rebuild the route
      path = empty list
      v = D
      while v != NIL
          add v to the front of path
          v = parent[v]
      return path and dist[D]
    ```

    - `dist[D]` gives the shortest travel cost and `path` gives the route to follow.
    - The early break is safe because a vertex popped from the queue already has its final distance.
    - Time complexity `O((V + E) log V)`, space `O(V)`.
    - If some links carry a negative adjustment, use Bellman-Ford. If the shortest route between every pair of substations is needed, use Floyd-Warshall in `O(V³)`.

12. **Shortest Path Algorithm.** *[Janata Bank Assistant System Administrator 2021 compact it 940 (ET: N/A)]*


Answer: A **shortest path algorithm** finds the route between vertices of a weighted graph whose **total edge weight is smallest**. "Shortest" means least total weight — which may be distance, time, cost or delay, not necessarily the fewest edges.

    The main algorithms

| Algorithm | Problem type | Negative weights | Time complexity | Technique |
|---|---|---|---|---|
| **BFS** | single source, **unweighted** | not applicable | `O(V + E)` | traversal |
| **Dijkstra** | single source | **not allowed** | `O((V + E) log V)` with a min-heap | **greedy** |
| **Bellman-Ford** | single source | **allowed**, and detects negative cycles | `O(V × E)` | dynamic programming |
| **Floyd-Warshall** | **all pairs** | allowed (no negative cycle) | `O(V³)` | dynamic programming |
| **A\*** | single pair, heuristic-guided | not allowed | `O(E log V)` | best-first search |
| **Johnson's** | all pairs, sparse graph | allowed | `O(V² log V + V E)` | reweighting + Dijkstra |
| **DAG shortest path** | single source on a DAG | allowed | `O(V + E)` | topological order |

    The idea they all share — **relaxation**
    ```
    if dist[u] + w(u, v) < dist[v]
        dist[v] = dist[u] + w(u, v)
        parent[v] = u
    ```
    - "If going through `u` reaches `v` more cheaply than the best route found so far, record the better route." Every algorithm above is just a different **order** of applying this one rule.
    - `parent[]` is what lets the actual path be reconstructed at the end, not merely its length.

    Why Dijkstra fails on negative edges
    - Dijkstra is **greedy**: once a vertex is removed from the queue, its distance is treated as **final**. With a negative edge, a cheaper route to an already-finalised vertex can appear later — and Dijkstra never looks again. Bellman-Ford avoids this by relaxing **every** edge `V − 1` times.

    Applications
    - **GPS and map navigation** — shortest or fastest route.
    - **Routing protocols** — **OSPF** uses Dijkstra (link state), **RIP** uses Bellman-Ford (distance vector).
    - Logistics and delivery planning, airline fare and route search.
    - Network delay analysis, and finding the critical path in a project schedule.

    Points to note
    - For an **unweighted** graph do not use Dijkstra — plain **BFS** gives the shortest path in `O(V + E)`, which is faster.
    - A **negative cycle** makes "shortest path" meaningless: you could go round it forever and keep reducing the cost. Bellman-Ford reports this instead of returning an answer.

13. **How to Determine the weighted graph has negative cycle?** *[Combined 4 Banks Assistant Programmer 2020 compact it 1006-1007 (ET: DU)]*

Answer: Use the Bellman-Ford algorithm and run one extra relaxation round after the normal ones.

    Method
    - Set `dist[source] = 0` and every other distance to infinity.
    - Relax all `E` edges, `V−1` times.
    - Then perform one more pass over all edges. If any edge still satisfies `dist[u] + w(u,v) < dist[v]`, a negative weight cycle exists.

    Why the test works
    - In a graph with no negative cycle, a shortest path can contain at most `V−1` edges, so `V−1` rounds are enough to finalise every distance.
    - If a distance can still fall in the `V`-th round, some edge with an overall negative total has been traversed once more — that is a negative cycle.
    - A negative cycle makes the shortest path undefined, because each extra loop reduces the total further.

    - Time complexity `O(V × E)`.
    - Bellman-Ford only finds cycles reachable from the source. For all negative cycles, add a virtual source connected to every vertex with weight 0, or use Floyd-Warshall and check whether any `dist[i][i] < 0`.

14. **নিচের Graph থেকে যে কোন একটি algorithm ব্যবহার করে sortest path বের করার পদ্ধতি ব্যাখ্যা কর।** *[Sundharban Gas Assistant Programmer 2020 compact it 1048 (ET: N/A)]*

Answer: The graph figure was not printed with the question, so this graph is used with Dijkstra's algorithm from vertex A.

    Edges: `A-B 4, A-C 2, B-C 1, B-D 5, D-E 2, C-E 10`

    Method
    - Set `dist[A] = 0` and all other distances to infinity.
    - Repeatedly pick the unvisited vertex with the smallest distance and relax its outgoing edges.

    | Round | Vertex settled | Relaxation done | Distance table |
    |---|---|---|---|
    | 1 | A (0) | B = 4, C = 2 | A=0, B=4, C=2 |
    | 2 | C (2) | B = min(4, 3) = 3, E = 12 | B=3, E=12 |
    | 3 | B (3) | D = 3 + 5 = 8 | D=8 |
    | 4 | D (8) | E = min(12, 10) = 10 | E=10 |
    | 5 | E (10) | nothing left | final |

    Final answer
    - `A → C` = 2, `A → C → B` = 3, `A → C → B → D` = 8, `A → C → B → D → E` = 10.
    - The greedy rule is valid because all weights are non-negative, so once a vertex is settled no shorter route to it can appear later.

15. **S1, S2, S3, S4, S5 are five nodes and a value on lines denotes the cost to transmit power. (i) Draw a graph to find the shortest path to transmit power. (ii) Calculates the average cost.** *[NESCO Assistant Manager (MIS & ICT) 2018 compact it 1177 (ET: N/A)]*

Answer: The cost values were not printed with the question, so these costs are assumed in order to show the method.

    Assumed costs: `S1-S2 4, S1-S3 2, S2-S3 1, S2-S4 5, S3-S4 8, S4-S5 2, S3-S5 10`

    (i) Graph and shortest paths from S1

    ```
                  4
          S1 ------------ S2
            \            /  \
           2 \        1 /    \ 5
              \        /      \
                S3 ----         S4
                 |  \            |
              10 |    \ 8        | 2
                 |      \        |
                S5 -------\------+

    Edge list with costs
        S1-S2 = 4      S1-S3 = 2      S2-S3 = 1
        S2-S4 = 5      S3-S4 = 8      S3-S5 = 10     S4-S5 = 2
    ```

    Dijkstra from S1
    - Settle S1 (0) → S2 = 4, S3 = 2
    - Settle S3 (2) → S2 = min(4, 2+1) = 3, S4 = 10, S5 = 12
    - Settle S2 (3) → S4 = min(10, 3+5) = 8
    - Settle S4 (8) → S5 = min(12, 8+2) = 10
    - Settle S5 (10)

    | Node | Shortest cost from S1 | Path |
    |---|---|---|
    | S2 | 3 | S1 → S3 → S2 |
    | S3 | 2 | S1 → S3 |
    | S4 | 8 | S1 → S3 → S2 → S4 |
    | S5 | 10 | S1 → S3 → S2 → S4 → S5 |

    (ii) Average cost
    - Formula: `Average = (sum of shortest path costs) / (number of destination nodes)`
    - `= (3 + 2 + 8 + 10) / 4`
    - `= 23 / 4`
    - `= 5.75`

    Final answer
    - Average cost of transmitting power from S1 to the other four substations = `5.75` units.

16. **Which algorithm is used to find the shortest path from a single source vertex to all other vertices in a weighted graph? Which algorithm is used to find the shortest path in a graph containing negative edge weights?** *[BUET Msc 03.10.2026 compact it 1465 (ET: BUET)]*


    Answer:

    Part 1 — single source to all other vertices (non-negative weights): **Dijkstra's algorithm**
    - It is a **greedy** algorithm. It keeps a tentative distance for every vertex, repeatedly picks the **unvisited vertex with the smallest tentative distance**, marks it final, and **relaxes** all its outgoing edges.
    ```
    1. dist[source] = 0 ; all other dist[] = infinity
    2. push (0, source) into a min-priority-queue
    3. while the queue is not empty:
         pop the vertex u with the smallest distance
         for each neighbour v of u:
             if dist[u] + w(u,v) < dist[v]:
                 dist[v] = dist[u] + w(u,v)
                 push (dist[v], v)
    ```
    - **Time `O((V + E) log V)`** with a binary min-heap (often written `O(E log V)`); `O(V²)` with a simple array, which is better for a very dense graph.

    Part 2 — graph containing negative edge weights: **Bellman-Ford algorithm**
    - It uses **dynamic programming**: it simply **relaxes every edge `V − 1` times**.
    ```
    1. dist[source] = 0 ; all other dist[] = infinity
    2. repeat (V - 1) times:
         for every edge (u, v, w):
             if dist[u] + w < dist[v]:
                 dist[v] = dist[u] + w
    3. one more pass: if any edge can still be relaxed,
       a NEGATIVE CYCLE exists -> report it
    ```
    - Why `V − 1` passes are enough: a shortest path can contain at most `V − 1` edges, and each pass guarantees that all shortest paths of one more edge have been found.
    - **Time `O(V × E)`**, **space `O(V)`**. It also **detects a negative cycle**, which Dijkstra cannot.

    Why Dijkstra fails with negative edges
    - Dijkstra assumes that once a vertex is popped, its distance is **final** and can never improve. A negative edge breaks that assumption: a vertex processed later can lead back to an already-finalised vertex by a cheaper route, and Dijkstra never revisits it.
    ```
    A --(1)--> B --(-5)--> C
     \__________(2)_______/

    Dijkstra from A finalises C at 2 (the direct edge) before ever
    examining B, so it misses the real shortest path A->B->C = -4.
    ```

    Comparison

| Point | **Dijkstra** | **Bellman-Ford** |
|---|---|---|
| Technique | **greedy** | **dynamic programming** |
| Negative edges | **not allowed** | **allowed** |
| Negative cycle | cannot detect | **detects it** |
| Time | `O(E log V)` | `O(V × E)` |
| Space | `O(V)` | `O(V)` |
| Speed | **faster**, scales well | slower |
| Works on | road networks, OSPF routing | currency arbitrage, RIP routing |

    Points to note
    - On an **unweighted** graph neither is needed — plain **BFS** gives shortest paths in `O(V + E)`.
    - For **all pairs**, use **Floyd-Warshall** `O(V³)` on a dense graph, or **Johnson's** on a sparse one.

   The standard answer
   ![Dijkstra's algorithm computing shortest distances from a single source to every other vertex of a weighted graph](images/dijkstra-gfg.webp)

   ***Dijkstra** for single-source shortest paths with non-negative weights; **Bellman-Ford** when negative weights are possible (and it detects negative cycles); **Floyd-Warshall** when every pair of vertices is needed. (Diagram: GeeksforGeeks, "Dijkstra's Shortest Path Algorithm".)*

## Algorithm Analysis & Asymptotic Complexity (15)

1. **Analyze the time and space complexity of the following code:**
```python
for i in N:
    for j in M:

```
*[DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1440 (ET: BUET)]*


   Answer: The code is two **nested** loops: the outer loop runs `N` times and, for **every one** of those turns, the inner loop runs `M` times from the beginning.

   Time complexity
   ```
   outer loop  : N iterations
   inner loop  : M iterations, for EACH outer iteration
   total body  : N x M executions
   ```
   - **Time complexity = `O(N × M)`.**
   - If both collections hold the same `n` items, this becomes **`O(n²)`** — the classic quadratic case.

   The rules used

| Structure | Rule | Result |
|---|---|---|
| **Nested** loops | **multiply** the counts | `O(N × M)` |
| **Consecutive** (one after the other) loops | **add** the counts | `O(N + M)` |
| Loop that **halves** the range each time | logarithmic | `O(log n)` |
| Loop inside a loop inside a loop | multiply three times | `O(n³)` |

   - Note the difference this makes:
   ```
   for i in N:          for i in N:
       for j in M:          ...
           ...          for j in M:      -> O(N + M), NOT O(N x M)
   ```

   Space complexity
   - Only the two loop counters `i` and `j` are stored, and neither grows with the input size.
   - **Space complexity = `O(1)`** — constant.
   - The input collections themselves are **not** counted; space complexity measures the **auxiliary** memory the algorithm adds.
   - If the loop body stored one result per pair — for example filling an `N × M` matrix — the space would rise to **`O(N × M)`**.

   Points to note
   - `O(N × M)` is the honest answer when `N` and `M` are **independent**. Writing `O(n²)` is correct only if they are the same size; say which assumption you are making.
   - The **loop body matters.** The analysis above assumes the body is `O(1)`. If the body itself costs `O(k)`, the total becomes `O(N × M × k)`.
   - For `N = M = 1000` the body runs **1,000,000** times — which is why quadratic algorithms stop being usable at surprisingly small sizes.

2. **What is complexity of Algorithm? Categorize complexity of Algorihm.** *[BKSP Assistant Programmer 13.07.2024 compact it 1458 (ET: N/A)]*

Answer: Complexity of an algorithm is a measure of the resources it needs — how much time it takes and how much memory it uses — written as a function of the input size `n`.

   Two main kinds
   - Time complexity — how the running time grows as `n` grows.
   - Space complexity — how much extra memory is needed as `n` grows.

   Categorised by case
   - Best case (Big Omega, Ω) — the minimum work, on the most favourable input.
   - Average case (Big Theta, Θ) — the expected work over typical inputs.
   - Worst case (Big O) — the maximum work. This is the one usually quoted, because it gives a guarantee.

   Categorised by growth rate, from fastest to slowest

   | Notation | Name | Example |
   |---|---|---|
   | O(1) | Constant | Array index access |
   | O(log n) | Logarithmic | Binary search |
   | O(n) | Linear | Linear search |
   | O(n log n) | Linearithmic | Merge sort, heap sort |
   | O(n²) | Quadratic | Bubble sort, selection sort |
   | O(n³) | Cubic | Naive matrix multiplication |
   | O(2ⁿ) | Exponential | Naive recursive Fibonacci |
   | O(n!) | Factorial | Brute-force travelling salesman |

   How growth rates compare
   ![Common complexity curves plotted against input size: constant, logarithmic, linear, linearithmic, quadratic and exponential, in increasing order of growth](images/big-o-notation-gfg.png)

   *The order that matters: **O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)**. The gap is not academic — at n = 10⁶, an O(n log n) algorithm finishes while an O(n²) one is still running days later. (Diagram: GeeksforGeeks, "Big O Notation Tutorial".)*

3. **(ক) Algorithm-এর Computational Complexity এর সংজ্ঞা লিখুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*


Answer: (Answered in English, as required for IT topics.)

   Definition
   - The **computational complexity** of an algorithm is the amount of **resources — time and memory — that it needs, expressed as a function of the input size `n`**.
   - It answers *"how does the cost **grow** when the input grows?"*, **not** *"how many seconds does it take on this machine?"*

   Why it is defined that way
   - Measuring actual seconds is useless for comparing algorithms: the answer would change with the **machine**, the **compiler**, the **language**, and even what else the computer is doing at the time.
   - Complexity deliberately **ignores all of those**, so the measure is the same everywhere and for all time. This is called **asymptotic analysis**.
   - The classic illustration: linear search on a fast machine may beat binary search on a slow one for small `n` — but past a crossover point binary search wins **on the slower machine**, and keeps winning for ever after. Only the growth rate matters in the end.

   The two kinds

| | What it counts |
|---|---|
| **Time complexity** | the number of **basic operations** — comparisons, assignments, arithmetic — as a function of `n` |
| **Space complexity** | the **extra memory** used beyond the input itself |

   The notations

| Notation | Meaning | Reads as |
|---|---|---|
| **`O(f(n))`** | **upper** bound — it is never worse than this | "at most" — the worst case |
| **`Ω(f(n))`** | **lower** bound — it is never better than this | "at least" — the best case |
| **`Θ(f(n))`** | **tight** bound — upper and lower are the same | "exactly this order" |

   The three cases
   - **Best case** — the most favourable input (linear search: the target is first).
   - **Average case** — the expected cost over all inputs.
   - **Worst case** — the least favourable input (linear search: the target is absent). **This is the one normally quoted**, because it is the guarantee.

   Common growth rates, best to worst
   ```
   O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)
   ```

   Example
   - **Linear search** on `n` elements makes at most `n` comparisons and stores nothing extra → **time `O(n)`, space `O(1)`**.
   - **Binary search** halves the range each step → **time `O(log n)`, space `O(1)`**.

   Points to note
   - Constants and lower-order terms are dropped: `3n² + 5n + 100` is simply `O(n²)`, because for large `n` the `n²` term dominates everything else.
   - The limitation worth stating: asymptotic analysis **ignores constant factors**, so two `O(n log n)` algorithms can differ several-fold in real speed — which is exactly why quick sort beats merge sort in practice.

4. **Including Time and Space complexity....** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 553 (ET: BIBM)]*

Answer: The question is `incomplete` — the algorithm whose complexity was to be analysed was cut off. The framework for stating time and space complexity, with standard results, is given below.

   ```
      TIME complexity  : how the number of basic OPERATIONS grows with n
      SPACE complexity : EXTRA (auxiliary) memory needed, beyond the input
   ```

   Asymptotic notations: `O` upper bound (worst case), `Ω` lower bound (best case), `Θ` tight bound.

   Order of growth, best to worst:
   ```
      O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)
   ```

   Sorting algorithms — common example
   ```
      Algorithm       Best        Average     Worst       Space     Stable
      Bubble sort     O(n)        O(n^2)      O(n^2)      O(1)      Yes
      Insertion sort  O(n)        O(n^2)      O(n^2)      O(1)      Yes
      Merge sort      O(n log n)  O(n log n)  O(n log n)  O(n)      Yes
      Quick sort      O(n log n)  O(n log n)  O(n^2)      O(log n)  No
      Heap sort       O(n log n)  O(n log n)  O(n log n)  O(1)      No
   ```
   - Searching: linear search O(n); binary search O(log n) on a sorted array; hashing O(1) average.

   How to derive a complexity
   ```
      1. Count the BASIC OPERATIONS as a function of n.
      2. Drop constants and lower-order terms: 3n^2+5n+100 -> O(n^2)
      3. Nested loops MULTIPLY; sequential loops ADD (keep the larger).
      4. For a recurrence use the MASTER THEOREM, e.g.
         Merge sort: T(n) = 2T(n/2) + O(n) -> O(n log n)
   ```
   - Space-time trade-off: `hashing` gives O(1) lookup at O(n) space; `dynamic programming` beats plain recursion by storing sub-results.

5. **What is complexity? Find the Complexity from code and explain.** *[NPCBL Executive Trainee (Software) 26.05.2023 compact it 501 (ET: IBA)]*

Answer: Complexity measures how the time and memory used by an algorithm grow with the input size `n`. The code fragment was not printed with the question, so the standard cases are worked out below.

   Rules used
   - A loop running `n` times costs `O(n)`.
   - Nested loops multiply; consecutive loops add.
   - A loop whose variable is halved or doubled each turn costs `O(log n)`.
   - Only the fastest-growing term is kept, and constants are dropped.

   Case 1 — single loop
   ```c
   for (i = 0; i < n; i++)
       sum = sum + i;
   ```
   - The loop runs `n` times, each turn doing constant work → `O(n)`.

   Case 2 — nested loop
   ```c
   for (i = 0; i < n; i++)
       for (j = 0; j < n; j++)
           count++;
   ```
   - Inner loop runs `n` times for each of the `n` outer turns → `n × n` = `O(n²)`.

   Case 3 — halving loop
   ```c
   for (i = 1; i < n; i = i * 2)
       printf("%d", i);
   ```
   - `i` takes values 1, 2, 4, 8, ... so the loop runs `log₂ n` times → `O(log n)`.

   Case 4 — consecutive loops
   ```c
   for (i = 0; i < n; i++) a[i] = i;
   for (j = 0; j < n; j++) b[j] = j;
   ```
   - `O(n) + O(n) = O(2n) = O(n)`, because constants are dropped.

   - Space complexity in all four cases is `O(1)`, since only a few counter variables are used.

6. **What is Big O and Big Omega?** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 498 (ET: N/A)]*

Answer: Big O and Big Omega are asymptotic notations. They describe how the running time of an algorithm grows, one from above and one from below.

   Big O (upper bound)
   - `f(n) = O(g(n))` if there are positive constants `c` and `n₀` such that `0 ≤ f(n) ≤ c·g(n)` for all `n ≥ n₀`.
   - It says the algorithm will never be slower than this, so it describes the worst case.
   - It is the notation used most often, because it gives a guarantee.
   - Example: linear search is `O(n)`; bubble sort is `O(n²)`.

   Big Omega (lower bound)
   - `f(n) = Ω(g(n))` if there are positive constants `c` and `n₀` such that `0 ≤ c·g(n) ≤ f(n)` for all `n ≥ n₀`.
   - It says the algorithm will never be faster than this, so it describes the best case.
   - Example: linear search is `Ω(1)` — the target may be the first element.

   - The third notation, Big Theta `Θ`, holds when both bounds are the same: `0 ≤ c₁·g(n) ≤ f(n) ≤ c₂·g(n)`. Merge sort is `Θ(n log n)` because its best and worst cases are equal.

   What the notations bound
   ![Asymptotic notations plotted as curves: Big O as an upper bound above the function, Big Omega as a lower bound below it, and Theta as a tight bound sandwiching it](images/asymptotic-notation-gfg.png)

   ***Big O** is the **upper** bound — "no worse than". **Big Omega** is the **lower** bound — "at least this much". **Theta** is both at once, the tight bound. Exam answers quote O because the worst case is what must be guaranteed. (Diagram: GeeksforGeeks, "Asymptotic Notation and Analysis".)*

7. **(খ) অ্যালগরিদমের complexity বলতে কী বোঝায়? কয়েকটি Sorting algorithm এর complexity উল্লেখ করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 606 (ET: N/A)]*

Answer: Complexity of an algorithm means the amount of time and memory it needs, written as a function of the input size `n`. It is a way to compare algorithms without depending on any particular computer.

   - Time complexity — growth of the number of basic operations.
   - Space complexity — growth of the extra memory used.
   - Written with `O` (worst case), `Ω` (best case) and `Θ` (tight bound).

   Complexity of common sorting algorithms

   | Algorithm | Best | Average | Worst | Space | Stable |
   |---|---|---|---|---|---|
   | Bubble sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
   | Selection sort | O(n²) | O(n²) | O(n²) | O(1) | No |
   | Insertion sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
   | Merge sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
   | Quick sort | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
   | Heap sort | O(n log n) | O(n log n) | O(n log n) | O(1) | No |

   - Bubble sort and insertion sort reach `O(n)` in the best case only because they stop early on already sorted data.

   জটিলতার শ্রেণিবিন্যাস
   ![Growth-rate curves for constant, logarithmic, linear, linearithmic, quadratic and exponential complexity](images/big-o-notation-gfg.png)

   *সাজানোর অ্যালগরিদমগুলোর তুলনা: Bubble/Selection/Insertion — **O(n²)**; Merge/Heap — **O(n log n)** সব ক্ষেত্রেই; Quick — গড়ে **O(n log n)**, worst **O(n²)**; Counting/Radix — **O(n + k)** ধরনের, তবে শর্তসাপেক্ষ। (Diagram: GeeksforGeeks, "Big O Notation Tutorial".)*

8. **Find out Best case, Worst case complexity of Binary search, Quick sort, Depth First Search.** *[RPGCL Assistant Manager (ICT) 2022 compact it 653 (ET: BUET)]*

Answer:

   | Algorithm | Best case | Worst case | Space |
   |---|---|---|---|
   | Binary search | O(1) | O(log n) | O(1) iterative, O(log n) recursive |
   | Quick sort | O(n log n) | O(n²) | O(log n) average, O(n) worst |
   | Depth First Search | O(V + E) | O(V + E) | O(V) |

   Binary search
   - Best case `O(1)` — the target happens to be the middle element on the first comparison.
   - Worst case `O(log n)` — the target sits at an end or is absent, so the array is halved `log₂ n` times.

   Quick sort
   - Best case `O(n log n)` — every pivot splits the array into two equal halves.
   - Worst case `O(n²)` — every pivot is the smallest or largest element, which happens on already sorted data with a first-element pivot.

   Depth First Search
   - Both cases are `O(V + E)`, because DFS visits every vertex once and looks at every edge once, whatever the shape of the graph.
   - With an adjacency matrix instead of a list, it becomes `O(V²)`.

   The complexity table in picture form
   ![Asymptotic notation curves showing upper, lower and tight bounds on a function's growth](images/asymptotic-notation-gfg.png)

   *Binary search O(log n) / O(log n); quick sort O(n log n) average, O(n²) worst; DFS O(V + E) in every case because it touches each vertex and edge once. (Diagram: GeeksforGeeks, "Asymptotic Notation and Analysis".)*

9. **Recurrence equation of binary search and solve it.** *[Petrobangla Assistant Manager (IT) 16.09.2022 compact it 714 (ET: BUET)]*

Answer:

   Step 1 - form the recurrence
   - Binary search compares the target with the middle element, which costs constant time `O(1)`.
   - It then continues on only one half of the array, of size `n/2`.
   - Recurrence: `T(n) = T(n/2) + c`, with base case `T(1) = c`.

   Step 2 - solve by the iteration (substitution) method
   - `T(n) = T(n/2) + c`
   - `= [T(n/4) + c] + c = T(n/4) + 2c`
   - `= [T(n/8) + c] + 2c = T(n/8) + 3c`
   - After `k` steps: `T(n) = T(n/2^k) + k·c`

   Step 3 - find where the recursion stops
   - Recursion ends when `n/2^k = 1`, that is `2^k = n`, so `k = log₂ n`.

   Step 4 - substitute k back
   - `T(n) = T(1) + c·log₂ n`
   - `= c + c·log₂ n`
   - `= O(log n)`

   Cross-check with the Master Theorem
   - Form `T(n) = aT(n/b) + f(n)` with `a = 1, b = 2, f(n) = O(1)`.
   - `n^(log_b a) = n^(log₂ 1) = n⁰ = 1`, which equals `f(n)`, so Case 2 applies.
   - Result: `T(n) = Θ(n⁰ · log n) = Θ(log n)`. Both methods agree.

10. **Data structure: Complexity O(N^2). [Full question collect সম্ভব হয় নি]** *[RAKUB Programmer (PO) 12.10.2021 compact it 853 (ET: N/A)]*

Answer: The question is `incomplete` — the paper records that the full question could not be collected. It concerns operations of complexity `O(N^2)`, covered below.

    What it means: `Quadratic` growth — doubling the input makes the work four times greater. Practical limit is roughly N = 10,000.

    Where it comes from — nested loops, each running N times:
    ```java
       for (i = 0; i < n; i++)
           for (j = 0; j < n; j++)
               // O(1) work                          ->  O(n^2)
    ```
    A triangular nested loop (`for j = i to n`) is still O(n^2) — half the work, same order, since constants are dropped.

    Common O(N^2) cases
    ```
       Bubble / Selection sort         : O(n^2) always
       Insertion sort                  : O(n^2) worst, O(n) nearly sorted
       Quick sort                      : O(n^2) worst case (bad pivot)
       Matrix add / transpose (n x n)  : O(n^2)
       BFS/DFS/Dijkstra with adjacency MATRIX : O(V^2)
       Comparing all pairs of elements : O(n^2) pairs
    ```

    How it is usually improved
    ```
       Problem              O(n^2) way          Better way
       Sorting               Bubble/selection    Merge/heap sort : O(n log n)
       Finding duplicates    Compare every pair  Hash set        : O(n)
       Two-sum               Try every pair      Hash map        : O(n)
       Graph traversal       Adjacency matrix    Adjacency list  : O(V+E)
    ```
    - Trade-off is `space for time`: a hash set costs O(n) extra memory but cuts duplicate-checking from O(n²) to O(n).
    - Examiners look for: O(n²) is fine for small n but unacceptable for large n; standard cures are sorting first, hashing, DP, or a better data structure.

11. **Solve the recurrence relation: T(n) = 3T(n-1) + 2, T(1) = 1.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 915 (ET: N/A)]*

Answer: This is a subtract-and-conquer recurrence, so the Master Theorem does not apply. It is solved by iteration (repeated substitution).

    Step 1 - expand the relation
    - `T(n) = 3T(n-1) + 2`
    - `= 3[3T(n-2) + 2] + 2 = 3²T(n-2) + 3·2 + 2`
    - `= 3²[3T(n-3) + 2] + 3·2 + 2 = 3³T(n-3) + 3²·2 + 3·2 + 2`

    Step 2 - write the general pattern after k steps
    - `T(n) = 3^k · T(n-k) + 2·(3^(k-1) + 3^(k-2) + ... + 3 + 1)`

    Step 3 - stop at the base case
    - The base case `T(1)` is reached when `n - k = 1`, so `k = n - 1`.
    - `T(n) = 3^(n-1) · T(1) + 2·(3^(n-2) + 3^(n-3) + ... + 1)`

    Step 4 - sum the geometric series
    - The series `1 + 3 + 3² + ... + 3^(n-2)` has `n-1` terms with ratio 3.
    - Sum `= (3^(n-1) - 1) / (3 - 1) = (3^(n-1) - 1) / 2`

    Step 5 - substitute and simplify
    - `T(n) = 3^(n-1) · 1 + 2 · (3^(n-1) - 1)/2`
    - `= 3^(n-1) + 3^(n-1) - 1`
    - `= 2 · 3^(n-1) - 1`

    Verification
    - `T(1) = 2·3⁰ - 1 = 2 - 1 = 1` ✓
    - `T(2) = 3(1) + 2 = 5`, formula gives `2·3 - 1 = 5` ✓
    - `T(3) = 3(5) + 2 = 17`, formula gives `2·9 - 1 = 17` ✓

    Final answer
    - `T(n) = 2 · 3^(n-1) - 1`, which is `O(3ⁿ)` — exponential growth.

12. **There are no well-defined standards for writing algorithms. Efficiency of an algorithm depends on several factors. Similarly, complexity of an algorithm also depends of several factors. Describe the algorithm complexity factors.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 983-984 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

Answer: The complexity of an algorithm is decided by several factors, some belonging to the algorithm itself and some to the environment it runs in.

    (a) Input size (n)
    - The main factor. Complexity is always written as a function of `n`, because cost grows with the amount of data.

    (b) Nature of the input
    - Already sorted, reverse sorted or random data can change the case. Quick sort is `O(n log n)` on random data but `O(n²)` on sorted data.

    (c) Number of basic operations
    - Comparisons, assignments, arithmetic operations and swaps are counted. Loops multiply this count.

    (d) Loop and recursion structure
    - A single loop gives `O(n)`, nested loops give `O(n²)`, and a halving loop gives `O(log n)`. Recursion depth adds stack cost.

    (e) Data structure used
    - The same operation costs differently in different structures. Searching is `O(n)` in an array, `O(log n)` in a balanced BST and `O(1)` on average in a hash table.

    (f) Memory and space needs
    - Extra arrays, recursion stack and auxiliary structures decide the space complexity.

    (g) Environment factors
    - Processor speed, memory size, cache behaviour, compiler quality and programming language all change the actual running time — but not the asymptotic complexity, which is why they are ignored in `O` notation.

   What "efficiency" means
   ![An algorithm shown as a finite sequence of well-defined steps transforming an input into an output](images/what-is-algorithm-gfg.webp)

   *An algorithm must be **finite, definite, have input and output, and be effective**. Efficiency is then measured in two currencies — **time** (how many basic operations) and **space** (how much extra memory) — both expressed as a function of the input size n. (Diagram: GeeksforGeeks, "Introduction to Algorithms".)*

13. **Write an algorithm which complexity is O(logn).** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1122 (ET: BUET)]*

Answer: Binary search runs in `O(log n)`, because each comparison discards half of the remaining elements.

    ```
    BinarySearch(A, n, target)
      low = 0
      high = n - 1
      while low <= high
          mid = low + (high - low) / 2
          if A[mid] == target
              return mid
          else if A[mid] < target
              low = mid + 1
          else
              high = mid - 1
      return -1
    ```

    Why it is O(log n)
    - Search space goes `n → n/2 → n/4 → ... → 1`.
    - After `k` steps the size is `n / 2^k`. Setting `n / 2^k = 1` gives `k = log₂ n`.
    - So the loop runs at most `log₂ n` times → `O(log n)`.

    A second example — a loop that doubles its counter
    ```c
    for (i = 1; i < n; i = i * 2)
        printf("%d ", i);
    ```
    - `i` takes 1, 2, 4, 8, ... and stops past `n`, so it runs `log₂ n` times → `O(log n)`.

    - Other `O(log n)` operations: search, insert and delete in a balanced BST or AVL tree, and heap insertion.

14. **Find time and space complexity like below pseudo code.** *[Bangladesh Bank Assistant Programmer 2016 compact it 1266 (ET: N/A)]*
```c
for(i=0; i<n;i++)
for(j=0; j<n;j++)
for(k=0; k<n;k++)
count++;
```


    Answer: There are **three** loops, each nested inside the previous one, and each runs `n` times.

    Time complexity
    ```
    outer loop i : runs n times
    middle loop j: runs n times for EACH i          -> n x n
    inner loop k : runs n times for EACH j          -> n x n x n
    ```
    - Total executions of `count++` = **`n³`**.
    - **Time complexity = `O(n³)` — cubic.**

    Written as a sum
    $$\sum_{i=0}^{n-1}\ \sum_{j=0}^{n-1}\ \sum_{k=0}^{n-1} 1 \;=\; n \times n \times n \;=\; n^3$$

    Space complexity
    - Only four variables are stored: the counters `i`, `j`, `k` and the accumulator `count`.
    - **None of them grows with `n`.**
    - **Space complexity = `O(1)` — constant.**

    The rule confirmed
    - **Nested loops multiply their counts.** `k` levels of nesting, each running `n` times, give **`O(n^k)`**.

| Code shape | Complexity |
|---|---|
| one loop to `n` | `O(n)` |
| two nested loops to `n` | `O(n²)` |
| **three nested loops to `n`** | **`O(n³)`** |
| three **consecutive** loops to `n` | `O(n)` — they **add**, not multiply |

    How fast cubic becomes impractical

| n | `count++` executions |
|---|---|
| 10 | 1,000 |
| 100 | 1,000,000 |
| 1,000 | 1,000,000,000 |
| 10,000 | 10¹² — hours of computation |

    Points to note
    - Watch the **loop bounds**. If the inner loops started at `i` and `j` instead of 0, the count would be `n(n+1)(n+2)/6 ≈ n³/6` — still **`O(n³)`**, because Big-O drops the constant `1/6`.
    - The real-world example of this shape is **naive matrix multiplication** and **Floyd-Warshall**, both `O(n³)`.
    - Time and space are independent: this algorithm is cubic in time yet constant in space, because it computes a great deal but **stores** almost nothing.

15. **What is a parameterized algorithm, and how does it improve code reusability and efficiency?** *[BUET Msc 03.10.2026 compact it 1465 (ET: BUET)]*


    Answer: The term has **two distinct meanings**, and the one intended depends on whether the question is about software engineering or about complexity theory. Both are given below.

    Meaning 1 — programming: an algorithm written with parameters instead of hard-coded values
    - The algorithm takes the data, the size, the **data type**, or even the **comparison rule** as a parameter, so that **one** implementation serves many situations.
    ```cpp
    template <typename T>
    T myMax(T x, T y) { return (x > y) ? x : y; }

    myMax<int>(3, 7);          // 7
    myMax<double>(3.5, 7.5);   // 7.5
    myMax<string>("a", "b");   // "b"
    ```
    - A stronger example — passing the **rule** as a parameter:
    ```cpp
    sort(v.begin(), v.end());                              // ascending
    sort(v.begin(), v.end(), greater<int>());              // descending
    sort(v.begin(), v.end(), byLastName);                  // custom order
    // ONE sort algorithm, three different behaviours
    ```

    How it improves **reusability**
    - **Write once, use for any type or size** — int, double, string, or a user-defined class.
    - **No copy-paste duplicates.** Three near-identical functions mean three places for a bug to hide and three places to fix it; one parameterised function means one.
    - **Open to extension** — a new behaviour is added by passing a new comparator, without editing the algorithm at all.
    - It is the basis of every standard library: the C++ **STL**, Java **Generics**, Python's duck typing.

    How it improves **efficiency**
    - **Tuning one general version improves every call site** at once.
    - **No run-time cost.** The compiler generates a separate specialised version for each type used (`myMax<int>`, `myMax<double>`) — this is compile-time **monomorphisation**, so the generic version is as fast as a hand-written one.
    - **Type safe**, unlike the old C alternatives of `void*` pointers (which need casts and lose checking) or macros (which have no type checking at all).
    - Passing the right parameters avoids unnecessary work — for example a comparator that stops early, or a size hint that avoids repeated reallocation.

    Meaning 2 — complexity theory: a **fixed-parameter tractable (FPT)** algorithm
    - A different and equally standard use of the term. An algorithm is **parameterized** when its running time is measured against **both** the input size `n` **and** a separate small parameter `k`:
    $$T(n) = f(k) \times n^{O(1)}$$
    - The exponential blow-up is confined to **`k` alone**, not to `n`. So if `k` is small, the problem is practical even though it is NP-hard in general.
    - Classic example: **Vertex Cover** is NP-hard, but there is an algorithm running in `O(2^k · n)` — fast whenever the cover size `k` is small, however large the graph is.
    - Other examples: `k`-path, feedback vertex set, and treewidth-based algorithms.

    Points to note
    - For an exam question phrased around **"code reusability"**, meaning 1 is clearly the one wanted — generics and templates. Mention meaning 2 in one line to show you know both.
    - The underlying idea is the same in both: **move what varies into a parameter**, so the core algorithm stays one piece of code with one well-understood cost.

## Searching Algorithms (14)

1. **An array contains one million sorted integers. Which searching algorithm would you choose to find a given element? Justify your answer.** [SO IT 25-07-2026]


Answer: **Binary search**, because the array is already sorted.

   Justification
   - Binary search checks the **middle** element and discards **half** the remaining array at every step, so its time is **`O(log n)`**.
   - `log₂(1,000,000) ≈ 19.93`, so **at most 20 comparisons** are needed to find the element or prove it is absent.
   - **Linear search** would cost `O(n)` — up to **1,000,000** comparisons in the worst case, about **50,000 times more work**.
   - Space cost is only **`O(1)`** in the iterative form; nothing extra is built.
   - Both of binary search's preconditions are already satisfied: the data is **sorted**, and an **array** gives constant-time access to any index.

   The numbers side by side

| Algorithm | Worst-case comparisons for n = 10⁶ | Needs sorted data | Extra space |
|---|---|---|---|
| Linear search | **1,000,000** | no | `O(1)` |
| **Binary search** | **20** | **yes** | `O(1)` |
| Hash table lookup | 1 (average) | no | `O(n)` |
| Interpolation search | ~`log log n` ≈ 5 if values are evenly spread | yes | `O(1)` |

   How the halving works
   ```
   1,000,000 -> 500,000 -> 250,000 -> 125,000 -> ... -> 1
   each arrow is ONE comparison; it takes about 20 arrows to reach 1
   ```

   When a different answer would be right
   - **If the array were unsorted:** use **linear search**. Sorting first costs `O(n log n)`, which is more than a single `O(n)` scan — unless many searches will follow.
   - **If the same data is searched many thousands of times** and order does not matter: build a **hash table** once (`O(n)` time, `O(n)` memory) and get `O(1)` average lookups afterwards.
   - **If the data is on disk rather than in memory:** a **B-tree index** is used, which is binary search generalised to minimise disk reads.

   Points to note
   - Binary search needs **random access**, so it works on an array but **not** on a linked list — on a linked list, finding the middle already costs `O(n)`.
   - The decisive phrase in the question is "**sorted**". Without it the answer changes completely, which is exactly what the examiner is testing.

   Why binary search, not linear
   ![Binary search halving the search space at each comparison on a sorted array](images/binary-search-steps-gfg.webp)

   *A million sorted integers: linear search needs up to 1,000,000 comparisons, binary search at most **20**. The array is sorted, so there is no reason to use anything else. (Diagram: GeeksforGeeks, "Binary Search Algorithm".)*

2. **Write down the Pseudo Code for recursive binary search algorithm. Use the following function definition: binarySearch(array, target, low, high).** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1338 (ET: N/A)]*


Answer:

   ```
   binarySearch(array, target, low, high)

       if low > high
           return -1                          // base case: search space empty, not found

       mid = low + (high - low) / 2           // avoids integer overflow

       if array[mid] == target
           return mid                         // found

       else if array[mid] > target
           return binarySearch(array, target, low, mid - 1)    // search the LEFT half

       else
           return binarySearch(array, target, mid + 1, high)   // search the RIGHT half
   ```

   - **First call:** `binarySearch(array, target, 0, n - 1)`.

   The three things that make this correct
   - **The base case `low > high`.** Without it the recursion never ends when the target is absent. This is the single most common mistake in writing it.
   - **`mid - 1` and `mid + 1`,** not `mid`. The middle element has already been compared and must be excluded, otherwise the search space never shrinks and the recursion is infinite.
   - **`mid = low + (high - low) / 2`** instead of `(low + high) / 2`. The second form can **overflow** a fixed-size integer when `low` and `high` are both large; this version keeps the arithmetic inside a safe range. (It is the famous bug that sat undetected in Java's library binary search for nine years.)

   Dry run — search `7` in `[1, 3, 5, 7, 9, 11]`

| Call | low | high | mid | `array[mid]` | Decision |
|---|---|---|---|---|---|
| 1 | 0 | 5 | 2 | 5 | `5 < 7` → search right, `low = 3` |
| 2 | 3 | 5 | 4 | 9 | `9 > 7` → search left, `high = 3` |
| 3 | 3 | 3 | 3 | **7** | **found, return 3** |

   Complexity
   - **Recurrence:** `T(n) = T(n/2) + O(1)` — one half is discarded, and the work at each level is a single comparison.
   - Expanding: `T(n) = T(n/2) + c = T(n/4) + 2c = … = T(1) + c·log₂ n` → **`O(log n)`**.
   - **Space `O(log n)`** for the recursion stack, one frame per level. The **iterative** version needs only `O(1)`.

   Points to note
   - Binary search is **tail recursive** — the recursive call is the last thing done — so a compiler can turn it into a loop and remove the `O(log n)` stack cost.
   - The array **must be sorted**. On unsorted data the algorithm runs happily and returns a wrong answer, which is worse than failing.

3. **What is the complexity of Binary algorithm?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*


Answer: Binary search has **`O(log n)`** time complexity.

| Case | Time | When |
|---|---|---|
| **Best** | **`O(1)`** | the target is the middle element on the very first comparison |
| **Average** | **`O(log n)`** | the usual case |
| **Worst** | **`O(log n)`** | the target is at an end, or is absent |
| **Space (iterative)** | `O(1)` | only `low`, `high`, `mid` |
| **Space (recursive)** | `O(log n)` | one stack frame per level |

   Why it is `log n`
   - Each comparison removes **half** of the remaining elements:
   ```
   n -> n/2 -> n/4 -> n/8 -> ... -> 1
   ```
   - After `k` comparisons, `n / 2^k` elements remain. Setting `n / 2^k = 1` gives `2^k = n`, so **`k = log₂ n`**.
   - **Recurrence:** `T(n) = T(n/2) + O(1)`, which solves to `O(log n)` by the Master Theorem (case 2 with `a = 1`, `b = 2`, `f(n) = O(1)`).

   How fast that really is

| n | Worst-case comparisons |
|---|---|
| 1,000 | 10 |
| 1,000,000 | 20 |
| 1,000,000,000 | 30 |

   - Multiplying the data by a **thousand** adds only **ten** comparisons. That is the practical meaning of logarithmic time.

   Points to note
   - The precondition is that the array is **sorted** and allows **random access**. If sorting is needed first, the real cost is `O(n log n)` for the sort plus `O(log n)` for the search.
   - On a **linked list** binary search is useless: reaching the middle already costs `O(n)`.
   - Related variants: **interpolation search** reaches `O(log log n)` when values are uniformly distributed, and **exponential search** is used when the array size is unknown.

4. **6.14 An array contains one million sorted integers. Which searching algorithm would you choose to find a given element? Justify your answer.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*


Answer: **Binary search** is the correct choice.

   Why
   - The data is **sorted**, which is the one condition binary search requires.
   - Each step **halves** the remaining search space, giving **`O(log n)`** time.
   - `log₂(10⁶) ≈ 20`, so the element is found or ruled out within **20 comparisons**.
   - Linear search would need up to **1,000,000** comparisons — five orders of magnitude worse.
   - Space cost is `O(1)` in the iterative form; no extra structure is built.

   The halving, concretely
   ```
   1,000,000 -> 500,000 -> 250,000 -> 125,000 -> 62,500 -> 31,250 -> 15,625
        -> 7,813 -> 3,907 -> 1,954 -> 977 -> 489 -> 245 -> 123 -> 62
        -> 31 -> 16 -> 8 -> 4 -> 2 -> 1          = 20 steps
   ```

   Comparison for n = 1,000,000

| Algorithm | Worst-case comparisons | Needs sorted data | Extra space | Comment |
|---|---|---|---|---|
| Linear search | 1,000,000 | no | `O(1)` | the only option on unsorted data |
| **Binary search** | **20** | **yes** | `O(1)` | **best balance here** |
| Hash table lookup | 1 (average) | no | `O(n)` | worth it only for repeated searches |
| Interpolation search | ~5 | yes, and evenly spread | `O(1)` | degrades to `O(n)` on skewed data |
| B-tree index | a few disk reads | yes | `O(n)` | the right answer if the data is on disk |

   Why not the alternatives
   - **Hash table:** `O(1)` average lookup, but it costs `O(n)` time to build and `O(n)` extra memory, and it **destroys the sorted order** — so range queries ("all values between 400 and 500") become impossible. It is worth building only when the same data will be searched very many times.
   - **Interpolation search** is faster when the values are evenly spread, but it degrades to `O(n)` if they are clustered, so binary search is the safer default.

   Points to note
   - Binary search needs **random access**, so it works on an array but **not** on a linked list.
   - The key word in the question is "**sorted**". Change that one word and linear search becomes the right answer.

5. **Explain Algorithm of Binary search.** *[BEPZA Programmer 03.11.2023 compact it 562 (ET: N/A)]*

Answer: Binary search finds an element in a sorted array by repeatedly comparing with the middle element and discarding the half that cannot contain the target.

   ```
   BinarySearch(A, n, target)
     low = 0
     high = n - 1
     while low <= high
         mid = low + (high - low) / 2
         if A[mid] == target
             return mid
         else if A[mid] < target
             low = mid + 1          // target must be in the right half
         else
             high = mid - 1         // target must be in the left half
     return -1                      // not found
   ```

   Steps
   - Set `low` to the first index and `high` to the last.
   - Compute `mid` and compare `A[mid]` with the target.
   - If equal, the search ends. If the target is larger, move `low` past `mid`; if smaller, move `high` before `mid`.
   - Repeat while `low <= high`. If the loop exits, the element is absent.

   - Preconditions: the array must be sorted, and element access must be constant time.
   - Time `O(log n)`, space `O(1)`.

   Binary search step by step
   ![Binary search comparing the target with the middle element of a sorted array and discarding the half that cannot contain it](images/binary-search-steps-gfg.webp)

   *Each comparison throws away **half** the remaining array, so after k steps only n/2ᵏ elements are left — which is why the cost is log₂n. One million elements need at most **20** comparisons. The one precondition is that the array must already be **sorted**. (Diagram: GeeksforGeeks, "Binary Search Algorithm".)*

6. **Binary search using recursive function.** *[Teletalk Assistant Manager (IT) 2023 compact it 466 (ET: N/A)]*


Answer:

   ```c
   int binarySearch(int a[], int low, int high, int target) {
       if (low > high)
           return -1;                       /* base case: search space empty */

       int mid = low + (high - low) / 2;    /* avoids integer overflow */

       if (a[mid] == target)
           return mid;                      /* found */
       else if (a[mid] > target)
           return binarySearch(a, low, mid - 1, target);   /* search left half  */
       else
           return binarySearch(a, mid + 1, high, target);  /* search right half */
   }
   ```

   Complete program
   ```c
   #include <stdio.h>

   int binarySearch(int a[], int low, int high, int target);

   int main(void) {
       int a[] = {1, 3, 5, 7, 9, 11};
       int n = 6, target = 7;
       int pos = binarySearch(a, 0, n - 1, target);

       if (pos == -1) printf("Not found\n");
       else           printf("Found %d at index %d\n", target, pos);
       return 0;
   }
   ```
   ```
   Output: Found 7 at index 3
   ```

   Dry run — search `7` in `1, 3, 5, 7, 9, 11`

| Call | low | high | mid | `a[mid]` | Decision |
|---|---|---|---|---|---|
| 1 | 0 | 5 | 2 | 5 | `5 < 7` → go right, `low = mid+1 = 3` |
| 2 | 3 | 5 | 4 | 9 | `9 > 7` → go left, `high = mid−1 = 3` |
| 3 | 3 | 3 | 3 | **7** | match → **return 3** |

   Complexity
   - **Recurrence `T(n) = T(n/2) + O(1)`** → **`O(log n)`** time.
   - **Space `O(log n)`** for the recursion stack, since the recursion is `log n` levels deep. The iterative version needs only `O(1)`.

   Points to note
   - The three things that make it correct: the **base case `low > high`**, excluding the middle with **`mid-1` / `mid+1`**, and the **overflow-safe mid**.
   - It is **tail recursive**, so a compiler can convert it to a loop and remove the stack cost.
   - The array **must be sorted**; on unsorted input it returns a wrong answer rather than an error.

7. **(খ) Linear Search এবং Binary Search এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 605 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.)

| Point | **Linear Search** | **Binary Search** |
|---|---|---|
| Also called | sequential search | half-interval / logarithmic search |
| **Data requirement** | works on **sorted or unsorted** data | the data **must be sorted** |
| Method | checks every element one by one from the start | compares with the **middle** and discards half |
| Approach | iterative scan | divide and conquer |
| **Best case** | `O(1)` — target is first | `O(1)` — target is the middle |
| **Average case** | `O(n)` | `O(log n)` |
| **Worst case** | **`O(n)`** | **`O(log n)`** |
| For n = 1,000 | up to 1,000 comparisons | about **10** comparisons |
| For n = 1,000,000 | up to 1,000,000 | about **20** |
| **Data structure** | array **or linked list** | **array only** — it needs random access |
| Space | `O(1)` | `O(1)` iterative, `O(log n)` recursive |
| Implementation | very simple | slightly more complex (base case, mid, overflow) |
| Insertion / deletion cost | cheap — no order to maintain | expensive — the array must stay sorted |
| Suitable for | small or unsorted data, linked lists | large sorted data, repeated lookups |

   The core difference in one line
   - **Linear search eliminates one element per comparison; binary search eliminates half the remaining elements per comparison.** Everything else in the table follows from that.
   ```
   Linear : n -> n-1 -> n-2 -> ... -> 1          (n steps)
   Binary : n -> n/2 -> n/4 -> ... -> 1          (log2 n steps)
   ```

   When linear search is actually the right choice
   - The data is **unsorted** and will be searched **once**. Sorting first would cost `O(n log n)`, which is more than a single `O(n)` scan.
   - The data is a **linked list**, where binary search cannot be used at all.
   - The list is **very small** (a few dozen items), where the simpler code wins in practice.

   Points to note
   - Binary search's `O(log n)` assumes the data is **already** sorted. If you must sort it first, the honest total is `O(n log n) + O(log n)`.
   - Linear search returns the **first** match; binary search may return **any** match when duplicates exist, so a separate step is needed to find the first or last occurrence.

   রৈখিক বনাম বাইনারি অনুসন্ধান
   ![Linear search checking every element of the array one after another until the target is found](images/linear-search-gfg.webp)

   ***Linear Search** — একটি একটি করে সব উপাদান মিলিয়ে দেখে; অ্যারে সাজানো থাকার দরকার নেই; জটিলতা **O(n)**। (Diagram: GeeksforGeeks, "Linear Search Algorithm".)*

   ![Binary search repeatedly halving a sorted array by comparing the target with the middle element](images/binary-search-steps-gfg.webp)

   ***Binary Search** — প্রতিবার অর্ধেক বাদ দেয়; কিন্তু অ্যারে **অবশ্যই সাজানো** থাকতে হবে; জটিলতা **O(log n)**। (Diagram: GeeksforGeeks, "Binary Search Algorithm".)*

8. **Write a C/C++ program for binary search.** *[Petrobangla Assistant Manager (IT) 16.09.2022 compact it 712 (ET: BUET)]*


Answer:

   ```c
   #include <stdio.h>

   int binarySearch(int a[], int n, int target) {
       int low = 0, high = n - 1, mid;

       while (low <= high) {
           mid = low + (high - low) / 2;    /* overflow-safe midpoint */

           if (a[mid] == target)
               return mid;                  /* found */
           else if (a[mid] < target)
               low = mid + 1;               /* target is in the right half */
           else
               high = mid - 1;              /* target is in the left half  */
       }
       return -1;                           /* not found */
   }

   int main(void) {
       int a[100], n, i, target, pos;

       printf("Enter number of elements: ");
       scanf("%d", &n);
       printf("Enter %d elements in ASCENDING order: ", n);
       for (i = 0; i < n; i++) scanf("%d", &a[i]);

       printf("Enter element to search: ");
       scanf("%d", &target);

       pos = binarySearch(a, n, target);
       if (pos == -1)
           printf("Element not found\n");
       else
           printf("Element found at index %d (position %d)\n", pos, pos + 1);
       return 0;
   }
   ```

   Sample run
   ```
   Enter number of elements: 7
   Enter 7 elements in ASCENDING order: 11 22 33 44 55 66 77
   Enter element to search: 55
   Element found at index 4 (position 5)
   ```

   Dry run for that input

| Iteration | low | high | mid | `a[mid]` | Action |
|---|---|---|---|---|---|
| 1 | 0 | 6 | 3 | 44 | `44 < 55` → `low = 4` |
| 2 | 4 | 6 | 5 | 66 | `66 > 55` → `high = 4` |
| 3 | 4 | 4 | 4 | **55** | match → return 4 |

   - Only **3 comparisons** for 7 elements. Linear search would have needed 5.

   Complexity
   - **Time `O(log n)`** — each iteration halves the search space.
   - **Space `O(1)`** — only three integer variables, no recursion.

   Points to note
   - The input array **must already be sorted** in ascending order; otherwise the result is meaningless. The program cannot detect this, so it is stated in the prompt.
   - `low <= high`, not `low < high` — with `<` a one-element search space would be skipped and a valid match missed.
   - `mid = low + (high - low) / 2` avoids the integer overflow that `(low + high) / 2` can cause on very large arrays.
   - For a descending array the two comparisons simply swap.

9. **(ক) Linear Search অ্যালগরিদম কী? এই অ্যালগরিদম এর best case এবং wrose case complexity বর্ণনা করুন।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 772 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.)

   What linear search is
   - **Linear search** (also called **sequential search**) checks the elements of a list **one after another, from the beginning**, until the target is found or the list ends.
   - It is the simplest search algorithm and the only one that needs **no precondition at all** — the data may be sorted or unsorted, in an array or in a linked list.

   ```
   LinearSearch(A, n, target)
     for i = 0 to n-1
         if A[i] == target
             return i            // found at index i
     return -1                   // not present
   ```

   Best case
   - The target is the **very first element**, so exactly **one** comparison is made.
   - **Best case complexity = `O(1)`** (written `Ω(1)`).

   Worst case
   - The target is the **last element**, or it is **not present at all**, so **all `n`** elements must be compared.
   - **Worst case complexity = `O(n)`.**

   Average case
   - If the target is equally likely to be at any position, the expected number of comparisons is
   ```
   (1 + 2 + 3 + ... + n) / n  =  [n(n+1)/2] / n  =  (n+1)/2
   ```
   - That is still **`O(n)`**, because constants are dropped.

   Summary

| Case | Comparisons | Complexity |
|---|---|---|
| Best | 1 | `O(1)` |
| Average | `(n+1)/2` | `O(n)` |
| Worst | `n` | `O(n)` |
| Space | — | `O(1)` |

   Advantages and disadvantages
   - **Advantages:** needs no sorting; works on a linked list; very simple to write; efficient for small lists; insertion and deletion are cheap because no order must be maintained.
   - **Disadvantages:** `O(n)` is far too slow for large data — a million elements can mean a million comparisons, against about 20 for binary search.

   Points to note
   - Linear search is the **right** choice when the data is unsorted and will be searched **once**: sorting first would cost `O(n log n)`, more than a single `O(n)` scan.
   - A **sentinel** version — placing the target at the end so the loop needs no bounds test — makes it slightly faster but does not change the `O(n)`.

10. **(a) Write a program in C/C++/Java to perform binary search on a list of integer members.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 791 (ET: N/A)]*


    Answer:

    ```c
    #include <stdio.h>

    int main(void) {
        int a[100], n, i, target;
        int low, high, mid, found = 0;

        printf("Enter size of the list: ");
        scanf("%d", &n);
        printf("Enter %d integers in ASCENDING order: ", n);
        for (i = 0; i < n; i++) scanf("%d", &a[i]);

        printf("Enter the number to search: ");
        scanf("%d", &target);

        low  = 0;
        high = n - 1;

        while (low <= high) {
            mid = low + (high - low) / 2;        /* overflow-safe midpoint */

            if (a[mid] == target) {
                printf("Found at position %d (index %d)\n", mid + 1, mid);
                found = 1;
                break;
            }
            else if (a[mid] < target)
                low = mid + 1;                   /* search the right half */
            else
                high = mid - 1;                  /* search the left half  */
        }

        if (!found)
            printf("Number not found in the list\n");

        return 0;
    }
    ```

    Sample run
    ```
    Enter size of the list: 8
    Enter 8 integers in ASCENDING order: 2 5 8 12 16 23 38 56
    Enter the number to search: 23
    Found at position 6 (index 5)
    ```

    Dry run for that input

| Iteration | low | high | mid | `a[mid]` | Action |
|---|---|---|---|---|---|
| 1 | 0 | 7 | 3 | 12 | `12 < 23` → `low = 4` |
| 2 | 4 | 7 | 5 | 23 | match → **position 6** |

    - 2 comparisons for 8 elements; `log₂ 8 = 3` is the worst case.

    How the loop works
    - `low` and `high` mark the part of the array still being searched.
    - Each iteration looks at the middle and throws away the half that cannot contain the target.
    - The loop ends either on a match, or when `low > high`, meaning the search space is empty and the number is absent.

    Complexity
    - **Time `O(log n)`**; **space `O(1)`**.

    Points to note
    - The list **must be entered in ascending order**; binary search on unsorted input returns a wrong answer without any error.
    - Use `low <= high`, not `low < high` — with `<` a one-element search space is skipped and a valid match is missed.
    - A recursive version is equally acceptable, but costs `O(log n)` stack space instead of `O(1)`.

11. **যে কোন একটা array নাও, সেই array থেকে একটি সংখ্যার binary search করার step গুলো লিখ এবং এর time complexity কত হবে তা বের কর।** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 973-974 (ET: BUET)]*

Answer: Take the sorted array `A = 2, 5, 8, 12, 16, 23, 38, 56, 72, 91` (n = 10, indices 0 to 9) and search for `23`.

    | Step | low | high | mid | A[mid] | Comparison | Action |
    |---|---|---|---|---|---|---|
    | 1 | 0 | 9 | 4 | 16 | 16 < 23 | Go right, low = 5 |
    | 2 | 5 | 9 | 7 | 56 | 56 > 23 | Go left, high = 6 |
    | 3 | 5 | 6 | 5 | 23 | 23 == 23 | Found at index 5 |

    - Result: 23 is found at index 5 (position 6) after only 3 comparisons.

    Time complexity
    - After each comparison the remaining size becomes `n → n/2 → n/4 → ... → 1`.
    - After `k` steps the size is `n / 2^k`. Setting `n / 2^k = 1` gives `2^k = n`, so `k = log₂ n`.
    - Time complexity = `O(log n)`. For n = 10, `log₂ 10 ≈ 3.32`, which matches the 3 comparisons used above.
    - Recurrence form: `T(n) = T(n/2) + O(1)` → `O(log n)`. Space `O(1)` for the iterative version.

12. **(খ) Binary Search কিভাবে করা হয়? উদাহরণসহ দেখান।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1087 (ET: N/A)]*

Answer: Binary search works on a sorted array. It compares the target with the middle element and then continues in only the half where the target could possibly be.

    Rule
    - If `A[mid] == target` → found.
    - If `A[mid] < target` → search the right half, set `low = mid + 1`.
    - If `A[mid] > target` → search the left half, set `high = mid - 1`.

    Example — search `40` in `10, 20, 30, 40, 50, 60, 70`

    | Step | low | high | mid | A[mid] | Result |
    |---|---|---|---|---|---|
    | 1 | 0 | 6 | 3 | 40 | Found at index 3 |

    Second example — search `60` in the same array

    | Step | low | high | mid | A[mid] | Result |
    |---|---|---|---|---|---|
    | 1 | 0 | 6 | 3 | 40 | 40 < 60 → low = 4 |
    | 2 | 4 | 6 | 5 | 60 | Found at index 5 |

    - Only 2 comparisons were needed instead of 6 for linear search.
    - Time `O(log n)`, space `O(1)`. The array must stay sorted, so frequent insertions make binary search costly to maintain.

   ধাপগুলো ছবিতে
   ![The successive halving of a sorted array during a binary search](images/binary-search-steps-gfg.webp)

   *low ও high ঠিক করুন → mid = (low+high)/2 → mid-এর মান target-এর সমান হলে পাওয়া গেছে; ছোট হলে low = mid+1; বড় হলে high = mid−1 → low ≤ high থাকা পর্যন্ত চালান। (Diagram: GeeksforGeeks, "Binary Search Algorithm".)*

13. **(ক) Liner search কী? উহার সুবিধা ও অসুবিধা গুলো লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1088-1089 (ET: N/A)]*

Answer: Linear search is the simplest searching technique. It compares the target with each element of the list from the beginning until a match is found or the list ends.

    Advantages
    - Very simple to write and understand.
    - Works on unsorted data — no sorting is required first.
    - Works on any sequential structure, including a linked list where random access is impossible.
    - Needs no extra memory, `O(1)` space.
    - Efficient on small lists, and the best case is `O(1)` when the target is first.
    - The list can change freely, since no sorted order has to be maintained.

    Disadvantages
    - Slow on large data — up to `n` comparisons in the worst case.
    - Running time grows directly with the number of elements.
    - Far worse than binary search when the data is already sorted.
    - Repeated searching over the same large list is very costly.

    - Rule of thumb: use linear search for small or unsorted lists searched rarely; use binary search or a hash table otherwise.

   লিনিয়ার সার্চ
   ![A linear search scanning array elements one by one from the start until a match is found](images/linear-search-gfg.webp)

   ***সুবিধা** — সহজ, অ্যারে সাজানো থাকার দরকার নেই, ছোট ও অসাজানো ডেটায় ভালো। **অসুবিধা** — বড় ডেটায় ধীর, কারণ worst case-এ সব n-টি উপাদানই দেখতে হয়। (Diagram: GeeksforGeeks, "Linear Search Algorithm".)*

14. **What is algorithm? Write down the algorithm to find out the second highest element in an n-element array.** *[ICT Ministry Assistant Programmer 2017 compact it 1236 (ET: N/A)]*

Answer: An algorithm is a finite, ordered set of unambiguous steps that takes some input and produces the required output in a finite amount of time.

    Properties of an algorithm
    - Input, output, definiteness (every step is clear), finiteness (it terminates) and effectiveness (each step is actually doable).

    Algorithm — second highest element in a single pass

    ```
    SecondHighest(A, n)
      if n < 2
          return "Not possible"

      first  = -infinity
      second = -infinity

      for i = 0 to n-1
          if A[i] > first
              second = first          // old maximum becomes the second
              first  = A[i]
          else if A[i] > second and A[i] != first
              second = A[i]

      if second == -infinity
          return -1                   // no second largest (all values equal)
      else
          return second
    ```

    Dry run on `12, 35, 1, 10, 34, 1`
    - 12 → first = 12, second = −∞
    - 35 → first = 35, second = 12
    - 1 → no change
    - 10 → 10 < 12, so second stays 12
    - 34 → 34 < 35 but > 12 → second = 34
    - 1 → no change
    - Answer: second highest = `34`

    - The condition `A[i] != first` is what stops a duplicate of the maximum from being reported as the second highest.
    - Time complexity `O(n)` — a single scan. Space `O(1)`.
    - Sorting first and taking `A[n-2]` also works but costs `O(n log n)`, so it is the slower approach.

## Dynamic Programming & Greedy Algorithms (9)

1. **State the Principle of Optimality in Dynamic Programming. How does it distinguish Dynamic Programming from Greedy Algorithms?** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1420 (ET: E-Zone)]*

Answer: The Principle of Optimality, given by Richard Bellman, says that an optimal solution to a problem contains within it optimal solutions to all of its subproblems. In short, if a sequence of decisions is optimal, then every subsequence of it must also be optimal.

   - This property is also called optimal substructure. Dynamic programming works only when it holds.
   - Example: if the shortest path from A to C passes through B, then the A-to-B part must itself be the shortest path from A to B. If a shorter A-to-B route existed, the whole path would not have been shortest.

   How it separates DP from Greedy
   - DP applies the principle by trying every choice at each stage, solving each subproblem once, storing the result and then picking the best combination. So the final answer is always optimal.
   - Greedy applies the greedy-choice property instead — it takes the best-looking option right now and never revisits it. It does not compare alternatives.
   - DP looks at the whole future before deciding; greedy decides immediately and moves on.
   - Because of this, DP guarantees the optimum whenever optimal substructure holds, while greedy guarantees it only when the greedy-choice property also holds.

   Example: 0/1 Knapsack needs DP, since taking the highest value-per-weight item first can waste capacity. Fractional Knapsack works with greedy, since an item can be cut to fill the bag exactly.

   Memoisation against tabulation
   ![Dynamic programming shown in two styles: top-down memoisation, where recursive calls cache their results, and bottom-up tabulation, where a table is filled from the smallest subproblem upward](images/dp-memo-vs-tab-gfg.webp)

   *The **Principle of Optimality** says an optimal solution is built from optimal solutions of its subproblems. DP applies it when subproblems **overlap** and are solved once and reused; divide and conquer applies it when the subproblems are **disjoint** and never recur. (Diagram: GeeksforGeeks, "Tabulation vs Memoization".)*

2. **(খ) Greedy Method ও Dynamic Algorithm এর মধ্যে পার্থক্য লিখুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 411 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.)

| Point | **Greedy Method** | **Dynamic Programming** |
|---|---|---|
| Choice made | the **best option at the current step only** | **every** option is explored, then the best is kept |
| Revisiting a decision | **never** — no backtracking | yes — stored results feed later decisions |
| Optimality | **not always optimal** | **always optimal** when optimal substructure holds |
| Subproblems | solves **one chain** of subproblems | solves **overlapping** subproblems, each one **once** |
| Storage | none | a **memo table** or **DP array** |
| Memory | low — `O(1)` or `O(n)` | high — often `O(n²)` or more |
| Speed | faster, usually `O(n)` or `O(n log n)` | slower, usually `O(n²)` or `O(n³)` |
| Direction | top-down, one pass | bottom-up tabulation, or top-down with memoization |
| Required property | the **greedy choice property** | **overlapping subproblems** + **optimal substructure** |
| Implementation | simple and short | more complex |
| **Examples** | Fractional Knapsack, Huffman coding, Prim, Kruskal, Dijkstra, activity selection | **0/1 Knapsack**, LCS, Floyd-Warshall, matrix chain multiplication, Fibonacci, edit distance |

    The clearest illustration — the two knapsacks
    - **Fractional Knapsack** (items can be cut): sort by value-per-weight and take greedily. The local best **is** the global best, so greedy works, in `O(n log n)`.
    - **0/1 Knapsack** (an item must be taken whole): greedy **fails**. Taking the best ratio first can block a better combination later, so every combination must be considered — `O(n × W)` with DP.
    ```
    Capacity 10.  Items: A(w=6, v=30), B(w=5, v=25), C(w=5, v=25)

    Greedy by ratio: A has 5.0/unit -> take A (30), 4 units left, nothing fits
                     total = 30
    DP             : take B + C -> weight 10, value 50     <- the real optimum
    ```
    - **That single example is the whole difference**, and it is the best thing to write in an exam.

    When each applies
    - **Greedy** — only when the **greedy choice property** holds: a locally best choice is **provably** part of some globally optimal solution. This must be proved, not assumed.
    - **Dynamic programming** — when the problem has **optimal substructure** (the optimum is built from optima of subproblems) **and overlapping subproblems** (the same subproblem recurs). Without overlap, plain divide and conquer is simpler.

    Points to note
    - Rule of thumb: **try greedy first — it is faster and simpler. If you cannot prove it correct, or you can find a counter-example, use DP.**
    - Both need **optimal substructure**. The difference is that DP also exploits **overlap**, which greedy does not have to.

3. **Write down the difference between Divide and Conquer and Dynamic Programming.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 505 (ET: N/A)]*


Answer: Both break a problem into smaller pieces. The decisive difference is **whether those pieces overlap**.

| Point | **Divide and Conquer** | **Dynamic Programming** |
|---|---|---|
| **Subproblems** | **independent** — they do not overlap | **overlapping** — the same subproblem recurs |
| Recomputation | the same subproblem may be solved **many times** | each subproblem is solved **once** and stored |
| Storage | **no table** is kept | a **memo table** or **DP array** |
| Approach | top-down recursion | bottom-up tabulation, or top-down with memoization |
| Problem type | mostly sorting, searching and decision problems | mostly **optimisation** problems |
| Required property | the problem splits cleanly | **optimal substructure + overlapping subproblems** |
| Efficiency | can waste enormous work when subproblems do repeat | avoids repetition, so it is far faster on such problems |
| Memory | low — only the recursion stack | higher — the table |
| **Examples** | merge sort, quick sort, binary search, Strassen's matrix multiplication, closest pair of points | 0/1 Knapsack, LCS, Fibonacci, Floyd-Warshall, matrix chain multiplication, edit distance |

    The illustration that makes it obvious — Fibonacci
    ```
    DIVIDE AND CONQUER (plain recursion)       DYNAMIC PROGRAMMING

               fib(5)                          dp[0] = 0
              /      \                         dp[1] = 1
         fib(4)      fib(3)                    dp[2] = 1
         /    \      /    \                    dp[3] = 2
     fib(3) fib(2) fib(2) fib(1)               dp[4] = 3
     /   \                                     dp[5] = 5
   fib(2) fib(1)     ...

   fib(3) computed twice, fib(2) three times   each value computed ONCE
   cost: O(2^n)                                cost: O(n)
    ```
    - Both use the **same recurrence** `fib(n) = fib(n-1) + fib(n-2)`. The only difference is that DP **remembers**. That single change turns exponential into linear.
    - By contrast, merge sort's two halves share **nothing** — so storing results would gain nothing, and plain divide and conquer is the right technique there.

    How to choose
    ```
    Does the problem split into smaller subproblems?
            |
           yes
            |
    Do those subproblems OVERLAP?
         /         \
        no          yes
         |           |
    Divide and    Dynamic
    Conquer       Programming
    ```

    Points to note
    - **DP is divide and conquer plus memory.** It is not a different idea, only an optimisation of the same idea for the case where work repeats.
    - DP needs **both** properties: optimal substructure **and** overlapping subproblems. With optimal substructure but no overlap, use divide and conquer; with overlap but no optimal substructure, DP gives the wrong answer.

   Where the two differ
   ![Top-down memoised recursion caching repeated subproblem results, alongside bottom-up tabulation filling a table of subproblem answers](images/dp-memo-vs-tab-gfg.webp)

   *Divide and conquer splits into **independent** pieces (merge sort, binary search) — nothing is recomputed. Dynamic programming splits into **overlapping** pieces (Fibonacci, knapsack, LCS) — so results are stored and reused, turning exponential work into polynomial. (Diagram: GeeksforGeeks, "Tabulation vs Memoization".)*

4. **(a) How does dynamic programming relate with divide and conquer approach?** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 484 (ET: N/A)]*

Answer: Dynamic programming is an extension of divide and conquer. It keeps the same idea of breaking a problem into smaller subproblems, but adds storage so that no subproblem is ever solved twice.

   What they share
   - Both split the original problem into smaller instances of the same problem.
   - Both solve the small instances and then combine those results.
   - Both need optimal substructure — the best answer to the whole must be built from the best answers to the parts.

   Where DP goes further
   - Divide and conquer assumes the subproblems are independent, so it just recurses.
   - DP is used when the subproblems overlap. It saves each answer in a table (memoization) and looks it up instead of recomputing.
   - This turns exponential work into polynomial work.

   Example: naive recursive Fibonacci is pure divide and conquer and takes `O(2ⁿ)`, because `fib(n-2)` is recomputed again and again. Storing each value turns it into DP and brings the cost down to `O(n)`.

   - In one line: `Dynamic Programming = Divide and Conquer + memoization (reuse of overlapping subproblems)`.

5. **(b) Does greedy algorithm always achieve optimal solution? If not, when does greedy approach achieve optimal solution?** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 485 (ET: N/A)]*

Answer: No. A greedy algorithm does not always give the optimal solution, because it fixes each choice on local information and never reconsiders it.

   Example where greedy fails — 0/1 Knapsack
   - Capacity 10 kg. Items: A (6 kg, Tk 60), B (5 kg, Tk 45), C (5 kg, Tk 45).
   - Greedy by value-per-weight picks A first (Tk 10/kg), then no other item fits in the remaining 4 kg. Total = Tk 60.
   - The optimal answer is B + C = 10 kg, Tk 90.

   Another example — coin change with coins 1, 15, 25 for the amount 30
   - Greedy takes 25 + 1 + 1 + 1 + 1 + 1 = 6 coins.
   - Optimal is 15 + 15 = 2 coins.

   When greedy does give the optimal solution
   - The problem must have both of these properties:
   - Greedy-choice property — a globally optimal solution can be reached by making the locally best choice at each step.
   - Optimal substructure — the optimal answer to the whole contains optimal answers to the subproblems.

   Problems where greedy is provably optimal
   - Fractional Knapsack, Huffman coding, Prim's and Kruskal's MST, Dijkstra's shortest path (non-negative weights), activity selection problem.
   - When these properties do not hold, dynamic programming must be used instead.

   When greedy is safe
   ![Activities chosen greedily by earliest finishing time, producing the maximum number of non-overlapping activities](images/activity-selection-gfg.webp)

   *A greedy algorithm is optimal only when the problem has the **greedy-choice property** and **optimal substructure**. Activity selection, fractional knapsack, Huffman coding, Kruskal and Prim all qualify. 0/1 knapsack and the travelling salesman problem do not. (Diagram: GeeksforGeeks, "Activity Selection Problem".)*

6. **Both the algorithm the Divide and Conquer and Dynamic Programming solve a problem by breaking it into smaller problem instances and by solving them. What are the difference between there two techniques?** *[BCC Assistant Programmer 12.02.2021 compact it 813 (ET: BUET)]*

Answer: The real difference is what happens to the subproblems after they are created.

   Divide and Conquer
   - Subproblems are independent — solving one tells you nothing about another.
   - Each recursive call solves its part from scratch; nothing is stored.
   - If the same subproblem appears again, it is solved again, which wastes time.
   - Cost is usually `O(n log n)` or `O(n²)`.

   Dynamic Programming
   - Subproblems overlap — the same subproblem reappears many times.
   - Each answer is computed once and kept in a table, then simply looked up.
   - Two styles: top-down with memoization, or bottom-up tabulation.
   - Cost is usually `O(n²)` or `O(n³)`, but far better than the exponential cost of recomputing.

   | Point | Divide and Conquer | Dynamic Programming |
   |---|---|---|
   | Subproblem overlap | None | Yes |
   | Result storage | No | Yes, in a table |
   | Extra memory | Little | More |
   | Typical use | Sorting, searching | Optimization |
   | Examples | Merge sort, quick sort, binary search | LCS, 0/1 Knapsack, Floyd-Warshall |

7. **Write the name of Algorithm: (a) Matrix multiplication (b) Knapsack is _____** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 879-880 (ET: BUET)]*


Answer:

   **(a) Matrix multiplication → Divide and Conquer** (Strassen's algorithm)
   - **Strassen's algorithm** multiplies two `n × n` matrices by splitting each into four `n/2 × n/2` blocks and combining them with **7 multiplications instead of 8**, plus some extra additions.
   - Recurrence: `T(n) = 7T(n/2) + O(n²)` → **`O(n^log₂7) = O(n^2.81)`**, against the naive `O(n³)`.
   - That one saved multiplication is where the whole gain comes from.
   - **Related but different:** the **Matrix Chain Multiplication** problem — deciding the cheapest *order* in which to multiply a chain of matrices — is a **Dynamic Programming** problem, solved in `O(n³)`.

   **(b) Knapsack → it depends on which knapsack**

| Variant | Technique | Time | Why |
|---|---|---|---|
| **0/1 Knapsack** (an item must be taken **whole**) | **Dynamic Programming** | `O(n × W)` | greedy fails; every combination must be considered |
| **Fractional Knapsack** (an item may be **cut**) | **Greedy** | `O(n log n)` | sort by value-per-weight and take greedily — provably optimal |

   - If the question says simply "Knapsack", the expected answer is **0/1 Knapsack → Dynamic Programming**.

   Why greedy fails on 0/1 but works on fractional
   ```
   Capacity 10.  Items: A(w=6, v=30), B(w=5, v=25), C(w=5, v=25)
                 ratios: A = 5.0/unit, B = 5.0/unit, C = 5.0/unit

   0/1 greedy : take A (value 30), 4 units left, nothing else fits -> 30
   0/1 DP     : take B + C, weight exactly 10              -> 50   <- optimum

   Fractional : take A fully (30) + 4/5 of B (20)          -> 50   <- optimum
                because a partial item is allowed, no capacity is wasted
   ```
   - The ability to **cut** an item is exactly what removes the wasted capacity, and that is what makes greedy provably correct for the fractional version.

   Summary

| Problem | Algorithm | Technique | Complexity |
|---|---|---|---|
| Matrix multiplication | Strassen's | **Divide and Conquer** | `O(n^2.81)` |
| Matrix chain multiplication | — | Dynamic Programming | `O(n³)` |
| **0/1 Knapsack** | — | **Dynamic Programming** | `O(n × W)` |
| Fractional Knapsack | — | **Greedy** | `O(n log n)` |

   Points to note
   - `O(n × W)` for 0/1 Knapsack is **pseudo-polynomial**, not polynomial: `W` is a *value*, not an input *size*, so the cost grows with how large the capacity number is. The problem is still NP-hard.
   - Naming the **technique** (divide and conquer, greedy, dynamic programming) is what this question asks for, not just the algorithm's name — give both.

8. **Greedy algorithm উদাহরণসহ ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1080 (ET: N/A)]*

Answer: A greedy algorithm builds a solution step by step, always taking the option that looks best at that moment, and never going back to change it.

   Working steps
   - Start with an empty solution.
   - At each step choose the locally best candidate (highest value, lowest cost, shortest edge).
   - Check that the choice keeps the solution feasible; if yes, keep it.
   - Repeat until the solution is complete.

   Example: Fractional Knapsack
   - Bag capacity = 20 kg. Items: A (10 kg, Tk 60), B (20 kg, Tk 100), C (30 kg, Tk 120).
   - Step 1 — compute value per kg: A = 6, B = 5, C = 4.
   - Step 2 — sort in decreasing ratio: A, B, C.
   - Step 3 — take all of A (10 kg, Tk 60). Remaining capacity 10 kg.
   - Step 4 — take half of B (10 kg, Tk 50). Bag is full.
   - Total value = `60 + 50 = Tk 110`, which is the optimum.

   - Time complexity `O(n log n)`, dominated by sorting.
   - Other greedy algorithms: Huffman coding, Dijkstra, Prim, Kruskal, activity selection.
   - Limitation: greedy is fast and simple, but it is optimal only when the greedy-choice property holds.

9. **(খ) Greedy Algorithm কাকে বলে? দুটি এমন সমস্যা বর্ণনা করুন যা Greedy Algorithm দিয়ে সমাধান করা যায়।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1088 (ET: N/A)]*

Answer: A greedy algorithm is one that constructs the answer piece by piece, always picking the choice that gives the most immediate benefit, without looking ahead and without undoing an earlier choice.

   Two problems solved by the greedy approach

   (a) Activity Selection Problem
   - Given `n` activities with a start time and a finish time, select the largest number of activities that do not overlap.
   - Greedy rule: sort the activities by finishing time, then repeatedly take the next activity whose start time is not earlier than the finish time of the last one chosen.
   - Example: activities (1,3), (2,5), (4,7), (6,9). Sorted by finish: (1,3), (2,5), (4,7), (6,9). Pick (1,3), then (4,7). Answer = 2 activities.
   - Time complexity `O(n log n)`. This rule is provably optimal, because finishing earliest always leaves the most room for the rest.

   (b) Minimum Spanning Tree — Kruskal's algorithm
   - Given a weighted connected graph, connect all vertices with the least total edge weight.
   - Greedy rule: sort all edges by weight and keep adding the cheapest edge that does not form a cycle, until `V-1` edges are chosen.
   - Example: edges B-C (1), A-C (2), D-E (2), E-F (3), B-D (5) give an MST of cost 13.
   - Time complexity `O(E log E)`. It is provably optimal by the cut property of spanning trees.

   - Other greedy problems: Huffman coding, Dijkstra's shortest path, fractional knapsack, job sequencing with deadlines.

   গ্রিডি অ্যালগরিদমের উদাহরণ
   ![The fractional knapsack problem solved greedily by taking items in decreasing order of value-to-weight ratio](images/knapsack-gfg.webp)

   ***Fractional Knapsack** — প্রতিটি জিনিসের মূল্য/ওজন অনুপাত বের করে সবচেয়ে বেশি অনুপাতেরটি আগে নিলেই সর্বোত্তম ফল পাওয়া যায়। (Diagram: GeeksforGeeks, "Fractional Knapsack Problem".)*

   ![The activity selection problem solved by always choosing the activity that finishes earliest among those still compatible](images/activity-selection-gfg.webp)

   ***Activity Selection** — সবচেয়ে আগে শেষ হওয়া কাজটি বেছে নিলে সর্বাধিক সংখ্যক কাজ করা যায়। লক্ষণীয়, **0/1 Knapsack**-এ গ্রিডি কাজ করে না — সেখানে DP লাগে। (Diagram: GeeksforGeeks, "Activity Selection Problem".)*

## Graph Theory & Isomorphism (7)

1. **Determine whether the following pair of graphs are isomorphic, and justify your answer in one sentence.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1419 (ET: E-Zone)]*

Answer: The graph figures were not printed with the question, so the checking method is shown instead.

   Definition: two graphs are isomorphic if there is a one-to-one correspondence (bijection) between their vertex sets that preserves adjacency — that is, one graph can be relabelled to become exactly the other.

   Checklist — all four must match
   - Same number of vertices.
   - Same number of edges.
   - Same degree sequence (the sorted list of vertex degrees).
   - Same connection pattern after relabelling, including the same number of cycles of each length.

   How to justify in one sentence
   - If they match: "The graphs are isomorphic, because the mapping A→1, B→2, C→3, D→4 preserves every edge."
   - If they do not: "The graphs are not isomorphic, because their degree sequences differ — one is (3,3,2,2) and the other is (3,2,2,3)... " — any single mismatched invariant is enough to prove non-isomorphism.

   - Note the asymmetry: a mismatch in any invariant proves the graphs are NOT isomorphic, but matching invariants alone do not prove they ARE. A working vertex mapping must be shown for a positive answer.

2. **(b) Define the following terms- (i) Chromatic number (ii) Bipartite Graph (iii) Clique** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 488 (ET: N/A)]*

Answer:

   (i) Chromatic number χ(G)
   - The minimum number of colours needed to colour all vertices of a graph so that no two adjacent vertices share a colour.
   - `χ(G) = 1` only for a graph with no edges; `χ(G) = 2` exactly when the graph is bipartite.
   - For a complete graph `Kₙ`, `χ(G) = n`, because every vertex touches every other.
   - Application: exam timetabling, register allocation in compilers, radio frequency assignment.

   (ii) Bipartite graph
   - A graph whose vertices can be split into two disjoint sets `U` and `V` such that every edge joins a vertex in `U` to a vertex in `V`. No edge lies inside a set.
   - A graph is bipartite if and only if it can be 2-coloured, and if and only if it contains no odd-length cycle.
   - It is tested with BFS, colouring each level alternately.
   - Example: a graph of students and courses, where an edge means "is enrolled in".

   (iii) Clique
   - A subset of vertices in which every pair is joined by an edge — that is, a complete subgraph.
   - A clique on `n` vertices is denoted `Kₙ` and has `n(n−1)/2` edges.
   - The clique number `ω(G)` is the size of the largest clique in `G`.
   - Finding the maximum clique is an NP-complete problem.

3. **(খ) দেখান যে, n সংখ্যক vertex এর একটি tree এর ঠিক n-1 সংখ্যক edge আছে।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 623 (ET: N/A)]*

Answer: A tree is a connected graph with no cycle. The claim is that a tree with `n` vertices has exactly `n − 1` edges. It is proved by induction on `n`.

   Base case (n = 1)
   - A tree with a single vertex has no edge.
   - Edges `= 0 = 1 − 1`. So the statement holds.

   Inductive hypothesis
   - Assume every tree with `k` vertices has exactly `k − 1` edges.

   Inductive step (n = k + 1)
   - Every tree with at least two vertices has a leaf — a vertex of degree 1. If no such vertex existed, every vertex would have degree 2 or more, and following unvisited edges would eventually revisit a vertex, creating a cycle. That contradicts the definition of a tree.
   - Remove one leaf `v` and its single edge from the tree `T`.
   - The remaining graph `T'` is still connected (no path used `v` except to reach `v` itself) and still has no cycle, so `T'` is a tree with `k` vertices.
   - By the hypothesis `T'` has `k − 1` edges.
   - Adding `v` and its edge back gives `(k − 1) + 1 = k` edges for `k + 1` vertices.
   - That is `(k + 1) − 1` edges, exactly as claimed.

   Conclusion
   - By induction, a tree with `n` vertices has exactly `n − 1` edges. Hence proved.
   - The converse also holds: a connected graph with `e = v − 1` is a tree, and so is an acyclic graph with `e = v − 1`. This is why a spanning tree of a graph always has `V − 1` edges.

4. **(b) Define Eulerian path. What are the necessary and sufficient conditions for the Eulerian path? Expalin.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 690 (ET: N/A)]*

Answer: An Eulerian path (or Eulerian trail) is a walk in a graph that uses every edge exactly once. Vertices may be repeated, but no edge may be. If the walk starts and ends at the same vertex, it is called an Eulerian circuit.

   Necessary and sufficient conditions — undirected graph
   - All vertices with at least one edge must belong to a single connected component.
   - Eulerian circuit: every vertex has an even degree.
   - Eulerian path: exactly zero or two vertices have an odd degree. If there are exactly two, every Eulerian path must start at one of them and end at the other.
   - Any other count of odd-degree vertices means no Eulerian path exists.

   Necessary and sufficient conditions — directed graph
   - The graph must be connected when edge directions are ignored.
   - Eulerian circuit: `in-degree = out-degree` at every vertex.
   - Eulerian path: at most one vertex has `out-degree − in-degree = 1` (the start), at most one has `in-degree − out-degree = 1` (the end), and all others are balanced.

   Explanation of why
   - Every time the walk enters a vertex it must also leave it, consuming two edges. So an intermediate vertex must have an even degree.
   - The only exceptions are the start vertex (one extra edge leaving) and the end vertex (one extra edge arriving), which is exactly why zero or two odd-degree vertices are allowed.
   - The Handshaking Lemma guarantees the number of odd-degree vertices is always even, so one or three odd vertices is impossible.

   - Example: the classic Seven Bridges of Königsberg has four odd-degree vertices, which is why no such walk exists.
   - Do not confuse it with a Hamiltonian path, which visits every vertex once. Checking for an Eulerian path takes `O(V + E)`; finding a Hamiltonian path is NP-complete.

5. **(c) What is a strongly connected graph?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 895 (ET: N/A)]*

Answer: A directed graph is strongly connected if there is a directed path from every vertex to every other vertex. That is, for any pair `u` and `v`, both `u → v` and `v → u` must be reachable.

   - The term applies only to directed graphs. For an undirected graph the equivalent term is simply "connected".
   - Weakly connected — the graph becomes connected only if edge directions are ignored. Every strongly connected graph is weakly connected, but not the reverse.
   - A Strongly Connected Component (SCC) is a maximal subgraph that is itself strongly connected. Every directed graph splits into one or more SCCs.

   Example
   - `A → B → C → A` is strongly connected, because the cycle lets every vertex reach every other.
   - `A → B → C` is only weakly connected, since C cannot reach A.

   - Algorithms to find SCCs: Kosaraju's algorithm (two DFS passes, the second on the transposed graph) and Tarjan's algorithm (a single DFS). Both run in `O(V + E)`.
   - Applications: analysing web page link structure, deadlock detection, and module dependency analysis.

6. **True False with explanation about Graph related (Two).** *[Sonali Bank Ltd. Officer IT 2021 compact it 910 (ET: N/A)]*

Answer: The two statements were not printed with the question, so two commonly asked graph statements are answered to show the method.

   Statement 1: "A tree with n vertices always has n−1 edges." — True.
   - A tree is connected and acyclic. Removing a leaf repeatedly reduces both the vertex count and the edge count by one, and a single vertex has zero edges. So the count is exactly `n − 1`. Adding one more edge to a tree always creates a cycle.

   Statement 2: "DFS can be used to find the shortest path in an unweighted graph." — False.
   - DFS follows one branch as deep as it goes, so the first path it finds to a vertex may be much longer than the shortest one. BFS is what guarantees the shortest path in an unweighted graph, because it discovers vertices in increasing order of edge count.

   - The general approach for such questions: state True or False first, then give one sentence of reason, and add a counter-example when the answer is False.

7. **State whether the following are True or False:** *[6 Banks & Financial Institutions Assistant Programmer 2021 (ET: N/A)]*
   a) Back edge in DAG
   b) Extra edge in DAG
   c) Strongly connected component
   d) Unique path on different weight on graph

   Answer:

   (a) "A DAG contains a back edge." — False.
   - DAG stands for Directed Acyclic Graph. A back edge points to a vertex still on the current DFS recursion path, which by definition forms a cycle. Since a DAG has no cycle, it can have no back edge. This is exactly the property used to detect cycles by DFS.

   (b) "Adding an extra edge to a DAG keeps it a DAG." — False.
   - It depends on the direction. Adding an edge `u → v` where `v` already has a path to `u` closes a cycle and destroys the DAG property. It stays a DAG only if the new edge goes forward in some topological order.

   (c) "Every directed graph has at least one strongly connected component." — True.
   - Every vertex on its own is trivially strongly connected (it reaches itself). So every directed graph decomposes into one or more SCCs, and a graph with `n` vertices and no cycle has exactly `n` SCCs, one per vertex.

   (d) "A graph with distinct edge weights has a unique minimum spanning tree and unique shortest paths." — True for the MST.
   - When all edge weights are different, the MST is unique, because at every cut there is exactly one cheapest crossing edge and no tie can be broken two ways.
   - Shortest paths are also unique when all weights are distinct and no two different paths happen to add up to the same total. Distinct edge weights alone do not force distinct path sums, so this part must be stated carefully.

## Greedy Algorithms (Fractional Knapsack) (6)

1. **(a) Vector এবং Raster graphics এর মধ্যে প্রধান পার্থক্য গুলি লেখ।**
   (b)

| Item | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Value | 18 | 2.5 | 12 | 14 | 20 |
| Weight | 4 | 3 | 1 | 2 | 5 |

**অনুসারে প্রাপ্ত fractional knapsack সমস্যা সমাধান একটি চিত্রানুপাতে উত্তর লেখ।** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

   Answer:

   (a) Vector vs Raster graphics

   | Point | Vector graphics | Raster graphics |
   |---|---|---|
   | Made of | Mathematical paths — points, lines, curves | A grid of pixels (bitmap) |
   | Scaling | Can be enlarged to any size with no quality loss | Becomes blocky and pixelated when enlarged |
   | File size | Small, stores only formulas | Large, stores every pixel value |
   | Best for | Logos, icons, fonts, diagrams, print artwork | Photographs, detailed and shaded images |
   | Editing | Each object can be moved and reshaped separately | Pixels are edited; objects cannot be separated |
   | Resolution | Resolution independent | Resolution dependent (measured in DPI/PPI) |
   | File formats | SVG, AI, EPS, PDF | JPEG, PNG, GIF, BMP, TIFF |
   | Software | Illustrator, CorelDRAW, Inkscape | Photoshop, GIMP, MS Paint |

   (b) Fractional knapsack. The bag capacity was not printed with the question, so a capacity of 10 is assumed.

   Step 1 - compute the value-to-weight ratio

   | Item | Value | Weight | Ratio (V/W) |
   |---|---|---|---|
   | 1 | 18 | 4 | 4.5 |
   | 2 | 2.5 | 3 | 0.83 |
   | 3 | 12 | 1 | 12.0 |
   | 4 | 14 | 2 | 7.0 |
   | 5 | 20 | 5 | 4.0 |

   Step 2 - sort in descending order of ratio
   - Item 3 (12.0), Item 4 (7.0), Item 1 (4.5), Item 5 (4.0), Item 2 (0.83)

   Step 3 - fill the bag

   | Order | Item | Taken | Weight used | Remaining capacity | Value gained |
   |---|---|---|---|---|---|
   | 1 | 3 | Full | 1 | 9 | 12 |
   | 2 | 4 | Full | 2 | 7 | 14 |
   | 3 | 1 | Full | 4 | 3 | 18 |
   | 4 | 5 | 3/5 fraction | 3 | 0 | 20 × 3/5 = 12 |

   Final answer
   - Order of selection: Item 3 → Item 4 → Item 1 → 3/5 of Item 5
   - Total weight = `1 + 2 + 4 + 3 = 10` (bag full)
   - Maximum value = `12 + 14 + 18 + 12 = 56`
   - Time complexity `O(n log n)`, dominated by the sort.

2. **(খ) নিচের সারণীটি বিবেচনা করুন:** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

| Item | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Value | 20 | 15 | 12 | 14 | 20 |
| Weight | 4 | 3 | 2 | 2 | 5 |

একজন ব্যক্তি fractional knapsack ব্যবহার করে একটি থলি পূর্ণ করতে চান।
i) থলির সর্বোচ্চ ধারণক্ষমতা 25 হলে, এতে সবচেয়ে বেশি মোট কত ওজনের বস্তু (item) রাখা যাবে?
ii) বস্তুগুলো থলিতে রাখার ক্রম কী হবে?

   Answer:

   Step 1 - compute the value-to-weight ratio

   | Item | Value | Weight | Ratio (V/W) |
   |---|---|---|---|
   | 1 | 20 | 4 | 5.0 |
   | 2 | 15 | 3 | 5.0 |
   | 3 | 12 | 2 | 6.0 |
   | 4 | 14 | 2 | 7.0 |
   | 5 | 20 | 5 | 4.0 |

   Step 2 - total weight available
   - `4 + 3 + 2 + 2 + 5 = 16`
   - The bag holds 25, but only 16 units of goods exist, so the bag cannot be filled completely.

   (i) Maximum total weight that can be placed
   - `16` units — all five items fit, with 9 units of capacity left unused.
   - Total value obtained = `20 + 15 + 12 + 14 + 20 = 81`
   - No fraction is needed here, because capacity is larger than the total weight.

   (ii) Order of placing the items
   - Sort by value-to-weight ratio, highest first: `Item 4 (7.0) → Item 3 (6.0) → Item 1 (5.0) → Item 2 (5.0) → Item 5 (4.0)`
   - Items 1 and 2 tie at 5.0, so either may come first without changing the result.

   | Order | Item | Weight | Cumulative weight | Value |
   |---|---|---|---|---|
   | 1 | 4 | 2 | 2 | 14 |
   | 2 | 3 | 2 | 4 | 12 |
   | 3 | 1 | 4 | 8 | 20 |
   | 4 | 2 | 3 | 11 | 15 |
   | 5 | 5 | 5 | 16 | 20 |

   - The ratio order still matters as the general rule: had the capacity been smaller than 16, the last item taken would have been split into a fraction.

   The fractional knapsack rule
   ![Items ranked by value-to-weight ratio and loaded into the knapsack in that order, the last item taken as a fraction to fill the remaining capacity](images/knapsack-gfg.webp)

   *Compute value/weight for each item, sort descending, fill greedily, and take a **fraction** of the item that no longer fits whole. That last step is what makes the greedy choice provably optimal here but not in 0/1 knapsack. (Diagram: GeeksforGeeks, "Fractional Knapsack Problem".)*

3. **BPDB can provide service one customer at a time. BPDB want to provide service multiple customers at same time. If n number of customer at a time requesting for service with the time slot [start, end]. If two customers requesting for the same time slot then only one customer can receive the service. Write an algorithm such that BPDB can provide service maximum number of customer at a time.** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 453 (ET: BUET)]*

Answer: This is the Activity Selection Problem. The greedy rule is to always serve the customer whose service finishes earliest, because that leaves the most time free for everyone else.

   ```
   MaxCustomers(start[], end[], n)
     create an array of customers with (start, end)
     sort the customers by end time in ascending order

     selected = empty list
     add customer[0] to selected
     lastEnd = end[0]

     for i = 1 to n-1
         if start[i] >= lastEnd            // no overlap with the last one served
             add customer[i] to selected
             lastEnd = end[i]

     return selected and its size
   ```

   Example — slots `(1,3), (2,5), (4,7), (6,9), (8,10)`
   - Sorted by finish time: `(1,3), (2,5), (4,7), (6,9), (8,10)`
   - Take (1,3) → lastEnd = 3
   - (2,5) starts at 2 < 3 → reject
   - (4,7) starts at 4 ≥ 3 → take, lastEnd = 7
   - (6,9) starts at 6 < 7 → reject
   - (8,10) starts at 8 ≥ 7 → take
   - Answer: 3 customers — `(1,3), (4,7), (8,10)`

   - Time complexity `O(n log n)` for the sort, plus `O(n)` for the single scan. Space `O(1)` beyond the input.
   - Why sorting by finish time is optimal: the activity that ends first leaves the largest remaining time window, so it can always be part of some optimal solution. This is the greedy-choice property, and the rest of the problem then has the same structure — the optimal substructure property.
   - Sorting by start time or by shortest duration does not give the optimal answer.

4. **Given n jobs starting time n[] and duration d[], print maximum number of jobs that don't overlap between each other.** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 834 (ET: N/A)]*

Answer: Duration is given instead of finish time, so first compute `finish[i] = start[i] + duration[i]`. After that it is the standard activity selection problem.

   ```
   MaxNonOverlappingJobs(start[], duration[], n)
     for i = 0 to n-1
         finish[i] = start[i] + duration[i]

     sort the jobs by finish[] in ascending order

     count = 1
     lastEnd = finish[0]
     print job[0]

     for i = 1 to n-1
         if start[i] >= lastEnd
             print job[i]
             count = count + 1
             lastEnd = finish[i]

     return count
   ```

   Example — start `= 1, 3, 0, 5, 8, 5`, duration `= 2, 1, 6, 2, 1, 4`
   - Finish times = `3, 4, 6, 7, 9, 9`
   - Sorted by finish: (1,3), (3,4), (0,6), (5,7), (8,9), (5,9)
   - Take (1,3) → lastEnd = 3
   - (3,4): start 3 ≥ 3 → take, lastEnd = 4
   - (0,6): start 0 < 4 → reject
   - (5,7): start 5 ≥ 4 → take, lastEnd = 7
   - (8,9): start 8 ≥ 7 → take, lastEnd = 9
   - (5,9): start 5 < 9 → reject
   - Maximum non-overlapping jobs = `4` — namely (1,3), (3,4), (5,7), (8,9)

   - Time `O(n log n)`, space `O(n)` for the finish array.

5. **You are given a set of activities with their starting time s[] and finishing time f[].** *[RAKUB Programmer (PO) 12.10.2021 compact it 852 (ET: N/A)]*

Answer: The task is to select the maximum number of activities that a single person can perform, given that no two chosen activities may overlap. This is the Activity Selection Problem, solved by a greedy algorithm.

   Greedy rule
   - Sort all activities by finishing time in ascending order.
   - Always pick the first activity, then repeatedly pick the next activity whose start time is greater than or equal to the finish time of the last one chosen.

   ```
   ActivitySelection(s[], f[], n)
     sort activities by f[] ascending
     select activity 0
     lastFinish = f[0]
     for i = 1 to n-1
         if s[i] >= lastFinish
             select activity i
             lastFinish = f[i]
   ```

   Example — `s = 1, 3, 0, 5, 8, 5` and `f = 2, 4, 6, 7, 9, 9`
   - Already sorted by finish time.
   - Select (1,2) → lastFinish = 2
   - (3,4): 3 ≥ 2 → select, lastFinish = 4
   - (0,6): 0 < 4 → reject
   - (5,7): 5 ≥ 4 → select, lastFinish = 7
   - (8,9): 8 ≥ 7 → select, lastFinish = 9
   - (5,9): 5 < 9 → reject
   - Answer: 4 activities — `(1,2), (3,4), (5,7), (8,9)`

   - Time `O(n log n)` if sorting is needed, `O(n)` if the input is already sorted by finish time.
   - Sorting by finish time is what makes greedy optimal here; it minimises idle time and leaves the maximum room for the remaining activities.

   The activity selection rule
   ![Activities sorted by finishing time, with the greedy choice repeatedly taking the activity that ends earliest among those compatible with the ones already chosen](images/activity-selection-gfg.webp)

   *Sort by **finishing time**, take the first, then take each next activity whose start time is at or after the last chosen finish. Sorting dominates, so the cost is **O(n log n)**. Choosing by shortest duration or earliest start looks reasonable and is **wrong**. (Diagram: GeeksforGeeks, "Activity Selection Problem".)*

6. **What is the difference between the cost increased in the greedy algorithm and the optimal cost? Show your calculation. [Full question collect সম্ভব হয় নি]** *[RAKUB Programmer (PO) 12.10.2021 compact it 853 (ET: N/A)]*

Answer: The question is `incomplete` — the exact weights/values/capacity were not collected. The comparison and calculation method are shown below with a worked example.

   ```
      FRACTIONAL knapsack : item may be broken; greedy by value/weight
           ratio is PROVABLY OPTIMAL — greedy cost = optimal cost, diff = 0.
      0/1 knapsack        : item taken WHOLE or not at all; greedy is
           NOT optimal — only DP gives the optimal answer.
   ```

   Worked example — Capacity W = 10
   ```
      Item   Weight   Value   Value/Weight
        A       10      60         6.0
        B        6      50         8.3
        C        5      40         8.0
   ```

   0/1 knapsack, greedy by ratio: sort B(8.3), C(8.0), A(6.0).
   Take B (wt 6, val 50), remaining cap 4 — C(wt 5) and A(wt 10) both too big.
   **Greedy value = 50**, 4 units of capacity wasted.

   0/1 knapsack, optimal (DP/enumeration): best feasible subset is {A} alone (wt 10) = value 60.
   **Optimal value = 60**.
   ```
      LOSS = 60 - 50 = 10   (16.67% below optimal)
   ```
   Greedy picked B for its ratio, but that left an unusable capacity gap; DP finds the fit that greedy misses.

   Same items, FRACTIONAL knapsack: take all of B (wt 6, val 50) + 4/5 of C (wt 4, val 32) = **82**, which is the true optimum — difference = 0, because leftover capacity can always be filled with a fraction of the next-best item (greedy-choice property holds).

   Complexity: fractional greedy `O(n log n)`; 0/1 DP `O(nW)` time & space (pseudo-polynomial); 0/1 greedy `O(n log n)` but not optimal.
   - Lesson: greedy is fast but correct only when the problem has the greedy-choice property + optimal substructure (fractional knapsack, Huffman, Dijkstra, Prim, Kruskal); `0/1 knapsack` lacks it, hence needs DP.

## Searching & Graph Algorithms (6)

### Graph Algorithms (MST) (1)

1. **(a) Apply the Krushkal's algorithm for the following graph to find out the cost of the Minimum Spanning Tree (MST).** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 67]]*


   Answer: (**The graph figure was not captured with this question**, so the standard worked example below is used to show the method. Substitute your paper's edge weights into the same table and the procedure is identical.)

   What Kruskal's algorithm is
   - A **greedy** algorithm that finds the **Minimum Spanning Tree (MST)** of a weighted, connected, undirected graph — the set of `V − 1` edges that connects every vertex with the **smallest possible total weight** and **no cycle**.

   The steps
   ```
   1. Sort ALL edges in non-decreasing order of weight.
   2. Take the cheapest unused edge.
   3. If it joins two DIFFERENT components, add it to the MST.
      If both endpoints are already in the same component, it would create
      a cycle - discard it.
   4. Repeat until the MST holds exactly (V - 1) edges.
   ```
   - The cycle test is done with the **Disjoint Set Union (DSU / Union-Find)** structure: `find(x)` returns the representative of x's component, and `union(x, y)` merges two components. An edge is safe exactly when `find(u) != find(v)`.

   Worked example — 5 vertices (0–4)
   ```
   Edges: (0,1)=2  (1,2)=3  (1,4)=5  (0,3)=6  (2,4)=7  (1,3)=8  (3,4)=9
   ```

| Step | Edge | Weight | `find(u)` vs `find(v)` | Decision | MST so far |
|---|---|---|---|---|---|
| 1 | (0,1) | 2 | different | **take** | 2 |
| 2 | (1,2) | 3 | different | **take** | 5 |
| 3 | (1,4) | 5 | different | **take** | 10 |
| 4 | (0,3) | 6 | different | **take** | **16** |
| — | (2,4) | 7 | **same** | discard — would form a cycle | 16 |
| — | (1,3) | 8 | **same** | discard | 16 |
| — | (3,4) | 9 | **same** | discard | 16 |

   - `V = 5`, so the MST needs `V − 1 = 4` edges. After step 4 we have four, and the algorithm stops.
   - **MST edges: (0,1), (1,2), (1,4), (0,3)**
   - **MST cost = 2 + 3 + 5 + 6 = 16**

   Complexity

| Part | Cost |
|---|---|
| Sorting the edges | `O(E log E)` — the dominant term |
| `E` union-find operations with path compression and union by rank | nearly `O(E)` |
| **Total** | **`O(E log E)` = `O(E log V)`**, since `E ≤ V²` |
| Space | `O(V)` for the parent array, `O(E)` for the edge list |

   Kruskal versus Prim

| | **Kruskal** | **Prim** |
|---|---|---|
| Approach | add edges in **weight order**, globally | **grow one tree** from a start vertex |
| Structure | union-find | priority queue (min-heap) |
| Input | edge list | adjacency list or matrix |
| Start vertex | not needed | required |
| Cycle check | explicit, via union-find | implicit |
| Time | `O(E log E)` | `O(V²)` or `O((E+V) log V)` |
| Better for | **sparse** graphs | **dense** graphs |

   Points to note
   - Kruskal's may hold **several disconnected pieces** during the run; they merge into one tree only at the end. Prim's always has exactly one connected tree.
   - Always check the stopping condition: **exactly `V − 1` edges**. If the algorithm runs out of edges before that, the graph was not connected and no spanning tree exists.
   - The MST is unique when all edge weights are distinct; with ties, several MSTs of equal cost may exist.

### Searching Algorithms (1)

1. **You are given a sorted array of integers. Write an algorithm using Binary Search to search for a given key element in the array. If the element is found, return its index; otherwise, return -1.** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 319]]*


   Answer:

   The idea
   - Binary search works only on a **sorted** array. It compares the key with the **middle** element and throws away the half that cannot contain it, so the search space halves at every step.

   ```c
   #include <stdio.h>

   int binarySearch(int arr[], int n, int key) {
       int low = 0, high = n - 1;

       while (low <= high) {
           int mid = low + (high - low) / 2;   /* avoids integer overflow */

           if (arr[mid] == key)
               return mid;                     /* found: return the index  */
           else if (arr[mid] < key)
               low = mid + 1;                  /* key is in the right half */
           else
               high = mid - 1;                 /* key is in the left half  */
       }
       return -1;                              /* not present */
   }

   int main(void) {
       int arr[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
       int key = 23;
       int result = binarySearch(arr, 10, key);

       if (result != -1)
           printf("Element %d found at index %d\n", key, result);
       else
           printf("Element not found\n");
       return 0;
   }
   ```
   ```
   Output: Element 23 found at index 5
   ```

   Dry run for `key = 23`

| Iteration | low | high | mid | `arr[mid]` | Decision |
|---|---|---|---|---|---|
| 1 | 0 | 9 | 4 | 16 | `16 < 23` → `low = 5` |
| 2 | 5 | 9 | 7 | 56 | `56 > 23` → `high = 6` |
| 3 | 5 | 6 | 5 | **23** | match → **return 5** |

   - Only **3 comparisons** for 10 elements. Linear search would have needed 6.
   - For a key that is absent, say 50: `low` and `high` cross, the loop exits and `-1` is returned.

   Complexity
   - **Time `O(log n)`** — the search interval halves at every step: `n → n/2 → n/4 → … → 1` takes `log₂ n` steps.
   - **Space `O(1)`** — only three integer variables, no recursion.
   - Best case `O(1)` when the key is the first middle element.

   Points to note
   - The three details that make it correct: **`low <= high`** (with `<` a one-element range is skipped), **`mid ± 1`** (the middle has been compared and must be excluded, or the loop never ends), and the **overflow-safe mid**.
   - The array **must be sorted**; on unsorted input the function returns a wrong index without any error.
   - With duplicates this returns **some** matching index, not necessarily the first. Finding the first or last occurrence needs a small modification — keep searching left or right after a match instead of returning.

### Number Theory Programs (Prime Numbers) (2)

1. **Write a program that check a number is prime number.** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 320-321]]*


   Answer: A **prime number** is an integer greater than 1 whose only divisors are 1 and itself.

   The logic, improved step by step
   - **Naive:** test every divisor from 2 to `n−1` → `O(n)`.
   - **Better:** test only up to **`√n`**. If `n = a × b` and both `a` and `b` were greater than `√n`, their product would exceed `n` — so at least one factor must be `≤ √n`. → `O(√n)`.
   - **Better still:** after handling 2 and 3 separately, every prime is of the form **`6k ± 1`**. Any other number is divisible by 2 or 3. So the loop can step by 6 and test only two candidates each time, which cuts the work by about two thirds.

   Program
   ```c
   #include <stdio.h>
   #include <stdbool.h>

   bool isPrime(int n) {
       if (n <= 1)  return false;          /* 0, 1 and negatives are not prime */
       if (n <= 3)  return true;           /* 2 and 3 are prime                */
       if (n % 2 == 0 || n % 3 == 0)
           return false;                   /* removes all multiples of 2 and 3 */

       for (int i = 5; i * i <= n; i += 6) {      /* test 6k-1 and 6k+1 only   */
           if (n % i == 0 || n % (i + 2) == 0)
               return false;
       }
       return true;
   }

   int main(void) {
       int num;
       printf("Enter a positive integer: ");
       scanf("%d", &num);

       if (isPrime(num))
           printf("%d is a Prime Number.\n", num);
       else
           printf("%d is NOT a Prime Number.\n", num);
       return 0;
   }
   ```

   Dry run for `n = 29`
   ```
   29 > 3, and 29 % 2 != 0, 29 % 3 != 0   -> continue
   i = 5 : 5*5 = 25 <= 29
           29 % 5 = 4   (not 0)
           29 % 7 = 1   (not 0)
   i = 11: 11*11 = 121 > 29  -> loop ends
   return true  ->  "29 is a Prime Number."
   ```

   Sample input and output
   ```
   Enter a positive integer: 29
   29 is a Prime Number.

   Enter a positive integer: 91
   91 is NOT a Prime Number.        (91 = 7 x 13)
   ```

   Complexity
   - **Time `O(√n)`**, reduced by a constant factor of about 3 by the `6k ± 1` step.
   - **Space `O(1)`.**

   Points to note
   - Write the loop condition as **`i * i <= n`**, not `i <= sqrt(n)`. It avoids a floating-point call and the rounding error that can come with it.
   - The edge cases are where marks are lost: **1 is not prime**, **2 is prime** (the only even prime), and 0 and negative numbers are not prime.
   - To test **many** numbers up to `n`, do not call this function `n` times. Use the **Sieve of Eratosthenes** instead — `O(n log log n)` for all of them together.

2. **Write a C/C++/ Java Program to Print the prime number from 1 to n^{th}** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 351]]*, *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 378-379]]*


   Answer: The straightforward way is to test each number from 2 to `n` for primality.

   Program — trial division
   ```c
   #include <stdio.h>
   #include <stdbool.h>

   void printPrimes(int n) {
       printf("Prime numbers from 1 to %d:\n", n);
       for (int i = 2; i <= n; i++) {
           bool is_prime = true;
           for (int j = 2; j * j <= i; j++) {     /* test divisors up to sqrt(i) */
               if (i % j == 0) {
                   is_prime = false;
                   break;                         /* one divisor is enough */
               }
           }
           if (is_prime)
               printf("%d ", i);
       }
       printf("\n");
   }

   int main(void) {
       int n;
       printf("Enter N: ");
       scanf("%d", &n);
       printPrimes(n);
       return 0;
   }
   ```

   Sample run
   ```
   Enter N: 20
   Prime numbers from 1 to 20:
   2 3 5 7 11 13 17 19
   ```

   - **Time `O(n √n)`**, **space `O(1)`**.

   The better way for this exact problem — the **Sieve of Eratosthenes**
   - When *all* primes up to `n` are wanted, testing each number separately repeats enormous amounts of work. The sieve instead **crosses out the multiples** of each prime it finds.
   ```c
   #include <stdio.h>
   #include <stdbool.h>
   #include <string.h>

   void sieve(int n) {
       bool prime[n + 1];
       memset(prime, true, sizeof(prime));
       prime[0] = prime[1] = false;

       for (int p = 2; p * p <= n; p++)
           if (prime[p])
               for (int m = p * p; m <= n; m += p)   /* start at p*p, not 2p */
                   prime[m] = false;

       printf("Prime numbers from 1 to %d:\n", n);
       for (int i = 2; i <= n; i++)
           if (prime[i]) printf("%d ", i);
       printf("\n");
   }
   ```

   How the sieve works for `n = 20`
   ```
   start : 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20
   p = 2 : cross out 4, 6, 8, 10, 12, 14, 16, 18, 20
   p = 3 : cross out 9, 15          (6, 12, 18 already gone)
   p = 4 : already crossed out, skip
   p = 5 : 5*5 = 25 > 20, stop
   left  : 2 3 5 7 11 13 17 19
   ```

   Comparison

| Method | Time | Space | Best for |
|---|---|---|---|
| Trial division | `O(n √n)` | `O(1)` | testing a **single** number, or a small `n` |
| **Sieve of Eratosthenes** | **`O(n log log n)`** | `O(n)` | listing **all** primes up to `n` |

   Points to note
   - The inner sieve loop starts at **`p × p`**, not `2p`, because every smaller multiple of `p` was already crossed out by a smaller prime.
   - The outer loop stops at **`p × p <= n`** — beyond that, every composite has already been marked.
   - In the trial-division version, the **`break`** matters: without it the loop keeps dividing after the answer is already known.

### General Knowledge (1)

1. **BIMSTEC কী? এর সদস্য রাষ্ট্রসমূহের নাম লিখ।** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 331]]*


   Answer: (এটি সাধারণ জ্ঞানের প্রশ্ন, অ্যালগরিদমের ফাইলে ভুল করে এসেছে।)

   **BIMSTEC কী**
   - পূর্ণরূপ: **Bay of Bengal Initiative for Multi-Sectoral Technical and Economic Cooperation** (বঙ্গোপসাগরীয় বহু-খাতভিত্তিক কারিগরি ও অর্থনৈতিক সহযোগিতা উদ্যোগ)।
   - এটি **বঙ্গোপসাগর-তীরবর্তী দক্ষিণ এশিয়া ও দক্ষিণ-পূর্ব এশিয়ার দেশগুলোর একটি আঞ্চলিক আন্তর্জাতিক সংগঠন**।
   - প্রতিষ্ঠা: **৬ জুন ১৯৯৭**, **ব্যাংকক ঘোষণার (Bangkok Declaration)** মাধ্যমে।
   - প্রথমে নাম ছিল **BIST-EC** (বাংলাদেশ, ভারত, শ্রীলঙ্কা, থাইল্যান্ড)। পরে মিয়ানমার যোগ দিলে **BIMST-EC**, এবং ২০০৪ সালে নেপাল ও ভুটান যোগ দিলে বর্তমান নাম **BIMSTEC** হয়।
   - **সদর দপ্তর: ঢাকা, বাংলাদেশ** (স্থায়ী সচিবালয় ২০১৪ সালে প্রতিষ্ঠিত) — এটি বাংলাদেশের জন্য বিশেষভাবে উল্লেখযোগ্য।

   **সদস্য রাষ্ট্র — ৭টি**

| # | দেশ | অঞ্চল |
|---|---|---|
| ১ | **বাংলাদেশ** | দক্ষিণ এশিয়া |
| ২ | **ভুটান** | দক্ষিণ এশিয়া |
| ৩ | **ভারত** | দক্ষিণ এশিয়া |
| ৪ | **মিয়ানমার** | দক্ষিণ-পূর্ব এশিয়া |
| ৫ | **নেপাল** | দক্ষিণ এশিয়া |
| ৬ | **শ্রীলঙ্কা** | দক্ষিণ এশিয়া |
| ৭ | **থাইল্যান্ড** | দক্ষিণ-পূর্ব এশিয়া |

   - মনে রাখার সহজ উপায়: **৫টি দক্ষিণ এশিয়ার + ২টি দক্ষিণ-পূর্ব এশিয়ার** দেশ।

   **উদ্দেশ্য ও কার্যক্রম**
   - সদস্য দেশগুলোর মধ্যে **অর্থনৈতিক প্রবৃদ্ধি, বাণিজ্য, বিনিয়োগ ও কারিগরি সহযোগিতা** বৃদ্ধি।
   - **মাল্টিমোডাল কানেক্টিভিটি** — সড়ক, রেল, নৌ ও বিমান যোগাযোগ উন্নয়ন।
   - দক্ষিণ এশিয়া ও দক্ষিণ-পূর্ব এশিয়ার মধ্যে **সেতুবন্ধ** হিসেবে কাজ করা।
   - সহযোগিতার খাত: বাণিজ্য ও বিনিয়োগ, পরিবহন ও যোগাযোগ, জ্বালানি, পর্যটন, মৎস্য, কৃষি, জনস্বাস্থ্য, দারিদ্র্য বিমোচন, সন্ত্রাসদমন, পরিবেশ ও দুর্যোগ ব্যবস্থাপনা, সংস্কৃতি, প্রযুক্তি ইত্যাদি।

   মনে রাখার মতো
   - **BIMSTEC ≠ SAARC।** SAARC-এ ৮টি দেশ (BIMSTEC-এর ৫টি দক্ষিণ এশীয় দেশ + পাকিস্তান, আফগানিস্তান, মালদ্বীপ), আর BIMSTEC-এ পাকিস্তান নেই কিন্তু মিয়ানমার ও থাইল্যান্ড আছে।
   - SAARC কার্যত অচল থাকায় BIMSTEC-এর গুরুত্ব সাম্প্রতিক বছরগুলোতে বেড়েছে।
   - BIMSTEC-এর **স্থায়ী সচিবালয় ঢাকায়** — পরীক্ষায় সবচেয়ে বেশি জিজ্ঞাসিত তথ্য।

### Binary Search Tree Construction (1)

1. **Construct a Binary Search tree using the following set of data: 45, 9, 5, 19, 23, 19, 46, 2, 12, 10.** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5\*8=40 [bitbox it book 384]]*

   Answer: In a Binary Search Tree (BST), for every node, all values in its left subtree are smaller, and all values in its right subtree are greater.

   Step-by-Step Node Insertions:
   - 1. Insert `45`: Root node.
   - 2. Insert `9`: `9 < 45` $\to$ left child of `45`.
   - 3. Insert `5`: `5 < 45`, `5 < 9` $\to$ left child of `9`.
   - 4. Insert `19`: `19 < 45`, `19 > 9` $\to$ right child of `9`.
   - 5. Insert `23`: `23 < 45`, `23 > 9`, `23 > 19` $\to$ right child of `19`.
   - 6. Insert `46`: `46 > 45` $\to$ right child of `45`.
   - 7. Insert `2`: `2 < 45`, `2 < 9`, `2 < 5` $\to$ left child of `5`.
   - 8. Insert `12`: `12 < 45`, `12 > 9`, `12 < 19` $\to$ left child of `19`.
   - 9. Insert `10`: `10 < 45`, `10 > 9`, `10 < 19`, `10 < 12` $\to$ left child of `12`.

   Final Binary Search Tree:
   ```
              45
            /    \
           9      46
          / \
         5   19
        /   /  \
       2   12   23
          /
         10
   ```

## Dynamic Programming (5)

1. **A communication link is established from Cox’s Bazar to Kuakata through a sequence of stations M_1, M_2, M_3, \dots, M_n. Each location can have at most one repeater, and the distance between consecutive locations is given by P_i > 0. For reliable communication, two selected repeater stations must be at least K kilometers apart. Using Dynamic Programming, determine the maximum number of repeaters that can be installed while maintaining the required minimum distance between any two selected stations.** [BSCCPL AME 21-08-2026 (BUET)]

Answer: This is a "maximum number of selections with a minimum gap" problem. Convert the gaps `Pᵢ` into absolute positions first, then apply DP.

   Step 1 - build absolute positions
   - `pos[1] = 0`
   - `pos[i] = pos[i-1] + P[i-1]` for `i = 2 to n`
   - Now the condition becomes: two chosen stations `i` and `j` are valid if `pos[j] − pos[i] ≥ K`.

   Step 2 - define the DP state
   - `dp[i]` = the maximum number of repeaters that can be installed among stations `1 … i`, with a repeater placed at station `i`.

   Step 3 - recurrence
   - `dp[i] = 1 + max( dp[j] )` for all `j < i` such that `pos[i] − pos[j] ≥ K`
   - If no such `j` exists, `dp[i] = 1` (station `i` is the first repeater).
   - Base case: `dp[1] = 1`.

   Step 4 - answer
   - `Answer = max( dp[i] )` for `i = 1 to n`

   ```
   MaxRepeaters(P[], n, K)
     pos[1] = 0
     for i = 2 to n
         pos[i] = pos[i-1] + P[i-1]

     for i = 1 to n
         dp[i] = 1
         for j = 1 to i-1
             if pos[i] - pos[j] >= K and dp[j] + 1 > dp[i]
                 dp[i] = dp[j] + 1

     return max(dp[1..n])
   ```

   Example — `pos = 0, 3, 7, 10, 15` and `K = 5`
   - `dp[1] = 1` (station at 0)
   - `dp[2] = 1` (3 − 0 = 3 < 5)
   - `dp[3] = 2` (7 − 0 = 7 ≥ 5, so `dp[1] + 1`)
   - `dp[4] = 2` (10 − 3 = 7 ≥ 5, so `dp[2] + 1`)
   - `dp[5] = 3` (15 − 7 = 8 ≥ 5, so `dp[3] + 1`)
   - Answer = `3` repeaters, at positions 0, 7 and 15.

   - Time complexity `O(n²)`, space `O(n)`.
   - Because positions are increasing, binary search can find the latest valid `j` and reduce this to `O(n log n)`. A simple greedy (always take the next station that is `K` away) also works here and runs in `O(n)`, but the DP formulation is what the question asks for.

2. **What is Dynamic programming? Explain with example.** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 474 (ET: N/A)]*

Answer: Dynamic programming is a technique that solves a problem by breaking it into smaller subproblems, solving each subproblem only once, and storing its answer so it is never recomputed.

   Two conditions a problem must satisfy
   - Optimal substructure — the optimal answer to the whole problem is built from optimal answers to its subproblems.
   - Overlapping subproblems — the same subproblem appears again and again during recursion.

   Two approaches
   - Memoization (top-down) — write the natural recursion, but cache each result in a table. Entries are filled only when actually needed. Easy to write by modifying a recursive solution.
   - Tabulation (bottom-up) — fill the table iteratively from the smallest subproblem upward. No recursion overhead, and better when every subproblem must be solved anyway.

   Example — Fibonacci numbers
   - Plain recursion `fib(n) = fib(n-1) + fib(n-2)` recomputes `fib(3)` many times and costs `O(2ⁿ)`.
   - With DP, each `fib(i)` is computed once:

   ```
   Fib(n)
     dp[0] = 0
     dp[1] = 1
     for i = 2 to n
         dp[i] = dp[i-1] + dp[i-2]
     return dp[n]
   ```
   - Time drops from `O(2ⁿ)` to `O(n)`, space is `O(n)` — or `O(1)` if only the last two values are kept.

   - Other classic DP problems: 0/1 Knapsack, Longest Common Subsequence, Matrix Chain Multiplication, Floyd-Warshall, coin change, edit distance.

   The two ways of writing DP
   ![Top-down memoisation with cached recursive calls shown beside bottom-up tabulation filling a table from the smallest subproblem upward](images/dp-memo-vs-tab-gfg.webp)

   *Dynamic programming needs two properties: **overlapping subproblems** and **optimal substructure**. Fibonacci is the standard demonstration — plain recursion recomputes F(3) dozens of times and costs O(2ⁿ), while storing each value once costs O(n). (Diagram: GeeksforGeeks, "Tabulation vs Memoization".)*

3. **The maximum subarray is the task of finding a contiguous subarray with the largest sum within a given one dimentional array of numbers. Suppose the array is: A: [-2, 1, -3, -1, 2, 1, -5, 4]** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 448 (ET: BUET)]*

Answer: Kadane's algorithm solves this in one pass. At each index it decides whether to extend the previous subarray or start fresh from the current element.

   ```
   Kadane(A, n)
     maxSoFar = A[0]
     currentMax = A[0]
     for i = 1 to n-1
         currentMax = max(A[i], currentMax + A[i])
         maxSoFar  = max(maxSoFar, currentMax)
     return maxSoFar
   ```

   Trace on `A = [-2, 1, -3, -1, 2, 1, -5, 4]`

   | i | A[i] | currentMax = max(A[i], currentMax + A[i]) | maxSoFar |
   |---|---|---|---|
   | 0 | −2 | −2 | −2 |
   | 1 | 1 | max(1, −1) = 1 | 1 |
   | 2 | −3 | max(−3, −2) = −2 | 1 |
   | 3 | −1 | max(−1, −3) = −1 | 1 |
   | 4 | 2 | max(2, 1) = 2 | 2 |
   | 5 | 1 | max(1, 3) = 3 | 3 |
   | 6 | −5 | max(−5, −2) = −2 | 3 |
   | 7 | 4 | max(4, 2) = 4 | 4 |

   Final answer
   - Maximum subarray sum = `4`
   - The subarray is `[4]`, the single last element (index 7).
   - Runner-up is `[2, 1]` with sum 3, which is why `maxSoFar` sat at 3 before the last step.
   - Time complexity `O(n)`, space `O(1)`. The brute-force method of checking all subarrays would cost `O(n²)`.

4. **Write down the Algorithm for determining Fibonacci number through dynamic programming.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 665 (ET: N/A)]*


Answer: Fibonacci is the standard illustration of dynamic programming, because it has **both** properties DP requires: **optimal substructure** (`fib(n)` is built from `fib(n−1)` and `fib(n−2)`) and **overlapping subproblems** (the same values are needed again and again).

   Why plain recursion is bad
   ```
                fib(5)
              /        \
         fib(4)        fib(3)
         /    \        /    \
     fib(3) fib(2)  fib(2) fib(1)
     /    \
   fib(2) fib(1)

   fib(3) computed twice, fib(2) three times -> cost O(2^n)
   ```
   - DP fixes this by **storing each value the first time it is computed**.

   1. Bottom-up (tabulation)
   ```
   Fib(n)
     if n <= 1
         return n
     dp[0] = 0
     dp[1] = 1
     for i = 2 to n
         dp[i] = dp[i-1] + dp[i-2]
     return dp[n]
   ```

   2. Top-down (memoization)
   ```
   Fib(n, memo[])
     if n <= 1
         return n
     if memo[n] != -1
         return memo[n]                     // already computed: reuse it
     memo[n] = Fib(n-1, memo) + Fib(n-2, memo)
     return memo[n]
   ```

   3. Space-optimised — only the last two values are ever needed
   ```
   Fib(n)
     if n <= 1 return n
     a = 0 ; b = 1
     for i = 2 to n
         c = a + b
         a = b
         b = c
     return b
   ```

   Trace for `n = 6`

| i | `dp[i-2]` | `dp[i-1]` | `dp[i]` |
|---|---|---|---|
| 2 | 0 | 1 | **1** |
| 3 | 1 | 1 | **2** |
| 4 | 1 | 2 | **3** |
| 5 | 2 | 3 | **5** |
| 6 | 3 | 5 | **8** |

   - Table: `0, 1, 1, 2, 3, 5, 8` → **`Fib(6) = 8`**

   Comparison

| Method | Time | Space |
|---|---|---|
| Plain recursion | `O(2ⁿ)` | `O(n)` stack |
| Memoization | `O(n)` | `O(n)` table + `O(n)` stack |
| Tabulation | `O(n)` | `O(n)` table |
| **Space-optimised** | `O(n)` | **`O(1)`** |

   Points to note
   - **Tabulation vs memoization:** tabulation is iterative and avoids the recursion stack; memoization only computes the values actually needed. Both are `O(n)` here.
   - The space-optimised version is the one to write in an exam unless the whole sequence is wanted — it is `O(n)` time and `O(1)` space, which cannot be improved for a simple loop.
   - `fib(n)` grows exponentially in **value**, so `int` overflows around `n = 47`. Use `long long` or big integers for larger `n`.

   Memoised or tabulated
   ![Memoisation caching the results of recursive calls alongside tabulation building a table iteratively](images/dp-memo-vs-tab-gfg.webp)

   *Top-down memoisation keeps the natural recursive shape and fills the cache lazily; bottom-up tabulation is iterative, uses no call stack and is usually faster. Both turn Fibonacci from exponential into **O(n)** time. (Diagram: GeeksforGeeks, "Tabulation vs Memoization".)*

5. **What will be the time and space complexity of the above algorithm?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 665 (ET: N/A)]*


Answer: For the dynamic programming Fibonacci algorithm of the previous question:

| Method | Time complexity | Space complexity |
|---|---|---|
| Plain recursion (no DP) | **`O(2ⁿ)`** | `O(n)` recursion stack |
| **Memoization** (top-down) | **`O(n)`** | `O(n)` table + `O(n)` stack |
| **Tabulation** (bottom-up) | **`O(n)`** | `O(n)` table |
| **Space-optimised iterative** | **`O(n)`** | **`O(1)`** |

   Time — why `O(n)`
   - The loop runs from `i = 2` to `n`, so exactly **`n − 1` additions** are performed.
   - Each `fib(i)` is computed **once** and then simply read from the table. No value is ever recomputed.
   - So the total work is **linear** in `n`: `T(n) = O(n)`.

   Space — why `O(n)`, and how it becomes `O(1)`
   - The standard version keeps a `dp[]` array of `n + 1` values → **`O(n)`**.
   - But `dp[i]` only ever needs `dp[i-1]` and `dp[i-2]`. Everything older is dead weight.
   - Keeping just **three variables** gives the same answer in **`O(1)`** space:
   ```
   a = 0 ; b = 1
   for i = 2 to n:  c = a + b ; a = b ; b = c
   return b
   ```

   The comparison that matters — DP against plain recursion
   ```
   Plain recursion: the call tree has about 2^n nodes, because
                    fib(n-2) is computed by TWO different branches,
                    fib(n-3) by three, and so on.

   DP:              each value is stored the first time, so the tree
                    collapses into a single straight walk of n steps.
   ```

| n | Plain recursion (`2ⁿ` ops) | DP (`n` ops) |
|---|---|---|
| 10 | about 1,000 | 10 |
| 30 | about 10⁹ — a few seconds | 30 |
| 50 | about 10¹⁵ — **years** | 50 |

   Points to note
   - **Memoization trades memory for time.** The `O(n)` table is what turns `O(2ⁿ)` into `O(n)` — the single clearest example of that trade-off in the whole subject.
   - The answer depends on **which version** is being analysed. State it: tabulation `O(n)/O(n)`, space-optimised `O(n)/O(1)`.
   - A still faster method exists — **matrix exponentiation** gives `fib(n)` in `O(log n)` — but it is outside what this question asks.

## Graph Representation (Adjacency Matrix vs List) (4)

1. **Problem solved more efficiently in adjacency list representation then adjacency matrix representation and problem solved more effective in adjacency matrix adjacency list.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 495 (ET: N/A)]*

Answer: The right representation depends on whether the graph is sparse or dense, and on which operation is performed most often.

   | Operation | Adjacency matrix | Adjacency list |
   |---|---|---|
   | Space | O(V²) | O(V + E) |
   | Check if edge (u,v) exists | O(1) | O(degree of u) |
   | List all neighbours of u | O(V) | O(degree of u) |
   | Add an edge | O(1) | O(1) |
   | Remove an edge | O(1) | O(degree of u) |
   | Add a vertex | O(V²) — matrix must be rebuilt | O(1) |

   Problems better solved with an adjacency list
   - BFS and DFS on a sparse graph — `O(V + E)` instead of `O(V²)`.
   - Dijkstra with a min-heap — `O((V + E) log V)` instead of `O(V²)`.
   - Kruskal's MST, which iterates over edges rather than vertex pairs.
   - Topological sorting and cycle detection, which walk each vertex's neighbour list.
   - Any real-world sparse network — road maps, social graphs, web link graphs — where `E` is far smaller than `V²`.

   Problems better solved with an adjacency matrix
   - Repeatedly asking "is there an edge between u and v?" — constant time here, linear in a list.
   - Floyd-Warshall all-pairs shortest path, which is `O(V³)` and naturally indexes `dist[i][j]`.
   - Dense graphs where `E ≈ V²`, so the matrix wastes nothing.
   - Transitive closure and matrix-based graph operations such as counting paths of length `k` by matrix powers.
   - Small graphs, where `V²` is tiny anyway.

   - Rule of thumb: sparse graph and traversal-heavy work → adjacency list; dense graph and edge-lookup-heavy work → adjacency matrix.

   Why the list wins on sparse graphs
   ![An adjacency list representation with each vertex linked to its neighbours](images/graph-adj-list-gfg.webp)

   *Any operation that means "visit all neighbours of v" — traversal, shortest path, connected components — costs O(degree) on a list but O(V) on a matrix. For a sparse graph that is the whole difference. (Diagram: GeeksforGeeks, "Graph and its Representations".)*

2. **Given an adjacency list representation for a complete binary tree on 7 vertices. Given an equivalent adjacency matrix representation. Assume that vertices are numbered from 1 to 7 as in a binary heap.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 437 (ET: BIBM)]*

Answer: In binary-heap numbering, the children of node `i` are `2i` and `2i+1`. So the complete binary tree on 7 vertices is:

   ```
              1
            /   \
           2     3
          / \   / \
         4   5 6   7
   ```

   Adjacency list (treating the tree as an undirected graph)
   ```
   1 → 2, 3
   2 → 1, 4, 5
   3 → 1, 6, 7
   4 → 2
   5 → 2
   6 → 3
   7 → 3
   ```

   Equivalent adjacency matrix (1 = edge present, 0 = no edge)

   |   | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
   |---|---|---|---|---|---|---|---|
   | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
   | 2 | 1 | 0 | 0 | 1 | 1 | 0 | 0 |
   | 3 | 1 | 0 | 0 | 0 | 0 | 1 | 1 |
   | 4 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
   | 5 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
   | 6 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
   | 7 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |

   - The matrix is symmetric, because the graph is undirected. The diagonal is all zeros, since there is no self-loop.
   - Total 1s in the matrix = 12 = `2 × 6`, matching the 6 edges of a 7-vertex tree (`V − 1 = 6`).
   - Space used: the matrix takes `7 × 7 = 49` cells, while the list stores only 12 entries — a clear illustration of why sparse graphs favour the list.

3. **(b) How a graph can be represented? Explain with example.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1125-1127 (ET: N/A)]*

Answer: A graph is stored in memory in one of three standard ways.

   Example graph used below
   ```
        A --- B
        |   / |
        | /   |
        C --- D
   ```
   Vertices: A, B, C, D. Edges: A-B, A-C, B-C, B-D, C-D.

   (a) Adjacency matrix
   - A `V × V` table where `M[i][j] = 1` if an edge exists, otherwise 0. For a weighted graph the cell holds the weight.

   |   | A | B | C | D |
   |---|---|---|---|---|
   | A | 0 | 1 | 1 | 0 |
   | B | 1 | 0 | 1 | 1 |
   | C | 1 | 1 | 0 | 1 |
   | D | 0 | 1 | 1 | 0 |

   - Space `O(V²)`, edge lookup `O(1)`.

   (b) Adjacency list
   - An array of `V` lists, where list `i` holds all neighbours of vertex `i`.
   ```
   A → B, C
   B → A, C, D
   C → A, B, D
   D → B, C
   ```
   - Space `O(V + E)`, edge lookup `O(degree)`. This is the usual choice for sparse graphs.

   (c) Edge list
   - Simply a list of all edges: `(A,B), (A,C), (B,C), (B,D), (C,D)`
   - Space `O(E)`. Used by Kruskal's algorithm, which just sorts this list.

   - For an undirected graph the matrix is symmetric and each edge appears twice in the adjacency list.

   The two representations
   ![A graph stored as an adjacency matrix, a V by V grid of ones and zeros marking which pairs of vertices are joined](images/graph-representation-gfg.webp)

   ***Adjacency matrix** — a V×V grid. Checking "is there an edge u–v?" is **O(1)**, but the space is **O(V²)** whether the graph is dense or almost empty. (Diagram: GeeksforGeeks, "Graph and its Representations".)*

   ![A graph stored as an adjacency list, each vertex holding a list of the vertices it is connected to](images/graph-adj-list-gfg.webp)

   ***Adjacency list** — one list per vertex. Space is **O(V + E)**, so a sparse graph costs almost nothing, and walking a vertex's neighbours is fast — which is why BFS and DFS prefer it. (Diagram: GeeksforGeeks, "Graph and its Representations".)*

4. **নিম্নে উল্লেখিত Graph- এর Adjacency Metrix এবং Adjacency List বের করুন।** *[NPCBL Junior Technical Engineer 2019 compact it 1148-1149 (ET: BUET)]*

Answer: The graph figure was not printed with the question, so this graph is used to show the method.

   ```
        1 --- 2
        |   / |
        | /   |
        3 --- 4 --- 5
   ```
   Edges: 1-2, 1-3, 2-3, 2-4, 3-4, 4-5

   Adjacency matrix

   |   | 1 | 2 | 3 | 4 | 5 |
   |---|---|---|---|---|---|
   | 1 | 0 | 1 | 1 | 0 | 0 |
   | 2 | 1 | 0 | 1 | 1 | 0 |
   | 3 | 1 | 1 | 0 | 1 | 0 |
   | 4 | 0 | 1 | 1 | 0 | 1 |
   | 5 | 0 | 0 | 0 | 1 | 0 |

   Adjacency list
   ```
   1 → 2, 3
   2 → 1, 3, 4
   3 → 1, 2, 4
   4 → 2, 3, 5
   5 → 4
   ```

   Checks
   - The matrix is symmetric across the diagonal, as it must be for an undirected graph.
   - Number of 1s = 12 = `2 × 6`, matching the 6 edges.
   - The degree of a vertex equals the number of 1s in its matrix row, and also the length of its adjacency list. For example vertex 4 has degree 3.
   - Space: matrix `O(V²) = 25` cells; list `O(V + E) = 5 + 12 = 17` entries.

## Divide and Conquer & Matrix Multiplication (3)

1. **You have given two 16 \times 16 metrics but your processor support 8 \times 8 matrices how can you multiply write algorithm?** *[BGDCL Assistant Manager (CSE) 15.03.2024 compact it 378 (ET: BUET)]*

Answer: Use block partitioning — the divide-and-conquer idea behind Strassen's method. Split each 16×16 matrix into four 8×8 blocks and multiply the blocks as if they were single elements, since blocks obey the same multiplication rule as scalars.

   Step 1 - partition
   - `A = [[A11, A12], [A21, A22]]` and `B = [[B11, B12], [B21, B22]]`, where every block is 8×8 — exactly what the processor supports.

   Step 2 - block multiplication formulas
   - `C11 = A11×B11 + A12×B21`
   - `C12 = A11×B12 + A12×B22`
   - `C21 = A21×B11 + A22×B21`
   - `C22 = A21×B12 + A22×B22`

   Step 3 - assemble
   - Place the four 8×8 results back as `C = [[C11, C12], [C21, C22]]`, giving the full 16×16 product.

   ```
   BlockMultiply(A, B, n = 16, blockSize = 8)
     split A into A11, A12, A21, A22        // each 8 x 8
     split B into B11, B12, B21, B22

     C11 = Mul8(A11,B11) + Mul8(A12,B21)
     C12 = Mul8(A11,B12) + Mul8(A12,B22)
     C21 = Mul8(A21,B11) + Mul8(A22,B21)
     C22 = Mul8(A21,B12) + Mul8(A22,B22)

     return C assembled from C11, C12, C21, C22
   ```

   - Cost: 8 multiplications of 8×8 matrices plus 4 block additions. Each 8×8 multiply is one processor operation.
   - Total scalar work `= 8 × 8³ = 4096` multiplications, exactly the same as a direct `16³ = 4096`. Block partitioning does not change the arithmetic, it only fits the work into the hardware limit.
   - Strassen's method reduces the eight block multiplications to seven by using clever additions, giving `O(n^2.81)` instead of `O(n³)`. In practice it is often avoided because of high constant factors, extra memory for submatrices, and greater floating-point error.

2. **(খ) Divide and Conquer technique কী? একটি সমস্যা বর্ণনা করুন যা Divide and Conquer Technique এ সমাধান করা যায়।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1089 (ET: N/A)]*

Answer: Divide and Conquer is an algorithm design technique with three steps — divide the problem into smaller subproblems of the same type, conquer them by solving each recursively, and combine their solutions into the answer for the original problem.

   - Divide — split the input into two or more smaller parts.
   - Conquer — solve each part recursively; a part small enough is solved directly (the base case).
   - Combine — merge the partial answers.
   - The subproblems are independent, which is the key difference from dynamic programming.

   Example problem — Merge Sort
   - Divide: split the array into two halves at the middle index.
   - Conquer: sort each half recursively; an array of one element is already sorted.
   - Combine: merge the two sorted halves by comparing front elements.

   Example on `38, 27, 43, 3`
   - Split → `[38, 27]` and `[43, 3]`
   - Sort each → `[27, 38]` and `[3, 43]`
   - Merge → `[3, 27, 38, 43]`

   - Recurrence `T(n) = 2T(n/2) + O(n)`, giving `O(n log n)`.
   - Other divide-and-conquer algorithms: quick sort, binary search, Strassen's matrix multiplication, closest pair of points, and the fast Fourier transform.

3. **Write an algorithm for matrix multiplication.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1151 (ET: KUET)]*

Answer: Two matrices `A (m × n)` and `B (n × p)` can be multiplied only when the column count of A equals the row count of B. The product `C` is `m × p`.

   Formula: `C[i][j] = Σ (A[i][k] × B[k][j])` for `k = 1 to n`

   ```
   MatrixMultiply(A, B, m, n, p)
     for i = 0 to m-1
         for j = 0 to p-1
             C[i][j] = 0
             for k = 0 to n-1
                 C[i][j] = C[i][j] + A[i][k] * B[k][j]
     return C
   ```

   Example
   ```
   A = | 1  2 |      B = | 5  6 |
       | 3  4 |          | 7  8 |

   C[0][0] = 1×5 + 2×7 = 19
   C[0][1] = 1×6 + 2×8 = 22
   C[1][0] = 3×5 + 4×7 = 43
   C[1][1] = 3×6 + 4×8 = 50

   C = | 19  22 |
       | 43  50 |
   ```

   - Time complexity `O(m × n × p)`, which becomes `O(n³)` for two `n × n` matrices.
   - Space complexity `O(m × p)` for the result matrix.
   - Strassen's divide-and-conquer method lowers this to about `O(n^2.81)` by using 7 recursive multiplications instead of 8, though its large constant factor makes the simple method faster for typical sizes.

## Heap & Priority Queue (2)

1. **Construction of Min Heap: Given Value 12, 29, 33, 56, 66, 99, 100, and 344** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1321 (ET: DU)]*

Answer: A min-heap is a complete binary tree in which every parent is smaller than or equal to both of its children, so the smallest value sits at the root. It is stored in an array where, for index `i`, the parent is at `(i−1)/2`, the left child at `2i+1` and the right child at `2i+2`.

   Insertion rule: append the new value at the end, then sift it up by swapping with its parent while it is smaller than that parent.

   | Step | Insert | Position | Sift up needed? | Array after insertion |
   |---|---|---|---|---|
   | 1 | 12 | index 0 | root | 12 |
   | 2 | 29 | index 1, parent 12 | 29 > 12, no | 12, 29 |
   | 3 | 33 | index 2, parent 12 | 33 > 12, no | 12, 29, 33 |
   | 4 | 56 | index 3, parent 29 | 56 > 29, no | 12, 29, 33, 56 |
   | 5 | 66 | index 4, parent 29 | 66 > 29, no | 12, 29, 33, 56, 66 |
   | 6 | 99 | index 5, parent 33 | 99 > 33, no | 12, 29, 33, 56, 66, 99 |
   | 7 | 100 | index 6, parent 33 | 100 > 33, no | 12, 29, 33, 56, 66, 99, 100 |
   | 8 | 344 | index 7, parent 56 | 344 > 56, no | 12, 29, 33, 56, 66, 99, 100, 344 |

   Final min-heap
   ```
                  12
                /    \
              29      33
             /  \    /  \
           56    66 99   100
          /
        344
   ```

   Array form: `12, 29, 33, 56, 66, 99, 100, 344`

   - No swap was needed at any step, because the input was already in ascending order. Sorted ascending data is always a valid min-heap.
   - Verify the property: parent 12 < children 29 and 33; parent 29 < children 56 and 66; parent 33 < children 99 and 100; parent 56 < child 344. All satisfied.
   - Time: `O(log n)` per insertion, so `O(n log n)` for all `n` insertions. Building a heap from an array in one pass with the bottom-up method costs only `O(n)`.

2. **Describe, and estimate the costs of, a procedure to insert a new item into an existing binary max-heap.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 427 (ET: BIBM)]*

Answer: Insertion into a max-heap has two phases — place the item, then restore the heap property by sifting it upward.

   Procedure
   - Append the new item at the first free position, that is at the end of the array. This keeps the tree complete.
   - Compare the new item with its parent at index `(i−1)/2`.
   - If the item is larger than its parent, swap them.
   - Repeat the comparison at the new position, moving up the tree, until either the item is not larger than its parent or it reaches the root.

   ```
   InsertMaxHeap(A, n, key)
     n = n + 1
     i = n - 1
     A[i] = key                       // put at the end

     while i > 0 and A[(i-1)/2] < A[i]
         swap A[i] and A[(i-1)/2]
         i = (i-1)/2                  // move up to the parent
   ```

   Example — insert 50 into the max-heap `40, 30, 20, 10, 15`
   - Append 50 at index 5 → `40, 30, 20, 10, 15, 50`
   - Parent of index 5 is index 2 (value 20). 50 > 20 → swap → `40, 30, 50, 10, 15, 20`
   - Parent of index 2 is index 0 (value 40). 50 > 40 → swap → `50, 30, 40, 10, 15, 20`
   - 50 is now the root, so stop.

   Cost estimate
   - The item travels at most from a leaf to the root, which is the height of the tree.
   - A complete binary tree with `n` nodes has height `⌊log₂ n⌋`.
   - Worst case: `O(log n)` comparisons and swaps — when the new item is larger than everything.
   - Best case: `O(1)` — when the new item is not larger than its parent, so no swap happens at all.
   - Average case: `O(1)`, because most nodes lie near the bottom of the tree and travel only a short distance.
   - Space complexity `O(1)` — the swaps are done in place, and no extra structure is used.

## Huffman Coding & Data Compression (1)

1. **Huffman encoding draw huffman tree. Given word “CONNECTION”.** *[NPCBL Executive Trainee (IT) 2022 compact it 645 (ET: BUET)]*

Answer: Huffman coding is a greedy lossless compression method giving short codes to frequent characters and longer codes to rare ones; every code is a `prefix code` (unambiguous to decode).

   Step 1 - count the character frequencies in "CONNECTION"

   | Character | C | O | N | E | T | I |
   |---|---|---|---|---|---|---|
   | Frequency | 2 | 2 | 3 | 1 | 1 | 1 |

   - Total characters = `2 + 2 + 3 + 1 + 1 + 1 = 10`

   Step 2 - build the tree by repeatedly merging the two smallest frequencies

   | Merge | Nodes combined | New node | Remaining nodes |
   |---|---|---|---|
   | 1 | E(1) + T(1) | ET(2) | I(1), C(2), O(2), ET(2), N(3) |
   | 2 | I(1) + C(2) | IC(3) | O(2), ET(2), N(3), IC(3) |
   | 3 | O(2) + ET(2) | OET(4) | N(3), IC(3), OET(4) |
   | 4 | N(3) + IC(3) | NIC(6) | OET(4), NIC(6) |
   | 5 | OET(4) + NIC(6) | Root(10) | Root only |

   Step 3 - the Huffman tree (left edge = 0, right edge = 1)

   ```
                    [10]
                   /    \
                  0      1
                 /        \
             [OET 4]    [NIC 6]
              /   \      /    \
             0     1    0      1
            /       \  /        \
          O(2)   [ET 2] N(3)  [IC 3]
                  /  \          /  \
                 0    1        0    1
                /      \      /      \
              E(1)    T(1)  I(1)    C(2)
   ```

   Step 4 - read the codes from root to leaf

   | Character | Frequency | Huffman code | Code length | Bits used |
   |---|---|---|---|---|
   | O | 2 | 00 | 2 | 4 |
   | E | 1 | 010 | 3 | 3 |
   | T | 1 | 011 | 3 | 3 |
   | N | 3 | 10 | 2 | 6 |
   | I | 1 | 110 | 3 | 3 |
   | C | 2 | 111 | 3 | 6 |

   Final answer
   - Total bits with Huffman coding = `4+3+3+6+3+6 = 25 bits`; fixed-length (3 bits x 6 chars x ... ) needs `10 × 3 = 30 bits` → saving `5 bits` (~17%).
   - Encoded "CONNECTION" = `111 00 10 10 010 111 011 110 00 10`
   - Time complexity `O(n log n)` using a min-heap priority queue (`n` = distinct characters).

   The Huffman tree
   ![A Huffman tree built by repeatedly combining the two lowest-frequency nodes, with 0 on every left branch and 1 on every right branch, so that frequent characters get short codes](images/huffman-tree-gfg.png)

   *Build it bottom-up: take the two **least frequent** nodes, join them under a new node whose frequency is their sum, and repeat. Reading 0 for left and 1 for right from the root gives each character a code, and because every character sits at a **leaf**, no code is a prefix of another. (Diagram: GeeksforGeeks, "Huffman Coding".)*

## NP-Completeness & Complexity Reduction (1)

1. **A reduces to B Polynomial time. Which is better and why?** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 418 (ET: BUET)]*

Answer: If A reduces to B in polynomial time, written `A ≤ₚ B`, then B is at least as hard as A. So B is the harder problem and A is the easier one.

   What the reduction means
   - There is a function `f`, computable in polynomial time, that converts any instance `x` of A into an instance `f(x)` of B.
   - `x` is a YES instance of A if and only if `f(x)` is a YES instance of B.
   - So any algorithm that solves B can be used to solve A: convert the input, run B's algorithm, and return its answer.

   Which is "better"
   - A is better in the sense of being easier — it can never be harder than B.
   - B is better in the sense of being more powerful — solving B solves A as well, so B is the more general problem.

   The two key consequences
   - If `B ∈ P` (B is solvable in polynomial time), then `A ∈ P` too. The easiness of B flows down to A.
   - If A is known to be hard (for example NP-complete), then B is hard as well — B must be NP-hard. The hardness of A flows up to B.

   - This is exactly how NP-completeness is proved: to show a new problem B is NP-complete, reduce a known NP-complete problem A to B and also show `B ∈ NP`.
   - Example: `3-SAT ≤ₚ Clique`. Since 3-SAT is NP-complete, Clique must be NP-hard, and because Clique is also in NP, it is NP-complete.
   - Reduction is transitive: if `A ≤ₚ B` and `B ≤ₚ C`, then `A ≤ₚ C`.
   - Practical use: given the choice, work on A, because a solution for A does not automatically give a solution for B.

   Where the classes sit
   ![The relationship between the complexity classes P, NP, NP-complete and NP-hard drawn as nested and overlapping regions](images/np-complete-classes-gfg.png)

   *If **A reduces to B in polynomial time**, then B is at least as hard as A: any algorithm for B solves A with only polynomial extra work. So a fast algorithm for B is the better thing to have — and if B turns out to be easy, A is easy too. (Diagram: GeeksforGeeks, "Introduction to NP-Completeness".)*
