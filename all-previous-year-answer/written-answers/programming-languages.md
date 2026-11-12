<!-- TOC START -->
**Table of Contents** — 2 subtopics · 13 questions

- [Core Programming Languages (7)](#core-programming-languages-7)
  - [Programming Exercise (Leap Year) (1)](#programming-exercise-leap-year-1)
  - [AI Search Algorithms (1)](#ai-search-algorithms-1)
  - [Sustainable Development Goals (SDG) (2)](#sustainable-development-goals-sdg-2)
  - [RSA Algorithm & Cryptography (1)](#rsa-algorithm--cryptography-1)
  - [English Grammar Correction (1)](#english-grammar-correction-1)
  - [OS Page Replacement (LRU) (1)](#os-page-replacement-lru-1)
- [Visual Basic & .NET (6)](#visual-basic--net-6)

<!-- TOC END -->

---

## Core Programming Languages (7)

### Programming Exercise (Leap Year) (1)

1. **Write a C/JAVA program to determine if a given year is a leap year or not.** *[Dhaka Power Distribution Company (DPDC) Post: Junior Assistant Manager Exam Taker: BUET Date: 27.06.2025 [bitbox it book 81]]*


   Answer:

   The rule
   - A year is a **leap year** if it is **divisible by 4**, **except** that a year divisible by **100** is **not** a leap year **unless** it is also divisible by **400**.
   - Written the easy way round, test in this order:
   ```
   divisible by 400 ?  ->  LEAP          (2000, 2400)
   divisible by 100 ?  ->  NOT leap      (1700, 1800, 1900, 2100)
   divisible by   4 ?  ->  LEAP          (2020, 2024, 2028)
   otherwise           ->  NOT leap      (2023, 2025)
   ```

   Why the century exception exists
   - A solar year is about **365.2422** days, not 365.25. Adding one day every four years over-corrects by about 11 minutes a year, which drifts by about **3 days every 400 years**.
   - So the Gregorian calendar **removes 3 leap days per 400 years** by skipping the centuries not divisible by 400. That gives an average year of exactly 365.2425 days — accurate to about one day in 3,300 years.

   C program
   ```c
   #include <stdio.h>
   #include <stdbool.h>

   bool isLeapYear(int year) {
       if (year % 400 == 0) return true;    /* 2000, 2400 -> leap     */
       if (year % 100 == 0) return false;   /* 1900, 2100 -> not leap */
       return (year % 4 == 0);              /* 2024 -> leap           */
   }

   int main(void) {
       int year;
       printf("Enter a year: ");
       scanf("%d", &year);

       if (isLeapYear(year))
           printf("%d is a Leap Year.\n", year);
       else
           printf("%d is NOT a Leap Year.\n", year);
       return 0;
   }
   ```

   The same in one condition
   ```c
   if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))
       printf("Leap Year\n");
   ```

   Java version
   ```java
   import java.util.Scanner;

   public class LeapYear {
       public static boolean isLeapYear(int year) {
           return (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0);
       }

       public static void main(String[] args) {
           Scanner sc = new Scanner(System.in);
           System.out.print("Enter a year: ");
           int year = sc.nextInt();
           System.out.println(year + (isLeapYear(year) ? " is a Leap Year."
                                                       : " is NOT a Leap Year."));
       }
   }
   ```
   - Java also has a built-in: `java.time.Year.isLeap(year)`.

   Test cases

| Year | ÷400 | ÷100 | ÷4 | Result | Why |
|---|---|---|---|---|---|
| **2000** | yes | — | — | **Leap** | divisible by 400 |
| **1900** | no | yes | yes | **Not leap** | century, but not by 400 |
| **2024** | no | no | yes | **Leap** | divisible by 4, not a century |
| **2023** | no | no | no | **Not leap** | not divisible by 4 |
| **2100** | no | yes | yes | **Not leap** | century, not by 400 |

   Points to note
   - **The order of the tests matters.** Checking `year % 4` first and stopping there gives the wrong answer for 1900 and 2100 — the single most common mistake in this question.
   - Complexity: **time `O(1)`, space `O(1)`** — just three modulo operations.
   - A leap year has **366 days**, with 29 February added.

### AI Search Algorithms (1)

1. **Write down the difference between informed and uninformed search algorithm.** *[Dhaka Power Distribution Company (DPDC) Post: Junior Assistant Manager Exam Taker: BUET Date: 27.06.2025 [bitbox it book 82]]*


   Answer:

   The definitions
   - An **uninformed search** (also called **blind search**) uses **only the problem definition** — the start state, the possible moves and the goal test. It has **no idea** whether one state is closer to the goal than another, so it explores systematically in a fixed order.
   - An **informed search** (also called **heuristic search**) additionally uses a **heuristic function `h(n)`** — an estimate of the cost from state `n` to the goal. It uses that estimate to explore the **most promising** states first.

   The difference in one picture
   ```
   UNINFORMED : "try every road out of this junction, in order"
                it will find the city eventually, having walked most of the map

   INFORMED   : "the city is north-east, so try the north-east road first"
                it heads roughly the right way and walks far less
   ```

| Point | **Uninformed (Blind) Search** | **Informed (Heuristic) Search** |
|---|---|---|
| Extra knowledge used | **none** beyond the problem definition | a **heuristic** `h(n)` estimating the distance to the goal |
| How it chooses | a fixed, systematic order | the most promising node first |
| Efficiency | explores many useless states | explores far fewer — the search space is pruned |
| Speed | slower | **faster**, usually by a large factor |
| Memory | usually less per node | more — it stores heuristic values and a priority queue |
| Optimality | guaranteed by some (BFS on unit costs, UCS) | guaranteed by A\* **if the heuristic is admissible** |
| Completeness | BFS and UCS are complete; DFS is not | A\* is complete on a finite graph |
| Applies to | small or simple problems; when no heuristic exists | large search spaces where a good heuristic is available |
| Also called | blind search | heuristic search |
| **Examples** | **BFS**, **DFS**, **Uniform Cost Search (UCS)**, Depth-Limited Search (DLS), **Iterative Deepening DFS (IDDFS)**, bidirectional search | **A\***, **Greedy Best-First Search**, AO\*, Hill Climbing, Beam Search |

   What a heuristic is, concretely
   - In route finding, `h(n)` is usually the **straight-line distance** from `n` to the destination. It is easy to compute and never over-estimates the real road distance — which is exactly the property A\* needs.
   - A heuristic is **admissible** if it never over-estimates the true remaining cost. With an admissible heuristic, **A\* is guaranteed to find the optimal path**.
   - A\* chooses the node with the smallest `f(n) = g(n) + h(n)`, where `g(n)` is the cost already spent and `h(n)` the estimate of what remains.
   - Setting `h(n) = 0` turns A\* into Uniform Cost Search — which shows that uninformed search is simply **informed search with no information**.

   Points to note
   - The one-line distinction: **uninformed search knows where it has been; informed search also has an opinion about where to go next.**
   - A heuristic is only useful if it is **cheap to compute**. A perfect but expensive heuristic can be slower overall than no heuristic at all.
   - **Greedy best-first** uses `h(n)` alone and is fast but **not optimal**; **A\*** uses `g(n) + h(n)` and is optimal with an admissible heuristic. That is the pair examiners most often ask to be separated.

### Sustainable Development Goals (SDG) (2)

1. **Number of SDGs (Sustainable Development Goals)?** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 238]]*


   Answer: (This is a general-knowledge question that appears inside the programming-languages paper.)

   **There are 17 Sustainable Development Goals (SDGs).**

   The key figures

| Item | Value |
|---|---|
| **Goals** | **17** |
| **Targets** | **169** |
| Indicators | about **231** unique indicators |
| Adopted | **25 September 2015**, at the UN Summit in New York |
| Adopted by | all **193** UN member states |
| Document | *"Transforming our World: the 2030 Agenda for Sustainable Development"* |
| Period | **2016 – 2030** |
| Predecessor | the **Millennium Development Goals (MDGs)**, 8 goals, 2000–2015 |

   The 17 goals

| # | Goal |
|---|---|
| 1 | No Poverty |
| 2 | Zero Hunger |
| 3 | Good Health and Well-being |
| 4 | Quality Education |
| 5 | Gender Equality |
| 6 | Clean Water and Sanitation |
| 7 | Affordable and Clean Energy |
| 8 | Decent Work and Economic Growth |
| 9 | Industry, Innovation and Infrastructure |
| 10 | Reduced Inequalities |
| 11 | Sustainable Cities and Communities |
| 12 | Responsible Consumption and Production |
| 13 | Climate Action |
| 14 | Life Below Water |
| 15 | Life on Land |
| 16 | Peace, Justice and Strong Institutions |
| 17 | **Partnerships for the Goals** |

   Points to note
   - The three numbers most often asked together: **17 goals, 169 targets, 2030 deadline.**
   - The goals cover the **three dimensions** of sustainable development together — **economic, social and environmental** — and the UN states they are "integrated and indivisible", meaning progress on one should not come at the cost of another.
   - The guiding principle of the 2030 Agenda is **"Leave no one behind."**
   - **Goal 17** is different in kind from the rest: it is about the **means** — finance, technology, capacity building and global partnership — needed to reach the other 16.

2. **SDG বা “Sustainable Development Goal” কী?** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 331]]*


   Answer: (এটি সাধারণ জ্ঞানের প্রশ্ন, প্রোগ্রামিং ল্যাঙ্গুয়েজের ফাইলে ভুল করে এসেছে।)

   **SDG (Sustainable Development Goal) কী**
   - **টেকসই উন্নয়ন অভীষ্ট (SDG)** হলো জাতিসংঘ কর্তৃক গৃহীত **১৭টি বৈশ্বিক লক্ষ্যমাত্রার** একটি সমন্বিত কাঠামো, যার উদ্দেশ্য **২০৩০ সালের মধ্যে** দারিদ্র্য দূর করা, বৈষম্য কমানো, এবং পৃথিবীকে জলবায়ু পরিবর্তন থেকে রক্ষা করা।
   - **"টেকসই উন্নয়ন" (Sustainable Development)** বলতে বোঝায় — *এমন উন্নয়ন যা ভবিষ্যৎ প্রজন্মের চাহিদা পূরণের সক্ষমতা নষ্ট না করে বর্তমান প্রজন্মের চাহিদা পূরণ করে* (ব্রান্টল্যান্ড কমিশন, ১৯৮৭)।

   মূল তথ্য

| বিষয় | তথ্য |
|---|---|
| **মোট অভীষ্ট (Goals)** | **১৭টি** |
| **লক্ষ্যমাত্রা (Targets)** | **১৬৯টি** |
| সূচক (Indicators) | প্রায় **২৩১টি** |
| গৃহীত হয় | **২৫ সেপ্টেম্বর ২০১৫**, নিউ ইয়র্কে জাতিসংঘ সম্মেলনে |
| গ্রহণকারী | জাতিসংঘের **১৯৩টি** সদস্য রাষ্ট্র |
| দলিলের নাম | *"Transforming our World: the 2030 Agenda for Sustainable Development"* |
| মেয়াদ | **২০১৬ – ২০৩০** |
| পূর্বসূরি | **MDG (সহস্রাব্দ উন্নয়ন লক্ষ্যমাত্রা)** — ৮টি লক্ষ্য, ২০০০–২০১৫ |

   ১৭টি অভীষ্ট

| # | অভীষ্ট |
|---|---|
| ১ | দারিদ্র্যের অবসান |
| ২ | ক্ষুধামুক্তি |
| ৩ | সুস্বাস্থ্য ও কল্যাণ |
| ৪ | মানসম্মত শিক্ষা |
| ৫ | লিঙ্গ সমতা |
| ৬ | নিরাপদ পানি ও স্যানিটেশন |
| ৭ | সাশ্রয়ী ও পরিচ্ছন্ন জ্বালানি |
| ৮ | শোভন কাজ ও অর্থনৈতিক প্রবৃদ্ধি |
| ৯ | শিল্প, উদ্ভাবন ও অবকাঠামো |
| ১০ | অসমতার হ্রাস |
| ১১ | টেকসই নগর ও জনপদ |
| ১২ | পরিমিত ভোগ ও উৎপাদন |
| ১৩ | জলবায়ু বিষয়ক পদক্ষেপ |
| ১৪ | জলজ জীবন |
| ১৫ | স্থলজ জীবন |
| ১৬ | শান্তি, ন্যায়বিচার ও কার্যকর প্রতিষ্ঠান |
| ১৭ | অভীষ্ট অর্জনে অংশীদারিত্ব |

   তিনটি মাত্রা
   - SDG একসঙ্গে **অর্থনৈতিক, সামাজিক ও পরিবেশগত** — এই তিন মাত্রাকে ধারণ করে, এবং জাতিসংঘের ভাষায় এগুলো "integrated and indivisible", অর্থাৎ একটির অগ্রগতি অন্যটির ক্ষতি করে হওয়া উচিত নয়।
   - মূলমন্ত্র: **"Leave No One Behind"** — কাউকে পিছনে ফেলে নয়।

   মনে রাখার মতো
   - পরীক্ষায় সবচেয়ে বেশি জিজ্ঞাসিত তিনটি সংখ্যা: **১৭টি অভীষ্ট, ১৬৯টি লক্ষ্যমাত্রা, ২০৩০ সাল**।
   - **১৭ নম্বর অভীষ্ট** বাকিগুলোর থেকে ভিন্ন প্রকৃতির — এটি অন্য ১৬টি অর্জনের **উপায়** (অর্থায়ন, প্রযুক্তি, সক্ষমতা ও বৈশ্বিক অংশীদারিত্ব) নিয়ে।
   - বাংলাদেশে SDG বাস্তবায়ন সমন্বয়ের দায়িত্ব **প্রধানমন্ত্রীর কার্যালয়ের SDG বিষয়ক মুখ্য সমন্বয়কের** এবং **পরিকল্পনা কমিশনের**।

### RSA Algorithm & Cryptography (1)

1. **Write the RSA Algorithm used for public key cryptography.** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 318-319]]*


   Answer: **RSA** (Rivest–Shamir–Adleman, 1977) is the best-known **asymmetric** (public-key) algorithm. Its security rests on one fact: **multiplying two large primes is easy, but factoring the product back into those primes is computationally infeasible.**

   Step 1 — key generation
   ```
   1. Choose two large PRIME numbers, p and q.  Keep them SECRET.
   2. Compute  n = p x q                        (the "modulus", public)
   3. Compute  phi(n) = (p - 1) x (q - 1)       (Euler's totient, secret)
   4. Choose e such that  1 < e < phi(n)  and  gcd(e, phi(n)) = 1
                                                (the public exponent)
   5. Compute d such that  (d x e) mod phi(n) = 1
                                                (d is the modular inverse of e)
   6. PUBLIC  KEY = (n, e)     -> published to everyone
      PRIVATE KEY = (n, d)     -> never leaves the owner
      Then DESTROY p, q and phi(n).
   ```

   Step 2 — encryption and decryption
   $$C = M^{e} \bmod n \qquad\text{(encrypt with the receiver's PUBLIC key)}$$
   $$M = C^{d} \bmod n \qquad\text{(decrypt with the receiver's PRIVATE key)}$$
   - `M` is the message as a number, and it must satisfy `M < n`.

   Worked example with small numbers
   ```
   1. p = 3,  q = 11                 (small, for illustration only)
   2. n   = 3 x 11 = 33
   3. phi = (3-1)(11-1) = 2 x 10 = 20
   4. e   = 7        gcd(7, 20) = 1  ok
   5. d   : (d x 7) mod 20 = 1  ->  d = 3,  because 3 x 7 = 21, 21 mod 20 = 1
   6. Public key (33, 7)   Private key (33, 3)

   Encrypt M = 2 :  C = 2^7 mod 33 = 128 mod 33 = 29
   Decrypt C = 29:  M = 29^3 mod 33 = 24389 mod 33 = 2   <- the original message
   ```

   Why it is secure
   - An attacker sees only the **public** values `n` and `e`. To find `d` they would need `φ(n)`, and to find `φ(n)` they would need `p` and `q` — that is, they would have to **factor `n`**.
   - Factoring a 2048-bit `n` is beyond any known classical computer. The whole of RSA rests on that one asymmetry.

   Key sizes in practice
   - 1024-bit keys are **no longer considered safe**; **2048-bit** is the current minimum and **4096-bit** is used for long-lived keys. The tiny primes in the example above would be factored instantly.

   Uses
   - **TLS/HTTPS** — the certificate and, in older cipher suites, the key exchange.
   - **Digital signatures** — sign with the private key, verify with the public key.
   - **PGP/GPG** email encryption, **SSH** keys, software signing, online banking and e-commerce.

   Limitations
   - **Slow** — roughly 1000× slower than AES, so it is never used on bulk data. In practice RSA encrypts only a short **AES session key**, and AES encrypts the data. This is **hybrid cryptography**.
   - Needs **large keys**, which cost computation, storage and bandwidth.
   - Vulnerable to **side-channel attacks** (timing, power analysis) if implemented carelessly, and to **padding-oracle** attacks without proper padding (OAEP).
   - **Quantum vulnerable** — Shor's algorithm would factor `n` efficiently on a large quantum computer, which is why post-quantum algorithms are being standardised.

   Points to note
   - The reversal worth memorising: **encrypt with the receiver's public key; sign with the sender's private key.**
   - Textbook RSA as written above is **not** safe on its own: real implementations always add **padding (OAEP for encryption, PSS for signatures)**, because raw RSA is deterministic and therefore leaks information.
   - **ECC** (elliptic-curve cryptography) gives the same security as RSA with far smaller keys — a 256-bit ECC key is about as strong as a 3072-bit RSA key — so new systems increasingly prefer it.

   The key pair in use
   ![Public-key encryption in which the sender encrypts with the recipient's public key and only the matching private key can decrypt the message](images/public-key-encryption-gfg.jpg)

   *RSA is **asymmetric**: two mathematically linked keys, one published and one kept secret. Encrypt with the public key and only the private key opens it (confidentiality); encrypt with the private key and anyone can verify it came from you (digital signature). (Diagram: GeeksforGeeks, "Public Key Encryption".)*

   ![The RSA algorithm worked through with small numbers: choosing two primes, computing n and φ(n), selecting e, deriving d, and encrypting and decrypting a message](images/rsa-example-gfg.webp)

   *The steps, in order: pick two large primes **p** and **q**; compute **n = p·q** and **φ(n) = (p−1)(q−1)**; choose **e** coprime to φ(n); find **d** such that **e·d ≡ 1 (mod φ(n))**. Then **C = Mᵉ mod n** encrypts and **M = Cᵈ mod n** decrypts. Its security rests on the fact that factoring a large **n** back into p and q is computationally infeasible. (Diagram: GeeksforGeeks, "RSA Algorithm in Cryptography".)*

### English Grammar Correction (1)

1. **Change the following sentences as directed:** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 330]]*
(a) He is capable to do the work. (Correct the sentence) (b) It is high time he leave the place. (Use the right form of verb) (c) Honesty is the best policy. (Transform the sentence into comparative degree) (d) Man is never content with long life. (e) The player (wear) Jersey No-10 is Messy. (Use the right form of verb) (f) I had been there. (Complete the sentence) (g) John, Tom and his friends were going to the playground. (Correct the sentence) (h) Four years - long time to complete the course. (Fill in the gap) (i) He is not loyal to me. (Correct the sentence) (j) He has said to me, “When will you come?” (Change the narration)

Answer:
    - (a) Corrected: He is capable of doing the work.
    - (b) Right form of verb: It is high time he left the place.
    - (c) Comparative degree: Honesty is better than any other policy.
    - (d) Affirmative transformation: Man is always discontented with short life.
    - (e) Right form of verb: The player wearing Jersey No-10 is Messi.
    - (f) Completed sentence: I had been there before the storm began.
    - (g) Corrected: John, Tom and their friends were going to the playground.
    - (h) Fill in the gap: Four years is a long time to complete the course.
    - (i) Corrected: He is not loyal to me. (The sentence is already grammatically correct).
    - (j) Indirect narration: He has asked me when I would come (or would go).

### OS Page Replacement (LRU) (1)

1. **Consider the page reference of LRU Page Replacement Algorithm string in 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 3. Assume number for frame 4. Find number of page faults.** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 397]]*

Answer:
    Given Reference String: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 3
    Number of Memory Frames = 4

    Step-by-Step Execution:
    - 1. Ref `7`: Frames `[7, -, -, -]` $\to$ Page Fault 1
    - 2. Ref `0`: Frames `[7, 0, -, -]` $\to$ Page Fault 2
    - 3. Ref `1`: Frames `[7, 0, 1, -]` $\to$ Page Fault 3
    - 4. Ref `2`: Frames `[7, 0, 1, 2]` $\to$ Page Fault 4
    - 5. Ref `0`: Frames `[7, 0, 1, 2]` $\to$ Hit (Recency: 7, 1, 2, 0)
    - 6. Ref `3`: Frames full. LRU page is `7`. Replace `7` with `3` $\to$ `[3, 0, 1, 2]` $\to$ Page Fault 5 (Recency: 1, 2, 0, 3)
    - 7. Ref `0`: Frames `[3, 0, 1, 2]` $\to$ Hit (Recency: 1, 2, 3, 0)
    - 8. Ref `4`: Frames full. LRU page is `1`. Replace `1` with `4` $\to$ `[3, 0, 4, 2]` $\to$ Page Fault 6 (Recency: 2, 3, 0, 4)
    - 9. Ref `2`: Frames `[3, 0, 4, 2]` $\to$ Hit (Recency: 3, 0, 4, 2)
    - 10. Ref `3`: Frames `[3, 0, 4, 2]` $\to$ Hit (Recency: 0, 4, 2, 3)
    - 11. Ref `0`: Frames `[3, 0, 4, 2]` $\to$ Hit (Recency: 4, 2, 3, 0)
    - 12. Ref `3`: Frames `[3, 0, 4, 2]` $\to$ Hit (Recency: 4, 2, 0, 3)
    - 13. Ref `2`: Frames `[3, 0, 4, 2]` $\to$ Hit (Recency: 4, 0, 3, 2)
    - 14. Ref `3`: Frames `[3, 0, 4, 2]` $\to$ Hit (Recency: 4, 0, 2, 3)

    Summary:
    - Total Page Faults = 6
    - Total Hits = 8

## Visual Basic & .NET (6)

1. **What is .NET framework? Write down the different component of .NET Framework.** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1056 (ET: AUST)]*, *[Probashi Kallyan Bank Programmer 2019 compact it 1158 (ET: AUST)]*

Answer: What the .NET Framework is
   - The `.NET Framework` is Microsoft's platform for building and running applications on Windows: a `runtime` that executes code plus a large `class library` of ready-made functionality. Its defining feature is `language independence` — C#, VB.NET, F#, C++/CLI all compile to the same intermediate language (CIL), so a VB.NET class can be inherited by a C# class.

   The components
   ```
      1. CLR  - Common Language Runtime: execution engine - JIT
                compilation, garbage collection, exception handling,
                type safety, thread management, security.
      2. CTS  - Common Type System: makes C# int / VB.NET Integer the
                same type underneath, enabling cross-language use.
      3. CLS  - Common Language Specification: subset of CTS - the
                minimum rules every .NET language must follow.
      4. BCL  - Base Class Library: System, collections, file I/O,
                threading, networking.
      5. FCL  - Framework Class Library: BCL + ASP.NET, ADO.NET,
                WinForms/WPF, LINQ, XML, WCF.
      6. CIL/MSIL - CPU-independent intermediate code every compiler
                produces.
      7. ASSEMBLIES - unit of deployment (.dll/.exe): CIL + metadata
                + manifest.
      8. JIT COMPILER - converts CIL to native code, method by method,
                on first call.
      9. CAS  - Code Access Security: restricts code by its origin.
   ```

   Architecture
   ```
      +------------------------------------------------+
      | Applications : ASP.NET , WinForms , WPF , WCF   |
      +------------------------------------------------+
      |  FCL - Framework Class Library (includes BCL)   |
      +------------------------------------------------+
      |  CLR : JIT , Garbage Collector , CTS , CLS ,    |
      |        security , exception handling            |
      +------------------------------------------------+
      |               Windows Operating System          |
      +------------------------------------------------+
   ```
   - `Managed code` runs under the CLR (memory, type safety, security handled for you); `unmanaged code` manages its own memory.
   - Successor: `.NET Core`/`.NET` (5, 6, 7+) is cross-platform and open source; the classic Framework is Windows-only and gets no new features.

   The pieces of the framework
   ![The .NET Framework architecture showing the Common Language Runtime at the base, the Framework Class Library above it, and the application models — ASP.NET, Windows Forms, WPF and ADO.NET — built on top](images/dotnet-components-gfg.jpg)

   *Two things make up the framework: the **CLR** (Common Language Runtime), which executes the code and manages memory, security and exceptions, and the **FCL** (Framework Class Library), the enormous set of ready-made classes every .NET language shares. On top of those sit the application models — ASP.NET for the web, Windows Forms and WPF for the desktop, ADO.NET for data. (Diagram: GeeksforGeeks, "Introduction to .NET Framework".)*

2. **What is CLR in .NET framework? List the components of .NET Framework.** *[Bangladesh Television Assistant Programmer 2019 compact it 1066 (ET: N/A)]*, *[Investment Corporation Bangladesh Assistant Programmer 2017 compact it 1216 (ET: N/A)]*

Answer: What CLR is
   - `CLR` (Common Language Runtime) is the .NET Framework's execution engine — the virtual machine that runs .NET programs. Code running under it is `managed code`: the CLR manages its memory, type safety and security.

   What the CLR does
   ```
      JIT COMPILATION    - compiles CIL to native code per method, on
                           first call; the result is cached.
      GARBAGE COLLECTION - frees unreferenced objects automatically.
      MEMORY MANAGEMENT  - allocates/compacts the managed heap.
      TYPE SAFETY        - no raw pointer arithmetic in managed code.
      EXCEPTION HANDLING - one model shared by every .NET language.
      THREAD MANAGEMENT  - thread pool, sync, async support.
      SECURITY (CAS)     - what code may do depends on its origin.
      INTEROPERABILITY   - all languages share CIL, so a VB.NET class
                           can be inherited by a C# class.
   ```

   The components of the .NET Framework
   ```
      1. CLR   Common Language Runtime - the execution engine.
      2. CTS   Common Type System - C# int and VB.NET Integer are the
               same type underneath.
      3. CLS   Common Language Specification - subset of CTS; minimum
               interoperability rules.
      4. BCL   Base Class Library - System, collections, file I/O,
               threading, networking.
      5. FCL   Framework Class Library - BCL + ASP.NET, ADO.NET,
               WinForms, WPF, LINQ, XML, WCF.
      6. CIL   Common Intermediate Language - CPU-independent code
               every compiler emits.
      7. ASSEMBLIES - unit of deployment: .dll/.exe with CIL, metadata,
               manifest.
      8. JIT COMPILER - CIL to native code, on demand.
      9. CAS   Code Access Security.
   ```

   Layered view
   ```
      +------------------------------------------------+
      | ASP.NET , WinForms , WPF , WCF , ADO.NET        |
      +------------------------------------------------+
      |   FCL - Framework Class Library (includes BCL)  |
      +------------------------------------------------+
      |   CLR : JIT , GC , CTS , CLS , security         |
      +------------------------------------------------+
      |              Windows Operating System           |
      +------------------------------------------------+
   ```
   - The CLR is to .NET what the `JVM` is to Java, but the JVM targets one language on many platforms, while the CLR was designed for `many languages` on one platform (though `.NET Core` made it cross-platform too).

   What the CLR actually does
   ![The .NET compilation and execution flow: source code in any .NET language compiled to Common Intermediate Language, then just-in-time compiled by the CLR into native machine code at run time](images/dotnet-clr-flow-gfg.jpg)

   *The **CLR** is .NET's virtual machine. C#, VB.NET and F# all compile not to machine code but to **CIL** (Common Intermediate Language) packaged in an assembly; at run time the CLR's **JIT compiler** turns that into native instructions for the actual processor. That indirection is what gives .NET language interoperability, automatic **garbage collection**, type safety and exception handling. (Diagram: GeeksforGeeks, "Introduction to .NET Framework".)*

3. **List the components of .NET Framework.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162 (ET: N/A)]*

Answer: The components of the .NET Framework
   ```
      1. CLR   Common Language Runtime - execution engine: JIT
               compilation, garbage collection, memory management,
               type safety, exception handling, threading, security.
      2. CTS   Common Type System - C# int and VB.NET Integer are the
               same type underneath, enabling cross-language inheritance.
      3. CLS   Common Language Specification - subset of CTS; minimum
               rules every .NET language must follow to interoperate.
      4. BCL   Base Class Library - System, collections, strings,
               file I/O, threading, networking.
      5. FCL   Framework Class Library - includes BCL, plus ASP.NET
               (web), ADO.NET (database), WinForms/WPF (desktop),
               LINQ, XML, WCF.
      6. CIL/MSIL - Common Intermediate Language: CPU-independent code
               every compiler produces.
      7. ASSEMBLIES - unit of deployment: .dll/.exe with CIL, metadata,
               manifest, resources.
      8. JIT COMPILER - CIL to native code, method by method, cached
               after first call.
      9. CAS   Code Access Security - limits code by its origin.
     10. CLI   Common Language Infrastructure - the published standard
               (ECMA-335) the whole design follows.
   ```

   Architecture
   ```
      +------------------------------------------------+
      | ASP.NET , WinForms , WPF , WCF , ADO.NET        |
      +------------------------------------------------+
      |   FCL - Framework Class Library (includes BCL)  |
      +------------------------------------------------+
      |   CLR : JIT , Garbage Collector , CTS , CLS ,   |
      |         exception handling , security           |
      +------------------------------------------------+
      |              Windows Operating System           |
      +------------------------------------------------+
   ```
   - The pair examiners often ask to distinguish: `CTS` is the complete type system; `CLS` is the smaller subset of rules that guarantees cross-language interoperability — every CLS rule is a CTS rule, not the reverse.

   The component stack
   ![The layered components of the .NET Framework, from the CLR through the class library to the application frameworks](images/dotnet-components-gfg.jpg)

   *Listed bottom-up: **CLR**, **CTS** (Common Type System) and **CLS** (Common Language Specification), **FCL / BCL**, then ADO.NET, ASP.NET, Windows Forms, WPF and WCF. (Diagram: GeeksforGeeks, "Introduction to .NET Framework".)*

4. **Write down the component of .NET Framework.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1175 (ET: N/A)]*

