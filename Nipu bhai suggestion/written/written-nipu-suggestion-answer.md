## Data Structure

1. **In a B+ tree, each node can have a maximum of 4 child pointers (order m = 4). From height 0 to height 2 (where height 0 is the root), what is the maximum number of keys that can be stored across all nodes in the tree?** *[Cloud IT Online Batch 13/14]*

   Answer: Order m = 4 means a node has at most 4 child pointers, so it holds at most m - 1 = 3 keys.
   - Height 0 (root): 1 node
   - Height 1: 1 x 4 = 4 nodes
   - Height 2: 4 x 4 = 16 nodes
   - Total nodes = 1 + 4 + 16 = 21
   - Maximum keys = 21 nodes x 3 keys = 63
   - Final answer: 63 keys

2. **You have two stacks. Explain the logic required to implement a Queue (FIFO) using only these two stacks.** *[Cloud IT Online Batch 13/14]*

   Answer: A stack is LIFO. Reversing a stack into another stack gives FIFO order. Use `S1` for input and `S2` for output.
   - Enqueue(x): push x onto `S1`.
   - Dequeue():
     - If `S2` is empty, pop every element from `S1` and push it onto `S2`. This reverses the order, so the oldest element is now on top.
     - Pop and return the top of `S2`.
   - Front/peek works the same way as dequeue but does not pop.
   - Example: enqueue 1, 2, 3 -> `S1` = [1,2,3]. Dequeue -> move to `S2` = [3,2,1], pop 1 (first in, first out).
   - Time: enqueue O(1); dequeue amortized O(1), because each element moves at most once from `S1` to `S2`.

3. **Consider a hash table of size 13 storing entries with integer keys. Suppose the hash function is h(k) = k mod 13. Insert in the given order entries with keys 10, 3, 6, 16, 17, 19, 10, 3, 6, 16, 17, 19 into the hash table using linear probing to resolve collisions. Show all the work.** *[Cloud IT Online Batch 13/14]*

   Answer: Linear probing: if slot h(k) is full, try (h(k)+1) mod 13, (h(k)+2) mod 13, ... until an empty slot is found. Each key in the list is inserted as a separate entry.

   ```
   Step  Key  h(k)  Probe sequence          Placed at
   1     10   10    10                      10
   2     3    3     3                       3
   3     6    6     6                       6
   4     16   3     3(full) -> 4            4
   5     17   4     4(full) -> 5            5
   6     19   6     6(full) -> 7            7
   7     10   10    10(full) -> 11          11
   8     3    3     3,4,5,6,7 full -> 8     8
   9     6    6     6,7,8 full -> 9         9
   10    16   3     3..11 full -> 12        12
   11    17   4     4..12 full -> 0         0
   12    19   6     6..12,0 full -> 1       1
   ```

   Final table:

   ```
   Index : 0   1   2   3   4   5   6   7   8   9   10  11  12
   Key   : 17  19  --  3   16  17  6   19  3   6   10  10  16
   ```
   - Only slot 2 is empty. Load factor = 12/13.
   - If repeated keys are ignored (set behaviour), only steps 1-6 apply.

4. **Problem solved more efficiently in adjacency list representation than adjacency matrix representation, and problem solved more effectively in adjacency matrix than adjacency list.** *[Cloud IT Online Batch 13/14]*

   Answer: Adjacency list stores, for each vertex, a list of its neighbours (space O(V+E)). Adjacency matrix stores a V x V table (space O(V^2)).
   - Better with adjacency list:
     - Visiting all neighbours of a vertex: O(degree) vs O(V) in a matrix.
     - BFS / DFS on the whole graph: O(V+E) vs O(V^2).
     - Sparse graphs (E much less than V^2), e.g. road or social networks: much less memory.
   - Better with adjacency matrix:
     - Checking whether edge (u,v) exists: O(1) vs O(degree) in a list.
     - Dense graphs (E close to V^2): the matrix wastes no extra space and avoids list overhead.
     - Algorithms that read many edge pairs, e.g. Floyd-Warshall, or matrix-power methods.
     - Adding/removing an edge is O(1).

5. **Given an adjacency list representation for a complete binary tree on 7 vertices, give the equivalent adjacency matrix representation. Assume that vertices are numbered from 1 to 7 as in a binary heap.** *[Cloud IT Online Batch 13/14]*

   Answer: In a binary heap numbering, vertex i has children 2i and 2i+1. So the edges are 1-2, 1-3, 2-4, 2-5, 3-6, 3-7 (undirected).

   Adjacency list:
   ```
   1 -> 2, 3
   2 -> 1, 4, 5
   3 -> 1, 6, 7
   4 -> 2
   5 -> 2
   6 -> 3
   7 -> 3
   ```
   Adjacency matrix (M[i][j] = 1 if edge exists):
   ```
        1  2  3  4  5  6  7
   1    0  1  1  0  0  0  0
   2    1  0  0  1  1  0  0
   3    1  0  0  0  0  1  1
   4    0  1  0  0  0  0  0
   5    0  1  0  0  0  0  0
   6    0  0  1  0  0  0  0
   7    0  0  1  0  0  0  0
   ```
   - The matrix is symmetric because the tree is undirected. Diagonal is 0 (no self loops).

6. **Linked list, doubly linked list and circular linked list explains with diagram.** *[Cloud IT Online Batch 13/14]*

   Answer: A linked list is a linear collection of nodes. Each node holds data and a pointer to another node. Nodes are not stored next to each other in memory.

   Singly linked list: each node has data and `next`. Traversal is one direction only. The last node points to NULL.
   ```
   HEAD
    |
    v
   +------+---+   +------+---+   +------+------+
   |  10  | o-+-->|  20  | o-+-->|  30  | NULL |
   +------+---+   +------+---+   +------+------+
   ```
   Doubly linked list: each node has `prev`, data and `next`. Traversal works both ways; deletion of a known node is easy.
   ```
   NULL <-- [prev|10|next] <--> [prev|20|next] <--> [prev|30|next] --> NULL
   ```
   Circular linked list: the last node points back to the first node, so there is no NULL. It can be singly or doubly circular.
   ```
   +--> [10|next] --> [20|next] --> [30|next] --+
   |                                            |
   +--------------------------------------------+
   ```
   - Use: singly - simple stack/queue; doubly - browser back/forward, undo; circular - round-robin scheduling.

