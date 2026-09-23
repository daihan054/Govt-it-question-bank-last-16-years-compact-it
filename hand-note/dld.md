# DLD (Digital Logic Design) — Hand Note

Source: `all-previous-year-answer/written-answers/dld.md` and `all-previous-year-answer/mcq-answers/dld.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Number Systems, Base Conversions, 2's Complement & Codes (49, 33)](#number-systems-base-conversions-2s-complement--codes-49-33)
2. [Logic Gates (AND, OR, NOT, NAND, NOR, XOR, XNOR) & Universal Gates (15, 34)](#logic-gates-and-or-not-nand-nor-xor-xnor--universal-gates-15-34)
3. [Combinational Circuits (Half/Full Adder, Multiplexer, Decoder, Encoder) (2, 23)](#combinational-circuits-halffull-adder-multiplexer-decoder-encoder-2-23)
4. [Sequential Circuits (Latches, Flip-Flops, Counters) (6, 18)](#sequential-circuits-latches-flip-flops-counters-6-18)
5. [Boolean Algebra, Laws & De Morgan's Theorem (4, 19)](#boolean-algebra-laws--de-morgans-theorem-4-19)
6. [Karnaugh Map (K-Map) Simplification (0, 21)](#karnaugh-map-k-map-simplification-0-21)
7. [Logic Families (TTL vs CMOS), IC Characteristics & Fan-in/Fan-out (1, 6)](#logic-families-ttl-vs-cmos-ic-characteristics--fan-infan-out-1-6)

# TOPIC which may come in future exam

1. [Encoders & Priority Encoders](#encoders--priority-encoders-0-0)
2. [Shift Registers (SISO, SIPO, PISO, PIPO)](#shift-registers-siso-sipo-piso-pipo-0-0)
3. [Programmable Logic Devices (PLA, PAL, ROM as Logic)](#programmable-logic-devices-pla-pal-rom-as-logic-0-0)
4. [Master-Slave Flip-Flop & Race-Around Condition](#master-slave-flip-flop--race-around-condition-0-0)
5. [Propagation Delay, Timing Diagrams & Setup/Hold Time](#propagation-delay-timing-diagrams--setuphold-time-0-0)
6. [Memory Devices (RAM vs ROM Types)](#memory-devices-ram-vs-rom-types-0-0)
7. [Code Converters (Binary–Gray, BCD–Excess-3)](#code-converters-binarygray-bcdexcess-3-0-0)
8. [Arithmetic Logic Unit (ALU) Design](#arithmetic-logic-unit-alu-design-0-0)
9. [Quine-McCluskey Tabulation Method](#quine-mccluskey-tabulation-method-0-0)
10. [Hazards in Digital Circuits (Static & Dynamic)](#hazards-in-digital-circuits-static--dynamic-0-0)

---

## Number Systems, Base Conversions, 2's Complement & Codes (49, 33)

### Why number systems matter
- A computer stores everything in **binary** (base 2), but humans find **decimal** (base 10) easier, and **octal**/**hexadecimal** give a shorter way to write binary. Digital design constantly needs to convert between these.

```mermaid
flowchart LR
    A[Decimal base-10] <--> B[Binary base-2]
    B <--> C[Octal base-8]
    B <--> D[Hexadecimal base-16]
