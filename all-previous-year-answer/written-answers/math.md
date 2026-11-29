<!-- TOC START -->
**Table of Contents** — 15 subtopics · 107 questions

- [Arithmetic & Algebra Problems (20)](#arithmetic--algebra-problems-20)
  - [Word Problems (Linear Equations, Ages, Population, Loans) (9)](#word-problems-linear-equations-ages-population-loans-9)
  - [Algebraic Identities (x + 1/x family) (5)](#algebraic-identities-x--1x-family-5)
  - [Surds & Logarithms (3)](#surds--logarithms-3)
  - [Number Series & Sequences (2)](#number-series--sequences-2)
  - [Magic Square (1)](#magic-square-1)
- [Set Theory & Discrete Math (14)](#set-theory--discrete-math-14)
  - [Set Theory (8)](#set-theory-8)
  - [Propositional & Predicate Logic (6)](#propositional--predicate-logic-6)
- [Percentage, Profit & Loss, Simple & Compound Interest (12)](#percentage-profit--loss-simple--compound-interest-12)
- [Basic Arithmetic & Average (11)](#basic-arithmetic--average-11)
  - [Averages (4)](#averages-4)
  - [Number Theory (GCD, LCM, Primes, Divisibility) (6)](#number-theory-gcd-lcm-primes-divisibility-6)
  - [Number Series (1)](#number-series-1)
- [Geometry & Coordinate Geometry (10)](#geometry--coordinate-geometry-10)
- [Permutations & Combinations (6)](#permutations--combinations-6)
- [Probability & Statistics (6)](#probability--statistics-6)
  - [Probability (5)](#probability-5)
  - [Statistics (Mean, Median, Mode) (1)](#statistics-mean-median-mode-1)
- [Propositional Logic & Logical Equivalence (5)](#propositional-logic--logical-equivalence-5)
- [Ratio, Proportion & Mixtures (6)](#ratio-proportion--mixtures-6)
  - [Ratio, Proportion & Mixtures (4)](#ratio-proportion--mixtures-4)
  - [Time & Work (2)](#time--work-2)
- [Speed, Time, Distance & Boats (5)](#speed-time-distance--boats-5)
- [Discrete Mathematics & Recurrence Relations (3)](#discrete-mathematics--recurrence-relations-3)
  - [Recurrence Relations (1)](#recurrence-relations-1)
  - [Mathematical Induction (2)](#mathematical-induction-2)
- [Analytical Ability & Logical Reasoning (3)](#analytical-ability--logical-reasoning-3)
- [Calculus & Integration (2)](#calculus--integration-2)
- [Comprehensive Math Problems (2)](#comprehensive-math-problems-2)
- [Numerical Methods & Root Finding (2)](#numerical-methods--root-finding-2)

<!-- TOC END -->

---

## Arithmetic & Algebra Problems (20)

### Word Problems (Linear Equations, Ages, Population, Loans) (9)

1. **২০ মিটার দৈর্ঘ্যের একটি মেঝেতে কার্পেট বিছাতে ৭৫০০ টাকা খরচ হয়। যদি প্রস্থ ৪ মিটার কম হতো, তাহলে ৬০০০ টাকা খরচ হতো। মেঝাটির প্রস্থ কত?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1368 (ET: BUET)]*


Answer: মেঝের প্রস্থ **২০ মিটার**।

**মূল ভাবনা:** কার্পেটের খরচ সরাসরি **ক্ষেত্রফলের সমানুপাতিক** (একই কার্পেট, একই দর)। তাই খরচের অনুপাত = ক্ষেত্রফলের অনুপাত। দৈর্ঘ্য দুই ক্ষেত্রেই ২০ মিটার, তাই অনুপাতে ২০ কেটে যায় — কাজটা সহজ হয়ে যায়।

**ধাপে ধাপে সমাধান**

   ধরি, প্রস্থ $= w$ মিটার।

```
আসল মেঝে      : 20 x w       বর্গমিটার  ->  খরচ 7500 টাকা
কল্পিত মেঝে   : 20 x (w - 4) বর্গমিটার  ->  খরচ 6000 টাকা
```

   সমানুপাত লিখি:
   $$\frac{20(w-4)}{20w} = \frac{6000}{7500}$$

   ডান পাশ সরল করি: $\dfrac{6000}{7500} = \dfrac{4}{5}$। আর বাম পাশে ২০ কেটে যায়:
   $$\frac{w-4}{w} = \frac{4}{5}$$

   আড়াআড়ি গুণ করে:
   $$5(w-4) = 4w \implies 5w - 20 = 4w \implies \mathbf{w = 20}$$

**যাচাই:**

```
আসল ক্ষেত্রফল  = 20 x 20 = 400 বর্গমিটার  ->  7500 / 400 = 18.75 টাকা/বর্গমিটার
কল্পিত ক্ষেত্রফল = 20 x 16 = 320 বর্গমিটার  ->  320 x 18.75 = 6000 টাকা
```

**মনে রাখার মতো বিষয়**

- **আরেকটি সহজ পথ:** খরচ কমেছে $7500 - 6000 = 1500$ টাকা, আর ক্ষেত্রফল কমেছে $20 \times 4 = 80$ বর্গমিটার। তাই দর $= 1500 \div 80 = 18.75$ টাকা/বর্গমিটার। মোট ক্ষেত্রফল $= 7500 \div 18.75 = 400$ বর্গমিটার, সুতরাং প্রস্থ $= 400 \div 20 = 20$ মিটার।
- **সাধারণ ভুল:** $\frac{w}{w-4} = \frac{6000}{7500}$ লিখে ফেলা, অর্থাৎ অনুপাতের দিক উল্টে দেওয়া। **ছোট ক্ষেত্রফলের সঙ্গে ছোট খরচ** — এই মিল রেখে লিখলে ভুল হবে না।

2. **৮০ লক্ষ জনসংখ্যার একটি দেশে প্রতি হাজারে ৩০ জন মানুষ জন্মগ্রহণ করে। ৩ বছর পর দেশটির মোট জনসংখ্যা কত হবে?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1368 (ET: BUET)]*


Answer: ৩ বছর পর জনসংখ্যা হবে প্রায় **৮৭,৪১,৮১৬ জন**।

**ধাপ ১ — বৃদ্ধির হারকে শতাংশে আনুন**

   “প্রতি হাজারে ৩০ জন” মানে:
   $$r = \frac{30}{1000} = 0.03 = 3\%$$

**ধাপ ২ — কোন সূত্র লাগবে?**

   জনসংখ্যা বাড়ে **চক্রবৃদ্ধির মতো** — প্রতি বছরের বৃদ্ধি হিসাব হয় সেই বছরের শুরুর জনসংখ্যার ওপর, শুরুর জনসংখ্যার ওপর নয়। তাই:
   $$A = P(1 + r)^n$$

**ধাপ ৩ — মান বসান**

   $$A = 80{,}00{,}000 \times (1.03)^3 = 80{,}00{,}000 \times 1.092727 = \mathbf{87{,}41{,}816}$$

**বছরভিত্তিক হিসাব — কেন ফলটি এমন হলো:**

```
শুরু    : 80,00,000
1ম বছর  : 80,00,000 + 3% = 80,00,000 + 2,40,000 = 82,40,000
2য় বছর  : 82,40,000 + 3% = 82,40,000 + 2,47,200 = 84,87,200
3য় বছর  : 84,87,200 + 3% = 84,87,200 + 2,54,616 = 87,41,816
```

**মনে রাখার মতো বিষয়**

- **সরল হারে হিসাব করলে** পাওয়া যেত $80{,}00{,}000 \times 1.09 = 87{,}20{,}000$ — অর্থাৎ প্রায় ২১,৮১৬ জন কম। পার্থক্যটুকুই ‘বৃদ্ধির ওপর বৃদ্ধি’।
- $(1.03)^3 = 1.092727$ — এটি মনে রাখলে এ ধরনের প্রশ্ন দ্রুত হয়।
- **জনসংখ্যা কমার ক্ষেত্রে** সূত্র হবে $A = P(1 - r)^n$।
- বাস্তবে জনসংখ্যা বৃদ্ধির হার = **জন্মহার − মৃত্যুহার ± অভিবাসন**। প্রশ্নে শুধু জন্মহার দেওয়া আছে বলে সেটিকেই নিট বৃদ্ধির হার ধরা হয়েছে।

3. **A man could buy a certain number of notebooks for Rs.300. If each notebook cost is Rs.5 more, he could have bought 10 notebooks less for the same amount. Find the price of each notebook?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 559 (ET: BIBM)]*


Answer: Each notebook costs **Rs. 10**.

**Step 1 — name the unknown and write both situations**

   Let the original price of one notebook be Rs. $x$.

```
Original : price = x,      number bought = 300 / x
New      : price = x + 5,  number bought = 300 / (x + 5)
The new count is 10 LESS than the old count.
```

**Step 2 — form the equation**

   $$\frac{300}{x} - \frac{300}{x+5} = 10$$

**Step 3 — clear the fractions**

   $$300\left(\frac{(x+5) - x}{x(x+5)}\right) = 10$$
   $$\frac{300 \times 5}{x^2 + 5x} = 10 \implies \frac{1500}{x^2+5x} = 10$$
   $$1500 = 10(x^2 + 5x) \implies x^2 + 5x - 150 = 0$$

**Step 4 — solve the quadratic**

   Find two numbers whose product is $-150$ and whose sum is $+5$: they are $+15$ and $-10$.
   $$x^2 + 15x - 10x - 150 = 0$$
   $$x(x+15) - 10(x+15) = 0 \implies (x+15)(x-10) = 0$$
   $$x = -15 \quad \text{or} \quad x = 10$$

   A price cannot be negative, so **$x = 10$**.

**Check:**

```
At Rs. 10 each : 300 / 10 = 30 notebooks
At Rs. 15 each : 300 / 15 = 20 notebooks
Difference     : 30 - 20 = 10 notebooks fewer   <- matches the question
```

**Points to note**

- The structure *"same total money, higher unit price, fewer items"* always produces an equation of the form $\dfrac{T}{x} - \dfrac{T}{x+d} = k$. Recognising it saves time.
- **Which way round?** Price went **up**, so the number bought went **down**. Writing $\frac{300}{x+5} - \frac{300}{x} = 10$ gives a negative result — the classic error here.
- Always **reject the negative root** in money, age, length and count problems, and say why.

4. **Students of a class are made to stand in rows. If students are extra in each row, then there would be 2 rows less. If four students are less in each row, then there would be 4 more rows. What is the number of students in the class?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 439 (ET: BIBM)]*


Answer: The class has **96 students**.

*Note on the question: the printed text omits the number in "If students are extra in each row". From the matching second condition and the standard version of this problem, it is **4 extra students per row**. The solution below uses 4, and the final answer satisfies both stated conditions exactly.*

**Step 1 — name the unknowns**

   Let each row hold $x$ students and let there be $y$ rows. Then the class size is $N = xy$, and **$N$ stays the same in every arrangement**.

**Step 2 — condition 1: 4 more per row gives 2 fewer rows**

   $$(x+4)(y-2) = xy$$
   $$xy - 2x + 4y - 8 = xy$$
   $$-2x + 4y = 8 \implies -x + 2y = 4 \qquad \text{... (1)}$$

**Step 3 — condition 2: 4 fewer per row gives 4 more rows**

   $$(x-4)(y+4) = xy$$
   $$xy + 4x - 4y - 16 = xy$$
   $$4x - 4y = 16 \implies x - y = 4 \qquad \text{... (2)}$$

**Step 4 — solve the two equations**

   Add (1) and (2); the $x$ terms cancel:
   $$(-x + 2y) + (x - y) = 4 + 4 \implies y = 8$$

   Put $y = 8$ into (2):
   $$x - 8 = 4 \implies x = 12$$

**Step 5 — find the class size**

   $$N = xy = 12 \times 8 = \mathbf{96}$$

**Check both conditions:**

```
Original : 12 students per row x 8 rows  = 96
Case 1   : 16 students per row x 6 rows  = 96   (4 more per row, 2 fewer rows)
Case 2   :  8 students per row x 12 rows = 96   (4 fewer per row, 4 more rows)
```

**Points to note**

- The whole trick is that **the product $xy$ never changes** — only the arrangement does. Write every case as a product equal to $N$.
- The $xy$ term cancels on both sides every time, which is what turns a messy quadratic-looking problem into two **linear** equations.
- **Common mistake:** mixing up which factor increases and which decreases. More students in each row means **fewer** rows are needed.

5. **পিতার বর্তমান বয়স পুত্রের বয়সের ৩ গুণ। ৫ বছর আগে পিতার বয়স পুত্রের বয়সের ৪ গুণ ছিল। পিতা ও পুত্রের বর্তমান বয়স কত?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*


Answer: পিতার বর্তমান বয়স **৪৫ বছর**, পুত্রের বর্তমান বয়স **১৫ বছর**।

**মূল কৌশল:** বয়সের অঙ্কে সব সময় **বর্তমান বয়সকে** অক্ষর ধরুন, তারপর অতীত বা ভবিষ্যতে যেতে ওই অক্ষর থেকে **একই সংখ্যা** বিয়োগ বা যোগ করুন — দুজনের বয়স সমান হারেই বদলায়।

**ধাপে ধাপে সমাধান**

   ধরি, পুত্রের বর্তমান বয়স $= x$ বছর।
   তাহলে পিতার বর্তমান বয়স $= 3x$ বছর।

```
                  বর্তমান      5 বছর আগে
পুত্র              x            x - 5
পিতা              3x           3x - 5
শর্ত : 5 বছর আগে পিতার বয়স = পুত্রের বয়সের 4 গুণ
```

   শর্ত থেকে সমীকরণ:
   $$3x - 5 = 4(x - 5)$$
   $$3x - 5 = 4x - 20$$
   $$20 - 5 = 4x - 3x$$
   $$x = 15$$

   সুতরাং পুত্রের বয়স **১৫ বছর** এবং পিতার বয়স $3 \times 15 = $ **৪৫ বছর**।

**যাচাই:**

```
বর্তমান     : পিতা 45, পুত্র 15  ->  45 = 3 x 15
5 বছর আগে   : পিতা 40, পুত্র 10  ->  40 = 4 x 10
দুটি শর্তই মিলে গেছে
```

**মনে রাখার মতো বিষয়**

- **সবচেয়ে বড় ফাঁদ:** অতীতে যেতে গিয়ে শুধু একজনের বয়স থেকে ৫ বিয়োগ করা। **দুজনের** বয়স থেকেই বিয়োগ করতে হবে।
- বয়সের **পার্থক্য কখনো বদলায় না** — এখানে সব সময় $45 - 15 = 30$ বছর। এটি ব্যবহার করেও দ্রুত সমাধান করা যায়: ৫ বছর আগে পিতার বয়স পুত্রের ৪ গুণ, অর্থাৎ পার্থক্য ছিল পুত্রের বয়সের ৩ গুণ। তাই $3 \times (\text{তখনকার পুত্র}) = 30 \implies$ তখন পুত্র ১০, এখন ১৫।
- **অনুপাত কিন্তু বদলায়** — আগে ছিল ৪:১, এখন ৩:১। অনুপাতকে স্থির ধরে নেওয়া চলবে না।

6. **দুইটি সংখ্যার যোগফল ১১২০ এবং বিয়োগফল বড় সংখ্যাটির ২/৩ অংশ। সংখ্যা দুইটি কত?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*


Answer: সংখ্যা দুইটি **৮৪০** এবং **২৮০**।

**ধাপে ধাপে সমাধান**

   ধরি, বড় সংখ্যা $= x$ এবং ছোট সংখ্যা $= y$।

   প্রথম শর্ত:
   $$x + y = 1120 \qquad \text{... (1)}$$

   দ্বিতীয় শর্ত — বিয়োগফল বড় সংখ্যার $\frac{2}{3}$ অংশ:
   $$x - y = \frac{2}{3}x$$

   এখান থেকে $y$ বের করি:
   $$y = x - \frac{2}{3}x = \frac{1}{3}x \implies x = 3y$$

   (1)-এ $x = 3y$ বসিয়ে:
   $$3y + y = 1120 \implies 4y = 1120 \implies y = 280$$
   $$x = 3 \times 280 = \mathbf{840}$$

**যাচাই:**

```
যোগফল   : 840 + 280 = 1120
বিয়োগফল : 840 - 280 = 560
বড় সংখ্যার 2/3 অংশ : (2/3) x 840 = 560   <- মিলে গেছে
```

**আরও সহজ পথ — অনুপাতে ভাবুন**

   $x = 3y$ মানে সংখ্যা দুটির অনুপাত **৩ : ১**, অর্থাৎ মোট ৪ ভাগ। তাই এক ভাগ $= 1120 \div 4 = 280$, এবং তিন ভাগ $= 840$।

**মনে রাখার মতো বিষয়**

- **‘কার $\frac{2}{3}$ অংশ’ সেটি খেয়াল করুন** — এখানে বড় সংখ্যার, ছোট সংখ্যার নয়, আর যোগফলেরও নয়। অংশটি ভুল সংখ্যার ওপর ধরলেই উত্তর বদলে যায়।
- সমষ্টি ও অন্তর জানা থাকলে সরাসরি: বড় সংখ্যা $= \dfrac{\text{সমষ্টি} + \text{অন্তর}}{2} = \dfrac{1120+560}{2} = 840$, ছোট সংখ্যা $= \dfrac{1120-560}{2} = 280$।

7. **একজন ৪% ও ৬% সুদে দুটি ঋণ নিয়েছে। মোট ঋণ এবং মোট সুদের মান দেওয়া আছে। ৪% ও ৬% হারে নেওয়া ঋণের পরিমাণ কত ছিল? [সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 239]]*

Answer: *প্রশ্নটির সংখ্যাগুলো (মোট ঋণ ও মোট সুদ) মূল প্রশ্নপত্রে দেওয়া থাকলেও এখানে সংগ্রহ করা যায়নি। তাই নিচে এই ধরনের প্রশ্নের **সাধারণ সমাধান পদ্ধতি** এবং একটি **প্রতিনিধিত্বমূলক উদাহরণ** দেওয়া হলো — পরীক্ষার হলে যে সংখ্যাই আসুক, ধাপগুলো হুবহু একই থাকবে।*

**সাধারণ পদ্ধতি (Mixture / Alligation ধরনের প্রশ্ন)**

   ধরি, মোট ঋণ $= T$ টাকা, মোট এক বছরের সুদ $= I$ টাকা।
   ধরি, ৪% হারে নেওয়া ঋণ $= x$ টাকা। তাহলে ৬% হারে নেওয়া ঋণ $= (T - x)$ টাকা।

   সুদের সমীকরণ:
   $$\frac{4x}{100} + \frac{6(T-x)}{100} = I$$
   $$4x + 6T - 6x = 100I$$
   $$2x = 6T - 100I \implies \mathbf{x = 3T - 50I}$$

**উদাহরণ — মোট ঋণ ২০,০০০ টাকা, এক বছরের মোট সুদ ১,০০০ টাকা**

   ধরি, ৪% হারের ঋণ $= x$ টাকা, তাহলে ৬% হারের ঋণ $= (20000 - x)$ টাকা।
   $$\frac{4x}{100} + \frac{6(20000-x)}{100} = 1000$$
   $$4x + 120000 - 6x = 100000$$
   $$-2x = -20000 \implies x = 10000$$

   অর্থাৎ **৪% হারে ১০,০০০ টাকা** এবং **৬% হারে ১০,০০০ টাকা**।

**যাচাই:**

```
4% হারে 10,000 টাকার সুদ = 400 টাকা
6% হারে 10,000 টাকার সুদ = 600 টাকা
মোট সুদ = 400 + 600 = 1,000 টাকা   <- শর্ত পূরণ
```

**দ্রুত পদ্ধতি — মিশ্রণ নিয়ম (Alligation)**

   মোট ঋণের ওপর গড় সুদের হার $= \dfrac{1000}{20000} \times 100\% = 5\%$।

```
   4%                     6%
      \                 /
         \    5%     /
      (6 - 5) = 1 : (5 - 4) = 1
   অর্থাৎ 4% ও 6% হারের ঋণের অনুপাত = 1 : 1
   20,000 এর 1:1 ভাগ  ->  10,000 এবং 10,000
```

**মনে রাখার মতো বিষয়**

- দুই হারে বিনিয়োগ/ঋণের প্রশ্ন মাত্র **দুটি তথ্য** চায় — মোট পরিমাণ ও মোট সুদ। একটি অজানা ধরে অন্যটিকে *(মোট − অজানা)* লিখলেই এক চলকের সমীকরণ দাঁড়িয়ে যায়।
- **সময় এক বছর না হলে** প্রতিটি সুদকে তার নিজের সময় দিয়ে গুণ করতে ভুলবেন না।
- **Alligation** পদ্ধতিতে গড় হার মাঝে বসিয়ে দুই পাশের পার্থক্য নিলে অনুপাত সঙ্গে সঙ্গে পাওয়া যায় — নৈর্ব্যক্তিক প্রশ্নে এটি সবচেয়ে দ্রুত।

8. **The product of two consecutive positive odd numbers is 143. Find the numbers.** *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

   Answer: The two consecutive positive odd numbers are **11 and 13**.

   Step-by-Step Solution
   - Let the smaller positive odd number be $x$.
   - Then the next consecutive odd number is $x + 2$.
   - According to the question:
     $$x(x + 2) = 143$$
     $$x^2 + 2x - 143 = 0$$
   - Factoring the quadratic equation (since $13 \times 11 = 143$ and $13 - 11 = 2$):
     $$(x + 13)(x - 11) = 0$$
   - This gives $x = 11$ or $x = -13$.
   - Since the numbers must be **positive**, $x = 11$, and $x + 2 = 13$.
   - Check: $11 \times 13 = 143$.

9. **In a class, if 4 students sit on each bench, then 3 benches remain empty. But if 3 students sit on each bench, then 6 students have to stand. What is the total number of students in the class?** *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

   Answer: The total number of students in the class is **60**.

   Step-by-Step Solution
   - Let the total number of benches in the class be $b$, and the total number of students be $s$.
   - **Condition 1:** If $4$ students sit per bench, $3$ benches are empty, so $(b - 3)$ benches are used:
     $$s = 4(b - 3) = 4b - 12$$
   - **Condition 2:** If $3$ students sit per bench, all $b$ benches are full and $6$ students stand:
     $$s = 3b + 6$$
   - Equating both expressions for $s$:
     $$4b - 12 = 3b + 6$$
     $$4b - 3b = 6 + 12 \implies b = 18\text{ benches}$$
   - Substitute $b = 18$ into Condition 2:
     $$s = 3(18) + 6 = 54 + 6 = \mathbf{60\text{ students}}$$
   - Check with Condition 1: $4(18 - 3) = 4 \times 15 = 60$.

### Algebraic Identities (x + 1/x family) (5)

1. **If x is an Integer and x + \frac{1}{x} = \frac{17}{4}, then value of x - \frac{1}{x} = ?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 439 (ET: BIBM)]*


Answer: $x - \dfrac{1}{x} = \mathbf{\dfrac{15}{4}}$ (that is, 3.75).

**Method 1 — straight from the identity**

   The identity that links the two expressions is
   $$\left(x - \frac{1}{x}\right)^2 = \left(x + \frac{1}{x}\right)^2 - 4$$

   *Why the 4:* expanding, $\left(x+\frac1x\right)^2 = x^2 + 2 + \frac1{x^2}$ and $\left(x-\frac1x\right)^2 = x^2 - 2 + \frac1{x^2}$. The two differ by exactly $2 - (-2) = 4$.

   Substituting the given value:
   $$\left(x - \frac{1}{x}\right)^2 = \left(\frac{17}{4}\right)^2 - 4 = \frac{289}{16} - \frac{64}{16} = \frac{225}{16}$$
   $$x - \frac{1}{x} = \pm\sqrt{\frac{225}{16}} = \pm\frac{15}{4}$$

**Method 2 — find x itself, which settles the sign**

   The question says **x is an integer**, so solve for it:
   $$x + \frac{1}{x} = \frac{17}{4} \implies 4x^2 + 4 = 17x \implies 4x^2 - 17x + 4 = 0$$
   $$(4x - 1)(x - 4) = 0 \implies x = \frac14 \ \text{ or } \ x = 4$$

   Only $x = 4$ is an integer. Therefore
   $$x - \frac{1}{x} = 4 - \frac{1}{4} = \frac{16 - 1}{4} = \mathbf{\frac{15}{4}}$$

**Check:** $4 + \frac14 = \frac{17}{4}$ — the given condition holds.

**Points to note**

- The **two roots are reciprocals** of each other ($4$ and $\frac14$). That is always true for $x + \frac1x = k$, and it is why $x - \frac1x$ comes out as $\pm$ the same number: swapping $x$ for $\frac1x$ just flips the sign.
- **Why the word "integer" matters:** without it, both $+\frac{15}{4}$ and $-\frac{15}{4}$ would be valid. The condition picks $x = 4$ and so the positive value.
- **The identity family worth memorising:**
  $$x^2 + \frac{1}{x^2} = \left(x+\frac1x\right)^2 - 2, \qquad x^3 + \frac{1}{x^3} = \left(x+\frac1x\right)^3 - 3\left(x+\frac1x\right)$$

2. **x + y = 7 এবং xy = 10 হলে এর মান কত?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*


Answer: প্রশ্নে কোন রাশিটির মান চাওয়া হয়েছে তা মুদ্রণে বাদ পড়েছে। $x + y = 7$ ও $xy = 10$ থেকে যে রাশিগুলো সাধারণত চাওয়া হয়, তার সবগুলোই নিচে বের করা হলো।

**যে দুটি সূত্র বারবার লাগবে**

   $$(x+y)^2 = x^2 + 2xy + y^2, \qquad (x-y)^2 = (x+y)^2 - 4xy$$

**ধাপে ধাপে হিসাব**

   $x^2 + y^2$:
   $$x^2 + y^2 = (x+y)^2 - 2xy = 7^2 - 2(10) = 49 - 20 = \mathbf{29}$$

   $(x-y)^2$ এবং $x - y$:
   $$(x-y)^2 = (x+y)^2 - 4xy = 49 - 40 = 9 \implies x - y = \pm 3$$

   $x^3 + y^3$:
   $$x^3 + y^3 = (x+y)^3 - 3xy(x+y) = 343 - 3(10)(7) = 343 - 210 = \mathbf{133}$$

   $x^3 - y^3$ (ধনাত্মক ক্ষেত্রে $x - y = 3$ ধরে):
   $$x^3 - y^3 = (x-y)^3 + 3xy(x-y) = 27 + 3(10)(3) = 27 + 90 = \mathbf{117}$$

   $\dfrac{1}{x} + \dfrac{1}{y}$:
   $$\frac{x+y}{xy} = \frac{7}{10} = \mathbf{0.7}$$

**সংখ্যা দুটি আসলে কত — যাচাই**

```
x + y = 7, xy = 10  ->  সমীকরণ : t^2 - 7t + 10 = 0
                        (t - 5)(t - 2) = 0  ->  t = 5 অথবা 2
অর্থাৎ সংখ্যা দুটি 5 এবং 2

মিলিয়ে দেখি :
   x^2 + y^2 = 25 + 4  = 29
   x - y     = 5 - 2   = 3
   x^3 + y^3 = 125 + 8 = 133
   x^3 - y^3 = 125 - 8 = 117
সবগুলোই সূত্রের ফলের সঙ্গে মিলে গেছে
```

**মনে রাখার মতো বিষয়**

- এই ধরনের প্রশ্নে **সংখ্যা দুটি বের না করেও** উত্তর পাওয়া যায় — কেবল সমষ্টি ও গুণফল থেকেই সব রাশি বেরিয়ে আসে। পরীক্ষায় এটাই দ্রুত পথ।
- $x - y$ সব সময় **± দুটি মান** দেয়, কারণ বর্গমূলের দুটি চিহ্ন থাকে। প্রশ্নে কোন সংখ্যা বড় তা বলা না থাকলে দুটিই লিখুন।
- **সতর্কতা:** $x^3 + y^3$-এর সূত্রে $3xy(x+y)$ অংশটি **বিয়োগ** হয় এবং $x^3 - y^3$-এর সূত্রে $3xy(x-y)$ অংশটি **যোগ** হয় — চিহ্ন উল্টে ফেলাই এখানকার প্রধান ভুল।

3. **২. x + \frac{1}{x} = 4 হলে, x^2 + \frac{1}{x^2} এর মান কত?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 943 (ET: N/A)]*


Answer: $x^2 + \dfrac{1}{x^2} = \mathbf{14}$।

**যে সূত্রটি লাগছে**

   $$x^2 + \frac{1}{x^2} = \left(x + \frac{1}{x}\right)^2 - 2$$

   *কেন ২ বিয়োগ:* বর্গ করলে
   $$\left(x + \frac{1}{x}\right)^2 = x^2 + 2 \cdot x \cdot \frac{1}{x} + \frac{1}{x^2} = x^2 + 2 + \frac{1}{x^2}$$
   মাঝের পদ $2 \cdot x \cdot \frac1x = 2$ — এটি বাদ দিলেই কাঙ্ক্ষিত রাশি পাওয়া যায়।

**ধাপে ধাপে সমাধান**

   $$x^2 + \frac{1}{x^2} = 4^2 - 2 = 16 - 2 = \mathbf{14}$$

**যাচাই:** $x + \frac1x = 4$ থেকে $x^2 - 4x + 1 = 0$, অর্থাৎ $x = 2 + \sqrt3$ (বা $2 - \sqrt3$)।

```
x       = 2 + 1.7320508 = 3.7320508
x^2     = 13.928203
1/x^2   = 0.0717968
যোগফল   = 13.999999...  ~ 14
```

**মনে রাখার মতো বিষয়**

- পুরো পরিবারটি একসঙ্গে মনে রাখুন (ধরি $k = x + \frac1x$):

| রাশি | সূত্র | এখানে ($k = 4$) |
|---|---|---|
| $x^2 + \frac{1}{x^2}$ | $k^2 - 2$ | $14$ |
| $x^3 + \frac{1}{x^3}$ | $k^3 - 3k$ | $64 - 12 = 52$ |
| $x^4 + \frac{1}{x^4}$ | $(k^2-2)^2 - 2$ | $196 - 2 = 194$ |
| $x - \frac{1}{x}$ | $\pm\sqrt{k^2 - 4}$ | $\pm\sqrt{12} = \pm 2\sqrt3$ |

- **সাধারণ ভুল:** $4^2 = 16$ লিখেই থেমে যাওয়া, অর্থাৎ ২ বিয়োগ করতে ভুলে যাওয়া।
- **লক্ষণীয়:** বাস্তব $x$-এর জন্য $x + \frac1x$ এর মান কখনোই $-2$ থেকে $2$-এর মাঝে হতে পারে না।

4. **২. x + \frac{1}{x} = \sqrt{3} হলে x^3 + \frac{1}{x^3} এর মান কত?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 946 (ET: N/A)]*


Answer: $x^3 + \dfrac{1}{x^3} = \mathbf{0}$।

**যে সূত্রটি লাগছে**

   $$x^3 + \frac{1}{x^3} = \left(x + \frac{1}{x}\right)^3 - 3\left(x + \frac{1}{x}\right)$$

   *কেন:* $(a+b)^3 = a^3 + b^3 + 3ab(a+b)$ সূত্রে $a = x$, $b = \frac1x$ বসান। তখন $ab = 1$, তাই
   $$\left(x+\frac1x\right)^3 = x^3 + \frac{1}{x^3} + 3\left(x + \frac1x\right)$$
   পক্ষান্তর করলেই উপরের সূত্রটি পাওয়া যায়।

**ধাপে ধাপে সমাধান**

   দেওয়া আছে $x + \dfrac{1}{x} = \sqrt{3}$।

   $$x^3 + \frac{1}{x^3} = (\sqrt{3})^3 - 3(\sqrt{3})$$

   $(\sqrt3)^3 = \sqrt3 \times \sqrt3 \times \sqrt3 = 3\sqrt3$, তাই
   $$= 3\sqrt{3} - 3\sqrt{3} = \mathbf{0}$$

**ফলটি শূন্য কেন — একটু গভীরে**

   $x^3 + \frac{1}{x^3} = 0$ মানে $x^6 = -1$, অর্থাৎ $x$ এখানে একটি **জটিল সংখ্যা (complex number)**। সেটি স্বাভাবিক, কারণ বাস্তব $x$-এর জন্য $x + \frac1x$ এর মান $-2$ থেকে $2$-এর মাঝে থাকতে পারে না, আর $\sqrt3 \approx 1.732$ ঠিক সেই নিষিদ্ধ পরিসরেই পড়ে। তবু বীজগাণিতিক পরিচয়গুলো জটিল সংখ্যার ক্ষেত্রেও হুবহু খাটে, তাই উত্তর **০**-ই সঠিক।

**মনে রাখার মতো বিষয়**

- **সাধারণীকরণ:** $x + \dfrac1x = \sqrt3$ হলে $x^3 + \dfrac1{x^3} = 0$ — পরীক্ষায় এটি একটি পরিচিত ‘সুন্দর’ ফল, মুখস্থ রাখলে সময় বাঁচে।
- একইভাবে $x + \dfrac1x = 1$ হলে $x^3 + \dfrac1{x^3} = 1 - 3 = -2$, আর $x + \dfrac1x = 2$ হলে $x^3 + \dfrac1{x^3} = 8 - 6 = 2$।
- **সাধারণ ভুল:** $(\sqrt3)^3$-কে $9$ বা $3$ লিখে ফেলা। সঠিক মান $3\sqrt3 \approx 5.196$।

5. **If $a + b + c = 6$ and $a^2 + b^2 + c^2 = 14$, find the value of $(a - b)^2 + (b - c)^2 + (c - a)^2$.** *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

   Answer: The value of $(a - b)^2 + (b - c)^2 + (c - a)^2$ is **6**.

   Step-by-Step Solution
   - **Step 1 — Find $2(ab + bc + ca)$:**
     - Using the identity $(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$:
       $$6^2 = 14 + 2(ab + bc + ca)$$
       $$36 - 14 = 2(ab + bc + ca) \implies 2(ab + bc + ca) = 22$$
   - **Step 2 — Expand the target expression:**
     - $(a - b)^2 + (b - c)^2 + (c - a)^2$
     - $= (a^2 - 2ab + b^2) + (b^2 - 2bc + c^2) + (c^2 - 2ca + a^2)$
     - $= 2(a^2 + b^2 + c^2) - 2(ab + bc + ca)$
   - **Step 3 — Substitute the values:**
     - $= 2(14) - 22 = 28 - 22 = \mathbf{6}$.

### Surds & Logarithms (3)

1. **\frac{4(\sqrt{6}+\sqrt{2})}{\sqrt{6}-\sqrt{2}} - \frac{2+\sqrt{3}}{2-\sqrt{3}} = ?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 447 (ET: BIBM)]*


Answer: The value is **1**.

**The tool being used — rationalising the denominator.** A fraction with a surd at the bottom is cleared by multiplying top and bottom by the **conjugate** of the denominator, because $(a-b)(a+b) = a^2 - b^2$ removes the square roots.

**Step 1 — simplify the first term**

   $$\frac{4(\sqrt6 + \sqrt2)}{\sqrt6 - \sqrt2} \times \frac{\sqrt6 + \sqrt2}{\sqrt6 + \sqrt2} = \frac{4(\sqrt6+\sqrt2)^2}{(\sqrt6)^2 - (\sqrt2)^2}$$

   Numerator: $(\sqrt6+\sqrt2)^2 = 6 + 2\sqrt{12} + 2 = 8 + 4\sqrt3$  (since $\sqrt{12} = 2\sqrt3$)

   Denominator: $6 - 2 = 4$

   $$= \frac{4(8 + 4\sqrt3)}{4} = 8 + 4\sqrt3$$

**Step 2 — simplify the second term**

   $$\frac{2+\sqrt3}{2-\sqrt3} \times \frac{2+\sqrt3}{2+\sqrt3} = \frac{(2+\sqrt3)^2}{4 - 3} = \frac{4 + 4\sqrt3 + 3}{1} = 7 + 4\sqrt3$$

**Step 3 — subtract**

   $$(8 + 4\sqrt3) - (7 + 4\sqrt3) = 8 - 7 + 4\sqrt3 - 4\sqrt3 = \mathbf{1}$$

**Numerical check (using $\sqrt3 \approx 1.7320508$, $\sqrt6 \approx 2.4494897$, $\sqrt2 \approx 1.4142136$):**

```
First  term : 4(2.4494897 + 1.4142136) / (2.4494897 - 1.4142136)
            = 4(3.8637033) / (1.0352762) = 15.454813 / 1.0352762 = 14.928203
Second term : (2 + 1.7320508) / (2 - 1.7320508) = 3.7320508 / 0.2679492 = 13.928203
Difference  : 14.928203 - 13.928203 = 1.000000
```

**Points to note**

- $\sqrt{12} = \sqrt{4 \times 3} = 2\sqrt3$ — always pull out the perfect square.
- The **conjugate** of $a - \sqrt b$ is $a + \sqrt b$, and vice versa.
- **Common mistake:** writing $(\sqrt6+\sqrt2)^2 = 6 + 2 = 8$, i.e. forgetting the middle term $2\sqrt{12}$.
- Notice the design: the $4\sqrt3$ terms were built to cancel, leaving a clean integer. If your surd parts do not cancel, re-check the expansion.

2. **\log_3 \frac{1}{81} এর মান কত?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*


Answer: $\log_3 \dfrac{1}{81} = \mathbf{-4}$।

**লগারিদম আসলে কী জিজ্ঞাসা করছে:** $\log_a b = c$ মানে **$a^c = b$**। অর্থাৎ প্রশ্নটি হলো — *“৩-কে কত ঘাতে উন্নীত করলে $\frac{1}{81}$ পাওয়া যাবে?”*

**ধাপে ধাপে সমাধান**

   প্রথমে $\frac{1}{81}$-কে ৩-এর ঘাত আকারে লিখি:
   $$81 = 3 \times 3 \times 3 \times 3 = 3^4 \implies \frac{1}{81} = \frac{1}{3^4} = 3^{-4}$$

   সুতরাং:
   $$\log_3 \frac{1}{81} = \log_3 (3^{-4})$$

   সূত্র $\log_a (a^m) = m$ প্রয়োগ করে:
   $$= \mathbf{-4}$$

**যাচাই:** $3^{-4} = \dfrac{1}{3^4} = \dfrac{1}{81}$ — সংজ্ঞা অনুযায়ী মিলে গেছে।

**অন্যভাবে (ভাগের সূত্রে)**

   $$\log_3 \frac{1}{81} = \log_3 1 - \log_3 81 = 0 - 4 = -4$$
   (কারণ $\log_a 1 = 0$ এবং $\log_3 81 = 4$)

**মনে রাখার মতো বিষয়**

- দরকারি সূত্রগুলো: $\log_a (mn) = \log_a m + \log_a n$; $\log_a \frac{m}{n} = \log_a m - \log_a n$; $\log_a (m^p) = p\log_a m$; $\log_a a = 1$; $\log_a 1 = 0$।
- **১-এর চেয়ে ছোট ধনাত্মক সংখ্যার লগ সব সময় ঋণাত্মক** (ভিত্তি ১-এর বড় হলে)। উত্তর ধনাত্মক এলে বুঝবেন কোথাও ভুল হয়েছে।
- **লগ কখনো শূন্য বা ঋণাত্মক সংখ্যার হয় না** — $\log_3(-81)$ বাস্তব সংখ্যায় অসংজ্ঞায়িত।

3. **M^0 + \sqrt[3]{8} + \text{Logs}_5{125} + (0100)^2 + 5** *[BREB Junior Assistant Manager (ICT) 2021 compact it 949 (ET: N/A)]*


Answer: প্রশ্নটিতে $(0100)^2$ পদটি **দ্ব্যর্থবোধক** — এটিকে বাইনারি সংখ্যা ধরলে এক উত্তর, সাধারণ দশমিক সংখ্যা ধরলে আরেক উত্তর। দুটিই নিচে দেখানো হলো।

**প্রতিটি পদের মান আলাদা করে**

| পদ | ব্যাখ্যা | মান |
|---|---|---|
| $M^0$ | শূন্য ছাড়া যেকোনো সংখ্যার শূন্য ঘাত = ১ | **1** |
| $\sqrt[3]{8}$ | $8 = 2^3$, তাই ঘনমূল = ২ | **2** |
| $\log_5 125$ | $125 = 5^3$, তাই $\log_5(5^3) = 3$ | **3** |
| $(0100)^2$ | বাইনারি ধরলে $(0100)_2 = 4$, তাই $4^2 = 16$ | **16** |
| শেষ পদ | সরাসরি দেওয়া | **5** |

**যোগফল — বাইনারি ব্যাখ্যায় (প্রশ্নের শুরুতে বসানো অপ্রয়োজনীয় শূন্যটিই ইঙ্গিত দেয় এটি বাইনারি)**

   $$1 + 2 + 3 + 16 + 5 = \mathbf{27}$$

**যোগফল — দশমিক ব্যাখ্যায়**

   $(0100)$-কে সাধারণ সংখ্যা ১০০ ধরলে $100^2 = 10000$, তাই
   $$1 + 2 + 3 + 10000 + 5 = \mathbf{10011}$$

**প্রতিটি ধাপের যুক্তি**

```
M^0        : সূচকের নিয়ম a^0 = 1   (a != 0)
8^(1/3)    : 8 = 2 x 2 x 2 = 2^3  ->  (2^3)^(1/3) = 2
log_5 125  : 5^? = 125  ->  5^3 = 125  ->  উত্তর 3
(0100)_2   : 0x8 + 1x4 + 0x2 + 0x1 = 4  ->  4^2 = 16
```

**মনে রাখার মতো বিষয়**

- **কেন বাইনারি ব্যাখ্যাই বেশি যুক্তিযুক্ত:** দশমিক সংখ্যায় সামনে শূন্য (`0100`) লেখা হয় না; শূন্যসহ চার ঘরের এই লেখাটিই বাইনারির ইঙ্গিত। প্রশ্নটি আইসিটি পদের পরীক্ষার হওয়ায় সম্ভাবনা আরও বাড়ে।
- $M^0 = 1$ **কেবল $M \neq 0$ হলে**; $0^0$ অসংজ্ঞায়িত।
- পরীক্ষার খাতায় এ ধরনের দ্ব্যর্থবোধক প্রশ্নে **ধরে নেওয়া শর্তটি স্পষ্ট করে লিখে** দুটি উত্তরই দেখিয়ে দেওয়াই নিরাপদ।

### Number Series & Sequences (2)

1. **প্রথম ক সংখ্যক বিজোড় স্বাভাবিক সংখ্যার সমষ্টি কত?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1368 (ET: BUET)]*


Answer: প্রথম **ক** সংখ্যক বিজোড় স্বাভাবিক সংখ্যার সমষ্টি $= \mathbf{ক^2}$ (ইংরেজি অক্ষরে লিখলে $n^2$)।

**ধারাটি কেমন:** $1 + 3 + 5 + 7 + \dots$ — প্রথম পদ $a = 1$, সাধারণ অন্তর $d = 2$, এবং $n$-তম পদ $= 2n - 1$।

**সূত্র দিয়ে প্রমাণ**

   সমান্তর ধারার সমষ্টির সূত্র:
   $$S_n = \frac{n}{2}\left[2a + (n-1)d\right]$$

   $a = 1$, $d = 2$ বসিয়ে:
   $$S_n = \frac{n}{2}\left[2 + 2(n-1)\right] = \frac{n}{2}\left[2n\right] = \mathbf{n^2}$$

**ছক মিলিয়ে দেখুন**

| $n$ | ধারা | সমষ্টি | $n^2$ |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 2 | 1 + 3 | 4 | 4 |
| 3 | 1 + 3 + 5 | 9 | 9 |
| 4 | 1 + 3 + 5 + 7 | 16 | 16 |
| 5 | 1 + 3 + 5 + 7 + 9 | 25 | 25 |

**ছবিতে কেন এটি বর্গ — চোখে দেখুন**

```
n = 1     n = 2       n = 3
  *       * *         * * *
          * *         * * *
                      * * *
  1        1+3=4      1+3+5=9
প্রতিবার বাইরের দিকে একটি 'L' আকারের স্তর যোগ হয়,
আর প্রতিটি স্তরে থাকে পরবর্তী বিজোড় সংখ্যক ঘর।
```

**মনে রাখার মতো বিষয়**

- পাশের সূত্রগুলোও একসঙ্গে মনে রাখুন: প্রথম $n$টি **জোড়** সংখ্যার সমষ্টি $= n(n+1)$; প্রথম $n$টি **স্বাভাবিক** সংখ্যার সমষ্টি $= \dfrac{n(n+1)}{2}$; বর্গের সমষ্টি $= \dfrac{n(n+1)(2n+1)}{6}$।
- **সাধারণ ভুল:** ‘প্রথম $n$টি বিজোড় সংখ্যা’ আর ‘১ থেকে $n$ পর্যন্ত বিজোড় সংখ্যা’ গুলিয়ে ফেলা। ১ থেকে ৯ পর্যন্ত বিজোড় সংখ্যা ৫টি, সমষ্টি ২৫ — এখানে $n = 5$, $n = 9$ নয়।

2. **9+7+5+.......ধারাটির যোগফল -১৪৪ হলে, n = কত?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*


Answer: $n = \mathbf{18}$।

**ধারাটি চিনে নিন:** $9 + 7 + 5 + \dots$ — প্রতিবার ২ করে কমছে, তাই এটি একটি সমান্তর ধারা যেখানে প্রথম পদ $a = 9$ এবং সাধারণ অন্তর $d = 7 - 9 = -2$। দেওয়া আছে $S_n = -144$।

**ধাপ ১ — সমষ্টির সূত্রে বসান**

   $$S_n = \frac{n}{2}\left[2a + (n-1)d\right]$$
   $$-144 = \frac{n}{2}\left[2(9) + (n-1)(-2)\right]$$

**ধাপ ২ — বর্গবন্ধনী সরল করুন**

   $$2(9) + (n-1)(-2) = 18 - 2n + 2 = 20 - 2n$$
   $$-144 = \frac{n}{2}(20 - 2n) = n(10 - n) = 10n - n^2$$

**ধাপ ৩ — দ্বিঘাত সমীকরণ সমাধান করুন**

   $$n^2 - 10n - 144 = 0$$

   $-144$ গুণফল ও $-10$ সমষ্টি দেয় এমন দুটি সংখ্যা: $-18$ ও $+8$।
   $$n^2 - 18n + 8n - 144 = 0$$
   $$n(n-18) + 8(n-18) = 0 \implies (n-18)(n+8) = 0$$
   $$n = 18 \quad \text{অথবা} \quad n = -8$$

   পদসংখ্যা ঋণাত্মক হতে পারে না, তাই $\mathbf{n = 18}$।

**যাচাই:**

```
18তম পদ = a + (n-1)d = 9 + 17 x (-2) = 9 - 34 = -25
S_18 = (18/2) x (প্রথম পদ + শেষ পদ) = 9 x (9 + (-25)) = 9 x (-16) = -144
```

   ধারাটি দাঁড়ায়: $9, 7, 5, 3, 1, -1, -3, \dots, -25$ — শুরুতে ধনাত্মক পদগুলো কাটাকাটি হয়ে যায়, পরে ঋণাত্মক পদগুলো জমে মোট $-144$ হয়।

**মনে রাখার মতো বিষয়**

- **সমষ্টি ঋণাত্মক হওয়া অস্বাভাবিক নয়** — ধারা যথেষ্ট দূর গেলে পদগুলো ঋণাত্মক হয়ে পড়ে।
- **সব সময় ঋণাত্মক ও ভগ্নাংশ মূল বাদ দিন** — পদসংখ্যা অবশ্যই ধনাত্মক পূর্ণসংখ্যা।
- **সাধারণ ভুল:** $d$-কে $+2$ ধরা। ধারাটি কমছে, তাই $d = -2$।

### Magic Square (1)

1. **তিন ক্রমের ম্যাজিক সংখ্যা কোনটি?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1368 (ET: BUET)]*


Answer: তিন ক্রমের (3 × 3) ম্যাজিক সংখ্যা **১৫**।

**ম্যাজিক স্কয়ার কী:** $n \times n$ একটি ছকে $1$ থেকে $n^2$ পর্যন্ত সংখ্যাগুলো এমনভাবে বসানো হয় যে **প্রতিটি সারি, প্রতিটি কলাম ও দুটি কর্ণের যোগফল সমান** হয়। এই অভিন্ন যোগফলকেই বলে **ম্যাজিক সংখ্যা (Magic Constant)**।

**সূত্র ও প্রয়োগ**

   $$\text{ম্যাজিক সংখ্যা} = \frac{n(n^2+1)}{2}$$

   $n = 3$ বসিয়ে:
   $$= \frac{3(9+1)}{2} = \frac{3 \times 10}{2} = \mathbf{15}$$

**সূত্রটি কোথা থেকে এলো**

```
3 x 3 ছকে সংখ্যা 1 থেকে 9 পর্যন্ত
মোট যোগফল = 1+2+...+9 = 9 x 10 / 2 = 45
সারি আছে 3টি, প্রতিটির যোগফল সমান
তাই প্রতিটি সারির যোগফল = 45 / 3 = 15
```

**বাস্তব একটি ৩ × ৩ ম্যাজিক স্কয়ার (লো শু স্কয়ার)**

```
        +----+----+----+
        |  2 |  7 |  6 |  = 15
        +----+----+----+
        |  9 |  5 |  1 |  = 15
        +----+----+----+
        |  4 |  3 |  8 |  = 15
        +----+----+----+
  কলাম :  15   15   15
  কর্ণ  : 2 + 5 + 8 = 15,  6 + 5 + 4 = 15
```

**মনে রাখার মতো বিষয়**

- **কেন্দ্রের ঘরে সব সময় মাঝের সংখ্যাটি বসে** — ৩ × ৩ ছকে সেটি ৫, কারণ $\frac{n^2+1}{2} = 5$।
- অন্য ক্রমের ম্যাজিক সংখ্যা: $n = 4 \to 34$, $n = 5 \to 65$, $n = 6 \to 111$, $n = 7 \to 175$।
- **সাধারণ ভুল:** সূত্রে $n^2$-এর বদলে $n$ বসিয়ে ফেলা, অথবা ২ দিয়ে ভাগ করতে ভুলে যাওয়া।

## Set Theory & Discrete Math (14)

### Set Theory (8)

1. **Given, n(A) = 20, n(B) = 30 and n(A \cup B) = 40 what is n(A \cap B)?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*


Answer: $n(A \cap B) = \mathbf{10}$.

**The rule being used — the Principle of Inclusion–Exclusion**

   $$n(A \cup B) = n(A) + n(B) - n(A \cap B)$$

   *Why subtract the intersection:* when you add $n(A)$ and $n(B)$, every element that lies in **both** sets gets counted **twice**. Subtracting $n(A \cap B)$ once removes that double count.

**Step-by-step**

   $$40 = 20 + 30 - n(A \cap B)$$
   $$40 = 50 - n(A \cap B)$$
   $$n(A \cap B) = 50 - 40 = \mathbf{10}$$

**Picture it**

```
        A (20)                B (30)
   +---------------+---------------+
   |               |               |
   |   only A      |   A and B     |   only B
   |     10        |      10       |     20
   |               |               |
   +---------------+---------------+
   union = 10 + 10 + 20 = 40        <- matches n(A u B)
```

**Check:** only-A $= 20 - 10 = 10$, only-B $= 30 - 10 = 20$, both $= 10$. Total $= 10 + 10 + 20 = 40$. Correct.

**Points to note**

- **Rearranged forms worth knowing:** $n(A \cap B) = n(A) + n(B) - n(A \cup B)$, and $n(\text{only } A) = n(A) - n(A \cap B)$.
- **Sanity limits:** the intersection can never exceed the smaller set, so $n(A \cap B) \le 20$ here, and the union can never exceed $n(A) + n(B) = 50$. Our answer sits comfortably inside both limits.
- **For three sets:** $n(A \cup B \cup C) = n(A) + n(B) + n(C) - n(A\cap B) - n(B \cap C) - n(C \cap A) + n(A \cap B \cap C)$.

2. **Math: Set related (72%, 40% and both 30%)** *[Combined Bank Assistant Programmer 09.02.2024 compact it 299 (ET: BIBM)]*


Answer: **18%** belong to neither group.

**Reading the question:** 72% are in group A, 40% are in group B, and 30% are in **both**. The usual exam wording is *"72% passed in Maths, 40% passed in English, 30% passed in both — what percent failed in both?"*

**Step 1 — find how many are in at least one group**

   $$n(A \cup B) = n(A) + n(B) - n(A \cap B) = 72\% + 40\% - 30\% = 82\%$$

   *Why:* $72 + 40 = 112\%$ is more than the whole group, because the 30% who are in both were counted twice. Removing one copy gives 82%.

**Step 2 — the rest are in neither**

   $$\text{Neither} = 100\% - 82\% = \mathbf{18\%}$$

**The full breakdown**

```
only A (A but not B)  : 72 - 30 = 42%
only B (B but not A)  : 40 - 30 = 10%
both A and B          :          30%
neither               :          18%
                        -------------
total                 :         100%
```

**Points to note**

- The quantity asked for is $n(\overline{A \cup B}) = \text{Total} - n(A \cup B)$ — in set language, the **complement of the union**. By **De Morgan's law** that is the same as $n(\bar A \cap \bar B)$, "not in A *and* not in B."
- **Common mistake:** computing $100 - 72 - 40 + 30$ in the wrong order, or treating 30% as "only both" when it already includes everyone in both.
- If the numbers are given as actual counts rather than percentages, the method is identical.

3. **Find the sets X and Y if X \cup Y = \{1, 2, 3, 5, 6, 8, 9, 10\}, X \cap Y = \{1, 5\} and Y - X = \{2, 6, 9, 10\}.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 419 (ET: BIBM)]*


Answer: $X = \{1, 3, 5, 8\}$ and $Y = \{1, 2, 5, 6, 9, 10\}$.

**The key idea — every element of the union lives in exactly one of three regions**

```
        X                          Y
   +-------------+-------------+-------------+
   |   X - Y     |   X n Y     |   Y - X     |
   |  only in X  | in both     |  only in Y  |
   +-------------+-------------+-------------+
   X = (X - Y) u (X n Y)      Y = (Y - X) u (X n Y)
```

**Step 1 — build Y, since both of its pieces are given**

   $$Y = (Y - X) \cup (X \cap Y) = \{2, 6, 9, 10\} \cup \{1, 5\} = \{1, 2, 5, 6, 9, 10\}$$

**Step 2 — find $X - Y$ by removing Y from the union**

   $$X - Y = (X \cup Y) - Y = \{1,2,3,5,6,8,9,10\} - \{1,2,5,6,9,10\} = \{3, 8\}$$

**Step 3 — build X**

   $$X = (X - Y) \cup (X \cap Y) = \{3, 8\} \cup \{1, 5\} = \mathbf{\{1, 3, 5, 8\}}$$

**Check all three given conditions:**

```
X u Y = {1,3,5,8} u {1,2,5,6,9,10} = {1,2,3,5,6,8,9,10}   matches
X n Y = common elements of X and Y = {1,5}                 matches
Y - X = {1,2,5,6,9,10} minus {1,3,5,8} = {2,6,9,10}        matches
```

**Points to note**

- **Counting check:** $|X - Y| + |X \cap Y| + |Y - X| = 2 + 2 + 4 = 8 = |X \cup Y|$. The three regions must always add up to the union.
- **Start with whichever set has both of its pieces handed to you** — here that is $Y$. Trying to start with $X$ means solving for a missing region first.
- Elements are never repeated inside a set, and order does not matter: $\{1,3,5,8\}$ and $\{8,5,3,1\}$ are the same set.

4. **১ থেকে ১০০ পর্যন্ত কয়টি সংখ্যা রয়েছে যা ৩ ও ৪ দ্বারা বিভাজ্য নয়?** *[BTCL - JAM ( Technical) 05.04.2024 compact it 382 (ET: BUET)]*


Answer: **৫০টি** সংখ্যা ৩ বা ৪ কোনোটি দ্বারাই বিভাজ্য নয়।

**কৌশল:** সরাসরি গোনা কঠিন। তাই আগে **বিভাজ্য সংখ্যাগুলো** গুনে নিয়ে মোট থেকে বাদ দেব — এটিই **অন্তর্ভুক্তি-বর্জন নীতি (Inclusion–Exclusion)**।

**ধাপ ১ — ৩ দ্বারা বিভাজ্য সংখ্যা**

   $$n(A) = \left\lfloor \frac{100}{3} \right\rfloor = 33 \quad (3, 6, 9, \dots, 99)$$

**ধাপ ২ — ৪ দ্বারা বিভাজ্য সংখ্যা**

   $$n(B) = \left\lfloor \frac{100}{4} \right\rfloor = 25 \quad (4, 8, 12, \dots, 100)$$

**ধাপ ৩ — দুটি দিয়েই বিভাজ্য সংখ্যা**

   ৩ ও ৪ উভয়ের দ্বারা বিভাজ্য মানে **ল.সা.গু. ১২** দ্বারা বিভাজ্য:
   $$n(A \cap B) = \left\lfloor \frac{100}{12} \right\rfloor = 8 \quad (12, 24, \dots, 96)$$

**ধাপ ৪ — ৩ অথবা ৪ দ্বারা বিভাজ্য**

   $$n(A \cup B) = 33 + 25 - 8 = 50$$

**ধাপ ৫ — কোনোটি দ্বারাই নয়**

   $$100 - 50 = \mathbf{50}$$

**ছকে দেখুন**

```
+---------------------+---------------------+
| শুধু 3 দ্বারা : 33-8=25 | শুধু 4 দ্বারা : 25-8=17 |
+---------------------+---------------------+
|        উভয় (12 দ্বারা) : 8                 |
+-------------------------------------------+
3 বা 4 দ্বারা বিভাজ্য : 25 + 17 + 8 = 50
কোনোটি দ্বারাই নয়      : 100 - 50     = 50
```

**মনে রাখার মতো বিষয়**

- **ল.সা.গু. নিতে হবে, গুণফল নয়।** এখানে $\text{LCM}(3,4) = 12$, আর গুণফলও ১২ — কারণ ৩ ও ৪ সহমৌলিক। কিন্তু ৪ ও ৬ হলে ল.সা.গু. ১২, গুণফল ২৪ — তখন গুণফল নিলেই ভুল।
- $\lfloor \; \rfloor$ চিহ্নটি **নিচের দিকে পূর্ণসংখ্যা** বোঝায়: $\frac{100}{3} = 33.33 \to 33$।
- **সাধারণ ভুল:** $n(A \cap B)$ বিয়োগ করতে ভুলে গিয়ে $33 + 25 = 58$ ধরা।

5. **(ক) Set, Power set এবং Proper set কী? Membership table এর মাধ্যমে প্রমাণ করুন যে, A \cup (B \cap C) = (\bar{C} \cup \bar{B}) \cap \bar{A}. এখানে A, B, C এগুলো Sets.** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 779 (ET: N/A)]*


Answer:

**সংজ্ঞাগুলো**

- **সেট (Set):** সুনির্দিষ্টভাবে সংজ্ঞায়িত কিছু বস্তুর সমাবেশ, যাতে প্রতিটি বস্তু সেটে আছে কি নেই তা নিশ্চিতভাবে বলা যায়। বস্তুগুলোকে বলে **উপাদান (element)**। উদাহরণ: $A = \{1, 2, 3\}$। সেটে **একই উপাদান দুবার লেখা হয় না** এবং **ক্রমের কোনো গুরুত্ব নেই**।
- **পাওয়ার সেট (Power Set):** কোনো সেটের **সবগুলো উপসেট** নিয়ে গঠিত সেট, লেখা হয় $P(A)$। এতে **ফাঁকা সেট** ও **সেটটি নিজে** — দুটোই থাকে। উপাদান সংখ্যা $n$ হলে পাওয়ার সেটের উপাদান সংখ্যা $\mathbf{2^n}$।

```
A = {1, 2}  ->  P(A) = { {}, {1}, {2}, {1,2} }   ->  2^2 = 4 টি উপসেট
A = {1,2,3} ->  2^3 = 8 টি উপসেট
```

- **প্রকৃত উপসেট (Proper Subset):** $B \subset A$ লেখা হয় যখন $B$-এর প্রতিটি উপাদান $A$-তে আছে, **কিন্তু $B \neq A$** — অর্থাৎ $A$-তে অন্তত একটি বাড়তি উপাদান আছে। $n$ উপাদানের সেটের প্রকৃত উপসেট সংখ্যা $2^n - 1$।

**মেম্বারশিপ টেবিল (Membership Table)**

   এটি সত্যক সারণির মতোই — ১ মানে ‘উপাদানটি সেটে আছে’, ০ মানে ‘নেই’। আটটি সারি মানে একটি উপাদানের অবস্থানের আটটি সম্ভাবনা।

| $A$ | $B$ | $C$ | $B \cap C$ | $A \cup (B \cap C)$ | $\bar{A}$ | $\bar{B}$ | $\bar{C}$ | $\bar{C} \cup \bar{B}$ | $(\bar{C} \cup \bar{B}) \cap \bar{A}$ |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 0 |
| 0 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 |
| 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 | 1 | 1 |
| 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 |

**টেবিল যা বলছে — প্রশ্নের সমীকরণটি আসলে সত্য নয়**

   পঞ্চম ও ষষ্ঠ কলাম মিলিয়ে দেখুন: প্রতিটি সারিতে **$A \cup (B \cap C)$ ও $(\bar{C} \cup \bar{B}) \cap \bar{A}$ ঠিক উল্টো মান** দিচ্ছে (১-এর জায়গায় ০, ০-এর জায়গায় ১)। অর্থাৎ দুটি সমান নয় — একটি অন্যটির **পূরক (complement)**।

   সঠিক সম্পর্কটি **ডি মরগানের সূত্র** থেকে আসে:
   $$\overline{A \cup (B \cap C)} = \bar{A} \cap \overline{(B \cap C)} = \bar{A} \cap (\bar{B} \cup \bar{C}) = (\bar{C} \cup \bar{B}) \cap \bar{A}$$

   সুতরাং প্রমাণযোগ্য সত্য বিবৃতিটি হলো:
   $$\mathbf{\overline{A \cup (B \cap C)} = (\bar{C} \cup \bar{B}) \cap \bar{A}}$$

   প্রশ্নে বাঁ পাশের ওপরের দাগ (bar) বাদ পড়ে যাওয়ায় সমীকরণটি ভুল হয়ে গেছে। মেম্বারশিপ টেবিলই এটি ধরিয়ে দেয় — এবং টেবিল বানানোর এটিই সবচেয়ে বড় উপকারিতা।

**মনে রাখার মতো বিষয়**

- **ডি মরগানের দুটি সূত্র:** $\overline{A \cup B} = \bar{A} \cap \bar{B}$ এবং $\overline{A \cap B} = \bar{A} \cup \bar{B}$ — **ওপরের দাগ ভাঙলে চিহ্ন উল্টে যায়।**
- দুটি কলাম **সব সারিতে** এক হলেই কেবল সেট দুটি সমান; একটিও সারি না মিললে সমান নয়।
- $n$ উপাদানের তিনটি সেট নিয়ে কাজ করলে মেম্বারশিপ টেবিলে সব সময় $2^3 = 8$টি সারি হবে।

6. **(খ) যদি A-B = \{1, 5, 7, 8\}, B-A = \{2, 10\} এবং A \cap B = \{3, 6, 9\} হয়, তবে A, B Set এর মান কত?** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 779 (ET: N/A)]*


Answer: $A = \{1, 3, 5, 6, 7, 8, 9\}$ এবং $B = \{2, 3, 6, 9, 10\}$।

**ভিত্তি নিয়মটি:** যেকোনো সেটকে দুটি অংশে ভাগ করা যায় — যা শুধু নিজের, আর যা অন্যটির সঙ্গে ভাগাভাগি।

   $$A = (A - B) \cup (A \cap B), \qquad B = (B - A) \cup (A \cap B)$$

**ধাপে ধাপে সমাধান**

   $$A = \{1, 5, 7, 8\} \cup \{3, 6, 9\} = \mathbf{\{1, 3, 5, 6, 7, 8, 9\}}$$
   $$B = \{2, 10\} \cup \{3, 6, 9\} = \mathbf{\{2, 3, 6, 9, 10\}}$$

**ছবিতে**

```
        A                                B
   +-------------+---------------+-------------+
   |  A - B      |    A n B      |   B - A     |
   | 1, 5, 7, 8  |   3, 6, 9     |   2, 10     |
   +-------------+---------------+-------------+
   A u B = {1,2,3,5,6,7,8,9,10}   (মোট 4 + 3 + 2 = 9টি উপাদান)
```

**যাচাই:**

```
A - B : A থেকে সাধারণ উপাদান বাদ দিলে {1,5,7,8}   মিলেছে
B - A : B থেকে সাধারণ উপাদান বাদ দিলে {2,10}      মিলেছে
A n B : দুই সেটের সাধারণ উপাদান {3,6,9}            মিলেছে
```

**মনে রাখার মতো বিষয়**

- $A \cap B$ অংশটি **দুই সেটেই** থাকে — এটি একবার মাত্র লিখে ফেলা (কেবল $A$-তে বা কেবল $B$-তে) সবচেয়ে সাধারণ ভুল।
- $A - B$ এবং $B - A$ **কখনো এক নয়** — বিয়োগের ক্ষেত্রে ক্রম গুরুত্বপূর্ণ। এদের একত্রে বলে **সিমেট্রিক ডিফারেন্স**, $A \triangle B = \{1,2,5,7,8,10\}$।
- উপাদান গুনে মিলিয়ে নিন: $|A| = 7$, $|B| = 5$, $|A \cap B| = 3$, তাই $|A \cup B| = 7 + 5 - 3 = 9$।

7. **(a) Out of ten families, six families have dogs, four have cats and two have neither cats nor dogs. Find the number of families that have both cats and dogs?** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 806 (ET: N/A)]*


Answer: **2 families** have both cats and dogs.

**Step 1 — find how many families have at least one pet**

   Two families have neither, so the rest have at least one:
   $$n(D \cup C) = 10 - 2 = 8$$

**Step 2 — apply the Principle of Inclusion–Exclusion**

   $$n(D \cup C) = n(D) + n(C) - n(D \cap C)$$
   $$8 = 6 + 4 - n(D \cap C)$$
   $$n(D \cap C) = 10 - 8 = \mathbf{2}$$

**Step 3 — the full picture**

```
total families                         : 10
         +--------------+--------------+--------------+
         |  dogs only   | both         |  cats only   |
         |   6 - 2 = 4  |      2       |   4 - 2 = 2  |
         +--------------+--------------+--------------+
         at least one pet : 4 + 2 + 2 = 8
         neither          :             2
         total            :            10
```

**Check:** dog owners $= 4 + 2 = 6$; cat owners $= 2 + 2 = 4$; everyone accounted for $= 4 + 2 + 2 + 2 = 10$. All three given facts hold.

**Points to note**

- **The trick in the wording:** "six families have dogs" means **all** dog-owning families, including those that also own cats. It does **not** mean "dogs only."
- Why an overlap must exist here: $6 + 4 = 10$ pet-owning slots must fit into only 8 pet-owning families, so at least 2 families are counted twice.
- **The general template for this question type:** $\text{Total} = \text{only A} + \text{only B} + \text{both} + \text{neither}$.

8. **A class consists of 120 students, of whom 70 take Physics, 55 take Mathematics, and 15 take neither subject. Find the number of students taking both subjects and the probability that a randomly selected student takes exactly one subject.** *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

   Answer: **20 students** take both subjects, and the probability that a randomly selected student takes exactly one subject is **$\frac{17}{24}$** (or $\approx 0.7083$).

   Step-by-Step Solution
   - **Step 1 — Students taking at least one subject:**
     - Total students $= 120$, and $15$ take neither.
     - $n(P \cup M) = 120 - 15 = 105$.
   - **Step 2 — Students taking both subjects:**
     - Using $n(P \cup M) = n(P) + n(M) - n(P \cap M)$:
       $$105 = 70 + 55 - n(P \cap M)$$
       $$n(P \cap M) = 125 - 105 = \mathbf{20\text{ students}}$$
   - **Step 3 — Students taking exactly one subject:**
     - Physics only $= 70 - 20 = 50$
     - Mathematics only $= 55 - 20 = 35$
     - $\text{Exactly one subject} = 50 + 35 = 85$ *(or $105 - 20 = 85$)*.
   - **Step 4 — Probability:**
     - $P(\text{exactly one subject}) = \frac{85}{120} = \mathbf{\frac{17}{24}}$.

### Propositional & Predicate Logic (6)

1. **Express the following statement as a logical expression, “If someone is female and is a parent, then this person is someone's mother”.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 664 (ET: N/A)]*


Answer:

   $$\forall x\, \forall y\, \big( (F(x) \land P(x, y)) \to M(x, y) \big)$$

**Step 1 — pick out the predicates**

| Symbol | Meaning |
|---|---|
| $F(x)$ | $x$ is female |
| $P(x, y)$ | $x$ is a parent of $y$ |
| $M(x, y)$ | $x$ is the mother of $y$ |

**Step 2 — translate the English piece by piece**

```
"someone is female"            ->  F(x)
"and is a parent" (of someone) ->  P(x, y)
"If ... then ..."              ->  ->   (implication)
"this person is someone's mother" -> M(x, y)
"someone / anyone" in an if-then -> for all x, for all y
```

**Step 3 — put it together**

   $$\forall x \forall y \big( (F(x) \land P(x,y)) \to M(x,y) \big)$$

   Read aloud: *"For every x and every y, if x is female and x is a parent of y, then x is the mother of y."*

**An equivalent one-variable version**

   If you prefer to say "is a parent" without naming the child:
   $$\forall x \big( (F(x) \land \exists y\, P(x,y)) \to \exists y\, M(x,y) \big)$$

**Points to note**

- **"If … then" almost always needs $\forall$, not $\exists$.** A rule is meant to hold for everybody, so the universal quantifier is correct. Using $\exists$ would only claim that *some* female parent is a mother.
- **Pair $\land$ with $\forall$, and pair $\land$ with $\exists$ carefully:** the standard pattern is $\forall x (P(x) \to Q(x))$ for "all P are Q", and $\exists x (P(x) \land Q(x))$ for "some P is Q". Writing $\forall x (P(x) \land Q(x))$ would wrongly claim *everything* is female and a parent.
- **Quantifier order matters** in general. Here both are universal, so $\forall x \forall y$ and $\forall y \forall x$ mean the same thing — but $\forall x \exists y$ and $\exists y \forall x$ do **not**.

   Where the formula comes from
   ![Two overlapping sets A and B in a Venn diagram with the union of both circles shaded](images/set-union-gfg.webp)

   *The inclusion–exclusion formula `n(A ∪ B) = n(A) + n(B) − n(A ∩ B)` is just this picture. Adding n(A) and n(B) counts the overlap **twice**, so one copy of n(A ∩ B) must be subtracted back out. Every two-set word problem in this chapter is the same equation with different numbers. (Diagram: GeeksforGeeks, "Set Operations".)*

2. **(ক) p \land (\neg p \lor q) - logical expression টির জন্য Truth table প্রস্তুত করুন। যেখানে p, q- Boolean variable.** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 706 (ET: N/A)]*


Answer: সত্যক সারণি ও সরলীকরণ দুটোই দেখাচ্ছে যে $p \land (\neg p \lor q) \equiv p \land q$।

**সত্যক সারণি (Truth Table)**

| $p$ | $q$ | $\neg p$ | $\neg p \lor q$ | $p \land (\neg p \lor q)$ |
|:---:|:---:|:---:|:---:|:---:|
| T | T | F | T | **T** |
| T | F | F | F | **F** |
| F | T | T | T | **F** |
| F | F | T | T | **F** |

**সারণিটি কীভাবে বানানো হলো — ধাপে ধাপে**

```
ধাপ 1 : দুটি চলকের জন্য 2^2 = 4 টি সারি (TT, TF, FT, FF)
ধাপ 2 : ~p কলাম - p এর উল্টো মান
ধাপ 3 : ~p v q কলাম - OR, দুটির অন্তত একটি T হলেই T
ধাপ 4 : p ^ (~p v q) কলাম - AND, দুটোই T হলে তবেই T
```

   **ব্যবহৃত নিয়মগুলো:** $\neg$ (NOT) মান উল্টে দেয়; $\lor$ (OR) শুধু **দুটোই F হলে** F; $\land$ (AND) শুধু **দুটোই T হলে** T।

**বীজগাণিতিক প্রমাণ (সরলীকরণ)**

   $$p \land (\neg p \lor q)$$
   $$\equiv (p \land \neg p) \lor (p \land q) \qquad \text{[বণ্টন সূত্র / Distributive Law]}$$
   $$\equiv F \lor (p \land q) \qquad\qquad\ \ \text{[}p \land \neg p \text{ সব সময় মিথ্যা — Negation Law]}$$
   $$\equiv p \land q \qquad\qquad\qquad\quad\ \ \text{[}F \lor X \equiv X \text{ — Identity Law]}$$

   এটিকে বলা হয় **Absorption-জাতীয় সরলীকরণ**।

**মিলিয়ে দেখুন:** সারণির শেষ কলামে কেবল প্রথম সারিতেই (যেখানে $p$ ও $q$ দুটোই T) **T** এসেছে — ঠিক $p \land q$-এর মতোই।

**মনে রাখার মতো বিষয়**

- এটি **টটোলজিও নয়, কনট্রাডিকশনও নয়** — কখনো সত্য, কখনো মিথ্যা। এমন রাশিকে বলে **কনটিনজেন্সি (contingency)**।
- $n$ সংখ্যক চলক থাকলে সত্যক সারণিতে সব সময় $2^n$ সারি হবে।
- **সাধারণ ভুল:** $\neg$ কেবল $p$-এর ওপর কাজ করছে, গোটা $(p \lor q)$-এর ওপর নয় — বন্ধনী খেয়াল না করলেই ভুল হয়।

3. **(খ) দেখাও যে, (p \land q) \rightarrow (p \lor q) is a tautology.** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 774 (ET: N/A)]*


Answer: সত্যক সারণির শেষ কলামে সব সারিতেই **T** আসায় $(p \land q) \rightarrow (p \lor q)$ একটি **টটোলজি (Tautology)**।

**সত্যক সারণি**

| $p$ | $q$ | $p \land q$ | $p \lor q$ | $(p \land q) \rightarrow (p \lor q)$ |
|:---:|:---:|:---:|:---:|:---:|
| T | T | T | T | **T** |
| T | F | F | T | **T** |
| F | T | F | T | **T** |
| F | F | F | F | **T** |

**ইমপ্লিকেশনের নিয়মটি মনে রাখুন**

   $$X \to Y \text{ মিথ্যা হয় কেবল একটি ক্ষেত্রে: } X = T \text{ এবং } Y = F$$

```
T -> T = T
T -> F = F   <- একমাত্র মিথ্যা ক্ষেত্র
F -> T = T
F -> F = T   <- পূর্বপদ মিথ্যা হলে গোটা ইমপ্লিকেশন সত্য ("vacuously true")
```

**যুক্তি দিয়ে প্রমাণ (সারণি ছাড়াই)**

   রাশিটি মিথ্যা হতে হলে একই সঙ্গে দরকার $p \land q = T$ **এবং** $p \lor q = F$।

- $p \land q = T$ হতে হলে $p$ ও $q$ **দুটোই T**।
- কিন্তু তখন $p \lor q$-ও অবশ্যই **T** হবে, কখনোই F নয়।
- অর্থাৎ ‘T → F’ অবস্থাটি কখনোই তৈরি হতে পারে না।
- সুতরাং রাশিটি কখনো মিথ্যা হয় না — এটি **টটোলজি**। (প্রমাণিত)

**অর্থগত ব্যাখ্যা:** ‘দুটোই সত্য’ হলে স্বাভাবিকভাবেই ‘অন্তত একটি সত্য’ — তাই বিবৃতিটি সব সময়ই ঠিক।

**মনে রাখার মতো বিষয়**

- **তিনটি শ্রেণি:** সব সারিতে T = **টটোলজি**; সব সারিতে F = **কনট্রাডিকশন**; মিশ্র = **কনটিনজেন্সি**।
- $p \land q$ সব সময় $p \lor q$-কে ‘ইমপ্লাই’ করে, উল্টোটা নয়। $(p \lor q) \to (p \land q)$ টটোলজি **নয়** (যেমন $p = T$, $q = F$ হলে মিথ্যা)।
- $X \to Y \equiv \neg X \lor Y$ — এই রূপান্তর দিয়েও প্রমাণ করা যায়: $\neg(p \land q) \lor (p \lor q) \equiv (\neg p \lor \neg q) \lor (p \lor q) \equiv (\neg p \lor p) \lor (\neg q \lor q) \equiv T \lor T \equiv T$।

4. **(c) Using truth table finds which of the following implications are equivalent to p \to (p \lor \neg(p \land q)) is a contradiction.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 890 (ET: N/A)]*


Answer: রাশিটি **কনট্রাডিকশন নয় — এটি একটি টটোলজি (Tautology)**, কারণ সব সম্ভাব্য সত্যমানের জন্যই এর মান **T**।

**সত্যক সারণি**

| $p$ | $q$ | $p \land q$ | $\neg(p \land q)$ | $p \lor \neg(p \land q)$ | $p \to \big(p \lor \neg(p \land q)\big)$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| T | T | T | F | T | **T** |
| T | F | F | T | T | **T** |
| F | T | F | T | T | **T** |
| F | F | F | T | T | **T** |

**ধাপে ধাপে কেন**

```
ধাপ 1 : p ^ q      - দুটোই T হলে তবেই T
ধাপ 2 : ~(p ^ q)   - উপরের উল্টো
ধাপ 3 : p v ~(p^q) - OR; লক্ষ্য করুন এই কলামে সব সারিতেই T
ধাপ 4 : p -> (...) - পূর্বপদ যাই হোক, পরপদ সব সময় T, তাই ফলও সব সময় T
```

**যুক্তি দিয়ে সরলীকরণ**

   $$p \lor \neg(p \land q) \equiv p \lor (\neg p \lor \neg q) \qquad \text{[ডি মরগান]}$$
   $$\equiv (p \lor \neg p) \lor \neg q \equiv T \lor \neg q \equiv T \qquad \text{[Negation + Domination Law]}$$

   অর্থাৎ পরপদটিই একটি টটোলজি। আর $X \to T$ সব সময় **T**। সুতরাং পুরো রাশিটি টটোলজি।

**প্রশ্নের শব্দচয়ন প্রসঙ্গে একটি কথা**

   প্রশ্নে লেখা আছে *“…is a contradiction”*, কিন্তু সারণি স্পষ্ট দেখাচ্ছে এটি **টটোলজি**। সম্ভবত প্রশ্নপত্রে মুদ্রণজনিত ভুল রয়েছে, অথবা ‘কনট্রাডিকশন কি না যাচাই করুন’ বোঝানো হয়েছিল। **সঠিক উত্তর: এটি টটোলজি, কনট্রাডিকশন নয়** — এবং সারণিই তার প্রমাণ।

**মনে রাখার মতো বিষয়**

- **কনট্রাডিকশন** মানে সব সারিতে **F**; সবচেয়ে সরল উদাহরণ $p \land \neg p$।
- দরকারি সূত্র: $p \lor \neg p \equiv T$ (Excluded Middle), $p \land \neg p \equiv F$, $T \lor X \equiv T$ (Domination), $F \land X \equiv F$।
- পরপদ (consequent) টটোলজি হলে **গোটা ইমপ্লিকেশনই** টটোলজি — এটি দ্রুত শনাক্ত করার সবচেয়ে কাজের কৌশল।

5. **(ii) Propositional logic ও Predicate Logic উদাহরণসহ বর্ণনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 952-953 (ET: N/A)]*


Answer:

**প্রপোজিশনাল লজিক (Propositional Logic)**

- **কী:** গাণিতিক যুক্তিবিদ্যার সবচেয়ে সরল শাখা, যেখানে প্রতিটি **সম্পূর্ণ বিবৃতিকে** একটি একক চলক ($p, q, r$) দিয়ে প্রকাশ করা হয়। প্রতিটি বিবৃতি **হয় সত্য (T), নয় মিথ্যা (F)** — তৃতীয় কোনো সম্ভাবনা নেই। একে **জিরোথ-অর্ডার লজিক**ও বলা হয়।
- **সংযোজক (Connectives):**

| চিহ্ন | নাম | পড়া হয় |
|---|---|---|
| $\neg$ | Negation | ‘নয়’ (NOT) |
| $\land$ | Conjunction | ‘এবং’ (AND) |
| $\lor$ | Disjunction | ‘অথবা’ (OR) |
| $\to$ | Implication | ‘যদি … তবে’ |
| $\leftrightarrow$ | Biconditional | ‘যদি এবং কেবল যদি’ |

- **উদাহরণ:** $p$ = “বৃষ্টি হচ্ছে”, $q$ = “রাস্তা ভেজা”। তাহলে $p \to q$ মানে “যদি বৃষ্টি হয়, তবে রাস্তা ভেজা”।
- **সীমাবদ্ধতা:** এটি বিবৃতির **ভেতরে ঢুকতে পারে না**। “সক্রেটিস একজন মানুষ” আর “সকল মানুষ মরণশীল” — এই দুটিকে কেবল $p$ ও $q$ লিখলে, “সক্রেটিস মরণশীল” সিদ্ধান্তে পৌঁছানো **যায় না**, কারণ ‘মানুষ’ শব্দটির সংযোগ হারিয়ে যায়।

**প্রেডিকেট লজিক (Predicate Logic / First-Order Logic)**

- **কী:** প্রপোজিশনাল লজিকের সম্প্রসারিত রূপ, যা বিবৃতিকে ভেঙে **বস্তু (object), বৈশিষ্ট্য (predicate) ও কোয়ান্টিফায়ারে** প্রকাশ করে। ফলে বিবৃতির ভেতরের গঠন ধরা পড়ে।
- **কোয়ান্টিফায়ার দুটি:**
  - $\forall$ — **সার্বিক (Universal)**: “সকল”, “প্রত্যেক”
  - $\exists$ — **অস্তিত্বমূলক (Existential)**: “কিছু”, “অন্তত একটি”
- **উদাহরণ:** “সকল মানুষ মরণশীল” $\implies \forall x\,(\text{Man}(x) \to \text{Mortal}(x))$; “কিছু ছাত্র পাস করেছে” $\implies \exists x\,(\text{Student}(x) \land \text{Passed}(x))$।

**পার্থক্য এক নজরে**

| বিষয় | **Propositional Logic** | **Predicate Logic** |
|---|---|---|
| মৌলিক একক | সম্পূর্ণ বিবৃতি ($p$, $q$) | বস্তু + প্রেডিকেট ($P(x)$) |
| কোয়ান্টিফায়ার | নেই | $\forall$, $\exists$ আছে |
| প্রকাশক্ষমতা | সীমিত | অনেক বেশি শক্তিশালী |
| চলক | নেই | আছে |
| অন্য নাম | জিরোথ-অর্ডার লজিক | ফার্স্ট-অর্ডার লজিক |
| যাচাই | সত্যক সারণি দিয়ে যান্ত্রিকভাবে সম্ভব | সাধারণভাবে সম্ভব নয় (undecidable) |

- **ব্যবহার:** ডিজিটাল সার্কিট ডিজাইন, প্রোগ্রামের শর্ত যাচাই, ডেটাবেস কোয়েরি (SQL-এর `EXISTS`, `ALL`), কৃত্রিম বুদ্ধিমত্তার নলেজ রিপ্রেজেন্টেশন ও অটোমেটেড থিওরেম প্রুভিং।

   The two operations, drawn
   ![A Venn diagram of two overlapping sets A and B inside a universal set U, with the whole of both circles shaded to show the union A ∪ B](images/set-union-gfg.webp)

   ***Union (A ∪ B)** — everything that is in A, or in B, or in both; the whole of both circles. (Diagram: GeeksforGeeks, "Set Operations".)*

   ![A Venn diagram of two overlapping sets A and B inside a universal set U, with only the overlapping region shaded to show the intersection A ∩ B](images/set-intersection-gfg.webp)

   ***Intersection (A ∩ B)** — only what is in **both**; the overlap alone. Hold these two pictures in mind and the distributive law `A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)` stops being a formula to memorise — the membership table below is just that picture written out row by row. (Diagram: GeeksforGeeks, "Set Operations".)*

6. **Propositional Logic and Predicate Logic উদাহরণসহ বুঝিয়ে লিখুন?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1020 (ET: N/A)]*


Answer: Both are branches of mathematical logic, but one works with **whole statements** and the other looks **inside** them.

**Propositional Logic**

- **What it is:** the simpler system, where each complete declarative sentence is represented by a single symbol ($p$, $q$, $r$) that is either **True** or **False** — nothing in between. It is also called **zeroth-order logic** or Boolean logic.
- **Operators:** $\neg$ (NOT), $\land$ (AND), $\lor$ (OR), $\to$ (if … then), $\leftrightarrow$ (if and only if).
- **Example:** $p$ = "Dhaka is the capital of Bangladesh" (True); $q$ = "It is raining". Then $p \land q$ means "Dhaka is the capital **and** it is raining".
- **How it is checked:** a **truth table** with $2^n$ rows covers every possibility, so any statement can be tested mechanically.
- **Its limitation:** it cannot see inside a sentence. Take "All men are mortal" ($p$) and "Socrates is a man" ($q$). Propositional logic cannot derive "Socrates is mortal", because the shared word *man* disappears once the sentences become bare symbols.

**Predicate Logic (First-Order Logic)**

- **What it is:** an extension that splits a statement into **objects**, **predicates** (properties or relations) and **quantifiers**, so the internal structure survives.
- **Quantifiers:** $\forall$ — "for all / every"; $\exists$ — "there exists / some".
- **Examples:**
  - "All men are mortal" $\implies \forall x\,(\text{Man}(x) \to \text{Mortal}(x))$
  - "Some students passed the exam" $\implies \exists x\,(\text{Student}(x) \land \text{Passed}(x))$
  - "Every student has an adviser" $\implies \forall x\,\exists y\,(\text{Student}(x) \to \text{Adviser}(y,x))$
- With this, the Socrates argument goes through: from $\forall x(\text{Man}(x) \to \text{Mortal}(x))$ and $\text{Man}(\text{Socrates})$, we conclude $\text{Mortal}(\text{Socrates})$.

**Comparison**

| Point | **Propositional Logic** | **Predicate Logic** |
|---|---|---|
| Basic unit | A whole statement ($p$) | Objects and predicates ($P(x)$) |
| Quantifiers | None | $\forall$ and $\exists$ |
| Variables | None | Yes |
| Expressive power | Limited | Much greater |
| Decidability | Decidable — truth tables always work | Undecidable in general |
| Also called | Zeroth-order logic | First-order logic |

**Where they are used:** digital circuit design and simplification, program verification, database query languages, knowledge representation in AI, and automated theorem proving.

   কোন অংশ কোনটি
   ![A Venn diagram with two overlapping sets A and B, the overlapping region shaded as the intersection](images/set-intersection-gfg.webp)

   *ছবিটি মনে রাখলেই যথেষ্ট — মাঝের অংশ **A ∩ B**, বাঁ দিকের শুধু-A অংশ **A − B**, ডান দিকের শুধু-B অংশ **B − A**। তাই `A = (A − B) ∪ (A ∩ B)` এবং `B = (B − A) ∪ (A ∩ B)`। (Diagram: GeeksforGeeks, "Set Operations".)*

## Percentage, Profit & Loss, Simple & Compound Interest (12)

1. **Math: Interest realated** *[Combined Bank Assistant Programmer 09.02.2024 compact it 299 (ET: BIBM)]*


Answer: The question only says *"interest related"*, so here are the two interest formulas every exam uses, worked on one common example — **Principal P = Tk. 10,000, rate r = 10% per year, time t = 3 years**.

**The two formulas**

| | **Simple Interest (SI)** | **Compound Interest (CI)** |
|---|---|---|
| Idea | Interest is calculated **only on the original principal**, every year | Interest is added to the principal, so **next year's interest is earned on interest too** |
| Formula | $SI = \dfrac{P \times r \times t}{100}$ | $A = P\left(1 + \dfrac{r}{100}\right)^{t}$, and $CI = A - P$ |
| Growth | Straight line (arithmetic) | Curve (geometric) — grows faster |

**Worked example — simple interest**

   $$SI = \frac{10000 \times 10 \times 3}{100} = 3000 \text{ Taka}$$

   Why: each year the interest is 10% of 10,000 = Tk. 1,000, and the principal never changes. Three years x 1,000 = 3,000.

**Worked example — compound interest**

   $$A = 10000\left(1 + \frac{10}{100}\right)^{3} = 10000 \times (1.1)^3 = 10000 \times 1.331 = 13310$$
   $$CI = 13310 - 10000 = 3310 \text{ Taka}$$

   Why: watch it year by year —

```
Year 1 : 10,000 + 10% of 10,000 = 10,000 + 1,000 = 11,000
Year 2 : 11,000 + 10% of 11,000 = 11,000 + 1,100 = 12,100
Year 3 : 12,100 + 10% of 12,100 = 12,100 + 1,210 = 13,310
```

   The extra **Tk. 310** over simple interest is the "interest earned on interest."

**Points to note**

- **For 2 years**, the gap between CI and SI has a handy shortcut: $CI - SI = P\left(\dfrac{r}{100}\right)^2$. Check: $10000 \times (0.1)^2 = 100$ — and indeed SI for 2 years is 2,000 while CI is 2,100.
- If interest is compounded **more than once a year**, use $A = P\left(1 + \dfrac{r}{100n}\right)^{nt}$, where $n$ = number of times compounded per year (2 for half-yearly, 4 for quarterly, 12 for monthly). More frequent compounding always gives slightly more.
- **Rule of 72** — money roughly doubles under compound interest in $72 \div r$ years. At 10%, about 7.2 years.
- **Common mistake:** putting $r$ as a decimal *and* dividing by 100. Use either $r = 10$ with $\div 100$, or $r = 0.10$ without — never both.

2. **১০০ টাকার ২৫টি করে লেবু ক্রয় করে ১০০ টাকায় ২০টি করে লেবু বিক্রি করলে শতকরা কত লাভ হবে?** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 597 (ET: N/A)]*


Answer: **২৫% লাভ।**

**যে কৌশলে এই ধরনের প্রশ্ন সবচেয়ে সহজ হয়:** একই টাকার অঙ্ক (এখানে ১০০ টাকা) দুই জায়গায় দেওয়া আছে, তাই **১টি লেবুর দাম** বের করে ফেলাই সবচেয়ে সরল পথ।

**ধাপে ধাপে সমাধান**

   ১টি লেবুর ক্রয়মূল্য:
   $$CP = \frac{100}{25} = 4 \text{ টাকা}$$

   ১টি লেবুর বিক্রয়মূল্য:
   $$SP = \frac{100}{20} = 5 \text{ টাকা}$$

   লাভ $= SP - CP = 5 - 4 = 1$ টাকা

   শতকরা লাভ (লাভ সব সময় **ক্রয়মূল্যের** ওপর হিসাব হয়):
   $$\text{লাভ}\% = \frac{\text{লাভ}}{CP} \times 100\% = \frac{1}{4} \times 100\% = \mathbf{25\%}$$

**যাচাই:** ১০০ টাকায় ২৫টি লেবু কিনে সবগুলো ৫ টাকা করে বিক্রি করলে পাওয়া যায় $25 \times 5 = 125$ টাকা। খরচ ১০০, আয় ১২৫, লাভ ২৫ টাকা — অর্থাৎ **২৫%**।

**আরেকটি দ্রুত পথ (সূত্র):** একই টাকায় কেনা ও বিক্রির সংখ্যা জানা থাকলে —
   $$\text{লাভ}\% = \frac{\text{ক্রয়সংখ্যা} - \text{বিক্রয়সংখ্যা}}{\text{বিক্রয়সংখ্যা}} \times 100\% = \frac{25 - 20}{20} \times 100\% = 25\%$$

**মনে রাখার মতো বিষয়**

- **লাভ/ক্ষতি সব সময় ক্রয়মূল্যের ওপর** হিসাব করতে হয়, বিক্রয়মূল্যের ওপর নয়। ভুলটা এখানেই সবচেয়ে বেশি হয় — $\frac{1}{5} \times 100 = 20\%$ লিখে ফেলা।
- **উল্টো ক্ষেত্রে:** ১০০ টাকায় ২০টি কিনে ১০০ টাকায় ২৫টি বিক্রি করলে ক্ষতি হতো $\frac{25-20}{25} \times 100\% = 20\%$ — লক্ষ্য করুন, ২৫% লাভ আর ২০% ক্ষতি এক নয়।

3. **জনাব রহিম তার সম্পদের ২৫% স্ত্রীকে, ৪৫% ছেলেকে এবং অবশিষ্ট ৭২০০০ টাকা মেয়েকে দিলেন। তার সম্পদের মোট মূল কত?** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 597 (ET: N/A)]*


Answer: মোট সম্পত্তির মূল্য **২,৪০,০০০ টাকা**।

**মূল ভাবনাটি:** মোট সম্পত্তিকে **১০০%** ধরে নিলে টাকার অঙ্ক ও শতাংশ মিলিয়ে ফেলা সহজ হয়ে যায়। মেয়ে যে টাকাটা পেল, সেটিই হলো **অবশিষ্ট শতাংশের** টাকার মান।

**ধাপে ধাপে সমাধান**

   স্ত্রী ও ছেলে একসঙ্গে পেলেন:
   $$25\% + 45\% = 70\%$$

   অতএব মেয়ের অংশ (অবশিষ্ট):
   $$100\% - 70\% = 30\%$$

   শর্তমতে এই ৩০% অংশের মান **৭২,০০০ টাকা**। তাহলে ১% এর মান:
   $$1\% = \frac{72000}{30} = 2400 \text{ টাকা}$$

   সুতরাং মোট সম্পত্তি (১০০%):
   $$100 \times 2400 = \mathbf{2{,}40{,}000} \text{ টাকা}$$

   একসঙ্গে লিখলে:
   $$\text{মোট} = \frac{72000 \times 100}{30} = 2{,}40{,}000 \text{ টাকা}$$

**যাচাই:** ২,৪০,০০০ টাকার —

```
স্ত্রী : 25% = 60,000 টাকা
ছেলে  : 45% = 1,08,000 টাকা
মেয়ে  : 30% = 72,000 টাকা   <- প্রশ্নের শর্তের সঙ্গে মিলে গেছে
মোট   : 60,000 + 1,08,000 + 72,000 = 2,40,000 টাকা
```

**মনে রাখার মতো বিষয়**

- এই ধরনের সব প্রশ্নের একটিই কাঠামো: **যে টাকাটা দেওয়া আছে, সেটি কোন শতাংশের সমান — আগে সেটি বের করুন।**
- সাধারণ সূত্র: $\text{মোট} = \dfrac{\text{প্রদত্ত টাকা} \times 100}{\text{অবশিষ্ট শতাংশ}}$
- **সতর্কতা:** ৭২,০০০-কে সরাসরি ৭০% বা ১০০% ধরে ফেলা — এটিই সবচেয়ে সাধারণ ভুল।

4. **A scored 30% marks and failed by 15 marks. B scored 40% marks and obtained 35 marks more than those required to pass. The pass percentage is?** *[BARC Programmer 04.08.2023 compact it 598 (ET: N/A)]*


Answer: The pass percentage is **33%**.

**The idea:** "failed by 15 marks" means the student got **15 marks less** than the pass mark, so adding 15 to the score reaches it. "35 marks more than required to pass" means the score is **35 above** the pass mark, so subtracting 35 reaches it. Both statements describe the *same* pass mark, so the two expressions can be set equal.

**Step 1 — name the unknowns**

   Let the **total marks** be $T$ and the **pass mark** be $P$.

**Step 2 — translate each sentence into an equation**

   A scored $30\%$ of $T$ and fell short by 15:
   $$P = 0.30T + 15 \qquad \text{... (1)}$$

   B scored $40\%$ of $T$ and was 35 above the pass mark:
   $$P = 0.40T - 35 \qquad \text{... (2)}$$

**Step 3 — equate and solve for T**

   $$0.30T + 15 = 0.40T - 35$$
   $$15 + 35 = 0.40T - 0.30T$$
   $$50 = 0.10T \implies T = 500$$

**Step 4 — find the pass mark**

   $$P = 0.30 \times 500 + 15 = 150 + 15 = 165$$

**Step 5 — convert to a percentage**

   $$\text{Pass}\% = \frac{165}{500} \times 100\% = \mathbf{33\%}$$

**Check with the other equation:** $P = 0.40 \times 500 - 35 = 200 - 35 = 165$ — both conditions give the same pass mark, so the answer is consistent.

**Points to note**

- There is a neat shortcut for this family of problems. The **difference in marks** divided by the **difference in percentages** gives the total:
  $$T = \frac{15 + 35}{40\% - 30\%} = \frac{50}{0.10} = 500$$
  The two students' scores differ by $50$ marks and by $10\%$ of the total, so $10\%$ of the total **is** 50.
- **Common mistake:** writing $P = 0.30T - 15$ for the failing student. If you failed, you are **below** the pass mark, so the shortfall must be **added** to reach it.

5. **A basketball team has won 15 games and lost 9. If these games represent 16\frac{2}{3}\% of the games to be played, then how many more games must the team win to average 75% for the season?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 439 (ET: BIBM)]*


Answer: The team must win **93 more games**.

**Step 1 — how many games have been played?**

   $$15 \text{ won} + 9 \text{ lost} = 24 \text{ games played}$$

**Step 2 — turn the mixed percentage into a simple fraction**

   $$16\tfrac{2}{3}\% = \frac{50}{3}\% = \frac{50}{3} \times \frac{1}{100} = \frac{1}{6}$$

   So those 24 games are **one-sixth** of the whole season.

**Step 3 — find the full season length**

   $$\text{Total games} = 24 \div \frac{1}{6} = 24 \times 6 = 144 \text{ games}$$

**Step 4 — how many wins are needed for a 75% season?**

   $$\text{Required wins} = 75\% \text{ of } 144 = \frac{3}{4} \times 144 = 108 \text{ wins}$$

**Step 5 — subtract the wins already in hand**

   $$108 - 15 = \mathbf{93} \text{ more wins}$$

**Check:** if the team wins 93 of the remaining $144 - 24 = 120$ games, its season record is $15 + 93 = 108$ wins out of 144, and $\frac{108}{144} = 0.75 = 75\%$. Note that 93 of the remaining 120 is achievable, so the answer is realistic.

**Points to note**

- **Why "24 games" and not "15 wins" is the 16⅔%:** the percentage is of **games played**, which includes both wins and losses. Using 15 here is the most common error.
- Useful fraction equivalents to memorise: $12\tfrac12\% = \tfrac18$, $16\tfrac23\% = \tfrac16$, $20\% = \tfrac15$, $25\% = \tfrac14$, $33\tfrac13\% = \tfrac13$, $37\tfrac12\% = \tfrac38$, $66\tfrac23\% = \tfrac23$.
- **Careful with "more":** the question asks for **additional** wins, so the 15 already won must be subtracted. Answering 108 is the trap.

6. **A father has divided his property between his two sons A and B. A invests the amount at a compound profit of 8\% p.a. B invests the amount of 10\% p.a. simple profit. At the end of 2 years, the profit received by B is Taka 1336 more than the interest received by A. Find A's share in the fathers property of Taka 25000.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 446 (ET: BIBM)]*


Answer: A's share is **Taka 10,000** (so B's share is Taka 15,000).

**Step 1 — name the unknown**

   Let A's share be Tk. $x$. Since the father's property is Tk. 25,000, B's share is Tk. $(25000 - x)$.

**Step 2 — A's interest (compound, 8% p.a., 2 years)**

   $$I_A = x\left(1 + \frac{8}{100}\right)^{2} - x = x(1.08)^2 - x = x(1.1664 - 1) = 0.1664x$$

   *Why subtract x:* the formula $P(1+r)^t$ gives the **total amount**; the interest alone is that amount minus the original principal.

**Step 3 — B's profit (simple, 10% p.a., 2 years)**

   $$I_B = \frac{(25000 - x) \times 10 \times 2}{100} = 0.20(25000 - x) = 5000 - 0.20x$$

**Step 4 — use the given relation $I_B - I_A = 1336$**

   $$(5000 - 0.20x) - 0.1664x = 1336$$
   $$5000 - 0.3664x = 1336$$
   $$0.3664x = 5000 - 1336 = 3664$$
   $$x = \frac{3664}{0.3664} = \mathbf{10{,}000}$$

**Check — compute both interests with the real numbers:**

```
A's share = 10,000 at 8% compound for 2 years
   Year 1 : 10,000 + 800 = 10,800
   Year 2 : 10,800 + 864 = 11,664
   Interest earned by A = 11,664 - 10,000 = Tk. 1,664

B's share = 15,000 at 10% simple for 2 years
   Interest = (15,000 x 10 x 2) / 100 = Tk. 3,000

Difference = 3,000 - 1,664 = Tk. 1,336   matches the question
```

**Points to note**

- $(1.08)^2 = 1.1664$ is worth memorising, as is $(1.1)^2 = 1.21$ and $(1.05)^2 = 1.1025$.
- **Common mistake:** forgetting the "$-x$" and writing $I_A = 1.1664x$. That gives A's *amount*, not A's *interest*, and the equation collapses.
- Notice the design of the numbers: $0.3664x = 3664$ gives a clean $x = 10{,}000$. If your arithmetic does not land on a round number here, re-check $(1.08)^2$.

7. **The percentage profit earned by selling an artical for Tk. 1920 is equal to the percentage loss incurred by selling the same artical for Tk. 1280. At what price should the artical be sold to make 25\% profit?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 447 (ET: BIBM)]*


Answer: The article should be sold for **Tk. 2,000**.

**The key insight:** profit and loss are both measured **against the same cost price**. If selling at 1920 gives a profit of $p\%$ and selling at 1280 gives a loss of the same $p\%$, then the cost price must sit **exactly halfway** between the two selling prices.

**Step 1 — find the cost price**

   Let the cost price be $CP$.

   $$\text{Profit}\% = \frac{1920 - CP}{CP} \times 100, \qquad \text{Loss}\% = \frac{CP - 1280}{CP} \times 100$$

   Setting them equal and cancelling the common $CP$ in the denominator:
   $$1920 - CP = CP - 1280$$
   $$1920 + 1280 = 2CP$$
   $$CP = \frac{3200}{2} = 1600 \text{ Taka}$$

   This is the shortcut worth remembering: $\mathbf{CP = \dfrac{SP_1 + SP_2}{2}}$ whenever profit% equals loss%.

**Step 2 — find the selling price for 25% profit**

   $$SP = CP \times \left(1 + \frac{25}{100}\right) = 1600 \times 1.25 = \mathbf{2000} \text{ Taka}$$

**Check:**

```
Selling at 1920 : profit = 1920 - 1600 = 320  ->  320/1600 = 20% profit
Selling at 1280 : loss   = 1600 - 1280 = 320  ->  320/1600 = 20% loss  (equal)
Selling at 2000 : profit = 2000 - 1600 = 400  ->  400/1600 = 25% profit
```

**Points to note**

- The common percentage here happens to be **20%**, though the question never needs it.
- **General formulas:** $SP = CP\left(1 + \dfrac{\text{profit}\%}{100}\right)$ for a profit, and $SP = CP\left(1 - \dfrac{\text{loss}\%}{100}\right)$ for a loss.
- To go backwards from a selling price to the cost price, **divide** — do not subtract the percentage. $CP = \dfrac{SP \times 100}{100 + \text{profit}\%}$.
- **Common mistake:** averaging the two *percentages* instead of the two *prices*.

8. **আগে যে টাকায় ৭ লিটার সয়াবিন তেল পাওয়া যেত, এখন সে টাকায় ৫ লিটার সয়াবিন তেল পাওয়া যায়। সয়াবিন তেলের দাম শতকরা কত ভাগ বৃদ্ধি পেল?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*


Answer: তেলের দাম **৪০%** বৃদ্ধি পেয়েছে।

**মূল ভাবনা:** টাকার অঙ্ক একই, কিন্তু তেলের পরিমাণ কমে গেছে — তার মানে **লিটার প্রতি দাম** বেড়েছে। তাই টাকার পরিমাণকে একটি অক্ষর ধরে লিটার প্রতি দাম বের করাই সহজ পথ।

**ধাপে ধাপে সমাধান**

   ধরি, নির্দিষ্ট টাকার পরিমাণ $= T$ টাকা।

   আগে প্রতি লিটারের দাম:
   $$P_1 = \frac{T}{7} \text{ টাকা}$$

   এখন প্রতি লিটারের দাম:
   $$P_2 = \frac{T}{5} \text{ টাকা}$$

   দাম বেড়েছে:
   $$P_2 - P_1 = \frac{T}{5} - \frac{T}{7} = \frac{7T - 5T}{35} = \frac{2T}{35} \text{ টাকা}$$

   শতকরা বৃদ্ধি (**আগের দামের ওপর** হিসাব):
   $$\frac{2T/35}{T/7} \times 100\% = \frac{2T}{35} \times \frac{7}{T} \times 100\% = \frac{2}{5} \times 100\% = \mathbf{40\%}$$

**সহজ যাচাই — ধরা যাক টাকার পরিমাণ ৩৫ টাকা (৫ ও ৭ উভয়ের গুণিতক):**

```
আগে  : 35 টাকায় 7 লিটার  ->  প্রতি লিটার 5 টাকা
এখন  : 35 টাকায় 5 লিটার  ->  প্রতি লিটার 7 টাকা
বৃদ্ধি : 7 - 5 = 2 টাকা
শতকরা : (2 / 5) x 100% = 40%
```

**দ্রুত সূত্র:** একই টাকায় পরিমাণ $a$ থেকে $b$-তে নেমে এলে দাম বৃদ্ধি $= \dfrac{a - b}{b} \times 100\%$। এখানে $\dfrac{7-5}{5} \times 100\% = 40\%$।

**মনে রাখার মতো বিষয়**

- **হরে কোনটি বসবে?** বৃদ্ধি হিসাব হয় **পুরোনো দামের** ওপর, তাই হরে বসবে পুরোনো দাম ($T/7$), এবং সংখ্যার হিসাবে হরে বসবে **নতুন পরিমাণ ৫**। ভুল করে $\frac{7-5}{7} \times 100\% = 28.57\%$ লিখে ফেলা এখানকার প্রধান ফাঁদ।
- **উল্টো প্রশ্ন:** দাম ৪০% বাড়লে একই টাকায় ব্যবহার কত কমবে? উত্তর $\frac{40}{140} \times 100\% = 28.57\%$ — লক্ষ্য করুন দুটি সংখ্যা এক নয়।

9. **০.০২৫ এর শতকরা ১ অংশ কত?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*


Answer: **০.০০০২৫** (অর্থাৎ $2.5 \times 10^{-4}$)।

**প্রশ্নটি আসলে কী চাইছে:** "ক-এর শতকরা খ অংশ" মানে $\dfrac{খ}{100} \times ক$। এখানে ‘শতকরা ১ অংশ’ মানে সংখ্যাটির **১ শতাংশ**, অর্থাৎ সংখ্যাটিকে ১০০ দিয়ে ভাগ করা।

**ধাপে ধাপে সমাধান**

   $$0.025 \text{ এর } 1\% = 0.025 \times \frac{1}{100}$$
   $$= \frac{0.025}{100} = \mathbf{0.00025}$$

**কেন এটি সঠিক — দুইভাবে দেখুন:**

```
পদ্ধতি 1 (দশমিক সরানো) :
   100 দিয়ে ভাগ মানে দশমিক বিন্দু দুই ঘর বাঁয়ে সরানো
   0.025  ->  0.00025

পদ্ধতি 2 (ভগ্নাংশে) :
   0.025 = 25/1000
   এর 1% = (25/1000) x (1/100) = 25/100000 = 0.00025
```

   বৈজ্ঞানিক আকারে: $0.00025 = 2.5 \times 10^{-4}$।

**মনে রাখার মতো বিষয়**

- **‘শতকরা’ মানেই ১০০ দিয়ে ভাগ** — সংখ্যাটি দশমিক হলেও নিয়ম একই।
- **সাধারণ ভুল:** $0.025 \times 1 = 0.025$ লিখে ফেলা, অর্থাৎ ‘শতকরা’ শব্দটি উপেক্ষা করা। আরেকটি ভুল হলো ১০০ দিয়ে **গুণ** করে ২.৫ লিখে ফেলা।
- **দ্রুত পরীক্ষা:** ১% সব সময় মূল সংখ্যার চেয়ে **অনেক ছোট** হবে — উত্তর বড় এলে বুঝবেন কোথাও গুণ-ভাগ উল্টে গেছে।

10. **৩. চিনির মূল্য ২০% বৃদ্ধির পাওয়ার পর চিনির ব্যবহার শতকরা কত কমালে মোট খরচের কোনো পরিবর্তন হবে না।** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 943 (ET: N/A)]*


Answer: চিনির ব্যবহার **১৬⅔% (প্রায় ১৬.৬৭%)** কমাতে হবে।

**মূল ভাবনা:** মোট খরচ = **দাম × পরিমাণ**। দাম বাড়লেও মোট খরচ একই রাখতে হলে পরিমাণকে ঠিক ততটাই কমাতে হবে, যাতে গুণফল অপরিবর্তিত থাকে।

**ধাপে ধাপে সমাধান (সংখ্যা বসিয়ে, সবচেয়ে সহজ পথ)**

   ধরি, আগে দাম ছিল ১০০ টাকা/কেজি এবং ব্যবহার ছিল ১ কেজি — অর্থাৎ খরচ ১০০ টাকা।

```
আগের অবস্থা : দাম = 100,  পরিমাণ = 1,     খরচ = 100 টাকা
নতুন দাম    : 100 + 20% = 120 টাকা/কেজি
খরচ একই রাখতে নতুন পরিমাণ = 100 / 120 = 5/6 কেজি
পরিমাণ কমেছে = 1 - 5/6 = 1/6 কেজি
শতকরা হ্রাস = (1/6) / 1 x 100% = 16.67%
```

**সূত্র দিয়ে একই উত্তর**

   $$\text{ব্যবহার হ্রাস}\% = \frac{r}{100 + r} \times 100\% = \frac{20}{120} \times 100\% = \frac{100}{6}\% = 16\tfrac{2}{3}\%$$

**মনে রাখার মতো বিষয়**

- **হরে ১০০ + r কেন:** হ্রাসটি হিসাব করতে হয় **নতুন (বর্ধিত) দামের** সাপেক্ষে, তাই হরে বসে ১২০, ১০০ নয়। $\frac{20}{100} = 20\%$ লিখে ফেলা এখানকার প্রধান ভুল।
- **উল্টো সূত্র:** দাম $r\%$ **কমলে** খরচ একই রাখতে ব্যবহার বাড়াতে হবে $\dfrac{r}{100 - r} \times 100\%$।
- মনে রাখার জন্য: **বাড়লে হরে যোগ, কমলে হরে বিয়োগ।**
- কাজে লাগে এমন মান: ২৫% বাড়লে হ্রাস ২০%, ৫০% বাড়লে হ্রাস ৩৩⅓%, ১০০% বাড়লে হ্রাস ৫০%।

11. **৪. একই হার সুদে ৩০০ টাকার ৪ বছরের সুদ এবং ৫০০ টাকার ৫ বছরের সুদ একতে ১৪৮ টাকা হলে, শতকনা বার্ষিক সুদের হার কত?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 946 (ET: N/A)]*


Answer: বার্ষিক সুদের হার **৪%**।

**মূল ভাবনা:** দুটি ভিন্ন আসল ও ভিন্ন সময়ের সুদ একসঙ্গে দেওয়া আছে, কিন্তু **সুদের হার একই**। তাই হারকে $r$ ধরে দুটি সুদ যোগ করে একটি সমীকরণ দাঁড় করালেই হয়।

**সূত্র:** $\text{সরল সুদ} = \dfrac{\text{আসল} \times \text{সময়} \times \text{হার}}{100}$

**ধাপে ধাপে সমাধান**

   ধরি, বার্ষিক সুদের হার $= r\%$।

   ৩০০ টাকার ৪ বছরের সুদ:
   $$I_1 = \frac{300 \times 4 \times r}{100} = 12r \text{ টাকা}$$

   ৫০০ টাকার ৫ বছরের সুদ:
   $$I_2 = \frac{500 \times 5 \times r}{100} = 25r \text{ টাকা}$$

   শর্তমতে দুই সুদের সমষ্টি ১৪৮ টাকা:
   $$12r + 25r = 148$$
   $$37r = 148 \implies r = \frac{148}{37} = \mathbf{4}$$

**যাচাই:**

```
300 টাকার 4 বছরের সুদ = (300 x 4 x 4)/100 = 48 টাকা
500 টাকার 5 বছরের সুদ = (500 x 5 x 4)/100 = 100 টাকা
মোট = 48 + 100 = 148 টাকা   <- প্রশ্নের শর্তের সঙ্গে মিলে গেছে
```

**মনে রাখার মতো বিষয়**

- এখানে **আসল × সময়** গুণফলকে একসঙ্গে ধরা যায়: $(300 \times 4) + (500 \times 5) = 1200 + 2500 = 3700$। তাহলে $\frac{3700 \times r}{100} = 148 \implies 37r = 148 \implies r = 4$ — এক লাইনেই শেষ।
- **সতর্কতা:** এটি **সরল সুদ**। চক্রবৃদ্ধি হলে সুদগুলো এভাবে সরলরৈখিকভাবে যোগ করা যেত না।
- এ ধরনের প্রশ্নে সময়ের একক অবশ্যই **বছরে** হতে হবে; মাসে দেওয়া থাকলে ১২ দিয়ে ভাগ করে নিন।

12. **মিঃ কবির সাহেব তার স্ত্রীকে ৫৮%, ছেলেকে ১২% সম্পত্তি দান করেন। দান করার পর তার কাছে অবশিষ্ট সম্পত্তির পরিমাণ ৭২,০০০ টাকা। তার মোট সম্পত্তির পরিমান কত?** *[BREB Junior Assistant Manager (ICT) 2021 compact it 949 (ET: N/A)]*


Answer: মোট সম্পত্তির পরিমাণ **২,৪০,০০০ টাকা**।

**ধাপে ধাপে সমাধান**

   দানকৃত মোট অংশ:
   $$58\% + 12\% = 70\%$$

   অবশিষ্ট অংশ:
   $$100\% - 70\% = 30\%$$

   শর্তমতে, এই ৩০% অংশই ৭২,০০০ টাকা। তাই ১% এর মান:
   $$1\% = \frac{72000}{30} = 2400 \text{ টাকা}$$

   মোট সম্পত্তি (১০০%):
   $$100 \times 2400 = \mathbf{2{,}40{,}000} \text{ টাকা}$$

   সরাসরি সূত্রে:
   $$\text{মোট} = \frac{\text{অবশিষ্ট টাকা} \times 100}{\text{অবশিষ্ট শতাংশ}} = \frac{72000 \times 100}{30} = 2{,}40{,}000 \text{ টাকা}$$

**যাচাই:**

```
স্ত্রী   : 2,40,000 এর 58% = 1,39,200 টাকা
ছেলে    : 2,40,000 এর 12% =   28,800 টাকা
দান মোট : 1,39,200 + 28,800 = 1,68,000 টাকা
অবশিষ্ট  : 2,40,000 - 1,68,000 = 72,000 টাকা   <- মিলে গেছে
```

**মনে রাখার মতো বিষয়**

- এই প্রশ্নটি একই অধ্যায়ের আগের একটি প্রশ্নের (২৫% + ৪৫%) হুবহু যমজ — শতাংশ দুটি বদলালেও **অবশিষ্ট ৩০%** একই, তাই উত্তরও একই ২,৪০,০০০ টাকা। পরীক্ষায় এ ধরনের প্রশ্ন ঘুরেফিরে আসে।
- **ধাপটি কখনো এড়াবেন না:** আগে *‘টাকাটা কোন শতাংশের’* সেটি নির্ণয় করুন, তারপরেই ভাগ করুন।
- **সাধারণ ভুল:** $72000 \times \frac{30}{100}$ করে ফেলা। শতাংশ থেকে মোটে যেতে হলে **ভাগ** করতে হয়, গুণ নয়।

## Basic Arithmetic & Average (11)

### Averages (4)

1. **What is the Average of 1 to 49 numbers?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*


Answer: The average is **25**.

**Why there is a shortcut:** the numbers 1, 2, 3, …, 49 are **evenly spaced** (they form an arithmetic progression). For any evenly spaced list, the average equals the **middle term**, and it also equals $\dfrac{\text{first} + \text{last}}{2}$.

**Method 1 — the standard formula**

   For the first $n$ natural numbers:
   $$\text{Average} = \frac{n + 1}{2} = \frac{49 + 1}{2} = \frac{50}{2} = \mathbf{25}$$

**Method 2 — from the sum (shows why the formula works)**

   $$\text{Sum} = \frac{n(n+1)}{2} = \frac{49 \times 50}{2} = 1225$$
   $$\text{Average} = \frac{\text{Sum}}{\text{Count}} = \frac{1225}{49} = \mathbf{25}$$

**Method 3 — middle term**

   There are 49 numbers, so the middle one is the 25th term, which is **25** itself. Every number below it is balanced by one equally far above it (24 pairs with 26, 1 pairs with 49, and so on).

**Points to note**

- **Average of first $n$ natural numbers** $= \dfrac{n+1}{2}$. For $1$ to $100$ it is $50.5$.
- **Average of first $n$ odd numbers** $= n$. **Average of first $n$ even numbers** $= n + 1$.
- For **any** evenly spaced series: $\text{Average} = \dfrac{\text{first term} + \text{last term}}{2}$. For 1 to 49 that is $\frac{1+49}{2} = 25$.
- **Common mistake:** using $\frac{n}{2} = 24.5$. The formula needs $n+1$, not $n$.

2. **If the average of seven consecutive even numbers is 62, then the one-fourth of twice of total of first and sixth number is?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*


Answer: **61**.

**Step 1 — use the symmetry of consecutive even numbers**

   Let the seven consecutive even numbers be
   $$x-6,\; x-4,\; x-2,\; x,\; x+2,\; x+4,\; x+6$$

   When you add them, every $-$ cancels its matching $+$, leaving $7x$. So the average is exactly the **middle (4th) number**:
   $$\text{Average} = \frac{7x}{7} = x = 62$$

**Step 2 — write out the seven numbers**

```
position :  1    2    3    4    5    6    7
number   : 56   58   60   62   64   66   68
                         ^ middle = average = 62
```

**Step 3 — pick out what the question asks for**

   First number $= 56$, sixth number $= 66$, so their total is
   $$56 + 66 = 122$$

**Step 4 — "one-fourth of twice of" the total**

   $$\frac{1}{4} \times (2 \times 122) = \frac{244}{4} = \mathbf{61}$$

**Check:** $\frac14 \times 2 = \frac12$, so the whole operation is simply **half of 122**, which is 61.

**Points to note**

- For an **odd count** of evenly spaced numbers, the average is always the middle term — that is what makes this question quick.
- **Read the wording in order:** *one-fourth of* (twice of (the total)). Doing the quarter first and then doubling gives the same answer here, but with different numbers it would not.
- **Common mistake:** taking the sixth number as 68 by counting the seven numbers wrongly, or treating 62 as the first number instead of the middle one.

3. **৩. একজনন ক্রিকেটারের 10 ইনিংসে রানের গড় 44.5. 11 তম ইনিংসে কত রান করে আউট হলে, সব ইনিংস মিলিয়ে তার রানের গড় 50 হবে?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 946 (ET: N/A)]*


Answer: ১১তম ইনিংসে তাঁকে **১০৫ রান** করতে হবে।

**মূল ভাবনা:** গড় নিয়ে প্রায় সব প্রশ্নের চাবি একটিই — **গড় × সংখ্যা = মোট**। তাই আগে ও পরের দুটি ‘মোট’ বের করে বিয়োগ করলেই নতুন সংখ্যাটি পাওয়া যায়।

**ধাপে ধাপে সমাধান**

   ১০ ইনিংসে মোট রান:
   $$10 \times 44.5 = 445 \text{ রান}$$

   ১১ ইনিংস শেষে গড় ৫০ হতে হলে মোট রান দরকার:
   $$11 \times 50 = 550 \text{ রান}$$

   সুতরাং ১১তম ইনিংসে করতে হবে:
   $$550 - 445 = \mathbf{105} \text{ রান}$$

**যাচাই:**

```
মোট রান = 445 + 105 = 550
ইনিংস সংখ্যা = 11
গড় = 550 / 11 = 50   <- শর্ত পূরণ হয়েছে
```

**আরেকভাবে ভাবুন (গড় বৃদ্ধির কৌশল):**

   গড় ৪৪.৫ থেকে ৫০-এ উঠেছে, অর্থাৎ বেড়েছে ৫.৫। আগের **১০টি** ইনিংসের গড় ৫.৫ করে তুলতে বাড়তি দরকার $10 \times 5.5 = 55$ রান। তার সঙ্গে নতুন ইনিংসটিকে নিজেই নতুন গড় ৫০ ছুঁতে হবে। সুতরাং মোট $55 + 50 = \mathbf{105}$ রান।

**মনে রাখার মতো বিষয়**

- মূল সূত্র তিনটি: $\text{মোট} = \text{গড} \times \text{সংখ্যা}$, $\text{গড} = \dfrac{\text{মোট}}{\text{সংখ্যা}}$, $\text{সংখ্যা} = \dfrac{\text{মোট}}{\text{গড}}$।
- **সাধারণ ভুল:** $50 - 44.5 = 5.5$ কে সরাসরি উত্তর ধরে ফেলা, অথবা ১১-এর বদলে ১০ দিয়ে গুণ করা।
- ক্রিকেটে ‘ব্যাটিং গড়’ হিসাব হয় **আউট হওয়া ইনিংস** দিয়ে ভাগ করে; প্রশ্নে ‘আউট হলে’ বলা হয়েছে বলেই এখানে ১১ দিয়ে ভাগ করা যাচ্ছে।

4. **৫. দুইটি সংখ্যার গড় xy. একটি সংখ্যা x হলে অপর সংখ্যাটি কি?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 946 (ET: N/A)]*


Answer: অপর সংখ্যাটি $\mathbf{2xy - x}$, যাকে $\mathbf{x(2y - 1)}$ আকারেও লেখা যায়।

**ধাপে ধাপে সমাধান**

   দুইটি সংখ্যার গড় $= xy$ দেওয়া আছে।

   গড়ের সংজ্ঞা থেকে:
   $$\frac{\text{প্রথম সংখ্যা} + \text{দ্বিতীয় সংখ্যা}}{2} = xy$$

   উভয় পাশে ২ দিয়ে গুণ করে সমষ্টি পাই:
   $$\text{সমষ্টি} = 2xy$$

   একটি সংখ্যা $x$ দেওয়া আছে, তাই অপরটি:
   $$\text{অপর সংখ্যা} = 2xy - x = \mathbf{x(2y - 1)}$$

**যাচাই — সংখ্যা বসিয়ে দেখুন (ধরি $x = 3$, $y = 4$):**

```
গড় = xy = 3 x 4 = 12
সমষ্টি = 2 x 12 = 24
একটি সংখ্যা = x = 3
অপর সংখ্যা = 24 - 3 = 21
সূত্র দিয়ে  : x(2y - 1) = 3 x (8 - 1) = 3 x 7 = 21   <- মিলে গেছে
আবার গড় মিলিয়ে দেখি : (3 + 21)/2 = 24/2 = 12 = xy
```

**মনে রাখার মতো বিষয়**

- **প্রথম ধাপেই গড়কে সমষ্টিতে বদলে নিন** — বীজগাণিতিক গড়ের প্রায় সব প্রশ্নে এটিই মূল কৌশল।
- **সাধারণ ভুল:** $xy$-কে $x \times y$ না ধরে ‘দুই অঙ্কের সংখ্যা’ ধরে ফেলা। বীজগণিতে পাশাপাশি লেখা দুটি অক্ষর সব সময় **গুণ** বোঝায়।
- আরেকটি ভুল হলো ২ দিয়ে গুণ করতে ভুলে গিয়ে $xy - x$ লিখে ফেলা।

### Number Theory (GCD, LCM, Primes, Divisibility) (6)

1. **দুইটি সংখ্যার গ.সা.গু. ১১ এবং ল.সা.গু. ৭৭০০। একটি সংখ্যা ২৭৫ হলে অপর সংখ্যাটি কত?** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 597 (ET: N/A)]*


Answer: অপর সংখ্যাটি **৩০৮**।

**যে সূত্রটি কাজে লাগছে:** যেকোনো **দুইটি** সংখ্যার ক্ষেত্রে —
   $$\text{প্রথম সংখ্যা} \times \text{দ্বিতীয় সংখ্যা} = \text{গ.সা.গু.} \times \text{ল.সা.গু.}$$

   *কেন এটি সত্য:* মৌলিক উৎপাদকে ভাঙলে প্রতিটি মৌলিক গুণনীয়কের **ছোট ঘাত** যায় গ.সা.গু.-তে আর **বড় ঘাত** যায় ল.সা.গু.-তে। দুটোকে গুণ করলে আবার মূল দুটি সংখ্যার সব ঘাতই ফিরে আসে।

**ধাপে ধাপে সমাধান**

   $$\text{অপর সংখ্যা} = \frac{\text{গ.সা.গু.} \times \text{ল.সা.গু.}}{\text{একটি সংখ্যা}} = \frac{11 \times 7700}{275}$$
   $$= \frac{84700}{275} = \mathbf{308}$$

**যাচাই — মৌলিক উৎপাদকে ভেঙে দেখুন:**

```
275 = 5 x 5 x 11       = 5^2 x 11
308 = 2 x 2 x 7 x 11   = 2^2 x 7 x 11

গ.সা.গু. = সাধারণ উৎপাদকের ছোট ঘাত = 11
ল.সা.গু. = সব উৎপাদকের বড় ঘাত    = 2^2 x 5^2 x 7 x 11 = 7700
দুটোই প্রশ্নের সঙ্গে মিলে গেছে
```

**মনে রাখার মতো বিষয়**

- এই সূত্র **কেবল দুইটি সংখ্যার** জন্য খাটে। তিন বা তার বেশি সংখ্যার ক্ষেত্রে গুণফল = গ.সা.গু. × ল.সা.গু. হয় **না**।
- **গ.সা.গু. সব সময় ল.সা.গু.-কে ভাগ করে** এবং গ.সা.গু. ≤ ছোট সংখ্যাটি ≤ বড় সংখ্যাটি ≤ ল.সা.গু.। উত্তর মেলানোর দ্রুত পরীক্ষা এটি।
- ইংরেজি নাম: গ.সা.গু. = **HCF/GCD**, ল.সা.গু. = **LCM**।

2. **What is the largest two-digit natural number (a part of the number system, which includes all positive integers from 1 to infinity)?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*


Answer: **99**.

**Why:** a **two-digit number** is any whole number that needs exactly two digits to write — that is, every number from **10 to 99**. The largest member of that range is **99**.

```
smallest two-digit number : 10
largest  two-digit number : 99
how many two-digit numbers: 99 - 10 + 1 = 90
```

**Points to note — the same idea for other digit counts**

| Digits | Smallest | Largest | How many |
|---|---|---|---|
| 1 | 1 | 9 | 9 |
| 2 | **10** | **99** | 90 |
| 3 | 100 | 999 | 900 |
| 4 | 1000 | 9999 | 9000 |

- **The pattern:** the largest $n$-digit number is always $10^n - 1$. For $n = 2$: $10^2 - 1 = 100 - 1 = 99$.
- **Natural numbers** are the counting numbers $1, 2, 3, \dots$ — as the question itself notes, they start at 1 and go on without end. **Whole numbers** are the same set with **0** added.
- **Common mistake:** answering 100, which is a **three**-digit number.

3. **কোন ক্ষুদ্রতম সংখ্যাকে ৩, ৫ এবং ৬ দ্বারা ভাগ করলে ভাগশেষ ১ হবে?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*


Answer: ক্ষুদ্রতম সংখ্যাটি **৩১**।

**মূল নিয়ম:** যদি কোনো সংখ্যাকে কয়েকটি সংখ্যা দিয়ে ভাগ করলে **প্রতিবারই একই ভাগশেষ $r$** থাকে, তবে —
   $$\text{নির্ণেয় সংখ্যা} = (\text{ভাজকগুলোর ল.সা.গু.}) + r$$

   *কেন:* ল.সা.গু. সংখ্যাটি তিনটি ভাজক দিয়েই নিঃশেষে বিভাজ্য। তার সঙ্গে $r$ যোগ করলে ভাগ করার সময় প্রতিবারই ঠিক $r$ পড়ে থাকবে।

**ধাপে ধাপে সমাধান**

   ৩, ৫ ও ৬-এর ল.সা.গু. নির্ণয়:

```
3 = 3
5 = 5
6 = 2 x 3
ল.সা.গু. = 2 x 3 x 5 = 30
```

   অতএব নির্ণেয় সংখ্যা:
   $$30 + 1 = \mathbf{31}$$

**যাচাই:**

```
31 / 3 = 10 ভাগফল, ভাগশেষ 1
31 / 5 =  6 ভাগফল, ভাগশেষ 1
31 / 6 =  5 ভাগফল, ভাগশেষ 1
তিন ক্ষেত্রেই ভাগশেষ 1 - শর্ত পূরণ
```

**মনে রাখার মতো বিষয়**

- পরের সংখ্যাগুলো হবে $60 + 1 = 61$, $90 + 1 = 91$ — অর্থাৎ ৩০-এর গুণিতকের সঙ্গে ১ যোগ করলেই চলবে। প্রশ্নে **ক্ষুদ্রতম** চাওয়ায় উত্তর ৩১।
- **উল্টো ধরনের প্রশ্ন:** “ভাগ করলে প্রতিবার ভাগশেষ **ভাজকের চেয়ে $k$ কম** হয়” — তখন উত্তর $\text{ল.সা.গু.} - k$।
- **নিঃশেষে বিভাজ্য** চাইলে উত্তর হতো ল.সা.গু. নিজেই, অর্থাৎ ৩০।
- **সাধারণ ভুল:** ল.সা.গু.-র বদলে গ.সা.গু. নেওয়া, অথবা ১ যোগ করতে ভুলে যাওয়া।

4. **১. তিন অংকের বৃহত্তম সংখ্যা ও ক্ষুদ্রতম সংখ্যার পার্থক্য কত?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 943 (ET: N/A)]*


Answer: পার্থক্য **৮৯৯**।

**ধাপে ধাপে সমাধান**

   তিন অঙ্কের **বৃহত্তম** সংখ্যা — তিনটি ঘরেই সবচেয়ে বড় অঙ্ক ৯ বসালে:
   $$999$$

   তিন অঙ্কের **ক্ষুদ্রতম** সংখ্যা — প্রথম ঘরে শূন্য বসানো যায় না (তাহলে সংখ্যাটি আর তিন অঙ্কের থাকে না), তাই ন্যূনতম ১ এবং বাকি দুই ঘরে ০:
   $$100$$

   পার্থক্য:
   $$999 - 100 = \mathbf{899}$$

**ছকে অন্য ক্ষেত্রগুলোও মিলিয়ে নিন**

| অঙ্ক সংখ্যা | ক্ষুদ্রতম | বৃহত্তম | পার্থক্য |
|---|---|---|---|
| ২ | 10 | 99 | 89 |
| ৩ | **100** | **999** | **899** |
| ৪ | 1000 | 9999 | 8999 |
| ৫ | 10000 | 99999 | 89999 |

- **সূত্র:** $n$ অঙ্কের বৃহত্তম সংখ্যা $= 10^n - 1$, ক্ষুদ্রতম $= 10^{n-1}$। পার্থক্য $= 10^n - 10^{n-1} - 1$। $n = 3$ বসালে $1000 - 100 - 1 = 899$।
- **সাধারণ ভুল:** ক্ষুদ্রতম সংখ্যা ০০১ বা ০ ধরা, অথবা পার্থক্যকে ৯০০ লিখে ফেলা।
- **মনে রাখুন:** তিন অঙ্কের সংখ্যা মোট $999 - 100 + 1 = 900$টি — *পার্থক্য* ৮৯৯, কিন্তু *সংখ্যার পরিমাণ* ৯০০। দুটি গুলিয়ে ফেলা চলবে না।

5. **৪. দুইটি সংখ্যার গ. সা. গু ও ল. সা. গু যথাক্রমে ১২ ও ১৫। সংখ্যা দুইটির গুনফল কত?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 943 (ET: N/A)]*


