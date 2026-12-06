<!-- TOC START -->
**Table of Contents** — 9 subtopics · 205 questions

- [CPU & Registers (59)](#cpu--registers-59)
  - [CPU Architecture, ALU & Registers (38)](#cpu-architecture-alu--registers-38)
  - [Bus Architecture & Interfaces (14)](#bus-architecture--interfaces-14)
  - [Processor Generations & RISC vs CISC (7)](#processor-generations--risc-vs-cisc-7)
- [Memory Hierarchy (58)](#memory-hierarchy-58)
  - [Memory Hierarchy (55)](#memory-hierarchy-55)
  - [Off-topic / Misplaced Questions (3)](#off-topic--misplaced-questions-3)
- [Addressing Modes & Instruction Formats (19)](#addressing-modes--instruction-formats-19)
- [Secondary Storage (HDD & Disk Organization) (17)](#secondary-storage-hdd--disk-organization-17)
  - [Secondary Storage (HDD & Disk Organization) (16)](#secondary-storage-hdd--disk-organization-16)
  - [Off-topic / Misplaced Questions (1)](#off-topic--misplaced-questions-1)
- [Pipelining & Hazards (16)](#pipelining--hazards-16)
- [Control Unit & Microprogramming (13)](#control-unit--microprogramming-13)
- [Interrupts & I/O (12)](#interrupts--io-12)
- [RAID & Storage Architecture (7)](#raid--storage-architecture-7)
- [Assembly Language & Machine Code (4)](#assembly-language--machine-code-4)

<!-- TOC END -->

---

## CPU & Registers (59)

### CPU Architecture, ALU & Registers (38)

1. **Which of the following is temporary storage used to hold data that is used for arithmetic and logical operations and storing its results?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) ALU  
   (b) PC (Program counter)  
   (c) Accumulator  
   (d) IR (Instruction Register)

   answer: c — Accumulator  
   explanation: The accumulator holds one operand for the ALU and receives the result of the arithmetic or logic operation.

2. **______ are used to quickly accept, store and transfer data and instructions that are being used immediately by the CPU.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) Graphics  
   (খ) RAMs  
   (গ) Caches  
   (ঘ) Registers

   answer: ঘ — Registers  
   explanation: Registers are the fastest storage, sitting inside the CPU to hold the data and instructions in immediate use.

3. **Which feature is not applicable for memory mapped I/O?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Device registers can be accessed with any instructions  
   b) System memory address space is used up for ports  
   c) New instructions are required to access the device registers  
   d) Arithmetic and logical operation can be performed directly on data

   answer: c — New instructions are required to access the device registers  
   explanation: Memory-mapped I/O uses ordinary load and store instructions; needing special IN/OUT instructions is the mark of isolated (port-mapped) I/O.

4. **Which of the following registers is loaded with the contents of the memory location pointed by the PC?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Memory address registers  
   b) Instruction register  
   c) Memory data stores  
   d) Program counter

   answer: b — Instruction register  
   explanation: During fetch the word at the address in the PC is brought in and placed in the instruction register for decoding.

5. **Which one is not the flag of the 8086 Microprocessor?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Carry Flag  
   b) Parity Flag  
   c) Zero Flag  
   d) State Plag

   answer: d — State Plag  
   explanation: The 8086 has carry, parity, auxiliary carry, zero, sign, trap, interrupt, direction and overflow flags — there is no "state flag".

6. **In a memory-mapped I/O system, which one is not present?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. LDA  
   B. IN  
   C. ADD  
   D. OUT

   answer: B — IN  
   explanation: Memory-mapped I/O uses ordinary memory instructions, so the dedicated IN and OUT port instructions are not used (option D is equally absent).

7. **Suppose, the operating clock frequency of a typical CPU is 700 MHz and the number of clocks required for execution of three different instruction types are 4, 8, and 10. If the corresponding appearance rate of the instructions are 30%, 60% and 10%, respectively, how many MIPS does this CPU perform?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)]*  
   a) 10  
   b) 50  
   c) 70  
   d) 100

   answer: d — 100  
   explanation: Average CPI = 0.3×4 + 0.6×8 + 0.1×10 = 7, so MIPS = 700×10⁶ ÷ 7 ÷ 10⁶ = 100.

8. **Which is not pipeline hazard?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Resource hazard  
   b) Control hazard  
   c) Address hazard  
   d) Data hazard

   answer: c — Address hazard  
   explanation: The three pipeline hazards are structural (resource), data and control; there is no address hazard.

9. **The processor reads an instruction from memory is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Interpret instruction  
   b) Fetch instruction  
   c) Read instruction  
   d) Fetch data

   answer: b — Fetch instruction  
   explanation: Fetch is the first step of the instruction cycle, bringing the instruction from memory into the CPU.

10. **Microprocessor reference that are available in the cache are called ________:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Cache hits  
   b) Cache line  
   c) Cache memory  
   d) All of these

   answer: a — Cache hits  
   explanation: A cache hit is a reference that is found in the cache; a miss forces a slower fetch from main memory.

11. **Sequence Control Register আর কি নামে পরিচিত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) Program Counter  
   B) Instruction Counter  
   C) Sequence Register  
   D) Controlling Register

   answer: A — Program Counter  
   explanation: The program counter holds the address of the next instruction, so it is also called the sequence control register or instruction pointer.

12. **Microprocessor এর কোন অংশে ALU থাকে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC-AP-2020 nipu bhai mcq 123]*  
   A) Fetch unit  
   B) Control Unit  
   C) Processing Unit  
   D) Flags Unit

   answer: C — Processing Unit  
   explanation: The ALU sits in the execution or processing unit, where the actual arithmetic and logic work is done.

13. **নিচের কোন Operation টি CPU তে দ্রুত কাজ করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) Multiplication  
   B) Bitwise OR  
   C) Addition  
   D) Division

   answer: B — Bitwise OR  
   explanation: A bitwise OR needs no carry propagation, so it completes in a single cycle faster than addition, multiplication or division.

14. **A hardware device that is capable of executing a sequence of instructions is known as:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*  
   A) CPU  
   B) ALU  
   C) CU  
   D) Processor

   answer: D — Processor  
   explanation: A processor is any hardware unit that executes a stored sequence of instructions; the CPU is the main processor of a computer.

15. **Intel 8086 মাইক্রোপ্রসেসর কত বিট রেজিস্টার থাকে?** *[BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*  
   A) 4  
   B) 8  
   C) 14  
   D) 16

   answer: D — 16  
   explanation: The 8086 is a 16-bit processor with 16-bit general purpose registers.

16. **START:MOV AX, BX একটি assembly language instruction এখানে MOV হলো-** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) লেবেল  
   B) সোর্স  
   C) Opcode  
   D) ডেস্টিনেশন

   answer: C — Opcode  
   explanation: MOV names the operation, so it is the opcode; AX is the destination operand and BX the source, with START as the label.

17. **Register circuit is not use in-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Digital clocks  
   B) Components  
   C) RAM  
   D) Amplifier

   answer: D — Amplifier  
   explanation: An amplifier is an analog circuit; registers are digital storage used in clocks, counters and RAM.

18. **CPU fetches the instruction from memory according to value of-** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
   A) Program counter  
   B) status register  
   C) instruction register  
   D) program status word

   answer: A — Program counter  
   explanation: The program counter holds the address of the next instruction, and the CPU fetches from that address.

19. **ALU stores the computed result immediately in** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)]*  
   A) Memory Address registers  
   B) PC  
   C) General registers  
   D) Accumulator

   answer: D — Accumulator  
   explanation: The ALU writes its result straight back into the accumulator register.

20. **The word length of a computer is measured in-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Bytes  
   B) Millimeters  
   C) Metes  
   D) Bits

   answer: D — Bits  
   explanation: Word length is how many bits the CPU handles at once — 32-bit or 64-bit, for example.

21. **Central Processing Unit is combination of-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*  
   A) Control Storage  
   B) Control and output unit  
   C) Arithmetic Logic and Input Unit  
   D) Arithmetic logic and control unit

   answer: D — Arithmetic logic and control unit  
   explanation: The CPU consists of the ALU, the control unit and its registers.

22. **The control unit of a microprocessor-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)]*  
   A) Stores data in the memory  
   B) accepts input data from keyboard  
   C) Performs arithmetic/logic function  
   D) None of the above

   answer: D — None of the above  
   explanation: The control unit fetches, decodes and directs — it does not store data, take keyboard input or do the arithmetic, which is the ALU's job.

23. **Which technology allows a processor to execute multiple threads simultaneously within one physical core?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) RAID  
   B) Hyper-Threading  
   C) Virtual memory  
   D) Overclocking

   answer: B — Hyper-Threading  
   explanation: Intel Hyper-Threading allows one physical core to handle more than one software thread at a time.

24. **The register which keeps track of the execution of a program and which contains the memory address of the instruction which is to be executed next is known as —** *[nipu bhai mcq 252]*  
   (a) Index-Register  
   (b) Memory address register  
   (c) Program counter  
   (d) Instruction registers

   answer: c — Program counter  
   explanation: The Program Counter keeps track of program execution and holds the memory address of the next instruction to be executed.

25. **The register which contains the data to be written into or read out of the addressed location is known as** *[nipu bhai mcq 253]*  
   (a) Memory address register  
   (b) Memory data register  
   (c) Program computer  
   (d) Index register

   answer: b — Memory data register  
   explanation: The Memory Data Register holds the data that is written into or read out of the addressed memory location.

