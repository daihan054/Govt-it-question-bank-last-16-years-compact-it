<!-- TOC START -->
**Table of Contents** — 6 subtopics · 74 questions

- [Sorting Algorithms (20)](#sorting-algorithms-20)
  - [Sorting Algorithms (19)](#sorting-algorithms-19)
  - [Off-topic / Misplaced (Data Compression) (1)](#off-topic--misplaced-data-compression-1)
- [Searching Algorithms (20)](#searching-algorithms-20)
- [Graph Algorithms (14)](#graph-algorithms-14)
- [Algorithm Design Paradigms (9)](#algorithm-design-paradigms-9)
  - [Algorithm Design Paradigms (5)](#algorithm-design-paradigms-5)
  - [Algorithm Fundamentals & Definition (4)](#algorithm-fundamentals--definition-4)
- [Dynamic Programming & Greedy (6)](#dynamic-programming--greedy-6)
- [Complexity & Analysis (5)](#complexity--analysis-5)

<!-- TOC END -->

---

## Sorting Algorithms (20)

### Sorting Algorithms (19)

1. **Which of the following sorting algorithms can be used to sort a random linked list with minimum time complexity?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*  
   (a) Insertion sort  
   (b) Quick sort  
   (c) Heap sort  
   (d) Merge sort

   answer: d — Merge sort  
   explanation: Linked List সর্ট করার জন্য Merge sort সবচেয়ে কার্যকর কারণ এটি random access (নির্দিষ্ট index-এ সরাসরি যাওয়া) ছাড়াই শুধু pointer পরিবর্তন করে কাজ করে — Linked list-এ pointer manipulation O(1) তাই merge step খুব efficient। এর Time Complexity সব ক্ষেত্রে O(n log n) এবং Linked list-এ এটি O(1) extra space-এ কাজ করে (array-র মতো auxiliary array দরকার হয় না, কারণ nodes পুনর্বিন্যাস করলেই হয়)। Quick sort ও Heap sort-এ random access দরকার পড়ে — Quick sort-এ pivot selection এবং partition, Heap sort-এ heap-ification-এ index-based access দরকার হয় — যা Linked list-এ O(n) সময় নেয়, তাই এরা Linked list-এ কম দক্ষ।

2. **Which of the following sorting algorithms is a divide and conquer algorithm?** *[NPCBL Executive Trainee (Software) 2023 compact it 41 (ET: N/A)]*  
   a) merge sort  
   b) Bubble sort  
   c) Insertion sort  
   d) Counting sort

   answer: a — merge sort  
   explanation: Merge sort হলো একটি Divide and Conquer (ভাগ করো এবং জয় করো) অ্যালগরিদমের ক্লাসিক উদাহরণ — এটি তিনটি ধাপে কাজ করে: (১) Divide: array-কে মাঝামাঝি ভেঙে দুই ভাগ করা, (২) Conquer: প্রতিটি অর্ধেক পুনরাবৃত্তিমূলকভাবে (recursively) সর্ট করা, (৩) Combine/Merge: দুটি সর্ট করা অর্ধেক একত্রিত করে সম্পূর্ণ সর্ট করা array তৈরি করা। Bubble sort ও Insertion sort হলো comparison-based iterative algorithms (কোনো divide নেই), আর Counting sort একটি non-comparison integer sorting algorithm। মনে রাখার টিপস: Divide and Conquer ব্যবহার করে Merge sort, Quick sort, Binary search।

3. **What is the complexity of Merge sort?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) O(n² log n)  
   (b) O(n log n)  
   (c) O(n²)  
   (d) O(n)

   answer: b — O(n log n)  
   explanation: Merge sort-এর Time Complexity সব ক্ষেত্রে (Best, Average ও Worst case) সমানভাবে O(n log n) — এটাই এর বিশেষত্ব। কারণ: প্রতিটি recursion level-এ n টি element merge করতে O(n) সময় লাগে, আর array-টি সম্পূর্ণ বিভক্ত হতে log n টি level তৈরি হয়; তাই মোট = O(n) × O(log n) = O(n log n)। Space Complexity হলো O(n) কারণ merge step-এ একটি auxiliary array লাগে। এটি Stable sort এবং Linked list-এর জন্য আদর্শ। Quick sort average-এ O(n log n) কিন্তু worst-case-এ O(n²) — Merge sort-এর সুবিধা হলো এটি সবসময় O(n log n) নিশ্চিত করে।

4. **Which of the following sort algorithms has execution time that is least dependent on initial ordering of the input?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) Merge Sort  
   (b) Insertion Sort  
   (c) Selection Sort  
   (d) Quick Sort

   answer: c — Selection Sort  
   explanation: Selection sort-এর execution time ইনপুটের initial ordering-এর উপর সবচেয়ে কম নির্ভরশীল, কারণ এটি সর্বদা একই পদ্ধতিতে কাজ করে — প্রতিটি pass-এ unsorted অংশের সম্পূর্ণ array scan করে সবচেয়ে ছোট element খোঁজে এবং সঠিক জায়গায় রাখে। ইনপুট sorted হোক বা না হোক, এটি সবসময় n(n-1)/2 টি comparison করে, তাই Best, Average ও Worst case সবই O(n²)। Insertion sort-এর Best case O(n) (already sorted), Bubble sort-ও O(n) best case, আর Quick sort worst case O(n²) হয় যখন সবচেয়ে ছোট বা বড় element pivot হয় — তাই এরা সবাই initial ordering-এ প্রভাবিত হয়।

5. **If we have a very small amount of additional memory, but a large number of items to sort, which of the following sorting algorithm should we use?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)]*  
   (ক) Merge sort  
   (খ) Heap sort  
   (গ) Bubble sort  
   (ঘ) Bogo sort

   answer: খ — Heap sort  
   explanation: Heap sort হলো আদর্শ in-place sorting algorithm যা O(1) extra space-এ কাজ করে — এটি মূল array-র মধ্যেই Max-Heap বা Min-Heap তৈরি করে এবং একে একে বড় element সরিয়ে sort করে, কোনো বাড়তি array দরকার হয় না। একই সাথে এর Time Complexity সব ক্ষেত্রে O(n log n) যা বড় dataset-এর জন্য দক্ষ। Merge sort-এ O(n) extra space লাগে (আলাদা auxiliary array), Bubble sort O(n²) হওয়ায় large data-র জন্য অদক্ষ, আর Bogo sort random shuffle করে তাই এটি প্র্যাক্টিক্যাল নয়। তাই "কম memory + বড় data" = Heap sort।

6. **Which is correct characteristic of Selection Sort?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Time complexity O(n)  
   b) Not Comparison-based sorting algorithm  
   c) Time complexity O(n²)  
   d) It is not in place sort

   answer: c — Time complexity O(n²)  
   explanation: Selection sort-এর Time Complexity হলো O(n²) সব ক্ষেত্রে (Best, Average ও Worst case), কারণ n টি element sort করতে এটি n-1 pass নেয় এবং প্রতিটি pass-এ unsorted অংশের সব elements স্ক্যান করে minimum খোঁজে। মোট comparison সংখ্যা = (n-1) + (n-2) + ... + 1 = n(n-1)/2 = O(n²)। এটি একটি comparison-based (দুটি element তুলনা করে কাজ করে), in-place (extra memory O(1)) এবং unstable (সমান element-এর relative order পরিবর্তন হতে পারে) sorting algorithm। Selection sort-এর বিশেষত্ব হলো swap সংখ্যা মাত্র O(n) — প্রতিটি pass-এ সর্বোচ্চ ১টি swap।

7. **Which is correct for Merge sort–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*  
   a) Time complexity, O(n²)  
   b) Time complexity, O (n log n)  
   c) Time complexity, O (log n)  
   d) Not stable sort

   answer: b — Time complexity, O (n log n)  
   explanation: Merge sort-এর Time Complexity সব ক্ষেত্রে O(n log n) এবং এটি একটি Stable sort অ্যালগরিদম — stable মানে হলো সমান মানের দুটি element sort-এর পরেও তাদের original relative order বজায় রাখে (যেমন: যদি দুটি '5' থাকে, sort-এর পরে যেটি আগে ছিল সেটি আগেই থাকবে)। এটি Divide and Conquer paradigm ব্যবহার করে। Merge sort-এর সুবিধা: guaranteed O(n log n), stable, Linked list-এর জন্য সেরা, large external data sort-এর জন্য আদর্শ। অসুবিধা: O(n) extra space দরকার। মনে রাখুন: "Merge sort = stable + O(n log n) সবসময়"।

