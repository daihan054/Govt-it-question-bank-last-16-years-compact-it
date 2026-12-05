<!-- TOC START -->
**Table of Contents** — 8 subtopics · 300 questions

- [Tree & Binary Search Tree (79)](#tree--binary-search-tree-79)
- [Stack & Queue (78)](#stack--queue-78)
- [Data Structure Basics (47)](#data-structure-basics-47)
  - [Core Data Structure Concepts (46)](#core-data-structure-concepts-46)
  - [Off-topic / Misplaced Content (1)](#off-topic--misplaced-content-1)
- [Linked List (32)](#linked-list-32)
- [Hashing & Hash Tables (23)](#hashing--hash-tables-23)
- [Graphs & Graph Theory (17)](#graphs--graph-theory-17)
- [Data Structures & Algorithms (12)](#data-structures--algorithms-12)
  - [Core Data Structures & Algorithms Concepts (11)](#core-data-structures--algorithms-concepts-11)
  - [Off-topic / Misplaced Content (1)](#off-topic--misplaced-content-1)
- [Priority Queue & Heap (12)](#priority-queue--heap-12)

<!-- TOC END -->

---

## Tree & Binary Search Tree (79)

1. **Suppose the numbers 7, 5, 1, 8, 3, 6, 0, 9, 4, 2 are inserted in that order into an initially empty binary search tree. The binary search tree uses the usual ordering on natural numbers. What is the in-order traversal sequence of the resultant tree?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Ofc(IT) - 2024 nipu bhai mcq 123]*  
   (a) 9 8 6 4 2 3 0 1 5 7  
   (b) 0 2 4 3 1 6 5 9 8 7  
   (c) 7 5 1 0 3 2 4 6 8 9  
   (d) 0 1 2 3 4 5 6 7 8 9

   answer: d — 0 1 2 3 4 5 6 7 8 9  
   explanation: In-order traversal of any binary search tree always produces the keys in ascending order, whatever the insertion sequence.

2. **A binary search tree is constructed by inserting the numbers, 60 25 72 15 30 68 13 18 in order. The number of nodes in the left sub tree is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 8

   answer: b — 5  
   explanation: With 60 as root the values smaller than it are 25, 15, 30, 13 and 18 — five nodes in the left subtree.

3. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  
   explanation: A full binary tree with 11 nodes has 5 internal nodes; chaining them one per level makes the tree as tall as possible, giving height 5.

4. **Level order traversal of a rooted tree can be done by starting from root and performing-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) Deep search  
   (b) Root search  
   (c) Depth first search  
   (d) Breadth first search

   answer: d — Breadth first search  
   explanation: Level order visits every node of one depth before moving deeper, which is BFS using a queue.

5. **Which data structure is suitable to represent hierarchical relationship between elements?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) Stack  
   b) Queue  
   c) List  
   d) Tree

   answer: d — Tree  
   explanation: A tree's parent-child links directly represent a hierarchy.

6. **How many children does a binary tree have?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) 2  
   b) 0  
   c) 0 or 1 or 2  
   d) Any number of children

   answer: c — 0 or 1 or 2  
   explanation: In a binary tree each node may have no child, one child or at most two children.

7. **A B* tree can contain a maximum of 7 pointers in a node. What is the minimum number keys in leaves?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) 6  
   b) 3  
   c) 4  
   d) 7

   answer: b — 3  
   explanation: With a maximum of 7 pointers the order is 7, so each node holds at most 6 keys and at least ceil(7/2)-1 = 3.

8. **In a complete k-ary tree, every internal node has exactly k children. The number of leaves in such a tree with n internal nodes is-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) (n-1)k+1  
   (b) nk  
   (c) n(k-1)  
   (d) n(k-1)+1

   answer: d — n(k-1)+1  
   explanation: The n internal nodes have nk children in total, and n of those are themselves internal, so the leaves number nk - n + 1 = n(k-1)+1.

9. **Access time of the symbolic table will be logarithmic if it is implemented by-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*  
   (a) Linear list  
   (b) Search tree  
   (c) Hash table  
   (d) Self organization list

   answer: b — Search tree  
   explanation: A balanced search tree halves the search space at each level, giving O(log n) access; a linear list is O(n) and a hash table is O(1).

10. **What is the minimum node for binary tree?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** For a binary tree, max node = [2^{\text{h}} + 1] and min node = [2\text{h} + 1].

   answer: For height h, maximum nodes = 2^(h+1) - 1 and minimum nodes = h + 1  
   explanation: A perfect tree fills every level, while the minimum case is a single chain with one node per level.

11. **The Post-order traversal of a binary tree is 8, 9, 6, 7, 4, 5, 2, 3, 1, The In-order traversal of the same tree is 8, 6, 9, 4, 7, 2, 5, 1, 3. What is the height of the above binary tree?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)]*  
   a. 2  
   b. 3  
   c. 4  
   d. 1

   answer: c — 4  
   explanation: Rebuilding from the traversals gives the chain 1 → 2 → 4 → 6 → 8, so the deepest node sits at level 4.

12. **The pre order traversal of binary tree is 40, 20, 10, 30, 60, 50, 70. Which one of the is the post-order traversal of the tree?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 174 (ET: N/A)]*  
   a) 10,20,30,40,50,60,70  
   b) 10,30,20,50,70,60,40  
   c) 40,20,60,10,30,50,70  
   d) 70,50,60,30,10,20,40

   answer: b — 10,30,20,50,70,60,40  
   explanation: The preorder shows 40 as root with {20,10,30} on the left and {60,50,70} on the right; post-order visits left, right, then root.

13. **Suppose we have a Binary Search Tree where each node has an integer value. Which of the following tree traversal techniques can give us a sorted list (in ascending order) of those integers?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 180 (ET: N/A)]*  
   a) Pre-order traversal  
   b) In-order traversal  
   c) Post-order traversal  
   d) BFS traversal

   answer: b — In-order traversal  
   explanation: In-order on a BST visits left subtree, node, right subtree, which yields the keys in ascending order.

14. **If we represent a binary tree using array, what will be the children of node “n”-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*  
   a) 2n & 2n+1  
   b) 2n & 2-n  
   c) (n+1)2  
   d) 2n & 2n-1

   answer: a — 2n & 2n+1  
   explanation: With 1-based array indexing the children of node n sit at 2n and 2n+1, and the parent at n/2.

15. **In which tree structure left to right subtree height differs not more than 1?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Binary tree  
   b) BST  
   c) AVL tree  
   d) Binary Heap

   answer: c — AVL tree  
   explanation: An AVL tree keeps the balance factor of every node within -1 to +1 and rotates whenever an insertion or deletion breaks that.

16. **Maximum how many nodes can be placed in a binary Tree of N levels?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
   a) 2^N  
   b) 2^N - 1  
   c) 2^{N-1} - 1  
   d) N^2

   answer: b — 2^N - 1  
   explanation: Level i holds at most 2^(i-1) nodes, and summing over N levels gives 2^N - 1.

17. **Max-Heap data structure এর সবচেয়ে বড় নম্বরটি কোথায় থাকে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) Leaf  
   B) Internal node  
   C) Root  
   D) Outside

   answer: C — Root  
   explanation: In a max-heap every parent is at least as large as its children, so the largest value ends up at the root.

18. **Complete Binary tree যার height n, তার মধ্যে node কতটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) n  
   B) 2^n  
   C) 2^{n-1}  
   D) 2^{n+1}-1

   answer: D — 2^{n+1}-1  
   explanation: A tree of height n has n+1 levels, and a full tree holds 1+2+4+...+2ⁿ = 2^(n+1) - 1 nodes.

19. **Binary Search Tree-এর Time complexity কত?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) O(n)  
   B) O(n \log n)  
   C) O(\log n)  
   D) O(n^2)

   answer: C — O(log n)  
   explanation: Search, insert and delete each follow one root-to-leaf path, which is O(log n) in a balanced BST.

20. **Which of the following is false about a binary search tree?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) The left child is always lesser than its parent  
   B) The right child is always greater than its parent  
   C) The left and right subtrees should also be binary search trees  
   D) In order sequence gives decreasing order of elements

   answer: D — In order sequence gives decreasing order of elements  
   explanation: In-order traversal of a BST gives increasing order, not decreasing, so this statement is false.

21. **Which of the following is not an advantage of trees?** *[nipu bhai mcq 111]*  
   (a) Hierarchical structure  
   (b) Faster search  
   (c) Router algorithms  
   (d) Undo/Redo operations in a notepad

   answer: d — Undo/Redo operations in a notepad

22. **A binary tree T has n leaf nodes. The number of nodes of degree 2 in T is** *[nipu bhai mcq 113]*  
   (a) log₂n  
   (b) n − 1  
   (c) n  
   (d) 2ⁿ

   answer: b — n − 1

23. **Complete Binary tree height n তার মধ্যে node কতটি?** *[BPSC-AP-2020 nipu bhai mcq 114]*  
   (a) n  
   (b) 2ⁿ  
   (c) 2ⁿ⁻¹  
   (d) 2ⁿ⁺¹ − 1

   answer: d — 2ⁿ⁺¹ − 1

24. **Which of the following statements is false?** *[nipu bhai mcq 114]*  
   (a) A tree with n nodes has (n − 1) edges.  
   (b) A labeled rooted binary tree can be uniquely constructed given its post order and preorder traversal results.  
   (c) A complete binary tree with n internal nodes has (n + 1) leaves.  
   (d) The maximum number of nodes in a binary tree of height h is (2ʰ⁺¹ − 1).

   answer: b — A labeled rooted binary tree can be uniquely constructed given its post order and preorder traversal results.

25. **In tree construction, which one will be suitable and efficient data structure?** *[nipu bhai mcq 116]*  
   (a) array  
   (b) linked list  
   (c) stack  
   (d) queue

   answer: b — linked list

26. **How many children does a binary tree have?** *[nipu bhai mcq 116]*  
   (a) 2  
   (b) any number of children  
   (c) 0 or 1 or 2  
   (d) 0 or 1

   answer: c — 0 or 1 or 2

27. **Can a tree stored in an array using either one of inorder or post order or pre order traversals be again reformed?** *[nipu bhai mcq 116]*  
   (a) Yes just traverse through the array and form the tree  
   (b) No we need one more traversal to form a tree  
   (c) No in case of sparse trees  
   (d) Yes by using both inorder and array elements

   answer: b — No we need one more traversal to form a tree

28. **In the balanced binary tree in the figure given below, how many nodes will become unbalanced when a node is inserted as a child of the node "g"?** *[nipu bhai mcq 117]*  
   (a) 1  
   (b) 3  
   (c) 7  
   (d) 8

   answer: b — 3

29. **Which of the following sequences denotes the post order traversal sequence of the tree of above question?** *[nipu bhai mcq 117]*  
   (a) fegcbdba  
   (b) gcbdafe  
   (c) gcdbfea  
   (d) fedgcba

   answer: c — gcdbfea

30. **A binary search tree is generated by inserting in order of the following integers: 50, 15, 62, 5, 20, 58, 91, 3, 8, 37, 60, 24. The number of nodes in the left subtree and right subtree of the root respectively is** *[nipu bhai mcq 117]*  
   (a) (4, 7)  
   (b) (7, 4)  
   (c) (8, 3)  
   (d) (3, 8)

   answer: b — (7, 4)

31. **A binary search tree contains the values 1, 2, 3, 4, 5, 6, 7, 8. The tree is traversed in pre-order and the values are printed out. Which of the following sequences is a valid output?** *[nipu bhai mcq 117]*  
   (a) 53124786  
   (b) 53126487  
   (c) 53241678  
   (d) None of these

   answer: d — None of these

32. **A complete n-ary tree is one in which every node has 0 or n sons. If x is the number of internal nodes of a complete n-ary tree, the number of leaves in it is given by** *[nipu bhai mcq 118]*  
   (a) x(n − 1) + 1  
   (b) xn − 1  
   (c) xn + 1  
   (d) x(n + 1)

   answer: a — x(n − 1) + 1