7. **Difference between Stack and Queue. Write about 2 problems solved by stack and queue.** *[Cloud IT Online Batch 13/14]*

   Answer:

   | Basis | Stack | Queue |
   |---|---|---|
   | Order | LIFO (Last In First Out) | FIFO (First In First Out) |
   | Ends used | One end (top) | Two ends (front, rear) |
   | Insert / remove | push / pop | enqueue / dequeue |
   | Pointers | One (top) | Two (front, rear) |
   | Example | Pile of plates | Ticket line |
   | Variants | - | Circular queue, deque, priority queue |

   Problems solved by stack:
   - Balanced parentheses checking, and infix to postfix conversion / postfix evaluation.
   - Undo operation in editors, function call (recursion) management, DFS.

   Problems solved by queue:
   - BFS traversal and shortest path in an unweighted graph.
   - CPU scheduling (Round Robin), printer spooling, buffering of data streams.

8. **What is Hash function? Describe it.** *[Cloud IT Online Batch 13/14]*

   Answer: A hash function takes a key of any size and converts it to a fixed-size integer, called the hash value or index. In a hash table it decides the slot where the key is stored.
   - Properties of a good hash function:
     - Deterministic: the same key always gives the same value.
     - Fast to compute.
     - Spreads keys uniformly, so few collisions happen.
   - Common methods:
     - Division: h(k) = k mod m
     - Multiplication: h(k) = floor(m x (k x A mod 1)), 0 < A < 1
     - Folding: split the key into parts and add them
     - Mid-square: square the key and take the middle digits
   - Collision: two keys map to the same index. Solved by chaining (linked list per slot) or open addressing (linear probing, quadratic probing, double hashing).
   - Uses: hash tables (search in O(1) average), checksums, password storage, digital signatures.
   - Example: h(k) = k mod 10 -> key 47 goes to index 7.

## Algorithm

1. **Compare BFS & DFS with examples.** *[Cloud IT Online Batch 13/14]*

   Answer: BFS visits a graph level by level using a queue. DFS goes as deep as possible along one path before backtracking, using a stack (or recursion).

   | Basis | BFS | DFS |
   |---|---|---|
   | Data structure | Queue | Stack / recursion |
   | Order | Level by level | Deep first, then backtrack |
   | Time | O(V + E) | O(V + E) |
   | Space | O(V) - wide graphs use more | O(V) - deep graphs use more |
   | Shortest path (unweighted) | Yes | No |
   | Use | Shortest path, level order | Cycle detection, topological sort, maze |

   Example graph: A-B, A-C, B-D, B-E, C-F. Start at A.
   - BFS: A, B, C, D, E, F
   - DFS: A, B, D, E, C, F

2. **Explain the time complexity of merge sort. Best, Average, Worst.** *[Cloud IT Online Batch 13/14]*

   Answer: Merge sort divides the array into two halves, sorts each half recursively, then merges the two sorted halves.
   - Recurrence: T(n) = 2T(n/2) + O(n)
     - 2T(n/2): two recursive calls on half-size arrays
     - O(n): merging two sorted halves takes linear time
   - Recursion tree: the array halves until size 1, so the height is log2(n). Each level does total work of n. Total = n x log n.
   - Best case: O(n log n)
   - Average case: O(n log n)
   - Worst case: O(n log n)
   - The split and merge always happen, whatever the input order, so all three cases are the same.
   - Space: O(n) extra for the temporary array. It is a stable sort.

3. **Describe step-by-step how Binary Search locates a target value in a sorted array. Why does it fail if the array is unsorted?** *[Cloud IT Online Batch 13/14]*

   Answer: Binary search finds a target by repeatedly halving the search range.
   - Set low = 0, high = n - 1.
   - While low <= high:
     - mid = (low + high) / 2
     - If arr[mid] == target, return mid.
     - If target < arr[mid], search left: high = mid - 1.
     - Else search right: low = mid + 1.
   - If the loop ends, the target is not present.
   - Example: arr = [2, 5, 8, 12, 16, 23], target = 16 -> mid = 8 (16 > 8, go right) -> mid = 16, found.
   - Time O(log n).
   - Why it fails on unsorted data: the method discards half the array by assuming all values on the left of mid are smaller and all on the right are larger. In an unsorted array this is false, so the target may lie in the half that was thrown away.

4. **Explain the logic of "Bubble Sort". Why is it considered inefficient for large datasets compared to Merge Sort?** *[Cloud IT Online Batch 13/14]*

   Answer: Bubble sort compares each pair of adjacent elements and swaps them if they are in the wrong order. After each pass, the largest remaining element "bubbles" to the end.
   - Repeat n - 1 passes. Pass i compares elements up to position n - i.
   - If a pass makes no swap, the array is sorted and we stop early.
   - Example: [5, 3, 1] -> pass 1: [3, 1, 5] -> pass 2: [1, 3, 5].
   - Why inefficient:
     - Time is O(n^2) in average and worst case (about n(n-1)/2 comparisons). Merge sort is O(n log n).
     - For n = 1,000,000: bubble sort ~ 10^12 steps, merge sort ~ 2 x 10^7 steps.
     - It does many swaps, and each element moves only one position per swap.
   - Bubble sort is only good for small or nearly sorted data (best case O(n) with the early stop).

5. **Construct a logical argument explaining why a heuristic (like A* search) can be faster than a blind search (like BFS), even if it doesn't guarantee the absolute shortest path in all cases.** *[Cloud IT Online Batch 13/14]*

   Answer:
   - Premise 1: BFS is blind. It expands every node level by level, so with branching factor b and goal depth d it expands about b^d nodes.
   - Premise 2: A* picks the node with the lowest f(n) = g(n) + h(n), where g is the cost so far and h is an estimate of the cost to the goal.
   - Premise 3: h points the search toward the goal, so nodes that look far from the goal are not expanded.
   - Conclusion: fewer nodes are expanded, so less time and memory are used.
   - Trade-off: A* is optimal only if h is admissible (never overestimates). If h is overestimated to gain more speed (e.g. weighted A*), the path found may not be the shortest. But it is found much faster and is usually good enough.
   - Example: in a grid map, BFS explores in all directions; A* with Manhattan distance mostly explores toward the destination.

