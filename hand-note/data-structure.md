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

A **tree** is a hierarchical, non-linear data structure that organizes data in a parent-child relationship. It consists of **nodes** connected by **edges** — the topmost node is the **root**, and every other node has exactly one parent and zero or more children.

### Key properties

- A tree with **N nodes always has exactly N − 1 edges**.
- There is exactly **one path** between any two nodes in a tree — this is what makes it different from a general graph, which can have cycles and multiple paths.
- A node with no children is called a **leaf**; the **height** of a tree is the number of edges on the longest path from root to a leaf, and the **depth** of a node is its distance (in edges) from the root.

### Types of trees

```
General tree    : a node can have ANY number of children (no fixed limit)
Binary tree     : each node has AT MOST TWO children — left child and right
                  child
Ternary tree    : each node has at most THREE children (left, mid, right)
N-ary tree      : generalization where each node has at most N children
Binary Search
Tree (BST)      : a binary tree where left subtree values < node < right
                  subtree values (see the separate BST topic)
```

### Types of binary trees (by shape)

```
Full binary tree      : every node has either 0 or 2 children (never 1)
Complete binary tree   : every level is completely filled except possibly
                       the last, which is filled left to right
Perfect binary tree      : all internal nodes have 2 children AND all
                       leaves are at the same level
Balanced binary tree       : height of left and right subtrees of every
                       node differs by at most a small constant (e.g. 1)
Degenerate/skewed tree      : every parent has only one child — behaves
                       like a linked list, worst case for BST operations
```

### Tree traversals

Traversal means visiting every node exactly once, in a defined order.
```
Pre-order  (Root, Left, Right)  : used to create a copy of the tree, or to
                                  get a prefix expression from an
                                  expression tree
In-order   (Left, Root, Right)   : on a BST, this visits nodes in SORTED
                                  order — the most important traversal
                                  for a BST
Post-order (Left, Right, Root)    : used to delete a tree (children before
                                  parent), or to get a postfix expression
Level-order (BFS, level by level)  : implemented using a QUEUE, visits the
                                  tree level by level, top to bottom
```

```mermaid
flowchart TD
    R[Root] --> A[Node A]
    R --> B[Node B]
    A --> C["Leaf (no children)"]
    A --> D["Leaf (no children)"]
    B --> E["Leaf (no children)"]
```
A tree with N nodes always has exactly N − 1 edges, and there is exactly one path between the root and any other node.

*Source (GfG): Introduction to Tree Data Structure, Types of Trees in Data Structures — https://www.geeksforgeeks.org/dsa/introduction-to-tree-data-structure/, https://www.geeksforgeeks.org/dsa/types-of-trees-in-data-structures/*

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

A **Stack** is a linear data structure that follows **LIFO — Last In, First Out** order: the element inserted last is the one that comes out first, like a stack of plates.

### Basic operations

```
push(x)  : insert element x on TOP of the stack               — O(1)
pop()    : remove and return the TOP element                  — O(1)
peek()/top() : return the top element WITHOUT removing it      — O(1)
isEmpty() : check whether the stack has any elements           — O(1)
```
All four basic stack operations run in **constant time O(1)**, because work only ever happens at the top.

### Applications of stack

```
Function call management  : the call stack pushes a function's state when
                            it is CALLED, and pops it when it RETURNS —
                            this is how recursion works
Expression evaluation      : postfix/prefix expression evaluation, and
                            infix-to-postfix/prefix CONVERSION, both use
                            a stack to hold operators/operands
Bracket matching             : checking that every '(' '{' '[' has a
                            matching closing bracket, in the right order
Undo/Redo                     : text editors and image editors (e.g.
                            Photoshop) use a stack to store past states
Backtracking algorithms         : maze solving, Tower of Hanoi
String reversal                  : popping every character off a stack
                            reverses the string
Browser history                   : the "back" button pattern
```

### Infix, Prefix and Postfix expression conversion

