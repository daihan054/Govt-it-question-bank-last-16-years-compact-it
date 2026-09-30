# Algorithm — Short Suggestion (Bangladesh Bank AD)

Extracted from `hand-note/algorithm.md` — only the topics from Sir's short suggestion list. Counts are written as **(MCQ count, Written count)**.

## Topics

1. Graph Basics & Terminology (Types, Eulerian, Bipartite, Tree) (4, 7)
2. BFS & DFS (Graph Traversal) (2, 15)
3. Sorting Algorithms Overview (Complexity, Stability, In-place, Choosing) (10, 4)
4. Bubble, Selection & Insertion Sort (4, 12)
5. Merge Sort (2, 9)
6. Quick Sort (2, 8)
7. Binary Search (11, 12)
8. Linear Search & Hashing-based Search (6, 2)
9. Algorithm Complexity & Asymptotic Notation (Time, Space, Big-O) (3, 14)

---

## Graph Basics & Terminology (Types, Eulerian, Bipartite, Tree) (4, 7)

### What is a graph?
A graph `G = (V, E)` has a set of **vertices (nodes)** `V` and a set of **edges (links)** `E`. Example: V = {a,b,c,d,e,f}, E = {ab, af, bc, cd, de, ef}.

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

### Types of graphs
| Type | Idea |
|---|---|
| Simple graph | No loops and no parallel edges |
| Undirected / Directed | Edges have no direction / have direction |
| Weighted | Each edge has a cost |
| Null graph | Vertices but no edges |
| **Complete graph Kₙ** | Every vertex is joined to every other vertex |
| Bipartite | Vertices split into two sets. Edges go **only between** the sets |
| Cycle graph | Every vertex has exactly two neighbours, one closed loop |
| **Tree** | **Connected and acyclic** |
| DAG | Directed graph with no cycle |