```
Binary is the "hub": octal and hex both convert through binary because their bases (8, 16) are powers of 2.

### The four common bases
| System | Base | Digits used |
|---|---|---|
| Decimal | 10 | 0–9 |
| Binary | 2 | 0, 1 |
| Octal | 8 | 0–7 |
| Hexadecimal | 16 | 0–9, A–F |

### Conversion methods
- **Decimal → any base**: divide the **integer part** repeatedly by the base, keep remainders, read bottom-to-top; **multiply** the **fraction part** repeatedly by the base, keep the integer digit each time, read top-to-bottom.
  - Example: `(10.25)₁₀ = (1010.01)₂` — 10÷2 gives remainders 0,1,0,1 (bottom-up → 1010); 0.25×2=0.5→0, 0.5×2=1.0→1 (top-down → 01).
- **Any base → decimal**: multiply each digit by (base)^(position), position counted from 0 at the point, negative for fraction digits, then add.
  - Example: `(1010.01)₂ = 1×2³+0×2²+1×2¹+0×2⁰+0×2⁻¹+1×2⁻² = 8+2+0.25 = 10.25`.
- **Binary ↔ Octal**: group binary bits in **3s** (pad with leading zeros if needed); each 3-bit group = one octal digit.
- **Binary ↔ Hexadecimal**: group binary bits in **4s** (quads); each 4-bit group = one hex digit.
  - Example: `(1111011011)₂ → 0011 1101 1011 = (3DB)₁₆`.
- **Octal/Hex → Binary**: reverse of the above — expand each digit to its fixed-width binary group.

### 1's and 2's complement (representing negative numbers)
- **1's complement**: flip every bit (0→1, 1→0). Problem: it has **two representations of zero** (`0000` and `1111`), which complicates arithmetic.
- **2's complement**: 1's complement **+ 1**. This is the standard used in real computers because it has only **one zero** and needs no special "end-around carry" adjustment.
- **Steps**: (1) write the binary number, (2) invert every bit, (3) add 1 to the result.
  - Example: `1010011` → invert → `0101100` → +1 → **`0101101`**.
- **Sign bit**: the leftmost (MSB) bit tells the sign — **0 = positive, 1 = negative**. Positive numbers are stored as normal binary; negative numbers are stored as the 2's complement of their positive value.
- **Addition with 2's complement**: add normally in binary; **discard any carry out of the sign bit**. Example: `0111(+7) + 1110(-2) = 10101 → discard carry → 0101 (+5)`. ✓
- **Overflow**: happens when the carry **into** the sign bit differs from the carry **out of** the sign bit — the result no longer fits in the given number of bits.

### BCD and Excess-3 codes
- **BCD (Binary Coded Decimal)**: each decimal digit (0–9) gets its own **4-bit binary** code — e.g. 9 = `1001`. Used where exact decimal precision matters (calculators, financial systems, digital clocks).
- **Excess-3 code**: take the BCD value and **add 3** (`0011`). It is "self-complementing", which makes decimal subtraction by complement simpler.
  - Example: Excess-3 of 9 = `1001 + 0011 = 1100`.
  - The bit patterns `0000` and `1111` are **never used** in Excess-3.

### Gray code (brief, ties to number systems)
- **Gray code**: consecutive values differ by **only one bit**, which avoids glitches when multiple bits would otherwise change at once (used in rotary encoders — see the Code Converters future topic for the full conversion formulas).

### Other common exam facts
- **Nibble** = 4 bits (half a byte). **Byte** = 8 bits.
- **ASCII**: a 7-bit (or 8-bit extended) code for characters; **ASCII-8** can represent 2⁸ = **256** unique characters/symbols.
- **Unicode** commonly uses **16 bits** (UTF-16) as its base code unit, to support many more world languages than ASCII.
- **Parity bit**: one extra bit added to a code to make the total number of 1-bits even (**even parity**) or odd (**odd parity**), used for simple error detection.
- A computer **cannot work directly on decimal** — internally, everything reduces to binary (0/1), since digital circuits only recognise two voltage levels.

*Source (GfG): Base Conversions for Number System, Two's Complement, Excess-3 Code — https://www.geeksforgeeks.org/digital-logic/number-system-and-base-conversions/ , https://www.geeksforgeeks.org/digital-logic/twos-complement/ , https://www.geeksforgeeks.org/digital-logic/excess-3-code/. Nibble/ASCII/Unicode/parity facts are standard exam knowledge (not from GfG in these exact pages).*

**Previous MCQ questions:**
- **What is the 2's complement of (65)_{16} number?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*
- **What is the result of the binary sum 10101+1011?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*
- **A computer system needs to store 100 different symbols. In this case, how many bits of data is required for each symbol?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*
- **The greatest negative number which can be stored in computer that has 8-bits work length and use 2's complement arithmetic is ______.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*
- **(1111111101)_2 = (?)_{10}** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*
- **Find out 2's complement value of 11100101.** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*
- **(2023)_{10} = (?)_{16}** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*
- **A computer has main memory of 960 Kb. What is the exact number of bytes contained in this memory?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*
- **Which of the following numbers is the next sequence number of 77_8 in Octal number system?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)]*
- **If a processor has 8-bit register, what is the value of (11111111)_2 represented in 2's complement form-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*
- **নিম্নের কোন লজিক অপারেশনটি সঠিক?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*
- **বিসিডি কোডে বিট সংখ্যা কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*
- **বাইনারি পদ্ধতির যোগে 1+1+1 = কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*
- **bit এর সংখ্যার বিচারে নিচের কোন ক্রমটি সঠিক?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*
- **Suppose you have an 8-bit binary number N. Which of the following operations does not change its lower 4 bits?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)]*
- **Which of the following values is the correct value of this hexadecimal code 1F.01B?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 137 (ET: N/A)]*
- **Suppose you have an 8-bit binary number N. Which of the following operations does not change its lower 4 bits?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)]*
- **Suppose, Y is an integer variable whose value is either 0 or 1. Which of the following is the equivalent of the statement. if(Y==0) Y=1; else Y=0;?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
- **Among the following which is not a divisor of - (1001011011110000000)_2?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*
- **Suppose you have an 8-bit binary number N. Which of the following operations does not change its lower 4 bits?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*
- **Which one is the binary representation of (1234567)_{10}?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)]*
- **Convert the binary number (1011010)_2 into hexadecimal?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*
- **‘b’ এর ASCII value কত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)]*
- **10000000 এর বাইনারী নম্বরটির 2's complement ফরম্যাটের মান কত (৮ বিট)?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*
- **Number of bits in 'BCD' code used in computing are-** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*
- **Number systems used in the computer is known as:** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*
- **________ are the two symbols present in the binary number system.** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*
- **How many unique signs could be specified by using ASCII-8?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*
- **Which one of the following is equivalent hexadecimal number of (734)_8?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 202 (ET: IBA)]*
- **A nibble is equal to:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*
- **দশমিক পদ্ধতির সংখ্যা 300_{(10)} কে Hexadecimal এ রূপান্তর করলে কত হবে?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*
- **10101111 ও 00110011 এর Bitwise OR এর ফলাফল কত?** *[BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*
- **(\text{B12})_{16} + (\text{5CA})_{16} = ?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*
- **What is the largest decimal value that can be represented by 12 bits?** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*
- **What is the binary of (68)_{10}?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*
- **1(one) nibble equal to—** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*
- **(2019)_{10} in Binary is ________.** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*
- **(11100010)_2 has a decimal value of ________.** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*
- **For some base r, the digits which are allowed in its representation are?** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)]*
- **The Ex-OR of this string 01010101 with 11111111 is ________.** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*
- **How many numerical bits of ASCII -8 codes?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*
- **How many bits in Unicode?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*
- **On which number system computer does not work?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*
- **What is the Hexadecimal form of (2016)_{10}?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*
- **When we subtract 3 from 2, the answer is-** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*
- **When the hexadecimal value ABCD in a 32-bit register is logically shifted right by two bits, which of the following is the resulting value in hexadecimal? [ একটি 32-bit register-এ থাকা hexadecimal মান ABCD কে logically right shift করা হলো 2 bit। তাহলে resulting hexadecimal মান কোনটি হবে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 212]]*
- **Which of the following is the Octal equivalent of the hexadecimal number 7B5? [ নিচের হেক্সাডেসিমাল সংখ্যা 7B5-এর সমতুল্য অক্টাল সংখ্যা কী হবে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 216]]*
- **Which number system is used internally by a computer? [ কম্পিউটার অভ্যন্তরে কোন সংখ্যা পদ্ধতি ব্যবহার করে? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*
- **What is the result of the binary sum?[ নিচের বাইনারি যোগফলের ফলাফল কত? ] 10101 + 1011** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 505]]*

**Previous Written questions:**
- **(a) Convert the following number:**
- **(b) Represent - 25 in 8 bit binary using 2's complement.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1350 (ET: N/A)]*
- **ডেসিমেল ৬১ এর বাইনারি মান কত?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1450 (ET: N/A)]*
- **$(\text{CDAB})_{16}$ কে অক্টাল এ রূপান্তর কর।** *[BTCL - JAM ( Technical) 05.04.2024 compact it 381 (ET: BUET)]*
- **Convert Decimal to Octal (423)_{10} and Decimal to Hexadecimal (3000)_{10}.** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 392 (ET: BUET)]*
- **কোড কী? BCD এবং Binary কোডের মধ্যে পার্থক্য লিখুন। তিনভিত্তিক সংখ্যা পদ্ধতি সম্পর্কে ব্যাখ্যা করুন।** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 407 (ET: N/A)]*
- **(9\text{D.AB}6)_{16} ও (306.51)_{10} যোগ করুন এবং ফলাফল বাইনারীতে প্রকাশ করুন। (110101) কোন সংখ্যা পদ্ধতির সংখ্যা হতে পারে বলে মনে করেন?** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 407 (ET: N/A)]*
- **Explain Binary digits, logical levels and digital waveforms using timing diagram.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 665 (ET: N/A)]*
- **Convert: (1741)_{10} = (?)_{16}** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 701 (ET: BUET)]*
- **Number Conversion: (i) (4673)_8 = (?)_{16} (ii) (7491)_{10} = (?)_{16}** *[CAAB Assistant Programmer (AP) 2022 compact it 725 (ET: N/A)]*
- **Computer এর Binary পদ্ধতি কোন সংখ্যার উপর প্রতিষ্ঠিত?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **BCD code – এ কতগুলি বিট থাকে?** *[DMLC Assistant Teacher (ICT) 2021 compact it 826 (ET: N/A)]*
- **(b) Convert the following Octal number into Decimal and Hexadecimal: (651)_8** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 891 (ET: N/A)]*
- **Binary Number system এর Base কত?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 943 (ET: N/A)]*
- **(i) (1\text{AC})_{16} = (?)_{2}\text{ and }(?)_{10}** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 974 (ET: BUET)]*
- **(ii) What is the Excess-3 code of 1010?** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 974 (ET: BUET)]*
- **There are different number systems. i. Convert (10010.101)_2 = (?)_{10} ii. (543)_{10} = (?)_{16}** *[Sonali & Janata Bank Officer (IT) 2020 compact it 989 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **Convert (343)_{10} to binary and Hexadecimal.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1034 (ET: BUET)]*
- **(1111001101011)_2 কে অক্টাল ও হেক্সাডেসিম্যালে রূপান্তর করুন।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1038 (ET: DPI)]*
- **(ক) Parity bit কী? $(17.625)_{10}$ কে বাইনারি এবং $(\text{AB.C})_{16}$ কে দশমিক সংখ্যায় প্রকাশ করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1071 (ET: N/A)]*
- **(খ) $(3\text{D}.4\text{C})_{16}$ এবং $(514.6)_8$ কে বাইনারি সংখ্যায় পরিবর্তন করে যোগ এবং যোগফল হেক্সাডেসিমালে প্রকাশ করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1071-1072 (ET: N/A)]*
- **(b) Solve the problem: $3.5_{10} + 2.4_8 + 1A.7_{16} = (?)_{16}$** *[BPSC Assistant Programmer (CSE) 2019 compact it 1132-1134 (ET: N/A)]*
- **$(12345)_{10} = (?)_8$** *[Bangladesh Bank Assistant Programmer 2019 compact it 1156 (ET: DU)]*
- **Convert $(2345)_{10}$ to Hexadecimal and $(\text{ABCD})_{16}$ to octal number.** *[ICT Ministry Assistant Programmer 2017 compact it 1240 (ET: N/A)]*
- **a) Describe the binary and hexadecimal numbering methods with numerical examples.** *[Ministry of Finance Programmer 2013 compact it 1269 (ET: N/A)]*
- **b) Why does the computer require number conversion?** *[Ministry of Finance Programmer 2013 compact it 1270 (ET: N/A)]*
- **2-এর পরিপূরক পদ্ধতি কী? 2-এর পরিপূরক পদ্ধতি ব্যবহার করে (-15)_{10} থেকে (+11)_{10} বিয়োগ করুন।** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 406 (ET: N/A)]*
- **BCD Addition: 00010011 + 00100110** *[NPCBL Junior Assistant Manager (ICT) 2022 compact it 644 (ET: BUET)]*
- **(a) For two 8bit binary numbers. What will be output values in 2’s complement format: (i) (10000000+10000000) (ii) (11111111-01111111)** *[BPSC Assistant Programmer (CSE) 2019 compact it 1138 (ET: N/A)]*
- **How many bits have to change to convert int A to int B. Sample A=31 and B=14.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1164 (ET: N/A)]*
- **(b) Represent - 25 in 8 bit binary using 2's complement.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 76]]*
- **X = 00110, Y = 11100 are represented in 5-bit signed 2's complement system. Then their sum X + Y in 6-bit signed 2's complemented representation is? (05)** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 310]]*
- **Convert the following octal number into decimal and hexadecimal: (651.124)_8.** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 397]]*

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

## Karnaugh Map (K-Map) Simplification (0, 21)

### What is a K-Map?
- A **Karnaugh Map (K-Map)** is a grid-based, visual way to simplify a Boolean expression, **without** doing long algebraic steps — it works by grouping adjacent 1s (for SOP) or 0s (for POS) in a truth table laid out as a grid.

```mermaid
flowchart TD
    A[Write minterms as 1s in the grid] --> B[Group adjacent 1s in sizes 1,2,4,8...]
    B --> C[Each group -> one simplified product term]
    C --> D[OR all terms together = final SOP]
