# Data Structure — Hand Note

Source: `all-previous-year-answer/written-answers/data-structure.md` and `all-previous-year-answer/mcq-answers/data-structure.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Tree Data Structures (General Tree, Binary Tree) (18, 27)](#tree-data-structures-general-tree-binary-tree-18-27)
2. [Stack (LIFO, Expression Conversion, Stack vs Queue) (21, 22)](#stack-lifo-expression-conversion-stack-vs-queue-21-22)
3. [Linked List (Singly, Doubly, Circular, vs Array) (14, 15)](#linked-list-singly-doubly-circular-vs-array-14-15)
4. [Data Structure Fundamentals (Linear vs Non-linear, Classification) (20, 6)](#data-structure-fundamentals-linear-vs-non-linear-classification-20-6)
5. [Binary Search Tree (BST) (6, 9)](#binary-search-tree-bst-6-9)
6. [Priority Queue & Heap (Min-Heap, Max-Heap) (5, 8)](#priority-queue--heap-min-heap-max-heap-5-8)
7. [Queue (FIFO, Circular Queue, Deque, Priority Queue) (7, 6)](#queue-fifo-circular-queue-deque-priority-queue-7-6)
8. [Hashing & Hash Tables (Collision Resolution) (2, 7)](#hashing--hash-tables-collision-resolution-2-7)

# TOPIC which may come in future exam

1. [Graph (BFS, DFS, Representation)](#graph-bfs-dfs-representation-0-0)
2. [AVL Tree (Self-Balancing BST)](#avl-tree-self-balancing-bst-0-0)
3. [B-Tree & B+ Tree](#b-tree--b-tree-0-0)
4. [Trie (Prefix Tree)](#trie-prefix-tree-0-0)
5. [Sorting Algorithms (Comparison of Time Complexity)](#sorting-algorithms-comparison-of-time-complexity-0-0)
6. [Searching Algorithms (Linear Search, Binary Search)](#searching-algorithms-linear-search-binary-search-0-0)
7. [Array & Sparse Matrix](#array--sparse-matrix-0-0)
8. [Disjoint Set (Union-Find)](#disjoint-set-union-find-0-0)
9. [Red-Black Tree](#red-black-tree-0-0)
10. [Segment Tree (Range Queries)](#segment-tree-range-queries-0-0)

---

## Tree Data Structures (General Tree, Binary Tree) (18, 27)

A **tree** is a hierarchical, non-linear data structure that organizes data in a parent-child relationship. It consists of **nodes** connected by **edges**. The topmost node is the **root**, and every other node has exactly one parent and zero or more children.

**Real-life analogy:** a family tree, a company organization chart, or the folders inside folders on your computer. Data is not stored in one straight line; it is spread over many levels.

### Key terminology (exam favourite)

| Term | Meaning |
|---|---|
| Root | Topmost node, has no parent |
| Parent / Child | Direct predecessor / direct successor of a node |
| Sibling | Nodes that share the same parent |
| Leaf (external node) | Node with no children |
| Internal node | Node with at least one child (non-leaf) |
| Ancestor / Descendant | Any node on the path from the root to a node (excluding it) / any node below it |
| Degree of a node | Number of children of that node (leaf degree = 0) |
| Level | Distance (in edges) from the root; root is at level 0 |
| Depth of a node | Edges from root to that node |
| Height of a node | Edges on the longest path from that node down to a leaf |
| Height of a tree | Height of the root (longest root-to-leaf path) |
| Subtree | A node together with all its descendants |

Example: in the tree below, Root = A; leaves = D, E, F; internal nodes = A, B, C; height = 2.

```mermaid
flowchart TD
    A["A (root)"] --> B["B"]
    A --> C["C"]
    B --> D["D (leaf)"]
    B --> E["E (leaf)"]
    C --> F["F (leaf)"]
```

**Height convention warning:** GfG counts height in **edges** (single node = 0, empty tree = -1). Some exam questions count in **nodes/levels** (single node = 1). Always read the question: "root is considered as height 0" means the edge convention.

### Key properties

- A tree with **N nodes always has exactly N - 1 edges**.
- There is exactly **one path** between any two nodes; a graph with cycles is not a tree.
- Trees are non-linear: data is stored across levels, not sequentially.
- Basic operations: create, insert, search, traversal (DFS or BFS), delete.

### Types of trees

```
General tree    : a node can have ANY number of children (no fixed limit)
Binary tree     : each node has AT MOST TWO children - left child and right child
Ternary tree    : each node has at most THREE children (left, mid, right)
N-ary tree      : each node has at most N children (B-tree, B+ tree, Trie are examples)
Binary Search
Tree (BST)      : a binary tree where left subtree values < node < right
                  subtree values (see the separate BST topic)
Balanced trees  : AVL, Red-Black, Splay (height difference kept small)
```

### Types of binary trees (by shape)

```
Full (proper/strict) binary tree : every node has either 0 or 2 children (never 1)
Complete binary tree             : every level completely filled except possibly the
                                   last, which is filled from left to right
Perfect binary tree              : all internal nodes have 2 children AND all
                                   leaves are on the same level
Balanced binary tree             : height of left and right subtrees of every node
                                   differs by at most 1 (AVL rule)
Degenerate/skewed tree           : every parent has only one child - behaves like a
                                   linked list, worst case for BST operations
```

| Type | Example shape | Special note |
|---|---|---|
| Perfect | 7 nodes: 1 root, 2, 4 | Also full and complete |
| Complete | 6 nodes: last level filled left to right | Used by heaps (array friendly) |
| Full | Root with 2 children, one child has 2 more | No node with one child |

### Properties and formulas of binary trees (root at level 0, height in edges)

| Property | Formula |
|---|---|
| Max nodes at level l | 2^l |
| Max nodes in a tree of height h | 2^(h+1) - 1 |
| Min height for N nodes | floor(log2 N) |
| Max height for N nodes (skewed) | N - 1 |
| Min number of levels for L leaves | ceil(log2 L) + 1 |
| Full binary tree: leaves L and internal nodes I | L = I + 1 |
| Total nodes of a full binary tree | N = 2I + 1 |
| Full k-ary tree with n internal nodes | leaves = n(k-1) + 1 |
| Complete binary tree of height h | min 2^h nodes, max 2^(h+1) - 1 nodes |
| Number of unlabeled binary trees with n nodes | Catalan number C(2n,n)/(n+1): n=1:1, 2:2, 3:5, 4:14 |

**Proof sketch for L = I + 1 (full tree):** every node except the root is a child, so the number of nodes is 1 + 2I (each internal node gives 2 children). Also N = L + I. So L + I = 2I + 1, hence L = I + 1. This is the "proper binary tree has one more leaf than internal nodes" proof.

**Proof sketch for max nodes at level l:** level 0 has 1 = 2^0. If level l has 2^l nodes, each can have 2 children, so level l+1 has 2 x 2^l = 2^(l+1). Adding all levels: 1 + 2 + 4 + ... + 2^h = 2^(h+1) - 1.

**Height with n nodes (single node counts as height 1):** maximum = n (skewed tree); minimum = ceil(log2(n+1)) (perfectly filled levels).

### Worked examples

1. **Unlabeled binary trees with 3 nodes:** Catalan C3 = 6!/(3! 4!) = 5.
2. **Full binary tree with 11 nodes, maximum height?** Full means 0 or 2 children, so I = 5 internal, L = 6 leaves. Tallest shape is a "caterpillar": each internal node has one leaf child, so height = I = 5 (edges), 6 levels.
3. **Height 7 tree, root height 0:** maximum nodes = 2^8 - 1 = 255; minimum nodes = 8 (a chain).
4. **Maximum nodes in N levels:** 2^N - 1.
5. **Full 3-ary tree with 4 internal nodes:** leaves = 4(3-1)+1 = 9.

### Tree traversals

Traversal means visiting every node exactly once, in a defined order.

```
Pre-order  (Root, Left, Right)  : copy a tree; gives PREFIX form of an expression tree
In-order   (Left, Root, Right)  : on a BST gives SORTED order; INFIX of expression tree
Post-order (Left, Right, Root)  : delete a tree (children first); POSTFIX expression
Level-order (BFS)               : level by level, top to bottom, using a QUEUE
```

Example tree: root 1, left child 2 (children 4, 5), right child 3.

| Traversal | Output |
|---|---|
| Pre-order | 1 2 4 5 3 |
| In-order | 4 2 5 1 3 |
| Post-order | 4 5 2 3 1 |
| Level-order | 1 2 3 4 5 |

Recursive post-order pseudocode:

```
postorder(node):
    if node is NULL: return
    postorder(node.left)
    postorder(node.right)
    visit(node)
```

Level order: put root in queue; while queue not empty: remove front, visit it, add its left then right child.

Custom order from a past question ("right child first, then left, then root"): this is **reverse post-order**: Right, Left, Root.

### Constructing a tree from two traversals

A tree can be built from **inorder + preorder** or **inorder + postorder** (all values distinct). Pre-order + post-order alone gives a unique tree only for a **full** binary tree. Pre-order alone is not enough.

Algorithm (GfG): the first element of preorder (or last of postorder) is the root; find it in inorder; elements to its left are the left subtree, elements to its right are the right subtree; repeat recursively. Naive search is O(n^2); a hash map of inorder positions makes it O(n).

**Example (BSCPL question):** preorder 1,5,7,6,3,4,2; inorder 7,5,6,1,4,3,2.
- Root = 1. Inorder left of 1 = {7,5,6}, right = {4,3,2}.
- Left preorder 5,7,6: root 5, left 7, right 6.
- Right preorder 3,4,2: root 3, left 4, right 2.

```mermaid
flowchart TD
    n1["1"] --> n5["5"]
    n1 --> n3["3"]
    n5 --> n7["7"]
    n5 --> n6["6"]
    n3 --> n4["4"]
    n3 --> n2["2"]
```

**Example (postorder + inorder):** postorder 8,9,6,7,4,5,2,3,1 and inorder 8,6,9,4,7,2,5,1,3. Root = 1 (last of postorder). Right subtree = {3}. Left subtree root = 2; its left = {8,6,9,4,7} with root 4, whose left is {8,6,9} with root 6 (children 8 and 9) and right child 7; 2's right child is 5. Longest path 1-2-4-6-8, so height = 4 edges (5 levels).

**Example (pre + post, full tree):** pre 1,2,4,8,9,5,3,6,7 and post 8,9,4,5,2,6,7,3,1. Root 1, next in pre is 2 (left root), 2's subtree in post is 8,9,4,5,2 so left has 5 nodes; right = 3 with children 6 and 7. Node 2 has children 4 (with 8, 9) and 5.

**BST preorder to postorder:** preorder 40,20,10,30,60,50,70 is a BST (smaller values go left), so postorder = 10,30,20,50,70,60,40.

### Array representation of a binary tree

Store nodes level by level (level-order). For node at index i:

| Indexing | Left child | Right child | Parent |
|---|---|---|---|
| 0-based | 2i + 1 | 2i + 2 | (i - 1) / 2 |
| 1-based | 2n | 2n + 1 | n / 2 |

Example: tree with root A, children B, C and B's children D, E is stored as [A, B, C, D, E]. Array form wastes space for skewed trees (missing children leave gaps), but is perfect for complete trees such as heaps.

### Expression trees

Operands are leaves, operators are internal nodes. Pre-order gives prefix, in-order gives infix, post-order gives postfix; evaluate by post-order.

- X = (a^2 - 5b)(7a + b^5): root `*`; left child `-` (children `a^2` and `5*b`); right child `+` (children `7*a` and `b^5`).
- 3 + ((5+9)*2): root `+`; left leaf 3; right child `*` with children `+`(5, 9) and 2. Postfix: 3 5 9 + 2 * + = 3 + 28 = **31**.

### Code: mirror (invert) a binary tree and sum of nodes (C++)

```cpp
struct Node { int data; Node *left, *right; };

Node* mirror(Node* root) {
    if (root == NULL) return NULL;
    Node* l = mirror(root->left);
    Node* r = mirror(root->right);
    root->left = r;      // swap the two subtrees
    root->right = l;
    return root;
}