33. **Consider the following nested representation of binary trees: (X Y Z) indicates Y and Z are the left and right subtrees, respectively, of node X. Note that Y and Z may be NULL, or further nested. Which of the following represents a valid binary tree?** *[nipu bhai mcq 118]*  
   (a) (1 2 (4 5 6 7))  
   (b) (1 ((2 3 4) 5 6) 7)  
   (c) (1 (2 (3 4)) (5 (6 7))  
   (d) (1(2 3 NULL) (4 5))

   answer: c — (1 (2 (3 4)) (5 (6 7))

34. **Let LASTPOST, LASTIN and LASTPRE denote the last vertex visited in a post order, in order and preorder traversal. Respectively, of a complete binary tree. Which of the following is always true?** *[nipu bhai mcq 118]*  
   (a) LASTIN = LASTPOST  
   (b) LASTIN = LASTPRE  
   (c) LASTPRE = LASTPOST  
   (d) None of the above

   answer: b — LASTIN = LASTPRE

35. **The number of leaf nodes in a rooted tree of n nodes, with each node having 0 or 3 children is** *[nipu bhai mcq 118]*  
   (a) n/2  
   (b) (n-1)/2  
   (c) (n+1)/2  
   (d) ceil((2n+1)/3)

   answer: d — ceil((2n+1)/3)

36. **Let T(n) be the number of different binary search trees on n distinct elements. Then T(n)= Σ T(k − 1) T(x), where x is** *[nipu bhai mcq 119]*  
   (a) n − k + 1  
   (b) n − k  
   (c) n − k − 1  
   (d) n − k − 2

   answer: b — n − k

37. **A data structure is required for storing a set of integers such that each of the following operations can be done in O(logn) time, where n is the number of elements in the set.** *[nipu bhai mcq 119]*  
   1. Deletion of the smallest element.

   2. Insertion of an element if it is not already present in the set.

   Which of the following data structures can be used for this purpose?

   (a) A heap can be used but not a balanced binary search tree  
   (b) A balanced binary search tree can be used but not a heap  
   (c) Both balanced binary search tree and heap can be used  
   (d) Neither balanced binary search tree nor heap. can be used

   answer: b — A balanced binary search tree can be used but not a heap

38. **The following numbers are inserted into an empty binary search tree in the given order: 10, 1, 3, 5, 15, 12, 16. What is the height of the binary search tree (the height is the maximum distance of a leaf node from the root)?** *[nipu bhai mcq 119]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 6

   answer: b — 3

39. **Which traversal of a Binary Search Tree (BST) visits the nodes in ascending order?** *[SO IT-2026 nipu bhai mcq 122]*  
   (a) Preorder Traversal  
   (b) Preorder Inorder  
   (c) Level-order Traversal  
   (d) Inorder Traversal

   answer: d — Inorder Traversal

40. **Which traversal method is used to visit nodes in a tree?** *[SO IT-2026 nipu bhai mcq 122]*  
   (a) Deque  
   (b) BFS  
   (c) Queue  
   (d) Stack

   answer: b — BFS

41. **Given a binary tree with root 10, left subtree rooted at 5, and right subtree rooted at 15, which of the following is the post-order traversal?** *[SO-IT-25 (22 based) nipu bhai mcq 122]*  
   (a) 10, 5, 15  
   (b) 5, 15, 10  
   (c) 15, 5, 10  
   (d) 5, 10, 15

   answer: b — 5, 15, 10

42. **Which of the following represents the post-order traversal of a binary tree?** *[SO-IT-25 (22 based) nipu bhai mcq 122]*  
   (a) 2, 3, 4, 7, 8, 10, 13, 15, 18  
   (b) 2, 4, 8, 7, 3, 15, 18, 13, 10  
   (c) 10,3, 2, 7, 4, 8, 13, 18, 15  
   (d) 10, 3, 13, 2, 7, 18, 4, 8, 15

   answer: b — 2, 4, 8, 7, 3, 15, 18, 13, 10

43. **A binary search tree is constructed by inserting the numbers, 60 25 72 15 30 68 13 18 in order. The number of nodes in the left sub tree is —** *[Combined Ofc(IT) -2024 nipu bhai mcq 123]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 8

   answer: b — 5

44. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be —** *[Combined Ofc(IT) - 2024 nipu bhai mcq 123]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3

45. **Level order traversal of a rooted tree can be done by starting from the root and performing** *[nipu bhai mcq 127]*  
   (a) Preorder traversal  
   (b) Inorder traversal  
   (c) Depth first search  
   (d) Breadth first search

   answer: d — Breadth first search

46. **The maximum number of nodes in a binary tree of height $h$ is:** *[nipu bhai mcq 127]*  
   (a) $2^h - 1$  
   (b) $2^{h+1} - 1$  
   (c) $h^2 - 1$  
   (d) None of these

   answer: b — $2^{h+1} - 1$

47. **In a full binary tree, every non-leaf node has:** *[nipu bhai mcq 127]*  
   (a) Only left child  
   (b) Only right child  
   (c) Either 0 or 2 children  
   (d) Exactly 3 children

   answer: c — Either 0 or 2 children

48. **The numbers 1, 2,..., n are inserted in a binary search tree in some order. In the resulting tree, the right subtree of the root contains p nodes. The first number to be inserted in the tree must be** *[nipu bhai mcq 127]*  
   (a) p  
   (b) p+1  
   (c) n - p  
   (d) n – p + 1

   answer: c — n - p

49. **A binary search tree contains the numbers 1,2, 3, 4, 5, 6, 7, 8. When the tree is traversed in preorder and the values in each node printed out, the sequence of values obtained is 5, 3, 1, 2, 4, 6, 8, 7. If the tree is traversed in post order, the sequence obtained would be** *[nipu bhai mcq 128]*  
   (a) 8, 7, 6, 5, 4, 3, 2, 1  
   (b) 1, 2, 3, 4, 8, 7, 6, 5  
   (c) 2, 1, 4, 3, 6, 7, 8, 5  
   (d) 2, 1, 4, 3, 7, 8, 6,5

   answer: d — 2, 1, 4, 3, 7, 8, 6,5

50. **How many distinct binary search trees can be created out of 4 distinct keys?** *[nipu bhai mcq 128]*  
   (a) 5  
   (b) 14  
   (c) 24  
   (d) 35

   answer: b — 14

51. **In a complete k-ary, every internal node has exactly k children. The number of leaves in such a tree with n internal nodes is** *[nipu bhai mcq 128]*  
   (a) n k  
   (b) (n – 1) k + 1  
   (c) n(k – 1) + 1  
   (d) n(k – 1)

   answer: c — n(k – 1) + 1

52. **In a binary tree, the number of internal nodes of degree 1 is 5, and the number of internal nodes of degree 2 is 10. The number of leaf nodes in the binary tree is** *[nipu bhai mcq 128]*  
   (a) 10  
   (b) 11  
   (c) 12  
   (d) 15

   answer: b — 11

53. **The inorder and preorder traversal of a binary tree are "dbeafcg" and "abdecfg" respectively. The postorder traversal of the binary tree is** *[nipu bhai mcq 128]*  
   (a) debfgca  
   (b) edbgfca  
   (c) edbfgca  
   (d) defgbca

   answer: a — debfgca

54. **How many distinct BSTS can be constructed with 3 distinct keys?** *[nipu bhai mcq 128]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 9

   answer: b — 5

55. **What is the maximum height of any AVL-tree with 7 nodes? Assume that the height of a tree with a single node is 0** *[nipu bhai mcq 128]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3

56. **The height of a tree with a single node is:** *[nipu bhai mcq 128]*  
   (a) 0  
   (b) 1  
   (c) -1  
   (d) Infinite

   answer: a — 0

57. **We are given a set of n distinct elements and an unlabeled binary tree with n nodes. In how many ways can we populate the tree with the given. set so that it becomes a binary search tree?** *[nipu bhai mcq 128]*  
   (a) 0  
   (b) 1  
   (c) n!  
   (d) $\frac{{}^{2n}C_{o}}{(n+1)}$

   answer: b — 1

58. **Which of the following is not a type of binary tree?** *[nipu bhai mcq 128]*  
   (a) Full Binary Tree  
   (b) Complete Binary Tree  
   (c) Skewed Binary Tree  
   (d) Circular Binary Tree

   answer: d — Circular Binary Tree

59. **The height of a tree is the length of the longest root-to-leaf path in it. The maximum and minimum number of nodes in a binary tree of height 5 are** *[nipu bhai mcq 129]*  
   (a) 63 and 6, respectively  
   (b) 64 and 5, respectively  
   (c) 32 and 6, respectively  
   (d) 31 and 5, respectively

   answer: a — 63 and 6, respectively

60. **While inserting the elements 71, 65, 84, 69, 67, 83 in an empty Binary Search Tree (BST) in the sequence shown, the element in the lowest level is** *[nipu bhai mcq 129]*  
   (a) 65  
   (b) 67  
   (c) 69  
   (d) 83

   answer: b — 67

61. **A complete binary tree of level 5 has how many nodes? (Assume root node at level 0)** *[nipu bhai mcq 129]*  
   (a) 15  
   (b) 25  
   (c) 63  
   (d) 33

   answer: c — 63

62. **How many child nodes does each node of K-ary Tree contain?** *[nipu bhai mcq 131]*  
   (a) 2  
   (b) 3  
   (c) more than k  
   (d) at most k

   answer: d — at most k

63. **What maximum difference in heights between the leafs of a AVL tree is possible?** *[nipu bhai mcq 132]*  
   (a) log(n) where n is the number of nodes  
   (b) n where n is the number of nodes  
   (c) 0 or 1  
   (d) atmost 1

   answer: a — log(n) where n is the number of nodes

64. **Associative arrays can be implemented using ______** *[nipu bhai mcq 132]*  
   (a) B-tree  
   (b) A doubly linked list  
   (c) A single linked list  
   (d) A self-balancing binary search tree

   answer: d — A self-balancing binary search tree

65. **Which one of the following data structures are preferred in database-system implementation?** *[nipu bhai mcq 132]*  
   (a) AVL tree  
   (b) B tree  
   (c) B+ tree  
   (d) Splay tree

   answer: c — B+ tree

66. **A binary search tree contains the values -1, 2, 3, 4, 5, 6, 7 and 8. The tree is traversed in preorder and the values are printed out. Which of the following sequences is a valid output?** *[nipu bhai mcq 157]*  
   (a) 5 3 1 2 4 7 8 6  
   (b) 5 3 1 2 6 4 8 7  
   (c) 5 3 2 4 1 6 7 8  
   (d) 5 3 1 2 4 7 6 8

   answer: d — 5 3 1 2 4 7 6 8

67. **A binary search tree is generated by inserting in order the following integers: 50, 15, 62, 5, 20, 58, 91, 3, 8, 37, 60, 24. The number of nodes in the left subtree and right subtree of the root respectively is** *[nipu bhai mcq 164]*  
   (a) (4, 7)  
   (b) (7, 4)  
   (c) (8, 3)  
   (d) (3, 8)

   answer: b — (7, 4)

68. **A B-tree of order 4 is built from scratch by 10 successive insertions. What is the maximum number of node splitting operations that may take place?** *[nipu bhai mcq 164]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: a — 3

69. **A binary tree in which every non-leaf node has non-empty left and right subtrees is called a strictly binary tree. Such a tree with 10 leaf nodes** *[nipu bhai mcq 167]*  
   (a) Cannot have more than 19 nodes  
   (b) Has exactly 19 nodes  
   (c) Has exactly 17 nodes  
   (d) Cannot have more than 17 nodes

   answer: b — Has exactly 19 nodes

70. **A complete binary tree with n non-leaf nodes contains** *[nipu bhai mcq 169]*  
   (a) log$_2$ n nodes  
   (b) n + 1 nodes  
   (c) 2n + 1 nodes  
   (d) 2n + 1 nodes

   answer: d — 2n + 1 nodes

71. **If a node has K children in B tree, then the node contains exactly ______keys.** *[nipu bhai mcq 170]*  
   (a) K$^2$  
   (b) K – 1  
   (c) K+1  
   (d) $\sqrt{K}$

   answer: b — K – 1

72. **Consider the following tree: If this tree is used for sorting, then a new number8 should be place as the** *[nipu bhai mcq 171]*  
   (a) Left child of the node labeled 30  
   (b) Right child of the node labeled 5  
   (c) Right child of the node labeled 30  
   (d) Left child of the node labeled 10

   answer: d — Left child of the node labeled 10

73. **The order of a B-tree is defined as the** *[nipu bhai mcq 172]*  
   (a) Minimum number of keys in a non root node  
   (b) Maximum number of keys in non root node  
   (c) none of this  
   (d) Maximum number of pointers in any node

   answer: d — Maximum number of pointers in any node

74. **The depth of a perfect binary tree with 'n' nodes is (log is to the base two)** *[nipu bhai mcq 172]*  
   (a) log(n+ 1) – 1  
   (b) log(n)  
   (c) log(n – 1)+1  
   (d) log(n) + 1

   answer: a — log(n+ 1) – 1

75. **Preorder is same as** *[nipu bhai mcq 172]*  
   (a) Depth-first order  
   (b) Breadth-first order  
   (c) Topological order  
   (d) Linear order

   answer: a — Depth-first order

76. **Which of the following traversal techniques lists the nodes of a binary search tree in ascending order?** *[nipu bhai mcq 172]*  
   (a) Post-order  
   (b) In-order  
   (c) Pre-order  
   (d) None of these

   answer: b — In-order

77. **The number of possible binary search trees with 3 nodes is** *[nipu bhai mcq 172]*  
   (a) 12  
   (b) 13  
   (c) 5  
   (d) 15

   answer: c — 5

78. **A binary tree has n leaf nodes. The maximum numbers of nodes of degree 2 in this tree is** *[nipu bhai mcq 172]*  
   (a) log$_2$$^n$  
   (b) n – 1  
   (c) n  
   (d) 20

   answer: b — n – 1

79. **Each non root node in a B-tree of order n contains at least** *[nipu bhai mcq 173]*  
   (a) $\frac{(n+1)}{2}$ keys  
   (b) $\frac{n(n+1)}{2}$ keys  
   (c) $\frac{(n-1)}{2}$  
   (d) $\frac{n(n-1)}{2}$

   answer: a — $\frac{(n+1)}{2}$ keys

## Stack & Queue (78)

1. **Which one of the following is an application of Stack Data Structure?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*  
   (a) Managing function calls  
   (b) The stock span problem  
   (c) Arithmetic expression evaluation  
   (d) All of the above

   answer: d — All of the above  
   explanation: A stack drives the function call stack, the stock span problem and postfix expression evaluation, so all three are stack applications.

2. **The minimum number of stacks needed to implement a queue is** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  
   explanation: One stack holds incoming items and the second reverses them for removal, which turns LIFO behaviour into FIFO.

3. **Which Data structure is needed to convert infix notation to postfix notation?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   a) Branch  
   b) Tree  
   c) Queue  
   d) Stack

   answer: d — Stack  
   explanation: The shunting-yard algorithm holds operators on a stack and pops them according to precedence while producing postfix output.