Answer: সূত্র প্রয়োগে গুণফল $= 12 \times 15 = \mathbf{180}$ — পরীক্ষায় এটিই প্রত্যাশিত উত্তর।

**যে সূত্রটি ব্যবহার করা হয়েছে**

   $$\text{দুই সংখ্যার গুণফল} = \text{গ.সা.গু.} \times \text{ল.সা.গু.} = 12 \times 15 = 180$$

**তবে একটি গুরুত্বপূর্ণ কথা — প্রশ্নের উপাত্তটি বাস্তবে অসম্ভব**

   গণিতের একটি নিয়ম হলো: **গ.সা.গু. সব সময় ল.সা.গু.-কে নিঃশেষে ভাগ করে।**

   *কেন:* দুটি সংখ্যারই গ.সা.গু. একটি গুণনীয়ক; আর ল.সা.গু. ওই দুটি সংখ্যারই গুণিতক। কাজেই গ.সা.গু. অবশ্যই ল.সা.গু.-কে ভাগ করবে।

```
এখানে  : গ.সা.গু. = 12,  ল.সা.গু. = 15
পরীক্ষা : 15 / 12 = 1.25  ->  নিঃশেষে বিভাজ্য নয়
সিদ্ধান্ত : এমন কোনো সংখ্যাজোড়া বাস্তবে নেই
```

   অর্থাৎ প্রশ্নে সম্ভবত ল.সা.গু. ১৫-এর বদলে অন্য কোনো মান (যেমন ৬০, ৭২, ১৮০) থাকার কথা ছিল। পরীক্ষার খাতায় সূত্র অনুযায়ী **১৮০** লেখাই নিরাপদ, তবে বিষয়টি জানা থাকলে বোঝাপড়া অনেক পাকা হয়।