int sumNodes(Node* root) {
    if (root == NULL) return 0;
    return root->data + sumNodes(root->left) + sumNodes(root->right);
}
```

Line by line: stop at NULL; mirror both children first; then swap the pointers. `sumNodes` returns 0 for empty, else node + left sum + right sum. Both take O(n) time.

### Advantages, disadvantages, applications

- Advantages: natural hierarchy, fast search in BST/balanced trees (O(log n)), flexible insert/delete.
- Disadvantages: pointer overhead, unbalanced trees degrade to O(n), no direct (random) access.
- Applications: file systems, HTML DOM, expression parsing, databases (B-tree), heaps, Huffman coding, routing tables.

### Common exam traps & quick MCQ facts

- N nodes -> N - 1 edges.
- Hierarchical relationship -> tree (not stack/queue/array).
- A binary tree has **at most** 2 children; "how many children" answer = 2 (at most).
- Minimum nodes of a (non-empty) binary tree = 1; empty tree has 0.
- Max nodes with N levels = 2^N - 1; with height h (edges) = 2^(h+1) - 1.
- Leaves of a full binary tree = internal + 1.
- Leaves of a full k-ary tree with n internal nodes = n(k-1) + 1.
- In-order of a BST = sorted order.
- Level-order uses a queue; DFS orders use a stack/recursion.
- Tree where left/right heights differ by at most 1 = balanced (AVL).
- Array form: children of node n (1-based) are 2n and 2n+1.
- Pre + post does not identify a unique tree unless it is full.
- Complete binary tree of height n has 2^n to 2^(n+1) - 1 nodes.
- B-tree of order 7: min keys in a non-root node = ceil(7/2) - 1 = 3; a B* tree keeps nodes about 2/3 full, so its minimum is higher (about 4) (not from GfG, verify).

### How to answer the previous questions

- **Define tree, leaf, internal node, height:** use the terminology table; draw the small tree above and label each term.
- **Construct tree from traversals (pre+in, post+in, pre+post):** use the root-splitting algorithm with the worked examples; always show the left/right sets at each step, then draw.
- **Draw tree of n elements and list pre/in/post:** draw any tree, write the three orders from the example table method.
- **Max/min nodes or height formulas:** quote the property table and give the derivation in two lines.
- **Proper binary tree: internal + 1 = leaves proof:** use the L = I + 1 sketch.
- **Array representation:** give the index table and an example array.
- **Expression to tree and evaluate:** operators internal, operands leaves; evaluate postfix.
- **Insert into BST, post-order, delete a node:** insert in order, then follow the BST topic delete cases (leaf, one child, two children).
- **Mirror tree code / sum code / postorder pseudocode:** use the code above.
- **MCQ counting (Catalan, full-tree height, k-ary leaves):** apply the formulas in the worked examples.
- **Binary tree traversal methods (Bangla question):** explain the four traversals with the example table.

*Source (GfG): Introduction to Tree Data Structure, Types of Trees in Data Structures, Properties of Binary Trees, Construct Tree from Inorder and Preorder — https://www.geeksforgeeks.org/dsa/introduction-to-tree-data-structure/, https://www.geeksforgeeks.org/dsa/types-of-trees-in-data-structures/, https://www.geeksforgeeks.org/dsa/properties-of-binary-tree/, https://www.geeksforgeeks.org/dsa/construct-tree-from-given-inorder-and-preorder-traversal/*

**Previous MCQ questions:**
- **The maximum number of binary trees that can be formed with three unlabeled nodes is-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*
- **To represent hierarchical relationship between element, which data Structure is suitable?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*
- **An example of a hierarchical data structure is ______** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*
- **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*
- **Level order traversal of a rooted tree can be done by starting from root and performing-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*
- **Which data structure is suitable to represent hierarchical relationship between elements?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*
- **How many children does a binary tree have?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*
- **A B* tree can contain a maximum of 7 pointers in a node. What is the minimum number keys in leaves?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*
- **In a completer k-array, every internal node has exactly k children. The number of leaves in such a tree with n internal nodes is-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*
- **What is the minimum node for binary tree?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **The Post-order traversal of a binary tree is 8, 9, 6, 7, 4, 5, 2, 3, 1, The In-order traversal of the same tree is 8, 6, 9, 4, 7, 2, 5, 1, 3. What is the height of the above binary tree?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)]*
- **The pre order traversal of binary tree is 40, 20, 10, 30, 60, 50, 70. Which one of the is the post-order traversal of the tree?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 174 (ET: N/A)]*
- **If we represent a binary tree using array, what will be the children of node “n”-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*
- **In which tree structure left to right subtree height differs not more than 1?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*
- **Maximum how many nodes can be placed in a binary Tree of N levels?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*
- **Complete Binary tree যার height n, তার মধ্যে node কতটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*
- **How can a binary tree be represented using an array, and how are the positions of the left and right children determined based on the index of the parent node?** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 381]]*
- **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be—[ ১১টি নোড বিশিষ্ট একটি বাইনারি ট্রিতে প্রতিটি নোডের হয় ০ অথবা ২টি চাইল্ড আছে। এই ট্রির সর্বোচ্চ উচ্চতা (Height) কত হবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 507]]*

**Previous Written questions:**
- **Define the following terms used in tree data structures: (i) Tree, (ii) Leaf Node, (iii) Internal Node, and (iv) Height of a Tree. Provide a suitable example to illustrate each term.** [SO IT 25-07-2026]
- **In BSCPL, all branches manage their records using a preorder traversal system, while data collection follows an inorder traversal system. The branches report their management sequence as 1, 5, 7, 6, 3, 4, 2, whereas the corresponding data collection sequence is 7, 5, 6, 1, 4, 3, 2. Based on these two traversal sequences, construct the complete binary tree representing the branch hierarchy and show the tree clearly.** [BSCCPL AME 21-08-2026 (BUET)]
- **You have to right the traversal order for the new algorithm which will traverse the following tree right child first, then left child and finally the root.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1363 (ET: BUET)]*
- **Proper binary tree is one more node is Internal node prove it.** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 416 (ET: BUET)]*
- **Inserting data to BST. Print the tree in post order traversal. Delete one of the node and redraw the valid BST again.** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 400 (ET: BUET)]*
- **Consider the two given arrays as pre[]={1,2,4,8,9,5,3,6,7} and post[]={8,9,4,5,2,6,7,3,1}; Draw a binary tree from above array.** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 390 (ET: BUET)]*
- **How to represent binary tree using array?** *[BGDCL Assistant Manager (CSE) 15.03.2024 compact it 378 (ET: BUET)]*
- **You are given a binary tree (a, b, c, d, e, f, g, h, i) nodes. The post order of the binary tree is: a b f c h d e g i nodes. Now draw the binary tree and show the array representation of this binary tree.** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1457 (ET: BUET)]*
- **(ক) Binary Tree কী? Binary Tree Traversing এর পদ্ধতিসমূহ আলোচনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 410 (ET: N/A)]*
- **6.12 Define the following terms used in tree data structures: (i) Tree, (ii) Leaf Node, (iii) Internal Node, and (iv) Height of a Tree. Provide a suitable example to illustrate each term.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **Explain binary tree with example.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 501 (ET: N/A)]*
- **What is Pre-order and Post order?** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 502 (ET: N/A)]*
- **Explain with example Post order traversal.** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 508 (ET: N/A)]*
- **(b) Draw a binary tree of 15 elements in (a) Preorder (b) In-order (c) Post order traversals.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 485 (ET: N/A)]*
- **What is the minimum number of nodes in a binary tree?** *[BCC Assistant Programmer 11.11.2023 compact it 544 (ET: N/A)]*
- **(ক) B-tree data structure কী? এর প্রয়োগ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 604 (ET: N/A)]*
- **(গ) নিচের ছবির Tree এর Inorder, Preorder এবং Postorder Traversal লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 622 (ET: N/A)]*
- **Write C++ function that will invert mirror a binary tree.** *[BICIC Assistant Programmer 2022 compact it 630 (ET: BUET)]*
- **X = (a^2 - 5b).(7a + b^5) এক্সপ্রেশনটিকে tree stracture-এ অঙ্কন করুন?** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 698 (ET: DPI)]*
- **Write a Pseudocode of postorder by recursion and generate postorder, preorder inorder from the tree.** *[BIWTA; Assistant Programmer 25.11.2022 compact it 762 (ET: N/A)]*
- **(b) Draw a binary tree of 5 elements. Now list out the elements in (i) Pre-order (ii) Post order and (iii) Inorder traversal of the tree.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 792 (ET: N/A)]*
- **Mathematically derive the maximum and minimum height of a binary tree consisting of n nodes. Note that the height of a tree with a single node is considered as 1.** *[RAKUB Programmer (PO) 12.10.2021 compact it 849-850 (ET: N/A)]*
- **(iii) Maximum and Minimum no of Nodes for a binary tree of height 7 where the root is considered as height 0.** *[NESCO Assistant Manager (ICT) 2021 compact it 908 (ET: BUET)]*
- **Construct a full binary tree from the given inorder and preorder traversal as follows:** *[BAUST Assistant Programmer 2021 compact it 917 (ET: N/A)]*
- **Preorder and In-order sequence is given, Draw the binary tree and write a procedure sum Nodes (Node* root) to find out summation of all nodes of that tree.** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 925-926 (ET: CTI)]*
- **Making binary a tree from the given expression: 3 + ((5+9)*2)** *[BMA Signal Assistant Engineer (Computer) 2021 compact it 932 (ET: BUET)]*
- **Evaluate the prefix and postfix notation with binary tree evaluation and find out its final value.** *[DESCO Assistant Engineer (CSE) 2019 compact it 1119 (ET: BUET)]*

## Stack (LIFO, Expression Conversion, Stack vs Queue) (21, 22)

A **Stack** is a linear data structure that follows **LIFO - Last In, First Out** order: the element inserted last is the one that comes out first. Real-life analogy: a stack of plates, a pile of books, the "undo" history of an editor.

Key idea: insertion and deletion both happen at **one end only**, called the **top**. Because of this, a stack is also called a **LIFO list** or **push-down list**.

### Basic operations

```
push(x)      : insert element x on TOP of the stack          - O(1)
pop()        : remove and return the TOP element              - O(1)
peek()/top() : return the top element WITHOUT removing it     - O(1)
isEmpty()    : check whether the stack has any elements       - O(1)
isFull()     : check whether the stack is full (array stack)  - O(1)
```

All basic operations are **O(1)** because work happens only at the top.

- **Overflow:** pushing into a full stack (e.g. push when size 5 already holds 5 elements). The stack stays unchanged and an overflow error is raised.
- **Underflow:** popping from an empty stack.

### Implementation (array version, C)

```c
#define MAX 5
int stack[MAX], top = -1;

void push(int x) {
    if (top == MAX - 1) { printf("Overflow\n"); return; }  // full
    stack[++top] = x;      // move top up, then store
}
int pop() {
    if (top == -1) { printf("Underflow\n"); return -1; }   // empty
    return stack[top--];   // return top item, then move top down
}
```

Line by line: `top = -1` means empty. Push increments `top` then stores. Pop returns the value then decrements `top`. A **linked-list** stack uses insert-at-head / delete-at-head, so it never overflows (except memory exhaustion).

| Array stack | Linked-list stack |
|---|---|
| Fixed size, overflow possible | Dynamic size |
| No pointer overhead | Extra memory per node for pointer |
| Fast, cache friendly | Slightly slower |

### Trace: stack operations

**Example 1:** push(1), push(2), pop, push(1), push(2), pop, pop, pop, push(2), pop.

| Step | Stack (bottom to top) | Output |
|---|---|---|
| push 1, push 2 | 1 2 | |
| pop | 1 | 2 |
| push 1, push 2 | 1 1 2 | |
| pop, pop, pop | empty | 2, 1, 1 |
| push 2 | 2 | |
| pop | empty | 2 |

Popped values in order: 2, 2, 1, 1, 2; the final stack is empty.

**Example 2:** push 1, 2, 2, 3, 3, 3 then pop twice (3, 3) and pop again: the next value out is **3**.

**Example 3:** Push(200), Push(500), Push(100), S = Pop() gives **S = 100**.

### Applications of stack

```
Function call management : the call stack pushes a function's state when it is
                           CALLED and pops it when it RETURNS - this is how
                           recursion works
Expression evaluation    : postfix/prefix evaluation and infix-to-postfix/prefix
                           conversion