4. **Find the output of the following prefix expression *+2-2 \text{ } 1/4 \text{ } 2+-531** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) 2  
   b) 12  
   c) 10  
   d) 4

   answer: d — 4  
   explanation: Evaluating the prefix expression gives *( +(2, -(2,1)), /(4, +(-(5,3),1)) ) = 3 × (4/3) = 4; the printed string carries a stray extra operand from OCR. 

5. **Which data structure allows insertion and deletion of elements from both ends?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Deque  
   (b) Queue  
   (c) Stack  
   (d) Linked list

   answer: a — Deque  
   explanation: A double-ended queue supports insertion and deletion at both the front and the rear.

6. **In data structure use recursion?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Stack

   answer: Stack  
   explanation: Every recursive call pushes a new activation record with its parameters and return address onto the call stack.

7. **What is the prefix conversion of the expression \text{A}+(\text{B}-\text{C})*\text{D}?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** +\text{A}*-\text{BCD}

   answer: +A*-BCD  
   explanation: A+(B-C)*D becomes +(A, *( -(B,C), D)), which written in prefix is +A*-BCD.

8. **An example of a hierarchical data structure is ______** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) Array  
   (খ) Link list  
   (গ) Tree  
   (ঘ) Ring

   answer: গ — Tree  
   explanation: A tree stores parent-child links, which is exactly a hierarchical relationship.

9. **Which of the following data structures follows the LIFO principle?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) stack  
   (খ) Linked list  
   (গ) Queue  
   (ঘ) Graph

   answer: ক — stack  
   explanation: A stack removes the most recently added element first, which is Last In First Out.

10. **A stack is also called-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*  
   (ক) Last in First Out  
   (খ) First in Last Out  
   (গ) Last In Last Out  
   (ঘ) First in Frist Out

   answer: ক — Last in First Out  
   explanation: The last item pushed onto a stack is the first one popped off.

11. **What is postfix expression of the string, a+(b-c)*d?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*  
   a) abc-d*+  
   b) abcd - *+  
   c) ad* bc -  
   d) abc – d+*

   answer: a — abc-d*+  
   explanation: (b-c) becomes bc-, multiplying by d gives bc-d*, and adding a in front gives abc-d*+.

12. **In a shop, customers are provided the service as a first come first serve policy. But some special customers can be served at any time based on their importance. Which data structure most fits this scenario?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*  
   a. Stack  
   b. Queue  
   c. Priority Queue  
   d. Dequeue

   answer: c — Priority Queue  
   explanation: A priority queue serves in arrival order by default but lets higher-priority items jump ahead.

13. **Which of the following data structures can be used both as Stack and Queue?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*  
   a. Vector  
   b. Hash Table  
   c. Deque  
   d. Binary Search Tree

   answer: c — Deque  
   explanation: A deque allows insert and delete at both ends, so restricting it to one end gives a stack and to opposite ends gives a queue.

14. **Suppose you are implementing a Queue of size N using a non-circular linked list having a front and a rear pointer as shown in the figure. The enqueue operation inserts a new node at the front and the dequeue operation deletes a node from the rear. Which one of the following is the time complexity of the most efficient implementation of the enqueue and dequeue operations, respectively on this data structure?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 175 (ET: N/A)]*
   ```
   +---+---+    +---+---+               +---+---+
   -->|   | --+--->|   | --+----.........->|   | / |
   +---+---+    +---+---+               +---+---+
   ^                                    ^
   |                                    |
   head                                 tail
   ```
   a) \theta(1), \theta(1)  
   b) \theta(1), \theta(n)  
   c) \theta(n), \theta(1)  
   d) \theta(n), \theta(n)

   answer: b — θ(1), θ(n)  
   explanation: Inserting at the head is constant time, but deleting the tail of a singly linked list needs a walk to the previous node, which is θ(n).

15. **Which one is the characteristics of Stack ADT?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*  
   a) Sequential Index  
   b) Last-In-First Out  
   c) First-In-First Out  
   d) Key indexing

   answer: b — Last-In-First Out  
   explanation: A stack's defining property is that the most recently pushed element is removed first.

16. **What will be the state of a queue after executing the following operation?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*  
   push(1), push(2), pop(), push(4), push(5), pop()  
   a) 2, 5  
   b) 2, 4  
   c) 4, 5  
   d) 1, 4

   answer: c — 4, 5  
   explanation: A queue removes from the front: the first pop takes 1 and the second takes 2, leaving 4 and 5.

17. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time complexity?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*  
   a) \theta(n)  
   b) \theta(n \log n)  
   c) \theta(1)  
   d) \theta(n^2)

   answer: d — θ(n²)  
   explanation: Each new element may have to be compared past every element already in the list, giving 1+2+...+n comparisons.

18. **The term push and pop are related to the-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)]*  
   A) array  
   B) stacks  
   C) lists  
   D) All of these

   answer: B — stacks  
   explanation: Push and pop are the insert and delete operations of a stack.

19. **The data structure required to check whether an expression contains balanced parenthesis is-** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
   A) Stack  
   B) Queue  
   C) Array  
   D) Tree

   answer: A — Stack  
   explanation: Opening brackets are pushed and each closing bracket must match the one popped, so a stack checks balance.

20. **Pushing an element into stack already having five elements and stack size of 5 then stack becomes-** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
   A) Overflow  
   B) Crash  
   C) Underflow  
   D) User flow

   answer: A — Overflow  
   explanation: Pushing onto a stack that is already at its maximum size causes stack overflow.

21. **Which is correct for stack?** *[Bangladesh Bank Assistant Programmer 2016 compact it 243 (ET: N/A)]*  
   A) FIFO  
   B) LIFO  
   C) Both A, B  
   D) None

   answer: B — LIFO  
   explanation: A stack removes elements in the reverse order they were added.

22. **Find the correct arranged data after stack operation push (1), push (2), pop, push (1), push (2), pop, pop, pop, push (2), pop.** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*  
   A) 2 2 1 1 2  
   B) 2 2 1 2 1  
   C) 2 2 2 2 1  
   D) 2 2 2 1 2

   answer: A — 2 2 1 1 2  
   explanation: Each pop returns the current top: 2, then 2, then 1, then 1, and finally 2.

23. **Stack operations are—** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*  
   A) delete, insertion  
   B) insertion, delete  
   C) push, pop  
   D) pop, push

   answer: C — push, pop  
   explanation: Push inserts on the top of the stack and pop removes from the top.

24. **A Stack is called-** *[BPSC AP/AME 29-10-2026]*  
    ক) Last In First Out  
    খ) First In Last Out  
    গ) Last In Last Out  
    ঘ) First In First Out

    answer: ক — Last In First Out  
    explanation: `Stack` ডেটা স্ট্রাকচার `LIFO` (Last In First Out) নীতিতে কাজ করে — অর্থাৎ সর্বশেষে প্রবেশ করা উপাদানটি সর্বপ্রথম বের হয়।

25. **Which data structure follows the FIFO Principles?** *[BPSC AP/AME 29-10-2026]*  
    ক) Stack  
    খ) Queue  
    গ) Tree  
    ঘ) Graph

    answer: খ — Queue  
    explanation: `Queue` ডেটা স্ট্রাকচার `FIFO` (First In First Out) নীতি অনুসরণ করে — অর্থাৎ যে উপাদানটি প্রথমে প্রবেশ করে সেটিই প্রথমে বের হয়।

26. **LIFO data structure কোনটি ?** *[BPSC-ANE-2019 nipu bhai mcq 106], [BPSC-ANE-2019 nipu bhai mcq 123], [BPSC-AP-2020 nipu bhai mcq 123]*  
   (a) Queue  
   (b) Stack  
   (c) File  
   (d) কোনটি নয়

   answer: b — Stack

27. **Consider the implementation of the stack using partially filled array. What goes wrong, if we try to store the top of the stack at location [0] and the bottom of the stack at the last position of the array:** *[nipu bhai mcq 106]*  
   (a) Both push and pop would require non-linear time  
   (b) Both push and pop would require linear time  
   (c) The stack could not be used to check balanced parenthesis  
   (d) The stack could not be used to evaluate postfix expression.

   answer: b — Both push and pop would require linear time

28. **The following sequence of operations is performed on a stack: PUSH (10), PUSH (20), POP, PUSH (10), PUSH (20), POP, POP, POP, PUSH (20), POP The sequence of values popped out is:** *[nipu bhai mcq 106]*  
   (a) 20, 10, 20, 10, 20  
   (b) 20, 20, 10, 10, 20  
   (c) 10, 20, 20, 10, 20  
   (d) 20, 20, 10, 20, 10

   answer: b — 20, 20, 10, 10, 20

29. **Which of the following permutations can be obtained in the output (in the same order) using a stack assuming that the input is the sequence 1, 2, 3, 4, 5 in that order?** *[nipu bhai mcq 106]*  
   (a) 3, 4, 5, 1, 2  
   (b) 3, 4, 5, 2, 1  
   (c) 1, 5, 2, 3, 4  
   (d) 5, 4, 3, 1, 2

   answer: b — 3, 4, 5, 2, 1

30. **The best data structure to check whether an arithmetic expression has balanced parentheses is a** *[nipu bhai mcq 106]*  
   (a) queue  
   (b) stack  
   (c) tree  
   (d) list

   answer: b — stack