### Important formulas
- **Complete graph Kₙ has `n(n−1)/2` edges.** K₅ → 5×4/2 = **10** edges.
- **Handshaking rule:** sum of all degrees = `2 × (number of edges)` (not from GfG).
- **A tree with n vertices has exactly `n−1` edges.** Proof idea: a tree is connected and has no cycle. Remove a leaf again and again. Each removal deletes one vertex and one edge. One vertex is left with 0 edges, so edges = n − 1. Adding any extra edge creates a cycle.
- **Adjacency matrix of a simple graph:** at most `n(n−1)` non-zero entries (no loops, so the diagonal is 0; every ordered pair may be 1). See "Graph Representation".
- **Number of spanning trees of Kₙ = nⁿ⁻²** (Cayley's formula, not from GfG). K₄ has 4² = **16**, so a complete graph with 4 equal-weight edges can have up to **16** minimum spanning trees.

### Connectivity terms
- **Strongly connected (directed graph):** there is a directed path from **every vertex to every other vertex**. A **strongly connected component (SCC)** is a maximal such part.
- **Weakly connected:** connected if you ignore edge directions.
- MCQ note: "a graph having an edge from each vertex to every other vertex" is called a **complete graph**. In the given options (Tightly / Strongly / Weakly / Loosely connected) the accepted answer is **Strongly connected**.

### Euler and Hamilton
- **Eulerian path:** a path that uses **every edge exactly once**. **Eulerian circuit:** same, but it ends where it started.
- **Conditions for an undirected graph (necessary and sufficient):**
  - All vertices with non-zero degree are in **one connected component**, and
  - **Eulerian circuit:** **every vertex has even degree.**
  - **Eulerian path (not circuit):** **exactly two vertices have odd degree** (the path starts at one and ends at the other).
  - More than two odd-degree vertices → no Eulerian path.
- Why: when a walk passes through a middle vertex it must enter and leave, using edges in pairs, so middle vertices need even degree.
- Checking is easy: O(V+E) (count degrees + DFS for connectivity).
- **Semi-Eulerian graph:** has an Euler path but no Euler circuit.
- **Hamiltonian path/cycle:** visits every **vertex** exactly once. Finding it is **NP-complete** (hard). Eulerian is about edges, Hamiltonian is about vertices.

### Other terms asked
- **Bipartite graph:** 2-colourable. It has **no odd cycle**. Can be tested with BFS colouring.
- **Chromatic number:** the **smallest number of colours** needed to colour the vertices so that no two adjacent vertices share a colour. Bipartite graph → 2 (if it has an edge).
- **Clique:** a set of vertices in which **every two are adjacent** (a complete subgraph).
- **DAG:** contains **no back edge**. (A back edge points to an ancestor in DFS and creates a cycle.)
- **Graph isomorphism:** two graphs are isomorphic if a one-to-one vertex mapping keeps adjacency. Quick checks: same number of vertices, same number of edges, same **degree sequence**, same cycle lengths. If any check fails, they are **not** isomorphic. (Not from GfG.)
- Statement checks from the True/False questions: "A DAG contains a back edge" → **False**. "DFS finds shortest path in an unweighted graph" → **False** (use BFS). "Unique path even when weights differ" is not guaranteed.

### Uses of graphs
Social networks (people = vertices), maps and routes, computer networks, dependency graphs, recommendation systems.

```mermaid
flowchart TD
  G["Graph (V, E)"] --> U["Undirected"]
  G --> D["Directed"]
  G --> W["Weighted"]
  U --> T["Tree: connected + acyclic"]
  U --> K["Complete graph Kn"]
  D --> DAG["DAG: no cycle"]
```
A graph can be undirected, directed or weighted. Trees and complete graphs are special undirected graphs. DAGs are special directed graphs.

*Source (GfG): fundamentals-of-graph-theory, eulerian-path-and-circuit — https://www.geeksforgeeks.org/maths/fundamentals-of-graph-theory/. Handshake rule, Cayley's formula, chromatic number, clique, bipartite/isomorphism checks and the tree-edge proof are (not from GfG).*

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

## BFS & DFS (Graph Traversal) (2, 15)

### Breadth First Search (BFS)
- Explore **level by level**. Visit the source, then all its neighbours, then their neighbours. Nodes are visited in **increasing distance** from the source.
- Uses a **Queue** (FIFO). A `visited` array stops repeats.
- **Steps:**
  1. Mark the source visited and enqueue it.
  2. While the queue is not empty: dequeue `u`, process `u`.
  3. For each unvisited neighbour of `u`: mark visited and enqueue.
- For a disconnected graph, start BFS again from every unvisited vertex.

### Depth First Search (DFS)
- Go **as deep as possible** along one branch, then **backtrack**.
- Uses a **Stack** (or recursion). Works like tree **preorder**.
- **Steps:** mark `u` visited and process it → for each unvisited neighbour `v`, call DFS(v) → when there is none, go back.
- Example (GfG): edges 0-1, 0-2, 1-2, 2-3, 2-4. DFS from 0 gives **0, 1, 2, 3, 4**.
- The order depends on how neighbours are listed. A graph can have several valid DFS orders.

### Traversal of a binary tree
- BFS = **level order** (root, then level 1 left to right, …). DFS = **preorder** (root, left, right) in the usual tree version. With alphabetical ordering rule: when a node has many neighbours, take them in alphabetical order.
- Example tree A → (B, C), B → (D, E), C → (F). BFS: A B C D E F. DFS (preorder): A B D E C F.

### Complexity
| | BFS | DFS |
|---|---|---|
| Time | **O(V + E)** (adjacency list) | **O(V + E)** |
| Space | O(V) (queue) | O(V) (stack / recursion depth) |
| Adjacency matrix | O(V²) | O(V²) |

### BFS vs DFS (very common)
| Point | BFS | DFS |
|---|---|---|
| Data structure | **Queue** | **Stack / recursion** |
| Order | Level by level (FIFO) | Deep first, then backtrack (LIFO) |
| Tree built | Level by level | Sub-tree by sub-tree |
| Shortest path (unweighted) | **Yes** | No |
| Memory | Can be large (widest level) | Usually smaller (only the current path) |
| Best when | Answer is near the source | Answer is far / deep, or exploring all paths |
| Uses | Shortest path, bipartite check, network broadcast, level order | Cycle detection, topological sort, connected components, SCC, mazes |
- **Which is faster?** Both are O(V+E). In practice BFS is faster if the goal is near; DFS if it is deep. **Which needs more memory?** Usually **BFS** (it stores a whole level). In the MCQ "which search algorithm requires less memory?" the answer is **DFS**.
- **Why DFS can be better than BFS:** it uses less memory on wide graphs, is simple by recursion, and suits problems that need a full path or backtracking (cycles, topological order, connected components).

### DFS limitations and fixes
- **Deep or infinite branches** can cause **stack overflow** or endless search. Fix: **depth-limited DFS** or **iterative deepening**, or use an explicit stack.
- Does **not** guarantee the shortest path. Fix: use BFS (or Dijkstra for weights).
- Can revisit nodes in cyclic graphs. Fix: keep a `visited` array.
- Result depends on neighbour order.

### BFS cost with branching factor (worked)
Branching factor b = 4, goal at depth d = 5.
- Nodes generated up to depth 5: `1 + 4 + 4² + 4³ + 4⁴ + 4⁵ = (4⁶ − 1)/3 = 1365`.
- **Time complexity O(b^d) = O(4⁵) ≈ 1024** (order), exact worst count 1365 nodes.
- **Space complexity O(b^d)** (the frontier holds about 4⁵ = 1024 nodes).
- At 10,000 nodes per second: `1365 / 10000 ≈ 0.14 second`. (Written by me, not from GfG. The general "BFS = O(V+E)" formula is from GfG.)

### Cycle detection with DFS (short)
- **Directed graph:** keep `visited[]` and `recStack[]`. If DFS meets a vertex already in the current recursion stack, there is a **back edge → cycle**. See the "Topological Sort & Cycle Detection" topic.

```mermaid
flowchart LR
  S["Start vertex"] --> B["BFS: queue, level by level"]
  S --> D["DFS: stack, deep then backtrack"]
  B --> B1["Shortest path in unweighted graph"]
  D --> D1["Cycles, topological sort, components"]
```
Same start, two strategies. Pick BFS for nearest answers and DFS for structure problems.

*Source (GfG): breadth-first-search-or-bfs-for-a-graph, depth-first-search-or-dfs-for-a-graph, difference-between-bfs-and-dfs — https://www.geeksforgeeks.org/dsa/difference-between-bfs-and-dfs/. The BFS branching-factor calculation, the sample tree and the DFS fixes (depth-limited, iterative deepening) are (not from GfG).*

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

## Sorting Algorithms Overview (Complexity, Stability, In-place, Choosing) (10, 4)

### What is sorting?
Sorting means arranging data in order (ascending or descending). Sorting algorithms are grouped as **comparison-based** (compare two items) and **non-comparison** (count or use digits: Counting, Radix, Bucket).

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

### Key definitions
- **Stable sort:** equal keys keep their original order. Bubble, Insertion, Merge (and Counting, Radix) are stable. Selection, Quick, Heap are **not**.
  - Selection sort example: `[4, 4, 1, 3]` → swapping 1 with the first 4 puts the two 4s in a new order.
- **In-place sort:** uses no (or only O(1)/O(log n)) extra array. Merge sort is **not** in-place, it needs an extra array.
- **Online sort:** can sort while data keeps arriving. Only **Insertion sort** is online.
- **Adaptive:** faster when data is nearly sorted (Bubble with flag, Insertion).
- **Inversion:** a pair `i < j` with `A[i] > A[j]`. The **maximum inversions** happen when the array is **reverse (descending) sorted**: `n(n−1)/2`. A sorted array has 0 inversions. Insertion sort's running time is about `n + inversions`.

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
- "Fastest" in practice on random data: **Quick sort** (average O(n log n), small constants, cache-friendly). Merge sort is guaranteed. Radix is linear for fixed-length keys.
- Selection sort makes only **O(n) swaps** (minimum writes). Insertion sort does fewer comparisons than selection in practice.
- Merge sort is a **divide and conquer** sort. Quick sort is also divide and conquer (and can be seen as a randomised algorithm when the pivot is random). Its **randomised** version still has worst case O(n²) (very unlikely).

### Passes and swaps
- Bubble, Selection, Insertion all take up to **n−1 passes**. Merge sort has about **log n** levels.
- Bubble sort swaps = number of inversions.

### Time complexity from a recurrence
- Merge sort `T(n) = 2T(n/2) + n` → `O(n log n)`. Quick sort worst case `T(n) = T(n−1) + n` → `O(n²)`.

```mermaid
flowchart TD
  S["Sorting"] --> C["Comparison based"]
  S --> N["Non-comparison"]
  C --> C1["O(n²): Bubble, Selection, Insertion"]
  C --> C2["O(n log n): Merge, Quick, Heap"]
  N --> N1["Counting, Radix, Bucket"]
```
Simple sorts are O(n²). Divide-and-conquer or heap sorts are O(n log n). Counting, radix and bucket avoid comparisons.

*Source (GfG): analysis-of-different-sorting-techniques, comparison-among-bubble-sort-selection-sort-and-insertion-sort — https://www.geeksforgeeks.org/dsa/analysis-of-different-sorting-techniques/. The external-sort recipe and the maximum-inversion formula `n(n−1)/2` are (not from GfG).*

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

## Bubble, Selection & Insertion Sort (4, 12)

### Bubble sort
- Repeatedly compare **adjacent** items and swap if they are in the wrong order. After pass 1 the **largest** item is at the end. After k passes the k largest are in place.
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
- **Worked example (swap count):** `5, 8, 3, 6, 2` (ascending)
  - Pass 1: (8,3) swap → 5,3,8,6,2; (8,6) swap → 5,3,6,8,2; (8,2) swap → 5,3,6,2,8. Swaps: 3
  - Pass 2: (5,3) swap → 3,5,6,2,8; (6,2) swap → 3,5,2,6,8. Swaps: 2
  - Pass 3: (5,2) swap → 3,2,5,6,8. Swaps: 1
  - Pass 4: (3,2) swap → 2,3,5,6,8. Swaps: 1
  - **Total swaps = 7** (equal to the number of inversions).
- Good: simple, no extra memory, stable. Bad: very slow for big data, mostly used for teaching.

### Selection sort
- Find the **minimum** of the unsorted part and swap it to the front. Repeat.
- **Algorithm:**
```
for i = 0 to n-2
  min = i
  for j = i+1 to n-1
    if A[j] < A[min] : min = j
  swap(A[i], A[min])
```
- Time: **O(n²) in all cases** (best, average, worst). Space O(1). **Not stable**. Only **n−1 swaps**.
- **Worked example:** `45, 72, 80, 65, 84, 52, 37` (ascending)
  - Pass 1: min 37 ↔ 45 → 37, 72, 80, 65, 84, 52, 45
  - Pass 2: min 45 ↔ 72 → 37, 45, 80, 65, 84, 52, 72
  - Pass 3: min 52 ↔ 80 → 37, 45, 52, 65, 84, 80, 72
  - Pass 4: min 65 already there
  - Pass 5: min 72 ↔ 84 → 37, 45, 52, 65, 72, 80, 84
  - Pass 6: 80 in place → **37, 45, 52, 65, 72, 80, 84**
  - For **descending** order (the Bangla question asks for marks from high to low) pick the **maximum** each time: 84, 80, 72, 65, 52, 45, 37.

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
- **Worked example:** `14, 33, 27, 10, 35, 19, 48, 44`
  - Insert 33 → 14, 33
  - Insert 27 → 14, 27, 33
  - Insert 10 → 10, 14, 27, 33
  - Insert 35 → 10, 14, 27, 33, 35
  - Insert 19 → 10, 14, 19, 27, 33, 35
  - Insert 48 → 10, 14, 19, 27, 33, 35, 48
  - Insert 44 → **10, 14, 19, 27, 33, 35, 44, 48**
- Used inside hybrid sorts (IntroSort, TimSort) and bucket sort. Best for small or nearly sorted lists.

### Side-by-side
| Point | Bubble | Selection | Insertion |
|---|---|---|---|
| Idea | Swap neighbours | Pick minimum | Insert into sorted part |
| Best | O(n) | O(n²) | O(n) |
| Worst | O(n²) | O(n²) | O(n²) |
| Stable | Yes | No | Yes |
| Swaps | Many | Fewest (n−1) | Shifts |
| Adaptive | Yes | No | Yes |
| Speed in test of 10,000 random ints (GfG) | slowest (0.13 s) | 0.035 s | fastest (0.018 s) |

```mermaid
flowchart LR
  A["Unsorted array"] --> B["Bubble: swap neighbours"]
  A --> C["Selection: pick min, swap to front"]
  A --> D["Insertion: insert into sorted part"]
  B --> E["Sorted"]
  C --> E
  D --> E
```
All three are simple O(n²) sorts. They differ in how they move items.

*Source (GfG): bubble-sort-algorithm, insertion-sort-algorithm, comparison-among-bubble-sort-selection-sort-and-insertion-sort, analysis-of-different-sorting-techniques — https://www.geeksforgeeks.org/dsa/bubble-sort-algorithm/. The selection-sort pseudocode and my step-by-step traces of the exam arrays are worked out by me (not from GfG).*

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

## Merge Sort (2, 9)

### Idea
Merge sort uses **divide and conquer**:
1. **Divide:** split the array into two halves until each part has 1 element.
2. **Conquer:** each half is sorted by the same method (a 1-element array is already sorted).
3. **Merge:** join two sorted halves into one sorted array.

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

### Worked examples
- `[38, 27, 43, 10]` → split `[38, 27] [43, 10]` → `[38] [27] [43] [10]` → merge `[27, 38] [10, 43]` → `[10, 27, 38, 43]`.
- `12, 45, 23, 6, 80, 20` → split `[12,45,23] [6,80,20]` → sort halves `[12,23,45] [6,20,80]` → merge → **6, 12, 20, 23, 45, 80**.
- `5, 1, 6, 3, 7, 2, 8, 4` → split `[5,1,6,3] [7,2,8,4]` → `[5,1] [6,3] [7,2] [8,4]` → sorted pairs `[1,5] [3,6] [2,7] [4,8]` → merge `[1,3,5,6] [2,4,7,8]` → **1, 2, 3, 4, 5, 6, 7, 8**.

### Recurrence and complexity
- `T(n) = 2T(n/2) + n`. **Why?** Two recursive calls, each on n/2 items (`2T(n/2)`), plus the merge which costs linear time `n`.
- The recursion tree has **log₂ n levels**, each level costs n → **O(n log n)**.
- Best = average = worst = **O(n log n)**. Space **O(n)** (extra array). **Stable. Not in-place.**
- Good: guaranteed speed, stable, easy to parallelise, good for linked lists and **external sorting** (huge files), used in Python/Java (TimSort).
- Bad: needs O(n) extra memory, usually slower than quick sort in memory.

### Quick sort vs Merge sort (very common question)
| Point | Quick sort | Merge sort |
|---|---|---|
| Strategy | Partition around a pivot, then sort parts | Split in halves, sort, then merge |
| Where the work is | In the divide step (partition) | In the combine step (merge) |
| Best / average time | O(n log n) | O(n log n) |
| **Worst time** | **O(n²)** | **O(n log n)** |
| Extra space | O(log n) (in-place) | **O(n)** |
| Stable | No | Yes |
| Speed in practice | Usually faster (cache friendly) | Slightly slower |
| Best for | Arrays in memory | Linked lists, external sorting, stability needed |

### Merge sort vs Heap sort
| Point | Merge | Heap |
|---|---|---|
| Time | O(n log n) always | O(n log n) always |
| Space | O(n) | O(1) |
| Stable | Yes | No |
| Uses | Merge of sorted halves | Binary heap |
| Cache | Good | Poor |

```mermaid
flowchart TD
  A["38 27 43 10"] --> B["38 27"]
  A --> C["43 10"]
  B --> D["27 38"]
  C --> E["10 43"]
  D --> F["10 27 38 43"]
  E --> F
```
The array is split down to single items, then sorted pairs are merged back up.

*Source (GfG): merge-sort, analysis-of-different-sorting-techniques — https://www.geeksforgeeks.org/dsa/merge-sort/. The merge pseudocode, the "why linear" argument and the `1..8` trace are written by me (not from GfG). Quick vs Merge and Merge vs Heap tables combine GfG facts.*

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

## Quick Sort (2, 8)

### Idea
Quick sort is a **divide and conquer** sort. Pick a **pivot**, put smaller items on its left and bigger items on its right (**partition**). Then sort the two sides in the same way. After partition the pivot is in its **final sorted position**.

### Steps
1. Choose a pivot (first, last, random or median).
2. **Partition:** rearrange so `left < pivot ≤ right`.
3. Recursively sort the left part and the right part.
4. Stop when a part has 0 or 1 items.

### Partition methods
- **Naive:** copies to a temp array (O(n) extra space).
- **Lomuto:** one index `i` tracks the smaller-item boundary; swap smaller items to it. Simple.
- **Hoare:** two pointers from both ends. Fastest in practice.
- All partitions take **O(n)**.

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

### Worked example: `10, 7, 8, 9, 1, 5` (pivot = last element 5)
- Scan: 10>5, 7>5, 8>5, 9>5, 1≤5 → swap with first slot → `1, 7, 8, 9, 10, 5`. Then put pivot in place → `1, 5, 8, 9, 10, 7`.
- Pivot 5 is fixed. Left `[1]` is done. Right `[8, 9, 10, 7]` (pivot 7) → `7, 9, 10, 8` → then `[9,10,8]` (pivot 8) → `8, 10, 9` … and so on.
- Result: **1, 5, 7, 8, 9, 10**.

### Time complexity
| Case | Time | When |
|---|---|---|
| Best | O(n log n) | Pivot splits the array into two equal halves: `T(n) = 2T(n/2) + n` |
| Average | O(n log n) | Reasonably balanced splits (even 1/5 : 4/5 gives `T(n) = T(n/5) + T(4n/5) + cn` = O(n log n)) |
| **Worst** | **O(n²)** | Pivot is always the smallest or largest: `T(n) = T(n−1) + n` |
- **Space:** best O(log n) (balanced recursion), worst **O(n)** (skewed recursion stack).

### Why is the worst case O(n²)? (with example)
- Take the pivot as the **first (or last) element** and an array that is **already sorted**, e.g. `1, 2, 3, 4, 5`.
- Pivot 1 splits into `[]` and `[2,3,4,5]` (n−1 items). Next pivot 2 splits into `[]` and `[3,4,5]`, and so on.
- Splits are 0 : n−1 every time. Work per level: n, n−1, n−2, … 1 → sum = `n(n+1)/2` = **O(n²)**. Recursion depth n.
- The same happens for **reverse sorted** arrays (`5,4,3,2,1` with the largest as pivot) and arrays with **all equal** elements.
- So "all elements are sorted / reverse sorted and the first element is pivot" → **O(n²)**.

### How to avoid the worst case
- **Random pivot**, **middle element**, or **median-of-three** (median of first, middle, last).
- Tail-call optimisation makes the stack O(log n) (not from GfG page I read: it appeared in search results).

### Advantages / disadvantages
- Good: very fast on average, in-place, cache-friendly, used in library sort functions.
- Bad: O(n²) worst case, **not stable**, poor on tiny arrays, result depends on the pivot.
- Uses: sorting big in-memory arrays, quickselect (k-th smallest), database sorting.
- **Randomised quicksort:** pivot chosen randomly. Expected time O(n log n). **Worst case is still O(n²)** but very unlikely.

```mermaid
flowchart TD
  A["Array"] --> B["Pick pivot"]
  B --> C["Partition: smaller left, larger right"]
  C --> D["Sort left part"]
  C --> E["Sort right part"]
  D --> F["Sorted array"]
  E --> F
```
The pivot lands in its final place. The two sides are then sorted the same way.

*Source (GfG): quick-sort-algorithm, when-does-the-worst-case-of-quicksort-occur, analysis-of-different-sorting-techniques — https://www.geeksforgeeks.org/dsa/quick-sort-algorithm/. The pseudocode, the `n(n+1)/2` sum and the trace are written by me (not from GfG).*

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

## Binary Search (11, 12)

### Idea
Binary search finds a target in a **sorted** array by repeatedly **halving** the search range. Compare the target with the **middle** item. If equal, done. If the target is smaller, search the left half. If larger, search the right half.

### Required conditions
1. The data must be **sorted**.
2. Any element must be reachable in **constant time** (random access, like an array). So it does **not** suit a plain linked list.
- The question "which is **not** a required condition?" → a mechanism to **insert or delete** elements is **not** needed. Binary search only reads the list. It needs sorted data and direct access to the middle element.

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

### Worked example
Array `[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]`, target 23.
- low=0, high=9 → mid=4 (16) → 23 > 16 → low=5
- low=5, high=9 → mid=7 (56) → 23 < 56 → high=6
- low=5, high=6 → mid=5 (23) → **found at index 5**. Only 3 comparisons.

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

### Which search for one million sorted integers? (asked twice)
**Binary search.** The array is sorted and random access is available. It needs ~20 comparisons and O(1) space. Linear search is O(n) and hashing needs extra memory and a build step.

### Linear vs binary search
| Point | Linear | Binary |
|---|---|---|
| Data order | Any | **Sorted** |
| Time (worst) | O(n) | **O(log n)** |
| Best time | O(1) | O(1) |
| Extra structure | None | Random access (array) |
| Linked list | Works | Poor |
| Code | Very simple | Slightly harder |
| Best for | Small / unsorted data | Large sorted data |

### Other facts often asked
- For a sorted array of distinct items, **delete an element is not O(1)**: the items after it must shift, which costs O(n). Reading the i-th smallest/largest by index is O(1). Searching by value is O(log n).
- **Majority element check (more than n/2 times) in a sorted array:** such an element must sit at index `n/2`. Take `A[n/2]`, then use binary search to find its first and last position. Total **Θ(log n)** comparisons. (Written by me, not from GfG.)
- Sorted by the search key (student number) is the arrangement suited to binary search.
- Uses: database indexes (B-trees), `git bisect`, IP routing tables, square root, rotated-array search.
- Other search: **jump search** and **interpolation search** are in the "future" topics.

```mermaid
flowchart TD
  A["Sorted array, low and high"] --> B["mid = middle index"]
  B --> C{"Compare target with A[mid]"}
  C -->|"equal"| D["Found"]
  C -->|"target smaller"| E["Search left half"]
  C -->|"target larger"| F["Search right half"]
  E --> B
  F --> B
```
Each comparison removes half of the remaining items.

*Source (GfG): binary-search (and search summary of complexity-analysis-of-binary-search). The 1-million calculation, the sample trace and the majority-element hint are worked out by me (not from GfG).*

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

## Linear Search & Hashing-based Search (6, 2)

### Linear search (sequential search)
- Check each element **one by one** from the start until the target is found or the list ends. Return the index, or −1 if absent.
- **Algorithm:**
```
LinearSearch(A, n, x)
  for i = 0 to n-1
    if A[i] == x : return i
  return -1
```
- **Time:** best **O(1)** (target is first), average **O(n)**, worst **O(n)** (last or absent). **Space O(1).**
- **Average comparisons in a successful search:** about **(n + 1)/2** (roughly n/2).

### When to use linear search (advantages over binary search)
- Works on **unsorted** data. **No sorting or preprocessing** needed.
- Works on any data type and on **linked lists** (no random access needed).
- Very simple to code and understand.
- Better for **small lists**, or a search done only once.
- Uses **no extra memory** (O(1)), the least memory of the common searches.
- Disadvantage: slow for big data, O(n).

### Names
Linear search is also called **sequential search**.

### Hashing: O(1) search
- A **hash table** maps a key to an array index by a **hash function**, so lookup takes **O(1) on average**. This is the answer to "which searching can take O(1) time?" (Hashing).
- Worst case is O(n) when many keys collide. (Hash collisions and their handling are in the data-structure chapter; this line is not from the GfG pages I read.)

| Search | Data must be sorted? | Time |
|---|---|---|
| Linear | No | O(n) |
| Binary | Yes | O(log n) |
| Hashing | No | O(1) average |

### Second highest element in an array (linear scan idea)
- Keep `max` and `second`. Scan once: if `A[i] > max` then `second = max; max = A[i]`; else if `A[i] > second` and `A[i] != max` then `second = A[i]`. Time O(n). (See "Algorithm Basics" topic for the full answer.)

```mermaid
flowchart LR
  A["Start at index 0"] --> B{"A[i] equals target?"}
  B -->|"Yes"| C["Return i"]
  B -->|"No"| D["i = i + 1"]
  D --> E{"End of list?"}
  E -->|"No"| B
  E -->|"Yes"| F["Return -1"]
```
Check every item in order. Stop at the first match or at the end.

*Source (GfG): linear-search (and search summary of what-is-linear-search-useful-for). Hashing O(1) and the average-comparisons value (n+1)/2 are (not from GfG).*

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

## Algorithm Complexity & Asymptotic Notation (Time, Space, Big-O) (3, 14)

### What is complexity?
The **complexity of an algorithm** tells how much **time** (time complexity) and **memory** (space complexity) it needs as the **input size n** grows. It counts **how many times statements run**, not seconds (real time depends on the machine).
- **Time complexity:** number of basic steps as a function of n.
- **Space complexity:** extra memory used (variables, arrays, recursion stack).
- Two main measures of efficiency = **time and space**.
- Types by case: **best**, **average**, **worst** case.

### Factors that affect complexity (the "describe factors" question)
1. **Input size n** (main factor).
2. **Nature of the input** (sorted, reverse, random: quick sort O(n log n) on random data, O(n²) on sorted data with a bad pivot).
3. **Algorithm design** (loops, recursion, data structure used).
4. **Data structure used.**
5. **Machine and language** (speed, compiler) – affect actual time but not the growth rate.
6. **Memory available / cache.**

### Asymptotic notations
| Notation | Meaning | Bound | Used for |
|---|---|---|---|
| **Big-O  O(g)** | `f(n) ≤ c·g(n)` for large n | **Upper bound** | **Worst case** |
| **Big-Omega  Ω(g)** | `f(n) ≥ c·g(n)` | **Lower bound** | **Best case** |
| **Big-Theta  Θ(g)** | `c1·g(n) ≤ f(n) ≤ c2·g(n)` | **Tight (both) bound** | Exact growth / average case |
- **Θ in asymptotic evaluation represents the tight (exact) bound** (both upper and lower).
- How to get Θ: **drop the low-order terms and constants**. `3n² + 5n + 2 → Θ(n²)`.
- Properties: reflexive, transitive, Θ is symmetric, `f = O(g)` and `f = Ω(g)` together mean `f = Θ(g)`.
- Insertion sort: best Θ(n), worst Θ(n²). Big-O simply says O(n²).
- **Order of growth (small → big):** `1 < log n < n < n log n < n² < n³ < 2ⁿ < n!`.

### How to find the complexity of code
| Code pattern | Time |
|---|---|
| Statements without loops | O(1) |
| Loop `for i in 1..n` | O(n) |
| Two nested loops both to n | **O(n²)** |
| Three nested loops both to n | **O(n³)** |
| Loop where `i` doubles or halves (`i = i*2`) | **O(log n)** |
| Loop over N with inner loop over M | **O(N·M)** |
| Two loops one after another | O(n) + O(n) = O(n) (add, keep the largest) |
| Recursive call halving input, one call | O(log n) |
| Recursive call on n−1 with 2 calls | O(2ⁿ) |
- **Space:** counts extra memory. A few variables → O(1). An extra array of size n → O(n). Recursion depth d → O(d) stack.

### Worked code questions
- `for(i<n) for(j<n) for(k<n) count++;` → three nested loops → **time O(n³)**, **space O(1)**.
- `for i in N: for j in M:` (two nested loops) → **time O(N·M)**, **space O(1)**.
- **findDuplicates(arr, n)** with `for i in 0..n-1, for j in i+1..n-1, if arr[i]==arr[j] print` → inner loop runs (n−1)+(n−2)+…+1 = `n(n−1)/2` times → **time O(n²)**, **space O(1)** (only i, j).
- **Write an algorithm with O(log n)** complexity: **binary search**, or a loop like `i = 1; while (i < n) { i = i * 2; }` (runs log₂ n times).
- **Complexity of algorithms:** Bubble sort O(n²), Quick sort O(n log n) avg / O(n²) worst, Merge sort O(n log n), Binary search O(log n), DFS O(V+E), BFS O(V+E). (For the "best, worst of binary search, quick sort, DFS": Binary: O(1) / O(log n). Quick: O(n log n) / O(n²). DFS: O(V+E) both.)
- **`O(N²)` for a data-structure/algorithm:** typical examples are bubble/selection/insertion sort and nested-loop pair checks (the exam sentence was cut off).
- **Worst-case complexity of Bubble, Quick, Merge:** O(n²), O(n²), O(n log n).

### Categories of complexity
Constant O(1), logarithmic O(log n), linear O(n), linearithmic O(n log n), quadratic O(n²), cubic O(n³), exponential O(2ⁿ), factorial O(n!).

```mermaid
flowchart LR
  A["Algorithm"] --> B["Time complexity"]
  A --> C["Space complexity"]
  B --> D["Best: Omega"]
  B --> E["Average: Theta"]
  B --> F["Worst: Big-O"]
```
Complexity is measured for time and space, and each is given for best, average and worst case.

*Source (GfG): types-of-asymptotic-notations-in-complexity-analysis-of-algorithms, understanding-time-complexity-simple-examples (fetched page was short: only O(1), O(n), O(log n) examples) — https://www.geeksforgeeks.org/dsa/types-of-asymptotic-notations-in-complexity-analysis-of-algorithms/. The loop-pattern table, code answers, factors list and space rules are (not from GfG).*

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