6. **How to determine whether the weighted graph has a negative cycle?** *[Cloud IT Online Batch 13/14]*

   Answer: Use the Bellman-Ford algorithm. A negative cycle is a cycle whose total edge weight is less than 0.
   - Set dist[source] = 0 and all others = infinity.
   - Repeat V - 1 times: for every edge (u, v, w), if dist[u] + w < dist[v], set dist[v] = dist[u] + w.
   - Run one more (V-th) pass over all edges.
   - If any edge can still be relaxed, the graph has a negative cycle. Otherwise it has none.
   - Reason: a shortest path without a cycle has at most V - 1 edges, so after V - 1 passes all distances must be final.
   - Time O(V x E).
   - Alternative: run Floyd-Warshall; if any dist[i][i] < 0, there is a negative cycle.

7. **X is an integer stream of N numbers. You have to select 2 data P and Q such that A <= (P+Q) <= B. Write an algorithm / pseudocode / C program to find how many ways you can select P & Q. The time complexity must be O(N log N).** *[Cloud IT Online Batch 13/14]*

   Answer: Idea: count(A <= sum <= B) = count(sum <= B) - count(sum <= A - 1). Sort the array first, then count pairs with sum <= X using two pointers.
   - Sort array (O(N log N)).
   - `countPairs(X)`: l = 0, r = N - 1, cnt = 0. While l < r: if a[l] + a[r] <= X, then all pairs (l, l+1..r) are valid, so cnt += r - l and l++. Else r--.
   - Answer = countPairs(B) - countPairs(A - 1).
   - Two-pointer scan is O(N), so total is O(N log N).

   ```c
   #include <stdio.h>
   #include <stdlib.h>

   int cmp(const void *a, const void *b) {
       long long x = *(long long *)a, y = *(long long *)b;
       return (x > y) - (x < y);
   }

   long long countPairs(long long a[], int n, long long X) {
       int l = 0, r = n - 1;
       long long cnt = 0;
       while (l < r) {
           if (a[l] + a[r] <= X) { cnt += r - l; l++; }
           else r--;
       }
       return cnt;
   }

   int main() {
       int n; long long A, B;
       scanf("%d %lld %lld", &n, &A, &B);
       long long a[n];
       for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
       qsort(a, n, sizeof(long long), cmp);
       printf("%lld\n", countPairs(a, n, B) - countPairs(a, n, A - 1));
       return 0;
   }
   ```

8. **Solve Fibonacci series using dynamic programming.** *[Cloud IT Online Batch 13/14]*

   Answer: Plain recursion fib(n) = fib(n-1) + fib(n-2) repeats the same subproblems and takes O(2^n). Dynamic programming stores each result once, so each value is computed only once.
   - Method 1 - Memoization (top-down): before computing fib(n), check a saved table; if present, return it.
   - Method 2 - Tabulation (bottom-up): fill dp[0] = 0, dp[1] = 1, then dp[i] = dp[i-1] + dp[i-2] up to n.
   - Time O(n), space O(n). Space can be cut to O(1) by keeping only the last two values.

   ```c
   #include <stdio.h>

   int main() {
       int n = 10;
       long long dp[n + 2];
       dp[0] = 0; dp[1] = 1;
       for (int i = 2; i <= n; i++)
           dp[i] = dp[i - 1] + dp[i - 2];
       for (int i = 0; i <= n; i++)
           printf("%lld ", dp[i]);
       return 0;
   }
   ```
   - Output for n = 10: 0 1 1 2 3 5 8 13 21 34 55

## C Programming & Problem Solving

1. **Draw or describe a Flowchart to determine the largest of three distinct numbers (A, B, C).** *[Cloud IT Online Batch 13/14]*

   Answer:

   ```mermaid
   flowchart TD
       S([Start]) --> I[/Input A, B, C/]
       I --> D1{A > B?}
       D1 -->|Yes| D2{A > C?}
       D1 -->|No| D3{B > C?}
       D2 -->|Yes| PA[/Print A/]
       D2 -->|No| PC[/Print C/]
       D3 -->|Yes| PB[/Print B/]
       D3 -->|No| PC
       PA --> E([End])
       PB --> E
       PC --> E
   ```
   - Compare A with B first. The winner is then compared with C.
   - Only two comparisons are needed. Numbers are distinct, so there are no ties.

2. **Write a function to find the smallest element from an array.** *[Cloud IT Online Batch 13/14]*

   Answer: Assume the first element is the smallest, then scan the rest and update when a smaller value is found. Time O(n).

   ```c
   int findSmallest(int arr[], int n) {
       int min = arr[0];
       for (int i = 1; i < n; i++) {
           if (arr[i] < min)
               min = arr[i];
       }
       return min;
   }
   ```
   - Example: arr = {7, 3, 9, 2, 5} -> returns 2.

3. **Given two integers A and B as input, write a program to compute the least common multiple (LCM) of A and B.** *[Cloud IT Online Batch 13/14]*

   Answer: Use the formula LCM(A, B) = (A x B) / GCD(A, B). GCD is found with the Euclidean algorithm. Divide first to avoid overflow.

   ```c
   #include <stdio.h>

   long long gcd(long long a, long long b) {
       while (b != 0) {
           long long t = a % b;
           a = b;
           b = t;
       }
       return a;
   }

   int main() {
       long long A, B;
       scanf("%lld %lld", &A, &B);
       long long lcm = (A / gcd(A, B)) * B;
       printf("LCM = %lld\n", lcm);
       return 0;
   }
   ```
   - Example: A = 12, B = 18 -> GCD = 6 -> LCM = 12 / 6 x 18 = 36.