8. **Which of the following is not an in-place algorithm?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*  
   a. Insertion sort  
   b. Selection sort  
   c. Merge sort  
   d. Heap sort

   answer: c — Merge sort  
   explanation: In-place algorithm হলো যে algorithm sort করার সময় ইনপুট array ছাড়া কোনো উল্লেখযোগ্য extra memory ব্যবহার করে না (সাধারণত O(1) বা O(log n) extra space)। Insertion sort, Selection sort ও Heap sort — সবাই in-place কারণ এরা মূল array-র মধ্যেই swap ও re-arrangement করে। কিন্তু Merge sort-এ দুটি অর্ধেক merge করার সময় একটি temporary auxiliary array দরকার হয়, যা O(n) extra space নেয় — তাই এটি in-place নয়। এই কারণেই memory-constrained system-এ Merge sort-এর চেয়ে Heap sort পছন্দ করা হয়।

9. **An inversion in an array A[] is a pair (A[i], A[j]) such that A[i]>A[j] and i<j. An array will have maximum number of inversions if it is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*  
   a. Sorted in increasing order  
   b. Sorted in decreasing order  
   c. Sorted in alternate fashion  
   d. Both A and B

   answer: b — Sorted in decreasing order  
   explanation: Inversion হলো এমন একটি pair (i, j) যেখানে i < j কিন্তু A[i] > A[j], অর্থাৎ বড় সংখ্যাটি ছোটটির আগে আছে — এটি একটি "disorder" পরিমাপ করে। যখন array সম্পূর্ণ decreasing order-এ থাকে (যেমন: [5, 4, 3, 2, 1]), তখন প্রতিটি element তার পরের সব elements-এর চেয়ে বড়, তাই প্রতিটি pair-ই একটি inversion হয়। মোট inversion সংখ্যা = n(n-1)/2 যা maximum সম্ভব। Increasing order-এ inversion = 0 (already sorted)। Inversion গণনা একটি গুরুত্বপূর্ণ concept কারণ Bubble sort-এ swap সংখ্যা = inversion সংখ্যা, এবং Merge sort দিয়ে O(n log n)-এ inversion count করা যায়।

10. **Given a sequence, S= {1, 2, 3, 8, 15, 10}; which of the following algorithms will be the fastest to sort this sequence in ascending order?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*  
    a) Bubble sort  
    b) Merge sort  
    c) Quick sort  
    d) Heap sort

    answer: a — Bubble sort  
    explanation: দেওয়া sequence {1, 2, 3, 8, 15, 10} প্রায় sorted — শুধু শেষের দিকে ছোট ব্যতিক্রম (15 এবং 10 জায়গামতো নেই)। এই almost-sorted ছোট ডেটার জন্য Bubble sort সবচেয়ে দ্রুত কারণ: (১) ডেটা ছোট তাই n² complexity কোনো সমস্যা নয়, (২) Bubble sort-এর optimized version একটি pass-এ কোনো swap না হলে বন্ধ হয়ে যায় — এখানে মাত্র ১-২ pass-এই সম্পন্ন হবে, (৩) Merge sort ও Quick sort-এ recursion overhead আছে। বড় এবং unsorted ডেটায় Merge sort/Quick sort দ্রুততর, কিন্তু ছোট ও প্রায়-সর্টিত ডেটায় Insertion sort বা Bubble sort বাস্তবে দ্রুততর।

11. **কোন Algorithm টি দ্রুত sorting করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
    A) Bubble sort  
    B) Selection sort  
    C) Quick sort  
    D) Insertion sort

    answer: C — Quick sort  
    explanation: দেওয়া অপশনগুলোর মধ্যে Quick sort সাধারণত সবচেয়ে দ্রুত কারণ এর Average case Time Complexity O(n log n) এবং এর in-place nature ও excellent cache locality বাস্তব পারফরম্যান্সে বড় ভূমিকা রাখে — একই O(n log n)-এর Merge sort-এর চেয়েও Quick sort real-world-এ প্রায়শই দ্রুত কারণ cache miss কম হয়। Bubble sort, Selection sort ও Insertion sort — তিনটিই O(n²) average case, তাই বড় ডেটায় অনেক ধীর। Quick sort-এর worst case O(n²) হয় যখন pivot সবসময় সবচেয়ে ছোট বা বড় element হয়, কিন্তু random pivot বা median-of-three দিয়ে এটি এড়ানো যায়।

12. **Which of the following is not a stable sorting algorithm in its typical implementation?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*  
    A) Selection Sort  
    B) Quick Sort  
    C) Merge sort  
    D) Insertion Sort

    answer: B — Quick Sort  
    explanation: Stable sorting algorithm মানে যেখানে সমান key-এর দুটি element sort-এর পরেও তাদের আগের relative order বজায় রাখে। Merge sort stable (merge step-এ equal element-এ left-half-কে priority দেওয়া হয়) এবং Insertion sort stable (সমান element shift করার সময় pass করে দেয়), কিন্তু Selection sort unstable (দূরবর্তী swap সমান element-এর order নষ্ট করতে পারে) এবং Quick sort unstable (partition step-এ দূরবর্তী swap করা হয় যা সমান element-এর order পরিবর্তন করে)। মনে রাখুন: "Stable sorts = Merge sort, Insertion sort, Bubble sort, Counting sort, Radix sort"।

13. **You have to sort 1GB of data with only 100MB of available main memory. Which sorting technique will be more appropriate?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*  
    A) Heap sort  
    B) Insertion sort  
    C) Quick sort  
    D) Merge sort

    answer: D — Merge sort  
    explanation: যখন sort করার data (1 GB) মূল RAM (100 MB) এর চেয়ে অনেক বড়, তখন External Sorting দরকার হয় — সম্পূর্ণ data একসাথে memory-তে রাখা সম্ভব নয়। External Merge Sort-এ: প্রথমে data-কে 100 MB-র chunk-এ ভাগ করে প্রতিটি chunk memory-তে load করে sort করে disk-এ লেখা হয়, তারপর সেই sorted chunk-গুলো পর্যায়ক্রমে merge করা হয় — এই process Merge sort-এর sequential access pattern-এর সাথে disk I/O-র জন্য আদর্শ। Heap sort ও Quick sort disk-এ random access করতে হয় যা অত্যন্ত ধীর। "External sorting = Merge sort" এই সংযোগ মনে রাখা গুরুত্বপূর্ণ।

14. **Randomized quicksort is an extension of quicksort where the pivot is chosen randomly. What is the worst-case complexity of sorting n numbers using randomized quicksort?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*  
    A) O(n)  
    B) O(n²)  
    C) O (n log n)  
    D) O(n!)

    answer: B — O(n²)  
    explanation: Randomized Quick sort-এ pivot র‍্যান্ডমভাবে বেছে নেওয়া হয় যাতে worst-case (সবসময় সবচেয়ে ছোট বা বড় pivot বেছে নেওয়া) এর সম্ভাবনা কমানো যায়। এর Expected (গড়) Time Complexity O(n log n)। কিন্তু theoretically worst-case তখনও O(n²) কারণ সম্ভাবনা যাই হোক, যদি সব random choice-ই খারাপ pivot বেছে নেয় (খুবই unlikely কিন্তু theoretically সম্ভব), তাহলে প্রতিবার সবচেয়ে unbalanced partition হবে। Standard Quick sort-এর worst case O(n²) randomly এড়াতে Randomized Quick sort ব্যবহার হয়, কিন্তু এর theoretic worst-case bound এখনও O(n²) রয়ে যায়।

15. **The complexity of Bubble sort algorithm is-** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Probashi Kallyan Bank Assistant Programmer: 2019 compact it 217 (ET: AUST)]*  
    A) O(n)  
    B) O(log n)  
    C) O(n²)  
    D) O(n log n)

    answer: C — O(n²)  
    explanation: Bubble sort এর কাজ হলো পাশাপাশি দুটি element compare করা এবং বড়টিকে ডানে পাঠানো (bubble up করা) — এটি n-1 টি pass নেয় এবং প্রতিটি pass-এ n-1, n-2, ... 1 টি comparison হয়, মোট comparison = n(n-1)/2 ≈ O(n²)। Average ও Worst case উভয়ই O(n²)। Best case (already sorted) O(n) যদি optimized version ব্যবহার করা হয় (no-swap early exit)। Bubble sort-এ Swap সংখ্যাও O(n²) হতে পারে তাই এটি Insertion sort-এর চেয়েও slow। Bubble sort মূলত শিক্ষামূলক উদ্দেশ্যে পড়ানো হয়, বাস্তবে কম ব্যবহৃত হয়।