```
Infix    :  A + B          (operator BETWEEN operands — how humans write)
Prefix   :  + A B          (operator BEFORE operands, aka Polish notation)
Postfix  :  A B +          (operator AFTER operands, aka Reverse Polish)
```
- Converting infix → postfix uses a stack to hold operators, popping them out based on **precedence and associativity** whenever a lower-precedence operator or a closing bracket is seen.
- Evaluating a **postfix** expression: scan left to right, push operands; when an operator is seen, pop two operands, apply the operator, and push the result back.

### Stack vs Queue

| Point | Stack | Queue |
|---|---|---|
| Order | LIFO — Last In First Out | FIFO — First In First Out |
| Insertion/removal end | Both at the SAME end (top) | Insertion at REAR, removal at FRONT |
| Real-life example | Stack of plates | A queue/line of people waiting |
| Key operations | push, pop, peek | enqueue, dequeue |

```mermaid
flowchart TD
    subgraph Stack [Stack - LIFO]
    S3[Top: C] --> S2[B] --> S1[A]
    end
    subgraph Queue [Queue - FIFO]
    Q1[Front: A] --> Q2[B] --> Q3[Rear: C]
    end
```
A stack's push/pop both happen at the same end (the top), while a queue's enqueue and dequeue happen at opposite ends (rear and front) — this single difference is the root of every LIFO vs FIFO behaviour difference between them.

*Source (GfG): Stack Data Structure, Applications of Stack, Basic Operations in Stack Data Structure — https://www.geeksforgeeks.org/dsa/stack-data-structure/, https://www.geeksforgeeks.org/dsa/applications-advantages-and-disadvantages-of-stack/*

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

A **Linked List** is a linear data structure where elements ("nodes") are **not stored in contiguous memory**. Each node stores its data plus a **pointer/link** to the next node, so the list is held together by these links rather than by memory position.

### Node structure and key advantage

```
Node = [ data | next-pointer ]
```
- **Dynamic size**: memory is allocated/de-allocated at run time as nodes are inserted/deleted — there is no fixed capacity to declare up front, unlike an array.
- **Easy insertion/deletion**: no need to shift other elements — only a few pointers need to be updated, which is O(1) once you have a reference to the position.
- **No random access**: to reach the k-th node you must walk the list from the head — O(n) access, unlike an array's O(1) indexed access.

### Types of linked lists

```
Singly linked list    : each node points to the NEXT node only; traversal
                        is possible in ONE direction only
Doubly linked list      : each node has TWO pointers — next AND previous —
                        so the list can be traversed in BOTH directions,
                        at the cost of extra memory per node
Circular linked list      : the LAST node points back to the FIRST node
                        instead of NULL, forming a circle — useful for
                        round-robin scheduling, playlists on loop
```

### Array vs Linked List

| Point | Array | Linked List |
|---|---|---|
| Memory layout | Contiguous | Scattered, linked via pointers |
| Size | Fixed at creation (static) | Dynamic — grows/shrinks at run time |
| Access | Random access, O(1) by index | Sequential access only, O(n) |
| Insertion/deletion (middle) | O(n) — needs shifting elements | O(1) once position is known — no shifting |
| Extra memory | None | One (or two) pointer(s) per node |
| Cache performance | Better (contiguous memory) | Worse (nodes scattered in memory) |

```mermaid
flowchart LR
    H[Head] --> N1["Node A | next"] --> N2["Node B | next"] --> N3["Node C | next"] --> NULL[NULL]
```
The core trade-off is: arrays give fast O(1) indexed access but expensive O(n) middle insertion/deletion, while linked lists give cheap O(1) insertion/deletion (once positioned) but only slow O(n) sequential access.

*Source (GfG): Linked List Data Structure, Types of Linked List — https://www.geeksforgeeks.org/dsa/linked-list-data-structure/, https://www.geeksforgeeks.org/dsa/types-of-linked-list/*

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

A **data structure** is a way of organizing and storing data so it can be used efficiently. Choosing the right data structure for a problem directly affects how fast a program runs and how much memory it uses.

### Linear vs Non-linear data structures