26. **—— is a piece of hardware that executes a set of machine-language instructions.** *[nipu bhai mcq 257]*  
   (a) Controller  
   (b) Bus  
   (c) Processor  
   (d) Motherboard

   answer: c — Processor  
   explanation: A processor is the hardware that executes a set of machine-language instructions.

27. **An instruction cycle refers to** *[nipu bhai mcq 260]*  
   (a) Fetching an instruction  
   (b) Clock speed  
   (c) Fetching, decoding and executing an instruction  
   (d) Executing an instruction

   answer: c — Fetching, decoding and executing an instruction  
   explanation: An instruction cycle is the fetch, decode and execute process of an instruction.

28. **Which of following registers processor used for fetch and execute operations?** *[nipu bhai mcq 261]*  
   1. Program counter
   2. Instruction register
   3. Address register

   (a) 1 and 3  
   (b) 1 and 2  
   (c) 2 and 3  
   (d) 1, 2 and 3

   answer: d — 1, 2 and 3  
   explanation: The program counter, instruction register and address register are all used during fetch and execute operations.

29. **The register which holds the address of the location to or from which data are to be transferred is known as** *[nipu bhai mcq 261]*  
   (a) Index register  
   (b) Instruction register  
   (c) Memory address register  
   (d) Memory data register

   answer: c — Memory address register  
   explanation: The Memory Address Register holds the address of the location to or from which data is transferred.

30. **The sequence of events that happen during a typical fetch operation is** *[nipu bhai mcq 262]*  
   (a) PC → MAR→ Memory → MDR → IR  
   (b) PC → Memory → MDR → IR  
   (c) PC → Memory → IR  
   (d) PC → MAR → Memory → IR

   answer: a — PC → MAR→ Memory → MDR → IR  
   explanation: Fetch works by sending PC to MAR, reading memory into MDR and then moving MDR to IR.

31. **Which of the following devices is NOT a computer peripheral?** *[Ofc IT-2026 nipu bhai mcq 264]*  
   (a) Keyboard  
   (b) Mouse  
   (c) CPU  
   (d) Printer

   answer: c — CPU  
   explanation: The CPU is the processing unit of the computer, not a peripheral device.

32. **Which register in a CPU points to the next instruction to be executed?** *[49 Special BCS nipu bhai mcq 264]*  
   (a) Accumulator  
   (b) Flags  
   (c) Stack Pointer (SP)  
   (d) Program Counter (PC)

   answer: d — Program Counter (PC)  
   explanation: The Program Counter holds the memory address of the next instruction to be executed.

33. **Which component is often referred to as the "brain" of the computer?** *[Officer(IT)-2026 nipu bhai mcq 264]*  
   (a) Hard Drive  
   (b) Central Processing Unit (CPU)  
   (c) RAM  
   (d) Power Supply Unit

   answer: b — Central Processing Unit (CPU)  
   explanation: The CPU performs the calculations, logical operations and control tasks, so it is called the brain of the computer.

34. **Context switching occurs in:** *[Officer(IT)-2026 nipu bhai mcq 265]*  
   (a) Compiler  
   (b) Memory  
   (c) CPU  
   (d) I/O device

   answer: c — CPU  
   explanation: Context switching happens in the CPU when it saves and restores process states to switch between processes.

35. **Which of the following serves as a bridge between hardware and software?** *[nipu bhai mcq 236]*  
   (a) Computer organization  
   (b) Computer architecture  
   (c) Computer Network  
   (d) None

   answer: b — Computer architecture

36. **In a Von Neumann architecture, where are the data and instructions stored?** *[nipu bhai mcq 237]*  
   (a) CPU  
   (b) Cache  
   (c) Main memory  
   (d) Registers

   answer: c — Main memory

37. **Which of the following is the correct order of the CPU components that process data?** *[nipu bhai mcq 243]*  
   (a) CU → ALU → Register  
   (b) ALU → CU → Register  
   (c) Register → CU → ALU  
   (d) Register → ALU → CU

   answer: d — Register → ALU → CU

38. **Which register in a CPU holds the result of an arithmetic or logical operation?** *[nipu bhai mcq 246]*  
   (a) Memory Address Register (MAR)  
   (b) Accumulator (AC)  
   (c) Program Counter (PC)  
   (d) Instruction Register (IR)

   answer: b — Accumulator (AC)

### Bus Architecture & Interfaces (14)

1. **The address bus flow in——** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Unidirectional  
   b) Bidirectional  
   c) Multidirectional  
   d) Circular

   answer: a — Unidirectional  
   explanation: Addresses only travel from the CPU out to memory and I/O, so the address bus carries traffic one way.

2. **Communication path between a computer microprocessor and main memory is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) System bus  
   b) ISA bus  
   c) PCI bus  
   d) Local bus

   answer: a — System bus  
   explanation: The system bus — address, data and control lines together — links the processor to main memory.

3. **Intel 8086 microprocessor এর বহিঃস্থ Address bus এর width কত bit হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) 8-bit  
   B) 16-bit  
   C) 20-bit  
   D) 32-bit

   answer: C — 20-bit  
   explanation: The 8086 has a 20-bit address bus, giving 2²⁰ = 1 MB of addressable memory.

4. **What is the Address bit for an 8-bit Microprocessor?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) 4  
   B) 8  
   C) 16  
   D) None

   answer: C — 16  
   explanation: 8-bit microprocessors such as the 8085 carry a 16-bit address bus, addressing 64 KB.

5. **Physical connection between Microprocessor Memory and other parts is called-** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*  
   A) Address bus  
   B) Data Bus  
   C) path  
   D) Hub

   answer: B — Data Bus  
   explanation: The bus is the physical set of lines joining processor, memory and peripherals, and the data bus carries the actual information between them. 

6. **A single communication system that transfers and connects the data between major components inside a computer is-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*  
   A) Address Bus  
   B) Data Bus  
   C) System Bus  
   D) Control Bus

   answer: C — System Bus  
   explanation: The system bus bundles the address, data and control lines that connect all the major components.

7. **USB stands for-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*  
   A) Universal Serial Bus  
   B) Universal Series Bus  
   C) Universal Serial Bits  
   D) Universal Series Bits

   answer: A — Universal Serial Bus  
   explanation: USB is the Universal Serial Bus standard for connecting peripherals.

8. **Which bus used to connect the monitor to the CPU?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*  
   A) PCI bus  
   B) STE bus  
   C) Memory bus  
   D) SCSI bus

   answer: A — PCI bus  
   explanation: The graphics card that drives the monitor plugs into the PCI (or PCIe) expansion bus.

9. **Which bus is primarily used to connect high-speed expansion devices such as GPUs?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SATA  
   B) USB  
   C) PCIe  
   D) IDE

   answer: C — PCIe  
   explanation: PCI Express is the high-speed serial expansion interface used by GPUs and many other expansion devices.

10. **The system bus is made up of** *[nipu bhai mcq 256]*  
   (a) Data bus  
   (b) Data bus and address bus  
   (c) Data bus and control bus  
   (d) Data bus, control bus and address bus

   answer: d — Data bus, control bus and address bus  
   explanation: The system bus combines the data bus, address bus and control bus.

11. **To prevent signals from colliding on the bus, —— prioritize access to memory by channels and processors.** *[nipu bhai mcq 257]*  
   (a) A register  
   (b) Interrupts  
   (c) The processor scheduler  
   (d) A controller

   answer: d — A controller  
   explanation: A controller prioritizes access to memory by I/O channels and processors so that signals do not collide on the bus.

12. **—— improve system performance by temporarily storing data during transfers between devices or processes that operate at different speeds.** *[nipu bhai mcq 257]*  
   (a) Caches  
   (b) Controllers  
   (c) Buffers  
   (d) Registers

   answer: c — Buffers  
   explanation: Buffers temporarily store data during transfers between devices that work at different speeds.

13. **A bi-directional bus between a memory and CPU, possibly has three states. While the bus behaves like a open circuit, the output does not carry a signal in other state it carry signal in both direction, Which one of the following is 3rd state?** *[nipu bhai mcq 257]*  
   (a) 0  
   (b) 1  
   (c) High impedance  
   (d) (a) and (c) both

   answer: c — High impedance  
   explanation: The three states of a bidirectional bus are input to RAM, output from RAM and high impedance, so the third state is high impedance.

14. **The read/write line** *[nipu bhai mcq 244]*  
   (a) Belongs to the data bus  
   (b) Belongs to the control bus  
   (c) Belongs to the address bus  
   (d) CPU bus

   answer: b — Belongs to the control bus

### Processor Generations & RISC vs CISC (7)

1. **Which one is the 7$^{th}$ Generation intel processor?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 158 (ET: N/A)]*  
   A) Intel core i7-9850HL  
   B) Intel core i5-7200U  
   C) Intel core i5-9400H  
   D) Intel core i9-10900K

   answer: B — Intel core i5-7200U  
   explanation: The first digit after the dash gives the generation, so 7200U is 7th generation (Kaby Lake).

2. **Ice Lake CPU is intel’s code name for the processor of:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) 11^{\text{th}} generation  
   b) 8^{\text{th}} generation  
   c) 9^{\text{th}} generation  
   d) 10^{\text{th}} generation

   answer: d — 10th generation  
   explanation: Ice Lake is Intel's 10th generation Core microarchitecture, built on the 10 nm process.

