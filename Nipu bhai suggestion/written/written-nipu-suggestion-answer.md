<!-- TOC START -->
**Table of Contents** — 12 topics · 54 questions

| # | Topic | Questions |
|---|---|---|
| 1 | [Data Structures (8)](#data-structures-8) | 8 |
| 2 | [Programming & Problem Solving (8)](#programming--problem-solving-8) | 8 |
| 3 | [Algorithms (7)](#algorithms-7) | 7 |
| 4 | [Database (DBMS & SQL) (7)](#database-dbms--sql-7) | 7 |
| 5 | [Computer Networks (6)](#computer-networks-6) | 6 |
| 6 | [Computer Network Security (5)](#computer-network-security-5) | 5 |
| 7 | [Software Engineering (4)](#software-engineering-4) | 4 |
| 8 | [Object-Oriented Programming (3)](#object-oriented-programming-3) | 3 |
| 9 | [AI & Machine Learning (3)](#ai--machine-learning-3) | 3 |
| 10 | [Digital Logic Design (1)](#digital-logic-design-1) | 1 |
| 11 | [Operating System (1)](#operating-system-1) | 1 |
| 12 | [Mathematics (1)](#mathematics-1) | 1 |

<!-- TOC END -->

---

Model answers for: Cloud IT Online Batch 13/14 — Assignment for written exam.

---

## Data Structures (8)

1. **In a B+ tree, each node can have a maximum of 4 child pointers (order m = 4). From height 0 to height 2 (where height 0 is the root), what is the maximum number of keys that can be stored across all nodes in the tree?**

   Answer: In a B+ tree of order m, a node holds at most m child pointers and at most m − 1 keys. Here m = 4, so every node holds at most 3 keys and has at most 4 children.

   Maximum number of nodes at each level
   - A level is filled to the maximum when every node above it has all 4 children.
   - Nodes at height h = 4^h.

   ```
   height 0 (root)  :  4^0 =  1 node   x 3 keys =  3 keys
   height 1         :  4^1 =  4 nodes  x 3 keys = 12 keys
   height 2 (leaf)  :  4^2 = 16 nodes  x 3 keys = 48 keys
                                        ----------------
                                  TOTAL            63 keys
   ```

   - Answer: 63 keys.
   - General formula for heights 0 to h: keys = (m − 1) × (m^(h+1) − 1) / (m − 1) = m^(h+1) − 1 = 4³ − 1 = 63.

2. **You have two stacks. Explain the logic required to implement a Queue (FIFO) using only these two stacks.**

   Answer: A stack is LIFO and a queue is FIFO. Reversing a stack once into a second stack turns the order around, and that is the whole trick. Use two stacks, `inStack` for arriving elements and `outStack` for leaving elements.

   ```
   enqueue(5)        dequeue()
   inStack  outStack       inStack  outStack
   | 5 |    |   |          |   |    | 1 |  <- top, pops first
   | 3 |    |   |   pour   |   |    | 3 |
   | 1 |    |   |  ----->  |   |    | 5 |
   ```

   Logic
   - enqueue(x): push x onto `inStack`. Always O(1).
   - dequeue(): if `outStack` is empty, pop every element from `inStack` and push it into `outStack`, which reverses the order. Then pop from `outStack`.
   - If `outStack` is not empty, pop from it directly — never pour again while it still has elements, or the order breaks.
   - If both stacks are empty, the queue is empty.

   Why it works
   - The first element pushed sits at the bottom of `inStack`. After pouring, it sits at the top of `outStack`, so it leaves first — exactly FIFO.

   Complexity
   - enqueue: O(1). dequeue: O(n) in the worst case, but O(1) amortised, because each element is moved from `inStack` to `outStack` exactly once in its lifetime.

3. **Problem solved more efficiently in adjacency list representation then adjacency matrix representation and problem solved more effective in adjacency matrix adjacency list.**

   Answer: The two representations store the same graph but answer different questions cheaply. For V vertices and E edges, a list uses O(V + E) space and a matrix uses O(V²).

   | Point | Adjacency list | Adjacency matrix |
   |---|---|---|
   | Space | O(V + E) | O(V²) |
   | Check if edge (u, v) exists | O(degree of u) | O(1) |
   | Visit all neighbours of u | O(degree of u) | O(V) |
   | Add an edge | O(1) | O(1) |
   | Best for | Sparse graphs | Dense graphs |

   Problems that are faster with an adjacency list
   - BFS and DFS traversal — O(V + E) instead of O(V²), because only real neighbours are visited.
   - Dijkstra with a min-heap — O((V + E) log V).
   - Topological sort, connected components, cycle detection, Kruskal's MST — all scan edges, and a list stores only the edges that exist.
   - Any large sparse graph such as a road map or a social network, where E is far smaller than V².

   Problems that are faster with an adjacency matrix
   - Answering "is there an edge between u and v?" repeatedly — O(1) lookup.
   - Floyd-Warshall all-pairs shortest path — O(V³) and it naturally works on a matrix.
   - Counting paths of length k, using matrix multiplication A^k.
   - Building the complement of a graph, or checking whether a graph is complete.
   - Dense graphs, where E is close to V², so the matrix wastes no space.

4. **Consider a hash table of size 13 strong entities with integer keys. Suppose the hash function is h(k) = k mod 13. Insert in the given order entries with keys 10, 3, 6, 16, 17, 19, 10, 3, 6, 16, 17, 19 into the hash table using linear probing to resolve collisions. Show all the work.**

   Answer: Table size = 13, so slots are 0 to 12. h(k) = k mod 13. Linear probing means that if the home slot is busy, try the next slot, wrapping around: (h(k) + i) mod 13 for i = 1, 2, 3, …

   Home slots
   ```
   h(10) = 10 mod 13 = 10        h(16) = 16 mod 13 = 3
   h(3)  =  3 mod 13 =  3        h(17) = 17 mod 13 = 4
   h(6)  =  6 mod 13 =  6        h(19) = 19 mod 13 = 6
   ```

   Insertion, step by step

   | # | Key | Home | Probe sequence | Placed at |
   |---|---|---|---|---|
   | 1 | 10 | 10 | 10 free | 10 |
   | 2 | 3 | 3 | 3 free | 3 |
   | 3 | 6 | 6 | 6 free | 6 |
   | 4 | 16 | 3 | 3 busy → 4 free | 4 |
   | 5 | 17 | 4 | 4 busy → 5 free | 5 |
   | 6 | 19 | 6 | 6 busy → 7 free | 7 |
   | 7 | 10 | 10 | 10 busy → 11 free | 11 |
   | 8 | 3 | 3 | 3,4,5,6,7 busy → 8 free | 8 |
   | 9 | 6 | 6 | 6,7,8 busy → 9 free | 9 |
   | 10 | 16 | 3 | 3…11 busy → 12 free | 12 |
   | 11 | 17 | 4 | 4…12 busy → wrap to 0 free | 0 |
   | 12 | 19 | 6 | 6…12, 0 busy → 1 free | 1 |

   Final table
   ```
   slot :  0   1   2   3   4   5   6   7   8   9  10  11  12
   key  : 17  19  --   3  16  17   6  19   3   6  10  10  16
   ```

   - 12 of the 13 slots are filled, so the load factor is 12/13 ≈ 0.92.
   - The long probe sequences at the end show `primary clustering`: one long run of filled slots grows and makes every later insertion slower. This is the main weakness of linear probing, and quadratic probing or double hashing is used to avoid it.
   - Note: the key list repeats every key once. A hash table used as a set would reject the duplicates; here they are inserted as separate entries, as the question asks.

5. **Given an adjacency list representation for a complete binary tree on 7 vertices, give the equivalent adjacency matrix representation. Assume that vertices are numbered from 1 to 7 as in a binary heap.**

   Answer: In binary-heap numbering the children of node i are 2i and 2i + 1, so the tree is fixed.

   ```
              1
            /   \
           2     3
          / \   / \
         4   5 6   7
   ```

   Edges: (1,2), (1,3), (2,4), (2,5), (3,6), (3,7) — 6 edges for 7 vertices.

   Adjacency list
   ```
   1 -> 2, 3
   2 -> 1, 4, 5
   3 -> 1, 6, 7
   4 -> 2
   5 -> 2
   6 -> 3
   7 -> 3
   ```

   Adjacency matrix (undirected, so it is symmetric and the diagonal is 0)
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

   - A[i][j] = 1 means an edge exists between i and j.
   - There are 12 ones in the matrix — each of the 6 edges is stored twice because the graph is undirected.
   - The matrix needs 7 × 7 = 49 cells for only 6 edges, which shows why a tree, being a sparse graph, is normally stored as a list.

6. **Linked list, doubly linked list and circular linked list explains with diagram.**

   Answer: A linked list stores elements in separate nodes, each holding data and a pointer to the next node. Unlike an array, the nodes need not be next to each other in memory, so insertion and deletion need no shifting.

   Singly linked list — each node points only forward, and the last node points to NULL.
   ```
   head
    |
    v
   +----+----+   +----+----+   +----+------+
   | 10 |  *-|-->| 20 |  *-|-->| 30 | NULL |
   +----+----+   +----+----+   +----+------+
    data next
   ```

   Doubly linked list — each node has a `prev` pointer as well, so the list can be walked in both directions.
   ```
         head                                    tail
          |                                        |
          v                                        v
   +------+----+----+   +----+----+----+   +----+----+------+
   | NULL | 10 |  *-|-->| *  | 20 |  *-|-->| *  | 30 | NULL |
   +------+----+----+<--|----+----+----+<--|----+----+------+
     prev  data next
   ```

   Circular linked list — the last node points back to the first instead of NULL, so traversal never ends.
   ```
        +----+----+   +----+----+   +----+----+
    +-->| 10 |  *-|-->| 20 |  *-|-->| 30 |  *-|--+
    |   +----+----+   +----+----+   +----+----+  |
    +--------------------------------------------+
   ```

   | Point | Singly | Doubly | Circular |
   |---|---|---|---|
   | Pointers per node | 1 (next) | 2 (prev, next) | 1 or 2 |
   | Traversal | Forward only | Both directions | Endless loop |
   | Extra memory | Least | One extra pointer per node | Same as singly |
   | Delete a given node | Needs the previous node | O(1), `prev` is known | Needs the previous node |
   | Typical use | Stack, simple list | Browser back/forward, LRU cache, undo | Round-robin CPU scheduling, music playlist |

7. **Difference between Stack and Queue. Write about 2 problems solved by stack and queue.**

   Answer: Both are linear data structures, but they differ in which element is removed first.

   | Point | Stack | Queue |
   |---|---|---|
   | Order | LIFO — Last In, First Out | FIFO — First In, First Out |
   | Ends used | One end only (top) | Two ends — rear to insert, front to remove |
   | Operations | push, pop, peek | enqueue, dequeue, front |
   | Insert / delete side | Insert and delete at the same end | Insert at rear, delete at front |
   | Real-life picture | A pile of plates | A queue at a ticket counter |
   | Overflow check | top == size − 1 | rear == size − 1 |

   Two problems solved by a stack
   - Balanced parentheses checking — push every opening bracket, and on a closing bracket pop and match. If the stack is empty at the end, the expression is balanced. Compilers use this for syntax checking.
   - Function call management and recursion — the call stack stores the return address and local variables of each call, and undo in an editor and browser back both use the same LIFO idea. Infix to postfix conversion also uses a stack.

   Two problems solved by a queue
   - Breadth First Search — the queue holds the frontier of vertices, which is what gives BFS its level-by-level order and its shortest path in an unweighted graph.
   - CPU and printer scheduling — processes or print jobs are served in arrival order. Round Robin scheduling and any producer-consumer buffer use the same FIFO idea.

8. **What is Hash function? Describe it.**

   Answer: A hash function takes a key of any size and converts it into a fixed-size integer, called the hash value, which is used as an index into an array called a hash table.

   ```
   index = h(key)

   key "Rahim" --> h() --> 7 --> table[7]
   ```

   - Because the position is computed instead of searched for, insert, delete and search take O(1) on average, no matter how many items are stored.

   Properties of a good hash function
   - Fast to compute, and deterministic — the same key always gives the same index.
   - Spreads keys uniformly over all slots, so no slot becomes crowded.
   - Uses every part of the key, so similar keys do not land together.

   Common methods of building one
   - Division method: h(k) = k mod m, where m is a prime not close to a power of 2.
   - Mid-square method: square the key and take the middle digits.
   - Folding method: split the key into equal parts, add them, then take mod m.

   Collision
   - When two different keys give the same index, it is called a collision. Collisions cannot be avoided, only resolved.
   - Separate chaining keeps a linked list at each slot; open addressing (linear probing, quadratic probing, double hashing) looks for another free slot.

   Uses
   - Hash tables in databases and compilers (symbol table), password storage and digital signatures (SHA-256), file integrity checks, and caches.

## Programming & Problem Solving (8)

1. **Draw or describe a Flowchart to determine the largest of three distinct numbers (A, B, C).**

   Answer: The logic compares A with B first, then compares the winner with C. Two comparisons are enough for three distinct numbers.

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
   - If A > B, then A is the bigger of the first two, so only A and C need comparing. Otherwise B is the bigger, so B and C are compared.
   - The numbers are said to be distinct, so equality cases are not handled. If they could be equal, `>=` would be used.

2. **Write a function to find the smallest element from an array.**

   Answer: Assume the first element is the smallest, then scan the rest once and replace the answer whenever a smaller value is found.

   ```c
   #include <stdio.h>

   int findSmallest(int arr[], int n) {
       int min = arr[0];                 /* assume the first is smallest */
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

   - Time complexity O(n), space complexity O(1), and exactly n − 1 comparisons are made.
   - The array must have at least one element, so the caller should check n > 0 before the call.
   - Starting from `min = arr[0]` rather than from 0 is important, because all values could be negative.

3. **Given two integers A and B as input, write a program to compute the least common multiple (LCM) of A and B.**

   Answer: The shortest way uses the relation LCM(a, b) × GCD(a, b) = a × b. The GCD is found by the Euclidean algorithm, so the LCM is one division away.

   ```c
   #include <stdio.h>

   int gcd(int a, int b) {              /* Euclidean algorithm */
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
       int lcm = (a / gcd(a, b)) * b;   /* divide first, avoids overflow */
       printf("LCM = %d\n", lcm);
       return 0;
   }
   ```

   Worked example, a = 12 and b = 18
   ```
   gcd(12,18): 12 % 18 = 12 -> gcd(18,12)
               18 % 12 =  6 -> gcd(12,6)
               12 %  6 =  0 -> gcd(6,0) = 6
   LCM = (12 / 6) * 18 = 2 * 18 = 36
   ```

   - Time complexity O(log(min(a, b))), which is the cost of the Euclidean algorithm.
   - `(a / gcd) * b` is written instead of `(a * b) / gcd` because the product a × b can overflow for large values.

4. **Write a code in C/C++ that will output the 2nd largest number. (If N ≥ 1)**

   Answer: Keep two variables while scanning once — the largest so far and the second largest so far. Sorting is not needed, so the cost stays O(n).

   ```c
   #include <stdio.h>
   #include <limits.h>

   int main(void) {
       int n;
       scanf("%d", &n);
       int arr[100];
       for (int i = 0; i < n; i++)
           scanf("%d", &arr[i]);

       int first = INT_MIN, second = INT_MIN;
       for (int i = 0; i < n; i++) {
           if (arr[i] > first) {
               second = first;          /* old largest becomes 2nd */
               first  = arr[i];
           } else if (arr[i] > second && arr[i] != first) {
               second = arr[i];         /* new 2nd largest */
           }
       }

       if (second == INT_MIN)
           printf("No second largest element\n");
       else
           printf("Second largest = %d\n", second);
       return 0;
   }
   ```

   Dry run on 12, 35, 1, 10, 35
   ```
   12 -> first=12, second=INT_MIN
   35 -> first=35, second=12
    1 -> no change
   10 -> no change (10 < first, and 10 < second)
   35 -> equal to first, so the != first check skips it
   Output: Second largest = 12
   ```

   - The condition `arr[i] != first` stops a repeated maximum from also becoming the second largest.
   - If N = 1, or if every element is the same, there is no second largest, and the program prints a message instead of a wrong number.

5. **Write a Program Prime number print from 1 to n.**

   Answer: A prime number is a number greater than 1 that has no divisor other than 1 and itself. Checking divisors only up to √i is enough, because a larger factor always has a matching smaller one.

   ```c
   #include <stdio.h>

   int main(void) {
       int n;
       scanf("%d", &n);
       printf("Prime numbers from 1 to %d:\n", n);

       for (int i = 2; i <= n; i++) {
           int isPrime = 1;
           for (int j = 2; j * j <= i; j++) {   /* j <= sqrt(i) */
               if (i % j == 0) {
                   isPrime = 0;
                   break;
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
   Input : 20
   Output: 2 3 5 7 11 13 17 19
   ```

   - The loop starts at 2 because 1 is not a prime number.
   - `j * j <= i` is used instead of `j <= sqrt(i)` to avoid a floating-point call inside the loop.
   - Time complexity is O(n√n). For a large n, the Sieve of Eratosthenes is better at O(n log log n).

6. **Write a Program Floyd's triangle n=5:**

   ```text
   1
   0 1
   1 0 1
   0 1 0 1
   1 0 1 0 1
   ```

   Answer: The pattern asked for is the 0-1 triangle. Row i has i numbers, and the value alternates: a cell is 1 when (row + column) is even, otherwise 0. So every row starts with 1 for an odd row and 0 for an even row.

   ```c
   #include <stdio.h>

   int main(void) {
       int n = 5;
       for (int i = 1; i <= n; i++) {        /* row */
           for (int j = 1; j <= i; j++) {    /* column */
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

   - Note: the classic Floyd's triangle prints consecutive natural numbers (1 / 2 3 / 4 5 6 / …). The triangle printed in the question is the 0-1 variant, so that is what the program produces.
   - For the classic version, keep a counter starting at 1 and print `num++` inside the inner loop.

7. **Write a C Program Find sum of the series:**

   ```text
   1+2+4+7+11+…….+N
   ```

   Answer: Look at the differences first — 2−1 = 1, 4−2 = 2, 7−4 = 3, 11−7 = 4. The gap grows by one each time, so the nth term is

   ```
   T(n) = 1 + (1 + 2 + 3 + ... + (n-1))
        = 1 + n(n-1)/2
   ```

   ```c
   #include <stdio.h>

   int main(void) {
       int n, term = 1, sum = 0;
       scanf("%d", &n);                      /* n = how many terms */

       for (int i = 1; i <= n; i++) {
           printf("%d ", term);
           sum += term;
           term += i;                        /* gap grows: +1, +2, +3, ... */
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

   - Check by formula: T(5) = 1 + 5×4/2 = 11, which matches.
   - Closed form for the sum of n terms: S(n) = n + (n³ − n)/6. For n = 5, S = 5 + 120/6 = 25. ✓

8. **Output find out from recursion:**

   ```c
   #include <stdio.h>

   void fun(int x) {
     if(x < 0) return;
     printf("%d\n", x--);
     fun(--x);
     printf("%d\n", x);
   }

   int main() {
     fun(5);
     return 0;
   }
   ```

   Answer: Two points decide the output. `printf("%d\n", x--)` prints the current x and then decreases it, and `fun(--x)` decreases x first and then passes the new value. So each call drops x by 2 before recursing.

   Trace
   ```
   fun(5): print 5, x becomes 4
           --x -> x = 3, call fun(3)
             fun(3): print 3, x becomes 2
                     --x -> x = 1, call fun(1)
                       fun(1): print 1, x becomes 0
                               --x -> x = -1, call fun(-1)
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

   - Each level prints twice — once on the way down and once on the way up — except the last call, which returns immediately because x < 0.
   - The printing on the way down gives 5, 3, 1 and the printing on the way up gives −1, 1, 3, so the output is symmetric around the base case.
   - `x` is a local copy in every call, so the value printed after the recursive call is that call's own x, not the child's.

## Algorithms (7)

1. **Compare BFS & DFS with examples.**

   Answer: Both visit every vertex of a graph exactly once, but they differ in the order. BFS explores level by level using a queue; DFS goes as deep as possible first using a stack or recursion.

   Example graph
   ```
        A
       / \
      B   C
     / \   \
    D   E   F
   ```

   - BFS from A: A, B, C, D, E, F — all neighbours of A first, then their neighbours.
   - DFS from A: A, B, D, E, C, F — go down the B branch fully, backtrack, then take C.

   | Point | BFS | DFS |
   |---|---|---|
   | Data structure | Queue (FIFO) | Stack (LIFO) or recursion |
   | Order | Level by level | Branch by branch, deepest first |
   | Space | O(V) — can hold a whole level | O(h), the height of the tree |
   | Shortest path | Gives the shortest path in an unweighted graph | Does not |
   | Time | O(V + E) | O(V + E) |
   | Risk | High memory on a wide graph | Stack overflow on a very deep graph |

   Where each is used
   - BFS: shortest path in an unweighted graph, finding friends within 2 hops in a social network, web crawling, peer-to-peer search, Ford-Fulkerson max flow.
   - DFS: cycle detection, topological sorting, finding connected and strongly connected components, solving mazes and puzzles by backtracking.

2. **Explain the time complexity of merge sort. Best, Average, Worst.**

   Answer: Merge sort is a divide-and-conquer algorithm. It splits the array into two halves, sorts each half recursively, then merges the two sorted halves into one.

   The recurrence
   ```
   T(n) = 2T(n/2) + O(n)

        2T(n/2)  -> sorting the two halves
        O(n)     -> merging them, every element is touched once
   ```

   - The array is halved until single elements remain, which takes log₂n levels.
   - Each level does O(n) work in total for merging.
   - So T(n) = O(n log n). By the Master Theorem, a = 2, b = 2, f(n) = n, and n^(log_b a) = n, so it is Case 2 and T(n) = Θ(n log n).

   ```
   level 0 :  n            -> n work
   level 1 :  n/2 + n/2    -> n work        log n levels
   level 2 :  4 x n/4      -> n work        x n work each
   ...                                      = n log n
   ```

   | Case | Complexity | Reason |
   |---|---|---|
   | Best | Ω(n log n) | The array is still split and merged fully |
   | Average | Θ(n log n) | Same |
   | Worst | O(n log n) | Same |

   - All three cases are the same because merge sort never looks at the data to decide how to split — it always cuts at the middle, so the input arrangement changes nothing.
   - Space complexity is O(n), because merging needs a temporary array. This is its main drawback against quick sort.
   - Merge sort is stable, and it is the standard choice for external sorting and for linked lists.

3. **Describe step-by-step how Binary Search locates a target value in a sorted array. Why does it fail if the array is unsorted?**

   Answer: Binary search repeatedly halves the search space. It compares the target with the middle element and throws away the half that cannot contain the target.

   Steps
   - Set `low = 0` and `high = n − 1`.
   - Compute `mid = low + (high − low) / 2`.
   - If `arr[mid] == target`, the element is found; return mid.
   - If `target < arr[mid]`, the target can only be on the left, so set `high = mid − 1`.
   - If `target > arr[mid]`, the target can only be on the right, so set `low = mid + 1`.
   - Repeat while `low <= high`. If the loop ends, the element is not present.

   Example — search 23 in `2, 5, 8, 12, 16, 23, 38, 56, 72, 91`
   ```
   low=0 high=9  mid=4  arr[4]=16 < 23  -> go right, low=5
   low=5 high=9  mid=7  arr[7]=56 > 23  -> go left,  high=6
   low=5 high=6  mid=5  arr[5]=23 = 23  -> FOUND at index 5
   ```

   - Only 3 comparisons for 10 elements. Time complexity is O(log n), space O(1) for the iterative version.
   - `mid = low + (high − low)/2` is used instead of `(low + high)/2` to avoid integer overflow on large indices.

   Why it fails on an unsorted array
   - The whole method rests on one assumption: everything left of mid is smaller and everything right of mid is larger. Only sorting guarantees that.
   - In an unsorted array, discarding half the elements after one comparison discards elements that were never checked, so the target can be thrown away while it is still present.
   - Example: searching 8 in `12, 5, 8, 2, 16`. mid = 8 by luck here, but searching 5 gives mid = arr[2] = 8, and since 5 < 8 the right half is dropped — yet 5 sits at index 1 on the left, so it is found only by accident, not by rule. With `16, 5, 8, 2, 12`, searching 16 compares 16 > 8, moves right, and never finds it although it is at index 0.
   - So on unsorted data the answer is unreliable — it may report "not found" for an element that exists. Linear search O(n) must be used instead, or the array must be sorted first at O(n log n).

4. **Explain the logic of "Bubble Sort". Why is it considered inefficient for large datasets compared to Merge Sort?**

   Answer: Bubble sort repeatedly walks through the array, compares each adjacent pair, and swaps them if they are in the wrong order. After each full pass the largest remaining element has "bubbled" to its correct position at the end.

   Logic
   - Compare arr[j] and arr[j+1]. If arr[j] > arr[j+1], swap them.
   - Repeat to the end of the unsorted part — one pass fixes one element.
   - After pass k, the last k elements are already sorted, so the next pass is one element shorter.
   - If a full pass makes no swap, the array is already sorted and the algorithm can stop early.

   Example — sort `5, 1, 4, 2`
   ```
   Pass 1: (5,1)swap -> 1,5,4,2   (5,4)swap -> 1,4,5,2   (5,2)swap -> 1,4,2,5
   Pass 2: (1,4)ok        (4,2)swap -> 1,2,4,5
   Pass 3: (1,2)ok        no swap -> sorted
   ```

   Why it is inefficient for large data
   - Bubble sort is O(n²) in the average and worst case, while merge sort is O(n log n) in all cases. The gap grows very fast: for n = 1,000,000, n² is 10¹² operations but n log n is about 2 × 10⁷ — roughly 50,000 times fewer.
   - It moves an element only one position per swap, so an element far from its place needs many swaps. Merge sort moves elements across large distances in a single merge.
   - It compares every adjacent pair repeatedly, so it does far more comparisons than needed.

   | Point | Bubble sort | Merge sort |
   |---|---|---|
   | Best case | O(n) with the early-exit check | O(n log n) |
   | Average / worst | O(n²) | O(n log n) |
   | Extra space | O(1), in place | O(n) |
   | Suitable for | Very small or nearly sorted data, teaching | Large datasets, external sorting |

   - Bubble sort is still useful when n is tiny or the data is almost sorted, because it is in place and needs no extra memory.

5. **How to Determine the weighted graph has negative cycle?**

   Answer: A negative cycle is a cycle whose edge weights add up to a negative number. Going round it again keeps lowering the path cost, so shortest paths become undefined. The standard detector is the Bellman-Ford algorithm.

   Bellman-Ford method
   - Set dist[source] = 0 and dist[v] = ∞ for every other vertex.
   - Relax every edge (u, v, w) exactly V − 1 times: if dist[u] + w < dist[v], set dist[v] = dist[u] + w.
   - After V − 1 passes, every shortest path is final, because a simple path has at most V − 1 edges.
   - Run one extra, V-th pass. If any edge can still be relaxed, a negative cycle exists.

   ```
   for i = 1 to V-1:
       for each edge (u, v, w):
           if dist[u] + w < dist[v]:
               dist[v] = dist[u] + w

   for each edge (u, v, w):                 // the V-th pass
       if dist[u] + w < dist[v]:
           report "negative cycle exists"
   ```

   - Time complexity O(V × E), space O(V).
   - To catch a cycle in any component, not just the one reachable from the source, add a virtual vertex with a 0-weight edge to every vertex and run from there.

   Other methods
   - Floyd-Warshall: run the all-pairs algorithm, then check the diagonal. If any dist[i][i] < 0, vertex i lies on a negative cycle. O(V³).
   - DFS-based detection also works but Bellman-Ford is the expected exam answer.
   - Note that Dijkstra cannot be used at all — it assumes non-negative weights and gives wrong results when any edge is negative.

6. **X is an integer stream of N numbers. You have to select 2 data P and Q such that A≤(P+Q)≤B. Write an algorithm / pseudocode / C program to find how many ways you can select P & The time complexity must be O(NlogN).**

   Answer: Checking every pair is O(N²), which is too slow. Sort the array once, then use the two-pointer technique twice. Counting pairs with sum ≤ B and subtracting pairs with sum ≤ A − 1 leaves exactly the pairs in the range [A, B].

   ```
   countPairs(X, N, A, B):
       sort(X)                                  // O(N log N)
       return atMost(X, N, B) - atMost(X, N, A-1)

   atMost(X, N, limit):                         // O(N)
       count = 0
       i = 0
       j = N - 1
       while i < j:
           if X[i] + X[j] <= limit:
               count = count + (j - i)          // all pairs (i, i+1..j) qualify
               i = i + 1
           else:
               j = j - 1
       return count
   ```

   ```c
   #include <stdio.h>
   #include <stdlib.h>

   int cmp(const void *a, const void *b) { return (*(int*)a - *(int*)b); }

   long atMost(int x[], int n, int limit) {
       long count = 0;
       int i = 0, j = n - 1;
       while (i < j) {
           if (x[i] + x[j] <= limit) { count += (j - i); i++; }
           else                      { j--; }
       }
       return count;
   }

   int main(void) {
       int n, A, B;
       scanf("%d %d %d", &n, &A, &B);
       int *x = malloc(n * sizeof(int));
       for (int i = 0; i < n; i++) scanf("%d", &x[i]);

       qsort(x, n, sizeof(int), cmp);
       printf("%ld\n", atMost(x, n, B) - atMost(x, n, A - 1));
       free(x);
       return 0;
   }
   ```

   Why `count += (j - i)` is correct
   - The array is sorted, so if X[i] + X[j] ≤ limit, then X[i] paired with every element between i+1 and j is also ≤ limit. That is j − i pairs, all counted in one step.

   Example — X = 1, 3, 5, 7 with A = 6 and B = 10
   ```
   pairs with sum <= 10 : (1,3)(1,5)(1,7)(3,5)(3,7) = 5
   pairs with sum <=  5 : (1,3)                      = 1
   answer = 5 - 1 = 4  ->  (1,5)=6  (1,7)=8  (3,5)=8  (3,7)=10
   (5,7)=12 is above B, and (1,3)=4 is below A, so both are excluded
   ```

   - Complexity: O(N log N) for the sort plus O(N) for each two-pointer scan, so O(N log N) overall, as required. Space is O(1) beyond the input.

7. **Solve Fibonacci series using dynamic programming.**

   Answer: Plain recursion recomputes the same values again and again — fib(5) calls fib(3) twice — giving O(2ⁿ) time. Dynamic programming stores each result once, which brings it down to O(n).

   ```
   Plain recursion, overlapping subproblems:

                  fib(5)
                /        \
            fib(4)        fib(3)     <- fib(3) computed twice
           /     \        /    \
       fib(3)  fib(2)  fib(2)  fib(1)
   ```

   Bottom-up (tabulation)
   ```c
   #include <stdio.h>

   long fib(int n) {
       if (n <= 1) return n;
       long dp[100];
       dp[0] = 0;
       dp[1] = 1;
       for (int i = 2; i <= n; i++)
           dp[i] = dp[i-1] + dp[i-2];     /* each value computed once */
       return dp[n];
   }

   int main(void) {
       for (int i = 0; i < 10; i++) printf("%ld ", fib(i));
       return 0;
   }
   /* Output: 0 1 1 2 3 5 8 13 21 34 */
   ```

   Space-optimised version — only the last two values are ever needed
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

   - The two DP properties are present: overlapping subproblems (the same fib(k) is needed many times) and optimal substructure (fib(n) is built from fib(n−1) and fib(n−2)).

## Database (DBMS & SQL) (7)

1. **Consider a concurrent transaction schedule involving two data items, X and Y.**

   * T1: Read(X), Write(X), Read(Y), Write(Y)
   * T2: Read(Y), Write(Y), Read(X), Write(X)

   **Describe how the standard 2PL protocol treats these transactions. Contrast with Strict 2PL.**

   Answer: Two-Phase Locking (2PL) is a concurrency control protocol that guarantees a conflict-serializable schedule. Every transaction runs in two phases and never takes a new lock after releasing its first one.

   ```
   number of
   locks held
        |      ____ growing ____
        |     /                 \  shrinking
        |    /                   \
        +-----------------------------> time
          phase 1        |       phase 2
        (acquire only)   |    (release only)
                      lock point
   ```

   How standard 2PL treats T1 and T2
   - T1 needs X then Y; T2 needs Y then X. T1 takes an exclusive lock on X and writes it. T2 takes an exclusive lock on Y and writes it.
   - T1 now asks for a lock on Y, which T2 holds, so T1 waits. T2 then asks for a lock on X, which T1 holds, so T2 waits.
   - Each is waiting for the other — this is a `deadlock`. 2PL guarantees serializability but does not prevent deadlock, so the DBMS must detect it with a wait-for graph and abort one transaction (the victim), then restart it.
   - Under 2PL a transaction may release a lock before it commits. If T1 released the lock on X after writing and then aborted, any transaction that had already read that value must also roll back — a `cascading rollback`. Reading uncommitted data this way is a `dirty read`.

   How Strict 2PL differs
   - Strict 2PL keeps all exclusive (write) locks until the transaction commits or aborts. The shrinking phase happens only at commit time.
   - Rigorous 2PL holds both shared and exclusive locks until commit.

   | Point | Basic 2PL | Strict 2PL |
   |---|---|---|
   | When write locks are released | Any time in the shrinking phase | Only at commit or abort |
   | Serializable | Yes | Yes |
   | Deadlock possible | Yes | Yes |
   | Cascading rollback | Possible | Not possible |
   | Recoverable schedule | Not guaranteed | Guaranteed |
   | Concurrency | Higher | Slightly lower, locks held longer |

   - For T1 and T2 the deadlock happens under both versions, because the conflict is in the lock request order, not in the release policy. Strict 2PL only removes the cascading-rollback problem. Most commercial systems use Strict or Rigorous 2PL for exactly that reason.

2. **You are designing a database for a Library. Explain the relationship between a "Book" table and a "Borrower" table. Is it 1-to-1, 1-to-Many, or Many-to-Many? Justify your answer.**

   Answer: The relationship is `Many-to-Many (M:N)`.

   Justification
   - One borrower can borrow many books over time — a member takes out several books this month and more next month.
   - One book (the same title) can be borrowed by many different borrowers over time — one after another.
   - Since both sides are "many", the relationship is many-to-many.

   How it is implemented
   - A relational database cannot store an M:N relationship directly, so a third table, called a `junction` or `bridge` table, is created. Here it is `Borrows` (or Loan/Issue).
   - The junction table holds the primary key of each side as foreign keys, plus the attributes that belong to the relationship itself — issue date, due date, return date, fine.

   ```mermaid
   erDiagram
       BOOK ||--o{ BORROWS : "is issued in"
       BORROWER ||--o{ BORROWS : "makes"
       BOOK {
           int book_id PK
           string title
           string author
           string isbn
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
           date return_date
       }
   ```

   - The M:N relation becomes two 1:M relations — Book to Borrows, and Borrower to Borrows.
   - A useful distinction: if the library tracks each physical copy separately, then Book (title) to Copy is 1:M, and the loan is really between Copy and Borrower. At any single moment one copy is with at most one borrower, but over time it is still many-to-many.

3. **Assuming an Employees table with the structure: employee_id, employee_name, department_id, and salary.**
   **a. To find the total number of employees in each department.**
   **b. To calculate the average salary across all employees in the organization.**

   Answer: The table is Employees(employee_id, employee_name, department_id, salary).

   a. Total number of employees in each department
   ```sql
   SELECT department_id,
          COUNT(*) AS total_employees
   FROM Employees
   GROUP BY department_id;
   ```

   - `GROUP BY department_id` puts all rows of one department into a single group, and `COUNT(*)` counts the rows in each group.
   - `COUNT(*)` counts every row; `COUNT(employee_id)` would skip NULL ids, which cannot happen for a primary key, so both give the same result here.
   - To show the department name as well, join with the Departments table and group by both columns.

   b. Average salary across all employees in the organization
   ```sql
   SELECT AVG(salary) AS average_salary
   FROM Employees;
   ```

   - There is no GROUP BY, so the whole table is one group and a single row is returned.
   - `AVG` ignores NULL salaries. To treat them as zero, use `AVG(COALESCE(salary, 0))`.

   Sample output
   ```
   (a) department_id | total_employees        (b) average_salary
       -------------+----------------            --------------
                 10 |              5                   45200.00
                 20 |              8
                 30 |              3
   ```

4. **Suppose that we have a relational database with the following tables. Underlined attributes represent primary keys:**

   * Movies (mid, title, year)
   * People (pid, name)
   * Genres (gid, genre)
   * HasRole (pid, mid, role)
   * HasGenre (gid, mid)

   **Write an SQL query to return the number of movies that are romantic comedies.**

   Answer: A romantic comedy is a movie that has both the genre 'Romance' and the genre 'Comedy'. A movie must appear with both genres, so one row of HasGenre is not enough — the two genre rows must be combined and then counted per movie.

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
   - The join links each movie to its genre names.
   - `WHERE ... IN ('Romance','Comedy')` keeps only the two genres of interest.
   - `GROUP BY hg.mid` collects all matching genre rows of one movie.
   - `HAVING COUNT(DISTINCT g.genre) = 2` keeps only movies that have both genres, not just one.
   - The outer `COUNT(*)` counts how many such movies there are.

   Alternative with a self-join, same result
   ```sql
   SELECT COUNT(DISTINCT h1.mid) AS romantic_comedies
   FROM HasGenre h1
   JOIN Genres g1 ON g1.gid = h1.gid AND g1.genre = 'Romance'
   JOIN HasGenre h2 ON h2.mid = h1.mid
   JOIN Genres g2 ON g2.gid = h2.gid AND g2.genre = 'Comedy';
   ```

   - `DISTINCT` inside COUNT is needed in the second version, because a movie could match more than once if the data has duplicate rows.

5. **What is the full meaning of SQL? List of the aggregate function. Write SQL Query of a table and its output.**

   Answer: SQL stands for `Structured Query Language`. It is the standard language for storing, retrieving and managing data in a relational database.

   Its main parts
   - DDL — CREATE, ALTER, DROP, TRUNCATE (defines the structure).
   - DML — INSERT, UPDATE, DELETE (changes the data).
   - DQL — SELECT (reads the data).
   - DCL — GRANT, REVOKE (permissions).
   - TCL — COMMIT, ROLLBACK, SAVEPOINT (transactions).

   Aggregate functions — they take many rows and return one value
   - COUNT() — number of rows.
   - SUM() — total of a numeric column.
   - AVG() — average of a numeric column.
   - MAX() — largest value.
   - MIN() — smallest value.
   - All of them except COUNT(*) ignore NULL values.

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
   HAVING AVG(salary) > 42000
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

   - WHERE filters rows before grouping; HAVING filters groups after aggregation. An aggregate function can never appear in WHERE.

6. **Draw the ER diagram of the Library management system.**

   Answer: The main entities are Member, Book, Author, Publisher and Staff. The loan between a member and a book is a many-to-many relationship, so it becomes its own table.

   ```mermaid
   erDiagram
       MEMBER ||--o{ LOAN : borrows
       BOOK ||--o{ LOAN : "is issued in"
       BOOK }o--|| PUBLISHER : "published by"
       BOOK }o--o{ AUTHOR : "written by"
       LOAN ||--o| FINE : incurs
       STAFF ||--o{ LOAN : issues

       MEMBER {
           int member_id PK
           string name
           string phone
           date membership_date
       }
       BOOK {
           int book_id PK
           string title
           string isbn
           int publisher_id FK
           int copies_available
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
           int staff_id FK
           date issue_date
           date due_date
           date return_date
       }
       FINE {
           int fine_id PK
           int loan_id FK
           decimal amount
           string status
       }
   ```

   Relationships explained
   - Member to Loan is 1:M — one member can have many loans.
   - Book to Loan is 1:M — one book is issued many times over the years.
   - Member to Book is therefore M:N, and LOAN is the junction table that resolves it.
   - Book to Publisher is M:1 — one publisher publishes many books.
   - Book to Author is M:N — a book can have several authors and an author writes several books, so a Book_Author bridge table is needed.
   - Loan to Fine is 1:0..1 — a fine exists only if the book is returned late.

7. **Discuss about different types of relations in DBMS.**

   Answer: A relationship shows how rows of one table are linked to rows of another. The type is decided by how many rows on each side can take part. This is called the `cardinality` of the relationship.

   One-to-One (1:1)
   - One row in table A matches exactly one row in table B, and the reverse is also true.
   - Example: one Employee has one Passport; one Person has one NID.
   - Implemented by putting a foreign key with a UNIQUE constraint on either side. Often used to split rarely used or sensitive columns into a separate table.

   One-to-Many (1:M) — the most common type
   - One row in A matches many rows in B, but each row in B matches only one row in A.
   - Example: one Department has many Employees; one Customer places many Orders.
   - Implemented by placing the foreign key on the "many" side — Employee holds department_id.

   Many-to-One (M:1)
   - The same relationship as 1:M, seen from the other direction. Many Employees belong to one Department.

   Many-to-Many (M:N)
   - Many rows in A match many rows in B.
   - Example: Students and Courses; Books and Authors.
   - A relational database cannot store this directly, so a `junction table` holding both foreign keys is created — Enrollment(student_id, course_id, grade). This splits the M:N into two 1:M relationships.

   Self-referencing (unary)
   - A table relates to itself. Example: an Employee row holds manager_id, which points to another Employee row.

   ```
   1:1     Employee ---- Passport
   1:M     Department ---< Employee
   M:N     Student >--- Enrollment ---< Course
   self    Employee ---< Employee (manager)
   ```

   - Participation is a second property: `total` participation means every row must take part (every Loan must have a Member), and `partial` means it may not (not every Member has a Loan).

## Computer Networks (6)

1. **Compare between TCP and UDP: their connection, reliability, speed. One real-life use case of UDP.**

   Answer: Both are transport layer protocols, but TCP is connection-oriented and reliable while UDP is connectionless and fast.

   | Point | TCP | UDP |
   |---|---|---|
   | Connection | Connection-oriented — 3-way handshake before data | Connectionless — sends immediately, no setup |
   | Reliability | Reliable — ACK, retransmission, sequence numbers | Unreliable — no ACK, lost packets are not resent |
   | Ordering | Delivers data in order | No ordering, packets may arrive out of order |
   | Speed | Slower, extra overhead | Faster, very low latency |
   | Header size | 20 bytes | 8 bytes |
   | Flow / congestion control | Yes, sliding window and congestion control | No |
   | Transmission | Byte stream | Independent datagrams |
   | Examples | HTTP, HTTPS, FTP, SMTP, SSH | DNS, DHCP, TFTP, SNMP, VoIP, online games |

   The three-way handshake
   ```mermaid
   sequenceDiagram
       participant C as Client
       participant S as Server
       C->>S: SYN
       S->>C: SYN + ACK
       C->>S: ACK
       Note over C,S: Connection established, data can flow
   ```

   Real-life use case of UDP
   - Live video calling and VoIP, such as a Zoom or WhatsApp call. If a packet is lost, retransmitting it is useless — by the time it arrives the moment has passed, and the delay would break the conversation. A tiny gap in the audio is far better than a stall, so UDP is the right choice.
   - DNS is another example: a lookup is one small request and one small reply, so setting up a TCP connection would cost more than simply asking again if no answer arrives.

2. **Apply the concept of IP addressing and routing to explain how packets are delivered across networks using Open Shortest Path First (OSPF) at the network layer.**

   Answer: OSPF is a `link-state` interior gateway protocol. Every router learns the full map of the network, then computes the shortest path to each destination itself using Dijkstra's algorithm.

   How OSPF builds its knowledge
   - Routers on a link send Hello packets and become `neighbours`, then form an `adjacency`.
   - Each router floods a Link State Advertisement (LSA) describing its own links and their costs.
   - Every router stores all LSAs in an identical `Link State Database (LSDB)` — so all routers in an area see the same map.
   - Each router runs Dijkstra's SPF algorithm on that map with itself as the root, producing a shortest-path tree and then the routing table.
   - Cost is based on bandwidth: cost = reference bandwidth (100 Mbps by default) ÷ interface bandwidth. A faster link has a lower cost.

   How a packet is actually delivered
   - The host compares the destination IP with its own subnet mask. If the destination is on another network, the packet goes to the default gateway.
   - Each router reads the destination IP, finds the `longest prefix match` in its routing table, and forwards the packet out of that interface to the next hop.
   - The source and destination IP addresses never change. Only the layer-2 MAC addresses are rewritten at every hop, and TTL is decreased by one.
   - This repeats hop by hop until a router is directly connected to the destination network, which then delivers the packet to the host.

   ```
   Host A                R1                R2                Host B
   10.1.1.5 ---------> [cost 1] -------> [cost 10] ------> 10.3.3.8
   10.1.1.0/24          R1 picks the lowest-cost path from its
                        SPF tree, not simply the fewest hops
   ```

   Other points worth knowing
   - OSPF divides a large network into `areas`, with area 0 as the backbone, which keeps the LSDB small and limits flooding.
   - It uses protocol number 89 directly over IP, supports VLSM and CIDR, and converges quickly because a change triggers an immediate LSA flood.
   - It is classless and loop-free, and unlike RIP it is not limited to 15 hops.

3. **Explain the logic of a "Checksum". How is it used to verify data integrity during file transfer?**

   Answer: A checksum is a small value calculated from a block of data. The sender computes it and sends it along with the data; the receiver recomputes it and compares. If the two values differ, the data changed on the way.

   Logic — the Internet checksum
   - Divide the data into fixed-size words, usually 16 bits.
   - Add all the words together using one's complement addition. Any carry out of the top bit is added back into the result (end-around carry).
   - Take the one's complement of the sum — flip every bit. That is the checksum, which is placed in the header.
   - The receiver adds all the words including the checksum. If nothing changed, the result is all 1s, which means no error.

   ```
   Sender                                Receiver
   data words : 1001  1110               received : 1001 1110 0110
   sum        : 1001 + 1110 = 1 0111
   wrap carry : 0111 + 1 = 1000          sum all three -> 1111
   complement : 0111 -> checksum 0111    all 1s  -> data is accepted
   send data + checksum
   ```

   Use in file transfer
   - The sender publishes a hash such as MD5 or SHA-256 next to the download link. After downloading, the user runs `sha256sum file.iso` and compares the two strings. If they match, the file arrived complete and unchanged.
   - Protocols do it automatically — TCP, UDP and IP each carry a checksum field, and a segment whose checksum fails is silently discarded so that TCP retransmits it.

   Limits
   - A simple checksum is an error-detecting code, not an error-correcting one — it says something is wrong but cannot repair it.
   - It can miss errors: if two bits flip in a way that cancels out, the sum is unchanged. CRC is much stronger for burst errors, which is why the data link layer uses CRC instead.
   - A checksum is not a security control. An attacker who changes the data can recompute the checksum. Only a keyed hash (HMAC) or a digital signature protects against deliberate tampering.

4. **CRC is a redundancy error technique used to determine the error. Suppose the original data is 11100 and the divisor is 1001.**

   Answer: CRC treats the data as a binary number and divides it by the divisor (the generator polynomial) using modulo-2 division, which is simply XOR with no borrow. The remainder becomes the CRC bits.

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

   Step 4 — checking at the receiver
   - The receiver divides the received frame 11100111 by 1001 the same way.
   - Remainder = 000, so the frame is accepted as error-free.
   - If any bit had flipped, the remainder would be non-zero and the frame would be rejected and retransmitted.

   - The number of CRC bits is always one less than the number of divisor bits.
   - CRC is used in Ethernet (CRC-32), HDLC and USB, because it detects all single-bit errors, all double-bit errors and any burst error shorter than the divisor.

5. **In order to prevent that, the company decided to add end-to-end encryption techniques. Which layer of the OSI model is suitable to work in, considering parameters like development time, software maintainability, and development cost? Give reasons for your concepts.**

   Answer: The `Application layer (Layer 7)` is the suitable choice, using the presentation-layer services (Layer 6) that libraries such as TLS provide.

   Why the application layer wins on the three given parameters
   - Development time: ready-made libraries already exist — TLS/SSL, OpenSSL, libsodium, JWT. The encryption is a few lines of configuration rather than new protocol code, so the feature ships quickly.
   - Software maintainability: the encryption lives inside the application, so keys, algorithms and certificates can be changed by updating the application alone. No router, switch or operating-system kernel has to be touched, and the change can be rolled out with a normal software release.
   - Development cost: no new hardware and no changes to the network infrastructure are needed. Lower-layer solutions need specialised skills and often dedicated devices, which costs far more.

   Why it is also correct technically
   - Only the application layer sees the actual user data before it is broken into segments and packets, so encrypting here gives true `end-to-end` protection — the data stays encrypted through every intermediate router and even at the service provider.
   - Encryption at the network layer (IPsec) or the data link layer protects a hop or a tunnel, not the two end users, so an intermediate node can still see the plaintext.

   | Layer | Example | Protection |
   |---|---|---|
   | Application (7) | HTTPS, PGP, Signal protocol | True end-to-end, sender to receiver |
   | Presentation (6) | TLS/SSL encryption services | End-to-end for the session |
   | Network (3) | IPsec VPN | Gateway to gateway, not user to user |
   | Data link (2) | WPA2, MACsec | One link only |

   - Conclusion: implement end-to-end encryption at the application layer with TLS-based libraries. It is the fastest to build, the cheapest, the easiest to maintain, and the only choice that keeps the data unreadable to every party in between.

6. **Write down the functionality of OSI model.**

   Answer: OSI (Open Systems Interconnection) is a 7-layer reference model from ISO that describes how data moves from one computer to another. Each layer has one job and serves the layer above it.

   ```
   7  Application    <- user data
   6  Presentation
   5  Session
   4  Transport      <- segments
   3  Network        <- packets
   2  Data Link      <- frames
   1  Physical       <- bits
   ```

   Functions of each layer
   - Physical (1): transmits raw bits over the medium. Deals with voltage, cables, pins, data rate and topology. Devices: hub, repeater, cable.
   - Data Link (2): makes frames, adds MAC addressing, does error detection with CRC and flow control. Sublayers are LLC and MAC. Devices: switch, bridge.
   - Network (3): logical IP addressing, routing and path selection, fragmentation. Devices: router. Protocols: IP, ICMP, OSPF.
   - Transport (4): end-to-end delivery, segmentation and reassembly, port addressing, flow and error control. Protocols: TCP, UDP.
   - Session (5): sets up, manages and ends sessions between applications; provides dialog control and synchronisation checkpoints.
   - Presentation (6): translation of data formats, encryption and decryption, compression. Also called the syntax layer. Examples: ASCII, JPEG, SSL/TLS.
   - Application (7): the interface the user's software talks to. Protocols: HTTP, FTP, SMTP, DNS, DHCP.

   Why the model is useful
   - It breaks a complex job into small independent parts, so a change inside one layer does not disturb the others.
   - It lets products from different vendors work together, and it gives engineers a common language for troubleshooting — a fault can be located at a particular layer.
   - Data gets a header at each layer on the way down (encapsulation) and the headers are stripped on the way up (decapsulation).

## Computer Network Security (5)

1. **Attacker steals private key of website that uses transport layer security and remains undetected. What can be done with a private key?**

   Answer: The private key is the one secret that proves the server's identity and, in older TLS setups, protects the session keys. An attacker holding it can do the following.

   - Impersonate the website. The attacker can present the real certificate and pass the TLS handshake, so the browser shows a valid padlock and the correct domain name. Combined with DNS spoofing or ARP poisoning, users land on a fake site that looks completely genuine, and credentials and card details can be harvested.
   - Run an active man-in-the-middle attack. The attacker terminates the TLS connection from the user, decrypts everything, reads or modifies it, and re-encrypts it to the real server. Neither side notices, because both see a valid certificate.
   - Decrypt recorded past traffic — but only if the connection used RSA key exchange. There the client encrypts the pre-master secret with the server's public key, so whoever has the private key can recover the session key from a stored capture and read old sessions.
   - This is exactly why `Perfect Forward Secrecy (PFS)` matters. With ephemeral Diffie-Hellman (DHE or ECDHE) a fresh key pair is used per session and is never stored, so a stolen long-term private key cannot decrypt past traffic. TLS 1.3 removed RSA key exchange for this reason and makes PFS mandatory.
   - Sign data as the server, so anything the attacker produces appears to come from the legitimate organisation.

   What must be done
   - Revoke the certificate immediately through the CA, so it appears in the CRL and in OCSP responses.
   - Generate a new key pair and get a new certificate issued.
   - Investigate the breach, rotate every other credential on the host, and use OCSP stapling and short certificate lifetimes to limit the window.
   - Store future private keys in an HSM or a key-management service so the key cannot be copied off the machine.

2. **A & B two frames in a browser loaded from different origins. Why is it a reasonable security policy to allow A to navigate B to another origin based only on whether the display area of A contains dis-pare of B and A has the control over area.**

   Answer: The policy asks when one frame may load a new URL into another frame. The rule described is: A may navigate B if A's display area contains B's display area, and A controls that area. This is reasonable because it grants A no power it did not already have.

   The core argument
   - A frame already controls every pixel inside its own display area. If B is drawn inside the region A owns, then A can already decide what the user sees there.
   - If A were forbidden from navigating B, A could simply remove the B frame and draw its own content, or overlay it, in exactly the same rectangle. The visual result for the user would be identical.
   - So allowing the navigation adds no new attack — it only lets A do directly what it could already do indirectly. A security check that can be trivially bypassed gives no protection, only inconvenience.

   ```
   +--------------------------------------+
   |  Frame A  (origin: shop.com)         |
   |                                      |
   |     +--------------------------+     |   A owns this whole rectangle,
   |     |  Frame B (origin: ad.com)|     |   so A can already paint over B
   |     +--------------------------+     |
   +--------------------------------------+
   ```

   Why the containment condition is necessary
   - If B is drawn outside A's area — for example a sibling frame or a different window — then A does not control those pixels. Letting A navigate B there would let a malicious page silently replace content the user believes belongs to another site. That is the classic `frame navigation` attack, used for phishing and for tricking a user into typing a password into an attacker-controlled frame that sits inside a trusted-looking page.
   - Older browsers used the `permissive policy` (any frame can navigate any other), which was clearly unsafe. The `window policy` was too strict and broke real sites. Browsers settled on the `descendant policy`: a frame may navigate only its own descendants — which is essentially the containment rule described here.

   - The general principle: a security boundary should be drawn where an attacker actually gains something. Blocking an action that the attacker can perform another way costs usability without adding safety.

3. **Describe a man-in-the-middle attack on the Diffie-Hellman key exchange protocol in which the adversary generates two public key pairs for the attack.**

   Answer: Diffie-Hellman lets two parties agree on a shared secret over an open channel, but it does not authenticate who is on the other end. That gap is what the attack uses.

   Normal exchange — public values p and g
   - Alice picks secret a and sends A = g^a mod p.
   - Bob picks secret b and sends B = g^b mod p.
   - Both compute the same key: Alice gets B^a = g^ab, Bob gets A^b = g^ab.

   The attack — Mallory sits in the middle and makes two key pairs
   ```mermaid
   sequenceDiagram
       participant A as Alice
       participant M as Mallory
       participant B as Bob
       A->>M: A = g^a mod p
       Note over M: intercepts, keeps A<br/>makes secrets m1 and m2
       M->>B: M1 = g^m1 mod p  (pretends to be Alice)
       B->>M: B = g^b mod p
       M->>A: M2 = g^m2 mod p  (pretends to be Bob)
       Note over A,M: shared key K1 = g^(a·m2)
       Note over M,B: shared key K2 = g^(b·m1)
   ```

   - Mallory intercepts A and sends her own M1 to Bob instead. She intercepts B and sends her own M2 to Alice instead.
   - Alice now shares key K1 = g^(a·m2) with Mallory, believing it is shared with Bob.
   - Bob shares a different key K2 = g^(b·m1) with Mallory, believing it is shared with Alice.
   - Every message from Alice is decrypted with K1, read or changed, then re-encrypted with K2 and forwarded to Bob, and the reverse for replies. Neither side sees anything wrong.

   Why it works and how to stop it
   - The root cause is that plain Diffie-Hellman gives no authentication — a received g^x carries no proof of who sent it.
   - The fix is to authenticate the exchange: sign the DH public values with a digital signature backed by a certificate from a trusted CA, as TLS does. Station-to-Station protocol, or a pre-shared password as in PAKE, works too.
   - Certificate validation in the browser is exactly this defence, which is why ignoring a certificate warning reopens the attack.

4. **Preserving confidentiality, integrity, and availability of data is a restatement of the concern over falsification, masquerade, and denial of service. Explain how the first three concepts relate to the last four.**

   Answer: The CIA triad states what must be protected. The threat terms name what goes wrong when each one fails. The fourth threat, which the question counts in "the last four", is `disclosure` — the loss that matches confidentiality.

   | Security goal | Matching threat | What happens |
   |---|---|---|
   | Confidentiality | Disclosure | Secret data is read by someone not authorised |
   | Integrity | Falsification | Data is changed, inserted or deleted without permission |
   | Availability | Denial of service | Legitimate users cannot reach the system or data |
   | All three | Masquerade | An attacker pretending to be someone else can break any of the three |

   The relationships
   - Confidentiality ↔ disclosure. Confidentiality means only authorised people can read the data. Disclosure is the event where that fails — eavesdropping, a stolen database, a leaked report. Encryption and access control preserve it.
   - Integrity ↔ falsification. Integrity means data stays accurate and unchanged except by authorised action. Falsification is the deliberate change — altering a bank balance, modifying a log, injecting a fake record. Hashing, digital signatures and MACs preserve it.
   - Availability ↔ denial of service. Availability means the system is usable when needed. A DoS or DDoS attack, or destruction of data, removes it. Redundancy, backups, load balancing and rate limiting preserve it.
   - Masquerade cuts across all three. An attacker who successfully impersonates a legitimate user or server inherits that identity's rights, and can then read secrets (breaking confidentiality), change records (breaking integrity), or lock others out (breaking availability). This is why authentication is treated as the foundation on which the triad rests.

   - In short, the three goals are the positive statement and the four threats are the negative statement of the same set of concerns — each goal names a property to keep, and each threat names the way that property is lost.

5. **Difference between spoofing and sniffing.**

   Answer: Sniffing is a `passive` attack — the attacker only listens. Spoofing is an `active` attack — the attacker pretends to be someone else.

   | Point | Sniffing | Spoofing |
   |---|---|---|
   | Nature | Passive — captures traffic | Active — sends forged traffic |
   | Goal | Read data such as passwords, cookies | Impersonate a trusted user, host or device |
   | Data affected | Confidentiality | Integrity and authentication |
   | Detection | Very hard, leaves almost no trace | Easier, forged packets can be spotted |
   | Tools | Wireshark, tcpdump, Ettercap | Hping3, Ettercap, forged ARP or DNS replies |
   | Types | Passive (hub) and active (MAC flooding a switch) | IP spoofing, ARP spoofing, DNS spoofing, email spoofing, MAC spoofing |
   | Defence | Encryption (HTTPS, VPN), switched networks | Authentication, packet filtering, DAI, DNSSEC, SPF/DKIM |

   - Example of sniffing: an attacker on the same public Wi-Fi runs Wireshark and captures a login sent over plain HTTP.
   - Example of spoofing: an attacker sends ARP replies claiming that the gateway's IP belongs to the attacker's MAC address, so all traffic passes through the attacker's machine.
   - The two are often combined — ARP spoofing is used first to redirect traffic, and sniffing then reads it. That combination is exactly a man-in-the-middle attack.

## Software Engineering (4)

1. **Assume a banking application wants to add a fingerprint system for their App. Write one functional requirement and one security requirement.**

   Answer: A functional requirement says what the system must do. A security requirement says how the system must protect itself and its data.

   Functional requirement
   - FR-01: The app shall allow a registered customer to log in using a fingerprint recorded on the device. On a successful match the app shall open the account dashboard within 3 seconds. After 3 consecutive failed fingerprint attempts the app shall fall back to PIN or password login and shall lock fingerprint login for 30 minutes.

   Security requirement
   - SR-01: The app shall never store, transmit or log the raw fingerprint image. Matching shall be performed inside the device's secure hardware (Android Keystore / iOS Secure Enclave), and only the pass-or-fail result and a signed token shall be returned to the app. The token shall be sent to the bank server over TLS 1.2 or higher and shall expire within 5 minutes.

   Why they are written this way
   - The functional requirement is testable — a tester can measure the 3 seconds, the 3 attempts and the fallback.
   - The security requirement states a control, not a feature, and it follows the rule that biometric data must never leave the device. Bangladesh Bank's ICT Security Guideline and PCI-DSS both require this kind of control for a banking app.
   - Related non-functional requirements would cover performance, usability and availability.

2. **What is Version Control (e.g., Git)? Explain the specific difference between "Committing" code and "Pushing" code.**

   Answer: A version control system records every change made to a set of files, so any old version can be brought back and several people can work on the same project without overwriting each other.

   What it gives a team
   - Full history of who changed what and when.
   - The ability to go back to any earlier working version.
   - Branching, so a new feature is developed without breaking the main code, then merged.
   - A central shared copy that the whole team works against.
   - Git is a `distributed` VCS — every developer has a complete copy of the repository, so most work is done offline.

   Commit vs push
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
   | Where the change goes | Local repository, on your own machine | Remote repository on the server |
   | Internet needed | No | Yes |
   | Who can see it | Only you | The whole team |
   | Undo | Easy — reset or amend | Hard — history is already shared |
   | Scope | Saves one snapshot with a message | Uploads all unpushed commits |

   - Committing is like saving a checkpoint in your own copy of the work. You can commit ten times on a plane with no network.
   - Pushing is publishing those saved checkpoints to the shared server so teammates can pull them.
   - So every push sends commits, but a commit does nothing for the team until it is pushed.

3. **Which system did you build for a real-life software project? What problems you faced during that time and how to solve this?**

   Answer: This is an experience question, so the answer must name a concrete system, one or two real problems, and the fix. A sample answer follows; a candidate should substitute their own project.

   The system
   - An online Library Management System for a college, built with PHP (Laravel) and MySQL, with roles for student, librarian and admin. Main features were book search, issue and return, automatic fine calculation, and monthly reports.

   Problem 1 — the same book was issued twice
   - Cause: two librarians clicked issue at the same moment. Both requests read `copies_available = 1`, both passed the check, and both wrote the update, so the count went negative. This is a lost update caused by a race condition.
   - Solution: wrapped the issue operation in a database transaction and used `SELECT ... FOR UPDATE` to lock the row, so the second request waited for the first to commit. A CHECK constraint on `copies_available >= 0` was added as a safety net.

   Problem 2 — report pages became very slow
   - Cause: the monthly report loaded loans and then queried the member table once per loan — the classic N+1 query problem. About 3,000 queries per page.
   - Solution: replaced the loop with a single JOIN and used eager loading, then added an index on `loan(issue_date)` and `loan(member_id)`. Page load dropped from about 12 seconds to under 1 second.

   What was learned
   - Test with realistic data volume, not five sample rows.
   - Read the query log before optimising — the slow part was not where it was assumed to be.
   - Use transactions for any operation that reads a value and then writes based on it.

4. **Given the following values, compute function point when all complexity adjustment factor (CAF) and weighting factors are average:**

   * User Input = 50
   * User Output = 40
   * User Inquiries = 35
   * User Files = 6
   * External Interface = 4

   Answer: Function Point analysis measures software size from the user's point of view, independent of the programming language. It is computed in two steps — first the Unadjusted Function Point (UFP), then the adjustment.

   Step 1 — Unadjusted Function Points, using the average weights
   ```
   Component              Count   Average weight   Product
   ---------------------------------------------------------
   User Input (EI)          50    x     4       =    200
   User Output (EO)         40    x     5       =    200
   User Inquiries (EQ)      35    x     4       =    140
   User Files (ILF)          6    x    10       =     60
   External Interface (EIF)  4    x     7       =     28
   ---------------------------------------------------------
                                       UFP      =    628
   ```

   Step 2 — Complexity Adjustment Factor
   - There are 14 general system characteristics (Fi), each rated 0 to 5. "Average" means each is rated 3.
   - Sum of Fi = 14 × 3 = 42.
   ```
   CAF = 0.65 + 0.01 x (sum of Fi)
       = 0.65 + 0.01 x 42
       = 0.65 + 0.42
       = 1.07
   ```

   Step 3 — Function Point
   ```
   FP = UFP x CAF
      = 628 x 1.07
      = 671.96
      ~ 672 function points
   ```

   - Answer: FP = 671.96, about 672.
   - The average weights used are the standard ones: EI = 4, EO = 5, EQ = 4, ILF = 10, EIF = 7.
   - CAF always lies between 0.65 (all factors 0) and 1.35 (all factors 5), so the adjustment can change the size by ±35%.

## Object-Oriented Programming (3)

1. **Explain the concept of Inheritance in Object-Oriented Programming. Name and briefly describe three common types of inheritance used in OOP.**

   Answer: Inheritance lets a new class take the properties and methods of an existing class. The existing class is the parent (base or super) class and the new one is the child (derived or sub) class. It models an `is-a` relationship — a Car is a Vehicle.

   Why it is used
   - Code reuse — common code is written once in the parent and shared by every child.
   - Extensibility — a child adds its own members without touching the parent.
   - It enables runtime polymorphism, because a child object can be referred to by a parent reference and can override parent behaviour.

   Three common types

   Single inheritance — one child derives from one parent.
   ```
   Vehicle
      |
     Car
   ```
   - The simplest form. Car gets `start()` and `stop()` from Vehicle and adds `openBoot()`.

   Multilevel inheritance — a child becomes the parent of another class, forming a chain.
   ```
   Vehicle
      |
     Car
      |
   SportsCar
   ```
   - SportsCar inherits from Car, which inherits from Vehicle, so SportsCar has the members of both.

   Hierarchical inheritance — several children derive from one parent.
   ```
        Vehicle
        /  |   \
      Car Bus  Truck
   ```
   - All three share Vehicle's code but each adds its own behaviour.

   Other types worth naming
   - Multiple inheritance — one child with two parents. C++ supports it; Java does not, to avoid the `diamond problem`, and uses interfaces instead.
   - Hybrid inheritance — a combination of the above.

   ```java
   class Vehicle {
       void start() { System.out.println("Vehicle starts"); }
   }
   class Car extends Vehicle {
       void openBoot() { System.out.println("Boot opened"); }
   }
   ```

2. **Consider the following Java code:**

   ```java
   public class Class A {
     public void m1() {}
     public void m2(int i) {}
     public void m3(int i) {}
     public static void m4(int i) {}
   }

   public class Class B extends Class A {
     public static void m1(int i) {}
     public void m2(int i) {}
     public void m3(String s) {}
     public static void m4(int i) {}
   }
   ```

   **Mention which of the methods overload, override, and hide superclass methods. What about the remaining method?**

   Answer: Three rules decide the answer. Overriding needs the same signature with both methods non-static. Hiding needs the same signature with both methods static. Any difference in the parameter list makes it overloading instead.

   | Method in B | Method in A | Relationship | Reason |
   |---|---|---|---|
   | `static void m1(int i)` | `void m1()` | Overloads | Parameter lists differ — `()` against `(int)` — so it is a new method that merely shares the name |
   | `void m2(int i)` | `void m2(int i)` | Overrides | Same signature, both instance methods |
   | `void m3(String s)` | `void m3(int i)` | Overloads | Same name but the parameter type differs, `String` against `int` |
   | `static void m4(int i)` | `static void m4(int i)` | Hides | Same signature and both are static, so the subclass version hides the superclass version |

   The remaining method
   - `m1` is the one that is neither an override nor a hide. It cannot override, because overriding requires the same parameter list and because a static method never overrides an instance method. It cannot hide for the same reason. Since only the name matches, it is simply an overload, and class B ends up with two usable methods named m1 — the inherited `m1()` and its own `m1(int)`.
   - Note that if `m1` in B had been declared as `static void m1()` — the same signature as A's instance method — the code would not compile at all. Java forbids a static method from hiding an instance method.

   Override against hide, in one line
   - Overriding is resolved at runtime by the object's actual type, so a `Vehicle v = new Car()` call runs Car's version. Hiding is resolved at compile time by the reference type, so a static call runs the version of the class named in the reference.

   - Small correction on the given code: `public class Class A` is not valid Java. It should be `public class A` and `public class B extends A`.

3. **What is Polymorphism? Discuss about different types of Polymorphism with example?**

   Answer: Polymorphism means "many forms". It lets the same method name behave differently depending on the object or the arguments. It is one of the four pillars of OOP, along with encapsulation, inheritance and abstraction.

   Compile-time polymorphism (static binding, early binding)
   - Achieved by `method overloading` — several methods share a name but differ in the number or type of parameters. The compiler picks the right one from the arguments.
   - Operator overloading in C++ is the other example.

   ```java
   class Calculator {
       int add(int a, int b)          { return a + b; }
       double add(double a, double b) { return a + b; }
       int add(int a, int b, int c)   { return a + b + c; }
   }
   // add(2,3) -> 5     add(2.5,3.5) -> 6.0     add(1,2,3) -> 6
   ```

   Runtime polymorphism (dynamic binding, late binding)
   - Achieved by `method overriding` — a child class gives its own version of a parent method. Which version runs is decided at runtime from the actual object, not from the reference type.

   ```java
   class Shape  { void draw() { System.out.println("Drawing a shape"); } }
   class Circle extends Shape { void draw() { System.out.println("Drawing a circle"); } }
   class Square extends Shape { void draw() { System.out.println("Drawing a square"); } }

   Shape s = new Circle();
   s.draw();          // prints "Drawing a circle" - decided at runtime
   ```

   | Point | Compile-time | Runtime |
   |---|---|---|
   | Achieved by | Overloading | Overriding |
   | Binding | Early, at compile time | Late, at run time |
   | Inheritance needed | No | Yes |
   | Speed | Faster | Slightly slower, uses a virtual table |

   - Why it matters: a single line such as `for (Shape s : shapes) s.draw();` works for every shape that exists today and for any new shape added tomorrow, without changing that loop. That is the open-closed principle in practice.

## AI & Machine Learning (3)

1. **Suppose your dataset has missing values and noise. How would you preprocess it?**

   Answer: Preprocessing is done before training, because a model learns whatever is wrong in the data. The work splits into handling missing values first, then reducing noise.

   Handling missing values
   - Understand why the value is missing. Missing completely at random can be filled safely; a value missing because of the outcome itself carries information and must not be blindly filled.
   - Deletion: drop the row if very few rows are affected, or drop the column if most of it is empty (roughly above 60-70%). Simple, but it loses data.
   - Mean or median imputation for numeric columns. Median is safer because outliers pull the mean. Mode is used for categorical columns.
   - Forward fill or interpolation for time-series data, where neighbouring values are meaningful.
   - Model-based imputation such as KNN imputer or regression imputation, which predicts the missing value from the other columns. More accurate but slower.
   - Add a `missing indicator` column, so the model can learn that the absence itself was meaningful.

   Handling noise
   - Detect outliers with the IQR rule (below Q1 − 1.5×IQR or above Q3 + 1.5×IQR), with a Z-score above 3, or visually with a box plot.
   - Treat them by removing clear data-entry errors, capping extreme values (winsorizing), or transforming with log or square root.
   - Binning — sort values into bins and replace each by the bin mean, median or boundary. This smooths small random variation.
   - Regression smoothing — fit a function and replace the noisy value with the fitted one.
   - Clustering — group similar rows and treat points that fall outside every cluster as noise.
   - Remove duplicate rows and fix inconsistent labels such as "Dhaka", "dhaka" and "DHK".

   After that
   - Encode categorical values (one-hot or label encoding), then scale numeric features (standardisation or min-max), and only then split into train and test.
   - Important: fit the imputer and the scaler on the training set only, then apply to the test set. Fitting on the whole dataset leaks information and gives a falsely high score.

2. **Construct a logical argument explaining why a heuristic (like A search) can be faster than a blind search (like BFS), even if it doesn't guarantee the absolute shortest path in all cases.**

   Answer: A blind search has no idea where the goal is, so it expands nodes in every direction equally. A heuristic search has an estimate of the remaining distance, so it spends its effort in the direction of the goal.

   The argument, step by step
   - BFS expands every node at distance d before any node at distance d + 1. In a graph with branching factor b and solution depth d, that is O(b^d) nodes — the search grows as a full circle around the start.
   - A* chooses the next node by f(n) = g(n) + h(n), where g(n) is the known cost from the start and h(n) is the estimated cost to the goal.
   - Because h(n) points towards the goal, nodes that lead away from it get a high f value and are examined last or never. The search becomes a narrow beam instead of a circle.

   ```
   BFS expands in all directions      A* is pulled towards the goal

        . . . . .                          . . 
      . . . . . . .                      . . . 
    . . . S . . . G                    . . S . . . . G
      . . . . . . .                        . . . . .
        . . . . .                            . .
   ```

   - In practice this cuts the number of expanded nodes enormously. On a road map, BFS would explore every town in every direction; A* with straight-line distance as h mostly explores towns lying along the route.

   The trade-off
   - A* is optimal only when h is `admissible`, meaning it never overestimates the true remaining cost, and `consistent`. Straight-line distance is admissible because a real road is never shorter than a straight line.
   - If h overestimates, A* becomes faster still but may return a path that is not the shortest. Greedy best-first search, which uses h alone and ignores g, is the extreme case — very fast, often not optimal.
   - Weighted A*, with f = g + w·h and w > 1, deliberately trades optimality for speed.

   - Conclusion: a heuristic replaces exhaustive exploration with informed exploration. For many real problems — route planning, games, robotics — a good path found in milliseconds is worth far more than a guaranteed shortest path found in minutes.

3. **Compare and contrast the three fundamental paradigms of Machine Learning: Supervised Learning, Unsupervised Learning, and Reinforcement Learning.**

   Answer: The three differ in what kind of data they learn from and what signal tells them whether they are right.

   | Point | Supervised | Unsupervised | Reinforcement |
   |---|---|---|---|
   | Training data | Labelled — input with the correct output | Unlabelled — input only | No fixed dataset; an environment |
   | Feedback | The correct answer for each example | None | A delayed reward or penalty |
   | Goal | Predict the label for new input | Find hidden structure | Learn a policy that maximises total reward |
   | Main tasks | Classification, regression | Clustering, dimensionality reduction, association | Sequential decision making |
   | Algorithms | Linear/logistic regression, decision tree, SVM, random forest, neural network | K-means, hierarchical clustering, DBSCAN, PCA, Apriori | Q-learning, SARSA, Deep Q-Network, policy gradient |
   | Example | Spam or not-spam email; predicting house price | Customer segmentation; market-basket analysis | Game playing, robot walking, self-driving |

   Short descriptions
   - Supervised learning is like studying with an answer key. The model sees the input and the correct output, measures its error, and adjusts until the error is small. It needs labelled data, which is expensive to produce.
   - Unsupervised learning is given only the inputs and must find patterns on its own — grouping similar customers, or compressing many features into a few. There is no single correct answer, so evaluation is harder.
   - Reinforcement learning has an `agent` that takes an `action` in an `environment`, moves to a new `state`, and receives a `reward`. It learns by trial and error over many episodes, and must balance `exploration` (trying new actions) against `exploitation` (using what already works). The reward is often delayed, which makes credit assignment the central difficulty.

   ```
   Supervised    : input -> model -> prediction, compared with the given label
   Unsupervised  : input -> model -> groups or structure, no label to compare
   Reinforcement : state -> agent -> action -> environment -> reward -> repeat
   ```

   - Semi-supervised learning sits between the first two, using a small labelled set with a large unlabelled one. Self-supervised learning, which creates its own labels from the data, is what large language models are trained with.

## Digital Logic Design (1)

1. **What is a Universal Gate? Prove that the NAND Gate is a Universal Gate.**

   Answer: A universal gate is a logic gate that can build every other logic gate on its own. NAND and NOR are the two universal gates. Because a whole circuit can be made from one gate type, manufacturing is simpler and cheaper, which is why NAND is the basic building block in most ICs.

   NAND truth table — output is 0 only when both inputs are 1.
   ```
   A  B | A NAND B
   -----+---------
   0  0 |    1
   0  1 |    1
   1  0 |    1
   1  1 |    0
   ```

   Proof — building the three basic gates from NAND

   NOT gate: tie both inputs together.
   ```
   A ----+----|\
             | )o---- Y = (A . A)' = A'
   A ----+----|/
   ```
   - By the idempotent law A · A = A, so (A · A)' = A'.

   AND gate: a NAND followed by a NOT (which is another NAND).
   ```
   A ---|\                 |\
        | )o---- (A.B)' ---| )o---- Y = ((A.B)')' = A . B
   B ---|/                 |/
   ```
   - Double negation cancels, giving A · B.

   OR gate: invert both inputs first, then NAND them.
   ```
   A ---|\o--- A'  ---|\
                      | )o---- Y = (A' . B')' = A + B
   B ---|\o--- B'  ---|/
   ```
   - By De Morgan's law (A' · B')' = A'' + B'' = A + B.

   Summary of gate counts
   ```
   NOT  : 1 NAND
   AND  : 2 NAND
   OR   : 3 NAND
   NOR  : 4 NAND   (OR followed by NOT)
   XOR  : 4 NAND
   ```

   - Since NOT, AND and OR can all be built from NAND alone, and every Boolean function can be written using NOT, AND and OR, every Boolean function can be built from NAND gates only. Therefore NAND is a universal gate. Proved.

## Operating System (1)

1. **What is Multithreading programming? Why is multithreading used in programming?**

   Answer: A thread is the smallest unit of execution inside a process. Multithreading means one process runs several threads at the same time, and they share the same code, data and open files while each keeps its own stack, registers and program counter.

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

   Why multithreading is used
   - Responsiveness: a long job runs on a background thread while the interface thread keeps answering the user. A word processor can save a file while the user keeps typing.
   - Use of multi-core CPUs: threads run truly in parallel on different cores, so the work finishes faster. A single-threaded program uses only one core.
   - Resource sharing: threads of one process share memory by default, so passing data between them costs nothing. Two separate processes would need IPC such as pipes or shared memory.
   - Low cost: creating a thread is far cheaper than creating a process, and a context switch between two threads of the same process is much faster because the memory map does not change.
   - Better throughput in servers: a web server gives each request its own thread instead of serving requests one after another.

   Problems it brings
   - Race conditions when two threads write the same data, so mutexes, semaphores or monitors are needed.
   - Deadlock if two threads hold one lock each and wait for the other.
   - Harder debugging, because the bug depends on timing and may not repeat.
   - One thread crashing can bring the whole process down, since the address space is shared.

   - Examples: a browser with one thread per tab, a media player decoding audio and video on separate threads, and a database server handling many client connections at once.

## Mathematics (1)

1. **A rectangle and a square have the same area. The square has a perimeter of 32 meters. The width of the rectangle is 4 meters. Find the length of the rectangle (in meters).**

   Answer:

   Given
   ```
   Perimeter of square      = 32 m
   Width of rectangle       = 4 m
   Area of rectangle        = Area of square
   ```

   Step 1 — find the side of the square
   ```
   Perimeter = 4 x side
          32 = 4 x side
        side = 32 / 4 = 8 m
   ```

   Step 2 — find the area of the square
   ```
   Area = side x side = 8 x 8 = 64 square metres
   ```

   Step 3 — the rectangle has the same area
   ```
   Area of rectangle = 64 square metres
   ```

   Step 4 — find the length
   ```
   Area   = length x width
     64   = length x 4
   length = 64 / 4 = 16 m
   ```

   Final answer: the length of the rectangle is 16 metres.

   Check
   ```
   Rectangle area = 16 x 4 = 64  =  square area 64  OK
   ```