```

### Steps to solve with a K-Map
1. Pick the correct K-map size for the number of variables (2, 3, 4 variables → 4, 8, 16 cells).
2. Mark a **1** in every cell that is a given minterm (for **SOP**) — or a **0** for every maxterm (for **POS**).
3. Group **adjacent** 1s into rectangles whose size is a **power of 2** (1, 2, 4, 8, 16 cells) — bigger groups give simpler terms.
4. Each group becomes one product term (keep only the variables that stay **constant** across the whole group; drop the ones that change).
5. **OR** all the group terms together for the final simplified **SOP** expression (or **AND** them for POS).

### Adjacency rule
- Cells are "adjacent" if their labels differ by exactly **one bit** — this is why K-map rows/columns are ordered `00, 01, 11, 10` (Gray code order), **not** `00, 01, 10, 11`, so that every side-by-side pair really does differ by one bit, including wrap-around from the first to the last column/row.

### Worked example (SOP, 3 variables)
`F(A,B,C) = Σ(1, 3, 6, 7)`:
- Group {1,3}: gives term **A'C**.
- Group {6,7}: gives term **AB**.
- Final: **F = A'C + AB**.

### Worked example (SOP, 4 variables)
`F(A,B,C,D) = Σ(0,1,2,3,12,13,14,15)`:
- Group {0,1,2,3}: gives **A'B'**.
- Group {12,13,14,15}: gives **AB**.
- Final: **F = AB + A'B'**.

### Don't-care conditions
- A "don't care" (marked `X`) is a minterm that **never actually occurs** in practice, so it can be treated as **either 0 or 1** — whichever helps form a **bigger group** and hence a simpler final expression.

### Advantages and disadvantages
| Advantages | Disadvantages |
|---|---|
| Fewer gates → simpler, cheaper circuits | Only practical for **2 to 4 variables** |
| Visual grouping avoids algebra mistakes | Gets hard to read/manage with 5+ variables |
| Faster than long Boolean-algebra simplification by hand | Larger problems need the Quine-McCluskey tabulation method instead (see Group B) |

*Source (GfG): Introduction of K-Map (Karnaugh Map) — https://www.geeksforgeeks.org/digital-logic/introduction-of-k-map-karnaugh-map/*

**Previous Written questions:**
- **Simplify the following boolean expression using 4 variable K-map: F(A,B,C,D) = ∑ m(0,3,5,7,8,10,11,12,13,14,15). Draw the K-map grid, clearly show your groupings (loops), and write the final simplified Sum-of-Products (SOP) expression.** [SO IT 25-07-2026]
- **Simplification using K-map?** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **(a) Consider the following logic circuit-** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1350 (ET: N/A)]*
- **b) Use the Karnaugh Map to simplify the following function. f(A,B,C) = A'B'C' + A'B'C + A'BC + A'BC' + ABC' + ABC** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1343 (ET: N/A)]*
- **Show minimal function using K-Map: F(A, B, C, D) = \sum(2, 8, 9, 11, 13, 15).** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 391 (ET: BUET)], [BICIC Assistant Programmer 2022 compact it 632 (ET: BUET)]*
- **6.8 Simplify the following boolean expression using 4 variable K-map: F(A,B,C,D)= \sum m(0,3,5,7,8,10,11,12,13,14,15). Draw the K-map grid, clearly show your groupings (loops), and write the final simplified Sum-of-Products (SOP) expression.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **(b) Simplify the following Boolean function using K-map.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 489 (ET: N/A)]*
- **Minimize the following function in SOP minimal form using K-map:** *[Teletalk Assistant Manager (IT) 2023 compact it 465 (ET: N/A)]*
- **Simplify F(A, B, C, D) = ACD + AB + \overline{D} + AC\overline{D} using K-map and draw the logic circuits.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 667 (ET: N/A)]*
- **Simplify using K-map with logic circuit.** *[Petrobangla Assistant Manager (IT) 16.09.2022 compact it 713 (ET: BUET)]*
- **(a) A comparator has two inputs A = A_1 A_0 and B = B_1 B_0 and one output F. Output becomes one whenever the value of A > B (i) Show the truth table for F. (ii) Simplify the function using K-Map.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 798 (ET: N/A)]*
- **Simplify \bar{A}\,\bar{B}\,\bar{C} + ABC + A\bar{B}\,\bar{C} using K-map.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 859 (ET: N/A)]*
- **Simplify the following K-map: (i) K-map for function F (ii) K-map for function F** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 879 (ET: BUET)]*
- **Draw the k-map for the equation:** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 922 (ET: N/A)]*
- **F = \bar{A}\bar{B}\bar{C} + A\bar{B}\bar{C} + \bar{A}\bar{B}C + \bar{A}BC + ABC, Simplify using K-map with logic circuit.** *[Janata Bank Ltd SO ( Assistant Network Engineer) 2020 compact it 1010-1011 (ET: N/A)]*
- **f(a, b, c, d) = \bar{a}b\bar{c}\bar{d} + \bar{a}\bar{b}\bar{c}d + \bar{a}b\bar{c}d + ab\bar{c}\bar{d} কে K-map এর সাহায্যে Simplify করুন।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1038-1039 (ET: DPI)]*
- **(গ) Min term কী? K-map-এর সাহায্যে সরল করুন: $\bar{A}\bar{B}\bar{C} + \bar{A}B + AB\bar{C} + AC$** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1074 (ET: N/A)]*
- **Simplify the expression: $F(A,B,C) = \bar{A}\bar{B}\bar{C} + \bar{A}B + AB\bar{C} + AC$, using k-map.** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1119 (ET: BUET)]*
- **(a) Simplify $F(A,B,C,D) = ACD+AB+\bar{D}+A\bar{C}D$ using K-map and draw the simplified circuit diagram.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1132-1134 (ET: N/A)]*
- **Using a Karnaugh map, simplify the function (A,B,C,D) = \Sigma 0,1,2,5,7,8,9,10,13,15 into Sum of Products form.** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5*8=40 [bitbox it book 385]]*
- **Simplify using K-Map/SOP F = \Sigma(1,3,5,9,11,12,13,14)** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 398]]*

## Logic Families (TTL vs CMOS), IC Characteristics & Fan-in/Fan-out (1, 6)

### What is a logic family?
- A **logic family** is a group of compatible ICs (chips) built with the same underlying semiconductor technology, sharing the same supply voltage and logic voltage levels, so chips from the same family can be wired together directly.

```mermaid
flowchart TD
    A[Logic Families] --> B[Bipolar: TTL, ECL, DTL, RTL]
    A --> C[Unipolar MOS: NMOS, PMOS, CMOS]