3. **In core i7-8650U processor, here U means:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Ultra low power  
   b) Ultra high power  
   c) Upgrade version  
   d) Upgrade processor

   answer: a — Ultra low power  
   explanation: The U suffix marks a mobile chip tuned for ultra-low power and long battery life.

4. **Compared to CISC and RISC, processors (at the same clock) are -----** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*  
   A) Faster  
   B) slower  
   C) similar  
   D) undefined

   answer: A — Faster  
   explanation: RISC uses simple fixed-length instructions that mostly complete in one cycle, so at the same clock it outruns CISC.

5. **At the same clock speed compared to CISC, RISC processor works ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 261 (ET: N/A)]*  
   a. faster  
   b. Slower  
   c. at same speed  
   d. none

   answer: a — faster  
   explanation: RISC instructions are simple and mostly single-cycle, and its pipeline is easier to keep full, so it is faster at equal clock speed.

6. **Which of the following statements is false about CISC architectures?** *[nipu bhai mcq 261]*  
   (a) CISC machine instructions may include complex addressing modes, which require many clock cycles to carry out.  
   (b) CISC control units are typically micro- programmed, allowing the instruction set to be more flexible.  
   (c) In the CISC instruction set, all arithmetic/logic instructions must be register based.  
   (d) CISC architectures may perform better in network centric applications than RISC.

   answer: c — In the CISC instruction set, all arithmetic/logic instructions must be register based.  
   explanation: Requiring all arithmetic and logic instructions to be register based is a RISC property, not a CISC one, so statement (c) is false.

7. **Which of the following is a computer architecture in which a processor executes the same instruction on multiple data?** *[SO-IT-25 (22 based) nipu bhai mcq 266]*  
   (a) MIMD  
   (b) MISD  
   (c) SIMD  
   (d) SISD

   answer: c — SIMD  
   explanation: SIMD applies a single instruction to multiple data items at the same time.

## Memory Hierarchy (58)

### Memory Hierarchy (55)

1. **Considering computer memory speed, which one is correct order from highest to lowest?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*  
   (a) RAM>Cache>Register SSD HDD  
   (b) Cache RAM>SSD>HDD>Register  
   (c) RAM>SSD>Cache>HDD>Register  
   (d) Register>Cache>RAM>SSD HDD

   answer: d — Register>Cache>RAM>SSD HDD  
   explanation: Speed falls as you move down the hierarchy — registers are fastest, then cache, main memory, SSD and finally the mechanical hard disk.

2. **An increase in a computer's RAM leads to a typical improvement in performance because:** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*  
   (a) Virtual memory increases  
   (b) Fewer segmentation faults occur  
   (c) A larger RAM is faster  
   (d) Fewer page faults occur

   answer: d — Fewer page faults occur  
   explanation: More RAM keeps more pages resident, so the system goes to disk less often and the costly page-fault handling drops.

3. **Out of all the following, which one isn't a form of memory?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*  
   (a) translation lookaside buffer  
   (b) instruction opcode  
   (c) instruction register  
   (d) instruction cachenss

   answer: b — instruction opcode  
   explanation: The opcode is a field inside an instruction naming the operation; the TLB, instruction register and instruction cache are all storage.

4. **Which among the following is the fastest memory in a computer that holds information?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) Register  
   (b) Cache  
   (c) Main memory  
   (d) RAM

   answer: a — Register  
   explanation: Registers sit inside the CPU itself and are accessed in a single clock cycle, faster than any cache or memory.

5. **Which mode of memory access is the fastest?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*  
   (ক) Reference  
   (খ) Pointer  
   (গ) Double pointer  
   (ঘ) DMA

   answer: ঘ — DMA  
   explanation: Direct Memory Access lets a device move a block straight to or from memory without the CPU handling each word. 

6. **Which of the following causes the average memory access time to increase in a memory system with cache memory?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Reduction of access time to cache memory  
   b) Decrease in hit ratio  
   c) Reduction of miss penalty  
   d) Decrease in miss ratio

   answer: b — Decrease in hit ratio  
   explanation: A lower hit ratio means more references miss the cache and must go to slow main memory, raising the average access time.

7. **Which of the following is not a nonvolatile storage device?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Memory Stick  
   b) Hard Disk  
   c) Random Access Memory  
   d) NVRAM

   answer: c — Random Access Memory  
   explanation: RAM loses its contents when power is removed, so it is volatile; memory sticks, hard disks and NVRAM all retain data.

8. **SSDs are more durable than HDDs in extreme and harsh environments because** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*  
   (a) They don't have actuator arms  
   (b) They use fast electronics Memory  
   (c) They do not use 0/1 as data storage unit which is prone to crash  
   (d) All of the above statements are true

   answer: a — They don't have actuator arms  
   explanation: An SSD has no moving heads or spinning platters, so shock and vibration cannot damage it the way they damage a hard disk.

9. **The term LPDDR means-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*  
   (a) Low-Power Discrete Data Rate  
   (b) Low-processing Double Data Rate  
   (c) Low-Programmable Double Data Rate  
   (d) None of the above

   answer: d — None of the above  
   explanation: LPDDR stands for Low-Power Double Data Rate, and none of the three offered expansions matches that.

10. **Which of the following uses the flip-flop circuit in a memory cell?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*  
   a. DRAM  
   b. EEPROM  
   c. SDRAM  
   d. SRAM

   answer: d — SRAM  
   explanation: Each SRAM cell is a latch built from cross-coupled transistors, so it holds its value without refreshing.

11. **কোন বৈশিষ্ট্যের কারণে RAM স্থায়ী স্মৃতি-স্টোরেজ হিসেবে ব্যবহার অনুপযোগী?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. Too Slow  
   B. Unreliable  
   C. Volatility  
   D. Too Bulky

   answer: C — Volatility  
   explanation: RAM loses everything when power is cut, which is why it cannot serve as permanent storage.

12. **Which of the following memory devices is not reprogrammable?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 174 (ET: N/A)]*  
   a) Flash memory  
   b) ROM  
   c) EPROM  
   d) EEPROM

   answer: b — ROM  
   explanation: Mask ROM is written once during manufacture and can never be reprogrammed; EPROM, EEPROM and flash can all be erased and rewritten.

13. **There is a RAM issue on a PC/laptop. Which of the following symptom(s) might be an indication of RAM issue?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*  
   a) PC frequently freezes, reboots  
   b) Wrong BIOS time  
   c) Function keys are not working properly  
   d) All of them

   answer: a — PC frequently freezes, reboots  
   explanation: Faulty RAM corrupts data in memory, producing random freezes, reboots and blue screens; a wrong BIOS clock points to the CMOS battery instead.

14. **A solid-state drive (SSD) is a newer, faster type of device that stores data on instantly-accessible ________.** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*  
   a) Ultra Magnetic Chip  
   b) Integrated Circuit  
   c) Random Access Memory  
   d) High Bandwidth memory

   answer: b — Integrated Circuit  
   explanation: An SSD stores data in NAND flash integrated circuits, so there is nothing mechanical to wait for.

15. **Which factor is not affecting the processing speed of a computer system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*  
   A) Cache memory  
   B) Clock speed  
   C) Monitor  
   D) RAM

   answer: C — Monitor  
   explanation: The monitor only displays output; processing speed depends on clock rate, cache and the amount of RAM.

16. **Main Memory কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)]*  
   A) RAM  
   B) ROM  
   C) HDD  
   D) Floppy

   answer: A — RAM  
   explanation: RAM is the main memory the CPU reads and writes directly while programs run.

17. **নিচের কোনটি সবচেয়ে দ্রুত Data transfer করতে পারে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) RAM  
   B) Hard disk  
   C) CD ROM  
   D) Cache Memory

   answer: D — Cache Memory  
   explanation: Cache is the fastest of the four, sitting closest to the CPU and built from SRAM.

18. **Arithmetic and Logical operation এর ডাটা কাজের সময় কোথায় রাখা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Arithmetic Register  
   B) Accumulator  
   C) Logical Register  
   D) Controller

   answer: B — Accumulator  
   explanation: The accumulator holds the operand and receives the result of each arithmetic or logic operation.

19. **Which one can be used for read only?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) RAM  
   B) ROM  
   C) Both A & B  
   D) None

   answer: B — ROM  
   explanation: Read Only Memory is written once and afterwards can only be read.

20. **Which is the faster memory?** *[DESCO Assistant Engineer (CSE) 2016 compact it 257 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*  
   a. RAM  
   b. Secondary memory  
   c. DRAM  
   d. Cache

   answer: d — Cache  
   explanation: Cache is built from fast SRAM and sits next to the CPU, so it is faster than RAM, DRAM or any secondary memory.

21. **Which of the following terms is the most closely related to main memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)], [BB(IT)2016 nipu bhai mcq 237]*  
   A) Non-volatile  
   B) Permanent  
   C) Control unit  
   D) Temporary

   answer: D — Temporary  
   explanation: Main memory is volatile working storage that holds data only while the program runs and the power is on.

22. **Which unit holds data permanently?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Input unit  
   B) Secondary storage unit  
   C) Output unit  
   D) Primary Memory unit

   answer: B — Secondary storage unit  
   explanation: Secondary storage such as a hard disk or SSD is non-volatile, so it keeps data after the power is switched off.