Answer: The components of the .NET Framework
   ```
      1. CLR - COMMON LANGUAGE RUNTIME
           The execution engine. Provides JIT compilation, garbage
           collection, memory management, type safety, exception
           handling, threading and security.

      2. CTS - COMMON TYPE SYSTEM
           The rules for declaring and using types, so that C# int and
           VB.NET Integer are the same type underneath. This makes
           cross-language inheritance possible.

      3. CLS - COMMON LANGUAGE SPECIFICATION
           A SUBSET of CTS : the minimum rules a language must obey to
           interoperate with the other .NET languages.

      4. BCL - BASE CLASS LIBRARY
           Core classes : System, collections, strings, file I/O,
           threading, networking.

      5. FCL - FRAMEWORK CLASS LIBRARY
           Includes the BCL, plus ASP.NET (web), ADO.NET (database),
           Windows Forms and WPF (desktop), LINQ, XML and WCF.

      6. CIL / MSIL
           The CPU-independent intermediate code every .NET compiler
           emits.

      7. ASSEMBLIES
           The unit of deployment - a .dll or .exe holding CIL,
           metadata, a manifest and resources.

      8. JIT COMPILER
           Turns CIL into native code, method by method, on first call.

      9. CAS - CODE ACCESS SECURITY
           Restricts what code may do, based on its origin.
   ```

   Layered view
   ```
      +------------------------------------------------+
      | ASP.NET , WinForms , WPF , WCF , ADO.NET        |
      +------------------------------------------------+
      |   FCL - Framework Class Library (includes BCL)  |
      +------------------------------------------------+
      |   CLR : JIT , GC , CTS , CLS , security         |
      +------------------------------------------------+
      |              Windows Operating System           |
      +------------------------------------------------+
   ```

   How the pieces fit together
   ```
      C# / VB.NET source
           |  compiler
           v
      CIL + metadata , packaged as an ASSEMBLY
           |  CLR loads , JIT compiles
           v
      native machine code , with the GARBAGE COLLECTOR managing memory
   ```
   - The `CLR` is the one component to name first if only one is asked for — everything else either feeds it (CIL, assemblies) or is used by code running on it (BCL, FCL).

   The parts in one picture
   ![The .NET Framework shown as layers with the runtime at the bottom and the application models at the top](images/dotnet-components-gfg.jpg)

   *If the examiner wants a list, give the CLR and the class library first — everything else is built on those two. (Diagram: GeeksforGeeks, "Introduction to .NET Framework".)*

