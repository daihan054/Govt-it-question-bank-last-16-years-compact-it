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

![A binary tree with root 15, internal nodes 35, 3, 40 and 5 shown in grey, and leaf nodes 9, 6, 1, 10, 8, 4, 41, 7 shown in green; arrows label the root and the left and right child of the root](images/tree-terminology-gfg.webp)

*Every term in the list above is visible here. **15 is the root** (no parent); **35 and 40 are its left and right child**; the grey circles are **internal nodes** (they have at least one child) and the green ones are **leaves** (no children). Count them: 13 nodes and 12 edges — the rule **N nodes means exactly N - 1 edges**. The longest root-to-leaf path is 15-35-3-1, which is **3 edges, so height = 3** in the edge convention GfG uses. (Diagram: GeeksforGeeks, "Introduction to Tree Data Structure".)*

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

```
            1
          /   \
         5     3
        / \   / \
       7   6 4   2
```

*The answer tree for that question. No textbook picture can show it, because it is the
reconstruction of **this** exam's traversals — so check it yourself: read it in-order
(left, root, right) and you get 7, 5, 6, 1, 4, 3, 2, which is exactly the inorder given
in the question; read it pre-order (root, left, right) and you get 1, 5, 7, 6, 3, 4, 2,
the preorder given. Both match, so the reconstruction is correct.*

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

![Push operation in a stack: the value 40 enters at the top of a stack holding 30, 20, 10, and afterwards top points to 40](images/stack-push.webp)

![Pop operation in a stack: 40 leaves from the top of a stack holding 40, 30, 20, 10, and afterwards top points to 30](images/stack-pop.webp)

![A queue holding 1, 8, 3, 6, 2 with front marked at the left end on 1 and rear marked at the right end on 2; getFront() retrieves 1](images/queue-front-rear.webp)

*The first two pictures are a stack: **push put 40 in at the top and pop took 40 back out of the same top** — one end does both jobs, which is why the last value in is the first value out (**LIFO**). The third is a queue: **front and rear sit at opposite ends**, you enqueue at the rear and dequeue at the front, so the first value in is the first out (**FIFO**). That single difference — one end versus two — is the whole stack-versus-queue table above. (Diagrams: GeeksforGeeks, "Stack Data Structure" and "Queue Data Structure".)*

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

![A singly linked list: head points to a node A, which points to B, then C, then D, whose next pointer is NULL; each node is drawn in two parts labelled Data and Next](images/linked-list-singly.webp)

*Each box is one **node split into two fields — Data and Next**. `head` is only a pointer to the first node, not a node itself, and the **last node's Next is NULL**, which is how a traversal knows to stop. Nothing here is contiguous in memory: the arrows are the only thing holding the list together, which is exactly why you cannot jump to element 3 in O(1) the way an array can. (Diagram: GeeksforGeeks, "Linked List Data Structure".)*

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

![Classification of data structures: Data Structure splits into Linear and Non-linear; Linear splits into Static (Array) and Dynamic (Queue, Stack, Linked list); Non-linear splits into Tree and Graph](images/ds-classification-gfg.jpg)

*Read it top down. The first split is **Linear vs Non-linear** — in a linear structure every element has exactly one element before and one after it; in a non-linear one an element can have many. The second split inside Linear is **Static (Array — size fixed at creation) vs Dynamic (Stack, Queue, Linked list — size grows and shrinks at run time)**. Remember the extra pieces this picture leaves out: **Heap and Hash Table are also non-linear**, and the primitive types (int, float, char, boolean, pointer) sit above all of this. (Diagram: GeeksforGeeks, "What is Data Structure? Types, Classifications and Applications".)*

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

![A binary search tree with root 50, left child 30 with children 20 and 40, and right child 70 with child 60](images/bst-50-30-70-gfg.webp)

*Check the BST rule at every node: **everything in the left subtree is smaller, everything in the right subtree is larger**. At the root 50, the left side holds 30, 20, 40 (all < 50) and the right side holds 70, 60 (all > 50); at node 30, 20 is left and 40 is right. This is why search is just "go left if smaller, go right if bigger" and costs **O(h)**. (Diagram: GeeksforGeeks, "Deletion in Binary Search Tree".)*

In-order of this tree: 20, 30, 40, 50, 60, 70 (sorted) — in-order of **any** BST comes out sorted.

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

![Three valid max heaps: a tree with root 8 and children 7 and 6 (7 having children 5 and 4), a single node 8, and a complete tree with root 8, children 7 and 6, and leaves 5, 4, 3, 2](images/max-heap-gfg.webp)

![Three valid min heaps: a tree with root 2 and children 3 and 4 (3 having children 5 and 7), a single node 2, and a complete tree with root 2, children 3 and 4, and leaves 5, 6, 7, 8](images/min-heap-gfg.webp)

*Top row = **max heap**: every parent is **greater than or equal to** both children, so the **largest value is always at the root**. Bottom row = **min heap**: every parent is **less than or equal to** its children, so the **smallest value is at the root**. Two things worth noticing. First, a **single node is a valid heap** — the middle picture in each row. Second, the heap property says nothing about left versus right (in the max heap, 7 sits left of 6, but 3 sits left of 2 nowhere) — **a heap is only partially ordered, unlike a BST**, which is why an in-order traversal of a heap is not sorted. All of them are **complete binary trees**, filled left to right, which is what lets a heap live in a plain array. (Diagrams: GeeksforGeeks, "Heap Data Structure".)*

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

![A queue holding 1, 8, 3, 6, 2 with a front marker on the leftmost element 1 and a rear marker on the rightmost element 2; getFront() returns 1](images/queue-front-rear.webp)

*The queue's **two ends have fixed jobs**: new elements are enqueued at the **rear** (right, next to 2) and elements leave at the **front** (left, at 1). `getFront()` only reads the front value without removing it. This is the exact opposite of a stack, where push and pop share one end — and it is why a queue needs **two pointers (front and rear)** while a stack needs only **one (top)**. (Diagram: GeeksforGeeks, "Queue Data Structure".)*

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

![Separate chaining in a hash table of 5 slots: slot 0 holds 15 and chains to 25, slot 2 holds 12 and chains to 22, slots 1, 3 and 4 are empty](images/hash-separate-chaining-gfg.webp)

*This is **separate chaining**, the commonest collision fix. The hash function here is `key % 5`, so 15 and 25 both land in **slot 0** — a **collision**. Instead of hunting for another slot, the table **hangs a linked list off that slot** and puts 25 behind 15; the same has happened in slot 2 with 12 and 22. Search then means "hash to the slot, then walk the short chain", which stays **O(1) on average while the load factor stays low** but degrades to **O(n) if every key collides into one chain**. (Diagram: GeeksforGeeks, "Collision Resolution Techniques".)*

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

A **Graph** `G(V, E)` is a non-linear data structure made of a set of **vertices (nodes) V** and a set of **edges E** that connect pairs of vertices. Unlike a tree, a graph has no root, no strict parent-child hierarchy, and it **can have cycles**. A tree is just a special graph: connected, undirected and with no cycle.

**Real-life analogy:** a map of Bangladesh — each district is a vertex, each road between two districts is an edge. Facebook friends, computer networks, GPS routes and web links are all graphs.

### Graph terminology (exam favourites)

| Term | Meaning |
|---|---|
| Vertex / Node | A point in the graph |
| Edge | A link between two vertices |
| Directed graph (digraph) | Edges have a direction (A -> B is not B -> A) |
| Undirected graph | Edges have no direction (A - B means both ways) |
| Weighted graph | Each edge carries a number (cost, distance) |
| Degree | Number of edges on a vertex (directed: in-degree + out-degree) |
| Path | A sequence of vertices joined by edges |
| Cycle | A path that starts and ends at the same vertex |
| Connected graph | There is a path between every pair of vertices |
| Complete graph | Every pair of vertices has an edge; edges = n(n-1)/2 (undirected) |
| Sparse / Dense | Few edges (E close to V) / many edges (E close to V^2) |
| DAG | Directed Acyclic Graph — directed, no cycle |

**Handshaking rule:** in an undirected graph, the sum of all degrees = 2 x E.

### Representing a graph in memory

**1. Adjacency Matrix** — a V x V 2-D array. `mat[i][j] = 1` if there is an edge from i to j, else 0 (for a weighted graph store the weight).

Example: undirected edges (0-1), (0-2), (1-2)
```
      0 1 2
  0 [ 0 1 1 ]
  1 [ 1 0 1 ]
  2 [ 1 1 0 ]
```
- Undirected graph -> matrix is **symmetric**.
- Directed edges (1->0), (2->0), (1->2) give: row1 = 1 0 1, row2 = 1 0 0, row0 = 0 0 0.

**2. Adjacency List** — an array of V lists; `adj[i]` holds all vertices adjacent to i.
```
0 : 1 2
1 : 0 2
2 : 0 1
```

| Point | Adjacency Matrix | Adjacency List |
|---|---|---|
| Space | O(V^2) | O(V + E) |
| Is there an edge (i, j)? | O(1) | O(degree of i) |
| List all neighbours of i | O(V) | O(degree of i) |
| Best for | Dense graphs | Sparse graphs (most real graphs) |
| Add / remove edge | O(1) | O(1) add, O(degree) remove |

### Graph traversal

Traversal = visiting every reachable vertex exactly once. Because a graph can contain cycles, we keep a **visited[] array**; without it we could loop forever.

#### BFS (Breadth-First Search)
- Explores **level by level**: all neighbours of the start node first, then their neighbours, and so on. Closest vertices are visited first.
- Uses a **Queue** (FIFO).

Steps:
1. Create `visited[]` (all false) and an empty queue.
2. Mark the source visited and enqueue it.
3. While the queue is not empty: dequeue a vertex `u`, process it, then for every neighbour `v` of `u` that is not visited — mark it visited and enqueue it.
4. For a **disconnected** graph, repeat BFS from every vertex that is still unvisited.

```python
from collections import deque

def bfs(adj):
    visited = [False] * len(adj)
    res = []
    q = deque()
    visited[0] = True      # source = 0
    q.append(0)
    while q:
        curr = q.popleft()
        res.append(curr)
        for x in adj[curr]:
            if not visited[x]:
                visited[x] = True
                q.append(x)
    return res
```
Line by line: mark+enqueue source; pop the front; record it; push every unseen neighbour (marking at push time so it is never queued twice).

#### DFS (Depth-First Search)
- Goes **as deep as possible** along one path, then **backtracks** to try other paths.
- Uses a **Stack** (or recursion, which uses the system call stack).

```python
def dfsRec(adj, visited, s, res):
    visited[s] = True
    res.append(s)
    for i in adj[s]:
        if not visited[i]:
            dfsRec(adj, visited, i, res)

def dfs(adj):
    visited = [False] * len(adj)
    res = []
    for i in range(len(adj)):        # handles disconnected graphs
        if not visited[i]:
            dfsRec(adj, visited, i, res)
    return res
```