**সঠিক উপাত্তে একটি উদাহরণ**

```
ধরা যাক গ.সা.গু. = 12 এবং ল.সা.গু. = 72  (72 / 12 = 6, বিভাজ্য)
গুণফল = 12 x 72 = 864
সম্ভাব্য সংখ্যাজোড়া : 24 এবং 36
   গ.সা.গু.(24, 36) = 12
   ল.সা.গু.(24, 36) = 72
   24 x 36 = 864
```

**মনে রাখার মতো বিষয়**

- দ্রুত যাচাইয়ের নিয়ম: **ল.সা.গু. ÷ গ.সা.গু. সব সময় একটি পূর্ণসংখ্যা হবে।**
- এই সূত্র **কেবল দুইটি সংখ্যার** জন্য প্রযোজ্য।

6. **১. ১ থেকে ৩০ পর্যন্ত মৌলিক সংখ্যা কয়টি ও কি কি?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 946 (ET: N/A)]*


Answer: ১ থেকে ৩০ পর্যন্ত মৌলিক সংখ্যা **১০টি** — **২, ৩, ৫, ৭, ১১, ১৩, ১৭, ১৯, ২৩, ২৯**।

**মৌলিক সংখ্যা কী:** যে স্বাভাবিক সংখ্যার গুণনীয়ক **ঠিক দুটি** — ১ এবং সংখ্যাটি নিজে — তাকে **মৌলিক সংখ্যা (Prime Number)** বলে।