```
Linear data structure     : elements are arranged SEQUENTIALLY, each
                           attached to its previous and next element —
                           can be traversed in a SINGLE run
                           examples: Array, Stack, Queue, Linked List
Non-linear data structure   : elements are NOT arranged sequentially —
                           cannot be traversed in a single run, data may
                           branch into multiple paths
                           examples: Tree, Graph
```
- Linear structures are **easier to implement** because computer memory itself is arranged linearly.
- Non-linear structures generally **use memory more efficiently** for representing hierarchical or networked relationships, but are harder to implement and traverse.

### Broad classification of data structures

```
Primitive data structures    : basic types built into the language —
                              int, float, char, boolean, pointer
Non-primitive data structures  : built from primitive types —
                              split further into Linear and Non-linear
                              (above)
```

### Static vs Dynamic data structures

| Point | Static | Dynamic |
|---|---|---|
| Size | Fixed at compile/creation time | Can grow or shrink at run time |
| Example | Array | Linked List |
| Memory allocation | Usually on the stack, contiguous | Usually on the heap, as needed |

### Abstract Data Types (ADT)

An **ADT** defines *what* operations a data structure supports (e.g. push/pop for a stack), without specifying *how* they are implemented internally — the implementation (array-based or linked-list-based) is hidden from the user. Stack, Queue, and List are all classic examples of ADTs.

```mermaid
flowchart TD
    DS[Data Structures] --> L[Linear]
    DS --> NL[Non-linear]
    L --> Arr[Array]
    L --> St[Stack]
    L --> Qu[Queue]
    L --> LL[Linked List]
    NL --> Tr[Tree]
    NL --> Gr[Graph]
```
Linear structures can be walked through in one single run while non-linear structures cannot — this single distinction is why trees/graphs need recursive or queue-based traversal algorithms that arrays, stacks and queues never need.

*Source (GfG): What is Data Structure? Types, Classifications and Applications, Difference between Linear and Non-linear Data Structures — https://www.geeksforgeeks.org/dsa/what-is-data-structure-types-classifications-and-applications/, https://www.geeksforgeeks.org/dsa/difference-between-linear-and-non-linear-data-structures/*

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

A **Binary Search Tree (BST)** is a binary tree with one extra ordering rule at every node, which is what makes searching fast.

### The BST property

```
For every node N:
    all values in N's LEFT subtree   <  N's value
    all values in N's RIGHT subtree  >  N's value
```
This rule holds **recursively** for every subtree, not just at the root — which is exactly what makes an in-order traversal of a BST visit nodes in sorted order.

### Basic operations

```
Search(key)  : compare key with root; if smaller go LEFT, if larger go
              RIGHT, if equal FOUND — repeat until found or a NULL
              subtree is reached
Insert(key)  : search for where key WOULD be found; insert it there as a
              new leaf
Delete(key)  : three cases —
    1) node is a LEAF            -> just remove it
    2) node has ONE child         -> replace node with that child
    3) node has TWO children       -> replace node's value with its
                                    INORDER SUCCESSOR (smallest value in
                                    right subtree), then delete that
                                    successor node
```

### Time complexity

| Operation | Average (balanced BST) | Worst case (skewed BST) |
|---|---|---|
| Search | O(log n) | O(n) |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |

The worst case happens when the BST becomes a **skewed tree** (essentially a linked list) — for example, inserting already-sorted data one by one into a plain BST. This is exactly the motivation for **self-balancing** BSTs like AVL trees (see Group B).

```mermaid
flowchart TD
    N50((50)) --> N30((30))
    N50 --> N70((70))
    N30 --> N20((20))
    N30 --> N40((40))
    N70 --> N60((60))
    N70 --> N80((80))
```
An in-order traversal of the tree above visits 20, 30, 40, 50, 60, 70, 80 — already sorted — which is the direct consequence of the BST left-less/right-greater property.

*Source (GfG): Binary Search Tree - Data Structure, Introduction to Binary Search Tree — https://www.geeksforgeeks.org/dsa/binary-search-tree-data-structure/, https://www.geeksforgeeks.org/dsa/introduction-to-binary-search-tree/*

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