**Worked example (same graph for both).** Edges: 0-1, 0-2, 1-2, 2-3, 2-4. Adjacency: 0:[1,2], 1:[0,2], 2:[0,1,3,4], 3:[2], 4:[2].
- **DFS from 0:** 0 -> 1 -> 2 -> 3 (dead end, backtrack) -> 4. Order: **0, 1, 2, 3, 4**.
- **BFS from 0:** queue [0] -> visit 0, add 1,2 -> visit 1 (0,2 seen) -> visit 2, add 3,4 -> visit 3 -> visit 4. Order: **0, 1, 2, 3, 4**.
- Different example: edges 0-1, 0-2, 1-3, 1-4. BFS from 0 = 0,1,2,3,4 (level by level). DFS from 0 = 0,1,3,4,2 (deep first).

**Disconnected example:** edges 0-2, 0-3, 1-2, 4-5 has two components {0,1,2,3} and {4,5}; DFS driver loop gives 0, 2, 1, 3, 4, 5.

### BFS vs DFS

| Point | BFS | DFS |
|---|---|---|
| Data structure | Queue | Stack / recursion |
| Strategy | Level by level | Deep first, then backtrack |
| Time | O(V + E) | O(V + E) |
| Space | O(V) (queue) | O(V) (stack / recursion depth) — GfG lists O(V + E) |
| Shortest path (unweighted) | Yes | No |
| Typical use | Shortest path, level order, nearest neighbour | Cycle detection, topological sort, mazes, connected components |

Both have **O(V + E)** time with adjacency list; with adjacency matrix they become **O(V^2)**.

### Applications
- **BFS:** shortest path in an unweighted graph, base of **Dijkstra**, **Kahn's topological sort**, **Prim's MST**; cycle detection; connected components; web crawlers; peer-to-peer networks; social-network "friends within k steps".
- **DFS:** cycle detection, topological sorting, strongly connected components, solving mazes/puzzles by backtracking, articulation points and bridges.
- Other graph topics GfG groups here: shortest path (Dijkstra, Bellman-Ford, Floyd-Warshall), MST (Prim, Kruskal), maximum flow, graph colouring, Travelling Salesman.

![Two graphs side by side: a cyclic graph where V1, V2, V5, V4 form a closed loop with V3 hanging off V1, and an acyclic graph with the same vertices but no closed loop](images/graph-cyclic-gfg.webp)

*The left graph is **cyclic** — follow V1 to V2 to V5 to V4 and you arrive back at V1, a closed loop. The right graph has the same five vertices but **no path returns to its starting point**, so it is **acyclic**. A tree is exactly the second kind: **connected and acyclic with n - 1 edges**. The loop on the left is why every graph traversal needs a **visited array**: without it, BFS or DFS would walk V1-V2-V5-V4-V1 forever. (Diagram: GeeksforGeeks, "Graph Data Structure and Algorithms".)*
A cycle is the structure a tree can never have — and the reason a visited array is needed.

### Common exam traps & quick MCQ facts
- BFS uses a **queue**; DFS uses a **stack**.
- BFS gives the **shortest path in an unweighted graph**.
- Time of BFS/DFS with adjacency list = **O(V + E)**; with matrix = **O(V^2)**.
- Adjacency matrix space = **O(V^2)**; adjacency list = **O(V + E)**.
- Adjacency matrix of an undirected graph is **symmetric**.
- Complete undirected graph with n vertices has **n(n-1)/2** edges.
- A tree with n vertices has **n - 1** edges.
- Sum of degrees = **2E**.
- Graph = non-linear; can have cycles; tree = acyclic connected graph.
- Topological sort exists only for a **DAG**.
- Level-order traversal of a tree is the BFS of that tree; pre-order is a kind of DFS.
- Edge check in matrix is O(1); in list it is O(degree).

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"Which data structure is used in BFS/DFS?"** — Queue / Stack.
- **"Write BFS/DFS order of this graph."** — start at the given vertex, take neighbours in the given (usually alphabetical/numeric) order; BFS: use a queue and list level by level; DFS: go deep, backtrack at dead ends.
- **"Matrix vs list representation."** — use the comparison table above, quote space and edge-check complexity.
- **"Define graph, directed/undirected, weighted."** — use the terminology table.
- **"Time complexity of BFS."** — O(V + E).

*Source (GfG): Breadth First Search or BFS for a Graph, Graph Data Structure and Algorithms, Depth First Search or DFS for a Graph, Graph and its representations — https://www.geeksforgeeks.org/dsa/breadth-first-search-or-bfs-for-a-graph/, https://www.geeksforgeeks.org/dsa/graph-data-structure-and-algorithms/, https://www.geeksforgeeks.org/dsa/depth-first-search-or-dfs-for-a-graph/, https://www.geeksforgeeks.org/dsa/graph-and-its-representations/. The terminology table, matrix-vs-list table and the extra BFS/DFS example are standard textbook facts (not from GfG).*

## AVL Tree (Self-Balancing BST) (0, 0)

An **AVL Tree** (named after inventors **A**delson-**V**elsky and **L**andis, 1962) is a **self-balancing Binary Search Tree (BST)**. For every node, the heights of its left and right subtrees differ by **at most 1**. Because of this, the tree can never turn into a long "linked-list-like" chain, so search, insert and delete stay fast.

**Why it exists:** in a normal BST, inserting sorted data (10, 20, 30, 40, 50) makes a skewed tree of height n, and every operation costs O(n). An AVL tree repairs itself after each insert/delete so the height stays O(log n).

### Balance factor

```
Balance Factor (BF) of a node = height(left subtree) - height(right subtree)
A tree is AVL  <=>  for EVERY node:  -1 <= BF <= +1
```
- BF = +1 : left subtree is one level taller (left-heavy, still OK)
- BF = 0  : both sides equal
- BF = -1 : right subtree is one level taller (right-heavy, still OK)
- BF = +2 or -2 : **unbalanced** -> needs a rotation
- Height of an empty tree is taken as 0 (or -1 in some books; the BF result is the same if you stay consistent).

### Rotations

A rotation re-links a few pointers so the tree becomes balanced while the **BST order is preserved** (in-order traversal stays sorted). A rotation takes **O(1)** time.

- **Right rotation** — fixes a left-heavy node.
- **Left rotation** — fixes a right-heavy node.

| Case | When it happens | Fix |
|---|---|---|
| **LL** (Left-Left) | New key inserted into the **left subtree of the left child**; BF > +1 | One **right** rotation on the unbalanced node |
| **RR** (Right-Right) | New key inserted into the **right subtree of the right child**; BF < -1 | One **left** rotation |
| **LR** (Left-Right) | New key inserted into the **right subtree of the left child** | **Left** rotation on the left child, then **right** rotation on the node |
| **RL** (Right-Left) | New key inserted into the **left subtree of the right child** | **Right** rotation on the right child, then **left** rotation on the node |

Quick decision rule (after inserting key `k`, at the first unbalanced ancestor `z`):
```
BF(z) > +1 and k < z.left.key   -> LL -> right rotate z
BF(z) > +1 and k > z.left.key   -> LR -> left rotate z.left, right rotate z
BF(z) < -1 and k > z.right.key  -> RR -> left rotate z
BF(z) < -1 and k < z.right.key  -> RL -> right rotate z.right, left rotate z
```
Memory trick: LL and RR are **single** rotations (opposite direction of the heavy side); LR and RL are **double** rotations.

### Insertion algorithm

1. Insert the key exactly as in a normal BST (smaller goes left, larger goes right).
2. Walk back up toward the root; update the **height** of each ancestor.
3. Compute the balance factor of each ancestor.
4. At the **first** ancestor whose BF is outside [-1, +1], apply the correct rotation (LL / RR / LR / RL).
5. After fixing that one node, the whole tree is balanced again (for insertion, at most one rotation case — single or double — is needed).

Deletion works the same way (BST delete, then rebalance going up) but may need rotations at **several** ancestors, so it is more complex.

### Worked example 1 — insert 10, 20, 30, 40, 50, 25

```
Insert 10, 20        :  10 -> right child 20
Insert 30            :  10 is RR-unbalanced (BF -2) -> LEFT rotation
                              20
                             /  \
                           10    30
Insert 40            :  30 gets right child 40 (all BF fine)
Insert 50            :  30 is RR-unbalanced -> LEFT rotation at 30
                              20
                             /  \
                           10    40
                                /  \
                              30    50
Insert 25            :  25 goes 20 -> 40 -> 30 -> left of 30.
                        Node 20 has BF -2, its right child 40 has BF +1  -> RL case
                        a) right rotate 40 :  30 becomes the subtree root (25 under 30, 40 on the right)
                        b) left rotate 20
                              30
                            /    \
                          20      40
                         /  \       \
                       10    25      50
Preorder = 30 20 10 25 40 50
```

### Worked example 2 — insert 30, 20, 10 (LL)

```
30            30             20
/     ->     /      ->      /  \
20          20             10   30
           /
         10   (BF of 30 = +2 : LL case -> right rotate 30)
```

### Worked example 3 — insert 10, 30, 20 (RL)

```
10            10             20
  \             \           /  \
  30    ->      20    ->  10    30
  /               \
20                 30   (10 is right-heavy, child 30 is left-heavy -> RL)
```

### Complexity

| Operation | Time |
|---|---|
| Search | O(log n) |
| Insert | O(log n) (BST insert + at most O(1) rotation work) |
| Delete | O(log n) |
| In-order traversal | O(n) — gives **sorted** order |
| Space for recursion | O(log n) |

- Minimum number of nodes in an AVL tree of height h: `N(h) = N(h-1) + N(h-2) + 1` (Fibonacci-like), so height is at most about **1.44 log2(n)** (textbook fact, not from GfG).

### Advantages / Disadvantages

| Advantages | Disadvantages |
|---|---|
| Guaranteed O(log n) search/insert/delete | More complex to implement than a plain BST |
| Stays a BST, so in-order gives sorted data | Stricter balancing means **more rotations** on insert/delete |
| Very strict balance -> shorter tree -> fast lookups | Less used than Red-Black trees in standard libraries |
| Easier to understand than Red-Black | Extra memory for storing height / balance in every node |

**Applications:** lookup-heavy systems, database indexing, real-time systems needing predictable time, teaching self-balancing BSTs.

### AVL vs Red-Black Tree (short)

| Point | AVL | Red-Black |
|---|---|---|
| Balance | Stricter | Looser |
| Lookup | Faster | Slightly slower |
| Insert/Delete | More rotations | Fewer rotations |
| Best when | Many searches, few updates | Many insert/delete |