Bracket matching         : check ( ) { } [ ] are balanced and properly nested
Undo/Redo                : editors store past states on a stack
Backtracking             : maze solving, Tower of Hanoi, DFS
String reversal          : pop all pushed characters
Browser history          : the "back" button
```

Other uses from GfG: next greater element, stock span, sorting a stack, histogram problems.

### Infix, Prefix and Postfix notation

```
Infix    :  A + B      (operator BETWEEN operands - how humans write)
Prefix   :  + A B      (operator BEFORE operands, Polish notation)
Postfix  :  A B +      (operator AFTER operands, Reverse Polish notation)
```

Why postfix/prefix? They need **no brackets and no precedence rules**; the computer can evaluate them with a simple stack.

**Precedence and associativity (GfG):**

| Operator | Precedence | Associativity |
|---|---|---|
| ^ | Highest (3) | Right to left |
| *, / | 2 | Left to right |
| +, - | 1 (lowest) | Left to right |

### Infix to postfix with a stack (O(n))

1. Operand: add it straight to the output.
2. `(`: push it.
3. `)`: pop operators to output until `(`; discard the `(`.
4. Operator: while the top has higher precedence (or equal precedence and the new operator is left-associative), pop it to output; then push the new operator.
5. At the end, pop all remaining operators.

```
Example: a*(b+c)/d   ->  abc+*d/
Example: a+b*c+d     ->  abc*+d+
```

**Example 4: A + (B - C) * D**
- Postfix: scan A -> out `A`; `+` push; `(` push; B -> out; `-` push; C -> out; `)` pop `-` -> out `ABC-`; `*` higher than `+`, push; D -> out; end: pop `*`, then `+`. Result **ABC-D*+**.
- Prefix: **+A*-BCD**.

**Example 5: A + B * C + D** (prefix): bracket it as ((A+(B*C))+D) giving **++A*BCD**.

**Example 6: ((A+B)*C-(D-E)^F)**
- Postfix: **AB+C*DE-F^-**
- Prefix: **-*+ABC^-DEF**

**Quick manual method:** fully bracket the expression using precedence, then move each operator to just after its right bracket (postfix) or before its left bracket (prefix), and delete brackets.

### Evaluating postfix (and prefix)

Postfix: scan left to right; push operands; on an operator pop two (the first pop is the RIGHT operand), apply, push result back. Prefix: scan **right to left**; the first pop is the LEFT operand.

**Example 7: P = 12 / (7 - 3) + 2**. Postfix: `12 7 3 - / 2 +`. Evaluate: 7-3 = 4; 12/4 = 3; 3+2 = **5**.

**Example 8:** `3 2 * 2 ^ 5 3 - 8 4 / * -`: 3*2 = 6; 6^2 = 36; 5-3 = 2; 8/4 = 2; 2*2 = 4; 36-4 = **32**.

**Example 9 (prefix, right to left):** for the long question `*+2-2 1/4 2+-5 3 1` (text may be garbled in the source): evaluate segments `-2 1` = 1, `+2 1` = 3, `/4 2` = 2, `*3 2` = 6, and `+-5 3 1` = (5-3)+1 = 3. Use the right-to-left method on the exact printed expression (verify the original wording).

**Valid postfix check:** a valid postfix expression has (number of operands) = (number of operators) + 1, and at every prefix of the scan, operands seen > operators seen.

### Balanced parentheses (very common program)

Idea: push every opening bracket; on a closing bracket, pop and check it matches; at the end the stack must be empty.

```cpp
#include <bits/stdc++.h>
using namespace std;
bool balanced(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') st.push(c);
        else if (c == ')' || c == '}' || c == ']') {
            if (st.empty()) return false;          // closing with nothing open
            char t = st.top(); st.pop();
            if ((c == ')' && t != '(') || (c == '}' && t != '{') || (c == ']' && t != '['))
                return false;                       // wrong type
        }
    }
    return st.empty();                              // leftovers mean unbalanced
}
int main() { string s; cin >> s; cout << (balanced(s) ? "Matched" : "Unmatched"); }
```

Sample: `{[()]}` -> Matched; `([)]` -> Unmatched; `((` -> Unmatched.

### Stack using two queues (past question)

Make **push costly**: to push x, enqueue x into empty queue q2; move all elements of q1 into q2; swap q1 and q2. Then the front of q1 is always the latest element, so pop = dequeue from q1 in O(1). The reverse (queue using two stacks) is also common.

### Stack vs Queue

| Point | Stack | Queue |
|---|---|---|
| Order | LIFO | FIFO |
| Ends used | One end (top) for both insert and delete | Insert at rear, delete at front |
| Operations | push, pop, peek | enqueue, dequeue, front |
| Real-life | Stack of plates, undo | Line at a ticket counter, printer queue |
| Problems solved | Expression evaluation, recursion, bracket check | BFS, scheduling, buffers |
| Pointers | One (top) | Two (front, rear) |

```mermaid
flowchart TD
    subgraph Stack ["Stack - LIFO"]
    S3["Top: C"] --> S2["B"]
    S2 --> S1["A"]
    end
    subgraph Queue ["Queue - FIFO"]
    Q1["Front: A"] --> Q2["B"]
    Q2 --> Q3["Rear: C"]
    end
```

A stack's push/pop both happen at the same end, while a queue's enqueue and dequeue happen at opposite ends. This single difference causes every LIFO vs FIFO behaviour difference.

### Advantages and disadvantages

- Advantages: simple, O(1) operations, automatic memory handling for function calls, reverses order naturally.
- Disadvantages: no random access, fixed size for array stack (overflow), only the top is visible.

### Common exam traps & quick MCQ facts

- LIFO structure = stack. Also called "push-down list".
- push/pop terms belong to the stack.
- Postfix/prefix evaluation and infix-to-postfix conversion need a **stack**; BFS needs a queue.
- Balanced parentheses check = stack.
- Recursion uses the call stack.
- Pushing to a full stack gives overflow; popping an empty one gives underflow.
- Top of an empty array stack: `top = -1`.
- Insert and delete at the same end -> stack.
- `^` is right associative; `+ - * /` are left associative.
- Postfix of A+B*C is ABC*+; prefix is +A*BC.
- Operand count = operator count + 1 in valid postfix/prefix.
- All stack operations are O(1).
- Postfix has no need for brackets.

### How to answer the previous questions

- **Which structure is LIFO / push-pop belongs to / stack is also called:** stack (LIFO list).
- **Application of stack:** function calls/recursion, expression evaluation, bracket matching, undo.
- **Structure for infix to postfix, postfix evaluation, balanced parentheses:** stack.
- **Convert infix to postfix/prefix and evaluate:** use the bracket method or the 5-step algorithm with worked examples 4-8; show a table of symbol / stack / output.
- **Stack trace questions (push/pop sequences):** simulate with a table as in Example 1.
- **Overflow when pushing into full stack:** overflow error.
- **Valid postfix expression MCQ:** check operand = operator + 1.
- **Write push/pop procedure or explain operations:** use the C code and definitions above.
- **Balanced parentheses program:** use the C++ code above.
- **Stack using two queues:** use the costly-push method.
- **Stack vs Queue / LIFO vs FIFO, plus real-life problems:** use the comparison table; stack example = undo or bracket checking, queue example = print queue or BFS.

*Source (GfG): Stack Data Structure, Applications of Stack, Basic Operations in Stack Data Structure, Infix to Postfix Conversion — https://www.geeksforgeeks.org/dsa/stack-data-structure/, https://www.geeksforgeeks.org/dsa/applications-advantages-and-disadvantages-of-stack/, https://www.geeksforgeeks.org/dsa/convert-infix-expression-to-postfix-expression/*

**Previous MCQ questions:**
- **LIFO data structure কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*
- **নিচের কোনটি একটি valid postfix expression?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 189 (ET: N/A)]*
- **Which data structure required evaluating a postfix expression is?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*
- **The term push and pop related to -** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*
- **The Term push and Pop is related to the** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*
- **Which one of the following is an application of Stack Data Structure?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*
- **Which Data structure is needed to convert infix notation to postfix notation?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*
- **Find the output of the following prefix expression *+2-2 \text{ } 1/4 \text{ } 2+-531** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
- **In data structure use recursion?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **What is the prefix conversion of the expression \text{A}+(\text{B}-\text{C})*\text{D}?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **Which of the following data structures follows the LIFO principle?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*
- **A stack is also called-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*
- **What is postfix expression of the string, a+(b-c)*d?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*
- **Which one is the characteristics of Stack ADT?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
- **The term push and pop are related to the-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)]*
- **The data structure required to check whether an expression contains balanced parenthesis is-** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*
- **Pushing an element into stack already having five elements and stack size of 5 then stack becomes-** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*
- **Which is correct for stack?** *[Bangladesh Bank Assistant Programmer 2016 compact it 243 (ET: N/A)]*
- **Find the correct arranged data after stack operation push (1), push (2), pop, push (1), push (2), pop, pop, pop, push (2), pop.** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*
- **Stack operations are—** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*
- **a) একটি Stack এ 1, 2, 2, 3, 3, 3 push করা হলো। এরপর পর পর দুইবার pop করা হলো। এর পর আবারো pop করা হলে কোন সংখ্যা বের হবে।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 449]]*

**Previous Written questions:**
- **Explain the push and pop operations of the stack.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1448 (ET: N/A)]*
- **Implementation of Stack using two Queues?** *[BCIC Assistant Programmer 14.02.2025 compact it 1326 (ET: BUET)]*
- **Correct of correct parentheses if it is written proper show matched if it does not show unmatched.** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 418 (ET: BUET)]*
- **Convert the infix expression P = 12 / (7 - 3) + 2 to postfix expression and evaluate it.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 420 (ET: BIBM)]*
- **Prefix Conversion A+ B * C+D expression?** *[BCC Assistant Programmer 11.11.2023 compact it 545 (ET: N/A)]*
- **Push(200), Push(500), Push(100), S= Pop(). What is the value of S after the Operation?** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 463 (ET: BUET)]*
- **Expalin: Infix, Prefix, Postfix notation.** *[BTCL Junior Assistant Manager 2022 compact it 639 (ET: BUET)]*
- **(খ) Stack এর operation গুলি সংক্ষেপে বর্ণনা করুন।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 772 (ET: N/A)]*
- **(ক) নিম্নলিখিত Expression টি evaluate করুন: 3\;2 * 2 \uparrow 5\;3 - 8\;4 / * -** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 774 (ET: N/A)]*
- **Write a C/C++ program to check Balanced parentheses in an Expression.** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 830-831 (ET: N/A)]*
- **Write a programme in C/C++/Java to check whether an expression balanced parenthesis or not. Sample input/output:** *[RAKUB Programmer (PO) 12.10.2021 compact it 845-846 (ET: N/A)]*
- **১০. কোনটি ক্ষেত্রে আইটেম সংযোজন ও বিয়োজন একই প্রান্তে হয়।** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **Write a Program to check for balanced parenthesis in an expression.** *[Janata Bank Ltd SO ( Assistant Network Engineer) 2020 compact it 1011 (ET: N/A)]*
- **Stack এর ক্ষেত্রে Data PUSH করার Procedure লিখুন।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1038 (ET: DPI)]*
- **Write prefix and postfix notations from the statement like $((A+B)*C-(D-E)^F)$** *[Bangladesh Bank Assistant Programmer 2016 compact it 1264 (ET: N/A)]*
- **Difference between Stack and Queue. Write about 2 problems solved by stack and queue.** *[Combined Bank Assistant Programmer 09.02.2024 compact it 297 (ET: BIBM)]*
- **(খ) Stack ও Queue এর মধ্যে পার্থক্য লিখুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 410 (ET: N/A)]*
- **Write down the difference between Stack and Queue.** *[DESCO Sub-Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)], [Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 499 (ET: N/A)]*
- **(খ) Stack এবং Queue Data Structure সমূহের তুলনামূলক আলোচনা করুন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 706 (ET: N/A)]*
- **Difference between LIFO and FIFO in data structure.** *[SPCB Sub-Assistant Programmer 2022 compact it 740 (ET: N/A)]*
- **(a) Compare Stack and Queue in context with data structure. [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 333-334]]*
- **Different data structures are used based on how data needs to be accessed and processed. Compare Stack and Queue in terms of how they handle data. Then, provide two real-life scenarios — one where a Stack is the most appropriate solution, and one where a Queue would be more effective.** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 355]]*

## Linked List (Singly, Doubly, Circular, vs Array) (14, 15)

A **Linked List** is a linear data structure where elements ("nodes") are **not stored in contiguous memory**. Each node stores its data plus a **pointer/link** to the next node, so the list is held together by these links rather than by memory position. Real-life analogy: a treasure hunt where each clue tells you where the next clue is.

### Components

- **Node:** one element = data + link(s).
- **Head:** pointer to the first node; if you lose it, you lose the list.
- **Last node:** its next pointer is NULL (singly/doubly lists).

```
Node = [ data | next-pointer ]
```

```c
struct Node {
    int data;
    struct Node* next;
};
```

### Key advantages

- **Dynamic size:** nodes are allocated and freed at run time; no capacity to declare up front.
- **Easy insertion/deletion:** no shifting; only a few pointers change (O(1) once the position is known).
- **No random access:** to reach the k-th node you walk from the head, O(n).
- Used to build stacks, queues, deques, hash-table chains, and round-robin scheduling lists.

### Types of linked lists

```
Singly linked list   : each node points to the NEXT node only; one-direction traversal
Doubly linked list   : each node has TWO pointers - prev AND next - so traversal
                       in BOTH directions, at the cost of extra memory per node
Circular linked list : the LAST node points back to the FIRST node instead of NULL
                       (can be singly or doubly circular)
```

| Type | Fields per node (minimum) | Traversal | Extra note |
|---|---|---|---|
| Singly | 2 (data, next) | Forward only | Simple, least memory |
| Doubly | 3 (prev, data, next) | Forward and backward | Delete a node given its pointer in O(1); can traverse from tail |
| Circular | 2 (or 3 if doubly) | Loops forever | No NULL; stop when you return to head; good for round robin, playlists |

```mermaid
flowchart LR
    H["Head"] --> N1["A | next"]
    N1 --> N2["B | next"]
    N2 --> N3["C | next"]
    N3 --> NL["NULL"]
```

Doubly linked list:

```
NULL <- [prev|A|next] <-> [prev|B|next] <-> [prev|C|next] -> NULL
```

Circular singly list: A -> B -> C -> back to A.

### Operations and time complexity (singly list)

| Operation | Time | Why |
|---|---|---|
| Insert at head | O(1) | Only change head |
| Insert at tail (no tail pointer) | O(n) | Must walk to the end |
| Insert at tail (tail pointer kept) | O(1) | Direct access |
| Insert after a given node | O(1) | Only two pointers change |
| Delete head | O(1) | Move head forward |
| Delete a given node (pointer known) | O(1) via copy trick, else O(n) | Need the previous node, or copy next node's data into it |
| Search / count nodes / access k-th | O(n) | Sequential walk |
| Insert n elements into a SORTED list | O(n^2) worst | Each insert needs O(n) search for its place |

### How insertion works (steps)

Insert new node X after node P (singly):
1. Create X and fill its data.
2. `X->next = P->next`
3. `P->next = X`

Order matters: if you do step 3 first you lose the rest of the list.

Doubly insert between P and Q: set `X->prev = P; X->next = Q; P->next = X; Q->prev = X;` so **4 pointers** are changed (verify against your book's counting method).

### Code: create, print, reverse print (C)

```c
struct Node* newNode(int d) {
    struct Node* n = malloc(sizeof(struct Node));
    n->data = d; n->next = NULL;
    return n;
}

void printList(struct Node* h) {            // forward print
    while (h != NULL) { printf("%d -> ", h->data); h = h->next; }
    printf("NULL\n");
}

void printReverse(struct Node* h) {         // recursive reverse print
    if (h == NULL) return;                  // base case
    printReverse(h->next);                  // go to the end first
    printf("%d ", h->data);                 // print while returning
}

int main() {
    struct Node* head = newNode(1);
    head->next = newNode(2);
    head->next->next = newNode(3);
    head->next->next->next = newNode(4);
    printList(head);       // 1 -> 2 -> 3 -> 4 -> NULL
    printReverse(head);    // 4 3 2 1
}
```

**Algorithm to create a linked list:** 1) set head = NULL; 2) for each value make a new node; 3) if head is NULL, head = new node; else walk to the last node and set last->next = new node (or keep a tail pointer); 4) end with next = NULL.

Doubly list traversal from the **tail**:

```c
void printFromTail(struct DNode* tail) {
    while (tail != NULL) { printf("%d ", tail->data); tail = tail->prev; }
}
```

### Array vs Linked List

| Point | Array | Linked List |
|---|---|---|
| Memory layout | Contiguous | Scattered, linked via pointers |
| Size | Fixed at creation (static) | Dynamic, grows/shrinks at run time |
| Access | Random access, O(1) by index | Sequential only, O(n) |
| Insertion/deletion (middle) | O(n), needs shifting | O(1) once position is known, no shifting |
| Search | Binary search possible if sorted (O(log n)) | Only linear search O(n) |
| Extra memory | None | One (or two) pointers per node |
| Cache performance | Better (locality) | Worse (nodes scattered) |
| Implementation | Simple | More complex (pointer errors) |
| Best for | Frequent reads/random access | Frequent insert/delete |

The trade-off: arrays give fast indexed access but expensive middle insertion/deletion; linked lists give cheap insertion/deletion but slow sequential access. **Insert and Delete: linked list is better. Search: array is better** (for the NESCO-type question).

### Advantages, disadvantages, applications

- Advantages: dynamic size, cheap insert/delete, no memory wastage from over-allocation, easy to build stack/queue.
- Disadvantages: extra pointer memory, no random access, poor cache use, cannot do binary search, doubly list needs more memory.
- Applications: stack/queue implementation, hash-table chaining, polynomial arithmetic, music playlist (circular), undo lists, OS round-robin scheduling.

### Common exam traps & quick MCQ facts

- A linked list node has at least two fields: **data** and **link/next pointer**.
- Search, count, access k-th: O(n). Insert at head: O(1).
- Worst-case comparisons to search a singly list of length n: **n**.
- Delete a node when only its pointer Q is given (singly, not last node): **O(1)** by copying the next node into it.
- Minimum fields in a doubly list node: **3**.
- Linked list can be implemented using **arrays or pointers (dynamic memory)**.
- Less costly insertion at a position: linked list (not array).
- Inserting n elements into an empty list while keeping it sorted: **O(n^2)** worst case.
- Circular list: last node points to first (no NULL).
- A doubly list can be traversed in both directions; a singly cannot.
- Linked list has no random access and no binary search.
- Head loss = list loss.

### How to answer the previous questions

- **What is a linked list / explain with example / types with diagram:** definition, node diagram, three types, short C code.
- **Singly vs doubly:** use the types table (pointers, direction, memory, deletion).
- **Array vs linked list, advantages/disadvantages, which is better for insert/delete/search:** use the comparison table; insert/delete -> linked list, search/access -> array.
- **Algorithm to create a linked list:** the 4-step algorithm above.
- **Recursive reverse print:** `printReverse` code.
- **Traverse doubly list from tail:** `printFromTail` code.
- **Complexity MCQs (search, count, sorted inserts, delete given pointer):** use the operations table.
- **"What does the function do" MCQs:** trace the loop on a small list such as 1->2->3 to see whether it counts, reverses or prints.
- **Number of pointers affected in doubly insert / fields in doubly node:** 4 and 3.

*Source (GfG): Linked List Data Structure, Types of Linked List, Linked List vs Array — https://www.geeksforgeeks.org/dsa/linked-list-data-structure/, https://www.geeksforgeeks.org/dsa/types-of-linked-list/, https://www.geeksforgeeks.org/dsa/linked-list-vs-array/*

**Previous MCQ questions:**
- **Linked list এ ন্যূনতম দুইটি field থাকে। একটি হচ্ছে data field, তবে অন্যটি কি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*
- **Which one is less costly for insertion at a particular position?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*
- **Link List can be implemented by using?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*
- **Suppose you want to insert n elements into an empty linked list while maintaining the shorted order. What is the worst-case time complexity?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*
- **What is the worst case time complexity of inserting n elements into an empty linked list, if the linked list needs to be maintained in sorted order?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*
- **In the worst case, the number of comparisons needed to search a singly linked list oflength n for a given element is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*
- **Let P be a singly linked list. Let Q be the pointer to an intermediate node x in the list. What is the worst-case time complexity of the best known algorithm to delete the node Q from the list?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*
- **In a doubly linked list, the number of pointers affected for an insertion operation will be-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*
- **The time required to search an element in a linked list of length n is-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*
- **The minimum number of fields with each node of doubly linked list is** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
- **What does following function do for a given Linked List with first node as head?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*
- **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time complexity?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*
- **Link list can be implement using?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*
- **What is the time complexity to count the number of elements in the linked list?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*

**Previous Written questions:**
- **Explain with proper example of singly linked list.** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1358 (ET: BUET)]*
- **Explain the difference between a singly linked list and a doubly linked list data structure.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 426 (ET: BIBM)]*
- **(ক) Linked list কী? উহার প্রকারভেদ চিত্রসহ বর্ণনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 408 (ET: N/A)]*
- **অথবা, (ক) Linked List কী? উদাহরণসহ বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 604 (ET: N/A)]*
- **What is a linked list? Given the algorithm to create a linked list and show an example graphically.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 636 (ET: N/A)]*
- **Write a programme in C/C++/Java/Paython you are given a linked list. Write a recursive function to print the linked list in reverse order for example 1>2>3>4 output should be 4>3>2>1.** *[RAKUB Programmer (PO) 12.10.2021 compact it 851-852 (ET: N/A)]*
- **Linked list, doubly linked list and circular linked list explains with diagram.** *[Combined 4 Banks Assistant Programmer 2020 compact it 1004-1005 (ET: DU)]*
- **In a doubly linked list write the function of Traversing from the tail.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1032 (ET: BUET)]*
- **(খ) Linked list কী?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1076 (ET: N/A)]*
- **(a) Compare array and linked list with necessary diagram.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 485 (ET: N/A)]*
- **(খ) উদাহরণসহ Array এবং Linked List এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 622 (ET: N/A)]*
- **(b) Explain the advantages and disadvantages of Linked lists over arrays.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 692 (ET: N/A)]*
- **(a) Computer and contrast between array and linked list.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 792 (ET: N/A)]*
- **(a) What are the differences between linked list and array data structure?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 887 (ET: N/A)]*
- **(ii) For which data structure operations, Linked List is better than Array? (Insert, Delete, Search).** *[NESCO Assistant Manager (ICT) 2021 compact it 908 (ET: BUET)]*

## Data Structure Fundamentals (Linear vs Non-linear, Classification) (20, 6)

A **data structure** is a way of organizing and storing data in a computer so that it can be accessed and used efficiently. Choosing the right data structure directly affects how fast a program runs and how much memory it uses. Analogy: a library can keep books in a pile (slow to search) or on labelled shelves (fast to search); the data structure is the "shelving system".

### Why data structures matter (GfG)

- **Efficiency:** fast storage and retrieval.
- **Flexibility:** easy to modify and reorganize.
- **Reusability:** the same structure serves many programs.
- **Maintainability:** well-organized data is easier to understand and update.
- Applications: databases, operating-system resource management, computer graphics, AI knowledge representation, compilers, networks.

### Classification overview

```mermaid
flowchart TD
    DS["Data Structures"] --> P["Primitive"]
    DS --> NP["Non-primitive"]
    P --> P1["int, float, char, boolean, pointer"]
    NP --> L["Linear"]
    NP --> NL["Non-linear"]
    L --> Arr["Array"]
    L --> Str["String"]
    L --> LL["Linked List"]
    L --> St["Stack"]
    L --> Qu["Queue"]
    NL --> Tr["Tree"]
    NL --> Gr["Graph"]
    NL --> Hp["Heap"]
    NL --> Ht["Hash Table"]
```

- **Primitive:** basic types built into the language (int, float, char, boolean, pointer).
- **Non-primitive:** built from primitives; divided into linear and non-linear.

### Linear vs Non-linear data structures

```
Linear data structure     : elements are arranged SEQUENTIALLY, each attached to its
                            previous and next element - can be traversed in a SINGLE
                            run. Examples: Array, String, Stack, Queue, Linked List
Non-linear data structure : elements are NOT arranged sequentially - cannot be
                            traversed in a single run, data branches into many paths.
                            Examples: Tree, Graph (GfG also lists Heap, Hash Table)
```

| Point | Linear | Non-linear |
|---|---|---|
| Arrangement | Sequential, one after another | Hierarchical or networked |
| Levels | Single level | Multiple levels |
| Traversal | One run | Cannot finish in one run; needs recursion/BFS/DFS |
| Implementation | Easier (memory itself is linear) | Harder |
| Memory use | Can waste memory (fixed arrays) | Often more efficient for hierarchical data |
| Examples | Array, Stack, Queue, Linked List | Tree, Graph |
| Relationship | One-to-one (next/previous) | One-to-many or many-to-many |

Linear structures can be walked in one single run, while non-linear ones cannot; this is why trees and graphs need recursive or queue-based traversal.

### Static vs Dynamic data structures

| Point | Static | Dynamic |
|---|---|---|
| Size | Fixed at creation | Grows/shrinks at run time |
| Example | Array | Linked list |
| Memory | Contiguous, allocated up front | Allocated as needed (heap) |
| Overflow | Possible when full | Only if memory is exhausted |

### Abstract Data Types (ADT)

An **ADT** defines *what* operations a structure supports (e.g. push/pop for stack) without specifying *how* they are implemented. Stack, Queue, List are ADTs; array-based or linked-list-based versions are implementations. Users see only the interface.

### Operations performed on data structures

| Operation | Meaning |
|---|---|
| Traversal | Visiting/processing each element exactly once (the "operation of processing each element in the list") |
| Search | Find a given item |
| Insertion | Add a new element |
| Deletion | Remove an element |
| Sorting | Arrange in order |
| Merging | Combine two structures |
| Updating | Change a value |

Special situations: **Overflow** = inserting a new item when there is no free space; **Underflow** = deleting from an empty structure.

### Array basics (a favourite)

- Array = collection of elements of the **same data type** in **contiguous memory**, accessed by an index.
- Index starts at 0 in C/C++/Java. Address of A[i] = Base + i x size.
- Access O(1); search O(n) (or O(log n) if sorted with binary search); insert/delete in the middle O(n) (shifting).
- Arrays can be used as an **index structure**; databases also index with B-trees and hash tables (verify the book's preferred answer: array).

**Example:** Color = {E, L, E, C, T, I, O, N}, E = 3. `Color[E]` = `Color[3]` (0-based) = **C** (positions 0:E, 1:L, 2:E, 3:C).

**Array list example (52, 50, 27, 66, 82):**
- Create: `A = [52, 50, 27, 66, 82]`.
- Insert 40 at index 2: shift 27, 66, 82 right -> `[52, 50, 40, 27, 66, 82]`.
- Delete 50: shift left -> `[52, 40, 27, 66, 82]`.
- Search 66: linear scan finds it at index 3.
- Traverse: print each element from index 0 to n-1.

### Data structures with logarithmic complexity

Examples: **binary search** on a sorted array (O(log n)), **balanced BST / AVL tree** (search O(log n)), **heap** (insert/delete O(log n)). A "sorted array search with minimum time" -> binary search.

### Prefix, Infix, Postfix (short)

Infix A + B, prefix + A B, postfix A B + (see the Stack topic for conversion and evaluation).

### Small code questions seen in exams

**Finding the maximum of an int array (bug):**

```java
public int max(int[] a) {
    int m = 0;                    // BUG: wrong if all numbers are negative
    for (int i = 0; i < a.length; i++)
        if (a[i] > m) m = a[i];
    return m;
}
// Fix: int m = a[0]; and start the loop at i = 1
```

**Sorting algorithm for BIDS monographs:** say "use merge sort or quicksort, O(n log n)"; give steps: pick key (title/year), split, sort halves, merge. (See the Sorting topic.)

**Multiply two 16x16 matrices using only 8x8 multiplications:** split each into four 8x8 blocks: A = [A11 A12; A21 A22], B similarly. Then C11 = A11B11 + A12B21, C12 = A11B12 + A12B22, C21 = A21B11 + A22B21, C22 = A21B12 + A22B22. That is 8 block multiplications and 4 block additions (Strassen needs only 7). This is a divide and conquer approach.

**Randomized quicksort:** average case O(n log n), worst case O(n^2) (but very unlikely with random pivots).

### Graph representation (MCQ)

A graph can be represented with an **adjacency matrix** or **adjacency list** (also incidence matrix).

### Advantages and disadvantages summary

| Structure | Strength | Weakness |
|---|---|---|
| Array | O(1) access | Fixed size, slow insert |
| Linked list | Dynamic, fast insert | No random access |
| Stack/Queue | Simple, O(1) ends | Restricted access |
| Tree | Hierarchy, fast search | Complex |
| Graph | Models networks | Complex, more memory |
| Hash table | O(1) average search | Collisions |

### Common exam traps & quick MCQ facts

- Linear: array, stack, queue, linked list, string. Non-linear: **tree, graph** (heap, hash table in GfG's list).
- "Which is NOT linear?" -> tree or graph.
- Hierarchical data -> tree. Networks -> graph.
- Array stores elements of the **same** type in contiguous memory.
- Array index starts at 0 in C-like languages.
- Processing every element once = **traversal**.
- Insert into full structure = **overflow**.
- ADT = what, not how.
- Static (array) vs dynamic (linked list).
- Randomized quicksort: avg O(n log n), worst O(n^2).
- Binary search needs a **sorted** array: O(log n).
- Graph representation: adjacency matrix / list.
- Primitive types are built into the language; non-primitive are derived.

### How to answer the previous questions

- **Which is linear / non-linear / not linear:** use the classification diagram.
- **What is a data structure; explain linear and non-linear with examples:** definition, comparison table, examples.
- **Difference between linear and non-linear:** table above.
- **Operations performed on a data structure:** operations table; add prefix/postfix/infix line.
- **Array list operations on given values:** follow the 52, 50, 27, 66, 82 example.
- **Logarithmic complexity example:** binary search / balanced BST / heap.
- **Array indexing MCQ:** count from 0.
- **Overflow / traversal terms:** overflow and traversal.
- **Algorithm questions (sort monographs, find in sorted array, matrix block multiply, buggy max):** use the small code section.
- **What type of data in an array / index structure / graph representation:** same type; array; adjacency matrix or list.

*Source (GfG): What is Data Structure? Types, Classifications and Applications; Difference between Linear and Non-linear Data Structures — https://www.geeksforgeeks.org/dsa/what-is-data-structure-types-classifications-and-applications/, https://www.geeksforgeeks.org/dsa/introduction-to-data-structures/, https://www.geeksforgeeks.org/dsa/difference-between-linear-and-non-linear-data-structures/ (the classification-of-data-structure page returned 404; the Color[E] answer, Java bug fix and 16x16 block-multiplication notes are not from GfG)*

**Previous MCQ questions:**
- **Which of the following is a non linear data structure?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*
- **Which of the data structure is linear type?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*
- **Array data structure এ কোন ধরনের data রাখা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
- **Which of the following data structure is non-linear type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)]*
- **নিচের কোনটি দিয়ে Graph represent করা যায়?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*
- **Which following data structure is linear type?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*
- **An array contains the following letters, Color = {E, L, E, C, T, I, O, N}. The value of the variable, E=3, Color[E] points to which value?** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*
- **The operation of processing each element in the list is known as-----** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*
- **Which of the following data structure are index structures?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*
- **Which data structure is used for indexing?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*
- **Which of the following data structure is non-linear type?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*
- **The operation of processing each element in the list is known as-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*
- **Which is not linear?** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)]*
- **When a new data is inserted into a data structure, but there is no available space; this situation is usually called ---** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*
- **When sorting an array using randomized quicksort (pivot chosen randomly), what are the average-case and worst-case time complexities? [ যখন একটি অ্যারে randomized quicksort ব্যবহার করে sort করা হয় (pivot র‍্যান্ডমভাবে নির্বাচন করা হয়), তখন এর average-case এবং worst-case time complexity কী হবে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 216]]*
- **Which of the following is not a linear data structure? [ নিচের কোনটি linear data structure নয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 219]]*
- **How can you multiply two square 16\*16 matrices on a computer processor that can only handle 8\*8 matrix multiplications? Write an algorithm for this problem?** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 380]]*
- **b) মনে কর একটি Sorted array রয়েছে। সেখান থেকে একটি সংখ্যা খুঁজে বের করতে হবে যা minimum সময় নিবে তখন তুমি কোন সার্চিং Algorithm ব্যবহার করবে?** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 449]]*
- **BIDS published many Monographs every year. Now write an algorithm to sort them.** *[Bangladesh Institute of Development Studies Programmer; Date: 06 July, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [bitbox it book 485]]*
- **The following method, which is intended to find the maximum element of the integer array, is incorrect.[ অ্যারোর সর্বোচ্চ মান খুঁজে বের করার নিচের মেথডটি ভুল কেন? ] public int max(int[]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 511-512]]*

**Previous Written questions:**
- **(ক) ডাটা স্ট্রাকচার কী? Linear এবং non-linear data structures উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 621 (ET: N/A)]*
- **Linear Data Structure এবং Non Linear Data Structure বলতে কি বুঝায়?** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1040 (ET: DPI)]*
- **What are the operations performed on a data structure? What is Prefix, Postfix and Infix operation?** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1105 (ET: AUST)]*
- **(b) Implement Array List using following integer value and show operational method of the following: 52, 50, 27, 66, 82.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1139 (ET: N/A)]*
- **What is linear and Non-linear data structure? Write an example of data structure which represents logarithmic complexity?** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1150 (ET: KUET)]*
- **Difference between linear and nonlinear data structure.** *[Palli Sanchay Bank Assistant Database Administrator 2018 compact it 1169 (ET: N/A)]*

## Binary Search Tree (BST) (6, 9)

A **Binary Search Tree (BST)** is a binary tree where each node has a unique key and one extra ordering rule at every node. This rule is what makes searching fast. Analogy: the "guess the number" game; each comparison throws away half of the remaining numbers.

### The BST property

```
For every node N:
    all values in N's LEFT subtree   <  N's value
    all values in N's RIGHT subtree  >  N's value
```

The rule holds **recursively** for every subtree, not just at the root. Consequence: an **in-order traversal of a BST gives the values in sorted (ascending) order**. Duplicates are normally not allowed (or are handled by a count / a fixed side).

### Basic operations

```
Search(key) : compare key with root; smaller -> go LEFT, larger -> go RIGHT,
              equal -> FOUND; stop when found or a NULL subtree is reached
Insert(key) : search where key WOULD be found; add it there as a new LEAF
Delete(key) : three cases (below)
Min         : keep going LEFT until no left child
Max         : keep going RIGHT until no right child
```

**Search algorithm (recursive):**

```c
struct Node* search(struct Node* root, int key) {
    if (root == NULL || root->data == key) return root;   // not found or found
    if (key < root->data) return search(root->left, key);
    return search(root->right, key);
}
```

**Insert (recursive):**

```c
struct Node* insert(struct Node* root, int key) {
    if (root == NULL) return newNode(key);       // empty spot found
    if (key < root->data) root->left  = insert(root->left, key);
    else if (key > root->data) root->right = insert(root->right, key);
    return root;                                 // duplicates ignored
}
```

### Deletion: the three cases (GfG)

| Case | What to do |
|---|---|
| 1. Leaf (no child) | Remove the node directly |
| 2. One child | Remove the node; connect its parent straight to its only child |
| 3. Two children | Replace its value with the **inorder successor** (smallest value in the right subtree) or the **inorder predecessor** (largest value in the left subtree); then delete that successor/predecessor node (which is now case 1 or 2) |

Example: tree 50 (30 (20, 40), 70 (60, 80)).
- Delete 20 (leaf): just remove.
- Delete 30 after 20 is removed (one child 40): parent 50 now points to 40.
- Delete 50 (two children): inorder successor = 60; copy 60 into the root, then delete the old 60 leaf. New root = 60.

Time for delete = O(h), where h is the height.

### Time and space complexity

| Operation | Average (balanced BST) | Worst case (skewed BST) |
|---|---|---|
| Search | O(log n) | O(n) |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |
| Space | O(n) for n nodes; recursion uses O(h) stack | |

Best case: the key is the root, O(1). The worst case happens when the BST is **skewed** (essentially a linked list), e.g. inserting already sorted data 1, 2, 3, 4, 5 one by one. This motivates self-balancing BSTs (AVL, Red-Black) which guarantee O(log n).

```mermaid
flowchart TD
    N50(("50")) --> N30(("30"))
    N50 --> N70(("70"))
    N30 --> N20(("20"))
    N30 --> N40(("40"))
    N70 --> N60(("60"))
    N70 --> N80(("80"))
```

In-order of this tree: 20, 30, 40, 50, 60, 70, 80 (sorted).

### Worked examples (different styles)

**Example 1: insert 7, 5, 1, 8, 3, 6, 0, 9, 4, 2 and give in-order.** Whatever the shape, in-order of a BST is sorted: **0 1 2 3 4 5 6 7 8 9**.

**Example 2: insert 60, 25, 72, 15, 30, 68, 13, 18; how many nodes in the left subtree of the root?** Root 60. Values less than 60: 25, 15, 30, 13, 18 -> **5 nodes** on the left; 72, 68 on the right (2 nodes).

**Example 3: items 40, 45, 80, 90, 50, 70 -> BST and heap.**
- BST: 40 root; 45 right of 40; 80 right of 45; 90 right of 80; 50 goes left of 80; 70 goes right of 50. Shape is deep on the right. In-order: 40 45 50 70 80 90.
- Max-heap (insert one by one with bubble-up): [90, 80, 70, 40, 50, 45].
- Min-heap: [40, 45, 70, 90, 50, 80].
A BST orders left < node < right; a heap only orders parent vs child.

**Example 4: BST of 1, 2, 3, 4, 5 (sorted insertion).** Every node goes to the right, so it is a skewed tree. In-order 1 2 3 4 5; pre-order 1 2 3 4 5; post-order 5 4 3 2 1.

**Example 5: BST from post-order.** Last element is the root. Scan the remaining list backwards, inserting each value (the sequence read from the right is root, then right subtree values, then left). Or: values smaller than the root form the left part, larger form the right part. Then in-order = sorted list, pre-order by reading root-left-right.

**Example 6: construct from pre-order and in-order** (Pre: 1 5 8 7 4 9 3; In: 8 5 7 1 9 4 3). Root 1; left in-order {8, 5, 7}, right {9, 4, 3}. Left: pre 5 8 7 -> root 5, left 8, right 7. Right: pre 4 9 3 -> root 4, left 9, right 3. (This is a general binary tree, not a BST, since values are not ordered; use the root-split method from the Tree topic.)

**Example 7: pre-order 40, 20, 10, 30, 60, 50, 70 (BST) -> post-order** = 10, 30, 20, 50, 70, 60, 40.

### Algorithm: find a node in a BST (iterative)

```
node = root
while node != NULL:
    if key == node.data: return node
    else if key < node.data: node = node.left
    else node = node.right
return NULL   (not found)
```

### BST vs other structures

| Structure | Search | Insert | Ordered traversal |
|---|---|---|---|
| Sorted array | O(log n) | O(n) | Yes |
| Linked list | O(n) | O(1) at head | No |
| BST (balanced) | O(log n) | O(log n) | Yes (in-order) |
| Hash table | O(1) avg | O(1) avg | No |

### Advantages, disadvantages, applications

- Advantages: fast search/insert/delete (balanced), sorted output via in-order, dynamic size, range queries.
- Disadvantages: can become skewed (O(n)), no guaranteed balance, pointer memory.
- Applications: database indexing, symbol tables (logarithmic access if balanced), range queries, maintaining sorted data streams.

### Common exam traps & quick MCQ facts

- BST rule: left < node < right (recursively).
- **In-order** traversal of a BST = sorted ascending order.
- Average search/insert/delete = O(log n); worst case O(n) (skewed).
- Best case of search: O(1) (key at root).
- Height of a skewed BST with n nodes = n - 1.
- Inserting sorted data gives a skewed tree.
- Inorder successor of a node with a right child = leftmost node of the right subtree.
- Deleting a node with two children: replace with inorder successor (or predecessor).
- Minimum value: leftmost node; maximum: rightmost node.
- A symbol table with logarithmic access can be built with a (balanced) BST.
- Same set of keys inserted in a different order may give different BST shapes, but the same in-order.
- "False statement about BST" usually: "insertion is always O(log n)" or "in-order gives unsorted" is false.
- Number of different BSTs with n keys = Catalan number (n = 3 gives 5).

### How to answer the previous questions

- **In-order after inserting a sequence / sorted list from traversal:** state in-order is sorted; list them.
- **Count nodes in left subtree:** insert and count values smaller than the root.
- **Which traversal gives sorted order:** in-order.
- **Time complexity of BST (best/worst):** average O(log n), worst O(n) skewed; best O(1) at root; explain with the table.
- **Draw BST from a list, then give pre/in/post and delete a node:** insert one by one, write traversals, then use the 3 delete cases and redraw.
- **Construct from post-order or pre+in:** root-first method; for BST postorder the last item is the root.
- **BST and heap from given items:** Example 3.
- **Algorithm to find a node:** search code or iterative steps.
- **Describe BST operations:** search, insert, delete (3 cases), min, max, traversal.
- **Symbol table access time logarithmic:** balanced BST implementation.
- **Which is false about BST:** use the facts list above.

*Source (GfG): Binary Search Tree - Data Structure, Introduction to Binary Search Tree, Deletion in BST — https://www.geeksforgeeks.org/dsa/binary-search-tree-data-structure/, https://www.geeksforgeeks.org/dsa/introduction-to-binary-search-tree/, https://www.geeksforgeeks.org/dsa/deletion-in-binary-search-tree/*

**Previous MCQ questions:**
- **Suppose the numbers 7, 5, 1, 8, 3, 6, 0, 9, 4, 2 are inserted in that order into an initially empty binary search tree. The binary search tree uses the usual ordering on natural numbers. What is the in-order traversal sequence of the resultant tree?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*
- **A binary search tree is constructed by inserting the numbers, 60 25 72 15 30 68 13 18 in order. The number of nodes in the left sub tree is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*
- **Access time of the symbolic table will be logarithmic if it is implemented by-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*
- **Suppose we have a Binary Search Tree where each node has an integer value. Which of the following tree traversal techniques can give us a sorted list (in ascending order) of those integers?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 180 (ET: N/A)]*
- **Binary Search Tree-এর Time complexity কত?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*
- **Which of the following is false about a binary search tree?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*

**Previous Written questions:**
- **Given a post order data strings of a binaray search tree. Find pre-order and in-order of this this tree and draw the binary search tree.** *[BKSP Assistant Programmer 13.07.2024 compact it 1457 (ET: N/A)]*
- **Given item- 40, 45, 80, 90, 50, 70. Draw Heap and Binary search tree (BST).** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 590 (ET: BUET)]*
- **(খ) Binary Search tree উহার অপারেশনগুলো বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 604 (ET: N/A)]*
- **Construct a Binary Search tree, then post order, ....... (Approximate)** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 649 (ET: BUET)]*
- **(a) Draw the binary search tree for the following elements and write the output of In-order, Preorder and Postorder traversal. 1, 2, 3, 4, 5** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 692 (ET: N/A)]*
- **Construct a BST from Pre-order and In-order: Pre: 1587493 In: 8571943** *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 compact it 867 (ET: BUET)]*
- **Write an algorithm to find a node in a binary search tree.** *[Palli Sanchay Bank Assistant Programmer 2018 compact it 1168 (ET: N/A)]*
- **Complexity of BST (Binary Search Tree) best and worst case.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1175 (ET: N/A)]*
- **What is Binary Search Tree? Explain the complexity of BST?** *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1217 (ET: N/A)]*

## Priority Queue & Heap (Min-Heap, Max-Heap) (5, 8)

A **Heap** is a special **complete binary tree** that satisfies the **heap property**. It is the standard way to implement a **Priority Queue**: a queue where each element has a priority and the element with the highest priority is served first, not the one that arrived first. Analogy: a hospital emergency room; a critical patient who arrives late is treated before a mild case who arrived early.

### Heap property: Min-Heap vs Max-Heap

```
Min-Heap : every parent is <= its children. The ROOT is the MINIMUM key.
Max-Heap : every parent is >= its children. The ROOT is the MAXIMUM key.
```

- A heap is always a **complete binary tree** (all levels full except possibly the last, filled left to right). This is what allows storage in a plain **array** with no pointers.
- A heap is **not** a BST: there is no left/right ordering, only parent-versus-child ordering. Siblings can be in any order.
- Largest number in a Max-Heap is at the **root**; smallest number in a Min-Heap is at the **root**.

| Point | Min-Heap | Max-Heap |
|---|---|---|
| Root | Minimum | Maximum |
| Rule | parent <= child | parent >= child |
| Priority meaning | Smaller value = higher priority | Larger value = higher priority |
| Used for | Dijkstra, Prim, k largest elements | Heap sort (ascending), k smallest elements |

### Array representation

```
For a node at array index i (0-indexed):
    left child  at 2*i + 1
    right child at 2*i + 2
    parent      at (i - 1) / 2   (integer division)
For 1-indexed arrays: children 2i and 2i+1, parent i/2.
```

Heap with array `[90, 80, 70, 40, 50, 45]`:

```mermaid
flowchart TD
    A1["90"] --> A2["80"]
    A1 --> A3["70"]
    A2 --> A4["40"]
    A2 --> A5["50"]
    A3 --> A6["45"]
```

Height of a heap with n nodes = floor(log2 n). Leaves are at indexes floor(n/2) to n-1.

### Key operations

```
insert(x)      : add x at the END (next free slot), then BUBBLE UP (swap with
                 the parent while the heap property is violated) - O(log n)
extractMax/Min : remove the ROOT, move the LAST element to the root, then
                 HEAPIFY DOWN (swap with the larger child in a max-heap, the
                 smaller child in a min-heap) - O(log n)
peek / getMax  : read the root - O(1)
delete(any)    : replace with the last element, then bubble up or down - O(log n)
build heap     : from an unordered array by heapify from the last internal
                 node up to the root - O(n)
```

### Heap code (max-heap, C++ from GfG)

```cpp
int parent(int i)     { return (i - 1) / 2; }
int leftChild(int i)  { return 2 * i + 1; }
int rightChild(int i) { return 2 * i + 2; }

void shiftUp(int i, vector<int> &arr) {          // bubble up
    while (i > 0 && arr[parent(i)] < arr[i]) {
        swap(arr[parent(i)], arr[i]);
        i = parent(i);
    }
}
void shiftDown(int i, vector<int> &arr, int size) {   // heapify down
    int maxIndex = i;
    int l = leftChild(i);
    if (l < size && arr[l] > arr[maxIndex]) maxIndex = l;
    int r = rightChild(i);
    if (r < size && arr[r] > arr[maxIndex]) maxIndex = r;
    if (i != maxIndex) { swap(arr[i], arr[maxIndex]); shiftDown(maxIndex, arr, size); }
}
void insert(int p, vector<int> &arr) { arr.push_back(p); shiftUp(arr.size() - 1, arr); }
int pop(vector<int> &arr) {                       // extract max
    if (arr.empty()) return -1;
    int result = arr[0];
    arr[0] = arr.back(); arr.pop_back();
    shiftDown(0, arr, arr.size());
    return result;
}
```

Line by line: `shiftUp` swaps a new last element with its parent while it is bigger; `shiftDown` compares a node with both children and swaps with the largest; `pop` takes the root, moves the last element to the top, then repairs.

### Worked examples

**Example 1: build a max-heap from {15, 19, 10, 7, 17, 16} by inserting one by one.**
- Insert 15 -> [15]. Insert 19 -> bubble up -> [19, 15]. Insert 10 -> [19, 15, 10]. Insert 7 -> [19, 15, 10, 7].
- Insert 17 (index 4, parent 15): swap -> [19, 17, 10, 7, 15].
- Insert 16 (index 5, parent 10): swap -> [19, 17, 16, 7, 15, 10].

**Delete element 7:** replace 7 with the last element (10): [19, 17, 16, 10, 15]. Index 3 has no children and its parent 17 > 10, so the heap is valid. Final heap array: **[19, 17, 16, 10, 15]**.

**Example 2: heapify (build heap in O(n)) the same array [15, 19, 10, 7, 17, 16].** Start from the last internal node index 2: 10 vs child 16 -> swap -> [15, 19, 16, 7, 17, 10]. Index 1: 19 is fine. Index 0: 15 < 19 -> swap -> [19, 15, 16, 7, 17, 10]; then 15 at index 1 has children 7, 17 -> swap with 17 -> **[19, 17, 16, 7, 15, 10]**. Same result.

**Example 3: Extract-max from [90, 80, 70, 40, 50, 45]:** remove 90; move 45 to the root: [45, 80, 70, 40, 50]; swap with larger child 80: [80, 45, 70, 40, 50]; 45 vs children 40, 50 -> swap with 50: **[80, 50, 70, 40, 45]**.

**Example 4: 11-node heap.** A valid max-heap array is [11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1]; a valid min-heap is [1, 2, 3, ..., 11]. Any complete tree with parent >= children (or <=) is correct.

### Heap sort algorithm (past question)

1. Build a max-heap from the array (O(n)).
2. Swap the root (largest) with the last element; reduce the heap size by 1.
3. Heapify down from the root.
4. Repeat until size is 1. The array is now sorted ascending.

Time O(n log n) in all cases; space O(1); not stable.

### Priority queue: operations and implementations

Operations: `insert(p)`, `pop()` / `extractMax`, `getMax()`.

| Implementation | Insert | Get highest priority | Notes |
|---|---|---|---|
| Unsorted array | O(1) | O(n), scan all | Fast insert, slow extract |
| Sorted array | O(n), shift | O(1) | Slow insert, fast extract |
| Linked list (sorted) | O(n) | O(1) | |
| Binary heap | O(log n) | O(log n) extract / O(1) peek | Best balance, the preferred implementation |
| BST (balanced) | O(log n) | O(log n) | More complex |

Priority queue vs normal queue: normal queue is FIFO; priority queue serves by priority, ties often by arrival. In a priority queue, insertion is by priority position (conceptually at the rear) and deletion is from the front (the highest priority element) (verify wording in your book).

Library: C++ `priority_queue<int>` is a max-heap by default; Java `PriorityQueue` is a min-heap by default (use `Collections.reverseOrder()` for max); Python `heapq` is a min-heap (negate values for max).

### Applications

- Dijkstra's shortest path, Prim's MST, Huffman coding.
- CPU/process scheduling, event-driven simulation.
- Finding k-th largest/smallest, median of a stream, merging sorted lists.
- Shop scenario "FIFO but VIPs can jump the line" -> **priority queue**.

### Advantages and disadvantages

- Advantages: O(1) access to the min/max, O(log n) updates, array storage with no pointers, heap sort in place.
- Disadvantages: searching an arbitrary element is O(n); no sorted traversal; not stable.

### Common exam traps & quick MCQ facts

- Max-heap root = largest; min-heap root = smallest.
- Heap = complete binary tree. Not a BST.
- Priority queue is best implemented with a **heap**.
- Insert and delete in a heap: O(log n); peek: O(1); build heap: O(n); heap sort: O(n log n).
- Children of i: 2i+1 and 2i+2 (0-based); parent (i-1)/2.
- Height of a heap with n nodes: floor(log2 n).
- Min-heap is not sorted; only the root is guaranteed to be the minimum.
- Deleting from a heap normally removes the root.
- Heap sort uses a max-heap for ascending output.
- Priority queue is used in Dijkstra, Prim, Huffman, scheduling.
- A priority queue is an ADT; a heap is one implementation.
- Heap variants: binomial, Fibonacci, leftist, k-ary.

### How to answer the previous questions

- **Scenario of FIFO with special customers:** priority queue.
- **Where is the largest number in a max-heap:** root.
- **Preferred structure / best way to implement priority queue:** binary heap.
- **Insertion and deletion in a priority queue:** insert by priority, delete the highest-priority element (front).
- **What is a heap and where is it used:** definition plus applications list.
- **Properties of max heap and heap sort algorithm:** properties list (complete tree, parent >= children, root max, array indexes) plus the 4 heap-sort steps.
- **Draw a heap from an array and delete an element:** Examples 1 and 3; show array and tree after each step.
- **Heapify a given tree to a max-heap:** Example 2: start at the last internal node and sift down.
- **Draw max/min heap of 11 nodes; max-heap operations a-j:** insert each element with bubble-up and show the tree after each insertion.

*Source (GfG): Heap Data Structure, Introduction to Priority Queue, How to implement Priority Queue - using Heap or Array? — https://www.geeksforgeeks.org/dsa/heap-data-structure/, https://www.geeksforgeeks.org/dsa/priority-queue-set-1-introduction/*

**Previous MCQ questions:**
- **In a shop, customers are provided the service as a first come first serve policy. But some special customers can be served at any time based on their importance. Which data structure most fits this scenario?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*
- **Max-Heap data structure এর সবচেয়ে বড় নম্বরটি কোথায় থাকে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*
- **Which data structure is preferred for Priority Queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*
- **What is the best way to implement priority queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*
- **In the priority queue, insertion and deletion take place at –** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*

**Previous Written questions:**
- **Max heap:** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 476 (ET: N/A)]*
- **Max Heap Operation [a-j] show heap.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 497 (ET: N/A)]*
- **অথবা, (ক) Heap data structure কী? কোন ক্ষেত্রে Heap ব্যবহার করা হয়?** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 606 (ET: N/A)]*
- **Write down the properties of Max heap. Also write down the heapsort algorithm.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 686 (ET: N/A)]*
- **Given an array of 6 elements: \{15, 19, 10, 7, 17, 16\}. Draw heap tree and again draw the tree after deletion of element 7 from this tree.** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 863 (ET: BUET)]*
- **Binary tree টিকে heapify করুন যেন maximum heap -এ রূপান্তরিত হয়:** *[NACTAR Assistant Instructor (ICT) 2020 compact it 991 (ET: N/A)]*
- **Heapify the MAX heap tree.** *[PGCB Sub-Assistant Engineer (CSE) 2020 compact it 1043, 1045 (ET: BUET)]*
- **Draw (max/min) heap binay tree using 11 nodes.** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1121 (ET: BUET)]*

## Queue (FIFO, Circular Queue, Deque, Priority Queue) (7, 6)

A **Queue** is a linear data structure that follows **FIFO - First In, First Out** order: the element inserted first is the first one to come out. Real-life analogy: people standing in a line at a ticket counter; the first person to arrive is served first.

Insertion happens at the **rear** (also called tail/back) and deletion at the **front** (also called head). A queue is an abstract data type (ADT): it can be built using an array or a linked list.

### Basic operations

```
enqueue(x) : insert x at the REAR                            - O(1)
dequeue()  : remove and return the FRONT element             - O(1)
getFront() : return the front element without removing it    - O(1)
getRear()  : return the rear element without removing it     - O(1)
isEmpty()  : check whether the queue is empty                - O(1)
isFull()   : check whether an array queue is full            - O(1)
```

- **Overflow:** enqueue into a full queue (data loss/error).
- **Underflow:** dequeue from an empty queue.

**Steps of the Enqueue operation (past question):**
1. Check whether the queue is full; if yes, report overflow and stop.
2. If the queue is empty, set front = 0 (first element).
3. Increase rear by 1 (`rear = rear + 1`).
4. Store the new element at `queue[rear]`.

**Steps of Dequeue:** 1) if empty report underflow; 2) take `queue[front]`; 3) front = front + 1; 4) if front passes rear, reset the queue to empty.

### Simple array queue and its problem

```c
#define N 5
int q[N], front = -1, rear = -1;
void enqueue(int x) {
    if (rear == N - 1) { printf("Overflow\n"); return; }
    if (front == -1) front = 0;
    q[++rear] = x;
}
int dequeue() {
    if (front == -1 || front > rear) { printf("Underflow\n"); return -1; }
    return q[front++];
}
```

Problem: after a few dequeues the front slots are empty but `rear == N-1` still reports "full". Space is **wasted**. The fix is the circular queue.

### Types of queues (GfG)

| Type | Rule | Note |
|---|---|---|
| Simple/Linear queue | Insert at rear, delete at front | Wastes freed front slots in array form |
| Circular queue (ring buffer) | Last position connects back to the first | Reuses empty slots, all operations O(1) |
| Input-restricted queue | Insert only at rear; delete from both ends | A deque variant |
| Output-restricted queue | Delete only at front; insert at both ends | A deque variant |
| Double-ended queue (Deque) | Insert and delete at BOTH ends | Works as both stack and queue |
| Priority queue | Served by priority, not arrival order | Usually a heap, O(log n) |

### Circular queue in detail

The array is treated as a ring: after the last index comes index 0. Use the modulo operator.

```
enqueue(x): if size == capacity -> full
            rear = (front + size) % capacity ; arr[rear] = x ; size++
dequeue():  if size == 0 -> empty
            res = arr[front] ; front = (front + 1) % capacity ; size-- ; return res
getRear():  arr[(front + size - 1) % capacity]
```

Alternative (front/rear pointers, one slot kept empty): **full** when `(rear + 1) % N == front`; **empty** when `front == rear`.

Trace (capacity 5): enqueue 10, 20, 30 -> front=10, rear=30. dequeue -> front=20. enqueue 40 -> front=20, rear=40. Slot 0 (freed) will be reused when rear wraps.

**Why a circular queue is preferred over a linear queue in operating systems (past question):** it reuses freed slots (no wasted memory), gives O(1) operations without shifting, and naturally models cyclic jobs. Example: **CPU round-robin scheduling or a keyboard/IO buffer**: processes or characters are enqueued at the rear; when the buffer end is reached it wraps around to reuse the early slots that were already consumed. A linear queue would report "full" even though the front is empty.

```mermaid
flowchart LR
    F["Front"] --> A["A"]
    A --> B["B"]
    B --> C["C"]
    C --> R["Rear"]
```

A queue's two ends have fixed roles: insertion only at the rear and removal only at the front; this is the opposite of a stack.

### Deque (double-ended queue)

Operations: `insertFront`, `insertRear`, `deleteFront`, `deleteRear`, all O(1) with a doubly linked list or circular array. A deque can be used **both as a stack** (use one end only) **and as a queue** (insert at rear, delete at front). Used in sliding-window problems and undo/redo with both-end access.

### Priority queue (summary; see Heap topic)

Each element has a priority; the highest priority leaves first, ties by arrival. Implemented best with a binary heap: insert O(log n), delete O(log n). Subtypes: ascending (smallest first) and descending (largest first). A circular queue works by wrap-around; a priority queue works by priority order.

### Queue using a linked list

Keep `front` and `rear` pointers; enqueue adds at the **rear** end of the list, dequeue removes at the **head**; both O(1). Past MCQ: if the queue is made with a **singly** non-circular list, enqueue at the front (head) and dequeue at the rear (tail), then enqueue is O(1) but dequeue is **O(n)**, because the node before the tail must be found (answer O(1), O(n); check the figure's pointer direction, verify).

### Implementing a Queue using two Stacks

A Queue (FIFO) can be built out of two Stacks (LIFO); the trick is that **pouring one stack into another reverses the order**, turning LIFO back into FIFO. Call the two stacks `inStack` (arrivals) and `outStack` (departures).

```
enqueue(x) : always push x onto inStack                          - O(1)
dequeue()  : if outStack is empty, pour every element of inStack
             into outStack one by one (this reverses their order),
             then pop from outStack
             if outStack already has elements, just pop directly
             from it - never pour mid-way, or the order breaks
```

**Why pouring fixes the order:** the oldest element was pushed onto `inStack` first, so it sits at the very *bottom* of `inStack`. Popping everything off and pushing onto `outStack` reverses that order, so the oldest element ends up on *top* of `outStack`, ready to be dequeued first.

```
enqueue 1, 3, 5:              dequeue (pour once):
|5|                            | |     -> pop 1 first (oldest, FIFO)
|3|              pour          | |3|
|1|    ------->                | |5|
inStack                     outStack (order reversed)
```

- **Amortised cost:** `enqueue` is always O(1). A single `dequeue` can cost O(n) in the worst case (a full pour), but each element is poured **once** in its lifetime, so `dequeue` is **O(1) amortised**.
- The minimum number of stacks needed to implement a queue this way is **two**.

(The opposite, a stack using two queues, is covered in the Stack topic.)

### Applications

| Application | Use |
|---|---|
| CPU / disk scheduling | Processes wait in a queue |
| Breadth First Search (BFS) and level-order traversal | Queue holds the next nodes |
| IO buffers, pipes, keyboard buffer | Handle speed mismatch between devices |
| Printer spooling | Jobs printed in submitted order |
| Call centres, ticket systems | Served in arrival order |
| Network packets, database transactions | Ordered handling |

Common issues: overflow, underflow, priority inversion, synchronization errors in multi-threaded access.

### Queue vs Stack (quick)

| Point | Queue | Stack |
|---|---|---|
| Order | FIFO | LIFO |
| Insert / delete | Rear / front | Same end (top) |
| Example | Printer line | Undo |

### Advantages and disadvantages

- Advantages: fair FIFO order, O(1) operations, ideal for buffers and scheduling.
- Disadvantages: simple array queue wastes space; no random access; a middle element cannot be reached quickly; fixed size in array form.

### Common exam traps & quick MCQ facts

- FIFO structure = **queue**.
- Insert at rear, delete at front.
- **Deque** allows insertion and deletion at both ends and can act as both stack and queue.
- Minimum stacks needed to build a queue = **2**.
- Circular queue index: `(i + 1) % N`.
- Circular queue (one slot kept empty): full when `(rear+1) % N == front`; empty when `front == rear`.
- Circular queue avoids wasted space of the linear queue.
- BFS uses a queue; DFS uses a stack.
- Priority queue is not FIFO.
- Queue overflow = enqueue into full; underflow = dequeue from empty.
- Input-restricted: insert at one end only; output-restricted: delete at one end only.
- Priority queue best implemented with a heap.
- Printer, CPU scheduling, IO buffers are queue applications.

### How to answer the previous questions

- **Which structure is FIFO / both-end insertion and deletion / works as stack and queue:** queue / deque / deque.
- **Minimum stacks to implement a queue:** 2; explain the pour trick.
- **State of a queue after a given sequence of operations:** simulate with a table: enqueue adds at rear, dequeue removes from front.
- **Time complexity of linked-list queue with enqueue at front, dequeue at rear:** O(1) and O(n).
- **Steps of enqueue operation:** the 4-step list above.
- **Why circular queue is preferred in OS / what is a circular queue and its implementation:** reuse of space, modulo formulas, round-robin / IO buffer example, code.
- **How circular and priority queues work:** wrap-around with `%` versus priority-ordered removal (heap).
- **FIFO is used in which structure:** queue.

*Source (GfG): Queue Data Structure, Different Types of Queues and its Applications, Implement Queue using Stacks, Circular Queue (array implementation) — https://www.geeksforgeeks.org/dsa/queue-data-structure/, https://www.geeksforgeeks.org/dsa/different-types-of-queues-and-its-applications/, https://www.geeksforgeeks.org/dsa/queue-using-stacks/, https://www.geeksforgeeks.org/dsa/introduction-to-circular-queue/*

**Previous MCQ questions:**
- **The minimum number of stacks needed to implement a queue is** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*
- **Which data structure allows insertion and deletion of elements from both ends?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*
- **Which of the following data structures can be used both as Stack and Queue?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
- **Suppose you are implementing a Queue of size N using a non-circular linked list having a front and a rare pointer as shown in the figure. The enqueue operation inserts a new node at the front and the dequeue operation deletes a node from the rare. Which one of the following is the time complexity of the most efficient implementation of the enqueue and dequeue operations, respectively on this data structure?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 175 (ET: N/A)]*
- **What will be the state of a queue after executing the following operation?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **Which data structure follows FIFO (First In First Out) principle? [ কোন ডেটা স্ট্রাকচার FIFO (First In First Out) নীতি মেনে চলে? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*
- **The minimum number of stacks needed to implement a queue is—[ একটি কিউ (Queue) ইমপ্লিমেন্ট করার জন্য সর্বনিম্ন কয়টি স্ট্যাক (Stack) প্রয়োজন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 506]]*

**Previous Written questions:**
- **Why is a Circular Queue preferred over a Linear Queue in many operating systems? Explain with one example.** [SO IT 25-07-2026]
- **FIFO is used which data structure?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*
- **6.6 Why is a Circular Queue preferred over a Linear Queue in many operating systems? Explain with one example.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **What is a Circular Queue? Describe its implementation.** *[BDCCL Assistant Engineer (Network) 2022 compact it 743 (ET: N/A)]*
- **Circular Queue and Priority Queue কীভাবে কাজ করে?** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 912-913 (ET: BUET)]*
- **Queue is an abstract data structure. A queue is open at both its ends. One end is always used to insert data (enqueue) and the other is used to remove data (dequeue). Write the steps of Enqueue Operation of Queue.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 983 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

## Hashing & Hash Tables (Collision Resolution) (2, 7)

**Hashing** is a technique that maps a key to an array index using a **hash function**, giving **O(1) average** insert, search and delete (far faster than scanning a list). A **hash table** is the array that stores the data at those computed indices. It implements sets (keys only) and dictionaries (key-value pairs). Analogy: a hotel key rack; the room number (key) tells you exactly which hook to look at, so you do not search every hook.

### Hash function and collisions

```
hash(key) -> index in the array (the "bucket" or "slot")
Example: H(x) = x % 10 converts any large number into an index 0..9
```

A **collision** happens when the hash function gives the **same index to two different keys**. The table is finite but keys can be huge, so collisions are unavoidable; every practical table needs a **collision resolution** strategy.

**Properties of a good hash function:** fast to compute; spreads keys **uniformly**; deterministic (same key, same index); uses all key information.

### Common hash function methods (past question: "any three methods")

| Method | Idea | Example (table size 100) |
|---|---|---|
| Division (modulo) | h(k) = k mod m (choose m prime) | 1234 mod 97 = 70 |
| Mid-square | Square the key and take the middle digits | 123^2 = 15129, middle digits "51" |
| Folding | Split key into parts and add them | 123456 -> 12 + 34 + 56 = 102 -> 02 |
| Multiplication | h(k) = floor(m x (k x A mod 1)), 0 < A < 1 | |
| Digit extraction | Pick certain digits of the key | take digits 1 and 3 |

### Load factor

**Load factor = n / m** (n = number of stored keys, m = number of slots). It measures how full the table is. For separate chaining it equals the average chain length and can exceed 1; for open addressing it must stay below 1.

**Example:** 25 slots store 2000 elements: load factor = 2000 / 25 = **80** (so chaining is needed; average chain length 80).

### Collision resolution techniques

```
1) Separate Chaining : each cell (bucket) holds a LINKED LIST of all keys that
                       hash there. Simple; needs extra memory outside the table.
2) Open Addressing   : ALL elements are stored inside the table array itself.
   On a collision a "probing" sequence finds the next free slot:
   - Linear Probing   : (h + i) % m          i = 0,1,2,...  (check next slot)
   - Quadratic Probing: (h + i^2) % m        (1, 4, 9, ... away)
   - Double Hashing   : (h1(k) + i*h2(k)) % m  (second hash gives the step)
```

| Technique | Storage | Probe pattern | Problem |
|---|---|---|---|
| Separate chaining | External linked lists | None | Extra memory, pointer overhead |
| Linear probing | Inside table | +1 each time | **Primary clustering**; best cache use |
| Quadratic probing | Inside table | +i^2 | **Secondary clustering**, less than linear |
| Double hashing | Inside table | +i x h2(k) | Almost no clustering; needs a second function |

Open addressing needs the load factor < 1 and deletion must use a "deleted" marker (tombstone) so probe sequences are not broken.

### Worked examples

**Example 1: size 13, h(k) = k mod 13, linear probing, insert 10, 3, 6, 16, 17, 19.**
- 10 -> slot 10. 3 -> slot 3. 6 -> slot 6.
- 16 mod 13 = 3, occupied -> try 4 (free) -> slot 4.
- 17 mod 13 = 4, occupied -> try 5 -> slot 5.
- 19 mod 13 = 6, occupied -> try 7 -> slot 7.

| Slot | 3 | 4 | 5 | 6 | 7 | 10 |
|---|---|---|---|---|---|---|
| Key | 3 | 16 | 17 | 6 | 19 | 10 |

**Example 2: h(x) = x % 11, linear probing, keys 22, 44, 73, 55, 18, 8, 31, 32.**
- 22 -> 0. 44 -> 0 taken -> 1. 73 -> 7. 55 -> 0 taken, 1 taken -> 2.
- 18 -> 7 taken -> 8. 8 -> 8 taken -> 9. 31 -> 9 taken -> 10.
- 32 -> 10 taken -> wraps to 0, 1, 2 taken -> 3.

| Slot | 0 | 1 | 2 | 3 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|
| Key | 22 | 44 | 55 | 32 | 73 | 18 | 8 | 31 |

**Example 3: separate chaining, h = key % 5, keys 12, 15, 22, 25, 37.**
- Bucket 0: 15 -> 25. Bucket 2: 12 -> 22 -> 37. Buckets 1, 3, 4 empty.

**Example 4: quadratic probing, size 7, h = x % 7, keys 22, 30, 50.**
- 22 -> 1. 30 -> 2. 50 -> 1 taken; (1+1^2) = 2 taken; (1+2^2) = 5 -> slot 5.

**Example 5: double hashing, size 7, h1 = k mod 7, h2 = 1 + (k mod 5), keys 27, 43, 692, 72.**
- 27 -> 6. 43 -> 1. 692: h1 = 6 taken; h2 = 1 + 2 = 3; (6 + 3) mod 7 = 2 -> slot 2.
- 72: h1 = 2 taken; h2 = 1 + 2 = 3; (2 + 3) mod 7 = 5 -> slot 5.

### Code: simple hash table with separate chaining (C++)

```cpp
#include <bits/stdc++.h>
using namespace std;
const int M = 7;
list<int> table[M];
void insertKey(int k) { table[k % M].push_back(k); }        // add to the bucket's list
bool searchKey(int k) {
    for (int x : table[k % M]) if (x == k) return true;      // scan only one bucket
    return false;
}
int main() {
    for (int k : {50, 700, 76, 85, 92, 73, 101}) insertKey(k);
    cout << searchKey(76);    // 1 (found)
}
```

Line by line: `k % M` is the hash; each bucket is a linked list; search looks only inside that one bucket, so cost is about 1 + load factor.

### Complexity

| Operation | Average | Worst |
|---|---|---|
| Insert | O(1) | O(n), all keys in one chain/cluster |
| Search | O(1) | O(n) |
| Delete | O(1) | O(n) |

The worst case occurs only with a poor hash function or a very full table. Resizing (rehashing into a bigger table) keeps the load factor low.

```mermaid
flowchart LR
    K1["Key: cat"] -->|"hash"| B2["Bucket 2"]
    K2["Key: dog"] -->|"hash"| B5["Bucket 5"]
    K3["Key: ant"] -->|"hash, collides with cat"| B2
    B2 --> Chain["Chain: cat -> ant"]
```

A hash table trades the guaranteed O(log n) of a balanced BST for a much faster average O(1), but only while collisions stay rare.

### Hash table vs BST vs array

| Point | Hash table | Balanced BST | Sorted array |
|---|---|---|---|
| Search | O(1) average | O(log n) | O(log n) |
| Ordered traversal | No | Yes | Yes |
| Range queries | Poor | Good | Good |

### Advantages, disadvantages, applications

- Advantages: O(1) average search/insert/delete; simple; good for lookups.
- Disadvantages: collisions; no ordering; worst case O(n); extra memory for chaining or a sparse table; resizing cost.
- Applications: symbol tables in compilers, dictionaries, caches, database indexing, password storage (cryptographic hashes), counting frequencies, detecting duplicates.

### Common exam traps & quick MCQ facts

- Hashing gives **O(1) average** search; worst case O(n).
- Structure with expected O(1) search = **hash table**.
- Symbol table with minimum access time = hash table.
- Collision = two keys map to the same index.
- Two main resolutions: **chaining** and **open addressing**.
- Open addressing types: linear, quadratic, double hashing.
- Linear probing causes **primary clustering**; quadratic causes secondary clustering.
- Load factor = number of keys / number of slots.
- Linear probing step: `(h + i) % m`; wrap-around with modulo.
- Chaining stores colliding keys in a linked list.
- Choose table size as a prime for modulo hashing.
- Double hashing formula: (h1(k) + i x h2(k)) % n.
- Hash tables do not keep sorted order.

### How to answer the previous questions

- **What is a hash table, its advantages:** definition, O(1) average, applications.
- **Hashing and three hash function methods:** division, folding, mid-square (table above) with a one-line example each.
- **Load factor of 2000 elements in 25 slots:** 2000/25 = 80.
- **Insert keys with linear probing (mod 13 or mod 11):** follow Examples 1 and 2 step by step, showing each collision.
- **Separate chaining math:** Example 3; compute key % m and append to the bucket list.
- **Which structure gives O(1) search / best symbol table access time:** hash table.
- **Collision resolution techniques:** chaining and the three probing methods with formulas.

*Source (GfG): Collision Resolution Techniques, Hash Table Data Structure, Hashing in Data Structures — https://www.geeksforgeeks.org/dsa/collision-resolution-techniques/, https://www.geeksforgeeks.org/dsa/hash-table-data-structure/, https://www.geeksforgeeks.org/dsa/hashing-data-structure/ (hash function methods table and load-factor example are not fully from GfG)*

**Previous MCQ questions:**
- **Given a hash table with 25 slots that stores 2000 elements, the load factor for the hash table is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*
- **Which of the following symbol table implementation is best suited if access time is to be minimum?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*

**Previous Written questions:**
- **(b) What is hash table? What are the advantages of using hash table?** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1356 (ET: N/A)]*
- **Consider a hash table of size 13 strong entries with integer keys. Suppose the hash function is h(k) = k \bmod 13. Insert in the given order entries with keys 10, 3, 6, 16, 17, 19 in to the hash table using linear probing to resolve collisions. Show all the work.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 434 (ET: BIBM)]*
- **অথবা, Hashing বলতে কী বোঝায়? Hash ফাংশন গঠনের জন্যে যে কোনো তিনটি পদ্ধতি বিস্তারিত লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 623 (ET: N/A)]*
- **Separate chaining hash function math.** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 663 (ET: N/A)]*
- **You are giving to store a set of objects and you want to use a data structure. Where the expected running time to search an item is O(1). Which data structure is suitable to serve your purpose?** *[BCC Assistant Programmer 12.02.2021 compact it 815 (ET: BUET)]*
- **Given Hash function h(x) = x\%11. Find the location of keys 22, 44, 73, 55, 18, 8, 31, 32. Use linear probing as collision resolution technique.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 859 (ET: N/A)]*
- **(b) What is hash table? What are the advantages of using hash table.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 65-66]]*

## Graph (BFS, DFS, Representation) (0, 0)

A **Graph** is a non-linear data structure made of **vertices (nodes)** connected by **edges**. Unlike a tree, a graph can have **cycles** and there can be more than one path between two nodes — a tree is really just a special, cycle-free graph.

### Representing a graph

```
Adjacency Matrix   : a V x V 2-D array; cell [i][j] = 1 if an edge exists
                     between vertex i and j — easy to check "is there an
                     edge?" in O(1), but wastes O(V^2) space even for a
                     sparse graph
Adjacency List      : an array of V lists; list[i] holds all vertices
                     directly connected to i — space efficient, O(V+E),
                     the usual choice for sparse graphs
```

### BFS vs DFS

```
BFS (Breadth-First Search) : explores level by level, visiting all
                             neighbours of the current node before going
                             deeper — implemented using a QUEUE
DFS (Depth-First Search)     : goes as deep as possible along one path
                             first, then backtracks — implemented using
                             a STACK (or recursion, which uses the call
                             stack implicitly)
```
Because a graph can have cycles, both BFS and DFS must keep a **visited[] array** so the same node is never processed twice.

### Applications

BFS is the base of **Dijkstra's shortest path** and **Prim's MST** algorithm style level-exploration; DFS is used for detecting cycles, topological sorting, and solving maze/puzzle problems by backtracking.

```mermaid
flowchart TD
    A --> B
    A --> C
    B --> D
    C --> D
    D --> A
```
This graph has a cycle (A to D and back to A), which is exactly the kind of structure a tree can never have — this is the one-line reason graphs need a visited array while simple tree traversal does not.

*Source (GfG): Breadth First Search or BFS for a Graph, Graph Data Structure and Algorithms — https://www.geeksforgeeks.org/dsa/breadth-first-search-or-bfs-for-a-graph/, https://www.geeksforgeeks.org/dsa/graph-data-structure-and-algorithms/*

## AVL Tree (Self-Balancing BST) (0, 0)

An **AVL Tree** (named after its inventors, Adelson-Velsky and Landis) is a **self-balancing Binary Search Tree**. It keeps itself balanced automatically, so BST operations stay fast even in the worst case.

### Balance factor

```
Balance Factor of a node = height(left subtree) - height(right subtree)
Allowed values: -1, 0, or +1  only
```
If any node's balance factor goes outside this range after an insertion or deletion, the tree is **unbalanced** and must be fixed with a rotation.

### The four rotation cases

```
LL (Left-Left)   : unbalance caused by insertion into left subtree's
                   left child   -> fix with a single RIGHT rotation
RR (Right-Right)  : unbalance caused by insertion into right subtree's
                   right child  -> fix with a single LEFT rotation
LR (Left-Right)    : unbalance caused by insertion into left subtree's
                   right child  -> fix with LEFT rotation on the child,
                   then RIGHT rotation on the node
RL (Right-Left)      : unbalance caused by insertion into right subtree's
                   left child   -> fix with RIGHT rotation on the child,
                   then LEFT rotation on the node
```
Every rotation runs in O(1) time, so rebalancing never breaks the overall O(log n) guarantee.

### Why AVL over a plain BST

A plain BST can degrade into a skewed, linked-list-like shape (O(n) operations) if data is inserted in sorted order. An AVL tree never lets this happen — by always keeping the balance factor in {-1, 0, +1}, search/insert/delete stay at a guaranteed **O(log n)**, even in the worst case.

```mermaid
flowchart TD
    A((30, bf+2)) --> B((20))
    B --> C((10))
    note1["Left-heavy: needs a\nRight rotation (LL case)"]
```

*Source (GfG): AVL Tree Data Structure, Insertion in an AVL Tree — https://www.geeksforgeeks.org/dsa/introduction-to-avl-tree/, https://www.geeksforgeeks.org/dsa/insertion-in-an-avl-tree/*

## B-Tree & B+ Tree (0, 0)

A **B-Tree** is a self-balancing search tree where, unlike a binary tree, **each node can hold multiple keys and have more than two children**. It is designed for systems that read/write large blocks of data from disk, such as databases and file systems.

### Why not a plain BST for a database index?

A BST's height grows with the number of keys, and each level means one more disk read. A B-Tree keeps many keys per node, so its height stays very small even for millions of records — meaning far fewer disk reads to find anything.

### B-Tree vs B+ Tree

```
B-Tree   : data (values) can be stored in BOTH internal nodes and leaf
           nodes
B+ Tree  : data is stored ONLY in the LEAF nodes; internal nodes hold
           just KEYS, used purely for navigating down to the right leaf
```

| Point | B-Tree | B+ Tree |
|---|---|---|
| Data location | Internal + leaf nodes | Leaf nodes only |
| Leaf nodes linked? | No | Yes — leaves are linked in a list |
| Good for range queries | Slower | Faster (just walk the linked leaves) |
| Used in | General indexing | Most real database indexes, file systems |

Because B+ Tree leaves are linked together in a chain, a **range query** ("give me all records between X and Y") only needs to find X once and then walk forward — this is the main reason most real databases use B+ Trees rather than plain B-Trees.

### Order, keys per node, and how many keys fit by height

The **order (m)** of a B/B+ Tree is the maximum number of **child pointers** a single node may have.
```
max child pointers per node = m           (the order)
max keys per node            = m - 1       (one fewer key than pointers)
```
Because every node (except the root) tries to have as many children as allowed, a **full** tree of order `m` grows very fast with height:
```
height 0 (root)     :  m^0 = 1   node   x (m-1) keys
height 1              :  m^1 = m   nodes  x (m-1) keys
height 2                :  m^2       nodes  x (m-1) keys
...
height h                  :  m^h       nodes  x (m-1) keys
```
Summing every level from height 0 up to height `h` gives a geometric series, which simplifies to a clean formula:
```
max total keys (height 0 to h) = m^(h+1) - 1
```
**Worked example — order m = 4, height 0 to 2:**
```
height 0 : 4^0 =  1 node  x 3 keys =  3
height 1 : 4^1 =  4 nodes x 3 keys = 12
height 2 : 4^2 = 16 nodes x 3 keys = 48
                                Total = 63 keys
```
Check with the formula: `m^(h+1) - 1 = 4³ - 1 = 64 - 1 = 63` — matches. This max-keys-per-node and max-nodes-per-level relationship is exactly what lets a B-Tree/B+ Tree stay so **shallow** even with millions of keys, which is the whole reason it needs so few disk reads.

```mermaid
flowchart TD
    Root["Root: 30 | 60"] --> C1["< 30"]
    Root --> C2["30-60"]
    Root --> C3["> 60"]
```

*Source (GfG): Introduction of B+ Tree, Difference between B tree and B+ tree, Introduction of B Tree — https://www.geeksforgeeks.org/dbms/introduction-of-b-tree/, https://www.geeksforgeeks.org/dsa/difference-between-b-tree-and-b-tree/, https://www.geeksforgeeks.org/dsa/introduction-of-b-tree-2/. The height-by-height keys-summation table and worked example are my own working (not from GfG), built directly from GfG's "max keys = order - 1" fact.*

## Trie (Prefix Tree) (0, 0)

A **Trie** (pronounced "try", from re**trie**val) is a tree-like data structure built specifically for storing and searching **strings efficiently**, especially when many strings share common prefixes.

### Structure

```
Each node represents ONE character.
A path from the ROOT down to a node spells out a PREFIX.
A special flag (endOfWord) marks nodes where a complete word ends.
```

### Insert and search

```
Insert(word) : start at root; for each character, if a child edge for
              that character doesn't exist, create it; move down; mark
              the last node's endOfWord = true       — O(L), L=word length
Search(word)  : same walk as insert, but just follow existing edges; if
              any character's edge is missing, the word is NOT present;
              if the walk completes, check endOfWord   — O(L)
```

### Why use a Trie instead of a Hash Set of strings?

- **Prefix search / autocomplete**: a Trie can instantly find "all words starting with 'pre'" by just walking to the 'p'-'r'-'e' node and exploring below it — a hash set cannot do this without scanning every entry.
- **Sorted output**: traversing a Trie naturally lists words in alphabetical order, which a hash-based structure cannot do easily.

```mermaid
flowchart TD
    Root((root)) --> C[c]
    C --> A2[a]
    A2 --> T[t - end of word: CAT]
    A2 --> R2[r]
    R2 --> Word["end of word: CAR"]
```
The paths "C-A-T" and "C-A-R" share the same "C-A" prefix nodes — this sharing of common prefixes is exactly what makes a Trie so fast for prefix-based operations like autocomplete.

*Source (GfG): Trie Data Structure - Insert and Search, Introduction to Trie Data Structure — https://www.geeksforgeeks.org/dsa/trie-insert-and-search/, https://www.geeksforgeeks.org/dsa/introduction-to-trie-data-structure-and-algorithm-tutorials/*

## Sorting Algorithms (Comparison of Time Complexity) (0, 0)

**Sorting** means arranging elements of an array/list into a defined order (usually ascending). Different sorting algorithms trade off simplicity, speed, memory and stability differently.

### Time complexity comparison

| Algorithm | Best | Average | Worst | Stable? |
|---|---|---|---|---|
| Bubble Sort | O(n) | O(n²) | O(n²) | Yes |
| Selection Sort | O(n²) | O(n²) | O(n²) | No |
| Insertion Sort | O(n) | O(n²) | O(n²) | Yes |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | Yes |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | No |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | No |

**Stable** means two equal elements keep their original relative order after sorting — important when sorting records by one field while wanting an earlier sort by another field to survive.

### Comparison-based lower bound

No comparison-based sorting algorithm can beat **O(n log n)** in the worst case — this is a proven theoretical limit, not just a practical observation.

### Non-comparison sorts (can beat O(n log n))

```
Counting Sort : O(n + k), k = range of input values — works by counting
               occurrences of each value, no comparisons at all
Radix Sort     : O(n * k), k = number of digits — sorts digit by digit
               using Counting Sort as a subroutine
Bucket Sort      : O(n + k) average — distributes elements into k
               buckets, then sorts each bucket
```
These beat the O(n log n) barrier only because they don't compare elements pairwise — they exploit extra knowledge about the data (e.g. a known small range of values).

### Choosing an algorithm

Quick Sort is usually fastest in practice for large, general data (good average case, in-place). Merge Sort is preferred when a **guaranteed** O(n log n) and stability matter, at the cost of extra O(n) memory.

```mermaid
flowchart LR
    U["Unsorted: 5 2 8 1"] -->|Merge Sort O(n log n)| S["Sorted: 1 2 5 8"]
```

*Source (GfG): Time Complexities of all Sorting Algorithms, Analysis of different sorting techniques — https://www.geeksforgeeks.org/dsa/time-complexities-of-all-sorting-algorithms/, https://www.geeksforgeeks.org/dsa/analysis-of-different-sorting-techniques/*

## Searching Algorithms (Linear Search, Binary Search) (0, 0)

**Searching** means finding whether a target value exists in a collection, and if so, where.

### Linear Search

```
Check each element ONE BY ONE from the start until the target is found
or the list ends.
Time Complexity : O(n)
Works on         : ANY array, sorted or unsorted
```

### Binary Search

```
Requires a SORTED array. Repeatedly compare the target with the MIDDLE
element:
    if target == mid       -> found
    if target < mid value   -> search only the LEFT half
    if target > mid value    -> search only the RIGHT half
Time Complexity : O(log n)
```

### Why binary search is so much faster

Each comparison in binary search **throws away half** of the remaining search space. For a sorted array of 1,000,000 elements, binary search needs at most about 20 comparisons, while linear search could need up to 1,000,000 — but binary search only works because the data is sorted; on unsorted data you must use linear search (or sort first).

| Point | Linear Search | Binary Search |
|---|---|---|
| Requires sorted data? | No | Yes |
| Time complexity | O(n) | O(log n) |
| Extra space | O(1) | O(1) |
| Simplicity | Simplest possible | Slightly more logic (mid, halves) |

```mermaid
flowchart LR
    Arr["1 3 5 7 9 11 13"] -->|"target=7, check mid=7"| Found["Found at middle - 1 comparison"]
```

*Source (GfG): Linear Search vs Binary Search, Binary Search — https://www.geeksforgeeks.org/dsa/linear-search-vs-binary-search/, https://www.geeksforgeeks.org/dsa/binary-search/*

## Array & Sparse Matrix (0, 0)

An **Array** is the simplest data structure: a fixed-size, contiguous block of memory holding elements of the same type, accessed instantly by index. A **Sparse Matrix** is a special case worth knowing separately: a 2-D matrix where **most of the elements are zero**.

### Why not just store a sparse matrix as a normal 2-D array?

Storing every zero wastes both memory and computation time — for a matrix that is, say, 95% zeros, a normal array representation is extremely wasteful.

### Sparse matrix representations

```
Array (Triplet) representation : store only NON-ZERO values, each as a
                                 triplet (Row, Column, Value)
Linked List representation       : same idea, but each node also stores
                                 a pointer to the NEXT non-zero node
CSR (Compressed Sparse Row)        : a more advanced, even more compact
                                 layout — needs only about
                                 (2 * NNZ + rows + 1) memory, vs 3 * NNZ
                                 for the plain triplet array, where NNZ
                                 is the number of non-zero elements
```

### Where sparse matrices show up

Sparse matrices appear naturally in graph adjacency matrices for large sparse graphs, in scientific/engineering simulations, and in machine-learning feature matrices (e.g. one-hot encoded data) — anywhere most possible connections/values simply don't exist.

```mermaid
flowchart LR
    M["5x5 matrix, mostly 0"] -->|Triplet form| T["(0,2,7) (2,4,3) (3,1,9)"]
```

*Source (GfG): Sparse Matrix and its representations, What is meant by Sparse Array? — https://www.geeksforgeeks.org/dsa/sparse-matrix-representation/, https://www.geeksforgeeks.org/dsa/what-is-meant-by-sparse-array/*

## Disjoint Set (Union-Find) (0, 0)

A **Disjoint Set** (Union-Find) data structure keeps track of a collection of elements split into a number of **non-overlapping (disjoint) groups**, and answers "are these two elements in the same group?" very efficiently.

### The two core operations

```
Find(x)     : returns the REPRESENTATIVE (a single unique "leader"
              element) of the group that x belongs to
Union(x, y)  : merges the two groups containing x and y into ONE group
```
Internally, each group is stored as a tree; the tree's root is the representative. By definition, if `i` is the representative of its own set, then `Parent[i] = i`.

### Optimizations

```
Path Compression  : while doing Find(x), make every node on the path
                    point DIRECTLY to the root — flattens the tree for
                    all future Find calls
Union by Rank/Size  : when merging two trees, always attach the SMALLER
                    (by height/size) tree under the root of the LARGER
                    one — keeps trees from getting needlessly tall
```
With both optimizations together, each operation runs in **amortized O(α(n))** time, where α is the inverse Ackermann function — for any practical input size this is effectively a small constant.

### Applications

Disjoint Set is the core of **Kruskal's Minimum Spanning Tree** algorithm (deciding if adding an edge would create a cycle), cycle detection in an undirected graph, and network-connectivity / image-processing "which group is this pixel/node part of" questions.

```mermaid
flowchart TD
    subgraph SetA [Set A - rep: 1]
    N1((1)) --> N2((2))
    N1 --> N3((3))
    end
    subgraph SetB [Set B - rep: 4]
    N4((4)) --> N5((5))
    end
```

*Source (GfG): Introduction to Disjoint Set (Union-Find Data Structure), Disjoint Set Data Structures — https://www.geeksforgeeks.org/dsa/introduction-to-disjoint-set-data-structure-or-union-find-algorithm/, https://www.geeksforgeeks.org/dsa/disjoint-set-data-structures/*

## Red-Black Tree (0, 0)

A **Red-Black Tree** is another kind of self-balancing Binary Search Tree (an alternative to the AVL tree), where each node stores one extra bit of information: a **colour**, either **red** or **black**.

### The colouring rules

```
1. The root is always BLACK.
2. A RED node can never have a RED child (no two reds in a row on any
   path).
3. Every path from a node down to any of its descendant NIL leaves has
   the SAME number of black nodes (the "black-height" rule).
4. All NIL (empty) leaves are considered BLACK.
```
These four rules together guarantee that the longest possible path from root to leaf is never more than **twice as long** as the shortest one — which keeps the tree height bounded at O(log n).

### Red-Black Tree vs AVL Tree

| Point | Red-Black Tree | AVL Tree |
|---|---|---|
| Balancing strictness | Looser — allows more imbalance | Stricter — near-perfectly balanced |
| Insertion/deletion speed | Faster (fewer rotations needed) | Slower (more rotations to stay strict) |
| Search speed | Slightly slower (can be a bit taller) | Slightly faster (shorter tree) |
| Typical use | Language libraries (e.g. C++ map/set) | Where lookups vastly outnumber inserts |

### Applications

Red-Black trees implement the ordered `map`/`set` containers in several standard libraries, and are also used inside graph algorithms such as Prim's MST and Dijkstra's shortest path where an ordered, frequently-updated structure is needed.

```mermaid
flowchart TD
    B1(("30 - Black")) --> R1(("20 - Red"))
    B1 --> R2(("40 - Red"))
```

*Source (GfG): Introduction to Red-Black Tree, Applications, Advantages and Disadvantages of Red-Black Tree — https://www.geeksforgeeks.org/dsa/introduction-to-red-black-tree/, https://www.geeksforgeeks.org/dsa/applications-advantages-and-disadvantages-of-red-black-tree/*

## Segment Tree (Range Queries) (0, 0)

A **Segment Tree** is a tree built on top of an array to answer **range queries** (like "what is the sum/min/max of elements from index i to j?") quickly, while still allowing individual elements to be **updated** efficiently.

### Why not just a plain array for range queries?

On a plain array, a range sum query takes O(n) (add up every element in the range) — too slow if there are many queries. Precomputing all answers ahead of time is fast to query but slow (O(n) per update) to keep up to date when the array changes. A Segment Tree gives a middle ground: both queries and updates run in O(log n).

### Structure

```
Leaf nodes   : the individual elements of the original array
Each internal
node          : stores a combined value (e.g. min, max, or sum) of ALL
              leaves underneath it
For a node at index i (0-indexed array storage):
    left child  at index 2*i + 1
    right child at index 2*i + 2
    parent      at index (i - 1) / 2
```

### Complexity

```
Build            : O(n)         — one-time cost to build the whole tree
Range Query        : O(log n)     — combine a small number of segments
                    that exactly cover the query range
Point Update          : O(log n)   — update the leaf, then update every
                    ancestor up to the root
```
For updating a **range** of elements at once (not just one point), a technique called **lazy propagation** is used, which delays pushing an update down until that part of the tree is actually needed by a future query.

```mermaid
flowchart TD
    Root["Sum[0-3]=10"] --> L["Sum[0-1]=4"]
    Root --> R["Sum[2-3]=6"]
    L --> L1["a[0]=1"]
    L --> L2["a[1]=3"]
    R --> R1["a[2]=2"]
    R --> R2["a[3]=4"]
```

*Source (GfG): Segment Tree - Data Structure, Introduction to Segment Trees — https://www.geeksforgeeks.org/dsa/segment-tree-data-structure/, https://www.geeksforgeeks.org/dsa/introduction-to-segment-trees-2/*