31. **Which of the following is essential for converting an infix expression to the postfix form efficiently?** *[nipu bhai mcq 106]*  
   (a) An operator stack  
   (b) An operand stack  
   (c) An operator stack and an operand stack  
   (d) A parse tree

   answer: a — An operator stack

32. **The postfix expression for the infix expression A + B \* (C+D)/F+D\*E is** *[nipu bhai mcq 106]*  
   (a) AB + CD + \*F/D + E\*  
   (b) ABCD + \*F/+DE\*+  
   (c) A \*B+ CD/F \*DE++  
   (d) A + BCD/F\* DE++

   answer: b — ABCD + \*F/+DE\*+

33. **নিচের কোনটি valid postfix expression?** *[BPSC-AP-2020 nipu bhai mcq 107]*  
   (a) a\*b(c + d)  
   (b) abc\*+de-+  
   (c) +ab  
   (d) a+b-c

   answer: b — abc\*+de-+

34. **An item that is read as input can be either pushed to a stack and later popped and printed, or printed directly. Which of the following will be the output if the input is the sequence of items:- 1, 2, 3, 4, 5?** *[nipu bhai mcq 107]*  
   (a) 3, 4, 5, 1, 2  
   (b) 3, 4, 5, 2, 1  
   (c) 1, 5, 2, 3, 4  
   (d) 5, 4, 3, 1, 2

   answer: b — 3, 4, 5, 2, 1

35. **The best data structure to check whether an arithmetic expression has balanced parentheses is a** *[nipu bhai mcq 107]*  
   (a) Queue  
   (b) Stack  
   (c) Tree  
   (d) List

   answer: b — Stack

36. **Consider the following statements:** *[nipu bhai mcq 107]*  
   (i) First-in-first out types of computations is efficiently supported by STACKS.

   (ii) Implementing LISTS on linked lists is more efficient than implementing LISTS on an array for almost all the basic LIST operations.

   (iii) Implementing QUEUES on a circular array is more efficient than implementing QUEUES on a linear array with two indices.

   (iv) Last-in-first-out type of computations is efficiently supported by QUEUES.

   (a) (ii), (iii) are true  
   (b) (i), (ii) are true  
   (c) (iii), (iv) are true  
   (d) (ii), (iv) are true

   answer: a — (ii), (iii) are true

37. **A program attempts to generate as many permutations as possible of the string, 'abcd' by pushing the characters a, b, c, d in the same order onto a stack, but it may pop off the top character at any time. Which one of the following strings cannot be generated using this program?** *[nipu bhai mcq 107]*  
   (a) abcd  
   (b) dcba  
   (c) cbad  
   (d) cabd

   answer: d — cabd

38. **The following postfix expression with single digit operands in evaluated using a stack 8 2 3^ / 2 3 \* + 5 1\* − Note that ^ is the exponentiation operator. The top two elements of the stack after the first\* is evaluated are** *[nipu bhai mcq 108]*  
   (a) 6, 1  
   (b) 5, 7  
   (c) 3, 2  
   (d) 1, 5

   answer: a — 6, 1

39. **What can we say about the array representation of a circular queue when it contains only one element?** *[nipu bhai mcq 108]*  
   (a) Front = Rear = Null  
   (b) Front = Rear + 1  
   (c) Front = Rear = −1  
   (d) Front = Rear ≠ Null

   answer: d — Front = Rear ≠ Null

40. **Stack is useful for implementing** *[nipu bhai mcq 108]*  
   (a) radix sort  
   (b) breadth first search  
   (c) recursion  
   (d) None

   answer: c — recursion

41. **Reverse polish notation is often called** *[nipu bhai mcq 108]*  
   (a) postfix  
   (b) prefix  
   (c) infix  
   (d) None

   answer: a — postfix

42. **Consider the following operations performed on a stack of size 5 : Push (a); Pop() ; Push(b); Push(c); Pop(); Push(d); Pop();Pop(); Push (e) Which of the following statements is correct?** *[nipu bhai mcq 108]*  
   (a) Underflow occurs  
   (b) Stack operations are performed smoothly  
   (c) Overflow occurs  
   (d) None of the above

   answer: b — Stack operations are performed smoothly

43. **In an empty queue rear and front can be initialized as** *[nipu bhai mcq 110]*  
   (a) rear = front = −1  
   (b) rear = front = 1  
   (c) rear=0 front= −1  
   (d) rear = −1, front = 0

   answer: a — rear = front = −1

44. **Deque is called** *[nipu bhai mcq 110]*  
   (a) double ended queue  
   (b) single ended queue  
   (c) an operation  
   (d) None of these

   answer: a — double ended queue

45. **A priority queue Q is used to implement a stack that stores characters. PUSH (C) is implemented INSERT (Q, C, K) where K is an appropriate integer key chosen by the implementation. POP is implemented as DELETE MIN(Q). For a sequence of operations, the keys chosen are in** *[nipu bhai mcq 110]*  
   (a) Non-increasing order  
   (b) Non-decreasing order  
   (c) Strictly increasing order  
   (d) Strictly decreasing order

   answer: d — Strictly decreasing order

46. **Suppose a stack implementation supports an instruction REVERSE, which reverses the order of elements on the stack, in addition to the PUSH and POP instructions. Which one of the following statements is TRUE with respect to this modified stack?** *[nipu bhai mcq 111]*  
   (a) A queue cannot be implemented using this stack  
   (b) A queue can be implemented where ENQUEUE takes a single instruction and DEQUEUE takes a sequence of two instructions.  
   (c) A queue can be implemented where ENQUEUE takes a sequence of three instructions and DEQUEUE takes a single instruction.  
   (d) A queue can be implemented where both ENQUEUE and DEQUEUE take a single instruction each.

   answer: b — A queue can be implemented where ENQUEUE takes a single instruction and DEQUEUE takes a sequence of two instructions.

47. **The result evaluating the postfix expression 10 5 + 60 6/\* 8 – is** *[nipu bhai mcq 111]*  
   (a) 284  
   (b) 213  
   (c) 142  
   (d) 71

   answer: c — 142

48. **The initial configuration of a queue is a, b, c, d, ('a' is in the front end). To get the configuration d. c. b. a. one needs a minimum of** *[nipu bhai mcq 111]*  
   (a) 2 deletions and 3 additions.  
   (b) 3 deletions and 2 additions  
   (c) 3 deletions and 3 additions  
   (d) 3 deletions and 4 additions

   answer: c — 3 deletions and 3 additions

49. **If the sequence of operations: push(1), push(2). pop. push(1), push (2), pop, pop, pop, push (2). pop, are performed on a stack, the sequence of popped out values are** *[nipu bhai mcq 111]*  
   (a) 2, 2, 1, 1, 2  
   (b) 2, 2, 1, 2, 2  
   (c) 2, 1, 2, 2, 1  
   (d) 2, 1, 2, 2, 2

   answer: a — 2, 2, 1, 1, 2

50. **The data structure required to check whether an expression contains a balanced parenthesis is?** *[Officer(IT)-2026 nipu bhai mcq 122]*  
   (a) Stack  
   (b) Queue  
   (c) Tree  
   (d) Array

   answer: a — Stack

51. **Which data structure is generally used for implementing recursion?** *[Officer(IT)-2026 nipu bhai mcq 122]*  
   (a) Stack  
   (b) Queue  
   (c) List  
   (d) Array

   answer: a — Stack

52. **The following postfix expression is evaluated where A-4, B-3, C-5, and D = 6. What is its result?** *[SO-IT-25 (22 based) nipu bhai mcq 122]*  
   A B 2 −+ D B − C −

   (a) – 5  
   (b) 0  
   (c) 3  
   (d) 403

   answer: a — – 5

53. **The minimum number of stacks needed to implement a queue is —** *[Combined Ofc(IT) -2024 nipu bhai mcq 123]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2

54. **নিচের কোনটি valid postfix expression?** *[BPSC-AP-2020 nipu bhai mcq 123]*  
   (a) a\*b(c+(d)  
   (b) abc\*+de-+  
   (c) +ab  
   (d) a+b-c

   answer: b — abc\*+de-+

55. **Which data structure allow deleting data elements front and inserting at rear from both end?** *[Assistant programmer (IC(b) - 2017 nipu bhai mcq 123]*  
   (a) Stack  
   (b) Queue  
   (c) Dequeue  
   (d) Binary search tree

   answer: c — Dequeue

56. **Which of the following name does not related to stacks?** *[AP(IC(b) - 2017, AP(HBFC, K(b) -2018 nipu bhai mcq 124]*  
   (a) FIFO List  
   (b) LIFO List  
   (c) Piles  
   (d) Push Down List

   answer: a — FIFO List

57. **The term push and pop related to** *[Combined (AME) -2018 nipu bhai mcq 124]*  
   (a) Array  
   (b) list  
   (c) stack  
   (d) all of this

   answer: c — stack

58. **Which of these data types is used by operating system to manage the Recursion in Java?** *[Combined(IT/ICT-2018) nipu bhai mcq 124]*  
   (a) Array  
   (b) Stack  
   (c) Queue  
   (d) Tree

   answer: b — Stack

59. **Pushing an element into stack already having five elements and stack size of 5. Result in** *[Combined (AP) -2018 nipu bhai mcq 124]*  
   (a) Overflow  
   (b) Crash  
   (c) Underflow  
   (d) User flow

   answer: a — Overflow

60. **The data structure required to evaluate a postfix expression is?** *[AP (IC(b) - 2017 nipu bhai mcq 124]*  
   (a) Stack  
   (b) Queue  
   (c) Array  
   (d) Tree

   answer: a — Stack

61. **Find the correct arranged data after stack operation?** *[BB (AP) -2016 nipu bhai mcq 124]*  
   push(1) , push(2) , pop, push(1) , push(2) , pop, pop, pop, push(2)

   (a) 2 2 1 1  
   (b) 2 2 1 2 1  
   (c) 2 2 2 2 1  
   (d) 2 2 2 1 2

   answer: a — 2 2 1 1  
   explanation:
   
   | Operation | Stack | Pop Sequence |
   |---|---|---|
   | Push 1 | 1 | |
   | Push 2 | 1, 2 | |
   | Pop | 1 | 2 |
   | Push 1 | 1, 1 | |
   | Push 2 | 1, 1, 2 | |
   | Pop | 1, 1 | 2, 2 |
   | Pop | 1 | 2, 2, 1 |
   | Pop | Empty | 2, 2, 1, 1 |
   | Push 2 | 2 | |
   | Pop | Empty | 2, 2, 1, 1, 2 |

62. **Stack operations are** *[AP( SBL) -2016 nipu bhai mcq 124]*  
   (a) delete, insertion  
   (b) insertion, delete  
   (c) push, pop  
   (d) pop, raer

   answer: c — push, pop

63. **The postfix equivalent of the prefix \* + ab – c d is** *[nipu bhai mcq 125]*  
   (a) ab + cd – \*  
   (b) ab cd + – \*  
   (c) ab + cd \* –  
   (d) ab + – cd \*

   answer: a — ab + cd – \*

64. **Stacks cannot be used to** *[nipu bhai mcq 125]*  
   (a) Evaluate an arithmetic expression in postfix form.  
   (b) Implement recursion.  
   (c) Convert a given arithmetic expression in infix form to its equivalent postfix form.  
   (d) Allocate resources (like CPU) by the operating system.

   answer: d — Allocate resources (like CPU) by the operating system.

65. **The postfix expression for the infix expression: A + B\* (C + D)/F+ D\*E is:** *[nipu bhai mcq 125]*  
   (a) AB + CD + \*F/D + E\*  
   (b) ABCD + \*F/ + DE\* +  
   (c) A\*B + CD? F\* DE ++  
   (d) F\*DE ++

   answer: b — ABCD + \*F/ + DE\* +

66. **Stack is useful for implementing** *[nipu bhai mcq 125]*  
   (a) Recursion  
   (b) Breadth first search  
   (c) Depth first search  
   (d) Both (a) and (c)

   answer: d — Both (a) and (c)

67. **Which of the following is useful in implementing quick sort?** *[nipu bhai mcq 125]*  
   (a) Stack  
   (b) Set  
   (c) List  
   (d) Queue

   answer: a — Stack

68. **The following sequence of operations is performed on a stack, PUSH(10), PUSH (20), POP, PUSH (10), PUSH (20), POP, POP, POP, PUSH(20), POP The sequence of values popped out is** *[nipu bhai mcq 126]*  
   (a) 10, 10, 20, 10, 20  
   (b) 20, 20, 10, 10, 20  
   (c) 10, 20, 20, 10, 20  
   (d) 20, 20, 10, 20, 10

   answer: b — 20, 20, 10, 10, 20

69. **The post fix form A + (B\* C) is** *[nipu bhai mcq 126]*  
   (a) ABC + \*  
   (b) AB + C\*  
   (c) AB\* C +  
   (d) AB\* C+

   answer: b — AB + C\*

70. **The post fix form of (A + B) \* C is** *[nipu bhai mcq 126]*  
   (a) AB + C\*  
   (b) ABC\* +  
   (c) ABC\* C+  
   (d) ABC + \*

   answer: a — AB + C\*

71. **The post fix form of A$ B * C – D + E/F/ (G + H) is** *[nipu bhai mcq 126]*  
   (a) AB $ C * D – EF/GH +/+  
   (b) AB$ C – D + EF/GH +  
   (c) AB $ C+ D – EF/GH –/+  
   (d) AB $ C – D* EF/GH++

   answer: a — AB $ C * D – EF/GH +/+

72. **The postfix form of A – B/(C*D$E) is** *[nipu bhai mcq 126]*  
   (a) ABCDE$*/–  
   (b) AB/C*DE$  
   (c) ABCDE$ –/*  
   (d) ABCDE/–*$

   answer: a — ABCDE$*/–

73. **The prefix form of A – B/(C*D$ E) is** *[nipu bhai mcq 126]*  
   (a) –/\* AB(C – D)  
   (b) – ABCD* DE$  
   (c) – A/B C$DE  
   (d) –A/BC* $DE

   answer: c — – A/B C$DE

74. **The prefix of (A + B)** *[nipu bhai mcq 126]*  
   (a) + – AB (C – D)  
   (b) A – BCDE $*/–  
   (c) \*+ AB – CD  
   (d) \*AB + CD

   answer: c — \*+ AB – CD

75. **What is the post fix form of the following prefix – A/B* C$DE** *[nipu bhai mcq 126]*  
   (a) ABCDE $*/–  
   (b) ABC + \* –  
   (c) ABC\* ED\*/  
   (d) AB + \* CD –

   answer: a — ABCDE $*/–

76. **Deque is called** *[nipu bhai mcq 127]*  
   (a) Double ended queue  
   (b) Single ended queue  
   (c) An operation  
   (d) None of the above.

   answer: c — An operation

77. **The correct pop function is** *[nipu bhai mcq 127]*  
   (a) S → arr [(S → top) – –];  
   (b) S → arr (S → top)]:  
   (c) S → arr [S → top]:  
   (d) None of the above

   answer: a — S → arr [(S → top) – –];

78. **In an empty queue, rear and front can be initialized as** *[nipu bhai mcq 127]*  
   (a) rear = front = –1  
   (b) rear = front = 1  
   (c) rear = 0, front = –1  
   (d) rear = –1, front = 0

   answer: a — rear = front = –1

## Data Structure Basics (47)

### Core Data Structure Concepts (46)

1. **Which of the following is a non linear data structure?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Array  
   (b) Graph  
   (c) Queue  
   (d) Linked list

   answer: b — Graph  
   explanation: A graph connects each node to many others with no single sequence, so it is non-linear; arrays, queues and linked lists are linear.

2. **Which of the data structure is linear type?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) Tree  
   b) Binary Tree  
   c) Queue  
   d) Graph

   answer: c — Queue  
   explanation: A queue stores elements one after another in a single sequence, which makes it linear; trees and graphs are non-linear.

