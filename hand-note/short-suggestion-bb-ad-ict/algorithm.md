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

```mermaid
flowchart LR
  S["Start vertex"] --> B["BFS: queue, level by level"]
  S --> D["DFS: stack, deep then backtrack"]
  B --> B1["Shortest path in unweighted graph"]
  D --> D1["Cycles, topological sort, components"]
```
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

```mermaid
flowchart TD
  S["Sorting"] --> C["Comparison based"]
  S --> N["Non-comparison"]
  C --> C1["O(n²): Bubble, Selection, Insertion"]
  C --> C2["O(n log n): Merge, Quick, Heap"]
  N --> N1["Counting, Radix, Bucket"]
```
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

```mermaid
flowchart LR
  A["Algorithm"] --> B["Time complexity"]
  A --> C["Space complexity"]
  B --> D["Best: Omega"]
  B --> E["Average: Theta"]
  B --> F["Worst: Big-O"]
```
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