23. **Magnetic tape can serve as—** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Secondary storage media  
   B) Output media  
   C) Input media  
   D) All of them

   answer: D — All of them  
   explanation: Magnetic tape stores data offline as secondary storage and can also be used to feed data in or write results out.

24. **Which of the following is internal memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)]*  
   A) Disks  
   B) Pen Drives  
   C) RAM  
   D) CDs

   answer: C — RAM  
   explanation: RAM is internal (primary) memory on the motherboard; disks, pen drives and CDs are external secondary storage.

25. **Which of the following memories needs refreshing?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)]*  
   A) SRAM  
   B) DRAM  
   C) ROM  
   D) All of them

   answer: B — DRAM  
   explanation: A DRAM cell stores its bit as charge on a tiny capacitor that leaks away, so it must be refreshed thousands of times a second.

26. **Which memory is called as primary memory?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*  
   A) Hard Disk  
   B) Pen Drive  
   C) Rom  
   D) RAM

   answer: D — RAM  
   explanation: RAM is the primary memory the processor works from directly.

27. **Which memory type is commonly used in servers to detect and correct memory errors?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SRAM  
   B) SDRAM  
   C) ECC RAM  
   D) VRAM

   answer: C — ECC RAM  
   explanation: Error-Correcting Code memory detects and corrects certain memory errors, improving reliability.

28. **Which type of memory is commonly used to store firmware such as the BIOS?** *[Ofc IT-2026 nipu bhai mcq 264], [Ofc IT-26 nipu bhai mcq 243]*  
   (a) RAM  
   (b) Cache  
   (c) ROM  
   (d) Register

   answer: c — ROM  
   explanation: ROM is non-volatile memory commonly used to store firmware such as the BIOS.

29. **Which storage has fastest access speed?** *[Officer(IT)-2026 nipu bhai mcq 264]*  
   (a) HDD  
   (b) SSD  
   (c) Cache  
   (d) DVD

   answer: c — Cache  
   explanation: Cache memory sits closest to the CPU and offers the fastest access among HDD, SSD, cache and DVD.

30. **The memory that is allocated for any object is** *[Officer(IT)-2026 nipu bhai mcq 265]*  
   (a) Cache  
   (b) HDD  
   (c) ROM  
   (d) RAM

   answer: d — RAM  
   explanation: Memory for objects and variables is allocated dynamically in RAM while a program runs.

31. **Which of the following is a type of memory that retains its contents even when the power is turned off?** *[Officer(IT)-2026 nipu bhai mcq 265]*  
   (a) RAM  
   (b) ROM  
   (c) Cache memory  
   (d) Register

   answer: b — ROM  
   explanation: ROM is non-volatile, so it keeps its contents when the power is off.

32. **Which of the following is an appropriate CPU operation associated with cache memory?** *[SO-IT-25 (22 based) nipu bhai mcq 265]*  
   (a) When a cache hit occurs, the CPU fetches data from ROM.  
   (b) When a cache hit occurs, the CPU fetches data from main memory.  
   (c) When a cache miss occurs, the CPU fetches data from cache memory.  
   (d) When a cache miss occurs, the CPU fetches data from main memory.

   answer: d — When a cache miss occurs, the CPU fetches data from main memory.  
   explanation: On a cache miss the CPU fetches the required data from main memory (RAM).

33. **Which of the following statements about SRAM and DRAM is correct?** *[SO-IT-25 (22 based) nipu bhai mcq 266]*  
   (a) SRAM consumes less power than DRAM while idle  
   (b) SRAM requires fewer transistors per bit than DRAM  
   (c) SRAM does not need refreshing while DRAM does  
   (d) SRAM stores data in capacitors while DRAM uses flip-flops

   answer: c — SRAM does not need refreshing while DRAM does  
   explanation: SRAM stores data in flip-flops and needs no refreshing, while DRAM uses capacitors and must be refreshed.

34. **Which of the following statements about flash memory is correct?** *[SO-IT-25 (22 based) nipu bhai mcq 266]*  
   (a) Its content can be erased electrically in blocks.  
   (b) It requires periodic rewriting of data.  
   (c) It can be rewritten at high speed and used as CPU cache.  
   (d) Its entire content is erased by ultraviolet light.

   answer: a — Its content can be erased electrically in blocks.  
   explanation: Flash memory can be erased electrically in blocks or sectors and does not need ultraviolet light.

35. **Non-volatility is an important advantage of** *[nipu bhai mcq 224]*  
   (a) CCD's  
   (b) RAM  
   (c) PROM  
   (d) EPROM

   answer: c — PROM

36. **Which of the following memory medium is not used as main memory system?** *[nipu bhai mcq 224]*  
   (a) Magnetic core  
   (b) Semiconductor  
   (c) Magnetic tape  
   (d) Both (a) and (c)

   answer: d — Both (a) and (c)

37. **EE-ROM is** *[nipu bhai mcq 224]*  
   (a) Electrically erasable  
   (b) Easily erasable  
   (c) Non-erasable  
   (d) Effective erasable

   answer: a — Electrically erasable

38. **EPROM consist of** *[nipu bhai mcq 224]*  
   (a) Bipolar transistors  
   (b) MOSFETs  
   (c) UJTS  
   (d) Diodes

   answer: b — MOSFETs

39. **Which of the following memories has the shortest access time?** *[nipu bhai mcq 224]*  
   (a) Cache memory  
   (b) Magnetic bubble  
   (c) Magnetic core memory  
   (d) RAM

   answer: b — Magnetic bubble

40. **Semiconductor memory is** *[nipu bhai mcq 225]*  
   (a) Somewhat slower than magnetic core memory  
   (b) A volatile memory  
   (c) Somewhat larger than the magnetic core memory  
   (d) None of these

   answer: b — A volatile memory

41. **Which one can be used for read?** *[BREB(AJE)-2019 nipu bhai mcq 237]*  
   (a) RAM  
   (b) ROM  
   (c) Both a & b  
   (d) none

   answer: b — ROM

42. **Which storage device generally provides the fastest data access?** *[Ofc IT-2026 nipu bhai mcq 243]*  
   (a) DVD  
   (b) HDD  
   (c) SSD  
   (d) USB Flash Drive

   answer: c — SSD

43. **What is the primary purpose of a cache memory?** *[nipu bhai mcq 243]*  
   (a) Store large amounts of data  
   (b) Store frequently accessed data to speed up processing  
   (c) Store programs  
   (d) Store permanent data

   answer: b — Store frequently accessed data to speed up processing

44. **Cache memory** *[nipu bhai mcq 244]*  
   (a) Has greater capacity than RAM  
   (b) Is faster to access than CPU registers  
   (c) is permanent storage  
   (d) Faster to access than RAM

   answer: d — Faster to access than RAM

45. **Which of the following lists memory types from highest to lowest access speed?** *[nipu bhai mcq 244]*  
   (a) Secondary storage, main memory, cache, registers  
   (b) Registers, cache, secondary storage, main memory  
   (c) Registers, cache, main memory, secondary storage  
   (d) Cache, registers, main memory, secondary storage

   answer: c — Registers, cache, main memory, secondary storage

46. **Which of the following statements is false about dynamic RAM?** *[nipu bhai mcq 244]*  
   (a) Power consumption of dynamic RAMS is more than that of static RAMS.  
   (b) Gate density of dynamic RAMs is higher than that of static RAMS.  
   (c) Dynamic RAMs require a memory refresh cycle after each memory read cycle.  
   (d) Main memory of a general purpose computer system is usually built using dynamic RAMs.

   answer: b — Gate density of dynamic RAMs is higher than that of static RAMS.

47. **More than one words are put in one cache block to** *[nipu bhai mcq 244]*  
   (a) exploit the temporal locality of reference in a program  
   (b) exploit the spatial locality of reference in program  
   (c) reduce the miss penalty  
   (d) None of the above

   answer: b — exploit the spatial locality of reference in program

48. **Which of the following is not a form of main memory?** *[nipu bhai mcq 245]*  
   (a) Instruction cache  
   (b) Instruction register  
   (c) Instruction opcode  
   (d) Translation look-aside buffer

   answer: c — Instruction opcode

49. **A 32-bit address bus allows access to a memory of capacity** *[nipu bhai mcq 245]*  
   (a) 64 MB  
   (b) 16 MB  
   (c) 1 GB  
   (d) 4 GB

   answer: d — 4 GB

50. **Cache memory enhances** *[nipu bhai mcq 245]*  
   (a) Memory capacity  
   (b) Memory access time  
   (c) Effective memory access time  
   (d) Secondary storage access time

   answer: c — Effective memory access time

51. **Which of the following statements is false with regard to fully associative and direct mapped cache organizations?** *[nipu bhai mcq 245]*  
   (a) Direct mapped caches do not need a cache block replacement policy, whereas fully associative caches do.  
   (b) In a fully associative cache, the full address is stored alongside the data block.  
   (c) A direct mapped cache is organized according to an 'index', and the 'tag' part of the memory address is stored alongside the data block.  
   (d) Direct mapped caches may produce more misses if programs refer to memory words that occupy a single tag value.

   answer: a — Direct mapped caches do not need a cache block replacement policy, whereas fully associative caches do.

52. **The minimum time delay between the initiations of two independent memory operations is called** *[nipu bhai mcq 246]*  
   (a) Access time  
   (b) Cycle time  
   (c) Transfer rate  
   (d) Latency time

   answer: b — Cycle time