**কীভাবে বের করবেন — এরাটোস্থেনিসের ছাঁকনি (Sieve of Eratosthenes)**

```
1  2  3  4  5  6  7  8  9  10
11 12 13 14 15 16 17 18 19 20
21 22 23 24 25 26 27 28 29 30

ধাপ 1 : 1 বাদ (গুণনীয়ক মাত্র একটি, তাই মৌলিকও নয় যৌগিকও নয়)
ধাপ 2 : 2 রাখুন, 2-এর বাকি সব গুণিতক কাটুন (4, 6, 8, ... 30)
ধাপ 3 : 3 রাখুন, 3-এর বাকি গুণিতক কাটুন (9, 15, 21, 27)
ধাপ 4 : 5 রাখুন, 25 কাটুন
যা টিকে থাকল : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29  ->  মোট 10টি
```

   *কেন ৫ পর্যন্ত কাটলেই যথেষ্ট:* ৩০-এর বর্গমূল প্রায় ৫.৪৮। তাই ৫-এর চেয়ে বড় কোনো মৌলিক সংখ্যার গুণিতক ৩০-এর মধ্যে নতুন করে কাটা পড়ে না।

**মনে রাখার মতো বিষয়**

- **২-ই একমাত্র জোড় মৌলিক সংখ্যা** — বাকি সব মৌলিক সংখ্যা বিজোড়।
- **১ মৌলিক নয়**, কারণ এর গুণনীয়ক মাত্র একটি। এটি পরীক্ষার সবচেয়ে প্রিয় ফাঁদ।
- গুরুত্বপূর্ণ গণনাগুলো মুখস্থ রাখুন: ১–১০ এ **৪টি**, ১–২০ এ **৮টি**, ১–৩০ এ **১০টি**, ১–৫০ এ **১৫টি**, ১–১০০ এ **২৫টি** মৌলিক সংখ্যা।
- **সহ-মৌলিক (co-prime)** মানে আলাদা বিষয় — দুটি সংখ্যার গ.সা.গু. ১ হলে তারা সহ-মৌলিক, যেমন ৮ ও ৯ (যদিও কোনোটিই মৌলিক নয়)।