5. **What is garbage collection? Write down the difference between garbage collection in .NET 4 and earlier version of .NET** *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1219 (ET: N/A)]*

Answer: What garbage collection is
   - `Garbage collection (GC)` is automatic memory management. The runtime finds objects that the program can no longer reach and frees the memory they occupy, so the programmer never calls `delete` or `free`.
   ```
      The rule : an object is GARBAGE when NO REFERENCE reaches it
      from a ROOT.

      Roots = static fields , local variables on the stack , CPU
              registers , GC handles.

           root ---> A ---> B          A and B are REACHABLE - keep
                     C ---> D          C and D are UNREACHABLE - free
   ```
   - What it prevents: `memory leaks`, `dangling pointers` and `double free` — three of the commonest bugs in C and C++.

   The generational heap in .NET
   ```
      The GC exploits the observation that MOST OBJECTS DIE YOUNG.

      GEN 0   newly created , small objects.
              Collected very often , and very fast.
      GEN 1   survivors of one Gen 0 collection.
              A buffer between short-lived and long-lived objects.
      GEN 2   long-lived objects - static data, caches.
              Collected rarely , because it is expensive.
      LOH     Large Object Heap - objects over 85,000 bytes.
              Collected with Gen 2 , and NOT compacted by default.
   ```
   ```
      Phases of a collection :
           MARK    - walk from the roots and mark everything reachable
           SWEEP   - treat everything unmarked as free
           COMPACT - slide surviving objects together, so free memory
                     is one contiguous block and allocation stays a
                     simple pointer bump
   ```

   Garbage collection in .NET 4 compared with earlier versions

   | Point | Before .NET 4 | .NET 4 and later |
   |---|---|---|
   | Mode for Gen 2 | `Concurrent GC` | `Background GC` |
   | Gen 0/1 during a Gen 2 collection | `Blocked` — must wait | `Allowed` to run |
   | User threads during Gen 2 | Suspended when a Gen 0/1 collection was needed | Keep running far longer |
   | Pause times | Longer and less predictable | `Shorter`, more predictable |
   | Where supported in .NET 4 | Concurrent, workstation only | Background, `workstation` only |
   | Server GC | Suspends threads for the whole collection | Background server GC arrived in `.NET 4.5` |

   The key change
   ```
      BEFORE .NET 4 (Concurrent GC): a background thread collected
      Gen 2, but a needed Gen 0/1 collection during that pass BLOCKED
      the program's threads until it finished.

      .NET 4 (Background GC): an ephemeral Gen 0/1 collection can now
      run IN THE MIDDLE of a background Gen 2 pass, so the app no
      longer waits - pauses are much shorter, a real win for
      interactive / latency-sensitive apps.
   ```

   Other .NET 4 additions
   ```
      GC.Collect(gen, GCCollectionMode.Optimized) - collect only if
           worthwhile.
      GCSettings.LatencyMode (SustainedLowLatency in 4.5) - suppress
           blocking Gen 2 collections during a critical phase.
      LOH compaction added later, in .NET 4.5.1.
   ```

   - Two practical points: the GC manages `managed memory` only — unmanaged resources (files, sockets, DB connections) still need `Dispose()`/`using`. And calling `GC.Collect()` manually is usually a mistake, since it forces a full collection that the GC's own heuristics would normally avoid.

   Where garbage collection happens
   ![The .NET execution flow in which source is compiled to intermediate language and the CLR JIT-compiles and runs it, managing memory automatically](images/dotnet-clr-flow-gfg.jpg)

   ***Garbage collection** is the CLR reclaiming heap memory that no live reference points to, so the programmer never calls `free()` and cannot leak in the C sense. It works in **generations** — objects that survive a collection are promoted, because most objects die young. (Diagram: GeeksforGeeks, "Introduction to .NET Framework".)*

