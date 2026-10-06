# Digital Logic — Short Suggestion (Bangladesh Bank AD)

Extracted from `hand-note/dld.md` — only the topics from Sir's short suggestion list. Counts are written as **(MCQ count, Written count)**.

## Topics

1. Logic Gates (AND, OR, NOT, NAND, NOR, XOR, XNOR) & Universal Gates (15, 34)
2. Boolean Algebra, Laws & De Morgan's Theorem (4, 19)
3. Sequential Circuits (Latches, Flip-Flops, Counters) (6, 18)
4. Combinational Circuits (Half/Full Adder, Multiplexer, Decoder, Encoder) (2, 23)

---

## Logic Gates (AND, OR, NOT, NAND, NOR, XOR, XNOR) & Universal Gates (15, 34)

### What is a logic gate?
- A **logic gate** is a digital circuit with one or more binary inputs and **one** binary output, following a fixed rule. Gates are the building blocks of every digital circuit — flip-flops, counters, and even whole processors.
- Gates are based on **Boolean algebra**; HIGH voltage = 1, LOW voltage = 0 (positive logic).
- Analogy: a gate is like a door with a rule. AND door opens only if **both** keys are turned; OR door opens if **any** key is turned; NOT door does the opposite of what you ask.
- Logic gates are found in phones, laptops, tablets and memory devices (GfG).

```mermaid
flowchart TD
    A["Logic Gates"] --> B["Basic: AND, OR, NOT"]
    A --> C["Derived: NAND, NOR"]
    A --> D["Comparison: XOR, XNOR"]
    C --> E["Universal: build ANY gate"]
```

### Why binary logic is used in digital systems
- Only **two states** (ON/OFF, HIGH/LOW) → easy to build with transistors used as switches.
- Two widely separated levels → strong **noise immunity**, reliable.
- Simple, cheap, fast circuits; Boolean algebra gives a complete mathematics to design and simplify them.
- Binary circuit elements have **two stable states**.

### The seven common gates
| Gate | Rule | Boolean form | Inputs |
|---|---|---|---|
| AND | Output 1 only if **all** inputs are 1 | X = A·B | 2 or more |
| OR | Output 1 if **any** input is 1 | X = A+B | 2 or more |
| NOT | Inverts the single input | Y = A' | exactly 1 |
| NAND | Opposite of AND — 0 only if **all** inputs are 1 | X = (A·B)' | 2 or more |
| NOR | Opposite of OR — 1 only if **all** inputs are 0 | X = (A+B)' | 2 or more |
| XOR | 1 only when inputs are **different** | X = A'B + AB' = A ⊕ B | 2 (GfG) |
| XNOR | 1 only when inputs are the **same** | Y = AB + A'B' = (A ⊕ B)' | 2 (GfG) |

- **Basic gates** = AND, OR, NOT (every Boolean function can be built from these three).
- NOT is also called an **inverter**; XOR does **modulo-2 addition**; XNOR is the **equivalence gate** (tests if two variables are equal) (GfG).

#### Master truth table (2 inputs)
| A | B | AND | OR | NAND | NOR | XOR | XNOR |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

NOT: A = 0 → 1, A = 1 → 0.

#### "Dominating input" rules (fast MCQ answers)
| Gate | One input decides the output when it is… | Output then |
|---|---|---|
| AND | 0 | 0 |
| NAND | 0 | **1** (so a 3-input NAND with any input 0 gives 1) |
| OR | 1 | 1 |
| NOR | 1 | **0** (LOW output when any input is HIGH) |

- Gates whose output is 1 when **all inputs are 0**: NOR, NAND and XNOR. The classic MCQ answer is **NOR** (it is 1 *only* then).

#### 3-input NAND truth table (asked in BPSC)
| A | B | C | Y = (ABC)' |
|---|---|---|---|
| 0 | 0 | 0 | 1 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 0 |
3-input NOR is the mirror: 1 only for 000, otherwise 0.

### Universal gates: NAND and NOR
- **NAND** and **NOR** are called **universal gates** because **either one alone** can build every other gate (AND, OR, NOT, XOR, XNOR) and therefore any digital circuit.
- **Why NAND is universal**: connecting both inputs of a NAND gate together turns it into a NOT gate; two NAND gates in a row give an AND gate; feeding each input through its own NAND-as-NOT before a final NAND gives an OR gate.
- **Proving NOR is universal** works the same way, mirrored: both inputs tied together gives NOT; cascading with NOT stages gives OR then AND.
- **Proof logic:** {AND, OR, NOT} is a complete set. If NAND alone can make NOT, AND and OR, it can make anything. Same for NOR.

#### Proof with Boolean algebra
| Gate | Using NAND only | Using NOR only |
|---|---|---|
| NOT | (A·A)' = A' | (A+A)' = A' |
| AND | ((A·B)')' = A·B → NAND then NAND-as-NOT | (A' + B')' = A·B → invert each input, then NOR |
| OR | (A'·B')' = A + B → invert each input, then NAND | ((A+B)')' = A+B → NOR then NOR-as-NOT |

#### Building XOR with 4 NAND gates (classic written question)
```
G1 = (A·B)'
G2 = (A·G1)'
G3 = (B·G1)'
Y  = (G2·G3)'  = A'B + AB' = A XOR B
```
Proof: G2·G3 = (A·G1)'·(B·G1)'; so Y = A·G1 + B·G1 = G1(A + B) = (A' + B')(A + B) = A'B + AB'. ✓

```mermaid
flowchart LR
    A["A"] --> G1["G1 NAND"]
    B["B"] --> G1
    A --> G2["G2 NAND"]
    G1 --> G2
    B --> G3["G3 NAND"]
    G1 --> G3
    G2 --> G4["G4 NAND"]
    G3 --> G4
    G4 --> Y["Y = A XOR B"]
```

#### Other "build X from Y" circuits
- **3-input NAND from 2-input NANDs:** G1 = (AB)', G2 = (G1·G1)' = AB, Y = (G2·C)' = (ABC)' → **3 gates**.
- **NAND from NOR:** A' = NOR(A,A), B' = NOR(B,B), NOR(A',B') = AB, invert with one more NOR → (AB)' → **4 NOR gates**.
- **NOR from NAND:** OR (3 NAND) + NAND-as-NOT → **4 NAND gates**.
- **AND/OR using CMOS NAND and NOR:** AND = CMOS NAND followed by an inverter; OR = CMOS NOR followed by an inverter (a CMOS inverter is one PMOS + one NMOS). (not from GfG)

### Implementing gates with NAND only (exam favourite)
| Target gate | NAND gates needed |
|---|---|
| NOT | 1 (inputs tied together) |
| AND | 2 (NAND + NAND-as-NOT) |
| OR | 3 (invert each input, then NAND) |
| NOR | 4 |
| XOR | 4 |
| XNOR | 5 |
- The same idea works with **NOR only**, but the gate counts differ (e.g. AND needs 3 NOR gates, XOR needs 5 NOR gates).

| Target gate | NOR gates needed |
|---|---|
| NOT | 1 |
| OR | 2 (NOR + NOR-as-NOT) |
| AND | 3 |
| NAND | 4 |
| XNOR | 4 (minimum; GfG builds it with 6 as XOR + inverter) |
| XOR | 5 |

Note: GfG's universal-gates page draws AND from NAND with 3 gates and NAND from NOR with 3; the **minimum** counts above (2 and 4) are what exams expect.

### Implementing any Boolean function with only NAND or NOR
**NAND-only (from SOP):**
1. Simplify F into **sum of products** (SOP).
2. Draw it as AND gates feeding one OR gate (AND–OR).
3. Replace every AND and the OR with NAND gates (**NAND–NAND**) — double inversion cancels by De Morgan.
4. A single literal going straight into the OR gate must be **inverted** first.

**NOR-only (from POS):** write F as **product of sums**, draw OR–AND, replace all with NOR (**NOR–NOR**).