![Step 1, left unbalanced tree: node 30 has balance factor +2 with child 20 at +1 and grandchild 10 at 0, forming a left-leaning chain](images/avl-right-rotation-gfg.webp)

![Step 3, balanced tree: after a right rotation, 20 is the root with children 10 and 30, and every balance factor is 0](images/avl-right-rotation-3-gfg.webp)

*This is the **LL (left-left) case**. In the first picture the nodes 30, 20, 10 form a straight left-leaning chain, so **node 30's balance factor is +2**, outside the allowed **-1, 0, +1**. One **right rotation** about 30 lifts the middle value 20 to the top and pushes 30 down to its right, giving the second picture where every balance factor is 0. Note that the in-order sequence 10, 20, 30 is identical before and after — **a rotation rebalances without breaking the BST ordering**, and it costs O(1). (Diagrams: GeeksforGeeks, "AVL Tree Data Structure".)*
Left-heavy chain: this is the LL case, fixed by a single right rotation.

### Common exam traps & quick MCQ facts
- Allowed balance factors: **-1, 0, +1**.
- BF = height(left) - height(right).
- AVL = self-balancing **BST**; named after Adelson-Velsky and Landis.
- Rotations take **O(1)**; overall operations **O(log n)**.
- LL -> right rotation; RR -> left rotation; LR -> left then right; RL -> right then left.
- Insertion needs at most one (single or double) rotation to rebalance.
- A skewed BST has height n; an AVL tree never does.
- In-order traversal of an AVL tree gives sorted keys.
- Minimum rotations to fix LR/RL = 2 (a double rotation).
- AVL is more strictly balanced than Red-Black; Red-Black is preferred for frequent updates.
- Inserting 10, 20, 30, 40, 50, 25 gives preorder 30 20 10 25 40 50.

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"Insert these keys into an AVL tree"** — insert like a BST, compute BF going up, rotate at the first unbalanced node; redraw after every rotation (see worked example 1).
- **"What is balance factor?"** — formula above with the allowed range.
- **"Name the rotations / which rotation fixes this?"** — use the LL/RR/LR/RL table.
- **"AVL vs BST / AVL vs Red-Black"** — use the comparison tables.
- **"Time complexity of AVL search/insert/delete"** — O(log n) all three.

*Source (GfG): AVL Tree Data Structure, Insertion in an AVL Tree — https://www.geeksforgeeks.org/dsa/introduction-to-avl-tree/, https://www.geeksforgeeks.org/dsa/insertion-in-an-avl-tree/. The three drawn worked examples (examples 2 and 3 and the step drawing of example 1) and the height bound/minimum-nodes recurrence are my own working / standard textbook facts (not from GfG).*

## B-Tree & B+ Tree (0, 0)

A **B-Tree** is a self-balancing, **m-way search tree** built for systems that read and write big blocks of data from **disk** (databases, file systems). Unlike a binary tree, **one node holds many keys and has many children**. A **B+ Tree** is an improved version used by most real databases: all actual data lives only in the **leaf nodes**, and the leaves are linked together like a list.

**Analogy:** a dictionary index. The top page says "A-F, G-M, N-Z"; one look sends you to the right section; a second look to the right page. Few "page turns" (disk reads) find anything.

### Why not a plain BST for a database index?

- A BST's height grows with the number of keys (about log2 n at best, n at worst).
- Every level = one more **disk read**, and disk reads are very slow compared with memory.
- A B-Tree packs many keys in each node (one node = one disk block), so its height stays tiny even for millions of records -> **far fewer disk accesses**.

### B-Tree properties (order m)

Order m = maximum number of children (child pointers) of a node.
1. All **leaf nodes are at the same depth** (the tree is perfectly height-balanced).
2. Keys inside a node are in **ascending order**.
3. A node has at most **m children** and at most **m - 1 keys**.
4. Every non-root internal node has at least **ceil(m/2) children** and every non-root node at least **ceil(m/2) - 1 keys**.
5. The root has at least **2 children** (unless it is a leaf) and at least 1 key.
6. A non-leaf node with k keys has **k + 1** children.

| Order m | Max keys/node | Max children | Min keys (non-root) | Min children (non-root, internal) |
|---|---|---|---|---|
| 3 | 2 | 3 | 1 | 2 |
| 4 | 3 | 4 | 1 | 2 |
| 5 | 4 | 5 | 2 | 3 |
| 6 | 5 | 6 | 2 | 3 |

(Min values are textbook ceil(m/2) rules; books differ slightly in how they define "order" — read the question.)

### Search

1. Start at the root.
2. Find the first key >= the target inside the node.
3. If equal -> found. Otherwise go down to the child just before that key (or the last child if all keys are smaller).
4. Reaching a leaf without finding it -> not found.

```python
def BtreeSearch(x, k):
    i = 0
    while i < x.n and k > x.key[i]:
        i += 1
    if i < x.n and k == x.key[i]:
        return x              # found in this node
    if x.leaf:
        return None           # reached leaf, not found
    return BtreeSearch(x.child[i], k)
```

### Insertion (split rule) — worked example, order m = 3 (max 2 keys)

Insert 10, 20, 30, 40, 50:
```
Insert 10, 20  : [10 20]
Insert 30      : node would be [10 20 30] -> overflow (3 keys > 2)
                 split: middle key 20 moves UP, left = [10], right = [30]
                       [20]
                      /    \
                  [10]      [30]
Insert 40      : goes right -> [30 40]
Insert 50      : right leaf would be [30 40 50] -> overflow
                 split: middle 40 moves up into the root -> root [20 40]
                       [20 | 40]
                      /    |    \
                  [10]   [30]   [50]
```
Rule: **insert in the correct leaf; if it overflows, split it around the middle key and push the middle key to the parent; repeat upward. If the root splits, the tree grows one level taller** (a B-Tree grows at the **root**, not at the leaves — this is why all leaves stay at equal depth).

### Deletion (idea)
1. Remove the key from its node (for an internal key, replace it by its predecessor/successor from a leaf).
2. If the node now has too few keys: **borrow** a key from a sibling through the parent, or **merge** with a sibling.
3. Merges may propagate upward and can shrink the tree height.

### Height formulas and complexity

```
Minimum height (tree completely full): h_min = ceil( log_m (n + 1) ) - 1
Maximum height (nodes least filled)   : h_max = floor( log_t ( (n + 1) / 2 ) ),  t = ceil(m/2)
```
| Operation | Time |
|---|---|
| Search | O(log n) |
| Insert | O(log n) |
| Delete | O(log n) |
| Traverse all | O(n) |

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

**Worked example 2 — order 5, height 0 to 1:** 5^2 - 1 = 24 keys (1 root x 4 + 5 nodes x 4 = 24).

### B+ Tree in detail

- **Internal nodes** store only **keys** (copies used as signposts) and child pointers — no data.
- **Leaf nodes** store all the **keys + data pointers**, are all at the same level, and are linked by a **next-leaf pointer (Pnext)** in sorted order.
- Internal node: `<P1, K1, P2, K2, ..., Pc-1, Kc-1, Pc>`, leaf node: `<<K1,D1>, <K2,D2>, ..., Pnext>`.
- Because internal nodes hold no data, they fit **more keys per node** -> higher fan-out -> shorter tree.
- Every search walks root -> leaf, so every lookup costs the **same** number of disk reads.
- **Range query** ("all records from 20 to 80"): find 20 once, then follow the leaf chain — no need to climb back up.
- Insertion: go to the leaf, insert in order; if it overflows split the leaf, and **copy** the middle key up to the parent (in a B-Tree the middle key moves up; in a B+ Tree it stays in the leaf and is also copied to the parent).
- Deletion: remove from the leaf, then borrow from a sibling or merge.

### B-Tree vs B+ Tree

| Point | B-Tree | B+ Tree |
|---|---|---|
| Data pointers stored in | Internal **and** leaf nodes | **Leaf nodes only** |
| Key duplication | No duplicate keys | Keys repeated (internal copies + leaves) |
| Leaf nodes linked? | No | **Yes** (linked list) |
| Sequential / range access | Hard | **Fast** |
| Fan-out / height | Lower fan-out, taller | Higher fan-out, shorter |
| Exact-match search | Can stop early at an internal node | Always goes to a leaf (same cost every time) |
| Insert / delete | More irregular | Simpler, more predictable (all work at leaves) |
| Typical use | Some file systems, general indexing | **Database indexes** (MySQL InnoDB, etc.), file systems |

### Advantages and disadvantages

- **B-Tree advantages:** guaranteed O(log n); self-balancing; very few disk reads; efficient storage use; good concurrency.
- **B-Tree disadvantages:** disk-oriented; for tiny in-memory data a BST can be faster; code is complex.
- **B+ Tree advantages:** more entries per level, equal-cost lookups, sequential + direct access, great range queries.
- **B+ Tree disadvantages:** exact-match always reaches a leaf; extra pointers use more space; insert/delete code is intricate.

**Applications:** database indexing, file systems, multilevel indexing, search engines, CAD data, servers.

![A B-Tree whose root node holds the keys 30, 50 and 70 and has four child nodes holding 10/15/20/28, 31/35/45/48, 51/58/65/68 and 71/85/90/92](images/btree-example-gfg.webp)

*One node here is **one disk block holding several keys**, which is the whole point of a B-Tree — fewer, fatter nodes mean **fewer disk reads**. The root stores **3 keys (30, 50, 70) and therefore has 4 children**: the rule is **k keys means k + 1 children**. Those keys act as separators — everything under the first child is below 30, the second child holds 31 to 48 (between 30 and 50), the third 51 to 68 (between 50 and 70) and the fourth is above 70. Notice all the leaves sit on **the same level**: a B-Tree is always perfectly height-balanced, which is why search, insert and delete are all **O(log n)**. (Diagram: GeeksforGeeks, "Introduction of B-Tree".)*

### Common exam traps & quick MCQ facts
- Order m: **max m children, max m - 1 keys** per node.
- All leaves are at the **same level** in both B and B+ trees.
- A B-Tree grows **upward** (at the root) by splitting.
- Max total keys of a full tree of order m up to height h = **m^(h+1) - 1**.
- B+ Tree data is only in **leaves**; leaves are **linked**.
- Range queries -> **B+ Tree**; most DB indexes -> **B+ Tree**.
- A node with k keys has **k + 1** children.
- Search/insert/delete in B-Tree = **O(log n)**.
- Purpose of B-Tree: **reduce disk accesses**.
- B-Tree is not a binary tree; it is an **m-way** tree.
- On a split the **middle key** goes up to the parent.

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"Difference between B-Tree and B+ Tree"** — use the comparison table (data location, linked leaves, range queries).
- **"Maximum keys in a B-Tree of order m / height h"** — m^(h+1) - 1 and the worked example above.
- **"Insert these keys into a B-Tree of order m"** — split on overflow, push the middle key up; draw after each overflow.
- **"Why is B-Tree used in databases?"** — wide nodes, low height, few disk reads, one node = one disk block.