16. **Bubble sort algorithm sorts n data items using?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
    A) O(n²) Comparisons  
    B) O(n) Comparisons  
    C) O(n log n) Comparisons  
    D) O(n) Comparisons

    answer: A — O(n²) Comparisons  
    explanation: Bubble sort-এ n টি item sort করতে মোট comparison সংখ্যা হিসাব করা হয়: প্রথম pass-এ n-1 comparison, দ্বিতীয় pass-এ n-2, ... শেষ pass-এ 1 comparison। মোট = (n-1) + (n-2) + ... + 1 = n(n-1)/2 ≈ n²/2 = O(n²)। এই কারণেই Bubble sort large dataset-এ অদক্ষ। প্রতিটি comparison-এ একটি potential swap হয় তাই swap সংখ্যাও worst case-এ O(n²)। মনে রাখুন: Bubble sort, Selection sort ও Insertion sort — তিনটিই O(n²) comparison ব্যবহার করে, এরা সবাই "quadratic sorting algorithms"।

17. **Quicksort can be categorized as:** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
    A) Brute force technique  
    B) Divide and conquer  
    C) Greedy algorithm  
    D) Dynamic programming

    answer: B — Divide and conquer  
    explanation: Quick sort Divide and Conquer paradigm ব্যবহার করে — এটি তিনটি ধাপে কাজ করে: (১) Divide: একটি pivot element বেছে নিয়ে array-কে দুই ভাগে ভাগ করে — pivot-এর বাম দিকে ছোট ও ডান দিকে বড় elements রাখা হয় (partition step), (২) Conquer: দুই অর্ধেককে recursively sort করা, (৩) Combine: কোনো extra combine step নেই কারণ partition step-এই সব সঠিক জায়গায় আসে। Merge sort-ও Divide and Conquer, কিন্তু পার্থক্য হলো Merge sort-এ Combine step (merge) কঠিন এবং Divide step সহজ, Quick sort-এ Divide step (partition) কঠিন এবং Combine step নেই।

18. **The complexity of Bubble sort algorithm is-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
    A) O(n)  
    B) O(log n)  
    C) O(n²)  
    D) O(n log n)

    answer: C — O(n²)  
    explanation: Bubble sort-এর Average ও Worst case Time Complexity O(n²) কারণ nested loop ব্যবহার করে প্রতিটি element প্রতিটি অন্য element-এর সাথে compare করে। Best case O(n) তখনই হয় যখন array ইতিমধ্যে sorted এবং algorithm "no swap occurred this pass" detect করে early exit নেয় (optimized version)। Sorting algorithm-গুলোর complexity তুলনা: O(n) — Counting/Radix sort (specific cases), O(n log n) — Merge/Quick/Heap sort, O(n²) — Bubble/Insertion/Selection sort। পরীক্ষায় complexity জিজ্ঞেস করলে এই তিনটি ক্যাটাগরি মনে রাখুন।

19. **Which is the slowest algorithm?** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*  
    A) Bubble Sort  
    B) Quick sort  
    C) Heap sort  
    D) None

    answer: A — Bubble Sort  
    explanation: অপশনগুলোর মধ্যে Bubble sort সবচেয়ে ধীরগতির কারণ এর Average ও Worst case Time Complexity O(n²) এবং এটি অনেক বেশি swap করে (Quick sort ও Heap sort-এর তুলনায়)। Quick sort Average case-এ O(n log n) এবং Heap sort সব ক্ষেত্রে O(n log n) — তারা অনেক দ্রুত। এছাড়া Bubble sort-এর cache performance খারাপ এবং practical constant factor বড়। অপশনে যদি Insertion sort থাকত, সেটিও O(n²) কিন্তু Bubble sort-এর চেয়ে কিছুটা দ্রুত কারণ Insertion sort-এ comparison ও swap সংখ্যা generally কম। Bubble sort মূলত educational purpose-এ পড়ানো হয়।

### Off-topic / Misplaced (Data Compression) (1)

1. **Which of the following techniques is popular for Data Compression?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)]*  
   a) Alpha-Beta pruning  
   b) Checksum  
   c) Huffman Coding  
   d) Red Black Tree

   answer: c — Huffman Coding  
   explanation: Huffman Coding হলো সবচেয়ে জনপ্রিয় Lossless Data Compression টেকনিক যা Greedy algorithm ব্যবহার করে optimal prefix-free binary code তৈরি করে। মূল ধারণা: বেশি ব্যবহৃত character-কে ছোট binary code দাও এবং কম ব্যবহৃতকে লম্বা code দাও — যেমন 'e' অনেক বার থাকলে তাকে '01' দাও, বিরল 'z'কে '10110' দাও। এটি min-heap/priority queue দিয়ে Huffman tree তৈরি করে O(n log n)-এ কাজ করে। JPEG, MP3, ZIP, PDF-এ Huffman coding ব্যবহৃত হয়। Alpha-Beta pruning হলো game tree search-এর pruning technique, Checksum হলো error detection, Red Black Tree হলো self-balancing BST — এগুলো compression নয়।

## Searching Algorithms (20)

1. **What are the advantages of Linear Search over Binary Search?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*  
   (a) The array is ordered.  
   (b) Less number of comparison  
   (c) less time and space complexity  
   (d) Linear search can be used irrespective of whether the array is sorted or not

   answer: d — Linear search can be used irrespective of whether the array is sorted or not  
   explanation: Linear search-এর সবচেয়ে বড় সুবিধা হলো এটি sorted এবং unsorted উভয় প্রকার list-এ কাজ করে — কোনো pre-condition নেই। Binary search ব্যবহার করতে হলে অবশ্যই data আগে sort করা থাকতে হবে, যদি data unsorted হয় তাহলে Binary search প্রযোজ্য নয়। Linear search O(n) হলেও, যদি data unsorted থাকে বা একবারই search করতে হয় তাহলে sort (O(n log n)) করে তারপর Binary search করার চেয়ে সরাসরি Linear search করা বেশি দক্ষ। এছাড়া Linked list-এ Binary search কার্যকর নয় কারণ random access নেই, কিন্তু Linear search সেখানেও কাজ করে।

2. **Linear search is also called _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*  
   a) Random Search  
   b) Sequential search  
   c) Perfect search  
   d) None

   answer: b — Sequential search  
   explanation: Linear search-কে Sequential search বলা হয় কারণ এটি list-এর প্রথম element থেকে শুরু করে একে একে (sequentially) প্রতিটি element পরীক্ষা করে লক্ষ্য element খোঁজে। যদি element খুঁজে পায় তাহলে সেই position return করে, না পেলে শেষ পর্যন্ত গিয়ে "not found" জানায়। এর Time Complexity: Best case O(1) (প্রথম element-এই পেলে), Worst case O(n) (শেষে আছে বা নেই), Average case O(n/2) = O(n)। Space Complexity O(1)। এটি sorted বা unsorted যেকোনো data structure-এ কাজ করে এবং implementation সহজ।

3. **Which of the following is not the required condition for a binary search algorithm?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) The list must be sorted  
   (b) There should be direct access to the middle element in any sub list  
   (c) There must be a mechanism to delete and/or insert elements in the list.  
   (d) Number values should only be present

   answer: c — There must be a mechanism to delete and/or insert elements in the list  
   explanation: Binary search-এর জন্য দুটি মূল শর্ত: (১) List অবশ্যই sorted থাকতে হবে — কারণ এটি middle element-এর সাথে তুলনা করে সিদ্ধান্ত নেয় কোন অর্ধেকে যাবে, (২) Middle element-এ direct (random) access থাকতে হবে — তাই array-এ ভালো কাজ করে কিন্তু Linked list-এ কম কার্যকর। Insert/Delete mechanism Binary search-এর কোনো requirement নয় — এটি শুধু read/search করে, কোনো modification করে না। Option (d) ভুল কারণ Binary search numbers ছাড়াও যেকোনো comparable data-তে কাজ করে (যেমন: strings alphabetically sorted হলে)।

4. **What is the worst case time complexity of linear search algorithm?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*  
   (ক) O(1)  
   (খ) O(n)  
   (গ) O(log n)  
   (ঘ) O(n²)

   answer: খ — O(n)  
   explanation: Linear search-এর Worst case হলো যখন target element list-এর একদম শেষে থাকে অথবা list-এ মোটেও নেই — তখন সবগুলো n টি element পরীক্ষা করতে হয়, তাই Worst case Time Complexity O(n)। Best case O(1) (প্রথম element-এই পাওয়া গেলে), Average case O(n/2) = O(n)। Space complexity O(1) কারণ কোনো extra memory লাগে না। Binary search-এর Worst case O(log n), তাই Binary search Linear search-এর চেয়ে দ্রুত — কিন্তু sorted data-র শর্ত আছে। যদি "unsorted data, একটিমাত্র search" বলে, তাহলে Linear search-ই একমাত্র option।