4. **Write a code in C/C++ that will output the 2nd largest number. (If N >= 1)** *[Cloud IT Online Batch 13/14]*

   Answer: Scan the array once, keeping the largest (`first`) and the second largest (`second`) values.

   ```c
   #include <stdio.h>
   #include <limits.h>

   int main() {
       int n;
       scanf("%d", &n);
       long long first = LLONG_MIN, second = LLONG_MIN, x;
       for (int i = 0; i < n; i++) {
           scanf("%lld", &x);
           if (x > first) { second = first; first = x; }
           else if (x > second && x != first) second = x;
       }
       if (second == LLONG_MIN)
           printf("No second largest number\n");
       else
           printf("%lld\n", second);
       return 0;
   }
   ```
   - If N = 1 (or all numbers are equal) there is no second largest, so the program prints a message.
   - Time O(N), one pass. Example: 4 9 7 9 -> output 7.

5. **Write a Program Prime number print from 1 to n.** *[Cloud IT Online Batch 13/14]*

   Answer: A prime number is greater than 1 and divisible only by 1 and itself. For each number i, test divisors from 2 up to sqrt(i).

   ```c
   #include <stdio.h>

   int main() {
       int n;
       scanf("%d", &n);
       for (int i = 2; i <= n; i++) {
           int isPrime = 1;
           for (int j = 2; j * j <= i; j++) {
               if (i % j == 0) { isPrime = 0; break; }
           }
           if (isPrime) printf("%d ", i);
       }
       return 0;
   }
   ```
   - Output for n = 20: 2 3 5 7 11 13 17 19

6. **Write a Program Floyd's triangle n=5:**

   ```text
   1
   0 1
   1 0 1
   0 1 0 1
   1 0 1 0 1
   ```
   *[Cloud IT Online Batch 13/14]*

   Answer: Row i has i values, and they alternate between 1 and 0. Every row ends with 1. The value at row i, column j is (i + j + 1) % 2.

   ```c
   #include <stdio.h>

   int main() {
       int n = 5;
       for (int i = 1; i <= n; i++) {
           for (int j = 1; j <= i; j++)
               printf("%d ", (i + j + 1) % 2);
           printf("\n");
       }
       return 0;
   }
   ```
   - Check: i = 3, j = 1 -> (3+1+1) % 2 = 1; j = 2 -> 0; j = 3 -> 1. Row 3 = 1 0 1.

7. **Write a C Program Find sum of the series:**

   ```text
   1+2+4+7+11+…….+N
   ```
   *[Cloud IT Online Batch 13/14]*

   Answer: The difference between terms grows by 1 each time: 2-1 = 1, 4-2 = 2, 7-4 = 3, 11-7 = 4. So next term = current term + d, and d increases by 1. Add terms while term <= N.

   ```c
   #include <stdio.h>

   int main() {
       int N;
       scanf("%d", &N);
       int term = 1, d = 1;
       long long sum = 0;
       while (term <= N) {
           sum += term;
           term += d;
           d++;
       }
       printf("Sum = %lld\n", sum);
       return 0;
   }
   ```
   - Example: N = 11 -> terms 1, 2, 4, 7, 11 -> Sum = 25.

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
   *[Cloud IT Online Batch 13/14]*

   Answer: Trace each call (x-- prints then decreases; --x decreases then passes).
   - fun(5): prints 5, x becomes 4, --x makes x = 3, calls fun(3).
   - fun(3): prints 3, x becomes 2, --x makes x = 1, calls fun(1).
   - fun(1): prints 1, x becomes 0, --x makes x = -1, calls fun(-1).
   - fun(-1): x < 0, returns at once.
   - Back in fun(1): prints x = -1.
   - Back in fun(3): prints x = 1.
   - Back in fun(5): prints x = 3.
   - Output (one per line): 5, 3, 1, -1, 1, 3

## Database Management System

1. **Consider a concurrent transaction schedule involving two data items, X and Y.**

   - T1: Read(X), Write(X), Read(Y), Write(Y)
   - T2: Read(Y), Write(Y), Read(X), Write(X)

   Describe how the standard 2PL protocol treats these transactions. Contrast with Strict 2PL. *[Cloud IT Online Batch 13/14]*

   Answer: Two-Phase Locking (2PL): every transaction has a growing phase (only acquires locks) and a shrinking phase (only releases locks). Once it releases one lock, it cannot acquire a new one.
   - Standard 2PL on T1, T2:
     - T1 locks X, T2 locks Y (each does its first operation).
     - T1 now needs Y (held by T2) and T2 needs X (held by T1). Both wait -> deadlock.
     - The schedules that do complete are conflict serializable. But 2PL does not prevent deadlock; one transaction must be aborted and restarted.
     - Locks can be released before commit, so a dirty read is possible: if T1 aborts, T2 must also abort (cascading rollback).
   - Strict 2PL:
     - Holds all exclusive (write) locks until the transaction commits or aborts.
     - No other transaction can read uncommitted data, so no cascading rollback; schedules are recoverable and cascadeless.
     - Deadlock in this example can still happen, because T1 and T2 access X and Y in opposite order.
   - Fix for the deadlock: lock in a fixed order (X then Y), or use deadlock detection / timeout.

2. **You are designing a database for a Library. Explain the relationship between a "Book" table and a "Borrower" table. Is it 1-to-1, 1-to-Many, or Many-to-Many? Justify your answer.** *[Cloud IT Online Batch 13/14]*

   Answer: It is Many-to-Many (M:N).
   - One borrower can borrow many books (over time).
   - One book can be borrowed by many different borrowers (over time, one after another).
   - Not 1:1 and not 1:N, because both sides can have many.
   - A relational table cannot store M:N directly, so add a junction table `Loan`:

   ```mermaid
   erDiagram
       BOOK ||--o{ LOAN : "is issued in"
       BORROWER ||--o{ LOAN : makes
       LOAN {
           int loan_id PK
           int book_id FK
           int borrower_id FK
           date issue_date
           date return_date
       }
   ```
   - `Loan` holds the two foreign keys, plus issue and return dates. Each Book-Loan and Borrower-Loan link is 1:N.

