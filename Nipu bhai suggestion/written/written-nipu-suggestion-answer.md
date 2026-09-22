<!-- TOC START -->
**Table of Contents** — 11 topics · 50 questions

| # | Topic | Questions |
|---|---|---|
| 1 | [Data Structures (8)](#data-structures-8) | 8 |
| 2 | [Programming & Problem Solving (8)](#programming--problem-solving-8) | 8 |
| 3 | [Algorithms (7)](#algorithms-7) | 7 |
| 4 | [Database (DBMS & SQL) (7)](#database-dbms--sql-7) | 7 |
| 5 | [Computer Networks (6)](#computer-networks-6) | 6 |
| 6 | [Computer Network Security (5)](#computer-network-security-5) | 5 |
| 7 | [AI & Machine Learning (3)](#ai--machine-learning-3) | 3 |
| 8 | [Software Engineering (2)](#software-engineering-2) | 2 |
| 9 | [Object-Oriented Programming (2)](#object-oriented-programming-2) | 2 |
| 10 | [Digital Logic Design (1)](#digital-logic-design-1) | 1 |
| 11 | [Operating System (1)](#operating-system-1) | 1 |

<!-- TOC END -->

---

Model answers for: Cloud IT Online Batch 13/14 — Assignment for written exam.

---

## Data Structures (8)

1. **In a B+ tree, each node can have a maximum of 4 child pointers (order m = 4). From height 0 to height 2 (where height 0 is the root), what is the maximum number of keys that can be stored across all nodes in the tree?**

   Answer: In a B+ tree of order m, a node holds at most m child pointers and at most m − 1 keys. Here m = 4, so one node holds at most 3 keys and 4 children.

   Maximum nodes at each level
   - A level is full when every node above it has all 4 children, so height h holds 4^h nodes.

   ```
   height 0 (root) :  4^0 =  1 node   x 3 keys =  3
   height 1        :  4^1 =  4 nodes  x 3 keys = 12
   height 2        :  4^2 = 16 nodes  x 3 keys = 48
                                       ---------------
                                 Total            63
   ```

   - Maximum number of keys = 63.
   - Short formula: total keys = m^(h+1) − 1 = 4³ − 1 = 63.

2. **You have two stacks. Explain the logic required to implement a Queue (FIFO) using only these two stacks.**

   Answer: A stack is LIFO and a queue is FIFO. Pouring a stack into a second stack reverses the order, and that reversal is the whole idea. Use `inStack` for arriving elements and `outStack` for leaving elements.

   Logic
   - enqueue(x): push x on `inStack`.
   - dequeue(): if `outStack` is empty, pop everything from `inStack` and push into `outStack`, then pop from `outStack`.
   - If `outStack` is not empty, pop from it directly. Never pour again while it still holds elements, or the order breaks.
   - Both stacks empty means the queue is empty.

   ```
   after enqueue 1,3,5      after pouring
   inStack   outStack       inStack   outStack
   | 5 |     |   |          |   |     | 1 |  <- pops first
   | 3 |     |   |    -->   |   |     | 3 |
   | 1 |     |   |          |   |     | 5 |
   ```

   - The first element pushed lies at the bottom of `inStack` and reaches the top of `outStack`, so it leaves first.
   - enqueue is O(1). dequeue is O(n) in the worst case but O(1) amortised, because each element moves between the stacks only once.

3. **Problem solved more efficiently in adjacency list representation then adjacency matrix representation and problem solved more effective in adjacency matrix adjacency list.**

   Answer: Both store the same graph, but each answers a different question cheaply. For V vertices and E edges, a list needs O(V + E) space and a matrix needs O(V²).

   | Operation | Adjacency list | Adjacency matrix |
   |---|---|---|
   | Space | O(V + E) | O(V²) |
   | Is there an edge (u, v)? | O(degree of u) | O(1) |
   | Visit all neighbours of u | O(degree of u) | O(V) |
   | Add a vertex | O(1) | O(V²), whole table is rebuilt |
   | Suits | Sparse graphs | Dense graphs |

   Faster with an adjacency list
   - BFS and DFS run in O(V + E) instead of O(V²), because only real neighbours are visited.
   - Dijkstra with a min-heap, topological sort, cycle detection and Kruskal's MST all scan edges, and a list stores only edges that exist.
   - Large sparse graphs such as road maps and social networks, where E is far below V².

   Faster with an adjacency matrix
   - Repeatedly asking whether an edge exists, answered in O(1).
   - Floyd-Warshall all-pairs shortest path, which works directly on a matrix.
   - Counting paths of length k through matrix multiplication A^k, and building the complement of a graph.

4. **Consider a hash table of size 13 strong entities with integer keys. Suppose the hash function is h(k) = k mod 13. Insert in the given order entries with keys 10, 3, 6, 16, 17, 19, 10, 3, 6, 16, 17, 19 into the hash table using linear probing to resolve collisions. Show all the work.**

   Answer: Table size 13, so slots are 0 to 12. Linear probing checks (h(k) + i) mod 13 for i = 1, 2, 3, … until a free slot is found.

   Home slots
   ```
   h(10) = 10 mod 13 = 10      h(16) = 16 mod 13 = 3
   h(3)  =  3 mod 13 =  3      h(17) = 17 mod 13 = 4
   h(6)  =  6 mod 13 =  6      h(19) = 19 mod 13 = 6
   ```

   Insertion step by step

   | # | Key | Home | Probing | Placed |
   |---|---|---|---|---|
   | 1 | 10 | 10 | 10 free | 10 |
   | 2 | 3 | 3 | 3 free | 3 |
   | 3 | 6 | 6 | 6 free | 6 |
   | 4 | 16 | 3 | 3 busy → 4 | 4 |
   | 5 | 17 | 4 | 4 busy → 5 | 5 |
   | 6 | 19 | 6 | 6 busy → 7 | 7 |
   | 7 | 10 | 10 | 10 busy → 11 | 11 |
   | 8 | 3 | 3 | 3,4,5,6,7 busy → 8 | 8 |
   | 9 | 6 | 6 | 6,7,8 busy → 9 | 9 |
   | 10 | 16 | 3 | 3 to 11 busy → 12 | 12 |
   | 11 | 17 | 4 | 4 to 12 busy → wrap to 0 | 0 |
   | 12 | 19 | 6 | 6 to 12 and 0 busy → 1 | 1 |

   Final table
   ```
   slot :  0   1   2   3   4   5   6   7   8   9  10  11  12
   key  : 17  19  --   3  16  17   6  19   3   6  10  10  16
   ```

   - 12 of 13 slots are filled, so the load factor is 12/13 ≈ 0.92.
   - The long probe sequences at the end show `primary clustering`: one unbroken run of filled slots keeps growing and slows every later insert. Quadratic probing or double hashing avoids this.

5. **Given an adjacency list representation for a complete binary tree on 7 vertices, give the equivalent adjacency matrix representation. Assume that vertices are numbered from 1 to 7 as in a binary heap.**

   Answer: In binary-heap numbering the children of node i are 2i and 2i + 1, which fixes the tree.

   ```
            1
          /   \
         2     3
        / \   / \
       4   5 6   7
   ```

   Adjacency list — 6 edges: (1,2) (1,3) (2,4) (2,5) (3,6) (3,7)
   ```
   1 -> 2, 3        4 -> 2        6 -> 3
   2 -> 1, 4, 5     5 -> 2        7 -> 3
   3 -> 1, 6, 7
   ```

   Adjacency matrix — undirected, so it is symmetric with a zero diagonal
   ```
        1  2  3  4  5  6  7
    1 [ 0  1  1  0  0  0  0 ]
    2 [ 1  0  0  1  1  0  0 ]
    3 [ 1  0  0  0  0  1  1 ]
    4 [ 0  1  0  0  0  0  0 ]
    5 [ 0  1  0  0  0  0  0 ]
    6 [ 0  0  1  0  0  0  0 ]
    7 [ 0  0  1  0  0  0  0 ]
   ```

   - A[i][j] = 1 means an edge joins i and j.
   - There are 12 ones, because each of the 6 edges is stored twice in an undirected graph.
   - The matrix uses 49 cells for 6 edges, which is why a sparse graph like a tree is normally kept as a list.

6. **Linked list, doubly linked list and circular linked list explains with diagram.**

   Answer: A linked list stores elements in separate nodes. Each node holds data and a pointer to the next node, so the nodes need not sit together in memory and insertion needs no shifting.

   Singly linked list — each node points forward only, and the last node points to NULL.
   ```
   head
    |
    v
   +----+----+   +----+----+   +----+------+
   | 10 |  *-|-->| 20 |  *-|-->| 30 | NULL |
   +----+----+   +----+----+   +----+------+
    data next
   ```

   Doubly linked list — each node also has a `prev` pointer, so it can be walked both ways.
   ```
   +------+----+----+   +----+----+----+   +----+----+------+
   | NULL | 10 |  *-|-->| *  | 20 |  *-|-->| *  | 30 | NULL |
   +------+----+----+<--|----+----+----+<--|----+----+------+
     prev  data next
   ```

   Circular linked list — the last node points back to the first, so traversal never ends.
   ```
        +----+----+   +----+----+   +----+----+
    +-->| 10 |  *-|-->| 20 |  *-|-->| 30 |  *-|--+
    |   +----+----+   +----+----+   +----+----+  |
    +--------------------------------------------+
   ```

   | Point | Singly | Doubly | Circular |
   |---|---|---|---|
   | Pointers per node | 1 | 2 | 1 or 2 |
   | Traversal | Forward only | Both directions | Endless loop |
   | Extra memory | Least | One extra pointer per node | Same as singly |
   | Delete a known node | Needs the previous node | O(1), `prev` is known | Needs the previous node |
   | Used in | Stack, simple list | Browser back and forward, LRU cache, undo | Round-robin scheduling, playlist |

7. **Difference between Stack and Queue. Write about 2 problems solved by stack and queue.**

   Answer: Both are linear structures, but they differ in which element leaves first.

   | Point | Stack | Queue |
   |---|---|---|
   | Order | LIFO — Last In, First Out | FIFO — First In, First Out |
   | Ends used | One end only, the top | Rear to insert, front to remove |
   | Operations | push, pop, peek | enqueue, dequeue, front |
   | Insert and delete | At the same end | At opposite ends |
   | Real picture | A pile of plates | A line at a ticket counter |
   | Overflow when | top == size − 1 | rear == size − 1 |

   Two problems solved by a stack
   - Balanced parentheses checking — push each opening bracket, and on a closing bracket pop and match. An empty stack at the end means the expression is balanced. Compilers use this for syntax checking.
   - Function call management — the call stack holds the return address and local variables of each call. Undo in an editor and the browser back button use the same LIFO idea.

   Two problems solved by a queue
   - Breadth First Search — the queue holds the frontier, which gives BFS its level-by-level order and the shortest path in an unweighted graph.
   - CPU and printer scheduling — jobs are served in arrival order. Round Robin scheduling and any producer-consumer buffer work the same way.

8. **What is Hash function? Describe it.**

   Answer: A hash function converts a key of any size into a fixed-size integer, and that integer is used as an index into an array called a hash table.

   ```
   index = h(key)

   "Rahim" --> h() --> 7 --> table[7]
   ```

   - The position is computed, not searched for, so insert, delete and search take O(1) on average however many items are stored.

   Properties of a good hash function
   - Fast to compute and deterministic — the same key always gives the same index.
   - Spreads keys uniformly over all slots, so no slot gets crowded.
   - Uses every part of the key, so similar keys do not land together.

   Ways to build one
   - Division method: h(k) = k mod m, where m is a prime that is not close to a power of 2.
   - Mid-square method: square the key and take the middle digits.
   - Folding method: split the key into equal parts, add them, then take mod m.

   Collision
   - Two different keys giving the same index is a collision. Collisions cannot be avoided, only resolved.
   - Separate chaining keeps a linked list at each slot. Open addressing — linear probing, quadratic probing, double hashing — looks for another free slot.

   - Used in database indexes, compiler symbol tables, caches, password storage and file integrity checks with SHA-256.

## Programming & Problem Solving (8)

1. **Draw or describe a Flowchart to determine the largest of three distinct numbers (A, B, C).**

   Answer: Compare A with B first, then compare the winner with C. Two comparisons are enough for three distinct numbers.

   ```mermaid
   flowchart TD
       S([Start]) --> I[/Read A, B, C/]
       I --> D1{A > B?}
       D1 -->|Yes| D2{A > C?}
       D1 -->|No| D3{B > C?}
       D2 -->|Yes| PA[/Print A is largest/]
       D2 -->|No| PC1[/Print C is largest/]
       D3 -->|Yes| PB[/Print B is largest/]
       D3 -->|No| PC2[/Print C is largest/]
       PA --> E([Stop])
       PC1 --> E
       PB --> E
       PC2 --> E
   ```

   - The oval is start and stop, the parallelogram is input and output, and the diamond is a decision.
   - If A > B then A is the bigger of the first two, so only A and C are compared. Otherwise B is the bigger, so B and C are compared.
   - The numbers are distinct, so equality is not handled. If they could be equal, `>=` would be used.

2. **Write a function to find the smallest element from an array.**

   Answer: Take the first element as the smallest, then scan the rest once and replace it whenever a smaller value appears.

   ```c
   #include <stdio.h>

   int findSmallest(int arr[], int n) {
       int min = arr[0];               /* assume the first is smallest */
       for (int i = 1; i < n; i++) {
           if (arr[i] < min)
               min = arr[i];
       }
       return min;
   }

   int main(void) {
       int a[] = {25, 8, 43, 3, 17};
       int n = sizeof(a) / sizeof(a[0]);
       printf("Smallest = %d\n", findSmallest(a, n));   /* Smallest = 3 */
       return 0;
   }
   ```

   - Time complexity O(n), space O(1), and exactly n − 1 comparisons.
   - Starting from `arr[0]` matters, because starting from 0 would fail when every value is negative.
   - The array must hold at least one element, so the caller should check n > 0.

3. **Given two integers A and B as input, write a program to compute the least common multiple (LCM) of A and B.**

   Answer: Use the relation LCM(a, b) × GCD(a, b) = a × b. The GCD comes from the Euclidean algorithm, so the LCM is one division away.

   ```c
   #include <stdio.h>

   int gcd(int a, int b) {             /* Euclidean algorithm */
       while (b != 0) {
           int temp = b;
           b = a % b;
           a = temp;
       }
       return a;
   }

   int main(void) {
       int a, b;
       scanf("%d %d", &a, &b);
       int lcm = (a / gcd(a, b)) * b;  /* divide first to avoid overflow */
       printf("LCM = %d\n", lcm);
       return 0;
   }
   ```

   Worked example, a = 12 and b = 18
   ```
   gcd(12,18) -> 18 % 12 = 6 -> 12 % 6 = 0 -> gcd = 6
   LCM = (12 / 6) * 18 = 2 * 18 = 36
   ```

   - Time complexity O(log(min(a, b))).
   - `(a / gcd) * b` is used instead of `(a * b) / gcd`, because a × b can overflow for large values.

4. **Write a code in C/C++ that will output the 2nd largest number. (If N ≥ 1)**

   Answer: Scan once while keeping two variables, the largest so far and the second largest so far. Sorting is not needed, so the cost stays O(n).

   ```c
   #include <stdio.h>
   #include <limits.h>

   int main(void) {
       int n, arr[100];
       scanf("%d", &n);
       for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

       int first = INT_MIN, second = INT_MIN;
       for (int i = 0; i < n; i++) {
           if (arr[i] > first) {
               second = first;         /* old largest becomes 2nd */
               first  = arr[i];
           } else if (arr[i] > second && arr[i] != first) {
               second = arr[i];
           }
       }

       if (second == INT_MIN) printf("No second largest element\n");
       else                   printf("Second largest = %d\n", second);
       return 0;
   }
   ```

   Dry run on 12, 35, 1, 10, 35
   ```
   12 -> first=12, second=INT_MIN
   35 -> first=35, second=12
    1 -> no change
   10 -> no change
   35 -> equal to first, so arr[i] != first skips it
   Output: Second largest = 12
   ```

   - The `arr[i] != first` test stops a repeated maximum from becoming the second largest.
   - If N = 1, or every element is the same, there is no second largest and a message is printed.

5. **Write a Program Prime number print from 1 to n.**

   Answer: A prime number is greater than 1 and has no divisor except 1 and itself. Testing divisors only up to √i is enough, because a larger factor always has a matching smaller one.

   ```c
   #include <stdio.h>

   int main(void) {
       int n;
       scanf("%d", &n);
       for (int i = 2; i <= n; i++) {
           int isPrime = 1;
           for (int j = 2; j * j <= i; j++) {    /* j <= sqrt(i) */
               if (i % j == 0) { isPrime = 0; break; }
           }
           if (isPrime) printf("%d ", i);
       }
       printf("\n");
       return 0;
   }
   ```

   ```
   Input : 20
   Output: 2 3 5 7 11 13 17 19
   ```

   - The loop starts at 2, because 1 is not a prime number.
   - `j * j <= i` avoids calling sqrt() inside the loop.
   - Time complexity O(n√n). For a large n the Sieve of Eratosthenes is better at O(n log log n).

6. **Write a Program Floyd's triangle n=5:**

   Answer: The pattern asked for is the 0-1 triangle. Row i holds i numbers, and a cell is 1 when (row + column) is even, otherwise 0. So an odd row starts with 1 and an even row starts with 0.

   ```c
   #include <stdio.h>

   int main(void) {
       int n = 5;
       for (int i = 1; i <= n; i++) {          /* row */
           for (int j = 1; j <= i; j++) {      /* column */
               printf("%d ", (i + j) % 2 == 0 ? 1 : 0);
           }
           printf("\n");
       }
       return 0;
   }
   ```

   ```
   Output for n = 5:
   1
   0 1
   1 0 1
   0 1 0 1
   1 0 1 0 1
   ```

   - Note: the classic Floyd's triangle prints consecutive natural numbers (1 / 2 3 / 4 5 6). The question shows the 0-1 variant, so the program prints that.
   - For the classic version, keep a counter starting at 1 and print `num++` inside the inner loop.

7. **Write a C Program Find sum of the series:**

   Answer: Check the differences first — 2−1 = 1, 4−2 = 2, 7−4 = 3, 11−7 = 4. The gap grows by one each time, so the nth term is T(n) = 1 + n(n−1)/2.

   ```c
   #include <stdio.h>

   int main(void) {
       int n, term = 1, sum = 0;
       scanf("%d", &n);                    /* n = number of terms */

       for (int i = 1; i <= n; i++) {
           printf("%d ", term);
           sum += term;
           term += i;                      /* gap grows: +1, +2, +3, ... */
       }
       printf("\nSum = %d\n", sum);
       return 0;
   }
   ```

   ```
   Input : 5
   Output: 1 2 4 7 11
           Sum = 25
   ```

   - Check by formula: T(5) = 1 + (5 × 4)/2 = 11, which matches.
   - Closed form for the sum of n terms: S(n) = n + (n³ − n)/6. For n = 5, S = 5 + 120/6 = 25.

8. **Output find out from recursion:**

   Answer: Two points decide the output. `printf("%d\n", x--)` prints x and then decreases it, while `fun(--x)` decreases x first and then passes it. So x drops by 2 before each recursive call.

   Trace
   ```
   fun(5): print 5, x becomes 4
           --x -> 3, call fun(3)
             fun(3): print 3, x becomes 2
                     --x -> 1, call fun(1)
                       fun(1): print 1, x becomes 0
                               --x -> -1, call fun(-1)
                                 fun(-1): x < 0, return
                               print x -> -1
                     print x -> 1
           print x -> 3
   ```

   Output
   ```
   5
   3
   1
   -1
   1
   3
   ```

   - Every level prints twice, once going down and once coming back, except the last call which returns at once because x < 0.
   - `x` is a separate local copy in each call, so the value printed after the recursive call belongs to that call, not to the child.

## Algorithms (7)

1. **Compare BFS & DFS with examples.**

   Answer: Both visit every vertex of a graph exactly once, but in a different order. BFS walks through all nodes on the same level before moving to the next level, using a queue. DFS goes as deep as possible along one branch before backtracking, using a stack or recursion.

   Example graph
   ```
        A
       / \
      B   C
     / \   \
    D   E   F
   ```
   - BFS from A: A, B, C, D, E, F — all neighbours of A first, then theirs.
   - DFS from A: A, B, D, E, C, F — finish the B branch, backtrack, then take C.

   | Point | BFS | DFS |
   |---|---|---|
   | Data structure | Queue (FIFO) | Stack (LIFO) or recursion |
   | Tree built | Level by level | Sub-tree by sub-tree |
   | Time | O(V + E) | O(V + E) |
   | Space | O(V), a whole level | O(h), the height |
   | Shortest path | Yes, in an unweighted graph | No |
   | Suits | Goals near the source | Goals far from the source |

   - BFS is used for shortest paths in unweighted graphs, bipartite checking and web crawling.
   - DFS is used for cycle detection, topological sorting, strongly connected components and maze backtracking.

2. **Explain the time complexity of merge sort. Best, Average, Worst.**

   Answer: Merge sort is a divide-and-conquer algorithm. It splits the array into two halves, sorts each half recursively, then merges the two sorted halves.

   The recurrence
   ```
   T(n) = 2T(n/2) + O(n)

        2T(n/2)  -> sorting the two halves
        O(n)     -> merging, every element is touched once
   ```

   - Halving continues until single elements remain, which gives log₂n levels.
   - Each level does O(n) work while merging.
   ```
   level 0 :  n           -> n work
   level 1 :  n/2 + n/2   -> n work      log n levels x n work
   level 2 :  4 x n/4     -> n work      = n log n
   ```

   | Case | Complexity |
   |---|---|
   | Best | Ω(n log n) |
   | Average | Θ(n log n) |
   | Worst | O(n log n) |

   - All three are the same because merge sort never looks at the data to decide where to split. It always cuts at the middle, so the arrangement of the input changes nothing.
   - Space complexity is O(n), since merging needs a temporary array. This is its main drawback against quick sort.
   - Merge sort is stable, and it is the usual choice for external sorting and for linked lists.

3. **Describe step-by-step how Binary Search locates a target value in a sorted array. Why does it fail if the array is unsorted?**

   Answer: Binary search halves the search space again and again. It compares the target with the middle element and throws away the half that cannot hold the target.

   Steps
   - Set `low = 0` and `high = n − 1`.
   - Compute `mid = low + (high − low) / 2`.
   - If `arr[mid] == target`, return mid.
   - If `target < arr[mid]`, the target can only be on the left, so `high = mid − 1`.
   - If `target > arr[mid]`, it can only be on the right, so `low = mid + 1`.
   - Repeat while `low <= high`. If the loop ends, the element is absent.

   Example — search 23 in `2, 5, 8, 12, 16, 23, 38, 56, 72, 91`
   ```
   low=0 high=9  mid=4  arr[4]=16 < 23  -> go right, low=5
   low=5 high=9  mid=7  arr[7]=56 > 23  -> go left,  high=6
   low=5 high=6  mid=5  arr[5]=23       -> FOUND at index 5
   ```

   - Only 3 comparisons for 10 elements. Time O(log n), space O(1) for the iterative version.
   - `low + (high − low)/2` is used instead of `(low + high)/2` to avoid integer overflow.

   Why it fails on an unsorted array
   - The method rests on one guarantee: everything left of mid is smaller and everything right is larger. Only sorting provides that.
   - Without it, dropping half the array after one comparison can throw away the target while it is still present, so the search may report "not found" for an element that exists.
   - Example: in `16, 5, 8, 2, 12` searching 16 gives mid = 8, and since 16 > 8 the search moves right, but 16 sits at index 0 on the left and is never found.
   - So unsorted data needs linear search at O(n), or the array must be sorted first at O(n log n).

4. **Explain the logic of "Bubble Sort". Why is it considered inefficient for large datasets compared to Merge Sort?**

   Answer: Bubble sort repeatedly swaps adjacent elements that are in the wrong order. After each pass the largest remaining element has bubbled to its correct place at the end.

   Logic
   - Compare arr[j] and arr[j+1]; swap if arr[j] is larger.
   - Repeat to the end of the unsorted part — one pass fixes one element.
   - After pass k the last k elements are sorted, so the next pass is shorter.
   - If a pass makes no swap, the array is already sorted and a `swapped` flag stops the work early.

   Example — sort `5, 1, 4, 2`
   ```
   Pass 1: (5,1)swap -> 1,5,4,2   (5,4)swap -> 1,4,5,2   (5,2)swap -> 1,4,2,5
   Pass 2: (1,4)ok        (4,2)swap -> 1,2,4,5
   Pass 3: no swap -> sorted
   ```

   Why it is inefficient for large data
   - Bubble sort is O(n²) on average and in the worst case, while merge sort is O(n log n) always. For n = 1,000,000 that is about 10¹² operations against 2 × 10⁷ — roughly 50,000 times more work.
   - A swap moves an element only one position, so an element far from its place needs many swaps. A merge moves elements a long way in one step.

   | Point | Bubble sort | Merge sort |
   |---|---|---|
   | Best | O(n) with the flag | O(n log n) |
   | Average and worst | O(n²) | O(n log n) |
   | Extra space | O(1), in place | O(n) |
   | Used for | Tiny or nearly sorted data, teaching | Large datasets, external sorting |

5. **How to Determine the weighted graph has negative cycle?**

   Answer: A negative cycle is a cycle whose edge weights add up to a negative number. Going round it again keeps lowering the cost, so shortest paths stop being defined. The standard detector is the Bellman-Ford algorithm.

   Bellman-Ford method
   - Set dist[source] = 0 and dist[v] = ∞ for every other vertex.
   - Relax every edge (u, v, w) exactly V − 1 times: if dist[u] + w < dist[v], set dist[v] = dist[u] + w.
   - After V − 1 passes every shortest path is final, because a simple path holds at most V − 1 edges.
   - Run one more, V-th pass. If any edge can still be relaxed, a negative cycle exists.

   ```
   for i = 1 to V-1:
       for each edge (u, v, w):
           if dist[u] + w < dist[v]: dist[v] = dist[u] + w

   for each edge (u, v, w):                  // the V-th pass
       if dist[u] + w < dist[v]: report "negative cycle"
   ```

   - Time O(V × E), space O(V).
   - Setting every distance to 0 at the start is the same as joining an imaginary source to all vertices with 0-weight edges, which catches a cycle in any component, not only the one reachable from the source.
   - Floyd-Warshall is the alternative: run it, then check the diagonal. If any dist[i][i] < 0, vertex i lies on a negative cycle. O(V³).
   - Dijkstra cannot be used at all. It finalises a vertex as soon as it is visited, and a negative edge can improve that path later, so the assumption breaks.

6. **X is an integer stream of N numbers. You have to select 2 data P and Q such that A≤(P+Q)≤B. Write an algorithm / pseudocode / C program to find how many ways you can select P & The time complexity must be O(NlogN).**

   Answer: Checking every pair costs O(N²), which is too slow. Sort the array once, then use two pointers twice. Counting pairs with sum ≤ B and subtracting pairs with sum ≤ A − 1 leaves exactly the pairs inside [A, B].

   ```
   countPairs(X, N, A, B):
       sort(X)                                 // O(N log N)
       return atMost(X, N, B) - atMost(X, N, A-1)

   atMost(X, N, limit):                        // O(N)
       count = 0 ;  i = 0 ;  j = N - 1
       while i < j:
           if X[i] + X[j] <= limit:
               count = count + (j - i)         // all pairs (i, i+1..j) qualify
               i = i + 1
           else:
               j = j - 1
       return count
   ```

   ```c
   int cmp(const void *a, const void *b) { return (*(int*)a - *(int*)b); }

   long atMost(int x[], int n, int limit) {
       long count = 0; int i = 0, j = n - 1;
       while (i < j) {
           if (x[i] + x[j] <= limit) { count += (j - i); i++; }
           else                      { j--; }
       }
       return count;
   }
   /* answer = atMost(x, n, B) - atMost(x, n, A - 1) after qsort */
   ```

   Why `count += (j - i)` is correct
   - The array is sorted, so if X[i] + X[j] ≤ limit then X[i] paired with every element from i+1 to j is also ≤ limit. That is j − i pairs counted in one step.

   Example — X = 1, 3, 5, 7 with A = 6 and B = 10
   ```
   sum <= 10 : (1,3)(1,5)(1,7)(3,5)(3,7) = 5
   sum <=  5 : (1,3)                     = 1
   answer = 5 - 1 = 4  ->  (1,5)=6  (1,7)=8  (3,5)=8  (3,7)=10
   ```

   - Complexity: O(N log N) for the sort plus O(N) per scan, so O(N log N) overall. Extra space is O(1).

7. **Solve Fibonacci series using dynamic programming.**

   Answer: Plain recursion recomputes the same values again and again — fib(5) calls fib(3) twice — which costs O(2ⁿ). Dynamic programming stores each result once and brings it down to O(n).

   ```
   Overlapping subproblems in plain recursion:

                  fib(5)
                /        \
            fib(4)        fib(3)     <- fib(3) computed twice
           /     \        /    \
       fib(3)  fib(2)  fib(2)  fib(1)
   ```

   Bottom-up (tabulation)
   ```c
   long fib(int n) {
       if (n <= 1) return n;
       long dp[100];
       dp[0] = 0; dp[1] = 1;
       for (int i = 2; i <= n; i++)
           dp[i] = dp[i-1] + dp[i-2];      /* each value computed once */
       return dp[n];
   }
   /* 0 1 1 2 3 5 8 13 21 34 */
   ```

   Space-optimised — only the last two values are ever needed
   ```c
   long fib(int n) {
       long a = 0, b = 1, c;
       if (n <= 1) return n;
       for (int i = 2; i <= n; i++) { c = a + b; a = b; b = c; }
       return b;
   }
   ```

   | Method | Time | Space |
   |---|---|---|
   | Plain recursion | O(2ⁿ) | O(n) stack |
   | Memoization (top-down) | O(n) | O(n) |
   | Tabulation (bottom-up) | O(n) | O(n) |
   | Two variables | O(n) | O(1) |

   - Both DP conditions hold here: overlapping subproblems, and optimal substructure, since fib(n) is built from fib(n−1) and fib(n−2).

## Database (DBMS & SQL) (7)

1. **Consider a concurrent transaction schedule involving two data items, X and Y.**

   * T1: Read(X), Write(X), Read(Y), Write(Y)
   * T2: Read(Y), Write(Y), Read(X), Write(X)

   **Describe how the standard 2PL protocol treats these transactions. Contrast with Strict 2PL.**

   Answer: Two-Phase Locking gives every transaction two phases. In the growing phase it only takes locks, and in the shrinking phase it only releases them. The moment it holds all its locks is the lock point. 2PL guarantees a conflict-serializable schedule.

   How standard 2PL treats T1 and T2
   - T1 takes an exclusive lock on X and writes it. T2 takes an exclusive lock on Y and writes it.
   - T1 now asks for Y, which T2 holds, so T1 waits. T2 then asks for X, which T1 holds, so T2 waits.
   - Each waits for the other, which is a `deadlock`. 2PL guarantees serializability but does not prevent deadlock, so the DBMS must detect it with a wait-for graph, abort one transaction and restart it.
   - Basic 2PL also allows a lock to be released before commit. If T1 released X and then aborted, any transaction that had read that value must roll back too — a `cascading rollback` caused by a dirty read.

   Strict 2PL
   - Strict 2PL keeps all exclusive locks until the transaction commits or aborts, so the shrinking phase happens only at commit. Rigorous 2PL holds shared locks until then as well.

   | Point | Basic 2PL | Strict 2PL |
   |---|---|---|
   | Write locks released | Any time in the shrinking phase | Only at commit or abort |
   | Conflict serializable | Yes | Yes |
   | Deadlock possible | Yes | Yes |
   | Cascading rollback | Possible | Not possible |
   | Recoverable schedule | Not guaranteed | Guaranteed |

   - For T1 and T2 the deadlock happens under both, because the conflict lies in the order of lock requests, not in the release policy. Strict 2PL only removes the cascading rollback, which is why real systems use it.

2. **You are designing a database for a Library. Explain the relationship between a "Book" table and a "Borrower" table. Is it 1-to-1, 1-to-Many, or Many-to-Many? Justify your answer.**

   Answer: The relationship is `Many-to-Many (M:N)`.

   Justification
   - One borrower borrows many books over time — several this month and more next month.
   - One book title is borrowed by many different borrowers, one after another.
   - Both sides are "many", so the relationship is many-to-many.

   How it is implemented
   - A relational database cannot hold an M:N relationship directly, so a third table called a junction table is created. Here it is `Borrows`.
   - It carries the primary key of each side as foreign keys, plus the attributes that belong to the relationship itself — issue date, due date, return date.

   ```mermaid
   erDiagram
       BOOK ||--o{ BORROWS : "is issued in"
       BORROWER ||--o{ BORROWS : makes
       BOOK {
           int book_id PK
           string title
           string author
       }
       BORROWER {
           int borrower_id PK
           string name
           string phone
       }
       BORROWS {
           int loan_id PK
           int book_id FK
           int borrower_id FK
           date issue_date
           date due_date
       }
   ```

   - The M:N relation becomes two 1:M relations — Book to Borrows, and Borrower to Borrows.
   - If the library tracks each physical copy, Book to Copy is 1:M and the loan is between Copy and Borrower. At one moment a copy is with one borrower, but over time it is still many-to-many.

3. **Suppose that we have a relational database with the following tables. Underlined attributes represent primary keys:**

   * Movies (mid, title, year)
   * People (pid, name)
   * Genres (gid, genre)
   * HasRole (pid, mid, role)
   * HasGenre (gid, mid)

   Answer: The schema has three entity tables and two relationship tables.

   - Movies(mid, title, year) holds one row per film, with mid as the primary key.
   - People(pid, name) holds actors, directors and crew, with pid as the primary key.
   - Genres(gid, genre) holds the genre list such as Romance, Comedy or Drama.
   - HasRole(pid, mid, role) links a person to a movie and records what they did in it. Its key is the combination (pid, mid, role), and pid and mid are foreign keys, so People to Movies is many-to-many.
   - HasGenre(gid, mid) links a genre to a movie. Its key is the pair (gid, mid), so a movie can carry several genres and a genre covers many movies — again many-to-many.
   - HasRole and HasGenre are junction tables. They exist because a relational database cannot store a many-to-many relationship directly, so each is split into two one-to-many relationships.

4. **Write an SQL query to return the number of movies that are romantic comedies.**

   Answer: A romantic comedy carries both the genre 'Romance' and the genre 'Comedy'. One row of HasGenre is not enough, so the two genre rows must be grouped per movie and counted.

   ```sql
   SELECT COUNT(*) AS romantic_comedies
   FROM (
       SELECT hg.mid
       FROM HasGenre hg
       JOIN Genres g ON g.gid = hg.gid
       WHERE g.genre IN ('Romance', 'Comedy')
       GROUP BY hg.mid
       HAVING COUNT(DISTINCT g.genre) = 2
   ) AS rc;
   ```

   How it works
   - The join attaches the genre name to each movie.
   - `WHERE ... IN ('Romance','Comedy')` keeps only the two genres of interest.
   - `GROUP BY hg.mid` collects all matching genre rows of one movie.
   - `HAVING COUNT(DISTINCT g.genre) = 2` keeps only movies that have both, not just one.
   - The outer `COUNT(*)` counts those movies.

   Same result with a self-join
   ```sql
   SELECT COUNT(DISTINCT h1.mid) AS romantic_comedies
   FROM HasGenre h1
   JOIN Genres g1 ON g1.gid = h1.gid AND g1.genre = 'Romance'
   JOIN HasGenre h2 ON h2.mid = h1.mid
   JOIN Genres g2 ON g2.gid = h2.gid AND g2.genre = 'Comedy';
   ```

5. **What is the full meaning of SQL? List of the aggregate function. Write SQL Query of a table and its output.**

   Answer: SQL stands for `Structured Query Language`. It is the standard language for storing, reading and managing data in a relational database.

   Aggregate functions — they take many rows and return one value
   - COUNT() — number of rows.
   - SUM() — total of a numeric column.
   - AVG() — average of a numeric column.
   - MAX() — largest value.
   - MIN() — smallest value.
   - All of them ignore NULL values except `COUNT(*)`, which counts every row.

   Example table `Employee`
   ```
   emp_id | name   | dept  | salary
   -------+--------+-------+--------
      101 | Rahim  | IT    |  50000
      102 | Karim  | IT    |  60000
      103 | Jamal  | HR    |  40000
      104 | Sumona | HR    |  45000
      105 | Nadia  | Sales |  55000
   ```

   Query
   ```sql
   SELECT dept,
          COUNT(*)    AS total_emp,
          SUM(salary) AS total_salary,
          AVG(salary) AS avg_salary,
          MAX(salary) AS highest
   FROM Employee
   GROUP BY dept
   ORDER BY avg_salary DESC;
   ```

   Output
   ```
   dept  | total_emp | total_salary | avg_salary | highest
   ------+-----------+--------------+------------+---------
   IT    |         2 |       110000 |      55000 |   60000
   Sales |         1 |        55000 |      55000 |   55000
   HR    |         2 |        85000 |      42500 |   45000
   ```

   - WHERE filters rows before grouping, HAVING filters groups after aggregation. An aggregate function can never appear in WHERE.

6. **Draw the ER diagram of the Library management system.**

   Answer: The main entities are Member, Book, Author, Publisher and Staff. The loan between a member and a book is many-to-many, so it becomes its own table.

   ```mermaid
   erDiagram
       MEMBER ||--o{ LOAN : borrows
       BOOK ||--o{ LOAN : "is issued in"
       BOOK }o--|| PUBLISHER : "published by"
       BOOK }o--o{ AUTHOR : "written by"
       STAFF ||--o{ LOAN : issues
       LOAN ||--o| FINE : incurs

       MEMBER {
           int member_id PK
           string name
           string phone
       }
       BOOK {
           int book_id PK
           string title
           string isbn
           int publisher_id FK
       }
       AUTHOR {
           int author_id PK
           string author_name
       }
       PUBLISHER {
           int publisher_id PK
           string publisher_name
       }
       LOAN {
           int loan_id PK
           int book_id FK
           int member_id FK
           date issue_date
           date due_date
           date return_date
       }
       FINE {
           int fine_id PK
           int loan_id FK
           decimal amount
       }
   ```

   - Member to Loan is 1:M, and Book to Loan is 1:M, so Member to Book is M:N with LOAN as the junction table.
   - Book to Publisher is M:1, one publisher publishes many books.
   - Book to Author is M:N, so a Book_Author bridge table is needed.
   - Loan to Fine is 1:0..1, since a fine exists only when a book comes back late.

7. **Discuss about different types of relations in DBMS.**

   Answer: A relationship shows how rows of one table are linked to rows of another. The type is decided by how many rows on each side can take part, which is called the cardinality.

   One-to-One (1:1)
   - One row in A matches exactly one row in B, and the reverse too. Example: one Employee has one Passport.
   - Built with a foreign key carrying a UNIQUE constraint on either side.

   One-to-Many (1:M) — the most common type
   - One row in A matches many rows in B, but each B row matches one A row. Example: one Department has many Employees.
   - Built by putting the foreign key on the "many" side, so Employee holds department_id.

   Many-to-One (M:1)
   - The same relationship seen from the other side. Many Employees belong to one Department.

   Many-to-Many (M:N)
   - Many rows in A match many rows in B. Example: Students and Courses.
   - A relational database cannot store it directly, so a junction table holding both foreign keys is created, such as Enrollment(student_id, course_id, grade). This splits the M:N into two 1:M relationships.

   Self-referencing (unary)
   - A table relates to itself, for example an Employee row holding manager_id that points to another Employee row.

   ```
   1:1     Employee ---- Passport
   1:M     Department ---< Employee
   M:N     Student >--- Enrollment ---< Course
   self    Employee ---< Employee (manager)
   ```

   - Participation is a second property. Total participation means every row must take part, and partial means it may not.

## Computer Networks (6)

1. **Compare between TCP and UDP: their connection, reliability, speed. One real-life use case of UDP.**

   Answer: Both are transport layer protocols. TCP is connection-oriented and reliable, while UDP is connectionless and fast.

   | Point | TCP | UDP |
   |---|---|---|
   | Connection | Connection-oriented, three-way handshake first | Connectionless, sends at once |
   | Reliability | Reliable — ACK, retransmission, sequence numbers | Unreliable, a lost packet is not resent |
   | Ordering | Delivers data in order | No ordering |
   | Speed | Slower, more overhead | Faster, very low latency |
   | Header | 20 to 60 bytes | Fixed 8 bytes |
   | Flow and congestion control | Yes | No |
   | Data form | Continuous byte stream | Independent datagrams |
   | Used by | HTTP, HTTPS, FTP, SMTP | DNS, DHCP, VoIP, streaming, games |

   The three-way handshake
   ```mermaid
   sequenceDiagram
       participant C as Client
       participant S as Server
       C->>S: SYN
       S->>C: SYN + ACK
       C->>S: ACK
       Note over C,S: Connection ready, data can flow
   ```

   Real-life use case of UDP
   - A live video call on Zoom or WhatsApp. If a packet is lost, resending it is useless, because by the time it arrives that moment of speech has passed and the delay would break the conversation. A tiny gap in the audio is better than a stall, so UDP is the right choice.

2. **Apply the concept of IP addressing and routing to explain how packets are delivered across networks using Open Shortest Path First (OSPF) at the network layer.**

   Answer: OSPF is a link-state interior gateway protocol. Every router learns the full map of the network and then computes the shortest path itself with Dijkstra's algorithm.

   How OSPF builds its map
   - Routers send Hello packets, become neighbours, and form an adjacency by passing through the states Down, Init, Two-Way, ExStart, Exchange, Loading and Full.
   - Each router floods a Link State Advertisement describing its own links and their costs.
   - All routers store these in an identical Link State Database, so everyone in an area sees the same map.
   - Each router runs the SPF algorithm on that map with itself as the root and builds its routing table.
   - Cost comes from bandwidth: cost = reference bandwidth ÷ interface bandwidth, with a default reference of 100 Mbps, so a faster link costs less. OSPF runs directly over IP as protocol number 89.

   How a packet is delivered
   - The host compares the destination IP with its own subnet mask. If the destination is on another network, the packet goes to the default gateway.
   - Each router reads the destination IP, finds the longest prefix match in its routing table, and forwards the packet to the next hop.
   - Source and destination IP addresses never change. Only the layer-2 MAC addresses are rewritten at each hop, and TTL drops by one.
   - This repeats until a router is directly connected to the destination network, which delivers the packet to the host.

   ```
   Host A                R1                R2                Host B
   10.1.1.5 ---------> [cost 1] -------> [cost 10] ------> 10.3.3.8
                        R1 picks the lowest-cost path from its
                        SPF tree, not simply the fewest hops
   ```

   - OSPF splits a large network into areas with area 0 as the backbone, which keeps the database small. It is classless, supports VLSM, and converges quickly because any change triggers an immediate LSA flood.

3. **Explain the logic of a "Checksum". How is it used to verify data integrity during file transfer?**

   Answer: A checksum is a small value computed from a block of data. The sender computes it and sends it with the data, and the receiver computes it again and compares. A difference means the data changed on the way.

   Logic at the sender
   - Divide the data into k segments of m bits each, usually 16 bits.
   - Add all segments using one's complement addition. Any carry out of the top bit is added back into the result, which is the wrap-around carry.
   - Take the one's complement of the sum, that is flip every bit. That value is the checksum and it is sent with the data.

   Logic at the receiver
   - Add all received segments including the checksum, the same way.
   - If the result is all 1s, the data is accepted as error-free. Otherwise the frame is discarded.

   ```
   Sender                                 Receiver
   data   : 1001  1110                    gets 1001 1110 0111
   sum    : 1001 + 1110 = 1 0111
   wrap   : 0111 + 1 = 1000               adds all three -> 1111
   flip   : 0111  <- checksum             all 1s -> accepted
   ```

   Use in file transfer
   - A download page publishes a SHA-256 value next to the link. After downloading, the user runs `sha256sum file.iso` and compares. Matching strings mean the file arrived complete.
   - Protocols do it automatically — TCP, UDP and IP each carry a checksum field, and a segment that fails is dropped so TCP resends it.

   Limits
   - Some errors escape it, because two changes can cancel each other during addition. CRC is stronger for burst errors, which is why the data link layer uses CRC.
   - It is not a security control either, since an attacker who edits the data can recompute it. Only an HMAC or a digital signature stops deliberate tampering.

4. **CRC is a redundancy error technique used to determine the error. Suppose the original data is 11100 and the divisor is 1001.**

   Answer: CRC treats the data as a binary number and divides it by the divisor using modulo-2 division, which is XOR with no borrow. The remainder becomes the CRC bits.

   Step 1 — append zeros
   - The divisor has 4 bits, so append 4 − 1 = 3 zeros to the data.
   - Dividend = 11100 followed by 000 = `11100000`.

   Step 2 — modulo-2 division by 1001
   ```
            11111
        ---------
   1001 ) 11100000
          1001
          ----
          01110
           1001
           ----
           01110
            1001
            ----
            01110
             1001
             ----
             01110
              1001
              ----
              00111   <- remainder
   ```

   Step 3 — result
   - Remainder (CRC) = `111`.
   - Transmitted frame = data + CRC = `11100` + `111` = `11100111`.

   Step 4 — check at the receiver
   - The receiver divides 11100111 by 1001 in the same way.
   - The remainder is 000, so the frame is accepted as error-free.
   - If any bit had flipped, the remainder would be non-zero and the frame would be rejected and resent.

   - The number of CRC bits is always one less than the number of divisor bits.
   - CRC is used in Ethernet, HDLC and USB, because it catches all single-bit errors, all double-bit errors and every burst error shorter than the divisor.

5. **In order to prevent that, the company decided to add end-to-end encryption techniques. Which layer of the OSI model is suitable to work in, considering parameters like development time, software maintainability, and development cost? Give reasons for your concepts.**

   Answer: The `Application layer (Layer 7)` is the right place, using the encryption services that the Presentation layer (Layer 6) provides through libraries such as TLS.

   Why it wins on the three given parameters
   - Development time: ready-made libraries already exist — TLS, OpenSSL, libsodium. The work is configuration rather than new protocol code, so the feature ships fast.
   - Maintainability: the encryption sits inside the application, so keys, algorithms and certificates change with a normal software release. No router, switch or kernel has to be touched.
   - Development cost: no new hardware and no change to the network. Lower-layer solutions need special skills and often dedicated devices, which costs far more.

   Why it is also correct technically
   - Only the application layer sees the real user data before it is cut into segments and packets, so encrypting here gives true end-to-end protection. The data stays unreadable through every router in between.
   - Encryption at the network layer with IPsec protects a tunnel between gateways, and data link encryption protects one hop, so an intermediate node can still see the plaintext.

   | Layer | Example | Protection |
   |---|---|---|
   | Application (7) | HTTPS, PGP, Signal | True end-to-end, sender to receiver |
   | Presentation (6) | TLS/SSL services | End-to-end for the session |
   | Network (3) | IPsec VPN | Gateway to gateway |
   | Data link (2) | WPA2, MACsec | One link only |

   - Conclusion: build end-to-end encryption at the application layer with TLS-based libraries. It is the fastest, the cheapest, the easiest to maintain, and the only option that hides the data from every party in between.

6. **Write down the functionality of OSI model.**

   Answer: OSI (Open Systems Interconnection) is a seven-layer reference model from ISO that describes how data moves from one computer to another. Each layer has one job and serves the layer above it.

   ```
   7  Application    <- data
   6  Presentation
   5  Session
   4  Transport      <- segments
   3  Network        <- packets
   2  Data Link      <- frames
   1  Physical       <- bits
   ```

   Function of each layer
   - Physical (1): sends raw bits over the medium. Handles voltage, cables, pins and data rate. Devices: hub, repeater.
   - Data Link (2): makes frames, adds MAC addressing, detects errors with CRC and controls flow. Devices: switch, bridge.
   - Network (3): logical IP addressing, routing and path selection. Device: router. Protocols: IP, ICMP, OSPF.
   - Transport (4): end-to-end delivery, segmentation and reassembly, port addressing, flow and error control. Protocols: TCP, UDP.
   - Session (5): opens, manages and closes sessions between applications, with dialog control and synchronisation checkpoints.
   - Presentation (6): translates data formats, encrypts and decrypts, and compresses. Examples: ASCII, JPEG, TLS/SSL.
   - Application (7): the interface the user's software talks to. Protocols: HTTP, FTP, SMTP, DNS, DHCP.

   Why the model is useful
   - It breaks a complex job into small independent parts, so a change inside one layer does not disturb the others.
   - It lets products from different vendors work together and gives engineers a shared language for troubleshooting.
   - Data gains a header at each layer going down, which is encapsulation, and the headers are stripped going up.

## Computer Network Security (5)

1. **Attacker steals private key of website that uses transport layer security and remains undetected. What can be done with a private key?**

   Answer: The private key is what proves the server's identity, and in older TLS setups it also protects the session keys. An attacker who holds it can do the following.

   - Impersonate the website. The attacker can present the real certificate and pass the TLS handshake, so the browser shows a valid padlock and the correct domain. With DNS or ARP spoofing, users reach a fake site and hand over passwords and card details.
   - Run an active man-in-the-middle attack. The attacker ends the user's TLS connection, decrypts everything, reads or changes it, then re-encrypts it to the real server. Neither side notices.
   - Decrypt recorded past traffic, but only if the connection used RSA key exchange, where the client encrypts the pre-master secret with the server's public key.
   - This is why `Perfect Forward Secrecy` matters. With ephemeral Diffie-Hellman a fresh key pair is made for each session and never stored, so a stolen long-term key cannot open past traffic. TLS 1.3 dropped RSA key exchange and makes PFS compulsory.
   - Sign data as the server, so anything the attacker produces looks like it came from the real organisation.

   What must be done
   - Revoke the certificate through the CA at once, so it appears in the CRL and in OCSP responses.
   - Generate a new key pair and certificate, rotate every other credential on the host, and keep future keys in an HSM so they cannot be copied off the machine.

2. **A & B two frames in a browser loaded from different origins. Why is it a reasonable security policy to allow A to navigate B to another origin based only on whether the display area of A contains dis-pare of B and A has the control over area.**

   Answer: The rule asks when one frame may load a new URL into another frame. Allowing it when A's display area contains B's, and A controls that area, is reasonable because it gives A no power it did not already hold.

   The core argument
   - A frame already controls every pixel inside its own display area. If B is drawn inside the region A owns, A can already decide what the user sees there.
   - If A were blocked from navigating B, A could simply remove the B frame and draw its own content, or cover it, in the same rectangle. The result on screen would be identical.
   - So the permission adds no new attack. It only lets A do directly what it could already do another way, and a check that is trivially bypassed gives no protection.

   ```
   +--------------------------------------+
   |  Frame A  (origin: shop.com)         |
   |                                      |
   |     +--------------------------+     |   A owns this whole area,
   |     |  Frame B (origin: ad.com)|     |   so A can already paint over B
   |     +--------------------------+     |
   +--------------------------------------+
   ```

   Why the containment condition is needed
   - If B is drawn outside A's area, A does not control those pixels. Letting A navigate B there would let a malicious page silently replace content the user believes belongs to another site. That is the frame navigation attack, used for phishing.
   - Older browsers used a permissive policy where any frame could navigate any other, which was unsafe. Browsers settled on the descendant policy, where a frame may navigate only its own descendants. It is the least restrictive rule that still respects `pixel delegation`, which is the containment idea described here.

3. **Describe a man-in-the-middle attack on the Diffie-Hellman key exchange protocol in which the adversary generates two public key pairs for the attack.**

   Answer: Diffie-Hellman lets two parties agree on a shared secret over an open channel, but it does not prove who is at the other end. That gap is what the attack uses.

   Normal exchange, with public values p and g
   - Alice picks secret a and sends A = g^a mod p. Bob picks secret b and sends B = g^b mod p.
   - Both compute the same key, since B^a = A^b = g^(ab) mod p.

   The attack — Mallory makes two key pairs
   ```mermaid
   sequenceDiagram
       participant A as Alice
       participant M as Mallory
       participant B as Bob
       A->>M: A = g^a mod p
       Note over M: blocks it, makes secrets c and d
       M->>B: g^c mod p  (pretends to be Alice)
       B->>M: B = g^b mod p
       M->>A: g^d mod p  (pretends to be Bob)
       Note over A,M: shared key S1 = g^(a·d)
       Note over M,B: shared key S2 = g^(b·c)
   ```

   - Mallory blocks Alice's value and sends her own g^c to Bob. She blocks Bob's value and sends her own g^d to Alice.
   - Alice now shares S1 = g^(ad) mod p with Mallory, believing it is shared with Bob. Bob shares a different key S2 = g^(bc) mod p, believing it is shared with Alice.
   - Every message from Alice is decrypted with S1, read or altered, re-encrypted with S2 and passed on, and the reverse for replies. Neither side sees anything wrong.

   Why it works and how to stop it
   - The root cause is the lack of authentication — a received g^x carries no proof of who sent it.
   - The fix is to authenticate the exchange. Sign the DH public values with a digital signature backed by a CA certificate, which is what TLS does. Station-to-Station protocol or a shared password also works.
   - Certificate validation in the browser is exactly this defence, which is why ignoring a certificate warning reopens the attack.

4. **Preserving confidentiality, integrity, and availability of data is a restatement of the concern over falsification, masquerade, and denial of service. Explain how the first three concepts relate to the last four.**

   Answer: The CIA triad states what must be protected. The threat terms name what happens when each one fails. The fourth threat is `disclosure`, which is the loss that matches confidentiality.

   | Security goal | Matching threat | What happens |
   |---|---|---|
   | Confidentiality | Disclosure | Secret data is read by someone not authorised |
   | Integrity | Falsification | Data is changed, inserted or deleted without permission |
   | Availability | Denial of service | Legitimate users cannot reach the system or data |
   | All three | Masquerade | Pretending to be someone else can break any of the three |

   The relationships
   - Confidentiality and disclosure. Confidentiality means only authorised people can read the data. Disclosure is the event where that fails — eavesdropping, a stolen database, a leaked report. Encryption and access control preserve it.
   - Integrity and falsification. Integrity means data stays accurate and unchanged except by authorised action. Falsification is the deliberate change, such as altering a bank balance or a log file. Hashing, digital signatures and MACs preserve it.
   - Availability and denial of service. Availability means the system is usable when needed. A DoS or DDoS attack, or destruction of data, removes it. Redundancy, backups and rate limiting preserve it.
   - Masquerade cuts across all three. An attacker who successfully impersonates a user or a server inherits that identity's rights, and can then read secrets, change records, or lock others out. This is why authentication is the foundation the triad rests on.

   - In short, the three goals are the positive statement and the four threats are the negative statement of the same concerns. Each goal names a property to keep, and each threat names the way that property is lost.

5. **Difference between spoofing and sniffing.**

   Answer: Sniffing is a passive attack where the attacker only listens. Spoofing is an active attack where the attacker pretends to be someone else.

   | Point | Sniffing | Spoofing |
   |---|---|---|
   | Nature | Passive, captures traffic | Active, sends forged traffic |
   | Goal | Read data such as passwords and cookies | Impersonate a trusted user, host or device |
   | Security goal attacked | Confidentiality | Integrity and authentication |
   | Effect on the network | Almost none | Can disrupt normal communication |
   | Detection | Very hard, leaves little trace | Easier, forged packets can be spotted |
   | Types | Passive and active sniffing | IP, ARP, DNS, email and MAC spoofing |
   | Defence | Encryption such as HTTPS and VPN | Authentication, packet filtering, DAI, DNSSEC |

   - Example of sniffing: an attacker on the same public Wi-Fi runs Wireshark and captures a login sent over plain HTTP.
   - Example of spoofing: an attacker sends ARP replies claiming the gateway's IP belongs to the attacker's MAC address, so traffic passes through the attacker's machine.
   - The two are often combined. ARP spoofing redirects the traffic first, and sniffing then reads it, which together make a man-in-the-middle attack.

## AI & Machine Learning (3)

1. **Suppose your dataset has missing values and noise. How would you preprocess it?**

   Answer: Preprocessing happens before training, because a model learns whatever is wrong in the data. The work splits into handling missing values and then reducing noise.

   Handling missing values
   - First check why the value is missing. MCAR is missing completely at random and can be filled safely, MAR depends on other columns, and MNAR depends on the missing value itself, so it must not be filled blindly.
   - Deletion: drop the row if few rows are affected, or the column if most of it is empty. Simple, but it loses data.
   - Mean or median imputation for numeric columns. Median is safer, because outliers pull the mean. Mode is used for categorical columns.
   - Forward fill, backward fill or interpolation for time-series data, where neighbouring values carry a trend.
   - KNN or regression imputation predicts the missing value from the other columns — more accurate but slower. Adding a missing-indicator column lets the model learn that the absence itself meant something.

   Handling noise
   - Find outliers with the IQR rule, below Q1 − 1.5×IQR or above Q3 + 1.5×IQR, with a Z-score above 3, or with a box plot.
   - Treat them by removing data-entry errors, capping extreme values, or using a log transform.
   - Binning — sort values into bins and replace each by the bin mean, which smooths random variation.
   - Remove duplicate rows and fix inconsistent labels such as "Dhaka", "dhaka" and "DHK".

   - Then encode categorical values, scale the numeric ones, and split into train and test. Fit the imputer and scaler on the training set only, because fitting on the whole dataset leaks information.

2. **Construct a logical argument explaining why a heuristic (like A search) can be faster than a blind search (like BFS), even if it doesn't guarantee the absolute shortest path in all cases.**

   Answer: A blind search has no idea where the goal is, so it expands nodes equally in every direction. A heuristic search has an estimate of the remaining distance, so it spends its effort towards the goal.

   The argument step by step
   - BFS expands every node at depth d before any node at depth d + 1. With branching factor b and solution depth d that is O(b^d) nodes, so the search grows as a full circle around the start.
   - A* picks the next node by f(n) = g(n) + h(n), where g(n) is the known cost from the start and h(n) estimates the cost to the goal.
   - Because h(n) points towards the goal, nodes leading away from it get a high f value and are examined last or never. The search becomes a narrow beam instead of a circle.

   ```
   BFS expands in all directions      A* is pulled towards the goal

        . . . . .                          . .
      . . . . . . .                      . . .
    . . . S . . . G                    . . S . . . . G
      . . . . . . .                        . . . . .
        . . . . .                            . .
   ```

   - On a road map BFS would explore every town in every direction, while A* with straight-line distance mostly explores towns lying along the route.

   The trade-off
   - A* is optimal only when h is admissible, meaning it never overestimates the true remaining cost. Straight-line distance is admissible, because a real road is never shorter than a straight line.
   - If h overestimates, A* gets faster still but may return a path that is not the shortest. Greedy best-first search, which uses h alone and ignores g, is the extreme case — very fast and often not optimal.
   - Conclusion: a heuristic replaces exhaustive exploration with informed exploration. For route planning, games and robotics, a good path found in milliseconds is worth more than a guaranteed shortest path found in minutes.

3. **Compare and contrast the three fundamental paradigms of Machine Learning: Supervised Learning, Unsupervised Learning, and Reinforcement Learning.**

   Answer: The three differ in what data they learn from and what signal tells them whether they are right.

   | Point | Supervised | Unsupervised | Reinforcement |
   |---|---|---|---|
   | Training data | Labelled, input with the correct output | Unlabelled, input only | No fixed dataset, an environment |
   | Feedback | The correct answer for each example | None | A delayed reward or penalty |
   | Goal | Predict the label for new input | Find hidden structure | Learn a policy that maximises total reward |
   | Main tasks | Classification, regression | Clustering, association, dimensionality reduction | Sequential decision making |
   | Algorithms | Linear and logistic regression, decision tree, SVM, KNN, random forest | K-means, hierarchical clustering, DBSCAN, Apriori, PCA | Q-learning, SARSA, Deep Q-Network |
   | Example | Spam detection, house price prediction | Customer segmentation, market-basket analysis | Game playing, robot walking, self-driving |

   Short descriptions
   - Supervised learning is like studying with an answer key. The model sees the input and the correct output, measures its error and adjusts until the error is small. It is highly accurate but needs labelled data, which is expensive to produce.
   - Unsupervised learning gets only the inputs and must find patterns on its own, such as grouping similar customers. There is no single correct answer, so it is less accurate but handles large, complex datasets.
   - Reinforcement learning has an agent that takes an action in an environment, moves to a new state and receives a reward. It learns by trial and error over many episodes, and must balance exploration against exploitation. The reward is often delayed, which makes credit assignment the hard part.

   ```
   Supervised    : input -> model -> prediction, compared with the given label
   Unsupervised  : input -> model -> groups or structure, no label to compare
   Reinforcement : state -> agent -> action -> environment -> reward -> repeat
   ```

## Software Engineering (2)

1. **Assume a banking application wants to add a fingerprint system for their App. Write one functional requirement and one security requirement.**

   Answer: A functional requirement says what the system must do. A security requirement is a non-functional requirement that says how the system must protect itself and its data.

   Functional requirement
   - FR-01: The app shall let a registered customer log in with a fingerprint stored on the device, and shall open the account dashboard within 3 seconds of a successful match. After 3 failed attempts it shall fall back to PIN login and lock fingerprint login for 30 minutes.

   Security requirement
   - SR-01: The app shall never store, transmit or log the raw fingerprint image. Matching shall run inside the device's secure hardware, the Android Keystore or the iOS Secure Enclave, and only a pass-or-fail result with a signed token shall reach the app. The token shall travel over TLS 1.2 or higher and shall expire within 5 minutes.

   Why they are written this way
   - Both are testable. A tester can measure the 3 seconds, the 3 attempts and the lockout, and can check that no image leaves the device.
   - The security requirement states a control rather than a feature, and follows the rule that biometric data must never leave the device.
   - A vague line such as "the app should be secure" cannot be tested, so a good requirement always carries a measurable threshold.

2. **What is Version Control (e.g., Git)? Explain the specific difference between "Committing" code and "Pushing" code.**

   Answer: A version control system records every change made to a set of files, so any old version can be brought back and several people can work on the same project without overwriting each other.

   What it gives a team
   - Full history of who changed what and when, with a message explaining why.
   - The ability to return to any earlier working version.
   - Branching, so a feature is built without breaking the main code and then merged.
   - Git is distributed, so every developer holds a complete copy of the repository and most work needs no network.

   Commit and push
   ```
   Working Directory --git add--> Staging Area --git commit--> Local Repository
                                                                     |
                                                                 git push
                                                                     v
                                                            Remote Repository
                                                              (GitHub / GitLab)
   ```

   | Point | git commit | git push |
   |---|---|---|
   | Where the change lands | Local repository, on your own machine | Remote repository on the server |
   | Internet needed | No | Yes |
   | Who can see it | Only you | The whole team |
   | Undo | Easy, reset or amend | Hard, the history is already shared |
   | Scope | Saves one snapshot with a message | Uploads all unpushed commits |

   - Committing is a checkpoint in your own copy of the work, so you can commit ten times on a plane with no network.
   - Pushing publishes those checkpoints to the shared server so teammates can pull them.
   - Every push sends commits, but a commit does nothing for the team until it is pushed.

## Object-Oriented Programming (2)

1. **Explain the concept of Inheritance in Object-Oriented Programming. Name and briefly describe three common types of inheritance used in OOP.**

   Answer: Inheritance lets a new class take the properties and methods of an existing class. The existing class is the parent, base or super class, and the new one is the child, derived or sub class. It models an is-a relationship, since a Car is a Vehicle.

   Why it is used
   - Code reuse — common code is written once in the parent and shared by every child.
   - Extensibility — a child adds its own members without touching the parent.
   - It enables runtime polymorphism, because a child object can be held in a parent reference and can override parent behaviour.

   Three common types

   Single inheritance — one child derives from one parent.
   ```
   Vehicle
      |
     Car
   ```
   - Car gets `start()` and `stop()` from Vehicle and adds `openBoot()`.

   Multilevel inheritance — a child becomes the parent of another class, forming a chain.
   ```
   Vehicle  ->  Car  ->  SportsCar
   ```
   - SportsCar inherits from Car, which inherits from Vehicle, so it holds the members of both.

   Hierarchical inheritance — several children derive from one parent.
   ```
        Vehicle
        /  |   \
      Car Bus  Truck
   ```
   - All three share Vehicle's code and each adds its own behaviour.

   ```java
   class Vehicle { void start() { System.out.println("Vehicle starts"); } }
   class Car extends Vehicle { void openBoot() { System.out.println("Boot opened"); } }
   ```

   - Multiple inheritance, where one child has two parents, is supported by C++ but not by Java classes, because of the ambiguity known as the diamond problem. Java achieves it through interfaces instead. Hybrid inheritance mixes these types.

2. **What is Polymorphism? Discuss about different types of Polymorphism with example?**

   Answer: Polymorphism means "many forms". It lets one entity behave differently depending on the object or the arguments. It is one of the four pillars of OOP with encapsulation, inheritance and abstraction.

   Compile-time polymorphism, also called static polymorphism
   - Achieved by method overloading, where several methods share a name but differ in the number or type of parameters. The compiler picks the right one from the arguments, which is early binding.

   ```java
   class Helper {
       static int    Multiply(int a, int b)       { return a * b; }
       static double Multiply(double a, double b) { return a * b; }
   }
   // Multiply(2, 4) uses the int version, Multiply(5.5, 6.3) the double version
   ```

   Runtime polymorphism, also called dynamic polymorphism
   - Achieved by method overriding, where a child class gives its own version of a parent method. Which version runs is decided at runtime from the actual object, which is late binding.

   ```java
   class Shape  { void draw() { System.out.println("Drawing a shape"); } }
   class Circle extends Shape { void draw() { System.out.println("Drawing a circle"); } }

   Shape s = new Circle();
   s.draw();          // prints "Drawing a circle", decided at runtime
   ```

   | Point | Compile-time | Runtime |
   |---|---|---|
   | Achieved by | Method overloading | Method overriding |
   | Binding | Early, at compile time | Late, at run time |
   | Inheritance needed | No | Yes |
   | Speed | Faster | Slightly slower, uses a virtual table |

   - Operator overloading in C++ is another example of the compile-time kind.
   - Why it matters: one line such as `for (Shape s : shapes) s.draw();` works for every shape today and for any new shape added tomorrow, without changing that loop.

## Digital Logic Design (1)

1. **What is a Universal Gate? Prove that the NAND Gate is a Universal Gate.**

   Answer: A universal gate is a logic gate that can build every other logic gate on its own. NAND and NOR are the two universal gates. Since a whole circuit can be made from one gate type, manufacturing is simpler and cheaper, which is why NAND is the basic building block of most ICs.

   NAND truth table — the output is 0 only when both inputs are 1.
   ```
   A  B | A NAND B
   -----+---------
   0  0 |    1
   0  1 |    1
   1  0 |    1
   1  1 |    0
   ```

   Proof — building the three basic gates from NAND only

   NOT gate, using 1 NAND — tie both inputs together.
   ```
   A ----+----|\
             | )o---- Y = (A . A)' = A'
   A ----+----|/
   ```
   - By the idempotent law A · A = A, so (A · A)' = A'.

   AND gate, using 2 NAND — a NAND followed by a NAND acting as NOT.
   ```
   A ---|\                 |\
        | )o---- (A.B)' ---| )o---- Y = ((A.B)')' = A . B
   B ---|/                 |/
   ```
   - The double negation cancels and leaves A · B.

   OR gate, using 3 NAND — invert both inputs first, then NAND them.
   ```
   A ---|\o--- A'  ---|\
                      | )o---- Y = (A' . B')' = A + B
   B ---|\o--- B'  ---|/
   ```
   - By De Morgan's law (A' · B')' = A + B.

   ```
   Gate counts:  NOT = 1 NAND    AND = 2 NAND    OR = 3 NAND
                 NOR = 4 NAND    XOR = 4 NAND
   ```

   - NOT, AND and OR can all be built from NAND alone, and every Boolean function can be written with NOT, AND and OR. Therefore every Boolean function can be built from NAND gates only, so NAND is a universal gate. Proved.

## Operating System (1)

1. **What is Multithreading programming? Why is multithreading used in programming?**

   Answer: A thread is the smallest unit of execution inside a process, and it is often called a lightweight process. Multithreading means one process runs several threads at the same time. They share the code, data and open files of the process, while each keeps its own stack, registers and program counter.

   ```
   Single-threaded process        Multi-threaded process

   +-------------------+          +---------------------------+
   | code  data  files |          | code    data    files     |
   +-------------------+          +---------------------------+
   | registers | stack |          | reg|stack  reg|stack  ... |
   +-------------------+          +---------------------------+
   |      thread       |          | thread1  thread2  thread3 |
   +-------------------+          +---------------------------+
   ```

   Why it is used
   - Responsiveness: a long job runs on a background thread while the interface thread keeps answering the user, so a word processor can save while the user types.
   - Use of multi-core CPUs: threads run truly in parallel on different cores, so the work finishes sooner. A single-threaded program uses only one core.
   - Resource sharing: threads of one process share memory by default, so passing data costs nothing. Two separate processes would need IPC such as pipes or shared memory.
   - Economy: creating a thread is far cheaper than creating a process, and switching between two threads of one process is faster because the memory map does not change.
   - Throughput: a web server gives each request its own thread instead of serving them one after another.

   Problems it brings
   - Race conditions when two threads write the same data, so mutexes or semaphores are needed.
   - Deadlock if two threads each hold one lock and wait for the other.
   - Harder debugging, since the bug depends on timing and may not repeat.
   - One thread crashing can bring the whole process down, since the address space is shared.

   - Examples: a browser with one thread per tab, a media player decoding audio and video separately, and a database server handling many connections at once.