5. **Which of the following search algorithm requires less memory?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)]*  
   (ক) Optimal Search  
   (খ) Breadth-First Search  
   (গ) Depth First Search  
   (ঘ) Linear Search

   answer: গ — Depth First Search  
   explanation: DFS (Depth First Search) BFS-এর চেয়ে কম memory ব্যবহার করে কারণ DFS শুধু current path (root থেকে current node পর্যন্ত) stack-এ রাখে — এর Space Complexity O(d) যেখানে d হলো graph-এর depth বা height। BFS-এ পুরো current level-এর সব nodes queue-এ রাখতে হয় — wide graph-এ এটি exponentially বড় হয়ে O(w) space নেয় যেখানে w হলো সর্বোচ্চ width। উদাহরণ: binary tree-তে DFS স্ট্যাকে সর্বোচ্চ O(h) nodes থাকে কিন্তু BFS-এ leaf level-এ n/2 nodes queue-এ থাকতে পারে। তাই "less memory = DFS"।

6. **Which searching algorithm can take O (1) time to find a data from a list?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Tree search  
   b) Linear Search  
   c) Binary Search  
   d) Hashing

   answer: d — Hashing  
   explanation: Hashing একমাত্র searching technique যা Average case-এ O(1) সময়ে data খুঁজে পায়। Hash function ইনপুট key-কে directly একটি array index-এ map করে — কোনো comparison বা traversal ছাড়াই সরাসরি সেই slot-এ যাওয়া যায়। উদাহরণ: dictionary বা Python-এর dict, Hash table। Collision (দুটি key একই slot-এ) হলে worst case O(n) হতে পারে কিন্তু average case O(1)। Linear search O(n), Binary search O(log n), Tree search O(log n) — কেউই O(1) দিতে পারে না। মনে রাখুন: "O(1) search = Hashing"।

7. **In binary search, what is the average number of comparison required for search an element in a list if the number of elements is n–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*  
   a) 2/n  
   b) n  
   c) log2n  
   d) n - 1

   answer: c — log2n  
   explanation: Binary search প্রতিটি comparison-এ search space অর্ধেক করে দেয় — প্রথম comparison-এ n element → n/2, দ্বিতীয়তে → n/4, ... এভাবে k-তম comparison-এ n/2^k element থাকে। যখন 1 টি element বাকি থাকে: n/2^k = 1 → k = log₂n। তাই Average এবং Worst case উভয়েই প্রায় log₂n comparison লাগে। উদাহরণ: 1024 element-এ Binary search সর্বোচ্চ log₂1024 = 10 comparison করে, কিন্তু Linear search 1024 comparison করতে পারে। এই লগারিদমিক growth-ই Binary search-কে large data-তে এত efficient করে।

8. **The Average-case Time Complexity of the binary search algorithm is-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*  
   (a) O(n/2 logn)  
   (b) O(n log n)  
   (c) O(log n)  
   (d) O(1)

   answer: c — O(log n)  
   explanation: Binary search-এর Time Complexity তিনটি case-এ: Best case O(1) (target প্রথম middle-এ পাওয়া গেলে), Average case O(log n) এবং Worst case O(log n) — average ও worst case একই কারণ প্রতিটি comparison-এ exactly অর্ধেক search space বাদ পড়ে। Space Complexity O(1) iterative version-এ, O(log n) recursive version-এ (call stack)। Binary search শুধুমাত্র sorted, random access collection-এ কাজ করে। n = 1,000,000-এ Binary search log₂(10⁶) ≈ 20 comparison, Linear search 500,000 average comparison — পার্থক্য বিশাল।

9. **The binary search algorithm is used to search for a given item when items are sorted. If the number of items is 1 million, which of the following is the closest to the maximum number of comparisons required to find the item.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*  
   (a) 15  
   (b) 20  
   (c) 25  
   (d) 30

   answer: b — 20  
   explanation: Binary search-এর maximum comparisons = ⌈log₂n⌉। n = 1,000,000 হলে: log₂(1,000,000) = log₂(10⁶) = 6 × log₂(10) = 6 × 3.3219 ≈ 19.93 ≈ 20। তাই সর্বোচ্চ ২০টি comparison লাগবে। এটি Binary search-এর শক্তি প্রমাণ করে — ১ মিলিয়ন ডেটা থেকেও মাত্র ২০ বার তুলনা করে যেকোনো element খোঁজা যায়। তুলনামূলকভাবে Linear search-এ worst case ১,০০০,০০০ comparison লাগত। 2^20 = 1,048,576 > 1,000,000 — এই হিসেবটি মনে রাখলে log₂(10⁶) ≈ 20 সহজে মনে থাকবে।

10. **Suppose you searching student data using student number as the key. Which of following arrangement of the student data is suited for binary search?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*  
    a. Student data are arranged in the positions indicated by the student numbers hash values.  
    b. Student data are arranged randomly irrespective of the student numbers.  
    c. Student data are arranged in ascending order of student numbers.  
    d. Student data are arranged in the order of the cell addresses of the student numbers' locations.

    answer: c — Student data are arranged in ascending order of student numbers  
    explanation: Binary search-এর একমাত্র mandatory condition হলো data অবশ্যই search key অনুযায়ী sorted থাকতে হবে। student number (key) অনুযায়ী ascending order-এ arranged থাকলে Binary search কাজ করতে পারবে — middle student number-এর সাথে target compare করে বাম বা ডান অর্ধেকে যাবে। Random arrangement-এ Binary search কাজ করে না। Hash value-অনুযায়ী arrangement Hash table structure, sorted order নয়। Cell address-অনুযায়ী arrangement এও sorted binary key নয়। মনে রাখুন: "Binary search = sorted data অবশ্যই"।

11. **Which of the following operations is not O(1) for an array of sorted data. You may assume that array elements are distinct.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*  
    a. Find the ith largest element  
    b. Delete an element  
    c. Find the ith smallest element  
    d. All of the above

    answer: b — Delete an element  
    explanation: Sorted array-এ: (১) i-th smallest element = A[i-1] — O(1) direct index access, (২) i-th largest element = A[n-i] — O(1) direct index access, কারণ sorted হওয়ায় position থেকে সরাসরি বলা যায়। কিন্তু Delete operation O(1) নয় — array থেকে element মুছলে পরবর্তী সব elements একধাপ বামে shift করতে হয় (sorted order বজায় রাখতে), যার Time Complexity O(n)। এটি array-র fundamental limitation — search দ্রুত, কিন্তু insertion/deletion ধীর। Linked list-এ deletion O(1) কিন্তু random access O(n)।

12. **The minimum number of comparisons required to determine if an integer appears more than n/2 times in a sorted array of n integers is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)]*  
    a. Θ(n)  
    b. Θ(log n)  
    c. Θ(log*n)  
    d. Θ(1)

    answer: b — Θ(log n)  
    explanation: Sorted array-এ কোনো element n/2 এর বেশি বার থাকলে সে অবশ্যই middle position n/2-তে থাকবে (pigeonhole principle)। তাই: (১) A[n/2] check করো এটি candidate কিনা — O(1), (২) Binary search দিয়ে এই candidate-এর প্রথম occurrence খোঁজো — O(log n), (৩) Binary search দিয়ে শেষ occurrence খোঁজো — O(log n), (৪) count = (last - first + 1) > n/2 কিনা confirm করো। মোট complexity Θ(log n)। Linear scan (Θ(n)) করার দরকার নেই কারণ sorted array-র structure exploit করা যাচ্ছে।

13. **The average number of key comparisons done in a successful sequential search in a list of length n, it is-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*  
    A) log n  
    B) (n+1)/2  
    C) (n-1)/2  
    D) n/2

    answer: B — (n+1)/2  
    explanation: Successful sequential (linear) search-এ target element list-এর 1st, 2nd, ... n-th যেকোনো position-এ সমান সম্ভাবনায় থাকতে পারে। যদি element position 1-এ থাকে: 1 comparison, position 2-এ: 2 comparison, ... position n-এ: n comparison। Average = (1+2+3+...+n)/n = n(n+1)/2 ÷ n = (n+1)/2। উদাহরণ: n=10 হলে average = (10+1)/2 = 5.5 comparison। Option (n-1)/2 হবে যদি element সবসময় পাওয়া না-ও যেতে পারে, আর n/2 হলো approximation — exact answer (n+1)/2।

14. **The complexity of Binary search algorithm is-** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)], [Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
    A) O(n)  
    B) O(log n)  
    C) O(n²)  
    D) O(n log n)

    answer: B — O(log n)  
    explanation: Binary search প্রতিটি step-এ search space অর্ধেক করে দেয় বলে এর Time Complexity O(log n) — এটি logarithmic growth। log₂n মানে n দুই দিয়ে কতবার ভাগ করলে 1 পাওয়া যায়। উদাহরণ: n=1000 → log₂1000 ≈ 10, n=1000000 → log₂1000000 ≈ 20। এটি searching algorithm-গুলোর মধ্যে (Hashing বাদে) সবচেয়ে দ্রুত — O(n) Linear search এর চেয়ে much faster। মনে রাখুন: Binary search = O(log n) time, O(1) space (iterative)।