3. **Assuming an Employees table with the structure: employee_id, employee_name, department_id, and salary.**

   a. To find the total number of employees in each department.
   b. To calculate the average salary across all employees in the organization. *[Cloud IT Online Batch 13/14]*

   Answer:

   ```sql
   -- (a) employees in each department
   SELECT department_id, COUNT(*) AS total_employees
   FROM Employees
   GROUP BY department_id;

   -- (b) average salary of the whole organization
   SELECT AVG(salary) AS average_salary
   FROM Employees;
   ```
   - (a) GROUP BY makes one group per department; COUNT(*) counts rows in each group.
   - (b) No GROUP BY, so AVG works on all rows and returns one value.

4. **Suppose that we have a relational database with the following tables. Underlined attributes represent primary keys:**

   - Movies (mid, title, year)
   - People (pid, name)
   - Genres (gid, genre)
   - HasRole (pid, mid, role)
   - HasGenre (gid, mid)

   **Write an SQL query to return the number of movies that are romantic comedies.** *[Cloud IT Online Batch 13/14]*

   Answer: A romantic comedy is a movie that has both the genre "Romance" and the genre "Comedy". Join HasGenre with Genres, keep the two genres, group by movie and keep movies that have both.

   ```sql
   SELECT COUNT(*) AS romantic_comedies
   FROM (
       SELECT hg.mid
       FROM HasGenre hg
       JOIN Genres g ON g.gid = hg.gid
       WHERE g.genre IN ('Romance', 'Comedy')
       GROUP BY hg.mid
       HAVING COUNT(DISTINCT g.genre) = 2
   ) AS t;
   ```
   - The inner query returns the `mid` of movies with both genres. The outer query counts them.
   - The genre text ('Romance') depends on the values stored in the Genres table. <!-- verify -->

5. **What is the full meaning of SQL? List of the aggregate function. Write SQL Query of a table and its output.** *[Cloud IT Online Batch 13/14]*

   Answer: SQL = Structured Query Language. It is the standard language used to create, read, update and delete data in a relational database.
   - Aggregate functions work on a set of rows and return one value:
     - COUNT() - number of rows
     - SUM() - total of a column
     - AVG() - average
     - MIN() - smallest value
     - MAX() - largest value

   Table `Student`:
   ```
   id | name  | marks
   1  | Rahim | 80
   2  | Karim | 70
   3  | Salma | 90
   ```
   Query:
   ```sql
   SELECT COUNT(*) AS total, SUM(marks) AS sum_marks,
          AVG(marks) AS avg_marks, MAX(marks) AS max_marks
   FROM Student;
   ```
   Output:
   ```
   total | sum_marks | avg_marks | max_marks
   3     | 240       | 80        | 90
   ```

6. **Draw the ER diagram of the Library management system.** *[Cloud IT Online Batch 13/14]*

   Answer:

   ```mermaid
   erDiagram
       MEMBER ||--o{ LOAN : borrows
       BOOK ||--o{ LOAN : "issued in"
       AUTHOR }o--o{ BOOK : writes
       PUBLISHER ||--o{ BOOK : publishes
       MEMBER {
           int member_id PK
           string name
           string phone
       }
       BOOK {
           int book_id PK
           string title
           string isbn
       }
       LOAN {
           int loan_id PK
           date issue_date
           date return_date
       }
       AUTHOR {
           int author_id PK
           string name
       }
       PUBLISHER {
           int publisher_id PK
           string name
       }
   ```
   - Entities: Member, Book, Author, Publisher, Loan.
   - Member-Book is many-to-many, resolved by Loan. Author-Book is many-to-many. Publisher-Book is one-to-many.
   - PK = primary key. Crow's foot on the "many" side.

7. **Discuss about different types of relations in DBMS.** *[Cloud IT Online Batch 13/14]*

   Answer: A relationship shows how rows of one table are linked to rows of another table, using a primary key and a foreign key. There are three types.
   - One-to-One (1:1): one row in A matches at most one row in B. Example: Person - Passport. The foreign key is unique.
   - One-to-Many (1:N): one row in A matches many rows in B, but each row in B matches one row in A. Example: Department - Employee. The foreign key is on the "many" side.
   - Many-to-Many (M:N): many rows in A match many rows in B. Example: Student - Course. It needs a third junction table (Enrollment) that has both foreign keys.
   - Also: a self-referencing relationship, where a table links to itself. Example: Employee - Manager (both are employees).

## Computer Security

1. **Attacker steals private key of website that uses transport layer security and remains undetected. What can be done with a private key?** *[Cloud IT Online Batch 13/14]*

   Answer: The private key proves the identity of the server in TLS. Whoever holds it can act as the website.
   - Impersonate the server: run a fake site that shows the real certificate, so browsers trust it (phishing / man-in-the-middle).
   - Decrypt traffic: if the session key was exchanged with RSA, the attacker can decrypt recorded past and future sessions and read passwords and cookies.
   - Sign data as the server (for example, in the handshake).
   - Forward secrecy: if the site uses (EC)DHE key exchange, old recorded sessions stay safe. But the attacker can still impersonate the server until the certificate is revoked.
   - Fix: revoke the certificate, create a new key pair and certificate, use forward secrecy, and store keys in an HSM.

2. **A & B are two frames in a browser loaded from different origins. Why is it a reasonable security policy to allow A to navigate B to another origin based only on whether the display area of A contains the display area of B and A has control over the area?** *[Cloud IT Online Batch 13/14]*

   Answer: This is the "descendant" frame navigation policy: a frame may navigate a frame that is nested inside it.
   - If B's display area lies inside A's display area, A already controls those pixels. A could cover B with its own content (overlay, resize, remove B), so navigating B gives A no new power.
   - A user sees A's page as a whole, so a change in a child area is seen as A's own content.
   - It is not based on origin, so it stays simple and needs no origin comparison, and legitimate uses (ads, widgets, embedded pages) keep working.
   - It is safe because an unrelated frame (not a descendant, e.g. a sibling or parent) cannot navigate B, so it cannot replace content the user believes belongs to another site.
   <!-- verify -->

