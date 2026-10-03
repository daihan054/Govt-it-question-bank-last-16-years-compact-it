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

```mermaid
flowchart LR
    A["Decimal base-10"] <--> B["Binary base-2"]
    B <--> C["Octal base-8"]
    B <--> D["Hexadecimal base-16"]
```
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

## Karnaugh Map (K-Map) Simplification (0, 21)

### What is a K-Map? (simple idea first)
- Think of a K-Map as a **truth table redrawn as a grid** so that neighbouring cells differ by only **one variable**. When two neighbours are both 1, that one variable can be thrown away. Doing this visually replaces long Boolean-algebra steps.
- Technical name: **Karnaugh Map (K-Map)**, a graphical method to minimize a Boolean function in **SOP** (group 1s) or **POS** (group 0s) form.

```mermaid
flowchart TD
    A["Write minterms as 1s in the grid"] --> B["Group adjacent 1s in sizes 1, 2, 4, 8, 16"]
    B --> C["Each group gives one simplified product term"]
    C --> D["OR all terms together = final SOP"]
```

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