15. **The time complexity of binary search is -----** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)]*  
    A) constant  
    B) quadratic  
    C) exponent  
    D) logarithmic

    answer: D — logarithmic  
    explanation: Binary search-এর Time Complexity O(log n) — এটি logarithmic growth যা প্রতিটি step-এ problem size অর্ধেক হওয়ার ফলাফল। বিভিন্ন complexity শ্রেণী: Constant O(1), Logarithmic O(log n), Linear O(n), Linearithmic O(n log n), Quadratic O(n²), Exponential O(2^n)। Binary search logarithmic তাই n বড় হলেও খুব দ্রুত — n = 10⁹ হলেও মাত্র log₂(10⁹) ≈ 30 steps। Quadratic (n²) হলে 10⁹ data-তে 10¹⁸ operations লাগত যা impractical। Logarithmic হলো search algorithms-এর জন্য excellent complexity।

16. **When the linear search used?** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
    A) When the list has only few elements.  
    B) When performing a single search in an unordered list  
    C) Used all the time  
    D) When the list has only a few elements and when performing a single search in an unordered list

    answer: D — When the list has only a few elements and when performing a single search in an unordered list  
    explanation: Linear search দুটি ক্ষেত্রে সবচেয়ে উপযুক্ত: (১) List ছোট হলে — ছোট list-এ O(n) এবং O(log n) practical পার্থক্য নগণ্য, তাই sort করার overhead নেওয়ার কোনো কারণ নেই, (২) Unsorted list-এ একটিমাত্র search করতে হলে — Binary search-এর জন্য আগে sort (O(n log n)) করতে হবে কিন্তু একটিমাত্র search-এর জন্য এই overhead ন্যায়সঙ্গত নয়, সরাসরি Linear search O(n)-এ করা বেশি দক্ষ। তাই option A ও B উভয়ই সঠিক, তাই সবচেয়ে complete answer D।

17. **Binary search worst time complexity is-** *[DESCO Assistant Engineer (CSE) 2016 compact it 256 (ET: N/A)]*  
    a. O(n)  
    b. O(log n)  
    c. O(1)  
    d. O(n²)

    answer: b — O(log n)  
    explanation: Binary search-এর Worst case হলো যখন target element list-এ নেই বা একদম শেষ element হয় — তখনও সর্বোচ্চ ⌈log₂n⌉ comparison লাগে। প্রতিটি comparison-এ search space অর্ধেক হয়, তাই worst case-এও O(log n) ছাড়িয়ে যায় না। Linear search-এর worst case O(n) কারণ সব n element চেক করতে হয়। Binary search-এর O(log n) worst case guarantee করে যা এটিকে large sorted dataset-এ ideal করে। O(1) তখনই হত যদি সবসময় প্রথম middle-এই element পাওয়া যেত (best case)।

18. **For s sorted linear array, which is the fastest algorithm to find the location?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
    a. Linear search  
    b. Binary search  
    c. Quick search  
    d. Selection search

    answer: b — Binary search  
    explanation: Sorted array-এ সবচেয়ে দ্রুত search algorithm হলো Binary search — O(log n) complexity। Sorted থাকলে Binary search তার sorted structure exploit করে প্রতিটি comparison-এ অর্ধেক data বাদ দিতে পারে, যা Linear search O(n)-এর চেয়ে অনেক দ্রুত। "Quick search" এবং "Selection search" সুনির্দিষ্ট standard searching algorithm নয়। Hashing O(1) দেয় কিন্তু সেটি এই অপশনে নেই। মনে রাখুন: "Sorted array + search = Binary search সবচেয়ে দ্রুত"।

19. **Which searching algorithm requires sorted data?** *[BPSC AP/AME 29-10-2026]*  
    ক) Linear  
    খ) Binary  
    গ) Sequential  
    ঘ) Hash

    answer: খ — Binary  
    explanation: `Binary Search` অ্যালগরিদম কাজ করার জন্য ডেটা অবশ্যই আগে থেকে sorted (সাজানো) থাকতে হয়। Linear বা Sequential search unsorted ডেটাতেও কাজ করে।

20. **Which one is an example of a palindrome?** *[BPSC AP/AME 29-10-2026]*  
    ক) Argentina  
    খ) Brazil  
    গ) 1234321  
    ঘ) 1024

    answer: গ — 1234321  
    explanation: যে শব্দ বা সংখ্যা সামনে থেকে ও পেছন থেকে পড়লে একই থাকে তাকে palindrome বলে। `1234321` উল্টো করে লিখলেও `1234321` হয়, তাই এটি একটি palindrome।

## Graph Algorithms (14)

1. **What is the maximum number of possible nonzero values in an adjacency matrix of a simple graph with n vertices?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   (a) n(n-1)/2  
   (b) n(n+1)/2  
   (c) n(n-1)  
   (d) n(n+1)

   answer: c — n(n-1)  
   explanation: Simple graph-এ কোনো self-loop নেই (কোনো vertex নিজের সাথে connected নয়) তাই adjacency matrix-এর diagonal-এর n টি cell সবসময় 0। মোট cell সংখ্যা n×n = n², diagonal cell বাদ দিলে n² - n = n(n-1) cell বাকি থাকে — এই প্রতিটিতে nonzero value থাকতে পারে। Directed graph-এ তাই maximum nonzero = n(n-1)। Undirected graph-এ যদিও A[i][j] = A[j][i] তাই unique edges সর্বোচ্চ n(n-1)/2, কিন্তু adjacency matrix-এ উভয় দিকে 1 থাকে তাই matrix-এর nonzero cells সর্বোচ্চ n(n-1)।

2. **What is the number of edges in a complete graph with 5 nodes?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) 1  
   b) 4  
   c) 5  
   d) 10

   answer: d — 10  
   explanation: Complete graph K_n-এ প্রতিটি vertex অন্য সব vertices-এর সাথে connected — মোট edge সংখ্যা = n(n-1)/2। n=5 হলে: 5×(5-1)/2 = 5×4/2 = 10। সূত্রটি বোঝার কারণ: প্রতিটি vertex বাকি (n-1) টির সাথে connected, মোট n(n-1), কিন্তু প্রতিটি edge দুইবার গণনা হয় তাই 2 দিয়ে ভাগ। মনে রাখুন: K₃ = 3 edges (triangle), K₄ = 6 edges, K₅ = 10 edges, K₆ = 15 edges।

3. **In which of the following graphs can we apply topological sort?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) Undirected Cyclic graph  
   (খ) Directed Cyclic graph  
   (গ) Undirected Acyclic graph  
   (ঘ) Directed Acyclic graph

   answer: ঘ — Directed Acyclic graph  
   explanation: Topological Sort হলো Directed Acyclic Graph (DAG)-এর vertices-এর একটি linear ordering যেখানে প্রতিটি directed edge (u, v)-এ u সবসময় v-এর আগে আসে। এটি শুধুমাত্র DAG-এ সম্ভব কারণ: (১) Directed থাকা দরকার — কোন দিকে যাবে তা নির্দিষ্ট থাকতে হবে, (২) Acyclic থাকা দরকার — cycle থাকলে কোনটিকে আগে রাখব তা নির্ধারণ করা অসম্ভব। Application: task scheduling, course prerequisite, build system, compilation order। DFS-এ back edge না পেলে graph DAG এবং topological sort সম্ভব। Kahn's algorithm বা DFS উভয়দিয়েই করা যায়।

4. **Suppose you have a complete undirected graph with 4 nodes. What is the maximum number of Minimum Spanning Tree (MST) you can form?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*  
   a) 4  
   b) 8  
   c) 16  
   d) 1

   answer: c — 16  
   explanation: Cayley's formula অনুযায়ী, n vertex-এর labeled complete graph K_n-এ মোট spanning tree সংখ্যা = n^(n-2)। n=4 হলে: 4^(4-2) = 4² = 16 টি spanning tree। যদি সব edges-এর weight সমান হয়, তাহলে সব 16 টি spanning tree-ই Minimum Spanning Tree (MST) কারণ সব একই total weight-এর। MST হলো সেই spanning tree যার মোট edge weight সর্বনিম্ন। Kruskal's এবং Prim's algorithm দিয়ে MST বের করা হয়।