#### Worked example 1 — X = A'BC + AB'C + ABC' + ABC
- Simplify: X = **AB + BC + CA** (majority function; each pair combines with ABC).
- NAND form: X = ((AB)' · (BC)' · (CA)')' → three 2-input NANDs + one 3-input NAND.
- NOR form: POS = (A+B)(B+C)(C+A) → X = ((A+B)' + (B+C)' + (C+A)')' → three 2-input NORs + one 3-input NOR.

#### Worked example 2 — F = ABC' + ABC + A'BC
- F = AB(C' + C) + A'BC = AB + A'BC = B(A + A'C) = B(A + C) = **AB + BC**.
- NAND-only: F = ((AB)' · (BC)')' → **3 NAND gates**.

#### Worked example 3 — F = A + (B' + C)(D' + BE')
- Expand: (B'+C)(D'+BE') = B'D' + B'BE' + CD' + BCE' = B'D' + CD' + BCE' (B'B = 0).
- F = A + B'D' + CD' + BCE'.
- NAND–NAND: F = ( A' · (B'D')' · (CD')' · (BCE')' )' → the lone term A enters the final NAND as **A'**.

#### Worked example 4 — F = ((A + B) + CD)E
- F = AE + BE + CDE → NAND–NAND: F = ((AE)' · (BE)' · (CDE)')'.

#### Worked example 5 — AND-OR-NOT realisation of F = A'BC + AB'C + ABC'
- 3 NOT gates (A', B', C'), 3 three-input AND gates (one per term), 1 three-input OR gate.

### Evaluating gate expressions (MCQ/written styles)
| Expression | Working | Result |
|---|---|---|
| A'B'C'(A' + B' + C') | Absorption: XY·(X + …) = XY…; each product term repeats a literal | **A'B'C'** |
| A'B' · (A+B)' · C | (A+B)' = A'B' (De Morgan), A'B'·A'B' = A'B' | **A'B'C** → 1 only at A=0,B=0,C=1 |
| Y = AB + (AB)' | X + X' = 1 | **Y = 1** always |
| Q = C' + A'B + (BC(B+C))' at (A,B,C) = (0,0,1) | C'=0, A'B=0, BC=0 → (0)'=1 | **Q = 1** |
| Q = A'B' + BC(B+C)' at (1,0,1) | A'B' = 0; BC·B'C' = 0 always | **Q = 0** (Q simplifies to A'B') |
| NOR with inputs a, b | — | **x = (a + b)'** |

Truth table for A'B'·(A+B)'·C:
| A | B | C | Output |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | x | 0 |
| 1 | x | x | 0 |

#### Bitwise gate puzzle
A = 10110110, B = 11100000, C = 10100000 → A AND B = **10100000 = C**. (A OR B = 11110110; A XOR B = 01010110.) So the correct option is "C = A AND B".

### Gates inside the CPU and troubleshooting
- AND, OR, XOR operations are done by the **ALU (Arithmetic Logic Unit)** of the CPU.
- **Inverter output stuck LOW while input pulses** → the output is shorted to ground (or the gate is internally damaged / supply missing). (not from GfG)
- **Why NAND gates are preferred:** universal (one IC type builds everything), cheaper to make, and in TTL/CMOS a NAND is faster and smaller than AND/OR (an AND is literally NAND + inverter).

### Advantages and disadvantages of universal-gate design
| Advantages | Disadvantages |
|---|---|
| Only **one** type of gate to manufacture/stock, simplifying design and maintenance | Complex functions may need **more** gates than a mixed design |
| Uniform, easy to mass-produce ICs | Extra gates add **power use** and **propagation delay** |
| Building block for microprocessors, adders, flip-flops, memory (GfG) | XOR/XNOR need 4–6 gates instead of 1 (GfG) |

### Common exam IC numbers (not from GfG)
| IC | Function |
|---|---|
| 7400 | Quad 2-input NAND |
| 7402 | Quad 2-input NOR |
| 7404 | Hex inverter (NOT) |
| 7408 | Quad 2-input AND |
| 7432 | Quad 2-input OR |
| 7486 | Quad 2-input XOR |

### Exam gotchas
- A single NOT/inverter using NAND needs the **minimum 1** NAND gate (both inputs tied to the same signal).
- XOR from NAND gates only needs **4** NAND gates (a classic circuit-design question).

### Common exam traps & quick MCQ facts
- Universal gates = **NAND and NOR** only.
- Basic gates = AND, OR, NOT.
- Equivalence gate = **XNOR**; "odd number of 1s" detector = XOR.
- NAND output is 0 **only** when all inputs are 1.
- NOR output is 1 **only** when all inputs are 0.
- Any input 0 → NAND output 1; any input 1 → NOR output 0.
- Minimum NAND for NOT = 1, AND = 2, OR = 3, XOR = 4, XNOR = 5.
- Minimum NOR for NOT = 1, OR = 2, AND = 3, XOR = 5.
- X + X' = 1 → AB + (AB)' = 1.
- XOR with 1 inverts a bit; XOR with 0 keeps it.
- NAND–NAND realises SOP; NOR–NOR realises POS.
- Logical operations are executed by the ALU.

### How to answer the previous questions
- **"Which is a universal gate? / Why NAND (NOR) is universal / prove universality"** → definition + Boolean-algebra proof table (NOT, AND, OR from one gate type).
- **"Lowest NAND gates for an inverter"** → 1.
- **"3-input NAND with one input 0"** → 1 (dominating-input table).
- **"Low output when any input is High" / "output 1 when all inputs 0"** → NOR.
- **"Equivalence gate"** → XNOR. **"Binary circuit elements have"** → two stable states.
- **"OR, XOR, AND are performed by…"** → ALU.
- **"Inverter stuck LOW"** → output shorted to ground / faulty gate.
- **"Simplify A'B'C'(A'+B'+C')"** → A'B'C'.
- **"A, B, C bit strings"** → C = A AND B.
- **"NAND preferred because"** → universal, cheap, fast.
- **"Draw XOR with only NAND (max 4)"** → 4-NAND circuit + proof.
- **"OR and AND with minimum NAND and NOR"** → proof table and minimum-count tables.
- **"Implement F with NAND only"** (AB'C… , A + (B'+C)(D'+BE'), ((A+B)+CD)E) → SOP → NAND–NAND steps, Worked examples 2–4.
- **"Simplify X = A'BC + AB'C + ABC' + ABC and implement with NAND and NOR"** → Worked example 1.
- **"3-input universal gate symbol and truth table"** → 3-input NAND table.
- **"Make NAND using NOR" / "3-input NAND from 2-input NAND"** → other "build X from Y" circuits.
- **"AND/OR using CMOS NAND/NOR"** → add an inverter after NAND/NOR.
- **"Truth tables of XOR/XNOR / seven gates / basic gates"** → master truth table + seven-gate table.
- **"Evaluate Q for given inputs / write truth table / Y = AB + (AB)'"** → evaluation table.
- **"Why binary logic in digital systems"** → two-state reliability section.

*Source (GfG): Logic Gates, Universal Logic Gates — https://www.geeksforgeeks.org/digital-logic/logic-gates/ , https://www.geeksforgeeks.org/digital-logic/universal-logic-gates/*

**Previous MCQ questions:**
- **Which one is a Universal logic gate?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)], [Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)], [Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*
- **3 ইনপুট বিশিষ্ট NAND গেট এর একটি ইনপুট 0 হলে আউটপুট কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*
- **What is the lowest number of NAND gates required to make in inverter?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*
- **Universal logic gate is:** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*
- **The logic gate that will have a Low output then any one of its inputs is High is ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*
- **In which logic gate output is 1 when all inputs are zero?** *[BREB Assistant Enforcement Coordinator 2021 compact it 141 (ET: N/A)]*
- **A technician testing a logic circuit sees that the output of a particular INVERTER is stuck LOW while its input is pulsing. Which one of the following is the possible reason for this faulty operation?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 174 (ET: N/A)]*
- **\overline{A}\overline{B}\overline{C}(\overline{A} + \overline{B} + \overline{C}) Which is the simplified form of this?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*
- **Write the name of the Gate:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*
- **The OR, XOR & AND functions can be performed by ____ of the computer in a CPU.** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*
- **Which of the following options is suitable, if A is “10110110”, B is “11100000” and C is “10100000”?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*
- **When two variables are logically compared, the logic gate that tests the equivalence is–** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*
- **Binary circuit elements have** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)]*
- **Which is the universal gate?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*
- **NAND gates are preferred over other because these ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*

**Previous Written questions:**
- **Draw the circuit schematic diagrams to build an Exclusive-OR (XOR) logic function using only universal NAND gates.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*
- **Explain how any Boolean function can be implemented using only universal gates.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **Why NAND is universal gate?** *[BCC Assistant Programmer 18.10.2025 compact it 1442 (ET: BCC)]*
- **Implement OR gate and AND gate using minimum number of NAND and NOR gate.** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 399 (ET: BUET)]*
- **What is Universal gate and how is constructed it?** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 405 (ET: N/A)]*
- **মৌলিক গেইট কী? NAND এবং NOR গেইটকে কেন সার্বজনীন গেইট বলা হয় ব্যাখ্যা করুন।** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 406 (ET: N/A)]*
- **X = \bar{A}BC + A\bar{B}C + AB\bar{C} + ABC সমীকরণটির সরলীকৃত মান NAND এবং NOR গেইট দ্বারা বাস্তবায়ন করুন।** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 407 (ET: N/A)]*
- **Explain: NOR and NAND is a Universal gate.** *[NPCBL Junior Assistant Manager (ICT) 2022 compact it 643 (ET: BUET)]*
- **(a) Implement the following expression using NAND gates only: F = AB\bar{C} + ABC + \bar{A}BC** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 687 (ET: N/A)]*
- **NAND gate ব্যবহার করে OR gate তৈরি করার logic diagram অঙ্কন করুন?** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 697 (ET: DPI)]*
- **What is Logic gate? Prove that NAND and NOR gate is Universal gate.** *[CAAB Assistant Maintenance Engineer (AME) 2022 compact it 724 (ET: N/A)]*
- **Implementation the following two Boolean functions using NAND gate only: (a) F = A + (B' + C)(D' + BE') (b) F = ((A + B) + CD)E** *[NWPGCL Junior Assistant Manager (IT) 2022 compact it 731 (ET: N/A)]*
- **(গ) Universal logic gate কি? 3-input এর একটি Universal logic gate এর Logic symbol এবং Truth Table দেখান।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 770 (ET: N/A)]*
- **What is Universal gate? NAND and NOR gate কে Universal gate বলা হয় কেন?** *[DMLC Assistant Teacher (ICT) 2021 compact it 827-828 (ET: N/A)]*
- **Implement X-OR gate using NAND gate. Maximum 4 NAND gate are using.** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 862 (ET: BUET)]*
- **What is basic Logic gate? Which gate are called Universal gate and write down advantages of Universal gate?** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 873-874 (ET: N/A)]*
- **How can you Implement AND, OR and NOT gates using only NAND and NOR gates? What is the main difference between Latch and Flip-flop?** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 915 (ET: N/A)]*
- **Make NAND gate using NOR gate.** *[BMA Signal Assistant Engineer (Computer) 2021 compact it 933 (ET: BUET)]*
- **Design 3 input NAND gate and 2 input XOR gate using 2 input NAND gate.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1034 (ET: BUET)]*
- **How will realize a AND gate and OR gate using CMOS NAND and NOR gate?** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1051-1052 (ET: BUET)]*
- **(খ) Universal Gate কাকে বলে? Universal Gate-এর সার্বজনীনতা প্রমাণ করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1074 (ET: N/A)]*
- **What do you understand by universality of logic gate? Prove universality of NOR logic gate.** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1280 (ET: N/A)]*
- **(b) Draw the X-OR and X-NOR gate truth table diagram.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1445 (ET: N/A)]*
- **NOR গেইট এর দুটি ইনপুট a, b হলে আউটপুট x কত?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **\bar{A}\bar{B}.(\overline{A+B}).C ; Write Truth Table.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1320 (ET: DU)]*
- **Logic Circuit of Boolean algebra: Q = \bar{C} + \bar{A}B + \overline{BC(B + C)}; Where output Q and input Q(A, B, C)=(0,0,1)?** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 315 (ET: N/A)]*
- **Draw the logic circuit of the Boolean Expression, Q = \bar{A}\bar{B} + BC\overline{(B+C)}; find Q as output where input (A, B, C) = (1, 0, 1).** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 307 (ET: BIBM)]*
- **$Y = A \cdot B + \overline{(A \cdot B)}$** *[EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)]*
- **Define basic logical operations with examples. (AND, OR, NOT)** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 667 (ET: N/A)]*
- **(i) Logic gate কী? মৌলিক Logic gate কয়টি ও কী কী? সত্যক সারণিসহ আলোচনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 958-959 (ET: N/A)]*
- **Draw a circuit to relaise the following expression using AND, OR gates and inverter: $F = \bar{A}BC + A\bar{B}C + AB\bar{C}$** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1104 (ET: AUST)]*
- **Describe the seven basic logic gates and show their truth table.** *[Combined Bank Senior Officer (IT/ICT) 2019 compact it 1113 (ET: DU)]*
- **Why binary logic is used for digital system?** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1188 (ET: N/A)]*
- **(a) Consider the following logic circuit.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 75-76]]*