53. **A computer system has 4 K-word cache organized in a block-set-associative manner, with 4 blocks per set, 64 words per block. Memory is word addressable. The number of bits in the SET and WORD fields of the main memory address format is** *[nipu bhai mcq 246]*  
   (a) 15, 4  
   (b) 6, 4  
   (c) 7, 6  
   (d) 4, 6

   answer: d — 4, 6

54. **According to temporal locality, processes are likely to reference pages that ——** *[nipu bhai mcq 246]*  
   (a) Have been referenced recently  
   (b) Are located at address near recently referenced pages in memory  
   (c) Have been preloaded into memory  
   (d) None of these

   answer: a — Have been referenced recently

55. **In caching system, the memory reference made in any short time interval tend to use only a small fraction of the total memory is called ——** *[nipu bhai mcq 246]*  
   (a) Checker boarding  
   (b) Locality principle  
   (c) Memory interleaving  
   (d) None of these

   answer: b — Locality principle

### Off-topic / Misplaced Questions (3)

1. **What is the typical speed of USB version 3.0?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*  
   (a) 4.8G bits per second  
   (b) 610 Mbps  
   (c) 6Gbps  
   (d) Both a and b

   answer: a — 4.8G bits per second  
   explanation: USB 3.0 (SuperSpeed) runs at 5 Gbps raw, which is about 4.8 Gbps of usable data rate.

2. **How many core/threads does the Intel Core i7-9700K processor have?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)], [nipu bhai mcq 236]*  
   (a) 6/12  
   (b) 4/8  
   (c) 8/8  
   (d) 8/16

   answer: c — 8/8  
   explanation: The i7-9700K has 8 cores but no hyper-threading, so it runs 8 threads.

3. **What does "GUI" stand for in computing?** *[Officer(IT)-2026 nipu bhai mcq 264]*  
   (a) Global User Interface  
   (b) Graphical User Interface  
   (c) General Utility Interface  
   (d) Graphical Unit Interconnection

   answer: b — Graphical User Interface  
   explanation: GUI stands for Graphical User Interface, which uses icons, menus, buttons and windows.

## Addressing Modes & Instruction Formats (19)

1. **Which of the following instructions required 1-address space?** *[nipu bhai mcq 251]*  
   (a) 2050  
   (b) LDA 2010  
   (c) MOV 05  
   (d) INRA

   answer: d — INRA  
   explanation: INR A names a single register, so only one address specification is needed, which makes it a 1-address instruction.

2. **Match List-1 with List-II and select the correct answer using the codes given below the lists.** *[nipu bhai mcq 252]*  
   | List-I | List-II |
   |---|---|
   | A. Regs [R₄] ←Regs[R₄] + Regs[R₃] | 1. Immediate |
   | B. Regs [R₄] ←Regs[R₄] + 3 | 2. Register |
   | C. Regs[R₄] ←Regs[R₄] + Mem[Regs[R₁]] | 3. Displacement |

   Codes:

   | | A | B | C |
   |---|---|---|---|
   | (a) | 3 | 2 | 1 |
   | (b) | 2 | 1 | 3 |
   | (c) | 1 | 2 | 3 |
   | (d) | 3 | 1 | 2 |

   (a) 3 2 1  
   (b) 2 1 3  
   (c) 1 2 3  
   (d) 3 1 2

   answer: b — 2 1 3  
   explanation: Regs[R4]+Regs[R3] uses registers (Register), adding the constant 3 is Immediate, and Mem[Regs[R1]] is Displacement, which gives A-2, B-1, C-3.

3. **The address mode in an instruction of the form ADD 05,06 is---** *[nipu bhai mcq 253]*  
   (a) absolute  
   (b) immediate  
   (c) indirect  
   (d) index

   answer: b — immediate  
   explanation: In ADD 05,06 the data is given directly in the instruction, so the mode is immediate.

4. **In a certain processor, a 2 byte Jump instruction is encountered at memory address 3010 H, the Jump instruction is in PC relative mode. The instruction is JMP-7 where-7 is signed byte. Determine the Branch Target Address** *[nipu bhai mcq 253]*  
   (a) 3005 H  
   (b) 3009 H  
   (c) 3003 H  
   (d) 3007 H

   answer: a — 3005 H  
   explanation: The 2-byte jump at 3010 H makes PC 3012 H, and adding the signed offset -7 gives 3012 H - 7 H = 3005 H.

5. **Relative Addressing Mode is used to write Position-independent code because** *[nipu bhai mcq 253]*  
   (a) The Code in this mode is easy to atomize.  
   (b) The Code in this mode is easy to relocate in the memory.  
   (c) The Code in this mode is easy to make resident.  
   (d) Code executes faster in this mode.

   answer: b — The Code in this mode is easy to relocate in the memory.  
   explanation: The address reference is relative to the current location rather than absolute, so such code is easy to relocate in memory.

6. **The immediate addressing modes can be used for——** *[nipu bhai mcq 253]*  
   1. Loading internal registers with initial value.
   2. Perform arithmetic or logical operation on immediate data.

   (a) Only 1  
   (b) Only 2  
   (c) Either 1 or 2  
   (d) Neither 1 nor 2

   answer: c — Either 1 or 2  
   explanation: Immediate addressing can load an internal register with an initial value as well as perform arithmetic or logical operations on immediate data, so either use is valid.

7. **Processor XYZ supports only the immediate and the direct addressing modes. Which of the following programming language data structures cannot be implemented on this processors?** *[nipu bhai mcq 253]*  
   1. Pointers
   2. Arrays
   3. Records

   (a) 1, 2 and 3  
   (b) 2 and 3  
   (c) 1 and 2  
   (d) Only 1

   answer: a — 1, 2 and 3  
   explanation: Pointers, arrays and records need indirect or indexed addressing, so a processor with only immediate and direct modes cannot implement them.

8. **The most relevant addressing mode to write position-independent codes is** *[nipu bhai mcq 254]*  
   (a) Direct mode  
   (b) Indirect mode  
   (c) Relative mode  
   (d) Indexed mode

   answer: c — Relative mode  
   explanation: Relative mode forms the effective address as PC plus a displacement, so it does not depend on absolute addresses and suits position-independent code.

9. **In which addressing mode, the effective address of the operand is generated by adding a constant value to the contents of a register?** *[nipu bhai mcq 254]*  
   (a) Absolute mode  
   (b) Indirect mode  
   (c) Immediate mode  
   (d) Index mode

   answer: d — Index mode  
   explanation: In index addressing the effective address is the address field plus the contents of an index register.

10. **Match List-1 with List-II and select the correct answer using the codes given below the lists:** *[nipu bhai mcq 254]*  
   | List-I | List-II |
   |---|---|
   | A. A[1]= B[J]; | 1. Indirect addressing |
   | B. while [*A++]; | 2. Indexed addressing |
   | C. int temp = *x; | 3. Auto increment |

   Codes:

   | | A | B | C |
   |---|---|---|---|
   | (a) | 3 | 2 | 1 |
   | (b) | 1 | 3 | 2 |
   | (c) | 2 | 3 | 1 |
   | (d) | 1 | 2 | 3 |

   (a) 3 2 1  
   (b) 1 3 2  
   (c) 2 3 1  
   (d) 1 2 3

   answer: c — 2 3 1  
   explanation: A[I]=B[J] is indexed addressing, while[*A++] is auto increment and int temp = *x is indirect addressing, which gives 2 3 1.

11. **Assume that the memory is word addressable. The number of memory references for accessing the data in executing the program completely is** *[nipu bhai mcq 254]*  
   (a) 10  
   (b) 11  
   (c) 20  
   (d) 21

   answer: d — 21  
   explanation: The first instruction needs 1 reference, and the load and store inside the loop need 10 each, so 1 + 10 + 10 = 21 memory references.

12. **Assume that the memory is word addressable. After the execution of this program, the content of memory location 2010 is** *[nipu bhai mcq 254]*  
   (a) 100  
   (b) 102  
   (c) 101  
   (d) 110

   answer: a — 100  
   explanation: Register R3 holds memory location 2010 and its value is 100 at the end of the loop BNZ Loop.

13. **A CPU has 24-bit instructions. A program starts at address 300 (in decimal). Which one of the following is a legal program counter (all values in decimal)?** *[nipu bhai mcq 255]*  
   (a) 400  
   (b) 500  
   (c) 600  
   (d) 700

   answer: c — 600  
   explanation: Each instruction is 3 bytes long, so a legal program counter is 300 plus a multiple of 3; 600 qualifies as the next valid instruction address.

14. **The memory locations 1000, 1001 and 1020 have data values 18, 1 and 16 respectively before the following program is executed.** *[nipu bhai mcq 255]*  
   ```
   MOVI RS, 1;        Move immediate
   LOAD Rd. 1000(Rs); Load from memory
   ADDI Rd, 1000;     Add immediate
   STOREI 0(Rd), 20:  Store immediate
   ```

   Which of the statements below is TRUE after the program is executed?

   (a) Memory location 1000 has value20  
   (b) Memory location 1020 has value 20  
   (c) Memory location 1021 has value 20  
   (d) Memory location 1001 has value 20

   answer: d — Memory location 1001 has value 20  
   explanation: Rs gets 1, LOAD makes Rd the value at 1001 which is 1, ADDI makes Rd 1001, and STOREI then stores 20 in memory location 1001.