5. **Which of the following data structures is more suitable for graph representation in Floyd Warshall Algorithm?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*  
   a. Adjacency Matrix  
   b. Adjacency List  
   c. Incidence Matrix  
   d. Incidence List

   answer: a — Adjacency Matrix  
   explanation: Floyd-Warshall Algorithm সব pair-এর মধ্যে shortest path বের করে — প্রতিটি iteration-এ dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) আপডেট করতে হয় যেখানে i, j, k যেকোনো vertex হতে পারে। এই operation-এ i-থেকে-j-র distance O(1)-এ পাওয়া যায় শুধু Adjacency Matrix-এ (2D array-এ direct index access)। Adjacency List-এ i-থেকে-j-র edge আছে কিনা check করতে O(V) সময় লাগবে। তাই Floyd-Warshall-এ Adjacency Matrix আদর্শ। এর overall complexity O(V³) — তিনটি nested loop (i, j, k)।

6. **In the following graph, determine the cost of the shortest path between node 1 to node 4.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)]*  
   a. 0  
   b. 4  
   c. -5  
   d. ∞

   answer: c — -5  
   explanation: Graph-এ negative weight edge থাকলে shortest path negative হতে পারে। এই প্রশ্নে 1→3→4 path-এর cost = 2 + (-7) = -5, আর 1→2→4 path-এর cost = 3 + 1 = 4। তাই minimum cost path হলো -5। Negative weight edge-এ Dijkstra's algorithm ব্যর্থ হয়, তাই Bellman-Ford algorithm ব্যবহার করতে হয় যা negative edges handle করতে পারে। Negative cycle (চক্রের মোট weight ঋণাত্মক) থাকলে shortest path -∞ হয় — কারণ cycle দিয়ে বারবার যাওয়া যাবে।

7. **To implement Dijkstra's shortest path algorithm on unweighted graphs so that it runs in linear time, the data structure to be used is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)]*  
   a. Queue  
   b. Stack  
   c. Heap  
   d. B-Tree

   answer: a — Queue  
   explanation: Unweighted graph-এ সব edges-এর weight সমান (ধরা হয় 1), তাই Dijkstra's algorithm BFS-এর সমতুল্য হয়ে যায় — প্রতিটি hop সমান cost। BFS একটি FIFO Queue ব্যবহার করে এবং unweighted graph-এ O(V+E) linear time-এ shortest path দেয়। Weighted graph-এ Priority Queue (min-heap) দরকার হয় — O(E log V)। Stack ব্যবহার হয় DFS-এ, Heap ব্যবহার হয় weighted Dijkstra-তে, B-Tree ব্যবহার হয় database indexing-এ। মনে রাখুন: "Unweighted shortest path = BFS = Queue = O(V+E)"।

8. **Which of the following statements is/are TRUE for an undirected graph?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*  
   P: Number of odd degree vertices is even  
   Q: Sum of degrees of all vertices is even  
   a. P Only  
   b. Q Only  
   c. Both P and Q  
   d. Neither P nor Q

   answer: c — Both P and Q  
   explanation: এটি Graph Theory-র Handshaking Lemma: একটি undirected graph-এ প্রতিটি edge দুটি vertex-এর degree-এ অবদান রাখে, তাই সব vertices-এর degree-এর যোগফল = 2 × (edge সংখ্যা) — সবসময় even (P: Q সত্য)। যেহেতু sum even, তাই odd-degree vertices-এর সংখ্যাও অবশ্যই even হতে হবে (even সংখ্যক odd numbers যোগ করলেই even হয়) — তাই P সত্য। Application: কোনো graph-এ odd-degree vertex-এর সংখ্যা কখনও odd হবে না — এটি যেকোনো graph problem verify করতে ব্যবহৃত হয়।

9. **Which of the following techniques/algorithms cannot be used to detect cycles in an undirected and unweighted graph?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 179 (ET: N/A)]*  
   a) Disjoint Set Data Structure  
   b) Breadth First Search  
   c) Depth First Search  
   d) Floyd-Warshall algorithm

   answer: d — Floyd-Warshall algorithm  
   explanation: Floyd-Warshall Algorithm হলো একটি Dynamic Programming algorithm যা weighted directed graph-এ all-pairs shortest path বের করে — এটি cycle detection-এর জন্য ডিজাইন করা হয়নি এবং unweighted undirected graph-এ cycle detect করতে পারে না। অন্যদিকে: DFS দিয়ে cycle detect করা যায় — DFS-এ যদি কোনো back edge পাওয়া যায় (already visited vertex-এ ফিরে আসলে) তাহলে cycle আছে; BFS দিয়েও cross edge check করে cycle বের করা যায়; Disjoint Set (Union-Find) দিয়ে Kruskal's algorithm-এর মতো edge add করতে করতে যদি দুই endpoint একই component-এ থাকে তাহলে cycle আছে।

10. **In the following graph, determine the cost of the shortest path between node 1 to node 4** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
    ```
    (1)
    2/   \3
    v     v
    (3)   (2)
    |-7   |1
    v     v
    (4)
    ```
    a) 0  
    b) 4  
    c) -5  
    d) -∞

    answer: c — -5  
    explanation: Graph থেকে দুটি path বিশ্লেষণ: Path ১: 1→3→4, cost = 2 + (-7) = -5; Path ২: 1→2→4, cost = 3 + 1 = 4। Shortest path হলো সর্বনিম্ন cost-এর path, তাই -5 < 4, সঠিক উত্তর -5। Negative weight edge (-7) থাকলেও যদি negative cycle না থাকে তাহলে shortest path সুনির্দিষ্ট। এই ধরনের negative weight সহ graph-এ Bellman-Ford algorithm ব্যবহার করতে হয়, Dijkstra's নয় (Dijkstra negative weight handle করতে পারে না)।

11. **Which algorithm will be the most efficient to find out the shortest path between two given nodes in an undirected weighted graph?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)]*  
    a) Breadth First Search  
    b) Depth First Search  
    c) Dijkstra's algorithm  
    d) Floyd-Warshall algorithm

    answer: c — Dijkstra's algorithm  
    explanation: Non-negative weighted graph-এ single-source shortest path বের করার জন্য Dijkstra's algorithm সবচেয়ে দক্ষ — Priority Queue (min-heap) দিয়ে O(E log V) complexity-তে কাজ করে। BFS শুধুমাত্র unweighted graph-এ shortest path দেয় (weighted-এ incorrect result দেবে কারণ সে hop count minimize করে, weight নয়)। DFS কোনোভাবেই shortest path guarantee করে না। Floyd-Warshall সব pair-এর shortest path দেয় O(V³)-তে — দুটি নির্দিষ্ট node-এর জন্য এটি overkill। তাই "two nodes, weighted, non-negative = Dijkstra's"।

12. **A graph having an edge from each vertex to every other vertex is called:** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
    A) Tightly connected  
    B) Strongly connected  
    C) Weakly connected  
    D) Loosely connected

    answer: B — Strongly connected  
    explanation: Strongly Connected graph-এ প্রতিটি vertex থেকে অন্য প্রতিটি vertex-এ পৌঁছানো যায় — এটি directed graph-এর ক্ষেত্রে বলা হয়। "Edge from each vertex to every other vertex" মানে Complete graph যা strongly connected। Directed graph-এ: Strongly connected = উভয় দিকে path আছে; Weakly connected = undirected version-এ connected কিন্তু directed হিসেবে হয়তো নয়। Undirected graph-এর ক্ষেত্রে শুধু "connected" বলা হয়, strongly/weakly শব্দ directed graph-এ ব্যবহৃত হয়। Tightly connected ও Loosely connected standard graph theory terms নয়।

13. **The degree of any vertex of a graph is:** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*  
    A) Number of Vertices in a Graph  
    B) Number of vertices incident with the Vertex  
    C) Number of Vertices Adjacent to The Vertex  
    D) Number of edges incident to the vertex of the graph

    answer: D — Number of edges incident to the vertex of the graph  
    explanation: Graph-এ কোনো vertex-এর Degree হলো সেই vertex-এ যতটি edge যুক্ত (incident) আছে তার সংখ্যা। Undirected graph-এ self-loop (নিজের সাথে নিজের edge) থাকলে তা degree-এ 2 যোগ করে। Directed graph-এ in-degree (আসা edge) ও out-degree (যাওয়া edge) আলাদাভাবে গণনা করা হয়। Adjacent vertex মানে যে vertex-এর সাথে edge আছে — option C adjacent vertex সংখ্যা বলছে যা simple graph-এ degree-এর সমান হলেও সংজ্ঞাগতভাবে edge count-ই degree। Handshaking Lemma: সব vertices-এর degree-এর সমষ্টি = 2 × edge সংখ্যা।

14. **Which algorithm explores a graph level by level?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DFS  
   B) BFS  
   C) Greedy search  
   D) Backtracking

   answer: B — BFS  
   explanation: Breadth-First Search explores neighboring nodes level by level and typically uses a FIFO queue.

## Algorithm Design Paradigms (9)

### Algorithm Design Paradigms (5)