```

### TTL vs CMOS (the two most-asked families)
| Aspect | TTL (Transistor-Transistor Logic) | CMOS (Complementary MOS) |
|---|---|---|
| Built from | Bipolar transistors | Paired NMOS + PMOS transistors |
| Power use | Higher (~10 mW per gate) | Very low (~0.1 mW per gate) — power mainly used only while switching |
| Speed | Fast, moderate propagation delay (~10 ns) | Historically slower (~70 ns), though modern CMOS is fast too |
| Fan-out | ~10 | Very high, ~50 |
| Noise immunity | Moderate | Best among common families |
| ESD sensitivity | Less sensitive | **Very** sensitive to static discharge |
| Common use | Legacy industrial systems, test instruments | Microprocessors, memory chips, almost all modern ICs |

### Analog vs Digital circuits
- **Analog** circuits work with a **continuous** range of voltage values; **digital** circuits work with only **two** discrete levels (0/1, HIGH/LOW) — digital is more noise-resistant and easier to store/process exactly, at the cost of needing conversion (ADC/DAC) to interact with the real (analog) world.

### Key IC characteristics
| Term | Meaning |
|---|---|
| **Fan-in** | The number of inputs a single gate can accept |
| **Fan-out** | The maximum number of similar gate inputs one gate's output can safely **drive** without the signal degrading |
| **Propagation delay** | Time from an input change to the output responding (split into t_PLH low→high and t_PHL high→low) |
| **Noise margin** | How much unwanted noise voltage a circuit can tolerate before it misreads a 0 as a 1 (or vice versa) |
| **Power dissipation** | Average power = Vcc × average supply current |
- Devices from a **weaker-fan-out family driving too many gates** causes the voltage levels to degrade below what the receiving gates can reliably read.

### Why ICs over separate (discrete) components
- **Advantages**: far smaller size, lower cost at scale, lower power use, higher reliability (no soldered joints to fail).
- **Disadvantages**: one faulty component means replacing the **whole chip**; not good for very high-power jobs; cannot build inductors/transformers on-chip; limited flexibility once fabricated.

### Faults in digital systems (brief)
- **Transient faults**: temporary, often caused by noise/interference (a stray voltage spike flips one bit).
- **Permanent faults**: a physically broken component (a burnt-out gate, a cut wire) — these need repair/replacement to fix, unlike transient faults which usually clear on their own.

*Source (GfG): Introduction to logic family, Characteristics of Digital ICs — https://www.geeksforgeeks.org/digital-logic/introduction-to-logic-family/ , https://www.geeksforgeeks.org/electronics-engineering/characteristics-of-digital-ics/*

**Previous MCQ questions:**
- **What is the name of the following symbol?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*

**Previous Written questions:**
- **(c) Compare TTL and CMOS logic family in terms of-** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1351 (ET: N/A)]*
- **Describe the important characteristics of digital IC's.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 556 (ET: BIBM)]*
- **Difference between Analog and Digital Circuit.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 873 (ET: N/A)]*
- **(c) What is fan-in and fan out?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 891 (ET: N/A)]*
- **Sources of transient fault and permanent fault in a digital system consists of hardware and software? Example based on Hardware and software.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1036 (ET: BUET)]*
- **What is IC? Advantages of IC over discrete component circuit. Why do IC's need small power for their operation?** *[BTRC Assistant Director (Technical) 2019 compact it 1147 (ET: N/A)]*

## Encoders & Priority Encoders (0, 0)

**Why it may come:** Decoders and Multiplexers already appear heavily in this bank's Combinational Circuits questions; Encoders are the direct logical "reverse" of decoders and a very natural next question.

### What is an encoder?
- An **encoder** is the reverse of a decoder: it takes **2ⁿ** input lines (normally only **one** active at a time) and compresses them into an **n**-bit binary output code.

```mermaid
flowchart LR
    A["8 input lines (1 active)"] --> B[Encoder]
    B --> C["3-bit binary code"]
