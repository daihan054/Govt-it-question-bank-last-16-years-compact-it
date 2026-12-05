<!-- TOC START -->
**Table of Contents** — 6 subtopics · 81 questions

- [Number Systems & Binary Arithmetic (47)](#number-systems--binary-arithmetic-47)
- [Logic Gates & Universal Gates (16)](#logic-gates--universal-gates-16)
  - [Core Logic Gates & Universal Gates (15)](#core-logic-gates--universal-gates-15)
  - [Off-topic / Misplaced Content (1)](#off-topic--misplaced-content-1)
- [Sequential Circuits (Flip-Flops) (6)](#sequential-circuits-flip-flops-6)
- [Digital Logic & Number Systems (6)](#digital-logic--number-systems-6)
  - [Core Digital Logic & Number Systems (4)](#core-digital-logic--number-systems-4)
  - [Off-topic / Misplaced Content (2)](#off-topic--misplaced-content-2)
- [Boolean Algebra & Simplification (4)](#boolean-algebra--simplification-4)
- [Combinational Circuits (MUX, Decoder) (2)](#combinational-circuits-mux-decoder-2)

<!-- TOC END -->

---

## Number Systems & Binary Arithmetic (47)

1. **What is the 2's complement of (65)_{16} number?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*  
   (a) 10011011  
   (b) 10011010  
   (c) 00011011  
   (d) 10011100

   answer: a — 10011011  
   explanation: 65h is 01100101; inverting gives 10011010 and adding 1 gives 10011011.

2. **What is the result of the binary sum 10101+1011?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) 10000  
   (b) 101010  
   (c) 100000  
   (d) 111100

   answer: c — 100000  
   explanation: 10101 is 21 and 1011 is 11, and 21 + 11 = 32, which is 100000 in binary.

3. **A computer system needs to store 100 different symbols. In this case, how many bits of data is required for each symbol?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   a) 4  
   b) 5  
   c) 6  
   d) 7

   answer: d — 7  
   explanation: 6 bits give only 64 combinations, so 7 bits are needed to cover 100 distinct symbols (128 patterns).

4. **The greatest negative number which can be stored in computer that has 8-bits work length and use 2's complement arithmetic is ______.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) -256  
   (b) -127  
   (c) -255  
   (d) -128

   answer: d — -128  
   explanation: An 8-bit two's complement register spans -128 to +127, so the most negative value is -128.

5. **(1111111101)_2 = (?)_{10}** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) 1511  
   (b) 1510  
   (c) 1500  
   (d) 1537

   answer: 1021 — none of the printed options matches  
   explanation: 1111111101₂ = 512+256+128+64+32+16+8+4+1 = 1021; the four choices (1511, 1510, 1500, 1537) belong to a different number. 

6. **Find out 2's complement value of 11100101.** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) 00011011  
   (b) 00011111  
   (c) 0011001  
   (d) 00011010

   answer: a — 00011011  
   explanation: Inverting 11100101 gives 00011010, and adding 1 gives 00011011.

7. **(2023)_{10} = (?)_{16}** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   (a) 7E0  
   (b) 7D0  
   (c) 8E0  
   (d) 7E7

   answer: d — 7E7  
   explanation: 2023 = 7×256 + 14×16 + 7, so the hex digits are 7, E and 7.

8. **A computer has main memory of 960 Kb. What is the exact number of bytes contained in this memory?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*  
   (ক) 960x8  
   (খ) 960x1000  
   (গ) 960x1024  
   (ঘ) 960x1024x1024

   answer: গ — 960x1024  
   explanation: One kilobyte of memory is 1024 bytes, so 960 KB is 960 × 1024 bytes.

9. **Which of the following numbers is the next sequence number of 77_8 in Octal number system?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)]*  
   (ক) 88  
   (খ) 80  
   (গ) 100  
   (ঘ) 99

   answer: গ — 100  
   explanation: Octal has digits 0 to 7, so after 77 the count rolls over to 100.

10. **If a processor has 8-bit register, what is the value of (11111111)_2 represented in 2's complement form-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*  
   (ক) 255  
   (খ) -1  
   (গ) 256  
   (ঘ) 0

   answer: খ — -1  
   explanation: All ones in two's complement is -1, since adding 1 wraps the register to zero.

11. **নিম্নের কোন লজিক অপারেশনটি সঠিক?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) A+A = 1  
   (খ) AA = 0  
   (গ) A+1 = 1  
   (ঘ) A+1 = 0  
   **Ans: গ**

   answer: গ — A+1 = 1  
   explanation: In Boolean algebra ORing anything with 1 always gives 1.

12. **বিসিডি কোডে বিট সংখ্যা কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) 1  
   (খ) 2  
   (গ) 8  
   (ঘ) 4  
   **Ans: ঘ**

   answer: ঘ — 4  
   explanation: BCD encodes each decimal digit 0-9 in four bits.