## Boolean Algebra, Laws & De Morgan's Theorem (4, 19)

### What is Boolean algebra?
- **Boolean algebra** is a branch of mathematics where variables can only take **two** values (0/1, True/False) — it is the mathematical foundation behind every logic circuit.
- Introduced by **George Boole** (1854); applied to switching circuits by Claude Shannon (1938) (not from GfG).
- Why it exists: to write what a circuit does as a formula, then **simplify** that formula so the circuit needs fewer gates, less power and less cost (GfG).

```mermaid
flowchart LR
    A["Boolean Algebra"] --> B["NOT: negation"]
    A --> C["AND: conjunction"]
    A --> D["OR: disjunction"]
    B --> E["Combine with laws to simplify"]
    C --> E
    D --> E
```

### Key terms
| Term | Meaning | Example |
|---|---|---|
| Variable | A symbol that is 0 or 1 | A, B, x |
| Complement | Opposite value | A' (also Ā) |
| Literal | A variable or its complement | A, B' |
| Product term | Literals ANDed | AB'C |
| Sum term | Literals ORed | A + B' + C |
| Minterm | Product term containing **every** variable once (value 1 in one row) | A'BC = m3 |
| Maxterm | Sum term containing every variable once (value 0 in one row) | A + B' + C' = M3 |
| SOP | Sum of products | AB + B'C |
| POS | Product of sums | (A + B)(B' + C) |

### Three basic operations
| Operation | Symbol | Rule | Precedence |
|---|---|---|---|
| NOT | A' or ~A or ¬A | Flips the value | 1st |
| AND | A·B or A∧B | True only if **both** are true | 2nd |
| OR | A+B or A∨B | True if **either** is true | 3rd |
- **Operator precedence** (highest to lowest): **NOT → AND → OR** (same idea as "multiply before add" in ordinary maths).
- **Truth table size**: for `n` variables, a truth table has **2ⁿ** rows.

### Laws of Boolean algebra
| Law | Meaning |
|---|---|
| Identity | A+0=A, A·1=A |
| Annulment | A+1=1, A·0=0 |
| Idempotent | A+A=A, A·A=A |
| Complement | A+A'=1, A·A'=0 |
| Double negation | (A')' = A |
| Commutative | A+B=B+A, A·B=B·A |
| Associative | (A+B)+C=A+(B+C), (AB)C = A(BC) |
| Distributive | A·(B+C)=AB+AC, **A+BC = (A+B)(A+C)** |
| Absorption | A+AB=A, A(A+B)=A |
| Redundancy (very useful) | **A + A'B = A + B**, A(A' + B) = AB |
| Consensus | AB + A'C + BC = AB + A'C |
| De Morgan's | see below |

- **Duality principle:** swap AND ↔ OR and 0 ↔ 1 (do not complement variables) — the dual of a true identity is also true. Dual of A + 0 = A is A · 1 = A.
- **Proof of A + A'B = A + B:** A + A'B = (A + A')(A + B) (distributive) = 1·(A + B) = **A + B**. This answers "X + X'Y = ?" → **X + Y**.

### De Morgan's Theorems
- **First Law**: `(A+B)' = A'·B'` — the complement of an OR is the AND of the complements.
- **Second Law**: `(A·B)' = A'+B'` — the complement of an AND is the OR of the complements.

| A | B | A+B | (A+B)' | A' | B' | A'·B' |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 0 | 0 |

- In short: **"break the bar, flip the operator."** A long complement bar over a whole expression can be pushed inward one step at a time, flipping every `+` to `·` (and vice versa) as it passes.
- **Example of the second law:** A = 1, B = 0 → (A·B)' = (0)' = 1; A' + B' = 0 + 1 = 1. ✓
- **Gate meaning:** a NAND gate = an OR gate with inverted inputs ("bubbled OR"); a NOR gate = a bubbled AND.

#### Three-variable De Morgan (NTRCA)
- (A + B + C)' = A'·B'·C'  and  (A·B·C)' = A' + B' + C'.

| A | B | C | (A+B+C)' | A'B'C' | (ABC)' | A'+B'+C' |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 0 | 1 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 0 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 | 0 | 0 | 0 |
The matching columns prove both laws.

### Worked simplification example
- Simplify `Y = [(A + B)·C]'`:
  1. Apply De Morgan's second law to the outer complement: `(A+B)' + C'`
  2. Apply De Morgan's first law to `(A+B)'`: `A'·B' + C'`
  3. Final simplified form: **`Y = A'B' + C'`**

### Absorption-style worked example
- `P + P·Q = P` — proven directly by a truth table: whatever Q is, `P + P·Q` always matches the value of `P` alone, so the `P·Q` term is redundant and can be dropped.

### Simplification strategy (step by step)
1. Remove bars over groups with **De Morgan**.
2. **Expand** (distribute) if needed.
3. **Factor** common literals: XY + XY' = X.
4. Apply **absorption** (X + XY = X) and **redundancy** (X + X'Y = X + Y).
5. Check with a truth table or K-map if unsure.

### Solved examples from the question list
| # | Expression | Steps | Answer |
|---|---|---|---|
| 1 | (A+B+AB)(A+C) | A+B+AB = A+B (absorption); (A+B)(A+C) = A+BC (distributive) | **A + BC** |
| 2 | (x+y+xy)(x+z) | same pattern | **x + yz** |
| 3 | (A+AB)·(B+AB) | A+AB = A; B+AB = B | **AB** |
| 4 | X + X'Y | redundancy law | **X + Y** |
| 5 | AB' + (A'+B)'C | (A'+B)' = AB'; AB' + AB'C = AB' | **AB'** |
| 6 | ABC'D + ABCD + A'BD | ABD(C'+C) + A'BD = ABD + A'BD = BD(A+A') | **BD** |
| 7 | AB + (A(BC)')(AC + B'C) | (BC)' = B'+C'; (B'+C')·C = B'C; so A·B'C·(A+B')... = AB'C; AB + AB'C = A(B + B'C) = A(B + C) | **AB + AC** |
| 8 | x'y'z + x'yz + xy' | x'z(y'+y) + xy' | **x'z + xy'** |
| 9 | [x + y(x+z)]' | x'·[y(x+z)]' = x'(y' + x'z') = x'y' + x'z' | **x'y' + x'z' = x'(y' + z')** |
| 10 | A'B'C' + B'CD' + A'B'CD' + AB'C' | A'B'C' + AB'C' = B'C'; B'CD' + A'B'CD' = B'CD'; B'C' + B'CD' = B'(C' + D') | **B'C' + B'D'** |
| 11 | ABC'D + A'B'C'D + ABCD + A'B'CD + ABCD' + A'B'CD' | ABD + A'B'D + ABCD' + A'B'CD' = AB(D + C) + A'B'(D + C) | **(AB + A'B')(C + D)** = (A ⊙ B)(C + D) |
| 12 | A'C + AB' + BC' + ABC | Truth table: 0 only at A=B=C=0 | **A + B + C** |

Check of #12: A=B=C=0 → every term is 0 → F = 0. Any other row makes at least one term 1 (e.g. A=1,B=1,C=1 → ABC = 1).

#### Converting to SOP (BPSC 2021)
y(z + w') + x(z' + y')w' + (zw)(xy)'
- = yz + yw' + xz'w' + xy'w' + zw(x' + y')  (De Morgan on (xy)')
- = **yz + yw' + xz'w' + xy'w' + x'zw + y'zw** (SOP form).
- Further minimised (K-map check): **w'x + w'y + wz**.

### XOR and XNOR identities
- A ⊕ B = **AB' + A'B** (1 when inputs differ).
- (A ⊕ B)' = **AB + A'B'** (XNOR, 1 when inputs equal).
- So the NTRCA statement "A ⊕ B = AB + A'B'" is really the identity for **XNOR**; prove (A ⊕ B)' = AB + A'B': (AB' + A'B)' = (AB')'(A'B)' = (A' + B)(A + B') = A'B' + AB. ✓
- Other facts: A ⊕ 0 = A, A ⊕ 1 = A', A ⊕ A = 0, A ⊕ A' = 1.

#### Truth table — (r ∨ (q ∧ ¬p)) ∧ ¬(r ∧ (q ∧ ¬p)) = r ⊕ (q ∧ ¬p)
Let t = q ∧ ¬p. The left side is "(r OR t) AND NOT (r AND t)" — the definition of XOR.

| p | q | r | t = q∧¬p | LHS | r ⊕ t |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 |
| 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | 0 | 1 | 1 |

#### Truth table — f(A,B,C,D) = (A + B) ⊕ (CD)
f = 1 when exactly one of (A+B) and CD is 1.

| AB \ CD | 00 | 01 | 10 | 11 |
|---|---|---|---|---|
| 00 | 0 | 0 | 0 | 1 |
| 01 | 1 | 1 | 1 | 0 |
| 10 | 1 | 1 | 1 | 0 |
| 11 | 1 | 1 | 1 | 0 |
So f = Σm(3, 4, 5, 6, 8, 9, 10, 12, 13, 14).

### Evaluating an expression for given values
- Substitute 1/0 and apply NOT → AND → OR. For A = B = C = TRUE, any option containing a complemented literal in **every** product term (e.g. A'B + C' ) is FALSE; options like A + B'C are TRUE. Check each option this way.
- For "which expression equals this circuit" → write each gate's output from inputs towards the output, then simplify.

### Why simplification matters
- Fewer terms → **fewer gates** → cheaper, faster, less power-hungry circuits, and fewer chances for wiring mistakes. Boolean algebra and K-maps (see the K-Map topic) are the two main hand methods for this simplification.
- Applications (GfG): arithmetic circuits, memory design, circuit optimisation, error detection.

| Algebraic method | K-map method |
|---|---|
| Uses laws step by step | Uses a visual grid |
| No variable limit, but easy to miss a step | Practical up to 4–5 variables |
| Needs skill/insight | Mechanical, gives minimal SOP/POS |

### Common exam traps & quick MCQ facts
- Precedence: NOT > AND > OR.
- n variables → 2ⁿ truth-table rows.
- A + 1 = 1, A · 0 = 0 (annulment).
- A + AB = A; A(A + B) = A (absorption).
- A + A'B = A + B (redundancy) — very common MCQ.
- A + BC = (A + B)(A + C) — distributive law in OR form (no ordinary-algebra equivalent).
- (A + B)' = A'B'; (AB)' = A' + B'.
- (A + AB)(B + AB) = AB.
- A ⊕ B = AB' + A'B; AB + A'B' is XNOR.
- Duality: swap + ↔ ·, 0 ↔ 1.
- Consensus term BC in AB + A'C + BC is redundant.

### How to answer the previous questions
- **"Simplify (A+B+AB)(A+C)" / "(x+y+xy)(x+z)" / "(A+AB)(B+AB)"** → absorption + distributive (#1–#3).
- **"State De Morgan's law with example / describe De Morgan / 3-variable proof by truth table"** → laws, worked examples and the 3-variable table.
- **"X + X'Y"** → X + Y. **"AB' + (A'+B)'C"** → AB'.
- **"AB + (A(BC)')(AC + B'C)"** → #7.
- **"Simplify ABC'D + ABCD + A'BD" (minimum literals)** → BD.
- **"Six-term BGDCL expression"** → (AB + A'B')(C + D).
- **"x'y'z + x'yz + xy'"** → x'z + xy'.
- **"[x + y(x+z)]'"** → x'y' + x'z'.
- **"F = A'C + AB' + BC' + ABC"** → A + B + C.
- **"Convert to SOP"** → expand with De Morgan + distributive (BPSC SOP box).
- **"Prove A ⊕ B = AB + A'B'"** → point out it is XNOR and prove (A ⊕ B)' = AB + A'B'.
- **"Truth table for an expression"** → tables above.
- **"Which is FALSE for A = B = C = TRUE / which expression matches circuit"** → substitution method.

*Source (GfG): Boolean Algebra, De Morgan's Law — https://www.geeksforgeeks.org/digital-logic/boolean-algebra/ , https://www.geeksforgeeks.org/maths/de-morgans-law/ ; Properties of Boolean Algebra — https://www.geeksforgeeks.org/maths/properties-of-boolean-algebra-practice-questions/ ; Consensus Theorem in Digital Logic — https://www.geeksforgeeks.org/consensus-theorem-in-digital-logic/*

**Previous MCQ questions:**
- **The simplified form of the Boolean expression (A+B+AB) (A+C) is–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)]*
- **Which one of the following has the truth value FALSE for the variables A=TRUE and B=TRUE and C=TRUE?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*
- **Which of the logic expressions is equivalent to the digital circuit shown in the figure?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*
- **According to Boolean algebra the value of: (A + AB) \cdot (B + AB) is-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)], [Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*

**Previous Written questions:**
- **(a) State De-Morgan’s law with an appropriate example.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 488 (ET: N/A)]*
- **AB + (A(\overline{BC}))(AC + \overline{B}C)** *[NPCBL Junior Assistant Manager (ICT) 2022 compact it 643 (ET: BUET)]*
- **Simplify Y = A\bar{B} + \overline{(\bar{A} + B)}C in digital logic design.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 671 (ET: N/A)]*
- **X+\bar{X}Y = ?** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*
- **(ক) নিম্নলিখিত Boolean Function টি সংক্ষিপ্ত আকারে লিখুন: F(A, B, C, D) = \bar{A}\,\bar{B}\bar{C} + \bar{B}C\bar{D} + \bar{A}\bar{B}C\bar{D} + A\bar{B}\bar{C}** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 773 (ET: N/A)]*
- **(b) Use Algebraic manipulation to convert the following equation to sum-of-product form: y(z + \bar{w}) + x(\bar{z} + \bar{y})\bar{w} + (zw)(\overline{xy})** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 797 (ET: N/A)]*
- **Simplify the Boolean expression as possible: AB\bar{C}D + ABCD + \bar{A}BD** *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 compact it 867 (ET: BUET)]*
- **Simplify the Boolean expression: AB\bar{C}D + \bar{A}\bar{B}\bar{C}D + ABCD + \bar{A}\bar{B}CD + ABC\bar{D} + \bar{A}\bar{B}C\bar{D}** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 876 (ET: BUET)]*
- **(b) Simplify the following expression using Boolean Algebra: \bar{x}\bar{y}z + \bar{x}yz + x\bar{y}** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 890 (ET: N/A)]*
- **AB\bar{C}D + \bar{A}BD + ABCD convert it into minimum lateral.** *[SGFL Assistant General Engineer 2021 compact it 935 (ET: BUET)]*
- **(a) Simplify the following Boolean expression: (x+y+xy)(x+z)** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 890-891 (ET: N/A)]*
- **Simply the following function: ABCD + \bar{A}BD + AB\bar{C}D** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 972 (ET: BUET)]*
- **De-Morgans Law গুলো বর্ণনা করুন।** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1022 (ET: N/A)]*
- **(ক) বুলিয়ান অ্যালজেবরার সাহায্যে সরল করুন: $\overline{x+y(x+z)}$** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1073 (ET: N/A)]*
- **(খ) প্রমাণ করুন: $A \oplus B = AB + \bar{A}\bar{B}$** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1073-1074 (ET: N/A)]*
- **(ক) তিন চলকের De Morgan's উপপাদ্য দুইটি লিখুন এবং Truth table-এর সাহায্যে প্রমাণ করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1074 (ET: N/A)]*
- **Simplify the following Boolean expression: $F = \bar{A}C + A\bar{B} + B\bar{C} + ABC$** *[DESCO Assistant Engineer (CSE) 2019 compact it 1118 (ET: BUET)]*
- **Construct a truth table for the following function: $(r \lor (q \land \neg p)) \land \neg(r \land (q \land \neg p))$ is the same as $r \oplus (q \land \neg p)$ where $\lor = \text{OR}, \land = \text{AND}, \neg = \text{NOT}, \oplus = \text{XOR}$** *[Combined 3 Banks Assistant Programmer 2018 compact it 1198 (ET: N/A)]*
- **Trouth table construction for $f(A,B,C,D) = (A+B) \oplus (CD)$** *[DESCO Assistant Engineer (CSE) 2016 compact it 1268 (ET: N/A)]*