A **Heap** is a special, complete binary tree used to efficiently implement a **Priority Queue** — a queue where each element has a priority, and the element with the highest priority is served first, not the one that arrived first.

### Min-Heap vs Max-Heap

```
Min-Heap  : the key at the ROOT is the MINIMUM among all keys in the
            heap — every parent is <= its children
Max-Heap  : the key at the ROOT is the MAXIMUM among all keys in the
            heap — every parent is >= its children
```
A heap is always a **complete binary tree** (every level filled except possibly the last, filled left to right), which is exactly what lets it be stored efficiently in a plain array with no pointers needed.

### Array representation

```
For a node at array index i (0-indexed):
    left child  is at index  2*i + 1
    right child is at index  2*i + 2
    parent      is at index  (i - 1) / 2
```

### Key operations

```
insert(x)     : add x at the end (next free slot), then "bubble up"
               (swap with parent) until the heap property is restored
               — O(log n)
extractMin/Max() : remove the root (the min/max), move the LAST element
               to the root, then "heapify down" (swap with the smaller/
               larger child) until the heap property is restored
               — O(log n)
peek()          : return the root without removing it — O(1)
```

### Priority Queue implementation choice

| Implementation | Insert | Get highest priority | Notes |
|---|---|---|---|
| Unsorted array | O(1) | O(n) — must scan all | Fast insert, slow extract |
| Sorted array | O(n) — must shift | O(1) | Slow insert, fast extract |
| Heap (Binary Heap) | O(log n) | O(log n) (extract) / O(1) (peek) | Best balance — the standard choice |

### Applications

Heaps power **Dijkstra's shortest path**, **Prim's Minimum Spanning Tree** algorithm, and **Huffman coding** for data compression — anywhere the algorithm repeatedly needs "give me the smallest/largest remaining item."

```mermaid
flowchart TD
    R((10)) --> L((15))
    R --> Ri((20))
    L --> LL((30))
    L --> LR((17))
```
This is a valid Min-Heap: every parent's value is less than or equal to both of its children's values, but note it is NOT a BST — 20 and 15 have no left/right ordering relationship with each other, only the parent-child relationship matters.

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

A **Queue** is a linear data structure that follows **FIFO — First In, First Out** order: the element inserted first is the one that comes out first, like people standing in a line.

### Basic operations

```
enqueue(x)  : insert x at the REAR of the queue                — O(1)
dequeue()   : remove and return the element at the FRONT        — O(1)
getFront()  : return the front element without removing it       — O(1)
getRear()   : return the rear element without removing it         — O(1)
isEmpty()    : check whether the queue has any elements            — O(1)
```

### Types of queues

```
Simple/Linear queue  : insertion only at REAR, deletion only at FRONT —
                       a plain array-based queue wastes the freed-up
                       front slots as elements are dequeued
Circular queue         : the array wraps around — the REAR pointer
                       reuses the empty slots left behind at the front,
                       avoiding the linear queue's wasted space
Deque (Double-Ended
Queue)                    : insertion AND deletion are allowed at BOTH
                       ends (front and rear)
Priority queue              : each element has a PRIORITY; dequeue always
                       removes the highest-priority element rather than
                       strictly the one that arrived first (usually
                       implemented with a Heap — see the Heap topic)
```

### Applications

```
CPU/Disk scheduling      : processes waiting for the CPU are queued
Handling of interrupts     : requests are serviced in the order received
Breadth-First Search (BFS)   : BFS on a tree/graph uses a queue to visit
                            nodes level by level
Printer/task spooling          : print jobs served in the order submitted
Call center phone systems        : callers served in arrival order
```

```mermaid
flowchart LR
    subgraph Linear Queue
    F["Front"] --> A --> B --> C --> R["Rear"]
    end
```
A queue's two ends have fixed roles — insertion only happens at the rear and removal only at the front — which is the opposite of a stack, where both operations happen at the same end.

### Implementing a Queue using two Stacks