```

### Octal-to-Binary encoder (8-to-3)
- 8 inputs (Y7...Y0) → 3 outputs (A2, A1, A0).
- `A2 = Y4+Y5+Y6+Y7`, `A1 = Y2+Y3+Y6+Y7`, `A0 = Y1+Y3+Y5+Y7` — built entirely from OR gates.

### Decimal-to-BCD encoder
- 10 inputs (one per decimal digit 0–9) → 4-bit BCD output, using the same "OR the right inputs together" idea.

### Problems with a plain encoder
| Problem | Cause | Fix |
|---|---|---|
| All-zero output is ambiguous | Can't tell "no input active" from "input 0 active" | Add an extra **valid bit** |
| Undefined output | **More than one** input active at once | Use a **priority encoder** instead |

### Priority Encoder
- Assigns each input a **priority**; if several inputs are active together, only the **highest-priority** one is encoded.
- **4-to-2 priority encoder** example: D3 has the highest priority, D0 the lowest. Output: `X = D2+D3`, `Y = D1D2'+D3`, and a **valid bit** `V = D0+D1+D2+D3`.
- **Application**: microprocessors use priority encoders to decide which **interrupt** to service first when several interrupts arrive at once.

*Source (GfG): Encoders in Digital Logic — https://www.geeksforgeeks.org/digital-logic/encoder-in-digital-logic/*