## Sequential Circuits (Latches, Flip-Flops, Counters) (6, 18)

### What is a sequential circuit?
- A **sequential circuit** is a circuit whose output depends on the **present inputs and the past state** (what it stored before). It contains **memory elements** — latches or flip-flops — plus combinational logic.
- Analogy: a light switch with memory. A push-button lamp that turns ON with one press and OFF with the next "remembers" its state; that is sequential behaviour.
- The **basic memory storage element** in a digital system is the **flip-flop**; one flip-flop stores exactly **1 bit**.

### Combinational vs Sequential
| | Combinational | Sequential |
|---|---|---|
| Output depends on | Only **current** inputs | Current inputs **+ past state** (memory) |
| Has memory? | No | Yes |
| Feedback path | No | Yes (output fed back) |
| Clock | Not needed | Needed in synchronous designs |
| Design tools | Truth table, K-map | State table, state diagram, excitation table |
| Speed | Faster (no storage) | Slower (clocked) |
| Examples | Adder, MUX, Decoder | Flip-flop, Counter, Register |

```mermaid
flowchart LR
    A["Input"] --> B["Sequential Circuit"]
    C["Stored state / memory"] --> B
    B --> D["Output"]
    B --> C
```
The output feeds back to affect future behaviour — this feedback is what gives "memory."