*Source (GfG): Introduction of B Tree, Introduction of B+ Tree, Difference between B tree and B+ tree — https://www.geeksforgeeks.org/dbms/introduction-of-b-tree/, https://www.geeksforgeeks.org/dsa/difference-between-b-tree-and-b-tree/, https://www.geeksforgeeks.org/dsa/introduction-of-b-tree-2/. The height-by-height keys-summation table and worked examples, the order-3 insertion walk-through and the min-keys table are my own working (not from GfG), built from GfG's "max keys = order - 1" fact.*

## Trie (Prefix Tree) (0, 0)

A **Trie** (pronounced "try", from re**trie**val; also called **Prefix Tree** or **Digital Tree**) is a tree-like data structure made to store and search **strings** quickly, especially when many strings **share the same beginning (prefix)**. It powers autocomplete, spell checkers and IP routing.

**Analogy:** the phone's contact search. As you type "ra", the phone already narrows to Rahim, Rakib, Rana — it follows the path r -> a and lists everything below. A Trie works the same way.

### Structure

- The **root is empty** (it holds no character).
- Each **edge (or child link) represents one character**; a path from the root to a node spells a **prefix**.
- Each node has a **children array** (26 pointers for a-z, index 0 = 'a', 25 = 'z') or a hashmap.
- Each node has a flag **isEndOfWord (isLeaf)**: true if a complete word ends here.
- Words with a common prefix **share nodes**: "and" and "ant" share the path a -> n, then split into d and t.

```python
class TrieNode:
    def __init__(self):
        self.children = [None] * 26     # one slot per letter
        self.isEndOfWord = False        # does a word end here?
```

### Operations

**Insert(word)** — O(L), L = length of the word
1. Start at the root.
2. For each character `c`, compute index = `ord(c) - ord('a')`.
3. If the child at that index is missing, create a new node.
4. Move to that child.
5. After the last character set `isEndOfWord = True`.

```python
def insert(root, key):
    curr = root
    for c in key:
        index = ord(c) - ord('a')
        if curr.children[index] is None:
            curr.children[index] = TrieNode()
        curr = curr.children[index]
    curr.isEndOfWord = True
```

**Search(word)** — O(L)
- Follow the characters; if any child is missing return **False**; at the end return the node's **isEndOfWord** (so "an" is NOT found if only "and" and "ant" were inserted, even though the path exists).

```python
def search(root, key):
    curr = root
    for c in key:
        index = ord(c) - ord('a')
        if curr.children[index] is None:
            return False
        curr = curr.children[index]
    return curr.isEndOfWord
```

**Prefix search (startsWith)** — O(L)
- Same walk, but at the end just return **True** (no need to check the end flag). Used for autocomplete.

**Delete(word)** — O(L), three cases:
1. The word is a **prefix of another word** (delete "an" when "and" exists): only unset the end flag / reduce count.
2. The word **shares a prefix with others** (delete "ant" when "and" exists): remove only the nodes after the shared part (just 't').
3. The word shares **nothing** with others: remove all its nodes.

### Worked example — insert and, ant, do, dad

```
root
 |-- a -- n -- d*      (and)
 |        `--- t*      (ant)
 `-- d -- o*            (do)
      `-- a -- d*       (dad)        * = isEndOfWord