### Number Series (1)

1. **৯৯ + ৯৮ + ৯৭ + ------+৪০ = কত?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*


Answer: যোগফল **৪১৭০**।

**এটি একটি সমান্তর ধারা (Arithmetic Progression):** ৯৯, ৯৮, ৯৭, …, ৪০ — প্রতিবার ১ করে কমছে, তাই সাধারণ অন্তর $d = -1$।

**ধাপ ১ — পদসংখ্যা নির্ণয়**

   $$n = \frac{\text{শেষ পদ} - \text{প্রথম পদ}}{d} + 1 = \frac{40 - 99}{-1} + 1 = 59 + 1 = \mathbf{60}$$

   *সহজ করে ভাবুন:* ৪০ থেকে ৯৯ পর্যন্ত সবগুলো সংখ্যা আছে, তাই পদসংখ্যা $= 99 - 40 + 1 = 60$। শেষের **+ ১** বাদ দিলেই ভুল হয় — এটিকে বলা হয় ‘বেড়ার খুঁটি সমস্যা’ (fence-post error)।

**ধাপ ২ — সমষ্টি নির্ণয়**

   $$S_n = \frac{n}{2}(\text{প্রথম পদ} + \text{শেষ পদ}) = \frac{60}{2}(99 + 40) = 30 \times 139 = \mathbf{4170}$$

   *সূত্রটি কেন কাজ করে:* দুই প্রান্ত থেকে জোড়া বাঁধুন — $99+40 = 139$, $98+41 = 139$, $97+42 = 139$ … প্রতিটি জোড়ার যোগফল একই ১৩৯, আর জোড়া আছে $60 \div 2 = 30$টি। তাই মোট $30 \times 139 = 4170$।

**ধাপ ৩ — আরেকভাবে যাচাই (বিয়োগ পদ্ধতি)**

```
1 থেকে 99 পর্যন্ত যোগফল = (99 x 100) / 2 = 4950
1 থেকে 39 পর্যন্ত যোগফল = (39 x 40) / 2  =  780
40 থেকে 99 পর্যন্ত যোগফল = 4950 - 780   = 4170   <- মিলে গেছে
```

**মনে রাখার মতো বিষয়**

- দরকারি সূত্র দুটি: $S_n = \dfrac{n}{2}(a + l)$ এবং $S_n = \dfrac{n}{2}\left[2a + (n-1)d\right]$।
- ১ থেকে $n$ পর্যন্ত যোগফল $= \dfrac{n(n+1)}{2}$ — এটি মুখস্থ থাকলে বিয়োগ পদ্ধতিটি সবচেয়ে দ্রুত।
- **সাধারণ ভুল:** পদসংখ্যা ৫৯ ধরা (শেষের +১ ভুলে যাওয়া) — তাতে উত্তর আসে ভুল।

## Geometry & Coordinate Geometry (10)

1. **একটি বৃত্তের সমীকরণ দেয়া ছিল এবং একটি বিন্দুতে স্পর্শক এর সমীকরণ চাওয়া হয়েছিল** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 402 (ET: BUET)]*


Answer: *মূল প্রশ্নপত্রের নির্দিষ্ট বৃত্তের সমীকরণ ও বিন্দুটি এখানে সংগ্রহ করা যায়নি। তাই নিচে স্পর্শক নির্ণয়ের **পূর্ণ পদ্ধতি** ও **কার্যকর উদাহরণ** দেওয়া হলো — যে সমীকরণই আসুক, ধাপগুলো একই থাকবে।*

**ভিত্তি নিয়ম — ‘T = 0’ পদ্ধতি**

   বৃত্তের সমীকরণে প্রতিটি পদকে নিচের নিয়মে বদলে দিলেই স্পর্শকের সমীকরণ পাওয়া যায় (শর্ত: বিন্দুটি বৃত্তের ওপরে থাকতে হবে):

| বৃত্তের পদ | স্পর্শকে বদলে যায় |
|---|---|
| $x^2$ | $x x_1$ |
| $y^2$ | $y y_1$ |
| $2gx$ | $g(x + x_1)$ |
| $2fy$ | $f(y + y_1)$ |
| $c$ | $c$ (অপরিবর্তিত) |

**সাধারণ সূত্র**

   বৃত্ত $x^2 + y^2 + 2gx + 2fy + c = 0$ এর ওপর $(x_1, y_1)$ বিন্দুতে স্পর্শক:
   $$x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = 0$$

   কেন্দ্র মূলবিন্দুতে হলে, অর্থাৎ $x^2 + y^2 = r^2$ এর ক্ষেত্রে:
   $$\mathbf{x x_1 + y y_1 = r^2}$$

**উদাহরণ ১ — $x^2 + y^2 = 25$ বৃত্তের $(3, 4)$ বিন্দুতে স্পর্শক**

```
ধাপ 1 : বিন্দুটি বৃত্তের ওপরে কি না যাচাই
        3^2 + 4^2 = 9 + 16 = 25  ->  হ্যাঁ, ওপরেই আছে
ধাপ 2 : সূত্র প্রয়োগ
        x(3) + y(4) = 25  ->  3x + 4y = 25
```

   সুতরাং স্পর্শক: $\mathbf{3x + 4y = 25}$।

**উদাহরণ ২ — ঢাল পদ্ধতিতে একই উত্তর (কেন সূত্রটি কাজ করে)**

```
কেন্দ্র O(0,0), স্পর্শবিন্দু P(3,4)
ব্যাসার্ধ OP এর ঢাল = (4-0)/(3-0) = 4/3
স্পর্শক ব্যাসার্ধের উপর লম্ব, তাই স্পর্শকের ঢাল = -3/4
P বিন্দু দিয়ে যাওয়া সরলরেখা : y - 4 = (-3/4)(x - 3)
                             4y - 16 = -3x + 9
                             3x + 4y = 25     <- একই উত্তর
```

**মনে রাখার মতো বিষয়**

- **মূল ধারণা:** স্পর্শক সব সময় স্পর্শবিন্দুতে আঁকা **ব্যাসার্ধের ওপর লম্ব**। পুরো সূত্রটি এই একটি কথা থেকেই আসে।
- **স্পর্শকের শর্ত:** সরলরেখা $y = mx + c$ বৃত্ত $x^2+y^2=r^2$-কে স্পর্শ করবে যদি $c^2 = r^2(1+m^2)$ হয়।
- **সতর্কতা:** বিন্দুটি বৃত্তের ওপরে না থাকলে এই সূত্র চলবে না — তখন বাইরের বিন্দু থেকে **দুটি** স্পর্শক আঁকা যায় এবং ভিন্ন পদ্ধতি লাগে।

2. **Math : Geometry** *[Combined Bank Assistant Programmer 09.02.2024 compact it 299 (ET: BIBM)]*


Answer: *প্রশ্নে কেবল “Math: Geometry” লেখা আছে, নির্দিষ্ট সমস্যাটি সংগ্রহ করা যায়নি। তাই ব্যাংক ও সরকারি পরীক্ষায় জ্যামিতি থেকে যে সূত্রগুলো বারবার আসে, সেগুলো কাজে লাগার উদাহরণসহ নিচে গুছিয়ে দেওয়া হলো।*

**ত্রিভুজ**

| বিষয় | সূত্র |
|---|---|
| যেকোনো ত্রিভুজের ক্ষেত্রফল | $\frac{1}{2} \times \text{ভূমি} \times \text{উচ্চতা}$ |
| তিন বাহু জানা থাকলে (হেরনের সূত্র) | $\sqrt{s(s-a)(s-b)(s-c)}$, যেখানে $s = \frac{a+b+c}{2}$ |
| সমবাহু ত্রিভুজ | ক্ষেত্রফল $= \frac{\sqrt3}{4}a^2$, উচ্চতা $= \frac{\sqrt3}{2}a$ |
| সমকোণী ত্রিভুজ | $\text{অতিভুজ}^2 = \text{ভূমি}^2 + \text{লম্ব}^2$ |
| কোণের সমষ্টি | $180^\circ$ |

**চতুর্ভুজ**

| আকৃতি | ক্ষেত্রফল | অন্যান্য |
|---|---|---|
| আয়ত | $L \times W$ | পরিসীমা $2(L+W)$, কর্ণ $\sqrt{L^2+W^2}$ |
| বর্গ | $a^2$ | কর্ণ $a\sqrt2$, ক্ষেত্রফল কর্ণ দিয়ে $= \frac{d^2}{2}$ |
| সামান্তরিক | ভূমি × উচ্চতা | বিপরীত বাহু ও কোণ সমান |
| রম্বস | $\frac{1}{2} d_1 d_2$ | কর্ণদ্বয় পরস্পরকে সমকোণে সমদ্বিখণ্ডিত করে |
| ট্রাপিজিয়াম | $\frac{1}{2}(a+b)h$ | $a, b$ সমান্তরাল বাহুদ্বয় |

**বৃত্ত**

   $$\text{ক্ষেত্রফল} = \pi r^2, \qquad \text{পরিধি} = 2\pi r, \qquad \text{চাপের দৈর্ঘ্য} = \frac{\theta}{360^\circ} \times 2\pi r, \qquad \text{বৃত্তকলার ক্ষেত্রফল} = \frac{\theta}{360^\circ} \times \pi r^2$$

- **গুরুত্বপূর্ণ উপপাদ্য:** বৃত্তস্থ চতুর্ভুজের বিপরীত কোণের সমষ্টি $180^\circ$; অর্ধবৃত্তস্থ কোণ সমকোণ; কেন্দ্রস্থ কোণ = পরিধিস্থ কোণের দ্বিগুণ; স্পর্শক স্পর্শবিন্দুতে ব্যাসার্ধের ওপর লম্ব।

**ঘনবস্তু**

| বস্তু | আয়তন | পৃষ্ঠতল |
|---|---|---|
| ঘনক | $a^3$ | $6a^2$ |
| আয়তঘনক | $lwh$ | $2(lw + wh + hl)$ |
| সিলিন্ডার | $\pi r^2 h$ | $2\pi r(r+h)$ |
| কোণক | $\frac{1}{3}\pi r^2 h$ | $\pi r(r + l)$, যেখানে $l = \sqrt{r^2+h^2}$ |
| গোলক | $\frac{4}{3}\pi r^3$ | $4\pi r^2$ |

**স্থানাঙ্ক জ্যামিতি**

   $$\text{দূরত্ব} = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}, \qquad \text{মধ্যবিন্দু} = \left(\frac{x_1+x_2}{2}, \frac{y_1+y_2}{2}\right)$$
   $$\text{ঢাল } m = \frac{y_2-y_1}{x_2-x_1}, \qquad \text{ত্রিভুজের ক্ষেত্রফল} = \frac{1}{2}\left|x_1(y_2-y_3) + x_2(y_3-y_1) + x_3(y_1-y_2)\right|$$

- সমান্তরাল রেখার ঢাল সমান ($m_1 = m_2$); লম্ব রেখার ক্ষেত্রে $m_1 m_2 = -1$।

**পরীক্ষায় সবচেয়ে বেশি আসা দুটি প্যাটার্ন**

- **শতকরা পরিবর্তন:** বাহু $r\%$ বাড়লে ক্ষেত্রফল বাড়ে $\left(2r + \frac{r^2}{100}\right)\%$ এবং আয়তন বাড়ে প্রায় তিন গুণ হারে।
- **জটিল আকৃতি:** আকৃতিটিকে **চেনা অংশে ভেঙে** (ত্রিভুজ + আয়ত + অর্ধবৃত্ত) আলাদা ক্ষেত্রফল যোগ বা বিয়োগ করুন।

3. **In the figure, ABCD is a rectangle. The area of quadrilateral EBFD is one-half the area of the rectangle ABCD. Which one of the following is the value of AD?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 312 (ET: BIBM)]*


Answer: *এই প্রশ্নের সঙ্গে একটি চিত্র ছিল, যেখানে $E$ ও $F$ বিন্দু দুটির অবস্থান এবং কয়েকটি বাহুর দৈর্ঘ্য দেওয়া ছিল। চিত্রটি সংগ্রহ করা যায়নি, তাই নির্দিষ্ট সংখ্যামান বের করা সম্ভব নয়। নিচে এই ধরনের প্রশ্নের **মূল নীতি** ও একটি **পূর্ণ কার্যকর উদাহরণ** দেওয়া হলো।*

**মূল নীতি**

   আয়ত $ABCD$-এর ভেতরে $E$ ও $F$ বিন্দু থাকলে, চতুর্ভুজ $EBFD$-এর বাইরের অবশিষ্ট অংশ হলো দুটি ত্রিভুজ $\triangle ADE$ ও $\triangle BCF$।

```
   A ------E------- B
   |       \       |
   |        \      |          EBFD = আয়ত - (ত্রিভুজ ADE + ত্রিভুজ BCF)
   |         \     |
   D -------F----- C
```

   শর্ত অনুযায়ী $EBFD$-এর ক্ষেত্রফল আয়তের **অর্ধেক**, অর্থাৎ বাকি দুটি ত্রিভুজ মিলেও ঠিক **অর্ধেক**:
   $$\text{ক্ষেত্রফল}(\triangle ADE) + \text{ক্ষেত্রফল}(\triangle BCF) = \frac{1}{2} \times AB \times AD$$

   ধরি $AB = x$ (দৈর্ঘ্য) ও $AD = y$ (প্রস্থ)। দুটি ত্রিভুজেরই উচ্চতা $y$:
   $$\frac{1}{2}y \cdot AE + \frac{1}{2}y \cdot CF = \frac{1}{2}xy$$
   $$y(AE + CF) = xy \implies \mathbf{AE + CF = x = AB}$$

   **এটিই মূল সিদ্ধান্ত:** $EBFD$ ঠিক অর্ধেক হবে **যদি এবং কেবল যদি** দুটি ত্রিভুজের ভূমির যোগফল আয়তের দৈর্ঘ্যের সমান হয়। এই শর্ত থেকেই চিত্রে দেওয়া সংখ্যা বসিয়ে অজানা বাহুটি বের করা হয়।

**কার্যকর উদাহরণ**

```
ধরা যাক  : AB = 10, AE = 6, CF = 4, এবং ত্রিভুজ ADE এর ক্ষেত্রফল 15
যাচাই     : AE + CF = 6 + 4 = 10 = AB   ->  শর্ত পূরণ, EBFD অর্ধেক
AD নির্ণয় : ক্ষেত্রফল(ADE) = (1/2) x AE x AD
            15 = (1/2) x 6 x AD
            AD = 30 / 6 = 5
মিলিয়ে দেখা : আয়তের ক্ষেত্রফল = 10 x 5 = 50
             ত্রিভুজ ADE = 15, ত্রিভুজ BCF = (1/2) x 4 x 5 = 10
             EBFD = 50 - 15 - 10 = 25 = আয়তের অর্ধেক
```

**মনে রাখার মতো বিষয়**

- **সাধারণ সূত্র:** $AD = \dfrac{2 \times \text{ক্ষেত্রফল}(\triangle ADE)}{AE}$ — চিত্র থেকে যেকোনো দুটি মান পেলেই তৃতীয়টি বেরিয়ে আসে।
- **কৌশল:** ভেতরের চতুর্ভুজ সরাসরি হিসাব না করে **বাইরের টুকরোগুলো বিয়োগ** করাই সব সময় সহজ।
- আয়তের **একই ভূমির ওপর দাঁড়ানো** ত্রিভুজের উচ্চতা সব সময় আয়তের প্রস্থের সমান — এই পর্যবেক্ষণই হিসাব সহজ করে দেয়।

4. **Two sides of a plot 32m and 24m and the angle between them a perfect right angle. The other two sides measure 25m each and the other three angles are not right angles. What is the area of the plot?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 559 (ET: BIBM)]*


Answer: The area of the plot is **684 m²**.

**The idea:** the plot is a quadrilateral, not a standard shape. Draw the **diagonal across the right angle** — it splits the plot into one right triangle and one isosceles triangle, both of which are easy.

```
            32 m
     A ---------------- B
     |  \                        AB = 32 m, AD = 24 m, angle A = 90 deg
24 m |      \  d = 40 m          BC = CD = 25 m
     |          \
     D              \
       \                \
         \  25 m           \
            \                 \
               C ---- 25 m ----- B
```

**Step 1 — the right triangle (sides 32 and 24)**

   Diagonal (its hypotenuse):
   $$d = \sqrt{32^2 + 24^2} = \sqrt{1024 + 576} = \sqrt{1600} = 40 \text{ m}$$

   Area:
   $$A_1 = \frac{1}{2} \times 32 \times 24 = 384 \text{ m}^2$$

**Step 2 — the isosceles triangle (25, 25, base 40)**

   In an isosceles triangle the perpendicular from the apex **bisects the base**, so it splits into two right triangles with base 20 and hypotenuse 25:
   $$h = \sqrt{25^2 - 20^2} = \sqrt{625 - 400} = \sqrt{225} = 15 \text{ m}$$

   Area:
   $$A_2 = \frac{1}{2} \times 40 \times 15 = 300 \text{ m}^2$$

**Step 3 — add them**

   $$\text{Total area} = 384 + 300 = \mathbf{684 \text{ m}^2}$$

**Cross-check the second triangle with Heron's formula:**

```
a = 25, b = 25, c = 40
s = (25 + 25 + 40) / 2 = 45
Area = sqrt( 45 x (45-25) x (45-25) x (45-40) )
     = sqrt( 45 x 20 x 20 x 5 )
     = sqrt( 90000 ) = 300 sq m        <- matches
```

**Points to note**

- **Why the diagonal must be drawn across the right angle:** that is the only place where two known side lengths meet at a known angle, which makes the Pythagorean theorem usable straight away.
- **3-4-5 in disguise:** $32 = 8 \times 4$ and $24 = 8 \times 3$, so the hypotenuse is $8 \times 5 = 40$. Likewise $15$–$20$–$25$ is $5 \times (3,4,5)$. Spotting these triples saves all the squaring.
- **Common mistake:** trying to use the formula for a trapezium or parallelogram. The shape is an irregular quadrilateral — splitting it is the only safe route.

5. **In the given figure, PQT is a right triangle then what is the area of square QRST.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 439 (ET: BIBM)]*


Answer: *এই প্রশ্নের সঙ্গে একটি চিত্র ছিল, যেখানে $PQ$ ও $PT$-এর (অথবা অন্য কোনো বাহুর) দৈর্ঘ্য দেওয়া ছিল। চিত্রটি সংগ্রহ করা যায়নি, তাই নির্দিষ্ট সংখ্যামান দেওয়া সম্ভব নয়। নিচে **সাধারণ সমাধান** ও একটি **কার্যকর উদাহরণ** দেওয়া হলো।*

**মূল ধারণা**

   $QRST$ একটি বর্গ এবং $QT$ তার একটি বাহু। আবার $QT$ হলো সমকোণী ত্রিভুজ $PQT$-এর একটি বাহুও। তাই **ত্রিভুজ থেকে $QT$ বের করে বর্গ করলেই বর্গক্ষেত্রের ক্ষেত্রফল** পাওয়া যায় — $QT$-এর মান আলাদা করে বের করার দরকারই নেই, কারণ ক্ষেত্রফল $= QT^2$।

```
        P
        |\
        | \
     PQ |  \  QT  (বর্গের বাহু)
        |   \
        Q----T
        |    |
        |    |   বর্গক্ষেত্র QRST
        R----S

    ক্ষেত্রফল(QRST) = QT^2
```

**ক্ষেত্রভেদে সূত্র**

| $\triangle PQT$-এ সমকোণ যেখানে | $QT$-এর ভূমিকা | ক্ষেত্রফল $= QT^2$ |
|---|---|---|
| $\angle P = 90^\circ$ | $QT$ **অতিভুজ** | $PQ^2 + PT^2$ |
| $\angle Q = 90^\circ$ | $QT$ একটি বাহু | $PT^2 - PQ^2$ |
| $\angle T = 90^\circ$ | $QT$ একটি বাহু | $PQ^2 - PT^2$ |

**কার্যকর উদাহরণ ($\angle P = 90^\circ$, $PQ = 3$, $PT = 4$)**

```
QT^2 = PQ^2 + PT^2 = 9 + 16 = 25
বর্গের বাহু QT = 5 একক
বর্গক্ষেত্র QRST এর ক্ষেত্রফল = QT^2 = 25 বর্গ একক
```

**মনে রাখার মতো বিষয়**

- **সবচেয়ে দরকারি অন্তর্দৃষ্টি:** বর্গের ক্ষেত্রফলই $QT^2$, আর পিথাগোরাসের উপপাদ্যও $QT^2$ দেয় — তাই **বর্গমূল নেওয়ার দরকার নেই**। এটিই এ ধরনের প্রশ্নে সময় বাঁচানোর মূল কৌশল।
- **কোথায় সমকোণ, সেটি চিত্র থেকে নিশ্চিত হোন** — অতিভুজ ভুল ধরলে যোগের বদলে বিয়োগ হয়ে যাবে।
- পিথাগোরাসের উপপাদ্যের জ্যামিতিক অর্থই হলো: *অতিভুজের ওপর আঁকা বর্গের ক্ষেত্রফল = অপর দুই বাহুর ওপর আঁকা বর্গ দুটির ক্ষেত্রফলের সমষ্টি।* এই প্রশ্নটি ঠিক সেই ধারণারই প্রয়োগ।

6. **AD is the longest side of the triangle ABD shown in the figure, what is the length of longest side of \Delta\text{ABC}?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 447 (ET: BIBM)]*


Answer: *এই প্রশ্নের সঙ্গেও একটি চিত্র ছিল, যেখানে $\triangle ABD$ ও $\triangle ABC$-এর কোণ বা বাহুর মান দেওয়া ছিল। চিত্রটি সংগ্রহ করা যায়নি, তাই নির্দিষ্ট সংখ্যা দেওয়া সম্ভব নয়। নিচে এই ধরনের প্রশ্নের সমাধানের **নিয়ম ও ধাপ** দেওয়া হলো।*

**যে উপপাদ্যটি পুরো প্রশ্নের ভিত্তি**

   **ত্রিভুজের বৃহত্তম বাহু সব সময় বৃহত্তম কোণের বিপরীতে থাকে**, এবং ক্ষুদ্রতম বাহু থাকে ক্ষুদ্রতম কোণের বিপরীতে। সাইন সূত্র থেকেই এটি আসে:
   $$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$$
   $0^\circ$ থেকে $180^\circ$-এর মধ্যে কোণ যত বড়, তার সাইনের সঙ্গে বাহুও তত বড়।

**ধাপে ধাপে পদ্ধতি**

```
ধাপ 1 : দেওয়া তথ্য কাজে লাগান -
        AD বৃহত্তম  ->  AD এর বিপরীত কোণ, অর্থাৎ কোণ ABD, ত্রিভুজ ABD এর বৃহত্তম কোণ
ধাপ 2 : ত্রিভুজ ABC এর তিনটি কোণ বের করুন (কোণের সমষ্টি 180 ডিগ্রি,
        এবং সরলরেখায় পাশাপাশি কোণের সমষ্টি 180 ডিগ্রি - এই দুটি দিয়েই
        চিত্রের বাকি কোণগুলো পাওয়া যায়)
ধাপ 3 : যে কোণটি বৃহত্তম, তার বিপরীত বাহুটিই ত্রিভুজ ABC এর বৃহত্তম বাহু
ধাপ 4 : দৈর্ঘ্য চাইলে সাইন সূত্র -  a = (c x sin A) / sin C
```

**কার্যকর উদাহরণ**

```
ধরা যাক ত্রিভুজ ABC এ : কোণ A = 50, কোণ B = 85, কোণ C = 45  (যোগফল 180)
বৃহত্তম কোণ = B = 85 ডিগ্রি
তার বিপরীত বাহু = AC   ->  AC ই বৃহত্তম বাহু

দৈর্ঘ্য বের করতে, ধরি BC = 10 একক :
   AC / sin B = BC / sin A
   AC = 10 x sin 85 / sin 50 = 10 x 0.9962 / 0.7660 = 13.0 একক
```

**মনে রাখার মতো বিষয়**

- **ত্রিভুজ অসমতা:** যেকোনো দুই বাহুর সমষ্টি তৃতীয় বাহুর চেয়ে বড় — উত্তর যাচাইয়ের দ্রুত পরীক্ষা।
- **সমকোণী ত্রিভুজে অতিভুজই সব সময় বৃহত্তম বাহু**, কারণ $90^\circ$ই সেখানে বৃহত্তম কোণ।
- **সাধারণ ভুল:** চিত্রে যে বাহুটি দেখতে লম্বা মনে হয় সেটিকেই উত্তর ধরে নেওয়া। চিত্র সব সময় মাপমতো আঁকা থাকে না — **কোণ দেখে সিদ্ধান্ত নিন।**

7. **একটি সমদ্বিবাহু সমকোণী ত্রিভুজের অতিভুজ ১২ সেমি হলে, ত্রিভুজটির ক্ষেত্রফল কত বর্গ সেমি?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*


Answer: ক্ষেত্রফল **৩৬ বর্গ সেমি**।

**ধাপে ধাপে সমাধান**

   সমদ্বিবাহু সমকোণী ত্রিভুজে সমকোণ-সংলগ্ন দুই বাহু সমান। ধরি প্রতিটির দৈর্ঘ্য $a$ সেমি।

```
        |\
        | \
      a |  \  অতিভুজ = 12 সেমি
        |   \
        |____\
          a
        কোণগুলো : 90, 45, 45 ডিগ্রি
```

   পিথাগোরাসের উপপাদ্য:
   $$a^2 + a^2 = 12^2 \implies 2a^2 = 144 \implies a^2 = 72$$

   ক্ষেত্রফল (সমকোণ-সংলগ্ন দুই বাহুই ভূমি ও উচ্চতা):
   $$= \frac{1}{2} \times a \times a = \frac{1}{2}a^2 = \frac{72}{2} = \mathbf{36} \text{ বর্গ সেমি}$$

**লক্ষ্য করুন:** $a$-এর মান ($\sqrt{72} = 6\sqrt2 \approx 8.49$) আলাদা করে বের করার **দরকারই পড়েনি** — ক্ষেত্রফলের সূত্রে $a^2$ই লাগে। এটিই সময় বাঁচানোর কৌশল।

**যাচাই:**

```
a = 6 x 1.414214 = 8.485281 সেমি
a^2 = 72
ক্ষেত্রফল = (1/2) x 8.485281 x 8.485281 = 36.0 বর্গ সেমি
অতিভুজ যাচাই : a x sqrt(2) = 8.485281 x 1.414214 = 12 সেমি
```

**সরাসরি সূত্র**

   সমদ্বিবাহু সমকোণী ত্রিভুজের অতিভুজ $h$ হলে ক্ষেত্রফল $= \dfrac{h^2}{4} = \dfrac{144}{4} = 36$ বর্গ সেমি।

**মনে রাখার মতো বিষয়**

- এই ত্রিভুজের বাহুর অনুপাত সব সময় $\mathbf{1 : 1 : \sqrt2}$ — একে বলে **45°–45°–90° ত্রিভুজ**।
- **সাধারণ ভুল:** অতিভুজকেই ভূমি বা উচ্চতা ধরে $\frac12 \times 12 \times 12 = 72$ লিখে ফেলা। ক্ষেত্রফলের জন্য **পরস্পর লম্ব** দুটি বাহু লাগবে।
- তুলনার জন্য অন্য বিশেষ ত্রিভুজ: **30°–60°–90°**, যার বাহুর অনুপাত $1 : \sqrt3 : 2$।

8. **বৃত্তস্থ চতুর্ভুজের একটি কোণ ৮০° হলে তার বিপরীত কোণের মান কত?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*


Answer: বিপরীত কোণের মান **১০০°**।

**যে উপপাদ্যটি ব্যবহৃত হয়েছে**

   **বৃত্তস্থ চতুর্ভুজের (cyclic quadrilateral) বিপরীত কোণদ্বয়ের সমষ্টি দুই সমকোণ অর্থাৎ $180^\circ$।**

   বৃত্তস্থ চতুর্ভুজ মানে এমন চতুর্ভুজ যার **চারটি শীর্ষবিন্দুই একটি বৃত্তের পরিধির ওপর** থাকে।

**ধাপে ধাপে সমাধান**

   $$\angle A + \angle C = 180^\circ$$
   $$80^\circ + \angle C = 180^\circ$$
   $$\angle C = 180^\circ - 80^\circ = \mathbf{100^\circ}$$

**উপপাদ্যটি কেন সত্য**

```
কেন্দ্রস্থ কোণ = পরিধিস্থ কোণের দ্বিগুণ (এটিই মূল উপপাদ্য)

ধরি কোণ A চাপ BCD এর ওপর দাঁড়ানো, আর কোণ C চাপ BAD এর ওপর।
কেন্দ্রে দুটি কোণ = 2A এবং 2C
কিন্তু দুটি মিলে কেন্দ্রের চারপাশ সম্পূর্ণ করে :  2A + 2C = 360 ডিগ্রি
সুতরাং  A + C = 180 ডিগ্রি   (প্রমাণিত)
```

**যাচাই:** চারটি কোণ $80^\circ, x, 100^\circ, y$ হলে, $x + y = 360 - 180 = 180^\circ$ — অর্থাৎ বাকি জোড়াটিও পরস্পরের সম্পূরক। মোট $80 + 100 + x + y = 360^\circ$ ✔ (চতুর্ভুজের কোণের সমষ্টি)।

**মনে রাখার মতো বিষয়**

- **বহিঃস্থ কোণ:** বৃত্তস্থ চতুর্ভুজের যেকোনো বহিঃস্থ কোণ তার **বিপরীত অন্তঃস্থ কোণের সমান** — এখানে $80^\circ$ কোণের বহিঃস্থ কোণ হবে $100^\circ$।
- **বিপরীত কথাও সত্য:** কোনো চতুর্ভুজের বিপরীত কোণের সমষ্টি $180^\circ$ হলে সেটি অবশ্যই বৃত্তস্থ।
- **সতর্কতা:** উপপাদ্যটি **বিপরীত** কোণের জন্য, **সংলগ্ন** কোণের জন্য নয়। সংলগ্ন কোণ সম্পর্কে এখান থেকে কিছুই বলা যায় না।
- **আয়ত ও বর্গ সব সময় বৃত্তস্থ** (সব কোণ $90^\circ$, বিপরীত জোড়ার সমষ্টি $180^\circ$); কিন্তু সাধারণ সামান্তরিক বৃত্তস্থ নয়।

9. **কোন বর্গক্ষেত্রের ক্ষেত্রফল ১০০ বর্গমিটার। এর বাহুর দৈর্ঘ্য ১০% বৃদ্ধি পেলে এর ক্ষেত্রফলের শতকরা বৃদ্ধির হার কত?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 923 (ET: N/A)]*


Answer: ক্ষেত্রফল **২১%** বৃদ্ধি পাবে।

**ধাপে ধাপে সমাধান**

```
প্রাথমিক ক্ষেত্রফল = 100 বর্গমিটার
প্রাথমিক বাহু      = sqrt(100) = 10 মিটার
10% বৃদ্ধির পর বাহু = 10 + 1 = 11 মিটার
নতুন ক্ষেত্রফল      = 11 x 11 = 121 বর্গমিটার
বৃদ্ধি             = 121 - 100 = 21 বর্গমিটার
শতকরা বৃদ্ধি        = (21 / 100) x 100% = 21%
```

**সরাসরি সূত্রে (ক্ষেত্রফল জানার দরকার নেই)**

   বাহু $r\%$ বাড়লে ক্ষেত্রফলের বৃদ্ধি:
   $$\left(2r + \frac{r^2}{100}\right)\% = \left(2 \times 10 + \frac{100}{100}\right)\% = (20 + 1)\% = \mathbf{21\%}$$

   *সূত্রটি কোথা থেকে:* নতুন ক্ষেত্রফল $= (1.1a)^2 = 1.21a^2$, অর্থাৎ আগের ১.২১ গুণ — বৃদ্ধি ০.২১ বা ২১%। সাধারণভাবে $(1 + \frac{r}{100})^2 = 1 + \frac{2r}{100} + \frac{r^2}{10000}$।

**কেন ২০% নয়**

   ক্ষেত্রফল দৈর্ঘ্য ও প্রস্থ **দুটোরই** ওপর নির্ভর করে, আর বর্গক্ষেত্রে দুটোই ১০% করে বেড়েছে। তাই বৃদ্ধি দুই দিক থেকেই আসে — ২০% এর সঙ্গে ‘বৃদ্ধির ওপর বৃদ্ধি’ বাবদ আরও ১% যোগ হয়।