#### Synchronous vs asynchronous sequential circuits
- **Synchronous:** all state changes happen only at a **clock edge**. Every flip-flop sees the same clock.
- **Asynchronous:** state can change any time an input changes (no common clock).
- **Why use synchronisation?** Gates have different delays; without a clock, signals arrive at different times and cause glitches/race conditions. A clock lets every signal settle, then all flip-flops update together → predictable, easy to design and test (not from GfG).

### Latch vs Flip-Flop
| | Latch | Flip-Flop |
|---|---|---|
| Trigger | **Level**-triggered (reacts whenever input changes, while enabled) | **Edge**-triggered (reacts only at a clock edge, e.g. 0→1) |
| Clock dependence | Not tied to a clock | Tied to a clock signal |
| Used in | Asynchronous circuits | Synchronous circuits |
| Stability | Less predictable, can be unstable | More stable and predictable |
| Speed / size | Faster, fewer gates | Slower, more gates |
| Building | 2 cross-coupled NAND/NOR gates | Usually two latches (master-slave) or edge-detect circuit |
- A **register** is built from multiple flip-flops (or latches) working together to store multi-bit data.

#### D latch vs D flip-flop (BCIC 2025)
- **D latch:** while Enable = 1, Q follows D continuously (transparent); when Enable = 0, Q holds.
- **D flip-flop:** Q copies D **only at the clock edge**; changes of D between edges are ignored.

```
CLK/EN : __|‾‾‾‾|____|‾‾‾‾|____
D      : ____|‾‾|________|‾‾‾‾‾
D latch: ____|‾‾|________|‾‾‾‾‾   (follows D while EN high)
D FF   : __________________|‾‾‾   (samples D only at rising edges)
```

#### Register vs latch (WZPDCL)
| Latch | Register |
|---|---|
| Stores 1 bit | Stores n bits (a group of n flip-flops) |
| Level-triggered | Normally edge-triggered with a common clock |
| Building block | Built from latches/flip-flops; can also shift data (shift register) |

### SR Latch / SR Flip-Flop
| S | R | Result |
|---|---|---|
| 0 | 0 | No change (hold) |
| 0 | 1 | Reset (Q=0) |
| 1 | 0 | Set (Q=1) |
| 1 | 1 | **Invalid / not allowed** |
- **PR** (preset) and **CLR** (clear) are extra asynchronous inputs used to force a known starting state when power is first turned on.
- **NOR-based SR latch:** active-HIGH inputs; S = R = 1 forces Q = Q' = 0 (invalid).
- **NAND-based S'R' latch:** active-LOW inputs; S' = R' = 0 is invalid.
- **Characteristic equation:** Q(next) = S + R'Q, with the condition SR = 0.
- Features: simplest memory cell, two stable states (**bistable multivibrator**), outputs Q and Q' are complements.

#### Full SR operation table with preset/clear (GfG)
| PR | CLR | CLK | S | R | Q(n+1) | Comment |
|---|---|---|---|---|---|---|
| 0 | 1 | x | x | x | 1 | Preset (set) |
| 1 | 0 | x | x | x | 0 | Clear (reset) |
| 1 | 1 | 0 | x | x | Q(n) | No change |
| 1 | 1 | 1 | 0 | 0 | Q(n) | No change |
| 1 | 1 | 1 | 1 | 0 | 1 | Set |
| 1 | 1 | 1 | 0 | 1 | 0 | Reset |
| 1 | 1 | 1 | 1 | 1 | — | Not allowed |
(PR and CLR are active-LOW here.)

### JK Flip-Flop
| J | K | Result |
|---|---|---|
| 0 | 0 | No change |
| 0 | 1 | Reset |
| 1 | 0 | Set |
| 1 | 1 | **Toggle** |
- Fixes SR's invalid case: when J=K=1 it **toggles** instead of being undefined — this makes JK "more versatile" than SR.
- **Race-around condition**: if J=K=1 **and** the clock stays HIGH for too long, the output keeps toggling uncontrollably. Fixed by the **Master-Slave** JK design (see the Group B future topic) or by keeping the clock pulse very short.
- **Characteristic equation:** Q(next) = JQ' + K'Q.
- GfG names it "Jubilee-Kilby"; it is usually said to be named after **Jack Kilby** (verify).

### D Flip-Flop and T Flip-Flop
- **D (Data/Delay)**: output simply follows the input D at the clock edge — `Q(next) = D`. Prevents the SR-style invalid state by using one input only. → Answer to "in which flip-flop the present input becomes the next output?" = **D flip-flop**.
- **T (Toggle)**: `T=0` → no change; `T=1` → toggles output every clock edge, so its output frequency is **half** the clock frequency (this is exactly how a binary counter bit works). Q(next) = T ⊕ Q.
- Making D from JK: J = D, K = D'. Making T from JK: J = K = T.

#### Excitation tables (needed for counter design)
| Q → Q(next) | S R | J K | D | T |
|---|---|---|---|---|
| 0 → 0 | 0 x | 0 x | 0 | 0 |
| 0 → 1 | 1 0 | 1 x | 1 | 1 |
| 1 → 0 | 0 1 | x 1 | 0 | 1 |
| 1 → 1 | x 0 | x 0 | 1 | 0 |

### Counters
- A **counter** is a sequential circuit that counts clock pulses, moving through a defined sequence of states.

| Type | Clocking | Speed | Note |
|---|---|---|---|
| **Asynchronous (Ripple)** | Only the **first** flip-flop gets the clock; each next one is triggered by the previous one's output | Slower — delay adds up ("ripples") through the chain | Simpler to build |
| **Synchronous** | **Every** flip-flop shares the **same** clock signal | Faster — no cumulative delay | More control logic needed |

- **Number of flip-flops needed** for `n` states: at least `⌈log₂ n⌉`.
- **MOD-N counter** has N states; n flip-flops give at most 2ⁿ states (MOD-2ⁿ).
- **Frequency division:** each flip-flop divides frequency by 2; n flip-flops → f_out = f_clk / 2ⁿ. A MOD-N counter divides by N.
- **Decade (MOD-10) counter**: counts 0–9 then resets; a NAND-gate feedback from the outputs representing "10" (1010) forces a clear back to 0000.
- **Combinational vs sequential circuits** difference is the standard exam short-answer: combinational has no memory/feedback and reacts only to present inputs; sequential has memory (via flip-flops) and its output depends on present input **and** past state.

#### 3-bit asynchronous up ripple counter (NTRCA)
1. Use 3 JK (or T) flip-flops with J = K = 1 (toggle mode).
2. Clock goes only to FF0. Q0 drives the clock of FF1, Q1 drives FF2 (negative-edge triggered).
3. FF0 toggles every pulse, FF1 every 2 pulses, FF2 every 4 pulses → count 000 → 001 → … → 111 → 000 (MOD-8).

| Pulse | Q2 Q1 Q0 |
|---|---|
| 0 | 000 |
| 1 | 001 |
| 2 | 010 |
| 3 | 011 |
| 4 | 100 |
| 5 | 101 |
| 6 | 110 |
| 7 | 111 |
| 8 | 000 |

```mermaid
flowchart LR
    CLK["Clock"] --> F0["FF0 (J=K=1)"]
    F0 -->|"Q0"| F1["FF1 (J=K=1)"]
    F1 -->|"Q1"| F2["FF2 (J=K=1)"]
```

#### MOD-6 and MOD-10 ripple counters
- **MOD-6:** 3 flip-flops (2³ = 8 ≥ 6). Count 000 → 101; at **110** a 2-input NAND of Q2 and Q1 goes LOW and drives all CLR inputs → back to 000.
- **MOD-10 (decade):** 4 flip-flops. Count 0000 → 1001; at **1010** a NAND of **Q3 and Q1** clears all flip-flops → 0000. Outputs show 0–9 (BCD counter).

```mermaid
flowchart LR
    CLK["Clock"] --> A0["FF0"]
    A0 -->|"Q0"| A1["FF1"]
    A1 -->|"Q1"| A2["FF2"]
    A2 -->|"Q2"| A3["FF3"]
    A1 -->|"Q1"| N["NAND"]
    A3 -->|"Q3"| N
    N -->|"CLR to all FFs"| A0
```