3. **Array data structure এ কোন ধরনের data রাখা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) various type data  
   B) Only pointer type data  
   C) Classes data  
   D) Same type many data

   answer: D — Same type many data  
   explanation: An array is a fixed collection of elements that must all be of the same data type, stored in contiguous memory.

4. **LIFO data structure কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) File  
   D) কোনটি নয়

   answer: B — Stack  
   explanation: A stack is Last In First Out — the item pushed most recently is the first one popped.

5. **Linked list এ ন্যূনতম দুইটি field থাকে। একটি হচ্ছে data field, তবে অন্যটি কি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Pointer to char  
   B) Node  
   C) Pointer to node  
   D) Null

   answer: C — Pointer to node  
   explanation: Each node stores its data plus a pointer holding the address of the next node.

6. **নিচের কোনটি একটি valid postfix expression?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 189 (ET: N/A)]*  
   A) a*b(c+d)  
   B) abc*+de-+  
   C) +ab  
   D) a+b-c

   answer: B — abc*+de-+  
   explanation: Scanning it on a stack works out cleanly: b*c, then a+(b*c), then d-e, and finally the two are added — every operator finds its two operands.

7. **Which of the following data structure is non-linear type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)]*  
   A) Strings  
   B) Lists  
   C) Stacks  
   D) None of these

   answer: D — None of these  
   explanation: Strings, lists and stacks are all linear structures; the non-linear ones are trees and graphs.

8. **The maximum number of binary trees that can be formed with three unlabeled nodes is-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) 1  
   B) 3  
   C) 5  
   D) 4

   answer: C — 5  
   explanation: The number of distinct binary trees on n unlabelled nodes is the Catalan number, and for n = 3 that is 5.

9. **নিচের কোনটি দিয়ে Graph represent করা যায়?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) Adjacency list  
   D) Pointer

   answer: C — Adjacency list  
   explanation: A graph is stored either as an adjacency matrix or, more compactly for sparse graphs, as an adjacency list.

10. **Which one is less costly for insertion at a particular position?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Array  
   B) Queue  
   C) Link List  
   D) Stack

   answer: C — Link List  
   explanation: Inserting into a linked list only rewires two pointers, while an array must shift every following element.

11. **Which data structure required evaluating a postfix expression is?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) Link List  
   D) Array

   answer: B — Stack  
   explanation: Operands are pushed and each operator pops the top two values, so postfix evaluation needs a stack.

12. **Link List can be implemented by using?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) Array  
   B) Pointer  
   C) Both A and B  
   D) None of above

   answer: C — Both A and B  
   explanation: A linked list is normally built with pointers and dynamic nodes, but it can also be simulated in an array using index values as links.

13. **Which following data structure is linear type?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) Strings  
   B) Lists  
   C) Queue  
   D) All of above

   answer: D — All of above  
   explanation: Strings, lists and queues all store elements in one sequence, so all three are linear.

14. **An array contains the following letters, Color = {E, L, E, C, T, I, O, N}. The value of the variable, E=3, Color[E] points to which value?** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*  
   A) E  
   B) C  
   C) T  
   D) 1

   answer: B — C  
   explanation: Indexing starts at 0, so Color[3] is the fourth letter of {E, L, E, C, T, I, O, N}, which is C.

15. **The operation of processing each element in the list is known as-----** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) Sorting  
   B) Merging  
   C) Inserting  
   D) Traversal

   answer: D — Traversal  
   explanation: Visiting and processing every element of a structure exactly once is called traversal.

16. **Which of the following data structure are index structures?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) linear array  
   B) link list  
   C) both a and b  
   D) none

   answer: C — both a and b  
   explanation: A linear array is indexed by position and a linked list can be used to build index structures, so both qualify.

17. **The term push and pop related to -** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) Array  
   B) list  
   C) stack  
   D) all of this

   answer: C — stack  
   explanation: Push adds an item to the top of a stack and pop removes it.

18. **Which data structure is used for indexing?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) Binary tree  
   B) B+ tree  
   C) Stack  
   D) Link List

   answer: B — B+ tree  
   explanation: A B+ tree keeps all the keys in sorted leaf nodes linked together, which suits both range scans and single lookups, so databases use it for indexes.

19. **The Term push and Pop is related to the** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) Array  
   B) Lists  
   C) Stacks  
   D) All of the above

   answer: C — Stacks  
   explanation: Push and pop are the two basic stack operations.

20. **Which of the following data structure is non-linear type?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) String  
   B) Lists  
   C) Stacks  
   D) None

   answer: D — None  
   explanation: Strings, lists and stacks are linear structures, so none of them is non-linear.

21. **The operation of processing each element in the list is known as-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Traversal  
   B) Merging  
   C) Inserting  
   D) Sorting

   answer: A — Traversal  
   explanation: Traversal means visiting every element of the list once to process it.

22. **Which is not linear?** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)]*  
   A) Linked list  
   B) array  
   C) graph  
   D) None

   answer: C — graph  
   explanation: A graph has no single sequence of elements, so it is non-linear; arrays and linked lists are linear.

23. **When a new data is inserted into a data structure, but there is no available space; this situation is usually called ---** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*  
   A) underflow  
   B) overflow  
   C) houseful  
   D) saturated

   answer: B — overflow  
   explanation: Trying to insert into a full structure with no free space is called overflow; removing from an empty one is underflow.

24. **To represent hierarchical relationship between element, which data Structure is suitable?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*  
   A) Desuetude  
   B) Priority  
   C) Tree  
   D) Graph

   answer: C — Tree  
   explanation: A tree naturally models parent-child relationships, which is exactly a hierarchy.

25. **Array data structure এ কোন ধরনের data রাখা যায়?** *[BPSC-AP-2020 nipu bhai mcq 111]*  
   (a) various type data  
   (b) Only pointer type data  
   (c) Same type many data  
   (d) Classes data

   answer: c — Same type many data

26. **An array of similar data types which themselves are a collection of dissimilar data type are ----** *[nipu bhai mcq 125]*  
   (a) Stack  
   (b) Trees  
   (c) Array of Structure  
   (d) All of the mentioned

   answer: c — Array of Structure

27. **Which of the following expressions accesses the (i, j)$^{th}$ entry of a (m × n) matrix stored in column major form?** *[nipu bhai mcq 125]*  
   (a) n × (i – 1) + j  
   (b) m × (j – 1) + i  
   (c) m × (n – j) + j  
   (d) n × (m – i) + j

   answer: b — m × (j – 1) + i

28. **The process of accessing data stored in tape is similar to manipulating data on a** *[nipu bhai mcq 125]*  
   (a) Stack  
   (b) Set  
   (c) List  
   (d) Heap

   answer: b — Set

29. **The smallest element of an array's index is called its** *[nipu bhai mcq 126]*  
   (a) Lower bound  
   (b) Upper bound  
   (c) Range  
   (d) Extraction

   answer: a — Lower bound

30. **Sparse matrices have** *[nipu bhai mcq 132]*  
   (a) Many zero entries  
   (b) Many non-zero entries  
   (c) Higher dimension  
   (d) None of the above

   answer: a — Many zero entries

31. **In which of the following cases, linked list implementations of sparse matrices consume the same memory space as the conventional way of storing the entire array? (Assume all data-types need the same amount of storage.)** *[nipu bhai mcq 168]*  
   (a) 5 x 6 matrix with 9 non-zero entries  
   (b) 5 x 6 matrix with 8 non-zero entries  
   (c) 6 x 5 matrix with 8 non-zero entries  
   (d) 6 x 5 matrix with 9 non-zero entries

   answer: c — 6 x 5 matrix with 8 non-zero entries

32. **How many real links are required to store a sparse matrix of 10 rows, 10 columns, and 15 non-zero entries, (Pick the closest answer)** *[nipu bhai mcq 168]*  
   (a) 15  
   (b) 20  
   (c) 50  
   (d) 100

   answer: a — 15

33. **An Abstract Data Type (ADT) is** *[nipu bhai mcq 86]*  
   (a) Same as an abstract class  
   (b) A data type that cannot be instantiated  
   (c) A data type for which only the operations defined on it can be used, but none else  
   (d) All of the above

34. **What is a data structure?** *[nipu bhai mcq 98]*  
   (a) A programming language  
   (b) A collection of algorithms  
   (c) A way to store and organize data  
   (d) A type of computer hardware

   answer: c — A way to store and organize data