```
   +--------+---+        মূল অংশ        : 10 x 10 = 100
   |        |   |        ডান পাশের পট্টি  : 10 x 1  =  10
   |  100   | 10|        উপরের পট্টি     : 10 x 1  =  10
   |        |   |        কোণার ছোট বর্গ   :  1 x 1  =   1
   +--------+---+        মোট বৃদ্ধি      : 21
   |   10   | 1 |
   +--------+---+
```

**মনে রাখার মতো বিষয়**

- **সাধারণ ভুল:** ‘বাহু ১০% বাড়লে ক্ষেত্রফলও ১০% বাড়ে’ অথবা ‘ঠিক ২০% বাড়ে’ ভেবে ফেলা। কোণার ছোট বর্গটিই অতিরিক্ত ১%।
- **ঘনবস্তুতে:** বাহু $r\%$ বাড়লে আয়তন বাড়ে $\left(3r + \frac{3r^2}{100} + \frac{r^3}{10000}\right)\%$ — ১০%-এর জন্য $33.1\%$।
- **বাহু কমলে:** $r$-এর জায়গায় $-r$ বসান। ১০% কমলে ক্ষেত্রফল কমে $20 - 1 = 19\%$ — লক্ষ্য করুন, বাড়া ও কমার হার সমান নয়।

10. **৫. সমকোণী ত্রিভুজের সমকোণ সংলগ্ন দুই বাহুর মান ৩ এবং ৪ হলে। ইহার অতিভুজ এর মান কত?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 943 (ET: N/A)]*



Answer: অতিভুজের মান **৫**।

**যে উপপাদ্যটি ব্যবহৃত হয়েছে — পিথাগোরাসের উপপাদ্য**

   সমকোণী ত্রিভুজে **অতিভুজের বর্গ = অপর দুই বাহুর বর্গের সমষ্টি**:
   $$\text{অতিভুজ}^2 = \text{ভূমি}^2 + \text{লম্ব}^2$$

   *‘অতিভুজ’ কোনটি:* সমকোণের **বিপরীত** বাহুটিই অতিভুজ, এবং এটিই ত্রিভুজের বৃহত্তম বাহু।

**ধাপে ধাপে সমাধান**

   $$\text{অতিভুজ} = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = \mathbf{5}$$

```
        |\
        | \
      4 |  \  5
        |   \
        |____\
          3
     ক্ষেত্রফল = (1/2) x 3 x 4 = 6 বর্গ একক
     পরিসীমা  = 3 + 4 + 5 = 12 একক
```

**যাচাই:** $3^2 + 4^2 = 9 + 16 = 25$ এবং $5^2 = 25$ — দুই পাশ সমান, তাই ত্রিভুজটি সত্যিই সমকোণী।

**উল্টো প্রশ্নও আসে**

```
যদি অতিভুজ 13 ও এক বাহু 5 হয়, অপর বাহু কত?
   অপর বাহু = sqrt(13^2 - 5^2) = sqrt(169 - 25) = sqrt(144) = 12
লক্ষ্য করুন : অতিভুজ দেওয়া থাকলে যোগ নয়, বিয়োগ করতে হয়।
```

**মনে রাখার মতো বিষয়**

- **(৩, ৪, ৫)** হলো সবচেয়ে পরিচিত **পিথাগোরীয় ত্রয়ী**। এর গুণিতকগুলোও কাজ করে: (৬,৮,১০), (৯,১২,১৫), (১৫,২০,২৫), (৩০,৪০,৫০)।
- মনে রাখার মতো অন্য ত্রয়ীগুলো: **(৫,১২,১৩)**, **(৮,১৫,১৭)**, **(৭,২৪,২৫)**, **(২০,২১,২৯)**, **(৯,৪০,৪১)**।
- **ত্রিভুজের ধরন চেনার উপায়:** $a^2 + b^2 = c^2$ হলে **সমকোণী**; $a^2 + b^2 > c^2$ হলে **সূক্ষ্মকোণী**; $a^2 + b^2 < c^2$ হলে **স্থূলকোণী** (এখানে $c$ বৃহত্তম বাহু)।
- **সাধারণ ভুল:** $3 + 4 = 7$ লিখে ফেলা। বাহু যোগ হয় না, **বাহুর বর্গ** যোগ হয়।
- এই উপপাদ্যটি কেবল **সমকোণী** ত্রিভুজেই খাটে; অন্য ত্রিভুজে লাগে **কোসাইন সূত্র**: $c^2 = a^2 + b^2 - 2ab\cos C$।

## Permutations & Combinations (6)

1. **CARBON word permutations that vowel must occupy odd positions?** *[BCIC Assistant Programmer 14.02.2025 compact it 1329 (ET: BUET)]*


Answer: **144** arrangements.

**Step 1 — sort the letters**

```
C A R B O N  ->  6 letters, all different
vowels     : A, O            (2 letters)
consonants : C, R, B, N      (4 letters)
positions  : 1  2  3  4  5  6
odd ones   : 1     3     5       (3 positions available)
```

**Step 2 — place the vowels first (the restricted items always go first)**

   Two vowels must go into three odd positions, and the order matters (A-then-O is a different word from O-then-A):
   $$^3P_2 = \frac{3!}{(3-2)!} = \frac{6}{1} = 6 \text{ ways}$$

   The six ways are: positions (1,3), (3,1), (1,5), (5,1), (3,5), (5,3).

**Step 3 — place the consonants in the remaining four positions**

   After the vowels are seated, 4 positions are left for 4 distinct consonants:
   $$4! = 24 \text{ ways}$$

**Step 4 — multiply**

   $$6 \times 24 = \mathbf{144}$$

**Why multiply:** every one of the 6 vowel placements can be combined with every one of the 24 consonant arrangements. This is the **multiplication principle** — do this *and* that.

**Points to note**

- **Golden rule of arrangement problems:** always satisfy the **restricted** positions first, then fill the free positions.
- **Permutation vs combination:** here order matters inside the word, so $^nP_r = \frac{n!}{(n-r)!}$ is correct. If the question had only asked *which* positions the vowels occupy, it would be $^3C_2 = 3$.
- **If letters repeated** (for example BANANA), the total would be divided by the factorial of each repeat count. CARBON has no repeats, so no division is needed.
- Total arrangements with no restriction would be $6! = 720$, so the restriction cuts it to exactly one-fifth.

2. **PROBLEMS শব্দটির P ও S কে প্রথমে এবং শেষে যথাক্রমে রেখে কতগুলো শব্দ গঠন করা যায়?** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 402 (ET: BUET)]*


Answer: **৭২০টি** শব্দ গঠন করা যায়।

**ধাপে ধাপে সমাধান**

```
P R O B L E M S  ->  মোট 8টি বর্ণ, সবগুলোই ভিন্ন
শর্ত : প্রথম স্থানে P (নির্দিষ্ট), শেষ স্থানে S (নির্দিষ্ট)

অবস্থান :  1    2  3  4  5  6  7    8
           P    _  _  _  _  _  _    S
           স্থির                     স্থির
```

   P ও S-এর অবস্থান নির্দিষ্ট থাকায় সেখানে পছন্দের কোনো সুযোগ নেই — **১ উপায়**।

   মাঝের ৬টি খালি স্থানে বাকি ৬টি ভিন্ন বর্ণ (R, O, B, L, E, M) সাজানো যায়:
   $$6! = 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 720 \text{ উপায়ে}$$

   মোট শব্দসংখ্যা:
   $$1 \times 720 = \mathbf{720}$$

**$6!$ কেন — ভেবে দেখুন**

```
২য় স্থানে বসতে পারে 6টি বর্ণের যেকোনো একটি   ->  6 উপায়
৩য় স্থানে বাকি 5টির যেকোনো একটি              ->  5 উপায়
৪র্থ স্থানে                                  ->  4 উপায়
৫ম স্থানে                                    ->  3 উপায়
৬ষ্ঠ স্থানে                                   ->  2 উপায়
৭ম স্থানে                                    ->  1 উপায়
মোট = 6 x 5 x 4 x 3 x 2 x 1 = 720
```

**মনে রাখার মতো বিষয়**

- **শর্তযুক্ত স্থান আগে পূরণ করুন**, তারপর বাকিগুলো — এই ক্রমেই প্রায় সব বিন্যাসের প্রশ্ন সহজ হয়।
- কোনো শর্ত না থাকলে হতো $8! = 40{,}320$টি শব্দ। দুটি অবস্থান আটকে দেওয়ায় সংখ্যাটি $\frac{40320}{8 \times 7} = 720$-এ নেমে এসেছে।
- **ভিন্ন ধরনের শর্ত:** “P ও S পাশাপাশি থাকবে” হলে দুটিকে একটি একক ধরে $7! \times 2! = 10{,}080$ হতো।
- এখানে ‘শব্দ’ মানে অর্থবোধক শব্দ নয় — বর্ণের যেকোনো সাজানো ক্রমই একেকটি শব্দ।

3. **In how many ways you can distribute 3 identical green shirt and 3 identical red shirt among 6 individual persons.** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 402 (ET: BUET)]*


Answer: **20 ways**.

**Step 1 — understand what makes arrangements different**

   The six people are **distinct**, but the shirts of the same colour are **identical**. So an arrangement is fully described by one thing only: **which three people get green shirts**. The other three automatically get red.

**Step 2 — count the choices**

   $$\binom{6}{3} = \frac{6!}{3!\,3!} = \frac{6 \times 5 \times 4}{3 \times 2 \times 1} = \frac{120}{6} = \mathbf{20}$$

**Why it is a combination, not a permutation:** the three green shirts are indistinguishable, so handing shirt-A to Rahim and shirt-B to Karim is the same outcome as the reverse. Only the **set** of green-shirt recipients matters, not the order.

**Check with a smaller case:**

```
2 green + 2 red among 4 people (A, B, C, D)
green pairs : AB, AC, AD, BC, BD, CD  ->  6 ways
formula     : C(4,2) = 4! / (2! x 2!) = 6    <- matches
```

**Points to note**

- **If all six shirts were different**, the answer would be $6! = 720$ — identical items are what collapse the count.
- A useful second way to see it: arrange the multiset G, G, G, R, R, R in a row, one per person. The count is $\dfrac{6!}{3!\,3!} = 20$ — the same number, since repeated items are divided out by the factorial of their repeats.
- **Symmetry check:** $\binom{6}{3} = \binom{6}{3}$ — choosing who gets green is the same as choosing who gets red, and both give 20.

4. **Suppose we have 6 hospital and 4 police station. Need to select a 4 stations for interrupted power supply. How many ways can we select where at least one hospital on the uninterrupted power supply list?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 454 (ET: BUET)]*


Answer: **209 ways**.

**Step 1 — the total pool**

   $$6 \text{ hospitals} + 4 \text{ police stations} = 10 \text{ stations}, \quad \text{choose } 4$$

**Step 2 — count every selection, ignoring the condition**

   $$\binom{10}{4} = \frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1} = \frac{5040}{24} = 210$$

**Step 3 — count the selections that break the condition**

   "No hospital at all" means all four chosen are police stations. There are exactly 4 police stations, so there is only one way to pick all of them:
   $$\binom{4}{4} = 1$$

**Step 4 — subtract**

   $$210 - 1 = \mathbf{209}$$

**Why the complement method is the right tool:** counting "at least one" directly would mean adding four separate cases:

```
exactly 1 hospital : C(6,1) x C(4,3) = 6 x 4   =  24
exactly 2 hospitals: C(6,2) x C(4,2) = 15 x 6  =  90
exactly 3 hospitals: C(6,3) x C(4,1) = 20 x 4  =  80
exactly 4 hospitals: C(6,4) x C(4,0) = 15 x 1  =  15
                                         total = 209   <- same answer
```

   Both routes agree, but the complement needed only two calculations instead of four.

**Points to note**

- **Rule of thumb:** whenever a question says **"at least one"**, compute *total − (none)*. It is almost always faster.
- **Combination, not permutation:** the four selected stations form a list, and the order of selection does not change the outcome — so $\binom{n}{r}$ is correct.
- Handy values: $\binom{n}{0} = \binom{n}{n} = 1$, $\binom{n}{1} = n$, and $\binom{n}{r} = \binom{n}{n-r}$.

5. **Reliability, Permutation related math. (প্রশ্ন সংগ্রহ করা সম্ভব হয়নি)** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1038 (ET: BUET)]*


Answer: *প্রশ্নটির মূল পাঠ সংগ্রহ করা যায়নি — কেবল জানা যায় এটি **রিলায়েবিলিটি ও বিন্যাস** সংক্রান্ত। তাই এই দুটি বিষয়ের প্রয়োজনীয় সূত্র ও কার্যকর উদাহরণ নিচে দেওয়া হলো।*

**সিস্টেম রিলায়েবিলিটি (Reliability)**

   রিলায়েবিলিটি $R$ মানে নির্দিষ্ট সময়ে একটি উপাদানের সঠিকভাবে কাজ করার **সম্ভাবনা** ($0 \le R \le 1$)।

| গঠন | শর্ত | সূত্র |
|---|---|---|
| **সিরিজ (Series)** | **সবগুলো** উপাদানকে কাজ করতে হবে | $R_s = R_1 \times R_2 \times \dots \times R_n$ |
| **প্যারালাল (Parallel)** | **অন্তত একটি** কাজ করলেই চলবে | $R_p = 1 - (1-R_1)(1-R_2)\dots(1-R_n)$ |

   *যুক্তি:* সিরিজে সবাইকে একসঙ্গে কাজ করতে হয়, তাই সম্ভাবনাগুলো গুণ হয় — ফলে ফল সবচেয়ে দুর্বল উপাদানের চেয়েও কম। প্যারালালে পুরো সিস্টেম বিকল হয় কেবল **সবগুলো** বিকল হলে, তাই আগে ব্যর্থতার সম্ভাবনা গুণ করে ১ থেকে বিয়োগ করা হয়।

**উদাহরণ**

```
তিনটি উপাদান, প্রতিটির R = 0.9

সিরিজে   : Rs = 0.9 x 0.9 x 0.9 = 0.729   (প্রায় 73%)
প্যারালালে : Rp = 1 - (0.1 x 0.1 x 0.1) = 1 - 0.001 = 0.999  (প্রায় 99.9%)
```

   লক্ষ্য করুন — একই উপাদান দিয়ে কেবল সংযোগের ধরন বদলেই নির্ভরযোগ্যতা ৭৩% থেকে ৯৯.৯%-এ উঠে যায়। **রিডানড্যান্সির (redundancy)** শক্তি এটাই, এবং RAID, ক্লাস্টার ও ব্যাকআপ পাওয়ার ডিজাইনের মূল ভিত্তিও এটাই।

**বিন্যাস ও সমাবেশের মূল সূত্র**

   $$^nP_r = \frac{n!}{(n-r)!} \quad (\text{ক্রম গুরুত্বপূর্ণ}), \qquad ^nC_r = \frac{n!}{r!(n-r)!} \quad (\text{ক্রম গুরুত্বপূর্ণ নয়})$$

- $n$টি ভিন্ন বস্তুর সম্পূর্ণ বিন্যাস $= n!$
- বৃত্তাকার বিন্যাস $= (n-1)!$
- পুনরাবৃত্তি থাকলে $= \dfrac{n!}{p!\,q!\,\dots}$

**মনে রাখার মতো বিষয়**

- **সিরিজে উপাদান বাড়লে নির্ভরযোগ্যতা কমে, প্যারালালে বাড়ে** — এটিই দুটির মূল পার্থক্য।
- **MTBF** (Mean Time Between Failures) বেশি মানে নির্ভরযোগ্যতা বেশি; $R(t) = e^{-\lambda t}$, যেখানে $\lambda$ ব্যর্থতার হার।
- ক্রম গুরুত্বপূর্ণ কি না — এই একটি প্রশ্নের উত্তরেই ঠিক হয় $P$ লাগবে না $C$ লাগবে।

6. **If 10 people meet each other and each shakes hands only once with each of the others, how many handshakes will there be?** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1173 (ET: N/A)]*


Answer: **45 handshakes**.

**Step 1 — see what a handshake really is**

   A handshake needs **exactly two people**, and "A shakes with B" is the same event as "B shakes with A". So a handshake is simply an unordered **pair** — which makes this a **combination** problem.

**Step 2 — apply the formula**

   $$\binom{n}{2} = \frac{n(n-1)}{2}$$
   $$\binom{10}{2} = \frac{10 \times 9}{2} = \frac{90}{2} = \mathbf{45}$$

**Step 3 — see why the division by 2 is there**

```
Each of the 10 people shakes hands with the other 9  ->  10 x 9 = 90
But every handshake has now been counted twice
   (once from A's side, once from B's side)
So the true number = 90 / 2 = 45
```

**Check with a small case:**

```
3 people (A, B, C) : AB, AC, BC  ->  3 handshakes
formula            : 3 x 2 / 2 = 3     <- matches
4 people           : AB,AC,AD,BC,BD,CD ->  6
formula            : 4 x 3 / 2 = 6     <- matches
```

**Points to note**

- **The same formula answers many questions:** the number of lines joining $n$ points (no three collinear), the number of matches in a single round-robin league of $n$ teams, the number of diagonals plus sides of an $n$-sided polygon.
- **A closely related trap:** the number of **diagonals** of an $n$-sided polygon is $\frac{n(n-3)}{2}$, because the $n$ sides must be removed from the $\binom{n}{2}$ pairs.
- **If order mattered** — for example, each person sending a letter to each other person — the answer would be $^{10}P_2 = 90$, double the handshake count.

## Probability & Statistics (6)

### Probability (5)

1. **(b)** In Bangladesh Bank, there are 6 Assistant Directors (ADs) and 4 Deputy Directors (DDs). Each AD brings a bag, while only half of the DDs bring a bag. If a bag is selected at random from all the bags, what is the probability that the chosen bag belongs to a Deputy Director (DD)? *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1324 (ET: DU)]*


Answer: $P(\text{DD bag}) = \dfrac{1}{4} = \mathbf{0.25}$, i.e. **25%**.

**The key reading of the question:** we are picking a **bag at random**, not a person. So the sample space is **bags**, not officers. Every bag is equally likely to be chosen.

**Step 1 — count the bags**

```
Assistant Directors : 6 ADs, each brings 1 bag       ->  6 bags
Deputy Directors    : 4 DDs, only half bring a bag   ->  4 x (1/2) = 2 bags
                                                        ------------
total bags                                               8 bags
```

**Step 2 — apply the basic probability formula**

   $$P(E) = \frac{\text{number of favourable outcomes}}{\text{total number of outcomes}}$$
   $$P(\text{DD bag}) = \frac{2}{8} = \frac{1}{4} = 0.25 = \mathbf{25\%}$$

**Points to note**

- **The trap:** answering $\frac{4}{10} = 0.4$ by counting **people** instead of bags. Only 2 of the 4 DDs actually contributed a bag, so DDs are under-represented among bags compared with their share of the officers.
- The complementary probability is $P(\text{AD bag}) = \frac{6}{8} = 0.75$, and the two add to 1 — a quick sanity check.
- Every probability must satisfy $0 \le P \le 1$. If an answer falls outside that range, something has gone wrong.

2. **If you throw two unbiased dice (each with six sides) together, what is the probability that the sum of two upward faces will be 7? Explain your answer.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 421 (ET: BIBM)]*


Answer: $P(\text{sum} = 7) = \dfrac{6}{36} = \mathbf{\dfrac{1}{6}} \approx 0.167$, i.e. about **16.7%**.

**Step 1 — the sample space**

   Each die has 6 faces and the two dice are independent, so
   $$n(S) = 6 \times 6 = 36 \text{ equally likely outcomes}$$

**Step 2 — list the favourable outcomes**

   Pairs $(\text{first die}, \text{second die})$ adding to 7:
   $$E = \{(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)\} \implies n(E) = 6$$

   Note that $(1,6)$ and $(6,1)$ are **different outcomes** — the dice are distinguishable, so both are counted.

**Step 3 — divide**

   $$P = \frac{n(E)}{n(S)} = \frac{6}{36} = \frac{1}{6}$$

**Why 7 is special — the full distribution of sums**

```
sum   :  2   3   4   5   6   7   8   9  10  11  12
ways  :  1   2   3   4   5   6   5   4   3   2   1      (total 36)
prob  : 1/36 2/36 ... 6/36 ...              1/36

                            *
                        *   *   *
                    *   *   *   *   *
                *   *   *   *   *   *   *
            *   *   *   *   *   *   *   *   *
        *   *   *   *   *   *   *   *   *   *   *
        2   3   4   5   6   7   8   9  10  11  12
```

   **7 has the most ways of happening**, which is why it is the most likely total with two dice — and why 7 matters so much in dice games.

**Points to note**

- **Common mistake:** treating $(1,6)$ and $(6,1)$ as one outcome. That would give 21 outcomes instead of 36 — and then the outcomes are **not equally likely**, so the simple ratio formula no longer applies.
- **A neat way to see the answer instantly:** whatever the first die shows, there is **exactly one** face on the second die that completes a 7. So $P = \frac{1}{6}$ regardless of the first roll.
- "Unbiased" (or fair) means each face has probability $\frac16$.

3. **10-bits number taken randomly, find the probability that all the bits are 1.** *[Bangladesh Bank Assistant Programmer 2019 compact it 1155 (ET: DU)]*


Answer: $P = \left(\dfrac{1}{2}\right)^{10} = \dfrac{1}{1024} \approx \mathbf{0.000977}$, i.e. about **0.098%**.

**Step 1 — count all possible 10-bit numbers**

   Each bit is independently either 0 or 1, so
   $$n(S) = 2^{10} = 1024$$

**Step 2 — count the favourable outcomes**

   Only one pattern has all bits equal to 1:
   $$1111111111 \implies n(E) = 1$$

**Step 3 — divide**

   $$P = \frac{1}{1024} \approx 0.000977$$

**The same answer by the multiplication rule for independent events**

```
P(bit 1 is 1) = 1/2
P(bit 2 is 1) = 1/2
...
P(all 10 bits are 1) = (1/2)^10 = 1/1024
```

   Both routes agree because the bits are independent and each pattern is equally likely.

**Points to note**

- **Memorise the powers of two:** $2^8 = 256$, $2^{10} = 1024$, $2^{16} = 65{,}536$, $2^{32} = 4{,}294{,}967{,}296$.
- **A useful variation:** the probability of getting **exactly** $k$ ones out of 10 bits is $\dfrac{\binom{10}{k}}{1024}$. For $k = 5$ that is $\frac{252}{1024} \approx 0.246$ — far more likely than all ones, because many more patterns qualify.
- This is the same calculation as "ten fair coins all land heads."

4. **Server X handles 60% of the traffic and has a 2% failure rate. Server Y handles 40% of the traffic and has a 5% failure rate.** *[ICB Securities Trading Company Limited Assistant Programmer 27.06.2026 debug it (ET: N/A)]*
a. Find the probability of total failure. b. Find the probability that a failed request belongs to Server Y.


Answer: **(a) 0.032 (3.2%)** and **(b) 0.625 (62.5%)**.

**Given**

| | Share of traffic | Failure rate |
|---|---|---|
| Server **X** | $P(X) = 0.60$ | $P(F \mid X) = 0.02$ |
| Server **Y** | $P(Y) = 0.40$ | $P(F \mid Y) = 0.05$ |

**(a) The overall probability of failure — Law of Total Probability**

   A request can fail along two separate routes, so add the two routes:
   $$P(F) = P(X)\,P(F\mid X) + P(Y)\,P(F\mid Y)$$
   $$= (0.60)(0.02) + (0.40)(0.05)$$
   $$= 0.012 + 0.020 = \mathbf{0.032} \quad (3.2\%)$$

**Easy check with 1,000 requests**

```
Server X : 600 requests, 2% fail  ->  12 failures
Server Y : 400 requests, 5% fail  ->  20 failures
                                      -----------
total failures                        32 out of 1000  =  3.2%
```

**(b) Given that a request failed, which server was it — Bayes' Theorem**

   $$P(Y \mid F) = \frac{P(Y)\,P(F \mid Y)}{P(F)} = \frac{0.020}{0.032} = \mathbf{0.625} \quad (62.5\%)$$

   From the table of 1,000 requests: of the **32** failures, **20** came from Y, and $\frac{20}{32} = 0.625$ — the same answer, with no formula needed.

**What the answer means**

   Server Y carries only **40%** of the traffic, yet it is responsible for **62.5%** of the failures — because its failure rate is more than twice X's. This reversal is exactly what Bayes' theorem is for: it turns $P(\text{failure} \mid \text{server})$ into $P(\text{server} \mid \text{failure})$.

**Points to note**

- $P(X \mid F) = \frac{0.012}{0.032} = 0.375$, and $0.625 + 0.375 = 1$ — the two posterior probabilities must add to 1.
- **Never confuse $P(F \mid Y)$ with $P(Y \mid F)$.** Here they are 0.05 and 0.625 — wildly different numbers. Mixing them up is called the *prosecutor's fallacy*.
- **General Bayes formula:** $P(A\mid B) = \dfrac{P(B\mid A)\,P(A)}{P(B)}$.

5. **In a survey of 500 people, 180 are smokers, 90 have lung cancer, and 54 are both smokers and diagnosed with lung cancer. Determine the probability that a randomly selected smoker has lung cancer. Determine the probability, P(Lung Cancer | Smoker).** *[BUET Msc 03.10.2026 compact it 1465 (ET: BUET)]*


Answer: $P(\text{Lung Cancer} \mid \text{Smoker}) = \mathbf{0.3}$, that is **30%**.

**The formula — conditional probability**

   $$P(L \mid S) = \frac{P(L \cap S)}{P(S)}$$

   *What it means:* "given that the person is a smoker" shrinks the world from all 500 people down to the 180 smokers. We then ask what fraction of **that smaller world** has lung cancer.

**Step-by-step**

   $$P(S) = \frac{180}{500} = 0.36, \qquad P(L \cap S) = \frac{54}{500} = 0.108$$
   $$P(L \mid S) = \frac{0.108}{0.36} = \mathbf{0.3}$$

**The same answer by direct counting (easier in the exam)**

```
smokers                      : 180
smokers who have lung cancer :  54
P(L | S) = 54 / 180 = 0.3 = 30%
```

   The 500 cancels out, which is why counting inside the smoker group gives the answer immediately.

**The full picture**

```
                 lung cancer   no lung cancer   total
smoker                54            126          180
non-smoker            36            284          320
                   ------         ------       ------
total                 90            410          500
```

**Is smoking associated with lung cancer here?**

```
P(L | S)      = 54 / 180  = 0.30   (30% of smokers)
P(L | not S)  = 36 / 320  = 0.1125 (11.25% of non-smokers)
P(L) overall  = 90 / 500  = 0.18
```

   Since $P(L \mid S) > P(L)$, the two events are **not independent** — in this data smokers are roughly **2.7 times** as likely to have lung cancer.

**Points to note**

- **Direction matters:** $P(S \mid L) = \frac{54}{90} = 0.6$ — 60% of lung-cancer patients are smokers. That is a different question with a different answer.
- **Independence test:** $L$ and $S$ would be independent only if $P(L \cap S) = P(L) \times P(S) = 0.18 \times 0.36 = 0.0648$. The actual value is $0.108$, which is higher — so there is a positive association.
- This is **association from survey data**, not proof of causation on its own.

### Statistics (Mean, Median, Mode) (1)

1. **(b) Find out the mean, median, mode from the following sequence: 24, 24, 23, 25, 28, 30, 22, 12.** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 433 (ET: BUET)]*


Answer: **Mean = 23.5, Median = 24, Mode = 24.**

**Step 0 — sort the data (always do this first)**

```
given  : 24, 24, 23, 25, 28, 30, 22, 12
sorted : 12, 22, 23, 24, 24, 25, 28, 30        n = 8
```

**Mean — the arithmetic average**

   $$\bar{x} = \frac{\sum x}{n} = \frac{12 + 22 + 23 + 24 + 24 + 25 + 28 + 30}{8} = \frac{188}{8} = \mathbf{23.5}$$

**Median — the middle value**

   With $n = 8$ (an **even** count) there is no single middle item, so take the average of the $\left(\frac{n}{2}\right)^{\text{th}}$ and $\left(\frac{n}{2}+1\right)^{\text{th}}$ items — the **4th and 5th**:

```
position :  1   2   3   4   5   6   7   8
value    : 12  22  23  24  24  25  28  30
                        ^   ^
median = (24 + 24) / 2 = 24
```

   $$\text{Median} = \mathbf{24}$$

**Mode — the most frequent value**

```
value     : 12  22  23  24  25  28  30
frequency :  1   1   1   2   1   1   1
                        ^ highest
```

   $$\text{Mode} = \mathbf{24}$$

**Reading the result**

   The mean (23.5) sits **below** the median (24) because of the single low value **12**, which drags the average down. This is why the **median is more robust to outliers** than the mean — a point worth stating in a written exam.

**Points to note**

- **Sorting is compulsory for the median**, optional for the mean, and helpful for spotting the mode.
- **Odd $n$:** the median is simply the $\left(\frac{n+1}{2}\right)^{\text{th}}$ item — no averaging needed.
- A data set can have **no mode** (all values distinct), **one mode**, or **several modes** (bimodal, multimodal).
- **Empirical relation** for a moderately skewed distribution: $\text{Mode} \approx 3\,\text{Median} - 2\,\text{Mean}$. Here $3(24) - 2(23.5) = 72 - 47 = 25$ — close to the actual mode of 24, as expected from an approximation on a tiny sample.

## Propositional Logic & Logical Equivalence (5)

1. **(খ) দেখান যে, p ↔ q এবং (p ∧ q) ∨ (¬p ∧ ¬q) logically equivalent.** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*


Answer: সত্যক সারণির দুটি কলাম প্রতিটি সারিতে একই মান দেওয়ায় $p \leftrightarrow q \equiv (p \land q) \lor (\neg p \land \neg q)$ — অর্থাৎ এরা **লজিক্যালি ইকুইভ্যালেন্ট**।

**বাইকন্ডিশনালের অর্থ কী**

   $p \leftrightarrow q$ পড়া হয় *“p যদি এবং কেবল যদি q”*। এটি **সত্য হয় কেবল তখনই যখন $p$ ও $q$-এর সত্যমান এক** — হয় দুটোই সত্য, নয় দুটোই মিথ্যা।

   ডান পাশের রাশিটিও ঠিক এই দুটি অবস্থাকেই বর্ণনা করছে: $(p \land q)$ মানে ‘দুটোই সত্য’, আর $(\neg p \land \neg q)$ মানে ‘দুটোই মিথ্যা’। তাই সমতুল্যতা স্বাভাবিক।

**সত্যক সারণি**

| $p$ | $q$ | $p \leftrightarrow q$ | $p \land q$ | $\neg p$ | $\neg q$ | $\neg p \land \neg q$ | $(p \land q) \lor (\neg p \land \neg q)$ |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| T | T | **T** | T | F | F | F | **T** |
| T | F | **F** | F | F | T | F | **F** |
| F | T | **F** | F | T | F | F | **F** |
| F | F | **T** | F | T | T | T | **T** |

   তৃতীয় ও শেষ কলাম **চারটি সারিতেই হুবহু এক** (T, F, F, T) — সুতরাং দুটি রাশি লজিক্যালি ইকুইভ্যালেন্ট। (দেখানো হলো)

**বীজগাণিতিক প্রমাণ (সারণি ছাড়া)**

   $$p \leftrightarrow q \equiv (p \to q) \land (q \to p)$$
   $$\equiv (\neg p \lor q) \land (\neg q \lor p) \qquad [X \to Y \equiv \neg X \lor Y]$$
   $$\equiv (\neg p \land \neg q) \lor (\neg p \land p) \lor (q \land \neg q) \lor (q \land p) \qquad [\text{বণ্টন}]$$
   $$\equiv (\neg p \land \neg q) \lor F \lor F \lor (p \land q)$$
   $$\equiv (p \land q) \lor (\neg p \land \neg q) \qquad \text{(প্রমাণিত)}$$

**মনে রাখার মতো বিষয়**

- **‘লজিক্যালি ইকুইভ্যালেন্ট’ মানে** দুটি রাশি **সব সারিতে** এক মান দেয়, অর্থাৎ $p \leftrightarrow q$ রাশিটি নিজেই একটি টটোলজি। একটিমাত্র সারি না মিললেও সমতুল্য নয়।
- বাইকন্ডিশনালের অন্য দুটি রূপ: $(p \to q) \land (q \to p)$ এবং $\neg(p \oplus q)$ — অর্থাৎ **XOR-এর বিপরীত** (XNOR)।
- **সতর্কতা:** $p \leftrightarrow q$ **নয়** $(p \land q) \lor (\neg p \lor \neg q)$ — দ্বিতীয় অংশে $\land$-এর বদলে $\lor$ বসালে পুরোটা টটোলজি হয়ে যাবে।

2. **(d) Simplify the following expression: $\neg(\neg q \land (\neg p \lor q)) \lor \neg p$.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1132-1134 (ET: N/A)]*


Answer: The expression simplifies to **T** — it is a **tautology**.

**Step 1 — remove the outer negation with De Morgan's law**

   $$\neg\big(\neg q \land (\neg p \lor q)\big) \equiv \neg(\neg q) \lor \neg(\neg p \lor q)$$

   *Rule used:* $\neg(X \land Y) \equiv \neg X \lor \neg Y$.

   Now simplify each piece: $\neg(\neg q) \equiv q$ (double negation), and $\neg(\neg p \lor q) \equiv p \land \neg q$ (De Morgan again).

   $$\equiv q \lor (p \land \neg q)$$

**Step 2 — distribute**

   $$q \lor (p \land \neg q) \equiv (q \lor p) \land (q \lor \neg q) \qquad [\text{Distributive law}]$$
   $$\equiv (p \lor q) \land T \qquad [q \lor \neg q \equiv T]$$
   $$\equiv p \lor q \qquad [\text{Identity law}]$$

**Step 3 — bring back the outer $\lor \neg p$**

   $$(p \lor q) \lor \neg p \equiv (p \lor \neg p) \lor q \qquad [\text{Commutative + Associative}]$$
   $$\equiv T \lor q \equiv \mathbf{T} \qquad [\text{Negation + Domination law}]$$

