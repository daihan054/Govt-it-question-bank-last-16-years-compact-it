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
- Why binary? A digital circuit only knows **two voltage levels** — LOW (≈0 V → 0) and HIGH (≈5 V or 3.3 V → 1). Two levels are easy to tell apart even with noise, so binary is reliable and cheap.
- Analogy: decimal is the language people speak, binary is the language the machine speaks, and hex/octal are short-hand notes that make binary easy for people to read.

![The four number systems with their bases: decimal base 10 using digits 0-9, binary base 2 using 0-1, octal base 8 using 0-7, and hexadecimal base 16 using 0-9 and A-F](images/number-system-gfg.webp)

***The base is how many distinct digits exist, and the largest digit is always base − 1** — which is why octal has no 8 and binary no 2. The conversions: **decimal → any base, divide repeatedly by the base and read the remainders bottom-up**; **any base → decimal, multiply each digit by its positional weight and add**. The shortcuts that save time in an exam: **binary → octal, group the bits in 3s from the right**; **binary → hex, group them in 4s** — and expand back the same way, because 8 = 2³ and 16 = 2⁴. Know cold that **A=10 … F=15** and that **(1010)₂ = (12)₈ = (10)₁₀ = (A)₁₆**.

**2's complement** is the other half of this section and the part that carries marks. To negate a number, **invert every bit (1's complement) and add 1**. Its virtues: **zero has exactly one representation** (unlike 1's complement, which has +0 and −0), and **subtraction becomes addition**, so one adder circuit serves both. An **n-bit 2's complement** number spans **−2ⁿ⁻¹ to +2ⁿ⁻¹ − 1** — so 8 bits give **−128 to +127**, an asymmetric range because of that single zero. **Overflow** is detected when the **carry into the sign bit differs from the carry out of it**.

The codes to recognise: **BCD** stores each decimal digit in its own 4 bits (so 1001 is valid but 1010 is not), **Excess-3** is BCD plus 3 and is **self-complementing**, **Gray code** changes **only one bit between consecutive values** — which is why it is used on rotary encoders and in K-maps — and **ASCII** is 7 bits for 128 characters. (Diagram: GeeksforGeeks, "Number System and Base Conversions".)*
Binary is the "hub": octal and hex both convert through binary because their bases (8, 16) are powers of 2.

### The four common bases
| System | Base | Digits used | Bits per digit | Suffix / notation |
|---|---|---|---|---|
| Decimal | 10 | 0–9 | — | (25)₁₀ or 25D |
| Binary | 2 | 0, 1 | 1 | (1010)₂ or 1010B |
| Octal | 8 | 0–7 | 3 | (17)₈ or 17Q/17O |
| Hexadecimal | 16 | 0–9, A–F (A=10 … F=15) | 4 | (3F)₁₆, 3FH or 0x3F |

- **General rule:** a base-**r** system uses digits **0 to r − 1**. Base 3 (ternary) uses 0, 1, 2; base 5 uses 0–4.
- A digit string like **110101** is valid in **any base ≥ 2** (binary, octal, decimal, hex), because its largest digit is 1. The smallest possible base is always (largest digit + 1).
- **Positional (weighted) value:** N = Σ dᵢ × rⁱ, where i = 0 for the digit just left of the point, i = −1, −2… for fraction digits.

#### Ternary (base-3) — asked in NTRCA
Digits 0, 1, 2. Example: (212)₃ = 2×9 + 1×3 + 2×1 = 23. To convert 23 to base 3: 23÷3=7 r2, 7÷3=2 r1, 2÷3=0 r2 → (212)₃.

### Conversion methods
- **Decimal → any base**: divide the **integer part** repeatedly by the base, keep remainders, read bottom-to-top; **multiply** the **fraction part** repeatedly by the base, keep the integer digit each time, read top-to-bottom.
  - Example: `(10.25)₁₀ = (1010.01)₂` — 10÷2 gives remainders 0,1,0,1 (bottom-up → 1010); 0.25×2=0.5→0, 0.5×2=1.0→1 (top-down → 01).
- **Any base → decimal**: multiply each digit by (base)^(position), position counted from 0 at the point, negative for fraction digits, then add.
  - Example: `(1010.01)₂ = 1×2³+0×2²+1×2¹+0×2⁰+0×2⁻¹+1×2⁻² = 8+2+0.25 = 10.25`.
- **Binary ↔ Octal**: group binary bits in **3s** (pad with leading zeros if needed); each 3-bit group = one octal digit.
- **Binary ↔ Hexadecimal**: group binary bits in **4s** (quads); each 4-bit group = one hex digit.
  - Example: `(1111011011)₂ → 0011 1101 1011 = (3DB)₁₆`.
- **Octal/Hex → Binary**: reverse of the above — expand each digit to its fixed-width binary group.
- **Octal ↔ Hex**: always go **through binary** (octal → 3-bit groups → regroup in 4s → hex).
- Grouping rule for fractions: integer part is grouped **from the point leftwards**, fraction part **from the point rightwards** (pad zeros on the right).

#### Quick reference table
| Dec | Bin | Oct | Hex | | Dec | Bin | Oct | Hex |
|---|---|---|---|---|---|---|---|---|
| 0 | 0000 | 0 | 0 | | 8 | 1000 | 10 | 8 |
| 1 | 0001 | 1 | 1 | | 9 | 1001 | 11 | 9 |
| 2 | 0010 | 2 | 2 | | 10 | 1010 | 12 | A |
| 3 | 0011 | 3 | 3 | | 11 | 1011 | 13 | B |
| 4 | 0100 | 4 | 4 | | 12 | 1100 | 14 | C |
| 5 | 0101 | 5 | 5 | | 13 | 1101 | 15 | D |
| 6 | 0110 | 6 | 6 | | 14 | 1110 | 16 | E |
| 7 | 0111 | 7 | 7 | | 15 | 1111 | 17 | F |

Powers of 2 worth memorising: 2⁸=256, 2¹⁰=1024, 2¹²=4096, 2¹⁶=65536. Powers of 16: 16, 256, 4096, 65536.

### Worked conversions (styles seen in the question list)

**Example 1 — decimal → hex by division:** (2023)₁₀
- 2023 ÷ 16 = 126 r **7**; 126 ÷ 16 = 7 r **14 (E)**; 7 ÷ 16 = 0 r **7** → read upward → **(7E7)₁₆**.
- Similarly (2016)₁₀ = **7E0**, (300)₁₀ = **12C**, (1741)₁₀ = **6CD**, (7491)₁₀ = **1D43**, (543)₁₀ = **21F**, (3000)₁₀ = **BB8**, (2345)₁₀ = **929**, (343)₁₀ = **157**.

**Example 2 — decimal → binary:** (61)₁₀
- 61÷2=30 r1, 30÷2=15 r0, 15÷2=7 r1, 7÷2=3 r1, 3÷2=1 r1, 1÷2=0 r1 → **111101**.
- Also (68)₁₀ = 1000100, (2019)₁₀ = 11111100011, (343)₁₀ = 101010111.
- Shortcut: 2019 = 2047 − 28 → 11111111111 − 00000011100 = **11111100011**.

**Example 3 — decimal → octal:** (423)₁₀: 423÷8=52 r7, 52÷8=6 r4, 6÷8=0 r6 → **(647)₈**. (12345)₁₀ → **(30071)₈**.

**Example 4 — decimal fraction → binary:** (17.625)₁₀
- 17 = 10001. 0.625×2 = 1.25 → 1; 0.25×2 = 0.5 → 0; 0.5×2 = 1.0 → 1 → .101 → **(10001.101)₂**.

**Example 5 — binary/hex/octal → decimal**
- (1111111101)₂ = 1023 − 2 = **1021** (all ten 1s = 2¹⁰ − 1 = 1023, minus the missing 2).
- (11100010)₂ = 128+64+32+2 = **226**.
- (10010.101)₂ = 18 + 0.5 + 0.125 = **18.625**.
- (AB.C)₁₆ = 10×16 + 11 + 12/16 = **171.75**.
- (1F.01B)₁₆ = 31 + 0/16 + 1/256 + 11/4096 ≈ **31.0066**.
- (651)₈ = 6×64 + 5×8 + 1 = **425**; (651.124)₈ = 425 + 1/8 + 2/64 + 4/512 = **425.1640625**.

**Example 6 — octal ↔ hex through binary**
- (734)₈ → 111 011 100 → 1 1101 1100 → **(1DC)₁₆**.
- (4673)₈ → 100 110 111 011 → 1001 1011 1011 → **(9BB)₁₆**.
- (651.124)₈ → 110 101 001 . 001 010 100 → 1 1010 1001 . 0010 1010 → **(1A9.2A)₁₆**.
- (7B5)₁₆ → 0111 1011 0101 → 011 110 110 101 → **(3665)₈**.
- (CDAB)₁₆ → 1100 1101 1010 1011 → 001 100 110 110 101 011 → **(146653)₈**.
- (ABCD)₁₆ → **(125715)₈**.
- (1111001101011)₂ → octal 1 111 001 101 011 = **17153**; hex 1 1110 0110 1011 = **1E6B**.
- (1AC)₁₆ = 0001 1010 1100 = **(110101100)₂** = 256+128+32+8+4 = **428**.
- (1011010)₂ → 0101 1010 → **(5A)₁₆**.

**Example 7 — mixed-base arithmetic**
- (B12)₁₆ + (5CA)₁₆: 2+A=12 (C); 1+C=13 (D); B+5=16 → 0 carry 1 → **(10DC)₁₆**.
- 3.5₁₀ + 2.4₈ + 1A.7₁₆: 2.4₈ = 2.5; 1A.7₁₆ = 26.4375; total = 32.4375 → **(20.7)₁₆**.
- (3D.4C)₁₆ + (514.6)₈: 514.6₈ = 101 001 100 . 110 = (14C.C)₁₆; 3D.4C + 14C.C0 = **(18A.0C)₁₆**.
- (9D.AB6)₁₆ + (306.51)₁₀: 9D.AB6 ≈ 157.669; sum ≈ 464.179 → binary ≈ **111010000.0010110111…** (fraction is non-terminating; give 8–10 places).

**Example 8 — binary addition**
- Rules: 0+0=0, 0+1=1, 1+1=10 (0 carry 1), **1+1+1 = 11** (1 carry 1).
- 10101 + 1011 = 21 + 11 = 32 = **100000**.

### 1's and 2's complement (representing negative numbers)
- **1's complement**: flip every bit (0→1, 1→0). Problem: it has **two representations of zero** (`0000` and `1111`), which complicates arithmetic.
- **2's complement**: 1's complement **+ 1**. This is the standard used in real computers because it has only **one zero** and needs no special "end-around carry" adjustment.
- **Steps**: (1) write the binary number, (2) invert every bit, (3) add 1 to the result.
  - Example: `1010011` → invert → `0101100` → +1 → **`0101101`**.
  - Fraction example (GfG): `00111.001` → `11000.110` → +1 at the last bit → `11000.111`.
- **Shortcut:** copy bits from the right up to and including the first 1, then flip all bits to the left. 11100101 → keep "1", flip the rest → **00011011**.
- **Sign bit**: the leftmost (MSB) bit tells the sign — **0 = positive, 1 = negative**. Positive numbers are stored as normal binary; negative numbers are stored as the 2's complement of their positive value.
- **Range for n bits:** −2ⁿ⁻¹ to +2ⁿ⁻¹ − 1. 8 bits → **−128 to +127**; 4 bits → −8 to +7; 16 bits → −32768 to +32767.
- **Unsigned range:** 0 to 2ⁿ − 1 → 12 bits max = **4095**.
- **Sign extension** (GfG): copy the sign bit into new high bits. −2 = 1110 (4-bit) = 11110 (5-bit) = 111110 (6-bit).
- **Addition with 2's complement**: add normally in binary; **discard any carry out of the sign bit**. Example: `0111(+7) + 1110(-2) = 10101 → discard carry → 0101 (+5)`. ✓
- **Overflow**: happens when the carry **into** the sign bit differs from the carry **out of** the sign bit — the result no longer fits in the given number of bits. Simple test: adding two positives gives a negative, or two negatives gives a positive.

| Method | +5 (4-bit) | −5 (4-bit) | Zeros | Range (4-bit) |
|---|---|---|---|---|
| Sign-magnitude | 0101 | 1101 | Two (+0, −0) | −7 to +7 |
| 1's complement | 0101 | 1010 | Two | −7 to +7 |
| 2's complement | 0101 | 1011 | One | **−8 to +7** |

#### 2's-complement worked examples
| Question | Working | Answer |
|---|---|---|
| 2's complement of (65)₁₆ | 0110 0101 → 1001 1010 + 1 | **1001 1011 = (9B)₁₆** |
| −25 in 8 bits | +25 = 0001 1001 → 1110 0110 + 1 | **1110 0111** |
| Value of 11111111 (8-bit signed) | MSB 1 → negative; 2's comp = 00000001 | **−1** |
| Value of 10000000 (8-bit signed) | 2's comp = 10000000 = 128 | **−128** (most negative 8-bit number) |
| −15 − (+11) | −15 = 11110001, −11 = 11110101; add = 1 11100110 → drop carry | **11100110 = −26** |
| 10000000 + 10000000 (8-bit) | −128 + −128 = −256; result bits 00000000, carry in 0 ≠ carry out 1 | **00000000 with overflow** |
| 11111111 − 01111111 | −1 − 127 = −128 | **10000000**, no overflow |
| X=00110, Y=11100 (5-bit) → 6-bit sum | X=+6, Y=−4; sign-extend: 000110 + 111100 = 1 000010 → drop carry | **000010 (+2)** |
| 2 − 3 | 0010 + 1101 = 1111 | **−1** (1111 in 4-bit) |

### BCD and Excess-3 codes
- **BCD (Binary Coded Decimal)**: each decimal digit (0–9) gets its own **4-bit binary** code — e.g. 9 = `1001`. Used where exact decimal precision matters (calculators, financial systems, digital clocks).
  - BCD uses **4 bits per digit**; codes 1010–1111 are **invalid** (6 unused combinations).
  - (39)₁₀ in BCD = 0011 1001; in pure binary = 100111. BCD needs more bits but is easy to display.
- **BCD addition (GfG):** add each 4-bit group in binary; if a group > 1001 (9) **or** produces a carry, **add 0110 (6)** to correct it.
  - 0001 0011 (13) + 0010 0110 (26) = 0011 1001 = **39** (no group exceeds 9, no correction).
  - 0101 (5) + 1000 (8) = 1101 (>9) → +0110 = 1 0011 → **0001 0011 = 13**.
- **Excess-3 code**: take the BCD value and **add 3** (`0011`). It is "self-complementing", which makes decimal subtraction by complement simpler.
  - Example: Excess-3 of 9 = `1001 + 0011 = 1100`.
  - The bit patterns `0000` and `1111` are **never used** in Excess-3.
  - Excess-3 is **unweighted**; BCD (8421) is **weighted** (GfG).
  - Self-complementing means: 1's complement of XS-3 of d = XS-3 of (9 − d). XS-3 of 2 = 0101 → flip = 1010 = XS-3 of 7. ✓
  - Excess-3 of "1010": if it means decimal 10 → digits 1 and 0 → 0100 0011. (If read as decimal digits 1,0,1,0 → 0100 0011 0100 0011.)

| Point | BCD | Pure binary |
|---|---|---|
| Codes | Each decimal digit → 4 bits | Whole number → base 2 |
| 25 | 0010 0101 | 11001 |
| Bits used | More | Fewer |
| Arithmetic | Needs +6 correction | Direct |
| Use | Calculators, clocks, displays | General computing |

### Gray code (brief, ties to number systems)
- **Gray code**: consecutive values differ by **only one bit**, which avoids glitches when multiple bits would otherwise change at once (used in rotary encoders — see the Code Converters future topic for the full conversion formulas).
- Also called **reflected binary** or **unit-distance** code; named after **Frank Gray** (GfG). It is unweighted.
- Binary → Gray: MSB same, then each Gray bit = XOR of neighbouring binary bits. 1011 → 1 1 1 0 → **1110**.

### Bitwise operations (asked as number-system MCQs)
| Operation | Rule | Example |
|---|---|---|
| AND | 1 only if both 1 | Mask bits to 0 |
| OR | 1 if any 1 | 10101111 OR 00110011 = **10111111** |
| XOR | 1 if different | 01010101 XOR 11111111 = **10101010** (XOR with all 1s = complement) |
| Logical right shift by k | Fill 0s on the left; = divide by 2ᵏ | ABCD >> 2 = **2AF3** |

- **Keeping the lower 4 bits unchanged:** AND with 1s, OR with 0s or XOR with 0s in those positions. So `N OR 11110000`, `N XOR 11110000`, `N AND 11111111` keep the low nibble; `N AND 11110000` does not.
- **Bits to flip A to B** = number of 1s in A XOR B. A=31 (11111), B=14 (01110) → XOR = 10001 → **2 bits**.
- `if (Y==0) Y=1; else Y=0;` is the same as **Y = 1 − Y**, **Y = !Y** or **Y = Y ^ 1**.

### Other common exam facts
- **Nibble** = 4 bits (half a byte). **Byte** = 8 bits.
- **ASCII**: a 7-bit (or 8-bit extended) code for characters; **ASCII-8** can represent 2⁸ = **256** unique characters/symbols.
- ASCII values: 'A' = 65, 'a' = 97, so **'b' = 98**, '0' = 48.
- **Unicode** commonly uses **16 bits** (UTF-16) as its base code unit, to support many more world languages than ASCII.
- **Parity bit**: one extra bit added to a code to make the total number of 1-bits even (**even parity**) or odd (**odd parity**), used for simple error detection.
- A computer **cannot work directly on decimal** — internally, everything reduces to binary (0/1), since digital circuits only recognise two voltage levels.
- **Bits needed for N symbols** = ⌈log₂ N⌉. 100 symbols → 2⁶ = 64 < 100 ≤ 128 = 2⁷ → **7 bits**.
- Bit-size order: bit < nibble (4) < byte (8) < word (16/32) < KB.
- **960 KB** = 960 × 1024 = **983,040 bytes** (taking K = 1024).
- Next number after (77)₈ is **(100)₈** — like 99 + 1 = 100 in decimal.
- Divisibility trick: (1001011011110000000)₂ = 309,120 = 2⁷ × 3 × 5 × 7 × 23. Any option not built from these factors (e.g. 9, 11, 13) is "not a divisor".
- (1234567)₁₀ = (12D687)₁₆ = **100101101011010000111**₂ — easiest via hex.

### Digital signals, logic levels and waveforms
- **Binary digit (bit)** = 0 or 1. **Logic level**: positive logic → HIGH = 1, LOW = 0 (TTL: HIGH ≈ 2–5 V, LOW ≈ 0–0.8 V — not from GfG).
- A **digital waveform** is a series of HIGH/LOW pulses over time. A **periodic** clock has period T, frequency f = 1/T, duty cycle = (t_HIGH / T) × 100%.

```
Timing diagram for the bit pattern 1 0 1 1 0
      ___     _______
     |   |   |       |
 ____|   |___|       |____
     1   0   1   1   0
```
- Pulse parts: **rise time** (10% → 90%), **fall time** (90% → 10%), **pulse width** (50% points).

### Why a computer needs number conversion
- People enter and read **decimal**; circuits only process **binary**; programmers read memory dumps in **hex/octal** because they are compact. Conversion connects all three layers.

### Common exam traps & quick MCQ facts
- Base of binary = **2**; its two symbols are **0 and 1**.
- 1 nibble = **4 bits**; BCD uses **4 bits** per digit.
- ASCII-8 → **256** characters; Unicode (UTF-16) → **16 bits**.
- 8-bit 2's complement range **−128 to +127**; greatest negative = **−128**.
- 12-bit unsigned maximum = **4095**.
- 1 + 1 + 1 in binary = **11**.
- 2's complement has **one zero**; 1's complement and sign-magnitude have **two**.
- Excess-3 never uses **0000** or **1111**; it is self-complementing.
- BCD addition correction = **+6 (0110)**.
- XOR with all 1s = 1's complement.
- Logical right shift by 2 = divide by 4.
- Gray code: adjacent values differ by **one bit**.
- Computer does **not** work directly on decimal.

### How to answer the previous questions
- **"Convert (x)₁₀ to binary/octal/hex"** (2023, 300, 2016, 1741, 7491, 543, 343, 423, 3000, 12345, 2345, 61, 68, 2019) → repeated division, read remainders upward (Examples 1–3).
- **"Convert binary/octal/hex to decimal"** (1111111101, 11100010, 651, AB.C, 1F.01B, 10010.101) → positional weights (Example 5).
- **"Octal ↔ hex"** (734₈, 4673₈, 7B5₁₆, CDAB₁₆, ABCD₁₆, 651.124₈) → go through binary, regroup 3 ↔ 4 (Example 6).
- **"Fraction conversion"** (17.625, 10.25) → multiply fraction by base, read downward (Example 4).
- **"Mixed-base sum"** (B12+5CA, 3.5₁₀+2.4₈+1A.7₁₆, 3D.4C+514.6₈, 9D.AB6+306.51) → convert all to one base, add (Example 7).
- **"2's complement of …"** / **"represent −25"** / **"value of 11111111 or 10000000"** / **"subtract using 2's complement"** / **"overflow"** → 2's-complement worked-examples table.
- **"Bits needed for 100 symbols"** → ⌈log₂ N⌉ = 7.
- **"BCD addition / bits in BCD / BCD vs binary / Excess-3"** → BCD section and tables.
- **"Bitwise OR/XOR/shift, low 4 bits unchanged, bits to flip, if-else toggle"** → bitwise operations table.
- **"ASCII of 'b', ASCII-8, Unicode bits, nibble, next of 77₈, 960 KB in bytes, which number system computer uses"** → other exam facts.
- **"Explain bits, logic levels and waveforms"** → digital signals section with timing diagram.
- **"Why does a computer need conversion? Describe binary and hex with examples"** → why-conversion bullet + base table + Example 1.
- **"(110101) belongs to which number system?"** → any base ≥ 2; most likely binary.

*Source (GfG): Base Conversions for Number System, Two's Complement, Excess-3 Code — https://www.geeksforgeeks.org/digital-logic/number-system-and-base-conversions/ , https://www.geeksforgeeks.org/digital-logic/twos-complement/ , https://www.geeksforgeeks.org/digital-logic/excess-3-code/ ; Binary Coded Decimal — https://www.geeksforgeeks.org/dsa/bcd-or-binary-coded-decimal/ ; What is Gray Code? — https://www.geeksforgeeks.org/what-is-gray-code/. Nibble/ASCII/Unicode/parity facts and TTL voltage levels are standard exam knowledge (not from GfG in these exact pages).*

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
- Gates are based on **Boolean algebra**; HIGH voltage = 1, LOW voltage = 0 (positive logic).
- Analogy: a gate is like a door with a rule. AND door opens only if **both** keys are turned; OR door opens if **any** key is turned; NOT door does the opposite of what you ask.
- Logic gates are found in phones, laptops, tablets and memory devices (GfG).

![A two-input AND gate with its D-shaped symbol, inputs A and B, output A.B, its truth table showing output 1 only when both inputs are 1, and the Boolean expression F = x.y](images/logic-gates-gfg.webp)

*Every gate is defined by its **truth table**, and with **n inputs there are 2ⁿ rows** — so the two-input gate shown has 4.

| Gate | Output is 1 when | Expression |
|---|---|---|
| **AND** | **all** inputs are 1 | A·B |
| **OR** | **any** input is 1 | A+B |
| **NOT** | the input is 0 (the only **one-input** gate) | A′ |
| **NAND** | **not all** inputs are 1 | (A·B)′ |
| **NOR** | **all** inputs are 0 | (A+B)′ |
| **XOR** | the inputs **differ** (odd number of 1s) | A⊕B |
| **XNOR** | the inputs are **equal** | (A⊕B)′ |

**NAND and NOR are the universal gates** — and the reason is worth stating rather than memorising: from NAND alone you can build **NOT** (tie both inputs together), then **AND** (NAND followed by NOT), then **OR** (De Morgan: invert both inputs into a NAND). Since AND, OR and NOT suffice for any Boolean function, **NAND alone suffices for everything**. The same argument works for NOR. That is why chip fabs mass-produce NAND gates: **one gate type can implement an entire design**, and NAND is cheaper and faster in CMOS than AND.

Gate counts worth remembering: **NOT from NAND = 1**, **AND = 2**, **OR = 3**, and **XOR from NAND = 4** — which is exactly the four-gate circuit this section builds next. (Diagram: GeeksforGeeks, "Logic Gates".)*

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

```
   A ----+----------------+
         |                |
         |   +--------+   +--->|\
         +-->|        |        | G2 )---+
             |  G1    |    +-->|/       |      +--->|\
             | NAND   |----+            +----->|     | G4 )---- Y = A XOR B
         +-->|        |    |            +----->|    /
         |   +--------+    |   +--->|\   |     |/
   B ----+----------------+--->| G3 )---+
                              +--->|/

   G1 = (AB)'          G2 = (A . G1)'      G3 = (B . G1)'
   G4 = (G2 . G3)' = A XOR B          <-- FOUR NAND gates, nothing else
```

**XOR built from NAND gates only** — the standard demonstration that **NAND is a universal
gate**. Work it through: G1 gives **(AB)′**; G2 gives **(A·(AB)′)′ = A′ + AB**; G3 gives
**(B·(AB)′)′ = B′ + AB**; and G4 NANDs those two together, which simplifies to
**AB′ + A′B = A ⊕ B**.

| Gate built | NAND gates needed | NOR gates needed |
|---|---|---|
| **NOT** | **1** (tie both inputs together) | **1** |
| **AND** | **2** | 3 |
| **OR** | 3 | **2** |
| **XOR** | **4** | **5** |
| **XNOR** | **5** | **4** |

**Why universality matters in practice:** since AND, OR and NOT are enough to express any
Boolean function, and all three can be built from NAND alone, **a whole chip can be
fabricated from one repeated gate type**. That is cheaper to manufacture and easier to
verify — and in CMOS, **NAND is actually faster and smaller than AND**, because AND is
physically built as NAND followed by an inverter. **NOR is universal for the same reason**,
by the mirror-image argument through De Morgan's theorems.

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

## Combinational Circuits (Half/Full Adder, Multiplexer, Decoder, Encoder) (2, 23)

### What is a combinational circuit?
- A **combinational circuit**'s output depends **only on its current inputs** — no memory of the past (compare with **sequential circuits**, which do remember, via flip-flops).
- Built only from logic gates; no clock, no feedback.
- Analogy: a calculator key-press → answer appears at once and depends only on the keys pressed now. A sequential circuit is like a lift that also remembers which floor it is on.

| | **Combinational** | **Sequential** |
|---|---|---|
| Output depends on | **present inputs only** | present inputs **+ past state** |
| Memory | **none** | **yes** — flip-flops / latches |
| Clock | **not needed** | usually required |
| Feedback | **none** | **yes** |
| Examples | **adder, multiplexer, decoder, encoder, comparator, code converter** | **flip-flop, register, counter, shift register, RAM** |

**The defining test:** give a combinational circuit the same inputs twice and it gives the
same output both times — it has **no way to remember** that it has seen them before. That is
why it needs **no clock and no feedback**, and why its behaviour is fully captured by a
**truth table**.

**The four building blocks and their sizes**, which is what most questions turn on:

| Block | Function | Inputs → outputs |
|---|---|---|
| **Multiplexer (MUX)** | **many to one** — select one of several inputs | **2ⁿ data + n select → 1** |
| **Demultiplexer (DEMUX)** | **one to many** — route one input to a chosen output | 1 + n select → 2ⁿ |
| **Decoder** | activate **one** output line per input code | **n → 2ⁿ** |
| **Encoder** | produce the binary code of the active input | **2ⁿ → n** |

Two facts frequently examined: **a MUX is a universal logic element** — a 2ⁿ-to-1 MUX can
implement **any** n-variable Boolean function by wiring the truth-table outputs to its data
inputs; and **a decoder plus an OR gate** implements any SOP expression, since the decoder
generates every minterm.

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

```
   A ---+------>|\
        |       | XOR )------  Sum   = A XOR B
   B --+|------>|/
       ||
       |+------>|\
       |        | AND )------  Carry = A . B
       +------->|/

        A  B  |  Sum  Carry
        ------+-------------
        0  0  |   0     0
        0  1  |   1     0
        1  0  |   1     0
        1  1  |   0     1      <-- 1+1 = 10 binary: sum 0, carry 1
```

**The half adder adds two single bits** and needs exactly **one XOR and one AND**:
**Sum = A ⊕ B** and **Carry = A·B**. Read the last row of the truth table and the names
explain themselves — 1 + 1 = **10** in binary, so the sum bit is 0 and the carry is 1.

**Why XOR is the sum:** the sum bit is 1 exactly when the inputs **differ**, which is XOR's
definition. **Why AND is the carry:** a carry is generated only when **both** bits are 1.

**Why it is only "half" an adder** is the examined point: it has **two inputs and no way to
accept a carry coming in from the previous column**, so it can serve only the **least
significant bit** of a multi-bit addition. Adding a third input, C_in, gives the **full
adder** — and a full adder is literally **two half adders plus an OR gate**, with the first
half adder combining A and B and the second combining that result with C_in.

The same circuit appears elsewhere under different names: **XOR alone is a 1-bit comparator
for inequality** and a **parity generator**, and **AND alone is a 1-bit multiplier** — which
is why a half adder is also the basic cell of an array multiplier.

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

![Full adder gate-level circuit: inputs A and B enter an XOR gate whose output is XORed with C-IN to produce Sum, while two AND gates feed an OR gate to produce C-Out](images/full-adder-gfg.webp)

*The **full adder** at gate level — and you can see the **two half adders** inside it. The first **XOR** computes A⊕B (half adder 1's sum); the second XORs that with **C-IN** to give the final **Sum = A ⊕ B ⊕ C_in**. The two **AND** gates produce the two carries, and the **OR** merges them: **C_out = AB + C_in(A ⊕ B)**.

**Why a full adder is needed at all:** a **half adder has only two inputs** and cannot accept a carry from the previous column, so it can add only the **least significant bit**. The full adder's third input, C_in, is what lets adders be chained.

| | Inputs | Outputs | Gates |
|---|---|---|---|
| **Half adder** | A, B | Sum = A⊕B, Carry = AB | 1 XOR + 1 AND |
| **Full adder** | A, B, C_in | Sum = A⊕B⊕C_in, C_out = AB + C_in(A⊕B) | **2 XOR, 2 AND, 1 OR** |

Chain **n full adders**, each one's C_out feeding the next one's C_in, and you have an **n-bit ripple-carry adder** — simple, but slow, because the carry must **ripple through every stage** before the top bit is valid, giving a delay proportional to **n**. A **carry look-ahead adder** computes the carries in parallel from **generate (G = AB)** and **propagate (P = A⊕B)** terms, cutting the delay to roughly **O(log n)** at the cost of more gates. Note also that **a full adder can be built from two half adders plus one OR gate**, and that **Sum has an odd number of 1s**, which is why it doubles as a 3-input parity generator. (Diagram: GeeksforGeeks, "Full Adder in Digital Logic".)*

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

```
                 +---------------------------+
   Inputs ------>|   Combinational  Logic    |-------> Outputs
            +--->|                           |---+
            |    +---------------------------+   |
            |                                    |
            |    +---------------------------+   |
            +----|   Memory  (flip-flops)    |<--+
   present       +---------------------------+     next
    state               ^                          state
                        |
                      CLOCK
```

**A sequential circuit is combinational logic plus memory, with the memory's output fed
back as an input.** That feedback loop is the whole difference: the output depends not only
on what you apply now but on **what happened before**, which is what lets a circuit count,
remember and sequence.

| | **Synchronous** | **Asynchronous** |
|---|---|---|
| State changes | only on a **clock edge** | **as soon as an input changes** |
| Design | **easy to design and verify** | hard — prone to **race conditions** |
| Speed | limited by the slowest path | potentially **faster** |
| Used in | **almost everything** | small, speed-critical blocks |

**Latch vs flip-flop** is the other standard comparison: a **latch is level-triggered** — it
follows its input the whole time the enable is high — while a **flip-flop is edge-triggered**
and samples only at the instant of a clock transition. That makes flip-flops predictable
enough to build clocked systems from.

**The flip-flop types and their characteristic equations**, which get asked directly:
**SR** (Q⁺ = S + R′Q; **S = R = 1 is forbidden**), **D** (**Q⁺ = D** — one input, no illegal
state, used for storage), **JK** (**Q⁺ = JQ′ + K′Q**; it fixes SR by turning the forbidden
state into a **toggle**) and **T** (**Q⁺ = T ⊕ Q** — a JK with its inputs tied together).

The two models to name: a **Moore machine's output depends only on the state** (so it is
glitch-free and delayed by one clock), while a **Mealy machine's output depends on the state
*and* the current inputs** (faster, but it can glitch).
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

```
   CLK --->[ FF0 ]---Q0--->[ FF1 ]---Q1--->[ FF2 ]---Q2
            J=K=1          J=K=1          J=K=1
          (toggles)      (clocked by     (clocked by
                            Q0)              Q1)

   Q0 toggles every clock pulse        -> divides by 2
   Q1 toggles every 2 pulses           -> divides by 4
   Q2 toggles every 4 pulses           -> divides by 8

   count:  Q2 Q1 Q0  =  000, 001, 010, 011, 100, 101, 110, 111, back to 000
```

A **3-bit asynchronous (ripple) up-counter**. With **J = K = 1** every JK flip-flop is in
**toggle** mode, and because each one is clocked by the **previous flip-flop's output**
rather than by the system clock, the transition **ripples** along the chain — which is where
the name comes from.

**Each stage halves the frequency**, so a ripple counter is also a **frequency divider**: n
flip-flops divide the clock by **2ⁿ** and count **0 to 2ⁿ − 1**, giving **8 states** here.
To count down instead, clock each stage from the **Q′** of the previous one.

| | **Asynchronous (ripple)** | **Synchronous** |
|---|---|---|
| Clocking | each FF clocked by the **previous FF's output** | **all FFs share the system clock** |
| Speed | **slow** — delays **accumulate** down the chain | **fast** — all stages switch together |
| Glitches | brief **invalid intermediate states** while the ripple propagates | **none** |
| Circuit | **simplest**, fewest gates | needs extra AND gates to decide which FF toggles |

**The cumulative delay is the reason real designs use synchronous counters:** with n stages
the worst-case settling time is **n × t_pd**, so a wide ripple counter cannot be clocked fast,
and decoding its output mid-ripple yields **decoding spikes**. The trade is simply gates
against speed.

#### MOD-6 and MOD-10 ripple counters
- **MOD-6:** 3 flip-flops (2³ = 8 ≥ 6). Count 000 → 101; at **110** a 2-input NAND of Q2 and Q1 goes LOW and drives all CLR inputs → back to 000.
- **MOD-10 (decade):** 4 flip-flops. Count 0000 → 1001; at **1010** a NAND of **Q3 and Q1** clears all flip-flops → 0000. Outputs show 0–9 (BCD counter).

![Decade counter circuit: four JK flip-flops with J and K tied to Vcc, clocked in ripple fashion, with outputs Q0 to Q3 and a NAND gate taking Q1 and Q3 whose output drives the CLR input of all four flip-flops](images/decade-counter-gfg.png)

*A **decade (mod-10) counter**, and the NAND gate is the whole trick. Four flip-flops can count **0000 to 1111**, i.e. **16 states** — but a decade counter must stop at 9 and return to 0. So the NAND watches for the first unwanted state, **10 = 1010**, where **Q3 = 1 and Q1 = 1**. The moment both are high, the NAND output goes low and **clears every flip-flop at once**, snapping the count back to 0000. The count therefore runs **0 through 9**, ten states, and state 1010 exists only for a few nanoseconds.

**The general rule this demonstrates:** for a **mod-N counter**, decode the binary value of **N** with a gate and feed it to the asynchronous **CLEAR**; the number of flip-flops needed is the smallest **n** with **2ⁿ ≥ N**, so mod-10 needs **4**.

Notice that **J and K are tied to Vcc (both = 1)**, which puts every JK flip-flop in **toggle** mode — that is what makes it count at all. And because each flip-flop is clocked by the **previous one's output** rather than by the master clock, this is an **asynchronous (ripple)** counter: simple and few gates, but the delays **accumulate** down the chain, producing brief invalid intermediate states and limiting the speed. A **synchronous** counter clocks all flip-flops **together** from the common clock and uses extra gates to decide which should toggle — faster and glitch-free, which is why real designs use it. (Diagram: GeeksforGeeks, "Counters in Digital Logic".)*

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

## Boolean Algebra, Laws & De Morgan's Theorem (4, 19)

### What is Boolean algebra?
- **Boolean algebra** is a branch of mathematics where variables can only take **two** values (0/1, True/False) — it is the mathematical foundation behind every logic circuit.
- Introduced by **George Boole** (1854); applied to switching circuits by Claude Shannon (1938) (not from GfG).
- Why it exists: to write what a circuit does as a formula, then **simplify** that formula so the circuit needs fewer gates, less power and less cost (GfG).

| Law | AND form | OR form |
|---|---|---|
| **Identity** | A·1 = A | A+0 = A |
| **Null / Dominance** | A·0 = 0 | A+1 = 1 |
| **Idempotent** | A·A = A | A+A = A |
| **Complement** | **A·A′ = 0** | **A+A′ = 1** |
| **Double negation** | (A′)′ = A | |
| **Commutative** | AB = BA | A+B = B+A |
| **Associative** | A(BC) = (AB)C | A+(B+C) = (A+B)+C |
| **Distributive** | A(B+C) = AB + AC | **A + BC = (A+B)(A+C)** |
| **Absorption** | **A(A+B) = A** | **A + AB = A** |
| **Redundancy** | | **A + A′B = A + B** |
| **De Morgan** | **(A·B)′ = A′ + B′** | **(A+B)′ = A′·B′** |

**De Morgan's theorems are the ones that carry marks**, and the sentence to remember is:
**break the bar and change the sign** — split the overbar and swap AND for OR, or OR for AND.
They are what let any expression be rewritten in **NAND-only or NOR-only** form, which is why
they underpin universal-gate questions. They extend to any number of variables:
**(ABC)′ = A′ + B′ + C′**.

**The second distributive law, A + BC = (A+B)(A+C), has no equivalent in ordinary algebra**
— that is a favourite trap. So is the **dominance** law: **A + 1 = 1**, not 1+1=2, because
there are only two values in this algebra.

**Duality:** swap every **AND ↔ OR** and every **0 ↔ 1**, and a true statement stays true —
which is why the table above has two symmetric columns, and why proving one form gives you
the other free.

The canonical forms to name: **SOP (sum of products)** is an OR of AND terms and is built
from the **minterms where the function is 1**; **POS (product of sums)** is an AND of OR
terms, built from the **maxterms where it is 0**.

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

## Karnaugh Map (K-Map) Simplification (0, 21)

### What is a K-Map? (simple idea first)
- Think of a K-Map as a **truth table redrawn as a grid** so that neighbouring cells differ by only **one variable**. When two neighbours are both 1, that one variable can be thrown away. Doing this visually replaces long Boolean-algebra steps.
- Technical name: **Karnaugh Map (K-Map)**, a graphical method to minimize a Boolean function in **SOP** (group 1s) or **POS** (group 0s) form.

![A four-variable Karnaugh map with AB down the side and CD across the top in the order 00, 01, 11, 10, where the entire AB=00 row and the entire AB=11 row contain 1s and are each circled as a group of four](images/kmap-gfg.webp)

*A **4-variable K-map**, and the first thing to notice is the column order: **00, 01, 11, 10 — not 00, 01, 10, 11**. That is **Gray code**, and it is the reason the method works: **only one variable changes between neighbouring cells**, so adjacent 1s differ in exactly one variable and that variable can be eliminated.

**The grouping rules, which is where the marks are:**

- Groups must contain a **power of 2** cells — **1, 2, 4, 8, 16** — never 3 or 6.
- Groups must be **rectangular** and contain **only 1s**.
- **Make each group as large as possible** — a bigger group means a **shorter** term.
- Groups **may overlap**, and every 1 must be covered **at least once**.
- The map **wraps around**: the left and right edges are adjacent, and so are the top and bottom, so the four **corners** form a valid group of 4.

**Each group of 2ⁿ cells eliminates n variables.** In the picture, the top row is AB = 00 across all four CD values, so **C and D both vanish** and the group of 4 reduces to just **A′B′**; the AB = 11 row likewise gives **AB**. The whole function simplifies to **A′B′ + AB**, which is **(A ⊙ B)** — XNOR.

Other points examined: read **1s for SOP** (sum of products) and **0s for POS** (product of sums); a **don't-care (X)** may be treated as **1 or 0, whichever makes the group bigger**; and K-maps become unwieldy beyond **5-6 variables**, which is exactly where the **Quine-McCluskey** tabular method takes over. (Diagram: GeeksforGeeks, "Introduction of K-Map (Karnaugh Map)".)*

### Grid sizes
| Variables | Cells | Layout | Row/column order |
|---|---|---|---|
| 2 (A,B) | 4 | 2 x 2 | 0, 1 |
| 3 (A,B,C) | 8 | 2 x 4 | A in rows (0,1); BC in columns **00, 01, 11, 10** |
| 4 (A,B,C,D) | 16 | 4 x 4 | AB rows and CD columns, both in **00, 01, 11, 10** |
| 5 | 32 | two 4 x 4 maps | rarely asked |

- The order `00, 01, 11, 10` is **Gray code**. It makes every neighbour differ by exactly one bit, including the wrap-around.

#### 4-variable cell numbers (minterm index = ABCD in binary)
```
          CD=00  CD=01  CD=11  CD=10
AB=00  :    0      1      3      2
AB=01  :    4      5      7      6
AB=11  :   12     13     15     14
AB=10  :    8      9     11     10
```
- Memorise this grid. Almost every K-map question is solved by placing numbers in it.

### Steps to solve (SOP)
1. Choose the grid size from the number of variables.
2. Write 1 in each given minterm cell (0 elsewhere). If the function is given as an expression, first expand it to minterms (or mark the cells directly: `AB` in a 4-variable map = all cells with A=1,B=1, i.e. 12, 13, 14, 15).
3. Make groups of 1s. Group size must be a **power of 2** (1, 2, 4, 8, 16). Rectangles or squares only, **no diagonals**.
4. Make groups as **large** as possible, and use **as few groups** as possible. Every 1 must be covered. A 1 may be used in more than one group (overlap is allowed).
5. For each group, keep the variables that **do not change** inside the group. Variable constant at 1 is written plain (A); constant at 0 is written complemented (A').
6. OR all group terms.

### The rules in a table
| Rule | Detail |
|---|---|
| Group sizes | 1, 2, 4, 8, 16 only. Never 3, 5, 6. |
| Shape | Rectangle/square. Diagonal is illegal. |
| Wrap-around | Left edge touches right edge; top edge touches bottom edge; the four corners form one group of 4. |
| Size of group vs term | A group of 2^k cells removes **k** variables. In 4 variables: 1 cell = 4 literals, 2 cells = 3, 4 cells = 2, 8 cells = 1, 16 cells = constant 1. |
| Overlap | Allowed, and often needed to make bigger groups. |
| Fewest groups | Do not add a group if all its 1s are already covered (that is a **redundant** group). |

### Prime implicant terms (exam favourite)
| Term | Meaning |
|---|---|
| **Implicant** | Any valid group of 1s. |
| **Prime implicant (PI)** | A group that cannot be made bigger. |
| **Essential prime implicant (EPI)** | A PI that covers at least one 1 that **no other PI** covers. It **must** be in the answer. |
| **Redundant PI** | All its 1s are already covered by EPIs. Leave it out. |
| **Selective PI** | Non-essential PI that you may choose to cover the remaining 1s. |
- Method: find all EPIs first, then cover the left-over 1s with the fewest extra PIs.
- GfG example: F = Sigma(1,5,6,7,11,12,13,15) has 5 PIs, 4 are essential and 1 is redundant. F = Sigma(0,1,5,8,12,13) has 6 PIs, none essential (all selective).

### Worked example 1 (3 variables)
`F(A,B,C) = Sigma(1, 3, 6, 7)`
```
        BC=00  01  11  10
A=0   :   0    1   1   0      (m1, m3)
A=1   :   0    0   1   1      (m7, m6)
```
- Group {1,3}: A=0, C=1 constant, B changes, so the term is **A'C**.
- Group {6,7}: A=1, B=1 constant, C changes, so the term is **AB**.
- **F = A'C + AB**. (Group {3,7} = BC is a valid prime implicant but redundant.)

### Worked example 2 (4 variables, big groups)
`F(A,B,C,D) = Sigma(0,1,2,3,12,13,14,15)`
- Group {0,1,2,3} = whole top row: A=0,B=0 constant, term **A'B'**.
- Group {12,13,14,15} = third row: A=1,B=1, term **AB**.
- **F = AB + A'B'** (this is XNOR of A and B).

### Worked example 3 (typical 11-minterm exam question)
`F(A,B,C,D) = Sigma m(0,3,5,7,8,10,11,12,13,14,15)` (asked in Bangladesh Bank SO IT and SO IT 2026)
```
          CD=00  01  11  10
AB=00  :    1    0   1   0
AB=01  :    0    1   1   0
AB=11  :    1    1   1   1
AB=10  :    1    0   1   1
```
- Quad {3,7,11,15} (column CD=11): **CD**.
- Quad {5,7,13,15} (the middle square, B=1, D=1): **BD**.
- Quad {8,10,12,14} (rows AB=11 and AB=10, columns CD=00 and CD=10 joined by wrap-around; A=1, D=0 constant): **AD'**.
- Cell 0 is still uncovered. Pair {0,8} (B=0,C=0,D=0): **B'C'D'**.
- **F = CD + BD + AD' + B'C'D'** (checked with a minimizer program).

### Worked example 4 (6 minterms, 4 variables)
`F = Sigma(2, 8, 9, 11, 13, 15)`
- {9,11,13,15} (A=1, D=1): **AD**.
- {8,9} (A=1,B=0,C=0): **AB'C'**.
- m2 alone (0010): **A'B'CD'**.
- **F = AD + AB'C' + A'B'CD'**.

### Worked example 5 (corners + wrap-around)
`F = Sigma(0,1,2,5,7,8,9,10,13,15)`
- Four corners {0,2,8,10}: **B'D'**.
- {1,5,9,13} (CD=01 column): **C'D**.
- {5,7,13,15}: **BD**.
- **F = B'D' + C'D + BD**. (Group {0,1,8,9} = B'C' is valid but redundant.)

### Expression given instead of minterms
Example (BPSC 2022): `F = ACD + AB + D' + ACD'`
- AB covers 12,13,14,15. D' covers all cells with D=0: 0,2,4,6,8,10,12,14. ACD covers 11,15. ACD' covers 10,14.
- Minterms: 0,2,4,6,8,10,11,12,13,14,15.
- Groups: D' (8 cells), AC {10,11,14,15}, AB {12,13,14,15}.
- **F = D' + AC + AB**. Circuit: two AND gates (AC, AB), a NOT gate on D, and a 3-input OR gate.
- Variant (BPSC 2019): `ACD + AB + D' + AC'D`. Minterms are 0,2,4,6,8,9,10,11,12,13,14,15, so every cell with A=1 plus every cell with D=0 is covered: **F = A + D'**. Always expand before assuming the expression is already minimal.

### POS (group the 0s)
- Mark 0 for each maxterm. Group the 0s. For each group: a variable constant at 0 is written plain; constant at 1 is written complemented; the variables in a group are **ORed**; finally **AND** all the sums.
- GfG: `F(A,B,C) = Pi(0,3,6,7)` gives **(A'+B')(B'+C')(A+B+C)**.
- GfG 4-variable: `Pi(3,5,7,8,10,11,12,13)` gives (C+D'+B')(C'+D'+A)(A'+C+D)(A'+B+C').
- Quick trick: group the 0s to get F' as an SOP, then complement it with De Morgan's theorem.

### Don't-care conditions
- A **don't care** (X or d) is an input combination that never happens (for example BCD codes 10 to 15). We may treat it as 0 or 1, **whichever gives bigger groups**.
- Steps: plot 1s, 0s and Xs; include an X in a group only if it makes the group bigger; Xs that remain uncovered are fine.
- GfG example 1: `f = Sigma m(1,5,6,11,12,13,14) + d(4)` gives **f = BC' + BD' + A'C'D + AB'CD**.
- GfG example 2: `F = Sigma m(0..5) + d(10..15)` gives **F = (A'+C)(B'+C')** in POS form.
- Applications: code converters (BCD to Excess-3), FPGA/VLSI design, control systems.

### Is my answer minimal?
- Minimal SOP = fewest product terms first, then fewest literals. Every doubling of a group saves one literal.
- Two different groupings can both be minimal (ties). Any one of them is accepted.

### K-Map vs Boolean algebra vs Quine-McCluskey
| Aspect | K-Map | Boolean algebra | Quine-McCluskey |
|---|---|---|---|
| Method | Visual grouping | Laws and identities | Tabular, algorithmic |
| Best for | 2-4 variables | Small, symbolic | 5+ variables, computer program |
| Error risk | Wrong grouping | Missed law | Low, but long |
| Handles don't cares | Yes | Awkward | Yes |

### Advantages and disadvantages
| Advantages | Disadvantages |
|---|---|
| Fewer gates, cheaper circuits | Practical only for up to 4 (5) variables |
| Visual, fewer algebra mistakes | Grouping errors are easy to make |
| Faster than algebra by hand | Not suitable for computer automation |
| Works for SOP and POS | 5+ variables need Quine-McCluskey |

### Common exam traps & quick MCQ facts
- The K-map was introduced by **Maurice Karnaugh** (1953), improving Veitch's diagram.
- 2, 3, 4 variables give 4, 8, 16 cells.
- Row/column order is Gray code: 00, 01, 11, 10 (never 00, 01, 10, 11).
- Groups: powers of 2 only; diagonal groups are not allowed.
- Wrap-around is allowed; four corners make one group of 4.
- A group of 2^k cells eliminates k variables.
- SOP means group 1s; POS means group 0s.
- Don't care can act as 0 or 1.
- All cells = 1 gives F = 1; all cells = 0 gives F = 0.
- An EPI covers a 1 that no other PI covers; it must always be used.
- Adjacent cells differ in exactly one variable.
- Two groups may overlap; a group completely inside others is redundant.

### How to answer the previous questions
- **"Simplify F(A,B,C,D) = Sigma(...) using K-map"** (BPDB, BICIC, BR-Powergen, JOCL, Bangladesh Bank, SO IT): draw the 4x4 grid with the cell numbers above, place the 1s, circle the largest groups, write the terms. Answers: Sigma(2,8,9,11,13,15) = AD + AB'C' + A'B'CD'; Sigma(0,1,2,5,7,8,9,10,13,15) = B'D' + C'D + BD; Sigma(1,3,5,9,11,12,13,14) = C'D + B'D + ABD'; Sigma(0,3,5,7,8,10,11,12,13,14,15) = CD + BD + AD' + B'C'D'.
- **Expression given in letters** (JGTDSL, Janata, NWPGCL, DESCO, NTRCA): convert each product term to minterms, then plot.
  - A'B'C' + AB'C' + A'B'C + A'BC + ABC = Sigma(0,4,1,3,7), giving **B'C' + A'C + BC**.
  - A'B'C' + A'B + ABC' + AC = Sigma(0,2,3,6,5,7), giving **B + A'C' + AC**.
  - a'bc'd' + a'b'c'd + a'bc'd + abc'd' = Sigma(4,1,5,12), giving **BC'D' + A'C'D** (writing a,b,c,d as A,B,C,D).
  - A'B'C' + ABC + AB'C' = Sigma(0,7,4), giving **B'C' + ABC** (no larger group exists for 7).
- **3-variable, 6 terms** (BPSC Ministry of Food): A'B'C' + A'B'C + A'BC + A'BC' + ABC' + ABC = Sigma(0,1,3,2,6,7), giving **A' + B**.
- **BPSC Assistant Programmer / Assistant DBA** (ACD + AB + D' + ...): see the expression example above; draw the AND, NOT and OR gates.
- **"Simplify and draw logic circuit"**: after the expression, draw one AND gate per product term and a final OR gate (or a NAND-NAND version).
- **Comparator A > B** (BPSC Sub-Assistant Engineer): inputs A1A0 and B1B0. Write the 16-row truth table with F = 1 where A > B, then plot the K-map. Minimal SOP: **F = A1B1' + A1A0B0' + A0B1'B0'**.
- **"What is a minterm? Simplify"** (NTRCA): a minterm is a product term in which every variable appears once (plain or complemented); it equals 1 for exactly one input row. Then expand and group.
- **"Simplification using K-map?", "Draw the K-map for the equation"**: explain the steps, draw the grid for the given function, group and write the answer.
- **Image-based questions** (`Simplify the following K-map`): read the 1s from the grid, number the cells, then group as above.

*Source (GfG): Introduction of K-Map (Karnaugh Map) — https://www.geeksforgeeks.org/digital-logic/introduction-of-k-map-karnaugh-map/ ; Don't Care (X) Conditions in K-Maps — https://www.geeksforgeeks.org/digital-logic/dont-care-x-conditions-in-k-maps/ ; Various Implicants in K-Map — https://www.geeksforgeeks.org/various-implicants-in-k-map/*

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

### What is a logic family? (simple idea first)
- Digital chips (NAND, NOR, flip-flops ...) can be built using different **technologies**. Chips built with the **same technology**, with the same supply voltage and the same voltage levels for 0 and 1, form a **logic family**. Chips of one family can be wired together directly.
- Technical: "a group of compatible ICs with the same logic levels and supply voltages fabricated for performing various logical functions."
- **Positive logic**: low voltage = 0, high voltage = 1. **Negative logic**: high voltage = 0, low voltage = 1.

| | **TTL** (bipolar) | **CMOS** (unipolar) |
|---|---|---|
| Built from | **BJTs** | **MOSFETs** (a complementary PMOS + NMOS pair) |
| **Power consumption** | **high** — draws current even when idle | **very low when static**, rising with switching frequency |
| **Speed** | traditionally **faster** | now comparable or better |
| **Fan-out** | about **10** | **very high (~50)** — the gate input is capacitive, drawing almost no current |
| **Noise margin** | lower | **higher** |
| Supply voltage | **fixed 5 V** | **flexible, 3 V to 15 V** |
| Packing density | lower | **high** — which is why VLSI uses it |
| Weakness | power and heat | **static-electricity (ESD) damage** |

**Why CMOS won and is used for essentially every modern chip:** it dissipates power almost
**only while switching**, so millions of gates can share a die without melting — exactly what
VLSI needs. TTL survives in older and interface logic.

**The characteristics that get asked, with their definitions:**

- **Fan-in** — the number of **inputs** a gate can accept.
- **Fan-out** — the number of **similar gates one output can drive** without its logic levels
  degrading. Exceed it and the voltage levels fall out of specification.
- **Propagation delay (t_pd)** — the time from an input change to the output settling; it is
  what limits the maximum clock frequency.
- **Noise margin** — how much unwanted voltage a signal can pick up and still be read as the
  correct logic level.
- **Power dissipation** — and the figure of merit combining the two that matter is the
  **speed-power product (delay × power)**, where lower is better.

**ECL is the fastest family** because its transistors are kept **out of saturation**, so they
never have to recover from it — at the cost of very high power. **I²L** gives the highest
density among bipolar families.

- **Bipolar** = both electrons and holes carry current. **Unipolar** = only one carrier type (MOS technology).
- **Saturated** bipolar: transistors driven fully ON (saturation); fast to turn on, slower to turn off, more power. **Non-saturated**: transistors kept in the active region, so switching is faster, as in ECL and Schottky TTL.

### The main families in a few lines
| Family | Key facts |
|---|---|
| **RTL** (Resistor-Transistor Logic) | First monolithic IC family (1961). Simple but high power, poor noise margin, slow. Practically obsolete. |
| **DTL** (Diode-Transistor Logic) | Diodes do AND/OR, transistor inverts. Better noise performance than RTL, high fan-out, delay about 9 ns. |
| **TTL** (Transistor-Transistor Logic) | Introduced 1961. 5 V supply (4.75 to 5.25 V). Basic gate NAND. Fast. |
| **Schottky TTL** | TTL with a Schottky diode across base-collector. Transistor never saturates, so switching is faster. |
| **ECL** (Emitter-Coupled Logic) | Fastest family (< 1 ns). Invented at IBM (1956). Non-saturated, small voltage swing (about 0.8 V), gives OR and NOR outputs together. High power, poor noise immunity. |
| **NMOS / PMOS** | Single-type MOS. NMOS is faster than PMOS (electrons move faster than holes, roughly twice). |
| **CMOS** | Uses NMOS and PMOS in pairs. Very low power, highest noise immunity, high fan-out. Vulnerable to static discharge. |

### TTL parameters (standard values)
| Parameter | Value |
|---|---|
| Logic high | 2 V to 5 V |
| Logic low | 0 V to 0.8 V |
| Supply | 4.75 V to 5.25 V (nominal 5 V) |
| Propagation delay | about 10 ns |
| Power per gate | about 10 mW |
| Fan-out | 10 |
| Noise margin | about 0.4 V |

### TTL vs CMOS (the most-asked comparison)
| Aspect | TTL | CMOS |
|---|---|---|
| Built from | Bipolar transistors | Paired NMOS + PMOS transistors |
| Power use | High, about 10 mW per gate | Very low, about 0.1 mW; power used mainly while switching |
| Speed (propagation delay) | Fast, about 10 ns | Slower in the classic comparison, about 70 ns (GfG quotes 50 to 70 ns); modern CMOS is much faster |
| Fan-out | about 10 | very high, about 50 |
| Noise immunity | Moderate | Best of common families |
| ESD sensitivity | Less sensitive | Very sensitive |
| Supply voltage | Fixed 5 V | Wide range |
| Basic gate | NAND | NAND / NOR |
| Temperature range | Prone to variation | Wide (-55 to 125 C) |
| Uses | Legacy industrial systems, oscilloscopes, test instruments | Microprocessors, memory, mobile and battery devices, medical devices |

### Four-family comparison (GfG table)
| Parameter | TTL | CMOS | ECL | RTL |
|---|---|---|---|---|
| Fan-out | Moderate | Highest (about 50) | High | Low |
| Propagation delay | 10 ns | 70 ns | 2 ns | 12 ns |
| Noise margin | Moderate | High | Low | Poor |
| Power dissipation | 10 mW | 0.1 mW | 40 to 50 mW | 30 mW |
| Basic gate | NAND | NAND/NOR | OR/NOR | NOR |

### Key IC characteristics (what a "describe digital IC characteristics" answer needs)
| Term | Meaning |
|---|---|
| **Speed of operation / propagation delay** | Time between an input change and the output change, measured at the 50% points. **tPLH** = Low to High delay, **tPHL** = High to Low delay. Average tpd = (tPLH + tPHL) / 2. |
| **Power dissipation** | P = VCC x ICC. Average current ICC(avg) = (ICCH + ICCL) / 2, so P(avg) = VCC x ICC(avg). Static power (steady state) and dynamic power (switching) are the two kinds. |
| **Figure of merit** | Speed-power product = propagation delay x power dissipation (unit: pJ, "gate-nanoseconds"). Smaller is better. |
| **Fan-in** | Number of inputs a gate has. AND gate: 2; NOT gate: 1; 7400 NAND: 2. |
| **Fan-out** | Maximum number of similar gate inputs one gate output can drive without the voltage level degrading. |
| **Noise margin / immunity** | How much unwanted voltage the circuit tolerates. High-state margin = VOH(min) - VIH(min). Low-state margin = VIL(max) - VOL(max). |
| **Operating temperature** | Commercial: 0 to +70 C. Military: -55 to +125 C. |
| **Current/voltage parameters** | VIH(min), VIL(max), VOH(min), VOL(max), IIH, IIL, IOH, IOL. |
- Fan-out calculation idea: Fan-out = IOL(max) / IIL(max) for low state, or IOH(max) / IIH(max) for high state; take the smaller.
- **Worked example**: A gate gives IOL = 16 mA and drives loads that each need IIL = 1.6 mA, and IOH = 400 uA with IIH = 40 uA. Low state: 16 / 1.6 = 10. High state: 400 / 40 = 10. Fan-out = **10** (standard TTL).
- **Worked example (power)**: VCC = 5 V, ICCH = 1 mA, ICCL = 2 mA. ICC(avg) = 1.5 mA, P = 5 x 1.5 = **7.5 mW**.
- **Worked example (noise margin)**: VOH(min) = 2.4 V, VIH(min) = 2.0 V gives high-state margin 0.4 V. VIL(max) = 0.8 V, VOL(max) = 0.4 V gives low-state margin 0.4 V.

### Why do ICs need only a small power? (BTRC question)
- All components are tiny, packed 50 to 100 micrometres apart; very small junction areas need very small currents.
- No long wires or soldered joints, so almost no resistive losses.
- Short interconnections mean less capacitance to charge, so less switching energy.
- CMOS ICs use power mainly when switching.

### What is an IC? Advantages over discrete circuits
- An **IC (Integrated Circuit)** is a complete electronic circuit (transistors, diodes, resistors, capacitors) fabricated on a single small piece of silicon (the chip).
- Scale: SSI (< 12 gates), MSI (12 to 99), LSI (100 to 9999), VLSI (10,000+), ULSI. (Standard classification, not from GfG.)

| Advantages | Disadvantages |
|---|---|
| Very small size and weight | Whole IC must be replaced if one part fails |
| Low cost at volume | Not suitable for high power |
| Low power use | Cannot make inductors and transformers on-chip |
| High reliability (no soldered joints) | Less flexibility once fabricated |
| Fast, short interconnects (metallization) | Complex to manufacture |

Applications: radar, watches, computers, memories, amplifiers, voltage regulators, timers, microcontrollers, counters, flip-flops.

### Analog vs digital circuits
| Aspect | Analog | Digital |
|---|---|---|
| Signal | Continuous range of values | Two discrete levels (0 and 1) |
| Noise | Affects accuracy directly | Much more noise-resistant |
| Storage/processing | Hard to store exactly | Easy to store, copy, process exactly |
| Components | Op-amps, transistors, R, L, C | Logic gates, flip-flops |
| Accuracy | Limited by drift | Set by number of bits |
| Examples | Radio, microphone, thermometer | Computer, calculator |
- ADC and DAC connect the analog world to digital systems.

### Faults in digital systems
| Fault | Meaning | Hardware example | Software example |
|---|---|---|---|
| **Transient** | Temporary, disappears by itself | Voltage spike or cosmic ray flips a bit | Race condition, timing bug that appears rarely |
| **Intermittent** | Comes and goes repeatedly | Loose connection, ageing component | Bug that depends on input or load |
| **Permanent** | Stays until repaired | Burnt gate, broken wire, stuck-at-0 or stuck-at-1 | Logic error in code that always fails |
- Sources: noise, radiation, power fluctuation, manufacturing defects, wear-out (hardware); coding mistakes, wrong specification, memory leaks (software). (Examples are standard knowledge, not from GfG.)

### Common exam traps & quick MCQ facts
- Logic family = ICs with same technology, voltage levels and supply.
- **ECL is the fastest** (propagation under 1 ns, non-saturated).
- **CMOS has the lowest power and highest noise immunity and fan-out (about 50)**.
- TTL fan-out is 10; TTL basic gate is NAND; TTL supply is 5 V.
- TTL logic low is 0 to 0.8 V; logic high is 2 to 5 V.
- Unipolar families use MOSFETs: PMOS, NMOS, CMOS. Bipolar families use BJTs.
- Schottky diode cut-in voltage is about 0.3 V (normal diode about 0.6 V).
- NMOS is faster than PMOS because electrons are faster than holes.
- CMOS is easily damaged by static electricity.
- Fan-in = number of inputs; fan-out = number of gates driven.
- Speed-power product = delay x power.
- tPLH and tPHL are the two propagation delays.
- Standard commercial range 0 to 70 C, military -55 to 125 C.

### How to answer the previous questions
- **"Compare TTL and CMOS in terms of ..."** (BPSC Power Ministry): use the TTL vs CMOS table; cover power, speed, fan-out, noise immunity, cost, supply and applications.
- **"Describe the important characteristics of digital ICs"** (Combined Bank): list speed (propagation delay), power dissipation, fan-in, fan-out, noise margin, figure of merit, temperature range, with formulas.
- **"Difference between analog and digital circuit"** (SPCBL): use the analog vs digital table.
- **"What is fan-in and fan-out?"** (BPSC Security Services): definitions plus the fan-out calculation example.
- **"Sources of transient and permanent faults, hardware and software examples"** (Microcredit Regulatory Authority): use the fault table.
- **"What is IC? Advantages over discrete; why small power?"** (BTRC): definition, advantages table, and the small-power reasons above.
- **MCQ "name of the following symbol?"** (BREB): image-based; identify the gate from its shape (AND = flat back, OR = curved back, NOT = triangle with bubble, bubble = inversion, XOR = extra curve).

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

### What is an encoder? (simple idea first)
- Think of a keypad with 8 buttons. Pressing one button must tell the computer "button number k was pressed" using only a few wires. An **encoder** does this: it **compresses** many input lines into a short **binary code**.
- Technical: an **encoder** is a combinational circuit with **2^n inputs** (normally only **one active** at a time) and **n outputs**. It is the **reverse of a decoder**.

```
        D7 D6 D5 D4 D3 D2 D1 D0        (only ONE should be 1)
         |  |  |  |  |  |  |  |
        +---------------------+
        |   8-to-3 ENCODER    |
        +---------------------+
              |   |   |
             A2  A1  A0                 (3-bit binary code of the active line)

        D5 = 1  ->  A2 A1 A0 = 101      2^n inputs  ->  n outputs
```

| | **Encoder** | **Decoder** |
|---|---|---|
| Inputs → outputs | **2ⁿ → n** | **n → 2ⁿ** |
| Does | converts an active line into its **binary code** | activates **one** output line per input code |
| Think of it as | **many → few** (compress) | **few → many** (expand) |

**The two problems a plain encoder has** — and the reason priority encoders exist:

1. **If two inputs are active at once, the output is meaningless** (D1 and D4 together would
   produce 101, which is D5 — simply wrong).
2. **An all-zero input and D0 active both give 000**, so the output cannot distinguish "line
   0 is active" from "nothing is active".

A **priority encoder** fixes the first by rule: **if several inputs are high, it encodes the
highest-priority one** (normally the highest-numbered) and ignores the rest. It fixes the
second by adding a **valid (V) output**, which is 1 only when at least one input is active.

**Where it is actually used:** **interrupt controllers** — several devices may raise an
interrupt simultaneously and the CPU must be told which to service first, which is exactly
priority encoding, and is what the **8259 PIC** does. Keyboards use the same idea to resolve
simultaneous key presses.

| Circuit | Inputs | Outputs |
|---|---|---|
| Decoder | n | 2^n (one active) |
| Encoder | 2^n (one active) | n |

### 4-to-2 encoder
- Inputs Y3, Y2, Y1, Y0; outputs A1, A0. Active-high inputs.

| Y3 | Y2 | Y1 | Y0 | A1 | A0 |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 |

- From the table: **A1 = Y3 + Y2**, **A0 = Y3 + Y1**. Just two OR gates.
- Trick to write equations: for each output bit, OR together every input whose code has a **1** in that bit position.

### Octal-to-Binary encoder (8-to-3)
- 8 inputs (Y7...Y0) and 3 outputs (A2, A1, A0).

| Input active | A2 | A1 | A0 |
|---|---|---|---|
| Y0 | 0 | 0 | 0 |
| Y1 | 0 | 0 | 1 |
| Y2 | 0 | 1 | 0 |
| Y3 | 0 | 1 | 1 |
| Y4 | 1 | 0 | 0 |
| Y5 | 1 | 0 | 1 |
| Y6 | 1 | 1 | 0 |
| Y7 | 1 | 1 | 1 |

- **A2 = Y4 + Y5 + Y6 + Y7**
- **A1 = Y2 + Y3 + Y6 + Y7**
- **A0 = Y1 + Y3 + Y5 + Y7**
- Three 4-input OR gates. Y0 needs no gate (all outputs 0 for Y0 or no input).

### Decimal-to-BCD encoder (10-to-4)
- 10 inputs (digits 0 to 9) and 4 BCD outputs.
- **A3 = Y9 + Y8**
- **A2 = Y7 + Y6 + Y5 + Y4**
- **A1 = Y7 + Y6 + Y3 + Y2**
- **A0 = Y9 + Y7 + Y5 + Y3 + Y1**
- This is the circuit inside a calculator keypad.

### Problems of a plain encoder
| Problem | Cause | Fix |
|---|---|---|
| All-zero output is ambiguous | Output 00...0 can mean "input 0 active" or "no input active" | Add a **valid bit V** |
| Wrong output | **More than one** input HIGH at once, so outputs are ORed together (for example Y3 and Y1 together give 11 | Use a **priority encoder** |
- Worked example: in a 4-to-2 encoder, if Y1 = 1 and Y2 = 1, then A1 = 1 and A0 = 1, i.e. code 11, which wrongly means Y3.

### Priority encoder
- Gives each input a priority. If several inputs are 1, **only the highest priority** one is encoded. Lower inputs become don't-cares.

#### 4-to-2 priority encoder (Y3 highest, Y0 lowest)
| Y3 | Y2 | Y1 | Y0 | A1 | A0 | V |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | X | X | 0 |
| 0 | 0 | 0 | 1 | 0 | 0 | 1 |
| 0 | 0 | 1 | X | 0 | 1 | 1 |
| 0 | 1 | X | X | 1 | 0 | 1 |
| 1 | X | X | X | 1 | 1 | 1 |

- Simplified: **A1 = Y3 + Y2**, **A0 = Y3 + Y2'Y1**, **V = Y3 + Y2 + Y1 + Y0**.
- The valid bit V = 0 only when no input is active, so the output code is ignored. This fixes the ambiguity.
- Worked example: inputs Y3 Y2 Y1 Y0 = 0110. Y2 has the higher priority, so A1A0 = 10, V = 1.
- Worked example: inputs 1111, so Y3 wins, output 11.
- **Applications**: interrupt controllers in microprocessors (decide which interrupt is served first), keyboard encoding, ADC (flash converter output stage), position encoding. The 74148 is the well-known 8-to-3 priority encoder IC (not from GfG).

### Encoder vs Decoder vs Multiplexer
| Item | Encoder | Decoder | Multiplexer |
|---|---|---|---|
| Direction | 2^n lines to n bits | n bits to 2^n lines | many data inputs to 1 output |
| Select lines | None | Input code | Yes |
| Built with | OR gates | AND gates | AND-OR |
| Use | Keypad, interrupt | Address decoding, display | Data routing |

### Common exam traps & quick MCQ facts
- An encoder with 2^n inputs has **n** outputs: 8-to-3, 4-to-2, 16-to-4, 10-to-4 (decimal to BCD).
- Encoders are made with **OR gates**; decoders with **AND gates**.
- Basic encoder assumes **only one** input active.
- A0 of the 8-to-3 encoder = Y1 + Y3 + Y5 + Y7 (odd inputs).
- The 4-to-2 encoder: A1 = Y3 + Y2, A0 = Y3 + Y1.
- Priority encoder: highest priority wins; V (valid bit) shows whether any input is active.
- Decimal-to-BCD: A3 = Y9 + Y8.
- Number of OR gates in an 8-to-3 encoder = 3 (four inputs each).
- Priority encoder use: interrupt handling.

### How to answer the previous questions
- This topic has no direct past questions yet. Expected types: "design a 4-to-2 / 8-to-3 encoder" (truth table, equations, OR-gate circuit), "what is a priority encoder and why needed" (ambiguity problems, valid bit, interrupt use), "difference between encoder and decoder" (table above), and "decimal to BCD encoder" (four equations above).

*Source (GfG): Encoders in Digital Logic — https://www.geeksforgeeks.org/digital-logic/encoder-in-digital-logic/ ; 4-to-2 priority encoder truth table via GfG search result (https://www.geeksforgeeks.org/encoder-in-digital-logic/)*

## Shift Registers (SISO, SIPO, PISO, PIPO) (0, 0)

**Why it may come:** Flip-flops and counters are already core topics here; shift registers are the natural next building block, a group of flip-flops that moves stored bits left or right on every clock, a very standard exam item.

### What is a shift register? (simple idea first)
- Imagine people standing in a queue where, at every whistle, each person passes a card to the next. A **shift register** is the same: a chain of flip-flops (usually **D flip-flops**) sharing **one clock**; at each clock pulse every bit moves one position.
- Technical: "a group of flip-flops connected in series to store and shift multiple bits of data either left or right with clock pulses." An n-bit register needs **n flip-flops** and stores n bits.

![A 4-bit SISO shift register: a serial input feeds D of flip-flop 1, whose Q feeds flip-flop 2, then 3, then 4, whose Q is the serial output, with a common clock driving all four](images/shift-register-gfg.png)

*A **shift register** is a chain of flip-flops where **each one's output feeds the next one's input**, so on every clock pulse the whole pattern **shifts one position**. The picture shows **SISO** — serial in, serial out — with the bits `1 0 1 0` marching through. Two consequences follow directly: **n flip-flops store n bits**, and a bit entering the front needs **n clock pulses to reach the far end**, which is why a 4-bit SISO takes **4 clocks to load and 4 more to read out**.

| Type | In | Out | Clocks to load / read |
|---|---|---|---|
| **SISO** | serial | serial | **n** / **n** |
| **SIPO** | serial | **parallel** (all Q outputs tapped at once) | n / **1** |
| **PISO** | **parallel** | serial | **1** / n |
| **PIPO** | parallel | parallel | **1** / **1** — the fastest, and effectively just a register |

**What they are actually used for:** **SIPO converts serial data to parallel** and **PISO converts parallel to serial** — which together are exactly how a **UART** talks to a serial line, and how a microcontroller drives many LEDs through few pins. Beyond conversion, shift registers provide **temporary storage**, **delay lines**, and — because shifting left multiplies by 2 and shifting right divides by 2 — the **arithmetic shift** operations inside an ALU.

Two variants worth naming: a **ring counter** feeds the last output back to the first input, and a **Johnson (twisted-ring) counter** feeds back the **inverted** output, giving **2n states from n flip-flops**. (Diagram: GeeksforGeeks, "Shift Registers in Digital Logic".)*

### How a 4-bit serial shift works (worked example)
Register starts at 0000 (Q0 Q1 Q2 Q3, input enters at Q0). Serial input stream: 1, 0, 1, 1.

| Clock pulse | Input | Q0 Q1 Q2 Q3 |
|---|---|---|
| start | - | 0 0 0 0 |
| 1 | 1 | 1 0 0 0 |
| 2 | 0 | 0 1 0 0 |
| 3 | 1 | 1 0 1 0 |
| 4 | 1 | 1 1 0 1 |

- After 4 clock pulses the whole 4-bit word is inside. To read it **serially** you need 4 more pulses; to read it **in parallel** you read all Q outputs at once.
- Rule: serial input of n bits needs **n clock pulses**; a SISO register takes **n pulses to load + n pulses to unload** (or n pulses to see the first bit delayed).

### Four basic types
| Type | Input | Output | Typical use |
|---|---|---|---|
| **SISO** (Serial-In Serial-Out) | One bit at a time | One bit at a time | Delay element |
| **SIPO** (Serial-In Parallel-Out) | One bit at a time | All bits at once | **Serial to parallel** converter (receiver side of serial communication) |
| **PISO** (Parallel-In Serial-Out) | All bits at once | One bit at a time | **Parallel to serial** converter (transmitter), uses MUX to choose load or shift |
| **PIPO** (Parallel-In Parallel-Out) | All bits at once | All bits at once | Temporary storage / buffer, no shifting, flip-flops are not connected to each other |

- **SIPO** has a clear (CLR) line to reset all flip-flops.
- **PISO** uses a control signal (Shift/Load) with a multiplexer in front of each flip-flop: load = 1 stores parallel data, load = 0 shifts.

### Bidirectional and universal shift registers
| Type | Behaviour |
|---|---|
| **Bidirectional** | Shifts **left or right** depending on a mode input. Mode = 1: shift right (divide by 2). Mode = 0: shift left (multiply by 2). Built from D flip-flops with multiplexers; has serial inputs at both ends. |
| **Universal** | N-bit register using N flip-flops and N multiplexers. Can **shift left, shift right, load in parallel or hold**, chosen by select lines S1 S0. |

- **Multiply/divide by 2**: shifting the binary number 0110 (6) left by one bit gives 1100 (12); shifting right gives 0011 (3).

| S1 | S0 | Universal register action |
|---|---|---|
| 0 | 0 | Hold (no change) |
| 0 | 1 | Shift right |
| 1 | 0 | Shift left |
| 1 | 1 | Parallel load |
(The usual textbook convention; the exact assignment can differ between books.)

### Shift-register counters
| Type | How it is wired | States for n flip-flops |
|---|---|---|
| **Ring counter** (straight ring / one-hot) | Output Q of the last flip-flop feeds the input of the first | **n** states |
| **Johnson counter** (twisted ring / switch-tail) | **Inverted** output Q' of the last flip-flop feeds the first | **2n** states, a mod-2n counter |

#### 4-bit ring counter (start 1000)
| Clock | State |
|---|---|
| 0 | 1000 |
| 1 | 0100 |
| 2 | 0010 |
| 3 | 0001 |
| 4 | 1000 (repeats) |
- Only **one bit is 1** at any time; self-decoding (each state is already a one-hot signal); needs PRESET/CLEAR initialisation (first flip-flop preset, others cleared).
- Disadvantage: many flip-flops for few states; if initialised wrongly it can get stuck in an invalid state.

#### 4-bit Johnson counter (start 0000)
| Clock | State |
|---|---|
| 0 | 0000 |
| 1 | 1000 |
| 2 | 1100 |
| 3 | 1110 |
| 4 | 1111 |
| 5 | 0111 |
| 6 | 0011 |
| 7 | 0001 |
| 8 | 0000 (repeats) |
- 4 flip-flops give **8 states**, so it is a **mod-8** counter; each state differs from the next in only one bit (glitch-free decoding, needs a 2-input AND gate per state).

| Feature | Ring counter | Johnson counter |
|---|---|---|
| Feedback | Q of last FF | Q' of last FF |
| States (n FFs) | n | 2n |
| Decoding | No gate needed | 2-input gate |
| Modulus | n | 2n |

### Advantages / disadvantages / applications
| Advantages | Disadvantages |
|---|---|
| Simple design, cheap | Serial transfer is slower than parallel |
| Easy serial/parallel conversion | Data lost if shifted out without recirculation |
| Ring/Johnson counters are glitch-free | Limited states for ring counter |

Applications: serial-to-parallel and parallel-to-serial conversion (UART), delay lines, multiplication/division by 2, sequence generators, timing and control circuits, ring counters in vending machines and elevator controllers (FSMs), temporary data storage.

### Common exam traps & quick MCQ facts
- A shift register is made of flip-flops (usually D type) with a common clock.
- n flip-flops store n bits.
- SIPO: serial to parallel; PISO: parallel to serial.
- PIPO flip-flops are **not** interconnected.
- Shift left = multiply by 2; shift right = divide by 2.
- Universal shift register: shift left, shift right, parallel load, hold.
- Ring counter: n FFs give n states. Johnson counter: n FFs give **2n** states.
- Johnson counter feeds back the **inverted** output; also called twisted ring or switch-tail counter.
- Ring counter is self-decoding and only one bit is 1.
- Time to load n bits serially = n clock pulses.
- A mod-8 ring counter needs 8 FFs; a mod-8 Johnson counter needs 4 FFs.
- SISO is mainly a delay element.

### How to answer the previous questions
- No direct past questions in the bank yet. Likely patterns: "types of shift registers with diagram" (use the table plus a block diagram), "show contents after n clock pulses" (use the step table), "difference between ring and Johnson counters" (comparison table), "design a SIPO/PISO converter", "how does shift register multiply by 2".

*Source (GfG): Shift Registers in Digital Logic — https://www.geeksforgeeks.org/digital-logic/shift-registers-in-digital-logic/ ; Ring Counter in Digital Logic — https://www.geeksforgeeks.org/digital-logic/ring-counter-in-digital-logic/ . The Johnson 8-state sequence table and the S1S0 universal-register table are standard textbook content (not from GfG).*

## Programmable Logic Devices (PLA, PAL, ROM as Logic) (0, 0)

**Why it may come:** K-map/Boolean simplification is already heavily tested; PLDs are the natural "how do we actually build this in hardware efficiently" follow-up, and a common Digital Logic Design chapter topic.

### What is a PLD? (simple idea first)
- A normal logic chip does one fixed job (for example a 7400 is four NAND gates). A **Programmable Logic Device (PLD)** is a "blank" chip: the designer **programs** which connections to keep, so the same chip can implement many different Boolean functions.
- Every PLD has the same skeleton: an **AND array** (makes product terms) followed by an **OR array** (adds product terms). That is exactly the **sum-of-products (SOP)** form.

![PLA structure: n inputs pass through buffers and inverters into an array of n by k fuses feeding k product terms built from AND gates, whose k by m fuses feed m sum terms built from OR gates, producing m outputs](images/pla-gfg.webp)

*A **PLA (Programmable Logic Array)** implements any Boolean function in **sum-of-products** form directly: the **AND array** builds the **product terms**, the **OR array** sums them, and the **fuses** (shown as dots) are what you blow to select which inputs reach which AND gate and which products reach which OR gate. The word **programmable** means exactly that — the chip is generic until the fuse pattern is burned in.

**The three devices differ only in which array is programmable, and this is the examined table:**

| Device | AND array | OR array | Flexibility / cost |
|---|---|---|---|
| **PROM** | **fixed** (a full decoder — all 2ⁿ minterms) | **programmable** | simplest; wasteful, since most minterms go unused |
| **PLA** | **programmable** | **programmable** | **most flexible**, most expensive, slowest |
| **PAL** | **programmable** | **fixed** | cheaper and faster than PLA; the usual industrial choice |

**Why a PLA beats a PROM for most logic:** a PROM must decode **every one of the 2ⁿ minterms** whether you need them or not, so a 16-input function would need 65,536 rows. A PLA generates **only the product terms your function actually requires** — which is why the simplified expression from a K-map maps straight onto it.

**ROM as logic** is the related idea: treat the **inputs as an address** and the **stored word as the output**, and any truth table can be stored directly in a ROM with no gates at all. Above these in complexity sit **CPLDs** and **FPGAs**, which are re-programmable rather than one-time, and are what modern designs use. (Diagram: GeeksforGeeks, "Programmable Logic Array".)*

- "Programmable" means some connections can be burned or switched (fuse links, anti-fuse, EPROM cells). A cross mark (X) on the diagram marks a connection that is kept.

### PLA (Programmable Logic Array)
- **Both** the AND array and the OR array are programmable.
- It builds only the product terms that are **needed** ("partial minterm generation"), unlike a ROM that decodes **all** 2^n minterms. This is why it is compact.
- Three steps: (1) program the connections, (2) inputs go through the AND array to give product terms, (3) product terms go through the OR array to give outputs.
- Product terms can be **shared** between outputs. This sharing is what makes PLAs efficient.

#### Worked example: implement F1 and F2 with a PLA
Truth table inputs A, B, C.
- F1 = AB'C' + ABC' + ABC. K-map: groups {100,110} and {110,111}, so **F1 = AC' + AB**.
- F2 = A'BC + AB'C + ABC. Groups {011,111} and {101,111}, so **F2 = BC + AC**.
- Product terms needed: **AC', AB, BC, AC** (4 AND gates inside the AND array).
- OR array: F1 = AC' + AB (connect terms 1 and 2); F2 = BC + AC (connect terms 3 and 4).

PLA program table:
| Product term | A | B | C | F1 | F2 |
|---|---|---|---|---|---|
| AC' | 1 | - | 0 | 1 | - |
| AB | 1 | 1 | - | 1 | - |
| BC | - | 1 | 1 | - | 1 |
| AC | 1 | - | 1 | - | 1 |
(1 = true input, 0 = complemented input, - = not connected.)

- **PLA size** is given by (number of inputs, number of product terms, number of outputs). Here: 3 x 4 x 2.

### PAL (Programmable Array Logic)
- **AND array programmable, OR array fixed.** Each output has a fixed number of product terms wired to its OR gate.
- Less flexible (no sharing of product terms between outputs), but **faster, cheaper, simpler** to design.
- Most popular in practice in the 1980s; the base for later GAL and CPLD devices.

### ROM as a logic device
- A **ROM** has a **fixed AND array** (a full decoder that creates all 2^n minterms) and a **programmable OR array**.
- A ROM with n address lines and m data outputs implements **m functions of n variables**; size = 2^n x m bits.
- Example: a 3-input function with 2 outputs needs a 2^3 x 2 = 8 x 2 ROM, even if only 4 minterms are needed. A PLA would use only 4 AND gates.

### Comparison
| Device | AND array | OR array | Flexibility | Speed | Cost |
|---|---|---|---|---|---|
| **PLA** | Programmable | Programmable | Highest | Lower | Higher |
| **PAL** | Programmable | Fixed | Medium | Higher | Lower |
| **ROM** | Fixed (all minterms) | Programmable | Low for logic | Medium | Medium |

| | Advantages | Disadvantages |
|---|---|---|
| PLA | Very flexible; only needed minterms; reconfigurable | More complex, more expensive, slower |
| PAL | Faster, cheaper, simpler to design, widely available | Less flexible (fixed OR array) |
| ROM | Simple, any truth table | Wastes gates (all minterms), size doubles with each input |

### Other programmable devices (brief, not from GfG)
- **GAL** (Generic Array Logic): re-programmable electrically erasable PAL.
- **CPLD**: several PAL-like blocks on one chip with interconnect.
- **FPGA**: array of configurable logic blocks (lookup tables) plus routing; the most flexible, used for large designs.

### Applications of PLAs
- Datapath control, counters, decoders, address decoding, bus interface in programmed I/O, replacing many small logic ICs ("glue logic"), prototyping.

### Common exam traps & quick MCQ facts
- PLA: programmable AND and programmable OR.
- PAL: programmable AND, fixed OR.
- ROM: fixed AND, programmable OR.
- PLA uses only the required minterms; ROM generates all minterms.
- PAL is faster and cheaper; PLA is more flexible.
- PLDs implement logic in **SOP** form.
- ROM with n address lines and m outputs: size 2^n x m.
- PLA is characterised by number of inputs, product terms and outputs.
- A PLA can share a product term between outputs; a PAL cannot.
- GAL is a re-programmable PAL.

### How to answer the previous questions
- No direct past questions in the bank yet. Likely patterns: "Differentiate PLA and PAL" (table above), "Implement the given functions with a PLA" (simplify each function, list product terms, draw program table), "what is a PLD" (definition and block diagram), and "ROM size for a given logic" (2^n x m).

*Source (GfG): Programmable Logic Array — https://www.geeksforgeeks.org/digital-logic/programmable-logic-array/ ; PLA vs PAL — https://www.geeksforgeeks.org/digital-logic/difference-between-programmable-logic-array-and-programming-array-logic/*

## Master-Slave Flip-Flop & Race-Around Condition (0, 0)

**Why it may come:** the plain JK flip-flop and its race-around problem are already tested in this bank; the Master-Slave design is the standard textbook **solution** to that exact problem, making it a very natural next question.

### Quick recap: the JK flip-flop
| J | K | Q(next) | Action |
|---|---|---|---|
| 0 | 0 | Q | Hold |
| 0 | 1 | 0 | Reset |
| 1 | 0 | 1 | Set |
| 1 | 1 | Q' | **Toggle** |
- Characteristic equation: **Q(next) = J Q' + K' Q**.
- The J = K = 1 case is the useful improvement over the SR flip-flop (which has an invalid state), but it is also the source of the problem below.

### The problem: race-around condition
- In a **level-triggered** JK flip-flop with **J = K = 1**, the output must toggle. While the clock stays HIGH, the new Q is fed back to the inputs and it toggles **again**, and again, and again.
- So the output keeps flipping between 0 and 1 for as long as the clock is high. The final state is **uncertain**, which is why it is called a **race**.
- GfG: "if J=K=1 and the clock input remains high for a long period of time, the Q output will toggle as long as the clock is high, making the output unstable or uncertain."

#### Why exactly does it happen? (timing view, not from GfG)
- Let **tp** = width of the clock pulse (time it stays HIGH) and **tpd** = propagation delay of the flip-flop.
- If **tp > tpd**, the output changes before the clock goes low, and the new value races back, so multiple toggles occur. About tp / tpd toggles happen.
- Race-around occurs only when **J = K = 1** and the clock is a **level** (not an edge) trigger.

```
Clock :  ___|‾‾‾‾‾‾‾‾‾‾‾‾|___
Q     :  ___|‾‾|__|‾‾|__|‾‾|__   (toggles several times, uncertain final value)
```

### Ways to avoid race-around
| Method | Idea |
|---|---|
| Keep the clock pulse very **short** | Make tp < tpd (hard to control, depends on temperature and device) |
| **Edge triggering** | The flip-flop reacts only at the rising or falling edge, so it can toggle once per clock |
| **Master-Slave** flip-flop | Two flip-flops in series, only one active at a time (the standard answer) |

### Master-Slave JK flip-flop
- Built from **two JK flip-flops in series**: a **Master** and a **Slave**.
- The Master gets the clock directly; the Slave gets the **inverted clock** (through a NOT gate).
- The Master's outputs Q and Q' go to the Slave's J and K inputs.
- The Slave's outputs are fed back to the Master's inputs (to give toggle).
- The final outputs Q and Q' are taken from the **Slave**.

![Timing diagram of a master-slave JK flip-flop: the clock waveform on top, the master output Qm changing on the rising edge while the clock is high, and the slave output Qs changing only on the falling edge when the clock goes low](images/master-slave-jk-gfg.jpg)

*Read the three waveforms together and the master-slave principle is obvious. **Qm (the master) changes while the clock is HIGH**; **Qs (the slave) changes only when the clock goes LOW**. Because the two stages are driven by **opposite clock phases**, they are **never enabled at the same time** — so the output can change **exactly once per clock cycle**, on the falling edge.

**The problem this solves is the race-around condition.** In a simple level-triggered JK flip-flop with **J = K = 1** (toggle mode), the output feeds back to the input, so while the clock stays high the output **toggles over and over** — as many times as the pulse width allows — and which value you end up with depends on timing rather than logic. The condition appears whenever the **clock pulse width is greater than the propagation delay**.

The cure is to make the flip-flop respond to an **edge rather than a level**, and the master-slave arrangement does that: the master captures the input on one edge, the slave releases it on the other, so **one clock pulse produces exactly one toggle**. (The alternative historical fix was simply to make the clock pulse narrower than the propagation delay, which is impractical.)

Two related facts that get asked: this is why the **JK flip-flop removes the SR flip-flop's forbidden state (S = R = 1)** by turning it into a defined **toggle**; and a **T flip-flop** is just a JK with J and K tied together. The timing terms that belong with this diagram are **setup time** (how long the input must be stable **before** the clock edge) and **hold time** (how long it must stay stable **after**) — violate either and the flip-flop can enter **metastability**, an undefined state between 0 and 1. (Diagram: GeeksforGeeks, "Master-Slave JK Flip-Flop".)*

#### Working, step by step
1. **Clock = 1 (positive level):** the Master is enabled and reads J and K. The Slave is **isolated** (its clock is 0) and keeps the old output.
2. During the whole HIGH period the Master stores its new state. Even if J = K = 1, the Master toggles only once, because the Slave (which feeds back) has not changed yet.
3. **Clock = 0 (negative level):** the Master is **isolated** (frozen). The Slave is enabled and **copies the Master's state** to the output.
4. Therefore the output changes **only once per clock cycle**, at the falling edge of the clock pulse. No race-around.

| J | K | Behaviour |
|---|---|---|
| 0 | 0 | Hold |
| 0 | 1 | Reset |
| 1 | 0 | Set |
| 1 | 1 | Toggle (safely, once per clock) |

#### Worked example (J = K = 1, Q starts at 0)
| Clock phase | Master | Slave / output Q |
|---|---|---|
| Before | 0 | 0 |
| CLK = 1 | Master toggles to 1 (once) | Slave isolated, Q = 0 |
| CLK = 0 | Master frozen at 1 | Slave copies, Q = **1** |
| Next CLK = 1 | Master toggles to 0 | Q stays 1 |
| Next CLK = 0 | frozen at 0 | Q = **0** |
- The output toggles once per full clock cycle; the toggle frequency is half the clock frequency.

#### Clock edge note
- The Master is **positive-level triggered**, the Slave is **negative-level triggered**. Seen from outside, the output changes on the **falling (negative) edge** of the clock (it looks like negative-edge-triggered behaviour).
- GfG: the device is "synchronous" because "it only passes data with the timing of the clock signal".

### Master-Slave vs plain JK vs edge-triggered
| Aspect | Plain level-triggered JK | Master-Slave JK | Edge-triggered JK |
|---|---|---|---|
| Race-around | Yes (J = K = 1) | No | No |
| Flip-flops used | 1 | 2 (plus inverter) | 1 (with edge-detector) |
| Output changes | Any time clock is high | Once, at clock falling edge | Once, at the edge |
| Speed/cost | Simple | More gates, slower | Preferred in modern ICs |

- **Drawback of master-slave (not from GfG):** the Master can catch a glitch (a short unwanted pulse on J or K) while the clock is high ("1s catching"). Edge-triggered flip-flops fix this.

### Advantages / disadvantages
| Advantages | Disadvantages |
|---|---|
| Removes race-around | Uses two flip-flops, more hardware |
| Output stable, changes once per cycle | Slower; glitches on J,K can be caught |
| Synchronous, predictable | Largely replaced by edge-triggered designs |

### Applications
- Counters (toggle mode J = K = 1 divides frequency by 2), shift registers, registers, frequency dividers, state machines.

### Common exam traps & quick MCQ facts
- Race-around happens only when **J = K = 1** with a level-triggered clock held high long.
- Master-Slave JK = **two JK flip-flops in series**, Master clocked directly, Slave by inverted clock.
- Master is active when CLK = 1; Slave is active when CLK = 0.
- Output is taken from the **Slave**.
- Output changes only once per clock cycle.
- Race-around does **not** occur in SR flip-flops (no toggle mode).
- Race-around does not occur in edge-triggered flip-flops.
- Condition for race-around: tp > tpd (clock pulse width greater than propagation delay).
- A T flip-flop is a JK with J = K tied together.
- Characteristic equation of JK: Q+ = JQ' + K'Q.

### How to answer the previous questions
- No direct past questions in the bank yet. Likely patterns: "What is race-around condition? How to remove it?" (definition, timing sketch, three remedies, Master-Slave); "Draw and explain master-slave JK flip-flop" (block diagram, working steps, truth table); "Why is the slave clock inverted?" (so only one half is active at a time); "Compare level and edge triggering".

*Source (GfG): Master-Slave JK Flip Flop — https://www.geeksforgeeks.org/master-slave-jk-flip-flop/ ; Race-around condition (GfG search result) — https://www.geeksforgeeks.org/digital-logic/master-slave-jk-flip-flop/ . Timing explanation (tp vs tpd) and the 1s-catching note are standard textbook content (not from GfG).*

## Propagation Delay, Timing Diagrams & Setup/Hold Time (0, 0)

**Why it may come:** timing diagrams and clock signals are already mentioned in this bank's Sequential Circuits questions (e.g. deriving clock frequencies with T flip-flops); the underlying timing vocabulary (propagation delay, setup/hold time) is the natural deeper follow-up.

### Propagation delay (simple idea first)
- Real gates are not instant. Like a pipe filled with water, when you push at one end it takes a moment before water comes out at the other end. **Propagation delay** is the time between an input change and the output responding.
- GfG (general definition): "the time required by a signal to travel through a guide or free medium."
- **General formula (GfG):** `PD = Distance / Propagation speed`.
  - **Worked example (GfG):** sender and receiver 500 km apart, signal speed 200,000 km/s. PD = 500 / 200,000 = 0.0025 s = **2.5 ms**.
  - **Another example:** a 2 m cable with signal speed 2 x 10^8 m/s gives PD = 2 / (2 x 10^8) = 10 ns.
- **Inside a chip** the delay mainly comes from transistor switching and wire capacitance, not from distance.

```
            |<-- t_pd -->|
            |            |
   Input  __|------------|_______________
            ^
            | input changes here
                         ____________
   Output ______________|            |___
                        ^
                        | output responds only after t_pd

        setup time ->|  |<- hold time
                     |  |
   Data    ----------+--+----------
   Clock   ______________/|\________     <- data must be STABLE across both
```

| Term | Definition | What it limits |
|---|---|---|
| **Propagation delay (t_pd)** | time from an input change to the output settling | the **maximum clock frequency** |
| **Setup time (t_su)** | how long data must be **stable BEFORE** the clock edge | |
| **Hold time (t_h)** | how long data must stay **stable AFTER** the clock edge | |
| **Clock skew** | the clock arriving at different flip-flops at **slightly different times** | |

**Why the maximum clock frequency follows from these:** a signal must leave one flip-flop,
cross the combinational logic, and arrive at the next flip-flop **with enough time to spare
for its setup window**. So **T_clock ≥ t_pd(FF) + t_logic + t_setup**, and the **slowest path
in the whole design — the critical path — sets the speed of everything**. That is why
pipelining helps: it shortens the longest path by inserting registers.

**Violating setup or hold time causes metastability** — the flip-flop's output hovers at an
undefined level between 0 and 1 for an unpredictable time before settling randomly. It
cannot be eliminated when sampling a genuinely asynchronous input, only made improbable, by
passing the signal through **two flip-flops in series (a synchroniser)**.

The related measure is **t_pd itself being different for rising and falling outputs**
(**t_PLH** and **t_PHL**), and the usual quoted figure is their **average**.

#### Gate-level definitions
| Term | Meaning |
|---|---|
| **tPLH** | Delay when output goes from LOW to HIGH (measured at 50% points) |
| **tPHL** | Delay when output goes from HIGH to LOW |
| **tpd (average)** | (tPLH + tPHL) / 2 |
| **Rise time / fall time** | Time for the output to go 10% to 90% (or reverse) |

- Typical gate delays: TTL about 10 ns, CMOS about 50 to 70 ns (older families), ECL under 1 to 2 ns.
- **Total delay of a path** = sum of the gate delays along the path. The longest path is the **critical path**.

### Factors that affect propagation delay (GfG list, adapted)
- Transmission medium (fibre vs copper), circuit components (transistors, resistors, capacitors), signal processing (amplifier, filter), distance travelled, signal velocity.
- Transmission delay vs propagation delay (networking context):

| Factor | Transmission delay | Propagation delay |
|---|---|---|
| Meaning | Time to push all bits of a packet onto the link | Time for a signal to travel along the medium |
| Depends on | Packet size, bandwidth | Distance, medium speed |
| Formula | Size / Bandwidth | Distance / Speed |

### Setup time and hold time (flip-flops)
- A flip-flop samples its D (or J, K) input at the **active clock edge**. To sample correctly, the data must be steady **around** the edge.

| Term | Meaning |
|---|---|
| **Setup time (tsu)** | Minimum time the data must be **stable BEFORE** the active clock edge |
| **Hold time (th)** | Minimum time the data must stay **stable AFTER** the active clock edge |
| **Clock-to-Q delay (tcq)** | Delay from the clock edge to the new output Q appearing |

```
              <-- tsu --><-- th -->
Data   : ------xxxxxxxxxx|stable region|xxxxxxxxx-----
Clock  : ______________/‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾   (active edge in the middle)
```

- The time window tsu + th around the edge is a "forbidden zone" for data changes.
- **Violation:** if data changes inside the window, the flip-flop output is uncertain and may become **metastable** (hovering between 0 and 1 for a while). (Standard textbook content, not from GfG.)
- Fix for setup violation: slow the clock, shorten the logic. Fix for hold violation: add delay to the data path.

### Maximum clock frequency (formulas, not from GfG)
For a path from one flip-flop through combinational logic to another flip-flop:

**Tclk >= tcq + tlogic + tsu**  and  **fmax = 1 / (tcq + tlogic + tsu)** (ignoring clock skew)

- **Worked example 1:** tcq = 2 ns, logic = 5 ns, tsu = 1 ns. Tclk(min) = 8 ns, so fmax = 1 / 8 ns = **125 MHz**.
- **Worked example 2 (ripple counter):** a 4-bit asynchronous counter built from flip-flops with tpd = 20 ns each. Worst-case delay for the output to settle = 4 x 20 = 80 ns, so the clock period must be longer than 80 ns, fmax about **12.5 MHz**. A synchronous counter updates all bits together, so its limit is only about one flip-flop delay (plus logic).
- GfG note: asynchronous (ripple) counters have a **large propagation delay** for many bits, and counting errors may occur at high clock frequencies.
- **Worked example 3 (T flip-flop divider):** each T flip-flop (J = K = 1) divides the frequency by 2. With 3 flip-flops in a chain, f_out = f_clk / 8. If f_clk = 80 MHz, then 40 MHz, 20 MHz, 10 MHz at the three stages.

| Counter type | Delay to settle | Max frequency |
|---|---|---|
| Asynchronous (ripple), n bits | about n x tpd | Low |
| Synchronous | about one tpd (plus gates) | High |

### Timing diagrams
- A **timing diagram** shows signals versus time. Rules for reading one:
  1. The horizontal axis is time; each signal has its own row.
  2. Draw a vertical line at every active clock edge; look at the inputs just **before** the edge.
  3. The output changes just **after** the edge (after tcq), and stays until the next edge.
  4. For a positive-edge-triggered flip-flop use the rising edges only.
- **Example (D flip-flop):** D = 1 before edge 1, 0 before edge 2, 1 before edge 3. Q = 1 after edge 1, 0 after edge 2, 1 after edge 3. Q is simply D delayed by one clock.
- **T flip-flop with T = 1:** Q toggles at every rising edge, so its frequency is half of the clock; the duty cycle is 50%.

### Why delays matter: glitches and clock skew
- Different paths with different delays reach a gate at different times, so the output may show a short wrong pulse (a **glitch** or **hazard**). See the Hazards topic.
- **Clock skew:** the same clock edge reaches different flip-flops at slightly different times because of wire-length differences. It can cause setup or hold violations.
- **Race condition:** two signals compete; the result depends on which arrives first.

### Common exam traps & quick MCQ facts
- Propagation delay = Distance / Speed (networking); in gates: input change to output change.
- tPLH is the Low-to-High delay; tPHL is the High-to-Low delay.
- Setup time is **before** the clock edge; hold time is **after** it.
- Violating setup/hold gives unpredictable output (metastability).
- Ripple (asynchronous) counters have larger delay than synchronous counters.
- Total ripple counter delay = n x tpd.
- A T flip-flop (T=1) halves the clock frequency; n stages divide by 2^n.
- Faster logic families: ECL < TTL < CMOS (delay, smaller is faster).
- Signal velocity in copper/fibre is about 2 x 10^8 m/s (about two-thirds of light speed).
- Speed of light is 3 x 10^8 m/s.
- Clock skew = difference in clock arrival times.
- Different path delays cause glitches (hazards).

### How to answer the previous questions
- No direct past questions in the bank yet; related Sequential Circuits questions ask for clock-frequency derivations with T flip-flops. Use: f_out = f_clk / 2^n for n T flip-flops in series, and the timing-diagram rules above.
- Likely patterns: "Define propagation delay and setup/hold time" (tables above), "find maximum clock frequency" (fmax formula with worked example), "draw the timing diagram of a flip-flop", "explain why asynchronous counters are slow", "calculate propagation delay of a link" (Distance / Speed).

*Source (GfG): Propagation Delay — https://www.geeksforgeeks.org/electronics-engineering/propagation-delay/ ; Ripple Counter in Digital Logic — https://www.geeksforgeeks.org/digital-logic/ripple-counter-in-digital-logic/ . Setup/hold time, tcq, fmax formulas, metastability and clock skew are standard sequential-circuit-design facts (not from GfG).*

## Memory Devices (RAM vs ROM Types) (0, 0)

**Why it may come:** this bank already asks BCD/number-representation and IC/logic-family questions; memory devices (how binary data is actually **stored**, not just processed) are a standard, closely related DLD/computer-architecture topic likely to appear next.

### What is memory? (simple idea first)
- A memory device is like a **cupboard with numbered drawers**. Each drawer (a **location** or **word**) holds a fixed number of bits, and the **address** is the drawer number.
- Two big families: **RAM** (you can read and write quickly, but it forgets when the power goes off) and **ROM** (it keeps its data without power and is mostly read only).

| | **RAM** | **ROM** |
|---|---|---|
| Volatile? | **yes** — loses contents at power-off | **no** |
| Access | **read and write** | mostly **read** |
| Holds | the running program and its data | **firmware / BIOS**, boot code |
| Speed | **fast** | slower |

**The two RAM types — the most asked comparison in this section:**

| | **SRAM** | **DRAM** |
|---|---|---|
| Cell | a **flip-flop (6 transistors)** | **1 transistor + 1 capacitor** |
| Refresh | **not needed** | **must be refreshed** thousands of times a second, because the capacitor leaks |
| Speed | **faster** | slower |
| Density / cost | low density, **expensive** | **high density, cheap** |
| Used for | **cache memory** | **main memory** |

**The ROM family in order of how rewritable it is** — another standard list:

| Type | Written | Erased |
|---|---|---|
| **MROM** (mask ROM) | **at manufacture** | never |
| **PROM** | **once**, by the buyer, by blowing fuses | never |
| **EPROM** | electrically | **ultraviolet light**, through a quartz window, all at once |
| **EEPROM** | electrically | **electrically, byte by byte, in place** |
| **Flash** | electrically | electrically, **in blocks** — faster than EEPROM, and the basis of SSDs, USB drives and the modern BIOS |

**The modern BIOS is flash, not true ROM**, which is precisely what makes a firmware update
possible — and also what makes a failed update able to brick a board.

### Memory size and addressing (formulas)
- A memory chip with **k address lines** and **n data lines** has **2^k words**, each **n bits**, written **2^k x n**.
- **Capacity (bits) = 2^k x n.** Number of address lines needed for N words = log2(N).
- Worked example 1: 12 address lines, 8 data lines, giving 2^12 = 4096 words x 8 bits = 4096 bytes = **4 KB**.
- Worked example 2: a 512 x 8 RAM needs 9 address lines (512 = 2^9); capacity 4096 bits.
- Worked example 3: build 512 x 8 RAM from 128 x 8 chips: 512 / 128 = **4 chips**; the 2 extra address bits go to a 2-to-4 decoder to select one chip, the remaining 7 bits address the words inside each chip.
- Worked example 4: to make a 1K x 16 memory from 1K x 4 chips, use 16 / 4 = 4 chips in parallel (widen the word).
- Units: 1 KB = 2^10 bytes, 1 MB = 2^20 bytes, 1 GB = 2^30 bytes.
- Read operation: put the address on the address lines, activate Read, the data appears on data lines. Write: address + data + Write signal.

### RAM vs ROM (GfG comparison)
| Aspect | RAM (Random Access Memory) | ROM (Read Only Memory) |
|---|---|---|
| Volatility | **Volatile**, loses data when power is off | **Non-volatile**, keeps data without power |
| Read/Write | Both | Normally **read-only** |
| Speed | Faster | Slower |
| Cost | More expensive | Cheaper |
| Typical capacity | Several GB | Megabytes |
| Use | Temporary working data while a program runs | Permanent firmware, BIOS, boot instructions |
- RAM is called **read-write memory**. "Random access" means any location takes the same time to reach.

### RAM types
| Type | Cell design | Speed | Refresh? | Use |
|---|---|---|---|---|
| **SRAM** (Static) | 4 to 6 transistors per bit (flip-flop, CMOS) | Fastest | No | CPU cache |
| **DRAM** (Dynamic) | 1 transistor + 1 capacitor per bit | Slower | **Yes**, capacitor leaks charge so it must be refreshed periodically | Main memory |

| SRAM | DRAM |
|---|---|
| Faster | Slower |
| Higher cost, lower density | Cheaper, higher density |
| More power at high frequency, more heat | Lower power, less heat |
| No refresh | Needs refresh cycles |

- **DRAM subtypes:** SDRAM (synchronised with system clock), **DDR SDRAM** (data on both clock edges), DDR2, DDR3, DDR4 (each generation faster and more energy-efficient), ECC DRAM (error detection and correction), RDRAM.
- **SRAM variants:** asynchronous, synchronous, pseudo-static (DRAM-based with self-refresh), non-volatile (battery-backed), multi-port.
- RAM timeline (GfG): DRAM invented 1968 (Robert Dennard); Intel 1103, first commercial DRAM, 1969; SDRAM 1993; DDR 1996; DDR2 2003; DDR3 2007; DDR4 2014.

### ROM types
| Type | Programmed | Erasable? | Notes |
|---|---|---|---|
| **MROM** (Mask ROM) | At the factory | No | Cheap in mass production, expensive for small runs |
| **PROM** | Once, by the user (fuse / anti-fuse) | No | One-time programmable |
| **EPROM** | By the user | Yes, with **ultraviolet light** | Chip has a quartz window; needs removal from the board |
| **EEPROM** | By the user | Yes, **electrically**, byte by byte | About 10,000 write cycles; erase/write 4 to 10 ms; microcontrollers, key fobs |
| **Flash** | By the user | Yes, electrically, in **blocks** | Fast; USB drives, SSDs, smartphones |
| **PLD-ROM** | Configurable | - | Used in FPGAs and CPLDs |

- GfG timeline: mask ROM and PROM 1956, EPROM 1971, EEPROM 1983, flash 1984.

### Internal structure of a ROM
- A ROM has two parts: a **decoder** (turns the k address bits into 2^k word lines, one active at a time) and an **OR-gate array** (diodes or transistors connect the active word line to the output bits that must be 1).
- A **2^k x n ROM** has k input lines and n output lines. It is also a combinational logic device that can implement **n Boolean functions of k variables** (see the PLD topic).
- **Worked example:** a 3-input, 2-output function needs a 8 x 2 ROM (8 words of 2 bits each).

### Volatile vs non-volatile and other comparisons
| Compare | Fact |
|---|---|
| ROM vs hard drive | ROM holds firmware (MB), hard drive holds OS and files (GB/TB), and is writable and slower |
| RAM vs virtual memory | Virtual memory uses disk space when physical RAM is full, and is much slower |
| Cache vs main memory | Cache = SRAM (fast, small); main = DRAM (slower, large) |

### Advantages and disadvantages
| ROM advantages | ROM disadvantages |
|---|---|
| Non-volatile, secure | Hard to modify |
| Reliable, cheap in volume | Low capacity |
| Fast access | Slow writes, wear in EPROM/EEPROM |

| RAM advantages | RAM disadvantages |
|---|---|
| Very fast read and write | Volatile |
| Easy CPU access | Costly per bit |

### Why both are needed
- **RAM** holds what the CPU is working on now (fast, forgotten at power off). **ROM** holds the start-up instructions (BIOS or boot code), which must survive power-off, so the computer knows how to start.

### Common exam traps & quick MCQ facts
- RAM is volatile; ROM is non-volatile.
- SRAM is faster and costlier; used for **cache**. DRAM is cheaper; used as **main memory**.
- DRAM cell = 1 transistor + 1 capacitor and needs refresh; SRAM cell = 4 to 6 transistors.
- EPROM is erased by **ultraviolet light**; EEPROM electrically.
- Flash erases in **blocks**; EEPROM erases byte by byte.
- PROM can be programmed only **once**.
- Mask ROM is programmed at manufacture.
- 2^k x n memory: k address lines, n data lines.
- 64K x 8 memory: 16 address lines (64K = 2^16), 8 data lines.
- ROM structure = decoder + OR gates.
- Sequential access (tape) vs random access (RAM).
- BIOS is stored in ROM (flash today).
- DDR means Double Data Rate.

### How to answer the previous questions
- No direct past questions in the bank yet. Likely patterns: "Differentiate RAM and ROM" (table), "types of ROM / RAM" (type tables), "SRAM vs DRAM" (table), "how many address lines for a 4K x 8 memory?" (4K = 2^12, so 12), "capacity of 2^k x n memory", "design a larger memory from smaller chips" (chips = total / chip size; decoder for chip select).

*Source (GfG): Read-Only Memory (ROM), Random Access Memory (RAM) — https://www.geeksforgeeks.org/computer-organization-architecture/read-only-memory-rom/ , https://www.geeksforgeeks.org/digital-logic/random-access-memory-ram/ ; memory addressing (GfG search result) — https://www.geeksforgeeks.org/design-of-512x8-ram-using-128x8-ram/*

## Code Converters (Binary–Gray, BCD–Excess-3) (0, 0)

**Why it may come:** BCD, Excess-3, and base conversions already appear in this bank's Number Systems questions; a dedicated topic on the **circuits** that convert between these codes (not just doing it by hand) is the natural combinational-circuit-design follow-up.

### What is a code converter?
- A **code converter** is a combinational circuit that translates data from one binary code to another (e.g. plain binary to Gray code, or BCD to Excess-3).
- Real-life idea: a language translator - same information, different "spelling".

```
   BINARY -> GRAY                     GRAY -> BINARY
   G3 = B3            (copy MSB)      B3 = G3            (copy MSB)
   G2 = B3 XOR B2                     B2 = B3 XOR G2     (use the BINARY bit
   G1 = B2 XOR B1                     B1 = B2 XOR G1      just produced)
   G0 = B1 XOR B0                     B0 = B1 XOR G0

   Example:  binary 1011  ->  gray 1110
     G3 = 1                G2 = 1 XOR 0 = 1
     G1 = 0 XOR 1 = 1      G0 = 1 XOR 1 = 0

   decimal  binary  gray      <- note: only ONE bit changes
      0      000     000         between consecutive gray values
      1      001     001
      2      010     011
      3      011     010
      4      100     110
```

**The difference between the two directions is the trap.** Converting **binary → Gray**, each
XOR uses **two binary bits**. Converting **Gray → binary**, each XOR uses the **binary bit you
have just computed** and the next Gray bit — so it must be done **left to right, sequentially**.

**Why Gray code exists:** only **one bit changes between consecutive values**, so there is
never a moment when several bits are mid-transition. On a **rotary shaft encoder** reading
plain binary, moving from 3 (011) to 4 (100) changes all three bits at once, and if they do
not switch at exactly the same instant the reader can momentarily see 111 or 000 — a wildly
wrong position. Gray code makes that impossible. It is also why **K-map rows and columns are
labelled in Gray order**, which is what makes adjacent cells differ in one variable.

**BCD and Excess-3** are the other converters in this section. **BCD** stores each decimal
digit in its own 4 bits (so **1010 to 1111 are invalid**), and **Excess-3 = BCD + 3**, which
makes it **self-complementing**: the 9's complement of a digit is its **1's complement**,
which simplifies decimal subtraction in hardware.

### Binary code vs Gray code
- **Binary**: weighted positional code, each bit has weight 2^i.
- **Gray code** (also called *reflected code*, *cyclic code*, *unit-distance code*, *Unity Hamming Distance code*): **every successive pair of numbers differs in exactly one bit**. It is **unweighted**.
- Why useful: in a rotary (shaft-position) encoder, if two bits changed at once the sensor could read a wrong value during the change; with Gray code only one bit changes, so errors are avoided. Also used in K-maps and in some ADCs.

### 4-bit Binary to Gray truth table
| Decimal | Binary B3B2B1B0 | Gray G3G2G1G0 |
|---|---|---|
| 0 | 0000 | 0000 |
| 1 | 0001 | 0001 |
| 2 | 0010 | 0011 |
| 3 | 0011 | 0010 |
| 4 | 0100 | 0110 |
| 5 | 0101 | 0111 |
| 6 | 0110 | 0101 |
| 7 | 0111 | 0100 |
| 8 | 1000 | 1100 |
| 9 | 1001 | 1101 |
| 10 | 1010 | 1111 |
| 11 | 1011 | 1110 |
| 12 | 1100 | 1010 |
| 13 | 1101 | 1011 |
| 14 | 1110 | 1001 |
| 15 | 1111 | 1000 |

### Binary to Gray - rule and circuit
- **Rule**: the **MSB stays the same**; every other Gray bit = **XOR** of that binary bit with the binary bit just to its left.
- 4-bit equations: `G3 = B3`, `G2 = B3 xor B2`, `G1 = B2 xor B1`, `G0 = B1 xor B0`.
- General n-bit: `g_n = b_n`, `g_i = b_(i+1) xor b_i`.
- Circuit: **3 XOR gates** for 4 bits (n-1 gates for n bits); G3 is just a wire.
- **Example**: binary `0110` -> G3 = 0; G2 = 0 xor 1 = 1; G1 = 1 xor 1 = 0; G0 = 1 xor 0 = 1 -> Gray `0101`.

### Gray to Binary - rule and circuit
- **Rule**: the **MSB stays the same**; every other binary bit = (binary bit just computed to its left) XOR (this Gray bit). It is a **cascading** XOR.
- 4-bit equations: `B3 = G3`, `B2 = B3 xor G2 = G3 xor G2`, `B1 = B2 xor G1`, `B0 = B1 xor G0`.
- **Example**: Gray `1110` -> B3 = 1; B2 = 1 xor 1 = 0; B1 = 0 xor 1 = 1; B0 = 1 xor 0 = 1 -> Binary `1011` (11) - matches the table.
- **Example 2**: Gray `0111` -> B3 = 0; B2 = 0 xor 1 = 1; B1 = 1 xor 1 = 0; B0 = 0 xor 1 = 1 -> `0101` (5).
- Note: Binary-to-Gray gates work in **parallel** (fast); Gray-to-binary is a **chain** (each bit waits for the previous one, so slower).

### BCD (8421) and Excess-3
| Decimal | BCD (A B C D) | Excess-3 (w x y z) |
|---|---|---|
| 0 | 0000 | 0011 |
| 1 | 0001 | 0100 |
| 2 | 0010 | 0101 |
| 3 | 0011 | 0110 |
| 4 | 0100 | 0111 |
| 5 | 0101 | 1000 |
| 6 | 0110 | 1001 |
| 7 | 0111 | 1010 |
| 8 | 1000 | 1011 |
| 9 | 1001 | 1100 |
- **BCD** = each decimal digit as its own 4-bit binary (59 -> `0101 1001`).
- **Excess-3** = BCD + 3 (so the code for digit d is d+3 in binary). It is **unweighted** and **self-complementing**: the 1's complement of the Excess-3 code of a digit is the Excess-3 code of its 9's complement (e.g. 3 -> 0110; invert -> 1001 = Excess-3 of 6 = 9-3). This makes decimal subtraction easy.

### BCD to Excess-3 converter (K-map design)
- Inputs A (MSB), B, C, D (LSB); outputs w, x, y, z. Input codes 1010 to 1111 never occur in BCD, so they are **don't-care** (X) conditions on the K-map.
- Minimised equations (from the K-maps):
  - `w = A + BC + BD`
  - `x = B'C + B'D + BC'D'`
  - `y = CD + C'D'`
  - `z = D'`
- **Check**: BCD 0101 (5): B=1 and D=1 so BD = 1, hence w = 1; x = B'C(0)+B'D(0)+BC'D'(0) = 0; y = CD(0)+C'D'(0) = 0 (C=0,D=1 so C'D' = 0); z = D' = 0 -> `1000` = Excess-3 of 5. Correct.
- Alternative: add the constant `0011` to the BCD input using a 4-bit adder.

### Excess-3 to BCD converter
- Subtract 3 from the Excess-3 code. Inputs w, x, y, z; outputs A, B, C, D. Codes 0000-0010 and 1101-1111 are don't-cares.
- Minimised equations:
  - `A = wx + wyz`
  - `B = x'y' + x'z' + xyz`
  - `C = y'z + yz'` (that is, y XOR z)
  - `D = z'`
- **Check**: Excess-3 `1011` (w=1,x=0,y=1,z=1) -> A = 0+1 = 1; B = 0 + 0 + 0 = 0 (x'y'=0, x'z'=0, xyz=0); C = 0 + 0 = 0; D = 0 -> `1000` = 8. Correct.

### Steps to design any code converter (exam recipe)
1. Write the truth table (input code, output code).
2. Mark unused input combinations as don't-cares.
3. Draw a K-map for each output bit.
4. Simplify to minimum SOP.
5. Draw the gate circuit (AND-OR / XOR gates).

### Comparison
| Aspect | Binary-Gray | BCD-Excess-3 |
|---|---|---|
| Nature | Both 4-bit, all 16 codes used | Only 10 of 16 codes used (don't-cares) |
| Hardware | XOR gates only | AND-OR logic (or a +3 adder) |
| Property | Unit distance | Self-complementing |
| Weighted? | Gray: no | Excess-3: no; BCD: yes |

### Applications
- Rotary encoders / shaft position sensors, Gray-coded ADC outputs, control systems and signal processing, calculators, digital clocks and displays, error-detection circuits.

### Common exam traps & quick MCQ facts
- Gray code: only **one bit** changes between consecutive values; it is **unweighted**.
- Binary to Gray: MSB copied, others `b_i xor b_(i+1)`. Gray to binary: running XOR from the MSB.
- Gray code of 7 = `0100`, of 8 = `1100`, of 15 = `1000`.
- Excess-3 = BCD + 3; self-complementing; unweighted.
- BCD uses 0000-1001; 1010-1111 are invalid (don't care).
- 4-bit binary-to-Gray needs 3 XOR gates.
- Excess-3 of 0 is `0011`; of 9 is `1100`.
- Gray is also called reflected / cyclic / unit-distance code.
- Excess-3 to BCD: `D = z'`.

### How to answer the previous questions
- This topic has no direct previous-year question yet. Likely patterns:
  - **"Convert binary X to Gray (or Gray to binary)"**: apply the XOR rules above step by step and verify with the table.
  - **"Design a BCD to Excess-3 converter"**: draw the truth table, K-map with don't-cares, give w, x, y, z equations and the circuit.
  - **"Why is Gray code used?"**: single-bit change avoids errors in rotary encoders/ADCs.

*Source (GfG): Code Converters - Binary to/from Gray Code — https://www.geeksforgeeks.org/digital-logic/code-converters-binary-to-from-gray-code/ ; Code Converters - BCD(8421) to/from Excess-3 — https://www.geeksforgeeks.org/digital-logic/code-converters-bcd8421-to-from-excess-3/ ; the equations y = CD + C'D' and the worked checks are standard (not from GfG)*

## Arithmetic Logic Unit (ALU) Design (0, 0)

**Why it may come:** Half/Full adders (the arithmetic building block of an ALU) are already tested heavily in this bank; the ALU is the natural "put it all together" next-level question, connecting Digital Logic to how a real CPU is built.

### What is an ALU?
- The **Arithmetic Logic Unit (ALU)** is the digital circuit inside the CPU that performs all arithmetic and logic **operations** on data taken from registers. The result goes to a destination register or memory.
- Analogy: the ALU is the "calculator" of the CPU; the control unit tells it which button (operation) to press.

```
        Operand A (n bits) ---->+-------------+
                               |             |----> Result (n bits)
        Operand B (n bits) ---->|     ALU     |
                               |             |----> Flags: Z  C  S  V
        Opcode / select ------->+-------------+
                                                     Z = Zero      C = Carry
                                                     S = Sign      V = Overflow
```

The **ALU** is the part of the CPU that actually computes. It takes **two operands** and a
**function-select code (the opcode)**, and produces a **result plus status flags**.

| It performs | Examples |
|---|---|
| **Arithmetic** | add, subtract, increment, decrement, (sometimes multiply/divide) |
| **Logic** | AND, OR, NOT, XOR |
| **Shift / rotate** | left, right, arithmetic shift |

**The flags, and what each one means** — these are what conditional branches test:

- **Z (Zero)** — the result was 0; set by a comparison that found equality.
- **C (Carry)** — a carry out of the most significant bit; indicates **unsigned** overflow.
- **S / N (Sign)** — copies the MSB, so the result is negative in 2's complement.
- **V / O (Overflow)** — **signed** overflow: the carry **into** the sign bit differed from
  the carry **out** of it.

**The distinction between C and V is the examined one:** **carry signals unsigned overflow,
while V signals signed overflow** — adding 127 + 1 in 8-bit 2's complement gives −128, which
sets **V but not C**.

**How subtraction is done** is the other standard question: the ALU does **not** contain a
separate subtractor. It computes **A − B as A + (2's complement of B)** — invert B and add 1,
the +1 supplied by feeding **1 into the adder's carry-in**. One adder, one control line,
both operations.

### Five core functions
| Category | Examples | Built from |
|---|---|---|
| **Arithmetic** | Add, subtract, increment, decrement | Chained full adders (ripple-carry or look-ahead) |
| **Logical** | AND, OR, XOR, NOT - used for masking, setting, clearing, toggling bits | Ordinary gates, bit by bit |
| **Shift** | Logical shift, arithmetic shift, rotate - quick x2 / divide by 2 | Multiplexers / shifter |
| **Comparison** | Equal, greater, less - supports branching | Subtract and look at flags |
| **Status flag generation** | Sets Z, C, S, V flags | Extra logic on the result |

### Status flags
| Flag | Name | Set when |
|---|---|---|
| **Z** | Zero | Result is all zeros |
| **C** | Carry | Carry out of the MSB (unsigned overflow) |
| **S** | Sign | MSB of result is 1 (negative in 2's complement) |
| **V** | Overflow | Signed result out of range |
- The CPU uses flags for decisions such as "jump if zero".

### How a 1-bit ALU slice is designed (not from GfG)
1. Take inputs A, B and carry-in Cin.
2. Compute AND, OR, XOR, and the **full adder** sum/carry in parallel.
3. A **multiplexer** driven by select lines picks which result goes to the output.
4. Connect n slices (Cout of one to Cin of the next) to build an n-bit ALU.
- **Subtraction** `A - B` = `A + (B's 1's complement) + 1` - XOR each B bit with a Subtract control and feed Subtract as the first Cin. So the same adder does both add and subtract.
- **Example**: 4-bit, A = 0110 (6), B = 0011 (3), subtract: invert B = 1100, add 1 -> 0110 + 1100 + 1 = (1) 0011 -> result 0011 = 3, carry out 1 ignored.
- **Example overflow**: 0111 + 0001 = 1000 in 4-bit signed -> V = 1 (7 + 1 does not fit), S = 1.

### Data path and buses
- A **bus** carries data, addresses, and control signals between CPU parts: **data bus, address bus, control bus**.
- **Data path** = ALU + registers + buses that execute instructions by moving and transforming data under control signals.
- Registers (accumulator, program counter, general-purpose) are small and faster than main memory.

### Bus organisation
| Design | How it works | Trade-off |
|---|---|---|
| **One-bus** | A single bus for all transfers; needs temporary registers for intermediate values | Simple and cheap, but only one transfer at a time (slow) |
| **Two-bus** | Two buses feed both operands to the ALU together; output to a result path (or Bus-In / Bus-Out version allowing simultaneous read and write) | Faster, moderate hardware |
| **Three-bus** | Two buses into the ALU, one bus for output | Fastest: read two operands and write result in **one clock cycle**; needs most hardware and control logic |
- **Advantages of multiple buses**: fewer execution cycles, faster execution, no need for many temporary registers.

### Comparison: one-bus vs three-bus
| Aspect | One-bus | Three-bus |
|---|---|---|
| Transfers per cycle | 1 | up to 3 |
| Temp registers | Needed | Rarely |
| Speed | Slowest | Fastest |
| Cost | Lowest | Highest |

### Common exam traps & quick MCQ facts
- The ALU is part of the CPU; the **control unit** decides what it does.
- Four common flags: **Z, C, S, V**.
- Subtraction is done by **2's complement addition**.
- Three-bus = two inputs + one output; fastest.
- Shift left by 1 = multiply by 2; shift right by 1 = divide by 2.
- ALU does bitwise logic: AND, OR, XOR, NOT.
- Carry flag = unsigned overflow; Overflow flag = signed overflow.
- Full adders chained = ripple-carry adder (slow because of carry propagation).
- Buses: data, address, control.

### How to answer the previous questions
- This topic has no direct previous-year question yet. Likely patterns:
  - **"What is an ALU? List its functions"**: definition + the five functions table.
  - **"Explain bus organisation"**: one/two/three-bus table.
  - **"How is subtraction done in an ALU?"**: 2's complement with XOR on B and Cin = 1.
  - **"What are flags?"**: Z, C, S, V table.

*Source (GfG): ALU Functions and Bus Organization — https://www.geeksforgeeks.org/computer-organization-architecture/introduction-of-alu-and-data-path/ ; the 1-bit slice design and worked examples are standard textbook material (not from GfG)*

## Quine-McCluskey Tabulation Method (0, 0)

**Why it may come:** K-Map simplification is already one of the biggest topics in this bank; Quine-McCluskey is the standard next-level method taught right alongside K-maps for functions with **more than 4 variables** (where K-maps stop being practical) - a very natural follow-up question.

### Why this method exists
- **K-maps** are easy for 2-4 variables but hard for **5 or more**. The **Quine-McCluskey (QM) / tabulation method** solves the same simplification problem with a **systematic table** instead of a visual grid, so it scales to many variables and can be programmed.

| Step | What you do |
|---|---|
| **1** | Write every minterm in **binary** and **group them by how many 1s** they contain |
| **2** | Compare **adjacent groups only**; any pair differing in **exactly one bit** combines, with that bit replaced by a **dash (–)**. Tick both terms used |
| **3** | **Repeat** on the new list until nothing more can be combined |
| **4** | Every term **never ticked** is a **Prime Implicant** |
| **5** | Build the **PI chart** — PIs down the side, minterms across the top |
| **6** | A minterm covered by **only one PI** makes that PI **Essential** — it must be in the answer |
| **7** | Cover any remaining minterms with the fewest extra PIs, and OR everything together |

**Why it exists alongside the K-map** is the question usually asked. A **K-map is visual and
fast but practically limited to about 4-6 variables**, because beyond that "adjacency" stops
being something the eye can see. **Quine-McCluskey is a mechanical, tabular procedure with no
such limit — and because every step is algorithmic, it can be programmed**, which a K-map
cannot. It is therefore also called the **tabulation method**.

**Its costs**, which belong in a full answer: it is **tedious by hand**, and the number of
comparisons grows **exponentially** with the variable count — the minimisation problem is
**NP-hard**, so even the tabular method becomes impractical for large functions, where
heuristic tools such as **Espresso** are used instead.

Two details that catch people out: **only adjacent groups need comparing**, since terms
differing by one bit must differ by one in their 1-count; and **don't-care terms are included
while forming prime implicants** (they help make bigger groups) but are **excluded from the
PI chart**, because they do not have to be covered.

### Key terms
| Term | Meaning |
|---|---|
| **Minterm** | Product term containing every variable (a row where F = 1) |
| **Implicant** | A group of adjacent 1s - a product term that implies F |
| **Prime Implicant (PI)** | Largest implicant that cannot be combined further |
| **Essential Prime Implicant (EPI)** | A PI that is the **only** one covering some minterm - must be in the answer |
| **Don't-care** | Input combination whose output does not matter; used when combining, but **not** required to be covered |

### Steps
1. Convert each minterm to binary and **group by the number of 1s**.
2. Compare terms in **adjacent groups**; if they differ in exactly **one** bit, combine them and put a dash `-` in that bit. Tick the terms used.
3. Repeat step 2 on the new terms (dashes must be in the same position) until nothing combines.
4. Un-ticked terms are the **Prime Implicants**.
5. Build the **PI table** (rows = PIs, columns = minterms) and mark coverage.
6. A column with a single mark gives an **Essential PI**; take all EPIs.
7. Cover any minterm still left with the fewest extra PIs.
8. Write the final SOP; a dash means that variable is dropped; 1 = variable, 0 = complemented variable.

### Worked example 1 (4 variables)
Simplify `F(A,B,C,D) = Sum m(0,1,2,4,6,8,9,11,13,15)`.

**Column 1** (grouped by count of 1s):
| Group | Minterm | Binary |
|---|---|---|
| 0 | 0 | 0000 |
| 1 | 1 | 0001 |
| 1 | 2 | 0010 |
| 1 | 4 | 0100 |
| 1 | 8 | 1000 |
| 2 | 6 | 0110 |
| 2 | 9 | 1001 |
| 3 | 11 | 1011 |
| 3 | 13 | 1101 |
| 4 | 15 | 1111 |

**Column 2** (pairs differing by one bit): 0-1 (000-), 0-2 (00-0), 0-4 (0-00), 0-8 (-000), 2-6 (0-10), 4-6 (01-0), 1-9 (-001), 8-9 (100-), 9-11 (10-1), 9-13 (1-01), 11-15 (1-11), 13-15 (11-1).

**Column 3**: 0,1,8,9 (-00-); 0,2,4,6 (0--0); 9,11,13,15 (1--1). Nothing more combines, so these three are the **prime implicants**:
- `-00-` = **B'C'** (minterms 0,1,8,9)
- `0--0` = **A'D'** (minterms 0,2,4,6)
- `1--1` = **AD** (minterms 9,11,13,15)

**PI table**: minterm 1 only in B'C'; minterms 2, 4, 6 only in A'D'; minterms 11, 13, 15 only in AD - all three are essential and together cover every minterm.

**Result: F = B'C' + A'D' + AD**

### Worked example 2 (7 variables, single PI)
`F(A,B,C,D,E,F,G) = Sum m(20,28,52,60)` -> all four minterms combine into one implicant, giving **F = A'CEF'G'** (from the GfG worked example). This shows QM works where a K-map cannot easily.

### Worked example 3 (with don't-cares, own example)
`F = Sum m(1,3,7) + d(5)` (3 variables A,B,C): binaries 001, 011, 101(d), 111. Combine 1-3 (0-1), 1-5 (-01), 3-7 (-11), 5-7 (1-1); then 1,3,5,7 -> `--1` = C. So **F = C**. The don't-care 5 helped make a bigger group.

### K-map vs QM
| Aspect | K-map | Quine-McCluskey |
|---|---|---|
| Method | Visual grouping | Tabular, algorithmic |
| Best for | Up to 4 (maybe 5-6) variables | Any number of variables |
| Computer-friendly | No | Yes |
| Speed for small problems | Faster | Slower |
| Error risk | Missed groups | Arithmetic/tabulation slips |

### Advantages and disadvantages
| Advantages | Disadvantages |
|---|---|
| Works for **any** number of variables | Comparisons grow rapidly with variables |
| Fully systematic, no pattern-spotting | Slower than K-map for <= 4 variables |
| Guarantees the true minimal SOP/POS | Tables get huge; manual use impractical beyond ~6-7 variables |
| Easy to program | Better suited for computers than hand work |

### Common exam traps & quick MCQ facts
- QM is also called the **tabulation method**.
- First step: group minterms by the **number of 1s** in the binary code.
- Only terms in **adjacent groups** that differ by **exactly one bit** can combine.
- A dash `-` marks an eliminated variable.
- Un-combined terms = **prime implicants**; EPI covers a minterm no other PI covers.
- Don't-cares are used for combining but are not listed as columns in the PI table.
- QM is preferred over K-map for **5+ variables**.
- QM gives minimal SOP, and (using zeros) minimal POS.
- Result of example: F = B'C' + A'D' + AD.

### How to answer the previous questions
- This topic has no direct previous-year question yet. Likely patterns:
  - **"Simplify F using Quine-McCluskey"**: group, combine, find PIs, PI table, EPIs, write answer (follow worked example 1).
  - **"Define prime implicant / essential prime implicant"**: use the key-terms table.
  - **"Compare K-map and QM"**: use the comparison table.

*Source (GfG): Quine McCluskey Method — https://www.geeksforgeeks.org/quine-mccluskey-method/ ; worked example 3 is the author's own simple example (not from GfG)*

## Hazards in Digital Circuits (Static & Dynamic) (0, 0)

**Why it may come:** propagation delay and timing are natural exam extensions once K-map/Boolean simplification and flip-flop timing are already tested; "hazards" is the standard next concept explaining **why** real circuits can briefly glitch even when the logic is correct on paper.

### What is a hazard?
- A **hazard** is a **temporary, unwanted glitch** in the output of a combinational circuit. It happens because signals travel through different paths with **different propagation delays** (a race condition), so a change does not reach every gate at the same instant.
- Hazards are about **timing**, not about wrong Boolean logic. The final (steady) output is still correct; only the transition is wrong.

```
                 +---- path 1 (short delay) ----+
   Input -------+                               +---->[ gate ]----> Output
                 +---- path 2 (long delay) -----+                     |
                                                                      v
                                    output is momentarily WRONG while the
                                    two paths disagree  --> a GLITCH

   Output should stay 1 ...  ----\__/----   but dips to 0 for a few ns
                                  ^^^^
                              static-1 hazard
```

**A hazard is an unwanted momentary change at the output caused purely by unequal
propagation delays** — the logic is correct, the timing is not. One input change reaches the
final gate by two paths of different length, and for the few nanoseconds they disagree, the
output is wrong.

| Type | What happens |
|---|---|
| **Static-1 hazard** | the output **should stay 1** but **dips briefly to 0** |
| **Static-0 hazard** | the output **should stay 0** but **spikes briefly to 1** |
| **Dynamic hazard** | the output **should change once** but **changes three or more times** (1→0→1→0) before settling |

**How to remove a static hazard:** on the K-map, a hazard occurs where **two adjacent groups
touch but do not overlap** — the transition between them is the moment both terms are
momentarily 0. The cure is to **add a redundant group that overlaps both**, giving a
**redundant (consensus) term** in the expression. The term is logically unnecessary — it
changes nothing in the truth table — but it holds the output steady during the switch.
A **dynamic hazard** requires removing the multiple unequal paths themselves.

**Why it matters:** in a purely combinational circuit a glitch may be harmless, since the
output settles correctly. But if that output **clocks a flip-flop or drives an asynchronous
input**, the spurious edge is latched as real data — which is one more reason synchronous
design, where everything is sampled on a clock edge after the logic has settled, is
standard practice.

### Static hazard
- The output is **supposed to stay constant** but **briefly changes** and returns.

| Type | What happens |
|---|---|
| **Static-1 hazard** | Output should stay 1, but dips 1 -> 0 -> 1 |
| **Static-0 hazard** | Output should stay 0, but jumps 0 -> 1 -> 0 |

- Occurs in ordinary **combinational** circuits; **easy to fix**.

#### Worked example (static-1)
`F = AB + A'C` with B = C = 1. F should stay 1 when A changes 1 -> 0.
1. When A = 1: AB = 1, so F = 1.
2. When A = 0: A'C = 1, so F = 1.
3. But A' is produced by an inverter, so A' rises **later** than A falls. For a short moment AB has already gone 0 while A'C is not yet 1, so F is briefly 0. This is a static-1 hazard.
4. **Fix**: add the redundant (consensus) term **BC**: `F = AB + A'C + BC`. BC stays 1 during the change and covers the gap.
- In a **K-map**, a static-1 hazard exists when two adjacent 1s are in **different** groups; adding a group that overlaps both removes it.

### Dynamic hazard
- The output should change **once** (0 -> 1 or 1 -> 0) but instead changes **several times** (for example 0 -> 1 -> 0 -> 1) before settling.
- Occurs only in **multilevel** circuits (more than two levels of gates), where three or more paths with different delays interact.
- **Hard to fix**; cannot be removed by simply adding delay elements. It is removed by removing the static-1 hazards and by proper **synchronous** design with edge-triggered flip-flops so glitches settle before the next clock edge.

### Comparison
| Aspect | Static hazard | Dynamic hazard |
|---|---|---|
| Output should | Stay constant | Change exactly once |
| What is seen | A single momentary glitch | Multiple transitions before settling |
| Occurs in | Any combinational circuit | Only multilevel circuits |
| Fix difficulty | Easy (redundant gate, buffer/delay) | Complex (synchronous design) |
| Elimination method | Redundant gates or buffers | Proper synchronous circuit design |

### Hazard-free design / prevention
- Add **redundant (consensus) product terms** for adjacent minterms in different groups.
- Use fewer gate levels and simpler gates.
- Use **synchronous** circuits with proper clocking and **edge-triggered** flip-flops.
- Do timing analysis during design.
- Hazards matter when the output drives a clock, set/reset or asynchronous input (a glitch can falsely trigger it).

### Related terms
| Term | Meaning |
|---|---|
| **Propagation delay** | Time for an input change to reach the output |
| **Glitch** | The short unwanted pulse itself |
| **Race condition** | Two signals racing along different-delay paths |

### Common exam traps & quick MCQ facts
- Hazard = glitch caused by **unequal path delays**.
- Static-1: should be 1, dips to 0. Static-0: should be 0, spikes to 1.
- Static hazards occur in **combinational** circuits; dynamic hazards only in **multilevel** circuits.
- Static hazard fix: **redundant gate / consensus term** (or a buffer delay).
- Dynamic hazard fix: **synchronous design**, remove static-1 hazards.
- Adding delay elements does **not** cure dynamic hazards.
- A static-1 hazard in a K-map appears when adjacent 1s are not covered by a common group.
- Hazards do not change the steady-state output.

### How to answer the previous questions
- This topic has no direct previous-year question yet. Likely patterns:
  - **"What is a hazard? Types?"**: definition + static (0/1) + dynamic.
  - **"Difference between static and dynamic hazard"**: the comparison table.
  - **"How to remove a static hazard from F = AB + A'C?"**: add BC (worked example).

*Source (GfG): Difference Between Static and Dynamic Hazard — https://www.geeksforgeeks.org/digital-logic/difference-between-static-and-dynamic-hazard-need-updated-diagrams/ ; the F = AB + A'C worked example is standard textbook material (not from GfG)*