## Shift Registers (SISO, SIPO, PISO, PIPO) (0, 0)

**Why it may come:** Flip-flops and counters are already core topics here; shift registers are the natural next building block — a group of flip-flops that moves stored bits left/right on every clock, a very standard exam item.

### What is a shift register?
- A **shift register** is a chain of flip-flops (usually D flip-flops) sharing one clock, where data **shifts** one position with every clock pulse.

```mermaid
flowchart LR
    A[Input] --> B[FF1]
    B --> C[FF2]
    C --> D[FF3]
    D --> E[FF4]
    E --> F[Output]
```

### Four basic types
| Type | Input | Output | Typical use |
|---|---|---|---|
| **SISO** (Serial-In Serial-Out) | One bit at a time | One bit at a time | Simple time-delay element |
| **SIPO** (Serial-In Parallel-Out) | One bit at a time | All bits at once | **Serial → parallel** converter |
| **PISO** (Parallel-In Serial-Out) | All bits at once | One bit at a time | **Parallel → serial** converter |
| **PIPO** (Parallel-In Parallel-Out) | All bits at once | All bits at once | Fast temporary storage/buffer |
- A **bidirectional** shift register can shift **left** (≈ multiply by 2) or **right** (≈ divide by 2), chosen by a mode-select signal.
- A **universal** shift register combines all of the above — it can shift left, shift right, load in parallel, or hold — selected by control lines.

### Shift-register counters
| Type | How it's wired | States for n flip-flops |
|---|---|---|
| **Ring counter** | Last flip-flop's output feeds straight back to the first | n states, self-decoding |
| **Johnson (twisted-ring) counter** | Last flip-flop's **inverted** output feeds back to the first | **2n** states — twice as many as a ring counter for the same flip-flop count |

*Source (GfG): Shift Registers in Digital Logic — https://www.geeksforgeeks.org/digital-logic/shift-registers-in-digital-logic/*

## Programmable Logic Devices (PLA, PAL, ROM as Logic) (0, 0)

**Why it may come:** K-map/Boolean simplification is already heavily tested; PLDs are the natural "how do we actually build this in hardware efficiently" follow-up, and a common Digital Logic Design chapter topic.

### What is a PLD?
- A **Programmable Logic Device** lets a designer **configure** a general-purpose chip to implement custom logic functions, instead of hand-wiring individual gates.

```mermaid
flowchart LR
    A[Inputs] --> B[AND array]
    B --> C[OR array]
    C --> D[Outputs]
```

### PLA (Programmable Logic Array)
- Has **both** the AND array and the OR array **programmable** — most flexible, can implement almost any set of Boolean functions efficiently (it only generates the product terms it actually needs, unlike a ROM which generates every possible minterm).

### PAL (Programmable Array Logic)
- Has a programmable **AND** array but a **fixed** OR array — less flexible than a PLA, but simpler, faster, and cheaper.

### Comparison
| Device | AND array | OR array |
|---|---|---|
| **PLA** | Programmable | Programmable |
| **PAL** | Programmable | Fixed |
| **ROM** (used as logic) | Fixed (all minterms) | Programmable |

### Advantages and disadvantages
| | Advantages | Disadvantages |
|---|---|---|
| PLA | Very flexible, efficient minterm usage | More complex, more expensive |
| PAL | Faster, cheaper, simpler to design | Less flexible than a PLA |

*Source (GfG): Programmable Logic Array — https://www.geeksforgeeks.org/digital-logic/programmable-logic-array/*

## Master-Slave Flip-Flop & Race-Around Condition (0, 0)

**Why it may come:** the plain JK flip-flop and its race-around problem are already tested in this bank; the Master-Slave design is the standard textbook **solution** to that exact problem, making it a very natural next question.

### The problem: race-around condition
- In a basic JK flip-flop, if **J=K=1** and the clock stays **HIGH** for longer than the gate delay, the output keeps **toggling uncontrollably** for as long as the clock is high — this is the **race-around condition**.

```mermaid
flowchart LR
    A[Master JK: active when CLK=1] --> B[Slave JK: active when CLK=0]
    B -->|feedback| A
```

### Master-Slave JK Flip-Flop
- Built from **two** JK flip-flops in series: a **Master** and a **Slave**, with the Slave's clock **inverted** relative to the Master's.
- **When clock = 1**: the Master reads J and K and updates; the Slave is **isolated** (frozen).
- **When clock = 0**: the Master is isolated (frozen); the Slave copies the Master's new state to the output.
- Because the two halves are never active at the same time, the output changes **only once per clock cycle** — the race-around problem disappears.

| J | K | Behaviour |
|---|---|---|
| 0 | 0 | Hold |
| 0 | 1 | Reset |
| 1 | 0 | Set |
| 1 | 1 | Toggle (safely, once per clock) |

*Source (GfG): Master-Slave JK Flip Flop — https://www.geeksforgeeks.org/master-slave-jk-flip-flop/*

## Propagation Delay, Timing Diagrams & Setup/Hold Time (0, 0)

**Why it may come:** timing diagrams and clock signals are already mentioned in this bank's Sequential Circuits questions (e.g. deriving clock frequencies with T flip-flops); the underlying timing vocabulary (propagation delay, setup/hold time) is the natural deeper follow-up.

### Propagation delay
- **Propagation delay** is the time between an input changing and the output finally responding — every real gate takes **some** time to react, it is never instant.
- **Formula (general form)**: `Propagation Delay = Distance ÷ Signal Speed` (for signals travelling along a wire/medium); inside a chip, it is dominated instead by transistor switching speed.
- Two components are usually named: **t_PLH** (delay from Low to High output) and **t_PHL** (delay from High to Low output).