**Verification by truth table**

| $p$ | $q$ | $\neg q$ | $\neg p \lor q$ | $\neg q \land (\neg p \lor q)$ | $\neg(\dots)$ | $\neg p$ | **Final** |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| T | T | F | T | F | T | F | **T** |
| T | F | T | F | F | T | F | **T** |
| F | T | F | T | F | T | T | **T** |
| F | F | T | T | T | F | T | **T** |

   Every row gives **T**, confirming the algebra.

**Points to note**

- **The laws used, in order:** De Morgan → Double Negation → Distributive → Negation ($q \lor \neg q \equiv T$) → Identity ($X \land T \equiv X$) → Domination ($T \lor X \equiv T$).
- **A shortcut worth spotting:** the whole expression has the shape $X \lor \neg p$. In the one row where $\neg p$ is false ($p = T$), you only need to check $X$ — and $X$ turns out to be true there. That alone proves the tautology.
- **Common mistake:** applying De Morgan to only one part of the bracket, or forgetting that $\neg(\neg p \lor q)$ becomes $p \land \neg q$ — **both** the sign and the connective must flip.

3. **What is tautology? Write an example of a tautology.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1150 (ET: KUET)]*


Answer: A **tautology** is a compound proposition that is **true for every possible combination of truth values** of its variables. Its truth does not depend on the facts of the world — it is guaranteed by its logical form alone.

**Example — the Law of Excluded Middle: $p \lor \neg p$**

| $p$ | $\neg p$ | $p \lor \neg p$ |
|:---:|:---:|:---:|
| T | F | **T** |
| F | T | **T** |

   Whatever $p$ is, either $p$ is true or its negation is — so the disjunction can never fail. In plain words: *"It is raining or it is not raining"* is true no matter the weather.

**The three categories — know all of them together**

| Type | Final column | Example |
|---|---|---|
| **Tautology** | **T** in every row | $p \lor \neg p$ |
| **Contradiction** | **F** in every row | $p \land \neg p$ |
| **Contingency** | a mix of T and F | $p \land q$ |

**More tautologies worth memorising**

```
p -> p                                  (identity)
(p ^ q) -> p                            (simplification)
p -> (p v q)                            (addition)
[(p -> q) ^ p] -> q                     (modus ponens)
[(p -> q) ^ ~q] -> ~p                   (modus tollens)
[(p -> q) ^ (q -> r)] -> (p -> r)       (hypothetical syllogism)
```

**Points to note**

- **Why tautologies matter:** every valid rule of inference is a tautology, so they are the backbone of mathematical proof. In computing they also matter practically — if part of a circuit's logic is a tautology, that part can be replaced by a constant 1 and removed, which is how Boolean simplification shrinks hardware.
- **$X$ is a tautology if and only if $\neg X$ is a contradiction.** The two ideas are mirror images.
- **Two expressions are logically equivalent** exactly when $X \leftrightarrow Y$ is a tautology.
- **How to test:** build a truth table of $2^n$ rows, or simplify algebraically until it reduces to $T$.

4. **What is tautology? A statement like $[(A \rightarrow B) \land A] \rightarrow A$ was given and said to prove it is a tautology by using truth table.** *[Bangladesh Bank Assistant Programmer 2016 compact it 1264 (ET: N/A)]*


Answer: A **tautology** is a propositional formula that evaluates to **True under every possible truth assignment**. The given statement $[(A \to B) \land A] \to A$ is a tautology, as the truth table proves.

**Truth table**

| $A$ | $B$ | $A \to B$ | $(A \to B) \land A$ | $[(A \to B) \land A] \to A$ |
|:---:|:---:|:---:|:---:|:---:|
| T | T | T | T | **T** |
| T | F | F | F | **T** |
| F | T | T | F | **T** |
| F | F | T | F | **T** |

   The final column is **T** in all four rows, so the statement is a **tautology**. (Proved)

**How each column was built**

```
A -> B                : false only when A = T and B = F
(A -> B) ^ A          : AND - true only when both parts are true
[(A->B) ^ A] -> A     : implication - false only if the left side is T and A is F
```

**Why it is a tautology without any table**

   Look at the shape: $(X \land A) \to A$. Whenever the left-hand side $X \land A$ is true, $A$ must itself be true — it is one of the two conjuncts. So the case "left true, right false" can never arise, and an implication is false **only** in that case. Hence the formula is always true.

**An important warning about this question**

   The statement $[(A \to B) \land A] \to A$ is a tautology, but it is a **trivial** one. The famous rule of inference, **Modus Ponens**, is
   $$[(A \to B) \land A] \to \mathbf{B}$$
   with $B$ on the right, not $A$. Many question papers print this exercise with $A$ by mistake. **Both versions are tautologies**, but only the $B$ version is a useful inference rule. Its table:

| $A$ | $B$ | $A \to B$ | $(A \to B) \land A$ | $[(A \to B) \land A] \to B$ |
|:---:|:---:|:---:|:---:|:---:|
| T | T | T | T | **T** |
| T | F | F | F | **T** |
| F | T | T | F | **T** |
| F | F | T | F | **T** |

**Points to note**

- **$2^n$ rows** for $n$ variables — two variables means four rows, and the rows should be written in a fixed order (TT, TF, FT, FF) so nothing is missed.
- **Implication is false in exactly one case:** True $\to$ False. Memorising that single fact makes most of these tables quick.

5. **Given a propositional logic expression, determine whether it is a tautology, contradiction, or contingency. Show the result using a truth table.** *[ICB Securities Trading Company Limited Assistant Programmer 27.06.2026 debug it (ET: N/A)]*


Answer: Build the truth table for the whole expression, then read the **final column**:

| Final column shows | Classification |
|---|---|
| **T in every row** | **Tautology** |
| **F in every row** | **Contradiction** |
| **A mix of T and F** | **Contingency** |

**The method, step by step**

```
Step 1 : count the variables, say n  ->  the table needs 2^n rows
Step 2 : list every combination of T/F in a fixed order (TT, TF, FT, FF)
Step 3 : add one column per sub-expression, working from the innermost
         bracket outwards
Step 4 : compute the final column
Step 5 : read that column and classify
```

**One table showing all three cases**

| $p$ | $q$ | $p \lor \neg p$ | $p \land \neg p$ | $p \lor q$ |
|:---:|:---:|:---:|:---:|:---:|
| T | T | T | F | T |
| T | F | T | F | T |
| F | T | T | F | T |
| F | F | T | F | **F** |
| | | **all T** | **all F** | **mixed** |
| | | tautology | contradiction | contingency |

- $p \lor \neg p$ — always true, so a **tautology**.
- $p \land \neg p$ — always false, so a **contradiction**.
- $p \lor q$ — true in three rows, false in one, so a **contingency**.

**A worked classification**

```
Classify  (p -> q) ^ (p ^ ~q)

 p  q  | p->q | ~q | p ^ ~q | (p->q) ^ (p ^ ~q)
 T  T  |  T   | F  |   F    |        F
 T  F  |  F   | T  |   T    |        F
 F  T  |  T   | F  |   F    |        F
 F  F  |  T   | T  |   F    |        F
                                 all F  ->  CONTRADICTION
```

   This makes sense: it asserts both "if p then q" and "p is true but q is false" — a direct self-contradiction.

**Points to note**

- **Faster than a table for large expressions:** simplify algebraically with De Morgan, distribution and the identity laws until the expression collapses to $T$, to $F$, or to something that still contains variables.
- **A single row decides a lot:** finding one **F** rules out a tautology; finding one **T** rules out a contradiction. If you find both, it is a contingency and you can stop.
- **Mirror rule:** $X$ is a contradiction exactly when $\neg X$ is a tautology.

## Ratio, Proportion & Mixtures (6)

### Ratio, Proportion & Mixtures (4)

1. **Math : Gold purity** *[Combined Bank Assistant Programmer 09.02.2024 compact it 299 (ET: BIBM)]*


Answer: *প্রশ্নে কেবল “Math: Gold purity” লেখা আছে; নির্দিষ্ট সমস্যাটি সংগ্রহ করা যায়নি। তাই সোনার বিশুদ্ধতা ও মিশ্রণ সংক্রান্ত যে হিসাবগুলো ব্যাংক পরীক্ষায় আসে, সেগুলো উদাহরণসহ নিচে দেওয়া হলো।*

**ক্যারেট (Karat) কী**

   সোনার বিশুদ্ধতা মাপা হয় **ক্যারেটে**, যেখানে **২৪ ক্যারেট = ১০০% খাঁটি সোনা**। অর্থাৎ ক্যারেট মানে **২৪ ভাগের কত ভাগ সোনা**।

   $$\text{বিশুদ্ধতা (\%)} = \frac{\text{ক্যারেট}}{24} \times 100\%$$

| ক্যারেট | সোনার পরিমাণ | সোনা : খাদ |
|---|---|---|
| **24K** | $\frac{24}{24} = 100\%$ | বিশুদ্ধ |
| **22K** | $\frac{22}{24} = 91.67\%$ | $11 : 1$ |
| **21K** | $\frac{21}{24} = 87.5\%$ | $7 : 1$ |
| **18K** | $\frac{18}{24} = 75\%$ | $3 : 1$ |
| **14K** | $\frac{14}{24} = 58.33\%$ | $7 : 5$ |

**মিশ্রণের নিয়ম — অ্যালিগেশন (Rule of Alligation)**

   $K_1$ ও $K_2$ ক্যারেটের দুই ধরনের সোনা মিশিয়ে $K_m$ ক্যারেট পেতে হলে ওজনের অনুপাত:
   $$\frac{W_1}{W_2} = \frac{K_2 - K_m}{K_m - K_1}$$

```
   K1 (নিচু)                    K2 (উঁচু)
        \                        /
            \      Km       /
        (K2 - Km)  :  (Km - K1)
```

**উদাহরণ ১ — ১৮K ও ২৪K মিশিয়ে ২২K**

```
W1 : W2 = (24 - 22) : (22 - 18) = 2 : 4 = 1 : 2
অর্থাৎ 1 ভাগ 18K সোনার সঙ্গে 2 ভাগ 24K সোনা মেশাতে হবে।

যাচাই (3 গ্রাম মিশ্রণ : 1 গ্রাম 18K + 2 গ্রাম 24K) :
   খাঁটি সোনা = 1 x (18/24) + 2 x (24/24) = 0.75 + 2 = 2.75 গ্রাম
   বিশুদ্ধতা  = 2.75 / 3 = 0.9167 = 91.67% = 22K
```

**উদাহরণ ২ — ২২K সোনার গয়নায় খাদের পরিমাণ**

```
40 গ্রাম 22K গয়নায় -
   খাঁটি সোনা = 40 x 22/24 = 36.67 গ্রাম
   খাদ (alloy) = 40 - 36.67 = 3.33 গ্রাম
```

**মনে রাখার মতো বিষয়**

- **‘ক্যারেট’ (Karat/K) সোনার বিশুদ্ধতা**, আর **‘ক্যারাট’ (Carat/ct) হীরার ওজন** (১ ক্যারাট = ২০০ মিলিগ্রাম) — শব্দ দুটি গুলিয়ে ফেলা চলবে না।
- **গয়নায় ২৪K ব্যবহার হয় না**, কারণ খাঁটি সোনা অত্যন্ত নরম; শক্ত করতে তামা-রুপা মেশানো হয়।
- অ্যালিগেশন কেবল সোনায় নয় — দুধ-পানি, দুই দামের চাল, দুই হারের সুদ — সব মিশ্রণেই একই নিয়মে খাটে।

2. **In the group of boys and girls, 4 of girls and 13 of boys are 12 years younger. If the members are girls from total members then what would be the strongest group between 12 years younger or more?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 312 (ET: BIBM)]*


Answer: *প্রশ্নটির ইংরেজি পাঠ মূল প্রশ্নপত্রেই ভেঙেচুরে ছাপা হয়েছে — “If the members are girls from total members” অংশে কত ভাগ মেয়ে তা বলা নেই, এবং মোট সদস্যসংখ্যাও দেওয়া নেই। তাই নির্দিষ্ট সংখ্যামান বের করা সম্ভব নয়। যতটুকু তথ্য আছে তা থেকে যা বলা যায়, নিচে তা গুছিয়ে দেওয়া হলো।*

**যা নিশ্চিতভাবে জানা যাচ্ছে**

```
12 বছরের কম বয়সী  :  4 জন মেয়ে + 13 জন ছেলে = 17 জন
12 বছর বা তার বেশি :  N - 17 জন    (N = মোট সদস্য)
```

**তুলনার সিদ্ধান্ত**

| শর্ত | কোন দল বড় |
|---|---|
| $N > 34$ | **১২ বছরের বেশি** বয়সীরা |
| $N = 34$ | দুই দলই সমান (১৭ ও ১৭) |
| $N < 34$ | **১২ বছরের কম** বয়সীরা (১৭ জন) |

   *কেন ৩৪ গুরুত্বপূর্ণ:* দুই দল সমান হবে যখন $N - 17 = 17$, অর্থাৎ $N = 34$। এই সংখ্যাটিই ভাগরেখা (break-even point)।

**উদাহরণ**

```
N = 50 হলে : 12 বছরের কম = 17, বেশি = 33  ->  'বেশি' দলটি বড়
N = 25 হলে : 12 বছরের কম = 17, বেশি =  8  ->  'কম' দলটি বড়
```

**মনে রাখার মতো বিষয়**

- এ ধরনের প্রশ্নে সব সময় **ভাগরেখা (break-even) বের করে** তিনটি ক্ষেত্রে ভাগ করে উত্তর লিখুন — তথ্য অসম্পূর্ণ থাকলেও এটিই সবচেয়ে সম্পূর্ণ উত্তর।
- পরীক্ষায় প্রশ্ন অস্পষ্ট বা অসম্পূর্ণ মনে হলে **নিজের ধরে নেওয়া শর্তটি স্পষ্ট করে লিখে** সমাধান দিন — পরীক্ষক সেটিই দেখতে চান।

3. **In the three jars, milk and water are mixed with the ratio 1:2, 2:3, and 3:4. If all are mixed into one jar, what will be the ratio of milk and water?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 312 (ET: BIBM)]*


Answer: The final ratio of milk to water is **122 : 193**.

**The method:** choose a common jar size that divides neatly by every ratio total, convert each jar into actual quantities, then add.

**Step 1 — pick a convenient jar size**

```
ratio totals : 1+2 = 3,  2+3 = 5,  3+4 = 7
LCM(3, 5, 7) = 105       <- take each jar as 105 units
```

   Choosing the LCM keeps every quantity a whole number, which avoids fractions completely.

**Step 2 — split each jar**

| Jar | Ratio | Milk | Water |
|---|---|---|---|
| 1 | 1 : 2 | $\frac{1}{3} \times 105 = 35$ | $\frac{2}{3} \times 105 = 70$ |
| 2 | 2 : 3 | $\frac{2}{5} \times 105 = 42$ | $\frac{3}{5} \times 105 = 63$ |
| 3 | 3 : 4 | $\frac{3}{7} \times 105 = 45$ | $\frac{4}{7} \times 105 = 60$ |
| **Total** | | **122** | **193** |

**Step 3 — the combined ratio**

   $$\text{Milk} : \text{Water} = 122 : 193$$

   Check whether it reduces: $122 = 2 \times 61$ and $193$ is a prime number, so they share no common factor. The ratio is already in **lowest terms**.

**Check:** $122 + 193 = 315 = 3 \times 105$ — the total liquid equals three full jars, as it must.

**Points to note**

- **The crucial assumption:** the three jars are of **equal capacity**. The question does not say so explicitly, but it is the standard reading. If the jars had different sizes, the answer would change completely.
- **Never average the ratios.** Adding $\frac13 + \frac25 + \frac37$ and dividing by 3 only works when the jars are equal — and even then you must convert back to a ratio carefully. Converting to actual quantities first is safer and always works.
- Milk is roughly $\frac{122}{315} \approx 38.7\%$ of the mixture.
- **Where the LCM trick helps most:** any "mix several ratios" problem. Pick the LCM of the ratio totals and all fractions disappear.

4. **The amount of money held by A, B, and C satisfy A:B = 3:4 and B:C = 5:6. If A gives Tk 5,000 to B, the ratio of their amount becomes 1:2. Find the total amount of money originally held by all three.** *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

   Answer: The total amount of money originally held by A, B, and C is **Tk 88,500**.

   Step-by-Step Solution
   - **Step 1 — Combine the ratios:**
     - $A : B = 3 : 4 = (3 \times 5) : (4 \times 5) = 15 : 20$
     - $B : C = 5 : 6 = (5 \times 4) : (6 \times 4) = 20 : 24$
     - So, $A : B : C = 15 : 20 : 24$.
   - **Step 2 — Set up the equation:**
     - Let the original amounts be $A = 15x$, $B = 20x$, and $C = 24x$.
     - After A gives Tk $5,000$ to B, A has $(15x - 5000)$ and B has $(20x + 5000)$.
     - Given that their new ratio is $1 : 2$:
       $$\frac{15x - 5000}{20x + 5000} = \frac{1}{2}$$
       $$2(15x - 5000) = 20x + 5000$$
       $$30x - 10000 = 20x + 5000$$
       $$10x = 15000 \implies x = 1500$$
   - **Step 3 — Find the original total:**
     - $\text{Total} = 15x + 20x + 24x = 59x = 59 \times 1500 = \mathbf{\text{Tk } 88,500}$.

### Time & Work (2)

1. **১২ জন লোক একটি কাজ ৯ দিনে করতে পারে। একই হারে কাজ করলে ১৮ জনে কাজটি কত দিনে করতে পারবে?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*


Answer: ১৮ জন লোক কাজটি **৬ দিনে** শেষ করতে পারবে।

**মূল ধারণা — ব্যস্তানুপাত (inverse proportion)**

   লোক বাড়লে সময় কমে। কিন্তু কাজের **মোট পরিমাণ** বদলায় না। কাজকে মাপা হয় **‘লোক-দিন’ (man-days)** এককে:
   $$\text{মোট কাজ} = \text{লোকসংখ্যা} \times \text{দিন}$$

**ধাপে ধাপে সমাধান**

```
মোট কাজ = 12 জন x 9 দিন = 108 লোক-দিন

একই কাজ 18 জনে করলে :
   18 x D = 108
   D = 108 / 18 = 6 দিন
```

   সূত্র আকারে:
   $$M_1 D_1 = M_2 D_2 \implies 12 \times 9 = 18 \times D_2 \implies D_2 = \mathbf{6} \text{ দিন}$$

**অনুপাত দিয়েও দেখা যায়**

```
লোক বেড়েছে  : 12 -> 18, অর্থাৎ 3/2 গুণ
সময় কমবে    : 9 x (2/3) = 6 দিন
```

   লক্ষ্য করুন — লোকের অনুপাত ছিল $12 : 18 = 2 : 3$, আর সময়ের অনুপাত হলো তার **উল্টো** $3 : 2$, অর্থাৎ $9 : 6$।

**মনে রাখার মতো বিষয়**

- **বিস্তৃত সূত্র:** $\dfrac{M_1 D_1 H_1}{W_1} = \dfrac{M_2 D_2 H_2}{W_2}$ — যেখানে $H$ দৈনিক কর্মঘণ্টা ও $W$ কাজের পরিমাণ। প্রশ্নে ঘণ্টা বা কাজের পরিমাণ বদলালে এই রূপটি লাগবে।
- **সাধারণ ভুল:** সমানুপাতে ভেবে $\frac{18 \times 9}{12} = 13.5$ দিন লিখে ফেলা। লোক বাড়লে সময় **কমবে**, বাড়বে না — উত্তর লেখার আগে এটুকু যাচাই করে নিন।
- **একক কাজের পদ্ধতি:** ১ জনের ১ দিনের কাজ $= \frac{1}{108}$ অংশ; ১৮ জনের ১ দিনের কাজ $= \frac{18}{108} = \frac16$ অংশ; তাই পুরো কাজ শেষ হতে ৬ দিন।

2. **Pipe A can fill a tank in 10 hours and pipe B in 15 hours. Pipe C can empty the full tank in 12 hours. If all three are opened together, how long will it take to fill the tank?** *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

   Answer: It will take **12 hours** to fill the tank if all three pipes are opened together.

   Step-by-Step Solution
   - Part of the tank filled by Pipe A in $1$ hour $= \frac{1}{10}$
   - Part of the tank filled by Pipe B in $1$ hour $= \frac{1}{15}$
   - Part of the tank emptied by Pipe C in $1$ hour $= \frac{1}{12}$

   When all three pipes are open together, the net part filled in $1$ hour is:
   $$\frac{1}{10} + \frac{1}{15} - \frac{1}{12} = \frac{6 + 4 - 5}{60} = \frac{5}{60} = \frac{1}{12}$$

   Since $\frac{1}{12}$ of the tank fills in $1$ hour, the full tank will be filled in **12 hours**.

## Speed, Time, Distance & Boats (5)

1. **A boat travels 15 km upstream and 22 km downstream in 5 hr. find out the speed of the stream.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 312 (ET: BIBM)]*


Answer: The speed of the stream is **3 km/h** (and the boat's speed in still water is 8 km/h).

**The two standard formulas**

```
downstream speed = u + v   (stream helps)
upstream speed   = u - v   (stream resists)
   where u = speed of the boat in still water
         v = speed of the stream
```

**Step 1 — form the time equation**

   Time $= \dfrac{\text{distance}}{\text{speed}}$, and the two journeys together take 5 hours:
   $$\frac{15}{u-v} + \frac{22}{u+v} = 5$$

**Step 2 — solve it**

   *A note on the question:* one equation with two unknowns does not have a unique solution in general. The standard exam reading is that **both speeds are whole numbers**, and the numbers 15 and 22 have been chosen to make that work. Under that assumption, $u - v$ should divide 15 and $u + v$ should divide 22. Trying the natural pair:

```
let u - v = 5   ->  15 / 5  = 3 hours upstream
    u + v = 11  ->  22 / 11 = 2 hours downstream
    total = 3 + 2 = 5 hours      <- matches the question exactly
```

**Step 3 — recover u and v**

   $$u + v = 11, \qquad u - v = 5$$

   Adding: $2u = 16 \implies u = 8$. Subtracting: $2v = 6 \implies \mathbf{v = 3}$.

**Check:**

```
upstream speed   = 8 - 3 =  5 km/h  ->  15 km takes 3 hours
downstream speed = 8 + 3 = 11 km/h  ->  22 km takes 2 hours
total time = 5 hours                    correct
```

**Points to note**

- **The two reverse formulas** are just as important:
  $$u = \frac{\text{downstream} + \text{upstream}}{2}, \qquad v = \frac{\text{downstream} - \text{upstream}}{2}$$
  Here $u = \frac{11+5}{2} = 8$ and $v = \frac{11-5}{2} = 3$.
- **The boat must be faster than the stream** ($u > v$), otherwise it can never move upstream. Any solution with $u \le v$ must be rejected.
- The same formulas apply to an aeroplane with a tailwind or headwind.

2. **A boat covers 143 km upstream in 13 hours and the same distance downstream in 11 hours. What is the speed (in km/hr) of the boat in still (without stream) water?** *[BARC Programmer 04.08.2023 compact it 597 (ET: N/A)]*


Answer: The speed of the boat in still water is **12 km/h**.

**Step 1 — find the two journey speeds**

   $$\text{Upstream speed} = \frac{143}{13} = 11 \text{ km/h}$$
   $$\text{Downstream speed} = \frac{143}{11} = 13 \text{ km/h}$$

   *Note the pleasing design of the numbers:* $143 = 11 \times 13$, so both divisions come out whole.

**Step 2 — use the averaging formula**

   $$u = \frac{\text{downstream} + \text{upstream}}{2} = \frac{13 + 11}{2} = \mathbf{12} \text{ km/h}$$

**Why the average works**

```
downstream = u + v = 13
upstream   = u - v = 11
adding     : 2u = 24  ->  u = 12   (the stream cancels out)
subtracting:  2v =  2  ->  v =  1   (the boat cancels out)
```

**Check:** with $u = 12$ and $v = 1$ — downstream $13$ km/h covers 143 km in 11 h; upstream $11$ km/h covers 143 km in 13 h. Both match the question.

**Points to note**

- **The two formulas to memorise:**
  $$\text{Boat speed } u = \frac{D + U}{2}, \qquad \text{Stream speed } v = \frac{D - U}{2}$$
- **A shortcut when the distance is the same both ways:** speeds are inversely proportional to the times. Here the times are $13 : 11$, so the speeds are $11 : 13$ — you can read off the ratio without dividing at all.
- **Common mistake:** averaging the **times** instead of the **speeds**. Speed is not linear in time, so that gives the wrong answer.
- The **average speed for the whole round trip** is not 12 either; it is the harmonic mean $\frac{2 \times 13 \times 11}{13 + 11} = \frac{286}{24} \approx 11.92$ km/h.

3. **An aeroplane started 30 minutes later than the scheduled time from a place 1500 km away from its destination. To reach the destination at the scheduled time the pilot had to increase the speed by 250 km/h. What was the speed of the aeroplane per hour during the journey?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 559 (ET: BIBM)]*


Answer: The speed during the journey was **1000 km/h** (the usual scheduled speed being 750 km/h).

**Step 1 — name the unknown carefully**

   Let the **usual (scheduled) speed** be $x$ km/h. Because the plane left 30 minutes late, it had to fly at $(x + 250)$ km/h to arrive on time.

**Step 2 — build the equation from the lost half hour**

   The faster flight saves exactly the 30 minutes that were lost:
   $$\frac{1500}{x} - \frac{1500}{x+250} = \frac{1}{2}$$

   *Reading it:* (usual time) − (actual time) $= \frac12$ hour.

**Step 3 — clear the fractions**

   $$1500\left(\frac{(x+250) - x}{x(x+250)}\right) = \frac{1}{2}$$
   $$\frac{1500 \times 250}{x(x+250)} = \frac{1}{2}$$
   $$x(x+250) = 2 \times 375000 = 750000$$
   $$x^2 + 250x - 750000 = 0$$

**Step 4 — solve the quadratic**

   Two numbers with product $-750000$ and sum $+250$: these are $+1000$ and $-750$.
   $$(x + 1000)(x - 750) = 0 \implies x = -1000 \ \text{or} \ x = 750$$

   Speed cannot be negative, so $x = 750$ km/h.

**Step 5 — answer what was actually asked**

   The question asks for the speed **during the journey**, not the scheduled speed:
   $$x + 250 = 750 + 250 = \mathbf{1000} \text{ km/h}$$

**Check:**

```
at the usual 750 km/h : 1500 / 750  = 2.0 hours
at the actual 1000 km/h: 1500 / 1000 = 1.5 hours
time saved = 2.0 - 1.5 = 0.5 hour = 30 minutes     correct
```

**Points to note**

- **The biggest trap in this question** is stopping at 750. Read the final sentence again — it asks for the speed *during the journey*.
- **Watch the units:** 30 minutes must become $\frac12$ hour, since the distance is in km and the speed in km/h.
- **Which time is larger?** The slower (usual) speed takes longer, so it must come first in the subtraction. Reversing the order gives a negative result.

4. **নৌকার গতিবেগ ঘন্টায় ১৫কিমি ও স্রোতের গতিবেগ ঘন্টায় ৫কিমি। ৩০কিমি গিয়ে ফিরে আসতে মোট সময় কত?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 923 (ET: N/A)]*


Answer: মোট সময় লাগবে **৪.৫ ঘণ্টা** (৪ ঘণ্টা ৩০ মিনিট)।

**ধাপ ১ — দুই দিকের কার্যকর গতিবেগ**

```
স্থির পানিতে নৌকার বেগ  u = 15 কিমি/ঘণ্টা
স্রোতের বেগ            v =  5 কিমি/ঘণ্টা

অনুকূলে (downstream)  = u + v = 15 + 5 = 20 কিমি/ঘণ্টা
প্রতিকূলে (upstream)   = u - v = 15 - 5 = 10 কিমি/ঘণ্টা
```

**ধাপ ২ — প্রতিটি পথের সময়**

   $$t_1 = \frac{30}{20} = 1.5 \text{ ঘণ্টা (যাওয়ার সময়, অনুকূলে)}$$
   $$t_2 = \frac{30}{10} = 3 \text{ ঘণ্টা (ফেরার সময়, প্রতিকূলে)}$$

**ধাপ ৩ — মোট সময়**

   $$t = 1.5 + 3 = \mathbf{4.5} \text{ ঘণ্টা} = 4 \text{ ঘণ্টা } 30 \text{ মিনিট}$$

**একটি গুরুত্বপূর্ণ পর্যবেক্ষণ**

   স্রোত না থাকলে ৬০ কিমি যেতে লাগত $\frac{60}{15} = 4$ ঘণ্টা। স্রোত থাকায় লাগছে **৪.৫ ঘণ্টা** — অর্থাৎ **স্রোত সাহায্য করলেও মোট যাত্রায় সময় বেড়ে যায়**। কারণ ধীরগতির প্রতিকূল পথে বেশি সময় কাটে, আর দ্রুতগতির অনুকূল পথে সেই সময়টা পুরোপুরি পুষিয়ে ওঠে না।

**গড় গতিবেগ (হারমোনিক গড়)**

   $$\bar{s} = \frac{2 \times 20 \times 10}{20 + 10} = \frac{400}{30} = 13.33 \text{ কিমি/ঘণ্টা}$$

   লক্ষ্য করুন, এটি $\frac{20+10}{2} = 15$ নয় — **সমান দূরত্বের ক্ষেত্রে গড় গতিবেগ সরল গড় নয়, হারমোনিক গড়**। যাচাই: $\frac{60}{13.33} = 4.5$ ঘণ্টা ✔

**মনে রাখার মতো বিষয়**

- **সরাসরি সূত্র:** সমান দূরত্ব $d$ যাওয়া-আসার মোট সময় $= \dfrac{d}{u+v} + \dfrac{d}{u-v} = \dfrac{2ud}{u^2 - v^2}$। এখানে $\frac{2 \times 15 \times 30}{225-25} = \frac{900}{200} = 4.5$ ঘণ্টা।
- **সাধারণ ভুল:** দুই গতিবেগের সরল গড় (১৫) নিয়ে $\frac{60}{15} = 4$ ঘণ্টা লিখে ফেলা।
- **নৌকা স্রোতের চেয়ে ধীর হলে** ($u \le v$) প্রতিকূলে এগোনোই সম্ভব নয় — উত্তরে এটি যাচাই করে নিন।

5. **A car A starts travelling from a certain point at 8:00 AM with a speed of 60 km/h. Another car B starts from the same point in the same direction at 9:30 AM with a speed of 80 km/h. At what time will car B catch up with car A?** *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

   Answer: Car B will catch up with Car A at **2:00 PM**.

   Step-by-Step Solution
   - **Step 1 — Find the head start of Car A:**
     - Car A starts at `8:00 AM` and Car B starts at `9:30 AM`, so Car A travels alone for $1\text{ hour } 30\text{ minutes} = 1.5\text{ hours}$.
     - $\text{Distance covered by Car A} = 60\text{ km/h} \times 1.5\text{ h} = 90\text{ km}$.
   - **Step 2 — Find the relative speed:**
     - Since both cars move in the same direction, Car B closes the gap at:
       $$\text{Relative speed} = 80 - 60 = 20\text{ km/h}$$
   - **Step 3 — Find the time for Car B to catch up:**
     - $\text{Time} = \frac{\text{Gap}}{\text{Relative speed}} = \frac{90}{20} = 4.5\text{ hours} = 4\text{ hours } 30\text{ minutes}$.
   - **Step 4 — Add to Car B's start time:**
     - $9:30\text{ AM} + 4\text{ hours } 30\text{ minutes} = \mathbf{2:00\text{ PM}}$.

## Discrete Mathematics & Recurrence Relations (3)

### Recurrence Relations (1)

1. **Find a recurrence relation and give initial conditions for the number of bit strings of length n that do not have two consecutive 0s.** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 592 (ET: BUET)]*


Answer:

   $$a_n = a_{n-1} + a_{n-2} \quad \text{for } n \ge 3, \qquad a_1 = 2, \quad a_2 = 3$$

**Setting up — what are we counting?**

   Let $a_n$ = the number of bit strings of length $n$ containing **no two consecutive 0s**.

**Building the recurrence — split by the last bit**

   Every valid string of length $n$ ends in either 1 or 0, and these two cases never overlap, so we can simply add them.

```
Case 1 - the string ends in 1 :
    1  can follow anything legal, so the first n-1 bits may be
    ANY valid string of length n-1.
    [ any valid string of length n-1 ] 1     ->  a(n-1) strings

Case 2 - the string ends in 0 :
    the bit before it MUST be 1, or we would have "00".
    So the string ends in "10", and the first n-2 bits may be
    ANY valid string of length n-2.
    [ any valid string of length n-2 ] 1 0   ->  a(n-2) strings

total : a(n) = a(n-1) + a(n-2)
```

**Initial conditions — count the small cases by hand**

```
n = 1 : 0, 1                      ->  a1 = 2   (both are valid)
n = 2 : 00, 01, 10, 11            ->  "00" is invalid, so a2 = 3
```

**Checking the recurrence works**

```
a3 = a2 + a1 = 3 + 2 = 5
list : 010, 011, 101, 110, 111          <- exactly 5, correct
       (invalid ones such as 000, 001, 100 are excluded)

a4 = a3 + a2 = 5 + 3 = 8
a5 = a4 + a3 = 8 + 5 = 13
```

**Points to note**

- **This is the Fibonacci sequence**, shifted along: $a_n = F_{n+2}$ where $F = 1, 1, 2, 3, 5, 8, 13, \dots$. The values $2, 3, 5, 8, 13$ make that plain.
- **Why the initial conditions must be given:** the recurrence alone does not pin down the sequence. Two starting values are needed because each term depends on the previous **two**.
- **The method generalises.** For "no three consecutive 0s" the same reasoning gives $a_n = a_{n-1} + a_{n-2} + a_{n-3}$ (the Tribonacci recurrence), by splitting on endings 1, 10 and 100.
- **The standard technique:** classify by the **last symbol**, make the cases mutually exclusive and collectively exhaustive, then add.

### Mathematical Induction (2)