35. **Which data Structure is suitable to represent hierarchical relationship between elements?** *[NPCBL-2023 nipu bhai mcq 98]*  
   (a) Stack  
   (b) Queue  
   (c) List  
   (d) Tree

   answer: d — Tree

36. **Which is not linear?** *[BB(AP)-2016 nipu bhai mcq 98]*  
   (a) linked list  
   (b) array  
   (c) graph  
   (d) None

   answer: c — graph

37. **Abstract Data Type (ADT) specifies** *[nipu bhai mcq 99]*  
   (a) The components, their structural relationship  
   (b) The list of operations that are allowed to be performed  
   (c) Both (a) and (b)  
   (d) None of the above

   answer: c — Both (a) and (b)

38. **Let A be a two-dimensional array declared as follows:** *[nipu bhai mcq 99]*  
   A: array [1... 10] [1.....15] of integer;
   Assuming that each integer takes one memory location. The array is stored in row-major order and the first element of the array is stored at a location 100, what is the address of the element A[i][j]?

   (a) 15i + j + 84  
   (b) 15j + i + 84  
   (c) 10i + j + 89  
   (d) 10j + i + 89

   answer: a — 15i + j + 84

39. **In a compact single dimensional array representation for lower triangular matrices (i.e all the elements above the diagonal are zero of size n x n, non-zero elements (i.e. elements o the lower triangle of each row) are stored one after another, starting from the first row, the index o the (i, j)th element of the lower triangular matrix in this new representation is:** *[nipu bhai mcq 100]*  
   (a) i + j  
   (b) i + j - 1  
   (c) (j - 1) + i(i - 1)/2  
   (d) i + j(j - 1)/2

   answer: c — (j - 1) + i(i - 1)/2

40. **An n \* n array v is defined as follows:** *[nipu bhai mcq 100]*  
   V[i, j] = i - j for all i, j, 1 ≤ i ≤ n, 1 ≤ j ≤ n
   The sum of the elements of the array v is

   (a) 0  
   (b) n - 1  
   (c) $n^2 - 3n + 2$  
   (d) $n^2(n + 1)/2$

   answer: a — 0

41. **Suppose you are given an array s[1...n] and a procedure reverse (s, i. j) which reverses the order of elements in between positions i and j (both inclusive). What does the following sequence do, where 1 ≤ k ≤ n:** *[nipu bhai mcq 100]*  
   ```c
   reverse (s, 1, k);
   reverse (s, k + 1, n);
   reverse (s, 1, n);
   ```

   (a) Rotates s left by k positions  
   (b) Leaves s unchanged  
   (c) Reverses all elements of s  
   (d) None of the above

   answer: a — Rotates s left by k positions

42. **A program P reads in 500 integers in the range (0, 100) representing the scores of 500 students. If prints the frequency of each score above 50, what would be the best way for P to store the frequencies?** *[nipu bhai mcq 100]*  
   (a) An array of 50 numbers  
   (b) An array of 100 numbers  
   (c) An array of 500 numbers  
   (d) A dynamically allocated array of 550 numbers

   answer: a — An array of 50 numbers

43. **Let A be a square matrix of size n x n. Consider the following pseudo code. What is the expected output?** *[nipu bhai mcq 101]*  
   ```c
   C = 100;
   for i = 1 to n do
       for j = 1 to n do
       {
           Temp = A[i][j] + C;
           A[i][j] = A[j][i];
           A[j][i] = Temp - C;
       }
   for 1 to n do
       for j = 1 to n do
           output (A[i][j]);
   ```

   (a) The matrix A itself  
   (b) Transpose of the matrix A  
   (c) Adding 100 to the upper diagonal elements and subtracting 100 from lower diagonal elements of A  
   (d) None of the above

   answer: a — The matrix A itself

44. **If an array is declared as int A[-3..5], then total number of elements in the array is:** *[nipu bhai mcq 102]*  
   (a) 7  
   (b) 8  
   (c) 9  
   (d) 10

   answer: c — 9

45. **Record in C is called—** *[nipu bhai mcq 102]*  
   (a) structure  
   (b) union  
   (c) array  
   (d) linked list

   answer: a — structure

46. **The array is a ___ data structure and a linked list is a ___ data structure?** *[nipu bhai mcq 102]*  
   (a) static, static  
   (b) dynamic, static  
   (c) static, dynamic  
   (d) dynamic, dynamic

   answer: c — static, dynamic

### Off-topic / Misplaced Content (1)

1. **Which is correct?** *[Bangladesh Bank Assistant Programmer 2016 compact it 243 (ET: N/A)]*  
   A) <body color= 'yello'>  
   B) <body bgcolor= 'yello'>  
   C) <body background> yellow<body>  
   D) <body background= 'yellow'>

   answer: B — <body bgcolor= 'yello'>  
   explanation: The background colour of a page is set with the bgcolor attribute of the body tag.

## Linked List (32)

1. **What is the worst case time complexity of inserting n elements into an empty linked list, if the linked list needs to be maintained in sorted order?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*  
   (a) \Theta(n)  
   (b) \Theta(n \log n)  
   (c) \Theta(n^2)  
   (d) \Theta(1)

   answer: c — Θ(n²)  
   explanation: Each of the n insertions may have to walk past every element already stored, giving 1+2+...+n comparisons.

2. **In the worst case, the number of comparisons needed to search a singly linked list of length n for a given element is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) \log(2*n)  
   (b) \frac{n}{2}  
   (c) n  
   (d) \log(2*n)-1

   answer: c — n  
   explanation: A linked list can only be searched sequentially, so in the worst case all n nodes are compared.

3. **Let P be a singly linked list. Let Q be the pointer to an intermediate node x in the list. What is the worst-case time complexity of the best known algorithm to delete the node Q from the list?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*  
   (A) O(n)  
   (B) O(log2 n)  
   (C) O(logn)  
   (D) O(1)

   answer: D — O(1)  
   explanation: Copy the next node's data into x and unlink that next node, which takes constant time (this trick fails only for the last node).

4. **In a doubly linked list, the number of pointers affected for an insertion operation will be-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*  
   (A) 5  
   (B) 0  
   (C) 1  
   (D) None of these

   answer: D — None of these  
   explanation: Inserting in the middle of a doubly linked list changes 4 pointers — the new node's prev and next, plus one link in each neighbour — and 4 is not offered.

5. **The time required to search an element in a linked list of length n is-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*  
   (A) O (log n)  
   (B) O (n)  
   (C) O (1)  
   (D) O (n^2)

   answer: B — O (n)  
   explanation: There is no random access in a linked list, so searching means traversing up to n nodes.

6. **The minimum number of fields with each node of doubly linked list is** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) 1  
   (B) 2  
   (C) 3  
   (D) 4

   answer: C — 3  
   explanation: A doubly linked node holds the data, a pointer to the previous node and a pointer to the next node.

7. **What does following function do for a given Linked List with first node as head?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*
   ```c
   void fun1(struct node* head) {
   if (head == NULL)
   return;
   fun1(head->next);
   printf("%d",head->data);
   }
   ```
   a. Prints all nodes of linked lists  
   b. Prints all nodes of linked list in reverse order  
   c. Prints alternate nodes of Linked List  
   d. Prints alternate nodes in reverse order

   answer: b — Prints all nodes of linked list in reverse order  
   explanation: The function recurses to the end of the list first and prints on the way back, so the last node is printed first.

8. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time complexity?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*  
   a. \theta(n)  
   b. \theta(n\log n)  
   c. \theta(1)  
   d. \theta(n^2)

   answer: d — θ(n²)  
   explanation: Keeping the list sorted means each insertion may scan the whole list built so far, which sums to O(n²).

9. **Link list can be implement using?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) Array  
   B) Pointers  
   C) Both A & B  
   D) None of these

   answer: C — Both A & B  
   explanation: A linked list is normally built from pointers and dynamic nodes, but it can also be simulated in an array using indices as links.

10. **What is the time complexity to count the number of elements in the linked list?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
   A) O(1)  
   B) O(n)  
   C) O(\log n)  
   D) O(n \log n)

   answer: B — O(n)  
   explanation: There is no stored size, so counting requires walking every node once.

11. **In the worst case, the number of comparisons needed to search singly linked list of length n for a given element is** *[nipu bhai mcq 104]*  
   (a) log₂n  
   (b) O(n²)  
   (c) log₂n − 1  
   (d) n

   answer: d — n

12. **Consider the function defined below:** *[nipu bhai mcq 104]*  
   ```c
   struct item
   {
       int data;
       struct item* next;
   };
   int f(struct item *p)
   {
       return((p == NULL)||(p → next == NULL)||
       ((p→data <= p→ next→ data)&& (p→next)));
   }
   ```

   For a given linked list p, the function f returns 1 if and only if

   (a) The list is empty or has exactly one element.  
   (b) The elements in the list are sorted in non-decreasing order of data value.  
   (c) The elements in the list are sorted in non-increasing order of data value.  
   (d) Not all elements in the list have the same data value

   answer: b — The elements in the list are sorted in non-decreasing order of data value.

13. **Let P be a singly linked list. Let Q be the pointer to an intermediate node x in the list. What is the worst-case time complexity of the best-known algorithm to delete the node x from the list?** *[nipu bhai mcq 104]*  
   (a) O(n)  
   (b) O(logn)  
   (c) O(log²n)  
   (d) O(1)

   answer: a — O(n)

14. **What is the time complexity used for inserting a new node at the beginning of a singly linked list?** *[Ofc IT-2026 nipu bhai mcq 122]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O(n²)

   answer: a — O(1)

15. **In the worst case, the number of comparisons needed to search a singly linked list of length n for a given element is —** *[Combined Ofc(IT) -2024 nipu bhai mcq 122]*  
   (a) log(2\*n)  
   (b) n/2  
   (c) n  
   (d) log(2\*n) − 1

   answer: c — n

16. **In a circularly linked list organization, insertion of a record involves the modification of** *[nipu bhai mcq 125]*  
   (a) No pointer  
   (b) 1 pointer  
   (c) 2 pointers  
   (d) 3 pointers

   answer: c — 2 pointers

17. **Linked lists is not suitable for implementing** *[nipu bhai mcq 125]*  
   (a) Insertion sort  
   (b) Binary search  
   (c) Radix sort  
   (d) Polynomial manipulation

   answer: b — Binary search

18. **Which of the following operations is performed more efficiently by double linked list than by linear linked list?** *[nipu bhai mcq 126]*  
   (a) Deleting nodes whose location is given.  
   (b) Searching an unsorted list for a given item.  
   (c) Inserting a node after the node with a given location.  
   (d) Traversing the list to process each node.

   answer: b — Searching an unsorted list for a given item.

19. **If we want to find last node of a linked list then the correct coding is** *[nipu bhai mcq 126]*  
   (a) if (temp → link!= NULL) temp = temp → link  
   (b) if (temp→ data = Num) temp = temp → link  
   (c) while (temp → link!= NULL) temp = temp → link  
   (d) while (temp → link!= data) temp temp → link

   answer: c — while (temp → link!= NULL) temp = temp → link

20. **In linked list data is stored in** *[nipu bhai mcq 126]*  
   (a) Adjacent location  
   (b) Different location in memory  
   (c) Neither (a) nor (b)  
   (d) None of the above

   answer: b — Different location in memory

21. **---- is called self referential structure** *[nipu bhai mcq 126]*  
   (a) Linked list  
   (b) Stack  
   (c) Queue  
   (d) Graph

   answer: a — Linked list

22. **Correct declaration of linked list is** *[nipu bhai mcq 127]*  
   (a)  
   ```c
   struct node
   {
   int data;
   struct node * link:
   }
   ```
   (b)  
   ```c
   struct node*
   {
   int data:
   node * link;
   }
   ```
   (c)  
   ```c
   struct node
   {
   int data;
   node * link;
   }
   ```
   (d)  
   ```c
   struct node"
   {
   int data;
   struct node * link;
   }
   ```

   answer: a