13. **বাইনারি পদ্ধতির যোগে 1+1+1 = কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) 10  
   (খ) 11  
   (গ) 101  
   (ঘ) 111  
   **Ans: খ**

   answer: খ — 11  
   explanation: 1+1+1 = 3 in decimal, which is 11 in binary.

14. **bit এর সংখ্যার বিচারে নিচের কোন ক্রমটি সঠিক?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*  
   (ক) \text{byte} > \text{GB} > \text{KB} > \text{TB}  
   (খ) \text{byte} > \text{KB} > \text{GB} > \text{TB}  
   (গ) \text{byte} > \text{KB} > \text{TB} > \text{GB}  
   (ঘ) \text{byte} > \text{TB} > \text{GB} > \text{KB}  
   **Ans: খ**

   answer: খ — byte, KB, GB, TB  
   explanation: In increasing size the order is byte, kilobyte, gigabyte, terabyte.

15. **Suppose you have an 8-bit binary number N. Which of the following operations does not change its lower 4 bits?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)]*  
   a) An exclusive logical sum of N with 0Fh  
   b) A negative logical product of N with 0Fh  
   c) A logical product of N with 0Fh  
    answer: c — A logical product of N with 0Fh  
    explanation: ANDing with 0Fh keeps every lower bit as it was and clears only the upper four.

15.1. **Consider the following relational database–**
    *Order (OrderNumber, OrderDate, Promised Date)*  
    *Orderline (OrderNumber, ProductID, QuantityOrdered)*  
    *Product (Product ID Description, Price)*  
    **What types of relationship exists in the following Order line table?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 132 (ET: N/A)]*  
    a) One to One  
    b) One to Many  
    c) Many to Many  
    d) Many to One

    answer: c — Many to Many
    explanation: Orderline is the junction table between Order and Product, establishing a Many to Many relationship between them.

16. **Which of the following values is the correct value of this hexadecimal code 1F.01B?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 137 (ET: N/A)]*  
   a. 35.0065918  
   b. 32.0065918  
   c. 31.0065918  
   d. 30.0065918

   answer: c — 31.0065918  
   explanation: 1F is 31, and .01B is 1/256 + 11/4096 = 0.0065918.

17. **Suppose you have an 8-bit binary number N. Which of the following operations does not change its lower 4 bits?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)]*  
   a. An exclusive logical sum of N with 0Fh  
   b. A logical product of N with 0Fh  
   c. A negative logical product of N with 0Fh  
   d. A logical sum of N with 0Fh

   answer: b — A logical product of N with 0Fh  
   explanation: The AND operation with 0Fh leaves the low nibble untouched while zeroing the high nibble.

18. **Suppose, Y is an integer variable whose value is either 0 or 1. Which of the following is the equivalent of the statement. if(Y==0) Y=1; else Y=0;?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*  
   a. Y = 1+Y  
   b. Y = 1-Y  
   c. Y = Y-1  
   d. Y = 1%Y

   answer: b — Y = 1-Y  
   explanation: With Y limited to 0 or 1, 1-Y flips 0 to 1 and 1 to 0, exactly as the if-else does.

19. **Among the following which is not a divisor of - (1001011011110000000)_2?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*  
   a) (2)_{10}  
   b) (64)_{10}  
   c) (128)_{10}  
   d) (256)_{10}

   answer: d — (256)_10  
   explanation: The number ends in seven zeros, so it divides by 2⁷ = 128 but not by 2⁸ = 256.