```mermaid
flowchart LR
    A[Input changes] -->|propagation delay| B[Output finally changes]
```

### Setup time and hold time (for flip-flops)
| Term | Meaning |
|---|---|
| **Setup time** | Minimum time the data input must stay **stable BEFORE** the active clock edge |
| **Hold time** | Minimum time the data input must stay **stable AFTER** the active clock edge |
- If data changes **too close** to the clock edge (violating setup or hold time), the flip-flop's output becomes **unpredictable** (a "timing violation").

### Why this matters for circuit design
- Every path in a real circuit has some propagation delay; if different paths reach a gate at different times, the output can **glitch** temporarily before settling — this ties directly into the idea of **hazards** (see the Group B Hazards topic).
- **Clock skew**: the same clock edge arriving at different flip-flops at slightly different times (due to wire-length differences), which can also break setup/hold timing.

*Source (GfG): Propagation Delay — https://www.geeksforgeeks.org/electronics-engineering/propagation-delay/. Setup-time/hold-time and clock-skew details are standard sequential-circuit-design facts (not from this exact GfG page, which focuses on general signal propagation).*

## Memory Devices (RAM vs ROM Types) (0, 0)

**Why it may come:** this bank already asks BCD/number-representation and IC/logic-family questions; memory devices (how binary data is actually **stored**, not just processed) are a standard, closely related DLD/computer-architecture topic likely to appear next.

### RAM vs ROM
| Aspect | RAM (Random Access Memory) | ROM (Read Only Memory) |
|---|---|---|
| Volatility | **Volatile** — loses data when power is off | **Non-volatile** — keeps data without power |
| Read/Write | Both | Normally **read-only** |
| Speed | Faster | Slower |
| Use | Temporary working data while a program runs | Permanent firmware/boot instructions |

```mermaid
flowchart LR
    A[Memory] --> B[RAM: volatile, read/write]
    A --> C[ROM: non-volatile, mostly read-only]
    B --> D[SRAM]
    B --> E[DRAM]
    C --> F[PROM / EPROM / EEPROM]
```

### Types of RAM
| Type | Cell design | Speed | Use |
|---|---|---|---|
| **SRAM** (Static) | 4–6 transistors per bit, no refresh needed | Faster | CPU cache |
| **DRAM** (Dynamic) | 1 transistor + 1 capacitor per bit, needs periodic **refresh** | Slower, cheaper, denser | Main memory |

### Types of ROM
| Type | Programmed | Erasable? |
|---|---|---|
| **Mask ROM** | At the factory | No |
| **PROM** | Once, by the user (fuses) | No |
| **EPROM** | By the user | Yes — with **UV light** |
| **EEPROM** | By the user | Yes — **electrically**, in-circuit |
| **Flash memory** | By the user | Yes — electrically, in large **blocks** (fast) |

### Why both are needed
- **RAM** is used for anything the CPU is actively working on right now (fast, but forgotten on power-off). **ROM** stores the instructions needed to **start up** the system in the first place, since that must survive power being switched off.

*Source (GfG): Read-Only Memory (ROM), Random Access Memory (RAM) — https://www.geeksforgeeks.org/computer-organization-architecture/read-only-memory-rom/ , https://www.geeksforgeeks.org/computer-science-fundamentals/random-access-memory-ram/*

## Code Converters (Binary–Gray, BCD–Excess-3) (0, 0)

**Why it may come:** BCD, Excess-3, and base conversions already appear in this bank's Number Systems questions; a dedicated topic on the **circuits** that convert between these codes (not just doing it by hand) is the natural combinational-circuit-design follow-up.

### What is a code converter?
- A **code converter** is a combinational circuit that translates data from one binary code to another (e.g. plain binary ↔ Gray code, or BCD ↔ Excess-3).

```mermaid
flowchart LR
    A[Binary code] -->|XOR chain| B[Gray code]
    B -->|XOR chain| A
```

### Binary → Gray code
- **Rule**: the **MSB stays the same**; every other Gray bit = **XOR** of that binary bit with the binary bit just to its left.
- Formula: `g_n = b_n`, and `g_i = b_i ⊕ b_{i+1}` for the rest.
- Example (4-bit): binary `0110` → Gray `0101`.

### Gray → Binary code
- **Rule**: the **MSB stays the same**; every other binary bit = **XOR** of that Gray bit with the **binary** bit just computed to its left (i.e. a running/cascading XOR).
- Formula: `b_n = g_n`, and `b_i = b_{i+1} ⊕ g_i`.

### Why Gray code needs converting at all
- Gray code changes only **one bit** between consecutive values, which avoids glitches in hardware like **rotary encoders**, but arithmetic (add/subtract/compare) is far easier in plain binary — so systems convert Gray → binary before doing maths, and binary → Gray before sending to Gray-code-based hardware.

### BCD ↔ Excess-3 converter
- Since Excess-3 = BCD + 3 (see the Number Systems topic), a **BCD-to-Excess-3 converter** is simply a small combinational adder circuit that adds the constant `0011` to a 4-bit BCD input.

*Source (GfG): Code Converters - Binary to/from Gray Code — https://www.geeksforgeeks.org/digital-logic/code-converters-binary-to-from-gray-code/*

## Arithmetic Logic Unit (ALU) Design (0, 0)

**Why it may come:** Half/Full adders (the arithmetic building block of an ALU) are already tested heavily in this bank; the ALU is the natural "put it all together" next-level question, connecting Digital Logic to how a real CPU is built.

### What is an ALU?
- The **Arithmetic Logic Unit (ALU)** is the digital circuit inside a CPU that actually performs all arithmetic and logic **operations** on data.

```mermaid
flowchart LR
    A[Operand 1] --> C[ALU]
    B[Operand 2] --> C
    D[Function code] --> C
    C --> E[Result]
    C --> F[Status flags]
```