23. **Which of the following is not good for linked list?** *[nipu bhai mcq 127]*  
   (a) Sorting  
   (b) Queues  
   (c) Binary reach  
   (d) None of these

   answer: c — Binary reach

24. **If we want to make the above function a last node then we want to have** *[nipu bhai mcq 127]*  
   (a) temp → data = NULL  
   (b) temp → link = NULL  
   (c) \*q → link = NULL  
   (d) None of the above

   answer: b — temp → link = NULL

25. **void function (struct node \*\*q, int num)** *[nipu bhai mcq 131]*  
   ```c
   {
       struct node * temp;
       temp = malloc(size of (struct node));
       temp → data = num;
       temp → link = *q
       *q = temp;
   }
   ```

   This is the function for inserting an element in the linked list at,

   (a) Beginning  
   (b) End  
   (c) Middle  
   (d) None of the above

   answer: a — Beginning

26. **The concatenation of two lists is to be performed in O(1) time. Which of the following implementations of a list could be used?** *[nipu bhai mcq 101]*  
   (a) Singly linked list  
   (b) Doubly linked list  
   (c) Circular doubly linked list  
   (d) Array implementation of list

   answer: c — Circular doubly linked list

27. **Linked list এর ন্যূনতম দুইটি field থাকে একটি হচ্ছে data field,তবে অন্যটি কি?** *[BPSC-AP-2020 nipu bhai mcq 103]*  
   (a) Pointer to char  
   (b) Node  
   (c) Pointer  
   (d) node

   answer: c — Pointer

28. **What is the term commonly used for inserting a new node at the beginning of a singly linked list?** *[Ofc IT-2026 nipu bhai mcq 103]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O($n^2$)

   answer: a — O(1)

29. **The address field of linked list** *[nipu bhai mcq 103]*  
   (a) contains address of the next node  
   (b) address of next pointer  
   (c) may contain NULL value  
   (d) Both (a) and (c)

   answer: d — Both (a) and (c)

30. **A list can be initialized to the empty list by which operation?** *[nipu bhai mcq 103]*  
   (a) List = 1  
   (b) List = 0  
   (c) List = Null  
   (d) None of these

   answer: c — List = Null

31. **In a circular linked list organization, insertion of a record involves modification of** *[nipu bhai mcq 103]*  
   (a) One pointer  
   (b) Two pointers  
   (c) Multiple pointers  
   (d) No pointer

   answer: b — Two pointers

32. **Linked lists are not suitable data structures of which one of the following problems?** *[nipu bhai mcq 103]*  
   (a) Insertion sort  
   (b) Binary search  
   (c) Radix sort  
   (d) Polynomial manipulation

   answer: b — Binary search

## Hashing & Hash Tables (23)

1. **Given a hash table with 25 slots that stores 2000 elements, the load factor for the hash table is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) 0.012506  
   (b) 1.25  
   (c) 80  
   (d) 8000

   answer: c — 80  
   explanation: Load factor is elements divided by slots, so 2000 ÷ 25 = 80.

2. **Which of the following symbol table implementation is best suited if access time is to be minimum?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Ofc(IT) -2024 nipu bhai mcq 123]*  
   (a) Linear list  
   (b) Linked list  
   (c) Hash table  
   (d) Self-organizing list

   answer: c — Hash table  
   explanation: A hash function computes the slot directly, giving average O(1) access, far faster than scanning a list.

3. **What data structure is often results in a time-space tradeoff by using extra memory to speed up operations?** *[Officer(IT)-2026 nipu bhai mcq 122]*  
   (a) Arrays  
   (b) Hash tables  
   (c) Stacks  
   (d) Queues

   answer: b — Hash tables

4. **Which of the following statement(s) is TRUE?** *[nipu bhai mcq 129]*  
   I. A hash function takes a message of arbitrary length and generates a fixed length code.

   II. A hash function takes a message of fixed length and generates a code of variable length.

   III. A hash function may give the same hash value for distinct messages.

   (a) I only  
   (b) II and III only  
   (c) I and III only  
   (d) II only

   answer: c — I and III only

5. **An advantage of chained hash table (external hashing) over the open addressing scheme is** *[nipu bhai mcq 130]*  
   (a) Worst case complexity of search operations is less  
   (b) Space used is less  
   (c) Deletion is easier  
   (d) None of the above

   answer: c — Deletion is easier

6. **Given the following input (4322, 1334, 1471, 9679, 1989, 6171, 6173, 4199) and the hash function x mod 10, which of the following statements are true?** *[nipu bhai mcq 130]*  
   1. 9679, 1989, 4199 hash to the same value

   2. 1471, 6171 hash to the same value

   3. All elements hash to the same value

   4. Each element hashes to a different value

   (a) 1 only  
   (b) 2 only  
   (c) 1 and 2 only  
   (d) 3 and 4 only

   answer: c — 1 and 2 only

7. **A hash table contains 10 buckets and uses linear probing to resolve collisions. The key values are integers and the hash function used is key % 10. If the values 43, 165, 62, 123, 142 are inserted in the table, in what location would the key value 142 be inserted?** *[nipu bhai mcq 130]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 6

   answer: c — 4

8. **What is the main advantage of using a hash table?** *[nipu bhai mcq 130]*  
   (a) Faster sorting  
   (b) Constant time search on average  
   (c) Memory efficiency  
   (d) Simple implementation

   answer: b — Constant time search on average

9. **Consider the hash table of size seven, with starting index zero, and a hash function (3r + 4) mod 7. Assuming the has table is initially empty, which of the following is the contents of the table when the sequence 1, 3, 8, 10 is inserted into the table using closed hashing? Note that- denotes an empty location in the table (b) 1, 8, 10, –, –, –, 3** *[nipu bhai mcq 130]*  
   (a) 8, –, –, –, –, –, 10  
   (b) 1, 8, 10, –, –, –, 3  
   (c) 1, –, –, –, –, –, 3  
   (d) 1, 10, 8, –, –, –, 3

   answer: b — 1, 8, 10, –, –, –, 3

10. **Consider a hash table of size 11 that uses open addressing with linear probing. Let /(k) k mod 11 be the hash function used. A sequence of records with keys 43 36 92 87 11 4 71 13 14 is inserted into an initially empty hash table, the bins of which are indexed from zero to ten. What is the index of the bin into which the last record is inserted?** *[nipu bhai mcq 130]*  
   (a) 3  
   (b) 4  
   (c) 6  
   (d) 7

   answer: d — 7

11. **Consider a hash table with 9 slots. The hash function is h(k) = k mod 9. The collisions are resolved by chaining. The following 9 keys are inserted in the order: 5, 28, 19, 15, 20, 33, 12, 17, 10 The maximum, minimum, and average chain lengths in the hash table, respectively, are** *[nipu bhai mcq 130]*  
   (a) 3.0, and 1  
   (b) 3, 3, and 3  
   (c) 4, 0, and 1  
   (d) 3,0, and 2

   answer: a — 3.0, and 1

12. **Consider a hash table with 100 slots. Collisions are resolved using chaining. Assuming simple uniform hashing, what is the probability that the first 3 slots are unfilled after the first 3 insertions?** *[nipu bhai mcq 131]*  
   (a) $(97 \times 97 \times 97)/100^3$  
   (b) $(99 \times 98 \times 97)/100^3$  
   (c) $(97 \times 96 \times 95)/100^3$  
   (d) $(97 \times 96 \times 95)/(3! \times 100^3)$

   answer: d — $(97 \times 96 \times 95)/(3! \times 100^3)$

13. **A hash function f defined as f(key) key mod 7, with linear probing, is used to insert the keys 37, 38, 72, 48, 98, 11, 56, into a table indexed from 0 to 6. What will be the location of key 11?** *[nipu bhai mcq 131]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: c — 5

14. **Which among the following is the best technique to handle collision?** *[nipu bhai mcq 131]*  
   (a) Quadratic probing  
   (b) Linear probing  
   (c) Double hashing  
   (d) Separate chaining

   answer: a — Quadratic probing

15. **An advantage of chained hash table over the open addressing scheme is** *[nipu bhai mcq 131]*  
   (a) Worst case complexity of search operation is less  
   (b) Space used is less  
   (c) Deletion easier  
   (d) None of the above

   answer: b — Space used is less

16. **The goal of hashing is to produce a search that takes** *[nipu bhai mcq 131]*  
   (a) O(1) time  
   (b) O(n2) time  
   (c) O(log n) time  
   (d) O(n log n) time

   answer: a — O(1) time

17. **What is the hash function used in Double Hashing?** *[nipu bhai mcq 131]*  
   (a) (h1(k) – i\*h2(k))mod m  
   (b) h1(k) + h2(k)  
   (c) (h1(k) + i\*h2(k))mod m  
   (d) (h1(k) + h2(k))mod m

   answer: c — (h1(k) + i\*h2(k))mod m

18. **Which of the following techniques offer better cache performance?** *[nipu bhai mcq 131]*  
   (a) Quadratic probing  
   (b) Linear probing  
   (c) Double hashing  
   (d) Rehashing

   answer: b — Linear probing

19. **The average search time of hashing with linear probing will be less if the load factor** *[nipu bhai mcq 166]*  
   (a) Is far less than one  
   (b) Equals one  
   (c) Is far greater than one  
   (d) None of these

   answer: a — Is far less than one

20. **A hash table can store a maximum of 10 records. Currently there are records in locations 1, 3, 4, 7,8,9,10. The probability of a new record going into location 2, with a hash function resolving collisions by linear probing is** *[nipu bhai mcq 166]*  
   (a) 0.6  
   (b) 0.1  
   (c) 0.2  
   (d) 0.5

   answer: a — 0.6

21. **Consider a hashing function that resolves collision by quadratic probing. Assume the address space is indexed from 1 to 8. Which of the following locations will never be probed if a collision occurs at position 4?** *[nipu bhai mcq 166]*  
   (a) 4  
   (b) 5  
   (c) 8  
   (d) 2

   answer: d — 2

22. **A hash table has space for 100 records. What is the probability of collision before the table is 10% full?** *[nipu bhai mcq 166]*  
   (a) 0.45  
   (b) 0.5  
   (c) 0.3  
   (d) 0.34 (approximately)

   answer: a — 0.45

23. **A hash function randomly distributes records one by one in a space that can hold x number of records. The probability that the m$^{th}$ record is the first record to result in collision is** *[nipu bhai mcq 166]*  
   (a) (x – 1) (x – 2)...(x – (m – 2))(m – 1)/X$^{m-1}$  
   (b) (x – 1)(x – 2)...(x – (m – 1))(m – 1)/X$^{m-1}$  
   (c) (x – 1)(x – 2)...(x – (m – 2))(m – 1)/X$^{m}$  
   (d) (x – 1)(x – 2)...(x – (m – 2))(m – 1)/X$^{m}$

   answer: a — (x – 1) (x – 2)...(x – (m – 2))(m – 1)/X$^{m-1}$

## Graphs & Graph Theory (17)

1. **What is the maximum number of edges in a simple graph with 5 vertices?** *[nipu bhai mcq 121]*  
   (a) 5  
   (b) 10  
   (c) 15  
   (d) 20

   answer: b — 10

2. **A graph in which every pair of vertices is connected by an edge is called:** *[nipu bhai mcq 121]*  
   (a) Null Graph  
   (b) Bipartite Graph  
   (c) Complete Graph  
   (d) Directed Graph

   answer: c — Complete Graph

3. **What is the degree of a vertex?** *[nipu bhai mcq 121]*  
   (a) Number of vertices in the graph  
   (b) Number of edges connected to the vertex  
   (c) Number of cycles in the graph  
   (d) Number of paths from the vertex

   answer: b — Number of edges connected to the vertex

4. **In any undirected graph, the sum of all vertex degrees equals:** *[nipu bhai mcq 121]*  
   (a) Number of vertices  
   (b) Number of edges  
   (c) Twice the number of edges  
   (d) Square of the number of edges

   answer: c — Twice the number of edges

5. **A tree with n vertices contains how many edges?** *[nipu bhai mcq 121]*  
   (a) n  
   (b) n+1  
   (c) n−1  
   (d) 2n

   answer: c — n−1