6. **What is .NET framework? Write the main components of .NET framework?** *[Agrani Bank Ltd. Officer (ICT) 2017 compact it 1224 (ET: N/A)]*

Answer: What the .NET Framework is
   - The `.NET Framework` is Microsoft's platform for building and running applications on Windows: a `runtime` that executes the code plus a large `class library` of ready-made functionality. Its defining feature is `language independence` — C#, VB.NET and F# all compile to the same intermediate language (CIL), so a VB.NET class can be inherited by a C# class. It also gives the developer automatic memory management (GC), type safety and a uniform exception model across languages.

   The main components
   ```
      1. CLR - Common Language Runtime: execution engine - JIT
               compilation, garbage collection, type safety, exception
               handling, thread management, security.
      2. CTS - Common Type System: C# int and VB.NET Integer are one
               and the same type underneath.
      3. CLS - Common Language Specification: subset of CTS - minimum
               rules so code is consumable from any .NET language.
      4. BCL - Base Class Library: System, collections, strings,
               file I/O, threading, networking.
      5. FCL - Framework Class Library: BCL + ASP.NET (web), ADO.NET
               (database), WinForms/WPF (desktop UI), LINQ, XML, WCF.
      6. CIL/MSIL - the CPU-independent intermediate code.
      7. ASSEMBLIES - the .dll/.exe unit of deployment, holding CIL,
               metadata, a manifest and resources.
      8. JIT COMPILER - CIL to native code, method by method.
      9. CAS - Code Access Security.
   ```

   Architecture
   ```
      +------------------------------------------------+
      | ASP.NET , WinForms , WPF , WCF , ADO.NET        |
      +------------------------------------------------+
      |   FCL - Framework Class Library (includes BCL)  |
      +------------------------------------------------+
      |   CLR : JIT , Garbage Collector , CTS , CLS ,   |
      |         exception handling , security           |
      +------------------------------------------------+
      |              Windows Operating System           |
      +------------------------------------------------+
   ```
   - `Managed code` runs under the CLR, which handles its memory, types and security; `unmanaged code` manages its own. The classic `.NET Framework` is Windows-only with no new features; its successor `.NET Core`/`.NET` (5, 6, 7+) is open source and cross-platform.

   The framework at a glance
   ![The .NET Framework architecture with the Common Language Runtime, the Framework Class Library and the application frameworks layered above](images/dotnet-components-gfg.jpg)

   *.NET Framework is Microsoft's managed execution platform: write in any .NET language, compile to a common intermediate language, and let one runtime execute it with memory and security handled for you. (Diagram: GeeksforGeeks, "Introduction to .NET Framework".)*
