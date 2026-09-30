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

```mermaid
flowchart TD
    A[Logic Gates] --> B[Basic: AND, OR, NOT]
    A --> C[Derived: NAND, NOR]
    A --> D[Comparison: XOR, XNOR]
    C --> E[Universal: build ANY gate]
```

### The seven common gates
| Gate | Rule | Boolean form |
|---|---|---|
| AND | Output 1 only if **all** inputs are 1 | X = A·B |
| OR | Output 1 if **any** input is 1 | X = A+B |
| NOT | Inverts the single input | Y = A' |
| NAND | Opposite of AND — 0 only if **all** inputs are 1 | X = (A·B)' |
| NOR | Opposite of OR — 1 only if **all** inputs are 0 | X = (A+B)' |
| XOR | 1 only when inputs are **different** | X = A'B + AB' |
| XNOR | 1 only when inputs are the **same** | Y = AB + A'B' |

### Universal gates: NAND and NOR
- **NAND** and **NOR** are called **universal gates** because **either one alone** can build every other gate (AND, OR, NOT, XOR, XNOR) and therefore any digital circuit.
- **Why NAND is universal**: connecting both inputs of a NAND gate together turns it into a NOT gate; two NAND gates in a row give an AND gate; feeding each input through its own NAND-as-NOT before a final NAND gives an OR gate.
- **Proving NOR is universal** works the same way, mirrored: both inputs tied together gives NOT; cascading with NOT stages gives OR then AND.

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

### Advantages and disadvantages of universal-gate design
| Advantages | Disadvantages |
|---|---|
| Only **one** type of gate to manufacture/stock, simplifying design and maintenance | Complex functions may need **more** gates than a mixed design |
| Uniform, easy to mass-produce ICs | Extra gates add **power use** and **propagation delay** |

### Exam gotchas
- A single NOT/inverter using NAND needs the **minimum 1** NAND gate (both inputs tied to the same signal).
- XOR from NAND gates only needs **4** NAND gates (a classic circuit-design question).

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

```mermaid
flowchart LR
    A[Boolean Algebra] --> B[NOT: negation]
    A --> C[AND: conjunction]
    A --> D[OR: disjunction]
    B --> E[Combine with laws to simplify]
    C --> E
    D --> E
```

### Three basic operations
| Operation | Symbol | Rule |
|---|---|---|
| NOT | A' or ~A | Flips the value |
| AND | A·B | True only if **both** are true |
| OR | A+B | True if **either** is true |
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
| Associative | (A+B)+C=A+(B+C) |
| Distributive | A·(B+C)=AB+AC |
| Absorption | A+AB=A |
| De Morgan's | see below |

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

### Worked simplification example
- Simplify `Y = [(A + B)·C]'`:
  1. Apply De Morgan's first law to the outer complement: `(A+B)' + C'`
  2. Apply De Morgan's first law again to `(A+B)'`: `A'·B' + C'`
  3. Final simplified form: **`Y = A'B' + C'`**

### Absorption-style worked example
- `P + P·Q = P` — proven directly by a truth table: whatever Q is, `P + P·Q` always matches the value of `P` alone, so the `P·Q` term is redundant and can be dropped.

### Why simplification matters
- Fewer terms → **fewer gates** → cheaper, faster, less power-hungry circuits, and fewer chances for wiring mistakes. Boolean algebra and K-maps (see the K-Map topic) are the two main hand methods for this simplification.

*Source (GfG): Boolean Algebra, De Morgan's Law — https://www.geeksforgeeks.org/boolean-algebra/ , https://www.geeksforgeeks.org/maths/de-morgans-law/*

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

### Combinational vs Sequential
| | Combinational | Sequential |
|---|---|---|
| Output depends on | Only **current** inputs | Current inputs **+ past state** (memory) |
| Has memory? | No | Yes |
| Examples | Adder, MUX, Decoder | Flip-flop, Counter, Register |

```mermaid
flowchart LR
    A[Input] --> B[Sequential Circuit]
    C[Stored state / memory] --> B
    B --> D[Output]
    B --> C
```
The output feeds back to affect future behaviour — this feedback is what gives "memory."

### Latch vs Flip-Flop
| | Latch | Flip-Flop |
|---|---|---|
| Trigger | **Level**-triggered (reacts whenever input changes, while enabled) | **Edge**-triggered (reacts only at a clock edge, e.g. 0→1) |
| Clock dependence | Not tied to a clock | Tied to a clock signal |
| Used in | Asynchronous circuits | Synchronous circuits |
| Stability | Less predictable, can be unstable | More stable and predictable |
- A **register** is built from multiple flip-flops (or latches) working together to store multi-bit data.

### SR Latch / SR Flip-Flop
| S | R | Result |
|---|---|---|
| 0 | 0 | No change (hold) |
| 0 | 1 | Reset (Q=0) |
| 1 | 0 | Set (Q=1) |
| 1 | 1 | **Invalid / not allowed** |
- **PR** (preset) and **CLR** (clear) are extra asynchronous inputs used to force a known starting state when power is first turned on.

### JK Flip-Flop
| J | K | Result |
|---|---|---|
| 0 | 0 | No change |
| 0 | 1 | Reset |
| 1 | 0 | Set |
| 1 | 1 | **Toggle** |
- Fixes SR's invalid case: when J=K=1 it **toggles** instead of being undefined — this makes JK "more versatile" than SR.
- **Race-around condition**: if J=K=1 **and** the clock stays HIGH for too long, the output keeps toggling uncontrollably. Fixed by the **Master-Slave** JK design (see the Group B future topic) or by keeping the clock pulse very short.