6. **Which graph contains no cycles?** *[nipu bhai mcq 121]*  
   (a) Complete Graph  
   (b) Tree  
   (c) Directed Graph  
   (d) Multigraph

   answer: b — Tree

7. **A graph whose vertices can be divided into two disjoint sets such that no two vertices in the same set are adjacent is called:** *[nipu bhai mcq 122]*  
   (a) Complete Graph  
   (b) Bipartite Graph  
   (c) Regular Graph  
   (d) Planar Graph

   answer: b — Bipartite Graph

8. **A graph is a collection of:** *[nipu bhai mcq 129]*  
   (a) Nodes and edges  
   (b) Trees and edges  
   (c) Arrays and linked lists  
   (d) Stacks and queues

   answer: a — Nodes and edges

9. **In a connected graph with n vertices and n – 1 edges, the graph must be:** *[nipu bhai mcq 129]*  
   (a) A tree  
   (b) A DAG  
   (c) A cycle  
   (d) A complete graph

   answer: a — A tree

10. **Which of the following abstract data types can be used to represent a many to many relation?** *[nipu bhai mcq 131]*  
   (a) Tree  
   (b) Stack  
   (c) Graph  
   (d) Queue

   answer: c — Graph

11. **The eccentricity of node labeled 5 in the graph in the figure** *[nipu bhai mcq 167]*  
   (a) 6  
   (b) 7  
   (c) 3  
   (d) 4

   answer: b — 7

12. **The center of the graph in above questions is the node labeled** *[nipu bhai mcq 167]*  
   (a) 1  
   (b) 3  
   (c) 2  
   (d) 4

   answer: d — 4

13. **Consider the graph in:** *[nipu bhai mcq 168]*  
   Which of the following is a valid strong component?

   (a) a, c, d  
   (b) a, b, d  
   (c) b, c, d  
   (d) a, b, c

   answer: d — a, b, c

14. **The minimum number of colors needed to color a graph having n (> 3) vertices and 2 edges is** *[nipu bhai mcq 168]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

   answer: c — 2

15. **The number of edges in a regular graph of degree d and n vertices is** *[nipu bhai mcq 168]*  
   (a) Maximum of n, d  
   (b) n + d  
   (c) nd  
   (d) nd/2

   answer: d — nd/2

16. **The maximum number of edges in n-nodes undirected graph without self loops is** *[nipu bhai mcq 169]*  
   (a) n$^2$  
   (b) $\frac{n(n-1)}{2}$  
   (c) n – 1  
   (d) $\frac{(n+1)(n)}{2}$

   answer: b — $\frac{n(n-1)}{2}$

17. **The minimum number of edges in a connected cyclic graph on n vertices is** *[nipu bhai mcq 173]*  
   (a) n – 1  
   (b) n  
   (c) n + 1  
   (d) None of these

   answer: b — n

## Data Structures & Algorithms (12)

### Core Data Structures & Algorithms Concepts (11)

1. **When sorting an array using randomized quicksort (pivot chosen randomly), what are the average-case and worst-case time complexities? [ যখন একটি অ্যারে randomized quicksort ব্যবহার করে sort করা হয় (pivot র‍্যান্ডমভাবে নির্বাচন করা হয়), তখন এর average-case এবং worst-case time complexity কী হবে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 216]]*  
   (a) O(n \\log n), O(n)  
   (b) O(n \\log n), O(n^2)  
   (c) O(n), O(n \\log n)  
   (d) O(n^2), O(n^2)

   answer: b — O(n log n), O(n²)  
   explanation: A random pivot makes balanced splits likely, giving O(n log n) on average, but an unlucky run of extreme pivots still degrades to O(n²).

2. **Which of the following is not a linear data structure? [ নিচের কোনটি linear data structure নয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 219]]*  
   (a) Queue  
   (b) Stack  
   (c) Tree  
   (d) Linked List

   answer: c — Tree  
   explanation: A tree branches into children rather than following one sequence, so it is non-linear.

3. **Which data structure follows FIFO (First In First Out) principle? [ কোন ডেটা স্ট্রাকচার FIFO (First In First Out) নীতি মেনে চলে? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*  
   (A) Stack  
   (B) Queue  
   (C) Tree  
   (D) Graph

   answer: B — Queue  
   explanation: A queue removes from the front in the same order items were added at the rear.

4. **How can you multiply two square 16\*16 matrices on a computer processor that can only handle 8\*8 matrix multiplications? Write an algorithm for this problem?** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 380]]*

   answer: Split each 16×16 matrix into four 8×8 blocks and use block multiplication  
   explanation: With A = [[A11,A12],[A21,A22]] and B likewise, C11 = A11B11 + A12B21, C12 = A11B12 + A12B22, C21 = A21B11 + A22B21, C22 = A21B12 + A22B22 — eight 8×8 multiplications and four 8×8 additions.

5. **How can a binary tree be represented using an array, and how are the positions of the left and right children determined based on the index of the parent node?** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 381]]*

   answer: Store the tree level by level in the array; for a parent at index i (1-based), left child = 2i, right child = 2i+1 and parent = i/2  
   explanation: With 0-based indexing the formulas become 2i+1 and 2i+2, and the parent is (i-1)/2; the scheme suits complete trees such as heaps because no space is wasted.

6. **a) একটি Stack এ 1, 2, 2, 3, 3, 3 push করা হলো। এরপর পর পর দুইবার pop করা হলো। এর পর আবারো pop করা হলে কোন সংখ্যা বের হবে।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 449]]*

   answer: 3  
   explanation: The stack holds 1,2,2,3,3,3 with the last 3 on top; two pops remove two 3s and the third pop returns the remaining 3.

7. **b) মনে কর একটি Sorted array রয়েছে। সেখান থেকে একটি সংখ্যা খুঁজে বের করতে হবে যা minimum সময় নিবে তখন তুমি কোন সার্চিং Algorithm ব্যবহার করবে?** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 449]]*

   answer: Binary search  
   explanation: On sorted data binary search halves the range at every step, finding the value in O(log n) instead of the O(n) of a linear scan.

8. **BIDS published many Monographs every year. Now write an algorithm to sort them.** *[Bangladesh Institute of Development Studies Programmer; Date: 06 July, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [bitbox it book 485]]*

   answer: Use merge sort on the monograph records, keyed on the chosen field (title, author or year)  
   explanation: Read the records into an array, split recursively until single elements remain, then merge sorted halves back together — guaranteed O(n log n) and stable, so equal keys keep their original order.

9. **The minimum number of stacks needed to implement a queue is—[ একটি কিউ (Queue) ইমপ্লিমেন্ট করার জন্য সর্বনিম্ন কয়টি স্ট্যাক (Stack) প্রয়োজন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 506]]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  
   explanation: Two stacks are enough: push onto the first, and when removing, pour it into the second so the order reverses into FIFO.

10. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be—[ ১১টি নোড বিশিষ্ট একটি বাইনারি ট্রিতে প্রতিটি নোডের হয় ০ অথবা ২টি চাইল্ড আছে। এই ট্রির সর্বোচ্চ উচ্চতা (Height) কত হবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 507]]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  
   explanation: 11 nodes in a full binary tree means 5 internal nodes, and putting one internal node per level stretches the height to 5.

11. **The following method, which is intended to find the maximum element of the integer array, is incorrect.[ অ্যারের সর্বোচ্চ মান খুঁজে বের করার নিচের মেথডটি ভুল কেন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 511-512]]*  
    ```java
    public int max(int[] a) {
        int max = 0;
        for(int i = 0; i < a.length; i++) {
            if(a[i] > max)
                max = a[i];
        }
        return max;
    }
    ```
    (a) It fails whenever the array contains a 0
    (b) It fails whenever the array contains a negative number
    (c) It fails whenever the array contains only negative numbers
    (d) It fails whenever the first element of the array is the largest

   answer: c — It fails whenever the array contains only negative numbers  
   explanation: max starts at 0, so if every element is below 0 no element ever beats it and the method wrongly returns 0; it should start from a[0].

### Off-topic / Misplaced Content (1)

1. **Which OS concept allows multiple processes to run simultaneously? [ কোন OS concept একাধিক process একসাথে চলার অনুমতি দেয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 219]]*  
   (a) Multithreading  
   (b) Multiprocessing  
   (c) Multilevel Queue  
   (d) Time slicing

   answer: b — Multiprocessing  
   explanation: Multiprocessing uses more than one CPU or core so processes genuinely run at the same instant, rather than merely interleaving.

## Priority Queue & Heap (12)

1. **Which data structure is preferred for Priority Queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*  
   (a) Heap Tree  
   (b) Graph  
   (c) Stack  
   (d) Table

   answer: a — Heap Tree  
   explanation: A binary heap keeps the highest-priority element at the root and supports insert and extract in O(log n).

2. **What is the best way to implement priority queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*  
   (a) Array  
   (b) Linked List  
   (c) Heap  
   (d) Stack

   answer: c — Heap  
   explanation: A heap gives O(log n) insertion and O(log n) removal of the top element, beating the O(n) of an array or list.

3. **In the priority queue, insertion and deletion take place at –** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*  
   a) Front and rear end  
   b) Only at the front end  
   c) Only at the rear end  
   d) Any position

   answer: a — Front and rear end  
   explanation: New elements enter at the rear and are positioned by priority, while removal always takes the highest-priority element from the front.

4. **What is the prototype of a priority queue?** *[nipu bhai mcq 111]*  
   (a) Time sharing system  
   (b) Batch processing system  
   (c) Multitasking  
   (d) None of these

   answer: a — Time sharing system

5. **Binary heap data structure look like** *[nipu bhai mcq 116]*  
   (a) Tree  
   (b) Complete binary tree  
   (c) Graph  
   (d) None of these

   answer: b — Complete binary tree

6. **Max-Heap data structure এর সবচেয়ে বড় নম্বরটি কোথায় থাকে?** *[BPSC-AP-2020 nipu bhai mcq 118]*  
   (a) Leaf  
   (b) Internal node  
   (c) Root  
   (d) Outside

   answer: c — Root

7. **In a heap with n elements with the smallest element at the root, the 7th smallest element can be found in time.** *[nipu bhai mcq 118]*  
   (a) θ(nlogn)  
   (b) θ(n)  
   (c) θ(logn)  
   (d) θ(1)

   answer: c — θ(logn)

8. **Which of the following is not an application of priority queue?** *[nipu bhai mcq 125]*  
   (a) Huffman codes  
   (b) Interrupt handling in operating system  
   (c) Undo operation in text editors  
   (d) Bayesian spam filter

   answer: c — Undo operation in text editors

9. **In a binary max heap containing n numbers, the smallest element can be found in time** *[nipu bhai mcq 128]*  
   (a) θ(n)  
   (b) θ (log n)  
   (c) θ(log log n)  
   (d) θ (1)

   answer: a — θ(n)

10. **Consider the process of inserting an element into a Max Heap, where the Max Heap is represented by an array. Suppose we perform a binary search on the path from the new leaf to the root to find the position for the newly inserted element, the number of comparisons performed is** *[nipu bhai mcq 128]*  
   (a) θ (logn)  
   (b) θ (log₂ log₂n)  
   (c) θ (n)  
   (d) θ (nlog₂n)

   answer: b — θ (log₂ log₂n)

11. **A priority queue is implemented as a Max-Heap Initially, it has 5 elements. The level-order traversal of the heap is: 10, 8, 5, 3, 2. Two new elements 1 and 7 are inserted into the heap in that order. The level-order traversal of the heap after the insertion of the elements is:** *[nipu bhai mcq 129]*  
   (a) 10, 8, 7, 3, 2, 1, 5  
   (b) 10, 8, 7, 2, 3, 1, 5  
   (c) 10, 8, 7, 1, 2, 3, 5  
   (d) 10, 8, 7, 5, 3, 2, 1

   answer: a — 10, 8, 7, 3, 2, 1, 5

12. **Consider the following array of elements (89, 19, 50, 17, 12, 15, 2, 5, 7, 11, 6, 9, 100). The minimum number of interchanges needed to convert it into a max-heap is** *[nipu bhai mcq 129]*  
   (a) 4  
   (b) 5  
   (c) 2  
   (d) 3

   answer: d — 3