1. **Which of the following belongs to the algorithm paradigm?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Minimum & Maximum problem  
   (b) Knapsack problem  
   (c) Selection problem  
   (d) Merge sort

   answer: d — Merge sort  
   explanation: Algorithm paradigm হলো problem solve করার একটি সাধারণ কৌশল বা পদ্ধতি (যেমন Divide and Conquer, Greedy, Dynamic Programming)। Merge sort হলো Divide and Conquer paradigm-এর একটি concrete algorithm implementation। Option (a) Minimum & Maximum finding একটি problem, (b) Knapsack problem একটি optimization problem, (c) Selection problem-ও একটি problem — এরা সবাই problem, paradigm বা algorithm নয়। Algorithm paradigm-এর উদাহরণ: Divide and Conquer (Merge sort, Quick sort, Binary search), Greedy (Dijkstra, Kruskal, Huffman), Dynamic Programming (Floyd-Warshall, Fibonacci)।

2. **Quick sort algorithm is an example of –** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Greedy approach  
   (খ) Improved binary search  
   (গ) Dynamic programming  
   (ঘ) Divide and conquer

   answer: ঘ — Divide and conquer  
   explanation: Quick sort হলো Divide and Conquer paradigm-এর একটি উদাহরণ — (১) Divide: একটি pivot বেছে array-কে দুই ভাগে partition করা (pivot-এর বাম দিকে ছোট, ডান দিকে বড়), (২) Conquer: দুই অর্ধেককে recursively sort করা, (৩) Combine: কোনো extra step নেই। Greedy approach-এ প্রতিটি step-এ locally optimal choice নেওয়া হয় (যেমন Huffman, Dijkstra) — Quick sort locally optimal choice নেয় না। Dynamic Programming-এ overlapping subproblems এবং memoization থাকে — Quick sort-এ নেই। Divide and Conquer-এ subproblems independent (overlapping নয়)।

3. **Travelling Salesperson Problem is an example of-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*  
   (ক) Polynomial time  
   (খ) NP Complete  
   (গ) NP  
   (ঘ) NP-Hard

   answer: ঘ — NP-Hard  
   explanation: Travelling Salesman Problem (TSP)-এর optimization version (সবচেয়ে ছোট tour খোঁজা) হলো NP-Hard। NP-Hard মানে এটি কমপক্ষে NP-Complete-এর মতো কঠিন কিন্তু নিজে NP-তে নাও থাকতে পারে। TSP-এর decision version ("cost ≤ k-এর কোনো tour আছে কি?") হলো NP-Complete (NP-Hard ও NP উভয়)। সহজ ব্যাখ্যা: TSP-র জন্য কোনো polynomial time algorithm জানা নেই, n বাড়লে complexity exponentially বাড়ে। Polynomial time = P class (সহজ সমাধানযোগ্য), NP = polynomial time-এ verify করা যায়, NP-Complete = NP-তে আছে ও NP-Hard, NP-Hard = সব NP problems এতে reduce করা যায়।

4. **Which of the following algorithms can not be designed without recursion?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) Fibonacci series  
   (খ) Tower of Hanoi  
   (গ) None of (ক) and (খ)  
   (ঘ) Both (ক) and (খ)

   answer: গ — None of (ক) and (খ)  
   explanation: যেকোনো recursive algorithm-কে iterative equivalently implement করা যায় — হয় explicit loop দিয়ে অথবা explicit stack data structure দিয়ে (কারণ recursion নিজেই call stack ব্যবহার করে)। Fibonacci series একটি simple loop দিয়ে: F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2) — prev ও curr variable রেখে iterate করলেই হয়। Tower of Hanoi-ও iterative করা যায় explicit stack দিয়ে (bit manipulation trick দিয়েও)। তাই "recursion ছাড়া করা যাবে না" এমন কোনো algorithm নেই — সব recursive algorithm-ই iterative equivalent আছে।

5. **Divide and Conquer method is used in-** *[DESCO Assistant Engineer (CSE) 2016 compact it 256 (ET: N/A)]*  
   a. Merge sort  
   b. Bubble sort  
   c. Quick sort  
   d. Both a & c

   answer: d — Both a & c  
   explanation: Merge sort এবং Quick sort উভয়ই Divide and Conquer paradigm ব্যবহার করে: Merge sort array-কে মাঝামাঝি দুই ভাগে divide করে, recursively sort করে, তারপর merge করে; Quick sort pivot দিয়ে partition করে (divide), recursively দুই অংশ sort করে। Bubble sort Divide and Conquer নয় — এটি iterative algorithm যা পাশাপাশি elements compare ও swap করে, কোনো divide step নেই। Divide and Conquer algorithms: Merge sort, Quick sort, Binary search, Strassen's matrix multiplication, Karatsuba multiplication।

### Algorithm Fundamentals & Definition (4)

1. **The step-by-step instruction that solve a problem is called:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*  
   A) an algorithm  
   B) a list  
   C) a plan  
   D) a sequential structure

   answer: A — an algorithm  
   explanation: Algorithm হলো একটি finite (সীমিত), well-defined (সুনির্দিষ্ট) step-by-step instruction-এর sequence যা একটি নির্দিষ্ট problem সমাধান করে বা computation সম্পন্ন করে। Algorithm-এর পাঁচটি মূল বৈশিষ্ট্য: (১) Input — কিছু input নেয়, (২) Output — অন্তত একটি output দেয়, (৩) Definiteness — প্রতিটি step স্পষ্টভাবে সংজ্ঞায়িত, (৪) Finiteness — সীমিত সংখ্যক step-এ শেষ হয়, (৫) Effectiveness — প্রতিটি step practical ও executable। "A list" শুধু তথ্যের সংকলন, "a plan" সুনির্দিষ্ট steps ছাড়া, "sequential structure" programming construct।

2. **The step by step instruction that solved a problem are called ________.** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*  
   A) An algorithm  
   B) A list  
   C) A plan  
   D) None of the above

   answer: A — An algorithm  
   explanation: Problem সমাধানের জন্য সুনির্দিষ্ট ধাপে ধাপে নির্দেশনার সমষ্টিকে Algorithm বলা হয়। Computer science-এ algorithm-কে বিভিন্নভাবে express করা যায়: Pseudocode (informal programming language), Flowchart (graphical representation), বা actual programming language-এ। বিখ্যাত algorithms: Euclidean GCD algorithm (খ্রিস্টপূর্ব ৩০০ — ইতিহাসের প্রথম algorithm-গুলোর একটি), Bubble sort, Dijkstra's shortest path। "Algorithm" নামটি এসেছে পারস্য গণিতবিদ Al-Khwarizmi-এর নাম থেকে।

3. **The step by step instructions that solve a problem are called?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) An algorithm  
   B) A list  
   C) A plan  
   D) None of them

   answer: A — An algorithm  
   explanation: Algorithm হলো একটি finite sequence of well-defined, computer-implementable instructions যা একটি নির্দিষ্ট computation বা problem সমাধান করে। একটি ভালো algorithm হতে হলে: correct (সঠিক output দেয়), efficient (time ও space কম লাগে), ও clear (সুবোধ্য)। Algorithm analysis করতে Big-O notation ব্যবহার করা হয় যা worst case complexity express করে। Programming এর মূল ভিত্তি হলো algorithm — যেকোনো program লেখার আগে algorithm design করা হয়।

4. **What is the name given to the sequence of steps which a computer follows?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. Instructions  
   b. Algorithms  
   c. Flowcharts  
   d. Debugging

   answer: b — Algorithms  
   explanation: Computer যে sequence of steps follow করে problem সমাধান করে তাকে Algorithm বলে। Instructions হলো individual একটি নির্দেশনা, algorithm হলো সেই instructions-এর ordered sequence। Flowchart হলো algorithm-কে graphically diagram আকারে represent করার পদ্ধতি (diamond = decision, rectangle = process, oval = start/end) — এটি algorithm-এর visual representation, algorithm নিজে নয়। Debugging হলো program-এর error খোঁজা ও ঠিক করার প্রক্রিয়া। Algorithm = "what to do and in what order"।

## Dynamic Programming & Greedy (6)

1. **Which of the following is an example of dynamic programming approach?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) Fibonacci Series  
   b) Tower of Hanoi  
   c) Dijkstra Shortest Path  
   d) None of the above

   answer: a — Fibonacci Series  
   explanation: Dynamic Programming (DP) দুটি মূল property-র উপর নির্ভর করে: (১) Overlapping Subproblems — একই subproblem বারবার solve করতে হয়, (২) Optimal Substructure — সমস্যার optimal solution ছোট subproblem-গুলোর optimal solution থেকে তৈরি। Fibonacci Series-এ F(n) = F(n-1) + F(n-2) — F(3) calculate করতে F(2) লাগে, F(4) calculate করতেও F(2) লাগে — এটি overlapping subproblem। DP-তে এই পুনরাবৃত্তি এড়াতে memoization (top-down) বা tabulation (bottom-up) ব্যবহার হয়। Tower of Hanoi recursion, Dijkstra greedy — উভয়ই DP নয়।