3. **Describe a man-in-the-middle attack on the Diffie-Hellman key exchange protocol in which the adversary generates two public key pairs for the attack.** *[Cloud IT Online Batch 13/14]*

   Answer: Plain Diffie-Hellman does not authenticate the parties, so Mallory can sit between Alice and Bob. Public values: prime p and generator g. Mallory makes two key pairs (m1, g^m1) and (m2, g^m2).

   ```mermaid
   sequenceDiagram
       participant Alice
       participant Mallory
       participant Bob
       Alice->>Mallory: A = g^a mod p
       Mallory->>Bob: M1 = g^m1 mod p
       Bob->>Mallory: B = g^b mod p
       Mallory->>Alice: M2 = g^m2 mod p
   ```
   - Alice computes K1 = (M2)^a = g^(a x m2). Mallory computes the same K1 = A^m2.
   - Bob computes K2 = (M1)^b = g^(b x m1). Mallory computes the same K2 = B^m1.
   - Alice thinks K1 is shared with Bob; Bob thinks K2 is shared with Alice. Mallory decrypts each message with one key, reads or changes it, and re-encrypts it with the other.
   - Prevention: authenticate the exchanged values with digital signatures / certificates (authenticated DH, STS protocol, TLS).

4. **Preserving confidentiality, integrity, and availability of data is a restatement of the concern over falsification, masquerade, and denial of service. Explain how the first three concepts relate to the last four.** *[Cloud IT Online Batch 13/14]*

   Answer: Confidentiality, Integrity and Availability (CIA) are the security goals. Disclosure, falsification, masquerade and denial of service are the attacks (threats) that break them.
   - Confidentiality <- unauthorized disclosure (snooping, eavesdropping). Data is read by a person who should not see it.
   - Integrity <- falsification (data is modified or forged) and masquerade (an attacker pretends to be another user, so the origin of data is false).
   - Availability <- denial of service (users are stopped from accessing the system or data).
   - Masquerade also affects confidentiality and integrity, since a fake identity is used to read or change data.
   - So protecting CIA means preventing these four threats.
   <!-- verify -->

5. **In order to prevent that, the company decided to add end-to-end encryption techniques. Which layer of the OSI model is suitable to work in, considering parameters like development time, software maintainability, and development cost? Give reasons for your concepts.** *[Cloud IT Online Batch 13/14]*

   Answer: The Transport layer (Layer 4), using TLS, is the best trade-off. The Application layer gives the strongest true end-to-end protection but costs more.
   - Development time: TLS libraries (OpenSSL etc.) are ready. Only configuration and certificates are needed, with almost no change in application logic.
   - Maintainability: a standard protocol; updates and cipher changes come from the library, and only certificates must be renewed.
   - Cost: low, since no custom cryptography is written, and cryptography written by hand is risky.
   - Comparison:
     - Application layer: needs custom key management, highest effort. Use only when even the server must not read the data.
     - Network layer (IPsec): OS/VPN level, complex to configure per host.
     - Data link layer: protects one hop only, not end-to-end.
   <!-- verify -->

6. **Difference between spoofing and sniffing.** *[Cloud IT Online Batch 13/14]*

   Answer:

   | Basis | Spoofing | Sniffing |
   |---|---|---|
   | Meaning | Pretending to be another trusted device or user | Capturing and reading network traffic |
   | Type | Active attack | Mostly passive attack |
   | Goal | Fake identity, gain access or trust | Steal information (passwords, data) |
   | Attacks on | Authenticity / integrity | Confidentiality |
   | Examples | IP spoofing, ARP spoofing, email spoofing | Wireshark, packet capture on Wi-Fi |
   | Prevention | Packet filtering, ARP inspection, authentication | Encryption (TLS, VPN), switched network |

## Computer Networks

1. **Compare between TCP and UDP: their connection, reliability, speed. One real-life use case of UDP.** *[Cloud IT Online Batch 13/14]*

   Answer:

   | Basis | TCP | UDP |
   |---|---|---|
   | Connection | Connection-oriented (3-way handshake) | Connectionless |
   | Reliability | Reliable: acknowledgements, retransmission, ordered delivery | Unreliable: no ack, no order guarantee |
   | Speed | Slower (overhead, flow and congestion control) | Faster (small 8-byte header) |
   | Header size | 20-60 bytes | 8 bytes |
   | Flow control | Yes | No |
   | Example | HTTP, FTP, email | DNS, VoIP, video streaming |

   - Real-life use of UDP: live video call or online gaming. A lost packet is better ignored than resent late, because delay is worse than a small loss.

2. **Apply the concept of IP addressing and routing to explain how packets are delivered across networks using Open Shortest Path First (OSPF) at the network layer.** *[Cloud IT Online Batch 13/14]*

   Answer: OSPF is a link-state routing protocol used inside one autonomous system. Each router learns the full network map and calculates the shortest path itself.

   ```mermaid
   flowchart LR
       A[Hello: find neighbours] --> B[Exchange LSAs]
       B --> C[Build LSDB]
       C --> D[Dijkstra SPF]
       D --> E[Routing table]
   ```
   - Each interface has an IP address and a cost (based on bandwidth). Routers find neighbours with Hello packets.
   - Routers flood Link State Advertisements (LSAs), so every router has the same Link State Database (LSDB).
   - Each router runs Dijkstra's shortest path first algorithm on the LSDB and puts the best routes in its routing table.
   - Packet delivery: the source puts the destination IP in the packet and sends it to its default gateway. Each router does a longest-prefix match in its routing table, reduces TTL by 1 and forwards to the next hop. The last router delivers it to the destination network.
   - If a link fails, LSAs are flooded again and routes are recalculated. Large networks are split into areas (Area 0 is the backbone) to reduce load.

3. **Explain the logic of a "Checksum". How is it used to verify data integrity during file transfer?** *[Cloud IT Online Batch 13/14]*

   Answer: A checksum is a small value calculated from the data. The sender sends it with the data; the receiver calculates it again and compares.
   - Sender: split data into equal-size words, add them (wrap the carry back around), take the 1's complement of the sum. This is the checksum.
   - Receiver: add all words including the checksum. If the result is all 1s, no error is found. Otherwise the data is corrupted.
   - Example (8-bit): words 10110011 and 01011010. Sum = 100001101 -> wrap carry -> 00001110 -> complement = 11110001 (checksum).
   - Receiver check: 10110011 + 01011010 + 11110001 = wrap -> 11111111 -> accepted.
   - File transfer: a hash such as MD5 or SHA-256 is published with the file. After download, the user computes the hash again. If both match, the file is not damaged or changed.
   - Limit: a simple checksum can miss some errors; CRC and hashes detect more.

