<!-- TOC START -->
**Table of Contents** — 12 topics · 55 questions

| # | Topic | Questions |
|---|---|---|
| 1 | [Data Structures (8)](#data-structures-8) | 8 |
| 2 | [Programming & Problem Solving (8)](#programming--problem-solving-8) | 8 |
| 3 | [Database (DBMS & SQL) (8)](#database-dbms--sql-8) | 8 |
| 4 | [Algorithms (7)](#algorithms-7) | 7 |
| 5 | [Computer Networks (6)](#computer-networks-6) | 6 |
| 6 | [Computer Network Security (5)](#computer-network-security-5) | 5 |
| 7 | [Software Engineering (4)](#software-engineering-4) | 4 |
| 8 | [AI & Machine Learning (3)](#ai--machine-learning-3) | 3 |
| 9 | [Object-Oriented Programming (3)](#object-oriented-programming-3) | 3 |
| 10 | [Digital Logic Design (1)](#digital-logic-design-1) | 1 |
| 11 | [Operating System (1)](#operating-system-1) | 1 |
| 12 | [Mathematics (1)](#mathematics-1) | 1 |

<!-- TOC END -->

---

Model answers for: Cloud IT Online Batch 13/14 — Assignment for written exam.

Every answer is sized to be written by hand in about 5 minutes on an A4 script with a 1 inch ruled margin — roughly 13 ruled lines, or fewer when a diagram, table or program takes the space.

---

## Data Structures (8)

1. **In a B+ tree, each node can have a maximum of 4 child pointers (order m = 4). From height 0 to height 2 (where height 0 is the root), what is the maximum number of keys that can be stored across all nodes in the tree?** [hand-note/data-structure.md/B+ tree]

   Answer: In a B+ tree of order m a node holds at most m child pointers and m − 1 keys. With m = 4 a node holds 3 keys, and height h holds 4^h nodes.
   ```
   height 0 : 4^0 =  1 node  x 3 =  3
   height 1 : 4^1 =  4 nodes x 3 = 12
   height 2 : 4^2 = 16 nodes x 3 = 48
                           Total = 63 keys
   ```
   - Answer 63. Formula: m^(h+1) − 1 = 4³ − 1 = 63.

2. **You have two stacks. Explain the logic required to implement a Queue (FIFO) using only these two stacks.** [hand-note/data-structure.md/Queue]

   Answer: Pouring one stack into another reverses the order, which turns LIFO into FIFO. Use `inStack` for arrivals and `outStack` for departures.
   - enqueue(x): push x on `inStack`.
   - dequeue(): if `outStack` is empty, pour all of `inStack` in, then pop.
   - If `outStack` is not empty, pop directly; pouring mid-way breaks the order.
   ```
   enqueue 1,3,5      after pouring
   |5| | |            | | |1| <- leaves first
   |3| | |    -->     | | |3|
   |1| | |            | | |5|
   ```
   - enqueue O(1); dequeue O(n) worst case but O(1) amortised.

3. **Problem solved more efficiently in adjacency list representation then adjacency matrix representation and problem solved more effective in adjacency matrix adjacency list.** [hand-note/algorithm.md/Graph Representation]

   Answer: Both store the same graph but answer different questions cheaply.

   | Operation | Adjacency list | Adjacency matrix |
   |---|---|---|
   | Space | O(V + E) | O(V²) |
   | Is edge (u, v) present? | O(degree of u) | O(1) |
   | All neighbours of u | O(degree of u) | O(V) |
   | Suits | Sparse graphs | Dense graphs |

   - List wins for BFS, DFS, Dijkstra, topological sort, cycle detection and Kruskal's MST — all scan only real edges.
   - Matrix wins for repeated O(1) edge queries, Floyd-Warshall, and counting paths of length k by A^k.

4. **Consider a hash table of size 13 strong entities with integer keys. Suppose the hash function is h(k) = k mod 13. Insert in the given order entries with keys 10, 3, 6, 16, 17, 19, 10, 3, 6, 16, 17, 19 into the hash table using linear probing to resolve collisions. Show all the work.** [hand-note/data-structure.md/Hashing]

   Answer: Slots 0 to 12; on a collision try (h(k) + i) mod 13. Homes: h(10)=10, h(3)=3, h(6)=6, h(16)=3, h(17)=4, h(19)=6.

   | Insert | Probing | Placed |
   |---|---|---|
   | 10, 3, 6 | homes free | 10, 3, 6 |
   | 16, 17, 19 | home busy → next free | 4, 5, 7 |
   | 10, 3, 6 | 11 free; 3-7 busy → 8; 6-8 busy → 9 | 11, 8, 9 |
   | 16, 17, 19 | 3-11 busy → 12; wrap to 0; then 1 | 12, 0, 1 |

   ```
   slot : 0  1  2  3  4  5  6  7  8  9 10 11 12
   key  :17 19 -- 3 16 17  6 19  3  6 10 10 16
   ```
   - Load factor 12/13 ≈ 0.92. Long probes show `primary clustering`.
   - Quadratic probing or double hashing avoids that clustering.

5. **Given an adjacency list representation for a complete binary tree on 7 vertices, give the equivalent adjacency matrix representation. Assume that vertices are numbered from 1 to 7 as in a binary heap.** [hand-note/algorithm.md/Graph Representation]

   Answer: Children of i are 2i and 2i + 1, giving edges (1,2) (1,3) (2,4) (2,5) (3,6) (3,7). List: 1→2,3; 2→1,4,5; 3→1,6,7; 4→2; 5→2; 6→3; 7→3.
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
   - Symmetric, zero diagonal; 12 ones for 6 edges in 49 cells — why a tree is kept as a list.

6. **Linked list, doubly linked list and circular linked list explains with diagram.** [hand-note/data-structure.md/Linked List]

   Answer: A linked list keeps elements in separate nodes, each holding data and a pointer to the next, so insertion needs no shifting.
   ```
   Singly   |10|*-|-->|20|*-|-->|30|NULL|
   Doubly   |NULL|10|*|<-->|*|20|*|<-->|*|30|NULL|
   Circular +->|10|*-|-->|20|*-|-->|30|*-|-+
            +-----------------------------+
   ```
   - Singly: 1 pointer, least memory, but deleting needs the previous node.
   - Doubly: 2 pointers, walks both ways, deletes a known node in O(1).
   - Circular: no NULL end, so traversal stops by watching for the head.
   - Uses: stack; browser back and forward, LRU cache; round-robin scheduling.

7. **Difference between Stack and Queue. Write about 2 problems solved by stack and queue.** [hand-note/data-structure.md/Stack]

   Answer: Both are linear structures, differing in which element leaves first.

   | Point | Stack | Queue |
   |---|---|---|
   | Order | LIFO — Last In, First Out | FIFO — First In, First Out |
   | Ends used | One end only, the top | Rear inserts, front removes |
   | Operations | push, pop, peek | enqueue, dequeue, front |
   | Real picture | A pile of plates | A ticket counter line |

   - Stack 1 — balanced parentheses: push an opening bracket, pop and match on a closing one.
   - Stack 2 — function calls: the call stack holds each call's return address and locals.
   - Queue 1 — BFS: the queue holds the frontier, giving the shortest path in an unweighted graph.
   - Queue 2 — CPU and printer scheduling, in arrival order.

8. **What is Hash function? Describe it.** [hand-note/data-structure.md/Hashing]

   Answer: A hash function turns a key of any size into a fixed-size integer used as an array index, so `index = h(key)`.
   - The position is computed, not searched, so operations take O(1) on average.
   - A good one is fast, deterministic, uniform, and uses every part of the key.
   - Division method: h(k) = k mod m, m a prime not near a power of 2.
   - Mid-square: square the key, take the middle digits. Folding: split the key into parts, add, take mod m.
   - Collision — two keys giving one index; it can only be resolved, not avoided.
   - Separate chaining keeps a linked list at each slot.
   - Open addressing probes for a free slot: linear, quadratic, double hashing.
   - Used in database indexes, symbol tables, caches and SHA-256 passwords.

## Programming & Problem Solving (8)

1. **Draw or describe a Flowchart to determine the largest of three distinct numbers (A, B, C).** [hand-note/c-programming.md/Algorithms, Flowcharts & Pseudocode]

   Answer: Compare A with B first, then compare the winner with C. Two comparisons are enough for three distinct numbers.
   ```mermaid
   flowchart TD
       S([Start]) --> I[/Read A, B, C/] --> D1{A > B?}
       D1 -->|Yes| D2{A > C?}
       D1 -->|No| D3{B > C?}
       D2 -->|Yes| PA[/Print A/]
       D2 -->|No| PC1[/Print C/]
       D3 -->|Yes| PB[/Print B/]
       D3 -->|No| PC2[/Print C/]
       PA & PC1 & PB & PC2 --> E([Stop])
   ```
   - Oval is start and stop, parallelogram is input and output, diamond is a decision.
   - The numbers are distinct, so equality is not handled; otherwise use `>=`.

2. **Write a function to find the smallest element from an array.** [hand-note/c-programming.md/Arrays]

   Answer: Take the first element as the smallest, then scan the rest once and replace it whenever a smaller value appears.
   ```c
   int findSmallest(int a[], int n) {
       int min = a[0];                  /* assume the first is smallest */
       for (int i = 1; i < n; i++)
           if (a[i] < min) min = a[i];
       return min;
   }
   /* {25, 8, 43, 3, 17} -> 3 */
   ```
   - Time O(n), space O(1), with exactly n − 1 comparisons.
   - Starting from `a[0]` matters, since starting from 0 fails on all-negative data.
   - The caller must ensure n > 0.

3. **Given two integers A and B as input, write a program to compute the least common multiple (LCM) of A and B.** [hand-note/math.md/Number Theory — GCD & LCM]

   Answer: Use LCM(a, b) × GCD(a, b) = a × b, taking the GCD from the Euclidean algorithm.
   ```c
   int gcd(int a, int b) {              /* Euclidean algorithm */
       while (b) { int t = b; b = a % b; a = t; }
       return a;
   }
   int lcm(int a, int b) { return (a / gcd(a, b)) * b; }
   /* a=12, b=18 -> gcd 6 -> lcm = (12/6)*18 = 36 */
   ```
   - Time O(log(min(a, b))).
   - `(a / gcd) * b` is used instead of `(a * b) / gcd`, because a × b can overflow.

4. **Write a code in C/C++ that will output the 2nd largest number. (If N ≥ 1)** [hand-note/c-programming.md/Arrays]

   Answer: Scan once keeping the largest and second largest so far, so no sorting is needed and the cost stays O(n).
   ```c
   int first = INT_MIN, second = INT_MIN;
   for (int i = 0; i < n; i++) {
       if (a[i] > first)                        { second = first; first = a[i]; }
       else if (a[i] > second && a[i] != first)   second = a[i];
   }
   if (second == INT_MIN) printf("No second largest\n");
   else printf("Second largest = %d\n", second);
   /* 12, 35, 1, 10, 35 -> first=35, second=12 */
   ```
   - The `a[i] != first` test stops a repeated maximum becoming the second largest.
   - If N = 1, or all values are equal, there is no second largest.

5. **Write a Program Prime number print from 1 to n.** [hand-note/math.md/Number Theory — Primes]

   Answer: A prime is greater than 1 with no divisor but 1 and itself. Testing divisors up to √i is enough, as a larger factor has a matching smaller one.
   ```c
   for (int i = 2; i <= n; i++) {
       int isPrime = 1;
       for (int j = 2; j * j <= i; j++)          /* j <= sqrt(i) */
           if (i % j == 0) { isPrime = 0; break; }
       if (isPrime) printf("%d ", i);
   }
   /* n = 20 -> 2 3 5 7 11 13 17 19 */
   ```
   - The loop starts at 2, since 1 is not prime, and `j * j <= i` avoids calling sqrt().
   - Time O(n√n); for large n the Sieve of Eratosthenes is better at O(n log log n).

6. **Write a Program Floyd's triangle n=5:** [hand-note/c-programming.md/Loops & Control Statements]

   ```text
   1
   0 1
   1 0 1
   0 1 0 1
   1 0 1 0 1
   ```

   Answer: The pattern asked for is the 0-1 triangle: row i holds i numbers, and a cell is 1 when (row + column) is even.
   ```c
   for (int i = 1; i <= 5; i++) {
       for (int j = 1; j <= i; j++)
           printf("%d ", (i + j) % 2 == 0 ? 1 : 0);
       printf("\n");
   }
   Output:  1
            0 1
            1 0 1
            0 1 0 1
            1 0 1 0 1
   ```
   - Note: classic Floyd's triangle prints consecutive numbers (1 / 2 3 / 4 5 6); the question shows the 0-1 variant.

7. **Write a C Program Find sum of the series:** [hand-note/c-programming.md/Loops & Control Statements]

   ```text
   1+2+4+7+11+…….+N
   ```

   Answer: Each term is the previous term plus a gap that grows by one: 1, then +1 gives 2, +2 gives 4, +3 gives 7, +4 gives 11. Here N is the last term, not the number of terms, so keep adding while the term is at most N.
   ```c
   int N, term = 1, gap = 1, sum = 0;
   scanf("%d", &N);                     /* N = last term, e.g. 11 */
   while (term <= N) {
       printf("%d ", term);
       sum += term;
       term += gap;                     /* next term */
       gap++;                           /* gap grows 1, 2, 3, ... */
   }
   printf("\nSum = %d\n", sum);
   /* N = 11 -> 1 2 4 7 11, Sum = 25 */
   ```
   - If N is not itself a term (for example N = 10), the loop stops at the last term not above N: 1 2 4 7, Sum = 14.
   - The k-th term is T(k) = 1 + k(k−1)/2, so T(5) = 1 + 10 = 11, which matches.
   - The sum of the first k terms is k + (k³ − k)/6, so for k = 5 it is 5 + 20 = 25.

8. **Output find out from recursion:** [hand-note/c-programming.md/Recursion + Operators]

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

   Answer: `printf("%d\n", x--)` prints x then decreases it, while `fun(--x)` decreases x first and then passes it, so x drops by 2 before each call.
   ```
   fun(5): print 5, x=4, --x -> 3, call fun(3)
     fun(3): print 3, x=2, --x -> 1, call fun(1)
       fun(1): print 1, x=0, --x -> -1, call fun(-1)
         fun(-1): x < 0, return
       print -1
     print 1
   print 3
   Output: 5  3  1  -1  1  3   (one per line)
   ```
   - Each level prints twice, going down and coming back, except the last call.
   - `x` is a separate local copy per call, so the second print shows that call's own x.

## Database (DBMS & SQL) (8)

1. **Consider a concurrent transaction schedule involving two data items, X and Y.**

   * T1: Read(X), Write(X), Read(Y), Write(Y)
   * T2: Read(Y), Write(Y), Read(X), Write(X)

   **Describe how the standard 2PL protocol treats these transactions. Contrast with Strict 2PL.** [hand-note/database.md/Transactions & Concurrency Control]

   Answer: 2PL gives each transaction a growing phase that only takes locks and a shrinking phase that only releases them. It guarantees a conflict-serializable schedule.
   - T1 locks and writes X while T2 locks and writes Y; T1 then asks for Y and T2 for X, so both wait — a `deadlock`.
   - 2PL does not prevent deadlock, so the DBMS detects it with a wait-for graph and aborts one transaction.
   - Basic 2PL may release a lock before commit, so an abort forces others to roll back — a `cascading rollback` from a dirty read.

   | Point | Basic 2PL | Strict 2PL |
   |---|---|---|
   | Write locks released | In the shrinking phase | Only at commit or abort |
   | Cascading rollback | Possible | Not possible |
   | Deadlock possible | Yes | Yes |

   - Here the deadlock happens under both, since the conflict is in the lock order, not the release policy. Strict 2PL only removes the cascading rollback, which is why real systems use it.

2. **You are designing a database for a Library. Explain the relationship between a "Book" table and a "Borrower" table. Is it 1-to-1, 1-to-Many, or Many-to-Many? Justify your answer.** [hand-note/database.md/ER Diagram & Database Design]

   Answer: The relationship is `Many-to-Many (M:N)`.
   - One borrower borrows many books over time, and one book title is borrowed by many different borrowers one after another, so both sides are "many".
   - A relational database cannot hold M:N directly, so a junction table `Borrows` is created.
   - It carries both primary keys as foreign keys plus the attributes of the relationship — issue date, due date, return date.
   ```
   BOOK (book_id PK) --1---M-- BORROWS --M---1-- BORROWER (borrower_id PK)
         title, author           loan_id PK           name, phone
                                 book_id FK, borrower_id FK
                                 issue_date, due_date, return_date
   ```
   - So the M:N becomes two 1:M relations — Book to Borrows, and Borrower to Borrows.
   - If each physical copy is tracked, Book to Copy is 1:M and the loan is between Copy and Borrower, but over time it is still M:N.

3. **Suppose that we have a relational database with the following tables. Underlined attributes represent primary keys:** [hand-note/database.md/ER Diagram & Database Design]

   * Movies (mid, title, year)
   * People (pid, name)
   * Genres (gid, genre)
   * HasRole (pid, mid, role)
   * HasGenre (gid, mid)

   Answer: The schema has three entity tables and two relationship tables.
   - Movies(mid, title, year) holds one row per film, keyed by mid.
   - People(pid, name) holds actors, directors and crew, keyed by pid.
   - Genres(gid, genre) holds the genre list, keyed by gid.
   - HasRole(pid, mid, role) links a person to a movie and records what they did in it, keyed by (pid, mid, role) with pid and mid as foreign keys.
   - So People to Movies is many-to-many — one person acts in many films, one film has many people.
   - HasGenre(gid, mid) links a genre to a movie, keyed by (gid, mid), also many-to-many.
   - Both are junction tables, since a relational database cannot store M:N directly; each splits it into two one-to-many relations.

4. **Write an SQL query to return the number of movies that are romantic comedies.** [hand-note/database.md/SQL SELECT Queries]

   Answer: A romantic comedy carries both 'Romance' and 'Comedy', so the two genre rows must be grouped per movie and counted.
   ```sql
   SELECT COUNT(*) AS romantic_comedies
   FROM ( SELECT hg.mid
          FROM HasGenre hg JOIN Genres g ON g.gid = hg.gid
          WHERE g.genre IN ('Romance', 'Comedy')
          GROUP BY hg.mid
          HAVING COUNT(DISTINCT g.genre) = 2 ) AS rc;
   ```
   - The join attaches the genre name, and WHERE keeps only the two genres wanted.
   - `GROUP BY hg.mid` collects one movie's genre rows together.
   - `HAVING COUNT(DISTINCT g.genre) = 2` keeps only movies having both, not just one.
   - The outer COUNT(*) then counts those movies.

5. **What is the full meaning of SQL? List of the aggregate function. Write SQL Query of a table and its output.** [hand-note/database.md/SQL SELECT Queries]

   Answer: SQL stands for `Structured Query Language`, the standard language for storing, reading and managing data in a relational database.
   - Aggregate functions take many rows and return one value: COUNT(), SUM(), AVG(), MAX(), MIN().
   - All ignore NULL except `COUNT(*)`, which counts every row.
   ```sql
   SELECT dept, COUNT(*) AS total, SUM(salary) AS total_sal, AVG(salary) AS avg_sal
   FROM Employee GROUP BY dept ORDER BY avg_sal DESC;

   dept  | total | total_sal | avg_sal
   ------+-------+-----------+---------
   IT    |     2 |    110000 |   55000
   Sales |     1 |     55000 |   55000
   HR    |     2 |     85000 |   42500
   ```
   - WHERE filters rows before grouping and HAVING filters groups after aggregation, so an aggregate can never appear in WHERE.

6. **Draw the ER diagram of the Library management system.** [hand-note/database.md/ER Diagram & Database Design]

   Answer: The entities are Member, Book, Author, Publisher and Staff. A loan is many-to-many between member and book, so it becomes its own table.
   ```mermaid
   erDiagram
       MEMBER ||--o{ LOAN : borrows
       BOOK ||--o{ LOAN : "is issued in"
       BOOK }o--|| PUBLISHER : "published by"
       BOOK }o--o{ AUTHOR : "written by"
       STAFF ||--o{ LOAN : issues
       LOAN ||--o| FINE : incurs
   ```
   - Member to Loan and Book to Loan are both 1:M, so Member to Book is M:N with LOAN as the junction table.
   - Book to Publisher is M:1; Book to Author is M:N, needing a Book_Author bridge table.
   - Loan to Fine is 1:0..1, as a fine exists only when a book returns late.

7. **Discuss about different types of relations in DBMS.** [hand-note/database.md/ER Diagram & Database Design]

   Answer: A relationship shows how rows of one table link to rows of another, and its type is set by the cardinality of each side.
   - One-to-One (1:1) — one row in A matches exactly one in B, such as Employee and Passport, built with a UNIQUE foreign key.
   - One-to-Many (1:M) — the commonest, such as one Department with many Employees; the foreign key goes on the "many" side.
   - Many-to-One (M:1) — the same relationship seen from the other direction.
   - Many-to-Many (M:N) — many on both sides, such as Students and Courses; it needs a junction table such as Enrollment(student_id, course_id, grade), which splits it into two 1:M relations.
   - Self-referencing (unary) — a table relates to itself, such as Employee holding manager_id.
   - Participation: total means every row must take part, partial means it may not.

8. **Assuming an Employees table with the structure: employee_id, employee_name, department_id, and salary.**

   * a. To find the total number of employees in each department.
   * b. To calculate the average salary across all employees in the organization. [hand-note/database.md/SQL SELECT Queries]

   Answer: Part a needs GROUP BY with COUNT, and part b needs AVG over the whole table.
   ```sql
   -- a. total number of employees in each department
   SELECT department_id, COUNT(*) AS total_employees
   FROM Employees
   GROUP BY department_id;

   -- b. average salary across all employees
   SELECT AVG(salary) AS average_salary
   FROM Employees;
   ```
   - `GROUP BY department_id` puts the rows with the same department into one group, and `COUNT(*)` counts the rows in each group, giving one output row per department.
   - Part b has no GROUP BY, so all rows form one group and AVG returns a single value.
   - AVG ignores NULL salaries, while `COUNT(*)` counts every row.
   - Employees with a NULL department_id fall into one group of their own.

## Algorithms (7)

1. **Compare BFS & DFS with examples.** [hand-note/algorithm.md/BFS & DFS]

   Answer: Both visit every vertex once. BFS walks all nodes on one level before the next using a queue; DFS goes deep along a branch before backtracking using a stack.
   ```
        A          BFS from A : A, B, C, D, E, F
       / \         DFS from A : A, B, D, E, C, F
      B   C
     / \   \
    D   E   F
   ```

   | Point | BFS | DFS |
   |---|---|---|
   | Data structure | Queue (FIFO) | Stack (LIFO) or recursion |
   | Time / space | O(V + E) / O(V) | O(V + E) / O(h) |
   | Shortest path | Yes, unweighted graph | No |

   - BFS is used for shortest paths, bipartite checking and web crawling.
   - DFS is used for cycle detection, topological sort and maze backtracking.

2. **Explain the time complexity of merge sort. Best, Average, Worst.** [hand-note/algorithm.md/Sorting Algorithms Overview]

   Answer: Merge sort splits the array in half, sorts each half recursively, then merges. Its recurrence is `T(n) = 2T(n/2) + O(n)`.
   ```
   log n levels, each doing O(n) merge work  ->  T(n) = O(n log n)
   ```

   | Case | Complexity |
   |---|---|
   | Best | Ω(n log n) |
   | Average | Θ(n log n) |
   | Worst | O(n log n) |

   - All three are equal because merge sort never inspects the data to choose the split — it always cuts at the middle, so the input arrangement changes nothing.
   - Space is O(n) for the temporary array, its main drawback against quick sort.
   - It is stable, and the usual choice for external sorting and linked lists.

3. **Describe step-by-step how Binary Search locates a target value in a sorted array. Why does it fail if the array is unsorted?** [hand-note/algorithm.md/Binary Search]

   Answer: Binary search halves the search space each time, comparing the target with the middle element and discarding the half that cannot hold it.
   - Set `low = 0`, `high = n − 1`, then `mid = low + (high − low)/2`.
   - If `arr[mid] == target` return mid; if the target is smaller set `high = mid − 1`, else set `low = mid + 1`.
   - Repeat while `low <= high`; if the loop ends, the element is absent.
   ```
   search 23 in 2 5 8 12 16 23 38 56 72 91
   mid=4 -> 16 < 23 -> low=5
   mid=7 -> 56 > 23 -> high=6
   mid=5 -> 23 = 23 -> found at index 5
   ```
   - Time O(log n), space O(1). `low + (high−low)/2` avoids integer overflow.
   - It fails when unsorted because the method assumes everything left of mid is smaller. Without that, discarding half can throw away the target — searching 16 in `16, 5, 8, 2, 12` moves right and never finds it.

4. **Explain the logic of "Bubble Sort". Why is it considered inefficient for large datasets compared to Merge Sort?** [hand-note/algorithm.md/Sorting Algorithms Overview]

   Answer: Bubble sort repeatedly swaps adjacent elements that are out of order, so each pass bubbles the largest remaining element to the end.
   - Compare arr[j] and arr[j+1]; swap if the left is larger; repeat to the end.
   - After pass k the last k elements are sorted, so the next pass is shorter.
   - A `swapped` flag stops early, giving O(n) on already sorted data.
   ```
   5,1,4,2 -> pass1: 1,4,2,5 -> pass2: 1,2,4,5 -> pass3: no swap
   ```

   | Point | Bubble sort | Merge sort |
   |---|---|---|
   | Average and worst | O(n²) | O(n log n) |
   | Extra space | O(1), in place | O(n) |

   - For n = 1,000,000 that is about 10¹² operations against 2 × 10⁷ — some 50,000 times more work.
   - A swap also moves an element one position, while a merge moves it a long way at once.

5. **How to Determine the weighted graph has negative cycle?** [hand-note/algorithm.md/Shortest Path]

   Answer: A negative cycle is a cycle whose weights total below zero, so going round again keeps lowering the cost and shortest paths stop being defined. Bellman-Ford detects it.
   - Set dist[source] = 0 and dist[v] = ∞, then relax every edge V − 1 times: if dist[u] + w < dist[v], update dist[v].
   - After V − 1 passes every shortest path is final, as a simple path has at most V − 1 edges.
   - Run one more V-th pass; if any edge still relaxes, a negative cycle exists.
   ```
   for i = 1 to V-1:  for each (u,v,w): relax
   V-th pass:         if any edge still relaxes -> negative cycle
   ```
   - Time O(V × E), space O(V). Starting all distances at 0 catches a cycle in any component.
   - Floyd-Warshall is the alternative: any dist[i][i] < 0 means vertex i is on a negative cycle, at O(V³).
   - Dijkstra cannot be used, as it finalises a vertex on first visit and a negative edge can improve it later.

6. **X is an integer stream of N numbers. You have to select 2 data P and Q such that A≤(P+Q)≤B. Write an algorithm / pseudocode / C program to find how many ways you can select P & The time complexity must be O(NlogN).** [hand-note/algorithm.md/Two Pointer Technique]

   Answer: Checking every pair costs O(N²). Sort once, then two-pointer twice: pairs with sum ≤ B minus pairs with sum ≤ A − 1.
   ```
   countPairs: sort(X); return atMost(B) - atMost(A-1)

   atMost(limit):  count = 0; i = 0; j = N-1
       while i < j:
           if X[i] + X[j] <= limit: count += (j - i); i++
           else j--
       return count
   ```
   - `count += (j − i)` is valid because the array is sorted, so X[i] with every element up to j also fits.
   - X = 1,3,5,7 with A=6, B=10: 5 − 1 = 4 pairs — (1,5) (1,7) (3,5) (3,7).
   - Total O(N log N) for the sort plus O(N) per scan, with O(1) extra space.

7. **Solve Fibonacci series using dynamic programming.** [hand-note/algorithm.md/Dynamic Programming]

   Answer: Plain recursion recomputes the same values — fib(5) calls fib(3) twice — costing O(2ⁿ). DP stores each result once and brings it to O(n).
   ```c
   long fib(int n) {                   /* bottom-up tabulation */
       if (n <= 1) return n;
       long dp[100]; dp[0] = 0; dp[1] = 1;
       for (int i = 2; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];
       return dp[n];
   }
   ```
   - Memoization (top-down) and tabulation (bottom-up) are both O(n) time and O(n) space; keeping only the last two values makes it O(1) space.
   - Both DP conditions hold: overlapping subproblems, and optimal substructure from fib(n−1) and fib(n−2).

## Computer Networks (6)

1. **Compare between TCP and UDP: their connection, reliability, speed. One real-life use case of UDP.** [hand-note/computer-networks.md/TCP & UDP]

   Answer: Both are transport layer protocols. TCP is connection-oriented and reliable, UDP is connectionless and fast.

   | Point | TCP | UDP |
   |---|---|---|
   | Connection | Three-way handshake first | Connectionless, sends at once |
   | Reliability | ACK, retransmission, ordering | No ACK, no ordering |
   | Speed / header | Slower, 20-60 bytes | Faster, fixed 8 bytes |
   | Flow control | Yes | No |
   | Used by | HTTP, HTTPS, FTP, SMTP | DNS, DHCP, VoIP, streaming |

   ```
   TCP handshake:  Client --SYN--> --SYN+ACK<-- --ACK--> Server ready
   ```
   - Real-life UDP use: a live video call on Zoom or WhatsApp. Resending a lost packet is useless, since that moment of speech has already passed, and the delay would break the conversation.

2. **Apply the concept of IP addressing and routing to explain how packets are delivered across networks using Open Shortest Path First (OSPF) at the network layer.** [hand-note/computer-networks.md/Routing & Routing Protocols]

   Answer: OSPF is a link-state interior gateway protocol. Every router learns the whole map, then computes shortest paths itself with Dijkstra's algorithm.
   - Routers exchange Hello packets, become neighbours, and form an adjacency through Down, Init, Two-Way, ExStart, Exchange, Loading and Full.
   - Each floods a Link State Advertisement describing its own links and costs.
   - All routers keep an identical Link State Database, then each runs SPF with itself as root to build its routing table.
   - Cost = reference bandwidth ÷ interface bandwidth, default reference 100 Mbps, so a faster link costs less. OSPF is IP protocol number 89.
   - Delivery: the host checks the destination against its subnet mask and sends off-network packets to the default gateway.
   - Each router finds the `longest prefix match` and forwards to the next hop, repeating until one is directly connected to the destination network.
   - Source and destination IP never change — only the MAC addresses are rewritten and TTL drops by one.
   - Areas with area 0 as the backbone keep the database small; OSPF is classless and supports VLSM.

3. **Explain the logic of a "Checksum". How is it used to verify data integrity during file transfer?** [hand-note/computer-networks.md/Error Detection]

   Answer: A checksum is a small value computed from a block of data, sent with it, and recomputed by the receiver. A difference means the data changed.
   - Sender: split the data into k segments of m bits, add them with one's complement addition, wrap any carry back in, then take the one's complement of the sum.
   - Receiver: add all segments including the checksum; all 1s means no error, anything else means the frame is discarded.
   ```
   data 1001, 1110 -> sum 1 0111 -> wrap 1000 -> flip 0111 = checksum
   receiver adds 1001 + 1110 + 0111 -> 1111 -> accepted
   ```
   - In file transfer a site publishes a SHA-256 value; the user runs `sha256sum file.iso` and compares. TCP, UDP and IP all carry a checksum field.
   - Limit: two changes can cancel out during addition, so CRC is stronger for burst errors.
   - It is not a security control either, since an attacker can recompute it; only an HMAC or signature stops tampering.

4. **CRC is a redundancy error technique used to determine the error. Suppose the original data is 11100 and the divisor is 1001.** [hand-note/computer-networks.md/Error Detection]

   Answer: CRC divides the data by the divisor using modulo-2 division, which is XOR with no borrow, and the remainder becomes the CRC bits.
   - The divisor has 4 bits, so append 4 − 1 = 3 zeros: dividend = `11100000`.
   ```
   1001 ) 11100000      XOR at each leading 1
          1001
          ----
           1110 -> 1001 -> 0111  (repeat to the end)
                           remainder = 111
   ```
   - Transmitted frame = data + CRC = `11100` + `111` = `11100111`.
   - The receiver divides it by 1001 again; remainder 000 means accepted, non-zero means reject and resend.
   - CRC bits are always one fewer than the divisor bits. Used in Ethernet, HDLC and USB.

5. **In order to prevent that, the company decided to add end-to-end encryption techniques. Which layer of the OSI model is suitable to work in, considering parameters like development time, software maintainability, and development cost? Give reasons for your concepts.** [hand-note/computer-networks.md/OSI Model]

   Answer: The part of the question that comes before "that" is not available, so this answers end-to-end encryption in general. The best trade-off on development time, maintainability and cost is the `Transport layer (Layer 4)`, using TLS. The Application layer gives the strongest guarantee but costs more, and the lower layers are not truly end to end.

   | Layer | Example | Development time and cost | Maintainability | End to end? |
   |---|---|---|---|---|
   | Application (7) | PGP, S/MIME | Highest, each app writes its own crypto | Poor, code repeated in every app | Yes, strongest |
   | Transport (4) | TLS/SSL | Low, one ready library wraps the socket | Good, upgrade in one place | Yes, process to process |
   | Network (3) | IPsec | Low for apps, but OS/router set-up and keys | Medium | Host to host or gateway only |
   | Data link (2) | WPA2, MACsec | Depends on hardware | Depends on hardware | No, one link only |

   - Development time: TLS libraries such as OpenSSL already exist, so an application needs configuration and a small change, not a new protocol.
   - Cost: no new hardware and no change to routers or switches.
   - Maintainability: algorithms, keys and certificates are updated by upgrading one library, and the applications stay untouched.
   - End to end: data is encrypted at the sender and decrypted at the receiver, so routers in between see only ciphertext. Link encryption instead decrypts at every hop, so each intermediate node sees plaintext.
   - Choose the Application layer when even the intermediate service must not read the data, as in messaging apps, and accept the higher cost.
   - Some books draw TLS at the Presentation layer (6), so state the layer you assume and give these reasons.

6. **Write down the functionality of OSI model.** [hand-note/computer-networks.md/OSI Model]

   Answer: OSI is a seven-layer ISO reference model describing how data moves between two computers, each layer doing one job for the layer above.
   ```
   7 Application  <- data     3 Network   <- packets
   6 Presentation             2 Data Link <- frames
   5 Session                  1 Physical  <- bits
   4 Transport    <- segments
   ```
   - Physical: sends raw bits — voltage, cables, data rate. Devices: hub, repeater.
   - Data Link: frames, MAC addressing, CRC error check, flow control. Devices: switch, bridge.
   - Network: logical IP addressing, routing, path selection. Device: router. Protocols: IP, ICMP, OSPF.
   - Transport: end-to-end delivery, segmentation, port addressing, flow control. Protocols: TCP, UDP.
   - Session: opens, manages and closes sessions, with synchronisation checkpoints.
   - Presentation: translation, encryption, compression. Examples: ASCII, JPEG, TLS.
   - Application: the user-facing interface — HTTP, FTP, SMTP, DNS, DHCP.
   - Use: one layer can change without disturbing the others, vendors interoperate, and faults are located layer by layer.

## Computer Network Security (5)

1. **Attacker steals private key of website that uses transport layer security and remains undetected. What can be done with a private key?** [hand-note/computer-network-security.md/SSL-TLS]

   Answer: The private key proves the server's identity, and in older TLS setups it also protects the session keys.
   - Impersonate the website — present the real certificate, pass the handshake, and show a valid padlock.
   - With DNS or ARP spoofing users then reach a fake site and give up passwords and card details.
   - Run an active man-in-the-middle — end the user's TLS, decrypt, read or alter, re-encrypt to the real server.
   - Decrypt recorded past traffic, but only if RSA key exchange was used.
   - Sign data as the server, so anything produced looks genuine.
   - This is why `Perfect Forward Secrecy` matters: ephemeral Diffie-Hellman makes a fresh key per session and never stores it, so a stolen long-term key cannot open past traffic. TLS 1.3 makes PFS compulsory.
   - Response: revoke the certificate through the CA so it appears in the CRL and OCSP.
   - Then issue a new key pair and certificate, rotate other credentials, and keep future keys in an HSM.

2. **A & B two frames in a browser loaded from different origins. Why is it a reasonable security policy to allow A to navigate B to another origin based only on whether the display area of A contains dis-pare of B and A has the control over area.** [hand-note/web-technology.md/Web Security & Same-Origin Policy]

   Answer: The rule is reasonable because it gives A no power it did not already hold.
   - A frame already controls every pixel inside its own display area.
   - So if B is drawn inside the region A owns, A can already decide what the user sees there.
   - If A were blocked, it could simply remove the B frame and draw its own content in the same rectangle.
   - The result on screen would be identical, so a check that is trivially bypassed adds no safety.
   - The containment condition is necessary: if B sits outside A's area, A does not own those pixels, and navigating B there would let a malicious page replace another site's content — the frame navigation attack used for phishing.
   - Browsers settled on the descendant policy, where a frame may navigate only its descendants. It is the least restrictive rule that still respects `pixel delegation`.

3. **Describe a man-in-the-middle attack on the Diffie-Hellman key exchange protocol in which the adversary generates two public key pairs for the attack.** [hand-note/computer-network-security.md/Public-Key Cryptography]

   Answer: Diffie-Hellman agrees a shared secret over an open channel but never proves who is at the other end, and that gap is the attack.
   - Normally Alice sends A = g^a mod p, Bob sends B = g^b mod p, and both compute g^(ab) mod p.
   ```
   Alice -- g^a --> [Mallory, secrets c,d] -- g^c --> Bob
   Alice <-- g^d -- [       blocks both  ] <-- g^b -- Bob
   S1 = g^(a.d) with Mallory          S2 = g^(b.c) with Mallory
   ```
   - Mallory blocks each side's value and substitutes her own, so Alice shares S1 with her believing it is Bob, and Bob shares S2 believing it is Alice.
   - Every message is then decrypted, read or altered, and re-encrypted in between, unnoticed.
   - The root cause is the lack of authentication — a received g^x carries no proof of sender.
   - The fix is to sign the DH values with a certificate-backed signature, as TLS does.

4. **Preserving confidentiality, integrity, and availability of data is a restatement of the concern over falsification, masquerade, and denial of service. Explain how the first three concepts relate to the last four.** [hand-note/computer-network-security.md/CIA Triad]

   Answer: The CIA triad states what must be protected; the threat terms name what happens when each fails. The fourth threat is `disclosure`, matching confidentiality.

   | Security goal | Matching threat | What happens |
   |---|---|---|
   | Confidentiality | Disclosure | Secret data is read by the unauthorised |
   | Integrity | Falsification | Data is changed without permission |
   | Availability | Denial of service | Users cannot reach the system |
   | All three | Masquerade | Impersonation can break any of them |

   - Confidentiality fails as disclosure — eavesdropping, a stolen database, a leaked report. Encryption and access control preserve it.
   - Integrity fails as falsification — altering a bank balance or a log. Hashing, digital signatures and MACs preserve it.
   - Availability fails as denial of service — a DoS or DDoS attack. Redundancy, backups and rate limiting preserve it.
   - Masquerade cuts across all three: an attacker who impersonates a user inherits that identity's rights and can then read secrets, change records or lock others out — which is why authentication underpins the triad.

5. **Difference between spoofing and sniffing.** [hand-note/computer-network-security.md/Network Attacks]

   Answer: Sniffing is passive — the attacker only listens. Spoofing is active — the attacker pretends to be someone else.

   | Point | Sniffing | Spoofing |
   |---|---|---|
   | Nature | Passive, captures traffic | Active, sends forged traffic |
   | Goal | Read passwords and cookies | Impersonate a trusted host |
   | Goal attacked | Confidentiality | Integrity and authentication |
   | Detection | Very hard | Easier, forged packets show up |
   | Defence | Encryption — HTTPS, VPN | Authentication, DAI, DNSSEC |

   - Sniffing example: an attacker on public Wi-Fi runs Wireshark and captures a plain HTTP login.
   - Spoofing example: ARP replies claim the gateway's IP belongs to the attacker's MAC, so traffic passes through the attacker.
   - The two combine — ARP spoofing redirects traffic and sniffing then reads it, making a man-in-the-middle attack.

## Software Engineering (4)

1. **Assume a banking application wants to add a fingerprint system for their App. Write one functional requirement and one security requirement.** [hand-note/software-engineering.md/Software Requirements Engineering]

   Answer: A functional requirement says what the system must do; a security requirement is non-functional and says how it must protect itself.
   - FR-01: The app shall let a registered customer log in with a fingerprint stored on the device, opening the dashboard within 3 seconds of a match. After 3 failed attempts it shall fall back to PIN and lock fingerprint login for 30 minutes.
   - SR-01: The app shall never store, transmit or log the raw fingerprint image. Matching shall run in the device's secure hardware — Android Keystore or iOS Secure Enclave — and only a pass-or-fail result with a signed token shall reach the app, sent over TLS 1.2 or higher and expiring within 5 minutes.
   - Both are testable: a tester can measure the 3 seconds, the 3 attempts and the lockout.
   - The security one states a control, not a feature, and follows the rule that biometric data never leaves the device.
   - A vague line such as "the app should be secure" cannot be tested and earns no marks.

2. **What is Version Control (e.g., Git)? Explain the specific difference between "Committing" code and "Pushing" code.** [hand-note/software-engineering.md/Version Control]

   Answer: A version control system records every change to a set of files, so any old version can be restored and many people can work together without overwriting each other.
   - It gives a full history of who changed what, the ability to return to any version, and branching.
   - Git is distributed, so every developer holds a complete repository copy and most work needs no network.
   ```
   Working Directory --add--> Staging --commit--> Local Repo --push--> Remote Repo
   ```

   | Point | git commit | git push |
   |---|---|---|
   | Lands in | Local repository | Remote repository |
   | Internet needed | No | Yes |
   | Who sees it | Only you | The whole team |

   - Committing is a checkpoint in your own copy, so you can commit ten times offline.
   - Pushing publishes those commits so teammates can pull them.
   - Every push sends commits, but a commit does nothing for the team until it is pushed.

3. **Which system did you build for a real-life software project? What problems you faced during that time and how to solve this?** [hand-note/software-engineering.md/Software Project Management & Team Organization]

   Answer: This is a personal question, so name a real project you worked on. The example below is only a template, so replace the system, your role and the problems with your own.
   - System: a Library Management System (web app with a database) built by a team of four. State your role, for example backend developer.
   - Problem 1 — scope creep: the client kept adding features after the plan was fixed. Fix: write the scope down at the start and route every change through a formal change-control approval.
   - Problem 2 — missed deadline: the first estimates were too optimistic. Fix: split the work into small tasks, track progress weekly, and drop or postpone low-priority features early.
   - Problem 3 — bad or duplicate data: the same book or member was entered twice. Fix: add primary keys, unique constraints and input validation in the database.
   - Problem 4 — poor communication in the team: two people changed the same code. Fix: daily stand-up meetings and Git branches with code review before merging.
   - Close with the result: what the system does and what you learned.

4. **Given the following values, compute function point when all complexity adjustment factor (CAF) and weighting factors are average:**

   * User Input = 50
   * User Output = 40
   * User Inquiries = 35
   * User Files = 6
   * External Interface = 4 [hand-note/software-engineering.md/Software Cost Estimation & Build vs Buy Decisions]

   Answer: Function points measure a system's size by counting five kinds of items and giving each an average weight. That total is then multiplied by the Complexity Adjustment Factor.

   | Parameter | Count | Average weight | Result |
   |---|---|---|---|
   | External Inputs (User Input) | 50 | 4 | 200 |
   | External Outputs (User Output) | 40 | 5 | 200 |
   | External Inquiries (User Inquiries) | 35 | 4 | 140 |
   | Internal Logical Files (User Files) | 6 | 10 | 60 |
   | External Interface Files | 4 | 7 | 28 |
   | **Count total (UFP)** | | | **628** |

   - CAF = 0.65 + 0.01 x Σfi. There are 14 general characteristics rated 0 to 5, and "all average" means each is 3.
   - Σfi = 14 x 3 = 42, so CAF = 0.65 + 0.42 = 1.07.
   - FP = UFP x CAF = 628 x 1.07 = 671.96, which is about 672 function points.

## AI & Machine Learning (3)

1. **Suppose your dataset has missing values and noise. How would you preprocess it?** [hand-note/ai-and-ml.md/Feature Engineering & Data Preprocessing]

   Answer: Preprocessing comes before training, because a model learns whatever is wrong in the data.
   - Check why values are missing: MCAR is random and safe to fill, MAR depends on other columns, MNAR depends on the missing value itself.
   - Deletion — drop the row if few are affected, or the column if most is empty; simple but it loses data.
   - Mean or median imputation for numeric columns, mode for categorical; median is safer as outliers pull the mean.
   - Forward fill or interpolation for time-series; KNN or regression imputation is better but slower.
   - For noise, find outliers with the IQR rule or a Z-score above 3, then remove data-entry errors, cap extremes, or log transform.
   - Binning replaces each value with its bin mean, smoothing random variation.
   - Remove duplicate rows and fix labels such as "Dhaka", "dhaka" and "DHK".
   - Finally encode categories, scale numbers, then split; fit the imputer and scaler on the training set only, or information leaks.

2. **Construct a logical argument explaining why a heuristic (like A search) can be faster than a blind search (like BFS), even if it doesn't guarantee the absolute shortest path in all cases.** [hand-note/ai-and-ml.md/AI Search & Game Playing]

   Answer: A blind search does not know where the goal is, so it expands nodes equally in every direction; a heuristic search spends its effort towards the goal.
   - BFS expands every node at depth d before any at depth d + 1, which is O(b^d) nodes — a full circle around the start.
   - A* picks the next node by f(n) = g(n) + h(n), with g the known cost from the start and h the estimate to the goal.
   - Because h points at the goal, nodes leading away get a high f and are examined last or never, so the search becomes a narrow beam instead of a circle.
   - A* stays optimal only when h is admissible, never overestimating the remaining cost — straight-line distance qualifies, as a road is never shorter.
   - If h overestimates, A* runs faster still but may miss the shortest path; greedy best-first, using h alone, is the extreme case.
   - For route planning and games a good path in milliseconds beats a guaranteed shortest path in minutes.

3. **Compare and contrast the three fundamental paradigms of Machine Learning: Supervised Learning, Unsupervised Learning, and Reinforcement Learning.** [hand-note/ai-and-ml.md/Supervised, Unsupervised & Reinforcement Learning]

   Answer: The three differ in what data they learn from and what signal tells them whether they are right.

   | Point | Supervised | Unsupervised | Reinforcement |
   |---|---|---|---|
   | Training data | Labelled | Unlabelled | An environment |
   | Feedback | The correct answer | None | A delayed reward |
   | Goal | Predict the label | Find hidden structure | Maximise total reward |
   | Tasks | Classification, regression | Clustering, association | Sequential decisions |
   | Algorithms | Decision tree, SVM, KNN | K-means, DBSCAN, PCA | Q-learning, DQN |
   | Example | Spam detection | Customer segmentation | Game playing, self-driving |

   - Supervised is like studying with an answer key — accurate, but labelled data is expensive.
   - Unsupervised gets only inputs and finds patterns itself, so it is less accurate but handles large data.
   - Reinforcement learns by trial and error, balancing exploration against exploitation, and the delayed reward makes credit assignment the hard part.

## Object-Oriented Programming (3)

1. **Explain the concept of Inheritance in Object-Oriented Programming. Name and briefly describe three common types of inheritance used in OOP.** [hand-note/oop.md/Inheritance]

   Answer: Inheritance lets a new class take the properties and methods of an existing one, modelling an is-a relationship since a Car is a Vehicle.
   - It gives code reuse, since common code sits once in the parent, and extensibility, since a child adds members without touching the parent.
   - It also enables runtime polymorphism, as a child object can be held in a parent reference.
   ```
   Single: Vehicle -> Car    Multilevel: Vehicle -> Car -> SportsCar
   Hierarchical: Vehicle -> Car, Bus, Truck
   ```
   - Single — one child from one parent; Car gets `start()` from Vehicle and adds `openBoot()`.
   - Multilevel — a child becomes a parent, so SportsCar holds the members of Car and Vehicle.
   - Hierarchical — several children from one parent, each adding its own behaviour.
   - Multiple inheritance is allowed in C++ but not with Java classes, because of the diamond problem; Java uses interfaces.

2. **What is Polymorphism? Discuss about different types of Polymorphism with example?** [hand-note/oop.md/Polymorphism]

   Answer: Polymorphism means "many forms" — one entity behaving differently by object or by arguments. It is one of the four pillars of OOP.
   - Compile-time (static) polymorphism comes from method overloading, where methods share a name but differ in parameters, and the compiler picks one. This is early binding.
   - Runtime (dynamic) polymorphism comes from method overriding, where a child redefines a parent method and the actual object decides which runs. This is late binding.
   ```java
   int add(int a, int b); double add(double a, double b);   // overloading
   class Shape { void draw(){print("shape");} }             // overriding
   class Circle extends Shape { void draw(){print("circle");} }
   Shape s = new Circle();  s.draw();      // prints "circle" at runtime
   ```
   - Overloading needs no inheritance; overriding does. Operator overloading in C++ is another compile-time example.
   - Why it matters: `for (Shape s : shapes) s.draw();` works for any shape added later without changing the loop.

3. **Consider the following Java code:**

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

   **Mention which of the methods overload, override, and hide superclass methods. What about the remaining method?** [hand-note/oop.md/Polymorphism]

   Answer: Compare each method of B with the method of the same name in A. First check the parameter list, then whether the method is static. The code writes `Class A` and `Class B`; read them as the classes A and B.

   | Method in B | Compared with A | Result |
   |---|---|---|
   | `m1(int)` static | A has `m1()` with no parameter | Overload |
   | `m2(int)` | A has `m2(int)`, both instance | Override |
   | `m3(String)` | A has `m3(int)`, different type | Overload |
   | `m4(int)` static | A has `m4(int)`, both static | Hide |

   - Override: same signature, instance methods, and the object decides which one runs at run time (`m2`).
   - Hide: same signature, both static, so there is no polymorphism and the reference type decides at compile time (`m4`).
   - Overload: a different parameter list, so it is a new method that neither overrides nor hides anything (`m1` and `m3`).
   - The remaining method after override (`m2`) and hide (`m4`) is an overload: `m1` and `m3` overload.
   - A static method cannot hide an instance method, and an instance method cannot override a static one, so `static m1()` in B would not compile.

## Digital Logic Design (1)

1. **What is a Universal Gate? Prove that the NAND Gate is a Universal Gate.** [hand-note/dld.md/Logic Gates & Universal Gates]

   Answer: A universal gate can build every other logic gate on its own. NAND and NOR are the two universal gates, and a whole circuit made of one gate type is cheaper to manufacture.
   - NAND output is 0 only when both inputs are 1, and 1 in the other three cases.
   ```
   NOT : A NAND A                   = A'
   AND : (A NAND B) NAND (A NAND B) = A.B
   OR  : (A NAND A) NAND (B NAND B) = A+B      NOR = 4 NAND, XOR = 4 NAND
   ```
   - NOT — tie both inputs together; by the idempotent law (A · A)' = A'.
   - AND — a NAND followed by a NAND acting as NOT, so the double negation gives A · B.
   - OR — invert both inputs then NAND them; by De Morgan's law (A' · B')' = A + B.
   - Since NOT, AND and OR all come from NAND, and every Boolean function can be written with them, every function can be built from NAND alone. Proved.

## Operating System (1)

1. **What is Multithreading programming? Why is multithreading used in programming?** [hand-note/operating-system.md/Multithreading]

   Answer: A thread is the smallest unit of execution inside a process, often called a lightweight process. Multithreading runs several threads in one process; they share its code, data and files, while each keeps its own stack, registers and program counter.
   - Responsiveness — a long job runs in the background while the interface keeps answering the user.
   - Multi-core use — threads run truly in parallel, while a single-threaded program uses one core.
   - Resource sharing — threads share memory, so passing data costs nothing; processes would need IPC.
   - Economy — creating a thread is far cheaper than a process, and switching is faster as the memory map stays.
   - Problems: race conditions needing mutexes, deadlock, timing-dependent bugs that are hard to debug, and one thread crashing kills the process.
   - Examples: a browser tab per thread, a media player decoding audio and video, a database server.

## Mathematics (1)

1. **A rectangle and a square have the same area. The square has a perimeter of 32 meters. The width of the rectangle is 4 meters. Find the length of the rectangle (in meters).** [hand-note/math.md/Geometry & Mensuration]

   Answer: The rectangle and the square have the same area, so find the square's area first and divide it by the rectangle's width.
   - Perimeter of a square = 4 x side, so side = 32 / 4 = 8 m.
   - Area of the square = 8 x 8 = 64 m².
   - Area of the rectangle = length x width = 64, and the width is 4 m, so length = 64 / 4 = 16 m.
   ```
   square    : 4a = 32   -> a = 8   -> area = 8 x 8 = 64
   rectangle : l x 4 = 64            -> l = 16
   ```
   - Answer: 16 meters. Check: 16 x 4 = 64, so the areas match.
   - The rectangle's perimeter would then be 2(16 + 4) = 40 m.