2. **Which one of the following algorithm design techniques is used in finding all pairs of shortest distances in a graph?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Greedy  
   (d) Divide and Conquer

   answer: a — Dynamic programming  
   explanation: All-pairs shortest path বের করার জন্য Floyd-Warshall Algorithm ব্যবহার হয় যা Dynamic Programming-এর উপর ভিত্তি করে কাজ করে — এটি intermediate vertex k = 0 থেকে n-1 পর্যন্ত বিবেচনা করে dist[i][j] ক্রমাগত আপডেট করে: dist[i][j] = min(dist[i][j], dist[i][k]+dist[k][j])। প্রতিটি subproblem (i,j,k)-র সমাধান পূর্ববর্তী ছোট subproblem-এর ফলাফলের উপর নির্ভর করে — এটি DP-র hallmark। Greedy — Dijkstra (single source), Kruskal/Prim (MST); Divide and Conquer — Merge sort; Backtracking — N-Queens।

3. **Which algorithm used in memoization?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*  
   (a) Dynamic Programming  
   (b) Backtraking  
   (c) Static Programming  
   (d) Xtreme Programming

   answer: a — Dynamic Programming  
   explanation: Memoization হলো Dynamic Programming-এর top-down approach — যখন কোনো subproblem প্রথমবার solve করা হয়, তার result একটি cache (সাধারণত hash map বা array) -এ সংরক্ষণ করা হয়; পরবর্তীবার একই subproblem আসলে cache থেকে সরাসরি result নেওয়া হয়, পুনরায় compute করতে হয় না। এতে exponential recursive complexity polynomial-এ নামিয়ে আনা যায়। উদাহরণ: Fibonacci-র naive recursion O(2^n), memoization দিয়ে O(n)। Backtracking ভুল পথে গেলে ফিরে আসে, DP overlapping subproblems store করে।

4. **Which of the following technique uses memoization?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Greedy algorithms  
   b) Dynamic Programming  
   c) Divide and Conquer approach  
   d) None of them

   answer: b — Dynamic Programming  
   explanation: Dynamic Programming-এ memoization ব্যবহার করা হয় overlapping subproblems-এর পুনরাবৃত্তি এড়াতে — একবার compute করা result store করে পরে reuse করা হয়। DP-এর দুটি implementation: Top-down (Memoization) — recursive + cache, Bottom-up (Tabulation) — iterative + table fill। Greedy algorithm প্রতিটি step-এ locally optimal choice নেয়, কোনো backtrack বা store করে না। Divide and Conquer-এ subproblems independent (overlapping নয়) তাই memoization দরকার হয় না — Merge sort-এ একই subarray দুবার sort করা হয় না। "Memoization = DP" মনে রাখুন।

5. **An algorithm which is use previous step for calculation-** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*  
   A) Brute force  
   B) divide and conquer  
   C) Dynamic programming  
   D) All the above

   answer: C — Dynamic programming  
   explanation: Dynamic Programming-এর মূল বৈশিষ্ট্য হলো এটি পূর্ববর্তী step বা subproblem-এর result ব্যবহার করে বর্তমান step calculate করে — এটিকে "using previously computed results" বলা হয়। উদাহরণ: DP table-এ dp[n] = dp[n-1] + dp[n-2] (Fibonacci), বা shortest path table-এ dist[i][j] পূর্ববর্তী dist values থেকে update হয়। Brute force সব possibilities exhaustively চেষ্টা করে (previous result store করে না), Divide and Conquer independent subproblems solve করে (previous results reuse করে না)। DP = "previous computed values store করে পরে use করা"।

6. **Dynamic programming approach is used to solve-** *[DESCO Assistant Engineer (CSE) 2016 compact it 256 (ET: N/A)]*  
   a. Dijkstra Algorithm  
   b. Kruskal's Algorithm  
   c. Prim's Algorithm  
   d. None of these

   answer: d — None of these  
   explanation: Dijkstra, Kruskal ও Prim — তিনটিই Greedy Algorithm-এর উদাহরণ, Dynamic Programming নয়। Dijkstra: প্রতিটি step-এ সবচেয়ে কম distance-এর unvisited vertex বেছে নেয় (greedy choice), Kruskal: সবচেয়ে কম weight-এর edge cycle না করলে নেয় (greedy), Prim: current tree-র সাথে সবচেয়ে কম weight-এর edge যোগ করে (greedy)। Dynamic Programming shortest path algorithm: Floyd-Warshall (all-pairs) এবং Bellman-Ford (negative edges handle করে)। মনে রাখুন: "Dijkstra/Kruskal/Prim = Greedy; Floyd-Warshall/Bellman-Ford = DP"।

## Complexity & Analysis (5)

1. **The time taken by NP-class sorting algorithm is-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) O (1)  
   (b) O (log n)  
   (c) O(n²)  
   (d) O(n)

   answer: c — O(n²)  
   explanation: এই প্রশ্নের wording non-standard — sorting আসলে P class-এর (polynomial time-এ solve হয়)। Exam key অনুযায়ী উত্তর O(n²)। Complexity class সম্পর্কে মূল ধারণা: P = polynomial time-এ solve করা যায় এমন problems (easy), NP = polynomial time-এ verify করা যায় কিন্তু solve করা সহজ নাও হতে পারে, NP-Complete = সব NP problems এতে reduce হয় (TSP, 3-SAT, Graph Coloring), NP-Hard = NP-Complete-এর মতো কঠিন বা বেশি। Sorting (Bubble, Merge, Quick) সব P class — সহজে polynomial time-এ solve হয়।

2. **The Θ notation in asymptotic evaluation represents—** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Best case  
   b) Base case  
   c) Average case  
   d) Worst case

   answer: c — Average case  
   explanation: Asymptotic notation তিনটি: O (Big-O) = upper bound বা Worst case complexity, Ω (Omega) = lower bound বা Best case complexity, Θ (Theta) = tight bound যেখানে upper ও lower bound একই — এটি Average case represent করে বলে exam-এ ধরা হয়। Θ(f(n)) মানে algorithm টি ঠিক f(n) rate-এ grow করে — best case ও worst case উভয়ই f(n) growth দেয়। উদাহরণ: Merge sort Θ(n log n) কারণ best/average/worst সব case-ই n log n। Quick sort Θ(n²) worst case কিন্তু expected Θ(n log n) — তাই Quick sort-এর tight bound নেই।

3. **What is time complexity of Huffman coding?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*  
   A) O(n)  
   B) O(n log n)  
   C) O(n (log n)²)  
   D) O(n²)

   answer: B — O(n log n)  
   explanation: Huffman Coding Algorithm-এর Time Complexity O(n log n) যেখানে n হলো unique character/symbol সংখ্যা। এটি min-heap (priority queue) ব্যবহার করে Huffman tree তৈরি করে: প্রতিটি step-এ সবচেয়ে কম frequency-র দুটি node extract করা হয় (O(log n) each) এবং নতুন combined node insert করা হয় (O(log n))। মোট n-1 টি iteration, প্রতিটি O(log n), তাই total O(n log n)। Greedy algorithm-এর উদাহরণ। Huffman tree-র optimality: এটি prove করা যায় যে এই greedy approach সবসময় minimum total encoding length (optimal prefix-free code) দেয়।

4. **Two main measures for the efficiency of an algorithm are?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
   A) Processor and memory  
   B) complexity and capacity  
   C) Time and space  
   D) Data and space

   answer: C — Time and space  
   explanation: Algorithm-এর efficiency দুটি মূল dimension দিয়ে পরিমাপ করা হয়: (১) Time Complexity — algorithm কতটুকু সময় নেয়, input size n-এর function হিসেবে express করা হয় Big-O notation-এ (যেমন O(n log n), O(n²)); (২) Space Complexity — algorithm কতটুকু memory ব্যবহার করে, auxiliary space সহ। এই দুটি প্রায়শই trade-off — বেশি memory ব্যবহার করলে সময় কমানো যায় (Dynamic Programming memoization) অথবা বেশি সময় নিয়ে memory বাঁচানো যায় (in-place algorithms)। "Processor" processing unit, "capacity" storage term — এরা algorithm efficiency measurement term নয়।

5. **What is the time complexity of binary search?** *[BPSC AP/AME 29-10-2026]*  
    ক) O(n)  
    খ) O(n^2)  
    গ) O(\log n)  
    ঘ) O(1)

    answer: গ — O(\log n)  
    explanation: Binary Search প্রতিটি ধাপে search space অর্ধেক করে ফেলে, তাই এর worst-case এবং average-case time complexity হলো $O(\log n)$।