4. **Write down the functionality of the OSI model.** *[Cloud IT Online Batch 13/14]*

   Answer: The OSI model divides network communication into 7 layers. Each layer does one job and serves the layer above it.
   - Layer 7 Application: gives network services to the user (HTTP, FTP, SMTP, DNS).
   - Layer 6 Presentation: translation, encryption/decryption, compression.
   - Layer 5 Session: creates, manages and ends sessions; synchronization.
   - Layer 4 Transport: end-to-end delivery, segmentation, flow and error control (TCP, UDP).
   - Layer 3 Network: logical (IP) addressing and routing (routers).
   - Layer 2 Data Link: framing, MAC addressing, error detection, access control (switches).
   - Layer 1 Physical: sends raw bits over the medium; voltage, cables, connectors.
   - Memory trick (top to bottom): All People Seem To Need Data Processing.

5. **CRC is a redundancy error technique used to determine the error. Suppose the original data is 11100 and the divisor is 1001.** *[Cloud IT Online Batch 13/14]*

   Answer: Divisor 1001 has 4 bits, so append 4 - 1 = 3 zeros to the data. Dividend = 11100000. Divide using modulo-2 (XOR) division.

   ```
   Step 1: 1110 XOR 1001 = 0111   -> remainder 111, bring down next bit 0
   Step 2: 1110 XOR 1001 = 0111   -> remainder 111, bring down next bit 0
   Step 3: 1110 XOR 1001 = 0111   -> remainder 111, bring down next bit 0
   Step 4: 1110 XOR 1001 = 0111   -> remainder 111, bring down next bit 0
   Step 5: 1110 XOR 1001 = 0111   -> last bit used, remainder 111
   ```
   - CRC (remainder) = 111
   - Transmitted frame = data + CRC = 11100 111 = 11100111
   - Polynomial check: divisor x^3 + 1; x^7 + x^6 + x^5 mod (x^3 + 1) = x + 1 + x^2 = 111. It matches.
   - Receiver: divide 11100111 by 1001. Remainder is 000, so no error.

## Object-Oriented Programming

1. **Explain the concept of Inheritance in Object-Oriented Programming. Name and briefly describe three common types of inheritance used in OOP.** *[Cloud IT Online Batch 13/14]*

   Answer: Inheritance lets a new class (child/derived/subclass) get the properties and methods of an existing class (parent/base/superclass). It gives code reuse and an "is-a" relationship.
   - Benefits: code reuse, easy extension, method overriding for runtime polymorphism.
   - Types:
     - Single: one child inherits from one parent. `B extends A`.
     - Multilevel: a chain of inheritance. `C extends B`, `B extends A`.
     - Hierarchical: many children inherit from one parent. `B extends A`, `C extends A`.
   - Others: multiple (one child, many parents - C++, or Java through interfaces) and hybrid (a mix of the above).
   - Example: `class Animal { void eat() {} }` and `class Dog extends Animal { void bark() {} }`. A Dog object can call both `eat()` and `bark()`.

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
   **Mention which of the methods overload, override, and hide superclass methods. What about the remaining method?** *[Cloud IT Online Batch 13/14]*

   Answer: (Treat the classes as A and B.) Overload = same name, different parameters. Override = same signature, instance method. Hide = same signature, static method.
   - `B.m1(int)`: overloads `A.m1()`. The parameter list is different. (Being static does not matter.)
   - `B.m2(int)`: overrides `A.m2(int)`. Same signature, both instance methods.
   - `B.m3(String)`: overloads `A.m3(int)`. Different parameter type.
   - `B.m4(int)`: hides `A.m4(int)`. Same signature, both static.
   - Remaining: `A.m1()` and `A.m3(int)` are not changed. B inherits them as they are.
   - The code as written will not compile because "Class A" has a space in the name; it should be `ClassA`.

3. **What is Polymorphism? Discuss about different types of Polymorphism with example?** *[Cloud IT Online Batch 13/14]*

   Answer: Polymorphism means "many forms". The same method name or operator behaves differently depending on the context.
   - Compile-time (static) polymorphism: decided by the compiler.
     - Method overloading: same name, different parameters.
     - Operator overloading (C++): `+` works on numbers and on user classes.
   - Run-time (dynamic) polymorphism: decided when the program runs.
     - Method overriding: a child class gives its own version of a parent method; the version is chosen from the actual object type (virtual function in C++).

   ```java
   class Shape { void draw() { System.out.println("Shape"); } }
   class Circle extends Shape { void draw() { System.out.println("Circle"); } }

   Shape s = new Circle();
   s.draw();      // prints Circle (run-time)
   // add(int a, int b) and add(double a, double b) -> compile-time
   ```
   - Benefit: flexible, extensible code with one interface.

4. **What is Multithreading programming? Why is multithreading used in programming?** *[Cloud IT Online Batch 13/14]*

   Answer: A thread is the smallest unit of execution inside a process. Multithreading means running two or more threads at the same time inside one program, sharing the same memory.
   - Why it is used:
     - Better CPU use: on multi-core CPUs threads run in parallel.
     - Responsive apps: the UI thread stays free while another thread does a long task (download, file read).
     - Faster: a big job is split into small parts.
     - Cheaper than processes: threads share memory, and creating or switching is faster.
     - Servers handle many client requests at once.
   - Problems: race conditions, deadlock. Solved with synchronization (locks, mutex, semaphore).
   - Example: a web browser loads the page, plays a video and accepts user clicks using different threads.

## Software Engineering

1. **Assume a banking application wants to add a fingerprint system for their App. Write one functional requirement and one security requirement.** *[Cloud IT Online Batch 13/14]*

   Answer:
   - Functional requirement (what the system does): The system shall allow a registered user to log in and approve transactions by scanning the fingerprint on the device, with a PIN option if the scan fails.
   - Security requirement (how it must be protected): Fingerprint data shall be stored only on the device in secure hardware (Secure Enclave / Android Keystore) in encrypted form (AES-256), and shall never be sent to the bank server. After 5 failed scans the biometric login shall be locked and the PIN / OTP required.