15. **The addressing mode in an instruction of the form ADD 05, 06 is** *[nipu bhai mcq 255]*  
   (a) absolute  
   (b) immediate  
   (c) indirect  
   (d) index

   answer: b — immediate  
   explanation: In ADD 05, 06 the data is given directly in the instruction, so the mode is immediate.

16. **An instruction is stored at location 300 with its address field at location 301. The address field has the value 400. A processor register R₁ contains the number 200. The effective as if the addressing mode is Immediate:-** *[nipu bhai mcq 263]*  
   (a) 300  
   (b) 702  
   (c) 301  
   (d) None of these

   answer: c — 301  
   explanation: In immediate mode the data is the operand itself, stored at location 301, so the effective value is at address 301.

17. **(Use Previous question) Index with R₁ as the index register** *[nipu bhai mcq 263]*  
   (a) 30  
   (b) 700  
   (c) 600  
   (d) 301

   answer: c — 600  
   explanation: In index addressing the effective address is the address field plus the register value, so 400 + 200 = 600.

18. **Which one is not an addressing mode?** *[49 Special BCS nipu bhai mcq 264]*  
   (a) Immediate  
   (b) Direct  
   (c) Indirect  
   (d) Sequential

   answer: d — Sequential  
   explanation: Sequential is not an addressing mode, because it refers to the order of instruction execution rather than how an operand is accessed.

19. **Consider an (n + k) bit instruction with a k-bit opcode and single n-bit address. Then this instruction allow —— operations and —— addressable memory cells.** *[nipu bhai mcq 247]*  
   (a) 2$^k$ . 2$^{n+k}$  
   (b) 2$^{n+k}$, 2$^{n+k}$  
   (c) 2$^k$.2$^n$  
   (d) 2$^{n+k}$, 2$^{n+1}$

   answer: c — 2$^k$.2$^n$

## Secondary Storage (HDD & Disk Organization) (17)

### Secondary Storage (HDD & Disk Organization) (16)

1. **A hard disk is divided into tracks which are further subdivided into ______** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) Vectors  
   (b) Clusters  
   (c) Sectors  
   (d) None of the above

   answer: c — Sectors  
   explanation: Each concentric track is divided into sectors, which are the smallest addressable blocks on the disk.

2. **Consider a magnetic disk packed with 32 surfaces. Each surface is divided into 128 tracks while 256 sectors per track. If the size of a sector is 1024 bytes, then what is the total capacity of the disk?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*  
   a) 2³⁰ bytes  
   b) 2³³ bytes  
   c) 2²⁷ bytes  
   d) 2²⁰ bytes

   answer: a — 2³⁰ bytes  
   explanation: 32 × 128 × 256 × 1024 = 2⁵ × 2⁷ × 2⁸ × 2¹⁰ = 2³⁰ bytes.

3. **DVD এর চেয়ে বেশী Data store করা যায় কোনটিতে?** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*  
   (a) CD Rom  
   (b) Floppy  
   (c) Blue Ray disk  
   (d) Red Ray disk

   answer: c — Blue Ray disk  
   explanation: Blu-ray uses a shorter-wavelength blue laser, so it packs 25 GB per layer against a DVD's 4.7 GB.

4. **Which of the following is major part of time taken when accessing data on the disk?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*  
   A) Settle time  
   B) Rotational delay  
   C) Waiting time  
   D) Seek time

   answer: D — Seek time  
   explanation: Moving the head arm to the right track is mechanical and slow, so seek time dominates disk access.

5. **Place where large amount of data is stored outside central processing unit is called** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) Peripherals  
   B) Control unit  
   C) AI unit  
   D) Backing store

   answer: D — Backing store  
   explanation: Backing store is the secondary storage outside the CPU that holds large volumes of data.

6. **Which are not performance characteristics of hard disk?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*  
   A) data transfer time  
   B) response time  
   C) power consumption  
   D) shelf life

   answer: D — shelf life  
   explanation: Data transfer rate, response time and power consumption are measured performance characteristics; shelf life is about longevity in storage.

7. **Before a disk can be used to store data, it must be-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Formatted  
   B) Reformatted  
   C) Addressed  
   D) None

   answer: A — Formatted  
   explanation: Formatting lays down tracks, sectors and the file system structures the OS needs before any data can be written.

8. **Which technology is used in Compact disks?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Mechanical  
   B) Electrical  
   C) Electromagnetic  
   D) Laser

   answer: D — Laser  
   explanation: A CD is read by a laser that detects pits and lands on the reflective layer.

9. **Which of the following is a storage device?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Tape  
   B) Hard Disk  
   C) Floppy Disk  
   D) All of them

   answer: D — All of them  
   explanation: Magnetic tape, hard disks and floppy disks all store data, so all three are storage devices.

10. **What does the disk drive of computer do?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*  
   A) Rotate the Disk  
   B) Read the disk  
   C) Load a program form the disk into the memory  
   D) Both B and C

   answer: D — Both B and C  
   explanation: The drive reads the data from the disk and loads programs from it into main memory; rotation is just a means to that end.

11. **Which of the items below are considered removable storage media?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*  
   A) Removable hard disk cartridges  
   B) (Magneto-optical) disk  
   C) Flexible disks cartridges  
   D) All of them

   answer: D — All of them  
   explanation: Removable hard disk cartridges, magneto-optical disks and flexible disk cartridges can all be taken out and carried away.

12. **A hard disk is divided into tracks which are further subdivided into ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Clusters  
   b. Sectors  
   c. Vectors  
   d. Heads

   answer: b — Sectors  
   explanation: Tracks are divided into sectors, the smallest unit the disk can read or write.

13. **In magnetic disks, data is organized on the platter in a concentric sets of rings called** *[nipu bhai mcq 224]*  
   (a) Sector  
   (b) Track  
   (c) Head  
   (d) Block

   answer: b — Track

14. **Which of the following is not a magnetic memory?** *[nipu bhai mcq 225]*  
   (a) Core  
   (b) Disk  
   (c) Flip-flop  
   (d) Tape

   answer: c — Flip-flop

15. **SSDs are more durable than HDDs in extreme and harsh environments because** *[SO(IT)- 21 nipu bhai mcq 243]*  
   (a) They don't have actuator arms  
   (b) They use fast Electronic Memory  
   (c) They do not use 0/1 as a data storage unit which is prone to crash  
   (d) All of the above statements are true

   answer: a — They don't have actuator arms

16. **Which interface is primarily used to connect an internal HDD or SSD to the motherboard?** *[Ofc IT-2026 nipu bhai mcq 244]*  
   (a) USB  
   (b) HDMI  
   (c) SATA  
   (d) VGA

   answer: c — SATA

### Off-topic / Misplaced Questions (1)

1. **Which of the following is used for manufacturing chips?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Control bus  
   B) Control unit  
   C) Parity unit  
   D) Semiconductor

   answer: D — Semiconductor  
   explanation: Chips are fabricated on silicon wafers, a semiconductor material.

## Pipelining & Hazards (16)

1. **Pipelining improves CPU performance due to** *[nipu bhai mcq 260]*  
   (a) Reduced memory access time  
   (b) Increased clock speed  
   (c) The introduction of parallelism  
   (d) Additional functional units

   answer: c — The introduction of parallelism  
   explanation: Pipelining improves performance by overlapping instruction execution, which introduces parallelism.

2. **Given a 5 stage pipeline with stages taking 1, 2, 3, 1, 1 units of time, the clock period of the pipeline is** *[nipu bhai mcq 261]*  
   (a) 8  
   (b) 1/8  
   (c) 1/3  
   (d) 3

   answer: d — 3  
   explanation: The pipeline clock period equals the maximum stage delay, which is max(1, 2, 3, 1, 1) = 3.

3. **Consider a case where 4-segment pipeline with a clock cycle time 20 ns in each sub operation to execute 100 tasks. Assume that a non pipeline. unit that can perform the same operation. Pipelined system will take how much time to complete the task?** *[nipu bhai mcq 261]*  
   (a) 2060 ns  
   (b) 2000 ns  
   (c) 20 ns  
   (d) 1901 ns

   answer: a — 2060 ns  
   explanation: Pipeline time is (K + n - 1) x tp = (4 + 99) x 20 ns = 2060 ns.

4. **Find out the speed-up ratio between pipelined and non-pipelined system?** *[nipu bhai mcq 262]*  
   (a) 3  
   (b) 4  
   (c) 3.88  
   (d) 400

   answer: c — 3.88  
   explanation: Non-pipelined time is 80 x 100 = 8000 ns and pipelined time is 2060 ns, so speed-up is 8000 / 2060 = 3.88.

5. **Assume that the time required for the eight functional units, which operate in each of the eight cycles, are as follows 5 ns, 8 ns, 6 ns, 10 ns, 15 ns, 12 ns, 6 ns.8t Assume that pipe lining adds 1 ns of overhead Find the speedup versus the single cycle data path.** *[nipu bhai mcq 262]*  
   (a) 4.67  
   (b) 4.375  
   (c) 4.44  
   (d) 4.285

   answer: b — 4.375  
   explanation: The unpipelined time is 5+8+6+10+15+12+6+8 = 70 ns while the pipelined clock is 15 + 1 = 16 ns, so the speed-up is 70 / 16 = 4.375.