20. **Suppose you have an 8-bit binary number N. Which of the following operations does not change its lower 4 bits?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*  
   a) An exclusive logical sum of N with 0Fh  
   b) A logical sum of N with 0Fh  
   c) A negative logical product of N with 0Fh  
   d) A logical product of N with 0Fh

   answer: d — A logical product of N with 0Fh  
   explanation: ANDing with 0Fh preserves the lower four bits and clears the upper four.

21. **Which one is the binary representation of (1234567)_{10}?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)]*  
   a) 100101101011010000000  
   b) 1101011011111010001010  
   c) 1001011010110100000111  
   d) 111111111011010000110

   answer: a — 100101101011010000000  
   explanation: 1234567 is exactly 100101101011010000111; option (a) is the same string with the final 111 dropped, so it is the intended choice. 

22. **Convert the binary number (1011010)_2 into hexadecimal?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) 5B  
   b) 5F  
   c) 5A  
   d) 5C

   answer: c — 5A  
   explanation: Grouping 1011010 into nibbles gives 0101 1010, which is 5 and A.

23. **‘b’ এর ASCII value কত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)]*  
   A) 66  
   B) 98  
   C) 3000  
   D) 1

   answer: B — 98  
   explanation: Lowercase letters start at 97 for 'a', so 'b' is 98.

24. **10000000 এর বাইনারী নম্বরটির 2's complement ফরম্যাটের মান কত (৮ বিট)?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) 0  
   B) 128  
   C) -128  
   D) 256

   answer: C — -128  
   explanation: In 8-bit two's complement the leading 1 with all zeros is the most negative value, -128.

25. **Number of bits in 'BCD' code used in computing are-** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*  
   A) seven bits  
   B) twelve bits  
   C) eighteen bits  
   D) six bits

   answer: D — six bits  
   explanation: The BCD character code used in early computing was 6 bits wide, giving 64 characters (the 4-bit form encodes only a single digit).

26. **Number systems used in the computer is known as:** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*  
   A. Octal System  
   B. Decimal System  
   C. Binary System  
   D. Real System

   answer: C — Binary System  
   explanation: Digital circuits have two stable states, so computers work internally in binary.

27. **________ are the two symbols present in the binary number system.** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*  
   A. 1 and 2  
   B. 0 and 1  
   C. 8 and 9  
   D. 5 and 6

   answer: B — 0 and 1  
   explanation: Binary is base 2, so its only digits are 0 and 1.

28. **How many unique signs could be specified by using ASCII-8?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. 128  
   B. 256  
   C. 512  
   D. 65536

   answer: B — 256  
   explanation: 8 bits give 2⁸ = 256 different codes.

29. **Which one of the following is equivalent hexadecimal number of (734)_8?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 202 (ET: IBA)]*  
   A. C1D  
   B. D1C  
   C. 1CD  
   D. 1DC

   answer: D — 1DC  
   explanation: 734₈ = 7×64 + 3×8 + 4 = 476, and 476 = 1×256 + 13×16 + 12 = 1DC₁₆.

30. **A nibble is equal to:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) 4-bits  
   B) 6-bits  
   C) 8-bits  
   D) 16-bits

   answer: A — 4-bits  
   explanation: A nibble is half a byte, so four bits.

31. **দশমিক পদ্ধতির সংখ্যা 300_{(10)} কে Hexadecimal এ রূপান্তর করলে কত হবে?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) \text{C}3_{(16)}  
   B) 12\text{C}_{(16)}  
   C) \text{C}2_{(16)}  
   D) \text{A}2\text{C}_{(16)}

   answer: B — 12C_(16)  
   explanation: 300 = 1×256 + 2×16 + 12, so the hex digits are 1, 2 and C.

32. **10101111 ও 00110011 এর Bitwise OR এর ফলাফল কত?** *[BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) 10111111  
   B) 00100011  
   C) 01010101  
   D) 11111111

   answer: A — 10111111  
   explanation: ORing bit by bit, 10101111 and 00110011 give 10111111.

33. **(\text{B12})_{16} + (\text{5CA})_{16} = ?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) (10\text{DC})_{16}  
   (b) (\text{AFDC})_{16}  
   (c) (1\text{FDC})_{16}  
   (d) (\text{E1DC})_{16}

   answer: a — (10DC)_16  
   explanation: 2+A = C, 1+C = D, and B+5 = 10h which writes 0 and carries 1, giving 10DC.