### D Flip-Flop and T Flip-Flop
- **D (Data/Delay)**: output simply follows the input D at the clock edge — `Q(next) = D`. Prevents the SR-style invalid state by using one input only.
- **T (Toggle)**: `T=0` → no change; `T=1` → toggles output every clock edge, so its output frequency is **half** the clock frequency (this is exactly how a binary counter bit works).

### Counters
- A **counter** is a sequential circuit that counts clock pulses, moving through a defined sequence of states.
| Type | Clocking | Speed | Note |
|---|---|---|---|
| **Asynchronous (Ripple)** | Only the **first** flip-flop gets the clock; each next one is triggered by the previous one's output | Slower — delay adds up ("ripples") through the chain | Simpler to build |
| **Synchronous** | **Every** flip-flop shares the **same** clock signal | Faster — no cumulative delay | More control logic needed |
- **Number of flip-flops needed** for `n` states: at least `⌈log₂ n⌉`.
- **Decade (MOD-10) counter**: counts 0–9 then resets; a NAND-gate feedback from the outputs representing "10" (1010) forces a clear back to 0000.
- **Combinational vs sequential circuits** difference is the standard exam short-answer: combinational has no memory/feedback and reacts only to present inputs; sequential has memory (via flip-flops) and its output depends on present input **and** past state.

### Finite State Machine (FSM) — brief
- An **FSM** is a sequential system that only ever exists in one of a fixed number of **states**, moving between them based on inputs, and built from flip-flops (state memory) plus combinational logic (next-state and output logic).
- Classic example: a traffic light cycling **RED → GREEN → YELLOW → RED**, where each state lasts a fixed time before the FSM moves to the next state — this is really just a **counter/sequencer** with special-purpose states instead of plain binary counting.

*Source (GfG): JK Flip Flop and SR Flip Flop, Latches in Digital Logic, Counters in Digital Logic — https://www.geeksforgeeks.org/digital-logic/jk-flip-flop-and-sr-flip-flop/ , https://www.geeksforgeeks.org/digital-logic/latches-in-digital-logic/ , https://www.geeksforgeeks.org/digital-logic/counters-in-digital-logic/. The FSM/traffic-light framing is a standard textbook example (not from GfG in these exact pages).*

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

```mermaid
flowchart LR
    A[Inputs] --> B[Combinational Circuit: gates only, no memory]
    B --> C[Output depends only on CURRENT inputs]
```

### Half Adder
- Adds **two** 1-bit numbers (A, B), giving **Sum** and **Carry**. Built from just **one XOR gate** (Sum = A⊕B) and **one AND gate** (Carry = A·B).
| A | B | Sum | Carry |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |
- **Limitation**: cannot accept a carry-in from a previous stage, so it can only add the very first (least significant) bit pair.

### Full Adder
- Adds **three** 1-bit inputs (A, B, and a **carry-in**), giving Sum and **carry-out**. Needed to chain many bits together for real multi-bit addition.
- **Sum = A ⊕ B ⊕ Cin**. **Carry-out = AB + Cin(A⊕B)** (carry-out is high when 2 or more of the 3 inputs are 1 — a "majority" detector).
- **Built from 2 half adders + 1 OR gate**: the first half adder adds A and B; the second half adder adds that sum to Cin; the OR gate combines the two carry outputs.
- Can also be built from **9 NAND gates only**, or 9 NOR gates only.
- **Chaining full adders** (ripple-carry style: carry-out of one feeds carry-in of the next) builds a multi-bit adder.

### Multiplexer (MUX)
- A MUX is a **many-to-one selector**: it picks **one** of several data inputs to send to a single output, chosen by **select lines**.
- For **N** data inputs, exactly **log₂(N)** select lines are needed.
| MUX size | Select lines |
|---|---|
| 2×1 | 1 |
| 4×1 | 2 |
| 8×1 | 3 |
- `Y = S0'·I0 + S0·I1` for a 2×1 MUX.
- **Building a bigger MUX from smaller ones**: a `2ⁿ:1` MUX needs `2ⁿ − 1` many `2:1` MUX units (e.g. an 8:1 MUX needs 7 units of 2:1 MUX). To build size B from size-A MUXes: keep dividing B by A (B÷A=K1, K1÷A=K2, ...) until you reach 1, then **sum** all the K values.
- **MUX as a universal logic block**: any basic gate (NOT, AND, OR, and with two MUXes even NAND/NOR/XOR/XNOR) can be built from 2:1 MUXes by wiring the right constants/inputs to its data lines and select line.

### Demultiplexer (DEMUX)
- The **reverse** of a MUX: **one** input, **n** select lines, up to **2ⁿ** outputs — routes the single input to exactly one chosen output line.

### Encoders and Decoders
| | Encoder | Decoder |
|---|---|---|
| Direction | **2ⁿ inputs → n outputs** | **n inputs → 2ⁿ outputs** |
| Active lines | Exactly **one input** active at a time | Exactly **one output** active at a time |
| Job | Compress many lines into a short code | Expand a short code into many lines |
- **Octal-to-binary encoder** (8 inputs → 3 outputs): `X=D4+D5+D6+D7`, `Y=D2+D3+D6+D7`, `Z=D1+D3+D5+D7`.
- **Encoder problem**: if **no** input is active, the output is `000` — the same as if `D0` were active — this **ambiguity** is fixed by adding a separate "valid" bit.
- **3-to-8 decoder**: each of the 8 outputs is a unique **minterm** of the 3 inputs, e.g. `D0=X'Y'Z'`, `D7=XYZ`, using AND gates with inverters for the complemented inputs.

### 7-segment display (common combinational application)
- Drives 7 LED segments (a–g) to show a decimal digit; a **BCD-to-7-segment decoder** converts a 4-bit BCD code into the right combination of high/low segment signals.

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