6. **How many minimum number of processor are required to get the parallelism?** *[nipu bhai mcq 262]*  
   (a) 2  
   (b) 1  
   (c) >2  
   (d) None of these

   answer: a — 2  
   explanation: True parallelism needs at least two processors, since a single processor only gives concurrency by time-sharing.

7. **The main purpose of pipelining in a processor is to:** *[nipu bhai mcq 262]*  
   (a) reduce instruction size  
   (b) increase clock speed  
   (c) increase instruction throughput  
   (d) reduce memory access time

   answer: c — increase instruction throughput  
   explanation: Pipelining overlaps the execution of instructions, which increases instruction throughput.

8. **Which of the following is not a stage of the classic 5-stage pipeline?** *[nipu bhai mcq 263]*  
   (a) instruction fetch (IF)  
   (b) instruction decode (ID)  
   (c) execute (EX)  
   (d) interrupt handling (IH)

   answer: d — interrupt handling (IH)  
   explanation: Interrupt handling (IH) is not a standard stage of the classic IF, ID, EX, MEM, WB pipeline.

9. **A hazard that occurs when an instruction depends on the result of a previous instruction is called:** *[nipu bhai mcq 263]*  
   (a) structural hazard  
   (b) control hazard  
   (c) data hazard  
   (d) resource hazard

   answer: c — data hazard  
   explanation: A data hazard occurs when an instruction depends on the result of a previous instruction.

10. **Which hazard occurs when two instructions require the same hardware resource at the same time?** *[nipu bhai mcq 263]*  
   (a) data hazard  
   (b) structural hazard  
   (c) control hazard  
   (d) RAW hazard

   answer: b — structural hazard  
   explanation: A structural hazard arises when two instructions need the same hardware resource at the same time.

11. **RAW hazard stands for:** *[nipu bhai mcq 263]*  
   (a) Read After Write  
   (b) Read After Wait  
   (c) Run After Write  
   (d) Run After Wait

   answer: a — Read After Write  
   explanation: RAW stands for Read After Write, where an instruction tries to read a value before it has been written.

12. **Which hazard is also known as true dependency?** *[nipu bhai mcq 263]*  
   (a) WAR  
   (b) WAW  
   (c) RAW  
   (d) structural hazard

   answer: c — RAW  
   explanation: RAW is the true dependency because it represents actual data flow between instructions.

13. **WAR hazard can be effectively removed using:** *[nipu bhai mcq 263]*  
   (a) stalling  
   (b) forwarding  
   (c) register renaming  
   (d) branch prediction

   answer: c — register renaming  
   explanation: Register renaming removes the false (anti) dependency that causes a WAR hazard.

14. **Which of the following hazards mostly occurs in out-of-order execution?** *[nipu bhai mcq 263]*  
   (a) RAW  
   (b) WAR  
   (c) instruction fetch hazard  
   (d) cache hazard

   answer: b — WAR  
   explanation: WAR hazards mostly occur in out-of-order execution when a later instruction writes too early.

15. **Control hazards are mainly caused by:** *[nipu bhai mcq 263]*  
   (a) data dependency  
   (b) branch instructions  
   (c) memory conflicts  
   (d) register shortage

   answer: b — branch instructions  
   explanation: Branch and jump instructions change the normal flow of instruction fetch and so cause control hazards.

16. **Which technique reduces the penalty of control hazards?** *[nipu bhai mcq 263]*  
   (a) register renaming  
   (b) stalling  
   (c) branch prediction  
   (d) data forwarding

   answer: c — branch prediction  
   explanation: Branch prediction guesses the correct path in advance and so reduces the stalls caused by control hazards.

## Control Unit & Microprogramming (13)

1. **Programming that actually controls the path of the data within the computer is called** *[nipu bhai mcq 256]*  
   (a) micro programming  
   (b) system programming  
   (c) assemble language  
   (d) machine language programming

   answer: a — micro programming  
   explanation: Microprogramming is the programming that controls the path of data inside the computer.

2. **The control signal indicates** *[nipu bhai mcq 256]*  
   (a) whether a data is read into or written out to memory  
   (b) whether CPU is accessing memory of input/output device  
   (c) whether input/output device or memory is ready to transfer data  
   (d) All of the above

   answer: d — All of the above  
   explanation: Control signals indicate whether data is read or written, whether memory or I/O is being accessed and whether a device is ready, so all of the above are correct.

3. **The ____ unit is often known as the computer system's nerve center.** *[nipu bhai mcq 256]*  
   (a) Input unit  
   (b) Output unit  
   (c) Arithmetic and logic unit  
   (d) Control unit

   answer: d — Control unit  
   explanation: The control unit directs and coordinates every operation of the computer, which is why it is called the nerve center.

4. **Halt operation comes under——** *[nipu bhai mcq 257]*  
   (a) Data transfer  
   (b) Control transfer  
   (c) Conversion  
   (d) I/O transfer

   answer: b — Control transfer  
   explanation: Halt is a control transfer operation because it changes the normal flow of instruction execution.

5. **Horizontal microinstruction have which of the following attributes?** *[nipu bhai mcq 257]*  
   1. Short formats
   2. Limited ability to express parallel micro operations.
   3. Considerable encoding of the control information.

   Consider the following figure:

   ![The control inputs go to a PLA that produces the control signals, and a register feeds part of the output back to the PLA](images/control-unit-pla-control-signals-figure.jpg)

   (a) 1 and 2  
   (b) 2 and 3  
   (c) 1, 2 and 3  
   (d) None of these

   answer: d — None of these  
   explanation: Horizontal microinstructions have long formats, express a high degree of parallelism and use little encoding, so none of the listed attributes is correct.

6. **The above circuit represents** *[nipu bhai mcq 258]*  
   1. Hard-wired control unit
   2. Micro programmed control unit

   (a) Only 1  
   (b) Only 1  
   (c) Both 1 and 2  
   (d) Either 1 or 2

   answer: c — Both 1 and 2  
   explanation: A control unit that uses a PLA can be built as either hard-wired or microprogrammed, so both 1 and 2 are valid.

7. **A micro programmed control unit** *[nipu bhai mcq 258]*  
   (a) Is faster than a hard-wired control unit.  
   (b) Facilitates easy implementation of new instructions.  
   (c) is useful when very small programs are to be run.  
   (d) Usually refers to the control unit of a microprocessor.

   answer: b — Facilitates easy implementation of new instructions.  
   explanation: A micro-programmed control unit makes it easy to implement new instructions compared with a hard-wired unit.

8. **The microinstructions stored in the control memory of a processor have a width of 26 bits. Each microinstruction is divided into three fields: a micro-operation field of 13 bits, a next address field (X), and a MUX select field (Y). There are 8 status bits in the inputs of the MUX. How many bits are there in the X and Y fields, and what is the size of the control memory in number of words?** *[nipu bhai mcq 258]*  
   (a) 10, 3, 1024  
   (b) 8, 5, 256  
   (c) 5, 8, 2048  
   (d) 10, 3, 512

   answer: a — 10, 3, 1024  
   explanation: Eight status inputs need 3 select bits (2^3 = 8), so Y is 3 bits and X is 13 - 3 = 10 bits, giving a control memory of 2^10 = 1024 words.

9. **Horizontal microprogramming** *[nipu bhai mcq 258]*  
   (a) Does not require use of signal decodes.  
   (b) Results in larger sized micro-instructions than vertical micro-programming.  
   (c) Uses one bit for each control signal.  
   (d) All of these

   answer: d — All of these  
   explanation: Horizontal microprogramming needs no signal decoders, gives larger microinstructions and uses one bit per control signal, so all the statements are true.

10. **Which of the following units is used to superwise each instruction in the CPU?** *[nipu bhai mcq 258]*  
   (a) Control logic unit  
   (b) Accumulator  
   (c) ALU  
   (d) Control register

   answer: a — Control logic unit  
   explanation: The control logic unit supervises the execution of each instruction in the CPU.

11. **Which of the following units is responsible for coordinating various operations using timing signals?** *[nipu bhai mcq 258]*  
   (a) ALU  
   (b) control unit  
   (c) Memory unit  
   (d) 1/O unit

   answer: b — control unit  
   explanation: The control unit coordinates the various operations of the computer using timing signals.

12. **A—— is required to translate such microprogram into executable programs that can be stored in the control memory in micro- programming.** *[nipu bhai mcq 261]*  
   (a) Micro assembler  
   (b) Micro compiler  
   (c) Microprogrammed CPU  
   (d) Microprogrammed counter

   answer: a — Micro assembler  
   explanation: A micro assembler translates a microprogram into executable form that can be stored in the control memory.

13. **The program controllers for digital computers work** *[nipu bhai mcq 225]*  
   (a) Synchronously  
   (b) Asynchronously  
   (c) At random  
   (d) Progressively

   answer: a — Synchronously

## Interrupts & I/O (12)

1. **In case of vectored interrupt, interrupt vector means** *[nipu bhai mcq 252]*  
   (a) The branch information from the source which interrupts the system  
   (b) An address that points to a location in memory where the beginning address of the I/O service routine is stored  
   (c) Both (a) and (b)  
   (d) None of these

   answer: c — Both (a) and (b)  
   explanation: In vectored interrupt the interrupting source supplies the branch information, and in some computers this vector is an address pointing to where the I/O service routine begins in memory.

