<!-- TOC START -->
**Table of Contents** — 10 subtopics · 279 questions

- [Number Systems & Binary Arithmetic (89)](#number-systems--binary-arithmetic-89)
- [Boolean Algebra & Simplification (43)](#boolean-algebra--simplification-43)
- [Logic Gates & Universal Gates (38)](#logic-gates--universal-gates-38)
  - [Core Logic Gates & Universal Gates (37)](#core-logic-gates--universal-gates-37)
  - [Off-topic / Misplaced Content (1)](#off-topic--misplaced-content-1)
- [Sequential Circuits (Flip-Flops) (34)](#sequential-circuits-flip-flops-34)
- [Counters & Shift Registers (18)](#counters--shift-registers-18)
- [Binary Codes (BCD, Gray, Excess-3) (13)](#binary-codes-bcd-gray-excess-3-13)
- [Digital Logic & Number Systems (12)](#digital-logic--number-systems-12)
  - [Core Digital Logic & Number Systems (10)](#core-digital-logic--number-systems-10)
  - [Off-topic / Misplaced Content (2)](#off-topic--misplaced-content-2)
- [Logic Families & Digital ICs (12)](#logic-families--digital-ics-12)
- [Combinational Circuits (MUX, Decoder) (11)](#combinational-circuits-mux-decoder-11)
- [Adders & Arithmetic Circuits (9)](#adders--arithmetic-circuits-9)

<!-- TOC END -->

---

## Number Systems & Binary Arithmetic (89)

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

48. **The 2's complement representation of -17 is** *[nipu bhai mcq 193]*  
   (a) 101110  
   (b) 111110  
   (c) 101111  
   (d) 110001

   answer: c — 101111

49. **The number of 1s in the binary representation of (3× 4096 + 15×256 + 5× 16 + 3) are** *[nipu bhai mcq 194]*  
   (a) 8  
   (b) 9  
   (c) 10  
   (d) 12

   answer: c — 10

50. **Convert: (1E.53)$_{16}$ = (?)$_8$** *[SO IT-2026 nipu bhai mcq 194]*  
   (a) (35.246)$_8$  
   (b) (46.246)$_8$  
   (c) (26.246)$_8$  
   (d) (36.246)$_8$

   answer: d — (36.246)$_8$

51. **Zero has two representation in** *[nipu bhai mcq 194]*  
   (a) Sign magnitude  
   (b) 1's complement  
   (c) 2's complement  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)

52. **The 2's complement representation of (539)$_{10}$ in hexadecimal is** *[nipu bhai mcq 195]*  
   (a) ABE  
   (b) DBC  
   (c) DE5  
   (d) 9E7

   answer: c — DE5

53. **The decimal value 0.25** *[nipu bhai mcq 195]*  
   (a) Is equivalent to the binary value 0.1  
   (b) is equivalent to the binary value 0.01  
   (c) is equivalent to the binary value 0.00111  
   (d) Cannot be represented precisely in binary

   answer: b — is equivalent to the binary value 0.01

54. **A half byte is known as** *[nipu bhai mcq 195]*  
   (a) Bug  
   (b) Nibble  
   (c) Data  
   (d) Bit

   answer: b — Nibble

55. **The square 23 (answer in octol).** *[nipu bhai mcq 195]*  
   (a) 529  
   (b) 539  
   (c) 551  
   (d) 650

   answer: c — 551

56. **If (123)$_5$ = (X3)$_Y$ then the number of possible values of x is** *[nipu bhai mcq 196]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

   answer: c — 2

57. **The binary equivalent of the decimal number 0.4375 is** *[nipu bhai mcq 196]*  
   (a) 0.0111  
   (b) 0.1011  
   (c) 0.1100  
   (d) 0.1010

   answer: a — 0.0111

58. **Negative numbers can't be represented in** *[nipu bhai mcq 196]*  
   (a) Signed magnitude form  
   (b) 1's complement form  
   (c) 2's complement form  
   (d) None of these

   answer: d — None of these

59. **(10110011100011110000)$_2$ in base 32 is** *[nipu bhai mcq 196]*  
   (a) 2214716  
   (b) 1192331  
   (c) 119716  
   (d) 11142316

   answer: a — 2214716

60. **(1101101.1011)$_2$ = ( )$_{10}$** *[nipu bhai mcq 197]*  
   (a) 109.6875  
   (b) 109.7865  
   (c) 109.6880  
   (d) 119.08

   answer: a — 109.6875

61. **The decimal number + 122 is expressed in 2's complement form as** *[nipu bhai mcq 197]*  
   (a) 01111010  
   (b) 10000101  
   (c) 01001011  
   (d) 01110010

   answer: a — 01111010

62. **The 9's complement of 33 is** *[nipu bhai mcq 197]*  
   (a) 33  
   (b) 44  
   (c) 39  
   (d) 66

   answer: d — 66

63. **The 10's complement of 15 is** *[nipu bhai mcq 197]*  
   (a) 85  
   (b) 65  
   (c) 45  
   (d) 25

   answer: a — 85

64. **The binary equivalent of (33)$_{10}$** *[nipu bhai mcq 197]*  
   (a) 100001  
   (b) 0010001  
   (c) 100011  
   (d) None of these

   answer: a — 100001

65. **1101 – 0011 = ?** *[nipu bhai mcq 198]*  
   (a) 0110  
   (b) 0101  
   (c) 1010  
   (d) 0111

   answer: c — 1010

66. **Convert: 15$_{10}$ = (?)$_2$** *[SO IT-2026 nipu bhai mcq 198]*  
   (a) 1010  
   (b) 1111  
   (c) 1101  
   (d) 1001

   answer: b — 1111

67. **Calculate: 1010$_2$ - 10$_2$ = (?)$_2$** *[SO IT-2026 nipu bhai mcq 198]*  
   (a) 1110$_2$  
   (b) 1000$_2$  
   (c) 0110$_2$  
   (d) 1010$_2$

   answer: b — 1000$_2$

68. **The result of the addition of the binary numbers 1101.111 and 1100.010 is** *[nipu bhai mcq 198]*  
   (a) 11011.111  
   (b) 11010.111  
   (c) 11010.001  
   (d) 11011.010

   answer: c — 11010.001

69. **With 2's complement representation, the range of values that can be represented on the data bus of 8-bit microprocessor is given by** *[nipu bhai mcq 199]*  
   (a) –128 to +127  
   (b) –127 to +128  
   (c) –127 to +127  
   (d) –256 to +256

   answer: a — –128 to +127

70. **Determine the value of x if (211)$_x$ = (152)$_8$** *[nipu bhai mcq 225]*  
   (a) –7.5  
   (b) – 6.5  
   (c) 7  
   (d) 0

   answer: a — –7.5

71. **Multiplication of (296)$_{12}$ and (57)$_{12}$ is** *[nipu bhai mcq 225]*  
   (a) 11706  
   (b) 13706  
   (c) 12706  
   (d) None of these

   answer: b — 13706

72. **(11)$_2$ + (22)$_3$ + (44)$_5$ + (66)$_7$ is** *[nipu bhai mcq 225]*  
   (a) (55)$_6$  
   (b) (155)$_6$  
   (c) (555)$_6$  
   (d) None of these

   answer: d — None of these

73. **10th element of base-3 number system is** *[nipu bhai mcq 225]*  
   (a) 22  
   (b) 12  
   (c) 100  
   (d) None of these

   answer: c — 100

74. **What is the correct binary representation of the IP address 192.168.1.1** *[Officer(IT)- 2026 nipu bhai mcq 226]*  
   (a) 11000000.10101110.00000001.00000001  
   (b) 10100000.10101000.00000001.00000001  
   (c) 11000000.10001000.00000001.00000001  
   (d) 11000000.10101000.00000001.00000001

   answer: d — 11000000.10101000.00000001.00000001

75. **What is the decimal value of binary number 111?** *[Officer(IT)- 2026 nipu bhai mcq 226]*  
   (a) 3  
   (b) 5  
   (c) 7  
   (d) 9

   answer: c — 7

76. **When the hexadecimal value ABCD in a 32-bit register is logically shifted right by two bits, which of the following is the resulting hexadecimal value?** *[SO(IT)- 2025 nipu bhai mcq 226]*  
   (a) 2AF3  
   (b) 6AF3  
   (c) AF34  
   (d) EAF3

   answer: a — 2AF3

77. **For two 8-bit signed integers A and B in 2's complement format, which of the following will cause an overflow when A and B are added?** *[SO(IT)- 2025 nipu bhai mcq 226]*  
   (a) 0111 1111 and 1111 1110  
   (b) 0111 1111 and 0111 1110  
   (c) 1000 0000 and 0111 0000  
   (d) 1111 1111 and 1111 1111

   answer: b — 0111 1111 and 0111 1110

78. **Which of the following is the octal equivalent of the hexadecimal number 7B5?** *[SO(IT)- 2025 nipu bhai mcq 227]*  
   (a) 735  
   (b) 3665  
   (c) 7551  
   (d) 7561

   answer: b — 3665

79. **For a non-negative integer x, which of the following operations gives the remainder after division of x by 8?** *[SO(IT)- 2025 nipu bhai mcq 227]*  
   (a) Bitwise AND with 7  
   (b) Bitwise AND with 248  
   (c) Bitwise OR with 8  
   (d) Bitwise OR with 15

   answer: a — Bitwise AND with 7

80. **For an 8-bit binary integer, which operation extracts the most significant 4 bits while making the others zero?** *[SO(IT)- 2025 nipu bhai mcq 228]*  
   (a) Bitwise AND with 1111 0000  
   (b) Bitwise NAND with 1111 0000  
   (c) Bitwise OR with 0000 1111  
   (d) Bitwise XOR with 0000 1111

   answer: a — Bitwise AND with 1111 0000

81. **What is the hexadecimal value of 1111011011$_2$** *[49th Special BCS nipu bhai mcq 228]*  
   (a) 3BD  
   (b) 3DB  
   (c) 3CB  
   (d) 3DA

   answer: b — 3DB

82. **Binary Summation: 1 + 1 + 1 = ?** *[BDCCL-2022 nipu bhai mcq 228]*  
   (a) 10  
   (b) 11  
   (c) 101  
   (d) 111

   answer: b — 11

83. **(111111110)$_2$ = ?** *[SBL (SO-IT)-2013 nipu bhai mcq 228]*  
   (a) 256  
   (b) 511  
   (c) 510  
   (d) 512

   answer: c — 510

84. **What is the Hexadecimal form of (2016) $_{10}$?** *[nipu bhai mcq 228]*  
   (a) 5A0  
   (b) 7A0  
   (c) 5E0  
   (d) 7E0

   answer: d — 7E0

85. **When we subtract 3 from 2, the answer is------** *[nipu bhai mcq 228]*  
   (a) 0001  
   (b) 1101  
   (c) 0101  
   (d) 1111

   answer: d — 1111

86. **2019 in Binary is---------** *[Combined(SO-IT/ICT)-2018 nipu bhai mcq 229]*  
   (a) 0000011111100010  
   (b) 0000001111110011  
   (c) 0000001111110010  
   (d) 0000011111100011

   answer: d — 0000011111100011

87. **11100010 has a decimal value of--------** *[Combined(SO-IT/ICT)-2018 nipu bhai mcq 229]*  
   (a) 252  
   (b) 225  
   (c) 226  
   (d) 220

   answer: c — 226

88. **If a processor has 8-bit register, what is the value of (11111111)$_2$ represented in 2's complement form?** *[BPSC-AME-2022 nipu bhai mcq 229]*  
   (a) 255  
   (b) – 1  
   (c) 256  
   (d) 0

   answer: b — – 1

89. **Any signed negative binary number is recognized by its ______** *[nipu bhai mcq 231]*  
   (a) MSB  
   (b) LSB  
   (c) Byte  
   (d) Nibble

   answer: a — MSB

## Boolean Algebra & Simplification (43)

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

5. **According to Boolean algebra the value of (A + AB).(B + AB) is ---** *[Combined (AME)-2019 nipu bhai mcq 203]*  
   (a) A  
   (b) B  
   (c) AB  
   (d) 1

   answer: c — AB

6. **The boolean expression A + BC equals** *[nipu bhai mcq 203]*  
   (a) (A.B)(A + C)  
   (b) (A + B) (A + C)  
   (c) (A + B)(A.C)  
   (d) None of these

   answer: b — (A + B) (A + C)

7. **A+AB = A; What type of theorem is this?** *[SO IT-2026 nipu bhai mcq 203]*  
   (a) Associative Theorem  
   (b) Absorption Theorem  
   (c) Distributive Theorem  
   (d) Complement Theorem

   answer: b — Absorption Theorem

8. **Match List-I with List-II and select the correct answer using the codes given below the lists:** *[nipu bhai mcq 204]*  
   | List-I | List-II |
   |---|---|
   | A. $A \oplus B = 0$ | 1. $A \neq B$ |
   | B. $\overline{A+B} = 0$ | 2. $A = B$ |
   | C. $\overline{A}.B = 0$ | 3. $A = 1$ and $B = 1$ |
   | D. $A \odot B = 0$ | 4. $A = 1$ and $B = 0$ |

   Codes:

   | | A | B | C | D |
   |---|---|---|---|---|
   | (a) | 1 | 2 | 4 | 3 |
   | (b) | 2 | 3 | 4 | 1 |
   | (c) | 1 | 3 | 3 | 4 |
   | (d) | 2 | 4 | 1 | 3 |

   (a) 1 2 4 3  
   (b) 2 3 4 1  
   (c) 1 3 3 4  
   (d) 2 4 1 3

   answer: b — 2 3 4 1

9. **The minimum Boolean expression for the following circuit is:** *[nipu bhai mcq 204]*  
   (a) AB + AC + BC  
   (b) A + BC  
   (c) A + B  
   (d) A + B + C

   answer: a — AB + AC + BC

10. **The complement of the Boolean expression $AB(\overline{B}C + AC)$ is** *[nipu bhai mcq 204]*  
   (a) $(\overline{A} + \overline{B}) + (B + \overline{C})(A + \overline{C})$  
   (b) $(\overline{A}.\overline{B}) + (B\overline{C} + A\overline{C})$  
   (c) $(\overline{A} + \overline{B}) . (B + \overline{C}) + (\overline{A} + \overline{C})$  
   (d) $(A + B).(\overline{B} + C)(A + C)$

   answer: a — $(\overline{A} + \overline{B}) + (B + \overline{C})(A + \overline{C})$

11. **The minimum number of NAND gates required to implement $A + A\overline{B} + A\overline{B}C$ is equal to** *[nipu bhai mcq 205]*  
   (a) Zero  
   (b) 1  
   (c) 4  
   (d) 7

   answer: a — Zero

12. **What is the equivalent boolean expression in product-of-sums form for the Karnaugh map given in the figure below?** *[nipu bhai mcq 205]*  
   ![Karnaugh map for the product-of-sums question](images/dld-p205-q53-karnaugh-map-pos.jpg)

   (a) $B\overline{D} + \overline{B}D$  
   (b) $(B + \overline{C} + D) (\overline{B} + C + \overline{D})$  
   (c) $(B + \overline{D}) (\overline{B} + D)$  
   (d) $(B + \overline{D}) (\overline{B} + D)$

   answer: c — $(B + \overline{D}) (\overline{B} + D)$

13. **Which of the following boolean algebra statements represent distributive law?** *[nipu bhai mcq 205]*  
   (a) (A + B) + C = A + (B + C)  
   (b) A (B + C) = (A .B) + (A .C)  
   (c) A .(B .C) = (A .B) . C  
   (d) None of these

   answer: b — A (B + C) = (A .B) + (A .C)

14. **Which of the following boolean algebra statements represent commutative law?** *[nipu bhai mcq 205]*  
   (a) (A + B) + C = A(B + C)  
   (b) A .(B + C) = (A .B) + (A .C)  
   (c) A + B = B + A  
   (d) A + A = A

   answer: c — A + B = B + A

15. **Which of the following logic expression is incorrect?** *[nipu bhai mcq 205]*  
   (a) 1⊕0 = 1  
   (b) 1⊕1⊕0 = 1  
   (c) 1⊕1⊕1 = 1  
   (d) 1⊕1 = 0

   answer: b — 1⊕1⊕0 = 1

16. **What values of A, B, C and D satisfy the following simultaneous boolean equation?** *[nipu bhai mcq 206]*  
   $\overline{A} + AB = 0, AB = AC, AB + A\overline{C} + CD = \overline{CD}$
   1. A = 1, B = 0, C = 0, D = 1
   2. A = 1, B = 1, C = 0, D = 0
   3. A = 1, B = 0, C = 1, D = 1
   4. A = 1, B = 0, C = 0, D = 0

   (a) 1 and 4  
   (b) 2 and 3  
   (c) 1 only  
   (d) None of these

   answer: a — 1 and 4

17. **Which of the following logic expressions represents the logic diagram shown?** *[OFF-IT -2020 nipu bhai mcq 211]*  
   ![Logic diagram of two gate inputs A and B](images/dld-p211-q60-logic-diagram.jpg)

   (a) $X = A\overline{B} + \overline{A}B$  
   (b) $X = \overline{AB} + AB$  
   (c) $X = \overline{A}\,\overline{B} + AB$  
   (d) None

   answer: c — $X = \overline{A}\,\overline{B} + AB$

18. **Which of the following expressions is not equivalent to x?** *[nipu bhai mcq 211]*  
   (a) x NAND x  
   (b) x NOR x  
   (c) x NAND 1  
   (d) x NOR 1

   answer: d — x NOR 1

19. **To get boolean expression in the product of sum form, from a given Karnaugh map** *[nipu bhai mcq 211]*  
   (a) Don't care conditions should not be taken.  
   (b) Don't care conditions, if present, should be taken as zeroes.  
   (c) One should cover all the O's present and complement the resulting expression.  
   (d) One should cover all the 1's present and complement the resulting expression.

   answer: c — One should cover all the O's present and complement the resulting expression.

20. **The boolean expression AB + AB' + A'C + AC is independent of the boolean variable** *[nipu bhai mcq 211]*  
   (a) A  
   (b) B  
   (c) C  
   (d) None of these

   answer: b — B

21. **The number of possible boolean functions that can be defined for n boolean variables over n-valued boolean algebra is** *[nipu bhai mcq 211]*  
   (a) $2^{2^n}$  
   (b) $2^{n^2}$  
   (c) $n^{2^n}$  
   (d) $n^{n^n}$

   answer: d — $n^{n^n}$

22. **The Karnaugh map for the boolean function for boolean variables is given below where A, B, Care don't care conditions. What values of A, B C, will result in the minimal expression?** *[nipu bhai mcq 212]*  
   ![Karnaugh map with don't-care cells A, B and C](images/dld-p211-q67-karnaugh-map-dont-care.jpg)

   (a) A = B = C=1  
   (b) B = C = 1; A = 0  
   (c) A = C 1; B = 0  
   (d) A = B = 1; C = 0

   answer: d — A = B = 1; C = 0

23. **Find odd one out:** *[nipu bhai mcq 212]*  
   1. AA = A
   2. 1 + A = 1 + $\overline{A}$
   3. A + BC = (A + B) (A + C)
   4. $\overline{A}$ + AC = A + C

   (a) 2 and 4  
   (b) 2, 3 and 4  
   (c) 1 and 4  
   (d) 4 only

   answer: d — 4 only

24. **Which of the following operation is commutative but not associative?** *[nipu bhai mcq 212]*  
   (a) AND  
   (b) OR  
   (c) NAND  
   (d) XOR

   answer: c — NAND

25. **Choose the false statement:** *[nipu bhai mcq 212]*  
   (a) The leftmost column is adjacent to the rightmost column.  
   (b) Maxterm groups may be formed by diagonal connection of cells.  
   (c) Minterm groups may be formed by vertical or horizontal connection of cells.  
   (d) Groupings may occur in the size of 2, where = 1.2.3.....n

   answer: b — Maxterm groups may be formed by diagonal connection of cells.

26. **Minimize expression of the expression: y = A(A + B) + B($\overline{A}$ + B) is** *[nipu bhai mcq 212]*  
   (a) $\overline{A}$ + AB  
   (b) A + $\overline{B}$  
   (c) A + B  
   (d) $A\overline{B} + \overline{A}B$

   answer: c — A + B

27. **The function represented by the Karnaugh map given below is:** *[nipu bhai mcq 213]*  
   | BC/A | 00 | 01 | 11 | 10 |
   |---|---|---|---|---|
   | 0 | 1 | 0 | 1 | 0 |
   | 1 | 1 | 0 | 1 | 0 |

   (a) AB  
   (b) AB + BC + CA  
   (c) $\overline{B \oplus C}$  
   (d) ABC

   answer: c — $\overline{B \oplus C}$

28. **The don't care condition in K-map represented by X, the value of X is** *[nipu bhai mcq 213]*  
   (a) 0  
   (b) 0 or 1  
   (c) 1  
   (d) 0 and 1

   answer: b — 0 or 1

29. **Which is odd one in K-map?** *[nipu bhai mcq 213]*  
   (a) Pairs  
   (b) Triples  
   (c) Quads  
   (d) Octets

   answer: b — Triples

30. **When solving Boolean expression, the precedence in descending order is** *[nipu bhai mcq 213]*  
   (a) OR, AND, NOT, Parenthesis  
   (b) Parenthesis, NOT, AND, OR  
   (c) Parenthesis, OR, AND, NOT  
   (d) Parenthesis, AND, NOT, OR

   answer: b — Parenthesis, NOT, AND, OR

31. **Simplify the Boolean function: f = A.B.C.D + A.C.D + A.D Which one of the following is true?** *[nipu bhai mcq 213]*  
   (a) A.D  
   (b) B.C  
   (c) A.D + C  
   (d) None of these

   answer: a — A.D

32. **Karnaugh map is used to** *[nipu bhai mcq 213]*  
   (a) Minimize the number of flip-flops in a digital circuit  
   (b) Minimize the number of gates only in digital circuit  
   (c) Minimize the number of gates and fan in of a digital circuit  
   (d) Design gates

   answer: c — Minimize the number of gates and fan in of a digital circuit

33. **The term Product-of-sum in Boolean algebra means** *[nipu bhai mcq 215]*  
   (a) AND function of several OR functions  
   (b) OR function of several AND functions  
   (c) OR function of several OR functions  
   (d) AND function of several AND functions

   answer: a — AND function of several OR functions

34. **What is the Boolean expression for the following circuit** *[nipu bhai mcq 215]*  
   ![Logic circuit for the Boolean expression question](images/dld-p215-q85-logic-circuit.jpg)

   (a) F(A, B) = (A + B) (B + A')  
   (b) F(A, B) = 1 (Tautology)  
   (c) F(A, B) = A ⊙ B  
   (d) F(A, B) = A⊕B (A exclusive OR' ed with B)

   answer: c — F(A, B) = A ⊙ B

35. **The logic expression for the output of the circuit shown in the figure below is:** *[nipu bhai mcq 216]*  
   ![Logic circuit whose output expression is asked](images/dld-p216-q92-logic-circuit.jpg)

   (a) $\overline{AC} + \overline{BC} + CD$  
   (b) $A\overline{C} + B\overline{C} + \overline{C}D$  
   (c) $\overline{A}\,\overline{B}C + CD$  
   (d) $\overline{AB} + \overline{BC} + \overline{CD}$

   answer: c — $\overline{A}\,\overline{B}C + CD$

36. **The SOP form of given function: y = $\overline{(A+\overline{B}+\overline{C}+D).(\overline{A}+B)}$ is** *[nipu bhai mcq 217]*  
   (a) y = $A\overline{B}\,\overline{C}D + \overline{A}B$  
   (b) y = $\overline{A\overline{B}\,\overline{C}D + \overline{A}B}$  
   (c) y = $\overline{A}BC\overline{D} + A\overline{B}$  
   (d) y = $\overline{A}BC\overline{D} + A\overline{B}$

   answer: d — y = $\overline{A}BC\overline{D} + A\overline{B}$

37. **The output Y for the logic circuit shown in the figure is:** *[nipu bhai mcq 218]*  
   ![Logic circuit of NOR, AND and OR gates with inputs A and B](images/dld-p218-q101-logic-circuit.jpg)

   (a) $A\overline{B}$  
   (b) $\overline{A} + \overline{B}$  
   (c) $\overline{AB}$  
   (d) A + $\overline{B}$

   answer: b — $\overline{A} + \overline{B}$

38. **Which of the following is the simplified version of Boolean function F = Y(X + XY)** *[49th Special BCS nipu bhai mcq 228]*  
   (a) X.Y  
   (b) X.Y'  
   (c) X'Y'  
   (d) X'Y

   answer: a — X.Y

39. **How many AND gates are required to realize the following expression Y = AB + BC?** *[nipu bhai mcq 229]*  
   (a) 4  
   (b) 8  
   (c) 1  
   (d) 2

   answer: d — 2

40. **Product-of-Sums expressions can be implemented using ______** *[nipu bhai mcq 231]*  
   (a) 2-level OR-AND logic circuits  
   (b) 2-level NOR logic circuits  
   (c) 2-level XOR logic circuits  
   (d) Both 2-level OR-AND and NOR logic circuits

   answer: d — Both 2-level OR-AND and NOR logic circuits

41. **Don't care conditions can be used for simplifying Boolean expressions in ______** *[nipu bhai mcq 231]*  
   (a) Registers  
   (b) Terms  
   (c) K-maps  
   (d) Latches

   answer: c — K-maps

42. **A product term containing all K variables of the function in either complemented or uncomplemented form is called a ______** *[nipu bhai mcq 231]*  
   (a) Minterm  
   (b) Maxterm  
   (c) Midterm  
   (d) $\sum$ term

   answer: a — Minterm

43. **Canonical form is a unique way of representing ______** *[nipu bhai mcq 232]*  
   (a) SOP  
   (b) Minterm  
   (c) Boolean Expressions  
   (d) POS

   answer: c — Boolean Expressions

## Logic Gates & Universal Gates (38)

### Core Logic Gates & Universal Gates (37)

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

16. **Which of the following sets of components is/are sufficient to implement any arbitrary boolean function:** *[nipu bhai mcq 194]*  
   1. XOR gates, NOT gates
   2. 2 to 1 multiplexers
   3. AND gates, XOR gates
   4. Three-input gates that output (A .B) + C for the inputs A, B and C.

   (a) 2 only  
   (b) 1 and 3  
   (c) 4 only  
   (d) None of above

   answer: a — 2 only

17. **Let X and Y be the input and Z be the output of a AND gate. The value of Z is given by** *[nipu bhai mcq 203]*  
   (a) X + Y  
   (b) X .Y  
   (c) $\overline{X.Y}$  
   (d) $\overline{X}.\overline{Y}$

   answer: b — X .Y

18. **A positive AND gate is also a negative** *[nipu bhai mcq 203]*  
   (a) NAND gate  
   (b) NOR gate  
   (c) AND gate  
   (d) OR gate

   answer: d — OR gate

19. **A gate in which all inputs must be low to get a highoutput is called a/an** *[nipu bhai mcq 203]*  
   (a) Inverter  
   (b) NOR gate  
   (c) AND gate  
   (d) NAND gate

   answer: b — NOR gate

20. **Logic 1 in + ve logic system is represented by** *[nipu bhai mcq 203]*  
   (a) Zero level  
   (b) Lower voltage level  
   (c) Higher voltage level  
   (d) Negative voltage

   answer: c — Higher voltage level

21. **An AND circuit** *[nipu bhai mcq 203]*  
   (a) Is a memory CKT  
   (b) Gives an output when all input signals are present simultaneously  
   (c) Is a-ve OR gate  
   (d) Is a linear CKT

   answer: b — Gives an output when all input signals are present simultaneously

22. **Which of the following pairs of logic gates are widely classified as "Universal Gates" because they can replace any other logic gate?** *[Ofc IT-2026 nipu bhai mcq 211]*  
   (a) AND and OR  
   (b) NAND and NOR  
   (c) XOR and XNOR  
   (d) NOT and NAND

   answer: b — NAND and NOR

23. **The XOR operator is** *[nipu bhai mcq 211]*  
   (a) Commutative  
   (b) Associative  
   (c) Distributive over AND operator  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)

24. **If one of the input to ____ gate is inverted then it becomes an INHIBITOR.** *[nipu bhai mcq 212]*  
   (a) AND  
   (b) NAND  
   (c) NOR  
   (d) XOR

   answer: a — AND

25. **The number of NOR gates required to implement NAND gate is** *[nipu bhai mcq 212]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 2

   answer: b — 4

26. **The NAND gate is equivalent to** *[nipu bhai mcq 213]*  
   (a) Bubbled AND  
   (b) Bubbled XOR  
   (c) Bubbled OR  
   (d) None of these

   answer: c — Bubbled OR

27. **The expression Y = AB + $\overline{A}\,\overline{B}$ is represented by** *[nipu bhai mcq 213]*  
   (a) A⊙B  
   (b) $\overline{A+B}$  
   (c) $\overline{A \odot B}$  
   (d) A⊕B

   answer: a — A⊙B

28. **Which one of the following sets of gates are best suited for parity checking and parity generation?** *[nipu bhai mcq 213]*  
   (a) AND, OR, NOT gates  
   (b) XOR, XNOR gates  
   (c) NOR gates  
   (d) NAND gates

   answer: b — XOR, XNOR gates

29. **Which of the following is not a functionally complete set?** *[nipu bhai mcq 213]*  
   (a) AND, OR  
   (b) NOR  
   (c) NAND  
   (d) AND, OR, NOT

   answer: a — AND, OR

30. **What is the result of the logic operation: (1 AND O) OR (1 AND 1)?** *[Officer(IT)- 2026 nipu bhai mcq 225]*  
   (a) 0  
   (b) 1  
   (c) Null  
   (d) -1

   answer: b — 1

31. **What is a "Logic Gate" that outputs 1 only if the inputs are diferent (e.g, 1 and 0)** *[Officer(IT)- 2026 nipu bhai mcq 226]*  
   (a) AND  
   (b) OR  
   (c) XOR  
   (d) NAND

   answer: c — XOR

32. **The minimum number of NAND gates required to implement an OR gate is** *[49th Special BCS nipu bhai mcq 227]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3

33. **Which one of the following is correct logic operation?** *[BDCCL-2022 nipu bhai mcq 229]*  
   (a) A + A = 1  
   (b) AA = 0  
   (c) A + 1 = 1  
   (d) A + 1 = 0

   answer: c — A + 1 = 1

34. **Which of the following gate will give a 0 when both of its inputs are 1?** *[nipu bhai mcq 229]*  
   (a) AND  
   (b) OR  
   (c) NAND  
   (d) EXOR

   answer: c, d — NAND; EXOR

35. **The universal gate that can be used to implement any Boolean expression is ---** *[nipu bhai mcq 229]*  
   (a) NAND  
   (b) EXOR  
   (c) OR  
   (d) AND

   answer: a — NAND

36. **The expression of an EXOR gate is ________** *[nipu bhai mcq 229]*  
   (a) $\overline{A}B + A\overline{B}$  
   (b) $AB + \overline{A}\,\overline{B}$  
   (c) A + A.B  
   (d) $\overline{A} + \overline{B}$

   answer: a — $\overline{A}B + A\overline{B}$

37. **The ________ gate is an OR gate followed by a NOT gate.** *[nipu bhai mcq 229]*  
   (a) NAND  
   (b) EXOR  
   (c) NOR  
   (d) EXNOR

   answer: c — NOR

### Off-topic / Misplaced Content (1)

1. **What is the name of the following symbol?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) FET  
   b) JFET  
   c) Schottky Diode  
   d) SCR

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

## Sequential Circuits (Flip-Flops) (34)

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

7. **Match List-I with List-II and select the correct answer using the codes given below the lists:** *[nipu bhai mcq 218]*  
   | List-I | List-II |
   |---|---|
   | A. Multiplexer | 1. Combinational circuit |
   | B. ALU | 2. Sequential circuit |
   | C. Register |  |

   Codes:

   | | A | B | C |
   |---|---|---|---|
   | (a) | 1 | 2 | 1 |
   | (b) | 1 | 2 | 2 |
   | (c) | 1 | 1 | 2 |
   | (d) | 2 | 2 | 1 |

   (a) 1 2 1  
   (b) 1 2 2  
   (c) 1 1 2  
   (d) 2 2 1

   answer: c — 1 1 2

8. **Which sequential circuit stores one bit of information?** *[Ofc IT-2026 nipu bhai mcq 221]*  
   (a) Encoder  
   (b) Multiplexer  
   (c) Flip-Flop  
   (d) Decoder

   answer: c — Flip-Flop

9. **The clock signals are used in sequential logic circuits to** *[nipu bhai mcq 221]*  
   (a) Tell the time of the day  
   (b) Tell how much time has elapsed since the system was turned on  
   (c) Carry serial data signals  
   (d) Synchronize events in various parts of system

   answer: d — Synchronize events in various parts of system

10. **A 2 MHz signal is applied to the input of a J-K flip-flop which is operating in the "toggle' mode. The frequency of the signal at the output will be** *[nipu bhai mcq 221]*  
   (a) 1 MHz  
   (b) 2 MHz  
   (c) 4 MHz  
   (d) 8 MHz

   answer: a — 1 MHz

11. **Which of the following circuit is called latch** *[nipu bhai mcq 221]*  
   (a) AND circuit  
   (b) NAND circuit  
   (c) Flip-flop  
   (d) ROM circuit

   answer: b — NAND circuit

12. **T flip-flop is commonly used as** *[nipu bhai mcq 221]*  
   (a) A digital counter only  
   (b) A delay switch  
   (c) A digital counter and frequency divider  
   (d) None of these

   answer: c — A digital counter and frequency divider

13. **When a J-K flip-flop is constructed from an SRflip-flop** *[nipu bhai mcq 221]*  
   (a) S JQ, R = K + JQ  
   (b) J=S, K=R  
   (c) J = stR' Q, K = S' (R + Q)  
   (d) S = JQ, R = KQ

   answer: d — S = JQ, R = KQ

14. **The following arrangement of master-slave flip flops has the initial state of P, Q as 0, 1 (respectively). After three clock cycles the output state P, Q (respectively).** *[nipu bhai mcq 222]*  
   (a) 1,0  
   (b) 1, 1  
   (c) 0,0  
   (d) 0, 1

   answer: a — 1,0

15. **The number of columns is a state table for a sequential circuit with 'm' flip-flops and 'n' inputs** *[nipu bhai mcq 222]*  
   (a) m + n  
   (b) m + 2n  
   (c) 2m + n  
   (d) 2m + 2n

   answer: c — 2m + n

16. **In a positive edge triggered JK flip-flop, a low J and a low K produces** *[nipu bhai mcq 222]*  
   (a) High state  
   (b) Low state  
   (c) Toggle state  
   (d) No change

   answer: d — No change

17. **Flip-Flop is used to store bit information** *[nipu bhai mcq 222]*  
   (a) 0  
   (b) 1  
   (c) Either 0 or 1  
   (d) None of these

   answer: c — Either 0 or 1

18. **Preset and clear are present in clocked RS flip-flop because** *[nipu bhai mcq 223]*  
   (a) When power is switched off, the state of flip- flop is retained.  
   (b) When power is switched on, the state of flip- flop is uncertain.  
   (c) It provides initial condition to set flip-flop.  
   (d) Both (b) and (c)

   answer: d — Both (b) and (c)

19. **The sequential circuit contains** *[nipu bhai mcq 223]*  
   (a) Combinational circuit and memory elements  
   (b) Only combinational circuit with clock  
   (c) Gates and clock pulse  
   (d) Any of these

   answer: a — Combinational circuit and memory elements

20. **The flip-flop can be constructed using only** *[nipu bhai mcq 223]*  
   (a) AND gates  
   (b) OR gates  
   (c) Not gates  
   (d) Universal gates

   answer: d — Universal gates

21. **In clocked RS flip-flop, the output is remain as previous output until** *[nipu bhai mcq 223]*  
   Truth table of clocked RS flip-flop is:

   | CP | S | R | Q$_R$ |
   |---|---|---|---|
   | 0 | 0 | 0 | Q$_{n-1}$ |
   | 0 | 0 | 1 | Q$_{n-1}$ |
   | 0 | 1 | 0 | Q$_{n-1}$ |
   | 0 | 1 | 1 | Q$_{n-1}$ |
   | 1 | 0 | 0 | Q$_{n-1}$ |
   | 1 | 0 | 1 | Reset (i.e. 0) |
   | 1 | 1 | 0 | Set (1.3. 1) |
   | 1 | 1 | 1 | Invalid |

   (a) R = 0, S = 1  
   (b) CP = D  
   (c) R = 0, S = 0  
   (d) R = 1, S = 1

   answer: c — R = 0, S = 0

22. **The JK flip-flop is obtained by adding** *[nipu bhai mcq 223]*  
   (a) 2 AND gate to the input of RS flip-flop.  
   (b) 2 AND gate to the input of clocked SR flip-flop with feedback of outputs of RS flip-flop  
   (c) Applying only feedback to the inputs of RS flip-flops.  
   (d) Not possible

   answer: b — 2 AND gate to the input of clocked SR flip-flop with feedback of outputs of RS flip-flop

23. **Which of the following problem of RS flip-flop is eliminated by JK flip-flop?** *[nipu bhai mcq 223]*  
   (a) S = R = 1  
   (b) CP = D  
   (c) R = 1, CP = 1  
   (d) R = 0, CP = 0

   answer: a — S = R = 1

24. **The number of states in state diagram determines** *[nipu bhai mcq 224]*  
   (a) Number of inputs  
   (b) Number of flip-flops  
   (c) Number of output  
   (d) Number of combinations of inputs

   answer: b — Number of flip-flops

25. **A toggle operation cannot be performed using asingle** *[nipu bhai mcq 224]*  
   (a) NOR gate  
   (b) AND gate  
   (c) NAND gate  
   (d) XOR gate

   answer: b — AND gate

26. **State transition table and state transition diagram form part of the design steps in** *[nipu bhai mcq 224]*  
   (a) Combinational circuits  
   (b) Amplifier circuits  
   (c) Delay circuits  
   (d) Sequential circuits

   answer: d — Sequential circuits

27. **Clock signals are used in sequential logic circuits to** *[nipu bhai mcq 225]*  
   (a) Tell the time of the day  
   (b) Tell how much time has elapsed since the system was turned on  
   (c) Carry serial data signals  
   (d) Synchronize events in various parts of a system

   answer: d — Synchronize events in various parts of a system

28. **The S-R, J-K and D inputs are called ______** *[nipu bhai mcq 231]*  
   (a) Asynchronous inputs  
   (b) Synchronous inputs  
   (c) Bidirectional inputs  
   (d) Unidirectional inputs

   answer: b — Synchronous inputs

29. **Flip-flops are ______** *[nipu bhai mcq 231]*  
   (a) Stable devices  
   (b) Astable devices  
   (c) Bistable devices  
   (d) Monostable devices

   answer: c — Bistable devices

30. **Which of the following is the Universal Flip-flop?** *[nipu bhai mcq 231]*  
   (a) S-R flip-flop  
   (b) J-K flip-flop  
   (c) Master slave flip-flop  
   (d) D Flip-flop

   answer: b — J-K flip-flop

31. **In a positive edge triggered JK flip flop, a low J and low K produces?** *[nipu bhai mcq 231]*  
   (a) High state  
   (b) Low state  
   (c) Toggle state  
   (d) No change State

   answer: d — No change State

32. **In D flip-flop, if clock input is LOW, the D input ______** *[nipu bhai mcq 231]*  
   (a) Has no effect  
   (b) Goes high  
   (c) Goes low  
   (d) Has effect

   answer: a — Has no effect

33. **When both inputs of SR latches are low, the latch ______** *[nipu bhai mcq 231]*  
   (a) Q output goes high  
   (b) Q' output goes high  
   (c) It remains in its previously set or reset state  
   (d) it goes to its next set or reset state

   answer: c — It remains in its previously set or reset state

34. **Why latches are called memory devices?** *[nipu bhai mcq 231]*  
   (a) It has capability to stare 8 bits of data  
   (b) It has internal memory of 4 bit  
   (c) It can store one bit of data  
   (d) It can store infinite amount of data

   answer: c — It can store one bit of data

## Counters & Shift Registers (18)

1. **A n stage ripple counter can count up to** *[nipu bhai mcq 221]*  
   (a) 2$^n$  
   (b) 2$^n$ – 1  
   (c) n  
   (d) 2$^{n-1}$

   answer: b — 2$^n$ – 1

2. **Register is a** *[nipu bhai mcq 221]*  
   (a) Set of capacitor used to register input instructions in a digital computer.  
   (b) Set to paper tapes and cards put in a file.  
   (c) Temporary storage unit within the CPU having dedicated or general purpose use.  
   (d) Part of the auxiliary memory.

   answer: c — Temporary storage unit within the CPU having dedicated or general purpose use.

3. **If in a shift resistor Q, is fed back to input the resulting counter is** *[nipu bhai mcq 221]*  
   (a) Twisted ring with N 1 scale  
   (b) Ring counter with N1 scale  
   (c) Twisted ring with 2 N 1 scale  
   (d) Ring counter with 2 N 1 scale

   answer: c — Twisted ring with 2 N 1 scale

4. **A switch-tail ring counter is made by using asingle DFF. The resulting circuit is** *[nipu bhai mcq 222]*  
   (a) SR flip-flop  
   (b) JK flip-flop  
   (c) D-flip-flop  
   (d) T-flip-flop

   answer: d — T-flip-flop

5. **A pulse train can be delayed by a finite number periods using of clock** *[nipu bhai mcq 222]*  
   (a) A serial - in serial-out shift register  
   (b) A serial - in parallel-out shift register  
   (c) A parallel-in serial-out shift register  
   (d) A serial in parallel-out shift register

   answer: a — A serial - in serial-out shift register

6. **For the initial state of 000, the function performed by the arrangement of the J-K flip-flop in the given figure is** *[nipu bhai mcq 222]*  
   ![Three J-K flip-flops connected in a ring with a common clock](images/dld-p222-q4-jk-flip-flop-ring-arrangement.jpg)

   (a) Shift Register  
   (b) Mod-3 Counter  
   (c) Mod-6 Counter  
   (d) Mod-2 Counter

   answer: c — Mod-6 Counter

7. **A register is** *[nipu bhai mcq 223]*  
   (a) Individual memory unit  
   (b) Storage device  
   (c) Composed of flip-flop  
   (d) Used to store 1-bit value

   answer: c — Composed of flip-flop

8. **The data entered in serial form is called** *[nipu bhai mcq 223]*  
   (a) Serial data  
   (b) Sequential data  
   (c) Spatial code  
   (d) Temporal code

   answer: d — Temporal code

9. **The data entered in parallel form to registers is called** *[nipu bhai mcq 223]*  
   (a) Spatial code  
   (b) Temporal code  
   (c) Parallel code  
   (d) None of these

   answer: a — Spatial code

10. **Which one is not a type of shift register?** *[nipu bhai mcq 224]*  
   (a) Bidirectional  
   (b) Unidirectional  
   (c) Left shift  
   (d) Right shift

   answer: b — Unidirectional

11. **In a ripple counter using edge-triggered JK flip- flops, the pulse input is applied to the** *[nipu bhai mcq 224]*  
   (a) Clock input of all flip-flops  
   (b) Clock input of one flip-flops  
   (c) J and K input of one flip-flop  
   (d) J and K input of all flip-flops

   answer: b — Clock input of one flip-flops

12. **Ring shift and Johnson counters are ______** *[nipu bhai mcq 230]*  
   (a) Synchronous counters  
   (b) Asynchronous counters  
   (c) True binary counters  
   (d) Synchronous and true binary counters

   answer: a — Synchronous counters

13. **Ripple counters are also called ______** *[nipu bhai mcq 230]*  
   (a) SSI counters  
   (b) Asynchronous counters  
   (c) Synchronous counters  
   (d) VLSI counters

   answer: b — Asynchronous counters

14. **The main difference between a register and a counter is ______** *[nipu bhai mcq 230]*  
   (a) A register has no specific sequence of states  
   (b) A counter has no specific sequence of states  
   (c) A register has capability to store one bit of information but counter has n-bit  
   (d) A register counts data

   answer: a — A register has no specific sequence of states

15. **A register that is used to store binary information is called ______** *[nipu bhai mcq 230]*  
   (a) Data register  
   (b) Binary register  
   (c) Shift register  
   (d) D Register

   answer: b — Binary register

16. **In serial shifting method, data shifting occurs ______** *[nipu bhai mcq 230]*  
   (a) One bit at a time  
   (b) simultaneously  
   (c) Two bit at a time  
   (d) Four bit at a time

   answer: a — One bit at a time

17. **MOD-16 counter requires ______ no. of states.** *[nipu bhai mcq 231]*  
   (a) 8  
   (b) 4  
   (c) 16  
   (d) 32

   answer: c — 16

18. **High speed counter is ______** *[nipu bhai mcq 231]*  
   (a) Ring counter  
   (b) Ripple counter  
   (c) Synchronous counter  
   (d) Asynchronous counter

   answer: c — Synchronous counter

## Binary Codes (BCD, Gray, Excess-3) (13)

1. **Which of the following code is a weighted code?** *[nipu bhai mcq 195]*  
   (a) Gray  
   (b) Excess-3  
   (c) Shift counter  
   (d) 5211

   answer: d — 5211

2. **Which of the following 4 bit combination are invalid in the BCD code?** *[nipu bhai mcq 195]*  
   (a) 0010  
   (b) 0101  
   (c) 110  
   (d) 1100

   answer: d — 1100

3. **In BCD code, each decimal digit is represented by** *[nipu bhai mcq 195]*  
   (a) 3 bits  
   (b) 4 bits  
   (c) 5 bits  
   (d) 8 bits

   answer: b — 4 bits

4. **The BCD equivalent of decimal number 29 is** *[nipu bhai mcq 196]*  
   (a) 0010 1001  
   (b) 0011 1001  
   (c) 1010 1001  
   (d) 1110 1001

   answer: a — 0010 1001

5. **BCD is mainly used in** *[nipu bhai mcq 196]*  
   (a) Microprocessors  
   (b) Floating-point operations  
   (c) Digital displays  
   (d) Memory addressing

   answer: c — Digital displays

6. **The code which uses 7 bits to represent characters** *[nipu bhai mcq 196]*  
   (a) ASCII  
   (b) BCD  
   (c) EBCDIC  
   (d) GRAY

   answer: a — ASCII

7. **The equivalent binary code of BCD number10011000 is** *[nipu bhai mcq 197]*  
   (a) 01001100  
   (b) 10001001  
   (c) 0011101  
   (d) 1100010

   answer: d — 1100010

8. **The Gray code of binary 10110 is equivalent to** *[nipu bhai mcq 198]*  
   (a) 01001  
   (b) 10111  
   (c) 11101  
   (d) 11011

   answer: c — 11101

9. **Match List-I with List-II and select the correct answer using the codes given below the lists:** *[nipu bhai mcq 198]*  
   | List-I | List-II |
   |---|---|
   | A. 2421 | 1. Sequential code |
   | B. 8421 | 2. Reflective code |
   | C. XS3 | 3. Non-reflecting code |

   Codes:

   | | A | B | C |
   |---|---|---|---|
   | (a) | 3 | 1 | 2 |
   | (b) | 1 | 3 | 2 |
   | (c) | 1 | 2 | 3 |
   | (d) | 3 | 2 | 1 |

   (a) 3 1 2  
   (b) 1 3 2  
   (c) 1 2 3  
   (d) 3 2 1

   answer: d — 3 2 1

10. **The quantity 837 in excess-3 BCD code would be represented as** *[nipu bhai mcq 216]*  
   (a) 10010011 0111  
   (b) 1000 0001 1001  
   (c) 1011 0110 1010  
   (d) 1000 0011 0111

   answer: c — 1011 0110 1010

11. **Which of the following is termed as minimum error code?** *[nipu bhai mcq 217]*  
   (a) Binary code  
   (b) Gray code  
   (c) Excess 3 code  
   (d) Octal code

   answer: b — Gray code

12. **The number of bit in BCD Code?** *[BDCCL-2022 nipu bhai mcq 229]*  
   (a) 2  
   (b) 7  
   (c) 8  
   (d) 4

   answer: d — 4

13. **The addition of two decimal digits in BCD can be done through ______** *[nipu bhai mcq 230]*  
   (a) BCD adder  
   (b) Full adder  
   (c) Ripple carry adder  
   (d) Carry look ahead

   answer: a — BCD adder

## Digital Logic & Number Systems (12)

### Core Digital Logic & Number Systems (10)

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

5. **Digital systems are the systems which** *[nipu bhai mcq 193]*  
   (a) Deal with digital information in the external world  
   (b) Use analog signals  
   (c) Manipulate information  
   (d) Handle information in digital form internally

   answer: d — Handle information in digital form internally

6. **Analog systems are different from digital systems because** *[nipu bhai mcq 193]*  
   (a) They use transistors  
   (b) They handle information in analog form  
   (c) They handle information in digital form  
   (d) They are slow

   answer: b — They handle information in analog form

7. **Why are digital circuits easier to design than analog circuits?** *[nipu bhai mcq 193]*  
   (a) They do not control electricity precisely over a wide range.  
   (b) They are made in the form of ICs.  
   (c) All elements of digital circuits are from the same family.  
   (d) They are smaller in size.

   answer: a — They do not control electricity precisely over a wide range.

8. **A digital gate can respond to an input signal in** *[nipu bhai mcq 193]*  
   (a) About a second  
   (b) About a hundredth of a second  
   (c) A few billionth of a second  
   (d) milliseconds

   answer: c — A few billionth of a second

9. **Analog methods are not used for handling extremely precise information because** *[nipu bhai mcq 193]*  
   (a) Precise information always involves numbers which are inherently digital.  
   (b) There are limits to how closely an analog signal can reproduce the information.  
   (c) Analog information never need to be precise.  
   (d) They are very expensive.

   answer: b — There are limits to how closely an analog signal can reproduce the information.

10. **A digital system consists of ____ types of circuits.** *[nipu bhai mcq 210]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: a — 2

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

## Logic Families & Digital ICs (12)

1. **The time required for a pulse to change from 10% to 99% percent of its maximum value is defined as** *[nipu bhai mcq 221]*  
   (a) Rise time  
   (b) Decay time  
   (c) Propagation time  
   (d) Operating speed

   answer: a — Rise time

2. **The time required for a gate or inverter to change its state is defined as** *[nipu bhai mcq 224]*  
   (a) Rise time  
   (b) Decay time  
   (c) Propagation time  
   (d) Charging time

   answer: c — Propagation time

3. **Which of the following is the first integrated logic family?** *[nipu bhai mcq 224]*  
   (a) RTL  
   (b) DTL  
   (c) TTL  
   (d) MOS

   answer: a — RTL

4. **The main advantages of CMOS as compared to TTL are** *[nipu bhai mcq 224]*  
   (a) Lower power consumption and better noise margins.  
   (b) Lower power consumption with low fan-out.  
   (c) Higher speed operation with low power consumption.  
   (d) Higher power consumption with high fan-out.

   answer: a — Lower power consumption and better noise margins.

5. **Standard TTL has a multiple emitter input transistor and a...output** *[nipu bhai mcq 224]*  
   (a) Totem-pole  
   (b) Chip  
   (c) Bipolar  
   (d) Loading-point

   answer: a — Totem-pole

6. **In standard TTL, the 'totem pole' stage refers to** *[nipu bhai mcq 225]*  
   (a) The multi-emitter input stage  
   (b) The phase splitter  
   (c) The output buffer  
   (d) Open collector output stage

   answer: c — The output buffer

7. **What is a transceiver circuit?** *[nipu bhai mcq 230]*  
   (a) A buffer that transfers data from input to output  
   (b) A buffer that transfers data from output to input  
   (c) A buffer that can operate in both directions  
   (d) A buffer that can operate in one direction

   answer: c — A buffer that can operate in both directions

8. **What is the function of a buffer circuit?** *[nipu bhai mcq 230]*  
   (a) To provide an output that is inverted from that on the input  
   (b) To provide an output that is equal to its input  
   (c) To clean up the input  
   (d) To clean up the output

   answer: b — To provide an output that is equal to its input

9. **A multivibrator is an electronic circuit used to implement ______** *[nipu bhai mcq 230]*  
   (a) Oscillator  
   (b) Timer  
   (c) Flip-flop  
   (d) All of the Mentioned

   answer: d — All of the Mentioned

10. **In an astable multivibrator, the amplifying elements are ______** *[nipu bhai mcq 230]*  
   (a) FET  
   (b) JFET  
   (c) OP-AMP  
   (d) All of the Mentioned

   answer: d — All of the Mentioned

11. **Which of the following logic families has the highest maximum clock frequency?** *[nipu bhai mcq 230]*  
   (a) S-TTL  
   (b) AS-TTL  
   (c) HS-TTL  
   (d) HCMOS

   answer: b — AS-TTL

12. **The time required for a gate or inverter to change its state is called ______** *[nipu bhai mcq 231]*  
   (a) Rise time  
   (b) Decay time  
   (c) Propagation time  
   (d) Charging time

   answer: c — Propagation time

## Combinational Circuits (MUX, Decoder) (11)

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

3. **An Encoder converts:** *[Ofc IT-2026 nipu bhai mcq 215]*  
   (a) Binary to Decimal  
   (b) Multiple input lines into a coded output  
   (c) Analog to Digital  
   (d) Serial to Parallel

   answer: b — Multiple input lines into a coded output

4. **A multiplexer is also known as** *[nipu bhai mcq 216]*  
   (a) Coder  
   (b) Decoder  
   (c) Data selector  
   (d) Multivibrator

   answer: c — Data selector

5. **For a n -to -m line decoder which is true?** *[nipu bhai mcq 217]*  
   (a) m < 2$^n$  
   (b) m > 2$^n$  
   (c) m ≤ 2$^n$  
   (d) m ≥ 2$^n$

   answer: c — m ≤ 2$^n$

6. **In a n-to-m line decoder, the m and n represent the number of** *[nipu bhai mcq 217]*  
   (a) Input lines and output lines respectively  
   (b) Output lines and input lines respectively  
   (c) Number of gates and output lines respectively  
   (d) None of these

   answer: b — Output lines and input lines respectively

7. **The reverse operation of decoder is** *[nipu bhai mcq 217]*  
   (a) Demultiplexer  
   (b) Encoder  
   (c) Converter  
   (d) None of these

   answer: b — Encoder

8. **Which statement is true for multiplexer?** *[nipu bhai mcq 217]*  
   (a) Number of input lines equals to number of outputs lines.  
   (b) Number of input lines less than number of output lines.  
   (c) Number of input lines greater than the number of output lines.  
   (d) Any number of input and output lines.

   answer: c — Number of input lines greater than the number of output lines.

9. **In multiplexer, the number of input lines depends on** *[nipu bhai mcq 217]*  
   (a) The number of output lines  
   (b) The number of selector lines  
   (c) The number of gates  
   (d) None of these

   answer: b — The number of selector lines

10. **The dynamic hazard problem occurs in** *[nipu bhai mcq 222]*  
   (a) Combinational circuit alone  
   (b) Sequential circuit only  
   (c) Both (a) and (b)  
   (d) None of these

   answer: a — Combinational circuit alone

11. **A PLA can be used** *[nipu bhai mcq 225]*  
   (a) As a microprocessor  
   (b) As a dynamic memory  
   (c) To realise a sequential logic  
   (d) To realise a combinational logic

   answer: d — To realise a combinational logic

## Adders & Arithmetic Circuits (9)

1. **A Full Adder has:** *[Ofc IT-2026 nipu bhai mcq 210]*  
   (a) One input and one output  
   (b) Two inputs only  
   (c) Three inputs and two outputs  
   (d) Four inputs

   answer: c — Three inputs and two outputs

2. **Half-adder is also known as** *[nipu bhai mcq 216]*  
   (a) AND gate  
   (b) NAND gate  
   (c) NOR gate  
   (d) EX-OR gate

   answer: d — EX-OR gate

3. **A comparison between serial and parallel adder reveals that serial adder** *[nipu bhai mcq 216]*  
   (a) Is slower  
   (b) Is faster  
   (c) Operates at the same speed as parallel adder  
   (d) Is more complicate

   answer: a — Is slower

4. **How many full adders are needed to construct an m-bit parallel adder** *[nipu bhai mcq 216]*  
   (a) m/2  
   (b) m  
   (c) m-1  
   (d) m + 1

   answer: b — m

5. **Full adder forms:** *[nipu bhai mcq 217]*  
   (a) The sum of two bits and a previous carry  
   (b) The sum of two binary values of 4-bit  
   (c) The sum of two decimal values  
   (d) The sum of two octal values with carry

   answer: a — The sum of two bits and a previous carry

6. **How many full adders are required to construct an m-bit parallel adder?** *[nipu bhai mcq 231]*  
   (a) m/2  
   (b) m  
   (c) m-1  
   (d) m+1

   answer: c — m-1

7. **Which of the following will give the sum of full adders as output?** *[nipu bhai mcq 231]*  
   (a) Three point major circuit  
   (b) Three bit parity checker  
   (c) Three bit comparator  
   (d) Three bit counter

   answer: d — Three bit counter

8. **What distinguishes the look-ahead-carry adder?** *[nipu bhai mcq 232]*  
   (a) It is slower than the ripple-carry adder  
   (b) It is easier to implement logically than a full adder  
   (c) It is faster than a ripple-carry adder  
   (d) It requires advance knowledge of the final answer

   answer: c — It is faster than a ripple-carry adder

9. **Carry look ahead logic uses the concepts of ______** *[nipu bhai mcq 232]*  
   (a) Inverting the inputs  
   (b) Complementing the outputs  
   (c) Generating and propagating carries  
   (d) Ripple factor

   answer: c — Generating and propagating carries
