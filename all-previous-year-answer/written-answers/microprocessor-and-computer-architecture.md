<!-- TOC START -->
**Table of Contents** — 11 subtopics · 143 questions

- [Microprocessor Architecture & Functions (38)](#microprocessor-architecture--functions-38)
  - [Microprocessor vs Microcontroller (6)](#microprocessor-vs-microcontroller-6)
  - [Registers & Flag Register (6)](#registers--flag-register-6)
  - [CPU, ALU & Control Unit (5)](#cpu-alu--control-unit-5)
  - [Microprocessor Definition & Functions (4)](#microprocessor-definition--functions-4)
  - [Bus Architecture (System/Data/USB) (4)](#bus-architecture-systemdatausb-4)
  - [Bit-Width & Speed Comparisons (4)](#bit-width--speed-comparisons-4)
  - [GPU (3)](#gpu-3)
  - [I/O & Peripheral Interfacing (DMA, PPI, SPI) (3)](#io--peripheral-interfacing-dma-ppi-spi-3)
  - [8086/8088 Architecture (2)](#80868088-architecture-2)
  - [Cache Memory (1)](#cache-memory-1)
- [Memory Hierarchy & Storage (27)](#memory-hierarchy--storage-27)
- [RAID Architecture & Storage (16)](#raid-architecture--storage-16)
- [Cache Memory (15)](#cache-memory-15)
- [Secondary Storage (HDD vs SSD) (10)](#secondary-storage-hdd-vs-ssd-10)
- [Instruction Pipelining & Hazards (9)](#instruction-pipelining--hazards-9)
- [Assembly Language & Addressing Modes (8)](#assembly-language--addressing-modes-8)
- [CPU Performance & Instruction Cycle (8)](#cpu-performance--instruction-cycle-8)
- [Multi-Core & Multi-Threading (5)](#multi-core--multi-threading-5)
- [RISC vs CISC Architecture (4)](#risc-vs-cisc-architecture-4)
- [8085 Microprocessor & Edge Computing (3)](#8085-microprocessor--edge-computing-3)

<!-- TOC END -->

---

## Microprocessor Architecture & Functions (38)


### Microprocessor vs Microcontroller (6)

1. **What exactly is a microcontroller? What distinguishes a microprocessor from a microcontroller? Mention the differences between RISC and CISC microprocessors.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 323 (ET: BIBM)]*

Answer: What a microcontroller is
   - A `microcontroller (MCU)` is a complete small computer on a single chip. It contains a CPU, `RAM`, `ROM/Flash`, `I/O ports`, `timers`, `ADC` and serial interfaces, all in one package.
   - It is designed for `embedded` control — running one fixed program that reads sensors and drives outputs — in washing machines, microwave ovens, cars, medical devices and IoT nodes.
   - Examples: Intel 8051, Atmel AVR (ATmega328 in Arduino), Microchip PIC, ARM Cortex-M, ESP32.

   Microprocessor versus microcontroller
   ```
      Microprocessor : CPU only. RAM, ROM and I/O must be added externally.
      Microcontroller: CPU + RAM + ROM + I/O + timers, all on one chip.
   ```

   | Point | Microprocessor | Microcontroller |
   |---|---|---|
   | Contains | CPU only | CPU + memory + I/O + timers |
   | External components | RAM, ROM, I/O chips all needed | Few or none |
   | Cost of a system | High | Low |
   | Board size | Large | Very small |
   | Power consumption | High (watts) | Very low (milliwatts) |
   | Clock speed | Very high (GHz) | Low (MHz) |
   | Memory capacity | Large — gigabytes | Small — kilobytes |
   | Architecture | Usually von Neumann | Usually Harvard |
   | Purpose | General purpose | One dedicated task |
   | Operating system | Runs Windows, Linux | Bare metal or an RTOS |
   | Real-time response | Not guaranteed | Precise and predictable |
   | Examples | Intel Core i7, AMD Ryzen | 8051, ATmega328, PIC, ARM Cortex-M |

   - Simple way to state it: a microprocessor is the `brain` and needs a body built around it; a microcontroller is `brain plus body` already on one chip.

   RISC versus CISC

   `RISC` (Reduced Instruction Set Computer) — a small set of simple, fixed-length instructions, each completing in about one clock cycle, in a `load-store` architecture (only LOAD and STORE touch memory); many registers, hardwired control, easy pipelining. Examples: ARM, RISC-V, MIPS, SPARC, PowerPC.

   `CISC` (Complex Instruction Set Computer) — a large set of powerful, variable-length instructions, some taking many clock cycles and able to operate directly on memory; fewer registers, complex microcoded control. Examples: Intel x86, AMD64, Motorola 68000.

   | Point | RISC | CISC |
   |---|---|---|
   | Instruction set | Small and simple | Large and complex |
   | Instruction length | Fixed | Variable |
   | Cycles per instruction | Mostly 1 | Many |
   | Memory access | Only LOAD and STORE | Most instructions can |
   | Registers | Many (32 or more) | Few (8 to 16) |
   | Control unit | Hardwired | Microprogrammed |
   | Pipelining | Easy and efficient | Difficult |
   | Code size | Larger | Smaller |
   | Compiler work | Higher | Lower |
   | Power consumption | Low | Higher |
   | Used in | Mobile, embedded, Apple M-series | Desktop and server x86 |

   - Practical note: the line has blurred. Modern x86 processors decode their CISC instructions internally into RISC-like `micro-operations`, so they are CISC on the outside and RISC on the inside. RISC still wins clearly on power efficiency, which is why every phone uses ARM.

   What is on the chip
   ![A computer's main components — processor, memory and input-output units — connected by the system bus](images/computer-components-gfg.webp)

   *A **microprocessor** is only the CPU: memory, timers and I/O are separate chips on a board around it, which makes the system powerful and expandable. A **microcontroller** puts CPU, RAM, ROM, timers, I/O ports and ADC on **one** chip — less powerful, but cheap, small and low-power, which is why it runs washing machines and not desktops. (Diagram: GeeksforGeeks, "Basic Computer Components".)*

2. **(ক) Microprocessor এবং Microcontroller এর মাঝে দুইটি পার্থক্য লিখুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

Answer: (Answered in English, as required for IT topics.) A `microprocessor` contains only the CPU — the ALU, control unit and registers. A `microcontroller` contains the CPU `plus` memory, I/O ports and timers, all on one chip.

   Two main differences

   1. What is on the chip
   ```
      Microprocessor : CPU only.
                       RAM, ROM, I/O ports and timers must all be added
                       as separate chips on the board.

      Microcontroller: CPU + RAM + ROM/Flash + I/O ports + timers + ADC
                       + serial interfaces, all inside one package.
                       Very few external components are needed.
   ```

   2. Purpose and the resulting design
   ```
      Microprocessor : general purpose. It runs an operating system and any
                       program the user loads, so it needs large memory, a high
                       clock speed and a lot of power.

      Microcontroller: one dedicated embedded task, running a single fixed
                       program. It needs little memory, runs at a low clock speed
                       and consumes very little power, but must respond in
                       real time and predictably.
   ```

   Fuller comparison

   | Point | Microprocessor | Microcontroller |
   |---|---|---|
   | Contents | CPU only | CPU + RAM + ROM + I/O + timers |
   | External parts | Many required | Few or none |
   | System cost | High | Low |
   | Board size | Large | Very small |
   | Power | Watts | Milliwatts |
   | Clock speed | GHz | MHz |
   | Memory | Gigabytes | Kilobytes |
   | Architecture | Von Neumann | Harvard |
   | Real-time response | Not guaranteed | Precise |
   | Runs an OS | Yes — Windows, Linux | Bare metal or an RTOS |
   | Examples | Intel Core i7, AMD Ryzen | 8051, ATmega328, PIC, ARM Cortex-M |
   | Used in | PC, laptop, server | Washing machine, car ECU, IoT device |

   - The simplest way to say it in an exam: a `microprocessor is the brain and needs a body built around it`; a `microcontroller is brain plus body already on one chip`.

3. **Difference between Microprocessor and Microcontroller.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 870 (ET: N/A)]*

Answer: A `microprocessor` contains only the CPU — the ALU, control unit and registers. A `microcontroller` contains the CPU together with memory, I/O ports and timers on the same chip.

    Microprocessor
    - RAM, ROM, I/O ports and timers must all be added as separate chips on the board.
    - General purpose: it runs an operating system and any program loaded into it, so it needs large memory and a high clock speed.
    - Examples: Intel 8085, 8086, Core i7, AMD Ryzen.

    Microcontroller
    - A complete small computer on one chip — CPU, RAM, Flash, I/O ports, timers, ADC and serial interfaces.
    - Built for one dedicated embedded task, running a single fixed program.
    - Examples: Intel 8051, ATmega328, PIC, ARM Cortex-M, ESP32.

    ```
       Microprocessor system              Microcontroller
       +-------+  +-----+  +-----+        +----------------------+
       |  CPU  |--| RAM |--| ROM |        | CPU + RAM + ROM      |
       +-------+  +-----+  +-----+        | + I/O + Timer + ADC  |
           |         |        |           +----------------------+
       +-------+  +-------+                  all on ONE chip
       |  I/O  |  | Timer |
       +-------+  +-------+
    ```

    Difference

    | Point | Microprocessor | Microcontroller |
    |---|---|---|
    | Contents | CPU only | CPU + RAM + ROM + I/O + timers |
    | External components | Many required | Few or none |
    | System cost | High | Low |
    | Board size | Large | Very small |
    | Power consumption | Watts | Milliwatts |
    | Clock speed | GHz | MHz |
    | Memory | Gigabytes | Kilobytes |
    | Architecture | Von Neumann | Harvard |
    | Instruction set | Usually CISC | Usually RISC |
    | Buses | Brought out to pins | Internal |
    | Real-time response | Not guaranteed | Precise and predictable |
    | Operating system | Windows, Linux | Bare metal or an RTOS |
    | Purpose | General purpose | One dedicated task |
    | Used in | PC, laptop, server | Washing machine, car ECU, IoT device |

    - The clearest one-line statement: a `microprocessor is the brain alone and needs a body built around it`; a `microcontroller is brain plus body already on a single chip`.

   Separate chips or one chip
   ![The components of a computer system — CPU, memory and I/O — joined by buses](images/computer-components-gfg.webp)

   *Microprocessor = **CPU alone** (a computer on a board); microcontroller = **a whole computer on a chip**. (Diagram: GeeksforGeeks, "Basic Computer Components".)*

4. **Microcontroller এবং Microprocessor এর মধ্যে Hardware Related পার্থক্য গুলো লিখুন।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1041 (ET: DPI)]*

Answer: (Answered in English, as required for IT topics.) The hardware differences all follow from one fact: a `microprocessor` is only a CPU, while a `microcontroller` has the CPU plus memory, I/O and timers on the same chip.

    1. What is inside the chip
    ```
       Microprocessor : ALU + control unit + registers only

       Microcontroller: ALU + control unit + registers
                        + RAM
                        + ROM / Flash program memory
                        + I/O ports
                        + timers and counters
                        + ADC / DAC
                        + serial interfaces (UART, SPI, I2C)
                        + interrupt controller and watchdog timer
    ```

    2. External components needed
    - A microprocessor system needs separate RAM chips, ROM chips, an I/O interface such as the 8255, a timer such as the 8253 and an address decoder. The board is large and has many chips.
    - A microcontroller usually needs nothing more than a crystal, a few capacitors and a power supply.

    3. Bus structure
    - A microprocessor brings its `address, data and control buses out to the pins`, because it must reach external memory. Many pins are therefore taken up by buses.
    - A microcontroller keeps its buses `inside the chip`, so almost all its pins are available as general-purpose I/O.

    4. Memory architecture
    ```
       Microprocessor : von Neumann - one memory holds both code and data
       Microcontroller: Harvard - separate program and data memory, with
                        separate buses, so an instruction and its data can be
                        fetched in the same cycle
    ```

    5. Memory size
    ```
       Microprocessor : gigabytes of external RAM
       Microcontroller: kilobytes of on-chip RAM (a few hundred bytes to 512 KB)
    ```

    6. Clock speed and power
    ```
       Microprocessor : GHz , watts , needs a heat sink and a fan
       Microcontroller: MHz , milliwatts , no cooling at all, and sleep modes
                        down to microamperes
    ```

    7. Pin count and package
    - A microprocessor has hundreds or thousands of pins in a large LGA or BGA package that must sit in a socket.
    - A microcontroller may have 8 to 100 pins in a small DIP or QFP package soldered straight to the board.

    8. Cost and board size
    ```
       Microprocessor system : expensive, large multi-chip board
       Microcontroller       : a few dollars or less, a board the size of a stamp
    ```

    Summary

    | Hardware point | Microprocessor | Microcontroller |
    |---|---|---|
    | On-chip memory | None | RAM + Flash/ROM |
    | On-chip I/O ports | None | Yes, several |
    | On-chip timers, ADC | None | Yes |
    | Buses | Brought out to pins | Internal |
    | Architecture | Von Neumann | Harvard |
    | External chips needed | Many | Few or none |
    | Pins usable as I/O | Very few | Almost all |
    | Clock | GHz | MHz |
    | Power | Watts | Milliwatts |
    | Cooling | Heat sink and fan | None |
    | Board size | Large | Very small |
    | Cost of the system | High | Low |
    | Examples | Intel Core i7, 8086 | 8051, ATmega328, PIC, ARM Cortex-M |

    - One line for the exam: the microprocessor is `a CPU that needs a system built around it`, and the microcontroller is `a whole system already on one chip`.

5. **Difference between microprocessor and micro-controller.** *[Multiple Ministry Assistant Programmer 2017 compact it 1233 (ET: N/A)]*

Answer: A `microprocessor` contains only the CPU — the ALU, control unit and registers. A `microcontroller` contains the CPU together with memory, I/O ports and timers on the same chip.

    Microprocessor
    - RAM, ROM, I/O ports and timers must all be added as separate chips on the board.
    - General purpose: it runs an operating system and any program loaded into it, so it needs large memory and a high clock speed.
    - Examples: Intel 8085, 8086, Core i7, AMD Ryzen.

    Microcontroller
    - A complete small computer on one chip — CPU, RAM, Flash, I/O ports, timers, ADC and serial interfaces.
    - Built for one dedicated embedded task, running a single fixed program.
    - Examples: Intel 8051, ATmega328, PIC, ARM Cortex-M, ESP32.

    ```
       Microprocessor system              Microcontroller
       +-------+  +-----+  +-----+        +----------------------+
       |  CPU  |--| RAM |--| ROM |        | CPU + RAM + ROM      |
       +-------+  +-----+  +-----+        | + I/O + Timer + ADC  |
           |         |        |           +----------------------+
       +-------+  +-------+                  all on ONE chip
       |  I/O  |  | Timer |
       +-------+  +-------+
    ```

    Difference

    | Point | Microprocessor | Microcontroller |
    |---|---|---|
    | Contents | CPU only | CPU + RAM + ROM + I/O + timers |
    | External components | Many required | Few or none |
    | System cost | High | Low |
    | Board size | Large | Very small |
    | Power consumption | Watts | Milliwatts |
    | Clock speed | GHz | MHz |
    | Memory | Gigabytes | Kilobytes |
    | Architecture | Von Neumann | Harvard |
    | Instruction set | Usually CISC | Usually RISC |
    | Buses | Brought out to pins | Internal |
    | Real-time response | Not guaranteed | Precise and predictable |
    | Operating system | Windows, Linux | Bare metal or an RTOS |
    | Purpose | General purpose | One dedicated task |
    | Used in | PC, laptop, server | Washing machine, car ECU, IoT device |

    - The clearest one-line statement: a `microprocessor is the brain alone and needs a body built around it`; a `microcontroller is brain plus body already on a single chip`.

6. **Differentiate between a microprocessor and a microcontroller.** *[BUET Msc 03.10.2026 compact it 1465 (ET: BUET)]*


   Answer: Both contain a CPU, but a **microprocessor is only the CPU**, while a **microcontroller is a whole small computer on one chip**.

   ```
   MICROPROCESSOR                       MICROCONTROLLER
   +--------------+                     +----------------------------------+
   |     CPU      |                     |  CPU   RAM   ROM/Flash           |
   +--------------+                     |  Timers  I/O ports  ADC          |
      |   |   |                         |  Serial port  Interrupt ctrl     |
      v   v   v                         +----------------------------------+
    RAM ROM I/O   <- all EXTERNAL chips      everything on ONE chip
   ```

| Point | **Microprocessor** | **Microcontroller** |
|---|---|---|
| **Definition** | the **CPU on a single chip** | **CPU + RAM + ROM + I/O + timers** on a single chip |
| Also called | the "brain" of a computer | a "computer on a chip", or an embedded controller |
| **Memory and I/O** | **external** chips are required | **built in** |
| Purpose | **general purpose** — runs any program | **a specific, fixed task** |
| **Architecture** | usually **Von Neumann** (one bus, shared code and data memory) | usually **Harvard** (separate code and data buses, so fetch and execute overlap) |
| **Speed** | high — GHz range | lower — typically MHz |
| **Cost** | higher, and the external chips add more | **lower** — one chip is the whole system |
| **Power** | higher | **very low**; usually has sleep modes |
| Instruction set | large and complex (CISC) | small and simple, often RISC |
| Bit width | 32 or 64 bit | 8, 16 or 32 bit |
| Operating system | normally runs one (Windows, Linux) | usually **bare metal** or a small RTOS |
| Board size | large — needs a motherboard | tiny — often the whole product |
| **Example** | Intel Core i7, AMD Ryzen — in a **laptop** | 8051, AVR, PIC, ARM Cortex-M, ESP32 — in a **washing machine**, a microwave, a car's engine controller |

   The difference that explains all the others
   - A microprocessor is built for **maximum performance on unknown future work**, so it is fast, expensive, power-hungry and needs outside memory.
   - A microcontroller is built for **one known job, cheaply and reliably**, so it trades speed for **integration, low cost and low power**.

   Points to note
   - The Harvard architecture is not a detail: separate instruction and data buses let a microcontroller **fetch the next instruction while executing the current one**, which is why an 8-bit controller at 16 MHz can still meet real-time deadlines.
   - A **Raspberry Pi** uses a microprocessor and boots Linux; an **Arduino** uses a microcontroller and runs one program forever. That pair is the clearest everyday illustration.
   - Modern **SoCs** (System on Chip) blur the line — a phone chip has a powerful CPU *plus* GPU, memory controller and radios on one die.

### Registers & Flag Register (6)

1. **Flag Register কী? Intel 8086 Microprocessor-এর Control Flag গুলোর কাজ লিখুন।** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 697 (ET: DPI)]*

Answer: (Answered in English, as required for IT topics.) A `flag register` is a special register in which each bit is a single-bit indicator that records something about the result of the last operation, or controls how the processor behaves. Later instructions test these bits to make decisions, which is how conditional jumps and loops work.

    The 8086 flag register is `16 bits` wide, of which `9 bits` are used — `6 status flags` and `3 control flags`. The rest are undefined.
    ```
       15 14 13 12 11 10  9  8  7  6  5  4  3  2  1  0
        -  -  -  -  OF DF IF TF SF ZF  - AF  - PF  - CF
                    |  |  |  |
                    |  +--+--+---- control flags
                    +------------- status (overflow)
    ```

    Status flags — set by the ALU after an operation
    ```
       CF (Carry)     : a carry out of, or borrow into, the most significant bit
       PF (Parity)    : 1 if the low byte of the result has an EVEN number of 1s
       AF (Auxiliary) : a carry from bit 3 to bit 4, used in BCD arithmetic
       ZF (Zero)      : 1 if the result is zero
       SF (Sign)      : copies the MSB; 1 means a negative result
       OF (Overflow)  : 1 if a signed result is out of range
    ```

    Control flags — set and cleared by the programmer to control the CPU
    - These three do not report a result; they change how the processor behaves.

    `TF — Trap Flag (bit 8)`
    ```
       TF = 1  ->  the CPU executes ONE instruction and then generates
                   an internal type-1 interrupt (single-step mode)
       TF = 0  ->  normal continuous execution
    ```
    - Purpose: `debugging`. With TF set, a debugger regains control after every single instruction, so the programmer can inspect the registers step by step. This is exactly how a single-step debugger works.
    - It cannot be set by a direct instruction; it is changed by pushing the flags, modifying the bit and popping them back.

    `IF — Interrupt Flag (bit 9)`
    ```
       IF = 1  ->  the CPU RECOGNISES maskable interrupts on the INTR pin
       IF = 0  ->  maskable interrupts are IGNORED

       Instructions :  STI  sets IF = 1     CLI  clears IF = 0
    ```
    - Purpose: to protect a `critical section` of code from being interrupted. A routine that is updating a shared data structure clears IF, finishes the update and sets it again.
    - It has no effect on the `NMI` (non-maskable interrupt) or on software interrupts — those always get through.

    `DF — Direction Flag (bit 10)`
    ```
       DF = 0  ->  string operations move FORWARD; SI and DI are AUTO-INCREMENTED
       DF = 1  ->  string operations move BACKWARD; SI and DI are AUTO-DECREMENTED

       Instructions :  CLD  clears DF = 0     STD  sets DF = 1
    ```
    - Purpose: it controls the direction of the string instructions `MOVS, LODS, STOS, CMPS, SCAS`.
    - It matters when copying `overlapping` memory blocks: copying forward would overwrite bytes that have not yet been read, so the copy is made backward instead.

    Summary of the three control flags

    | Flag | Bit | Set / clear by | Purpose |
    |---|---|---|---|
    | TF (Trap) | 8 | Via the stack | Single-step execution for debugging |
    | IF (Interrupt) | 9 | `STI` / `CLI` | Enable or disable maskable interrupts |
    | DF (Direction) | 10 | `STD` / `CLD` | Direction of string operations |

    - The essential distinction to state: `status flags are set BY the processor to report a result; control flags are set BY the programmer to control the processor.`

   Flag Register কোথায় থাকে
   ![The 8086 architecture with the Execution Unit containing the ALU, the general-purpose registers and the flag register that records the status of each operation](images/8086-architecture-gfg.jpg)

   *8086-এর Flag Register **১৬ বিটের**, যার ৯টি বিট ব্যবহৃত হয় — ৬টি **status flag** (Carry, Parity, Auxiliary, Zero, Sign, Overflow) এবং ৩টি **control flag** (Trap, Interrupt, Direction)। Control flag-গুলো প্রোগ্রামার নিজে সেট করেন প্রসেসরের আচরণ নিয়ন্ত্রণ করতে। (Diagram: GeeksforGeeks, "Architecture of 8086".)*

2. **Explain four type of register.** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 719 (ET: N/A)]*

Answer: A `register` is a very small, very fast storage location inside the CPU, used to hold data, addresses and instructions while they are being processed. Registers are the fastest storage in the whole machine, faster even than cache.

    Four main types

    1. Data registers (general-purpose registers)
    - Hold the operands and the results of arithmetic and logical operations.
    - The `accumulator (AX)` is the principal one: the ALU takes one operand from it and usually places the result back in it.
    - In the 8086 these are `AX, BX, CX, DX`, each of which can be used as two 8-bit halves (AH/AL, BH/BL and so on).
    ```
       AX : accumulator, used in arithmetic and I/O
       BX : base register, holds a base address
       CX : counter, used automatically by loops and string instructions
       DX : data register, holds the high word in multiply and divide
    ```

    2. Address registers
    - Hold memory addresses rather than data.
    ```
       Program Counter (PC) / Instruction Pointer (IP)
            holds the address of the NEXT instruction to be fetched;
            incremented automatically, changed by a jump or a call

       Memory Address Register (MAR)
            holds the address currently placed on the address bus

       Stack Pointer (SP)
            points to the top of the stack, used by PUSH, POP, CALL and RET

       Base Pointer (BP), Source Index (SI), Destination Index (DI)
            used for indexed and based addressing, and by string instructions

       Segment registers (CS, DS, SS, ES in the 8086)
            hold the base of the code, data, stack and extra segments
    ```

    3. Instruction register (IR)
    - Holds the instruction that has just been fetched, while the control unit decodes it. The programmer cannot access it.
    - The `Memory Data Register (MDR)` or Memory Buffer Register works with it, holding the data being read from or written to memory.

    4. Status register (flag register / PSW)
    - Each bit records a fact about the last operation, or controls the processor.
    ```
       Status flags : Z (zero) , C (carry) , S (sign) , O (overflow) ,
                      P (parity) , A (auxiliary carry)

       Control flags: I (interrupt enable) , D (direction) , T (trap)
    ```
    - Conditional jumps test these bits, which is how `if` statements and loops are implemented in machine code.

    Summary

    | Type | Purpose | Examples |
    |---|---|---|
    | Data register | Hold operands and results | AX, BX, CX, DX, accumulator |
    | Address register | Hold memory addresses | PC/IP, MAR, SP, BP, SI, DI |
    | Instruction register | Hold the instruction being decoded | IR, MDR |
    | Status register | Record flags and control the CPU | Flag register, PSW |

    - Why registers matter to speed: a register access takes about `one clock cycle`, an L1 cache hit about 4, and a main-memory access more than 200. That is why compilers work so hard to keep the values a program uses most often in registers.

3. **When does the parity bit occur in the microprocessors? What does it do?** *[SGFL Assistant General Engineer 2021 compact it 937 (ET: BUET)]*

Answer: The `parity bit` (PF) is one of the status flags in the flag register. It reports whether the result of the last operation contains an `even` or an `odd` number of 1 bits.

    When it is set
    - After every `arithmetic or logical` operation performed by the ALU — ADD, SUB, AND, OR, XOR, CMP, INC, DEC and so on. It is not set by data-move instructions such as `MOV`.
    ```
       PF = 1  ->  the result has an EVEN number of 1 bits    (even parity)
       PF = 0  ->  the result has an ODD  number of 1 bits    (odd parity)
    ```
    - In the Intel 8086 and 8085, the parity flag looks only at the `low-order 8 bits` of the result, even when the operation is 16-bit. This is a detail examiners like.

    Examples
    ```
       Result = 0000 0011   ->  two 1s   -> even -> PF = 1
       Result = 0000 0111   ->  three 1s -> odd  -> PF = 0
       Result = 1010 1010   ->  four 1s  -> even -> PF = 1
       Result = 0000 0000   ->  zero 1s  -> even -> PF = 1  (and ZF = 1 too)
    ```

    What it does
    - `Error detection in data communication.` The processor computes the parity of a byte and appends it as a ninth bit before transmitting. The receiver recomputes it; a mismatch means the byte was corrupted in transit. This is the classic use, in serial ports and modems.
    - `Memory error checking.` Parity RAM stores one extra bit per byte, and the memory controller checks it on every read. A parity error signals corrupted memory.
    - `Conditional branching.` The programmer can test it directly:
    ```
       JP  / JPE   jump if parity even  (PF = 1)
       JNP / JPO   jump if parity odd   (PF = 0)
    ```
    - `Counting bits` — used in some algorithms as a fast way to know the parity of a byte without counting manually.

    How it is generated in hardware
    - By XOR-ing all the bits of the result together. An even number of 1s gives 0 from the XOR chain, which is inverted to give PF = 1.
    ```
       D7 --|\
            | ))--+
       D6 --|/    |
                  +--|\
       D5 --|\    |  | ))o--- PF
            | ))--+  |/
       D4 --|/       (chain of XOR gates, then an inverter)
       ...
    ```

    Limitation
    - Parity detects `any odd number` of bit errors but misses an `even` number. If two bits flip, the parity is unchanged and the error goes unnoticed. It also cannot say `which` bit was wrong, so it cannot correct anything.
    - Stronger schemes are used where that matters: `CRC` for communication and `Hamming code` or `ECC` for memory, which can correct a single-bit error and detect a double-bit one.

    - The other status flags for comparison: `ZF` (result is zero), `CF` (carry out of the MSB), `SF` (sign, copies the MSB), `OF` (signed overflow) and `AF` (auxiliary carry, used in BCD arithmetic).

4. **১২. 8086 মাইক্রোপ্রসেসর এর Flag Register কত বিটের?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 942 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The flag register of the Intel 8086 is `16 bits` wide.

    - Of those 16 bits, only `9` are actually used — `6 status flags` and `3 control flags`. The remaining 7 bits are undefined and reserved.
    ```
       Bit  15 14 13 12 11 10  9  8  7  6  5  4  3  2  1  0
             -  -  -  -  OF DF IF TF SF ZF  - AF  - PF  - CF
    ```

    Status flags — set by the ALU to report the result
    ```
       CF (bit 0)  Carry     : a carry out of, or borrow into, the MSB
       PF (bit 2)  Parity    : 1 if the low byte has an EVEN number of 1s
       AF (bit 4)  Auxiliary : carry from bit 3 to bit 4, used in BCD arithmetic
       ZF (bit 6)  Zero      : 1 if the result is zero
       SF (bit 7)  Sign      : copies the MSB; 1 means negative
       OF (bit 11) Overflow  : 1 if a signed result is out of range
    ```

    Control flags — set by the programmer to control the CPU
    ```
       TF (bit 8)  Trap      : 1 puts the CPU in single-step mode, for debugging
       IF (bit 9)  Interrupt : 1 enables maskable interrupts (STI / CLI)
       DF (bit 10) Direction : 0 = forward, 1 = backward for string instructions
                               (CLD / STD)
    ```

    - The register is also called the `PSW` (Program Status Word). It is saved on the stack by `PUSHF` and restored by `POPF`, and it is pushed automatically whenever an interrupt occurs, so the flags survive the interrupt service routine.
    - For comparison, the `8085` has an 8-bit flag register with only 5 flags: S, Z, AC, P and CY.

5. **What is Register? Write down the name of 5 CPU Register.** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1018 (ET: N/A)]*

Answer: A `register` is a very small, very fast storage location inside the CPU, used to hold data, addresses and instructions while they are being processed. A register access takes about one clock cycle, against hundreds for main memory, which is why registers exist at all.

    Names of five CPU registers

    1. Program Counter (PC), also called the Instruction Pointer (IP)
    - Holds the `address of the next instruction` to be fetched.
    - It is incremented automatically after each fetch, and loaded with a new value by a jump, branch, call or interrupt.

    2. Instruction Register (IR)
    - Holds the `instruction that has just been fetched`, while the control unit decodes it.
    - Not accessible to the programmer; it is used only inside the fetch-decode cycle.

    3. Accumulator (AC / AX)
    - The main `working register` for the ALU. One operand is usually taken from it and the result is usually placed back in it.
    - Used heavily in arithmetic, logic and I/O operations.

    4. Memory Address Register (MAR) and Memory Data Register (MDR)
    - `MAR` holds the address currently placed on the address bus.
    - `MDR` (also called the Memory Buffer Register) holds the data being read from or written to that address.
    - Together they are the CPU's interface to memory.

    5. Flag Register (Status register / PSW)
    - Each bit records a fact about the last operation, or controls the processor.
    ```
       Status : Z (zero) , C (carry) , S (sign) , O (overflow) ,
                P (parity) , A (auxiliary carry)
       Control: I (interrupt enable) , D (direction) , T (trap)
    ```
    - Conditional jumps test these bits, which is how `if` statements and loops are implemented in machine code.

    Others worth naming
    ```
       Stack Pointer (SP)     : points to the top of the stack, used by
                                PUSH, POP, CALL and RET
       Base Pointer (BP)      : points to the current stack frame
       General-purpose (BX, CX, DX) : hold operands, counters and addresses
       Index registers (SI, DI)     : used by string and array operations
       Segment registers (CS, DS, SS, ES) : segment base addresses in the 8086
    ```

    Classification

    | Type | Purpose | Examples |
    |---|---|---|
    | Data register | Hold operands and results | Accumulator, AX, BX, CX, DX |
    | Address register | Hold memory addresses | PC, MAR, SP, BP, SI, DI |
    | Instruction register | Hold the current instruction | IR |
    | Status register | Record flags | Flag register, PSW |

    - Why they matter to performance: register access is roughly `200 times` faster than a main-memory access, which is why a compiler's most important optimisation is keeping the values a program uses most often in registers rather than in memory.

6. **In an arithmetic operation the result has even number of 1s and for another operation the result is zero. Now write the the present status of the flag register.** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1120-1121 (ET: BUET)]*

Answer: The question describes `two separate operations`, so the flags must be read for each. The flag register concerned is the 8085/8086 status set.
    ```
       Z  (Zero)     = 1 if the result is zero
       P  (Parity)   = 1 if the result has an EVEN number of 1 bits
       S  (Sign)     = 1 if the result is negative (MSB = 1)
       CY (Carry)    = 1 if a carry came out of the MSB
       AC (Auxiliary): carry from bit 3 to bit 4
       OV (Overflow) : signed overflow
    ```

    Operation 1 — the result has an even number of 1s
    ```
       Parity flag  P  = 1        even number of 1s -> parity EVEN -> PF = 1

       Zero flag    Z  = 0        the result is non-zero (it contains some 1s)
       Sign flag    S  = depends on the MSB of that result
       Carry flag   CY = depends on the operation
    ```
    - Example: result `0000 0011` has two 1s.
    ```
       P = 1  ,  Z = 0  ,  S = 0
    ```

    Operation 2 — the result is zero
    ```
       Result = 0000 0000

       Zero flag    Z  = 1        the result is zero
       Parity flag  P  = 1        zero has NO 1 bits, and 0 counts as EVEN
       Sign flag    S  = 0        MSB is 0, so the result is positive
       Carry flag   CY = 0        (unless the operation itself produced a carry,
                                   for example FFH + 01H = 00H with CY = 1)
       Auxiliary AC = 0
    ```

    Combined status

    | Flag | Operation 1 (even number of 1s) | Operation 2 (result is zero) |
    |---|---|---|
    | Z (Zero) | 0 | `1` |
    | P (Parity) | `1` | `1` |
    | S (Sign) | 0 (assuming a positive result) | 0 |
    | CY (Carry) | 0 | 0 |
    | AC (Auxiliary) | 0 | 0 |

    Flag register content for operation 2, in the 8085 layout
    ```
       Bit  7  6  5  4  3  2  1  0
            S  Z  -  AC -  P  -  CY
            0  1  0  0  0  1  0  0     = 44H
    ```

    Points worth stating
    - A zero result always sets `both Z and P`, because zero contains no 1 bits and zero is an even count. This is the key observation the question is testing.
    - The carry flag is the one exception that can still be 1 with a zero result: `FFH + 01H = 00H` sets `Z = 1` and `CY = 1` together.
    - These flags are what conditional jumps test — `JZ` (jump if zero), `JNZ`, `JPE` (jump if parity even), `JPO`, `JC`, `JNC` — which is how loops and `if` statements are built in machine code.

### CPU, ALU & Control Unit (5)

1. **ALU কী? এর কার্যপদ্ধতি চিত্রসহ বর্ণনা করুন।** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 405 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The `Arithmetic Logic Unit (ALU)` is the part of the CPU that actually performs all the arithmetic and logical operations. Every calculation a computer makes happens here.

   Operations it performs
   ```
   Arithmetic : ADD, SUB, MUL, DIV, INC, DEC, negate
   Logical    : AND, OR, NOT, XOR
   Comparison : equal, greater than, less than
   Shift      : left shift, right shift, rotate
   ```

   Block diagram
   ```
                 Operand A            Operand B
                     |                    |
                     v                    v
             +---------------------------------+
             |                                 |
      Opcode |             A L U               |
      ------>|   (adder, logic unit, shifter)  |
      from   |                                 |
      control+---------------------------------+
      unit          |                  |
                    v                  v
                 Result            Status flags
                (to accumulator     Z  C  S  O  P
                 or register)
   ```

   ```
   Data flow into and out of the ALU

     Register A ----+
                    |            opcode / control signals
     Register B ----+--> [ A L U ] <---------------------- Control Unit
                           |    |
                           |    +--> Flag register   Z  C  S  O  P
                           v
                    Result to the accumulator / a register
   ```

   How it works, step by step
   ```
      1. The control unit decodes the instruction and sends an OPCODE
         (the function-select lines) to the ALU.

      2. The two operands are placed on the ALU's input lines, usually from
         the accumulator and a general-purpose register or from memory.

      3. Inside the ALU, every unit computes at once - the adder, the logic
         unit and the shifter. A multiplexer selects the one the opcode asks for.

      4. The result appears at the output and is written back to the
         accumulator or a destination register.

      5. The status FLAGS are set from the result :

            Z (Zero)     = 1 if the result is 0
            C (Carry)    = 1 if a carry came out of the MSB
            S (Sign)     = 1 if the result is negative (MSB = 1)
            O (Overflow) = 1 if the signed result is out of range
            P (Parity)   = 1 if the result has an even number of 1s

      6. The next instruction can test those flags to make a decision,
         which is how conditional jumps and loops work.
   ```

   Worked example — the instruction `ADD A, B` with A = 5 and B = 3
   ```
      Opcode  -> ALU is told to add
      Inputs  -> 0000 0101  and  0000 0011
      Adder   -> 0000 1000  = 8
      Result  -> written back into the accumulator
      Flags   -> Z = 0 , C = 0 , S = 0 , O = 0 , P = 0 (one 1 bit, odd)
   ```

   Internal structure
   - The ALU is built from `combinational logic`: an adder-subtractor made from full adders, a logic unit made from gate arrays, and a barrel shifter, with a multiplexer choosing the output.
   - Subtraction reuses the same adder: `A - B = A + (2's complement of B)`, which is why no separate subtractor circuit is needed.

   - Points to note: the ALU has no memory of its own — it is purely combinational, and all values come from and return to registers. Modern processors contain several ALUs plus a separate `Floating Point Unit (FPU)`, so more than one operation can be executed per clock cycle.

   ALU কোথায় বসে
   ![A CPU block diagram with the arithmetic logic unit receiving operands from registers, performing the operation selected by the control unit, and writing the result back with status flags](images/von-neumann-gfg.webp)

   *ALU রেজিস্টার থেকে দুটি অপারেন্ড নেয়, Control Unit-এর নির্দেশ অনুযায়ী যোগ-বিয়োগ বা AND/OR/NOT চালায়, ফলাফল রেজিস্টারে ফেরত পাঠায় এবং **flag register**-এ Zero, Carry, Sign, Overflow-এর মতো অবস্থাসূচক বিট বসিয়ে দেয়। (Diagram: GeeksforGeeks, "Von Neumann Architecture".)*

2. **CPU এর অর্থ কি? এর কয়টি অংশ ও কি কি?** *[BPSC Computer Operator 2021 compact it 780 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) `CPU` stands for `Central Processing Unit`. It is the part of the computer that carries out the instructions of a program — fetching them from memory, decoding them and executing them. It is called the `brain` of the computer.

    It has `three` main parts.

    1. Arithmetic Logic Unit (ALU)
    - Performs all the calculations and comparisons.
    ```
       Arithmetic : ADD, SUB, MUL, DIV, INC, DEC
       Logical    : AND, OR, NOT, XOR
       Comparison : equal, greater than, less than
       Shift      : left, right, rotate
    ```
    - It also sets the `flags` — zero, carry, sign, overflow, parity — which later instructions test.

    2. Control Unit (CU)
    - Directs everything else. It does no computing itself.
    ```
       Fetches the instruction from memory
       Decodes it to find out what is required
       Generates the timing and control signals for the ALU, registers,
           memory and I/O
       Controls the flow of data along the buses
       Handles interrupts
    ```
    - It is the `traffic controller` of the CPU, keeping every unit in step with the clock.

    3. Registers (memory unit of the CPU)
    - Very fast internal storage holding the data and addresses currently in use.
    ```
       Program Counter (PC)      : address of the next instruction
       Instruction Register (IR) : the instruction being decoded
       Accumulator (AC)          : holds ALU operands and results
       MAR / MDR                 : memory address and data buffers
       General-purpose registers : AX, BX, CX, DX
       Flag register             : status bits
    ```

    Block diagram
    ```
         +----------------------------------------------+
         |                    C P U                     |
         |                                              |
         |   +-----------+          +---------------+   |
         |   |    ALU    |<-------->|   Registers   |   |
         |   +-----------+          +---------------+   |
         |          ^                       ^           |
         |          |                       |           |
         |   +------+-----------------------+------+    |
         |   |         Control Unit                |    |
         |   +-------------------------------------+    |
         +--------------------|-------------------------+
                              |
           Address bus  ------+------  Data bus  ------  Control bus
                              |
                      Memory  and  I/O devices
    ```

    How they work together — the instruction cycle
    ```
       1. FETCH   : the CU uses the PC to read the next instruction into the IR
       2. DECODE  : the CU works out what the instruction means
       3. EXECUTE : the CU tells the ALU to operate on data held in registers
       4. STORE   : the result is written back to a register or to memory
       ... then the PC advances and the cycle repeats
    ```

    - Some textbooks count only `two` parts — the ALU and the control unit — treating the registers as belonging to the memory unit. Both answers are accepted; stating all three is safer, as long as the reason is given.

   CPU-এর ভেতরে কী আছে
   ![The internal organisation of a CPU showing the control unit, the arithmetic logic unit and the register set, connected to memory and input-output units by the system bus](images/von-neumann-gfg.webp)

   *CPU-এর তিনটি অংশ — **ALU** (গাণিতিক ও যৌক্তিক কাজ), **Control Unit** (নির্দেশ ডিকোড করে বাকি সব অংশকে সংকেত দেয়), আর **Register set** (কাজ চলাকালীন সবচেয়ে দ্রুত অস্থায়ী সংরক্ষণ)। (Diagram: GeeksforGeeks, "Von Neumann Architecture".)*

3. **Central Processing Unit (CPU) -এর প্রধান কাজ কী? একটি চিত্রের সাহায্যে CPU-এর বিভিন্ন অংশ বর্ণনা করুন?** *[41th BCS 2021 compact it 884 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Main function of the CPU
    - The `Central Processing Unit` executes the instructions of a program. It repeatedly `fetches` an instruction from memory, `decodes` it, `executes` it and `stores` the result — the instruction cycle.
    ```
       FETCH  ->  DECODE  ->  EXECUTE  ->  STORE   , repeated continuously
    ```
    - In doing so it performs all the arithmetic and logic, controls the flow of data between memory and I/O, generates the timing signals for the whole machine, and handles interrupts.

    The parts of the CPU

    1. Arithmetic Logic Unit (ALU)
    ```
       Arithmetic : ADD, SUB, MUL, DIV, INC, DEC
       Logical    : AND, OR, NOT, XOR
       Comparison and shift operations
    ```
    - It also sets the `flags` — zero, carry, sign, overflow, parity — which later instructions test to make decisions.

    2. Control Unit (CU)
    - The director of the CPU. It performs no calculation itself.
    ```
       Fetches each instruction using the program counter
       Decodes it into the operation and the operands required
       Issues timing and control signals to the ALU, registers, memory and I/O
       Controls the address, data and control buses
       Handles interrupts
    ```

    3. Registers
    - The fastest storage in the machine, holding what is being worked on right now.
    ```
       Program Counter (PC)      : address of the next instruction
       Instruction Register (IR) : the instruction being decoded
       Accumulator (AC)          : working register for the ALU
       MAR / MDR                 : memory address and data buffers
       General-purpose registers : AX, BX, CX, DX
       Flag register             : status and control bits
    ```

    4. Cache (in modern CPUs)
    - Small very fast memory on the chip, holding recently used instructions and data so the CPU need not wait for main memory.

    Diagram
    ```
         +-------------------------------------------------+
         |                     C P U                       |
         |                                                 |
         |   +-----------+          +---------------+      |
         |   |    ALU    |<-------->|   Registers   |      |
         |   +-----------+          +---------------+      |
         |         ^                        ^              |
         |         |                        |              |
         |   +-----+------------------------+----------+   |
         |   |            Control Unit                 |   |
         |   +-----------------------------------------+   |
         +---------------------|---------------------------+
                               |
         Address bus  ---------+------- Data bus ------- Control bus
                               |
                  +------------+------------+
                  |                         |
              Main memory              I/O devices
    ```

    ```
    How the parts cooperate inside the CPU

        Main memory
             |  instruction fetched
             v
      +---------------+   control signals   +---------+
      | CONTROL UNIT  |-------------------->|   ALU   |
      +---------------+                     +---------+
             |                                 ^    |
             | control                   data  |    | result
             v                                 |    v
      +------------------------------------------------+
      |                   REGISTERS                     |
      +------------------------------------------------+
             ^                                      |
             |  data read                           |  data written
             +------------ Main memory  <-----------+
    ```

    How the parts cooperate
    ```
       1. The CU reads the address in the PC and fetches the instruction into the IR.
       2. The CU decodes it and identifies the operands.
       3. The operands are loaded into registers, from memory if necessary.
       4. The CU signals the ALU, which performs the operation.
       5. The result goes back to a register or to memory, and the flags are set.
       6. The PC advances, and the cycle repeats.
    ```

    - Performance depends on `clock speed x instructions per cycle x number of cores`, and on how well the cache keeps the ALU supplied with data.

   CPU-এর কাজের চিত্র
   ![A CPU block diagram with control unit, ALU, registers and the buses linking them to memory and I/O](images/von-neumann-gfg.webp)

   *CPU-এর মূল কাজ **Fetch → Decode → Execute → Store** — মেমরি থেকে নির্দেশ আনা, তার অর্থ বোঝা, কাজটি সম্পাদন করা এবং ফল সংরক্ষণ করা। এই চক্রটিই প্রতি সেকেন্ডে কোটি কোটিবার ঘোরে। (Diagram: GeeksforGeeks, "Von Neumann Architecture".)*

4. **Explain the functions of ALU and Control Unit of a Computer.** *[Multiple Ministry Assistant Programmer 2017 compact it 1229 (ET: N/A)]*

Answer: The `ALU` and the `control unit` are the two working parts of the CPU — the ALU does the computing, the control unit decides what is computed and when.

    ALU functions
    - Arithmetic (add, subtract, multiply, divide, inc/dec — subtraction reuses the adder via 2's complement), logical (AND/OR/NOT/XOR for masking/testing bits), comparison (via subtraction and flag checks), shift/rotate (also multiplies/divides by powers of two), and setting the status flags (`Z, C, S, O, P, A`).
    - Purely `combinational` — stores nothing; operands come from registers, results go straight back.
    ```
          Operand A        Operand B
              |                |
              v                v
          +----------------------------+
          |            ALU             |<--- opcode from the control unit
          +----------------------------+
              |                |
              v                v
            Result          Flags
    ```

    Control Unit functions
    - Fetch (read the next instruction via the PC into the IR), decode (interpret the opcode/operands/addressing mode), generate control signals (enable/select/timing pulses for ALU, registers, memory, I/O), sequence/time everything with the clock, control data flow on the buses, control program flow (jumps/branches/calls via the PC), and handle interrupts (save state, run the ISR, restore).
    - Performs `no calculation of its own` — it is the traffic controller of the CPU, built either `hardwired` (fast, fixed logic — RISC) or `microprogrammed` (flexible, control-memory microinstructions — CISC).

    How they work together
    ```
       1. CU fetches the instruction  ADD A, B
       2. CU decodes it and sees that an addition is required
       3. CU tells the registers to place A and B on the ALU inputs
       4. CU sends the ADD opcode to the ALU
       5. ALU computes the sum and sets the flags
       6. CU tells the accumulator to latch the result
       7. CU advances the program counter and repeats
    ```

    | Point | ALU | Control Unit |
    |---|---|---|
    | Role | Performs the operation | Directs the operation |
    | Type of circuit | Combinational | Sequential |
    | Input | Two operands and an opcode | The instruction from the IR |
    | Output | Result and flags | Control and timing signals |
    | Does calculation | Yes | No |

    - Together with the `registers`, these two make up the CPU. The ALU is the workshop, the control unit is the supervisor, and the registers are the workbench.

   The two units at work
   ![A CPU showing the control unit directing the flow of data and the ALU performing arithmetic and logic operations on values held in registers](images/von-neumann-gfg.webp)

   *The **control unit** does not compute anything — it fetches, decodes and issues control signals. The **ALU** computes but decides nothing. Together with the registers they form the processor. (Diagram: GeeksforGeeks, "Von Neumann Architecture".)*

5. **a) Describe the central processing parts of a computer with a diagram.** *[Ministry of Finance Programmer 2013 compact it 1270 (ET: N/A)]*

Answer: The `central processing unit (CPU)` executes the instructions of a program. It has three parts: the `arithmetic logic unit`, the `control unit` and the `registers`.

    Diagram
    ```
         +----------------------------------------------------+
         |                       C P U                        |
         |                                                    |
         |   +-------------+            +----------------+    |
         |   |     ALU     |<---------->|   Registers    |    |
         |   |             |            |  PC  IR  AC    |    |
         |   | + - x /     |            |  MAR MDR SP    |    |
         |   | AND OR NOT  |            |  Flags         |    |
         |   +-------------+            +----------------+    |
         |          ^                           ^             |
         |          |   control signals         |             |
         |   +------+---------------------------+---------+   |
         |   |            CONTROL UNIT                    |   |
         |   |   (fetch, decode, sequence, timing)        |   |
         |   +--------------------------------------------+   |
         |                        ^                           |
         |                     Clock                          |
         +------------------------|---------------------------+
                                  |
           Address bus  ----------+-------- Data bus -------- Control bus
                                  |
                  +---------------+---------------+
                  |                               |
            Main memory                      I/O devices
    ```

    ```
    The CPU and what it talks to

        Main memory  ----- instruction ----->  +----------------+
                                               | CONTROL UNIT   |
             ^                                 +----------------+
             |                                   |     |      |
             | data                      control |     |      | control
             |                                   v     v      v
             |                           +---------+ +------+ +-----+
             |                           |   ALU   | | REGS | | I/O |
             |                           +---------+ +------+ +-----+
             |                                ^  |      ^
             |                           data |  | result|
             |                                +--+-------+
             +------------------- data -----------+
    ```

    1. Arithmetic Logic Unit (ALU)
    - Performs every calculation and comparison in the machine.
    ```
       Arithmetic : ADD, SUB, MUL, DIV, INC, DEC
       Logical    : AND, OR, NOT, XOR
       Comparison and shift operations
    ```
    - It sets the `flags` — zero, carry, sign, overflow, parity — which later instructions test.
    - It is purely combinational; it stores nothing, so all operands come from and return to registers.

    2. Control Unit (CU)
    - Directs everything else but computes nothing itself.
    ```
       Fetches the instruction pointed to by the program counter
       Decodes it to find the operation and the operands
       Generates the timing and control signals for the ALU, registers,
           memory and I/O
       Controls the buses and handles interrupts
    ```

    3. Registers
    - The fastest storage in the machine, holding what is being worked on now.
    ```
       Program Counter (PC)      : address of the next instruction
       Instruction Register (IR) : the instruction being decoded
       Accumulator (AC)          : working register for the ALU
       MAR / MDR                 : memory address and data buffers
       Stack Pointer (SP)        : top of the stack
       Flag register             : status and control bits
    ```

    4. Cache (in a modern CPU)
    - Small very fast memory on the chip. An L1 hit takes about 4 cycles against more than 200 for main memory, so it keeps the ALU supplied with data.

    The instruction cycle — how the parts cooperate
    ```
       FETCH   : the CU reads the address in the PC and loads the instruction
                 at that address into the IR; the PC is incremented
       DECODE  : the CU interprets the opcode and identifies the operands
       EXECUTE : operands are loaded into registers and the ALU performs
                 the operation; the flags are set
       STORE   : the result is written back to a register or to memory
       ... and the cycle repeats, billions of times per second
    ```

    - CPU performance depends on `clock speed x instructions per cycle x number of cores`, and on how well the cache hides the latency of main memory.

   The central processing parts
   ![The von Neumann organisation: a CPU containing a control unit, ALU and registers, connected by buses to a single memory holding both instructions and data, plus input and output units](images/von-neumann-gfg.webp)

   *Note what the diagram implies: instructions and data share **one** memory and **one** bus, which is why the processor can starve waiting for memory — the von Neumann bottleneck. (Diagram: GeeksforGeeks, "Von Neumann Architecture".)*

### Microprocessor Definition & Functions (4)

1. **ছোট প্রসেসরের (Microprocessor) কাজ এক নজরে এবং কী কী?** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) A `microprocessor` is a single integrated circuit that contains the entire central processing unit of a computer — the ALU, the control unit and the registers. It fetches instructions from memory, decodes them and executes them.

   Main functions
   - `Fetch` — read the next instruction from memory, using the address held in the program counter.
   - `Decode` — work out what the instruction means and which units are needed.
   - `Execute` — perform the operation, then store the result.
   - `Write back / store` — put the result into a register or into memory.
   ```
      Fetch -> Decode -> Execute -> Store , repeated for every instruction.
      This is the INSTRUCTION CYCLE (also called the machine cycle).
   ```

   Detailed functions
   - `Arithmetic operations` — addition, subtraction, multiplication, division, increment, decrement, performed by the ALU.
   - `Logical operations` — AND, OR, NOT, XOR, and comparison, also in the ALU.
   - `Data transfer` — moving data between registers, memory and I/O devices.
   - `Control and timing` — the control unit generates the signals that tell every other part when to act, all synchronised to the clock.
   - `Program flow control` — jumps, branches, loops, procedure calls and returns, by changing the program counter.
   - `Interrupt handling` — suspending the current program to service an urgent event, then resuming it exactly where it left off.
   - `Bus control` — driving the address bus, data bus and control bus to reach memory and peripherals.
   - `Status reporting` — setting the flags (zero, carry, sign, overflow, parity) that later instructions test.
   - `I/O coordination` — reading from and writing to peripherals, and granting the bus to a DMA controller when a fast device needs it.

   Main parts
   ```
           +---------------------------------------+
           |            MICROPROCESSOR             |
           |                                       |
           |   +----------+     +-------------+    |
           |   |   ALU    |     |  Registers  |    |
           |   +----------+     +-------------+    |
           |            \        /                 |
           |          +--------------+             |
           |          | Control Unit |             |
           |          +--------------+             |
           +---------------|-----------------------+
                           |
           Address bus  ---+---  Data bus  ---  Control bus
                           |
                     Memory and I/O
   ```

   - `ALU` does the arithmetic and logic. `Registers` hold data and addresses temporarily — PC, IR, accumulator, MAR, MDR, flags. `Control unit` decodes instructions and issues timing signals.
   - Examples: Intel 8085, 8086, Pentium, Core i7; AMD Ryzen; ARM Cortex.

2. **What is Microprocessor?** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*

Answer: A `microprocessor` is a single integrated circuit that contains the complete central processing unit of a computer — the arithmetic logic unit, the control unit and the registers. It fetches instructions from memory, decodes them and executes them, and it is often called the `brain` of the computer.

    - The first one was the `Intel 4004` (1971), a 4-bit chip. Modern examples are the Intel Core i7, AMD Ryzen and the ARM Cortex family.

    Main parts
    ```
            +---------------------------------------+
            |            MICROPROCESSOR             |
            |                                       |
            |   +----------+     +-------------+    |
            |   |   ALU    |     |  Registers  |    |
            |   +----------+     +-------------+    |
            |            \        /                 |
            |          +--------------+             |
            |          | Control Unit |             |
            |          +--------------+             |
            +---------------|-----------------------+
                            |
            Address bus  ---+---  Data bus  ---  Control bus
    ```
    - `ALU` — performs arithmetic (add, subtract, multiply, divide) and logic (AND, OR, NOT, XOR, compare).
    - `Control unit` — decodes each instruction and generates the timing and control signals that make every other part act at the right moment.
    - `Registers` — very fast internal storage: program counter, instruction register, accumulator, general-purpose registers and the flag register.

    How it works — the instruction cycle
    ```
       FETCH   : read the instruction at the address in the program counter
       DECODE  : work out what it means
       EXECUTE : perform the operation
       STORE   : write the result back

       ... and repeat, millions of times per second.
    ```

    Characteristics that describe a microprocessor
    ```
       Word size   : 8, 16, 32 or 64 bits - how much data it handles at once
       Clock speed : in MHz or GHz - how many cycles per second
       Address bus width : decides how much memory it can address
       Instruction set   : RISC or CISC
       Number of cores   : how many independent execution units
       Cache size        : the fast memory built into the chip
    ```

    - It is `general purpose`: it runs an operating system and any program loaded into it, which is why RAM, ROM and I/O chips must be added around it. A `microcontroller`, by contrast, has all of those already on the same chip and runs one fixed embedded program.

3. **Microprocessor কি? এর আবিষ্কারে তথ্য ও যোগাযোগ প্রযুক্তিতে কি ধরনের অগ্রগতি সাধিত হয়েছে ব্যাখ্যা করুন।** *[DMLC Assistant Teacher (ICT) 2021 compact it 827 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) What a microprocessor is
    - A `microprocessor` is a single integrated circuit containing the complete CPU — ALU, control unit and registers — that fetches, decodes and executes instructions.
    - The first was the `Intel 4004` (1971): a 4-bit chip with 2,300 transistors at 740 kHz; a modern processor has tens of billions of transistors at several GHz.
    ```
       ALU           : arithmetic and logic operations
       Control unit  : decodes instructions, generates timing signals
       Registers     : PC, IR, accumulator, flags, general purpose
    ```

    Advances it brought to ICT
    - Miniaturisation and the PC: putting the whole CPU on one chip moved computing from room-sized institutional machines to every desk and home.
    - Falling cost, rising power: Moore's law (transistors doubling roughly every 2 years) made computing cheap enough for ordinary people — the single biggest driver of ICT's spread.
    - Telecom and the Internet: routers, switches, modems and digital exchanges are all microprocessor-based, making packet switching and the Internet practical.
    - Mobile and embedded computing: a smartphone is a microprocessor with a radio (mobile banking, bKash/Nagad, video calling); microcontrollers now run washing machines, cars, medical devices and industrial plants — most processors made today go into embedded systems, not PCs.
    - Automation, new services and AI: PLCs, CNC and robots raised manufacturing productivity; e-governance, online banking, e-commerce and telemedicine emerged; in Bangladesh this underpins Digital Bangladesh (NID, e-passport, mobile financial services); modern processors/GPUs also made machine learning and big data practical.

    Cost of the advance
    - New risks: cybercrime, privacy loss, the digital divide, e-waste, and dependence on foreign chip supply chains.

    - Summary: the microprocessor turned computing from a rare institutional resource into a cheap component usable anywhere — the PC, the Internet, mobile phones, embedded automation and AI all followed from that one change.

4. **What is Microprocessor? Explain basic component of Microprocessor.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 868-869 (ET: N/A)]*

Answer: A `microprocessor` is a single integrated circuit containing the complete central processing unit of a computer — the arithmetic logic unit, the control unit and the registers. It fetches instructions from memory, decodes them and executes them, and it is often called the brain of the computer.

    Basic components

    1. Arithmetic Logic Unit (ALU)
    - Performs every calculation and comparison.
    ```
       Arithmetic : ADD, SUB, MUL, DIV, INC, DEC
       Logical    : AND, OR, NOT, XOR
       Comparison and shift operations
    ```
    - It is purely combinational — it holds nothing itself; operands come from registers and results go back to them.
    - It also produces the `flags` (zero, carry, sign, overflow, parity) that later instructions test.

    2. Control Unit (CU)
    - Directs every other part but computes nothing itself.
    ```
       Fetches the instruction pointed to by the program counter
       Decodes it to determine the operation and the operands
       Generates the timing and control signals for the ALU, the registers,
           memory and I/O
       Manages the buses and handles interrupts
    ```
    - It may be `hardwired` (fast, used in RISC) or `microprogrammed` (flexible, used in CISC).

    3. Registers
    - Very fast internal storage — one clock cycle to access, against hundreds for main memory.
    ```
       Program Counter (PC)      : address of the next instruction
       Instruction Register (IR) : the instruction currently being decoded
       Accumulator (AC)          : main working register for the ALU
       MAR / MDR                 : memory address and data buffers
       General-purpose registers : AX, BX, CX, DX
       Stack Pointer (SP)        : top of the stack
       Flag register             : status and control bits
    ```

    4. Buses (the internal and external interconnect)
    ```
       Address bus : unidirectional, carries the location
       Data bus    : bidirectional, carries the information
       Control bus : carries read, write, clock, interrupt and reset signals
    ```

    5. Clock and timing circuit
    - Supplies the pulse that synchronises every operation. Its frequency, in GHz, is the clock speed.

    6. Instruction decoder
    - Part of the control unit; translates the opcode into the specific set of control signals needed.

    7. Cache memory (in modern processors)
    - Small, very fast memory built onto the chip, holding recently used instructions and data so the CPU is not forced to wait for main memory.

    Block diagram
    ```
         +-------------------------------------------------+
         |                 MICROPROCESSOR                  |
         |                                                 |
         |  +----------+   +-------------+   +----------+  |
         |  |   ALU    |<->|  Registers  |<->|  Cache   |  |
         |  +----------+   +-------------+   +----------+  |
         |        ^               ^                        |
         |        |               |                        |
         |  +-----+---------------+---------------------+  |
         |  |  Control Unit  +  Instruction Decoder     |  |
         |  +--------------------------------------------+ |
         |                     ^                           |
         |                  Clock                          |
         +---------------------|---------------------------+
                               |
         Address bus  ---------+------- Data bus ------- Control bus
                               |
                        Memory and I/O devices
    ```

    Working — the instruction cycle
    ```
       FETCH   : the CU uses the PC to read the next instruction into the IR
       DECODE  : the instruction decoder works out what is required
       EXECUTE : the ALU performs the operation on register data
       STORE   : the result is written back, and the PC advances
    ```

    - Characteristics used to describe a microprocessor: `word size` (8, 16, 32, 64 bits), `clock speed`, `address bus width`, `instruction set` (RISC or CISC), `number of cores` and `cache size`.

   The components inside
   ![A microprocessor's internal blocks: the arithmetic logic unit, the control unit and the register array, linked to the address, data and control buses](images/von-neumann-gfg.webp)

   *A microprocessor is the whole CPU on one chip: **ALU + control unit + registers**, talking to the outside world through the **address bus** (where), the **data bus** (what) and the **control bus** (read or write). (Diagram: GeeksforGeeks, "Von Neumann Architecture".)*

### Bus Architecture (System/Data/USB) (4)

1. **Maximum three word complete this below section:** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 431 (ET: BUET)]*

| Question | Answer |
|---|---|
| (a) Which bus transfers data between data and I/O Data Bus devices? | Data Bus |
| (b) Which register contains the address of next instructions? | Program counter |
| (c) Which register does the arithmetic and logical operation? | Arithmetic Logic Unit (ALU) |
| (d) Which system connects the hardware and software? | Operating System(OS) |
| (e) Microprocessor and other peripherals are interfaced Microcontroller, with which board? | Microcontrollers, Motherboard |

   Answer: (a) Which bus transfers data between the CPU and I/O devices?
   ```
      Data Bus
   ```
   - It is `bidirectional` and carries the actual information. Its width — 8, 16, 32 or 64 lines — defines the word size of the processor.
   - The other two system buses are the `address bus` (unidirectional, carries the location) and the `control bus` (carries read, write, interrupt and clock signals).

   (b) Which register contains the address of the next instruction?
   ```
      Program Counter (PC)
   ```
   - Also called the `Instruction Pointer (IP)` in the Intel 8086 family.
   - It is incremented automatically after each fetch, and it is loaded with a new value by a jump, branch, call or interrupt.

   (c) Which unit does the arithmetic and logical operations?
   ```
      Arithmetic Logic Unit (ALU)
   ```
   - It performs `arithmetic` — add, subtract, multiply, divide, increment, decrement — and `logic` — AND, OR, NOT, XOR, compare and shift.
   - It also sets the `flags` (zero, carry, sign, overflow, parity) that later instructions test.

   (d) Which system connects the hardware and the software?
   ```
      Operating System (OS)
   ```
   - The OS is the layer between the user's programs and the machine. It manages the processor, memory, files, devices and security, and provides `system calls` and `device drivers` so that a program need not know anything about the hardware underneath.

   (e) Microprocessors and other peripherals are interfaced on which board?
   ```
      Motherboard (system board)
   ```
   - It carries the CPU socket, the chipset, RAM slots, expansion slots, the BIOS/UEFI chip and the connectors, and it holds the buses that join them all together.

   Summary

   | Question | Answer |
   |---|---|
   | (a) Bus that carries data | Data Bus |
   | (b) Register holding the next instruction address | Program Counter |
   | (c) Unit doing arithmetic and logic | ALU |
   | (d) System joining hardware and software | Operating System |
   | (e) Board that interfaces the processor and peripherals | Motherboard |

2. **(খ) Typical মাইক্রোকম্পিউটারে কী কী বাস থাকে। একটি মাইক্রোপ্রসেসর এর সাথে RAM, ROM এবং I/O এর কানেকশন বাস এর মাধ্যমে দেখাও।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 777 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) A `bus` is a set of parallel wires that carries signals between the parts of a computer. A typical microcomputer has `three` system buses.

    The three buses

    `Address bus`
    - Carries the `address` of the memory location or I/O port the CPU wants to reach.
    - It is `unidirectional` — only the CPU drives it.
    - Its width fixes how much memory can be addressed:
    ```
       16 lines -> 2^16 = 64 KB
       20 lines -> 2^20 = 1 MB      (8086)
       32 lines -> 2^32 = 4 GB
    ```

    `Data bus`
    - Carries the actual `data` being read or written.
    - It is `bidirectional` — data flows both ways.
    - Its width defines the word size: 8, 16, 32 or 64 bits.

    `Control bus`
    - Carries the `timing and command` signals that say what is to happen and when.
    ```
       RD'   (read)          WR'   (write)
       MEMR' , MEMW'         IOR'  , IOW'
       CLK   (clock)         RESET
       INTR  (interrupt request)   INTA' (interrupt acknowledge)
       HOLD / HLDA           (bus request and grant, for DMA)
       ALE   (address latch enable)
    ```
    - Individual lines are unidirectional, but the bus as a whole carries signals in both directions.

    Connection of a microprocessor to RAM, ROM and I/O
    ```
                        +------------------------+
                        |    MICROPROCESSOR      |
                        +------------------------+
                            |        |       |
         ADDRESS BUS  ======+========+=======+=========================
         (unidirectional)   |        |       |        |        |
                            |        |       |        |        |
         DATA BUS     <=====+========+=======+========+========+======>
         (bidirectional)    |        |       |        |        |
                            |        |       |        |        |
         CONTROL BUS  ------+--------+-------+--------+--------+------
                            |        |       |        |        |
                            v        v       v        v        v
                        +-------+ +-----+ +-----+ +-------+ +-------+
                        | ADDR  | | RAM | | ROM | | Input | |Output |
                        |DECODER| |     | |     | | port  | | port  |
                        +-------+ +-----+ +-----+ +-------+ +-------+
                            |        ^       ^        ^        ^
                            +--------+-------+--------+--------+
                              chip select (CS') lines
    ```

    How a memory read happens
    ```
       1. The CPU puts the address on the ADDRESS bus.
       2. The address decoder compares the high-order bits and asserts the
          CS' of exactly one chip - RAM, ROM or an I/O port.
       3. The CPU asserts MEMR' on the CONTROL bus.
       4. The selected chip places its contents on the DATA bus.
       5. The CPU reads the data bus into a register.
    ```

    Why an address decoder is needed
    - Every device must respond to its own range of addresses only. Without decoding, two chips would drive the data bus at once and the data would be corrupted. The decoder is usually a `3-to-8 decoder (74LS138)` or a small array of gates.

    Other buses in a real computer
    ```
       PCI Express : expansion cards - graphics, network, NVMe SSD
       SATA        : hard disks and optical drives
       USB         : external peripherals
       Memory bus  : between the CPU and RAM
    ```
    - Bus performance is measured by its `width` (bits) and its `clock speed`, whose product is the bandwidth. A wide, fast bus stops a fast CPU from being starved of data.

   RAM ও I/O-র সঙ্গে প্রসেসরের সংযোগ
   ![A microcomputer with the CPU connected to memory and I/O devices through the address, data and control buses](images/computer-components-gfg.webp)

   *মাইক্রোকম্পিউটারে তিনটি বাস — **Address bus** (কোথায়), **Data bus** (কী), **Control bus** (পড়া না লেখা)। প্রসেসর, RAM ও I/O — সবাই এই একই তিনটি বাসে যুক্ত থাকে। (Diagram: GeeksforGeeks, "Basic Computer Components".)*

3. **(ক) System bus কী? বিভিন্ন প্রকার System bus সম্পর্কে সচিত্র আলোচনা করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1076 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) A `system bus` is the set of parallel conducting lines that carries information between the CPU, memory and I/O devices. It is the shared communication path of the whole computer.

    - Only one device may drive the bus at a time, so an `arbitration` mechanism decides who gets it. All other devices keep their outputs in the high-impedance (tri-state) condition.

    The three types of system bus

    1. Address bus
    - Carries the `address` of the memory location or I/O port the CPU wants to reach.
    - `Unidirectional` — only the CPU (or a DMA controller) drives it.
    - Its width fixes the addressable memory:
    ```
       16 lines -> 2^16 = 64 KB      (8085)
       20 lines -> 2^20 = 1 MB       (8086)
       32 lines -> 2^32 = 4 GB
    ```

    2. Data bus
    - Carries the `actual information` being read or written.
    - `Bidirectional` — data flows both to and from the CPU.
    - Its width is the word size: 8, 16, 32 or 64 bits. A wider data bus moves more per cycle, so the machine is faster.

    3. Control bus
    - Carries the `command and timing` signals that say what is to happen and when.
    ```
       RD'  , WR'          read and write
       MEMR', MEMW'        memory read and write
       IOR' , IOW'         I/O read and write
       CLK                 clock, synchronises everything
       RESET               initialise the system
       INTR , INTA'        interrupt request and acknowledge
       HOLD , HLDA         DMA bus request and grant
       ALE                 address latch enable
       READY               inserts wait states for slow devices
    ```
    - Individual lines are unidirectional, but the bus as a whole carries signals both ways.

    Diagram
    ```
                        +------------------------+
                        |          CPU           |
                        +------------------------+
                            |        |       |
         ADDRESS BUS  ======+========+=======+============================>
         (unidirectional)   |        |       |        |         |
                            |        |       |        |         |
         DATA BUS     <=====+========+=======+========+=========+========>
         (bidirectional)    |        |       |        |         |
                            |        |       |        |         |
         CONTROL BUS  ------+--------+-------+--------+---------+-------->
                            |        |       |        |         |
                            v        v       v        v         v
                         +-----+ +-----+ +-------+ +-------+ +-------+
                         | RAM | | ROM | | Input | |Output | |  DMA  |
                         +-----+ +-----+ +-------+ +-------+ +-------+
    ```

    ```
    The three system buses

                        +-------------------+
                        |        CPU        |
                        +-------------------+
                          |        |       ^
            ADDRESS bus   |   CONTROL bus  |  DATA bus
            (one way,     |   (one way,    |  (TWO ways)
             CPU -> out)  |    CPU -> out) |
                          v        v       |
            +-------------+--------+-------+-------------+
            |             |                |             |
          RAM / ROM    I/O devices       DMA controller  ...

    ADDRESS bus : WHERE   - which memory location or port.  Unidirectional.
    DATA bus    : WHAT    - the value itself.               Bidirectional.
    CONTROL bus : WHEN /  - READ, WRITE, clock, interrupt,  Mostly one way,
                  HOW       bus request/grant.              some lines inward.
    ```

    A memory read, step by step
    ```
       1. The CPU places the address on the ADDRESS bus.
       2. The address decoder asserts the chip-select of exactly one device.
       3. The CPU asserts MEMR' on the CONTROL bus.
       4. The selected chip drives the DATA bus with its contents.
       5. The CPU latches the data into a register.
    ```

    Other buses in a modern computer
    ```
       Internal (CPU) bus : between the ALU, registers and control unit
       Memory bus         : CPU to RAM
       PCI Express        : graphics cards, NVMe SSDs, network cards
       SATA               : hard disks and optical drives
       USB                : external peripherals
    ```

    - Bus performance is `width x clock speed = bandwidth`. A narrow or slow bus becomes the bottleneck of the whole machine, which is why the bus is often the limiting factor rather than the CPU itself.

   The three buses
   ![A computer system in which the processor, memory and input-output units are joined by the address, data and control buses](images/computer-components-gfg.webp)

   *The system bus has three parts: the **address bus** (unidirectional — says *where*, and its width fixes how much memory can be addressed), the **data bus** (bidirectional — carries *what*, and its width is the processor's word size), and the **control bus** (carries read/write, interrupt and clock signals). (Diagram: GeeksforGeeks, "Basic Computer Components".)*

4. **Write down the necessary components of a USB bus with block diagram.** *[ICT Ministry Assistant Programmer 2017 compact it 1237 (ET: N/A)]*

Answer: `USB` (Universal Serial Bus) is a serial interface standard for connecting peripherals to a computer. It provides both `data` and `power` over one cable and supports `hot plugging` and `plug and play`.

    Necessary components of a USB system

    1. USB Host
    - The computer, which controls the whole bus. There is exactly `one` host per USB system.
    - Contains the `host controller` hardware and the software stack. It is the only device that can initiate a transfer — devices never speak unless asked.
    - Its jobs: detect attachment and removal, assign each device a 7-bit address, enumerate and configure devices, schedule all traffic, and manage power.

    2. USB Hub
    - Expands one port into several. The `root hub` is inside the host controller; external hubs can be chained up to `5 tiers` deep, with a maximum of `127 devices` on one bus.
    - Detects attachment and removal on its downstream ports and reports it to the host, and distributes power.

    3. USB Device (function)
    - The peripheral: keyboard, mouse, printer, camera, pen drive, external disk.
    ```
       Bus powered  : takes power from the cable (up to 500 mA at USB 2.0,
                      900 mA at USB 3.0, far more with USB-C Power Delivery)
       Self powered : has its own supply
    ```
    - Each device contains `endpoints` — buffers that are the real source and destination of data — grouped into `pipes` between the host and the device.

    4. USB Cable and connectors
    ```
       USB 2.0 cable : 4 wires
            VBUS  (+5 V)     GND        D+  and  D-  (differential data pair)

       USB 3.x adds 5 more wires for two SuperSpeed differential pairs
       USB-C : 24 pins, reversible, supports up to 100 W and alternate modes
    ```
    - The differential pair gives good noise immunity; the maximum cable length is 5 m for USB 2.0 and 3 m for USB 3.0.

    5. USB Controller and software stack
    ```
       Host controller (xHCI / EHCI / OHCI) : the hardware that drives the bus
       Host controller driver               : lowest software layer
       USB core driver                      : enumeration, addressing, scheduling
       Class drivers (HID, mass storage, audio, CDC) : per device type
       Application
    ```

    Block diagram
    ```
       +--------------------------------------------+
       |                  HOST (PC)                 |
       |   +----------------+   +---------------+   |
       |   | Application    |   | Class drivers |   |
       |   +----------------+   +---------------+   |
       |   | USB core driver / host controller  |   |
       |   +------------------------------------+   |
       |   |     Host Controller + Root Hub     |   |
       +---+------------------------------------+---+
                        |            |
                  +-----+            +--------+
                  |                           |
            +-----------+              +-------------+
            | USB Hub   |              |  Device     |
            +-----------+              | (keyboard)  |
              |       |                +-------------+
         +--------+ +--------+
         | Device | | Device |
         | (mouse)| |(pendrive)
         +--------+ +--------+
    ```

    Four transfer types
    ```
       Control     : setup and configuration commands. Guaranteed, used at
                     enumeration.
       Bulk        : large, error-free but not time-critical data.
                     Printers, pen drives, external disks.
       Interrupt   : small, low-latency, polled at a guaranteed interval.
                     Keyboard, mouse.
       Isochronous : guaranteed bandwidth, no retransmission.
                     Audio and video, where being on time matters more
                     than being perfect.
    ```

    Speeds
    ```
       USB 1.1 : 1.5 Mbps (Low) , 12 Mbps (Full)
       USB 2.0 : 480 Mbps (High Speed)
       USB 3.0 : 5 Gbps        USB 3.1 : 10 Gbps
       USB 3.2 : 20 Gbps       USB4    : 40 Gbps
    ```

    - Why USB replaced the old serial and parallel ports: one standard connector for every device, hot pluggable, self-configuring, supplies power, and up to 127 devices on one bus instead of one device per dedicated port.

### Bit-Width & Speed Comparisons (4)

1. **Discuss the factors that affect the Speed of a CPU.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 541 (ET: MIST)]*

Answer: The `speed` of a CPU is how much work it completes per second — clock frequency alone doesn't decide it; several factors act together: `Real performance = clock speed x IPC x number of cores`.

   1. Clock speed (GHz) - cycles/second; only meaningful when comparing the same design (a modern 2.5GHz chip beats an old 3.5GHz one).
   2. IPC/architecture - better pipelines, wider issue width, branch prediction and out-of-order execution raise IPC; this is where most modern gains come from.
   3. Cores/threads - more cores run tasks truly in parallel; hyper-threading keeps a core's units busy; limited by Amdahl's law (the serial part never speeds up).
   4. Cache memory - a hit takes a few cycles, a miss reaching RAM takes hundreds (L1~4cyc, L2~12, L3~40, RAM~200+); a larger, better-organised cache raises the hit rate and effective speed a great deal.
   5. Word size/bus width - a 64-bit CPU moves more data per cycle and addresses far more memory than 32-bit.
   6. Pipelining/superscalar design - overlapping fetch/decode/execute completes an instruction per cycle (or several); hazards (data dependencies, mispredicted branches) stall it.
   7. Memory/bus speed - bus/controller bandwidth, RAM type (DDR4/5) and latency limit how fast data reaches the CPU; a starved CPU is idle.
   8. Instruction set - RISC pipelines well, CISC packs more per instruction; special sets (SSE, AVX, AES) accelerate specific tasks.
   9. Thermal/power - overheating triggers throttling; cooling directly affects sustained speed, and turbo boost lasts only while thermal headroom exists.
   10. Manufacturing process - smaller nodes (7/5/3nm) switch faster and use less power, allowing higher clocks at the same heat.
   11. Software - well-optimised, multi-threaded code uses hardware far better than poor code; background processes/unsuitable OS steal cycles.

   - Summary: `Speed = clock x IPC x cores`, all bounded by how fast cache/memory can feed the processor.

2. **Difference between 32 bit Microprocessor and 64 bit Microprocessor with example. What is the meaning of 2.40GHz Microprocessor? Differentiate among Core Intel i3, i5 and i7 processor. Why do you prefer SSD instead of HD?** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 508 (ET: MIST)]*

Answer: 32-bit versus 64-bit microprocessor
   - The number refers to the width of the `registers and the data path` — how many bits the CPU handles in one operation — and to the size of the address it can form.
   ```
      32-bit : addresses 2^32 bytes = 4 GB of RAM
      64-bit : addresses 2^64 bytes = 16 exabytes in theory
               (16 to 256 GB in practice, limited by the chipset)
   ```

   | Point | 32-bit | 64-bit |
   |---|---|---|
   | Register and data path width | 32 bits | 64 bits |
   | Maximum addressable RAM | 4 GB | Practically unlimited |
   | Data per operation | 4 bytes | 8 bytes |
   | Number of registers | Fewer | More (x86-64 doubles them) |
   | Speed on large data | Slower | Faster |
   | Software support | Runs only 32-bit software | Runs both 32-bit and 64-bit |
   | Examples | Intel 80386, 80486, Pentium 4 (early) | Intel Core i3/i5/i7/i9, AMD Ryzen, ARM64 |

   What "2.40 GHz microprocessor" means
   ```
      1 Hz  = 1 cycle per second
      1 GHz = 1,000,000,000 cycles per second

      2.40 GHz = 2,400,000,000 clock cycles per second
   ```
   - The `clock` is the metronome of the CPU. Each cycle the processor advances one step of the instruction pipeline, so at 2.4 GHz a step takes about `0.42 nanoseconds`.
   - It does `not` mean 2.4 billion instructions per second. Some instructions take several cycles, and a superscalar CPU completes several instructions per cycle. Real throughput is `clock x IPC x cores`.
   - Most modern CPUs quote a `base` clock and a higher `turbo` clock reached when thermal headroom allows.

   Core i3, i5 and i7

   | Point | Core i3 | Core i5 | Core i7 |
   |---|---|---|---|
   | Positioning | Entry level | Mid range | High end |
   | Cores (typical) | 4 | 6 | 8 or more |
   | Threads | 8 | 12 | 16 or more |
   | Cache | Smallest | Medium | Largest |
   | Turbo Boost | Usually absent | Yes | Yes, higher |
   | Clock speed | Lower | Medium | Highest |
   | Price and power | Lowest | Medium | Highest |
   | Suited to | Browsing, office work | Everyday plus gaming | Video editing, CAD, development |

   - Points to note: the number is a `tier`, not a generation. A newer i5 usually beats an older i7, so the generation code — the first digits of the model number, as in `i5-13600K` — matters more than the tier.

   Why SSD is preferred over HDD
   - `Speed.` An SSD has no moving parts and no seek time. Sequential read is 500 MB/s for SATA and 3,000-7,000 MB/s for NVMe, against 100-150 MB/s for a hard disk. Random access is where the gap is largest — microseconds against milliseconds — and random access is what an operating system does most.
   - `Boot and load times` fall from a minute to a few seconds.
   - `Durability` — no spinning platter or moving head, so it survives shock and vibration, matters most in a laptop.
   - `Silent, cooler and lighter`, with much lower power extending battery life, and available in the tiny M.2 form factor.

   - The case for keeping a hard disk: `cost per gigabyte` is still far lower, and capacities are larger, so the usual arrangement is an `SSD for the operating system and applications` and an `HDD for bulk storage and backups`.

3. **8-bit microprocessor and 16-bit microprocessor write the data and address widths?** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 864 (ET: BUET)]*

Answer: The `data bus width` is how many bits the processor transfers at once. The `address bus width` decides how much memory it can address.
    ```
       Addressable memory = 2^(number of address lines)
    ```

    8-bit microprocessor — for example the Intel 8085
    ```
       Data bus    : 8 bits    (D0 - D7)
       Address bus : 16 bits   (A0 - A15)

       Addressable memory = 2^16 = 65,536 bytes = 64 KB
    ```
    - Registers are 8 bits wide, though pairs can be combined to form 16-bit addresses.
    - The lower 8 address lines are `multiplexed` with the data lines (AD0-AD7) to save pins, and are separated by an external latch using the `ALE` signal.
    - Other 8-bit processors: Intel 8080, Zilog Z80, Motorola 6800.

    16-bit microprocessor — for example the Intel 8086
    ```
       Data bus    : 16 bits   (D0 - D15)
       Address bus : 20 bits   (A0 - A19)

       Addressable memory = 2^20 = 1,048,576 bytes = 1 MB
    ```
    - Registers are 16 bits wide. The 20-bit physical address is formed by the segment mechanism:
    ```
       Physical address = segment register x 16 + offset
    ```
    - Address and data lines are again multiplexed, as AD0-AD15.
    - The related `8088` is internally 16-bit but has only an `8-bit` external data bus, which is why the original IBM PC was cheaper to build.

    Comparison

    | Point | 8-bit (8085) | 16-bit (8086) |
    |---|---|---|
    | Data bus | 8 bits | 16 bits |
    | Address bus | 16 bits | 20 bits |
    | Memory addressable | 64 KB | 1 MB |
    | Register size | 8 bits | 16 bits |
    | Instruction queue | None | 6 bytes |
    | Speed | Slower | Faster |

    Wider processors, for completeness
    ```
       32-bit (80386) : data 32 bits , address 32 bits -> 2^32 = 4 GB
       64-bit (x86-64): data 64 bits , address 48 bits used -> 256 TB in practice
    ```

    - The point to state clearly: the `data bus` decides how much information moves per transfer, and therefore the speed; the `address bus` decides how much memory the processor can reach, and therefore the capacity. The two are independent — the 8085 has an 8-bit data bus but a 16-bit address bus.

4. **What is a 32-bit microprocessor? Explain its key characteristics.** *[BUET Msc 03.10.2026 compact it 1465 (ET: BUET)]*


   Answer: A **32-bit microprocessor** is one whose **ALU, registers and data bus are 32 bits wide**, so it processes **32 bits of data in a single operation**. The **Intel 80386** (1985) was the first 32-bit x86 processor.

   What "32-bit" actually refers to
   - **Register and ALU width** — 32 bits of data handled per operation. This is the defining meaning.
   - **Data bus width** — 32 bits moved to or from memory at a time.
   - **Address bus width** — 32 bits of address, which fixes the memory limit.

   Key characteristics

| Characteristic | Detail |
|---|---|
| **Word size** | **32 bits** (4 bytes) per operation |
| **Registers** | 32-bit general-purpose registers (`EAX`, `EBX`, `ECX`, `EDX` …) |
| **Data bus** | 32 bits |
| **Address bus** | 32 bits |
| **Addressable memory** | **2³² = 4,294,967,296 bytes = 4 GB** |
| **Integer range** | signed −2,147,483,648 … +2,147,483,647; unsigned 0 … 4,294,967,295 |
| **Protected mode** | 32-bit protected mode with **segmentation and paging**, hardware memory protection and **multitasking** |
| **Virtual memory** | paging maps a 32-bit virtual address onto a 32-bit physical address |
| **Operating modes (80386)** | Real mode (20-bit, 1 MB, 8086-compatible, the mode at power-on), Protected mode, Virtual 8086 mode, System Management mode |
| **Backward compatibility** | runs 16-bit 8086/80286 code unchanged |
| **Later additions** | the 80486 added **on-chip cache**, **instruction pipelining** and a built-in **math coprocessor (FPU)** |

   Why the 4 GB limit matters
   ```
   2^32 bytes = 4,294,967,296 bytes = 4 GB

   This is a HARD ceiling: a 32-bit address simply cannot name
   a byte beyond 4 GB. It is why 32-bit Windows cannot use 8 GB
   of RAM however much is installed, and why the industry moved
   to 64-bit, where 2^64 = about 16 exabytes.
   ```

   Examples
   - **Intel 80386** (the first), **80486**, early **Pentium** — note that the Pentium kept a **32-bit address bus** but widened the **data bus to 64 bits**, so it is still called a 32-bit processor. The classification follows the **register and address** width, not the data bus.
   - ARM Cortex-A7 / Cortex-M4 are 32-bit; most microcontrollers today are 32-bit.

   Points to note
   - "32-bit" describes the **register and address width**, not the number of pins or the data-bus width. Getting this distinction right is what the question is testing.
   - A 32-bit processor is **faster than a 16-bit one** for large numbers, because a 32-bit addition takes one instruction instead of several.
   - **PAE** (Physical Address Extension) let some 32-bit chips address more than 4 GB of *physical* memory, but a single process was still limited to a 4 GB virtual address space.

### GPU (3)

1. **b) Compare and contrast between CPU and GPU.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1342 (ET: N/A)]*

Answer: A `CPU` is a general-purpose processor built to run a few complex tasks quickly, one after another. A `GPU` is built to run thousands of simple, identical tasks at the same time.

   CPU (Central Processing Unit)
   - A `few powerful cores` — typically 4 to 16 — each with a large instruction set, deep pipelines, branch prediction and out-of-order execution.
   - Large caches (L1, L2, L3) and a very high clock speed.
   - Optimised for `low latency`: finish one task as fast as possible.
   - Good at branching, decision-making and irregular code — anything with lots of `if` statements.

   GPU (Graphics Processing Unit)
   - `Thousands of simple cores` — an RTX-class chip has over 10,000. Each is weak on its own.
   - Small caches, lower clock speed, but very wide memory bandwidth.
   - Optimised for `high throughput`: run the same instruction on thousands of data items at once. This is the `SIMD` model.
   - Poor at branching, because the cores in a group must all execute the same instruction.

   ```
      CPU                            GPU
      +------+------+                +--+--+--+--+--+--+--+--+
      | Core | Core |                |c |c |c |c |c |c |c |c |
      +------+------+                +--+--+--+--+--+--+--+--+
      | Core | Core |                |c |c |c |c |c |c |c |c |
      +------+------+                +--+--+--+--+--+--+--+--+
      +-------------+                |c |c |c |c |c |c |c |c |
      |  large cache|                +--+--+--+--+--+--+--+--+
      +-------------+                    (many small cores)

      few strong cores               many weak cores
   ```

   Comparison

   | Point | CPU | GPU |
   |---|---|---|
   | Number of cores | Few (4 to 64) | Thousands |
   | Core strength | Very powerful | Simple and weak |
   | Optimised for | Low latency | High throughput |
   | Execution model | Sequential, task parallel | Massively parallel, SIMD |
   | Cache | Large | Small per core |
   | Memory bandwidth | Moderate (~50-100 GB/s) | Very high (~500-1000 GB/s) |
   | Branching | Handles it well | Handles it badly |
   | Clock speed | Higher (3-5 GHz) | Lower (1-2 GHz) |
   | Power per chip | 65-150 W | 200-450 W |
   | Best for | OS, applications, databases, logic | Graphics, matrix maths, AI training, video encoding |

   Why the GPU wins on parallel work
   ```
      Adding two arrays of one million elements :

      CPU : loop one million times on a few cores       -> slow
      GPU : launch one million threads, run thousands
            of them simultaneously                       -> far faster
   ```
   - This is exactly the shape of matrix multiplication, which is why the GPU became the standard hardware for `deep learning`. Training a neural network is billions of independent multiply-and-add operations.

   - They are used `together`, not as alternatives: the CPU runs the operating system and the program logic and decides what to do, then hands the heavy uniform number-crunching to the GPU. The CPU is the manager, the GPU is the workforce.

   Why a GPU looks so different
   ![A CPU with a few large powerful cores shown beside a GPU with thousands of small simple cores arranged in a grid](images/gpu-cores-gfg.webp)

   *A **CPU** has a few very capable cores optimised for **latency** — finishing one complicated task quickly. A **GPU** has thousands of simple cores optimised for **throughput** — doing the same simple operation on thousands of data items at once. That is why graphics, matrix maths and deep learning run on GPUs. (Diagram: GeeksforGeeks, "Difference between CPU and GPU".)*

2. **GPU stands for __________?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*

Answer: `GPU` stands for `Graphics Processing Unit`.

   - It is a specialised processor built to perform many simple calculations at the same time. It was originally designed to render images, video and 3D graphics for the display.
   - A GPU has `thousands of small cores`, against a CPU's handful of powerful ones, so it excels at doing the same operation on thousands of data items simultaneously — the `SIMD` model.
   ```
      CPU : few strong cores  -> low latency, good at logic and branching
      GPU : many weak cores   -> high throughput, good at uniform parallel maths
   ```

   Types
   ```
      Integrated GPU : built into the CPU chip, shares system RAM,
                       low power, adequate for office work
      Dedicated GPU  : a separate card with its own high-speed VRAM,
                       used for gaming, design and AI
   ```

   Modern uses beyond graphics
   - `Deep learning` — training a neural network is billions of independent multiply-and-add operations, exactly the shape a GPU is built for. This is why NVIDIA GPUs dominate AI.
   - `Scientific computing` — weather models, molecular dynamics, finite element analysis. Known as `GPGPU`, general-purpose computing on a GPU.
   - `Video encoding and decoding`, image processing, and cryptocurrency mining.

   - Manufacturers: `NVIDIA` (GeForce, RTX, Tesla), `AMD` (Radeon), `Intel` (Arc, and the integrated UHD graphics).

3. **What is the function of GPU?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*

Answer: A `GPU (Graphics Processing Unit)` is a specialised processor with thousands of small cores, built to perform many simple calculations at the same time.

    Original function — graphics rendering
    - `Geometry processing` — transforming 3D vertex coordinates, applying rotation, scaling and perspective projection.
    - `Rasterization` — converting the resulting triangles into pixels on the screen.
    - `Shading and texturing` — computing the colour of every pixel, applying textures, lighting, shadows and reflections. This is the heaviest work, and it is identical for millions of pixels, which is exactly what a GPU is built for.
    - `Frame buffer output` — assembling the finished image and sending it to the display, 60 or more times a second.
    - `Video decoding and encoding` — dedicated hardware blocks for H.264, H.265 and AV1, so video playback costs almost no CPU time.

    Modern function — general-purpose parallel computing (GPGPU)
    - `Deep learning` — training and running a neural network is billions of independent multiply-and-add operations on matrices, which maps perfectly onto a GPU. This is why GPUs became the standard hardware for AI.
    - `Scientific computing` — weather simulation, computational fluid dynamics, molecular dynamics, finite element analysis, genome sequencing.
    - `Image and signal processing` — filtering, convolution, medical image reconstruction.
    - `Cryptography and mining` — hashing is highly parallel.
    - `Physics simulation` in games — cloth, fluid, particle systems.
    - Programmed with `CUDA` (NVIDIA) or `OpenCL` (open standard).

    Why it is good at this
    ```
       CPU : a few powerful cores  -> optimised for LOW LATENCY, one task fast
       GPU : thousands of small cores -> optimised for HIGH THROUGHPUT,
                                         the same operation on many data items

       Adding two arrays of a million elements :
          CPU loops a million times on a few cores
          GPU launches a million threads and runs thousands at once
    ```
    - The model is `SIMD` — Single Instruction, Multiple Data. Its weakness is branching: cores in a group must all execute the same instruction, so heavy `if` logic wastes most of them.

    Types
    ```
       Integrated GPU : inside the CPU package, shares system RAM, low power
       Dedicated GPU  : a separate card with its own fast VRAM, far more powerful
    ```

    - The CPU and GPU work `together`: the CPU runs the operating system and decides what to do, then hands the large uniform number-crunching to the GPU.

   What the many cores are for
   ![A GPU's grid of many small cores contrasted with a CPU's handful of large cores](images/gpu-cores-gfg.webp)

   *The GPU renders graphics by computing millions of pixels in parallel — and the same parallelism serves video encoding, scientific simulation, cryptocurrency mining and AI training. (Diagram: GeeksforGeeks, "Difference between CPU and GPU".)*

### I/O & Peripheral Interfacing (DMA, PPI, SPI) (3)

1. **Explain the necessary steps to communicate through a programmable peripheral interfacing device (8255 Microprocessor).** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 672 (ET: N/A)]*

Answer: The `8255 PPI` (Programmable Peripheral Interface) gives a microprocessor 24 programmable I/O lines, arranged as three 8-bit ports.
    ```
       Port A  : 8 lines  (PA0 - PA7)
       Port B  : 8 lines  (PB0 - PB7)
       Port C  : 8 lines  (PC0 - PC7), which can be split into two 4-bit halves
       Control word register : sets the direction and mode of each port
    ```

    Block diagram
    ```
                        +--------------------------+
       D0-D7  <-------->|  Data bus buffer         |
                        |                          |<-----> PA0-PA7  (Port A)
       RD'    --------->|  Read / Write            |
       WR'    --------->|  control logic           |<-----> PB0-PB7  (Port B)
       A0, A1 --------->|                          |
       CS'    --------->|  Group A and Group B     |<-----> PC0-PC7  (Port C)
       RESET  --------->|  control                 |
                        +--------------------------+
    ```

    Port selection by the address lines
    ```
       CS'  A1  A0 | Selected
       ------------+--------------------
        0    0   0 | Port A
        0    0   1 | Port B
        0    1   0 | Port C
        0    1   1 | Control word register
        1    x   x | Chip not selected
    ```

    Control word format (bit 7 = 1 selects I/O mode)
    ```
       D7  D6 D5   D4      D3      D2    D1      D0
       ------------------------------------------------
       1   Mode A  PortA  PortC    Mode  PortB  PortC
           (2 bits) I/O   upper    B     I/O    lower

       D7 = 1  : I/O mode         D7 = 0 : bit set/reset mode
       D6 D5   : 00 = Mode 0 , 01 = Mode 1 , 1x = Mode 2   (Group A)
       D4      : 1 = Port A input   , 0 = output
       D3      : 1 = Port C upper input , 0 = output
       D2      : 0 = Mode 0 , 1 = Mode 1                   (Group B)
       D1      : 1 = Port B input   , 0 = output
       D0      : 1 = Port C lower input , 0 = output
    ```

    Steps to communicate through the 8255
    ```
       1. Interface the chip.
          Connect D0-D7 to the data bus, A0 and A1 to the two lowest address
          lines, RD' and WR' to the control bus, and derive CS' from an address
          decoder. Assign the four port addresses, for example 80H, 81H, 82H, 83H.

       2. RESET.
          On reset all three ports default to INPUT mode. This is deliberate --
          it prevents the chip driving an output into a peripheral before the
          program has decided what the pin should be.

       3. Build the control word.
          Decide the mode and the direction of each port and write down the
          eight bits. Example : Mode 0, Port A output, Port B input,
          Port C output :

             D7 D6 D5 D4 D3 D2 D1 D0
              1  0  0  0  0  0  1  0   = 82H

       4. Write the control word to the control register (address 83H).
          This programs the chip.

       5. Transfer data.
          Read from or write to the port addresses like any I/O location.

       6. Use handshaking if Mode 1 or 2 is selected.
          Port C then supplies the STB', IBF, OBF' and ACK' signals and can
          raise an interrupt to the CPU when the peripheral is ready.
    ```

    Assembly example (8085 / 8086 style)
    ```asm
            MVI  A, 82H        ; control word: A out, B in, C out, Mode 0
            OUT  83H           ; write it to the control register

            MVI  A, 0FFH       ; data to send
            OUT  80H           ; write to Port A  (output)

            IN   81H           ; read from Port B (input)
            MOV  B, A          ; save the value
    ```

    Operating modes
    ```
       Mode 0 : simple I/O, no handshaking. Ports A, B and the two halves of C
                are each independently input or output. The usual choice.
       Mode 1 : handshake I/O. Ports A and B are data ports; Port C supplies
                the handshake and interrupt lines.
       Mode 2 : bidirectional handshake, available on Port A only.
       BSR mode : with D7 = 0, any single bit of Port C can be set or reset
                individually, without disturbing the others.
    ```

    - Practical point worth stating: the `bit set/reset (BSR) mode` writes to the same control register but with D7 = 0, so it does not change the port directions. It is used for toggling a single control line such as a relay or an LED.

2. **(b) What is DMA? Why it is used for high-speed I/O devices?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1025-1026 (ET: N/A)]*

Answer: What DMA is
    - `DMA (Direct Memory Access)` lets an I/O device transfer data `directly to/from main memory` without the CPU handling each byte — a separate `DMA controller (DMAC)` takes over the buses and performs the transfer while the CPU does other work.

    How it works
    ```
    A DMA transfer, step by step

    CPU            DMA Controller          I/O Device           Memory
     |                   |                      |                  |
     |-- 1. initialise ->|                      |                  |
     |   source, dest,   |                      |                  |
     |   count, direction|                      |                  |
     |                   |<-- 2. DREQ ----------|                  |
     |                   |    (data ready)      |                  |
     |<-- 3. HOLD -------|                      |                  |
     |   "give me the bus"                      |                  |
     |                   |                      |                  |
     |-- 4. HLDA ------->|                      |                  |
     |   bus granted;    |                      |                  |
     |   CPU floats its  |                      |                  |
     |   address/data/   |                      |                  |
     |   control buses   |                      |                  |
     |                   |-- 5. transfer the data directly ------->|
     |                   |    word by word, no CPU involvement     |
     |                   |                      |                  |
     |<-- 6. interrupt --|                      |                  |
     |   count reached 0 |                      |                  |
     |   CPU takes the buses back                                  |
    ```

    Modes of transfer
    ```
       Burst (block) mode : the DMAC keeps the bus until the whole block is
                            moved. Fastest, but the CPU is stalled meanwhile.
       Cycle stealing     : one word per bus acquisition; the CPU runs between
                            transfers. Slower, but the CPU is not starved.
       Transparent mode   : the DMAC transfers only in cycles the CPU is not
                            using the bus. No CPU slowdown at all, but slowest.
    ```

    Why DMA suits high-speed I/O
    - Programmed I/O spends several CPU instructions per byte (poll status, read, store, loop) — hundreds of millions for a 100MB file; interrupt-driven I/O avoids busy-waiting but still costs an ISR per byte/word.
    - The DMAC moves a word per bus cycle with no fetch/decode/execute overhead, is far faster than any software loop, and frees the CPU for other work (multiprogramming).
    - It matches high-throughput devices (disk, SSD, network, GPU) that produce data continuously — a software loop would lose data — and suits their natural block-transfer pattern to consecutive addresses, at lower power than a CPU copy loop.

    | Point | Programmed I/O | Interrupt-driven I/O | DMA |
    |---|---|---|---|
    | CPU involvement | Continuous polling | Once per byte/word | Once per block |
    | Speed | Slowest | Medium | Fastest |
    | CPU free during transfer | No | Partly | Yes |
    | Suited to | Slow devices (keyboard) | Moderate devices | Disk, network, graphics |

    - Note: since the DMAC writes to memory behind the CPU's back, the cache may hold stale copies — solved with cache-coherency hardware or non-cacheable DMA buffers.

   DMA takes the CPU out of the loop
   ![Direct memory access, in which a DMA controller transfers data between an I/O device and main memory directly, with the CPU only starting the transfer and being interrupted when it completes](images/dma-gfg.webp)

   *Without DMA every word must pass **through** the CPU, so a disk transfer consumes the processor entirely. With DMA the controller is told source, destination and length, takes the bus, moves the block itself, and raises a single interrupt at the end — leaving the CPU free for the whole transfer. That is why every high-speed device uses it. (Diagram: GeeksforGeeks, "Direct Memory Access (DMA)".)*

3. **What is SPI (Serial Peripheral Interface)? What are the advantages over parallel interface?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1276 (ET: N/A)]*

Answer: What SPI is
    - `SPI` is a synchronous, full-duplex serial protocol (Motorola) connecting a `master` (usually a microcontroller) to one or more `slave` devices over a short on-board distance, using four wires:
    ```
       SCLK : serial clock, generated by the master
       MOSI : Master Out, Slave In   - data from master to slave
       MISO : Master In, Slave Out   - data from slave to master
       SS'  : slave select, one line per slave, active LOW
    ```

    Connection
    ```
            MASTER                          SLAVE 1
       +--------------+                 +-------------+
       | SCLK  -------|---------------->| SCLK        |
       | MOSI  -------|---------------->| MOSI        |
       | MISO  <------|-----------------| MISO        |
       | SS1'  -------|---------------->| SS'         |
       | SS2'  -------|----+            +-------------+
       +--------------+    |
                           |            +-------------+
                           +----------->| SS'  SLAVE 2|
                                        +-------------+
       SCLK, MOSI and MISO are shared; each slave has its OWN SS' line.
    ```

    How it works
    ```
       1. Master pulls the chosen slave's SS' LOW to select it.
       2. Master generates clock pulses on SCLK.
       3. On each edge one bit goes out on MOSI and one comes in on MISO
          at the same time - FULL DUPLEX.
       4. Master and slave act as one circular shift register; after 8
          clocks their bytes are exchanged.
       5. Master raises SS' to end the transfer.
    ```
    - Four `modes` are set by `CPOL`/`CPHA` (clock idle level and sampling edge); master and slave must match or the data is garbage.

    Advantages over a parallel interface
    - Far fewer wires/pins (4 + 1 per slave, vs 8 or 16 data lines plus controls) — smaller connector, cheaper board, more pins free for other I/O.
    - No clock-skew problem, since bits go one at a time — this is why serial links (SATA, PCIe, USB) replaced their parallel ancestors — so SPI reaches a higher usable clock rate (10-50 MHz+) with less crosstalk/EMI and works over longer cables.
    - Simple hardware (just a shift register and clock, easy to bit-bang in software), full duplex, any word length (not limited to 8 bits), and lower power since fewer lines switch.

    Limitations, for balance
    ```
       No acknowledgement or error checking built in
       One SS' line per slave, so many slaves need many pins
       Short distance only - within a board or a few tens of centimetres
       No formal standard, so implementations differ slightly
       Single master only
    ```

    - Compared with `I2C`: SPI is faster and full duplex but needs more pins; I2C needs only 2 wires and addresses up to 127 devices, but is slower and half duplex. SPI is used for SD cards, displays, ADCs and flash memory; I2C for slow sensors and EEPROMs.

### 8086/8088 Architecture (2)

1. **8086 microprocessor সম্বলিত একটি ডায়াগ্রাম বা ফিগার হতে ২টি পার্ট এর নাম উল্লেখ কর?** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) The 8086 architecture is divided into `two independent units`. Naming these two parts is what the question asks for.

    The two main parts
    ```
       1. BIU  -  Bus Interface Unit
       2. EU   -  Execution Unit
    ```

    ```
       +--------------------------------------------------+
       |                    8086 CPU                      |
       |                                                  |
       |   BUS INTERFACE UNIT (BIU)                       |
       |   +------------------------------------------+   |
       |   | Segment registers : CS  DS  SS  ES       |   |
       |   | Instruction Pointer (IP)                 |   |
       |   | Address adder (segment x 16 + offset)    |   |
       |   | 6-byte instruction QUEUE                 |   |
       |   +------------------------------------------+   |
       |                    |                             |
       |         instruction queue passes bytes down      |
       |                    v                             |
       |   EXECUTION UNIT (EU)                            |
       |   +------------------------------------------+   |
       |   | General registers : AX BX CX DX          |   |
       |   | Pointer / index   : SP BP SI DI          |   |
       |   | ALU (16-bit)                             |   |
       |   | Flag register                            |   |
       |   | Control unit / instruction decoder        |   |
       |   +------------------------------------------+   |
       +--------------------------------------------------+
    ```

    Bus Interface Unit (BIU)
    - Handles all communication with memory and I/O — it drives the address, data and control buses.
    - Contains the four `segment registers` (CS, DS, SS, ES) and the `instruction pointer (IP)`.
    - Calculates the 20-bit physical address:
    ```
       Physical address = segment register x 16 + offset
    ```
    - Holds a `6-byte instruction queue`. While the EU is busy executing, the BIU fetches the next instructions in advance and fills this queue. This is `pipelining`, and it is the main reason the 8086 was faster than the 8085.

    Execution Unit (EU)
    - Takes instructions from the queue, decodes them and executes them.
    - Contains the four general-purpose registers `AX, BX, CX, DX`, the pointer and index registers `SP, BP, SI, DI`, the `16-bit ALU`, the `flag register` and the control unit.
    - It has no connection to the outside buses at all; whenever it needs data it asks the BIU.

    Why the split matters
    ```
       Without the split : fetch, decode, execute, fetch, decode, execute ...
       With the split    : the BIU fetches the NEXT instruction while the EU
                           executes the CURRENT one -> the two overlap

       Result : the bus is kept busy, idle time falls, and throughput rises.
    ```
    - The queue is flushed whenever a jump, call or interrupt changes the flow, because the prefetched bytes are then no longer the right ones.

    - Short answer for the exam: the two parts are the `Bus Interface Unit (BIU)` and the `Execution Unit (EU)`.

   8086-এর অভ্যন্তরীণ গঠন
   ![The internal architecture of the Intel 8086 microprocessor, divided into the Bus Interface Unit with its segment registers and instruction queue, and the Execution Unit with the ALU, general registers and flag register](images/8086-architecture-gfg.jpg)

   *8086-এর দুটি প্রধান অংশ — **BIU (Bus Interface Unit)**: মেমরি থেকে নির্দেশ ও ডেটা আনে, সেগমেন্ট রেজিস্টার ও ৬ বাইটের instruction queue রাখে; এবং **EU (Execution Unit)**: নির্দেশ ডিকোড করে ALU দিয়ে চালায়। দুটি অংশ একসঙ্গে কাজ করে বলেই 8086-এ **pipelining** সম্ভব হয়। (Diagram: GeeksforGeeks, "Architecture of 8086".)*

2. **What are the difference between 8086 and 8088 microprocessors? Mention the flags of 8086 micriprocessor.** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1273-1275 (ET: N/A)]*

Answer: Differences between the 8086 and 8088

    Both were released by Intel in 1978-79 and are `software compatible` — the same machine code runs on either. The differences are all in the hardware interface.

    | Point | 8086 | 8088 |
    |---|---|---|
    | External data bus | 16 bits (D0-D15) | `8 bits` (D0-D7) |
    | Internal architecture | 16-bit | 16-bit (identical) |
    | Instruction queue | `6 bytes` | `4 bytes` |
    | Memory access | One 16-bit word per cycle | Two cycles needed for a 16-bit word |
    | Speed | Faster | Slower, because of the narrow bus |
    | Address bus | 20 bits, 1 MB | 20 bits, 1 MB (same) |
    | Address/data multiplexing | AD0-AD15 | AD0-AD7; A8-A15 are address only |
    | Memory organisation | Two banks, even and odd, selected by `BHE'` and A0 | A single bank; no BHE' pin |
    | Pin 28 | `M/IO'` (high for memory) | `IO/M'` (inverted sense) |
    | Pin 34 | `BHE'` (bank high enable) | `SSO` (status line) |
    | Hardware cost | Higher — needs a 16-bit board | Lower — 8-bit peripherals could be reused |
    | Used in | Later PCs and clones | The original IBM PC (1981) |

    - IBM chose the 8088 for the first PC because its 8-bit external bus let them reuse cheap, widely available 8-bit support chips and memory boards, accepting the performance loss for lower cost; its queue is only 4 bytes because an 8-bit bus can't fill a 6-byte queue fast enough to justify one.

    Flags of the 8086

    The flag register is `16 bits` wide, of which `9` are used — 6 status flags and 3 control flags.
    ```
       Bit  15 14 13 12 11 10  9  8  7  6  5  4  3  2  1  0
             -  -  -  -  OF DF IF TF SF ZF  - AF  - PF  - CF
    ```

    Status flags — set by the ALU to report the result
    ```
       CF (bit 0)  Carry     : carry out of, or borrow into, the MSB
       PF (bit 2)  Parity    : 1 if the low byte has an EVEN number of 1s
       AF (bit 4)  Auxiliary : carry from bit 3 to bit 4, used in BCD arithmetic
       ZF (bit 6)  Zero      : 1 if the result is zero
       SF (bit 7)  Sign      : copies the MSB; 1 means negative
       OF (bit 11) Overflow  : 1 if a signed result is out of range
    ```

    Control flags — set by the programmer to control the CPU
    ```
       TF (bit 8)  Trap      : 1 = single-step mode, used by debuggers
       IF (bit 9)  Interrupt : 1 enables maskable interrupts (STI / CLI)
       DF (bit 10) Direction : 0 = forward, 1 = backward for string
                               instructions (CLD / STD)
    ```

    - The register is saved/restored by `PUSHF`/`POPF` and pushed automatically on an interrupt, so flags survive an ISR; `status flags are set BY the processor to report a result, control flags are set BY the programmer to control it`.

   The 8086 block diagram
   ![The Intel 8086 architecture showing the Bus Interface Unit with segment registers and the instruction queue alongside the Execution Unit with its ALU, general-purpose registers and flags](images/8086-architecture-gfg.jpg)

   *8086 and 8088 are the **same internally**; only the external data bus differs — 16 bits on the 8086, 8 bits on the 8088, with a 4-byte queue instead of 6. The flag register is 16 bits wide and holds six status flags and three control flags. (Diagram: GeeksforGeeks, "Architecture of 8086".)*

### Cache Memory (1)

1. **(d) What is cache memory? Explain the concepts of cache memory.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 73-74]]*
(i) Cache hit and (ii) Cache miss.

Answer:
    Cache Memory is an extremely fast, small-capacity static RAM (SRAM) memory buffer positioned directly between the CPU registers and main memory (DRAM). It exploits the Principle of Locality (Temporal and Spatial Locality) to hold frequently accessed instructions and data, minimizing CPU memory access latency.

    (i) Cache Hit:
    - Definition: Occurs when the CPU requests a memory word and that specific data block is already present in cache memory.
    - Result: The requested data is immediately delivered to the CPU in a single clock cycle (Hit Time) without accessing the slower main memory.
    - Metric: $\text{Hit Ratio } (H) = \frac{\text{Number of Cache Hits}}{\text{Total Memory References}}$.

    (ii) Cache Miss:
    - Definition: Occurs when the CPU requests data that is not currently stored in the cache memory.
    - Result: The CPU stalls while the missing block is retrieved from slower main memory/DRAM and copied into the cache line. The resulting delay is termed the Miss Penalty.
    - Metric: $\text{Miss Ratio } (M) = 1 - H$.
    - Types of Cache Misses (3 Cs):
      1. Compulsory Miss (Cold Miss): First access to a memory block.
      2. Capacity Miss: Cache cannot contain all blocks needed during execution.
      3. Conflict Miss (Collision): Multiple memory blocks map to the exact same cache set in direct-mapped or set-associative caches.

   Cache in the hierarchy
   ![Cache memory sitting between the CPU and main memory, supplying data on a hit and fetching a block from memory on a miss](images/cache-memory-gfg.webp)

   *Cache is a small, very fast memory that keeps copies of frequently used main-memory blocks. Levels are numbered by distance from the core: **L1** (smallest and fastest, per core), **L2**, then **L3** (largest, usually shared). (Diagram: GeeksforGeeks, "Cache Memory in Computer Organization".)*

## Memory Hierarchy & Storage (27)

1. **Compare RAM, ROM, cache memory, and secondary storage in terms of speed and usage.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

Answer: The four form a `memory hierarchy`: as you move away from the CPU, storage gets larger and cheaper but much slower.
   ```
           CPU
            |
         Registers      ~1 cycle        bytes          fastest, costliest
            |
         Cache (L1/L2/L3) 4-40 cycles   KB to MB
            |
         RAM (main)     ~200 cycles     GB
            |
         Secondary (SSD/HDD)  millions  TB             slowest, cheapest
   ```

   - Cache: very fast SRAM on/beside the CPU (4-40 cycles), 32KB-32MB, volatile, hardware-managed — hides RAM's latency.
   - RAM: the main working memory holding the OS/programs (~200 cycles, ~50-100ns), 4-64GB, volatile DRAM needing constant refresh, freely read/written.
   - ROM: holds firmware needed at power-on (BIOS/UEFI, bootstrap), comparable speed to RAM but small (KB-MB), non-volatile, normally read-only (EEPROM/Flash variants can be rewritten slowly).
   - Secondary storage (HDD/SSD/optical/tape): permanent bulk storage; ms (HDD) to tens of µs (SSD) — thousands to millions of times slower than RAM; TB capacity, cheapest per GB, non-volatile; the CPU can't execute from it directly, data must be copied into RAM first.

   | Point | Cache | RAM | ROM | Secondary storage |
   |---|---|---|---|---|
   | Speed | Fastest after registers | Fast | Moderate | Slowest |
   | Access time | 1-40 cycles | ~50-100 ns | ~100 ns | 0.1 ms (SSD) to 10 ms (HDD) |
   | Capacity | KB to MB | GB | KB to MB | GB to TB |
   | Volatile | Yes | Yes | No | No |
   | Read / write | Both | Both | Read mostly | Both |
   | Cost per byte | Highest | High | Low | Lowest |
   | Technology | SRAM | DRAM | Flash / EEPROM | Magnetic or NAND flash |
   | Managed by | Hardware | Operating system | Manufacturer | File system |
   | Holds | Recently used data | Running programs | Firmware, BIOS | All files, permanently |

   - Why the hierarchy works: the `principle of locality`. Programs reuse the same instructions and data repeatedly (temporal locality) and access neighbouring addresses (spatial locality), so a small fast cache satisfies most requests and the slow levels are reached rarely.

   The hierarchy, fastest at the top
   ![The memory hierarchy drawn as a pyramid: registers at the apex, then cache, then main memory, then secondary storage at the base, with speed and cost per bit falling and capacity rising as you descend](images/memory-hierarchy-gfg.webp)

   *One rule governs the whole pyramid: as you go **down**, memory gets **bigger and cheaper but slower**. Registers are measured in bytes and picoseconds, secondary storage in terabytes and milliseconds. Every level exists only to hide the slowness of the level below it. (Diagram: GeeksforGeeks, "Memory Hierarchy Design".)*

2. **Difference between SRAM & DRAM also write Differences Cache Memory vs Flash Memory.** *[BUET Assistant Programmer 21.06.2025 compact it 1434 (ET: BUET)]*

Answer: SRAM versus DRAM
   - `SRAM`: each cell is a 6-transistor flip-flop, holds its value with no refresh needed as long as powered; fast but large/expensive per bit — used for cache and CPU registers.
   - `DRAM`: each cell is 1 transistor + 1 capacitor; the charge leaks so every cell needs refreshing thousands of times a second; slower but tiny/cheap per bit, enabling huge capacities — used for main memory.

   | Point | SRAM | DRAM |
   |---|---|---|
   | Cell | 6 transistors (flip-flop) | 1 transistor + 1 capacitor |
   | Refresh needed | No | Yes, every few ms |
   | Speed | Very fast (1-10 ns) | Slower (50-70 ns) |
   | Density/cost | Low density, high cost/bit | High density, low cost/bit |
   | Used in | Cache, registers | Main memory |

   Cache memory versus Flash memory
   - `Cache`: small, very fast SRAM on/beside the CPU, hardware-managed, volatile — hides main-memory latency.
   - `Flash`: non-volatile, floating-gate transistors trapping charge, keeps data with no power; slower than cache/RAM and wears out (~3,000-100,000 writes per cell); used in SSDs, pen drives, memory cards, BIOS storage.

   | Point | Cache memory | Flash memory |
   |---|---|---|
   | Technology | SRAM | Floating-gate NAND/NOR |
   | Volatile | Yes | No |
   | Speed | Extremely fast (ns) | Much slower (µs) |
   | Purpose | Speed up CPU access to RAM | Permanent storage |
   | Capacity | KB to MB | GB to TB |
   | Write endurance | Unlimited | Limited, cells wear out |
   | Managed by | Hardware | Controller/file system |

   - Where each sits in the hierarchy: registers -> cache (SRAM) -> main memory (DRAM) -> SSD (flash) -> hard disk — speed falls and capacity rises at each step, exactly what the hierarchy is designed to do.

3. **DRAM stands for __________?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*

Answer: `DRAM` stands for `Dynamic Random Access Memory`.

   - "Dynamic" because each cell stores its bit as `charge on a tiny capacitor`, and that charge leaks away. The memory controller must therefore `refresh` every row thousands of times a second by reading it and writing it back. Without refreshing, the data is lost in a few milliseconds.
   - "Random Access" because any location can be reached directly in the same time, without reading through what comes before it.
   ```
      One DRAM cell = 1 transistor + 1 capacitor
   ```
   - Because a cell is so small, DRAM packs enormous capacity onto a chip at very low cost per bit. That is why it is used for `main memory` — the RAM sticks in a computer.
   - It is `volatile`: everything is lost when power is switched off.

   Types
   ```
      SDRAM  : synchronous, clocked with the system bus
      DDR    : Double Data Rate - transfers on both clock edges
      DDR2, DDR3, DDR4, DDR5 : successive generations, each faster and
                               lower in voltage
   ```

   Compared with SRAM
   ```
      SRAM : 6 transistors per cell, no refresh, very fast, expensive
             -> used for CACHE

      DRAM : 1 transistor + 1 capacitor, needs refresh, slower, cheap
             -> used for MAIN MEMORY
   ```

4. **What is stand for EEPROM?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*

Answer: `EEPROM` stands for `Electrically Erasable Programmable Read Only Memory`.

   - It is a `non-volatile` memory that keeps its contents with no power, but can be `erased and rewritten electrically`, byte by byte, while it stays in the circuit.
   - The bit is stored as charge trapped on a `floating gate` inside a transistor.

   How it improved on earlier ROMs
   ```
      ROM    : contents fixed by the manufacturer; can never be changed
      PROM   : Programmable ROM - the user can write it ONCE, then never again
      EPROM  : Erasable PROM - erased by ULTRAVIOLET light through a quartz
               window; the chip must be removed from the board, and the WHOLE
               chip is erased at once (about 20 minutes)
      EEPROM : erased ELECTRICALLY, BYTE by BYTE, without removing the chip
      Flash  : a fast EEPROM that erases in BLOCKS rather than bytes,
               which makes it much cheaper and denser
   ```

   Characteristics
   ```
      Non-volatile           : keeps data without power
      Byte-level erase       : any single byte can be rewritten
      In-circuit programmable: no need to remove the chip
      Endurance              : about 10,000 to 1,000,000 write cycles per cell
      Data retention         : 10 years or more
      Write speed            : slow (milliseconds) compared with reading
      Capacity               : small - bytes to a few hundred kilobytes
   ```

   Uses
   - Storing `configuration and calibration data` that must survive a power cut but may change occasionally — BIOS settings, a device's serial number, a meter's reading, a car ECU's tuning values.
   - Inside microcontrollers, as a small area for saving settings between power cycles.

   - `Flash memory` is the descendant that took over the bulk market: it gives up byte-level erasing in exchange for far higher density and lower cost, which is why SSDs, pen drives and memory cards all use flash rather than plain EEPROM.

5. **কম্পিউটার স্মৃতি বলতে কী বোঝায়? কম্পিউটারের স্মৃতির শ্রেণিবিভাগ আলোচনা করুন।** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 405 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Computer memory
   - `Memory` is the part of a computer that `stores` data, instructions and results so that they can be used by the processor. Without it a computer could hold nothing, not even the program it is running.
   - Memory is organised as a large number of `locations`, each with a unique `address`, and each holding a fixed number of bits — normally one byte.
   ```
      Address     Content
      ---------   -------
      0000        1010 1101
      0001        0011 0110
      0002        1111 0000
   ```

   Functions of memory
   - Hold the `program` currently being executed.
   - Hold the `data` it is working on, and the `results` produced.
   - Hold the `operating system` and the firmware needed to start the machine.
   - Store files `permanently` for future use.

   Classification of memory

   1. By position in the hierarchy
   ```
      Registers          : inside the CPU, fastest, a few bytes
      Cache memory       : L1, L2, L3 - SRAM, very fast, KB to MB
      Primary (main)     : RAM and ROM - directly accessible by the CPU, GB
      Secondary          : hard disk, SSD, optical disc - permanent, TB
      Tertiary / backup  : magnetic tape, cloud storage - archival
   ```
   - Moving down the list, speed and cost per byte fall while capacity rises.

   2. By volatility
   ```
      Volatile     : loses its contents when power is removed  -> RAM, cache
      Non-volatile : keeps its contents without power          -> ROM, HDD, SSD
   ```

   3. Primary memory, by type
   ```
      RAM (Random Access Memory) - volatile, read/write, main working memory
           SRAM : 6-transistor flip-flop cell, no refresh, fast, used for cache
           DRAM : 1 transistor + 1 capacitor, needs refresh, cheap, used for
                  main memory (SDRAM, DDR, DDR2, DDR3, DDR4, DDR5)

      ROM (Read Only Memory) - non-volatile, holds firmware
           MROM   : masked, written by the manufacturer, never changeable
           PROM   : user-programmable ONCE
           EPROM  : erased by ultraviolet light, whole chip at a time
           EEPROM : erased electrically, byte by byte, in circuit
           Flash  : block-erasable EEPROM, used in BIOS, SSDs, pen drives
   ```

   4. Secondary memory, by technology
   ```
      Magnetic      : hard disk, floppy disk, magnetic tape
      Optical       : CD, DVD, Blu-ray
      Semiconductor : SSD, pen drive, SD card (all flash based)
   ```

   5. By access method
   ```
      Random access     : any location reached directly, same time - RAM, SSD
      Sequential access : must pass through everything before it - magnetic tape
      Direct access     : a mixture of the two - hard disk
      Associative       : searched by content, not address - cache tag memory
   ```

   The hierarchy, drawn
   ```
                 /\
                /  \        Registers      - fastest, smallest, costliest
               /----\       Cache
              /------\      Main memory (RAM, ROM)
             /--------\     Secondary (SSD, HDD)
            /----------\    Tertiary (tape, cloud)
           /____________\   - slowest, largest, cheapest
   ```

   - Why the hierarchy exists: fast memory is expensive and slow memory is cheap, so a computer uses a little of the fast kind and a lot of the slow kind. It works because of the `principle of locality` — programs keep reusing the same small set of instructions and data, so the fast levels satisfy most requests.

   স্মৃতির স্তরবিন্যাস
   ![The memory hierarchy as a pyramid from registers and cache at the top down through main memory to secondary storage](images/memory-hierarchy-gfg.webp)

   *কম্পিউটারের স্মৃতির দুটি বড় ভাগ — **প্রাইমারি** (RAM, ROM, cache; CPU সরাসরি পড়তে পারে) ও **সেকেন্ডারি** (HDD, SSD, optical, flash; স্থায়ী কিন্তু ধীর)। উপরের দিকে গেলে গতি ও দাম বাড়ে, ধারণক্ষমতা কমে। (Diagram: GeeksforGeeks, "Memory Hierarchy Design".)*

6. **Write down the difference between RAM and ROM.** *[DESCO Sub-Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)], [DMLC Assistant Teacher (ICT) 2021 compact it 826 (ET: N/A)]*

Answer: `RAM` is the computer's working memory — fast, read/write and volatile. `ROM` holds permanent firmware — non-volatile and normally read only.

   RAM (Random Access Memory)
   - Holds the operating system, the running programs and the data they are working on.
   - `Volatile`: everything is lost when the power goes off.
   - Both `read and write` at full speed.
   - Types: `SRAM` (flip-flop cell, no refresh, fast, used for cache) and `DRAM` (capacitor cell, needs refresh, cheap, used for main memory).

   ROM (Read Only Memory)
   - Holds the firmware the machine needs at power-on: the BIOS/UEFI, the bootstrap loader, and the fixed program of an embedded device.
   - `Non-volatile`: contents survive a power cut.
   - Written by the manufacturer, or rewritten only slowly and with a special procedure.
   - Types: `MROM`, `PROM`, `EPROM`, `EEPROM`, `Flash`.

   Difference

   | Point | RAM | ROM |
   |---|---|---|
   | Full form | Random Access Memory | Read Only Memory |
   | Volatility | Volatile — data lost at power-off | Non-volatile — data retained |
   | Read / write | Both, freely | Read normally; writing is slow or impossible |
   | Speed | Very fast | Slower to write, comparable to read |
   | Capacity | Large (4-64 GB) | Small (KB to a few MB) |
   | Cost per byte | Higher | Lower |
   | Contents | Programs and data currently in use | Firmware, BIOS, bootstrap loader |
   | Modified by the user | Yes, constantly | No, or rarely |
   | Types | SRAM, DRAM | MROM, PROM, EPROM, EEPROM, Flash |
   | Power consumption | Higher (DRAM needs refresh) | Lower |
   | Used for | Temporary working storage | Permanent instructions |

   - How they work together at start-up: the CPU can execute nothing without instructions, and RAM is empty at power-on. So the processor begins by fetching from `ROM`, which runs the BIOS, tests the hardware, and loads the operating system from disk into `RAM`. From that point the machine runs out of RAM.

7. **Differentiate among CPU register, Cache memory, Main memory and Secondary memory.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 510 (ET: MIST)]*

Answer: These four are successive levels of the `memory hierarchy`. Moving away from the CPU, storage becomes larger and cheaper but much slower.
   ```
      CPU Register  ->  Cache  ->  Main memory  ->  Secondary memory
      fastest                                         slowest
      smallest                                        largest
      costliest per byte                              cheapest per byte
   ```

   - CPU register: storage inside the CPU for current operands/addresses; ~1 cycle access; a few dozen 32/64-bit registers; managed by the compiler/ISA (PC, IR, accumulator, AX, flags).
   - Cache: small, very fast SRAM on/beside the CPU (L1~4cyc, L2~12, L3~40); hardware-managed; hides main-memory latency.
   - Main memory (RAM): working memory holding the OS and running programs; ~50-100ns (~200 cycles); 4-64GB; DRAM, volatile, OS-managed via virtual memory; the CPU addresses it directly, so a program must be loaded here to run.
   - Secondary memory: permanent bulk storage (HDD/SSD/optical/pen drive); tens of µs (SSD) to ms (HDD) — thousands to millions of times slower than RAM; TB capacity, cheapest per byte, non-volatile; the CPU can't execute from it directly, managed by the file system.

   | Point | CPU register | Cache | Main memory | Secondary memory |
   |---|---|---|---|---|
   | Access time | ~1 cycle | 4-40 cycles | ~200 cycles | 10^4 to 10^7 cycles |
   | Capacity | Bytes | KB to MB | GB | TB |
   | Technology | Flip-flops | SRAM | DRAM | Magnetic or NAND flash |
   | Cost per byte | Highest | Very high | Moderate | Lowest |
   | Volatile | Yes | Yes | Yes | No |
   | Managed by | Compiler/ISA | Hardware | Operating system | File system |
   | CPU can execute from it | Yes | Yes | Yes | No |

   - Why the hierarchy works: the `principle of locality` — a program reuses the same instructions/data (temporal) and accesses neighbouring addresses (spatial), so a small fast level satisfies most requests and the slow levels are reached only occasionally.

   Where each one sits
   ![A memory hierarchy pyramid with CPU registers at the top, followed by cache, main memory and secondary storage, annotated with relative speed, cost and capacity](images/memory-hierarchy-gfg.webp)

   *Order by access time: **register (< 1 ns) → cache (1–10 ns) → main memory (~100 ns) → secondary storage (ms)**. Each step down is roughly an order of magnitude slower and an order of magnitude cheaper per bit. (Diagram: GeeksforGeeks, "Memory Hierarchy Design".)*

8. **What do you mean by memory organization? Write the different between SRAM and DRAM.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 558 (ET: BIBM)]*

Answer: Memory organization
   - `Memory organization` is how the memory of a computer is `structured, addressed and connected` to the processor so that data can be stored and retrieved efficiently.

   It covers
   - Addressing (an n-bit address bus reaches 2^n locations: 16 lines->64KB, 20->1MB, 32->4GB) and word size (bits per access: 8/16/32/64).
   - The memory hierarchy (registers, cache, main memory, secondary storage trading speed against cost/capacity).
   - Memory mapping/decoding (a decoder selects one chip per address range) and interleaving (spreading consecutive addresses across banks for parallel access).
   - Chip organisation (e.g. a `1K x 8` chip has 1024 locations of 8 bits; several combine to widen the word or extend the address range).
   - Virtual memory, paging and segmentation (giving each process its own address space larger than physical RAM).
   - Cache organisation (direct-mapped/set-associative/fully associative, replacement and write policy) and memory-mapped vs isolated I/O.

   Example of combining chips
   ```
      Required : 4K x 8 memory
      Available: 1K x 8 chips

      Number of chips = 4K / 1K = 4 chips in series (to extend the address range)

      Each chip needs 10 address lines (2^10 = 1K)
      2 more lines go to a 2-to-4 decoder to select which chip
      Total : 12 address lines -> 2^12 = 4K locations
   ```

   SRAM versus DRAM
   - `SRAM`: 6-transistor flip-flop cell, holds its value with no refresh while powered; fast but large/expensive per bit.
   - `DRAM`: 1 transistor + 1 capacitor cell; the charge leaks so every row needs refreshing thousands of times a second; slower but tiny/cheap per bit, enabling huge capacities.

   | Point | SRAM | DRAM |
   |---|---|---|
   | Cell structure | 6 transistors (flip-flop) | 1 transistor + 1 capacitor |
   | Refresh required | No | Yes, every few ms |
   | Access time | 1-10 ns | 50-70 ns |
   | Density/cost | Low density, high cost/bit | High density, low cost/bit |
   | Capacity per chip | KB to MB | GB |
   | Used in | Cache memory, registers | Main memory |

   - Both are volatile. The trade is simple: `SRAM buys speed with area, DRAM buys capacity with refresh overhead` — so a computer uses a little SRAM as cache in front of a lot of DRAM.

9. **What is dual channel RAM? Difference between single In-Line and Dual In-Line Memory Module.** *[BITAC Assistant Programmer 27.10.2023 compact it 559 (ET: BUTEX)]*

Answer: Dual channel RAM
   - `Dual channel` is a memory configuration where the memory controller uses `two independent 64-bit paths` to RAM simultaneously instead of one, doubling theoretical bandwidth (128 bits/transfer).
   ```
      Single channel : CPU <--- 64-bit path ---> RAM
      Dual channel   : CPU <--- 64-bit path ---> RAM stick A
                           <--- 64-bit path ---> RAM stick B    (in parallel)
   ```
   - Requires two/four modules in the correct paired slots, ideally matched in capacity/speed/timings, with a controller that supports it.
   - Gains: 10-30% more bandwidth in memory-bound work, much more for integrated GPUs (which share system RAM); little benefit for ordinary office use. `2x8GB beats 1x16GB` at the same price. Triple/quad/octa channel exist on workstation/server platforms.

   SIMM vs DIMM
   - `SIMM` (Single In-line Memory Module): the two edge-connector sides are electrically joined (one effective row of contacts); 30-pin (8-bit) or 72-pin (32-bit); needed in matched pairs for a 64-bit bus; 5V, obsolete (FPM/EDO).
   - `DIMM` (Dual In-line Memory Module): the two sides are electrically independent, doubling usable connections; 168-288 pin, 64-bit path; installable singly; 3.3V down to 1.1V.

   | Point | SIMM | DIMM |
   |---|---|---|
   | Contacts on two sides | Connected — one row | Independent — two rows |
   | Data path width | 8 or 32 bits | 64 bits |
   | Pins | 30 or 72 | 168-288 |
   | Installed | In matched pairs | Singly |
   | Voltage | 5V | 3.3V down to 1.1V |
   | Memory type | FPM, EDO | SDRAM, DDR-DDR5 |
   | Status | Obsolete | Current standard |

   - The laptop version of a DIMM is the `SO-DIMM`. Note: `dual channel` (a motherboard/CPU feature, how many paths exist) and `dual in-line` (a module's physical wiring) are unrelated despite the similar names.

10. **What is the difference between Dynamic RAM and Static RAM?** *[NPCBL Junior Assistant Manager (ICT) 2022 compact it 642 (ET: BUET)]*

Answer: Both are volatile read/write memories. The difference is the `cell design`, and everything else follows from it.

    `SRAM` (Static RAM)
    - Each cell is a `flip-flop` built from `6 transistors`. It holds its value as long as power is applied.
    - `Static` means no refreshing is needed — the cross-coupled inverters keep reinforcing the stored bit.
    - Fast, but a 6-transistor cell is large and expensive, so capacity is limited.

    `DRAM` (Dynamic RAM)
    - Each cell is `1 transistor + 1 capacitor`. The bit is the charge on that capacitor.
    - `Dynamic` means the charge leaks away, so every row must be `refreshed` — read and written back — every few milliseconds.
    - A one-transistor cell is tiny, so DRAM is cheap and very dense.

    ```
       SRAM cell (6T)                DRAM cell (1T1C)

          Vdd    Vdd                    word line
           |      |                         |
          |‾|    |‾|                      --|
          |_|    |_|                        |
           +--><--+   cross-coupled       -----  capacitor
           |      |   inverters            ---
          |‾|    |_|                        |
          |_|    | |                       GND
           |      |                    bit line
          GND    GND
    ```

    Difference

    | Point | SRAM | DRAM |
    |---|---|---|
    | Cell structure | 6 transistors (flip-flop) | 1 transistor + 1 capacitor |
    | Refresh required | No | Yes, every few milliseconds |
    | Access time | 1-10 ns | 50-70 ns |
    | Speed | Much faster | Slower |
    | Density | Low | Very high |
    | Capacity per chip | KB to MB | GB |
    | Cost per bit | High | Low |
    | Power when idle | Low | Higher — refresh runs constantly |
    | Power when active | Higher | Lower |
    | Extra circuitry | None | Refresh controller needed |
    | Heat | Lower | Higher |
    | Used in | Cache (L1, L2, L3), registers | Main memory (the RAM sticks) |
    | Volatile | Yes | Yes |
    | Types | Asynchronous, synchronous, pipeline burst | SDRAM, DDR, DDR2-DDR5 |

    - The trade-off in one line: `SRAM buys speed by spending area; DRAM buys capacity by accepting refresh overhead`.
    - That is exactly why a computer uses both — a few megabytes of SRAM as cache sitting in front of many gigabytes of DRAM. The cache hides the DRAM's latency, and the DRAM supplies the capacity the cache cannot.

11. **Give classification of memory. Differentiate between RAM and ROM.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 664 (ET: N/A)]*

Answer: Classification of memory

    1. By position in the hierarchy
    ```
       Registers          : inside the CPU, ~1 cycle, a few hundred bytes
       Cache memory       : L1, L2, L3 - SRAM, 4-40 cycles, KB to MB
       Primary (main)     : RAM and ROM, ~200 cycles, GB
       Secondary          : hard disk, SSD, optical disc, TB
       Tertiary / backup  : magnetic tape, cloud - archival
    ```
    - Speed and cost per byte fall going down; capacity rises.

    2. By volatility
    ```
       Volatile     : contents lost at power-off   -> RAM, cache, registers
       Non-volatile : contents retained            -> ROM, HDD, SSD, flash
    ```

    3. Primary memory by type
    ```
       RAM - volatile, read/write
            SRAM : 6-transistor flip-flop cell, no refresh, fast, used for cache
            DRAM : 1 transistor + 1 capacitor, needs refresh, cheap,
                   used for main memory (SDRAM, DDR to DDR5)

       ROM - non-volatile, holds firmware
            MROM   : masked, fixed by the manufacturer
            PROM   : programmable once by the user
            EPROM  : erased by ultraviolet light, whole chip at a time
            EEPROM : erased electrically, byte by byte, in circuit
            Flash  : block-erasable EEPROM - BIOS, SSD, pen drive
    ```

    4. Secondary memory by technology
    ```
       Magnetic      : hard disk, floppy disk, magnetic tape
       Optical       : CD, DVD, Blu-ray
       Semiconductor : SSD, pen drive, SD card (all flash)
    ```

    5. By access method
    ```
       Random access     : any location reached directly - RAM, SSD
       Sequential access : must pass through everything before it - tape
       Direct access     : a mixture - hard disk
       Associative       : searched by content, not by address - cache tags
    ```

    Difference between RAM and ROM

    | Point | RAM | ROM |
    |---|---|---|
    | Full form | Random Access Memory | Read Only Memory |
    | Volatility | Volatile — lost at power-off | Non-volatile — retained |
    | Read / write | Both, at full speed | Read normally; writing slow or impossible |
    | Capacity | Large (4-64 GB) | Small (KB to a few MB) |
    | Cost per byte | Higher | Lower |
    | Speed | Very fast | Slower to write |
    | Contents | Programs and data in use now | Firmware, BIOS, bootstrap loader |
    | Changed by the user | Constantly | Rarely or never |
    | Types | SRAM, DRAM | MROM, PROM, EPROM, EEPROM, Flash |
    | Power use | Higher (DRAM refresh) | Lower |
    | Purpose | Temporary working storage | Permanent instructions |

    - How they cooperate at start-up: RAM is empty at power-on, so the CPU begins fetching from `ROM`. The BIOS there tests the hardware and loads the operating system from disk into `RAM`, and from that point the machine runs out of RAM.

   The classification
   ![A memory hierarchy pyramid showing registers, cache, main memory and secondary storage in order of decreasing speed](images/memory-hierarchy-gfg.webp)

   ***RAM** is volatile and read-write — it loses everything at power-off. **ROM** is non-volatile and read-mostly — it keeps the firmware that starts the machine. (Diagram: GeeksforGeeks, "Memory Hierarchy Design".)*

12. **(গ) Primary Memory and Secondary Memory এর উদাহরণসহ তুলনামূলক আলোচনা করুন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 705 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Primary memory
    - The memory the CPU can `address directly`. A program must be loaded here before it can run.
    - Fast, expensive per byte, and small in capacity.
    - Two kinds:
    ```
       RAM : volatile, read/write, holds the OS and running programs
             SRAM (cache) and DRAM (main memory)

       ROM : non-volatile, holds firmware - BIOS, bootstrap loader
             MROM, PROM, EPROM, EEPROM, Flash
    ```
    - Examples: DDR4 RAM modules, cache memory, the BIOS chip.

    Secondary memory
    - Permanent bulk storage that the CPU `cannot address directly`. Data must first be copied into primary memory.
    - Slow, cheap per byte, and very large in capacity. Non-volatile.
    ```
       Magnetic      : hard disk, magnetic tape, floppy disk
       Optical       : CD, DVD, Blu-ray
       Semiconductor : SSD, pen drive, SD card
    ```
    - Examples: a 1 TB hard disk, a 512 GB SSD, a 32 GB pen drive.

    Comparison

    | Point | Primary memory | Secondary memory |
    |---|---|---|
    | CPU access | Direct | Not direct — must go through primary |
    | Speed | Very fast (ns) | Slow (microseconds to milliseconds) |
    | Capacity | Small (GB) | Large (TB) |
    | Cost per byte | High | Very low |
    | Volatility | RAM volatile, ROM non-volatile | Always non-volatile |
    | Purpose | Hold programs and data in use now | Store everything permanently |
    | Data retention | Only while powered (RAM) | Retained for years |
    | Technology | Semiconductor | Magnetic, optical, flash |
    | Portability | Fixed inside the machine | Often removable |
    | Also called | Main memory, internal memory | Auxiliary memory, external storage |
    | Examples | RAM, ROM, cache | HDD, SSD, DVD, pen drive |

    How they work together
    ```
       1. A program file sits on the hard disk (secondary).
       2. The user runs it; the OS COPIES it into RAM (primary).
       3. The CPU executes it from RAM.
       4. Results are written back to the disk to be kept permanently.
    ```
    - The reason for the split is economic: fast memory is expensive, so a computer uses a small amount of it for the work in hand and a large amount of cheap slow storage for everything else.

13. **Write down the difference between SRAM and DRAM.** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 718 (ET: N/A)]*

Answer: Both are volatile read/write memories, and every difference follows from the `cell design`.

    `SRAM` (Static RAM)
    - Each cell is a `flip-flop` of `6 transistors`, which holds its value as long as power is applied.
    - `No refresh` is needed — the cross-coupled inverters keep reinforcing the bit.
    - Fast, but the large cell makes it costly and limits capacity.

    `DRAM` (Dynamic RAM)
    - Each cell is `1 transistor + 1 capacitor`, storing the bit as charge.
    - The charge leaks away, so every row must be `refreshed` every few milliseconds.
    - The tiny cell makes it very dense and cheap.

    Difference

    | Point | SRAM | DRAM |
    |---|---|---|
    | Cell | 6 transistors (flip-flop) | 1 transistor + 1 capacitor |
    | Refresh needed | No | Yes, every few milliseconds |
    | Access time | 1-10 ns | 50-70 ns |
    | Speed | Much faster | Slower |
    | Density | Low | Very high |
    | Capacity per chip | KB to MB | GB |
    | Cost per bit | High | Low |
    | Idle power | Low | Higher — refresh runs constantly |
    | Extra circuitry | None | Refresh controller required |
    | Heat generated | Less | More |
    | Used in | Cache (L1, L2, L3), registers | Main memory (RAM sticks) |
    | Volatile | Yes | Yes |
    | Types | Asynchronous, synchronous, pipeline burst | SDRAM, DDR, DDR2 to DDR5 |

    - The trade-off in one line: `SRAM buys speed by spending silicon area; DRAM buys capacity by accepting the cost of refreshing`.
    - Both are used together in every computer — a few megabytes of SRAM cache in front of many gigabytes of DRAM. The cache hides the DRAM's latency; the DRAM supplies the capacity.

14. **(ক) Data transfer rate এর ভিত্তিতে নিম্নোক্ত memory/storage device গুলোকে বেশী থেকে কম ক্রমানুসারে সাজান। (i) Flash drive (ii) SSD (iii) Cache memory (iv) DVD (v) RAM (vi) Magnetic HD** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 767 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Arranged from the `highest` data transfer rate to the `lowest`:
    ```
       1. Cache memory      (iii)
       2. RAM               (v)
       3. SSD               (ii)
       4. Magnetic HD       (vi)
       5. Flash drive       (i)
       6. DVD               (iv)
    ```

    Typical transfer rates

    | Rank | Device | Typical transfer rate | Technology |
    |---|---|---|---|
    | 1 | Cache memory | 100 GB/s to 1 TB/s | SRAM, on the CPU die |
    | 2 | RAM | 20-50 GB/s (DDR4/DDR5) | DRAM, on the memory bus |
    | 3 | SSD | 500 MB/s (SATA) to 7 GB/s (NVMe) | NAND flash, PCIe or SATA |
    | 4 | Magnetic hard disk | 100-200 MB/s | Rotating magnetic platter |
    | 5 | Flash drive (pen drive) | 20-400 MB/s (USB 2.0 to 3.x) | NAND flash over USB |
    | 6 | DVD | 1.3-22 MB/s (1x to 16x) | Optical, laser reading a disc |

    Why the order comes out this way
    - `Cache` is SRAM built onto the processor die itself, only millimetres from the ALU, with an extremely wide internal bus. Nothing else is close.
    - `RAM` is DRAM on the motherboard, reached over a dedicated 64-bit (or 128-bit dual-channel) memory bus at gigahertz rates.
    - `SSD` has no moving parts, so there is no seek time, but it is reached over PCIe or SATA, which is far narrower and slower than the memory bus.
    - `Magnetic HD` must physically move a head and wait for the platter to rotate under it. Sequential transfer is respectable, but random access costs milliseconds.
    - `Flash drive` uses the same kind of NAND flash as an SSD, but with a cheap controller, fewer parallel chips and the USB bus as a bottleneck. A USB 2.0 drive is limited to about 40 MB/s.
    - `DVD` is slowest of all: a laser reads a spinning plastic disc, and even 16x speed is only about 22 MB/s.

    - Two related points worth stating. First, `random access` widens the gap far more than sequential transfer does — an SSD is roughly 100 times faster than a hard disk at random reads but only 3-5 times faster sequentially. Second, this order is exactly the `memory hierarchy`: speed falls and capacity rises as you move away from the CPU.

15. **Which of the following is non volatile memory? (a) SRAM (b) DRAM (c) ROM (d) HDD** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*

Answer: The non-volatile options are `(c) ROM` and `(d) HDD`.

    - `Non-volatile` memory keeps its contents when the power is switched off. `Volatile` memory loses everything.

    Option by option
    ```
       (a) SRAM : VOLATILE
           Each cell is a 6-transistor flip-flop. It holds its value only while
           power is applied. Used for cache memory.

       (b) DRAM : VOLATILE
           Each cell is 1 transistor + 1 capacitor. The charge leaks away, so
           it must be refreshed, and everything is lost at power-off.
           Used for main memory.

       (c) ROM  : NON-VOLATILE
           Holds firmware - the BIOS and bootstrap loader - which must survive
           a power cut, since the machine has to start from it.

       (d) HDD  : NON-VOLATILE
           Data is stored as magnetic polarity on a platter, which does not
           depend on power at all.
    ```

    - If the question expects a `single` answer from the memory devices proper, it is `(c) ROM`, because SRAM, DRAM and ROM are all semiconductor memories and only ROM among them is non-volatile. A hard disk is secondary storage rather than memory, though it is certainly non-volatile too.

    Volatile and non-volatile at a glance

    | Type | Volatile? | Used for |
    |---|---|---|
    | Registers | Yes | Current operands inside the CPU |
    | SRAM (cache) | Yes | Hiding main-memory latency |
    | DRAM (main memory) | Yes | Running programs and their data |
    | ROM / EEPROM / Flash | No | Firmware, BIOS, embedded programs |
    | HDD, SSD, optical, tape | No | Permanent file storage |

    - Why it matters at start-up: RAM is empty when the machine is switched on, so the CPU must begin executing from `non-volatile` ROM. The BIOS there tests the hardware and loads the operating system from the disk into RAM.

16. **(b) Here are given 4 types of different memory. Which memory is the faster? Write in sequence order in the following figure: Register, Hard disk, Cache, RAM.** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 821 (ET: BUET)]*

Answer: In order from `fastest` to `slowest`:
    ```
       1. Register
       2. Cache
       3. RAM
       4. Hard disk
    ```

    The memory hierarchy
    ```
                  /\
                 /  \        1. REGISTER   ~1 cycle       bytes
                /----\       2. CACHE      4-40 cycles    KB-MB
               /------\      3. RAM        ~200 cycles    GB
              /--------\     4. HARD DISK  10^7 cycles    TB
             /__________\

       Going down : slower, larger, cheaper per byte
       Going up   : faster, smaller, costlier per byte
    ```

    Why the order is this way

    | Rank | Memory | Access time | Location | Technology |
    |---|---|---|---|---|
    | 1 | Register | ~1 clock cycle (0.3 ns) | Inside the CPU | Flip-flops |
    | 2 | Cache | 4-40 cycles (1-15 ns) | On or beside the CPU die | SRAM |
    | 3 | RAM | ~200 cycles (50-100 ns) | On the motherboard | DRAM |
    | 4 | Hard disk | 5-10 milliseconds | Separate drive | Magnetic platter |

    - `Register` is inside the ALU's own data path, so the value is already where it is needed. Nothing can be faster.
    - `Cache` is SRAM millimetres away on the same die, with a very wide internal bus.
    - `RAM` is DRAM on the motherboard, reached over the external memory bus, and its capacitor cells are inherently slower than flip-flops.
    - `Hard disk` has to move a mechanical head and wait for the platter to spin under it. It is roughly `a million times` slower than RAM — the largest single gap in the whole hierarchy, and the reason SSDs replaced hard disks for system drives.

    The size of the gap, put in human terms
    ```
       If a register access took 1 second, then

          cache  would take about 10 seconds
          RAM    would take about 3 minutes
          HDD    would take about 4 months
    ```

    - Why the hierarchy works at all: the `principle of locality`. A program reuses the same instructions and data repeatedly (`temporal locality`) and reads neighbouring addresses (`spatial locality`), so a small fast level satisfies most requests and the slow levels are reached only occasionally.

17. **RAM and ROM difference লিখ?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) `RAM` is the computer's working memory — fast, read/write and volatile. `ROM` holds permanent firmware — non-volatile and normally read only.

    RAM (Random Access Memory)
    - Holds the operating system, the running programs and the data being worked on.
    - `Volatile`: everything is lost when the power goes off.
    - Freely `read and written` at full speed.
    - Types: `SRAM` (flip-flop cell, no refresh, fast, used for cache) and `DRAM` (capacitor cell, needs refresh, cheap, used for main memory).

    ROM (Read Only Memory)
    - Holds the firmware needed at power-on: the BIOS/UEFI, the bootstrap loader, and the fixed program of an embedded device.
    - `Non-volatile`: the contents survive a power cut.
    - Written by the manufacturer, or rewritten only slowly with a special procedure.
    - Types: `MROM`, `PROM`, `EPROM`, `EEPROM`, `Flash`.

    Difference

    | Point | RAM | ROM |
    |---|---|---|
    | Full form | Random Access Memory | Read Only Memory |
    | Volatility | Volatile | Non-volatile |
    | Read / write | Both | Read normally; writing slow or impossible |
    | Speed | Very fast | Slower to write |
    | Capacity | Large (4-64 GB) | Small (KB to a few MB) |
    | Cost per byte | Higher | Lower |
    | Contents | Programs and data in use | Firmware, BIOS |
    | Changed by the user | Constantly | Rarely or never |
    | Types | SRAM, DRAM | MROM, PROM, EPROM, EEPROM, Flash |
    | Power consumption | Higher | Lower |
    | Purpose | Temporary working storage | Permanent instructions |

    - How they cooperate at start-up: RAM is empty at power-on, so the CPU begins fetching from `ROM`. The BIOS there tests the hardware and loads the operating system from disk into `RAM`, after which the machine runs out of RAM.

18. **(a) Write the difference between: (i) RAM and ROM (ii) Open source software and Proproetary software.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1023-1024 (ET: N/A)]*

Answer: (i) RAM and ROM

    `RAM` is the working memory: fast, read/write, volatile, holding the operating system and the running programs. `ROM` holds permanent firmware: non-volatile and normally read only.

    | Point | RAM | ROM |
    |---|---|---|
    | Full form | Random Access Memory | Read Only Memory |
    | Volatility | Volatile — lost at power-off | Non-volatile — retained |
    | Read / write | Both, freely | Read normally; writing slow or impossible |
    | Speed | Very fast | Slower to write |
    | Capacity | Large (4-64 GB) | Small (KB to a few MB) |
    | Cost per byte | Higher | Lower |
    | Contents | Programs and data in use now | BIOS, bootstrap loader, firmware |
    | Types | SRAM, DRAM | MROM, PROM, EPROM, EEPROM, Flash |
    | Purpose | Temporary working storage | Permanent instructions |

    - At power-on, RAM is empty, so the CPU must start from `ROM`. The BIOS there tests the hardware and loads the operating system from disk into `RAM`.

    (ii) Open source software and proprietary software

    `Open source software` publishes its `source code` under a licence that allows anyone to read, modify and redistribute it. `Proprietary software` keeps the source code secret and is licensed only as a compiled binary, under conditions set by the owner.

    | Point | Open source software | Proprietary software |
    |---|---|---|
    | Source code | Public, freely available | Secret, kept by the vendor |
    | Cost | Usually free | Paid licence |
    | Modification | Allowed and encouraged | Prohibited by licence |
    | Redistribution | Allowed under the licence | Prohibited |
    | Licence | GPL, Apache, MIT, BSD | EULA, per-seat or subscription |
    | Developed by | A community of contributors | One company's employees |
    | Support | Community forums; paid support optional | Official vendor support included |
    | Security | Many eyes can find and fix bugs | Depends on the vendor; flaws stay hidden |
    | Updates | Frequent, community driven | On the vendor's schedule |
    | Vendor lock-in | Low — the code can be forked | High |
    | Customisation | Complete | None beyond what is offered |
    | Accountability | No single party responsible | The vendor is contractually responsible |
    | Examples | Linux, Apache, MySQL, LibreOffice, Firefox, Android | Windows, macOS, MS Office, Oracle, Photoshop |

    - Practical trade: open source gives `control and low cost` but requires in-house skill; proprietary gives `support and accountability` but costs money and creates dependence on the vendor. Many organisations, including government offices, mix the two — Linux servers running proprietary application software.

19. **(b) Outline the functions performed by memory. List some factors upon which memory can be classified.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1024 (ET: N/A)]*

Answer: Functions performed by memory
    - `Store the program` currently being executed, so the CPU can fetch its instructions.
    - `Store the data` the program is working on, and the intermediate and final results.
    - `Hold the operating system` and the firmware needed to start the machine.
    - `Store files permanently` for future use — the job of secondary memory.
    - `Supply the CPU on demand`, delivering an instruction or an operand whenever it is requested.
    - `Act as a buffer` between devices working at different speeds — a print spooler, a disk cache, an I/O buffer.
    - `Provide addressability`: every location has a unique address, so any item can be found directly.
    - `Support multiprogramming`, by holding several processes at once with protection between them.
    - `Provide virtual memory`, so that a program larger than physical RAM can still run, with the operating system swapping pages to disk.
    - `Retain data without power`, in the non-volatile levels.

    Factors on which memory is classified

    1. `Volatility`
    ```
       Volatile     : contents lost at power-off  -> RAM, cache, registers
       Non-volatile : contents retained           -> ROM, HDD, SSD, flash
    ```

    2. `Position in the hierarchy and proximity to the CPU`
    ```
       Registers -> Cache -> Primary (RAM, ROM) -> Secondary -> Tertiary
    ```

    3. `Access method`
    ```
       Random access     : any location reached directly - RAM, SSD
       Sequential access : must pass through everything before it - magnetic tape
       Direct access     : a mixture of the two - hard disk
       Associative       : searched by content rather than address - cache tags
    ```

    4. `Read / write capability`
    ```
       Read-write   : RAM, hard disk
       Read-only    : ROM, CD-ROM
       Write-once   : PROM, CD-R
       Read-mostly  : EPROM, EEPROM, Flash
    ```

    5. `Technology used`
    ```
       Semiconductor : RAM, ROM, cache, SSD, pen drive
       Magnetic      : hard disk, floppy disk, magnetic tape
       Optical       : CD, DVD, Blu-ray
    ```

    6. `Speed / access time`
    ```
       Registers ~1 cycle , cache 4-40 , RAM ~200 , SSD 10^4 , HDD 10^7
    ```

    7. `Capacity` — bytes for registers, kilobytes to megabytes for cache, gigabytes for RAM, terabytes for disks.

    8. `Cost per bit` — highest for registers, lowest for tape and optical media.

    9. `Physical location` — internal (on the motherboard or the CPU) or external (removable drives, cloud).

    10. `Portability` — fixed (RAM, internal hard disk) or removable (pen drive, SD card, DVD).

    11. `Power consumption and volatility of the storage mechanism` — DRAM needs constant refreshing; SRAM and flash do not.

    - The classification matters because it explains the `hierarchy`: fast memory is expensive and small, slow memory is cheap and large, so a computer uses a little of each and relies on the `principle of locality` to make the arrangement work.

20. **(c) Given below the list of some memory devices. Identify which are semi-conductor, optical and magnetic memory. CD, RAM, Floppy Disk, Hard Disk, ROM, DVD.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1024 (ET: N/A)]*

Answer: The six devices classified by the technology that stores the data.

    Semiconductor memory
    ```
       RAM
       ROM
    ```
    - Data is held in `transistors and capacitors` on a silicon chip. There are no moving parts, so access is very fast — nanoseconds.
    - `RAM` is volatile; `ROM` is non-volatile.
    - Other examples: cache, SSD, pen drive, SD card, EEPROM, flash.

    Magnetic memory
    ```
       Floppy Disk
       Hard Disk
    ```
    - Data is stored as the `direction of magnetisation` of tiny regions on a coated surface. A read/write head moves over a spinning platter.
    - Non-volatile, mechanical, and therefore slow — milliseconds — but very cheap per byte and large in capacity.
    - Other examples: magnetic tape, magnetic drum.

    Optical memory
    ```
       CD
       DVD
    ```
    - Data is stored as microscopic `pits and lands` burned into a reflective layer, and read by a `laser` that detects the change in reflection.
    - Non-volatile, removable, cheap to duplicate, but slow and limited in capacity.
    - Other examples: Blu-ray, CD-R, CD-RW, DVD-R.

    Summary

    | Device | Category | How data is stored | Volatile? |
    |---|---|---|---|
    | CD | Optical | Pits and lands read by a laser | No |
    | RAM | Semiconductor | Charge in transistors and capacitors | Yes |
    | Floppy Disk | Magnetic | Magnetised regions on a flexible disc | No |
    | Hard Disk | Magnetic | Magnetised regions on a rigid platter | No |
    | ROM | Semiconductor | Fixed transistor pattern or trapped charge | No |
    | DVD | Optical | Pits and lands, denser than CD | No |

    Capacity and speed, for comparison
    ```
       Floppy Disk : 1.44 MB     obsolete
       CD          : 700 MB      1.3-7.8 MB/s
       DVD         : 4.7-8.5 GB  1.3-22 MB/s
       Hard Disk   : 500 GB-20 TB  100-200 MB/s
       RAM         : 4-64 GB     20-50 GB/s
       ROM         : KB to MB    comparable to RAM for reading
    ```

    - The trend to note: semiconductor storage has been steadily replacing both of the others. `SSDs` (semiconductor) have displaced hard disks in laptops, and `pen drives` and cloud storage have displaced CDs and DVDs entirely.

21. **How Maximum size of memory (RAM) is needed that can be addressed by 32-bit system.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1031 (ET: BUET)]*

Answer: The amount of memory a processor can address is set by the width of its `address bus`.
    ```
       Addressable memory = 2^(number of address lines) x (size of one location)
    ```
    - In almost every modern computer each location holds `one byte` — this is `byte addressing`.

    Calculation for a 32-bit system
    ```
       Number of address lines = 32

       Number of addressable locations = 2^32
                                       = 4,294,967,296 locations

       Each location = 1 byte

       Total = 4,294,967,296 bytes
    ```

    Convert to convenient units
    ```
       4,294,967,296 bytes
          / 1024 = 4,194,304 KB
          / 1024 = 4,096 MB
          / 1024 = 4 GB
    ```
    ```
       Maximum addressable RAM = 4 GB
    ```

    Shortcut worth memorising
    ```
       2^10 = 1 K        2^20 = 1 M        2^30 = 1 G

       2^32 = 2^2 x 2^30 = 4 x 1 G = 4 GB
    ```

    Why a 32-bit machine usually shows less than 4 GB
    - Part of that 4 GB address space is reserved for hardware, not for RAM: graphics card memory, BIOS ROM, PCI device windows and I/O mapping. This is `memory-mapped I/O`.
    - So a 32-bit Windows system with 4 GB installed typically reports only `3.2 to 3.5 GB` as usable. The rest is not missing, it is occupied by device addresses.
    - `PAE` (Physical Address Extension) works around this by widening the physical address to 36 bits, giving 64 GB, though any single process is still limited to 4 GB.

    Other bus widths, for comparison
    ```
       16-bit : 2^16 = 64 KB          (8085)
       20-bit : 2^20 = 1 MB           (8086)
       32-bit : 2^32 = 4 GB
       64-bit : 2^64 = 16 EB in theory
                in practice 48 address lines are implemented -> 256 TB
    ```

    - The distinction to state clearly: the `data bus` decides how many bits move per transfer and therefore the speed; the `address bus` decides how much memory can be reached and therefore the capacity. The two are independent.

22. **What is access time and transfer time?** *[Bangladesh Television Assistant Programmer 2019 compact it 1066 (ET: N/A)]*

Answer: Both describe how long a memory or storage operation takes, but they measure different parts of it.

    Access time
    - The time from the moment a request is issued until the `first` item of data is available.
    - It is the `latency` — the waiting part of the operation, and it does not depend on how much data is being read.
    ```
       Access time = seek time + rotational latency + controller overhead
    ```
    - For a hard disk:
    ```
       Seek time          : moving the head to the right track   ~4-9 ms
       Rotational latency : waiting for the sector to arrive     ~2-4 ms
       Total access time  : ~5-12 ms
    ```
    - For semiconductor memory there is no mechanical part, so access time is the electrical delay only:
    ```
       Register :  ~0.3 ns        Cache : 1-15 ns
       RAM      :  50-100 ns      SSD   : 20-100 microseconds
    ```

    Transfer time
    - The time taken to actually `move the data` once it has been found. It depends directly on how much data there is.
    ```
       Transfer time = amount of data / transfer rate
    ```
    - Example: reading 10 MB from a disk whose transfer rate is 200 MB/s
    ```
       Transfer time = 10 / 200 = 0.05 s = 50 ms
    ```

    Total time for one operation
    ```
       Total time = access time + transfer time
    ```
    ```
       Reading one 512-byte sector from a hard disk :
          access time   = 10 ms          (dominates completely)
          transfer time = 512 B / 200 MB/s = 0.0026 ms
          total         ~ 10 ms

       Reading a 100 MB file from the same disk :
          access time   = 10 ms
          transfer time = 100 / 200 = 500 ms   (now dominates)
          total         ~ 510 ms
    ```

    Comparison

    | Point | Access time | Transfer time |
    |---|---|---|
    | Measures | Waiting to reach the data | Moving the data |
    | Also called | Latency | Data transfer / throughput time |
    | Depends on data size | No | Yes, directly proportional |
    | Depends on | Seek, rotation, electrical delay | Transfer rate and amount of data |
    | Units | Nanoseconds to milliseconds | Depends on the amount |
    | Improved by | Faster mechanics, no mechanics at all (SSD) | Wider or faster bus |

    - Why the distinction matters in practice: for `many small random reads` — which is what an operating system does most — `access time` decides performance, and this is exactly where an SSD beats a hard disk by a factor of about a hundred. For `one large sequential read` the transfer rate matters more, and there the gap narrows to three or four times.

23. **(ক) Memory address register and Memory buffer register কী? Primary memory and Secondary memory-এর মধ্যে পার্থক্য লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1069-1070 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Memory Address Register (MAR)
    - Holds the `address` of the memory location the processor is about to read/write; its contents go directly on the `address bus` (a 32-bit MAR addresses 2^32 = 4 GB), and it is `unidirectional` — the CPU only writes into it.

    Memory Buffer Register (MBR), also called the Memory Data Register (MDR)
    - Holds the `data` just read from memory, or about to be written; connected to the `data bus` (width = word size: 8/16/32/64 bits), and `bidirectional` since data travels both ways.

    How they work together
    ```
       MEMORY READ
          1. CPU loads the address into MAR
          2. MAR drives the address bus
          3. CPU asserts READ on the control bus
          4. Memory places the contents on the data bus
          5. MBR latches it
          6. The value is copied from MBR into a working register

       MEMORY WRITE
          1. CPU loads the address into MAR and the data into MBR
          2. MAR drives the address bus, MBR drives the data bus
          3. CPU asserts WRITE
          4. Memory stores the value
    ```
    ```
            CPU                                   MEMORY
       +-------------+                        +-------------+
       |    MAR      |=== address bus =======>|             |
       +-------------+                        |             |
       |    MBR      |<== data bus ==========>|             |
       +-------------+                        +-------------+
       |  control    |--- read / write ------>|             |
       +-------------+                        +-------------+
    ```

    | Point | MAR | MBR / MDR |
    |---|---|---|
    | Holds | The memory address | The data at that address |
    | Connected to | Address bus | Data bus |
    | Direction | Unidirectional (out) | Bidirectional |
    | Width equals | Number of address lines | Word size |
    | Set by | The CPU, before every access | The CPU or the memory |

    Primary versus secondary memory

    `Primary memory` is directly addressable by the CPU; a program must be loaded here before it can run. It is fast, expensive and small — RAM and ROM.

    `Secondary memory` is permanent bulk storage that the CPU cannot address directly; data must be copied into primary memory first. It is slow, cheap and very large — hard disk, SSD, optical disc, pen drive.

    | Point | Primary memory | Secondary memory |
    |---|---|---|
    | CPU access | Direct | Indirect, through primary |
    | Speed | Nanoseconds | Microseconds to milliseconds |
    | Capacity | Gigabytes | Terabytes |
    | Cost per byte | High | Very low |
    | Volatility | RAM volatile, ROM not | Always non-volatile |
    | Purpose | Hold what is running now | Store everything permanently |
    | Technology | Semiconductor | Magnetic, optical, flash |
    | Portability | Fixed | Often removable |
    | Examples | RAM, ROM, cache | HDD, SSD, DVD, pen drive |

24. **(b) Difference between SRAM and DRAM.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1134-1136 (ET: N/A)]*

Answer: Both are volatile read/write memories; every difference follows from the `cell design`.

    `SRAM` (Static RAM)
    - Each cell is a `flip-flop` of `6 transistors`, holding its value as long as power is applied.
    - `No refresh` is needed, because the cross-coupled inverters keep reinforcing the bit.
    - Fast, but the large cell makes it costly and limits capacity.

    `DRAM` (Dynamic RAM)
    - Each cell is `1 transistor + 1 capacitor`, storing the bit as charge.
    - The charge leaks, so every row must be `refreshed` every few milliseconds.
    - The tiny cell makes it dense and cheap, so gigabyte capacities are practical.

    Difference

    | Point | SRAM | DRAM |
    |---|---|---|
    | Cell structure | 6 transistors (flip-flop) | 1 transistor + 1 capacitor |
    | Refresh required | No | Yes, every few milliseconds |
    | Access time | 1-10 ns | 50-70 ns |
    | Speed | Much faster | Slower |
    | Density | Low | Very high |
    | Capacity per chip | KB to MB | GB |
    | Cost per bit | High | Low |
    | Idle power | Low | Higher — refresh runs constantly |
    | Extra circuitry | None | Refresh controller required |
    | Heat | Less | More |
    | Used in | Cache (L1, L2, L3), registers | Main memory |
    | Volatile | Yes | Yes |
    | Types | Asynchronous, synchronous, pipeline burst | SDRAM, DDR to DDR5 |

    - The trade in one line: `SRAM buys speed by spending silicon area; DRAM buys capacity by accepting refresh overhead`.
    - Both appear in every computer — a few megabytes of SRAM cache in front of many gigabytes of DRAM. The cache hides the DRAM's latency while the DRAM supplies the capacity.

25. **Write the Memory faster access time memory in top and lowest access time memory is below from the following memory: [Cache Memory, Register Memory, Main Memory, Magnetic Tapes and Magnetic Disks.]** *[NWPGCL Assistant Engineer (CSE) 2019 compact it 1153 (ET: RUET)]*

Answer: In order from `fastest access time` at the top to `slowest` at the bottom:
    ```
       1. Register Memory
       2. Cache Memory
       3. Main Memory
       4. Magnetic Disks
       5. Magnetic Tapes
    ```

    The hierarchy
    ```
                  /\
                 /  \        1. Register memory   ~0.3 ns      bytes
                /----\       2. Cache memory      1-15 ns      KB-MB
               /------\      3. Main memory       50-100 ns    GB
              /--------\     4. Magnetic disk     5-10 ms      TB
             /----------\    5. Magnetic tape     seconds      TB
            /____________\

       Going down : slower, larger, cheaper per byte
    ```

    | Rank | Memory | Access time | Capacity | Technology | Access method |
    |---|---|---|---|---|---|
    | 1 | Register | ~0.3 ns (1 cycle) | Bytes | Flip-flops in the CPU | Random |
    | 2 | Cache | 1-15 ns | KB to MB | SRAM | Random |
    | 3 | Main memory | 50-100 ns | GB | DRAM | Random |
    | 4 | Magnetic disk | 5-10 ms | GB to TB | Rotating magnetic platter | Direct |
    | 5 | Magnetic tape | Seconds to minutes | TB | Magnetic tape reel | `Sequential` |

    Why this order
    - `Register` sits inside the CPU's own data path, so the value is already where the ALU needs it.
    - `Cache` is SRAM on the same die, only millimetres away, with a very wide internal bus.
    - `Main memory` is DRAM on the motherboard, reached over the external memory bus, and its capacitor cells are inherently slower than flip-flops.
    - `Magnetic disk` must move a mechanical head and wait for the platter to rotate — milliseconds, about a million times slower than RAM.
    - `Magnetic tape` is worst of all because it is `sequential access`: to reach data in the middle, the whole tape before it must be wound past the head. That is why tape survives only for backup and archiving, where cost per terabyte matters and access speed does not.

    The size of the gaps, in human terms
    ```
       If a register access took 1 second, then

          cache        ~ 10 seconds
          main memory  ~ 3 minutes
          hard disk    ~ 4 months
          tape         ~ years
    ```

    - Why the hierarchy works: the `principle of locality`. A program reuses the same instructions and data (temporal locality) and reads neighbouring addresses (spatial locality), so a small fast level answers most requests and the slow levels are reached rarely.

   Fastest to slowest
   ![The memory pyramid ordered by access time, registers at the top and secondary storage at the base](images/memory-hierarchy-gfg.webp)

   *Register → L1 cache → L2 cache → L3 cache → main memory (RAM) → SSD → HDD → magnetic tape. (Diagram: GeeksforGeeks, "Memory Hierarchy Design".)*

26. **Difference between ROM and RAM.** *[ICT Ministry Assistant Programmer 2017 compact it 1240-1241 (ET: N/A)]*

Answer: `ROM` holds permanent firmware — non-volatile and normally read only. `RAM` is the working memory — fast, read/write and volatile.

    ROM (Read Only Memory)
    - Holds what the machine needs at power-on: the BIOS/UEFI, the bootstrap loader, and the fixed program of an embedded device.
    - `Non-volatile`: the contents survive a power cut, which is essential, because the CPU has nothing else to execute when the machine is first switched on.
    - Written by the manufacturer, or rewritten only slowly with a special procedure.
    - Types: `MROM` (masked, fixed), `PROM` (write once), `EPROM` (erased by ultraviolet light), `EEPROM` (erased electrically, byte by byte), `Flash` (block erasable).

    RAM (Random Access Memory)
    - Holds the operating system, the running programs and their data.
    - `Volatile`: everything is lost when the power goes off.
    - Freely read and written at full speed.
    - Types: `SRAM` (flip-flop cell, no refresh, fast, used for cache) and `DRAM` (capacitor cell, needs refresh, cheap, used for main memory).

    Difference

    | Point | ROM | RAM |
    |---|---|---|
    | Full form | Read Only Memory | Random Access Memory |
    | Volatility | Non-volatile — retained | Volatile — lost at power-off |
    | Read / write | Read normally; writing slow or impossible | Both, freely |
    | Speed | Slower to write | Very fast |
    | Capacity | Small (KB to a few MB) | Large (4-64 GB) |
    | Cost per byte | Lower | Higher |
    | Contents | BIOS, firmware, bootstrap loader | Programs and data in use now |
    | Changed by the user | Rarely or never | Constantly |
    | Power consumption | Lower | Higher (DRAM refresh) |
    | Types | MROM, PROM, EPROM, EEPROM, Flash | SRAM, DRAM |
    | Purpose | Permanent instructions | Temporary working storage |

    - How they cooperate at start-up: RAM is empty when the power comes on, so the CPU begins fetching instructions from `ROM`. The BIOS there tests the hardware and loads the operating system from disk into `RAM`, and from that moment the machine runs out of RAM.

27. **The CPU is fast, but the RAM is slow, causing the CPU to wait for memory access and resulting in slow response time.** *[ICB Securities Trading Company Limited Assistant Programmer 27.06.2026 debug it (ET: N/A)]*
   * **a.** To improve response time, should the CPU or RAM be upgraded? Explain.
   * **b.** If the RAM speed is doubled, will the memory latency be reduced by half? Explain.

    Answer:

    a) Upgrade RAM, not the CPU:
    - The slow part here is memory access, not instruction execution, so this is a memory bottleneck (the CPU-memory speed gap).
    - Making the CPU faster does not help — a faster CPU just reaches the next memory request sooner and ends up waiting even longer for the same slow RAM.
    - Upgrading RAM (higher clock speed, lower latency, more bandwidth) or adding a larger/faster cache directly cuts the wait time, so it gives the real improvement in response time.

    b) No, latency does not simply become half:
    - RAM latency has more than one part — the memory chip's own access time, the memory controller/bus delay, and fixed overheads like row activation and command timing.
    - Doubling the clock speed only shrinks the clock-cycle-dependent part; the fixed, non-frequency-dependent delays stay the same.
    - So doubling RAM speed improves latency, but by less than half in practice — the exact gain depends on how much of the total delay was actually clock-speed dependent.

   Why the gap is bridged with cache
   ![A memory hierarchy in which a small fast cache sits between the fast CPU and the much slower main memory](images/memory-hierarchy-gfg.webp)

   *The processor-memory speed gap is the central problem of computer architecture. The answer is a **small, fast cache** holding the data most recently and most frequently used — which works only because real programs obey the **principle of locality**. (Diagram: GeeksforGeeks, "Memory Hierarchy Design".)*

## RAID Architecture & Storage (16)

1. **Which RAID level is best and why?** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 319 (ET: N/A)], [BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

Answer: There is `no single best RAID level` — it depends on whether performance, capacity or safety matters most. For general-purpose server use, `RAID 10` is usually called best, and `RAID 5` the best value.

   RAID 10 (1+0) — best overall
   ```
      Disk 1 --+-- mirror --+-- Disk 2
               |            |
            stripe       stripe
               |            |
      Disk 3 --+-- mirror --+-- Disk 4
   ```
   - Fastest reads/writes (no parity to compute), excellent fault tolerance (one disk per mirrored pair can fail), fastest rebuild (simple copy from the mirror, no parity math), no write hole. Cost: only 50% usable capacity, needs 4+ disks. Used for databases, transaction processing, virtualisation.

   RAID 5 — best balance of capacity and safety
   - Striping with distributed parity: usable capacity (n-1)/n (80% with 5 disks vs RAID 10's 50%). Survives one disk failure, reads are excellent, but writes suffer a 4-operation penalty (read-old-data, read-old-parity, write-new-data, write-new-parity), and rebuilds are slow and stress every disk. Used for file/web servers and archives — read-heavy, capacity-first workloads.

   | Level | Min disks | Usable capacity | Fault tolerance | Read | Write | Best for |
   |---|---|---|---|---|---|---|
   | RAID 0 | 2 | 100% | None | Fastest | Fastest | Scratch data, video editing |
   | RAID 1 | 2 | 50% | 1 disk | Fast | Normal | OS drives, small critical volumes |
   | RAID 5 | 3 | (n-1)/n | 1 disk | Fast | Slow (4 ops) | File servers, capacity+safety |
   | RAID 6 | 4 | (n-2)/n | 2 disks | Fast | Slower (6 ops) | Large arrays, big slow drives |
   | RAID 10 | 4 | 50% | 1 per mirror | Very fast | Very fast | Databases, virtualisation |

   - In practice: max speed/disposable data -> RAID 0; two disks, need safety -> RAID 1; capacity with tolerable slow writes -> RAID 5; large disks/long rebuilds -> RAID 6; database/write-heavy, budget OK -> RAID 10 (usual answer).
   - Key caveat: `RAID is not a backup` — it protects only against disk failure, not deletion, ransomware, corruption, fire or theft, since all of those get written to every disk at once. A separate off-site backup is still required.

2. **Striping with parity is done in which level of RAID.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*

Answer: Striping with parity is done in `RAID 5`.

   - `RAID 5` stripes the data across all the disks and also writes a `parity block` for each stripe. Crucially, the parity is `distributed` — it rotates from disk to disk, so no single drive becomes a bottleneck.
   ```
      Disk 1    Disk 2    Disk 3    Disk 4
      ------    ------    ------    ------
       A1        A2        A3        Ap      <- parity for stripe A on disk 4
       B1        B2        Bp        B4      <- parity for stripe B on disk 3
       C1        Cp        C3        C4      <- parity for stripe C on disk 2
       Dp        D2        D3        D4      <- parity for stripe D on disk 1
   ```
   - Parity is computed by `XOR`:
   ```
      Ap = A1 XOR A2 XOR A3
   ```
   - If one disk fails, the missing block is recovered by XOR-ing the survivors:
   ```
      A2 = A1 XOR A3 XOR Ap
   ```
   - Minimum `3` disks. Usable capacity is `(n-1)/n` — with 4 disks, 75 per cent. It survives `one` disk failure.

   Related levels, for completeness
   ```
      RAID 3 : byte-level striping with a DEDICATED parity disk
      RAID 4 : block-level striping with a DEDICATED parity disk
               (the parity disk becomes a bottleneck, so both are obsolete)
      RAID 5 : block-level striping with DISTRIBUTED parity   <- the answer
      RAID 6 : block-level striping with DOUBLE distributed parity,
               survives TWO disk failures, minimum 4 disks
   ```

   The write penalty of RAID 5
   ```
      One logical write requires FOUR physical operations :

         1. read the old data block
         2. read the old parity block
         3. write the new data block
         4. write the new parity block

      new parity = old parity XOR old data XOR new data
   ```
   - This is why RAID 5 is excellent for reads but poor for write-heavy work such as a busy database, where RAID 10 is preferred.

   - Short answer: `RAID 5` — block-level striping with distributed parity. If the question means `dedicated` parity, the answer is RAID 3 or RAID 4; if it means `double` parity, RAID 6.

   Where parity lives
   ![RAID 5 with data blocks striped across the disks and the parity block for each stripe placed on a different disk](images/raid-5-gfg.png)

   *Striping **with** parity is **RAID 5** (one parity block per stripe, rotated) and **RAID 6** (two). RAID 3 and 4 also use parity but keep it on one dedicated disk, which becomes a bottleneck. (Diagram: GeeksforGeeks, "RAID (Redundant Arrays of Independent Disks)".)*

3. **Concept of RAID, Relevance in Database, Uses in Database, is it possible?** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 319 (ET: N/A)]*

Answer: Concept of RAID
   - `RAID` stands for `Redundant Array of Independent Disks`. It combines several physical disks into `one logical drive`, so that the operating system sees a single volume.
   - Its three purposes are `performance`, `fault tolerance` and `capacity`, achieved by three techniques:
   ```
      Striping  : data is split across several disks, so they are read
                  and written in parallel  -> speed
      Mirroring : the same data is written to two disks  -> redundancy
      Parity    : an XOR checksum lets a lost block be reconstructed
                  -> redundancy at lower cost than mirroring
   ```

   Common levels
   ```
      RAID 0  : striping only. Fastest, 100 % capacity, NO redundancy.
      RAID 1  : mirroring. 50 % capacity, survives one disk failure.
      RAID 5  : striping + distributed parity. (n-1)/n capacity,
                survives one failure, minimum 3 disks.
      RAID 6  : double parity. (n-2)/n capacity, survives TWO failures.
      RAID 10 : mirrored pairs, then striped. 50 % capacity, fastest
                redundant option, minimum 4 disks.
   ```

   Relevance to a database
   - A database is the workload that benefits from RAID most, because it is `I/O bound`. The CPU usually waits for the disk, so making the disk faster and safer directly improves the whole system.
   - `Availability.` A bank's core system cannot stop because one disk failed. RAID keeps the database running through a disk failure, and the drive is replaced by `hot swapping` without shutting down.
   - `Performance.` Striping spreads reads across several spindles, so many concurrent queries are served in parallel.
   - `Durability.` The `D` in ACID promises that a committed transaction survives. RAID is part of how that promise is kept at the hardware level.
   - `Separating the workload` matters more than the level chosen:
   ```
      Data files      : RAID 10 or RAID 5   (random reads and writes)
      Transaction log : RAID 1 or RAID 10   (sequential, write-heavy, latency
                                             critical - never RAID 5)
      tempdb / temp   : RAID 10 or even RAID 0 on separate spindles
      Backups         : RAID 5 or RAID 6    (capacity matters, speed does not)
   ```
   - The log deserves its own array because every commit must reach it before the transaction can return. Putting it on RAID 5, with a four-operation write penalty, slows every single transaction in the system.

   Is it possible to use RAID in a database — yes, and it is standard practice
   - Every production database server uses RAID. Oracle, SQL Server, MySQL and PostgreSQL all run on RAID volumes, and Oracle's `ASM` implements striping and mirroring in software at the database layer.
   - Cloud databases do the same thing invisibly: AWS RDS and Azure SQL replicate every block across multiple devices.

   Choosing the level
   ```
      OLTP, heavy writes, banking core   -> RAID 10
      Data warehouse, read-heavy         -> RAID 5 or RAID 6
      Very large disks, long rebuilds    -> RAID 6
      Transaction log                    -> RAID 1 or RAID 10, always
   ```

   - The essential caveat: `RAID is not a backup`. It protects only against `disk failure`. A dropped table, a ransomware attack, a corrupted page, a fire or a theft is written faithfully to every disk in the array at the same instant. A database still needs full backups, log backups and an off-site copy.

4. **How to solve drive failure in RAID?** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1454 (ET: BUET)]*

Answer: How a drive failure is handled depends on the RAID level and whether the array is `degraded` or has already lost data.

   1. Detect — the controller alerts (amber LED, monitoring software) and reports the array `degraded`. RAID 1/5/6/10 keep running in degraded mode (no protection left); RAID 0 has no redundancy, so failure means immediate total loss.
   2. Act fast — a degraded array has no fault tolerance; a second failure in RAID 1/5 destroys everything.
   3. Verify the backup exists before touching anything, in case the rebuild goes wrong.
   4. Replace the drive — hot-swap if supported (pull and insert while running), else cold-swap (shut down first). Must be same/larger capacity and the verified correct bay — pulling the wrong drive from a degraded RAID 5 destroys the array instantly.
   5. Rebuild:
   ```
      RAID 1/10 : new disk COPIED from its mirror -- fast, stresses one drive
      RAID 5    : all survivors read in full, missing blocks recomputed by
                  XOR -- slow, stresses every drive
      RAID 6    : same, but can still survive one more failure meanwhile
   ```
   - With a `hot spare`, the rebuild starts automatically the instant failure is detected — the single most valuable configuration choice. Rebuild can take hours to over a day, during which the array stays vulnerable.
   6. Verify — confirm the controller reports `Optimal`, run a consistency check, verify the file system, replace the consumed hot spare.

   If redundancy is already exhausted (RAID 0 any failure, RAID 1/5 second failure, RAID 6 third failure) — total loss; restore from backup, or use an expensive, non-guaranteed data-recovery service.

   Preventing it: configure a hot spare, monitor SMART and replace drives showing reallocated sectors early, prefer RAID 6 over RAID 5 for large-drive arrays, avoid buying all disks from one batch, and keep off-site backups regardless.

5. **Explain the purpose of RAID.** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 564 (ET: N/A)]*

Answer: `RAID` (Redundant Array of Independent Disks) combines several physical disks into one logical drive, to improve `performance`, `fault tolerance` and `capacity` beyond a single disk.

   - Fault tolerance/availability (the main purpose): a disk will eventually fail; mirroring keeps a second copy, parity stores an XOR checksum to rebuild a lost block; the array keeps running in degraded mode, and hot-swapping means no downtime.
   - Performance: striping splits data across disks so they're read/written in parallel (up to Nx throughput); reads improve most since a mirrored pair can serve two requests at once.
   - Larger logical capacity: several drives appear as one volume, exceeding any single disk's size.
   - Continuous operation: with a hot spare, the array rebuilds automatically with no human intervention or downtime — what a bank or hospital needs.
   - Data integrity: parity/mirroring let the controller detect (and in RAID 6/modern implementations, correct) silent corruption.

   | Level | Technique | Min disks | Usable capacity | Survives | Purpose |
   |---|---|---|---|---|---|
   | RAID 0 | Striping | 2 | 100% | Nothing | Pure speed/capacity |
   | RAID 1 | Mirroring | 2 | 50% | 1 failure | Simple redundancy |
   | RAID 5 | Striping + distributed parity | 3 | (n-1)/n | 1 failure | Capacity/safety balance |
   | RAID 6 | Double parity | 4 | (n-2)/n | 2 failures | Large arrays |
   | RAID 10 | Mirroring + striping | 4 | 50% | 1 per mirror | Speed with redundancy |

   - Used in database/file/mail servers, virtualisation hosts, NAS/SAN, video editing, every data centre.
   - Caveat: `RAID is not a backup` — it protects only against disk failure; accidental deletion, ransomware, corruption, fire and theft are written faithfully to every disk at once, so a separate off-site backup is still required.

6. **What do you mean by RAID? Write the difference types of RAID level.** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 595 (ET: N/A)]*

Answer: What RAID is
   - `RAID` stands for `Redundant Array of Independent Disks`. Several physical disks are combined into `one logical drive`, which the operating system sees as a single volume.
   - Purposes: `performance`, `fault tolerance` and larger `capacity`.
   - Three underlying techniques:
   ```
      Striping  : data split across disks, read and written in parallel -> speed
      Mirroring : the same data written to two disks -> redundancy
      Parity    : an XOR checksum that allows a lost block to be rebuilt
   ```

   RAID levels

   `RAID 0 — striping only`
   ```
      Disk 1   Disk 2
      ------   ------
        A1       A2
        A3       A4
   ```
   - Minimum 2 disks, `100 %` capacity usable, `no redundancy at all`.
   - Fastest reads and writes. One disk failure destroys everything.
   - Used for: scratch space, video editing, caches — data that can be lost.

   `RAID 1 — mirroring`
   ```
      Disk 1   Disk 2
      ------   ------
        A1       A1
        A2       A2
   ```
   - Minimum 2 disks, `50 %` usable, survives one failure.
   - Fast reads (either disk can serve), normal writes. Rebuild is a simple copy.
   - Used for: operating system drives, small critical volumes.

   `RAID 5 — striping with distributed parity`
   ```
      Disk 1   Disk 2   Disk 3   Disk 4
      ------   ------   ------   ------
        A1       A2       A3       Ap
        B1       B2       Bp       B4
        C1       Cp       C3       C4
   ```
   - Minimum 3 disks, `(n-1)/n` usable, survives one failure.
   - Excellent reads. Writes suffer a `four-operation penalty`: read old data, read old parity, write new data, write new parity.
   - Used for: file servers, web servers, archives.

   `RAID 6 — double distributed parity`
   - Minimum 4 disks, `(n-2)/n` usable, survives `two` failures.
   - Writes are slower still (six operations), but it is the safe choice for arrays of large drives, where a rebuild takes many hours and a second failure is a real risk.

   `RAID 10 (1 + 0) — mirrored pairs, then striped`
   ```
      Disk 1 -- mirror -- Disk 2      Disk 3 -- mirror -- Disk 4
           |                               |
           +---------- stripe -------------+
   ```
   - Minimum 4 disks, `50 %` usable, survives one failure per mirrored pair.
   - Fastest redundant option, with no parity computation and a fast rebuild.
   - Used for: databases, transaction processing, virtualisation.

   Obsolete levels
   ```
      RAID 2 : bit-level striping with Hamming code - never used commercially
      RAID 3 : byte-level striping, DEDICATED parity disk
      RAID 4 : block-level striping, DEDICATED parity disk
               (the single parity disk is a bottleneck, so RAID 5 replaced both)
   ```

   Comparison

   | Level | Min disks | Usable | Survives | Read | Write |
   |---|---|---|---|---|---|
   | 0 | 2 | 100 % | Nothing | Fastest | Fastest |
   | 1 | 2 | 50 % | 1 disk | Fast | Normal |
   | 5 | 3 | (n-1)/n | 1 disk | Fast | Slow |
   | 6 | 4 | (n-2)/n | 2 disks | Fast | Slower |
   | 10 | 4 | 50 % | 1 per pair | Very fast | Very fast |

   - Remember: `RAID is not a backup`. It survives disk failure only, not deletion, corruption, ransomware or fire.

   What each level does
   ![Blocks striped across disks in RAID 0 for parallel access](images/raid-0-gfg.png)

   ***Level 0** — striping only. (Diagram: GeeksforGeeks, "RAID (Redundant Arrays of Independent Disks)".)*

   ![Mirrored disks holding identical copies in RAID 1](images/raid-1-gfg.png)

   ***Level 1** — mirroring only. (Diagram: GeeksforGeeks, "RAID (Redundant Arrays of Independent Disks)".)*

   ![Striping with parity spread across every disk in RAID 5](images/raid-5-gfg.png)

   ***Level 5** — striping plus distributed parity; **Level 6** adds a second parity block and survives two failures; **Level 10** mirrors striped sets for both speed and safety. (Diagram: GeeksforGeeks, "RAID (Redundant Arrays of Independent Disks)".)*

7. **What is RAID technology? Why it's important Server in data center?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 555 (ET: BIBM)]*

Answer: What RAID technology is
   - `RAID` combines several physical disks into one logical drive using three techniques:
   ```
      Striping  : data split across disks, accessed in parallel -> speed
      Mirroring : same data on two disks -> redundancy
      Parity    : XOR checksum that rebuilds a lost block
   ```
   - Common levels: RAID 0 (striping only), RAID 1 (mirroring), RAID 5 (distributed parity), RAID 6 (double parity), RAID 10 (mirrored+striped) — implemented in hardware (dedicated controller) or software (OS-managed, cheaper but uses host CPU).

   Why it matters in a data centre
   - High availability — disks are the most failure-prone component; RAID keeps the server running in degraded mode through a failure, and a hot spare starts the rebuild automatically.
   - No downtime for replacement — hot-swapping lets a failed drive be replaced live; a "five nines" SLA (99.999%, ~5 min/year outage) is impossible without disk-level redundancy.
   - Performance under load — striping spreads thousands of concurrent requests across spindles, so throughput scales with disk count.
   - Large logical volumes — databases, VM images and archives outgrow any single drive.
   - Compliance — banks/government systems (e.g. Bangladesh Bank's ICT Security Guideline) mandate redundant storage.
   - Protects the transaction log — losing it breaks the durability guarantee of ACID.
   - Foundation for virtualisation/cloud — one host runs dozens of VMs; a bare disk failure would take them all down at once.

   Which level a data centre uses
   ```
      Database/OLTP servers      -> RAID 10  (fast writes, fast rebuild)
      File and web servers       -> RAID 5   (capacity with safety)
      Large archives, big drives -> RAID 6   (survives a 2nd failure mid-rebuild)
      Boot volumes               -> RAID 1
      Scratch/cache              -> RAID 0   (data disposable)
   ```

   - Caveat that must accompany any RAID answer: `RAID is not a backup` — it protects against disk failure alone. Deletion, ransomware, corruption, fire and theft hit every disk in the array simultaneously, so off-site backups remain essential.

8. **(a) Compare RAID 1 and RAID 5 levels. Which one you prefer? Why?** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 691 (ET: N/A)]*

Answer: Comparison of RAID 1 and RAID 5

   `RAID 1 — mirroring`
   ```
      Disk 1   Disk 2
      ------   ------
        A        A
        B        B
        C        C
   ```
   - Every block written identically to both disks; min 2 disks, 50% usable, survives one failure per mirror; rebuild is a straight copy — fast, low risk.

   `RAID 5 — striping with distributed parity`
   ```
      Disk 1   Disk 2   Disk 3   Disk 4
      ------   ------   ------   ------
        A1       A2       A3       Ap
        B1       B2       Bp       B4
        C1       Cp       C3       C4
        Dp       D2       D3       D4
   ```
   - Data striped, parity block per stripe rotates across disks; min 3 disks, (n-1)/n usable (75-80%); parity `Ap = A1 XOR A2 XOR A3`, recovered by XOR-ing survivors.

   | Point | RAID 1 | RAID 5 |
   |---|---|---|
   | Minimum disks | 2 | 3 |
   | Usable capacity | 50% | (n-1)/n — 75% or more |
   | Fault tolerance | 1 disk per mirror | 1 disk |
   | Write performance | Normal — 2 ops | Slow — 4 ops (write penalty) |
   | Rebuild speed/risk | Fast copy, low risk | Slow, all disks stressed for hours |
   | Cost per usable GB | High | Lower |
   | Best for | OS drives, transaction logs | File servers, archives, read-heavy work |

   Which is preferred
   - Write-heavy systems (database, transaction log, mail server) -> `RAID 1` (or RAID 10): RAID 5's 4-op write penalty is too slow, its rebuilds are long and stress every disk (risking a 2nd failure), and it has a "write hole" without a battery-backed cache.
   - Read-heavy, capacity-first systems (file server, archive, media library) -> `RAID 5`: 75-80% usable capacity vs RAID 1's 50%, with equally good reads.
   - Practical rule: RAID 1 for OS/database log, RAID 5 (or RAID 6 on large drives) for bulk data; RAID 10 combines both strengths and is the standard for production databases where budget allows.

   RAID 1 against RAID 5
   ![Mirrored pairs of disks storing identical data in RAID 1](images/raid-1-gfg.png)

   ***RAID 1* — simple, fast writes, instant rebuild, but half the capacity is spent on the mirror. (Diagram: GeeksforGeeks, "RAID (Redundant Arrays of Independent Disks)".)*

   ![Striped data with rotating parity blocks in RAID 5](images/raid-5-gfg.png)

   ***RAID 5* — far better capacity efficiency and good read speed, but every write has to update parity (the "write penalty") and a rebuild is slow and risky on large disks. Choose RAID 1 for small, write-heavy volumes such as a database log; RAID 5 for large, read-heavy storage. (Diagram: GeeksforGeeks, "RAID (Redundant Arrays of Independent Disks)".)*

9. **What is RAID?** *[BKSP Assistant Programmer 03.12.2022 compact it 730 (ET: N/A)]*

Answer: `RAID` stands for `Redundant Array of Independent Disks` (originally "Inexpensive" Disks). It is a technique that combines several physical disks into `one logical drive`, which the operating system sees as a single volume.

   Purpose
   ```
      Performance     : several disks work in parallel
      Fault tolerance : the array survives a disk failure
      Capacity        : one logical volume larger than any single disk
   ```

   Three underlying techniques
   ```
      Striping  : data is split into blocks and spread across the disks,
                  so they are read and written at the same time -> SPEED

      Mirroring : the same data is written to two disks -> REDUNDANCY

      Parity    : an XOR checksum is stored, from which any single lost
                  block can be recomputed -> redundancy at lower cost
                  Ap = A1 XOR A2 XOR A3
   ```

   Main levels

   | Level | Technique | Min disks | Usable | Survives |
   |---|---|---|---|---|
   | RAID 0 | Striping | 2 | 100 % | Nothing |
   | RAID 1 | Mirroring | 2 | 50 % | 1 disk |
   | RAID 5 | Striping + distributed parity | 3 | (n-1)/n | 1 disk |
   | RAID 6 | Double parity | 4 | (n-2)/n | 2 disks |
   | RAID 10 | Mirroring + striping | 4 | 50 % | 1 per mirror |

   Implementation
   ```
      Hardware RAID : a dedicated controller card with its own processor and
                      battery-backed cache. Faster, and independent of the OS.
      Software RAID : implemented by the operating system (Linux mdadm,
                      Windows Storage Spaces). Cheaper, but uses host CPU.
   ```

   Where it is used
   - Database servers, file servers, virtualisation hosts, NAS and SAN systems, and every data centre.

   - The essential caveat: `RAID is not a backup`. It protects against `disk failure` only. Accidental deletion, ransomware, corruption, fire and theft are written faithfully to every disk in the array at once, so off-site backups are still required.

10. **What is RAID? What is the classification of RAIDs? Difference between RAID 1 and RAID 5 using illustration.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 755 (ET: N/A)]*

Answer: What RAID is
    - `RAID` (Redundant Array of Independent Disks) combines several physical disks into one logical drive, to gain `performance`, `fault tolerance` and `capacity`.
    ```
       Striping  : data split across disks, accessed in parallel -> speed
       Mirroring : the same data on two disks -> redundancy
       Parity    : an XOR checksum from which a lost block is rebuilt
    ```

    Classification of RAID levels

    `Standard levels`
    ```
       RAID 0  : striping only, no redundancy
       RAID 1  : mirroring
       RAID 2  : bit-level striping with Hamming code   (obsolete)
       RAID 3  : byte-level striping, dedicated parity  (obsolete)
       RAID 4  : block-level striping, dedicated parity (obsolete)
       RAID 5  : block-level striping, distributed parity
       RAID 6  : block-level striping, double distributed parity
    ```
    `Nested (hybrid) levels`
    ```
       RAID 10 (1+0) : mirror first, then stripe   - the usual choice
       RAID 01 (0+1) : stripe first, then mirror   - less resilient
       RAID 50 (5+0) : RAID 5 sets, then striped
       RAID 60 (6+0) : RAID 6 sets, then striped
    ```
    `By implementation`
    ```
       Hardware RAID : a dedicated controller with its own CPU and cache
       Software RAID : implemented by the operating system
    ```

    Difference between RAID 1 and RAID 5, with illustration

    `RAID 1 — mirroring`
    ```
       Disk 1        Disk 2
       ------        ------
         A     ---->   A          every block written twice
         B     ---->   B
         C     ---->   C
         D     ---->   D

       2 disks of 500 GB  ->  500 GB usable  (50 %)
       Disk 2 fails : Disk 1 still holds everything.
       Rebuild : straight copy from Disk 1 to the replacement.
    ```

    `RAID 5 — striping with distributed parity`
    ```
       Disk 1   Disk 2   Disk 3   Disk 4
       ------   ------   ------   ------
         A1       A2       A3       Ap     <- parity of stripe A on disk 4
         B1       B2       Bp       B4     <- parity rotates
         C1       Cp       C3       C4
         Dp       D2       D3       D4

       Ap = A1 XOR A2 XOR A3

       4 disks of 500 GB  ->  1500 GB usable  (75 %)
       Disk 2 fails : A2 = A1 XOR A3 XOR Ap, recomputed on the fly.
       Rebuild : read EVERY surviving disk in full and recompute.
    ```

    | Point | RAID 1 | RAID 5 |
    |---|---|---|
    | Technique | Mirroring | Striping + distributed parity |
    | Minimum disks | 2 | 3 |
    | Usable capacity | 50 % | (n-1)/n, so 75 % with 4 disks |
    | Fault tolerance | 1 disk per mirror | 1 disk |
    | Read speed | Fast | Fast |
    | Write speed | Normal (2 operations) | Slow (4 operations) |
    | Rebuild | Fast, a simple copy | Slow, all disks read |
    | Rebuild risk | Low | High — hours of full load on every disk |
    | Controller load | Minimal | Parity calculation required |
    | Cost per usable GB | High | Lower |
    | Best for | OS drives, transaction logs, write-heavy work | File servers, archives, read-heavy work |

    - Practical choice: `RAID 1` (or RAID 10) where writes are frequent and rebuild speed matters; `RAID 5` where capacity per taka matters and the workload is mostly reads. On large modern drives many administrators now prefer `RAID 6` over RAID 5, because a rebuild lasts many hours and a second failure during it would be fatal.

   RAID levels compared
   ![Data blocks striped across multiple disks without redundancy in RAID 0](images/raid-0-gfg.png)

   ***RAID 0:* speed and capacity, no safety. (Diagram: GeeksforGeeks, "RAID (Redundant Arrays of Independent Disks)".)*

   ![Identical copies of every block written to a pair of mirrored disks in RAID 1](images/raid-1-gfg.png)

   ***RAID 1:* safety by duplication, at half the usable capacity. (Diagram: GeeksforGeeks, "RAID (Redundant Arrays of Independent Disks)".)*

   ![Striped data with parity blocks distributed across all disks in RAID 5](images/raid-5-gfg.png)

   ***RAID 5:* safety by parity, at the cost of only one disk — the practical compromise. RAID 1 wins on write speed and rebuild simplicity, RAID 5 on usable capacity. (Diagram: GeeksforGeeks, "RAID (Redundant Arrays of Independent Disks)".)*

11. **What is RAID technology? Describe about the advantages of RAID technology.** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 820 (ET: BUET)]*

Answer: What RAID technology is
    - `RAID` combines several physical disks into one logical drive, seen by the OS as a single volume, using three techniques:
    ```
       Striping  : data split across disks, read/written in parallel -> speed
       Mirroring : same data on two disks -> redundancy
       Parity    : XOR checksum from which a lost block is recomputed
    ```
    - Levels: RAID 0 (striping), RAID 1 (mirroring), RAID 5 (distributed parity), RAID 6 (double parity), RAID 10 (mirrored+striped) — hardware (dedicated controller) or software (OS-managed).

    Advantages
    - Fault tolerance (main advantage): RAID 1/10 keep a full copy, RAID 5 recomputes from parity, RAID 6 survives two failures.
    - High availability: keeps running in degraded mode; hot-swap replaces a drive live, and a hot spare rebuilds automatically.
    - Better performance: striping lets disks work in parallel, so throughput scales with drive count; a mirrored pair serves two reads at once.
    - Larger logical capacity, exceeding any single disk.
    - Lower downtime cost: converts a service-stopping event into routine maintenance.
    - Data integrity: parity/mirroring detect (RAID 6 corrects) silent corruption.
    - Scalability: RAID 5 can grow one disk at a time.
    - Flexibility: the level is chosen to match the workload's speed/capacity/safety needs.
    - Cost-effective and transparent: ordinary drives give server-duplication-level reliability, with no application changes needed.

    Disadvantages, for balance
    ```
       Extra disks cost money/capacity (50% lost in RAID 1/10)
       RAID 5/6 impose a write penalty
       Rebuilds are slow and risky on large drives
       A hardware controller is itself a single point of failure
       Added configuration/monitoring complexity
    ```

    - Caveat: `RAID is not a backup` — it protects only against disk failure. Deletion, ransomware, corruption, fire or theft hits every disk at once, so off-site backups remain essential.

12. **Why necessary to use RAID? If you choose a RAID level for an organization with huge data process. Justify your answer?** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 854 (ET: N/A)]*

Answer: Why RAID is necessary
    - Disks fail — the only mechanical part left in a server, and the most failure-prone; in a large organisation several fail every month.
    - Downtime is expensive — for a bank, hospital or e-commerce site, an hour of outage costs far more than the extra disks.
    - A single disk is too slow (100-200 MB/s) and too small for a busy database, file server, or growing VM/video archive — only parallel disks and pooled capacity solve both.
    - Continuity is often a legal requirement (e.g. Bangladesh Bank's ICT Security Guideline), and RAID is part of how the ACID `durability` guarantee is delivered at the hardware level.

    Choosing a level for huge data processing

    Recommendation: `RAID 10` for the transactional workload, `RAID 6` for the bulk archive.

    `RAID 10` for the live database
    - Only a 2-operation write (vs RAID 5's 4: read-old-data, read-old-parity, write-data, write-parity), so every transaction is faster; rebuild is a fast mirror copy stressing only one other drive; no "write hole"; and in degraded mode it just reads the surviving mirror instead of recomputing from parity. Cost: only 50% usable capacity, min 4 disks — small next to the cost of downtime for a large organisation.

    `RAID 6` for archive/backup/data-warehouse volumes
    - Far better capacity, (n-2)/n vs RAID 10's 50%, which matters at hundreds of terabytes; survives two failures, important because rebuilding 8TB+ drives takes many hours/days during which a second failure is a real risk (RAID 5 would lose everything); and the workload is read-heavy/sequential, so the write penalty matters little.

    - Never RAID 0 (no redundancy — with many disks, a failure becomes near-certain); avoid plain RAID 5 on large modern drives, for the rebuild risk above.

    A practical layout
    ```
       Operating system volume  -> RAID 1     (2 disks)
       Database data files      -> RAID 10    (fast random read/write)
       Transaction log          -> RAID 1 or RAID 10, on SEPARATE spindles
                                   (sequential, latency-critical - never RAID 5)
       Data warehouse / reports -> RAID 5 or 6 (read-heavy, capacity matters)
       Backup and archive       -> RAID 6      (capacity and double safety)
       Plus at least one HOT SPARE per array
    ```

    | Level | Usable | Survives | Write speed | Rebuild | Verdict for huge data |
    |---|---|---|---|---|---|
    | RAID 0 | 100% | Nothing | Fastest | — | Rejected — no redundancy |
    | RAID 1 | 50% | 1 disk | Normal | Fast | Good, but doesn't scale |
    | RAID 5 | (n-1)/n | 1 disk | Slow | Slow, risky | Acceptable for archives only |
    | RAID 6 | (n-2)/n | 2 disks | Slower | Slow, safe | Chosen for bulk storage |
    | RAID 10 | 50% | 1 per pair | Very fast | Very fast | Chosen for the live database |

    - Standing caveat: `RAID is not a backup` — it handles disk failure alone. Deletion, ransomware, corruption, fire and theft reach every disk at once, so off-site and immutable backups are still required.

13. **Your office need some storage device. Highest capacity 500GB. Two system backup of 30GB. Using RAID 1, Explain how many storage devices will need?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1032 (ET: BUET)]*

Answer: In `RAID 1` every block is written to two disks, so the `usable capacity is half` the raw capacity.
    ```
       Usable capacity = raw capacity / 2
       Raw capacity needed = usable capacity x 2
    ```

    Step 1 — total data to be stored
    ```
       Main storage requirement    = 500 GB
       Backup of system 1          =  30 GB
       Backup of system 2          =  30 GB
       -----------------------------------
       Total usable capacity needed = 560 GB
    ```

    Step 2 — raw capacity required for RAID 1
    ```
       Raw = 560 x 2 = 1120 GB
    ```

    Step 3 — number of 500 GB drives
    ```
       A single mirrored pair of 500 GB disks gives 500 GB usable
            -> not enough for 560 GB

       Two mirrored pairs (4 disks) give 1000 GB usable
            -> enough, with 440 GB to spare
    ```
    ```
       Answer : 4 storage devices of 500 GB each
                (two RAID 1 mirrored pairs, giving 1000 GB usable)
    ```

    Layout
    ```
       Set 1 (main data)      Set 2 (backups + spare capacity)
       Disk 1 --- mirror --- Disk 2       Disk 3 --- mirror --- Disk 4
         500 GB      500 GB                 500 GB      500 GB
         -> 500 GB usable                   -> 500 GB usable

       Total usable = 1000 GB  >=  560 GB required
    ```

    Alternative reading, if the two requirements are kept on separate arrays
    ```
       Main data 500 GB   -> one mirrored pair of 500 GB disks = 2 drives
       Backups    60 GB   -> one mirrored pair of small disks  = 2 drives
                                                         ------------------
                                                         Total   4 drives
    ```
    - Both readings give the same answer: `4 drives`.

    Cost of the alternatives, for comparison
    ```
       RAID 1  : 4 x 500 GB = 2000 GB raw -> 1000 GB usable (50 %)
       RAID 5  : 3 x 500 GB = 1500 GB raw -> 1000 GB usable (67 %)
                 cheaper, but slower writes and a risky rebuild
       RAID 10 : 4 x 500 GB = 2000 GB raw -> 1000 GB usable (50 %)
                 same cost as RAID 1 here, but faster
    ```

    Practical points to add
    - Buy `5` drives rather than 4, keeping one as a `hot spare` so that a rebuild begins automatically the moment a disk fails.
    - The drives should be of the same model and capacity, but ideally not all from the same production batch, since drives from one batch tend to fail at similar times.
    - And the standing caveat: `RAID 1 is not a backup`. It protects against disk failure only. The two system backups should also be copied to separate `off-site` media, because a fire, a theft or a ransomware attack would destroy both mirrored disks together.

14. **What is RAID level? Write down of RAID level 0, level 1 and level 5?** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1159 (ET: BUET)]*

Answer: What a RAID level is
    - A `RAID level` is a defined way of arranging data across an array's disks — each is a different trade-off between performance, capacity and fault tolerance, built from `striping` (speed), `mirroring` (redundancy) and `parity` (cheaper redundancy).

    RAID level 0 — striping
    ```
       Disk 1   Disk 2
       ------   ------
         A1       A2
         A3       A4
         A5       A6
    ```
    - Blocks split alternately across disks so both work in parallel; min 2 disks, 100% usable, `no redundancy` — one failure loses everything, but it's the fastest level. Used for scratch space, video editing, caches.

    RAID level 1 — mirroring
    ```
       Disk 1        Disk 2
       ------        ------
         A     ---->   A
         B     ---->   B
         C     ---->   C
    ```
    - Every block written identically to both disks; min 2 disks, 50% usable, survives one failure; fast reads (either disk serves), normal writes, fast/low-risk rebuild (straight copy). Used for OS drives, transaction logs.

    RAID level 5 — striping with distributed parity
    ```
       Disk 1   Disk 2   Disk 3   Disk 4
       ------   ------   ------   ------
         A1       A2       A3       Ap     <- parity of stripe A
         B1       B2       Bp       B4     <- parity rotates to disk 3
         C1       Cp       C3       C4
         Dp       D2       D3       D4

       Ap = A1 XOR A2 XOR A3
    ```
    - Parity distributed across all disks so no single drive bottlenecks; min 3 disks, (n-1)/n usable (75% with 4 disks), survives one failure (recovered via `A2 = A1 XOR A3 XOR Ap`); fast reads but a 4-operation write penalty, and a slow rebuild (reads every surviving disk). Used for file/web servers, archives.

    | Level | Technique | Min disks | Usable | Survives | Read | Write |
    |---|---|---|---|---|---|---|
    | RAID 0 | Striping | 2 | 100% | Nothing | Fastest | Fastest |
    | RAID 1 | Mirroring | 2 | 50% | 1 disk | Fast | Normal |
    | RAID 5 | Striping + distributed parity | 3 | (n-1)/n | 1 disk | Fast | Slow |

    - Related levels: `RAID 6` adds a second parity block (survives two failures); `RAID 10` mirrors then stripes (RAID 1's safety with RAID 0's speed) — the usual choice for database servers.

   The three levels you must know
   ![RAID 0 striping data blocks across several disks with no redundancy, so capacity and speed are maximised but any single disk failure destroys the array](images/raid-0-gfg.png)

   ***RAID 0 — striping.** Blocks are spread across the disks, so reads and writes run in parallel. No parity, no mirror: **zero** fault tolerance, but 100 % of the capacity is usable. (Diagram: GeeksforGeeks, "RAID (Redundant Arrays of Independent Disks)".)*

   ![RAID 1 mirroring, where every block is written identically to two disks so either copy can serve a read and the array survives a disk failure](images/raid-1-gfg.png)

   ***RAID 1 — mirroring.** Every block is written twice. Excellent redundancy and fast reads, but only **50 %** of the raw capacity is usable. (Diagram: GeeksforGeeks, "RAID (Redundant Arrays of Independent Disks)".)*

   ![RAID 5 striping data with distributed parity, the parity block for each stripe stored on a different disk so that any one failed disk can be rebuilt](images/raid-5-gfg.png)

   ***RAID 5 — striping with distributed parity.** Needs at least 3 disks, survives **one** failure, and loses only one disk's worth of capacity to parity. The usual choice for servers. (Diagram: GeeksforGeeks, "RAID (Redundant Arrays of Independent Disks)".)*

15. **Describe RAID level.** *[Dutch Bangla Bank Ltd. Probationary Officer (Software) 2018 compact it 1199 (ET: N/A)]*

Answer: A `RAID level` defines how data is arranged across the disks of an array. Each level is a different trade-off between `performance`, `capacity` and `fault tolerance`, built from three techniques: `striping`, `mirroring` and `parity`.

    RAID 0 — striping
    ```
       Disk 1   Disk 2
         A1       A2
         A3       A4
    ```
    - Minimum 2 disks, `100 %` usable, `no redundancy` — fastest reads and writes, but one failure destroys the whole array.

    RAID 1 — mirroring
    ```
       Disk 1        Disk 2
         A     ---->   A
         B     ---->   B
    ```
    - Minimum 2 disks, `50 %` usable, survives one failure per pair — fast reads, normal writes, fast and safe rebuild.

    RAID 2 — bit-level striping with Hamming code
    - Minimum 3 disks. Bits are striped and error-correcting Hamming codes are stored on dedicated disks.
    - `Obsolete` — modern drives already have internal ECC, so it is redundant.

    RAID 3 — byte-level striping with a dedicated parity disk
    ```
       Disk 1  Disk 2  Disk 3  Parity
         b1      b2      b3      P
    ```
    - Minimum 3 disks. Good for large sequential transfers, but every write touches the single parity disk, which becomes a bottleneck. `Rarely used`.

    RAID 4 — block-level striping with a dedicated parity disk
    - Like RAID 5 but the parity all sits on one disk, which is again a bottleneck. `Superseded by RAID 5`.

    RAID 5 — striping with distributed parity
    ```
       Disk 1   Disk 2   Disk 3   Disk 4
         A1       A2       A3       Ap
         B1       B2       Bp       B4
         C1       Cp       C3       C4

       Ap = A1 XOR A2 XOR A3
    ```
    - Minimum 3 disks, `(n-1)/n` usable, survives one failure — excellent reads, but writes cost four operations and rebuild is slow, stressing every disk; suits file servers, archives and other read-heavy work.

    RAID 6 — double distributed parity
    - Minimum 4 disks, `(n-2)/n` usable, survives `two` simultaneous failures.
    - Writes cost six operations, but it is the safe choice for arrays of large drives where a rebuild lasts many hours.

    RAID 10 (1 + 0) — mirror then stripe
    ```
       Disk 1 -- mirror -- Disk 2      Disk 3 -- mirror -- Disk 4
            |                               |
            +---------- stripe -------------+
    ```
    - Minimum 4 disks, `50 %` usable, survives one failure per mirrored pair — the fastest redundant level, with no parity computation and a fast rebuild; used for databases, transaction processing and virtualisation.

    Other nested levels
    ```
       RAID 01 (0+1) : stripe first, then mirror - less resilient than 10
       RAID 50, 60   : RAID 5 or 6 sets, then striped - very large arrays
    ```

    Summary

    | Level | Min disks | Usable | Survives | Read | Write | Typical use |
    |---|---|---|---|---|---|---|
    | 0 | 2 | 100 % | Nothing | Fastest | Fastest | Scratch, editing |
    | 1 | 2 | 50 % | 1 disk | Fast | Normal | OS, logs |
    | 5 | 3 | (n-1)/n | 1 disk | Fast | Slow | File servers |
    | 6 | 4 | (n-2)/n | 2 disks | Fast | Slower | Large archives |
    | 10 | 4 | 50 % | 1 per pair | Very fast | Very fast | Databases |

    - Remember the caveat: `RAID is not a backup`. It survives disk failure alone; deletion, corruption, ransomware and fire reach every disk at once.

16. **Define RAID. Explain RAID 0, RAID 1, RAID 5, and RAID 10, highlighting their working principles, advantages, and disadvantages.** *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

   Answer: `RAID (Redundant Array of Independent Disks)` is a storage technique that combines multiple physical hard drives or SSDs into a single logical drive. It is used to boost read/write speed, protect against disk failure (fault tolerance), or both.

   ![RAID 0 data striping across two disks without redundancy](images/raid-0-gfg.png)

   *RAID 0 stripes data blocks across disks for speed. (Diagram: GeeksforGeeks, "RAID Levels".)*

   RAID Levels Explained
   - **RAID 0 (Striping):** Splits data into blocks and writes them evenly across 2 or more disks with no backup copy.
     - *Advantages:* Fastest read/write speed; 100% of total disk space is usable.
     - *Disadvantages:* Zero fault tolerance—if even one disk fails, all data is lost.
   - **RAID 1 (Mirroring):** Writes an exact copy of every file onto 2 or more disks at the same time.
     - *Advantages:* Very high reliability (survives a disk failure); fast read speed; simple recovery.
     - *Disadvantages:* Only 50% of total storage is usable; slower writes because data is written twice.
   - **RAID 5 (Striping with Distributed Parity):** Stripes data and `parity` (error-checking math data) across at least 3 disks.
     - *Advantages:* Good balance of speed, storage efficiency ($(N-1)$ disks usable), and 1-disk fault tolerance.
     - *Disadvantages:* Slower writes due to parity calculation; rebuilding a failed disk takes time; fails if 2 disks die together.
   - **RAID 10 (RAID 1+0 — Striping over Mirrors):** Combines RAID 1 mirrored pairs and stripes data across them (needs at least 4 disks).
     - *Advantages:* Very fast read/write performance, high fault tolerance, and fast rebuilds.
     - *Disadvantages:* Expensive because 50% of total disk space is used for mirroring.

   | Level | Min Disks | Usable Capacity | Fault Tolerance | Best For |
   |---|---|---|---|---|
   | RAID 0 | 2 | 100% | None | Temporary/high-speed cache |
   | RAID 1 | 2 | 50% | 1 disk per pair | OS drives, small critical DBs |
   | RAID 5 | 3 | $(N-1)/N$ | 1 disk | File servers, balanced workloads |
   | RAID 10 | 4 | 50% | Multiple (1 per pair) | High-traffic banking databases |

## Cache Memory (15)

1. **Explain the difference between a "Compulsory Miss" (Cold Miss) and a "Capacity Miss" in cache memory.** [SO IT 25-07-2026]

Answer: Cache misses fall into three kinds, the `three C's`: compulsory, capacity and conflict.

   Compulsory miss (cold miss)
   - Occurs on the `very first access` to a block — it can't possibly be cached yet, even in an infinitely large cache. Count = number of distinct blocks touched.
   ```
      for (i=0;i<1000;i++) sum += A[i];   // first access to each block of A[] is a compulsory miss
   ```
   - Reduced by larger blocks (one miss brings in more data) and prefetching; never eliminated.

   Capacity miss
   - Occurs when the program's `working set exceeds the cache` — a block is evicted and later needed again. Would NOT happen in an infinitely large cache (the test that distinguishes it from compulsory).
   ```
      Cache=1MB, array=10MB, read twice: pass 1 = compulsory misses;
      pass 2 = early blocks already evicted -> CAPACITY misses
   ```
   - Reduced by a larger cache or better locality (loop blocking/tiling).

   Conflict miss (for completeness)
   - Several blocks map to the `same set` and evict each other even though the cache overall isn't full. Reduced/eliminated by higher/full associativity.

   | Point | Compulsory | Capacity |
   |---|---|---|
   | Cause | Block never accessed before | Cache too small for working set |
   | Happens in infinite cache | Yes | No |
   | Depends on cache size | No | Yes |
   | Reduced by | Larger blocks, prefetching | Larger cache, better locality |
   | Can be eliminated | No | Yes, with a big enough cache |

   - Exam tip: simulate on an infinite fully-associative cache — remaining misses are compulsory; shrink to real size (still fully associative) — extra misses are capacity; apply real associativity — the rest are conflict.

2. **(d) What is cache memory? Explain the concepts of (i) Cache hit and (ii) Cache miss.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*

Answer: What cache memory is
   - `Cache memory` is a small, very fast memory placed between the CPU and main memory. It holds copies of the instructions and data that have been used most recently, so the CPU usually finds what it needs without waiting for RAM.
   - It is built from `SRAM`, which is far faster than the DRAM used for main memory, and it is managed entirely by `hardware` — the programmer never addresses it directly.
   ```
      CPU  <->  L1 cache  <->  L2 cache  <->  L3 cache  <->  Main memory (DRAM)
      ~1cy       ~4cy          ~12cy          ~40cy           ~200cy
   ```
   - Why it works: the `principle of locality`.
   ```
      Temporal locality : a location just used is likely to be used again soon
      Spatial locality  : locations near one just used are likely to be needed
                          (so a whole BLOCK is fetched, not a single word)
   ```

   (i) Cache hit
   - A `cache hit` occurs when the data the CPU asks for is `found in the cache`. The request is served in a few cycles and main memory is never touched.
   ```
      Hit ratio = number of hits / total number of accesses
   ```
   - A well-designed cache achieves a hit ratio of `90 to 99 per cent`, which is why the arrangement works at all.

   (ii) Cache miss
   - A `cache miss` occurs when the requested data is `not in the cache`. The CPU must then wait while the whole block containing it is fetched from main memory and copied into the cache, after which the access is retried and hits.
   ```
      Miss penalty = the extra time cost of a miss
      Average access time = hit time + (miss rate x miss penalty)
   ```

   Worked example
   ```
      Hit time     = 5 ns
      Miss penalty = 100 ns
      Hit ratio    = 95 %

      Average access time = 5 + (0.05 x 100) = 5 + 5 = 10 ns

      Compared with 105 ns without a cache -> more than ten times faster.
   ```

   Types of miss — the three C's
   ```
      Compulsory : the block is being accessed for the first time
      Capacity   : the working set is larger than the cache
      Conflict   : several blocks map to the same set and evict each other
   ```

   What happens on a miss
   ```
      1. The block containing the requested word is fetched from main memory.
      2. If the cache set is full, a block is EVICTED using a replacement
         policy - LRU, FIFO or random.
      3. If the evicted block was modified, it must be written back
         (write-back policy) or it was already written (write-through).
      4. The new block is stored and the access is retried, this time hitting.
   ```

   - Point worth stating: the whole memory hierarchy rests on the hit ratio. A drop from 95 per cent to 90 per cent doubles the miss cost and roughly halves the benefit of the cache, which is why cache design receives so much attention in processor architecture.

   How cache sits between CPU and RAM
   ![Cache memory placed between the processor and main memory, holding copies of recently used blocks so that a hit is served quickly and a miss has to go to main memory](images/cache-memory-gfg.webp)

   *A **hit** means the word was already in the cache and is returned in a few nanoseconds. A **miss** means it was not, so the block must be fetched from main memory and installed — costing roughly ten times as long. The **hit ratio** is what decides effective memory speed. (Diagram: GeeksforGeeks, "Cache Memory in Computer Organization".)*

3. **Write advantage and disadvantage of direct mapping and associative mapping between cache memory and main memory.** *[BCIC Assistant Programmer 14.02.2025 compact it 1330 (ET: BUET)]*

Answer: The `mapping function` decides where a block of main memory may be placed in the cache — the three schemes are direct, associative and set-associative.

   Direct mapping
   - Each block goes to `exactly one` line: `cache line = block number MOD number of lines`.
   ```
      +------------+---------+--------+
      |    TAG     |  INDEX  | OFFSET |
      +------------+---------+--------+
      The INDEX picks the line; the TAG confirms which block is in it.
   ```
   - Advantages: simplest/cheapest hardware (one comparator), fastest lookup (simple indexing, no search — ideal for L1), no replacement policy needed, low power.
   - Disadvantages: conflict misses/`thrashing` (two frequently-used blocks mapping to the same line evict each other even when the cache is mostly empty), poor utilisation, and unpredictable performance depending on the addresses used.

   Associative mapping (fully associative)
   - A block may go in `any` line; the tag is compared against every line in parallel.
   ```
      +----------------------+--------+
      |         TAG          | OFFSET |
      +----------------------+--------+
   ```
   - Advantages: no conflict misses (only compulsory/capacity), best possible hit ratio for a given size, full utilisation, flexible replacement policy (LRU/FIFO/random).
   - Disadvantages: expensive hardware (one comparator per line — 1024 for 1024 lines), slower/higher-power lookup from the wide parallel comparison, needs replacement-policy logic and per-line state, and a larger tag field. Practical only for very small caches (e.g. the TLB).

   | Point | Direct mapping | Associative mapping |
   |---|---|---|
   | Placement | One fixed line | Any line |
   | Comparators needed | 1 | One per line |
   | Lookup speed | Fastest | Slowest |
   | Conflict misses | Many | None |
   | Hit ratio | Lower | Highest |
   | Replacement policy | Not needed | Required (LRU, FIFO) |
   | Power | Low | High |
   | Used in | Large L2/L3 caches | Very small caches, TLB |

   - Practical compromise: `set-associative mapping`, used in almost every real processor — the cache is divided into sets of `k` lines (index picks the set, block goes anywhere within it); k=4 or 8 captures nearly all of full associativity's hit-ratio benefit at a fraction of the hardware cost.

4. **How many total bits are required for a direct mapped cache with 16KB of data and 4-word blocks? Assuming a 32 bit address?** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 421 (ET: BIBM)]*

Answer: Given
   ```
      Cache data size = 16 KB
      Block size      = 4 words
      Word size       = 4 bytes (32-bit architecture)
      Address         = 32 bits
      Mapping         = direct mapped
   ```

   Step 1 — block size in bytes
   ```
      1 block = 4 words x 4 bytes = 16 bytes = 2^4 bytes
   ```

   Step 2 — number of blocks (cache lines)
   ```
      Number of blocks = cache data size / block size
                       = 16 KB / 16 bytes
                       = 16384 / 16
                       = 1024 blocks = 2^10
   ```

   Step 3 — split the 32-bit address
   ```
      Byte offset within a word : 2 bits   (4 bytes  = 2^2)
      Word offset within a block: 2 bits   (4 words  = 2^2)
      ------------------------------------------------------
      Block offset total        : 4 bits

      Index (which of 1024 lines): 10 bits (2^10 = 1024)

      Tag = 32 - 10 - 4 = 18 bits
   ```
   ```
      +-------------+----------+------------+-----------+
      |  TAG 18 bit | INDEX 10 | WORD off 2 | BYTE off 2|
      +-------------+----------+------------+-----------+
           31-14        13-4        3-2          1-0
   ```

   Step 4 — bits stored in each cache line
   ```
      Data      : 4 words x 32 bits = 128 bits
      Tag       :                      18 bits
      Valid bit :                       1 bit
      ---------------------------------------------
      Per line  :                     147 bits
   ```

   Step 5 — total bits in the cache
   ```
      Total = number of lines x bits per line
            = 1024 x 147
            = 150,528 bits
   ```

   Answer
   ```
      Total bits required = 150,528 bits
                          = 147 Kibits  (147 x 1024)
                          = 18,816 bytes
                          = 18.375 KB
   ```

   Verification of the overhead
   ```
      Useful data  = 1024 x 128 = 131,072 bits = 16 KB       (as required)
      Overhead     = 1024 x  19 =  19,456 bits =  2.375 KB   (tag + valid)

      Overhead ratio = 19 / 147 = 12.9 %
   ```
   - So a "16 KB cache" actually occupies about 18.4 KB of silicon. The extra is the tag and valid bits, which are never counted in the advertised size.

   - Points worth noting: a `larger block size` reduces the number of lines and therefore the tag overhead, but it also increases the miss penalty and can waste bandwidth on data that is never used. If the cache were `set associative`, the index would be narrower (it selects a set rather than a line) and the tag correspondingly wider.

5. **6.3 Explain the difference between a "Compulsory Miss" (Cold Miss) and a "Capacity Miss" in cache memory.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

Answer: Cache misses fall into the `three C's`: compulsory, capacity and conflict — the first two are asked here.

   Compulsory miss (cold miss)
   - Occurs on the `very first access` to a block — impossible to avoid even in an infinitely large cache. Count = distinct blocks touched.
   ```
      for (i=0;i<1000;i++) sum += A[i];   // first access to each block of A[] is compulsory
   ```
   - Reduced by larger blocks and prefetching; never eliminated.

   Capacity miss
   - Occurs when the `working set exceeds the cache` — a block is evicted and needed again later. Would NOT happen in an infinitely large cache (the distinguishing test).
   ```
      Cache=1MB, array=10MB, read twice: pass 1 = compulsory; pass 2 = early
      blocks already evicted -> CAPACITY misses
   ```
   - Reduced by a larger cache or better locality (loop blocking/tiling).

   Conflict miss (for completeness)
   - Several blocks map to the same set and evict each other even though the cache isn't full; eliminated by full associativity.

   | Point | Compulsory | Capacity |
   |---|---|---|
   | Cause | First-ever access to the block | Working set exceeds cache size |
   | Occurs in infinite cache | Yes | No |
   | Depends on cache size | No | Yes |
   | Reduced by | Larger blocks, prefetching | Larger cache, better locality |
   | Can be eliminated | Never | Yes, with a large enough cache |

   - How to separate them experimentally: simulate on an infinite fully-associative cache — remaining misses are compulsory; shrink to real size (still fully associative) — extras are capacity; apply real associativity — the rest are conflict.

6. **Write Concept of cache memory in computer. How its change performance of computer?** *[BITAC Assistant Programmer 27.10.2023 compact it 559 (ET: BUTEX)]*

Answer: Concept of cache memory
   - `Cache memory` is a small, very fast memory placed between the CPU and main memory, holding copies of the instructions and data that have been used most recently.
   - It exists because there is a huge `speed gap`: a CPU cycle is under a nanosecond, while a DRAM access takes 50-100 ns. Without a cache the processor would spend most of its life waiting.
   - It is built from `SRAM` and managed entirely by `hardware`; the programmer never addresses it directly.

   The hierarchy
   ```
      CPU  <->  L1  <->  L2  <->  L3  <->  Main memory (DRAM)
      ~1cy     ~4cy    ~12cy    ~40cy       ~200cy

      L1 : 32-64 KB, split into instruction and data caches, private per core
      L2 : 256 KB - 1 MB, private per core
      L3 : 8-32 MB, shared by all cores
   ```

   Why it works — the principle of locality
   ```
      Temporal locality : a location just used is likely to be used again soon
                          (loop variables, counters, frequently called functions)

      Spatial locality  : locations near one just used are likely to be needed
                          (arrays, sequential instructions)
                          -> so a whole BLOCK is fetched, not one word
   ```
   - Because of locality, a small cache captures a very large share of all accesses. Real hit ratios are `90 to 99 per cent`.

   How it changes performance
   ```
      Average access time = hit time + (miss rate x miss penalty)
   ```
   Worked example
   ```
      Hit time     =   5 ns
      Miss penalty = 100 ns
      Hit ratio    =  95 %

      With cache    : 5 + (0.05 x 100) = 10 ns
      Without cache :                    105 ns

      -> more than 10 times faster
   ```
   - The improvement is dramatic because the hit ratio is so high. Note how sensitive it is:
   ```
      Hit ratio 99 % : 5 + 1  =  6 ns
      Hit ratio 95 % : 5 + 5  = 10 ns
      Hit ratio 90 % : 5 + 10 = 15 ns
   ```
   - A five-point drop in hit ratio costs more than doubling the cache's own speed would gain, which is why cache design concentrates on the hit ratio.

   Other ways it improves performance
   - `Reduces bus traffic`, freeing the memory bus for DMA and for other cores.
   - `Keeps the pipeline full` — a stalled instruction fetch empties the pipeline and wastes many cycles.
   - `Lowers power consumption`, since an SRAM access on the die costs far less energy than driving the external memory bus.
   - `Helps multicore systems`, because each core's private L1 and L2 absorb most of its traffic instead of contending for shared memory.

   What limits the benefit
   ```
      Cache size        : too small and capacity misses dominate
      Block size        : too small loses spatial locality, too large wastes
                          bandwidth and raises the miss penalty
      Associativity     : direct mapped is fast but suffers conflict misses
      Replacement policy: LRU is best in practice but costs hardware
      Write policy      : write-through is simple, write-back is faster
      Program behaviour : code with poor locality defeats any cache
   ```

   - Summary: cache memory does not make the CPU or the RAM faster. It makes the `average` memory access fast, by ensuring that the slow level is reached only a few times in a hundred.

   Why cache improves performance
   ![A small fast cache between the CPU and main memory, storing the blocks the processor is most likely to need next](images/cache-memory-gfg.webp)

   *Average access time = H × Tc + (1 − H) × Tm. With a 90 % hit ratio, a 10 ns cache and a 100 ns memory, the effective time is 0.9 × 10 + 0.1 × 100 = **19 ns** — nearly five times faster than RAM alone, from a cache a thousand times smaller. (Diagram: GeeksforGeeks, "Cache Memory in Computer Organization".)*

7. **Suppose we have a 16 KB of data in a direct mapped cache with 4 word blocks. Determine the size of the tag, index and offset fields if we are using a 32-bit architecture.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 439 (ET: BIBM)]*

Answer: Given
   ```
      Cache data size = 16 KB
      Block size      = 4 words
      Word size       = 4 bytes (32-bit architecture)
      Address         = 32 bits
      Mapping         = direct mapped
   ```

   Step 1 — block size in bytes
   ```
      1 block = 4 words x 4 bytes = 16 bytes = 2^4 bytes
   ```

   Step 2 — number of cache lines
   ```
      Number of lines = 16 KB / 16 bytes
                      = 16384 / 16
                      = 1024 = 2^10
   ```

   Step 3 — offset field
   ```
      The offset selects a byte inside the block.

      Block = 16 bytes = 2^4   ->   OFFSET = 4 bits

      Split further, as textbooks often do :
         byte offset within a word  = 2 bits   (4 bytes  = 2^2)
         word offset within a block = 2 bits   (4 words  = 2^2)
   ```

   Step 4 — index field
   ```
      The index selects one of the 1024 lines.

      1024 = 2^10   ->   INDEX = 10 bits
   ```

   Step 5 — tag field
   ```
      TAG = total address bits - index - offset
          = 32 - 10 - 4
          = 18 bits
   ```

   Answer
   ```
      TAG    = 18 bits
      INDEX  = 10 bits
      OFFSET =  4 bits   (2 bits word offset + 2 bits byte offset)
      ---------------------------------------------------------
      Total  = 32 bits        matches the address width
   ```

   Address layout
   ```
      +----------------+-----------+----------+----------+
      |   TAG 18 bits  | INDEX 10  | WORD 2   | BYTE 2   |
      +----------------+-----------+----------+----------+
         bits 31-14      bits 13-4   bits 3-2   bits 1-0
   ```

   How an access is resolved
   ```
      1. The INDEX (10 bits) selects one cache line directly - no searching.
      2. The stored TAG of that line is compared with the TAG of the address.
      3. If they match AND the valid bit is 1  ->  HIT.
         Otherwise                             ->  MISS: fetch the block from
                                                    main memory.
      4. The OFFSET selects the required word and byte inside the block.
   ```

   Bits actually stored, as a check
   ```
      Per line : data 128 + tag 18 + valid 1 = 147 bits
      Total    : 1024 x 147 = 150,528 bits = 18.375 KB
   ```

   - Points worth noting: only `one comparator` is needed in a direct-mapped cache, which is why it is the fastest and cheapest arrangement. If the cache were `4-way set associative`, the number of sets would be 1024/4 = 256, so the index would shrink to `8 bits` and the tag would grow to `20 bits`.

8. **What is the use of cache memory?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*

Answer: `Cache memory` is a small, very fast memory between the CPU and main memory, holding copies of the instructions and data most recently used.

   Uses of cache memory

   1. `Bridging the speed gap` — the main purpose
   - A CPU cycle is under a nanosecond; a DRAM access takes 50-100 ns. The cache supplies most requests in a few cycles, so the processor is not left idle.
   ```
      Average access time = hit time + (miss rate x miss penalty)

      Hit time 5 ns, miss penalty 100 ns, hit ratio 95 % :
         5 + (0.05 x 100) = 10 ns , against 105 ns with no cache
   ```

   2. `Storing frequently used instructions and data`
   - The `principle of locality` means a program reuses the same small set of instructions and data repeatedly (temporal locality) and reads neighbouring addresses (spatial locality). A small cache therefore captures 90-99 per cent of all accesses.

   3. `Keeping the pipeline full`
   - A stalled instruction fetch empties the pipeline and wastes many cycles. The `instruction cache` keeps the fetch stage supplied.

   4. `Reducing memory bus traffic`
   - Requests served from the cache never reach the bus, leaving it free for DMA transfers and for the other cores. This matters more as core counts rise.

   5. `Lowering power consumption`
   - An SRAM access on the die uses far less energy than driving the external memory bus and activating a DRAM row.

   6. `Supporting multicore operation`
   - Each core has its own L1 and L2 to absorb its own traffic, and shares an L3, so the cores do not constantly contend for main memory.

   7. `Other caches in the system`, built on the same idea
   ```
      TLB          : caches virtual-to-physical address translations
      Disk cache   : caches recently read disk blocks in RAM
      Browser cache: caches web pages and images locally
      DNS cache    : caches name-to-IP lookups
   ```

   Levels
   ```
      L1 : 32-64 KB, ~4 cycles, split into instruction and data, private per core
      L2 : 256 KB - 1 MB, ~12 cycles, private per core
      L3 : 8-32 MB, ~40 cycles, shared by all cores
   ```

   - The essential point: cache memory does not make the CPU or the RAM faster. It makes the `average` access fast, by ensuring that the slow level is reached only a few times in every hundred requests.

   What cache is for
   ![Cache memory positioned between the processor and main memory to shorten average access time](images/cache-memory-gfg.webp)

   *Cache exists to exploit **locality of reference** — programs reuse the same data (temporal locality) and use neighbouring data (spatial locality), so a small recent-and-nearby copy satisfies most requests. (Diagram: GeeksforGeeks, "Cache Memory in Computer Organization".)*

9. **Some of the factors determine the performance of a computer system. Cache memory is one of them. Why cache memory is one of the factors to determine the performance of a computer system?** *[BTRC Assistant Director (Technical) 2021 compact it 807 (ET: IBA)]*

Answer: Cache memory determines a large part of a computer's performance because the CPU spends most of its time `waiting for memory`, and the cache is what stops that wait.

   The memory wall
   ```
      CPU cycle       :  ~0.3 ns   (3 GHz)
      L1 cache access :  ~1-2 ns
      Main memory     :  ~50-100 ns  (~200 CPU cycles)
   ```
   - Without a cache, a 3 GHz processor would run at DRAM speed — the `memory wall` — a gap that widens every year since CPU speed improves faster than DRAM latency.

   Its effect is measured directly
   ```
      Average access time = hit time + (miss rate x miss penalty)

      Hit ratio 99% : 5 + 1  =  6 ns
      Hit ratio 95% : 5 + 5  = 10 ns
      Hit ratio 90% : 5 + 10 = 15 ns
      No cache      :          105 ns
   ```
   - A five-point change in hit ratio changes performance by over 50%; no other single parameter has that leverage. It also keeps the pipeline fed — a miss on instruction fetch stalls the whole pipeline for hundreds of cycles — and it enters the CPI formula directly: `Effective CPI = base CPI + (mem accesses/instr x miss rate x miss penalty)`, so a base CPI of 1.0 can become 3.0 with a modest miss rate.

   Other benefits
   - Frees the memory bus (hits never reach it, which matters most when cores share one controller) and saves power (an on-die SRAM read costs far less energy than driving the external bus).
   - Its design parameters are themselves performance decisions: larger size cuts capacity misses but costs speed; larger blocks exploit spatial locality but raise miss penalty; higher associativity cuts conflict misses but slows each access; LRU gives the best hit ratio; write-back cuts bus traffic.

   - Practical evidence: two processors with identical clock and core count can differ 20-30% in real work purely from cache size/organisation — cache-aware code (loop blocking, row-major traversal) often runs several times faster than the same algorithm without regard to locality.
   - Summary: the cache doesn't make the CPU or RAM faster — it decides how often the CPU touches the ~200x-slower level at all, so the hit ratio effectively sets the machine's real speed.

10. **Assume that for a certain processor, a read request takes 50 nanoseconds on a cache miss and 5 nanoseconds on a cache hit. Suppose while running a program, it was observed that 80% of the processor's read requests result in a cache hit. The average read access time in nanoseconds is ______.** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 864 (ET: BUET)]*

Answer: The average access time is the weighted mean of the hit time and the miss time.
    ```
       Average access time = (hit ratio x hit time) + (miss ratio x miss time)
    ```

    Given
    ```
       Time on a cache HIT   =  5 ns
       Time on a cache MISS  = 50 ns
       Hit ratio             = 80 % = 0.8
       Miss ratio            = 1 - 0.8 = 0.2
    ```

    Calculation
    ```
       Average = (0.8 x 5) + (0.2 x 50)

               = 4.0 + 10.0

       Average = 14 nanoseconds
    ```
    ```
       Answer : 14 ns
    ```

    Check by reasoning over 100 requests
    ```
       80 hits   x  5 ns =   400 ns
       20 misses x 50 ns = 1,000 ns
       -------------------------------
       Total for 100     = 1,400 ns

       Average = 1400 / 100 = 14 ns        correct
    ```

    Point to note about the wording
    - The question says a read `takes 50 ns on a miss`, so 50 ns is the `total` time for a miss, not an extra penalty added to the hit time. That is why the formula uses 50 directly.
    - If instead the problem said the miss `penalty` was 50 ns on top of the hit time, the working would be:
    ```
       Average = hit time + (miss rate x miss penalty)
               = 5 + (0.2 x 50) = 5 + 10 = 15 ns
    ```
    - Read the wording carefully; this single distinction is the usual reason for a wrong answer in such questions.

    How sensitive the result is to the hit ratio
    ```
       Hit ratio 80 % : (0.8 x 5) + (0.2 x 50) = 14 ns
       Hit ratio 90 % : (0.9 x 5) + (0.1 x 50) =  9.5 ns
       Hit ratio 95 % : (0.95 x 5) + (0.05 x 50) = 7.25 ns
       Hit ratio 99 % : (0.99 x 5) + (0.01 x 50) = 5.45 ns
    ```
    - An 80 per cent hit ratio is poor by modern standards; real caches reach 95-99 per cent, which is why the arrangement is so effective in practice.

11. **Cache memory কী কাজে ব্যবহৃত হয়? Compiler and Interpreater -এর মধ্যে পার্থক্য লিখুন।** *[41th BCS 2021 compact it 880-881 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Uses of cache memory
    - `Cache memory` is a small, very fast SRAM between the CPU and main memory, holding the instructions and data most recently used.
    - Its purpose is to `bridge the speed gap`: a CPU cycle is under a nanosecond, while a DRAM access takes 50-100 ns — about 200 cycles.
    ```
       Average access time = hit time + (miss rate x miss penalty)

       Hit time 5 ns, miss penalty 100 ns, hit ratio 95 % :
          5 + (0.05 x 100) = 10 ns , against 105 ns with no cache
    ```
    - It works because of the `principle of locality`: a program reuses the same instructions and data (temporal locality) and reads neighbouring addresses (spatial locality), so a small cache captures 90-99 per cent of all accesses.
    - Other uses: keeping the instruction pipeline full, reducing memory bus traffic so other cores and DMA can use it, and lowering power consumption.
    ```
       L1 : 32-64 KB, ~4 cycles, private per core
       L2 : 256 KB - 1 MB, ~12 cycles, private per core
       L3 : 8-32 MB, ~40 cycles, shared
    ```

    Compiler versus interpreter

    Both translate a high-level program into machine-executable form. The difference is `when` and `how much` they translate.

    `Compiler` — translates the `entire` source program into machine code `once`, producing an executable file that runs directly with no translator present; errors are reported together at the end. Examples: C, C++, Go, Rust.

    `Interpreter` — translates and executes the program `line by line, at run time`, with no separate executable, so the interpreter must be present every run; execution stops at the first error, reported immediately with its line number. Examples: Python, Ruby, PHP, JavaScript, shell scripts.

    | Point | Compiler | Interpreter |
    |---|---|---|
    | Translation | Whole program at once | One statement at a time |
    | Output | A separate executable file | None — executes directly |
    | Execution speed | `Fast` — already machine code | `Slow` — translated every run |
    | Translation time | Slow, done once | Fast per line, repeated every run |
    | Memory use | Object code needs space | Lower, no object file |
    | Error reporting | All errors listed after compilation | Stops at the first error |
    | Debugging | Harder — errors reported together | `Easier` — immediate, line by line |
    | Translator needed at run time | No | `Yes` |
    | Portability of the output | Machine-specific binary | Source runs anywhere with the interpreter |
    | Source code needed by the user | No | Yes |
    | Examples | C, C++, Go, Rust | Python, PHP, Ruby, JavaScript |

    - Many modern languages use `both`. Java compiles to `bytecode`, which the JVM then interprets, and a `JIT (Just-In-Time)` compiler translates the hot parts to native machine code while the program runs — combining the interpreter's portability with the compiler's speed. Python does the same, compiling to `.pyc` bytecode before interpreting it.

12. **(ii) Cache Memory কী? Computer এর main memory-এর সাথে এর পার্থক্য কী?** *[BPSC Assistant Network Engineer 2020 compact it 951-952 (ET: N/A)], [BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) What cache memory is
    - `Cache memory` is a small, very fast memory placed between the CPU and main memory, holding copies of the instructions and data that have been used most recently.
    - It exists because a CPU cycle is under a nanosecond while a DRAM access takes 50-100 ns — a gap of about 200 cycles. The cache stops the processor from waiting.
    - It is built from `SRAM` and managed entirely by `hardware`; the programmer never addresses it directly.
    ```
       CPU  <->  L1  <->  L2  <->  L3  <->  Main memory (DRAM)
       ~1cy     ~4cy    ~12cy    ~40cy       ~200cy
    ```
    - It works because of the `principle of locality`: a program keeps reusing the same instructions and data (temporal locality) and reads neighbouring addresses (spatial locality). Real hit ratios are 90-99 per cent.
    ```
       Average access time = hit time + (miss rate x miss penalty)
    ```

    Difference from main memory

    | Point | Cache memory | Main memory (RAM) |
    |---|---|---|
    | Technology | SRAM — 6-transistor flip-flop cell | DRAM — 1 transistor + 1 capacitor |
    | Refresh needed | No | Yes, every few milliseconds |
    | Access time | 1-15 ns (4-40 cycles) | 50-100 ns (~200 cycles) |
    | Capacity | KB to MB (32 KB to 32 MB) | GB (4 to 64 GB) |
    | Cost per byte | Very high | Moderate |
    | Location | On or beside the CPU die | On the motherboard in DIMM slots |
    | Managed by | Hardware, automatically | The operating system |
    | Addressed by the programmer | No | Yes |
    | Holds | Recently used blocks | All running programs and their data |
    | Levels | L1, L2, L3 | Single level |
    | Volatile | Yes | Yes |
    | Power per byte | Higher | Lower |

    How they work together
    ```
       1. The CPU requests an address.
       2. The cache is checked first.
            HIT  -> the data is returned in a few cycles.
            MISS -> the whole BLOCK containing it is fetched from main memory,
                    stored in the cache, and the access is retried.
       3. Because of locality, the next several requests are usually hits.
    ```

    Worked example
    ```
       Hit time 5 ns , miss penalty 100 ns , hit ratio 95 %

       With cache    : 5 + (0.05 x 100) = 10 ns
       Without cache :                    105 ns     -> 10 times faster
    ```

    - The essential point: cache and main memory are not alternatives but `two levels of one hierarchy`. Cache supplies speed, main memory supplies capacity, and the hierarchy works because locality lets a small fast level answer almost every request.

   ক্যাশ ও মূল মেমরি
   ![Cache memory between the CPU and main memory, far smaller but far faster](images/cache-memory-gfg.webp)

   *Cache আকারে ছোট (KB–MB) কিন্তু অনেক দ্রুত এবং দামি; Main memory বড় (GB) কিন্তু ধীর ও সস্তা। Cache-এ থাকে কেবল সম্প্রতি ও ঘন ঘন ব্যবহৃত অংশের **অনুলিপি** — মূল তথ্য থাকে RAM-এ। (Diagram: GeeksforGeeks, "Cache Memory in Computer Organization".)*

13. **If main memory access time is 100ns, cache access time is 50 ns, cache hit rate is 90% then what is the average time to read from memory?** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1228 (ET: N/A)]*

Answer: The average access time is the weighted mean of the time taken on a hit and on a miss.

    Given
    ```
       Cache access time (hit)  Tc = 50 ns
       Main memory access time  Tm = 100 ns
       Hit ratio                h  = 90 % = 0.9
       Miss ratio               1-h = 0.1
    ```

    Method 1 — simultaneous (parallel) access, the standard textbook model
    ```
       Average access time = (h x Tc) + (1 - h) x Tm

                           = (0.9 x 50) + (0.1 x 100)

                           = 45 + 10

                           = 55 ns
    ```
    ```
       Answer : 55 nanoseconds
    ```
    - This assumes that on a miss the data is fetched from main memory in 100 ns, and that the failed cache lookup does not add to it, because the two are searched at the same time.

    Method 2 — hierarchical (sequential) access
    ```
       On a miss the CPU first looks in the cache (50 ns), fails, and then
       goes to main memory (100 ns), so a miss costs 50 + 100 = 150 ns.

       Average = (0.9 x 50) + (0.1 x 150)
               = 45 + 15
               = 60 ns
    ```
    ```
       Answer under this model : 60 nanoseconds
    ```

    - `Both answers are accepted`, provided the model is stated. Unless the question says the cache is searched first, the usual expected answer is `55 ns`.

    Check by reasoning over 100 accesses (Method 1)
    ```
       90 hits   x  50 ns = 4,500 ns
       10 misses x 100 ns = 1,000 ns
       ---------------------------------
       Total for 100      = 5,500 ns

       Average = 5500 / 100 = 55 ns        correct
    ```

    Improvement over having no cache
    ```
       Without a cache : every access costs 100 ns
       With the cache  : 55 ns

       Speed-up = 100 / 55 = 1.82 times faster
    ```
    - The gain here is modest because the cache is only twice as fast as main memory. In a real processor the cache is roughly `20 times` faster, which is where the large speed-up comes from.

    Sensitivity to the hit ratio
    ```
       h = 0.80 : (0.8 x 50) + (0.2 x 100) = 60 ns
       h = 0.90 : (0.9 x 50) + (0.1 x 100) = 55 ns
       h = 0.95 : (0.95 x 50) + (0.05 x 100) = 52.5 ns
       h = 0.99 : (0.99 x 50) + (0.01 x 100) = 50.5 ns
    ```
    - As the hit ratio approaches 1, the average approaches the cache's own access time. That is the whole aim of cache design.

14. **Explain how cache memory is used to increase the processing speed of computer.** *[Multiple Ministry Assistant Programmer 2017 compact it 1230-1231 (ET: N/A)]*

Answer: The cache increases processing speed by making sure the CPU almost never has to wait for main memory.

    The problem it solves — the memory wall
    ```
       CPU cycle       : ~0.3 ns   (3 GHz)
       Main memory     : ~50-100 ns
    ```
    - A DRAM access costs about `200 CPU cycles`. Without a cache, a fast processor would run at the speed of its memory and waste almost all of its capability.

    How the cache is placed
    ```
       CPU  <->  L1  <->  L2  <->  L3  <->  Main memory (DRAM)
       ~1cy     ~4cy    ~12cy    ~40cy       ~200cy

       L1 : 32-64 KB, split into instruction and data caches, private per core
       L2 : 256 KB - 1 MB, private per core
       L3 : 8-32 MB, shared by all cores
    ```

    How an access works
    ```
       1. The CPU requests an address.
       2. The cache is checked first.

            HIT  -> the data is returned in a few cycles. Main memory is
                    never touched.

            MISS -> the whole BLOCK containing the word is fetched from main
                    memory, copied into the cache, and the access is retried.
       3. Because of locality, the following accesses to that block are hits.
    ```

    Why it works — the principle of locality
    ```
       Temporal locality : a location just used is likely to be used again soon
                           -> loop bodies, counters, frequently called functions

       Spatial locality  : locations near one just used are likely to be needed
                           -> arrays and sequential instructions, which is why a
                              whole BLOCK is fetched rather than a single word
    ```
    - Because of this, a cache of a few megabytes satisfies `90-99 per cent` of all accesses.

    The measured effect
    ```
       Average access time = hit time + (miss rate x miss penalty)
    ```
    ```
       Hit time 5 ns , miss penalty 100 ns

       Hit ratio 99 % : 5 + 1  =   6 ns
       Hit ratio 95 % : 5 + 5  =  10 ns
       Hit ratio 90 % : 5 + 10 =  15 ns
       No cache       :           105 ns
    ```
    - With a 95 per cent hit ratio the machine is `more than ten times` faster than it would be with no cache.

    Other ways it raises speed
    - `Keeps the pipeline full.` An instruction-fetch miss stalls the entire pipeline for hundreds of cycles; the instruction cache prevents that.
    - `Reduces bus traffic.` Hits never reach the memory bus, leaving it free for DMA and for the other cores.
    - `Helps multicore scaling`, because each core's private L1 and L2 absorb its own traffic instead of contending for shared memory.
    - `Prefetching` fetches blocks before they are requested, hiding the miss penalty entirely for predictable access patterns.

    Design choices that affect the gain
    ```
       Size          : larger reduces capacity misses, but is slower and costlier
       Block size    : larger exploits spatial locality, but raises the miss
                       penalty and can waste bandwidth
       Associativity : higher reduces conflict misses, but slows each access
       Write policy  : write-back reduces bus traffic; write-through is simpler
       Replacement   : LRU gives the best hit ratio in practice
    ```

    - The essential statement: cache memory does not make the CPU or the RAM any faster. It makes the `average` memory access fast, by ensuring that the slow level is reached only a few times in every hundred requests.

   The speed-up mechanism
   ![A cache holding recently used memory blocks so the processor rarely has to wait for main memory](images/cache-memory-gfg.webp)

   *Without cache the CPU would idle for most of every memory access. With it, the great majority of accesses are hits and the processor keeps working. (Diagram: GeeksforGeeks, "Cache Memory in Computer Organization".)*

15. **A processor has a cache hit ratio of 90%, a cache access time of 5 ns, and a main-memory access time of 80 ns. Calculate the average memory access time, assuming a cache miss requires an additional main-memory access after the cache lookup.** *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

   Answer: The **Average Memory Access Time (AMAT)** is **13 ns**.

   ![Diagram of CPU checking cache memory first and accessing main memory on a cache miss](images/cache-memory-gfg.webp)

   *Hierarchical cache lookup before main memory access. (Diagram: GeeksforGeeks, "Cache Memory in Computer Organization".)*

   Given Data
   - Cache Hit Ratio ($H$) $= 90\% = 0.90$
   - Cache Miss Ratio ($1 - H$) $= 1 - 0.90 = 0.10$
   - Cache Access Time ($T_c$) $= 5\text{ ns}$
   - Main Memory Access Time ($T_m$) $= 80\text{ ns}$

   Formula (Hierarchical Access)
   Because the CPU checks the cache first and only goes to main memory after a miss, a miss takes $T_c + T_m$:
   $$\text{AMAT} = (H \times T_c) + (1 - H) \times (T_c + T_m)$$

   Step-by-Step Calculation
   - Time spent on cache hits $= 0.90 \times 5 = 4.5\text{ ns}$
   - Time spent on cache misses $= 0.10 \times (5 + 80) = 0.10 \times 85 = 8.5\text{ ns}$
   - $\text{AMAT} = 4.5 + 8.5 = \mathbf{13\text{ ns}}$

   Points to note
   - Read the wording carefully: "requires an additional main-memory access *after* the cache lookup" confirms hierarchical access ($T_c + T_m$ on miss), not simultaneous access.

## Secondary Storage (HDD vs SSD) (10)

1. **Storage technology selection directly impacts banking operations. Server A will host the Core Banking Database. Server B will host 10 years of immutable archive data. Compare Hard Disk Drives (HDD) and Solid State Drives (SSD).** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

Answer: Server A — the Core Banking Database → use `SSD` (NVMe)
   Server B — 10 years of immutable archive → use `HDD`

   Comparison of the two technologies

   | Point | HDD (Hard Disk Drive) | SSD (Solid State Drive) |
   |---|---|---|
   | Technology | Spinning magnetic platters, moving head | NAND flash, no moving parts |
   | Sequential read | 100-200 MB/s | 500 MB/s (SATA) to 7,000 MB/s (NVMe) |
   | Random IOPS | 100-200 | 100,000 to 1,000,000 |
   | Access latency | 5-10 ms | 20-100 microseconds |
   | Cost per TB | Very low | 3 to 6 times higher |
   | Capacity per drive | Up to 24 TB | Up to 30 TB, but costlier |
   | Power | 6-10 W | 2-5 W |
   | Shock resistance | Poor — mechanical | Excellent |
   | Endurance limit | None; mechanical wear | Limited program/erase cycles |
   | Data retention unpowered | Decades | Falls after a few years without power |
   | Failure mode | Gradual, warned by SMART | Sudden, once controller/cells fail |

   Server A — Core Banking Database: `NVMe SSD`
   ```
      Workload  : small RANDOM reads/writes, thousands of concurrent
                  transactions, latency-critical
      Decisive  : random IOPS and latency, not capacity
   ```
   - Core banking does mostly random 8 KB reads/writes: an HDD gives ~150 random IOPS, an NVMe SSD hundreds of thousands — the difference between a 10 ms and 0.1 ms transaction. Every COMMIT must reach stable storage before returning, so write latency sets the transaction rate, and an HDD's single head serialises requests while an SSD serves many in parallel. Capacity isn't the constraint (a few TB, affordable in SSD).
   - Recommended: `NVMe SSDs in RAID 10`, transaction log on its own array, enterprise drives with power-loss protection and high DWPD endurance.

   Server B — 10-year immutable archive: `HDD`
   ```
      Workload  : write once, read rarely, sequential, enormous volume
      Decisive  : cost per terabyte and long-term retention, not speed
   ```
   - Written once and almost never read, so SSD's random-access advantage is worth nothing; cost per TB dominates over hundreds of terabytes, and HDDs cost a third to a sixth as much. An unpowered SSD gradually loses charge and can lose data in a few years, while magnetic media holds state for decades — ideal for an untouched archive. Endurance is irrelevant (written once), and 150-200 MB/s sequential throughput is fine for occasional bulk retrieval.
   - Recommended: high-capacity `nearline HDDs in RAID 6` (double parity, since large-drive rebuilds take hours), with WORM/object-lock for immutability plus tape or cloud cold storage off-site.

2. **a) Define the term "SSD". Briefly describe the working principle of "SSD".** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1342 (ET: N/A)]*

Answer: Definition
   - An `SSD (Solid State Drive)` is a storage device that keeps data in `NAND flash memory` instead of on spinning magnetic platters. It has `no moving parts` at all — hence "solid state".

   Main components
   ```
      NAND flash chips : where the data is actually stored
      Controller       : the processor that manages everything
      DRAM cache       : holds the mapping table and buffers writes
      Host interface   : SATA, or PCIe/NVMe for high performance
   ```

   Working principle

   1. The storage cell — a floating-gate transistor
   ```
           Control gate
         ================
         ~~~~~~~~~~~~~~~~   oxide insulator
         ################   FLOATING GATE  <- charge is trapped here
         ~~~~~~~~~~~~~~~~   oxide insulator
         +--------------+
         | N+ |      | N+|   channel
         +--------------+
   ```
   - The floating gate is completely surrounded by insulating oxide, so any charge placed on it `stays there without power`. That is what makes the drive non-volatile.
   ```
      Charge trapped on the floating gate  ->  raises the threshold voltage  ->  bit = 0
      No charge on the floating gate       ->  low threshold voltage         ->  bit = 1
   ```

   2. Writing (programming)
   - A high voltage on the control gate forces electrons through the oxide onto the floating gate by `Fowler-Nordheim tunnelling`. This is what sets the bit.

   3. Reading
   - A moderate voltage is applied to the control gate and the controller checks whether the channel conducts. A charged floating gate blocks conduction; an uncharged one allows it. The cell is not disturbed by reading.

   4. Erasing
   - Electrons are pulled off the floating gate by the reverse voltage. Erasing works only on a whole `block` (typically 128 KB to 4 MB), never on a single cell — this is the key limitation of flash.
   ```
      Read  and PROGRAM : per PAGE  (4-16 KB)
      ERASE             : per BLOCK (many pages)
   ```
   - Because a page cannot be overwritten in place, the controller writes the new data to a fresh page and marks the old one invalid. This is called `out-of-place writing`.

   5. What the controller does
   ```
      Flash Translation Layer (FTL) : maps logical block addresses used by the
           OS onto the constantly changing physical pages
      Wear levelling  : spreads writes evenly, since each cell survives only a
           limited number of program/erase cycles
      Garbage collection : consolidates valid pages and erases stale blocks
      TRIM support    : lets the OS tell the drive which blocks are deleted,
           so they can be erased in advance
      ECC             : corrects the bit errors that flash naturally produces
      Over-provisioning : hidden spare capacity used for the above
   ```

   Cell types
   ```
      SLC : 1 bit per cell  - fastest, ~100,000 cycles, most expensive
      MLC : 2 bits per cell
      TLC : 3 bits per cell - the common consumer choice
      QLC : 4 bits per cell - cheapest, slowest, lowest endurance
   ```
   - More bits per cell means more voltage levels to distinguish, so speed, endurance and reliability all fall as density rises.

   Why it is fast
   - No seek time and no rotational delay: any page is reached electrically in microseconds.
   - Many flash chips are accessed `in parallel` across several channels.
   - NVMe over PCIe replaces the old SATA/AHCI stack with deep parallel queues, raising throughput to several gigabytes per second.

   - Practical consequence: an SSD's advantage over an HDD is largest in `random` access — roughly a hundredfold — and smallest in long sequential transfers, where it is three or four times faster. Since operating systems and databases do mostly random access, the real-world difference is enormous.

   Where SSDs sit
   ![The memory hierarchy pyramid, with solid-state and hard-disk storage occupying the large, slow, non-volatile base beneath main memory](images/memory-hierarchy-gfg.webp)

   *An SSD stores bits as **trapped charge in NAND flash cells** — no platters, no heads, no seek time. Reading is a matter of sensing a cell; writing must happen in pages, and erasing only in whole blocks, which is why SSDs need **wear levelling** and a controller with a flash translation layer. (Diagram: GeeksforGeeks, "Memory Hierarchy Design".)*

3. **Write two SSD characteristics?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*

Answer: Two characteristics of an SSD
   ```
      1. It has NO MOVING PARTS.
         Data is stored in NAND flash memory rather than on spinning platters,
         so there is no seek time and no rotational delay. This is why an SSD
         is shock resistant, silent, cool and low in power.

      2. It is VERY FAST, especially for RANDOM access.
         Access latency is 20-100 microseconds against 5-10 milliseconds for a
         hard disk, and it delivers 100,000+ IOPS against about 150 for an HDD.
   ```

   Further characteristics, if more are wanted
   ```
      Non-volatile      : charge trapped on a floating gate keeps the data
                          without power
      Limited endurance : each cell survives a fixed number of program/erase
                          cycles, so the controller performs wear levelling
      Sequential speed  : 500 MB/s (SATA) to 7,000 MB/s (NVMe)
      Low power         : 2-5 W against 6-10 W for an HDD
      Silent and cool   : no motor, no head assembly
      Compact           : available in the small M.2 form factor
      Higher cost per TB: 3 to 6 times an HDD
      Sudden failure    : it usually fails without the gradual warning signs
                          an HDD gives
   ```

   - The one-line version for an exam: an SSD is `non-volatile flash storage with no moving parts, giving microsecond access times and very high random IOPS`.

4. **How can you define SSD?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*

Answer: An `SSD (Solid State Drive)` is a storage device that stores data in `NAND flash memory` chips instead of on spinning magnetic platters. It has `no moving parts`, which is where the name "solid state" comes from.

   How it stores a bit
   - Each cell is a `floating-gate transistor`. The floating gate is surrounded by insulating oxide, so charge placed on it stays there with no power at all — that is what makes the drive non-volatile.
   ```
      Charge trapped on the floating gate  ->  bit = 0
      No charge                            ->  bit = 1
   ```
   - Writing forces electrons onto the gate by `tunnelling`; erasing pulls them off, and erasing works only on a whole `block`, never on a single cell.

   Main components
   ```
      NAND flash chips : the storage itself
      Controller       : runs the flash translation layer, wear levelling,
                         garbage collection and error correction
      DRAM cache       : holds the mapping table and buffers writes
      Interface        : SATA, or PCIe / NVMe for high performance
   ```

   Key characteristics
   ```
      No moving parts   : no seek time, no rotational delay
      Access latency    : 20-100 microseconds (HDD: 5-10 milliseconds)
      Random IOPS       : 100,000 to 1,000,000 (HDD: about 150)
      Sequential speed  : 500 MB/s SATA to 7,000 MB/s NVMe
      Power             : 2-5 W (HDD: 6-10 W)
      Shock resistance  : excellent
      Noise and heat    : minimal
      Cost per TB       : 3 to 6 times an HDD
      Endurance         : each cell survives a limited number of write cycles
   ```

   Cell types
   ```
      SLC : 1 bit per cell - fastest, longest life, most expensive
      MLC : 2 bits per cell
      TLC : 3 bits per cell - the common consumer choice
      QLC : 4 bits per cell - cheapest, slowest, lowest endurance
   ```

   - Where it is used: operating system and application drives, database servers, laptops, and anywhere random access dominates. `HDDs` remain the choice for bulk archives, where cost per terabyte matters more than speed.

5. **(খ) Solid State Drives (SSD) এর কার্যপ্রণালী ও ব্যবহার লিখুন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Working principle of an SSD

   An `SSD (Solid State Drive)` stores data in `NAND flash` memory chips and has no moving parts.

   The storage cell — a floating-gate transistor
   ```
           Control gate
         ================
         ~~~~~~~~~~~~~~~~   oxide insulator
         ################   FLOATING GATE  <- charge is trapped here
         ~~~~~~~~~~~~~~~~   oxide insulator
         +--------------+
         | N+ |      | N+|
         +--------------+
   ```
   - The floating gate is completely enclosed by insulating oxide, so charge placed on it remains without power. That is what makes the drive `non-volatile`.
   ```
      Charge on the floating gate   ->  high threshold voltage  ->  bit = 0
      No charge                     ->  low threshold voltage   ->  bit = 1
   ```

   Operations
   ```
      PROGRAM (write) : a high voltage on the control gate forces electrons
           through the oxide onto the floating gate by Fowler-Nordheim
           tunnelling. Done a PAGE at a time (4-16 KB).

      READ : a moderate voltage is applied and the controller checks whether
           the channel conducts. A charged gate blocks conduction. Reading
           does not disturb the cell.

      ERASE : the reverse voltage pulls the electrons off. Erasing works only
           on a whole BLOCK (128 KB to 4 MB), never on one cell. This is
           flash's fundamental limitation.
   ```
   - Because a page cannot be overwritten in place, the controller writes new data to a fresh page and marks the old one invalid — `out-of-place writing`.

   What the controller does
   ```
      Flash Translation Layer : maps the OS's logical addresses onto the
           constantly changing physical pages
      Wear levelling          : spreads writes evenly, since each cell has a
           limited number of program/erase cycles
      Garbage collection      : consolidates valid pages and erases stale blocks
      TRIM                    : the OS tells the drive which blocks are deleted
      ECC                     : corrects the bit errors flash naturally produces
      Over-provisioning       : hidden spare capacity used for the above
   ```

   Components
   ```
      NAND flash chips + Controller + DRAM cache + Interface (SATA or NVMe)
   ```

   Cell types
   ```
      SLC 1 bit/cell , MLC 2 , TLC 3 , QLC 4
      More bits per cell -> cheaper and denser, but slower and less durable
   ```

   Uses of an SSD
   - `Operating system and application drives` — boot time falls from a minute to a few seconds, and applications launch almost instantly.
   - `Database and transaction servers` — random IOPS is the decisive factor, and an SSD gives hundreds of thousands against an HDD's 150.
   - `Laptops and portable devices` — light, shock resistant, silent, cool and low in power, which extends battery life.
   - `Virtualisation hosts`, where many virtual machines generate heavily random I/O.
   - `Video editing and content creation`, for high sequential throughput.
   - `Caching tier` in front of an HDD array — a hybrid or tiered storage design.
   - `Embedded and industrial systems`, where vibration would destroy a hard disk.
   - `Data centres and cloud storage` for hot data, with HDDs kept for cold archives.

   - Where an HDD is still preferred: `bulk archives and backups`, because cost per terabyte is three to six times lower and magnetic media retains data for decades without power, whereas an unpowered SSD gradually loses charge.

6. **In a solid state drive data is sarved to a pool of NAND flash. NAND itself is made up of what are called floating gate transmission. How does floating gate transmission store 0 and 1?** *[BTRC Assistant Director (Technical) 2021 compact it 808-809 (ET: IBA)]*

Answer: A `floating-gate transistor` is the storage cell of NAND flash. It is an ordinary MOSFET with a second, completely insulated gate placed between the control gate and the channel.

   Structure
   ```
           Control gate      <- the gate the circuit drives
         ==================
         ~~~~~~~~~~~~~~~~~~   oxide insulator
         ##################   FLOATING GATE  <- charge is trapped here
         ~~~~~~~~~~~~~~~~~~   tunnel oxide
         +----------------+
         | N+ |        | N+|   source          drain
         +----------------+
                 channel
   ```
   - The floating gate is surrounded on all sides by insulating silicon dioxide. Once electrons are placed on it they have `nowhere to go`, so the charge stays for years `with no power at all`. That is exactly why flash is non-volatile.

   How a 0 and a 1 are stored
   ```
      Bit = 1  :  NO charge on the floating gate
                  The control gate's field reaches the channel normally, so the
                  transistor turns ON at a LOW threshold voltage.
                  This is the ERASED state - a fresh block is all 1s.

      Bit = 0  :  ELECTRONS TRAPPED on the floating gate
                  The trapped negative charge partly cancels the control gate's
                  field, so a HIGHER voltage is needed to turn the transistor on.
                  The threshold voltage has been RAISED.
   ```
   ```
      Threshold voltage
           |
           |        1 (erased)        0 (programmed)
           |          /\                    /\
           |         /  \                  /  \
           |________/____\________________/____\_______ Vt
                    low                  high
                           ^
                        read voltage applied here
   ```

   Writing a 0 — programming
   - A high positive voltage (about 20 V) is applied to the control gate. Electrons in the channel gain enough energy to cross the thin tunnel oxide onto the floating gate. This is `Fowler-Nordheim tunnelling`, or hot-electron injection in some designs.

   Writing a 1 — erasing
   - A high voltage is applied in the reverse direction, pulling the electrons back off the floating gate. Erasing works only on a `whole block`, never on one cell — which is why flash cannot overwrite in place.

   Reading
   - A fixed `read voltage` between the two thresholds is applied to the control gate.
   ```
      Transistor CONDUCTS      ->  low threshold  ->  no charge   ->  bit = 1
      Transistor does NOT conduct -> high threshold -> charge present -> bit = 0
   ```
   - Reading does not disturb the stored charge, so a cell can be read an unlimited number of times.

   Storing more than one bit per cell
   - The amount of charge can be controlled precisely, giving several distinguishable threshold levels.
   ```
      SLC : 2 levels  = 1 bit per cell   - fastest, ~100,000 cycles
      MLC : 4 levels  = 2 bits per cell
      TLC : 8 levels  = 3 bits per cell  - the common consumer choice
      QLC : 16 levels = 4 bits per cell  - cheapest, slowest, least durable
   ```
   - The more levels are packed into the same voltage range, the narrower the margin between them, so speed, endurance and reliability all fall as density rises.

   Why the cells wear out
   - Every program/erase cycle forces electrons through the `tunnel oxide` at high voltage and damages it slightly, so after thousands of cycles the cell can no longer hold charge reliably.
   ```
      SLC : ~100,000 cycles     MLC : ~10,000
      TLC : ~3,000              QLC : ~1,000
   ```

7. **Which of the following is the unit of Hard Disk Drive? (a) Megaharz (b) Kiloharz (c) Gigabyte (d) None** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*

Answer: The answer is `(c) Gigabyte`.

   - The `gigabyte (GB)` is a unit of `storage capacity`, which is what a hard disk drive is measured in. Capacity is the amount of data the disk can hold.
   ```
      1 KB = 1024 bytes
      1 MB = 1024 KB
      1 GB = 1024 MB
      1 TB = 1024 GB
   ```
   - Modern hard disks are sold in sizes from 500 GB up to 24 TB.

   Why the other options are wrong
   ```
      (a) Megahertz : a unit of FREQUENCY, one million cycles per second.
          It measures clock speed - the CPU, the bus, the RAM - not capacity.

      (b) Kilohertz  : also a unit of frequency, one thousand cycles per second.
          Used for audio and low-frequency signals.

      (d) None       : incorrect, since (c) is right.
   ```

   Units actually used to describe a hard disk
   ```
      Capacity        : gigabytes (GB), terabytes (TB)
      Rotational speed: revolutions per minute (RPM) - 5400, 7200, 10000, 15000
      Transfer rate   : megabytes per second (MB/s)
      Seek time       : milliseconds (ms)
      Cache buffer    : megabytes (MB)
      Interface speed : gigabits per second (Gbps) for SATA
   ```
   - Note that `RPM` and `Gbps` do appear in a disk's specification, but they describe its speed, not its size. The question asks for the unit of the drive itself, which is capacity.

   - One practical point worth knowing: manufacturers advertise capacity in `decimal` units where 1 GB = 1,000,000,000 bytes, while an operating system reports `binary` units where 1 GiB = 1,073,741,824 bytes. That is why a "1 TB" disk shows as about 931 GB in Windows — nothing is missing, the two are simply counting differently.

8. **Consider a magnetic disk consisting of 16 heads and 400 cylinders. This disk has four 100-cylinder zones with the cylinders in different zones containing 160, 200, 240. and 280 sectors, respectively. Assume that each sector contains 512 bytes, average seek time between adjacent cylinders is 1 msec, and the disk rotates at 7200 RPM. Calculate the (a) disk capacity (b) maximum data transfer rate.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 915 (ET: N/A)]*

Answer: Given
   ```
      Heads (surfaces)      = 16
      Cylinders             = 400, divided into 4 zones of 100 cylinders
      Sectors per track     = 160, 200, 240, 280 in the four zones
      Bytes per sector      = 512
      Rotational speed      = 7200 RPM
      Seek time (adjacent)  = 1 ms
   ```
   - One `cylinder` is the set of tracks at the same radius on all 16 surfaces, so each cylinder holds 16 tracks.

   (a) Disk capacity

   Capacity of each zone
   ```
      Zone capacity = cylinders x heads x sectors/track x bytes/sector

      Zone 1 : 100 x 16 x 160 x 512 =  131,072,000 bytes
      Zone 2 : 100 x 16 x 200 x 512 =  163,840,000 bytes
      Zone 3 : 100 x 16 x 240 x 512 =  196,608,000 bytes
      Zone 4 : 100 x 16 x 280 x 512 =  229,376,000 bytes
   ```

   Total
   ```
      Total = 131,072,000 + 163,840,000 + 196,608,000 + 229,376,000

            = 720,896,000 bytes
   ```

   In convenient units
   ```
      720,896,000 / 1024          = 704,000 KB
                 / 1024           = 687.5  MB
                 / 1024           = 0.6714 GB   (binary, GiB)

      In decimal units : 0.72 GB
   ```
   ```
      Disk capacity = 720,896,000 bytes = 687.5 MB (binary) = 0.72 GB (decimal)
   ```

   Shortcut
   ```
      Total sectors per cylinder-set is the same in every zone structure, so

      Total = 100 x 16 x (160 + 200 + 240 + 280) x 512
            = 100 x 16 x 880 x 512
            = 720,896,000 bytes           same answer
   ```

   (b) Maximum data transfer rate

   - The maximum rate comes from the `outermost zone`, which has the most sectors per track — 280.
   ```
      Rotational speed = 7200 RPM
                       = 7200 / 60 = 120 revolutions per second

      Time for one revolution = 1 / 120 = 8.333 ms
   ```
   - In one revolution the head reads one entire track.
   ```
      Data per track (zone 4) = 280 sectors x 512 bytes = 143,360 bytes
   ```
   ```
      Maximum transfer rate = data per track x revolutions per second

                            = 143,360 x 120

                            = 17,203,200 bytes per second
   ```
   ```
      Maximum data transfer rate = 17,203,200 B/s
                                 = 17.2 MB/s  (decimal)
                                 = 16.4 MiB/s (binary)
                                 = 137.6 Mbps
   ```

   Minimum rate, for comparison
   ```
      Innermost zone : 160 x 512 x 120 = 9,830,400 B/s = 9.83 MB/s
   ```
   - The rate varies with the zone, which is exactly why `zone bit recording` is used: outer tracks are physically longer, so more sectors fit on them and they deliver more data per revolution.

   Other useful figures
   ```
      Average rotational latency = half a revolution = 8.333 / 2 = 4.17 ms
      Full-stroke seek (400 cylinders x 1 ms)        = 400 ms
      Sector transfer time (zone 4) = 8.333 ms / 280 = 0.0298 ms
   ```

9. **Consider a disk pack with the following specifications- 16 surfaces, 128 tracks per surface, 256 sectors per track and 512 bytes per sector. Answer the following questions: (a) What is the capacity of disk pack? (b) If the format overhead is 32 bytes per sector, what is the formatted disk space? (c) If the disk is rotating at 3600 rpm, what is the data transfer rate?** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 924-925 (ET: CTI)]*

Answer: Given
   ```
      Surfaces           = 16
      Tracks per surface = 128
      Sectors per track  = 256
      Bytes per sector   = 512
      Rotational speed   = 3600 RPM
   ```

   (a) Capacity of the disk pack
   ```
      Capacity = surfaces x tracks/surface x sectors/track x bytes/sector

               = 16 x 128 x 256 x 512
   ```
   Step by step
   ```
      16 x 128        =     2,048 tracks in total
      2,048 x 256     =   524,288 sectors in total
      524,288 x 512   = 268,435,456 bytes
   ```
   ```
      Capacity = 268,435,456 bytes
               = 262,144 KB
               = 256 MB
   ```
   - Neatly, `16 x 128 x 256 x 512 = 2^4 x 2^7 x 2^8 x 2^9 = 2^28 = 256 MB`.

   (b) Formatted disk space, with 32 bytes of overhead per sector
   - The overhead is the sector header, the address mark and the ECC field. It occupies space on the disk but cannot hold user data.
   ```
      Usable bytes per sector = 512 - 32 = 480 bytes

      Formatted capacity = 524,288 sectors x 480 bytes

                         = 251,658,240 bytes
   ```
   ```
      Formatted disk space = 251,658,240 bytes
                           = 245,760 KB
                           = 240 MB
   ```
   Check
   ```
      Overhead lost = 524,288 x 32 = 16,777,216 bytes = 16 MB

      256 MB - 16 MB = 240 MB          correct

      Overhead percentage = 32 / 512 = 6.25 %
   ```

   (c) Data transfer rate at 3600 RPM
   ```
      Rotational speed = 3600 RPM
                       = 3600 / 60 = 60 revolutions per second

      Time for one revolution = 1 / 60 = 16.67 ms
   ```
   - In one revolution the head reads one complete track.
   ```
      Data per track = 256 sectors x 512 bytes = 131,072 bytes = 128 KB
   ```
   ```
      Transfer rate = data per track x revolutions per second

                    = 131,072 x 60

                    = 7,864,320 bytes per second
   ```
   ```
      Data transfer rate = 7,864,320 B/s
                         = 7,680 KB/s
                         = 7.5 MB/s (binary)
                         = 7.86 MB/s (decimal)
                         = 62.9 Mbps
   ```

   Formatted transfer rate, if the overhead is excluded
   ```
      Useful data per track = 256 x 480 = 122,880 bytes
      Rate = 122,880 x 60 = 7,372,800 B/s = 7.03 MB/s
   ```

   Other useful figures
   ```
      Average rotational latency = half a revolution = 16.67 / 2 = 8.33 ms
      One sector's transfer time = 16.67 ms / 256   = 0.065 ms
      Capacity of one surface    = 128 x 256 x 512  = 16 MB
      Capacity of one cylinder   = 16 x 256 x 512   = 2 MB
   ```
   - The formula to remember: `transfer rate = bytes per track x rotations per second`. It follows directly from the fact that one full revolution passes exactly one track under the head.

10. **(i) Optical disk কীভাবে data Read/Write করে বর্ণনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 951 (ET: N/A)], [BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) An `optical disc` — CD, DVD or Blu-ray — stores data as microscopic marks on a spiral track, and reads them with a `laser beam`. There are no magnetic fields and no contact with the surface.

    Physical structure
    ```
       +---------------------------+  protective lacquer / label
       +---------------------------+  reflective aluminium layer
       ~~~~~~ pits and lands ~~~~~~   the data layer
       +---------------------------+
       |    polycarbonate plastic  |  1.2 mm, the laser reads through this
       +---------------------------+
                    ^
                  LASER
    ```
    - The data sits on one continuous `spiral track` running from the centre outward — unlike a hard disk, which has concentric circular tracks.

    How data is represented
    ```
       PIT  : a microscopic depression burned or moulded into the surface
       LAND : the flat area between pits

       A TRANSITION from pit to land, or land to pit  ->  binary 1
       NO transition along a fixed length             ->  binary 0
    ```
    - Note that a pit is not "1" and a land "0". It is the `change` that encodes a 1. This scheme is `NRZI` encoding, and it is used because the laser detects edges far more reliably than absolute levels.
    - The actual bits are further encoded — `EFM` (eight-to-fourteen modulation) on a CD — so that runs of identical symbols never become too long for the timing circuit to track.

    Reading
    ```
       1. A low-power laser beam is focused through the plastic onto the
          reflective layer.
       2. A LAND reflects the beam strongly straight back.
       3. A PIT is about a quarter of a wavelength deep, so the light reflected
          from it interferes destructively with light from the surrounding land,
          and much less returns.
       4. A photodiode measures the reflected intensity.
       5. The changes in intensity are decoded into a bit stream, then
          error-corrected and passed to the computer.
    ```
    ```
       Strong reflection  ->  land
       Weak reflection    ->  pit
       Transition between them -> a 1 bit
    ```

    Writing
    ```
       Pressed discs (CD-ROM, DVD-ROM)
            Pits are physically STAMPED into the plastic during manufacture
            from a glass master. Cheap in volume, and unchangeable.

       Recordable (CD-R, DVD-R)
            A layer of ORGANIC DYE sits above the reflective layer. A
            high-power laser burns dark spots into it, which absorb light and
            so behave like pits. Permanent - write once.

       Rewritable (CD-RW, DVD-RW)
            A PHASE-CHANGE alloy is used. A high-power laser melts a spot and
            it cools into the AMORPHOUS state, which reflects poorly (a pit).
            A medium-power laser anneals it back into the CRYSTALLINE state,
            which reflects well (a land). This can be repeated about 1,000 times.
    ```

    Capacity depends on the laser's wavelength
    ```
       CD        : 780 nm infrared laser  -> 700 MB
       DVD       : 650 nm red laser       -> 4.7 GB (single layer)
       Blu-ray   : 405 nm blue-violet     -> 25 GB per layer
    ```
    - A shorter wavelength can be focused to a smaller spot, so the pits and the track spacing can be made smaller and more data fits on the same 12 cm disc.

    Rotation
    ```
       CLV (Constant Linear Velocity)  : the disc slows as the head moves
            outward, so the data passes the laser at a constant speed.
            Used for audio and video, where a steady data rate is needed.

       CAV (Constant Angular Velocity) : constant RPM, so the outer tracks
            deliver data faster. Used in data drives.
    ```

    - Advantages: cheap to duplicate, removable, immune to magnetic fields, and long-lived if stored properly. Disadvantages: slow (1-22 MB/s), small capacity by modern standards, and easily damaged by scratches — which is why optical media has largely been replaced by pen drives and cloud storage.

## Instruction Pipelining & Hazards (9)

1. **Why do modern processor designs favor a multi-stage pipelined approach over a single-cycle implementation?** [SO IT 25-07-2026]

Answer: A `single-cycle` implementation completes one whole instruction per clock cycle. A `pipelined` implementation splits the instruction into stages and overlaps consecutive instructions, so one instruction `completes` every cycle even though each takes several cycles to pass through.

   The problem with a single-cycle design
   - The clock period must be long enough for the `slowest` instruction to finish completely.
   ```
      Instruction fetch      200 ps
      Register read          100 ps
      ALU operation          200 ps
      Data memory access     200 ps
      Register write         100 ps
      -----------------------------
      Load word (longest)    800 ps   ->  the clock period must be 800 ps
   ```
   - Every other instruction is padded out to the same 800 ps. An `ADD`, which needs only 600 ps, wastes 200 ps every time; a branch wastes even more.
   - Hardware is idle most of the time — the data memory sits unused during an ADD, and the ALU sits unused during a fetch.

   How pipelining fixes it
   ```
      Clock period = the slowest SINGLE STAGE, not the whole instruction
                   = 200 ps , not 800 ps
   ```
   ```
      Single cycle
      I1 |========800ps========|
      I2                        |========800ps========|
      I3                                               |=======...

      Pipelined (5 stages of 200 ps)
      I1 | IF | ID | EX |MEM | WB |
      I2      | IF | ID | EX |MEM | WB |
      I3           | IF | ID | EX |MEM | WB |
      I4                | IF | ID | EX |MEM | WB |
                             ^ from here, one instruction finishes every 200 ps
   ```

   Speed-up
   ```
      Ideal speed-up = number of pipeline stages = k

      Actual speed-up = (k x n) / (k + n - 1)
           where n is the number of instructions

      For large n, this approaches k.
   ```
   ```
      1000 instructions, 5 stages :

      Single cycle : 1000 x 800 ps = 800,000 ps
      Pipelined    : (5 + 999) x 200 ps = 200,800 ps

      Speed-up = 800,000 / 200,800 = 3.98 times
   ```

   Why designers favour it
   - `Much higher throughput.` One instruction completes per cycle instead of one per 800 ps — roughly a fivefold gain for a five-stage pipeline.
   - `Higher clock frequency.` The clock is set by the slowest stage, so it can be raised far above what a single-cycle design allows. Deeper pipelines allow even higher clocks, which is how GHz speeds were reached.
   - `Better hardware utilisation.` Every functional unit is busy on a different instruction at the same time, instead of one being used while the rest idle.
   - `No wasted time on short instructions.` Each instruction uses only the stages it needs, at full clock rate.
   - `Scalable.` More stages can be added, and the design extends naturally to superscalar issue.
   - `Cost effective` — it needs only pipeline registers between the stages, not duplicated functional units.

   The costs, which must also be stated
   ```
      Latency of a single instruction is UNCHANGED, or slightly worse, because
           of the pipeline register delays. Only throughput improves.

      HAZARDS :
         Structural : two stages want the same hardware unit
         Data       : an instruction needs a result not yet written back
                      -> solved by forwarding, or by stalling
         Control    : a branch is not resolved until later
                      -> solved by branch prediction; a misprediction flushes
                         the pipeline
      Deeper pipelines make the misprediction penalty larger, which is why
      the Pentium 4's 31-stage pipeline was abandoned.
   ```

   - Summary: a single-cycle design wastes time on every instruction because the clock must suit the worst one. Pipelining sets the clock by the `slowest stage` instead, and overlaps instructions so the hardware is never idle — buying a large gain in throughput at the cost of managing hazards.

   Why pipelining is faster
   ![Instruction pipelining shown as overlapping stages, where while one instruction is being executed the next is being decoded and a third is being fetched, so a result emerges every clock cycle](images/pipelining-gfg.webp)

   *Without a pipeline each instruction must finish before the next begins, so the hardware for four of the five stages is idle at any moment. A pipeline keeps every stage busy on a different instruction, so after the pipeline fills, **one instruction completes per clock cycle** — the ideal speed-up is the number of stages. (Diagram: GeeksforGeeks, "Instruction Pipelining".)*

2. **Write down the names of different stages of instruction pipelining in a multi-cycle datapath architecture. What is a data-hazard in a pipelined datapath?** *[BPSC (Ministry) Network/Website Manager (CSE) 21.05.2025 compact it 1340 (ET: N/A)]*

Answer: Stages of instruction pipelining

   The classic `five-stage` pipeline, used in MIPS and DLX and taught as the standard model:
   ```
      1. IF  - Instruction Fetch
           Read the instruction from memory at the address in the PC,
           and increment the PC.

      2. ID  - Instruction Decode / Register Fetch
           Decode the opcode, and read the source operands from the
           register file. The branch target is also computed here.

      3. EX  - Execute / Address Calculation
           The ALU performs the arithmetic or logic operation, or computes
           the effective memory address for a load or store.

      4. MEM - Memory Access
           Read from or write to data memory. Only LOAD and STORE use this
           stage; other instructions pass through it doing nothing.

      5. WB  - Write Back
           Write the result into the destination register.
   ```
   ```
      I1 | IF | ID | EX |MEM | WB |
      I2      | IF | ID | EX |MEM | WB |
      I3           | IF | ID | EX |MEM | WB |
      I4                | IF | ID | EX |MEM | WB |
                             ^ from here one instruction completes per cycle
   ```
   - Between every pair of stages sits a `pipeline register` (IF/ID, ID/EX, EX/MEM, MEM/WB) which carries the instruction's data and control signals forward.

   The simpler four-stage model is also quoted
   ```
      Fetch -> Decode -> Execute -> Write back
   ```
   - Modern processors use far deeper pipelines: the Intel Core family uses 14-19 stages, splitting fetch, decode, rename, schedule, execute, memory and retire.

   Data hazard

   - A `data hazard` occurs when an instruction needs a value that an earlier instruction in the pipeline has computed but has `not yet written back`. The pipeline would read a stale value.

   Example
   ```asm
      ADD  R1, R2, R3      ; R1 = R2 + R3 , written back in WB (cycle 5)
      SUB  R4, R1, R5      ; needs R1 in EX (cycle 4) - too early!
   ```
   ```
      Cycle :     1    2    3    4    5    6
      ADD      | IF | ID | EX |MEM | WB |
      SUB           | IF | ID | EX |MEM | WB |
                               ^         ^
                               needs R1  R1 is only written here
   ```

   Three kinds of data hazard
   ```
      RAW (Read After Write)  : the true dependency shown above.
                                The only one that occurs in a simple in-order
                                pipeline.
      WAR (Write After Read)  : a later instruction writes a register an
                                earlier one has not yet read. Occurs only with
                                out-of-order execution.
      WAW (Write After Write) : two instructions write the same register out
                                of order.
   ```

   How data hazards are solved
   ```
      1. FORWARDING (bypassing) - the usual solution.
         The ALU result is routed directly from the EX/MEM pipeline register
         back to the ALU input of the next instruction, without waiting for WB.
         This removes most RAW hazards with no lost cycles.

      2. STALLING (pipeline bubble).
         When forwarding cannot help - a LOAD followed immediately by a use of
         the loaded value - the pipeline inserts one bubble, because the data
         is not available until the end of MEM.

            LW   R1, 0(R2)
            ADD  R3, R1, R4     ; must stall one cycle

      3. COMPILER SCHEDULING.
         The compiler reorders independent instructions into the gap, so the
         stall does no harm.

      4. OUT-OF-ORDER EXECUTION with register renaming, in modern processors,
         which removes WAR and WAW entirely and hides most RAW latency.
   ```

   The other two hazard types, for completeness
   ```
      Structural hazard : two stages need the same hardware in the same cycle,
           for example instruction fetch and data access competing for one
           memory. Solved by separate instruction and data caches.

      Control hazard    : a branch is not resolved until the EX stage, so the
           instructions fetched after it may be wrong. Solved by branch
           prediction; a misprediction flushes the pipeline.
   ```

   The classic five stages
   ![A five-stage instruction pipeline with instruction fetch, instruction decode, execute, memory access and write-back overlapping across successive clock cycles](images/pipelining-gfg.webp)

   *The five stages are **IF** (instruction fetch), **ID** (decode and read registers), **EX** (execute in the ALU), **MEM** (memory access) and **WB** (write back). Three things spoil the ideal: **structural**, **data** and **control** hazards. (Diagram: GeeksforGeeks, "Instruction Pipelining".)*

3. **(c) Fill in the gaps RISC or CISC:** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 416 (ET: BUET)]*
   * (i) Pipelining is less efficient due to instruction complexity and variability ______
   * (ii) Emphasis on hardware simplicity and efficiency ______
   * (iii) Complex decoding due to variable instruction length ______
   * (iv) Each instruction typically executes in a single clock cycle ______

   Answer: (i) Pipelining is less efficient due to instruction complexity and variability — `CISC`
   - CISC instructions vary in length (1-15 bytes in x86) and cycle count; a pipeline works best when every instruction is the same size/time, so this variability causes stalls.

   (ii) Emphasis on hardware simplicity and efficiency — `RISC`
   - RISC keeps the instruction set small and regular so the control unit can be hardwired rather than microprogrammed, spending the saved silicon on registers, cache and deeper pipelines.

   (iii) Complex decoding due to variable instruction length — `CISC`
   - A CISC instruction's length isn't known until part of it is decoded, so the processor can't fetch a fixed number of bytes per instruction — modern x86 needs several parallel decoders just to keep up.

   (iv) Each instruction typically executes in a single clock cycle — `RISC`
   - Fixed-length, simple instructions each complete in about one cycle, which is what makes RISC pipelines efficient.

   | Statement | Answer |
   |---|---|
   | (i) Pipelining less efficient from complexity/variability | `CISC` |
   | (ii) Emphasis on hardware simplicity/efficiency | `RISC` |
   | (iii) Complex decoding from variable length | `CISC` |
   | (iv) Each instruction executes in one clock cycle | `RISC` |

   - Practical note: the distinction has blurred — modern x86 decodes CISC instructions into RISC-like micro-ops internally (CISC at the interface, RISC in the core). RISC still wins decisively on power efficiency, which is why every mobile phone uses ARM.

4. **Difference between mutliprocessor system and multi computer system, Explain Shared memory; discuss the two schemes to maintain cache coherence. What is pipelining? Explain the 4 stages of the pipeline.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 299 (ET: BIBM)]*

Answer: Multiprocessor versus multicomputer system

   `Multiprocessor` — several CPUs inside `one` computer, sharing the same main memory and one operating system. Communication is through `shared memory`. Also called a `tightly coupled` system.

   `Multicomputer` — several `complete, independent` computers, each with its own CPU, memory and operating system, joined by a network. Communication is by `message passing`. Also called a `loosely coupled` system, or a cluster.

   | Point | Multiprocessor | Multicomputer |
   |---|---|---|
   | Memory | Shared, single address space | Private to each node |
   | Communication | Through shared memory | Message passing over a network |
   | Coupling | Tight | Loose |
   | Operating system | One, for the whole machine | One per node |
   | Speed of communication | Very fast (nanoseconds) | Slower (microseconds) |
   | Scalability | Limited — memory bus contention | Very high — thousands of nodes |
   | Cost | Higher per processor | Lower, built from ordinary machines |
   | Fault tolerance | A failure can stop the system | A node can fail and the rest continue |
   | Programming | Threads, shared variables | MPI, sockets |
   | Examples | A multicore server, SMP machine | Beowulf cluster, Hadoop cluster, cloud |

   Shared memory
   - `Shared memory` means all processors see the `same physical address space`. If processor 1 writes to address X, processor 2 reading X sees the new value. This makes communication as cheap as an ordinary memory access.
   ```
      CPU1   CPU2   CPU3   CPU4
        |      |      |      |
        +------+---+--+------+
                   |
             SHARED MEMORY
   ```
   - Two organisations:
   ```
      UMA  (Uniform Memory Access) : every processor takes the same time to
           reach any location. Simple, but the bus becomes a bottleneck
           beyond a handful of processors. This is classic SMP.

      NUMA (Non-Uniform Memory Access) : each processor has local memory it
           reaches quickly and remote memory it reaches more slowly.
           Scales far better, and is what modern multi-socket servers use.
   ```
   - The difficulty it creates: each processor caches copies of shared data, so the copies can disagree. That is the `cache coherence problem`.

   Two schemes to maintain cache coherence

   `1. Snooping (bus-based)`
   - Every cache controller `watches` (snoops on) the shared bus and sees every transaction issued by every other cache.
   ```
      Write-invalidate  (the common scheme)
         When a processor writes to a block, it broadcasts an INVALIDATE.
         Every other cache holding that block marks its copy invalid.
         The next read by another processor misses and fetches the new value.

      Write-update (write-broadcast)
         The new value itself is broadcast, and every other cache updates its
         copy. Fewer misses, but far more bus traffic, so it is rarely used.
   ```
   - Usually implemented with the `MESI` protocol, in which each cache line is Modified, Exclusive, Shared or Invalid.
   - Simple and fast, but it needs a `broadcast medium`, so it does not scale beyond a few dozen processors.

   `2. Directory-based`
   - A central `directory` records, for every memory block, which caches hold a copy and in what state.
   ```
      Block address | State  | Sharers
      --------------+--------+-----------------
      0x1000        | Shared | CPU1, CPU3
      0x2000        | Modified| CPU2
   ```
   - On a write, the directory sends invalidation messages `only to the caches that actually hold the block` — a point-to-point message, not a broadcast.
   - Scales to hundreds or thousands of processors, which is why it is used in large NUMA machines. The cost is the directory storage and the extra latency of the lookup.

   | Point | Snooping | Directory-based |
   |---|---|---|
   | Needs a broadcast bus | Yes | No |
   | Messages | Broadcast to all | Point-to-point to sharers only |
   | Scalability | Poor, tens of CPUs | Good, hundreds or thousands |
   | Latency | Low | Higher, directory lookup first |
   | Storage overhead | None | Directory entry per block |
   | Used in | Small SMP systems | Large NUMA and distributed shared memory |

   Pipelining
   - `Pipelining` is a technique in which an instruction is divided into stages, and consecutive instructions are `overlapped` so that a different instruction occupies each stage at the same time. One instruction then `completes` every clock cycle, even though each takes several cycles to pass through.

   The four stages
   ```
      1. FETCH   : read the instruction from memory at the address in the PC,
                   and increment the PC.

      2. DECODE  : interpret the opcode, identify the operands, and read
                   them from the register file.

      3. EXECUTE : the ALU performs the arithmetic or logic operation, or
                   computes the effective memory address.

      4. WRITE BACK : store the result in the destination register or in
                   memory.
   ```
   ```
      I1 | F  | D  | E  | W  |
      I2      | F  | D  | E  | W  |
      I3           | F  | D  | E  | W  |
      I4                | F  | D  | E  | W  |
                          ^ from here, one instruction finishes every cycle
   ```
   ```
      Ideal speed-up = number of stages = 4
      Actual speed-up = (k x n) / (k + n - 1)   for n instructions, k stages
   ```
   - Hazards limit the gain: `structural` (two stages want the same unit), `data` (a result is not ready yet — fixed by forwarding or a stall) and `control` (a branch changes the flow — fixed by branch prediction).

5. **6.1 Why do modern processor designs favor a multi-stage pipelined approach over a single-cycle implementation?** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

Answer: A `single-cycle` design completes one whole instruction per clock cycle, so the clock period must cover the `slowest` instruction. A `pipelined` design splits the instruction into stages and overlaps consecutive instructions, so the clock period need only cover the `slowest stage`.

   The problem with single-cycle
   ```
      Instruction fetch      200 ps
      Register read          100 ps
      ALU operation          200 ps
      Data memory access     200 ps
      Register write         100 ps
      -----------------------------
      Load word (longest)    800 ps  ->  clock period must be 800 ps
   ```
   - Every instruction is padded to 800 ps, even an `ADD` that needs only 600 ps and a branch that needs 500 ps.
   - Most of the hardware is idle at any moment: the data memory does nothing during an ADD, the ALU does nothing during a fetch.

   What pipelining changes
   ```
      Clock period = slowest STAGE = 200 ps , not 800 ps
   ```
   ```
      Single cycle
      I1 |=========800 ps=========|
      I2                           |=========800 ps=========|

      Pipelined, 5 stages of 200 ps
      I1 | IF | ID | EX |MEM | WB |
      I2      | IF | ID | EX |MEM | WB |
      I3           | IF | ID | EX |MEM | WB |
      I4                | IF | ID | EX |MEM | WB |
                             ^ one instruction completes every 200 ps
   ```

   Speed-up
   ```
      Actual speed-up = (k x n) / (k + n - 1)

      1000 instructions, 5 stages :
         Single cycle : 1000 x 800  = 800,000 ps
         Pipelined    : (5 + 999) x 200 = 200,800 ps
         Speed-up     = 3.98 times
   ```

   Reasons designers favour pipelining
   - `Higher throughput` — one instruction finishes per cycle rather than one per 800 ps.
   - `Higher clock frequency` — the clock is set by the slowest stage, not the whole instruction, which is how GHz speeds became possible.
   - `Better hardware utilisation` — every functional unit works on a different instruction simultaneously instead of sitting idle.
   - `No waste on short instructions` — each uses only the stages it needs, at the full clock rate.
   - `Low extra cost` — only pipeline registers are added, not duplicated functional units.
   - `Extensible` — the same idea scales to deeper pipelines and to superscalar issue of several instructions per cycle.

   Costs that must be mentioned
   ```
      Latency of a single instruction does NOT improve; only throughput does.

      Hazards :
         Structural : two stages want the same hardware unit
         Data       : a result is not written back before the next instruction
                      needs it  -> solved by forwarding, else a stall
         Control    : a branch is not resolved until later
                      -> solved by branch prediction; a wrong guess flushes
                         the pipeline

      Deeper pipelines suffer a larger misprediction penalty, which is why the
      Pentium 4's 31-stage design was abandoned in favour of shorter pipelines.
   ```

   - Summary: single-cycle wastes time on every instruction because the clock must suit the worst case. Pipelining sets the clock by the `slowest stage` and keeps every unit busy, buying a large throughput gain in exchange for hazard-handling logic.

6. **How computer Architecture is characterized. What are the 5 stages of the DLX pipeline?** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1049-1050 (ET: BUET)]*

Answer: How computer architecture is characterized

   Computer architecture is described by the following attributes.

   1. `Instruction Set Architecture (ISA)`
   - The interface the machine presents to software: the instruction set, the data types, the registers, the addressing modes and the exception model.
   ```
      RISC : small, fixed-length, simple instructions (ARM, RISC-V, MIPS)
      CISC : large, variable-length, complex instructions (x86)
   ```

   2. `Word size and data path width` — 8, 16, 32 or 64 bits. It decides how much data is processed per operation and how much memory can be addressed.

   3. `Memory organisation`
   ```
      Von Neumann : one memory for both instructions and data
      Harvard     : separate instruction and data memories, with separate buses
      The memory hierarchy: registers, cache (L1/L2/L3), main memory, disk
      Virtual memory, paging and segmentation
   ```

   4. `Addressing modes` — immediate, direct, indirect, register, indexed, base-plus-offset, relative.

   5. `Instruction format` — the opcode field, the operand fields, and whether the length is fixed or variable.

   6. `Register organisation` — the number of general-purpose registers, and whether the machine is accumulator-based, stack-based or register-register.

   7. `Control unit design` — hardwired (fast, RISC) or microprogrammed (flexible, CISC).

   8. `Parallelism`
   ```
      Pipelining, superscalar issue, out-of-order execution
      SIMD vector instructions
      Multicore and multithreading
      Flynn's classification : SISD, SIMD, MISD, MIMD
   ```

   9. `I/O organisation` — programmed I/O, interrupt-driven I/O, DMA; memory-mapped or isolated I/O.

   10. `Performance metrics`
   ```
      CPU time = Instruction count x CPI x Clock cycle time
      MIPS, MFLOPS, SPEC benchmark scores
      Amdahl's law : the speed-up is limited by the serial fraction
   ```

   11. `Cost, power and reliability` — performance per watt matters as much as raw speed in mobile and data-centre design.

   The five stages of the DLX pipeline

   DLX is the teaching architecture of Hennessy and Patterson, and its five-stage pipeline is the classic model. MIPS uses the same arrangement.
   ```
      1. IF  - Instruction Fetch
           Fetch the instruction from memory using the PC, and increment the PC.

      2. ID  - Instruction Decode / Register Fetch
           Decode the opcode and read the source operands from the register
           file. The branch target address is also computed here.

      3. EX  - Execute / Effective Address Calculation
           The ALU performs the arithmetic or logic operation, or calculates
           the memory address for a load or store, or evaluates the branch
           condition.

      4. MEM - Memory Access
           Read from or write to data memory. Only LOAD and STORE use this
           stage; other instructions pass through it idle.

      5. WB  - Write Back
           Write the result into the destination register.
   ```
   ```
      I1 | IF | ID | EX |MEM | WB |
      I2      | IF | ID | EX |MEM | WB |
      I3           | IF | ID | EX |MEM | WB |
      I4                | IF | ID | EX |MEM | WB |
      I5                     | IF | ID | EX |MEM | WB |
                             ^ from here one instruction completes per cycle
   ```
   - Between the stages sit the `pipeline registers` IF/ID, ID/EX, EX/MEM and MEM/WB, which carry the instruction's data and control signals forward.
   - Ideal speed-up is 5; the hazards that reduce it are `structural`, `data` (solved by forwarding, or a stall after a load) and `control` (solved by branch prediction).

   The DLX pipeline
   ![Overlapping pipeline stages across clock cycles, each instruction moving one stage forward every cycle](images/pipelining-gfg.webp)

   *DLX uses exactly those five stages — IF, ID, EX, MEM, WB — and it is the textbook model on which almost every RISC pipeline question is based. (Diagram: GeeksforGeeks, "Instruction Pipelining".)*

7. **“Pentium processor has a superscalar architecture.” Explain the meaning of statement.** *[Multiple Ministry Assistant Programmer 2017 compact it 1233 (ET: N/A)]*

Answer: A `superscalar` processor can `issue and execute more than one instruction in the same clock cycle`, because it contains several parallel execution units. A plain pipelined processor completes at most one instruction per cycle; a superscalar one completes several.

   What the statement means for the Pentium
   - The original Pentium (1993) had `two integer pipelines`, called the `U pipe` and the `V pipe`, plus a separate floating-point unit.
   ```
      U pipe : the main pipeline - can execute any instruction
      V pipe : the secondary pipeline - can execute only simple instructions
   ```
   - When two consecutive instructions were compatible, the Pentium `paired` them and executed both in one cycle. This is why it was roughly twice as fast as the 486 at the same clock speed.
   ```
      Scalar pipeline (486)          Superscalar (Pentium)

      I1 | F | D | E | W |           I1 | F | D | E | W |     (U pipe)
      I2     | F | D | E | W |       I2 | F | D | E | W |     (V pipe)
      I3         | F | D | E | W |   I3     | F | D | E | W |
                                     I4     | F | D | E | W |

      1 instruction per cycle        2 instructions per cycle
   ```

   Conditions for pairing on the Pentium
   ```
      Both instructions must be SIMPLE (single-cycle, no microcode)
      Neither may be a jump, except as the second of the pair
      There must be NO DATA DEPENDENCY between them
      Neither may contain a prefix, except a few permitted cases
   ```
   - If the pair could not be issued together, the second instruction simply waited a cycle, so the processor never ran slower than a scalar one.

   Terms that go with it
   ```
      Scalar      : at most 1 instruction issued per cycle
      Superscalar : more than 1 instruction issued per cycle - SPATIAL parallelism
      Superpipelined : very deep pipeline, higher clock - TEMPORAL parallelism
      IPC (Instructions Per Cycle) : the measure of superscalar effectiveness
   ```
   ```
      Performance = clock frequency x IPC x number of cores
   ```
   - Superscalar design attacks the `IPC` term, while raising the clock attacks the frequency term. Since clock speeds stopped rising around 2005, IPC and core count are where all modern gains come from.

   What a superscalar processor needs
   - `Multiple execution units` — several ALUs, an FPU, load and store units.
   - `Wide instruction fetch and decode`, to supply several instructions per cycle.
   - `Dependency checking hardware`, to find which instructions may safely go together.
   - `Register renaming`, to remove false (WAR and WAW) dependencies.
   - `Out-of-order execution and a reorder buffer` in later designs, so an instruction waiting for data does not block the ones behind it.
   - `Branch prediction`, since a mispredicted branch now wastes several instructions per cycle rather than one.

   - Summary of the statement: saying the Pentium is superscalar means it has `more than one instruction pipeline` and can start two instructions in the same cycle, so its instructions-per-cycle can exceed 1 — the first x86 processor able to do so.

   Beyond one instruction per cycle
   ![An instruction pipeline with stages overlapping so that several instructions are in flight at once](images/pipelining-gfg.webp)

   *A plain pipeline completes **one** instruction per cycle. A **superscalar** processor has several pipelines side by side and issues more than one instruction per cycle — which is what the Pentium introduced with its U and V pipes. (Diagram: GeeksforGeeks, "Instruction Pipelining".)*

8. **Using pipeline calculate the value of fetch and execution cycle.** *[BTCL Assistant Manager (Technical) 2017 compact it 1255 (ET: N/A)]*

Answer: The question gives no specific timings, so the standard pipeline formulas are derived and applied to a worked example. The method is what carries the marks.

   Non-pipelined (sequential) execution
   - Each instruction completes its fetch and execution before the next begins.
   ```
      Total time = n x (t(fetch) + t(execute))
   ```
   ```
      Example : n = 4 instructions , fetch = 1 cycle , execute = 1 cycle

      Total = 4 x (1 + 1) = 8 cycles

      I1 | F | E |
      I2         | F | E |
      I3                 | F | E |
      I4                         | F | E |
   ```

   Pipelined execution (2 stages: fetch and execute)
   - While one instruction is executing, the next is being fetched.
   ```
      Total time = (k + n - 1) x t(cycle)

      where k = number of stages , n = number of instructions
   ```
   ```
      Example : k = 2 , n = 4

      Total = (2 + 4 - 1) = 5 cycles

      I1 | F | E |
      I2     | F | E |
      I3         | F | E |
      I4             | F | E |
      cycle: 1   2   3   4   5
   ```

   Speed-up
   ```
      Speed-up = time without pipeline / time with pipeline

               = (n x k) / (k + n - 1)

      For this example = (4 x 2) / (2 + 4 - 1) = 8 / 5 = 1.6 times
   ```
   ```
      As n becomes large, speed-up -> k (the number of stages)
   ```

   The same with a five-stage pipeline
   ```
      Stages : IF , ID , EX , MEM , WB
      n = 1000 instructions

      Without pipeline : 1000 x 5 = 5,000 cycles
      With pipeline    : 5 + 1000 - 1 = 1,004 cycles

      Speed-up = 5000 / 1004 = 4.98 , close to the ideal 5
   ```

   Effect of unequal stage times
   ```
      Clock period = the SLOWEST stage + pipeline register delay

      IF 200 ps , ID 100 ps , EX 200 ps , MEM 200 ps , WB 100 ps
      -> clock period = 200 ps

      Non-pipelined instruction time = 800 ps
      Pipelined throughput           = one instruction per 200 ps
   ```

   Effect of stalls, which reduce the ideal figure
   ```
      Total cycles = k + n - 1 + (number of stall cycles)

      Effective CPI = 1 + stall cycles per instruction

      Speed-up = k / (1 + stalls per instruction)
   ```
   ```
      Example : 5 stages , 20 % of instructions cause a 1-cycle stall

      Effective CPI = 1 + 0.20 = 1.2
      Speed-up = 5 / 1.2 = 4.17  instead of the ideal 5
   ```

   Formulas to remember
   ```
      Non-pipelined time = n x k x t
      Pipelined time     = (k + n - 1) x t
      Speed-up           = (n x k) / (k + n - 1)
      Efficiency         = speed-up / k
      Throughput         = n / [(k + n - 1) x t]
   ```
   - Points worth stating: pipelining improves `throughput`, not the latency of any single instruction. The ideal speed-up equals the number of stages, and it is approached only when `n >> k` and there are no hazards. <!-- verify -->

9. **What is pipelining? What is opcode and operand in machine code? Explain snooping cache.** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1277 (ET: N/A)]*

Answer: What pipelining is
   - `Pipelining` divides the execution of an instruction into stages, and overlaps consecutive instructions so that a different instruction occupies each stage at the same time. One instruction then `completes` every clock cycle, even though each takes several cycles to pass through.
   ```
      Five-stage pipeline : IF -> ID -> EX -> MEM -> WB

      I1 | IF | ID | EX |MEM | WB |
      I2      | IF | ID | EX |MEM | WB |
      I3           | IF | ID | EX |MEM | WB |
                        ^ one instruction finishes every cycle from here
   ```
   ```
      Clock period    = the slowest STAGE, not the whole instruction
      Speed-up        = (n x k) / (k + n - 1)  ->  approaches k for large n
   ```
   - It improves `throughput`, not the latency of any single instruction. Its limits are the three hazards: `structural`, `data` (fixed by forwarding, else a stall) and `control` (fixed by branch prediction).

   Opcode and operand in machine code
   - A machine instruction is a binary pattern divided into fields. The two essential parts are the `opcode` and the `operand`.
   ```
      +----------------+---------------------------+
      |     OPCODE     |         OPERAND(S)        |
      +----------------+---------------------------+
         what to do            what to do it to
   ```

   `Opcode` (operation code)
   - The field that says `which operation` is to be performed — ADD, SUB, MOV, JMP, LOAD, STORE.
   - The control unit decodes it and generates the corresponding control signals.
   - Its width fixes how many distinct instructions exist: `n` bits allow 2^n opcodes.

   `Operand`
   - The field that says `what data` the operation works on. It may be:
   ```
      An immediate value  : the number itself is in the instruction
      A register name     : the data is in that register
      A memory address    : direct, indirect, indexed or base-plus-offset
   ```
   - An instruction may have zero, one, two or three operands.

   Example
   ```
      Assembly :  ADD  R1, R2

      Machine  :  0001 0001 0010
                  ^^^^ ^^^^ ^^^^
                  |    |    +-- operand 2 : register R2
                  |    +------- operand 1 : register R1
                  +------------ opcode    : ADD
   ```
   - The `addressing mode` field, where present, says how the operand field is to be interpreted.

   Snooping cache
   - `Cache snooping` is a hardware scheme that keeps the caches of several processors `coherent` — that is, it prevents two processors from holding different values for the same memory address.

   The problem it solves
   ```
      CPU1 and CPU2 both cache the block containing X = 5.
      CPU1 writes X = 10 into its own cache.
      CPU2 still reads 5 from its cache  ->  INCOHERENT.
   ```

   How snooping works
   - Every cache controller `watches` (snoops on) the shared bus and sees every transaction issued by every other cache. When a transaction affects a block it holds, it acts.
   ```
      WRITE-INVALIDATE  (the common scheme)
         When a processor writes a block, it broadcasts an INVALIDATE on the bus.
         Every other cache holding that block marks its copy INVALID.
         Their next read misses and fetches the new value.

      WRITE-UPDATE (write-broadcast)
         The new value itself is broadcast and every other cache updates its
         copy. Fewer misses, but far more bus traffic, so it is rarely used.
   ```
   - Implemented with the `MESI` protocol, in which each cache line carries one of four states:
   ```
      M (Modified)  : this cache has the only copy, and it has been changed
      E (Exclusive) : this cache has the only copy, unchanged
      S (Shared)    : several caches hold identical, unmodified copies
      I (Invalid)   : the copy is stale and must not be used
   ```

   Advantages and limits
   ```
      Advantages : simple, fast, no central directory needed
      Limits     : requires a BROADCAST medium, so it does not scale beyond
                   a few dozen processors
   ```
   - For larger systems, `directory-based` coherence is used instead: a directory records which caches hold each block, so invalidations are sent only to those caches as point-to-point messages rather than broadcast to all.

   Pipelining in one picture
   ![Successive instructions occupying different pipeline stages in the same clock cycle](images/pipelining-gfg.webp)

   *An instruction in machine code splits into an **opcode** (what to do) and **operands** (what to do it to). The pipeline decodes that split in the ID stage. (Diagram: GeeksforGeeks, "Instruction Pipelining".)*

## Assembly Language & Addressing Modes (8)

1. **(a) চয়ন করুন: (i) Propagation delay; (ii) Transmission delay;**
   (b) SIMD instruction এর সংক্ষিপ্ত বর্ণনা লিখুন: MOV AX, A334H এবং MOV AX, [A334H] *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

   Answer: (a) Propagation delay and transmission delay

   `Propagation delay`
   - The time a bit takes to `travel` from the sender to the receiver along the medium. It depends on the `distance` and on the speed of the signal in that medium.
   ```
      Propagation delay = distance / propagation speed

      Speed : ~3 x 10^8 m/s in vacuum
              ~2 x 10^8 m/s in copper cable and optical fibre
   ```
   - Example: 2,000 km of fibre
   ```
      = 2,000,000 m / (2 x 10^8) = 0.01 s = 10 ms
   ```
   - It does `not` depend on how large the packet is.

   `Transmission delay`
   - The time the sender takes to `push all the bits` of the packet onto the link. It depends on the `packet size` and the `bandwidth`.
   ```
      Transmission delay = packet size / bandwidth
   ```
   - Example: a 1000-byte packet on a 1 Mbps link
   ```
      = 8000 bits / 1,000,000 bps = 0.008 s = 8 ms
   ```
   - It does `not` depend on the distance.

   | Point | Propagation delay | Transmission delay |
   |---|---|---|
   | Meaning | Time for a bit to travel the distance | Time to place all bits on the link |
   | Formula | distance / speed | packet size / bandwidth |
   | Depends on | Distance and medium | Packet size and bandwidth |
   | Independent of | Packet size and bandwidth | Distance |
   | Reduced by | A shorter path | A faster link or smaller packets |
   | Dominant in | Satellite and long-haul links | Low-bandwidth links |
   ```
      Total delay = transmission + propagation + queuing + processing
   ```

   (b) MOV AX, A534H versus MOV AX, [A534H]

   These two look almost identical but use `different addressing modes`, and the square brackets are the whole difference.

   `MOV AX, A534H` — immediate addressing
   ```
      The value A534H ITSELF is loaded into AX.

      AX  <-  A534H

      The operand is part of the instruction, so no memory access is needed
      beyond the instruction fetch. This is the FASTEST form.
   ```

   `MOV AX, [A534H]` — direct (memory) addressing
   ```
      A534H is an ADDRESS. The CONTENTS of that memory location are loaded.

      AX  <-  [DS:A534H]     the word stored at offset A534H in the data segment

      Two bytes are read, low byte first (little-endian) :
           AL <- byte at A534H
           AH <- byte at A535H
   ```

   Illustration
   ```
      Suppose the memory holds :

           Address   Content
           A534H      78H
           A535H      56H

      MOV AX, A534H     ->  AX = A534H     (the number itself)
      MOV AX, [A534H]   ->  AX = 5678H     (what is stored there)
   ```

   | Point | MOV AX, A534H | MOV AX, [A534H] |
   |---|---|---|
   | Addressing mode | Immediate | Direct |
   | A534H means | A constant value | A memory offset |
   | Loaded into AX | A534H | The contents of that location |
   | Memory access | None | One word read from the data segment |
   | Segment used | — | DS by default |
   | Speed | Fastest | Slower |
   | Written with brackets | No | `Yes` |

   - The `square brackets in 8086 assembly always mean "the contents of"`. Forgetting them is one of the most common beginner errors, because the instruction still assembles — it simply loads the wrong thing.

2. **Explain the difference between direct, immediate, and register addressing modes in the 8086 microprocessor.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1424 (ET: E-Zone)]*

Answer: An `addressing mode` is the way an instruction specifies where its operand is. The 8086 has several; three of them are asked here.

   Immediate addressing
   - The operand is a `constant contained in the instruction itself`. No memory access is needed beyond fetching the instruction.
   ```asm
      MOV  AX, 1234H      ; AX <- 1234H  (the value itself)
      ADD  BL, 05H        ; BL <- BL + 5
      MOV  CX, 0FFH       ; CX <- 00FFH
   ```
   - Fastest of all modes, because the operand travels with the instruction. It can only be a source, never a destination — `MOV 1234H, AX` is meaningless.

   Register addressing
   - The operand is `in a CPU register`. Both source and destination may be registers.
   ```asm
      MOV  AX, BX         ; AX <- BX
      ADD  CL, DL         ; CL <- CL + DL
      MOV  DS, AX         ; segment register loaded from AX
   ```
   - The `fastest for repeated use`, because no memory access occurs at all. Both operands must be the same size — `MOV AX, BL` is illegal.

   Direct addressing
   - The instruction contains the `16-bit offset` of the memory location. The operand is the `contents` of that address, taken from the data segment by default.
   ```asm
      MOV  AX, [1234H]    ; AX <- the word stored at DS:1234H
      MOV  [5000H], BL    ; the byte at DS:5000H <- BL
      MOV  AX, TOTAL      ; TOTAL is a label, so this is direct addressing
   ```
   - The square brackets are what distinguish it from immediate addressing.
   ```
      Physical address = DS x 16 + offset
   ```
   - Slower, because it needs an extra memory cycle.

   Worked comparison
   ```
      Suppose memory holds :  address 1234H -> 78H , address 1235H -> 56H
                        and :  BX = 9999H

      MOV AX, 1234H      -> AX = 1234H      immediate : the number itself
      MOV AX, BX         -> AX = 9999H      register  : the register's contents
      MOV AX, [1234H]    -> AX = 5678H      direct    : the memory contents
   ```

   | Point | Immediate | Register | Direct |
   |---|---|---|---|
   | Operand is | A constant in the instruction | In a CPU register | In memory |
   | Memory access | None | None | One, in the data segment |
   | Speed | Fast | `Fastest` | Slowest of the three |
   | Instruction length | Longer (carries the constant) | Shortest | Longer (carries the address) |
   | Can be a destination | No | Yes | Yes |
   | Syntax | `MOV AX, 1234H` | `MOV AX, BX` | `MOV AX, [1234H]` |
   | Segment used | — | — | DS by default |

   The other 8086 addressing modes, for completeness
   ```
      Register indirect : MOV AX, [BX]            address held in BX, SI or DI
      Based             : MOV AX, [BX + 4]        base register plus displacement
      Indexed           : MOV AX, [SI + 4]        index register plus displacement
      Based indexed     : MOV AX, [BX + SI]       base plus index
      Based indexed with displacement : MOV AX, [BX + SI + 4]
      Implied           : CLC , STC               the operand is understood
      String            : MOVSB , LODSB           uses SI and DI automatically
   ```

3. **(খ) নিচের instruction দুটির মাঝে পার্থক্য লিখুন:** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
MOV AX, A534H এবং MOV AX, [A534H]

   Answer: (Answered in English, as required for IT topics.) The two instructions differ only by the `square brackets`, and that changes the addressing mode completely.

   `MOV AX, A534H` — immediate addressing
   ```
      The value A534H ITSELF is loaded into AX.

      AX  <-  A534H

      The operand is part of the instruction, so no memory access is needed
      beyond the instruction fetch. This is the fastest form.
   ```

   `MOV AX, [A534H]` — direct (memory) addressing
   ```
      A534H is treated as an ADDRESS. The CONTENTS of that memory location
      are loaded into AX.

      AX  <-  [DS : A534H]

      Two bytes are read, low byte first (little-endian) :
           AL  <-  the byte at offset A534H
           AH  <-  the byte at offset A535H

      Physical address = DS x 16 + A534H
   ```

   Illustration
   ```
      Suppose the data segment contains :

           Offset    Content
           A534H       78H
           A535H       56H

      MOV AX, A534H     ->  AX = A534H     (the number itself)
      MOV AX, [A534H]   ->  AX = 5678H     (what is stored there)
   ```

   Difference

   | Point | MOV AX, A534H | MOV AX, [A534H] |
   |---|---|---|
   | Addressing mode | Immediate | Direct |
   | A534H means | A constant value | A memory offset |
   | Value placed in AX | A534H | The word stored at that address |
   | Memory accessed | No | Yes, one word read |
   | Segment register used | None | DS (by default) |
   | Machine cycles | Fewer | More |
   | Speed | Faster | Slower |
   | Square brackets | Absent | `Present` |
   | Result changes if memory changes | No | Yes |

   - The rule to remember: in 8086 assembly, `square brackets always mean "the contents of"`. Omitting them is a common and dangerous mistake, because the instruction still assembles correctly — it simply loads the wrong thing.
   - The default segment can be overridden if needed: `MOV AX, ES:[A534H]` reads from the extra segment instead of the data segment.

4. **(b) Explain the operations of the following instructions: (i) ADC (ii) CMP (iii) JBE** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 691 (ET: N/A)]*

Answer: (i) ADC — Add with Carry
   ```
      Syntax  :  ADC destination, source

      Operation : destination <- destination + source + CF
   ```
   - It adds the source, the destination `and the carry flag`, then stores the result in the destination.
   - Purpose: adding numbers `larger than the register size`. A 32-bit addition on a 16-bit 8086 is done as a normal `ADD` on the low words followed by an `ADC` on the high words, so that the carry produced by the first addition is carried into the second.
   ```asm
      ; 32-bit addition : (DX:AX) = (DX:AX) + (CX:BX)
      ADD  AX, BX          ; add the LOW words, may generate a carry
      ADC  DX, CX          ; add the HIGH words PLUS that carry
   ```
   - Flags affected: `CF, PF, AF, ZF, SF, OF`.
   ```
      Example : AX = 0FFFFH , BX = 0001H , CF = 1
                ADC AX, BX  ->  AX = 0001H , CF = 1
   ```

   (ii) CMP — Compare
   ```
      Syntax  :  CMP destination, source

      Operation : destination - source     (the result is DISCARDED)
   ```
   - It performs a `subtraction purely to set the flags`. Neither operand is changed — this is what distinguishes it from `SUB`.
   - Purpose: to make a decision. `CMP` is almost always followed immediately by a conditional jump.
   ```
      After CMP A, B :

         ZF = 1                ->  A = B
         ZF = 0                ->  A is not equal to B
         CF = 1                ->  A < B   (unsigned)
         CF = 0 and ZF = 0     ->  A > B   (unsigned)
         SF <> OF              ->  A < B   (signed)
   ```
   ```asm
      CMP  AX, BX
      JE   equal_label        ; jump if AX = BX
      JA   above_label        ; jump if AX > BX (unsigned)
      JB   below_label        ; jump if AX < BX (unsigned)
   ```
   - Flags affected: `CF, PF, AF, ZF, SF, OF`. No register or memory location is modified.

   (iii) JBE — Jump if Below or Equal
   ```
      Syntax  :  JBE label          (same opcode as JNA - Jump if Not Above)

      Condition : jump if  CF = 1  OR  ZF = 1
   ```
   - It is an `unsigned` conditional jump, taken when the first operand of the preceding comparison was `less than or equal to` the second.
   ```
      CF = 1  ->  the destination was below the source
      ZF = 1  ->  they were equal
   ```
   ```asm
      CMP  AX, 10
      JBE  small_value        ; jump if AX <= 10  (unsigned)
   ```
   - It is a short jump, so the target must lie within -128 to +127 bytes of the next instruction.
   - Flags affected: `none`. A conditional jump reads the flags but does not change them.

   The signed and unsigned families, which are often confused
   ```
      UNSIGNED comparisons        SIGNED comparisons
      JA   / JNBE   above         JG   / JNLE   greater
      JAE  / JNB    above or equal JGE / JNL    greater or equal
      JB   / JNAE   below          JL  / JNGE   less
      JBE  / JNA    below or equal JLE / JNG    less or equal
   ```
   - Using `JBE` where `JLE` was needed, or the reverse, is a classic bug: with AX = -1 (FFFFH) and BX = 1, the unsigned comparison says AX is `above` BX, while the signed one says it is `below`.

   Summary

   | Instruction | Full name | Operation | Flags affected |
   |---|---|---|---|
   | `ADC` | Add with Carry | dest = dest + src + CF | All arithmetic flags |
   | `CMP` | Compare | dest - src, result discarded | All arithmetic flags |
   | `JBE` | Jump if Below or Equal | Jump if CF = 1 or ZF = 1 | None |

5. **Assembly Language Instructions এর ক্ষেত্রে নিম্মোক্ত Instructions গুলোর কাজ লিখুন। ADC, XCHG, POP ও JNZ.** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1041 (ET: DPI)]*

Answer: (Answered in English, as required for IT topics.) ADC — Add with Carry
   ```
      Syntax    : ADC destination, source
      Operation : destination <- destination + source + CF
   ```
   - Adds the source, the destination `and the carry flag`, storing the result in the destination.
   - Purpose: adding numbers `wider than the register`. A 32-bit addition on the 16-bit 8086 uses `ADD` on the low words then `ADC` on the high words, so the carry from the first is included in the second.
   ```asm
      ; 32-bit addition : (DX:AX) = (DX:AX) + (CX:BX)
      ADD  AX, BX          ; low words, may generate a carry
      ADC  DX, CX          ; high words PLUS that carry
   ```
   - Flags affected: `CF, PF, AF, ZF, SF, OF`.

   XCHG — Exchange
   ```
      Syntax    : XCHG destination, source
      Operation : the two operands SWAP their contents
   ```
   - It exchanges the values without needing a temporary register, which would otherwise take three MOV instructions.
   ```asm
      XCHG  AX, BX         ; AX and BX swap contents
      XCHG  AL, AH         ; swap the two halves of AX
      XCHG  AX, [1234H]    ; swap AX with a memory word
   ```
   - Restrictions: both operands must be the same size, and both cannot be memory locations. Segment registers cannot be exchanged.
   - Flags affected: `none`.
   - Useful for byte-order reversal and for implementing a simple lock, since `XCHG` on the 8086 is atomic.

   POP — Pop from the stack
   ```
      Syntax    : POP destination
      Operation : destination <- [SS:SP]
                  SP <- SP + 2
   ```
   - Removes the word at the top of the stack and places it in the destination, then moves the stack pointer `up` by two bytes.
   ```asm
      POP  AX              ; AX <- top of stack, SP = SP + 2
      POP  DS              ; restore a segment register
      POPF                 ; restore the flag register
   ```
   - The 8086 stack grows `downward`: `PUSH` decrements SP, `POP` increments it. The stack is `LIFO`, so pops must mirror pushes in reverse order.
   ```asm
      PUSH AX
      PUSH BX
      ...
      POP  BX              ; note the REVERSE order
      POP  AX
   ```
   - Flags affected: `none`, except `POPF`, which restores all of them. `POP CS` is illegal, since it would break the instruction flow.

   JNZ — Jump if Not Zero
   ```
      Syntax    : JNZ label          (same opcode as JNE - Jump if Not Equal)
      Condition : jump if ZF = 0
   ```
   - Transfers control to the label when the previous operation produced a `non-zero` result, or when a comparison found the operands `unequal`.
   ```asm
      ; a countdown loop
      MOV  CX, 10
      again:
           ...              ; body of the loop
           DEC  CX          ; DEC sets ZF when CX reaches 0
           JNZ  again       ; repeat while CX is not zero

      ; a comparison
      CMP  AX, BX
      JNZ  not_equal        ; jump if AX <> BX
   ```
   - It is a short jump, so the target must lie within -128 to +127 bytes.
   - Flags affected: `none`. A conditional jump reads the flags but does not modify them.

   Summary

   | Instruction | Full name | Operation | Flags affected |
   |---|---|---|---|
   | `ADC` | Add with Carry | dest = dest + src + CF | All arithmetic flags |
   | `XCHG` | Exchange | The two operands swap | None |
   | `POP` | Pop from stack | dest = [SP], then SP = SP + 2 | None (except POPF) |
   | `JNZ` | Jump if Not Zero | Jump if ZF = 0 | None |

6. **Write down four common rules of Assembly language. Write different type of hazard.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1104 (ET: AUST)]*

Answer: Four common rules of assembly language

   1. `One statement per line, in a fixed field format`
   ```
      [label:]   mnemonic   [operands]   [; comment]

      START:     MOV  AX, BX       ; copy BX into AX
   ```
   - The `label` is optional and marks the address; the `mnemonic` is the operation; the `operands` are what it acts on; anything after a `;` is a comment.

   2. `Operands must match in size and in type`
   ```
      MOV  AX, BX      ; legal   - both 16-bit
      MOV  AL, BL      ; legal   - both 8-bit
      MOV  AX, BL      ; ILLEGAL - size mismatch
   ```
   - Also, `both operands cannot be memory locations` — one must be a register. `MOV [1000H], [2000H]` is illegal, and must be done in two steps through a register.
   - An immediate value cannot be the destination: `MOV 1234H, AX` is meaningless.

   3. `Every program must define its segments and end properly`
   ```asm
      .MODEL SMALL
      .STACK 100H
      .DATA
           MSG  DB  'Hello$'
      .CODE
      MAIN PROC
           MOV  AX, @DATA
           MOV  DS, AX          ; DS must be initialised by the program
           ...
           MOV  AH, 4CH
           INT  21H             ; return to DOS
      MAIN ENDP
      END  MAIN                 ; END directive marks the entry point
   ```
   - Segment registers are not set automatically; the program must load `DS` itself.

   4. `Names, numbers and comments follow strict rules`
   ```
      Labels  : begin with a letter or _ ; letters, digits, _ , $ , ? allowed
                not a reserved word (AX, MOV, ADD are reserved)
                usually up to 31 characters, and case-insensitive

      Numbers : must BEGIN WITH A DIGIT
                1234H  legal        A534H  ILLEGAL -> write 0A534H
                suffix H = hex, B = binary, D or none = decimal, O/Q = octal

      Strings : enclosed in single or double quotes -> 'Hello'
      Comments: everything after a semicolon on the line
   ```

   Other rules worth knowing
   ```
      Square brackets mean "the contents of" : MOV AX,[BX] is not MOV AX,BX
      Directives (DB, DW, EQU, .DATA) are instructions to the ASSEMBLER,
          not to the CPU, and generate no machine code themselves
      Labels must be unique within a module
   ```

   Types of hazard in a pipeline

   A `hazard` is a situation in which the next instruction cannot execute in the following clock cycle. There are three kinds.

   1. `Structural hazard` (resource hazard)
   - Two instructions need the `same hardware unit` in the same cycle.
   ```
      I1 is in MEM, reading data from memory
      I4 is in IF, fetching an instruction from the same memory
      -> a single-ported memory cannot serve both
   ```
   - Solved by `duplicating the resource` — separate instruction and data caches (the Harvard arrangement), or a multi-ported register file.

   2. `Data hazard`
   - An instruction needs a value that an earlier instruction has computed but not yet written back.
   ```asm
      ADD  R1, R2, R3      ; R1 written back in cycle 5
      SUB  R4, R1, R5      ; needs R1 in cycle 4 - too early
   ```
   ```
      RAW (Read After Write)  : the true dependency, shown above
      WAR (Write After Read)  : only with out-of-order execution
      WAW (Write After Write) : only with out-of-order execution
   ```
   - Solved by `forwarding` (routing the ALU result straight to the next instruction's input), by `stalling` one cycle when a load is immediately used, and by compiler scheduling.

   3. `Control hazard` (branch hazard)
   - A branch is not resolved until the EX stage, so the instructions already fetched behind it may be the wrong ones.
   ```
      BEQ  R1, R2, TARGET
      ---- which instruction should be fetched next? Not known yet ----
   ```
   - Solved by `branch prediction` (static or dynamic, with a branch history table), `delayed branching` (the compiler fills the slot with a useful instruction), and `speculative execution`, with a pipeline flush when the prediction turns out wrong.

   | Hazard | Cause | Solution |
   |---|---|---|
   | Structural | Two stages want the same unit | Duplicate the resource, separate caches |
   | Data | A result is not ready yet | Forwarding, stalling, compiler scheduling |
   | Control | The branch outcome is unknown | Branch prediction, delayed branch, flush |

7. **Describe addressing mode of 8086 microprocessors.** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1225-1226 (ET: N/A)]*

Answer: An `addressing mode` is the way an instruction specifies where its operand is. The 8086 supports the following modes.

   1. Immediate addressing
   - The operand is a `constant carried inside the instruction`.
   ```asm
      MOV  AX, 1234H       ; AX <- 1234H
      ADD  BL, 05H         ; BL <- BL + 5
   ```
   - Fastest, since no memory access is needed. It can only be a source, never a destination.

   2. Register addressing
   - The operand is `in a CPU register`.
   ```asm
      MOV  AX, BX          ; AX <- BX
      ADD  CL, DL
   ```
   - Fastest for repeated use — no memory cycle at all. Both operands must be the same size.

   3. Direct addressing
   - The instruction carries the `16-bit offset` of the memory location.
   ```asm
      MOV  AX, [1234H]     ; AX <- the word at DS:1234H
      MOV  TOTAL, BL       ; TOTAL is a label, so this is direct
   ```
   ```
      Physical address = DS x 16 + offset
   ```

   4. Register indirect addressing
   - The `offset is held in a register` — BX, SI, DI or BP.
   ```asm
      MOV  AX, [BX]        ; AX <- the word at DS:BX
      MOV  AX, [SI]
      MOV  AX, [BP]        ; NOTE: BP uses the STACK segment SS by default
   ```
   - Essential for arrays and pointers, since the register can be incremented in a loop.

   5. Based addressing
   - A `base register (BX or BP) plus a displacement`.
   ```asm
      MOV  AX, [BX + 4]
      MOV  AX, [BP + 6]    ; typical way to reach a parameter on the stack
   ```
   - Used for accessing fields of a record or structure.

   6. Indexed addressing
   - An `index register (SI or DI) plus a displacement`.
   ```asm
      MOV  AX, [SI + 4]
      MOV  AX, ARRAY[DI]
   ```
   - Used for stepping through an array: the displacement gives the array's start, the index gives the element.

   7. Based indexed addressing
   - A `base register plus an index register`.
   ```asm
      MOV  AX, [BX + SI]
      MOV  AX, [BP + DI]
   ```
   - Used for two-dimensional arrays: the base holds the row, the index the column.

   8. Based indexed with displacement
   - All three components together.
   ```asm
      MOV  AX, [BX + SI + 4]
      MOV  AX, ARRAY[BX][SI]
   ```
   - The most general form, used for arrays of records.

   9. Implied (implicit) addressing
   - The operand is `understood from the opcode` and is not written at all.
   ```asm
      CLC                  ; clear the carry flag
      STC , CLD , STD , NOP , CBW
   ```

   10. String addressing
   - The 8086 string instructions use `SI` and `DI` automatically, with `DS:SI` as the source and `ES:DI` as the destination, and increment or decrement them according to the direction flag.
   ```asm
      MOVSB , MOVSW        ; move a byte or word
      LODSB , STOSB , CMPSB , SCASB
   ```

   Default segment registers
   ```
      Offset in BX, SI, DI        ->  DS
      Offset in BP or SP          ->  SS
      Destination of a string op  ->  ES
      Instruction fetch           ->  CS

      Any of these may be overridden : MOV AX, ES:[BX]
   ```

   - Why so many modes exist: each maps naturally onto a programming construct — immediate for constants, register indirect for pointers, indexed for arrays, based for record fields, based indexed for two-dimensional arrays. This richness is characteristic of a `CISC` design; RISC machines typically offer only two or three.

8. **Explain the instructions LDS, PUSHF, TEST and CLD.** *[Multiple Ministry Assistant Programmer 2017 compact it 1235 (ET: N/A)]*

Answer: LDS — Load pointer using DS
   ```
      Syntax    : LDS destination, source

      Operation : destination <- [source]        the low word  (the offset)
                  DS          <- [source + 2]    the high word (the segment)
   ```
   - It loads a `32-bit far pointer` from memory in one instruction: the offset into the named register and the segment into `DS`.
   ```asm
      LDS  SI, POINTER     ; SI <- the word at POINTER
                           ; DS <- the word at POINTER+2
                           ; now DS:SI addresses the target data
   ```
   - Purpose: setting up access to data in another segment, typically when a far pointer has been passed to a procedure.
   - The companion instruction `LES` does the same but loads `ES` instead of DS, which is what string destinations need.
   - Flags affected: `none`.

   PUSHF — Push flags onto the stack
   ```
      Operation : SP <- SP - 2
                  [SS:SP] <- the 16-bit flag register
   ```
   - Saves the entire flag register — CF, PF, AF, ZF, SF, TF, IF, DF, OF — onto the stack.
   ```asm
      PUSHF                ; save the flags
      ...                  ; code that alters the flags
      POPF                 ; restore them exactly as they were
   ```
   - Purpose: preserving the processor state at the start of an interrupt service routine or a procedure, so the interrupted code resumes with its flags intact.
   - It is also the only way to `modify the trap flag`, since no instruction sets TF directly:
   ```asm
      PUSHF
      POP  AX
      OR   AX, 0100H       ; set bit 8 = TF, enabling single-step mode
      PUSH AX
      POPF
   ```
   - Flags affected: `none` by PUSHF itself; `POPF` restores all of them.

   TEST — Logical compare
   ```
      Syntax    : TEST destination, source

      Operation : destination AND source     (the result is DISCARDED)
   ```
   - Performs a bitwise AND `purely to set the flags`. Neither operand is changed — this is exactly what distinguishes it from `AND`.
   - Purpose: checking whether particular `bits` are set, without disturbing the data.
   ```asm
      TEST AL, 01H
      JNZ  odd_number      ; bit 0 set -> the value is odd

      TEST AL, 80H
      JNZ  negative        ; bit 7 set -> sign bit is 1

      TEST AX, AX
      JZ   is_zero         ; a fast way to test AX for zero
   ```
   - Flags affected: `SF, ZF, PF` are set from the result; `CF and OF are cleared`; AF is undefined.
   - `TEST` is to `AND` exactly what `CMP` is to `SUB`: the operation is performed only for its effect on the flags.

   CLD — Clear Direction flag
   ```
      Operation : DF <- 0
   ```
   - Sets the direction of the `string instructions` to `forward`: after each operation, `SI` and `DI` are `auto-incremented`.
   ```asm
      CLD                  ; forward direction
      MOV  CX, 100
      REP  MOVSB           ; copy 100 bytes from DS:SI to ES:DI, moving forward
   ```
   - Its counterpart `STD` sets DF = 1, making the string instructions move `backward` by auto-decrementing SI and DI.
   - Why the backward direction exists: when copying `overlapping` memory blocks, copying forward would overwrite bytes that have not yet been read, so the copy must be made from the end.
   - Flags affected: only `DF`.

   Summary

   | Instruction | Full name | Operation | Flags affected |
   |---|---|---|---|
   | `LDS` | Load pointer using DS | reg <- [src], DS <- [src+2] | None |
   | `PUSHF` | Push flags | Push the flag register onto the stack | None |
   | `TEST` | Logical compare | dest AND src, result discarded | SF, ZF, PF set; CF, OF cleared |
   | `CLD` | Clear direction flag | DF <- 0, string ops go forward | DF only |

## CPU Performance & Instruction Cycle (8)

1. **There was a CPU cycle math** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 400 (ET: BUET)]*

Answer: The question is `incomplete` — only "There was a CPU cycle math" was recorded, so the figures are unknown. The complete set of CPU performance formulas and worked examples is given below.

   The CPU performance equation
   ```
      CPU time = Instruction count x CPI x Clock cycle time

               = (Instruction count x CPI) / Clock frequency
   ```
   ```
      Instruction count : how many instructions the program executes
      CPI               : average Cycles Per Instruction
      Clock cycle time  : 1 / frequency , in seconds
   ```

   The basic relations
   ```
      Clock cycle time  T = 1 / f
      Clock frequency   f = 1 / T

      Total clock cycles = Instruction count x CPI
      Execution time     = Total cycles x T = Total cycles / f

      MIPS = Instruction count / (Execution time x 10^6)
           = f / (CPI x 10^6)
   ```

   Worked example 1 — average CPI from a mix
   ```
      1 billion instructions on a 2 GHz processor.
      50 % take 3 cycles , 30 % take 4 cycles , 20 % take 5 cycles.

      CPI = (0.50 x 3) + (0.30 x 4) + (0.20 x 5)
          = 1.5 + 1.2 + 1.0
          = 3.7

      Total cycles = 10^9 x 3.7 = 3.7 x 10^9
      T            = 1/(2 x 10^9) = 0.5 ns

      Execution time = 3.7 x 10^9 x 0.5 x 10^-9 = 1.85 seconds

      MIPS = 10^9 / (1.85 x 10^6) = 540.5 MIPS
   ```

   Worked example 2 — comparing two machines
   ```
      Computer A : 3.2 GHz , CPI 2.0
      Computer B : 2.4 GHz , CPI 1.2

      Time per instruction  =  CPI / f

      A : 2.0 / 3.2e9 = 0.625 ns
      B : 1.2 / 2.4e9 = 0.500 ns

      B is faster.  Speed-up = 0.625 / 0.500 = 1.25 , that is 25 % faster.
   ```
   - The lesson this example teaches: `clock speed alone does not decide performance`. A has a 33 per cent higher clock but is 25 per cent slower, because its CPI is worse.

   Worked example 3 — the effect of cache misses
   ```
      Base CPI = 1.0
      30 % of instructions access memory
      Miss rate 5 % , miss penalty 100 cycles

      Extra cycles per instruction = 0.30 x 0.05 x 100 = 1.5

      Effective CPI = 1.0 + 1.5 = 2.5

      The processor is running at 40 % of its potential speed, purely
      because of memory stalls.
   ```

   Worked example 4 — Amdahl's law
   ```
      Speed-up = 1 / [ (1 - P) + P/S ]

      P = the fraction of the program that is improved
      S = how much that fraction is sped up
   ```
   ```
      60 % of a program is made 5 times faster :

      Speed-up = 1 / [ 0.4 + 0.6/5 ] = 1 / [0.4 + 0.12] = 1/0.52 = 1.92

      Even with an INFINITE speed-up of that 60 % :
           1 / 0.4 = 2.5 times , and no more.

      The serial fraction sets a hard ceiling. This is why adding cores
      stops helping.
   ```

   Worked example 5 — pipelining
   ```
      Non-pipelined time = n x k x t
      Pipelined time     = (k + n - 1) x t
      Speed-up           = (n x k) / (k + n - 1)   ->  approaches k
   ```
   ```
      1000 instructions , 5 stages :
         without pipeline : 5000 cycles
         with pipeline    : 5 + 999 = 1004 cycles
         speed-up         = 4.98 , close to the ideal 5
   ```

   Worked example 6 — average memory access time
   ```
      AMAT = hit time + (miss rate x miss penalty)

      Hit time 5 ns , miss penalty 100 ns , hit ratio 95 % :
           AMAT = 5 + (0.05 x 100) = 10 ns
      Without a cache the access would be 105 ns - ten times worse.
   ```

   - The three terms of the performance equation are influenced by different things, and a good answer says so: `instruction count` depends on the compiler and the instruction set, `CPI` on the microarchitecture and the memory system, and `clock cycle time` on the circuit technology. Improving any one improves performance, and a real design must attend to all three.

2. **(খ) Clock cycle কী? একটি মাইক্রো-প্রসেসরের speed 3.5 GHz বলতে কী বোঝায়?** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

Answer: (Answered in English, as required for IT topics.) Clock cycle
   - A `clock cycle` is one complete oscillation of the processor's clock signal — one tick of the square wave that synchronises everything inside the CPU.
   ```
      CLK   __|‾‾|__|‾‾|__|‾‾|__
              |<-->|
              one clock cycle (one period, T)
   ```
   - Every action in the processor happens at a clock edge: a register latches, a pipeline stage advances, a flag is set. The clock is what keeps every part of the machine in step.
   ```
      Clock cycle time (period)  T = 1 / f
      Clock frequency            f = 1 / T
   ```
   - One instruction usually needs several cycles. `CPI` (cycles per instruction) measures how many.
   ```
      CPU time = Instruction count x CPI x Clock cycle time
   ```

   What "3.5 GHz" means
   ```
      1 Hz  = 1 cycle per second
      1 GHz = 1,000,000,000 cycles per second

      3.5 GHz = 3,500,000,000 clock cycles per second
   ```
   - The time for one cycle is therefore
   ```
      T = 1 / (3.5 x 10^9)
        = 0.2857 x 10^-9 s
        = 0.2857 nanoseconds
        = 285.7 picoseconds
   ```
   - So the processor advances one step every 0.286 nanoseconds — three and a half thousand million steps every second.

   What it does `not` mean
   - It does `not` mean 3.5 billion instructions per second. Some instructions need several cycles, while a superscalar processor completes several instructions per cycle. Real throughput is:
   ```
      Performance = clock frequency x IPC x number of cores
   ```
   - Comparing two processors by clock speed alone is only valid when they share the same architecture. A 2.5 GHz modern chip easily beats a 3.5 GHz chip of ten years ago, because it does far more work per cycle.
   - Modern processors quote a `base` clock and a higher `turbo` clock, reached only while thermal and power headroom allows. Under sustained load the chip may `throttle` back to protect itself.

   Worked example
   ```
      Program : 2 billion instructions , average CPI = 2 , clock 3.5 GHz

      Total cycles = 2 x 10^9 x 2 = 4 x 10^9
      Execution time = 4 x 10^9 / 3.5 x 10^9 = 1.14 seconds
   ```

   - Summary: `3.5 GHz` states how fast the processor's internal metronome ticks. It sets the upper limit on how quickly work can be done, but the actual speed also depends on `IPC`, the number of cores, the cache and the memory system.

3. **A program (or a program task) takes 1 billion instructions to execute on a processor running at 2 GHz. Suppose also that 50% of the instructions execute in 3 clock cycles, 30% execute in 4 clock cycles, and 20% execute in 5 clock cycles. What is the execution time for the program or task?** *[RAKUB Programmer (PO) 12.10.2021 compact it 847 (ET: N/A)]*

Answer: The standard CPU performance equation is
   ```
      CPU time = Instruction count x CPI x Clock cycle time

               = (Instruction count x CPI) / Clock frequency
   ```

   Given
   ```
      Instruction count = 1 billion = 1 x 10^9
      Clock frequency   = 2 GHz     = 2 x 10^9 Hz

      50 % of instructions take 3 clock cycles
      30 % of instructions take 4 clock cycles
      20 % of instructions take 5 clock cycles
   ```

   Step 1 — average CPI (cycles per instruction)
   ```
      CPI = sum of (fraction x cycles)

          = (0.50 x 3) + (0.30 x 4) + (0.20 x 5)

          = 1.5 + 1.2 + 1.0

      CPI = 3.7 cycles per instruction
   ```

   Step 2 — total clock cycles needed
   ```
      Total cycles = Instruction count x CPI

                   = 1 x 10^9 x 3.7

                   = 3.7 x 10^9 cycles
   ```

   Step 3 — clock cycle time
   ```
      T = 1 / f = 1 / (2 x 10^9) = 0.5 x 10^-9 s = 0.5 nanoseconds
   ```

   Step 4 — execution time
   ```
      Execution time = total cycles x clock cycle time

                     = 3.7 x 10^9 x 0.5 x 10^-9

                     = 1.85 seconds
   ```
   ```
      Answer : 1.85 seconds
   ```

   Check by the direct formula
   ```
      Execution time = (Instruction count x CPI) / frequency

                     = (1 x 10^9 x 3.7) / (2 x 10^9)

                     = 3.7 / 2 = 1.85 s        correct
   ```

   Breakdown by instruction class, as a further check
   ```
      Class      Count            Cycles each   Total cycles
      ---------  ---------------  -----------   ---------------
      50 %       0.5 x 10^9            3        1.5 x 10^9
      30 %       0.3 x 10^9            4        1.2 x 10^9
      20 %       0.2 x 10^9            5        1.0 x 10^9
      ------------------------------------------------------
      Total      1.0 x 10^9                     3.7 x 10^9
   ```

   Related figures
   ```
      MIPS = Instruction count / (execution time x 10^6)
           = 1 x 10^9 / (1.85 x 10^6)
           = 540.5 MIPS

      Effective rate = frequency / CPI = 2 x 10^9 / 3.7 = 540.5 million
                       instructions per second        (the same figure)
   ```

   - Point worth stating: the three terms of the performance equation are influenced by different things. `Instruction count` depends on the compiler and the ISA, `CPI` on the microarchitecture and the memory system, and `clock cycle time` on the circuit technology. Improving any one of them improves performance, and a real design must attend to all three.

4. **Operating system math: clock frequency 700MHz.** *[RAKUB Programmer (PO) 12.10.2021 compact it 852 (ET: N/A)]*

Answer: The question is `incomplete` — only "clock frequency 700 MHz" was recorded, so the rest of the data is unknown. The calculations that a 700 MHz figure is used for are worked below.

   The basic relations
   ```
      Clock frequency  f = 700 MHz = 700 x 10^6 Hz

      Clock cycle time T = 1/f
                         = 1/(700 x 10^6)
                         = 1.4286 x 10^-9 s
                         = 1.4286 nanoseconds
   ```
   - So one clock tick lasts about `1.43 ns`, and the processor performs 700 million ticks every second.

   Calculation 1 — execution time of a program
   ```
      CPU time = (Instruction count x CPI) / f
   ```
   ```
      Example : 500 million instructions , average CPI = 2

      Total cycles = 500 x 10^6 x 2 = 10^9 cycles
      CPU time     = 10^9 / (700 x 10^6) = 1.4286 seconds
   ```

   Calculation 2 — MIPS
   ```
      MIPS = f / (CPI x 10^6)
           = (700 x 10^6) / (2 x 10^6)
           = 350 MIPS
   ```

   Calculation 3 — how many instructions in a given time
   ```
      Instructions = (f x time) / CPI
                   = (700 x 10^6 x 1) / 2
                   = 350 million instructions per second
   ```

   Calculation 4 — a time-quantum or interrupt period expressed in cycles
   ```
      A 10 ms scheduling quantum at 700 MHz :

      Cycles = 700 x 10^6 x 10 x 10^-3 = 7,000,000 cycles

      So a process gets seven million clock cycles per quantum, which is
      why a context switch of a few microseconds is affordable overhead.
   ```

   Calculation 5 — context-switch overhead
   ```
      A context switch takes 5 microseconds at 700 MHz :

      Cycles lost = 700 x 10^6 x 5 x 10^-6 = 3,500 cycles

      With a 10 ms quantum, the overhead is
           5 us / 10 ms = 0.05 %      - negligible

      With a 100 us quantum it would be
           5 us / 100 us = 5 %        - significant

      This is exactly why the time quantum must not be made too small.
   ```

   Calculation 6 — memory access measured in cycles
   ```
      Main memory latency 100 ns at 700 MHz :

      Cycles = 100 ns / 1.4286 ns = 70 cycles

      Every cache miss therefore costs about 70 wasted cycles, which is
      what makes the cache hit ratio the dominant performance factor.
   ```

   Calculation 7 — the effect of a cache
   ```
      AMAT = hit time + (miss rate x miss penalty)

      Hit time 2 cycles , miss penalty 70 cycles , hit ratio 95 % :
           AMAT = 2 + (0.05 x 70) = 5.5 cycles

      Without the cache every access would cost 70 cycles - nearly
      thirteen times worse.
   ```

   The formulas to remember
   ```
      T = 1/f                             f = 1/T
      CPU time = (IC x CPI) / f
      MIPS = f / (CPI x 10^6)
      Cycles for a duration = f x duration
      Duration of n cycles  = n / f
      AMAT = hit time + miss rate x miss penalty
      Speed-up (Amdahl) = 1 / [(1-P) + P/S]
   ```

   - One point worth stating: `700 MHz sounds slow by modern standards, but MHz alone means little`. A 700 MHz ARM Cortex-A processor in an embedded system may outperform an older 2 GHz chip on the same task, because it completes more instructions per cycle. Real performance is `frequency x IPC x cores`.

5. **Computer A has 3.2GHz processing speed and it has 2.0 clock speeds in a program and at the same program Computer B has 2.4 GHz processing speed with 1.2 clock speed. Which computer will run faster and how much faster?** *[DESCO Assistant Engineer (CSE) 2019 compact it 1118-1119 (ET: BUET)]*

Answer: Speed is judged by the `time taken per instruction`, not by clock frequency alone. The performance equation is
   ```
      CPU time per instruction = CPI / clock frequency
   ```
   - Here "clock speeds in a program" means the average `CPI` — cycles per instruction.

   Given
   ```
      Computer A : frequency = 3.2 GHz , CPI = 2.0
      Computer B : frequency = 2.4 GHz , CPI = 1.2
   ```

   Step 1 — clock cycle time of each machine
   ```
      Computer A : T = 1 / (3.2 x 10^9) = 0.3125 ns
      Computer B : T = 1 / (2.4 x 10^9) = 0.4167 ns
   ```

   Step 2 — time per instruction
   ```
      Computer A : 2.0 x 0.3125 ns = 0.625 ns per instruction

      Computer B : 1.2 x 0.4167 ns = 0.500 ns per instruction
   ```

   Step 3 — compare
   ```
      Computer B takes LESS time per instruction, so COMPUTER B IS FASTER.

      How much faster = time(A) / time(B)

                      = 0.625 / 0.500

                      = 1.25
   ```
   ```
      Answer : Computer B is faster, by a factor of 1.25 - that is, 25 % faster.
   ```

   Alternative working, for the same n instructions
   ```
      Let the program contain n instructions.

      Time on A = (n x CPI_A) / f_A = (n x 2.0) / 3.2 x 10^9 = n x 0.625 ns
      Time on B = (n x CPI_B) / f_B = (n x 1.2) / 2.4 x 10^9 = n x 0.500 ns

      Ratio = 0.625 n / 0.500 n = 1.25        same result
   ```

   Instruction throughput, another way to state it
   ```
      Computer A : 3.2 x 10^9 / 2.0 = 1,600 million instructions per second
      Computer B : 2.4 x 10^9 / 1.2 = 2,000 million instructions per second

      2000 / 1600 = 1.25        Computer B again 1.25 times faster
   ```

   - The lesson this question teaches: `clock speed alone does not decide performance`. Computer A has a 33 per cent higher clock but is 25 per cent slower, because its CPI is worse. Real speed is `frequency divided by CPI`, and modern architectures compete mainly on lowering CPI — better pipelines, branch prediction, superscalar issue and larger caches — rather than on raising the clock, which stopped improving significantly after about 2005.

6. **Write down factor of microprocessor speed?** *[BREB Assistant Hardware & Network Engineer 2019 compact it 1124-1125 (ET: BREB)]*

Answer: Microprocessor speed depends on several factors together, not clock frequency alone: `Performance = Clock frequency x IPC x Number of cores`.

   1. Clock speed (GHz) - cycles/second; sets the ceiling, but only meaningful within the same architecture.
   2. IPC / microarchitecture - work done per cycle; pipelining, superscalar issue, out-of-order execution and branch prediction drive nearly all modern gains (`CPU time = Instructions x CPI x cycle time`).
   3. Cores/threads - more cores run tasks truly in parallel; hyper-threading keeps a core's units busy; limited by Amdahl's law (the serial part never speeds up).
   4. Cache memory - the biggest factor after architecture itself: L1(~4 cyc) < L2(~12) < L3(~40) < RAM(~200); a 5-point hit-ratio change can shift performance ~50%.
   5. Word size / bus width - a 64-bit CPU moves more data per operation and addresses far more memory than 32-bit.
   6. Pipelining/superscalar design - overlapping stages complete an instruction per cycle (or several); hazards (data dependencies, mispredicted branches) stall it.
   7. Memory/bus speed - RAM type (DDR4/5), latency and controller bandwidth; a fast CPU starved of data just waits.
   8. Instruction set - RISC pipelines cleanly, CISC packs more per instruction; special sets (SSE, AVX, AES-NI) accelerate specific tasks.
   9. Manufacturing process - smaller nodes (7/5/3 nm) switch faster and use less power, allowing higher clocks at the same heat.
   10. Thermal design/power - overheating triggers throttling; cooling directly affects sustained speed, and turbo boost lasts only while thermal headroom remains.
   11. Software - well-optimised, multi-threaded code uses the hardware far better than poor code; background processes steal cycles.

   - Summary: `Speed = clock x IPC x cores`, all bounded by how fast the cache/memory can feed the processor.

7. **A processor operates at a clock frequency of 500 MHz. The instruction mix for a benchmark program is given below. (i) Calculate the total CPU execution time. (ii) Calculate the processor performance in Million Instructions Per Second (MIPS).** *[BPDB Assistant Engineer (CSE) 09.10.2026 (ET: N/A)]*

   | Instruction Class | Instruction Count | Clock Cycles Per Instruction |
   |---|---|---|
   | A | 400 | 1 |
   | B | 300 | 3 |
   | C | 200 | 2 |
   | D | 100 | 3 |

   Answer: Use the CPU performance equation.
   ```
      Total clock cycles = SUM (Instruction count x CPI)
      CPU time = Total clock cycles / Clock rate
      MIPS     = Instruction count / (CPU time x 10^6)
   ```

   Step 1 - total clock cycles

   | Class | Count | CPI | Cycles |
   |---|---|---|---|
   | A | 400 | 1 | 400 |
   | B | 300 | 3 | 900 |
   | C | 200 | 2 | 400 |
   | D | 100 | 3 | 300 |
   | Total | 1000 | - | 2000 |

   Step 2 - (i) CPU execution time
   ```
      Clock rate   = 500 MHz = 500 x 10^6 Hz
      Clock period = 1 / (500 x 10^6) = 2 ns
      CPU time = 2000 cycles x 2 ns = 4000 ns
               = 4 x 10^-6 s = 4 microseconds
   ```

   Step 3 - (ii) MIPS rating
   ```
      Average CPI = 2000 / 1000 = 2
      MIPS = Instruction count / (CPU time x 10^6)
           = 1000 / (4 x 10^-6 x 10^6)
           = 1000 / 4 = 250 MIPS

      Check : MIPS = Clock rate / (CPI x 10^6)
                   = (500 x 10^6) / (2 x 10^6) = 250 MIPS
   ```
   - CPU execution time = 4 microseconds and the processor performance = 250 MIPS.


8. **Define Amdahl's law. How does it mathematically dictate the absolute maximum performance speedup a system can achieve when adding more cpu cores.** *[RAKUB Assistant Network Engineer 05-06-2026]*

   Answer: Amdahl's Law states that the overall performance speedup of a system gained from using multiple processors is strictly limited by the sequential fraction of the program that cannot be parallelized.

   - Formula:
     Speedup = 1 / ( (1 - P) + (P / N) )
     Where:
     P = Proportion of the program that can be executed in parallel (0 <= P <= 1).
     (1 - P) = Serial portion of the program that must run sequentially.
     N = Number of processor cores added.

   - Maximum Theoretical Speedup (As N -> infinity):
     When the number of cores N becomes arbitrarily large (N -> infinity), the parallel term (P / N) approaches zero:
     Speedup_max = lim (N -> inf) [ 1 / ( (1 - P) + (P / N) ) ] = 1 / (1 - P)

   - Key Implications:
     - The serial part (1 - P) forms an absolute bottleneck. If 10% of a program is serial (1 - P = 0.10), the maximum speedup can never exceed 1 / 0.10 = 10x, regardless of whether 100 or 10,000 cores are added.
     - Adding more cores yields diminishing returns as the serial execution time begins to dominate total runtime.

## Multi-Core & Multi-Threading (5)

1. **Core vs thread in networking?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1450 (ET: N/A)]*

Answer: `Core` and `thread` are processor terms rather than networking ones, though the same words appear in networking with different meanings. Both senses are given.

   In a processor

   `Core`
   - A `physical` independent processing unit inside the CPU chip. Each core has its own ALU, control unit, registers and L1 cache, and can execute a program entirely on its own.
   - A quad-core processor genuinely runs four programs at the same instant.

   `Thread`
   - A `logical` stream of instructions — the smallest unit the operating system schedules. With `hyper-threading` (SMT), one physical core presents itself as two logical processors and interleaves two threads, keeping its execution units busy while one thread waits for memory.
   ```
      4 cores , 8 threads

      Core 1 : Thread 1 , Thread 2
      Core 2 : Thread 3 , Thread 4
      Core 3 : Thread 5 , Thread 6
      Core 4 : Thread 7 , Thread 8
   ```
   - Hyper-threading adds roughly `20-30 per cent` performance, not 100 per cent, because the two threads share one core's actual hardware.

   | Point | Core | Thread |
   |---|---|---|
   | Nature | Physical hardware | Logical execution stream |
   | Own ALU and registers | Yes | No — shares the core's |
   | True parallelism | Yes | Interleaved on one core |
   | Set by | The chip design | The OS and the SMT feature |
   | Performance gain | Nearly linear with count | About 20-30 % per core |

   In networking, where the same words are used differently

   `Core` — the `core network` or `core layer`
   ```
      Access layer       : where users connect (switches, access points)
      Distribution layer : routing and policy between access and core
      Core layer         : the high-speed backbone that switches traffic
                           between distribution blocks as fast as possible
   ```
   - The core layer's job is `speed and reliability only`. No access lists, no filtering, no policy — anything that adds latency is pushed down to the distribution layer. It is built with redundant high-capacity links.
   - `Core router` and `core switch` mean the devices in that layer, and a `core network` is the operator's backbone that carries aggregated traffic between regions.

   `Thread` — two meanings in networking
   ```
      1. Thread (capital T) : an IEEE 802.15.4-based low-power mesh
         networking protocol for IoT devices, using IPv6 with 6LoWPAN.
         Self-healing, no single point of failure, used in smart homes.

      2. Threads in server software : a web server or a router's control
         plane creates one thread per connection or per queue, so that many
         sessions are handled concurrently.
   ```

   - Which meaning the question wants depends on context. In a hardware or CPU question, `core versus thread` means physical versus logical processors. In a network design question, `core` means the backbone layer.

   Core against thread
   ![A process with multiple threads sharing the same address space while holding separate stacks and registers](images/threads-process-gfg.png)

   ***Core** = a real execution unit that can run instructions. **Thread** = a software stream of execution scheduled onto a core. A 4-core, 8-thread CPU has four real cores, each presenting itself to the OS as two logical processors. (Diagram: GeeksforGeeks, "Thread in Operating System".)*

2. **Core i5 and i7 Microprocessor এর মধ্যে হার্ডওয়্যারগত মূল পার্থক্য কী?** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 698 (ET: DPI)]*

Answer: (Answered in English, as required for IT topics.) The `i5` and `i7` labels denote performance tiers within one generation; the hardware differences are:

   | Point | Core i5 | Core i7 |
   |---|---|---|
   | Cores | 6 typically | 8 or more |
   | Threads | 6-12 | 16 or more |
   | Hyper-threading | Often absent | Usually present |
   | L3 cache | 9-12 MB | 12-25 MB |
   | Base/turbo clock | Lower | Higher, held longer |
   | TDP | ~65 W | 95-125 W |
   | iGPU | Fewer execution units | More execution units, higher clock |
   | Overclocking | K variants less common | K variants and more PCIe lanes common |
   | Suited to | Everyday use, gaming | Video editing, CAD, development, virtualisation |

   - More cores/threads give real parallelism (biggest factor for encoding, compiling, virtualisation); hyper-threading adds ~20-30% by keeping execution units busy during memory stalls; a larger L3 raises the hit ratio (an L3 hit costs ~40 cycles vs ~200 for main memory), and the higher TDP funds the extra cores/clocks but needs better cooling.
   - Two warnings: the tier is `not a generation` — a newer i5 usually beats an older i7, so the generation digits (e.g. `i5-13600K`) matter more than the tier; and exact figures vary by generation, but the principle holds — i7 means more cores, threads, cache and clock, at higher power and price.

3. **What is Hyper threading? What is the use of it?** *[BOF Assistant Programmer 2022 compact it 733 (ET: MIST)]*

Answer: What hyper-threading is
   - `Hyper-Threading (HTT)` is Intel's implementation of `Simultaneous Multithreading (SMT)`. One physical core presents itself to the OS as `two logical processors`, interleaving two threads at once — only the architectural state (registers, PC) is duplicated; the ALUs, FPU, cache and branch predictor are shared.
   ```
      +-------------------------------------------+
      |            One physical core              |
      |  Thread 1 state      Thread 2 state       |  <- duplicated
      |            \           /                  |
      |          Shared execution units           |  <- NOT duplicated
      +-------------------------------------------+
   ```
   - Why it helps: a thread often stalls (cache miss, mispredicted branch), leaving execution units idle; HT fills those slots with the other thread's instructions.
   ```
      Without HT : | T1 | T1 | stall | stall | T1 |
      With HT    : | T1 | T1 |  T2   |  T2   | T1 |
   ```

   Uses and benefits
   - Higher throughput on multi-threaded work (typically 20-30%, not 100%, since both threads share one core's hardware); better responsiveness when many programs run at once; biggest gains on server workloads (web/DB/virtualisation) and content creation (encoding, rendering, compiling) — all cheaper than adding real cores.

   Limitations
   - Not equivalent to doubling cores — a single compute-bound thread gains nothing, and cache contention can even slow some workloads. Raises power/heat. Side-channel attacks (Spectre, Foreshadow, PortSmash) exploit the shared core, so some security-sensitive deployments disable it.

   | Point | Physical core | Logical (hyper-)thread |
   |---|---|---|
   | Nature | Real hardware | Duplicated register state only |
   | Execution units | Its own | Shared with sibling thread |
   | Performance gain | Nearly linear | ~20-30% |
   | Cost in silicon | High | Small |

   - Terminology: `Hyper-Threading` is Intel's brand name; AMD calls the same idea `SMT`. "8 cores, 16 threads" means 8 physical cores each running 2 threads.

   Threads inside a process
   ![A process containing several threads that share its code, data and open files but each keep their own registers and stack](images/threads-process-gfg.png)

   *A **core** is physical hardware; a **thread** is a stream of instructions. **Hyper-threading** gives one physical core two sets of architectural registers, so when one thread stalls on a memory access the other can use the idle execution units. It is not two cores — typical gain is 20–30 %, not 100 %. (Diagram: GeeksforGeeks, "Thread in Operating System".)*

4. **Now a day, core i3, i5, i7 and i9 CPUs are aavailable. The higher the number is that means powerful processor. What is hyper threading? What does 2 core and 4 thread means?** *[BTRC Assistant Director (Technical) 2021 compact it 808 (ET: IBA)]*

Answer: What hyper-threading is
   - `Hyper-Threading (HTT)` is Intel's implementation of `Simultaneous Multithreading (SMT)`. One `physical` core presents itself to the operating system as `two logical processors`, so it can hold and interleave two threads at once.
   - Only the `architectural state` is duplicated — the registers, the program counter and the control registers. The two threads `share` the real hardware: the ALUs, the FPU, the caches and the branch predictor.
   ```
      +-------------------------------------------+
      |            One physical core              |
      |   Thread 1 state       Thread 2 state     |  <- duplicated
      |            \             /                |
      |         Shared execution units            |  <- NOT duplicated
      |         (ALU, FPU, cache, scheduler)      |
      +-------------------------------------------+
   ```
   - Why it helps: a single thread frequently stalls waiting for a cache miss or a mispredicted branch, leaving the execution units idle. With two threads resident, the core issues instructions from the other thread and fills those idle slots.
   ```
      Without HT : | T1 | T1 | stall | stall | T1 |
      With HT    : | T1 | T1 |  T2   |  T2   | T1 |
   ```
   - Gain: typically `20-30 per cent` on multi-threaded work, `not` 100 per cent, because the two threads share one core's real hardware.

   What "2 cores and 4 threads" means
   ```
      2 CORES   : two PHYSICAL processing units on the chip. Each has its own
                  ALU, control unit, registers and L1 cache, and can execute a
                  program completely independently. These give TRUE parallelism.

      4 THREADS : four LOGICAL processors that the operating system can
                  schedule work onto. Since there are only 2 physical cores,
                  hyper-threading is enabled and each core carries 2 threads.
   ```
   ```
      Core 1 : Thread 1 , Thread 2
      Core 2 : Thread 3 , Thread 4

      The OS sees 4 processors and schedules 4 tasks.
      The chip really has 2 sets of execution hardware.
   ```
   - The relationship is simply `threads = cores x 2` when SMT is on, and `threads = cores` when it is off.
   - Practical effect: such a processor runs 4 tasks concurrently, but the throughput is roughly that of `2.5 cores`, not 4 — because two threads sharing a core cannot both use the ALUs at the same instant.

   Core i3, i5, i7 and i9

   | Point | i3 | i5 | i7 | i9 |
   |---|---|---|---|---|
   | Tier | Entry | Mid range | High end | Enthusiast |
   | Cores (typical) | 4 | 6 | 8 | 16-24 |
   | Threads | 8 | 12 | 16 | 24-32 |
   | L3 cache | Smallest | Medium | Large | Largest |
   | Turbo Boost | Usually absent | Yes | Yes | Yes, highest |
   | TDP | ~35-65 W | ~65 W | ~95-125 W | ~125-250 W |
   | Suited to | Browsing, office work | Everyday plus gaming | Editing, CAD, development | Workstation, rendering, servers |

   - The essential warning: the tier number is `not a generation`. A newer i5 usually beats an older i7, so the generation code — the leading digits of the model number, as in `i5-13600K` — matters more than the tier itself.
   - Note also that a higher number is not automatically better `for a given task`: a game that uses only four threads gains nothing from an i9's extra cores, and would run just as fast on an i5 with a higher clock.

5. **১৩. Core i7 জেনারেশন এর প্রসেসর এর উদাহরণ লিখ?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 942 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) An Intel `Core i7` processor's model number identifies its generation, so a full example names both.

   Examples by generation
   ```
      1st  gen (Nehalem, 2008)      : i7-920 , i7-960
      2nd  gen (Sandy Bridge, 2011) : i7-2600 , i7-2600K
      3rd  gen (Ivy Bridge, 2012)   : i7-3770 , i7-3770K
      4th  gen (Haswell, 2013)      : i7-4770 , i7-4790K
      6th  gen (Skylake, 2015)      : i7-6700 , i7-6700K
      8th  gen (Coffee Lake, 2017)  : i7-8700 , i7-8700K
      10th gen (Comet Lake, 2020)   : i7-10700 , i7-10700K
      11th gen (Rocket Lake, 2021)  : i7-11700K
      12th gen (Alder Lake, 2021)   : i7-12700K
      13th gen (Raptor Lake, 2022)  : i7-13700K
      14th gen (Raptor Lake R, 2023): i7-14700K
   ```

   How to read the model number
   ```
      i7 - 13 700 K
      ^    ^   ^  ^
      |    |   |  +-- suffix
      |    |   +----- SKU number : higher means a better chip in that generation
      |    +--------- GENERATION : 13 = 13th generation
      +-------------- tier : i3, i5, i7, i9
   ```

   Common suffixes
   ```
      K  : unlocked multiplier, can be overclocked
      F  : no integrated graphics
      KF : unlocked and no integrated graphics
      T  : low power desktop
      H  : high performance laptop
      U  : low power laptop
      HX : laptop, desktop-class performance
      X  : extreme edition (HEDT platform)
   ```

   A worked example — `i7-13700K`
   ```
      i7   : the high-end tier
      13   : 13th generation (Raptor Lake)
      700  : the SKU within that generation
      K    : unlocked, overclockable

      Specification : 16 cores (8 performance + 8 efficient), 24 threads,
                      30 MB L3 cache, up to 5.4 GHz turbo, 125 W base power
   ```

   - The point to state clearly: the `generation number matters more than the tier`. An `i7-4770` (4th generation, 2013) is comfortably beaten by an `i5-13600` (13th generation, 2022), because a decade of architectural improvement outweighs the tier difference. When comparing processors, always read the generation digits first.

## RISC vs CISC Architecture (4)

1. **RISC stand for __________? Write two characteristics of it's?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*

Answer: `RISC` stands for `Reduced Instruction Set Computer`.

   Two characteristics
   ```
      1. A SMALL SET OF SIMPLE, FIXED-LENGTH INSTRUCTIONS, each completing in
         about ONE clock cycle.
         Because every instruction is the same size and takes the same time,
         the pipeline never has to wait, and the control unit can be
         HARDWIRED rather than microprogrammed.

      2. A LOAD-STORE ARCHITECTURE with MANY REGISTERS.
         Only the LOAD and STORE instructions touch memory; every other
         instruction works on registers alone. With 32 or more general-purpose
         registers, most values stay in registers, so memory traffic is low.
   ```

   Other characteristics, if more are wanted
   ```
      Simple addressing modes    : usually only 3 or 4
      Efficient pipelining       : the direct result of uniform instructions
      Hardwired control unit     : fast, and small in silicon
      Larger code size           : more instructions are needed for the same job
      More work for the compiler : it must schedule instructions and allocate
                                   registers well
      Low power consumption      : which is why every mobile phone uses ARM
   ```

   Examples
   ```
      ARM, RISC-V, MIPS, SPARC, PowerPC, Apple M-series
   ```

   Compared with CISC

   | Point | RISC | CISC |
   |---|---|---|
   | Instruction set | Small and simple | Large and complex |
   | Instruction length | Fixed | Variable |
   | Cycles per instruction | About 1 | Many |
   | Memory access | Only LOAD and STORE | Most instructions |
   | Registers | Many (32+) | Few (8-16) |
   | Control unit | Hardwired | Microprogrammed |
   | Pipelining | Easy and efficient | Difficult |
   | Code size | Larger | Smaller |
   | Power | Low | Higher |
   | Examples | ARM, RISC-V, MIPS | Intel x86, AMD64 |

   - Practical note: modern x86 processors decode their CISC instructions internally into RISC-like `micro-operations`, so they are CISC at the interface and RISC in the execution core. RISC still wins decisively on `performance per watt`, which is why it dominates mobile and now, with Apple's M-series, the laptop market as well.

   What "reduced" means
   ![RISC and CISC compared on instruction complexity, length and cycles per instruction](images/risc-vs-cisc-gfg.webp)

   *"Reduced" refers to the **complexity of each instruction**, not to their number. Two defining characteristics: a **load/store architecture** (only those two instructions touch memory) and **fixed-length instructions** that decode in one cycle. (Diagram: GeeksforGeeks, "Computer Organization | RISC and CISC".)*

2. **Difference between RISC and CISC.** *[NPCBL Executive Trainee (IT) 2022 compact it 644 (ET: BUET)]*

Answer: `RISC` (Reduced Instruction Set Computer) uses a small set of simple, uniform instructions; `CISC` (Complex Instruction Set Computer) uses a large set of powerful, varied ones.

   | Point | RISC | CISC |
   |---|---|---|
   | Instruction set size | Small (~100) | Large (several hundred) |
   | Instruction length | Fixed | Variable |
   | Cycles per instruction | Mostly 1 | 2-15 or more |
   | Memory access | Only LOAD/STORE | Most instructions |
   | Registers | Many (32+) | Few (8-16) |
   | Addressing modes | Few (3-5) | Many (12+) |
   | Control unit | Hardwired | Microprogrammed |
   | Pipelining | Easy | Difficult |
   | Code size | Larger | Smaller |
   | Power | Low | Higher |
   | Examples | ARM, RISC-V, MIPS, SPARC | Intel x86, AMD64, IBM S/360 |

   Design philosophy
   - CISC: make each instruction do more, so fewer are needed — sensible when memory was scarce and compilers were poor.
   - RISC: make each instruction simple and fast, and let the compiler assemble complex operations — sensible once memory got cheap and compilers improved.

   - Practical note: modern x86 decodes CISC instructions into RISC-like micro-operations internally — CISC at the interface, RISC in the core. RISC wins decisively on performance/watt, hence its dominance in mobile and now Apple's M-series laptops.

   The two philosophies
   ![A comparison of RISC and CISC architectures, contrasting a small set of fixed-length single-cycle instructions with many complex variable-length multi-cycle instructions](images/risc-vs-cisc-gfg.webp)

   ***RISC** — few, simple, fixed-length instructions, almost all finishing in one cycle; many registers; load/store only to memory; complexity pushed into the **compiler**. **CISC** — many complex, variable-length instructions that may take several cycles and work directly on memory; complexity kept in the **hardware**. (Diagram: GeeksforGeeks, "Computer Organization | RISC and CISC".)*

3. **(ক) CISC and RISC processor বলতে কি বোঝেন?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1072 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) CISC processor
   - `CISC` = Complex Instruction Set Computer: each instruction does as much work as possible, so a program needs fewer of them. Large instruction set (hundreds), variable length (1-15 bytes in x86), instructions can take many cycles and operate directly on memory, few registers (8-16), many addressing modes, microprogrammed control — smaller code, harder to pipeline. Designed when memory was expensive and compilers were poor. Examples: Intel x86, AMD64, Motorola 68000.

   RISC processor
   - `RISC` = Reduced Instruction Set Computer: each instruction is simple and fast, and the compiler builds complex operations from them. Small instruction set (~100), fixed length, ~1 cycle each, load-store architecture (only LOAD/STORE touch memory), many registers (32+), few addressing modes, hardwired control — larger code, efficient pipelining. Examples: ARM, RISC-V, MIPS, SPARC, Apple M-series.

   | Point | CISC | RISC |
   |---|---|---|
   | Instruction set | Large, complex | Small, simple |
   | Length | Variable | Fixed |
   | Cycles/instruction | Many | ~1 |
   | Memory access | Most instructions | Only LOAD/STORE |
   | Registers | Few (8-16) | Many (32+) |
   | Control unit | Microprogrammed | Hardwired |
   | Pipelining | Difficult | Easy |
   | Power | Higher | Low |
   | Used in | Desktop/server | Mobile, embedded, Apple M-series |

   - Modern reality: x86 decodes CISC instructions into RISC-like micro-ops internally — CISC at the interface, RISC in the core. RISC's performance-per-watt advantage is why ARM dominates mobile and has moved into laptops/servers.

   দুটি ঘরানা
   ![RISC and CISC architectures compared on instruction count, instruction length, cycles per instruction, register count and addressing modes](images/risc-vs-cisc-gfg.webp)

   ***RISC* (Reduced Instruction Set Computer) — অল্প ও সরল নির্দেশ, সমান দৈর্ঘ্য, বেশি রেজিস্টার, pipelining সহজ (ARM, MIPS, RISC-V)। **CISC** (Complex Instruction Set Computer) — অনেক ও জটিল নির্দেশ, ভিন্ন দৈর্ঘ্য, কম রেজিস্টার (Intel x86)। (Diagram: GeeksforGeeks, "Computer Organization | RISC and CISC".)*

4. **What is CISC and RISC?** *[BREB Assistant Hardware & Network Engineer 2019 compact it 1124 (ET: BREB)]*

Answer: `CISC` and `RISC` are the two design philosophies for a processor's instruction set.

   CISC — Complex Instruction Set Computer
   - Makes each `instruction do as much work as possible`, so a program needs fewer instructions.
   ```
      Large instruction set (several hundred)
      VARIABLE-length instructions (1 to 15 bytes in x86)
      An instruction may take many clock cycles
      Instructions may operate DIRECTLY on memory
      Few registers (8 to 16), many addressing modes
      MICROPROGRAMMED control unit
      Compact code, but difficult to pipeline
   ```
   - Designed in the 1970s, when memory was very expensive and compilers were poor, so packing work into each instruction saved memory.
   - Examples: `Intel x86`, `AMD64`, Motorola 68000.

   RISC — Reduced Instruction Set Computer
   - Makes each instruction `simple and fast`, and lets the compiler assemble complex operations from them.
   ```
      Small instruction set (about 100)
      FIXED-length instructions
      Each completes in about ONE clock cycle
      LOAD-STORE architecture : only LOAD and STORE touch memory
      Many registers (32 or more), few addressing modes
      HARDWIRED control unit
      Larger code, but very efficient pipelining
   ```
   - Examples: `ARM`, `RISC-V`, MIPS, SPARC, PowerPC, Apple M-series.

   Comparison

   | Point | CISC | RISC |
   |---|---|---|
   | Instruction set | Large and complex | Small and simple |
   | Instruction length | Variable | Fixed |
   | Cycles per instruction | Many | About 1 |
   | Memory access | Most instructions | Only LOAD and STORE |
   | Registers | Few (8-16) | Many (32+) |
   | Addressing modes | Many (12+) | Few (3-5) |
   | Control unit | Microprogrammed | Hardwired |
   | Pipelining | Difficult | Easy and efficient |
   | Decoding | Complex | Simple |
   | Code size | Smaller | Larger |
   | Compiler effort | Lower | Higher |
   | Power consumption | Higher | Low |
   | Used in | Desktop, server | Mobile, embedded, laptops |

   An example of the difference
   ```
      Multiply two numbers held in memory :

      CISC : MULT [2:3], [5:2]        one instruction does load, multiply, store

      RISC : LOAD  R1, [2:3]
             LOAD  R2, [5:2]
             MUL   R1, R2
             STORE [2:3], R1          four simple instructions
   ```
   - The CISC version is shorter in code but takes many cycles and cannot be pipelined cleanly. The RISC version is longer but each instruction is one cycle and the pipeline stays full, so the total time is usually similar or better.

   - The modern reality: x86 processors `decode` CISC instructions into RISC-like `micro-operations` internally, so they are CISC at the interface and RISC in the execution core. RISC's decisive advantage is `performance per watt`, which is why ARM dominates mobile devices and now, with Apple's M-series, laptops as well.

   Side by side
   ![A table-style comparison of RISC and CISC processor characteristics](images/risc-vs-cisc-gfg.webp)

   *Modern reality blurs the line: x86 chips are CISC on the outside but translate instructions into RISC-like micro-operations internally. (Diagram: GeeksforGeeks, "Computer Organization | RISC and CISC".)*

## 8085 Microprocessor & Edge Computing (3)

1. **(a) Edge Computing এর ধারণা সংক্ষেপে ব্যাখ্যা করুন।**
   (b) 8085 মাইক্রোপ্রসেসর কী? রেজিস্টারের ইফেক্টিভ মেমোরি অ্যাড্রেসিং কার্যকারিতা ব্যাখ্যা করুন। *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

   Answer: (Answered in English, as required for IT topics.) `Edge computing` is a model in which data is processed `near where it is produced` — on or beside the device itself — instead of being sent to a distant central cloud.

   - The "edge" means the outer boundary of the network: the sensor, the camera, the machine, the local gateway or a small server in the same building.

   ```
   Edge computing in one picture

   IoT devices                  EDGE NODE                   CLOUD
   sensors, cameras  <------>   local processing  ------>   data centre
        ^                       at or beside the            long-term
        |                       device                      storage,
        |                                                   heavy analytics,
        +--- instant decision ---+                          ML training
             (milliseconds)                  only summaries and alerts
                                             travel onward
   ```

   How it differs from cloud computing
   ```
      Cloud computing : device -> internet -> distant data centre -> back
                        tens to hundreds of milliseconds of round trip

      Edge computing  : device -> local node -> decision
                        a few milliseconds, and it works without the internet
   ```

   Why it is used
   - `Low latency.` A self-driving car braking, or a robot arm stopping, cannot wait 100 ms for a reply from a data centre. Local processing answers in milliseconds.
   - `Less bandwidth.` A CCTV camera produces gigabytes an hour. The edge node analyses the video locally and sends only the alerts, not the stream.
   - `Works offline.` A factory or a remote pump station keeps running when the link to the cloud is down.
   - `Privacy and compliance.` Sensitive data — medical records, biometrics, banking transactions — is processed locally and never leaves the premises, which regulators often require.
   - `Lower cost.` Bandwidth and cloud storage are expensive; sending only the useful summary is far cheaper.
   - `Scalability.` Thousands of devices are handled by their local nodes instead of all converging on one data centre.

   Where it is used
   ```
      Self-driving cars and driver assistance
      Industrial IoT and predictive maintenance in factories
      CCTV with on-camera face and number-plate recognition
      Smart grids and utility metering
      Healthcare monitors and wearables
      Retail point-of-sale analytics
      5G base stations (multi-access edge computing, MEC)
      ATMs and bank branch systems, for local fraud checks
   ```

   Comparison

   | Point | Cloud computing | Edge computing |
   |---|---|---|
   | Where processing happens | Central data centre | Near the data source |
   | Latency | 50-200 ms | 1-10 ms |
   | Bandwidth needed | High | Low |
   | Works without internet | No | Yes |
   | Computing power | Very large | Limited |
   | Storage | Practically unlimited | Small |
   | Data privacy | Data leaves the site | Data can stay local |
   | Cost | Pay for bandwidth and storage | Hardware at each site |
   | Best for | Big data analysis, training AI models | Real-time decisions, filtering |

   - The two are `complementary`, not alternatives. The usual architecture is `edge for immediate decisions and filtering, cloud for long-term storage, heavy analysis and training the models` that the edge nodes then run. `Fog computing` names the intermediate layer between them.

2. **Intel 8085 ও Intel 8086 Microprocessor-এর সর্বোচ্চ ফিজিক্যাল মেমোরি ক্যাপাসিটি কত এবং কেন?** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 697 (ET: DPI)]*

Answer: (Answered in English, as required for IT topics.) Maximum physical memory a processor can address is fixed by its `address bus` width: `Addressable memory = 2^(address lines)` bytes.

   Intel 8085 — 16 address lines (A0-A15) -> 2^16 = 65,536 bytes = 64 KB.
   - The 8085 is 8-bit, but its register pairs (BC, DE, HL) are 16 bits wide, so 16 bits is the natural address width, hence 16 address pins. The lower 8 lines are multiplexed with data (AD0-AD7), demultiplexed externally via the ALE signal.

   Intel 8086 — 20 address lines (A0-A19) -> 2^20 = 1,048,576 bytes = 1 MB.
   - 16-bit registers alone would give only 64 KB, too little for the software of the time, so Intel added `segmentation` to reach a 20-bit address from 16-bit registers:
   ```
      Physical address = Segment x 16 + Offset
      e.g. CS=1000H, IP=2000H  ->  1000H*16 + 2000H = 12000H (20-bit)
   ```
   - Four segment registers (CS, DS, SS, ES) give separate code/data/stack/extra segments, each up to 64 KB, within the 1 MB space.

   | Point | 8085 | 8086 |
   |---|---|---|
   | Data bus | 8 bits | 16 bits |
   | Address bus | 16 lines | 20 lines |
   | Max memory | 64 KB | 1 MB |
   | Reason | Register pairs hold address directly | Segmentation: segment x16 + offset |

   For comparison: 80286 (24 lines) = 16 MB, 80386 (32 lines) = 4 GB, x86-64 (48 lines implemented) = 256 TB in practice.

   - Rule: memory capacity is set by the address bus, word size by the data bus — independently (the 8088 has an 8-bit data bus but the 8086's full 20-bit address bus).

3. **What is the difference between 8-bit (8085) and 16-bit (8086) microprocessor?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 865-866 (ET: BUET)]*

Answer: The 8085 is an 8-bit processor and the 8086 a 16-bit one — the number refers to the width of the data bus and registers.

   | Point | 8085 (8-bit, 1976) | 8086 (16-bit, 1978) |
   |---|---|---|
   | Data bus | 8 bits | 16 bits |
   | Address bus | 16 lines | 20 lines |
   | Memory addressable | 64 KB | 1 MB |
   | Register size | 8-bit, paired to 16 | 16-bit |
   | Internal architecture | Single unit | Split into BIU and EU |
   | Instruction queue | None | 6 bytes — allows pipelining |
   | Segmentation | No | Yes, four segment registers |
   | Flag register | 8-bit, 5 flags | 16-bit, 9 flags |
   | Arithmetic | 8-bit only | 16-bit; also multiply/divide |
   | Instruction set | 74 instructions | 117 instructions |
   | Clock speed | 3 MHz | 5-10 MHz |
   | Multiprocessing | Not supported | Supported (min/max mode) |

   Why the 8086 is faster
   - Wider 16-bit data path (fewer memory cycles), an instruction queue letting the BIU fetch ahead while the EU executes (early pipelining), a 16-bit ALU with hardware multiply/divide, and 20-bit addressing for 16x more memory.

   - The `8088` is internally identical to the 8086 but has an 8-bit external data bus, letting IBM build the original PC with cheaper 8-bit support chips; both run the same software.