```
Number of nodes (excluding root): a, n, d, t, d, o, a, d = **8** (15 letters would be needed to store 3+3+2+3 = 11 letters separately — sharing saves nodes).

Run the tests: search "do" -> True; "gee" -> False; "bat" -> False. Prefix "ge" -> False; "ba" -> False; "do" -> True; "de" -> False. Output: `true false false` then `false false true false`.

Another check: search "an" -> path exists but isEndOfWord = False -> **False**; prefix "an" -> **True**.

### Complexity

| Operation | Time | Space |
|---|---|---|
| Insert | O(L) | O(L) |
| Search | O(L) | O(1) |
| Prefix search | O(L) | O(1) |
| Delete | O(L) | O(1) |

Time depends on the **word length L, not on the number of words n** stored. Total memory in the worst case is O(ALPHABET_SIZE x L x N) because each node holds a 26-pointer array.

### Trie vs Hash Table vs BST

| Point | Trie | Hash table | BST of strings |
|---|---|---|---|
| Lookup time | O(L) | O(L) to hash + O(1) avg | O(L log n) |
| Prefix / autocomplete | **Easy** | Not possible without scanning | Hard |
| Alphabetical listing | **Natural** (DFS in order) | No | In-order |
| Collisions | **None** | Possible | None |
| Memory | **High** (many pointers) | Low | Medium |

### Advantages and disadvantages

- **Advantages:** fast insert/search O(L); no hash collisions and no hash function; prints words in alphabetical order; prefix search and autocomplete; longest-prefix matching.
- **Disadvantages:** uses a lot of memory (up to 26 pointers per node, mostly empty); a well-built hash table can reach O(1) average lookup; not cache friendly.

### Applications
1. **Autocomplete / search suggestions.**
2. **Spell checkers** — check dictionary, generate suggestions, rank them.
3. **IP routing** — **longest prefix match** in routers.
4. Dictionary / word games (Boggle), sorting strings, phone-book search, pattern searching with suffix tries.

![A trie storing the words and, ant, dad and do: the root has children a and d; a leads to n, which leads to d (end of "and") and t (end of "ant"); d leads to a then d (end of "dad") and to o (end of "do")](images/trie-structure-gfg.webp)

*Four words — **and, ant, dad, do** — stored as paths from the root. Three facts to lock in. First, the **root holds no character**; the letter is on the edge/child, not the root. Second, **"and" and "ant" share the a-n path** and only split at the last letter — that prefix sharing is what makes autocomplete fast. Third, the grey nodes at the bottom are the **end-of-word flags**: without them the trie could not tell that "an" is merely a prefix and not a stored word. Searching costs **O(L)** where L is the word's length, no matter how many words the trie holds. (Diagram: GeeksforGeeks, "Trie Data Structure - Insert and Search".)*
"and" and "ant" share the "a-n" nodes. This prefix sharing makes prefix operations so fast.

### Common exam traps & quick MCQ facts
- Trie = **retrieval** tree = **prefix tree** = **digital tree**.
- Search/insert time is **O(L)** (word length), independent of the number of words.
- Root node holds **no character**.
- Each node has **26 pointers** for lowercase a-z.
- Need an **end-of-word flag**; a path alone does not mean the word exists.
- Best structure for **autocomplete / prefix search** -> Trie.
- Main drawback -> **memory**.
- Used in **IP routing** for longest prefix matching.
- Traversing a Trie in order gives words **sorted alphabetically**.
- No hash collisions in a Trie.
- Trie is a **tree**, not a binary tree; each node can have many children.

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"Draw a Trie for these words"** — insert letter by letter, share prefixes, mark end nodes (see example above).
- **"Which structure is best for autocomplete / dictionary?"** — Trie (prefix search O(L), alphabetical order).
- **"Time complexity of Trie search?"** — O(L), where L is the key length.
- **"Trie vs hashing"** — use the comparison table.
- **"Disadvantage of Trie"** — high memory use.

*Source (GfG): Trie Data Structure - Insert and Search, Introduction to Trie Data Structure — https://www.geeksforgeeks.org/dsa/trie-insert-and-search/, https://www.geeksforgeeks.org/dsa/introduction-to-trie-data-structure-and-algorithm-tutorials/. The BST column in the comparison table, the node-count example and the "an" check are my own working (not from GfG).*

## Sorting Algorithms (Comparison of Time Complexity) (0, 0)

**Sorting** means arranging the elements of an array/list in a defined order (usually ascending or descending). Different algorithms trade off **speed, extra memory, simplicity and stability**. In exams you must know each algorithm's idea, its best/average/worst time, its space, and whether it is stable.

**Analogy:** arranging playing cards in your hand (insertion sort), or repeatedly picking the smallest card from the table (selection sort).

### Key words
- **Time complexity:** how the running time grows with input size n (we ignore compiler/CPU speed). Best case = most favourable input; Average = typical random input; Worst = most unfavourable input.
- **Auxiliary space:** extra memory used besides the input.
- **In-place:** needs only O(1) (or tiny) extra memory.
- **Stable:** equal elements keep their original relative order (matters when sorting records by one field after another).
- **Comparison-based:** decides order by comparing two elements. **Non-comparison:** uses the values themselves (counting, radix, bucket).
- **Online:** can sort data as it arrives. Only **Insertion Sort** is online.

### Time and space comparison table

| Algorithm | Best | Average | Worst | Aux. space | Stable? |
|---|---|---|---|---|---|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) stack (GfG's first table says O(n)) | No |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Shell Sort | O(n log n) | O(n log n) | O(n²) | O(1) | No |
| Counting Sort | O(n + k) | O(n + k) | O(n + k) | O(k) | Yes |
| Radix Sort | O(nk) | O(nk) | O(nk) | O(n + k) | Yes (if the digit sort is stable) |
| Bucket Sort | O(n + k) | O(n + k) | O(n²) | O(n) | Yes |

(n = number of elements, k = range of values / number of digits / number of buckets.) Bubble's best O(n) needs the "swapped" flag optimisation.

### How each algorithm works

**Bubble Sort** — repeatedly compare neighbours and swap if out of order; the largest "bubbles" to the end after each pass. n-1 passes.
Example [5, 1, 4, 2]:
```
Pass 1: 5 1 4 2 -> 1 5 4 2 -> 1 4 5 2 -> 1 4 2 5   (5 is in place)
Pass 2: 1 4 2 5 -> 1 2 4 5
Pass 3: no swaps -> sorted [1 2 4 5]
```

**Selection Sort** — find the minimum of the unsorted part and swap it to the front. Always O(n²) comparisons; at most n-1 swaps. **Not stable**: array 4a, 4b, 1, 3 -> the first swap moves 1 with 4a, so 4a ends up after 4b.
```
[64 25 12 22 11] -> [11 25 12 22 64] -> [11 12 25 22 64] -> [11 12 22 25 64]
```

**Insertion Sort** — take the next element and insert it into its correct place in the sorted left part (shifting bigger elements right). Great for **small or nearly sorted** data: O(n) when already sorted or when all elements are equal.
```
[12 11 13 5 6] -> [11 12 13 5 6] -> [11 12 13 5 6] -> [5 11 12 13 6] -> [5 6 11 12 13]
```

**Merge Sort** — divide and conquer: split the array into halves, sort each half recursively, **merge** the two sorted halves. Recurrence `T(n) = 2T(n/2) + O(n)` -> **O(n log n)** in every case; needs O(n) extra memory; stable. Good for linked lists and external (disk) sorting.

**Quick Sort** — choose a **pivot**, **partition** so smaller elements go left and larger go right, then sort both sides recursively. Recurrence `T(n) = T(k) + T(n-k-1) + cn`. Balanced partitions give **O(n log n)**; a bad pivot (already sorted input with first/last element as pivot) gives partitions of size 0 and n-1 -> **O(n²)**. In-place, usually the fastest in practice, not stable.

**Heap Sort** — build a max-heap (O(n)), then repeatedly swap the root (largest) with the last element and re-heapify: **O(n log n)** always, O(1) extra space, not stable.

**Shell Sort** — insertion sort on elements far apart (a gap sequence) that shrinks to 1; faster than plain insertion sort for medium data.

**Counting Sort** (non-comparison) — count how many times each value occurs in a count array of size k, then rebuild the output; O(n + k). Works for small integer ranges.
Example [2, 5, 3, 0, 2, 3, 0, 3]: counts for 0..5 = [2,0,2,3,0,1] -> output 0 0 2 2 3 3 3 5.

**Radix Sort** — sort digit by digit (least significant digit first) using a stable sort such as counting sort: O(nk), k = digits of the largest number.
Example [170, 45, 75, 90, 802, 24, 2, 66]: sort by units, tens, hundreds -> 2 24 45 66 75 90 170 802.

**Bucket Sort** — spread elements into buckets by value range, sort each bucket, concatenate. Good when input is uniformly distributed; worst case O(n²) if all elements land in one bucket.

### Lower bound
No comparison-based sort can beat **O(n log n)** in the worst case (proved using the decision-tree argument). Counting/Radix/Bucket sorts beat it because they do not compare pairs; they use extra knowledge about the data.

### When to use which
- **Nearly sorted / small data / online data:** Insertion Sort (O(n)).
- **Need guaranteed O(n log n) and stability:** Merge Sort (costs extra memory).
- **Need fast average speed, in-place:** Quick Sort.
- **Need guaranteed O(n log n) with O(1) extra space:** Heap Sort.
- **Small integer range:** Counting Sort. **Fixed-length keys (numbers, strings):** Radix Sort.
- **Unknown order:** Merge Sort is the safe choice.
- Already sorted input: Insertion and Bubble (with flag) give O(n) but Quick Sort (naive pivot) gives O(n²).

### In-place vs out-of-place; stable vs unstable
| Group | Algorithms |
|---|---|
| In-place (comparison) | Bubble, Insertion, Selection, Heap, Quick |
| Out-of-place | Merge (comparison); Counting, Bucket (non-comparison) |
| Stable | Bubble, Insertion, Merge, Counting, Bucket, (Radix) |
| Unstable | Selection, Quick, Heap, Shell |

### Worked mini-question
*Quick Sort where every partition is at least 1/5 : 4/5?* Recurrence `T(n) = T(n/5) + T(4n/5) + cn` -> it still solves to O(n log n), so the worst case is no longer O(n²).

![Merge sort on the array 70, 30, 50, 10: the array is divided into 70/30 and 50/10, then into single elements, then merged back into 30/70 and 10/50 and finally into the sorted array 10, 30, 50, 70](images/merge-sort-gfg.webp)

*Merge sort in one picture, and with it the reason for **O(n log n)**. The **Divide** half keeps halving the array until every piece is a single element — halving 4 elements takes 2 levels, halving n takes **log2 n levels**. The **Conquer & Merge** half then merges pairs back together in sorted order, and each full level touches all **n** elements once. n work per level times log n levels gives **O(n log n), in the best, average and worst case alike**. The cost is the scratch space used while merging: merge sort needs **O(n) extra memory**, unlike heap sort or quick sort. (Diagram: GeeksforGeeks, "Merge Sort".)*

### Common exam traps & quick MCQ facts
- Best-case **O(n)** -> Bubble (with flag) and **Insertion** sort.
- **Selection sort** is O(n²) even on sorted input.
- **Merge sort** worst case O(n log n), but needs **O(n)** extra space.
- **Quick sort** worst case **O(n²)** (sorted input, bad pivot); average O(n log n).
- **Heap sort** is in-place with guaranteed O(n log n).
- Stable: Bubble, Insertion, Merge, Counting. Unstable: Selection, Quick, Heap.
- Only **Insertion sort** is an online algorithm.
- Fewest swaps: **Selection sort** (at most n-1).
- Comparison sorts cannot beat **O(n log n)**.
- Counting sort O(n + k); Radix O(nk); Bucket worst O(n²).
- Bubble/Selection/Insertion need **n - 1 passes**.
- All-identical elements: **Insertion sort** is fastest (O(n)).

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"Time complexity of X sort"** — read from the table; always give best/average/worst.
- **"Show the steps of bubble/selection/insertion sort on this array"** — write the array after every pass as in the examples.
- **"Which sort is best for nearly sorted data / for stability / for worst-case guarantee?"** — Insertion / Merge / Merge or Heap.
- **"Why is Quick Sort O(n²) in the worst case?"** — unbalanced partitions (0 and n-1).
- **"Compare merge and quick sort"** — merge: stable, always O(n log n), O(n) space; quick: unstable, worst O(n²), in-place, faster in practice.

*Source (GfG): Time Complexities of all Sorting Algorithms, Analysis of different sorting techniques — https://www.geeksforgeeks.org/dsa/time-complexities-of-all-sorting-algorithms/, https://www.geeksforgeeks.org/dsa/analysis-of-different-sorting-techniques/. The per-algorithm step-by-step examples, the Merge/Heap/Shell descriptions and the lower-bound note are standard textbook material added by me (not from GfG).*

## Searching Algorithms (Linear Search, Binary Search) (0, 0)

**Searching** means finding out whether a target value (the **key**) exists in a collection, and if yes, **where** (its index). The two classic array searches are **Linear Search** and **Binary Search**.

**Analogy:** Finding a name in a messy pile of papers means checking every paper (linear). Finding a word in a dictionary means opening the middle, deciding "before or after", and repeating (binary).

### Linear Search (Sequential Search)

- Start at the **first** element and check each element one by one until the key is found or the list ends.
- Works on **any** array — sorted or unsorted; also works on linked lists.
- Return the index if found, else **-1**.

```python
def search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1
```
Line by line: loop over every index; if the element equals the target return that index; after the loop (no match) return -1.

| Case | Comparisons | Time |
|---|---|---|
| Best | 1 (key is first) | O(1) |
| Average | about n/2 | O(n) |
| Worst | n (key last or absent) | O(n) |

Space: **O(1)**.

**Worked example:** search 7 in [4, 9, 7, 1] -> compare with 4, 9, 7 -> found at index 2 after **3 comparisons**.

### Binary Search (Half-interval Search)

**Pre-conditions:** (1) the data must be **sorted**, and (2) any element must be reachable in constant time (**random access**, i.e. an array, not a linked list).

Steps:
1. Set `low = 0`, `high = n - 1`.
2. Compute `mid = low + (high - low) / 2` (this form avoids integer overflow; `(low + high)/2` is the plain version).
3. If `arr[mid] == key` -> found.
4. If `arr[mid] < key` -> search the **right** half: `low = mid + 1`.
5. If `arr[mid] > key` -> search the **left** half: `high = mid - 1`.
6. Repeat while `low <= high`; if the range becomes empty -> not found (-1).

**Iterative (O(1) space):**
```python
def binarySearch(arr, x):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == x:
            return mid
        elif arr[mid] < x:
            low = mid + 1
        else:
            high = mid - 1
    return -1
```

**Recursive (O(log n) stack space):**
```python
def binarySearch(arr, low, high, x):
    if high >= low:
        mid = low + (high - low) // 2
        if arr[mid] == x:
            return mid
        elif arr[mid] > x:
            return binarySearch(arr, low, mid - 1, x)
        else:
            return binarySearch(arr, mid + 1, high, x)
    return -1