#### Ring counter and Johnson counter
- **4-bit ring counter:** 4 D flip-flops in a loop (Q3 → D0), common clock. Preset to 1000. Sequence 1000 → 0100 → 0010 → 0001 → 1000. **n flip-flops → n states** (MOD-4 here). Used for sequencing/one-hot control.
- **Johnson (twisted-ring) counter:** Q3' fed back to D0 → **2n states** (4 FFs → 8 states).

#### Frequency divider with T flip-flops (Titas Gas)
- 100 MHz clock → T flip-flop (T = 1) → **50 MHz** → second T flip-flop (T = 1) → **25 MHz**.

```
100 MHz : |‾|_|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_
 50 MHz : |‾‾‾|___|‾‾‾|___|‾‾‾|___|‾‾‾|___
 25 MHz : |‾‾‾‾‾‾‾|_______|‾‾‾‾‾‾‾|_______
```

### Worked numeric examples
**Example 1 — counting range from frequency (Janata Bank)**
256 kHz clock, last flip-flop gives 2 kHz → division = 256/2 = 128 = 2⁷ → **7 flip-flops**, counting range **0 to 127**.

**Example 2 — FSM flip-flops (PetroBangla)**
Clock period 10 s. RED 100 s = 10 states, YELLOW 40 s = 4 states, GREEN 80 s = 8 states → total **22 states** → ⌈log₂ 22⌉ = **5 flip-flops** (2⁴ = 16 < 22 ≤ 32).

**Example 3 — flip-flops for MOD-N**
MOD-12 → ⌈log₂ 12⌉ = 4; MOD-60 (seconds counter) → 6; MOD-100 → 7.

### Finite State Machine (FSM) — brief
- An **FSM** is a sequential system that only ever exists in one of a fixed number of **states**, moving between them based on inputs, and built from flip-flops (state memory) plus combinational logic (next-state and output logic).
- Classic example: a traffic light cycling between **RED, YELLOW and GREEN**, where each state lasts a fixed time before the FSM moves to the next state — this is really just a **counter/sequencer** with special-purpose states instead of plain binary counting.
- **Moore machine:** output depends only on the state. **Mealy machine:** output depends on state + input (not from GfG).

### Clock choice and cost (SGFL)
- Clock sources: **crystal oscillator** (very accurate, more expensive), **RC oscillator / 555 timer** (cheapest, less accurate), **PLL** (multiplies a reference). For lowest cost where precision is not critical, use an **RC or 555-based clock**; for timekeeping accuracy, a low-cost 32.768 kHz watch crystal (not from GfG — engineering practice).

### Advantages and disadvantages of flip-flops (GfG)
| Advantages | Disadvantages |
|---|---|
| Stores binary data (memory) | Race-around in JK |
| Edge-triggering reduces timing problems | Complex timing analysis |
| Synchronises circuits | Propagation delay |
| Building block of registers, counters, memory | More power and chip area |

### Common exam traps & quick MCQ facts
- Flip-flop stores **1 bit**; it is the basic memory element (1-bit storage circuit).
- D flip-flop: next output = present input.
- T flip-flop with T = 1 divides frequency by 2.
- SR: S = R = 1 not allowed; JK: J = K = 1 toggles.
- Latch = level-triggered; flip-flop = edge-triggered.
- Ripple counter = asynchronous (slower); synchronous counter = common clock (faster).
- Flip-flops for N states = ⌈log₂ N⌉.
- n FFs: binary counter 2ⁿ states, ring counter n states, Johnson counter 2n states.
- Decade counter resets at 1010 using NAND(Q3, Q1).
- Race-around is removed by the **master-slave** JK flip-flop.
- JK characteristic equation: Q⁺ = JQ' + K'Q; D: Q⁺ = D; T: Q⁺ = T ⊕ Q.

### How to answer the previous questions
- **"Present input = next output"** → D flip-flop. **"Basic memory element" / "1-bit storage circuit"** → flip-flop. **"Data stored by a flip-flop"** → 1 bit.
- **"256 kHz → 2 kHz counting range"** → Example 1 (0–127).
- **"Output of a given circuit"** → identify the latch/flip-flop and read the truth table.
- **"Latch vs flip-flop (with figure) / D latch vs D flip-flop / register vs latch"** → the three comparison tables + timing sketch.
- **"RS flip-flop truth table and features"** → SR tables + characteristic equation + features.
- **"What is a flip-flop?"** → bistable 1-bit memory, edge-triggered.
- **"4-bit ring counter"** → ring-counter bullet.
- **"100 MHz → 50/25 MHz with T flip-flops"** → frequency-divider section.
- **"Cheapest clock"** → clock-choice section.
- **"MOD-6 block diagram / MOD-10 ripple counter / 3-bit ripple counter"** → counter sections and diagrams.
- **"What is synchronous; why synchronise"** → synchronous vs asynchronous bullets.
- **"Combinational vs sequential (with diagram)"** → comparison table + mermaid.
- **"Traffic-light FSM flip-flops"** → Example 2 (5 flip-flops).

*Source (GfG): JK Flip Flop and SR Flip Flop, Latches in Digital Logic, Counters in Digital Logic — https://www.geeksforgeeks.org/digital-logic/jk-flip-flop-and-sr-flip-flop/ , https://www.geeksforgeeks.org/digital-logic/latches-in-digital-logic/ , https://www.geeksforgeeks.org/digital-logic/counters-in-digital-logic/. The FSM/traffic-light framing, ring/Johnson counter and excitation tables are standard textbook material (not from GfG in these exact pages).*

**Previous MCQ questions:**
- **In which flip flop the present input will be the next output?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*
- **A basic memory storage element in a digital system is:** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*
- **How much data a flip flop can store?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*
- **A binary counter is being pulsed by a 256 kHz clock signal. The output frequency from the last flip flop is 2kHz. Which one of the following is the counting range?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*
- **Which one is the output of the following digital logic circuit?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*
- **যে বর্তনী ১-বিট ডাটা সংরক্ষণ করতে পারে তা হলো-** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*

**Previous Written questions:**
- **What is Multiplexer? Difference between D latch and D flip-flop?** *[BCIC Assistant Programmer 14.02.2025 compact it 1328 (ET: BUET)]*
- **What is the difference between latch and flip-flop?** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 874 (ET: N/A)]*
- **(ii) R-S Flip-flop এর সত্যস্য সারণি ও বৈশিষ্ট আলোচনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 959-960 (ET: N/A)]*
- **(গ) Flip-Flop কী? একটি Multiplexer এর কার্যপদ্ধতি ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1075 (ET: N/A)]*
- **Difference between Register and Latch.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1151 (ET: KUET)]*
- **What is the difference between flip-flop and latch with figure?** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1190-1191 (ET: N/A)]*
- **What is the difference between latch and flip-flop?** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1227 (ET: N/A)]*
- **(b) Design a 4-bit ring counter using flip-flops. Write down its working principle using.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 687 (ET: N/A)]*
- **Given a 100MHz clock signal derive a circuit using T-flip flops of generate 50MHz and 25MHz clock signals. Draw a timing diagram for all the three clock signal.** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 823-824 (ET: BUET)]*
- **There are different types of clocks available in the market. What type of clock will you use to reduce the cost of SGFL Company?** *[SGFL Assistant General Engineer 2021 compact it 937 (ET: BUET)]*
- **MOD-6 বাইনারি কাউন্টার এর Block Diagram অংকন করুন।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1039 (ET: DPI)]*
- **Ripple counter কী? একটি তিন বিটের Asynchronous up ripple counter এর গঠন লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1077-1078 (ET: N/A)]*
- **(c) Draw the circuit diagram of a mod-10 asynchronous ripple up counter and explain its operation.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1132-1134 (ET: N/A)]*
- **What is synchronous? Why sequential circuit use synchronization.** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1189 (ET: N/A)]*
- **Difference between combinational and sequential circuits.** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 498 (ET: N/A)]*
- **(খ) Combinational এবং Sequential circuit এর মধ্যে পার্থক্য ডায়াগ্রাম সহকারে লিখুন।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 773 (ET: N/A)]*
- **Main difference between Combinational and Sequential circuits.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1151 (ET: KUET)]*
- **A traffic signal cycles from RED to YELLOW, YELLOW to GREEN and GREEN to RED. In each cycle RED is turned for 100 seconds, YELLOW is turned for 40 seconds and GREEN is turned for 80 seconds. The traffic has to be implemented using FSM. The only input to this FSM is a clock of 10 second period. The minimum number of flip-flops require to implement this FSM is?** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1455 (ET: BUET)]*

## Combinational Circuits (Half/Full Adder, Multiplexer, Decoder, Encoder) (2, 23)

### What is a combinational circuit?
- A **combinational circuit**'s output depends **only on its current inputs** — no memory of the past (compare with **sequential circuits**, which do remember, via flip-flops).
- Built only from logic gates; no clock, no feedback.
- Analogy: a calculator key-press → answer appears at once and depends only on the keys pressed now. A sequential circuit is like a lift that also remembers which floor it is on.

```mermaid
flowchart LR
    A["Inputs"] --> B["Combinational Circuit: gates only, no memory"]
    B --> C["Output depends only on CURRENT inputs"]
```

| Point | Combinational | Sequential |
|---|---|---|
| Output depends on | Present inputs only | Present inputs + past state |
| Memory | None | Yes (flip-flops/latches) |
| Clock | Not needed | Usually needed |
| Feedback | No | Yes |
| Examples | Adder, MUX, DEMUX, encoder, decoder, comparator | Flip-flop, counter, register |