34. **What is the largest decimal value that can be represented by 12 bits?** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*  
   (a) 1024  
   (b) 2048  
   (c) 2095  
   (d) 4095

   answer: d — 4095  
   explanation: 12 bits hold 2¹² = 4096 values, so the largest unsigned value is 4095.

35. **What is the binary of (68)_{10}?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*  
   A) 01000100  
   B) 10000100  
   C) 00100100  
   D) 00010100

   answer: A — 01000100  
   explanation: 68 = 64 + 4, which sets bit 6 and bit 2 to give 01000100.

36. **1(one) nibble equal to—** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*  
   A) 1 but  
   B) 2-bit  
   C) 4-bit  
   D) 8-bit

   answer: C — 4-bit  
   explanation: A nibble is four bits, half a byte.

37. **(2019)_{10} in Binary is ________.** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) 0000011111100010  
   B) 0000001111110011  
   C) 0000001111110010  
   D) 0000011111100011

   answer: D — 0000011111100011  
   explanation: 2019 = 1024+512+256+128+64+32+2+1 = 11111100011, padded to 16 bits.

38. **(11100010)_2 has a decimal value of ________.** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*  
   A) 252  
   B) 225  
   C) 226  
   D) 220

   answer: C — 226  
   explanation: 128+64+32+2 = 226.

39. **For some base r, the digits which are allowed in its representation are?** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)]*  
   A) Digit from 1 to r  
   B) Digit from 0 to r-1  
   C) Digit from 1 to r-1  
   D) Digit form 0 to r

   answer: B — Digit from 0 to r-1  
   explanation: A base-r system uses r symbols, counting from 0 up to r-1.

40. **The Ex-OR of this string 01010101 with 11111111 is ________.** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*  
   A) 10101010  
   B) 00110100  
   C) 01010101  
   D) 10101001

   answer: A — 10101010  
   explanation: XOR with all ones inverts every bit, turning 01010101 into 10101010.

41. **How many numerical bits of ASCII -8 codes?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*  
   A) 2  
   B) 4  
   C) 8  
   D) 16

   answer: C — 8  
   explanation: ASCII-8 (extended ASCII) uses 8 bits per character.

42. **How many bits in Unicode?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*  
   A) 4  
   B) 8  
   C) 16  
   D) 32

   answer: C — 16  
   explanation: The original Unicode used 16 bits per character.

43. **On which number system computer does not work?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*  
   A) Binary  
   B) Decimal  
   C) Octal  
   D) Hexadecimal

   answer: B — Decimal  
   explanation: Computers work in binary internally; octal and hexadecimal are just compact ways of writing binary, while decimal is only for human input and output.

44. **What is the Hexadecimal form of (2016)_{10}?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*  
   A) 5A0  
   B) 7A0  
   C) 5E0  
   D) 7E0

   answer: D — 7E0  
   explanation: 2016 = 7×256 + 14×16 + 0, so the hex digits are 7, E and 0.

45. **When we subtract 3 from 2, the answer is-** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*  
   A) 0001  
   B) 1101  
   C) 0101  
   D) 1001

   answer: D — 1001  
   explanation: 2 - 3 = -1, which in 4-bit sign-magnitude form is a sign bit of 1 followed by the magnitude 001.

46. **What is the binary equivalent for decimal 10?** *[BPSC AP/AME 29-10-2026]*  
    ক) 1000  
    খ) 1000  
    গ) 1010  
    ঘ) 1100

    answer: গ — 1010  
    explanation: দশমিক (Decimal) $10$-এর বাইনারি রূপ হলো $1010_2$ ($1\times 2^3 + 0\times 2^2 + 1\times 2^1 + 0\times 2^0 = 8 + 2 = 10$)।

47. **Convert binary 110101 to decimal.** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 43  
   B) 45  
   C) 47  
   D) 53

   answer: D — 53  
   explanation: 32 + 16 + 4 + 1 = 53.

## Logic Gates & Universal Gates (16)

### Core Logic Gates & Universal Gates (15)