```

**Worked example 1 — search 23 in [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]** (indices 0-9):
```
low=0 high=9  mid=4 -> 16 < 23 -> low=5
low=5 high=9  mid=7 -> 56 > 23 -> high=6
low=5 high=6  mid=5 -> 23 == 23 -> FOUND at index 5   (3 comparisons)
```

**Worked example 2 — search 7 in [1, 3, 5, 9, 11] (not present):**
```
low=0 high=4 mid=2 -> 5 < 7  -> low=3
low=3 high=4 mid=3 -> 9 > 7  -> high=2
low=3 > high=2 -> stop -> return -1
```

### Why binary search is so fast

Each comparison **throws away half** of the remaining elements: n -> n/2 -> n/4 -> ... -> 1. The number of halvings is about log2 n.
- n = 1,000 -> about **10** comparisons (2^10 = 1024).
- n = 1,000,000 -> about **20** comparisons (2^20 is about 1.05 million).
- n = 1,000,000,000 -> about **30** comparisons.
- Maximum comparisons = floor(log2 n) + 1.
Linear search could need all 1,000,000.

| Case | Binary search time |
|---|---|
| Best | O(1) (key at the first middle) |
| Average | O(log n) |
| Worst | O(log n) |
| Space (iterative / recursive) | O(1) / O(log n) |

### Linear vs Binary Search

| Point | Linear Search | Binary Search |
|---|---|---|
| Data must be sorted? | **No** | **Yes** |
| Other names | Sequential search | Half-interval search |
| Time (worst) | O(n) | O(log n) |
| Comparison used | Equality (=) | Ordering (<, >, =) |
| Data structure | Array, linked list, any | Needs random access (array) |
| Complexity of code | Simplest | Slightly more logic |
| Extra space | O(1) | O(1) iterative |
| Best for | Unsorted or very small data | Large sorted data |

If data is unsorted and you will search many times, sort it once (O(n log n)) and then use binary search. For a single search on unsorted data, linear search is cheaper than sorting first.

### Applications of binary search
Dictionary / phone-book lookup, database indexing (B-trees), `git bisect` bug finding, IP routing lookups, finding first/last occurrence, square root of an integer, searching in rotated sorted arrays, and "binary search on the answer" optimisation problems.

### Other searching methods (for MCQ)
- **Jump search** O(sqrt n), **interpolation search** O(log log n) for uniform data, **exponential search** — all need sorted data (not from GfG's two pages above; standard textbook facts).
- Searching a BST: O(log n) average, O(n) worst; hashing: O(1) average.

![The sorted array 2, 5, 8, 12, 16, 23, 38, 56, 72, 91 at indexes 0 to 9, with the key 23 to be found](images/binary-search-steps-gfg.webp)

![Step 1: low = 0, high = 9, mid = 4 holding 16; the key 23 is greater than 16, so the search space moves to the right half](images/binary-search-step1-gfg.webp)

![Step 2: low = 5, high = 9, mid = 7 holding 56; the key 23 is less than 56, so the search space moves to the left half](images/binary-search-step2-gfg.webp)

*Binary search traced on a **sorted** array of 10 elements looking for 23. Step 1 takes `mid = (0 + 9) / 2 = 4`, compares 23 with `arr[4] = 16`, and because 23 is bigger **throws away indexes 0-4 in one comparison**. Step 2 takes `mid = (5 + 9) / 2 = 7`, compares 23 with 56, and because 23 is smaller throws away 7-9. Each comparison halves what is left, so the worst case is **log2 n comparisons = O(log n)** — about 11 for 1024 elements, against 1024 for a linear scan. Two conditions make this possible and are the usual exam trap: the data must be **sorted**, and access must be **random (O(1) indexing)**, which a linked list cannot give. (Diagrams: GeeksforGeeks, "Binary Search".)*

### Common exam traps & quick MCQ facts
- Binary search needs **sorted** data and **random access**.
- Binary search worst-case time = **O(log n)**; linear = **O(n)**.
- Best case of both = **O(1)**.
- `mid = low + (high - low)/2` avoids overflow.
- Binary search on a **linked list** is not efficient (no O(1) access to the middle).
- Recursive binary search uses **O(log n)** stack space; iterative uses **O(1)**.
- For n = 1024 elements binary search needs at most **11** comparisons (log2 1024 + 1).
- Linear search average comparisons about **n/2**.
- Linear search = "sequential search"; Binary = "half-interval / logarithmic search".
- Binary search is an example of **divide and conquer / decrease and conquer**.
- For unsorted data, binary search gives wrong results.

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"Difference between linear and binary search"** — use the comparison table.
- **"Time complexity of binary search"** — O(log n) worst, O(1) best.
- **"How many comparisons to find X in this sorted array?"** — trace low/mid/high as in the worked examples.
- **"Why does binary search need sorted data?"** — because a comparison with mid tells which half cannot contain the key only when order is known.
- **"Write the algorithm / code for binary search"** — give the iterative code above with line comments.

*Source (GfG): Linear Search vs Binary Search, Binary Search — https://www.geeksforgeeks.org/dsa/linear-search-vs-binary-search/, https://www.geeksforgeeks.org/dsa/binary-search/. The two traced examples and the comparisons-count table are my own working; jump/interpolation/exponential search facts are textbook knowledge (not from GfG).*

## Array & Sparse Matrix (0, 0)

An **Array** is the simplest linear data structure: it stores items of the **same type** at **contiguous (side-by-side) memory locations**, and every item is reached instantly by its **index**. A **Sparse Matrix** is a special 2-D array in which **most elements are zero**, so we store only the non-zero ones.

**Analogy:** an array is a row of numbered lockers — you jump straight to locker 7. A sparse matrix is a huge seating chart of a stadium where only a few seats are taken; writing down only the taken seats is much shorter than listing every empty one.

### Array basics

- Fixed size (in C/C++/Java arrays). Index usually starts at **0**.
- **Random access in O(1)**: the address of element `i` is computed directly.
```
Address of A[i]   = Base + i x w                      (w = size of one element in bytes)
```
For a 2-D array `A[m][n]`:
```
Row-major    : Address of A[i][j] = Base + (i x n + j) x w      (C, C++, Java)
Column-major : Address of A[i][j] = Base + (j x m + i) x w      (Fortran, MATLAB)
```
**Example:** `int A[3][4]`, base = 1000, w = 4. Row-major address of A[2][1] = 1000 + (2x4 + 1) x 4 = 1000 + 36 = **1036**. Column-major = 1000 + (1x3 + 2) x 4 = **1020**.

| Operation | Time |
|---|---|
| Access by index | O(1) |
| Search (unsorted) | O(n) |
| Search (sorted, binary search) | O(log n) |
| Insert / delete at the end | O(1) |
| Insert / delete in the middle or front | O(n) (elements must be shifted) |

**Advantages:** O(1) random access; cache-friendly (contiguous memory gives locality of reference); simple; base for stacks, queues, deques, hash tables, graphs.
**Disadvantages:** fixed size; costly middle insert/delete; wasted memory if declared too big; needs a contiguous block.

**Array vs Linked list:** array = random access, fixed size, contiguous; linked list = sequential access only, dynamic size, extra memory for pointers, O(1) insert once the position is known.

### What is a sparse matrix?

A matrix of m rows and n columns has m x n values. If **most of them are 0** it is called **sparse**. Example (4 x 5, only 6 non-zero values):
```
0 0 3 0 4
0 0 5 7 0
0 0 0 0 0
0 2 6 0 0
```
(A matrix with mostly non-zero values is called **dense**.)

**Why not store it as a normal 2-D array?**
- **Storage:** zeros waste memory (the example stores 20 numbers but only 6 matter; for a 1000 x 1000 matrix with 2000 non-zeros, a normal array stores 1,000,000 values).
- **Computation:** loops over the whole matrix waste time multiplying/adding zeros; visiting only non-zero elements is faster.

### Sparse-matrix representations

The core idea: store each non-zero element as a **triplet (Row, Column, Value)**.

**1. Array (triplet) representation** — a 2-D array with **three rows** (Row, Column, Value) and one column per non-zero element. For the matrix above:
```
Row    : 0 0 1 1 3 3
Column : 2 4 2 3 1 2
Value  : 3 4 5 7 2 6
```
Reading column by column: (0,2,3), (0,4,4), (1,2,5), (1,3,7), (3,1,2), (3,2,6). Many books add a **header triplet** (rows, columns, number of non-zeros) = (4, 5, 6) as the first entry.
Storage: **3 x NNZ** numbers (NNZ = number of non-zero elements).

```python
sparse = [[0,0,3,0,4],[0,0,5,7,0],[0,0,0,0,0],[0,2,6,0,0]]
size = sum(1 for r in sparse for v in r if v != 0)      # count non-zeros
compact = [[0]*size for _ in range(3)]                   # 3 rows: row, col, value
k = 0
for i in range(4):
    for j in range(5):
        if sparse[i][j] != 0:
            compact[0][k] = i
            compact[1][k] = j
            compact[2][k] = sparse[i][j]
            k += 1
```
Time O(N x M) to scan the matrix once.

**2. Linked-list representation** — each node has **four fields: Row, Column, Value, Next**. Only non-zero elements get nodes. Extra space O(K), K = number of non-zero elements; easy to insert/delete elements.

**3. CSR (Compressed Sparse Row)** — three arrays: `values[NNZ]`, `col_index[NNZ]`, and `row_ptr[rows + 1]` (where each row starts). Memory about **2 x NNZ + rows + 1** instead of 3 x NNZ. Very common in scientific computing.

**4. Other forms:** dictionary (key = (row, col)), list of lists (one list per row of its non-zero columns).

### When is the triplet form actually smaller?
Triplet stores 3 x NNZ numbers vs m x n for the plain array. It saves memory only when `3 x NNZ < m x n`, i.e. NNZ < (m x n)/3.
**Example:** the 4 x 5 matrix above: plain = 20, triplet = 3 x 6 = 18 -> small saving. A 100 x 100 matrix with 50 non-zeros: plain 10,000 vs triplet 150 -> huge saving.

### Operations on triplet form
- **Transpose:** swap the Row and Column entries of every triplet (then re-sort by new row).
- **Addition / multiplication:** work only with matching (row, column) triplets, skipping all zeros.

### Where sparse matrices appear
Adjacency matrices of large sparse graphs (social networks), scientific/engineering simulations (finite-element), machine-learning feature matrices (one-hot encoded text), image processing, search-engine term-document matrices.

![A 4 by 4 matrix with mostly zeros is converted into a triplet table with three rows labelled Row, Column and Value holding the six non-zero entries](images/sparse-matrix-triplet-gfg.png)

*The matrix on the left has **16 cells but only 6 non-zero values** — that is what makes it **sparse**. The table on the right is the **triplet (Row, Column, Value)** form: read it column by column and the first entry says "row 0, column 2, value 3". Storing it this way costs **3 x K numbers for K non-zeros (here 3 x 6 = 18)** instead of **N x M (here 16)** — so the saving only appears when the zeros really dominate, which is the point of the one-third rule. Building the triplet form means scanning every cell once, **O(N x M)**. (Diagram: GeeksforGeeks, "Sparse Matrix and its representations".)*

### Common exam traps & quick MCQ facts
- Array elements are stored in **contiguous** memory, accessed in **O(1)**.
- Array insert/delete in the middle = **O(n)**.
- Row-major (C) address = Base + (i x n + j) x w.
- Sparse matrix = **most elements are zero**.
- Triplet = **(Row, Column, Value)**; array form uses **3 rows** (or 3 columns).
- Linked-list node for a sparse matrix has **4 fields**: row, column, value, next.
- Scanning the matrix to build the compact form costs **O(N x M)**.
- Linked-list form uses **O(K)** space for K non-zeros.
- CSR needs about 2 x NNZ + rows + 1 numbers.
- Sparse array: the non-zero elements need not have contiguous indexes.
- Example from GfG: [[0,0,7,0],[1,0,0,0],[2,0,5,0],[0,8,0,4]] -> rows 0,1,2,2,3,3; columns 2,0,0,2,1,3; values 7,1,2,5,8,4.

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"What is a sparse matrix? Why special storage?"** — definition + memory/time reasons above.
- **"Represent this matrix in triplet form"** — list (row, col, value) of every non-zero in row-major order; optionally add the header (rows, cols, nnz).
- **"Array vs linked list representation of a sparse matrix"** — array: simple, 3 x NNZ, hard to insert; linked list: 4 fields per node, flexible, extra pointer memory.
- **"Address of A[i][j]"** — use the row-/column-major formula with the numeric example.

*Source (GfG): Sparse Matrix and its representations, What is meant by Sparse Array?, Array Data Structure — https://www.geeksforgeeks.org/dsa/sparse-matrix-representation/, https://www.geeksforgeeks.org/dsa/what-is-meant-by-sparse-array/, https://www.geeksforgeeks.org/dsa/array-data-structure-guide/. Address formulas, CSR layout (as in the earlier note), operation costs and the saving-threshold example are standard textbook facts / my own working (not from GfG).*

## Disjoint Set (Union-Find) (0, 0)

A **Disjoint Set** (also called **Union-Find** or **Merge-Find**) data structure keeps a collection of elements split into **non-overlapping groups (sets)**. Two sets are *disjoint* if they have **no element in common**. It answers one question extremely fast: **"Are these two elements in the same group?"** and lets you **merge** two groups.

**Analogy:** friend circles. If a is a friend of b and b is a friend of d, then {a, b, d} is one circle. If c-f and c-i are friends, {c, f, i} is another. Each circle has one **leader (representative)**. Two people are in the same circle exactly when they have the same leader.

### Core operations

| Operation | What it does |
|---|---|
| **MakeSet(x)** | Create a new set containing only x (x is its own leader) |
| **Find(x)** | Return the **representative** (root) of the set containing x |
| **Union(x, y)** | Merge the sets of x and y into one set (does nothing if already together) |
| **Membership check** | `Find(x) == Find(y)` -> same set |

### How it is stored

- A **Parent array**: `parent[i]` = the parent of element i.
- Each set is a **tree** (a "virtual tree"); the **root** is the representative.
- A root points to itself: **`Parent[i] = i`** means i is the representative.
- Initially every element is its own set: `parent[i] = i` for all i.

### Basic (naive) code

```python
class UnionFind:
    def __init__(self, size):
        self.parent = list(range(size))     # everybody is their own leader

    def find(self, i):
        if self.parent[i] == i:             # i is a root -> representative
            return i
        return self.find(self.parent[i])    # climb up

    def unite(self, i, j):
        irep = self.find(i)                 # leader of i's set
        jrep = self.find(j)                 # leader of j's set
        self.parent[irep] = jrep            # attach one tree under the other