2. **What is Version Control (e.g., Git)? Explain the specific difference between "Committing" code and "Pushing" code.** *[Cloud IT Online Batch 13/14]*

   Answer: Version control is a system that records changes to files over time. It lets a team work together, see history and go back to an older version. Git is a distributed version control system: each developer has a full copy of the repository.
   - Benefits: history, branching and merging, teamwork, backup.

   | Basis | Commit | Push |
   |---|---|---|
   | Where | Local repository | From local to remote repository (GitHub) |
   | What it does | Saves a snapshot of staged changes | Uploads local commits to the remote |
   | Command | `git commit -m "message"` | `git push origin main` |
   | Internet | Not needed | Needed |
   | Visible to team | No | Yes |

   - Flow: `git add` -> `git commit` -> `git push`.

3. **Which system did you build for a real-life software project? What problems you faced during that time and how to solve this?** *[Cloud IT Online Batch 13/14]*

   Answer: This is a personal question, so use your own project. Sample structure (replace with your real details):
   - System: Library Management System (web app, PHP/MySQL or Java/Spring Boot). It handled book records, member registration, issue and return, and fine calculation.
   - My role: requirement gathering, database design, backend coding, testing.
   - Problem 1: Unclear requirements that changed often. Solution: small iterations, regular meetings with the user, and a written requirement document.
   - Problem 2: Slow queries as data grew. Solution: added indexes, rewrote joins, used pagination.
   - Problem 3: Bugs in issue/return logic. Solution: test cases, code review, and Git branches to test safely.
   - Problem 4: Security (SQL injection, weak passwords). Solution: prepared statements, password hashing, role-based access.
   - Result: system delivered and used; lesson learned: plan, test early, and communicate.
   <!-- verify -->

4. **Given the following values, compute function point when all complexity adjustment factor (CAF) and weighting factors are average:**

   - User Input = 50
   - User Output = 40
   - User Inquiries = 35
   - User Files = 6
   - External Interface = 4

   *[Cloud IT Online Batch 13/14]*

   Answer: Average weights: Input 4, Output 5, Inquiry 4, Files 10, External Interface 7.
   - Unadjusted FP (UFP) = 50 x 4 + 40 x 5 + 35 x 4 + 6 x 10 + 4 x 7
   - UFP = 200 + 200 + 140 + 60 + 28 = 628
   - There are 14 general system characteristics. Average value = 3 each, so sum = 14 x 3 = 42.
   - CAF = 0.65 + 0.01 x 42 = 0.65 + 0.42 = 1.07
   - FP = UFP x CAF = 628 x 1.07 = 671.96
   - Final answer: FP is about 672

## Artificial Intelligence & Machine Learning

1. **Suppose your dataset has missing values and noise. How would you preprocess it?** *[Cloud IT Online Batch 13/14]*

   Answer: Data preprocessing cleans raw data before model training. Steps:
   - Understand the data: check the count of missing values, data types and outliers.
   - Missing values:
     - Delete rows/columns if very few rows or a column is mostly empty.
     - Fill numeric values with mean or median (median if outliers exist), categorical with mode.
     - Use KNN or regression imputation for better accuracy; add a "missing" flag column if missingness is meaningful.
   - Noise:
     - Binning: sort values, put them in bins, replace with the bin mean.
     - Smoothing with a moving average or regression.
     - Find outliers with z-score or IQR, then remove or cap them.
     - Clustering: values far from all clusters are noise.
   - Then: remove duplicates, scale/normalize (min-max, standardization), encode categories (one-hot), and split into train/test sets.

2. **Compare and contrast the three fundamental paradigms of Machine Learning: Supervised Learning, Unsupervised Learning, and Reinforcement Learning.** *[Cloud IT Online Batch 13/14]*

   Answer:

   | Basis | Supervised | Unsupervised | Reinforcement |
   |---|---|---|---|
   | Data | Labeled (input + output) | Unlabeled | No fixed dataset; agent interacts with environment |
   | Goal | Predict the label | Find hidden patterns/groups | Maximize total reward |
   | Feedback | Correct answer given | None | Reward or penalty |
   | Tasks | Classification, regression | Clustering, dimensionality reduction | Sequential decisions, control |
   | Algorithms | Linear regression, decision tree, SVM | K-means, PCA | Q-learning, policy gradient |
   | Example | Spam detection | Customer grouping | Game playing, robot control |

## Digital Logic Design

1. **What is a Universal Gate? Prove that the NAND Gate is a Universal Gate.** *[Cloud IT Online Batch 13/14]*

   Answer: A universal gate is a gate that can build any other gate (AND, OR, NOT) and so any Boolean function. NAND and NOR are universal gates.

   Proof for NAND (`|` here means NAND, A NAND B = (A.B)'):
   - NOT: connect both inputs together. A NAND A = (A.A)' = A'
   - AND: NAND followed by a NOT. (A NAND B) NAND (A NAND B) = ((A.B)')' = A.B
   - OR: NOT both inputs, then NAND. (A' NAND B') = (A'.B')' = A + B (De Morgan's law)

   ```
   NOT:   A ----|\
                | )o---- A'
        A ----|/

   AND:   A ----|\
                | )o--+--|\
        B ----|/      |  | )o---- A.B
                      +--|/

   OR:    A ----|\o---|\
                     | )o---- A + B
        B ----|\o---|/
   ```
   - Since AND, OR and NOT can all be made from NAND only, NAND is a universal gate.

## Math

1. **A rectangle and a square have the same area. The square has a perimeter of 32 meters. The width of the rectangle is 4 meters. Find the length of the rectangle (in meters).** *[Cloud IT Online Batch 13/14]*

   Answer:
   - Square perimeter = 4 x side = 32, so side = 32 / 4 = 8 m
   - Square area = 8 x 8 = 64 m^2
   - Rectangle area = length x width = 64, width = 4 m
   - Length = 64 / 4 = 16 m
   - Final answer: 16 meters