A Queue (FIFO) can be built entirely out of two Stacks (LIFO), even though the two orderings are opposites — the trick is that **pouring one stack into another reverses the order**, turning LIFO back into FIFO. Call the two stacks `inStack` (holds arrivals) and `outStack` (holds departures).
```
enqueue(x) : always just push x onto inStack                    — O(1)
dequeue()  : if outStack is empty, pour every element of inStack
             into outStack one by one (this reverses their order),
             then pop from outStack
             if outStack already has elements, just pop directly
             from it — never pour mid-way, or the order breaks
```
**Why pouring fixes the order:** the oldest element was pushed onto `inStack` first, so it sits at the very *bottom* of `inStack`. Popping everything off `inStack` and pushing it onto `outStack` reverses that order, so the oldest element ends up on *top* of `outStack` — exactly where a queue needs it, ready to be dequeued first.
```
enqueue 1, 3, 5:              dequeue (pour once):
|5|                            | |     -> pop 1 first (oldest, FIFO)
|3|              pour          | |3|
|1|    ------->                | |5|
inStack                     outStack (order reversed)
```
- **Amortised cost:** `enqueue` is always O(1). A single `dequeue` can cost O(n) in the worst case (a full pour), but each element is only ever poured **once** in its lifetime — so averaged over many operations, `dequeue` is also **O(1) amortised**.
- The minimum number of stacks needed to implement a queue this way is **two**.

*Source (GfG): Queue Data Structure, Different Types of Queues and its Applications, Implement Queue using Stacks — https://www.geeksforgeeks.org/dsa/queue-data-structure/, https://www.geeksforgeeks.org/dsa/different-types-of-queues-and-its-applications/, https://www.geeksforgeeks.org/dsa/queue-using-stacks/*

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

**Hashing** maps a key to an array index using a **hash function**, giving average O(1) insert/search/delete — far faster than a linear scan. A **hash table** is the array that stores the data at those computed indices.

### Hash function and collisions

```
hash(key) -> index in the array (the "bucket")
```
A **collision** happens when the hash function produces the **same index for two different keys**. Since the array has a fixed, finite size but keys can be arbitrary, collisions are unavoidable in general — so every practical hash table needs a collision-resolution strategy.

### Collision resolution techniques

```
Separate Chaining        : each array cell (bucket) holds a LINKED LIST
                          of all keys that hashed to it — simple, but
                          needs extra memory outside the table itself
Open Addressing            : ALL elements are stored inside the hash
                          table array itself, no extra structure —
                          on a collision, a "probing" sequence finds the
                          next free slot:
    Linear Probing            : check the NEXT slot (i+1, i+2, ...) —
                              best cache performance but suffers from
                              CLUSTERING (collisions bunch up together)
    Quadratic Probing           : check i+1², i+2², i+3² ... — spreads
                              out more than linear probing, less
                              clustering
    Double Hashing                : uses a SECOND hash function to decide
                              the step size — gives the most uniform
                              distribution, avoids clustering almost
                              entirely
```

### Complexity

| Operation | Average case | Worst case |
|---|---|---|
| Insert | O(1) | O(n) — all keys collide into one chain/slot |
| Search | O(1) | O(n) |
| Delete | O(1) | O(n) |

The worst case only happens with a poorly-chosen hash function that sends many keys to the same bucket — a **good hash function** distributes keys uniformly across the table, keeping real-world performance close to O(1).

```mermaid
flowchart LR
    K1["Key: 'cat'"] -->|hash| B2["Bucket 2"]
    K2["Key: 'dog'"] -->|hash| B5["Bucket 5"]
    K3["Key: 'ant'"] -->|hash, collides with cat| B2
    B2 --> Chain["Chain: cat -> ant"]
```
A hash table trades the guaranteed O(log n) of a balanced BST for a much faster *average* O(1) — but only as long as collisions stay rare, which is entirely a function of the hash function's quality and the table's load factor.

*Source (GfG): Collision Resolution Techniques, Hash Table Data Structure — https://www.geeksforgeeks.org/dsa/collision-resolution-techniques/, https://www.geeksforgeeks.org/dsa/hash-table-data-structure/*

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