uf = UnionFind(5)
uf.unite(1, 2)
uf.unite(3, 4)
print(uf.find(1) == uf.find(2))   # True  ("Are 1 and 2 in the same set? Yes")
```

**Worked example (trace):** 5 elements 0..4, `parent = [0,1,2,3,4]`.
```
unite(1,2): find(1)=1, find(2)=2 -> parent[1]=2      parent = [0,2,2,3,4]
unite(3,4): find(3)=3, find(4)=4 -> parent[3]=4      parent = [0,2,2,4,4]
unite(1,4): find(1)=2 (1->2), find(4)=4 -> parent[2]=4   parent = [0,2,4,4,4]
find(1): 1 -> 2 -> 4 (root 4)       so 1 and 3 are in the same set (both reach 4)
```
Sets now: {0} and {1,2,3,4}.

**Problem with the naive version:** repeated unions can build a tall, skewed tree (like a linked list), making `find` take **O(n)**.

### Optimizations

**1. Path Compression** — during `find(x)`, make every node on the path point **directly to the root**. Later finds on these nodes are one step.
```python
def find(self, i):
    if self.parent[i] != i:
        self.parent[i] = self.find(self.parent[i])   # compress
    return self.parent[i]
```
Example: chain 1 -> 2 -> 4 (root). After `find(1)`: parent[1] = 4 directly.

**2. Union by Rank / Size** — when merging, attach the **smaller (shorter) tree under the root of the larger (taller) one**; the new height only grows when two trees of equal rank are merged. This keeps trees shallow (height O(log n)).

With **both** optimizations, each operation takes **amortized O(alpha(n))** time, where alpha is the **inverse Ackermann function** — it grows so slowly that for any practical input (alpha(n) <= 4 for n up to astronomically large) it is effectively **constant**.

| Version | Find | Union |
|---|---|---|
| Naive | O(n) worst | O(n) worst (needs two finds) |
| Union by rank only | O(log n) | O(log n) |
| Path compression + union by rank | amortized O(alpha(n)) | amortized O(alpha(n)) |

### Applications
1. **Kruskal's Minimum Spanning Tree** — before adding an edge (u, v), check `Find(u) != Find(v)`; if equal, the edge would make a **cycle**, so skip it.
2. **Cycle detection in an undirected graph.**
3. **Job sequencing problem.**
4. Finding connected components / "are two nodes connected?" in networks and image processing.
5. Tarjan's offline **Lowest Common Ancestor**, finding nodes between two vertices in an acyclic graph.
6. Other: grouping accounts/emails, counting islands, social-network friend groups.

**Mini Kruskal example:** edges (A-B, 1), (B-C, 2), (A-C, 3). Take A-B: union. Take B-C: union. Take A-C: Find(A) == Find(C) -> cycle -> reject. MST = A-B, B-C, weight 3.

### Disjoint Set vs other ways to answer "same group?"
- **BFS/DFS** for each query is O(V + E) every time. **Union-Find** is almost O(1) per query and handles edges arriving one by one (**dynamic connectivity** with only additions).
- Union-Find cannot easily **split** a set (no "delete edge").

![Step 3, after union(1,2): elements 0, 1 and 2 are linked in one circled set while element 3 stands alone as its own set](images/disjoint-set-two-sets-gfg.webp)

![Step 4, after union(2,3): all four elements 0, 1, 2 and 3 are linked inside a single circled set](images/disjoint-set-union-gfg.webp)

*In the first picture there are **two disjoint sets** — {0, 1, 2} and {3} — and no element appears in both, which is what "disjoint" means. Each set is stored as a **tree whose root is the set's representative**, the node satisfying `Parent[i] = i`. **Find(x)** walks up to that root, and two elements are in the same set exactly when **Find returns the same representative**. The second picture is `union(2, 3)`: one root is simply attached under the other, merging the two trees into one set. The chain shape you see here is the naive worst case (**Find becomes O(n)**); **union by rank** keeps the tree flat and **path compression** reattaches nodes straight to the root, bringing both operations down to an almost constant **O(alpha(n))**. (Diagrams: GeeksforGeeks, "Introduction to Disjoint Set (Union-Find)".)*
Two trees = two sets, each identified by its own representative (root).

### Common exam traps & quick MCQ facts
- Representative (root) satisfies **Parent[i] = i**.
- Two operations: **Find** and **Union**.
- Optimizations: **Path compression** and **Union by rank/size**.
- Optimized time = **amortized O(alpha(n))** (inverse Ackermann) ~ constant.
- Naive worst-case Find = **O(n)** (skewed tree).
- Main use: **Kruskal's MST** and **cycle detection** in undirected graphs.
- Sets are **disjoint** = no common element.
- Same set <=> **same representative**.
- Initial state: n sets, each of size 1.
- Union-Find supports **merging**, not splitting.
- Data structure used: **array + tree (forest)**.

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"What is Union-Find / disjoint set? Operations?"** — definition + Find/Union/MakeSet.
- **"Show the parent array after these unions"** — follow the trace style above (find both roots, link one to the other).
- **"How do we make Find faster?"** — path compression + union by rank -> O(alpha(n)).
- **"Where is it used?"** — Kruskal's MST, cycle detection, connectivity.
- **"Time complexity"** — naive O(n); optimized amortized O(alpha(n)).

*Source (GfG): Introduction to Disjoint Set (Union-Find Data Structure), Disjoint Set Data Structures — https://www.geeksforgeeks.org/dsa/introduction-to-disjoint-set-data-structure-or-union-find-algorithm/, https://www.geeksforgeeks.org/dsa/disjoint-set-data-structures/. The optimization code, complexity table, traced examples and the mini Kruskal example are standard textbook material / my own working (not from GfG).*

## Red-Black Tree (0, 0)

A **Red-Black Tree (RB Tree)** is a **self-balancing Binary Search Tree** in which every node carries one extra bit: a **colour, red or black**. By following a few colouring rules, the tree keeps its height at **O(log n)**, so search, insert and delete all take **O(log n)** in the worst case (a plain BST can take O(n)).

**Idea in one line:** instead of measuring heights like AVL, an RB tree uses colours to stop any path from becoming more than **twice as long** as another.

### The five properties (memorise these)

1. Every node is **red or black**.
2. The **root is always black**.
3. **No two red nodes are adjacent** — a red node cannot have a red parent or red child.
4. **Black-height rule:** every path from a node down to any of its descendant NIL leaves contains the **same number of black nodes**.
5. All **NIL (empty) leaves are black**.

Consequences (inferred properties):
- Black-height >= h/2 where h = tree height, so the **longest path <= 2 x shortest path**.
- Height **h <= 2 log2(n + 1)** for n nodes.
- Search, insert, delete = **O(log n)**.

### Operations

**Search** — same as BST: equal -> found; smaller -> go left; larger -> go right. O(log n).

**Rotations** (keep BST order, O(1)):
- **Left rotation:** the right child becomes the parent.
- **Right rotation:** the left child becomes the parent.

**Insertion** — insert like a BST, colour the new node **RED**, then fix any violation (only rule 2 or rule 3 can break). Look at the **uncle** (the parent's sibling):

| Case | Uncle colour | Fix |
|---|---|---|
| 1 | **Red** | **Recolour**: parent and uncle -> black, grandparent -> red; repeat the check at the grandparent |
| 2 | **Black**, "triangle" (new node is an inner child, e.g. left-right) | **Rotate the parent** to turn it into a straight line (case 3) |
| 3 | **Black**, "line" (new node is an outer child, e.g. left-left) | **Rotate the grandparent** and swap the colours of parent and grandparent |

Finally, make the root black.

**Deletion** — remove as in a BST; if a black node is removed a "double black" problem appears, solved by looking at the sibling:
- Sibling **red** -> rotate and recolour (then sibling becomes black).
- Sibling **black with two black children** -> recolour the sibling red and push the problem up.
- Sibling **black with a red child** -> rotate and recolour.
Deletion is the hardest part of RB trees.

### Worked example — insert 10, 20, 30, 15
```
Insert 10 : root -> colour BLACK                10(B)
Insert 20 : new node RED, parent black, OK        10(B)
                                                      \
                                                      20(R)
Insert 30 : red child of red parent 20, uncle = NIL (black), a straight line (right-right)
            -> case 3: LEFT rotate at 10, recolour
                                  20(B)
                                 /     \
                               10(R)   30(R)
Insert 15 : goes to the right of 10; parent 10 is RED and uncle 30 is RED -> case 1: recolour
            10 -> B, 30 -> B, 20 -> R, then root 20 -> B
                                  20(B)
                                 /     \
                               10(B)   30(B)
                                  \
                                  15(R)