1. **(b) Using mathematical induction, show that 3^n-1 is multiple of 2 for n>=1.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 806 (ET: N/A)]*


Answer: Proved below by mathematical induction.

**What mathematical induction is** — a proof method with two parts. Think of climbing a ladder: show you can reach the **first rung** (base step), then show that from **any rung you can reach the next one** (inductive step). Together these prove you can reach every rung.

**Let $P(n)$ be the statement:** $3^n - 1$ is a multiple of 2.

**Step 1 — Base case ($n = 1$)**

   $$3^1 - 1 = 2 = 2 \times 1$$

   This is a multiple of 2, so $P(1)$ is **true**.

**Step 2 — Inductive hypothesis**

   Assume $P(k)$ is true for some integer $k \ge 1$. That is, for some integer $m$:
   $$3^k - 1 = 2m \implies 3^k = 2m + 1$$

**Step 3 — Inductive step: prove $P(k+1)$**

   $$3^{k+1} - 1 = 3 \cdot 3^k - 1$$
   $$= 3(2m + 1) - 1 \qquad \text{[substituting the hypothesis]}$$
   $$= 6m + 3 - 1 = 6m + 2$$
   $$= 2(3m + 1)$$

   Since $3m + 1$ is an integer, $3^{k+1} - 1$ is a multiple of 2. So $P(k) \Rightarrow P(k+1)$.

**Step 4 — Conclusion**

   $P(1)$ is true, and $P(k)$ implies $P(k+1)$ for every $k \ge 1$. By the **principle of mathematical induction**, $3^n - 1$ is a multiple of 2 for all integers $n \ge 1$. **(Proved)**

**Numerical check**

```
n :  1    2    3    4     5
3^n - 1 :  2    8   26   80   242
/ 2     :  1    4   13   40   121      <- all whole numbers
```

**Points to note**

- **Why it is true in plain language:** $3^n$ is always **odd** (odd × odd = odd), so $3^n - 1$ is always **even**.
- **Do not skip the base case.** Without it, the chain has nothing to start from, and false statements can "prove" themselves.
- The hypothesis must be **used** somewhere in the inductive step — if it is not, the proof is not really an induction.
- **The same pattern works for** "$a^n - 1$ is a multiple of $a - 1$", which is the general form of this result.

2. **Proved that $1+2+3+4+\dots\dots\dots\dots+n = \frac{n(n+1)}{2}$** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1121 (ET: BUET)]*


Answer: Proved below by mathematical induction.

**Let $P(n)$ be the statement:** $1 + 2 + 3 + \dots + n = \dfrac{n(n+1)}{2}$.

**Step 1 — Base case ($n = 1$)**

   $$\text{LHS} = 1, \qquad \text{RHS} = \frac{1(1+1)}{2} = \frac{2}{2} = 1$$

   LHS = RHS, so $P(1)$ is **true**.

**Step 2 — Inductive hypothesis**

   Assume $P(k)$ holds for some integer $k \ge 1$:
   $$1 + 2 + \dots + k = \frac{k(k+1)}{2}$$

**Step 3 — Inductive step: prove $P(k+1)$**

   We must show that $1 + 2 + \dots + k + (k+1) = \dfrac{(k+1)(k+2)}{2}$.

   $$\text{LHS} = \underbrace{(1 + 2 + \dots + k)}_{\text{use the hypothesis}} + (k+1)$$
   $$= \frac{k(k+1)}{2} + (k+1)$$
   $$= (k+1)\left(\frac{k}{2} + 1\right) \qquad \text{[taking } (k+1) \text{ common]}$$
   $$= (k+1) \cdot \frac{k+2}{2}$$
   $$= \frac{(k+1)\big((k+1)+1\big)}{2} = \text{RHS}$$

   So $P(k) \Rightarrow P(k+1)$.

**Step 4 — Conclusion**

   By the principle of mathematical induction, $1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$ for all integers $n \ge 1$. **(Proved)**

**Numerical check**

```
n = 5  : 1+2+3+4+5 = 15     formula : 5 x 6 / 2 = 15
n = 10 : 1+...+10  = 55     formula : 10 x 11 / 2 = 55
n = 100: formula   : 100 x 101 / 2 = 5050
```

**The famous non-inductive proof (Gauss's pairing trick)**

```
S       =  1  +  2  +  3  + ... + (n-1) + n
S       =  n  + (n-1) + (n-2) + ... +  2  + 1     (written backwards)
-------------------------------------------------- add the two lines
2S      = (n+1) + (n+1) + ... + (n+1)    [n terms]
2S      = n(n+1)
S       = n(n+1)/2
```

**Points to note**

- **Induction verifies a formula; it does not discover it.** Gauss's pairing argument shows *why* the formula looks the way it does.
- **The crucial move in the inductive step** is taking $(k+1)$ as a common factor. Expanding everything instead also works but is messier.
- **Related formulas worth memorising:** $\sum n^2 = \dfrac{n(n+1)(2n+1)}{6}$ and $\sum n^3 = \left[\dfrac{n(n+1)}{2}\right]^2$ — note that the sum of cubes is the square of the sum of the first $n$ numbers.

## Analytical Ability & Logical Reasoning (3)

1. **A, B, C, D, E, F, G are sitting in a circular arrangement. Each of them wears caps of either red, blue, or green color. Conditions are (i) D sits two seats right of A. A is wearing green cap (ii) C sits two seats left of B. C is wearing blue cap (iii) E sits in between F and G. E is wearing red cap (iv) No two person sitting next to each other can have same color cap Find the cap color of everyone.** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 402 (ET: BUET)]*


Answer: One consistent solution is **A – Green, B – Blue, C – Blue, D – Red, E – Red, F – Green, G – Blue.**

**Step 1 — fix the seating**

   Seven people sit in a circle. Place A at seat 1 and number the seats clockwise.

```
          seat 1 : A    (Green, given)
          seat 2 : C    (Blue, given)
          seat 3 : D    (two seats right of A)
          seat 4 : B    (C is two seats left of B)
          seat 5 : F
          seat 6 : E    (Red, given - E sits between F and G)
          seat 7 : G

                      1 A
                 7 G       2 C
               6 E           3 D
                  5 F     4 B
```

- *D two seats right of A*: from seat 1, moving clockwise, seat 3. ✔
- *C two seats left of B*: with B at seat 4, two seats anticlockwise is seat 2 — which is C. ✔
- *E between F and G*: seats 5, 6, 7 are consecutive, so F–E–G works with E in the middle. ✔

**Step 2 — colour the caps, using the rule that neighbours differ**

```
G (seat 7) : neighbours are E = Red and A = Green   ->  G must be BLUE   (forced)
F (seat 5) : neighbour E = Red                      ->  F is Green or Blue
D (seat 3) : neighbour C = Blue                     ->  D is Red or Green
B (seat 4) : sits between D and F                   ->  must differ from both
```

   Taking the standard assignment **D = Red, B = Blue, F = Green**:

| Person | Seat | Cap |
|---|---|---|
| **A** | 1 | **Green** |
| **C** | 2 | **Blue** |
| **D** | 3 | **Red** |
| **B** | 4 | **Blue** |
| **F** | 5 | **Green** |
| **E** | 6 | **Red** |
| **G** | 7 | **Blue** |

**Check every adjacent pair around the circle:**

```
A-C  : Green - Blue    different
C-D  : Blue  - Red     different
D-B  : Red   - Blue    different
B-F  : Blue  - Green   different
F-E  : Green - Red     different
E-G  : Red   - Blue    different
G-A  : Blue  - Green   different   (closes the circle)
```

**An honest note on uniqueness**

   The seating is forced by the three position clues, and **G = Blue is forced** by its two coloured neighbours. However, the remaining three caps (B, D, F) are **not uniquely determined** by the clues as printed — for example D = Red, B = Green, F = Blue also satisfies every stated condition. The table above is the standard expected answer; a complete puzzle would need one more clue to pin the rest down.

**Points to note**

- **Fix the positions first, colours second.** Trying both at once is how these puzzles become confusing.
- **Start colouring where the choice is forced** — here, the seat with two already-coloured neighbours (G).
- A circle with an **odd** number of seats cannot be coloured with only two colours, which is exactly why three colours are needed here.

2. **Explain knight knave problem.** *[Teletalk Assistant Manager (IT) 2023 compact it 465 (ET: N/A)]*


Answer: The **Knights and Knaves** puzzle is a classic family of logic problems invented by the logician **Raymond Smullyan**. Everyone on the island belongs to one of two types:

- **Knight** — always tells the **truth**. Every statement a knight makes is true.
- **Knave** — always **lies**. Every statement a knave makes is false.

   You meet some inhabitants, hear their statements, and must work out who is which.

**The key logical idea**

   If person $P$ makes statement $S$, then
   $$\mathbf{P \text{ is a knight} \leftrightarrow S \text{ is true}}$$

   A **biconditional**, not an implication. This single formula captures both types at once: if $P$ is a knight, $S$ is true; if $P$ is a knave, $S$ is false.

**How to solve one — assume, then test for contradiction**

```
Step 1 : pick a speaker and ASSUME they are a knight
Step 2 : then their statement must be TRUE - follow the consequences
Step 3 : if a contradiction appears, the assumption was wrong,
         so the speaker is a knave
Step 4 : repeat until every person is identified, and verify
         the final assignment against ALL the statements
```

**Worked example 1**

   *A says: "At least one of us is a knave."*

```
Assume A is a KNAVE  ->  the statement must be FALSE
                     ->  "at least one is a knave" is false
                     ->  nobody is a knave
                     ->  but we assumed A is a knave     CONTRADICTION

So A is a KNIGHT  ->  the statement is TRUE
                  ->  at least one is a knave
                  ->  since A is a knight, it must be B
Answer : A = Knight, B = Knave
```

**Worked example 2**

   *A says: "I am a knave."*

```
If A is a knight : the statement is true, so A is a knave   CONTRADICTION
If A is a knave  : the statement is false, so A is not a knave  CONTRADICTION
```

   No consistent answer exists — this is a **paradox**, and it shows that **no inhabitant can ever say "I am a knave."** Conversely, **every inhabitant will say "I am a knight"**, so that question is useless.

**Points to note**

- **Why it appears in IT exams:** it is a direct exercise in **propositional logic** — translate English into $\land$, $\lor$, $\neg$, $\to$, $\leftrightarrow$, then test every truth assignment, exactly like filling a truth table.
- **Check the final answer against every statement**, not just the one you used. A partial check can hide an inconsistency.
- **Variants** add a third type, the **Spy** (or Normal), who may either lie or tell the truth. The same assume-and-test method still works, but there are more cases.

3. **Suppose You've [1-9] ordering number, put the appropriate number below this figure such as each side have 17 up.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1174 (ET: N/A)]*


Answer: Place **1, 2, 3 at the three corners** and the remaining numbers along the sides as shown — every side then adds to **17**.

**Step 1 — why the corners must be 1, 2 and 3**

   Each side has 4 numbers, and the two end numbers of each side are **corners shared by two sides**. So when the three side-totals are added, the corner numbers get counted **twice**:

```
sum of the three sides   = 3 x 17 = 51
sum of 1 to 9            = 9 x 10 / 2 = 45
extra, from double-counting the corners = 51 - 45 = 6

therefore  corner1 + corner2 + corner3 = 6
```

   The only three distinct numbers from 1–9 adding to 6 are **{1, 2, 3}**. The corners are forced.

**Step 2 — fill the sides with the remaining numbers {4, 5, 6, 7, 8, 9}**

   Each side needs its two middle numbers to make up $17 - (\text{its two corners})$:

| Side | Corners | Corners total | Middles must total | Middle pair |
|---|---|---|---|---|
| 1 | 1 and 2 | 3 | $17 - 3 = 14$ | **5, 9** |
| 2 | 2 and 3 | 5 | $17 - 5 = 12$ | **4, 8** |
| 3 | 3 and 1 | 4 | $17 - 4 = 13$ | **6, 7** |

   All six remaining numbers are used exactly once — 5, 9, 4, 8, 6, 7. ✔

**The finished triangle**

```
                 1
               /   \
             5       6
           /           \
         9               7
       /                   \
      2 ----- 4 ----- 8 ----- 3

  side A (left)   : 1 + 5 + 9 + 2 = 17
  side B (bottom) : 2 + 4 + 8 + 3 = 17
  side C (right)  : 3 + 7 + 6 + 1 = 17
```

**Check:** all nine numbers 1–9 appear exactly once, and all three sides total 17.

**Points to note**

- **The general formula:** for numbers 1–9 on a triangle with side-total $S$,
  $$\text{sum of corners} = 3S - 45$$
  Possible side-totals are **17, 19, 20, 21, 22 and 23** — $S = 17$ gives corners summing to 6, and $S = 23$ gives 24 (corners 7, 8, 9).
- **The strategy to remember:** find the **double-counted** elements first. The same trick solves magic squares, magic stars and similar puzzles.
- Rotations and reflections of this triangle count as the same solution.

## Calculus & Integration (2)

1. **(a)** $\int_0^2 (2x^2+3x)dx$ *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1324 (ET: DU)]*


Answer: $\displaystyle\int_0^2 (2x^2 + 3x)\,dx = \mathbf{\dfrac{34}{3}} = 11\dfrac{1}{3} \approx 11.33$.

**The rule being used — the power rule for integration**

   $$\int x^n\,dx = \frac{x^{n+1}}{n+1} + C \quad (n \neq -1)$$

   *In words:* raise the power by one, then divide by the new power.

**Step 1 — find the antiderivative**

   $$\int (2x^2 + 3x)\,dx = 2 \cdot \frac{x^3}{3} + 3 \cdot \frac{x^2}{2} = \frac{2x^3}{3} + \frac{3x^2}{2}$$

   (For a **definite** integral the constant $C$ is not needed — it cancels when the limits are subtracted.)

**Step 2 — apply the limits (the Fundamental Theorem of Calculus)**

   $$\int_a^b f(x)\,dx = F(b) - F(a)$$

   $$\left[\frac{2x^3}{3} + \frac{3x^2}{2}\right]_0^2 = \left(\frac{2 \cdot 8}{3} + \frac{3 \cdot 4}{2}\right) - \left(0 + 0\right)$$
   $$= \frac{16}{3} + 6 = \frac{16 + 18}{3} = \mathbf{\frac{34}{3}}$$

**Step 3 — split the check term by term**

```
integral of 2x^2 from 0 to 2 : [2x^3 / 3]  = 16/3 = 5.333
integral of 3x   from 0 to 2 : [3x^2 / 2]  = 12/2 = 6.000
                                      total = 11.333 = 34/3
```

**What the answer means geometrically:** $\frac{34}{3}$ is the **area** under the curve $y = 2x^2 + 3x$ between $x = 0$ and $x = 2$. A rough sanity check: the curve runs from $y = 0$ at $x=0$ to $y = 14$ at $x=2$, so the area must be well under the bounding rectangle $2 \times 14 = 28$ — and 11.33 fits comfortably.

**Points to note**

- **Integrate term by term.** $\int (f + g) = \int f + \int g$, and constants can be pulled outside.
- **Always substitute the upper limit first**, then subtract the lower — reversing the order flips the sign.
- **Common mistake:** writing $\int 2x^2 dx = \frac{2x^3}{2}$ instead of $\frac{2x^3}{3}$. The division is by the **new** power.

2. **Solve the problem: \int e^x \cos x\,dx** *[BREB Assistant General Manager (IT) 2021 compact it 935 (ET: N/A)]*


Answer: $\displaystyle\int e^x \cos x\,dx = \mathbf{\dfrac{e^x}{2}(\sin x + \cos x) + C}$.

**Why this one is special:** integration by parts normally makes the integral simpler. Here it does not — but applying it **twice** brings the original integral back, and we can then solve for it algebraically. This is the classic "loop" or "boomerang" technique.

**The formula**

   $$\int u\,dv = uv - \int v\,du$$

**Step 1 — first integration by parts**

   Let $I = \displaystyle\int e^x \cos x\,dx$. Take $u = \cos x$ and $dv = e^x dx$, so $du = -\sin x\,dx$ and $v = e^x$.

   $$I = e^x\cos x - \int e^x(-\sin x)\,dx = e^x\cos x + \int e^x \sin x\,dx$$

**Step 2 — second integration by parts on the new integral**

   For $\displaystyle\int e^x \sin x\,dx$, take $u = \sin x$ and $dv = e^x dx$, so $du = \cos x\,dx$ and $v = e^x$.

   $$\int e^x \sin x\,dx = e^x \sin x - \int e^x \cos x\,dx = e^x\sin x - I$$

**Step 3 — substitute back and solve for I**

   $$I = e^x\cos x + \big(e^x\sin x - I\big)$$
   $$I + I = e^x(\cos x + \sin x)$$
   $$2I = e^x(\sin x + \cos x)$$
   $$\mathbf{I = \frac{e^x}{2}(\sin x + \cos x) + C}$$

**Verification — differentiate the answer and we must get back $e^x\cos x$:**

```
d/dx [ (e^x / 2)(sin x + cos x) ]
   = (1/2) [ e^x (sin x + cos x) + e^x (cos x - sin x) ]      (product rule)
   = (1/2) e^x [ sin x + cos x + cos x - sin x ]
   = (1/2) e^x [ 2 cos x ]
   = e^x cos x                                   <- matches the integrand
```

**Points to note**

- **Keep $u$ and $dv$ consistent.** Both times $dv = e^x dx$ was chosen. Swapping the roles in the second step simply undoes the first step and returns $I = I$, which proves nothing.
- **The companion result:** $\displaystyle\int e^x\sin x\,dx = \frac{e^x}{2}(\sin x - \cos x) + C$.
- **General formula:** $\displaystyle\int e^{ax}\cos bx\,dx = \dfrac{e^{ax}(a\cos bx + b\sin bx)}{a^2+b^2} + C$. With $a = b = 1$ this gives $\frac{e^x(\cos x + \sin x)}{2}$ — the same answer.
- **LIATE order** for choosing $u$ — Logarithmic, Inverse trig, Algebraic, Trigonometric, Exponential. Here trigonometric beats exponential, so $u = \cos x$.

## Comprehensive Math Problems (2)

1. **৫ টা ম্যাথ সংক্রান্ত প্রশ্নাবলি।** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 405 (ET: N/A)]*


Answer: *প্রশ্নপত্রে কেবল লেখা আছে “৫টা ম্যাথ সংক্রান্ত প্রশ্নাবলি” — আলাদা প্রশ্নগুলো সংগ্রহ করা যায়নি। তাই এই পরীক্ষায় যে পাঁচটি ক্ষেত্র থেকে প্রশ্ন আসে, সেগুলোর মূল সূত্র ও একটি করে **কার্যকর উদাহরণ** নিচে দেওয়া হলো।*

**১. পাটিগণিত — শতকরা, লাভ-ক্ষতি ও সুদ**

   $$\text{লাভ}\% = \frac{SP - CP}{CP} \times 100, \qquad SI = \frac{Pnr}{100}, \qquad A = P\left(1+\frac{r}{100}\right)^n$$

```
উদাহরণ : 800 টাকায় কিনে 1000 টাকায় বিক্রি করলে লাভ কত শতাংশ?
   লাভ = 1000 - 800 = 200
   লাভ% = (200 / 800) x 100 = 25%
```

**২. সময়, কাজ ও গতিবেগ**

   $$M_1 D_1 = M_2 D_2, \qquad d = v \times t, \qquad \text{একত্রে সময়} = \frac{xy}{x+y}$$

```
উদাহরণ : A একা 12 দিনে, B একা 6 দিনে কাজটি করে। একসঙ্গে কত দিনে?
   = (12 x 6) / (12 + 6) = 72 / 18 = 4 দিন
```

**৩. বীজগণিত ও সেট**

   $$(a+b)^2 = a^2 + 2ab + b^2, \qquad n(A \cup B) = n(A) + n(B) - n(A \cap B)$$

```
উদাহরণ : 60 জনের মধ্যে 35 জন চা, 30 জন কফি, 15 জন দুটোই পছন্দ করে।
         কেউই পছন্দ করে না এমন কতজন?
   অন্তত একটি = 35 + 30 - 15 = 50
   কেউই নয়    = 60 - 50 = 10 জন
```

**৪. জ্যামিতি ও পরিমিতি**

   $$a^2+b^2=c^2, \qquad \text{ত্রিভুজ} = \tfrac12 bh, \qquad \text{বৃত্ত} = \pi r^2, \qquad \text{সিলিন্ডার} = \pi r^2 h$$

```
উদাহরণ : 7 সেমি ব্যাসার্ধের বৃত্তের ক্ষেত্রফল
   = (22/7) x 7 x 7 = 154 বর্গ সেমি
```

**৫. বিন্যাস, সমাবেশ ও সম্ভাবনা**

   $$^nP_r = \frac{n!}{(n-r)!}, \qquad ^nC_r = \frac{n!}{r!(n-r)!}, \qquad P(E) = \frac{n(E)}{n(S)}$$

```
উদাহরণ : 8 জন থেকে 3 সদস্যের কমিটি কত উপায়ে গঠন করা যায়?
   = C(8,3) = (8 x 7 x 6) / (3 x 2 x 1) = 56 উপায়ে
```

**পরীক্ষায় কাজে লাগার পরামর্শ**

- **প্রতিটি ধাপ লিখুন** — লিখিত পরীক্ষায় শুধু চূড়ান্ত উত্তরে পূর্ণ নম্বর পাওয়া যায় না; সূত্র, মান বসানো ও হিসাব — সবকিছুতেই আলাদা নম্বর থাকে।
- **একক লিখতে ভুলবেন না** (টাকা, কিমি/ঘণ্টা, বর্গ সেমি)।
- শেষে **‘উত্তর:’** লিখে ফলটি আলাদা করে দিন, এবং সময় থাকলে সংখ্যাটি প্রশ্নের শর্তে বসিয়ে যাচাই করে নিন।

2. **Math: 3 \times 5 = 15 Marks** *[BSEC Assistant Director (MIS) 2021 compact it 938 (ET: IBA)]*


Answer: *প্রশ্নপত্রে কেবল “Math: 3 × 5 = 15 Marks” লেখা আছে — তিনটি আলাদা সমস্যার পাঠ সংগ্রহ করা যায়নি। এই ধরনের ১৫ নম্বরের গণিত অংশে যে তিনটি বিষয় সবচেয়ে বেশি আসে, সেগুলো পূর্ণ সমাধানসহ নিচে দেওয়া হলো।*

**১. সময় ও কাজ (Time & Work)**

   $A$ একা $x$ দিনে এবং $B$ একা $y$ দিনে কাজটি শেষ করলে, একসঙ্গে লাগবে:
   $$\frac{xy}{x+y} \text{ দিন}$$

```
উদাহরণ : A একা 15 দিনে, B একা 10 দিনে কাজটি করতে পারে।
          একসঙ্গে কত দিনে শেষ করবে?

   A এর 1 দিনের কাজ = 1/15 অংশ
   B এর 1 দিনের কাজ = 1/10 অংশ
   একসঙ্গে 1 দিনের কাজ = 1/15 + 1/10 = (2 + 3)/30 = 5/30 = 1/6 অংশ
   সম্পূর্ণ কাজ শেষ হবে = 6 দিনে
   সূত্রে যাচাই : (15 x 10) / (15 + 10) = 150 / 25 = 6 দিন
```

**২. লাভ-ক্ষতি ও বাট্টা (Profit, Loss & Discount)**

   $$SP = CP\left(1 + \frac{\text{লাভ}\%}{100}\right), \qquad SP = MP\left(1 - \frac{\text{বাট্টা}\%}{100}\right)$$

```
উদাহরণ : ধার্যমূল্য 1200 টাকা, 20% বাট্টা দিয়ে বিক্রি করে 25% লাভ হলো।
          ক্রয়মূল্য কত?

   বিক্রয়মূল্য = 1200 x (1 - 0.20) = 1200 x 0.80 = 960 টাকা
   25% লাভে বিক্রয়মূল্য = CP x 1.25
   সুতরাং  CP = 960 / 1.25 = 768 টাকা
   যাচাই : 768 x 1.25 = 960 টাকা
```

**৩. মিশ্রণ ও গড় (Mixture & Alligation)**

   $$\frac{Q_A}{Q_B} = \frac{P_B - P_m}{P_m - P_A}$$

```
উদাহরণ : 60 টাকা কেজি ও 90 টাকা কেজি দরের চাল কী অনুপাতে মেশালে
          মিশ্রণের দাম কেজিপ্রতি 70 টাকা হবে?

              60                      90
                 \                  /
                      \    70    /
              (90 - 70) = 20  :  (70 - 60) = 10
   অনুপাত = 20 : 10 = 2 : 1

   যাচাই (2 কেজি + 1 কেজি = 3 কেজি) :
      মোট দাম = 2 x 60 + 1 x 90 = 210 টাকা
      কেজিপ্রতি = 210 / 3 = 70 টাকা
```

**মনে রাখার মতো বিষয়**

- প্রতিটি সমস্যার জন্য **৫ নম্বর** বরাদ্দ মানে পরীক্ষক ধাপে ধাপে সমাধান দেখতে চান — সূত্র, মান বসানো, হিসাব ও উত্তর।
- **সময় বণ্টন:** ১৫ নম্বরের জন্য সাধারণত ১৫–২০ মিনিট; একটি প্রশ্নে আটকে গেলে পরেরটিতে চলে যান।
- **যাচাই করুন:** উত্তরটি প্রশ্নের শর্তে ফিরিয়ে বসিয়ে মিলিয়ে নিলে বড় ভুল ধরা পড়ে যায়।

## Numerical Methods & Root Finding (2)

1. **Determine the root of the given equation x^2 - 3 = 0 for x \in [1, 2]** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 458 (ET: BUET)]*


Answer: The root is $x \approx \mathbf{1.732}$, that is $\sqrt{3}$.

**Step 1 — confirm a root exists in [1, 2]**

   Let $f(x) = x^2 - 3$.
   $$f(1) = 1 - 3 = -2 < 0, \qquad f(2) = 4 - 3 = 1 > 0$$

   Since $f$ is continuous and $f(1)\cdot f(2) < 0$, the **Intermediate Value Theorem** guarantees at least one root in $[1, 2]$.

**Step 2 — the Bisection Method**

   Repeatedly halve the interval, always keeping the half where the sign changes.

```
iter  a         b         c=(a+b)/2   f(c)        new interval
 1    1.000000  2.000000  1.500000    -0.750000   [1.5,      2.0     ]
 2    1.500000  2.000000  1.750000    +0.062500   [1.5,      1.75    ]
 3    1.500000  1.750000  1.625000    -0.359375   [1.625,    1.75    ]
 4    1.625000  1.750000  1.687500    -0.152344   [1.6875,   1.75    ]
 5    1.687500  1.750000  1.718750    -0.045898   [1.71875,  1.75    ]
 6    1.718750  1.750000  1.734375    +0.008057   [1.71875,  1.734375]

after 6 iterations : x = 1.734375   (true value 1.7320508)
```

   Each step **halves** the error, so the error after $n$ steps is at most $\dfrac{b-a}{2^n} = \dfrac{1}{2^n}$.

**Step 3 — Newton-Raphson, which converges much faster**

   $$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)} = x_n - \frac{x_n^2-3}{2x_n} = \frac{x_n^2+3}{2x_n}$$

```
x0 = 1.5
x1 = (2.25 + 3) / 3.0      = 1.750000
x2 = (3.0625 + 3) / 3.5    = 1.732143
x3 = (3.000319 + 3)/3.464286 = 1.7320508   <- correct to 7 decimal places
```

   Three iterations beat twenty bisection steps. Newton-Raphson **roughly doubles the number of correct digits each step** (quadratic convergence), while bisection gains only about one **bit** per step.

**Step 4 — check the answer**

   $$1.7320508^2 = 2.99999997 \approx 3 \quad \checkmark$$

**Points to note**

- **Bisection:** always converges if the starting signs are opposite, but it is slow. It needs no derivative.
- **Newton-Raphson:** very fast, but it needs $f'(x)$, needs a good starting guess, and fails if $f'(x_n) = 0$ or if it wanders away from the root.
- **The other root** is $x = -\sqrt3 \approx -1.732$, which lies outside the given interval $[1, 2]$.
- This iteration $x_{n+1} = \frac{x_n^2 + a}{2x_n}$ is the classical **Babylonian method** for computing square roots.

2. **(ক) কোন একটি সমীকরণের মূল নির্ণয়ের জন্য নিউমেরিক্যাল এনালাইসিসে ব্যবহৃত বিভিন্ন পদ্ধতির নাম লিখুন এবং বাইসেকশান পদ্ধতি ব্যবহার করে সমীকরণটির মূল নির্ণয়ের পদ্ধতি ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1073 (ET: N/A)]*


Answer:

**মূল নির্ণয়ের প্রধান নিউমেরিক্যাল পদ্ধতিসমূহ**

| পদ্ধতি | ভিত্তি | সূত্র | বৈশিষ্ট্য |
|---|---|---|---|
| **বাইসেকশন (Bisection)** | ব্র্যাকেটিং | $c = \frac{a+b}{2}$ | ধীর কিন্তু **নিশ্চিত** |
| **রেগুলা-ফলসি (False Position)** | ব্র্যাকেটিং | $c = \frac{af(b)-bf(a)}{f(b)-f(a)}$ | বাইসেকশনের চেয়ে দ্রুত |
| **নিউটন-র‌্যাফসন** | ওপেন | $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$ | সবচেয়ে দ্রুত; অন্তরজ লাগে |
| **সেক্যান্ট (Secant)** | ওপেন | $x_{n+1} = x_n - f(x_n)\frac{x_n-x_{n-1}}{f(x_n)-f(x_{n-1})}$ | অন্তরজ লাগে না |
| **ফিক্সড পয়েন্ট ইটারেশন** | ওপেন | $x_{n+1} = g(x_n)$ | সরল, তবে অভিসৃতির শর্ত আছে |

**বাইসেকশন পদ্ধতির কার্যপ্রণালী**

   **মূলনীতি — মধ্যবর্তী মান উপপাদ্য (Intermediate Value Theorem):** $f(x)$ যদি $[a, b]$ ব্যবধিতে অবিচ্ছিন্ন হয় এবং $f(a) \cdot f(b) < 0$ হয় (অর্থাৎ দুই প্রান্তে চিহ্ন বিপরীত), তবে $a$ ও $b$-এর মাঝে অন্তত একটি মূল অবশ্যই আছে।

```
ধাপ 1 : a ও b এমনভাবে বাছুন যেন f(a) x f(b) < 0 হয়
ধাপ 2 : মধ্যবিন্দু নির্ণয় করুন  c = (a + b) / 2
ধাপ 3 : f(c) নির্ণয় করে সিদ্ধান্ত নিন -
          f(c) = 0            ->  c-ই নির্ণেয় মূল, কাজ শেষ
          f(a) x f(c) < 0     ->  মূল আছে [a, c] এ  ->  b = c
          f(c) x f(b) < 0     ->  মূল আছে [c, b] এ  ->  a = c
ধাপ 4 : |b - a| < epsilon (কাঙ্ক্ষিত নির্ভুলতা) না হওয়া পর্যন্ত
          ধাপ 2 ও 3 পুনরাবৃত্তি করুন
```

**উদাহরণ — $f(x) = x^3 - x - 1$, ব্যবধি $[1, 2]$**

```
f(1) = 1 - 1 - 1 = -1 < 0
f(2) = 8 - 2 - 1 =  5 > 0     ->  মূল আছে [1, 2] এ

iter   a        b        c        f(c)       নতুন ব্যবধি
 1     1.0000   2.0000   1.5000   +0.8750    [1.0000, 1.5000]
 2     1.0000   1.5000   1.2500   -0.2969    [1.2500, 1.5000]
 3     1.2500   1.5000   1.3750   +0.2246    [1.2500, 1.3750]
 4     1.2500   1.3750   1.3125   -0.0515    [1.3125, 1.3750]
 5     1.3125   1.3750   1.3438   +0.0826    [1.3125, 1.3438]

প্রকৃত মূল ~ 1.3247  (ধাপ বাড়ালে আরও কাছে যাবে)
```

**ত্রুটির হিসাব**

   প্রতি ধাপে ব্যবধি ঠিক **অর্ধেক** হয়, তাই $n$ ধাপ পরে সর্বোচ্চ ত্রুটি:
   $$E_n \le \frac{b-a}{2^n}$$

   অর্থাৎ $\epsilon$ নির্ভুলতা পেতে প্রয়োজনীয় ধাপসংখ্যা $n \ge \log_2\left(\frac{b-a}{\epsilon}\right)$।

**সুবিধা ও অসুবিধা**

| সুবিধা | অসুবিধা |
|---|---|
| অভিসৃতি **সব সময় নিশ্চিত** | **ধীরগতি** — প্রতি ধাপে মাত্র ১ বিট নির্ভুলতা |
| অন্তরজ $f'(x)$ লাগে না | প্রারম্ভিক ব্র্যাকেট $[a,b]$ খুঁজে বের করতে হয় |
| ত্রুটির সীমা আগেই জানা যায় | জোড় ঘাতের (double) মূল ধরতে পারে না, কারণ সেখানে চিহ্ন বদলায় না |
| বাস্তবায়ন খুব সহজ | একাধিক মূল থাকলে কোনটি পাবে তা অনিশ্চিত |

**মনে রাখার মতো বিষয়**

- **ব্র্যাকেটিং বনাম ওপেন পদ্ধতি:** বাইসেকশন ও রেগুলা-ফলসি মূলকে দুই প্রান্তে ঘিরে রাখে, তাই সব সময় কাজ করে; নিউটন-র‌্যাফসন ও সেক্যান্ট দ্রুত, কিন্তু ব্যর্থ হতে পারে।
- বাস্তব সফটওয়্যারে প্রায়ই **হাইব্রিড** পদ্ধতি (যেমন ব্রেন্টের পদ্ধতি) ব্যবহার করা হয় — নিউটনের গতি ও বাইসেকশনের নিশ্চয়তা একসঙ্গে পেতে।
- $f(a) \cdot f(b) > 0$ হলে ওই ব্যবধিতে **জোড় সংখ্যক** (সম্ভবত শূন্যটি) মূল আছে — বাইসেকশন তখন প্রয়োগই করা যাবে না।