### Design procedure (any combinational circuit)
1. Read the problem; decide the number of inputs and outputs.
2. Write the **truth table**.
3. Write SOP (from 1-rows) or POS (from 0-rows) for each output.
4. Simplify with Boolean algebra or a **K-map**.
5. Draw the logic diagram (AND–OR, or NAND–NAND for NAND-only).

### Half Adder
- Adds **two** 1-bit numbers (A, B), giving **Sum** and **Carry**. Built from just **one XOR gate** (Sum = A⊕B) and **one AND gate** (Carry = A·B).

| A | B | Sum | Carry |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

- **Limitation**: cannot accept a carry-in from a previous stage, so it can only add the very first (least significant) bit pair.
- Derivation: Sum = A'B + AB' = A ⊕ B; Carry = AB.

```mermaid
flowchart LR
    A["A"] --> X["XOR"]
    B["B"] --> X
    A --> N["AND"]
    B --> N
    X --> S["Sum = A XOR B"]
    N --> C["Carry = AB"]
```

#### Half adder with a 2:4 decoder + OR gate (BTCL)
- A 2:4 decoder with inputs A, B gives the four minterms D0 = A'B', D1 = A'B, D2 = AB', D3 = AB.
- **Sum = D1 + D2** (one OR gate); **Carry = D3** (taken directly).

### Full Adder
- Adds **three** 1-bit inputs (A, B, and a **carry-in**), giving Sum and **carry-out**. Needed to chain many bits together for real multi-bit addition.
- **Sum = A ⊕ B ⊕ Cin**. **Carry-out = AB + Cin(A⊕B)** (carry-out is high when 2 or more of the 3 inputs are 1 — a "majority" detector).
- **Built from 2 half adders + 1 OR gate**: the first half adder adds A and B; the second half adder adds that sum to Cin; the OR gate combines the two carry outputs.
- Can also be built from **9 NAND gates only**, or 9 NOR gates only.
- **Chaining full adders** (ripple-carry style: carry-out of one feeds carry-in of the next) builds a multi-bit adder.

#### Truth table (GfG)
| A | B | Cin | Sum | Cout |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 |

#### Deriving the expressions
- Sum = Σm(1,2,4,7) = A'B'C + A'BC' + AB'C' + ABC = **A ⊕ B ⊕ C** (1 when an odd number of inputs are 1; no K-map grouping possible — checkerboard).
- Cout = Σm(3,5,6,7). K-map pairs: AB (m6,m7), BC (m3,m7), AC (m5,m7) → **Cout = AB + BC + AC** (= AB + Cin(A ⊕ B)).

#### With basic gates (AND, OR, NOT) — Combined Bank 2025
- Sum: 3 NOT gates, 4 three-input AND gates (one per minterm), 1 four-input OR.
- Cout: 3 two-input AND gates (AB, BC, AC) + 1 three-input OR.

#### With 2 half adders + OR
```
HA1: S1 = A XOR B,     C1 = A·B
HA2: Sum = S1 XOR Cin, C2 = S1·Cin
Cout = C1 + C2 = AB + Cin(A XOR B)
```

```mermaid
flowchart LR
    A["A"] --> H1["Half Adder 1"]
    B["B"] --> H1
    H1 -->|"S1"| H2["Half Adder 2"]
    Ci["Cin"] --> H2
    H2 -->|"Sum"| S["Sum"]
    H1 -->|"C1"| O["OR"]
    H2 -->|"C2"| O
    O --> Co["Cout"]
```

#### NAND-only full adder (9 gates)
```
G1 = NAND(A, B)
G2 = NAND(A, G1)        G3 = NAND(B, G1)
G4 = NAND(G2, G3)       -> A XOR B
G5 = NAND(G4, Cin)
G6 = NAND(G4, G5)       G7 = NAND(Cin, G5)
Sum  = NAND(G6, G7)     -> A XOR B XOR Cin
Cout = NAND(G1, G5)     -> AB + Cin(A XOR B)
```
Explanation: G1–G4 is the 4-NAND XOR of A, B; G4–G7 plus the Sum gate is a second 4-NAND XOR (sharing G5); Cout = (G1·G5)' = AB + (A⊕B)Cin by De Morgan.

#### 2-bit adder from two 1-bit full adders (NPCBL)
- FA0 adds A0, B0, Cin = 0 → S0, C1. FA1 adds A1, B1, C1 → S1, C2 (final carry).
- Example: 11 + 01: FA0: 1+1+0 = 0 carry 1; FA1: 1+0+1 = 0 carry 1 → result **100**.
- This is a **ripple-carry adder**; n bits need n full adders, delay grows with n.

#### Counting the 1s in 3 inputs (BPSC 2022)
- Output is a 2-bit number (MSB, LSB) = count of 1s among A, B, C.
- LSB = 1 when the count is odd → **A ⊕ B ⊕ C**; MSB = 1 when the count ≥ 2 → **AB + BC + AC**.
- So the circuit is exactly a **full adder** (Sum = LSB, Cout = MSB).