```
Black-height check: root-to-NIL paths each contain 2 black nodes (20, 10 or 30) — rule 4 holds.

### Red-Black Tree vs AVL Tree

| Point | Red-Black Tree | AVL Tree |
|---|---|---|
| Balancing | Looser (height up to ~2 log n) | Stricter (height up to ~1.44 log n) |
| Extra info per node | 1 colour bit | Height / balance factor |
| Search | Slightly slower | Faster (shorter tree) |
| Insert / delete | **Faster** (fewer rotations; at most 2 rotations on insert, 3 on delete) | Slower (more rotations) |
| Best for | Frequent insert/delete | Read-heavy, rarely changing data |
| Implementation | Complex edge cases | Easier to understand |
| Used in | C++ STL `map`/`set`, Java `TreeMap`/`TreeSet`, Linux kernel | Databases / read-only lookup structures |

### Advantages / Disadvantages

| Advantages | Disadvantages |
|---|---|
| Guaranteed O(log n) worst case | More complicated rules and edge cases (usually use a library) |
| Low rebalancing overhead on updates | Slower lookups than AVL (slightly taller) |
| Works for maps, sets, priority queues | Not ideal for disk storage (use B-Trees) |
| Dynamic: handles insert/delete well | Skip lists can do better under heavy concurrency |

### Applications
- **C++ STL map/set**, **Java TreeMap/TreeSet**.
- **Linux kernel** (process scheduling — the CFS scheduler, virtual memory areas).
- File-system indexing (XFS, Ext4), network routing and packet filtering.
- Database indexing, key-value stores, graph algorithms like Dijkstra and Prim (ordered structures).
- Compiler symbol tables; functional-programming data structures (related to **2-4 trees**).

![Two valid red-black trees side by side, each with root 8 and children 7 and 6 ending in NIL leaves; in the left tree all nodes are black, in the right tree the two children are red](images/redblack-valid-gfg.webp)

*Both trees are **valid**, and comparing them shows why. In both the **root 8 is black** and the **NIL leaves are black** — those two rules are never optional. In the right-hand tree the children 7 and 6 are **red, but no red node has a red parent or a red child**, so the no-adjacent-reds rule holds. And count the black nodes on every root-to-NIL path: in the left tree it is 3 on each path, in the right tree 2 on each path — equal within a tree, which is the **equal black-height rule**. Those three rules together force the longest path to be at most **twice** the shortest, giving **O(log n)** search, insert and delete. (Diagram: GeeksforGeeks, "Introduction to Red-Black Tree".)*

### Common exam traps & quick MCQ facts
- Root is **always black**.
- **No two adjacent reds.**
- Every root-to-leaf path has the **same number of black nodes**.
- NIL leaves are **black**.
- A new node is inserted as **red**.
- Longest path <= **2 x** shortest path; height <= **2 log2(n + 1)**.
- Insertion fix-up uses the **uncle's colour**: red -> recolour; black -> rotate.
- RB tree = looser balance than AVL, **faster insert/delete**, slower search.
- Java **TreeMap** and C++ **map/set** use RB trees.
- Search/insert/delete = **O(log n)**.
- A rotation takes **O(1)**.
- Smallest RB tree: a single black node (root).

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"State the properties of a Red-Black tree"** — the five rules above.
- **"RB tree vs AVL tree"** — use the comparison table.
- **"Insert these keys into an RB tree"** — insert red; check uncle; recolour or rotate; make root black (follow the worked example).
- **"Where are RB trees used?"** — STL map/set, Java TreeMap, Linux kernel scheduler.
- **"Height of an RB tree?"** — at most 2 log2(n + 1).

*Source (GfG): Introduction to Red-Black Tree, Applications, Advantages and Disadvantages of Red-Black Tree — https://www.geeksforgeeks.org/dsa/introduction-to-red-black-tree/, https://www.geeksforgeeks.org/dsa/applications-advantages-and-disadvantages-of-red-black-tree/. The insertion trace, the rotation-count limits (at most 2 on insert, 3 on delete) and the Linux CFS note are my own working / textbook facts (not from GfG).*

## Segment Tree (Range Queries) (0, 0)

A **Segment Tree** is a tree built on top of an array that stores information about **intervals (segments)** of the array. It lets you answer **range queries** ("sum / minimum / maximum / GCD of elements from index L to R") in **O(log n)** and also **update** an element in **O(log n)**.

**Analogy:** a company hierarchy of totals. The CEO knows the total sales of everyone; each manager knows the total of their team; employees know their own. To get the total of a few neighbouring employees you ask only a few managers instead of adding every employee.

### Why not a plain array or prefix sums?

| Approach | Range query | Point update |
|---|---|---|
| Plain array (loop from L to R) | O(n) | O(1) |
| Prefix-sum array | O(1) | O(n) (rebuild) |
| **Segment tree** | **O(log n)** | **O(log n)** |

Segment tree is the **balanced choice** when there are many queries **and** many updates.

### Which operations does it support?
Any **associative (binary) operation**: sum, min, max, GCD, LCM, XOR, AND, OR, count of zeros, frequency, etc. You must choose (1) what each node stores and (2) the **merge** rule that combines two children into the parent (e.g., `parent = left + right` for sums, `min(left, right)` for minimum).

### Structure (divide and conquer)

- The **root** represents the whole array [0 .. n-1] and stores the answer for the full range.
- Each node splits its range into two halves: [L .. mid] (left child) and [mid+1 .. R] (right child), with `mid = (L + R) / 2`.
- **Leaf nodes** = single array elements. **Internal nodes** = merged value of all leaves beneath.
- The tree is stored in an **array**. For a node at index `i` (0-indexed array storage):
```
left child  at index 2*i + 1
right child at index 2*i + 2
parent      at index (i - 1) / 2
```
(1-indexed implementations, such as GfG's C++ code, use children `2*node` and `2*node + 1`.)

**Example — array [1, 4, 5, 9, 10, 12] (range-sum tree):**
```
                      [0-5]=41
                    /          \
             [0-2]=10          [3-5]=31
             /      \          /      \
        [0-1]=5    [2]=5    [3-4]=19   [5]=12
        /    \              /    \
     [0]=1  [1]=4        [3]=9  [4]=10
```
Check: 1+4 = 5; 5+5 = 10; 9+10 = 19; 19+12 = 31; 10+31 = 41.

### Operations

**1. Build — O(n).** Start from the leaves and fill parents with the merge rule, recursively.
```cpp
void build(int node, int L, int R) {
    if (L == R) { ST[node] = A[L]; }
    else {
        int mid = (L + R) / 2;
        build(2*node, L, mid);
        build(2*node + 1, mid + 1, R);
        ST[node] = ST[2*node] + ST[2*node + 1];   // merge
    }
}
```

**2. Range query — O(log n).**
- If the node's range lies **completely inside** [l, r] -> return its stored value.
- If it is **completely outside** -> return the neutral element (0 for sum).
- Otherwise (partial overlap) -> query both children and merge the answers.
```cpp
int query(int node, int tl, int tr, int l, int r) {
    if (r < tl || tr < l) return 0;            // no overlap
    if (l <= tl && tr <= r) return ST[node];   // full overlap
    int tm = (tl + tr) / 2;                    // partial overlap
    return query(2*node, tl, tm, l, r) + query(2*node + 1, tm + 1, tr, l, r);
}
```
At most about two nodes per level are visited, hence O(log n).

**3. Point update — O(log n).** Go down to the leaf of index `idx`, change it, then recompute every ancestor while returning (only the leaf-to-root path is affected).

**Worked example (GfG):** A = {0, 1, 3, 5, -2, 3}, n = 6.
- Sum of range 0-4 = 0 + 1 + 3 + 5 + (-2) = **7**.
- Update: add 100 to index 1 -> A = {0, 101, 3, 5, -2, 3}.
- Sum of range 1-3 = 101 + 3 + 5 = **109**.

### Complexity

```
Build            : O(n)         - one-time cost to build the whole tree
Range Query      : O(log n)     - combine a small number of segments
                   that exactly cover the query range
Point Update     : O(log n)     - update the leaf, then update every
                   ancestor up to the root
Space            : O(n), array of size about 4n is allocated
```
**Why 4n?** A perfect binary tree with 2^x leaves has 2^(x+1) - 1 nodes. If n is not a power of two, round up to the next power of two (up to about 2n leaves), giving about 4n nodes in the worst case.

### Lazy propagation (range updates)

To **update a whole range** (e.g., "add 5 to every element from index 2 to 7") without touching every leaf, keep an extra array `lazy[]` of the same size:
- `lazy[i] = 0` -> nothing pending at node i.
- `lazy[i] != 0` -> node i's value still needs `lazy[i]` added (times the segment length for sums), and its children have not been told yet.
- When a node fully lies inside the update range, update **only that node**, store the pending value in the **lazy** slot of its children, and stop. Push the pending value down **only when a later query or update must go below that node**.
Result: range update and range query both stay **O(log n)**.
GfG example output: sum in range = 15, after range update = 45.

### Advantages and disadvantages

| Advantages | Disadvantages |
|---|---|
| Queries (sum/min/max/GCD) in O(log n) | Implementation is intricate (especially lazy propagation, 2-D) |
| Updates in O(log n) (range updates with lazy) | O(log n) is slower than a **Fenwick tree (BIT)** for simple prefix sums |
| Very flexible — many operations with one design | Memory about 4n |

### Applications
Range minimum/maximum/sum queries, interval scheduling, statistics over ranges (variance, percentiles), counting primes in a subarray, image processing (segmenting by colour/texture), computational geometry, competitive programming.

![A sum segment tree for the array {0, 1, 3, 5, -2, 3}: the root covers 0 to 5 with sum 10, its children cover 0 to 2 with sum 4 and 3 to 5 with sum 6, and the leaves hold the individual array elements](images/segment-tree-gfg.jpg)

*A **sum segment tree** over the array A = {0, 1, 3, 5, -2, 3}. Every node stores **a range and the answer for that range**: the **leaves are the single array elements**, and every **internal node is just the merge (here, the sum) of its two children** — 4 + 6 = 10 at the root. A query like "sum of 0 to 2" is answered by one node, 4, instead of adding three numbers; any range breaks into at most **O(log n)** such nodes, and updating one element only changes the **O(log n) nodes on its path to the root**. Swap the merge operation for min, max, GCD or XOR and the same tree works — it only needs the operation to be **associative**. (Diagram: GeeksforGeeks, "Introduction to Segment Trees".)*

### Common exam traps & quick MCQ facts
- Used for **range queries with updates**.
- Build **O(n)**; query **O(log n)**; update **O(log n)**.
- Leaves = array elements; internal nodes = merged result of children.
- 0-indexed array storage: children **2i+1** and **2i+2**; parent **(i-1)/2**.
- Array size to allocate: about **4n**.
- Needs an **associative** operation (sum, min, max, GCD, XOR...).
- **Lazy propagation** = delayed range updates.
- A segment tree is a **binary tree** (each node splits its range in two).
- Height = **ceil(log2 n)**.
- Fenwick tree is simpler/smaller but supports fewer operations.

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"What is a segment tree? Where is it used?"** — definition, range queries + updates, applications.
- **"Time complexity of build/query/update"** — O(n), O(log n), O(log n).
- **"Draw the segment tree for this array"** — split ranges in halves, fill sums from leaves up (see the [1,4,5,9,10,12] example).
- **"Why use it instead of prefix sums?"** — prefix sums make updates O(n); segment tree balances both.
- **"What is lazy propagation?"** — pending-update trick for range updates.

*Source (GfG): Segment Tree - Data Structure, Introduction to Segment Trees — https://www.geeksforgeeks.org/dsa/segment-tree-data-structure/, https://www.geeksforgeeks.org/dsa/introduction-to-segment-trees-2/. The drawn tree for [1,4,5,9,10,12], the comparison table with prefix sums and the height formula are my own working (not from GfG).*
