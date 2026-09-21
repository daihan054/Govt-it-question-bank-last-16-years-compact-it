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

Source: Cloud IT Online Batch 13/14 — Assignment for written exam.

---

## Data Structures (8)

1. **In a B+ tree, each node can have a maximum of 4 child pointers (order m = 4). From height 0 to height 2 (where height 0 is the root), what is the maximum number of keys that can be stored across all nodes in the tree?**

2. **You have two stacks. Explain the logic required to implement a Queue (FIFO) using only these two stacks.**

3. **Problem solved more efficiently in adjacency list representation then adjacency matrix representation and problem solved more effective in adjacency matrix adjacency list.**

4. **Consider a hash table of size 13 strong entities with integer keys. Suppose the hash function is h(k) = k mod 13. Insert in the given order entries with keys 10, 3, 6, 16, 17, 19, 10, 3, 6, 16, 17, 19 into the hash table using linear probing to resolve collisions. Show all the work.**

5. **Given an adjacency list representation for a complete binary tree on 7 vertices, give the equivalent adjacency matrix representation. Assume that vertices are numbered from 1 to 7 as in a binary heap.**

6. **Linked list, doubly linked list and circular linked list explains with diagram.**

7. **Difference between Stack and Queue. Write about 2 problems solved by stack and queue.**

8. **What is Hash function? Describe it.**

## Programming & Problem Solving (8)

1. **Draw or describe a Flowchart to determine the largest of three distinct numbers (A, B, C).**

2. **Write a function to find the smallest element from an array.**

3. **Given two integers A and B as input, write a program to compute the least common multiple (LCM) of A and B.**

4. **Write a code in C/C++ that will output the 2nd largest number. (If N ≥ 1)**

5. **Write a Program Prime number print from 1 to n.**

6. **Write a Program Floyd's triangle n=5:**

   ```text
   1
   0 1
   1 0 1
   0 1 0 1
   1 0 1 0 1
   ```

7. **Write a C Program Find sum of the series:**

   ```text
   1+2+4+7+11+…….+N
   ```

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

## Algorithms (7)

1. **Compare BFS & DFS with examples.**

2. **Explain the time complexity of merge sort. Best, Average, Worst.**

3. **Describe step-by-step how Binary Search locates a target value in a sorted array. Why does it fail if the array is unsorted?**

4. **Explain the logic of "Bubble Sort". Why is it considered inefficient for large datasets compared to Merge Sort?**

5. **How to Determine the weighted graph has negative cycle?**

6. **X is an integer stream of N numbers. You have to select 2 data P and Q such that A≤(P+Q)≤B. Write an algorithm / pseudocode / C program to find how many ways you can select P & The time complexity must be O(NlogN).**

7. **Solve Fibonacci series using dynamic programming.**

## Database (DBMS & SQL) (7)

1. **Consider a concurrent transaction schedule involving two data items, X and Y.**

   * T1: Read(X), Write(X), Read(Y), Write(Y)
   * T2: Read(Y), Write(Y), Read(X), Write(X)

   **Describe how the standard 2PL protocol treats these transactions. Contrast with Strict 2PL.**

2. **You are designing a database for a Library. Explain the relationship between a "Book" table and a "Borrower" table. Is it 1-to-1, 1-to-Many, or Many-to-Many? Justify your answer.**

3. **Assuming an Employees table with the structure: employee_id, employee_name, department_id, and salary.**
   **a. To find the total number of employees in each department.**
   **b. To calculate the average salary across all employees in the organization.**

4. **Suppose that we have a relational database with the following tables. Underlined attributes represent primary keys:**

   * Movies (mid, title, year)
   * People (pid, name)
   * Genres (gid, genre)
   * HasRole (pid, mid, role)
   * HasGenre (gid, mid)

   **Write an SQL query to return the number of movies that are romantic comedies.**

5. **What is the full meaning of SQL? List of the aggregate function. Write SQL Query of a table and its output.**

6. **Draw the ER diagram of the Library management system.**

7. **Discuss about different types of relations in DBMS.**

## Computer Networks (6)

1. **Compare between TCP and UDP: their connection, reliability, speed. One real-life use case of UDP.**

2. **Apply the concept of IP addressing and routing to explain how packets are delivered across networks using Open Shortest Path First (OSPF) at the network layer.**

3. **Explain the logic of a "Checksum". How is it used to verify data integrity during file transfer?**

4. **CRC is a redundancy error technique used to determine the error. Suppose the original data is 11100 and the divisor is 1001.**

5. **In order to prevent that, the company decided to add end-to-end encryption techniques. Which layer of the OSI model is suitable to work in, considering parameters like development time, software maintainability, and development cost? Give reasons for your concepts.**

6. **Write down the functionality of OSI model.**

## Computer Network Security (5)

1. **Attacker steals private key of website that uses transport layer security and remains undetected. What can be done with a private key?**

2. **A & B two frames in a browser loaded from different origins. Why is it a reasonable security policy to allow A to navigate B to another origin based only on whether the display area of A contains dis-pare of B and A has the control over area.**

3. **Describe a man-in-the-middle attack on the Diffie-Hellman key exchange protocol in which the adversary generates two public key pairs for the attack.**

4. **Preserving confidentiality, integrity, and availability of data is a restatement of the concern over falsification, masquerade, and denial of service. Explain how the first three concepts relate to the last four.**

5. **Difference between spoofing and sniffing.**

## Software Engineering (4)

1. **Assume a banking application wants to add a fingerprint system for their App. Write one functional requirement and one security requirement.**

2. **What is Version Control (e.g., Git)? Explain the specific difference between "Committing" code and "Pushing" code.**

3. **Which system did you build for a real-life software project? What problems you faced during that time and how to solve this?**

4. **Given the following values, compute function point when all complexity adjustment factor (CAF) and weighting factors are average:**

   * User Input = 50
   * User Output = 40
   * User Inquiries = 35
   * User Files = 6
   * External Interface = 4

## Object-Oriented Programming (3)

1. **Explain the concept of Inheritance in Object-Oriented Programming. Name and briefly describe three common types of inheritance used in OOP.**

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

3. **What is Polymorphism? Discuss about different types of Polymorphism with example?**

## AI & Machine Learning (3)

1. **Suppose your dataset has missing values and noise. How would you preprocess it?**

2. **Construct a logical argument explaining why a heuristic (like A search) can be faster than a blind search (like BFS), even if it doesn't guarantee the absolute shortest path in all cases.**

3. **Compare and contrast the three fundamental paradigms of Machine Learning: Supervised Learning, Unsupervised Learning, and Reinforcement Learning.**

## Digital Logic Design (1)

1. **What is a Universal Gate? Prove that the NAND Gate is a Universal Gate.**

## Operating System (1)

1. **What is Multithreading programming? Why is multithreading used in programming?**

## Mathematics (1)

1. **A rectangle and a square have the same area. The square has a perimeter of 32 meters. The width of the rectangle is 4 meters. Find the length of the rectangle (in meters).**