### Four operation categories
| Category | Examples |
|---|---|
| **Arithmetic** | Add, subtract, increment, decrement — built from chained full adders |
| **Logical** | AND, OR, XOR, NOT — bitwise, using ordinary logic gates |
| **Shift** | Logical shift, arithmetic shift, rotate — used for fast ×2/÷2 and bit manipulation |
| **Comparison** | Equal to, greater than, less than — used for branching/conditional instructions |

### Status flags
- The ALU also sets **flags** describing the result, commonly: **Zero (Z)**, **Carry (C)**, **Sign (S)**, **Overflow (V)** — these flags let the CPU make decisions (e.g. "jump if zero").

### Bus organisation (how the ALU connects to the rest of the CPU)
| Design | How it works | Trade-off |
|---|---|---|
| **One-bus** | All data shares a single path | Simple/cheap, but only one transfer at a time (slow) |
| **Two-bus** | Two buses feed operands into the ALU together | Faster — both operands read at once |
| **Three-bus** | Two buses in, one bus out | Fastest — read both operands **and** write the result in one clock cycle |

*Source (GfG): ALU Functions and Bus Organization — https://www.geeksforgeeks.org/computer-organization-architecture/introduction-of-alu-and-data-path/*

## Quine-McCluskey Tabulation Method (0, 0)

**Why it may come:** K-Map simplification is already one of the biggest topics in this bank; Quine-McCluskey is the standard next-level method taught right alongside K-maps for when a function has **more than 4 variables** (where K-maps stop being practical) — a very natural follow-up question.

### Why this method exists
- **K-maps** are easy to use for 2–4 variables, but become unmanageable for **5 or more**. The **Quine-McCluskey (tabulation) method** solves the same simplification problem using a **systematic table**, not a visual grid, so it scales to more variables (and can even be programmed into a computer).

```mermaid
flowchart TD
    A[List minterms in binary, grouped by number of 1s] --> B[Combine pairs differing by 1 bit]
    B --> C[Repeat until no more combining possible]
    C --> D[Remaining terms = Prime Implicants]
    D --> E[Build Prime Implicant table, pick Essential ones]
```

### Key terms
| Term | Meaning |
|---|---|
| **Implicant** | A group of adjacent minterms — a candidate product term |
| **Prime Implicant (PI)** | The **largest** implicant that cannot be combined any further |
| **Essential Prime Implicant (EPI)** | A PI that is the **only** one covering some particular minterm — it **must** be included in the final answer |

### Steps
1. Write every minterm in binary and group them by their **count of 1-bits**.
2. Compare terms in **adjacent** groups; if they differ by exactly **one** bit, combine them (replace that bit with a dash `-`).
3. Repeat step 2 on the newly combined terms until nothing more can be combined — the terms left over are the **Prime Implicants**.
4. Build a **Prime Implicant table**: rows = prime implicants, columns = original minterms; mark which PI covers which minterm.
5. Any minterm covered by only **one** PI makes that PI **essential** — include all essential PIs in the answer.
6. Combine the essential PIs (and any extra PIs still needed to cover leftover minterms) into the final simplified expression.

### Worked example (summary)
- `F(A,B,C,D) = Σm(0,1,2,4,6,8,9,11,13,15)` simplifies, after grouping and combining through the tabulation steps, to: **F = B'C' + A'D' + AD**.

### Advantages and disadvantages
| Advantages | Disadvantages |
|---|---|
| Works for **any** number of variables, unlike K-maps | Table size grows fast — many comparisons needed |
| No visual pattern-spotting needed — fully systematic | Slower than a K-map for small (≤4-variable) problems |
| Guarantees the true minimal SOP/POS | Manual use becomes impractical beyond ~6–7 variables — better suited to computer programs |

*Source (GfG): Quine McCluskey Method — https://www.geeksforgeeks.org/quine-mccluskey-method/*

## Hazards in Digital Circuits (Static & Dynamic) (0, 0)

**Why it may come:** propagation delay and timing are natural exam extensions once K-map/Boolean simplification and flip-flop timing are already tested; "hazards" is the standard next concept explaining **why** real circuits can briefly glitch even when the logic is correct on paper.

### What is a hazard?
- A **hazard** is a **temporary, unwanted glitch** in a circuit's output, caused by different signal paths having **different propagation delays** — so a change doesn't reach every part of the circuit at exactly the same instant.

```mermaid
flowchart LR
    A[Input changes] --> B[Path 1: short delay]
    A --> C[Path 2: longer delay]
    B --> D[Output momentarily wrong]
    C --> D
```

### Static hazard
- Output is **supposed to stay the same**, but **briefly glitches** before settling back to the correct value.
| Type | What happens |
|---|---|
| **Static-1 hazard** | Output should stay **1**, but dips to 0 momentarily |
| **Static-0 hazard** | Output should stay **0**, but jumps to 1 momentarily |
- Occurs in ordinary **combinational** circuits and is usually **easy to fix**: add a small **redundant gate/term** (a "consensus" term) that covers the transition, or add a delay buffer.

### Dynamic hazard
- Output is supposed to change **once** (0→1 or 1→0) but instead **oscillates multiple times** before settling on the correct final value.
- Happens only in **multilevel** circuits (more than 2 levels of gates), where several different-delay paths interact.
- **Much harder to fix** than a static hazard — cannot be removed with simple delay elements; needs careful redesign (or a fully synchronous design with edge-triggered flip-flops so glitches settle before the next clock edge is sampled).

### Comparison
| Aspect | Static Hazard | Dynamic Hazard |
|---|---|---|
| Output should | Stay constant | Change exactly once |
| Occurs in | Any combinational circuit | Only multilevel circuits |
| Fix difficulty | Easy (extra gate/delay) | Hard |

*Source (GfG): Difference Between Static and Dynamic Hazard — https://www.geeksforgeeks.org/digital-logic/difference-between-static-and-dynamic-hazard-need-updated-diagrams/*