#### Majority circuit (EGCB 2022)
| A | B | C | F |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 |
- Canonical SOP: F = Σm(3,5,6,7) = A'BC + AB'C + ABC' + ABC → minimal **AB + BC + AC**.
- Canonical POS: F = ΠM(0,1,2,4) = (A+B+C)(A+B+C')(A+B'+C)(A'+B+C) → minimal **(A+B)(B+C)(A+C)**.

### Multiplexer (MUX)
- A MUX is a **many-to-one selector**: it picks **one** of several data inputs to send to a single output, chosen by **select lines**.
- For **N** data inputs, exactly **log₂(N)** select lines are needed.

| MUX size | Select lines |
|---|---|
| 2×1 | 1 |
| 4×1 | 2 |
| 8×1 | 3 |
| 16×1 | 4 |

- `Y = S0'·I0 + S0·I1` for a 2×1 MUX.
- **4:1 MUX:** Y = S1'S0'·I0 + S1'S0·I1 + S1S0'·I2 + S1S0·I3. The two **select lines** form a 2-bit address: 00 → I0, 01 → I1, 10 → I2, 11 → I3. Circuit: 2 NOT gates, 4 three-input AND gates, 1 four-input OR.
- **8:1 MUX:** 3 select lines S2S1S0; Y = Σ (minterm of S2S1S0 · Ii); 8 four-input ANDs + 1 eight-input OR. Working: the select code turns on exactly one AND gate; that gate passes its data input to the OR and out.
- **Building a bigger MUX from smaller ones**: a `2ⁿ:1` MUX needs `2ⁿ − 1` many `2:1` MUX units (e.g. an 8:1 MUX needs 7 units of 2:1 MUX). To build size B from size-A MUXes: keep dividing B by A (B÷A=K1, K1÷A=K2, ...) until you reach 1, then **sum** all the K values.
  - GfG example: 64:1 from 4:1 → 16 + 4 + 1 = **21** MUXes.
- **MUX as a universal logic block**: any basic gate (NOT, AND, OR, and with two MUXes even NAND/NOR/XOR/XNOR) can be built from 2:1 MUXes by wiring the right constants/inputs to its data lines and select line.

#### 6×1 MUX from 2×1 MUXes (BIWTA)
- Needs 3 select lines (S2 S1 S0), because 2² = 4 < 6 ≤ 8.
- Level 1 (select S0): M1 picks I0/I1, M2 picks I2/I3, M3 picks I4/I5.
- Level 2 (select S1): M4 picks M1/M2.
- Level 3 (select S2): M5 picks M4 (S2 = 0) or M3 (S2 = 1).
- Total = **5** 2:1 MUXes (N − 1 for N inputs). Codes 110 and 111 are unused (don't care).

#### Implementing a function with a MUX — method
1. Choose some variables as select lines.
2. For each select combination, look at which minterms are 1 and write the remaining variable(s) as the data input (0, 1, X or X').
3. GfG example: f(A,B,C) = Σ(1,2,3,5,6) with don't care 7, A and B as select lines → data inputs are C, C', 1, C' or 1 (from the rows AB = 00, 01, 10, 11).

#### Worked example — BTCL 2017: F(A,B,C,D) = Σ(0,3,4,5,6,7), C D as select lines
| CD (select) | Minterms with this CD | Present in F? | Data input |
|---|---|---|---|
| 00 | 0, 4, 8, 12 | 0 (AB=00), 4 (AB=01) | **A'** |
| 01 | 1, 5, 9, 13 | 5 (AB=01) | **A'B** |
| 10 | 2, 6, 10, 14 | 6 (AB=01) | **A'B** |
| 11 | 3, 7, 11, 15 | 3 (AB=00), 7 (AB=01) | **A'** |
So I0 = A', I1 = A'B, I2 = A'B, I3 = A' with S1 = C, S0 = D. (If the exam means a 3-variable F(A,B,C), use the same table method.)

- **"Find f from a 4:1 MUX circuit"** questions: write Y = S1'S0'·I0 + S1'S0·I1 + S1S0'·I2 + S1S0·I3, put in what is wired to each Ii, then simplify.

### Demultiplexer (DEMUX)
- The **reverse** of a MUX: **one** input, **n** select lines, up to **2ⁿ** outputs — routes the single input to exactly one chosen output line.
- 1:4 DEMUX: Y0 = S1'S0'·D, Y1 = S1'S0·D, Y2 = S1S0'·D, Y3 = S1S0·D.
- A decoder with an enable input works as a DEMUX (enable = data line) — so "2-to-4 line decoder/demultiplexer" is one chip (e.g. 74139, not from GfG).

| Point | Multiplexer | Demultiplexer |
|---|---|---|
| Lines | Many inputs → 1 output | 1 input → many outputs |
| Select lines | log₂(inputs) | log₂(outputs) |
| Called | Data selector | Data distributor |
| Use | Parallel → serial, sharing one channel | Serial → parallel, distributing data |
| Practical example | Telephone/TDM line sharing, ADC channel select | Routing to memory banks, serial-to-parallel, TDM receiver |

**Multiplexing** (as a concept) = sending several signals over one shared channel; e.g. TDM, FDM in communication.

### Encoders and Decoders
| | Encoder | Decoder |
|---|---|---|
| Direction | **2ⁿ inputs → n outputs** | **n inputs → 2ⁿ outputs** |
| Active lines | Exactly **one input** active at a time | Exactly **one output** active at a time |
| Job | Compress many lines into a short code | Expand a short code into many lines |

- **Octal-to-binary encoder** (8 inputs → 3 outputs): `X=D4+D5+D6+D7`, `Y=D2+D3+D6+D7`, `Z=D1+D3+D5+D7`.
- **Encoder problem**: if **no** input is active, the output is `000` — the same as if `D0` were active — this **ambiguity** is fixed by adding a separate "valid" bit.
- **3-to-8 decoder**: each of the 8 outputs is a unique **minterm** of the 3 inputs, e.g. `D0=X'Y'Z'`, `D7=XYZ`, using AND gates with inverters for the complemented inputs.
- A decoder with **4 inputs** has 2⁴ = **16** outputs (4-to-16 decoder).
- **2-to-4 decoder:** D0 = A'B', D1 = A'B, D2 = AB', D3 = AB → 2 NOT + 4 AND gates.
- Decoder + OR gates can build **any** function (one OR per output, fed by the minterm lines).

### 7-segment display (common combinational application)
- Drives 7 LED segments (a–g) to show a decimal digit; a **BCD-to-7-segment decoder** converts a 4-bit BCD code into the right combination of high/low segment signals.

```
  _a_
 f   b
  _g_
 e   c
  _d_
```

| Digit | Segments HIGH | Digit | Segments HIGH |
|---|---|---|---|
| 0 | a b c d e f | 5 | a c d f g |
| 1 | b c | 6 | a c d e f g |
| 2 | **a b d e g** | **7** | **a b c** |
| 3 | a b c d g | 8 | all a–g |
| 4 | b c f g | 9 | a b c d f g |
(Common-cathode display: segment ON = HIGH. Common anode is the opposite.)

### Comparator (bonus)
- 1-bit comparator: A > B → AB'; A < B → A'B; A = B → (A ⊕ B)' (XNOR).

### Common exam traps & quick MCQ facts
- 8-input MUX → **3** select lines; 16-input → 4.
- Decoder with 4 inputs → **16** outputs.
- Half adder = 1 XOR + 1 AND; full adder = 2 HA + 1 OR.
- Full adder from NAND only = **9** gates; from NOR only = **9** gates (GfG).
- Sum = A ⊕ B ⊕ Cin; Cout = AB + BC + CA.
- 2ⁿ:1 MUX from 2:1 MUXes needs 2ⁿ − 1 units; 8:1 → 7; 4:1 → 3.
- MUX = data selector (many-to-one); DEMUX = data distributor (one-to-many).
- Encoder: 2ⁿ → n; decoder: n → 2ⁿ.
- Combinational circuits have **no memory**.
- Digit 7 on a 7-segment = a, b, c; digit 8 = all seven.

### How to answer the previous questions
- **"Select lines for an 8-input MUX"** → log₂8 = 3. **"Decoder with 4 inputs, outputs?"** → 16.
- **"What is a half adder? (block + logic diagram)"** → half-adder table, expressions and diagram.
- **"Design a full adder with basic gates / truth table / Sum and Cout"** → truth table + derivation + basic-gate list.
- **"Full adder using two half adders and an OR gate"** → HA1/HA2 box + diagram.
- **"Full adder using NAND only"** → 9-NAND listing.
- **"Truth table of a given full-adder circuit"** → GfG truth table.
- **"Count the number of 1s in 3 inputs"** → full adder (LSB = XOR, MSB = majority).
- **"Majority circuit, SOP and POS"** → majority truth table + canonical/minimal forms.
- **"2-bit adder from two full adders"** → ripple-carry section.
- **"MUX vs DEMUX with applications" / "Multiplexing"** → comparison table.
- **"Half adder with 2:4 decoder + OR"** → Sum = D1 + D2, Carry = D3.
- **"6×1 MUX from 2×1"** → 5-MUX tree.
- **"Draw 4:1 / 8:1 MUX, role of select lines"** → expressions, gate counts, working.
- **"Implement F = Σ(…) with 4:1 MUX, CD as select"** → table method worked example.
- **"Output f of a 4:1 MUX circuit"** → plug wired inputs into the 4:1 expression.
- **"2-to-4 decoder/DEMUX; which segments for 7 and 2"** → decoder expressions + 7-segment table (7 → a b c; 2 → a b d e g).

*Source (GfG): Half Adder, Full Adder, Multiplexers in Digital Logic, Encoders and Decoders in Digital Logic — https://www.geeksforgeeks.org/digital-logic/half-adder-in-digital-logic/ , https://www.geeksforgeeks.org/digital-logic/full-adder-in-digital-logic/ , https://www.geeksforgeeks.org/digital-logic/multiplexers-in-digital-logic/ , https://www.geeksforgeeks.org/digital-logic/encoders-and-decoders-in-digital-logic/*

**Previous MCQ questions:**
- **How many select line would be there if the inputs of a MUX are 8?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*
- **A decoder has four input lines. How many output lines will be there?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*

**Previous Written questions:**
- **Design a Full Adder circuit using basic logic gates (AND, OR, NOT). Draw the truth table, derive the Boolean expressions for the Sum (S) and Carry (C_{out}), and draw the complete circuit diagram.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1423 (ET: E-Zone)]*
- **What is half adder?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1450 (ET: N/A)]*
- **Design a full adder using NAND gates only.** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1439 (ET: BUET)]*
- **Design a full adder using two half adders and an OR gate?** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1339 (ET: N/A)]*
- **Truth Table from the following circuit (2-bit input A, B full adder with carry bit C_{in}).** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 314 (ET: N/A)]*
- **What is Half Adder circuit? Expalin with block diagram with logic circuit.** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 497 (ET: N/A)]*
- **Desugn a logic circuit that counts the number of 1s in 3 inputs (A, B, C) and outputs a two-bit binary number representing that count of 1s?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 683 (ET: N/A)]*
- **How do you design a logic circuit that has three inputs A, B, C and whose output will be high only when majority of the inputs are high. (a) Find truth table and (b) Show SOP and POS equation.** *[EGCB Assistant Engineer (CSE) 2022 compact it 715 (ET: BUET)]*
- **(a) Draw the logic diagram of Half-Adder the truth table of Full-Adder and use half Adder (S) and basic gates to build a Full-Adder.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 797 (ET: N/A)]*
- **Half adder এর সাহায্যে Full adder বাস্তবায়ন করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1080 (ET: N/A)]*
- **দুটি 1-bit full adder এর মাধ্যমে 2-bit full adder তৈরি করুন।** *[NPCBL Junior Technical Engineer 2019 compact it 1149 (ET: BUET)]*
- **What is the difference between a Multiplexer and a Demultiplexer? Explain one practical application of each in digital systems.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*
- **Multiplexing:** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 418 (ET: BUET)]*
- **একটি 2:4 ডিকোডার ও একটি OR গেট ব্যবহার করে একটি হাফ এডার ডিজাইন কর।** *[BTCL - JAM ( Technical) 05.04.2024 compact it 382 (ET: BUET)]*
- **Design 6 \times 1 MUX by using 2 \times 1 MUX** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 460 (ET: BUET)]*
- **একটি 4:1 Multiplexer এর Logic Diagram অঙ্কন করে দেখান?** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 697 (ET: DPI)]*
- **Design a 8\times 1 MUX and explain working procedure.** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 720 (ET: N/A)]*
- **Circuit of the following figure uses 4:1 Multiplexer, what is output of the function f?** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 857 (ET: N/A)]*
- **For 7 segments display the input is abcdefg. When a decimal digit or value is display then its equivalent segment is high. (i) Draw logic circuit for 2-to-4 Line Decoder/De-Multiplexer** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 927-928 (ET: CTI)]*
- **4:1 MUX এর লজিক ডায়াগ্রাম ডিজাইন করুন এবং Selection Line দুটির কাজ লিখুন।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1041 (ET: DPI)]*
- **(খ) Multiplexer কি? চিত্রসহ একটি Multiplexer এর গঠন ও কাজ বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1098 (ET: N/A)]*
- **চিত্রে প্রদর্শিত 7 segment display দেওয়া আছে এখন 7 ও 2 display এর জন্য কোন LED High হবে?** *[NPCBL Junior Technical Engineer 2019 compact it 1149 (ET: BUET)]*
- **Design $4\times1$ MUX with two selection line & 4 input (A,B,C,D) of the following sum of product (0,3,4,5,6,7) and CD as a selection line.** *[BTCL Assistant Manager (Technical) 2017 compact it 1253-1254 (ET: N/A)]*