1. **Which one is a Universal logic gate?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)], [Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)], [Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   (a) NAND  
   (b) AND  
   (c) OR  
   (d) NOT

   answer: a — NAND  
   explanation: NAND is universal because AND, OR and NOT can all be built from NAND gates alone.

2. **3 ইনপুট বিশিষ্ট NAND গেট এর একটি ইনপুট 0 হলে আউটপুট কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*  
   ক. 0  
   খ. 3  
   গ. 1  
   ঘ. কোনোটিই নয়

   answer: গ — 1  
   explanation: A NAND outputs 0 only when every input is 1, so a single 0 input forces the output to 1.

3. **What is the lowest number of NAND gates required to make in inverter?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: a — 1  
   explanation: Tying both inputs of one NAND gate together gives NOT A, so a single gate makes an inverter.

4. **Universal logic gate is:** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) NAND, XOR  
   (b) NOR, XOR  
   (c) NOR, OR  
   (d) NAND, NOR

   answer: d — NAND, NOR  
   explanation: Only NAND and NOR are universal — every other gate can be constructed from either one.

5. **The logic gate that will have a Low output then any one of its inputs is High is ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) NAND gate  
   (খ) AND gate  
   (গ) NOR gate  
   (ঘ) OR gate

   answer: গ — NOR gate  
   explanation: A NOR output is high only when all inputs are low, so any high input pulls the output low.

6. **In which logic gate output is 1 when all inputs are zero?** *[BREB Assistant Enforcement Coordinator 2021 compact it 141 (ET: N/A)]*  
   ক. AND  
   খ. NAND  
   গ. OR  
   ঘ. NOR

   answer: ঘ — NOR  
   explanation: NOR gives 1 only when every input is 0, and 0 for any other combination.

7. **A technician testing a logic circuit sees that the output of a particular INVERTER is stuck LOW while its input is pulsing. Which one of the following is the possible reason for this faulty operation?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 174 (ET: N/A)]*  
   a) The output of the INVERTER is internally grounded  
   b) The output of the INVERTER is externally grounded  
   c) The input being driven by output of the INVERTER is internally grounded  
   d) All of the above

   answer: d — All of the above  
   explanation: A short to ground anywhere on that node — inside the inverter, outside it, or in the load it drives — holds the output low regardless of the input.

8. **\overline{A}\overline{B}\overline{C}(\overline{A} + \overline{B} + \overline{C}) Which is the simplified form of this?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*  
   a) \bar{A} + \bar{B} + \bar{C}  
   b) \bar{A}\bar{B}\bar{C}  
   c) \overline{ABC}  
   d) \overline{A B C}

   answer: b — ĀB̄C̄  
   explanation: ĀB̄C̄ already contains all three complemented terms, so ANDing it with (Ā+B̄+C̄) absorbs back to ĀB̄C̄.

9. **Write the name of the Gate:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*  
   A) NOR  
   B) OR  
   C) NAND  
   D) None

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

10. **The OR, XOR & AND functions can be performed by ____ of the computer in a CPU.** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) ALU  
   B) CU  
   C) Memory  
   D) Register

   answer: A — ALU  
   explanation: The Arithmetic Logic Unit performs both the arithmetic and the logic operations such as AND, OR and XOR.

11. **Which of the following options is suitable, if A is “10110110”, B is “11100000” and C is “10100000”?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) C=A or B  
   B) C=\bar{A}  
   C) C=\bar{B}  
   D) C=A and B

   answer: D — C=A and B  
   explanation: Bitwise AND of 10110110 and 11100000 gives 10100000, which is C.

12. **When two variables are logically compared, the logic gate that tests the equivalence is–** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*  
   A) XNOR  
   B) XOR  
   C) AND  
   D) NOR

   answer: A — XNOR  
   explanation: XNOR outputs 1 only when its two inputs are equal, so it is the equivalence gate.

13. **Binary circuit elements have** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)]*  
   A) One stable state  
   B) two stable state  
   C) Three stable state  
   D) None of these

   answer: B — two stable state  
   explanation: Binary circuits are bistable — they rest in either the 0 or the 1 state.

14. **Which is the universal gate?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*  
   A) NOR  
   B) AND  
   C) NOT  
   D) OR

   answer: A — NOR  
   explanation: NOR is universal; AND, OR and NOT can each be built from NOR gates alone.

15. **NAND gates are preferred over other because these ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. Have lower function area  
   b. Can be used to make any gate  
   c. Consume least electronic power  
   d. Provide maximum density in a chip

   answer: b — Can be used to make any gate  
   explanation: NAND is functionally complete, so a whole circuit can be fabricated from one repeated gate type, which simplifies manufacture.