2. **Consider the following I/O instruction format for IBM 370 I/O channel** *[nipu bhai mcq 252]*  
   | Operation Code | Channel Address | Device Address |
   |---|---|---|

   Then operation code specifies

   1. Test I/O
   2. Test channel
   3. Store channel identification
   4. Halt device

   (a) Only 1 and 4  
   (b) Only 2 and 3  
   (c) 1, 2, 3 and 4  
   (d) Only 1, 3 and 4

   answer: c — 1, 2, 3 and 4  
   explanation: The operation code of the IBM 370 I/O format specifies all of test I/O, test channel, store channel identification and halt device.

3. **Assume that the memory is byte addressable and the word size is 32 bits. If an interrupt occurs during the execution of the instruction "INC R3". What return address will be pushed on to the stack?** *[nipu bhai mcq 255]*  
   | Location | Operation |
   |---|---|
   | 1000-1007 | R₁ ← M[3000] |
   | 1008-1011 | |
   | 1012-1015 | R₂ ← M[R2] |
   | 1016-1019 | R₂ ← R₁ + R₂ |
   | 1020-1023 | M[R₃] ← R₂ |
   | 1024-1031 | R₃ ← R₃ + 1 |

   (a) 1006  
   (b) 1020  
   (c) 1024  
   (d) 1040

   answer: c — 1024  
   explanation: Instruction INC R3 occupies locations 1024-1031, so the return address 1024 is pushed onto the stack.

4. **A device employing INTA line for device interrupt puts the CALL instruction on the data bus while** *[nipu bhai mcq 255]*  
   (a) INTA is active  
   (b) HOLD is active  
   (c) READY is active  
   (d) None of these

   answer: b — HOLD is active  
   explanation: The book gives option (b), HOLD is active, as the answer.

5. **An interrupt that can be temporarily ignored by the counter is known as** *[nipu bhai mcq 255]*  
   (a) Vectored interrupt  
   (b) Non-maskable interrupt  
   (c) Maskable interrupt  
   (d) Low priority interrupt

   answer: c — Maskable interrupt  
   explanation: A maskable interrupt can be temporarily ignored by the processor, while a non-maskable one cannot.

6. **A hardware interrupt is** *[nipu bhai mcq 256]*  
   (a) Also called an internal interrupt  
   (b) Also called an external interrupt  
   (c) An I/O interrupt  
   (d) A clock interrupt

   answer: b — Also called an external interrupt  
   explanation: A hardware interrupt is generated by hardware devices when something unusual happens, so it is also called an external interrupt.

7. **Interrupt-driven I/O is preferred over polling because it:** *[49 Special BCS nipu bhai mcq 264]*  
   (a) reduces CPU idle time  
   (b) is slower  
   (c) uses more memory  
   (d) requires fewer devices

   answer: a — reduces CPU idle time  
   explanation: Interrupt-driven I/O lets the CPU do other work until the device signals, so it reduces CPU idle time compared with polling.

8. **Which of the following is classified as an internal interrupt?** *[SO-IT-25 (22 based) nipu bhai mcq 265]*  
   (a) Interrupt caused by abnormal power condition  
   (b) Interrupt caused by performing a divide-by-zero operation  
   (c) Interrupt caused by completion of IO  
   (d) Interrupt caused by memory parity error

   answer: b — Interrupt caused by performing a divide-by-zero operation  
   explanation: A divide-by-zero error occurs inside the CPU during program execution, so it is an internal interrupt.

9. **A printer prints 400 characters per second. The printer uses interrupt-driven I/O and each character printed requires an interrupt that takes 50 microseconds. What percentage of the printer's CPU is available to do other work during printing? (Other overheads may be ignored.)** *[SO-IT-25 (22 based) nipu bhai mcq 265]*  
   (a) 98%  
   (b) 96%  
   (c) 4%  
   (d) 2%

   answer: a — 98%  
   explanation: The interrupts take 400 x 50 microseconds = 20 ms per second, so the CPU is free 980 ms, or 98%, of the time.

10. **What is signified by the term Direct Memory Access (DMA) ?** *[nipu bhai mcq 245]*  
   (a) A less efficient I/O mechanism than interrupts for single byte transfer operations.  
   (b) A class of multiprocessor computers.  
   (c) A mechanism used by the I/O system to bypass the memory management functions of an operating system.  
   (d) A more efficient I/O mechanism than 'programmed I/O' for single byte transfer operations.

   answer: d — A more efficient I/O mechanism than 'programmed I/O' for single byte transfer operations.

11. **Which one is required while establishing the communication link between CPU and peripherals?** *[nipu bhai mcq 245]*  
   (a) Synchronization mechanism  
   (b) Conversion of signal values  
   (c) Operating modes  
   (d) All of these

   answer: d — All of these

12. **Which one is not a type of I/O channel?** *[nipu bhai mcq 246]*  
   (a) Multiplexer  
   (b) Selector  
   (c) Block-multiplexer  
   (d) None of these

   answer: d — None of these

## RAID & Storage Architecture (7)

1. **Which RAID level creates a mirror of all disks for storing data?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*  
   a) RAID Level 0  
   b) RAID Level 1  
   c) RAID Level 2  
   d) RAID Level 3

   answer: b — RAID Level 1  
   explanation: RAID 1 writes the same data to two drives, so one is an exact mirror of the other.

2. **The fastest read/write time and most efficient data storage of any disk array type is:** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) RAID-0  
   b) RAID-1  
   c) RAID-2  
   d) RAID-3

   answer: a — RAID-0  
   explanation: RAID 0 stripes data across all drives with no parity or mirroring, giving the fastest access and 100% capacity use — but no redundancy.

3. **How does RAID provide data protection?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Using either data mirroring or parity  
   b) Using either data mirroring or striping  
   c) Using high quality disk drives  
   d) Using dedicated data protection hardware

   answer: a — Using either data mirroring or parity  
   explanation: Redundancy comes either from keeping a duplicate copy (mirroring) or from parity blocks that let a lost drive be rebuilt.

4. **Why RAID is used in database storage?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Improve performance  
   b) Reduce Cost  
   c) Both a & b  
   d) None

   answer: c — Both a & b  
   explanation: Striping spreads I/O across several spindles for speed, and the array is built from many inexpensive disks rather than one costly high-end drive.

5. **What is the name of below RAID?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*  
   a) RAID 0+1  
   b) RAID 1+0  
   c) RAID 01  
   d) RAID 10

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

6. **Which RAID level provides fault tolerance through disk mirroring without parity?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) RAID 0  
   B) RAID 1  
   C) RAID 5  
   D) RAID 10

   answer: B — RAID 1  
   explanation: RAID 1 writes duplicate data to mirrored disks. It provides redundancy without parity.

7. **A server has four 2 TB disks configured in RAID 10. What is the approximate usable capacity?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 8 TB  
   B) 4 TB  
   C) 6 TB  
   D) 2 TB

   answer: B — 4 TB  
   explanation: RAID 10 mirrors data and stripes across mirrored pairs; with four equal disks, usable capacity is approximately half the raw capacity: 4 TB.

## Assembly Language & Machine Code (4)

1. **In which addressing mode, the effective address of the operand is generated by adding a constant value to the contents of the register?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)]*  
   a) Absolute mode  
   b) Indirect mode  
   c) Immediate mode  
   d) Index mode

   answer: d — Index mode  
   explanation: Index (displacement) addressing adds a constant offset to a register's contents to form the effective address.

2. **Consider the following program fragment in assembly language:** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*
   ```assembly
   mov ax, 0h
   mov cx, 0A h
   doloop:
   dac ax
   loop doloop
   ```
   What is the value of ax and cx registers after the completion of the do loop?  
   (a) ax=FFF5 h and cx=0h  
   (b) ax=FFF6 h and cx=0h  
   (c) ax=FFF7 h and cx=A h  
   (d) ax=FFF5 h and cx=0A h

   answer: b — ax=FFF6 h and cx=0h  
   explanation: CX starts at 10, so the loop decrements AX ten times from 0 to -10, which is FFF6h in 16-bit two's complement, and LOOP leaves CX at 0.

3. **Which is the immediate addressing mode in an 8086 microprocessor?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*  
    a) MOV, AX, BX  
    b) MOV, AX, [BX]  
    c) MOV AX, 1000  
    d) MOV Ax, [BX+1000]  

    answer: c — MOV AX, 1000  
    explanation: The operand 1000 is a constant supplied in the instruction itself, which is immediate addressing.

3.1. **Consider the following relation-**
    | employee |  
    |---|  
    | ID |  
    | name |  
    | \quad first_name |  
    | \quad last_name |  
    | address |  
    | \quad city |  
    | \quad zip |  
    | birth_date |  
    | age() |  
    **Which is the composite attribute in the “employee” relation?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*  
    a) age, ID  
    b) birth_date  
    c) name, address  
    d) name, age

    answer: c — name, address  
    explanation: Both name and address are composite attributes made of sub-parts.

4. **What is the difference between mnemonic codes & machine codes?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Machine codes are in shorthand English & Mnemonic codes are high level language  
   b. Machine codes are in Binary & Mnemonic codes are in shorthand English  
   c. Mnemonic codes are in Binary & Machine codes are in shorthand English  
   d. There is no difference

   answer: b — Machine codes are in Binary & Mnemonic codes are in shorthand English  
   explanation: The CPU executes binary machine code, and assembly mnemonics such as MOV and ADD are the readable shorthand an assembler translates into it.