### Off-topic / Misplaced Content (1)

1. **What is the name of the following symbol?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) FET  
   b) JFET  
   c) Schottky Diode  
   d) SCR

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

## Sequential Circuits (Flip-Flops) (6)

1. **In which flip flop the present input will be the next output?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*  
   (a) S-R  
   (b) J-K  
   (c) D  
   (d) T

   answer: c — D  
   explanation: A D flip-flop copies its D input to Q on the active clock edge, so the present input becomes the next output.

2. **A basic memory storage element in a digital system is:** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) Flip-flop  
   (b) Counter  
   (c) Multiplexer  
   (d) Encoder

   answer: a — Flip-flop  
   explanation: A flip-flop is bistable and holds one bit, which makes it the basic storage element of registers and memory.

3. **How much data a flip flop can store?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*  
   a) 4-bit data  
   b) 1-bit data  
   c) 3-bit data  
   d) 3-bit data

   answer: b — 1-bit data  
   explanation: A flip-flop has two stable states, so it stores exactly one bit.

4. **A binary counter is being pulsed by a 256 kHz clock signal. The output frequency from the last flip flop is 2kHz. Which one of the following is the counting range?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*  
   a) 0 to 255  
   b) 0 to 128  
   c) 0 to 127  
   d) None of the above

   answer: c — 0 to 127  
   explanation: 256 kHz ÷ 2 kHz = 128 = 2⁷, so the counter has 7 stages and counts 0 through 127.

5. **Which one is the output of the following digital logic circuit?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*
   ```
   A ---------------------+-----------------+
   |                 |
   |    +-------+    |
   +---|        |    |
   |   AND  |----+
   B -----------\             |        |    |
   >-----------|        |    |   +-------+
   C -----------/            +-------+    +---|       |
   |                              |   OR  |----
   |           +-------+    +---|       |
   +----------|        |    |   +-------+
   |   AND  |----+
   |        |
   -------------------------|        |
   +-------+
   ```
   a) AB+A(B+C) + C(B+C)  
   b) AB+A(B+C) + B(B+C)  
   c) AC+A(B+C) + B(B+C)  
   d) BC+C(B+C) + B(B+C)

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

6. **যে বর্তনী ১-বিট ডাটা সংরক্ষণ করতে পারে তা হলো-** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) রেজিস্টার  
   B) এনকোডার  
   C) ডিকোডার  
   D) ফ্লিপ-ফ্লপ

   answer: D — ফ্লিপ-ফ্লপ  
   explanation: A flip-flop is the bistable circuit that stores one bit; a register is built from several of them.

## Digital Logic & Number Systems (6)

### Core Digital Logic & Number Systems (4)

1. **When the hexadecimal value ABCD in a 32-bit register is logically shifted right by two bits, which of the following is the resulting value in hexadecimal? [ একটি 32-bit register-এ থাকা hexadecimal মান ABCD কে logically right shift করা হলো 2 bit। তাহলে resulting hexadecimal মান কোনটি হবে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 212]]*  
   (a) 2AF3  
   (b) 6AF3  
   (c) AF34  
   (d) EAF3

   answer: a — 2AF3  
   explanation: ABCD is 1010101111001101; shifting right two places gives 0010101011110011, which is 2AF3.

2. **Which of the following is the Octal equivalent of the hexadecimal number 7B5? [ নিচের হেক্সাডেসিমাল সংখ্যা 7B5-এর সমতুল্য অক্টাল সংখ্যা কী হবে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 216]]*  
   (a) 735  
   (b) 7551  
   (c) 3665  
   (d) 7561

   answer: c — 3665  
   explanation: 7B5 hex is 011110110101 in binary, and regrouping into three-bit fields from the right gives 011 110 110 101 = 3665 octal.

3. **Which number system is used internally by a computer? [ কম্পিউটার অভ্যন্তরে কোন সংখ্যা পদ্ধতি ব্যবহার করে? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*  
   (a) Decimal  
   (b) Octal  
   (c) Binary  
   (d) Hexadecimal

   answer: c — Binary  
   explanation: Digital circuits have two states, so the machine works internally in binary.

4. **What is the result of the binary sum?[ নিচের বাইনারি যোগফলের ফলাফল কত? ] 10101 + 1011** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 505]]*  
   (a) 10000  
   (b) 101010  
   (c) 100000  
   (d) 111100

   answer: c — 100000  
   explanation: 10101 is 21 and 1011 is 11; their sum 32 is 100000 in binary.

### Off-topic / Misplaced Content (2)

1. **Suppose the numbers 7, 5, 1, 8, 3, 6, 0, 9, 4, 2 are inserted in that order into an initially empty binary search tree.The binary search tree uses the usual ordering on natural numbers.What is the in-order traversal sequence of the resultant tree?[ যদি ৭, ৫, ১, ৮, ৩, ৬, ০, ৯, ৪, ২ সংখ্যাগুলো এই ক্রম অনুযায়ী একটি খালি বাইনারি সার্চ ট্রিতে (BST) প্রবেশ করানো হয়, তবে ইন-অর্ডার ট্রাভার্সাল (In-order traversal) সিকোয়েন্স কী হবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 506]]*  
   (a) 9 8 6 4 2 3 0 1 5 7  
   (b) 0 2 4 3 1 6 5 9 8 7  
   (c) 7 5 1 0 3 2 4 6 8 9  
   (d) 0 1 2 3 4 5 6 7 8 9

   answer: d — 0 1 2 3 4 5 6 7 8 9  
   explanation: In-order traversal of a binary search tree always returns the keys in ascending order.

2. **A binary search tree is constructed by inserting the numbers: 60, 25, 72, 15, 30, 68, 13, 18 in order. The number of nodes in the left sub tree is [ ৬০, ২৫, ৭২, ১৫, ৩০, ৬৮, ১৩, ১৮ এই সংখ্যাগুলো দিয়ে একটি BST তৈরি করলে বাম সাব-ট্রিতে (Left sub tree) কতটি নোড থাকবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 507]]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 8

   answer: b — 5  
   explanation: With 60 as root, the smaller values 25, 15, 30, 13 and 18 all fall in the left subtree.

## Boolean Algebra & Simplification (4)

1. **The simplified form of the Boolean expression (A+B+AB) (A+C) is–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)]*  
   a) A + B + C  
   b) AB + BC  
   c) A+BC  
   d) ACB

   answer: c — A+BC  
   explanation: A + B + AB absorbs to A + B, and (A+B)(A+C) distributes to A + BC.

2. **Which one of the following has the truth value FALSE for the variables A=TRUE and B=TRUE and C=TRUE?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*  
   a. A\bar{B}C + \bar{A}BC  
   b. X = A.\bar{B} + \bar{A}.B  
   c. (AC + \bar{B})(\bar{A} + (B \oplus C))  
   d. (A + B) \oplus C \oplus (B + C)

   answer: a — AB̄C + ĀBC  
   explanation: With A=B=C=1 both product terms contain a complemented variable, so each is 0 and the sum is 0; note options (b) and (c) also evaluate to 0, so the option set is loose.

3. **Which of the logic expressions is equivalent to the digital circuit shown in the figure?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*  
   a. X = A.B + \overline{A}.\overline{B}  
   b. X = A.B + \bar{A}.\bar{B}  
   c. X = A.\bar{B} + \bar{A}.B  
   d. X = (\bar{A} + B).(A + \bar{B})

   answer: c — X = A.B̄ + Ā.B  
   explanation: Options a, b and d all simplify to the same expression A.B+Ā.B̄ (expanding d gives AB+ĀB̄), so they cannot be the unique correct choice; c (the XOR form) is the only option that stands apart. 

4. **According to Boolean algebra the value of: (A + AB) \cdot (B + AB) is-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)], [Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
   A) A  
   B) B  
   C) AB  
   D) 1

   answer: C — AB  
   explanation: A + AB absorbs to A and B + AB absorbs to B, so the product is A·B.

## Combinational Circuits (MUX, Decoder) (2)

1. **How many select line would be there if the inputs of a MUX are 8?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3  
   explanation: n select lines choose among 2ⁿ inputs, and 2³ = 8.

2. **A decoder has four input lines. How many output lines will be there?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 32

   answer: c — 16  
   explanation: A decoder activates one output for each input combination, so 4 inputs give 2⁴ = 16 outputs.
