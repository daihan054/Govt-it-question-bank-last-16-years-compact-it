# Computer Architecture & Microprocessor — Short Suggestion Hand-Note

> **Petrobangla Short Suggestion & AD (ICT) Course Fast Revision Note**

### Course Outline Coverage:
- **Lec-01:** Memory Hierarchy, 8086 Architecture
- **Lec-02:** Math Solve, Memory Addressing Mode
- **Lec-03:** Pipelining, Hazard

---

## Table of Contents

- [Memory Hierarchy (RAM, ROM & Virtual Memory) (Source: `microprocessor-and-computer-architecture.md`)](#memory-hierarchy-ram-rom-virtual-memory)
- [8086/8088 Architecture (Source: `microprocessor-and-computer-architecture.md`)](#80868088-architecture)
- [Assembly Language & Addressing Modes (8086) (Source: `microprocessor-and-computer-architecture.md`)](#assembly-language-addressing-modes-8086)
- [Instruction Pipelining & Hazards (Source: `microprocessor-and-computer-architecture.md`)](#instruction-pipelining-hazards)
- [Cache Memory & Mapping Techniques (Cache Math) (Source: `microprocessor-and-computer-architecture.md`)](#cache-memory-mapping-techniques-cache-math)
- [Secondary Storage (HDD, SSD & Optical Media) — HDD Math (Source: `microprocessor-and-computer-architecture.md`)](#secondary-storage-hdd-ssd-optical-media-hdd-math)

---

## Memory Hierarchy (RAM, ROM & Virtual Memory)

The **memory hierarchy** is how a computer arranges its different kinds of memory in layers, so that the CPU almost always finds what it needs in a fast, nearby layer instead of a slow, distant one. The idea rests on **locality of reference** — a program tends to reuse the same data and the same nearby addresses again and again, so keeping recently used data close to the CPU pays off.

**Real-life analogy:** think of a student studying. The pen in your hand is a *register*, the book open on your desk is the *cache*, the bookshelf in your room is *RAM*, and the city library is the *hard disk*. You keep what you need right now close to you; you go to the library only when you must.

### What is computer memory? (definition first)

- **Memory** is any device that stores data or instructions, temporarily or permanently, so the CPU can use them.
- **Memory organization** means how these memories are arranged (hierarchy), connected (buses) and addressed (each byte has an address).
- **Functions of memory:** (1) store the program being run, (2) store input data and intermediate results, (3) store final output until it is saved or shown, (4) keep the OS and firmware so the computer can boot.

### Why a hierarchy at all?

- No single memory is fast, big **and** cheap at the same time.
- Fast memory (registers, cache) is tiny and costly; big memory (disk, tape) is cheap but slow.
- So we combine them: a little fast memory on top, lots of cheap memory below. Thanks to locality, most accesses still hit the fast layers.
- **Two kinds of locality:**
  - **Temporal locality** — a word used now will likely be used again soon (loop variable).
  - **Spatial locality** — words near a used word will likely be used soon (array elements).

### Levels, fastest to slowest

```
Registers  ->  Cache (L1/L2/L3)  ->  Main memory (RAM)  ->  Secondary storage (SSD/HDD)  ->  Tape/optical (backup)
```

- **Registers** sit inside the CPU itself — the fastest, smallest and most expensive storage, usually 16 to 64 bits each. ALU operands and results of arithmetic/logic operations are held here while the operation runs.
- **Cache memory** is a small block of very fast memory (built from SRAM) between the CPU and RAM, holding copies of frequently used data. Levels: L1 (inside each core, smallest/fastest), L2, L3 (shared, biggest/slowest cache).
- **Main memory (RAM)** holds the programs and data currently running — much bigger than cache, but slower. It is the **primary memory**.
- **Secondary storage** (HDD, SSD) keeps everything permanently, even with the power off, but is far slower to reach.
- **Tertiary/backup storage** (magnetic tape, optical disc) is the slowest and cheapest, used mainly for archiving. Magnetic tape is a **sequential-access** device used as **backup storage**.

As you go down this list: capacity goes up, speed goes down, and cost per byte goes down.

| Level | Speed | Typical size | Volatile? | Built from |
|---|---|---|---|---|
| Register | Fastest (~1 cycle) | Bytes | Yes | Flip-flops inside CPU |
| Cache | Very fast | KB–MB | Yes | SRAM |
| Main memory (RAM) | Fast | GB | Yes | DRAM |
| Secondary storage | Slow | TB | No | Magnetic platters / NAND flash |
| Tape/optical | Slowest | TB+ | No | Magnetic tape, CD/DVD/Blu-ray |

GfG summary of the trend (top → bottom of the pyramid):

| Characteristic | Trend going down |
|---|---|
| Capacity | Increases |
| Access time | Increases (slower) |
| Cost per bit | Decreases |
| Performance | Decreases |

### Internal (primary) vs external (secondary) memory

GfG splits the hierarchy into two groups:

- **Internal / primary memory** — directly accessible by the processor: CPU registers, cache, main memory (RAM and ROM).
- **External / secondary memory** — accessed through an I/O module: magnetic disk, optical disk, magnetic tape, SSD.

| Point | Primary memory | Secondary memory |
|---|---|---|
| Access by CPU | Direct | Through I/O controller (data first loaded to RAM) |
| Speed | Fast | Slow |
| Volatility | RAM volatile (ROM non-volatile) | Non-volatile |
| Capacity | Small (GB) | Large (TB) |
| Cost per bit | High | Low |
| Examples | RAM, ROM, cache, registers | HDD, SSD, CD/DVD, pen drive, tape |
| Also called | Main / internal memory | Auxiliary / backup / external storage |

### RAM (Random Access Memory)

RAM is the computer's temporary working memory. Data can be read, written and erased any number of times, but everything disappears the moment power is cut — it is **volatile**. "Random access" means the CPU can reach any address directly, in the same time, without reading the earlier addresses first.

```
SRAM (Static RAM)              DRAM (Dynamic RAM)
Stores a bit in a flip-flop    Stores a bit as charge on a capacitor
Fast, no refresh needed        Needs refreshing thousands of times/sec
Expensive, low density         Cheaper, higher density
Used for CPU cache             Used for main memory
```

**How SRAM works:** two cross-coupled inverters form a latch (a flip-flop, usually 6 transistors). Access transistors controlled by the *word line* connect it to the bit lines. While power is on, the latch holds its value — no refresh.

**How DRAM works:** one transistor + one capacitor per bit. A charged capacitor = 1, empty = 0. The charge slowly **leaks**, so a refresh circuit must re-read and re-write every row periodically. That is why DRAM is "dynamic".

| Feature | SRAM | DRAM |
|---|---|---|
| Storage element | Flip-flop (group of ~6 transistors) | 1 transistor + 1 capacitor |
| Refresh | Not needed | Needed periodically |
| Speed (access time) | Faster (lower access time) | Slower |
| Cell design | Complex | Simple |
| Chip area per bit | More | Less |
| Density / capacity | Low (MB) | High (GB) |
| Cost per bit | Higher | Lower |
| Power use | Higher (GfG) | Lower (GfG) |
| Temperature tolerance | Better | Limited |
| Used as | CPU cache | Main memory |

**DRAM variants (GfG):**

1. **Asynchronous DRAM (ADRAM)** — timing controlled by a memory controller, not tied to the CPU clock.
2. **Synchronous DRAM (SDRAM)** — access synchronized with the CPU clock.
3. **DDR SDRAM** (Double Data Rate) — transfers data on **both** rising and falling clock edges, so double the rate of SDRAM. Generations: DDR, DDR2, DDR3, DDR4, DDR5.
4. **Rambus DRAM (RDRAM)** — high transfer over a narrow bus with fast signal timing.
5. **Cache DRAM (CDRAM)** — DRAM with a small on-chip SRAM cache as a buffer.

- **LPDDR = Low-Power Double Data Rate** SDRAM — a DDR version with lower voltage, used in mobiles and laptops (not from GfG).

### Memory modules: SIMM vs DIMM, dual channel

RAM chips are mounted on a small board called a **module** that plugs into the motherboard.

| Aspect | SIMM (Single In-line Memory Module) | DIMM (Dual In-line Memory Module) |
|---|---|---|
| Pins | Pins on both sides are connected (act as one row) | Pins on each side are independent |
| Data channel | 32-bit | 64-bit |
| Voltage | 5 V | 3.3 V |
| Common pin count | 30 / 72 pins | 168, 184, 240 pins |
| Capacity | 4 MB – 64 MB | 32 MB – 1 GB (old figures, GfG) |
| Installation | Must be installed in pairs (banks) | Can be installed one at a time |
| Notches | One | Two |
| Era | 486 and early Pentium | Modern PCs |

- **Dual channel RAM:** the memory controller talks to two DIMMs over two independent 64-bit channels at the same time, so the effective bus width becomes 128 bits and bandwidth roughly doubles. Triple- and quad-channel also exist. Install identical sticks in matching coloured slots to enable it.
- **SO-DIMM** (Small Outline DIMM) is the smaller laptop version (not from GfG).

### ROM (Read Only Memory)

ROM is **non-volatile** — it keeps its contents even with the power off — and is normally written once (or rarely) and then only read. It typically holds the BIOS/firmware that boots the machine.

```
Mask ROM : written once at the factory, cannot be changed
PROM     : blank chip the user can burn once
EPROM    : erasable with ultraviolet light, then reprogrammed
EEPROM   : erasable electrically, block by block
Flash    : an EEPROM variant erased in large blocks — used in SSDs, USB drives
```

| Type | Full form | Who programs | How erased | Reprogrammable? |
|---|---|---|---|---|
| MROM | Mask ROM | Manufacturer (during fabrication) | Cannot | No |
| PROM | Programmable ROM | User, once (fuses burnt) | Cannot | No (one-time, OTP) |
| EPROM | Erasable Programmable ROM | User | UV light, whole chip, chip removed | Yes |
| EEPROM / E²PROM | Electrically Erasable Programmable ROM | User | Electrically, byte-by-byte, in the circuit | Yes (~10,000+ times) |
| Flash | (EEPROM family) | User | Electrically, in blocks | Yes |

- **Not reprogrammable:** Mask ROM and PROM.
- EPROM erases the **entire chip** at once; EEPROM can erase a **single byte**.

| Point | RAM | ROM |
|---|---|---|
| Full form | Random Access Memory | Read Only Memory |
| Volatility | Volatile | Non-volatile |
| Read/write | Both | Mostly read only |
| Speed | Faster | Slower |
| Capacity | Larger (GB) | Small (MB) |
| Used for | Running programs and data | Firmware/BIOS, permanent instructions |
| Types | SRAM, DRAM | MROM, PROM, EPROM, EEPROM |
| Cost per bit | Higher | Lower |

### Cache vs Flash memory (BUET favourite)

| Point | Cache memory | Flash memory |
|---|---|---|
| Volatility | Volatile | Non-volatile |
| Technology | SRAM | NAND/NOR floating-gate cells (EEPROM family) |
| Location | Inside / next to CPU | SSD, USB pen drive, memory card, phone storage |
| Speed | Extremely fast (ns) | Much slower than cache and RAM |
| Size | KB–MB | GB–TB |
| Cost per bit | Very high | Low |
| Purpose | Reduce CPU access time for frequently used data | Long-term, portable storage |

### RAM vs Cache (GfG)

| Feature | RAM | Cache |
|---|---|---|
| Size | Larger | Smaller |
| Speed | Slower | Faster |
| Cost | Cheaper | More expensive |
| Access order | Read after cache misses | Checked first |
| Types | SRAM, DRAM | L1, L2, L3 |

### Virtual memory

Virtual memory lets a program behave as though it has a large, continuous block of memory, even when physical RAM is smaller and fragmented. It is managed by the **Memory Management Unit (MMU)**, which translates the virtual addresses the CPU generates into real physical addresses.

```
Paging        : memory is split into fixed-size PAGES; unused pages are swapped
                out to disk, and only needed pages are kept in RAM
Segmentation  : memory is split into variable-size SEGMENTS (code, data, stack),
                each with its own base and limit
```

- Advantages: a program need not fit entirely in RAM; unused parts are simply left on disk; it avoids external fragmentation and simplifies memory management for the OS.
- Disadvantages: swapping data between RAM and disk is slow (**thrashing** happens when this swapping dominates); a crash mid-swap risks losing data.

### MAR and MBR (registers that talk to memory)

- **MAR (Memory Address Register)** holds the **address** of the memory location to be read or written. It drives the address bus.
- **MBR / MDR (Memory Buffer / Data Register)** holds the **data** just read from memory or about to be written. It connects to the data bus.
- Read: CPU puts address in MAR → control unit sends READ → word comes into MBR.
- Write: address in MAR, data in MBR → control sends WRITE → word stored.

### Access time, transfer time and addressable memory (formulas)

- **Access time** = time from giving an address (request) until data is available. For disks: access time = seek time + rotational latency.
- **Transfer time** = time to actually move the data once found = data size ÷ transfer rate.
- **Total time** = access time + transfer time.
- **Maximum addressable memory** = 2^n locations, where n = number of address bits (address bus width). With byte addressing, size = 2^n bytes.

**Worked example 1 — 32-bit system:** n = 32 → 2^32 = 4,294,967,296 bytes = **4 GB**. That is why a 32-bit OS cannot use more than 4 GB of RAM. A 64-bit system can in theory address 2^64 bytes = 16 EB (exabytes).

**Worked example 2 — 8085:** 16 address lines → 2^16 = 65,536 = **64 KB**. 8086: 20 address lines → 2^20 = **1 MB**.

**Worked example 3 — average access time with cache:** hit ratio h = 0.9, cache time Tc = 10 ns, main memory time Tm = 100 ns.
- T_avg = h × Tc + (1 − h) × (Tc + Tm) = 0.9×10 + 0.1×110 = 9 + 11 = **20 ns**.
- If hit ratio falls to 0.8: 0.8×10 + 0.2×110 = 8 + 22 = 30 ns. So **more cache misses (lower hit ratio) increase average memory access time**.

**Worked example 4 — transfer time:** move a 4 MB file at 100 MB/s → transfer time = 4/100 = 0.04 s = 40 ms. If access time is 10 ms, total = 50 ms.

### Ordering by speed (data transfer rate)

```
Register > Cache > RAM > SSD > Flash (pen) drive > Magnetic HDD > DVD/CD > Magnetic tape
```

- Fastest memory that holds information: **register**.
- Fastest *mode* of memory access: **random access** (vs sequential / direct access) — RAM style.
- Data of arithmetic and logical operations during work: kept in **registers** (accumulator / general purpose registers).

### Classification of memory (factors)

Memory can be classified by:

| Factor | Classes |
|---|---|
| Location | Internal (CPU registers, cache, main) / External (disk, tape) |
| Volatility | Volatile (RAM, cache) / Non-volatile (ROM, HDD, SSD, flash) |
| Access method | Random (RAM), Sequential (tape), Direct (disk), Associative (cache/TLB) |
| Technology | Semiconductor (RAM, ROM, flash, SSD), Magnetic (HDD, floppy, tape), Optical (CD, DVD, Blu-ray) |
| Writability | Read/write (RAM) / Read-only (ROM) |
| Capacity & unit | Bit, byte, word, KB, MB, GB… |

**Device classification example:** Semiconductor = RAM, ROM. Optical = CD, DVD. Magnetic = floppy disk, hard disk.

### Why adding RAM makes a PC faster

- More programs and data fit in RAM, so the OS swaps less to the slow disk (less paging / thrashing).
- The CPU waits less for data. Note: RAM size does **not** change the CPU clock itself.
- **Symptoms of a RAM problem:** random reboots, blue screen (BSOD), beeps at POST, programs freezing, files getting corrupted, computer not showing full RAM.
- **Factors affecting processing speed:** clock speed, number of cores, cache size, RAM size/speed, bus width, word size. (Things like monitor size or keyboard type do **not** affect it.)

![The memory hierarchy as a pyramid: level 0 CPU registers at the top, then level 1 cache memory SRAM, level 2 main memory DRAM, level 3 magnetic disk, level 4 optical disk and level 5 magnetic tape, with cost per bit increasing towards the top and capacity and access time increasing towards the bottom](../images/memory-hierarchy-gfg.webp)

*Two arrows carry the whole topic. Going **up** the pyramid: **faster, smaller, more expensive per bit**. Going **down**: **bigger, slower, cheaper**. **Registers** live inside the CPU and are measured in bytes, reached in well under a nanosecond; **cache (SRAM)** takes a few ns and comes as **L1, L2, L3** — L1 smallest and nearest the core; **main memory (DRAM)** is ~50-100 ns and **volatile**; then **disk** (SSD in microseconds, HDD in milliseconds), **optical** and **tape**, all **non-volatile**. The exam contrast is **SRAM vs DRAM**: SRAM is built from flip-flops, is **faster, needs no refresh**, is costlier and denser-to-make, and is used for **cache**; DRAM stores a charge in a capacitor, **must be refreshed thousands of times a second**, is cheaper per bit and is used for **main memory**. And the reason this layered trick works at all is **locality of reference** — programs keep touching the same and nearby addresses, so a tiny fast layer satisfies most requests. (Diagram: GeeksforGeeks, "Memory Hierarchy Design and its Characteristics".)*
As the diagram shows, data drifts down this ladder when it is not needed soon, and is pulled back up whenever the CPU asks for it again.

### Advantages and disadvantages of a memory hierarchy (GfG)

- **Advantages:** better performance (hot data in fast memory), cost efficiency, optimized resource use, efficient data management.
- **Disadvantages:** complex design, fast parts are costly, latency when data must come from slow storage, extra management overhead.

### Common exam traps & quick MCQ facts

- Fastest memory: **register**. Slowest: **magnetic tape**.
- Memory that needs refreshing: **DRAM**. Memory using **flip-flops**: **SRAM** (and registers).
- Cache memory is made of **SRAM**; main memory is **DRAM**.
- DRAM = Dynamic RAM; SRAM = Static RAM; EEPROM = Electrically Erasable Programmable ROM.
- LPDDR = Low-Power Double Data Rate (mobile RAM).
- Primary memory = main memory = **RAM** (ROM is also primary/internal). Hard disk is **not** primary.
- Holds data permanently: **secondary storage** (hard disk) / ROM.
- Not non-volatile: SRAM, DRAM, cache. Non-volatile: ROM, HDD, SSD, flash.
- Not reprogrammable: **Mask ROM / PROM**.
- RAM is volatile, so it is unfit for permanent storage (answer to the BTRC Bengali MCQ).
- SSD stores data on instantly accessible **flash memory chips (NAND)**; it has no moving parts, so it survives shock/vibration better than HDD.
- 32-bit address → max **4 GB** memory.
- Magnetic tape = **sequential access**, backup storage.
- Lower cache hit ratio (more misses) → higher average access time.
- "Which is not memory?" — e.g., ALU / CPU / monitor is not a form of memory.
- DIMM = 64-bit, SIMM = 32-bit data path.

### How to answer the previous questions

- **Order by speed (highest → lowest):** Register > Cache > RAM > (SSD > Flash drive) > HDD > DVD > Magnetic tape. Draw the pyramid.
- **Why more RAM improves performance:** fewer page swaps to disk; more apps stay in fast memory.
- **Which isn't memory / internal memory / primary memory / main memory:** use the internal vs external table; main memory = RAM.
- **Fastest memory / fastest access mode / data during ALU operation:** register; random access; registers.
- **What increases average access time with cache:** more misses / lower hit ratio (use the T_avg formula).
- **Non-volatile vs volatile, reprogrammable, refreshing, flip-flop:** use the RAM/ROM type tables (DRAM refresh; SRAM flip-flop; Mask ROM/PROM not reprogrammable).
- **SSD durable / SSD stores on ___ / LPDDR:** no moving parts; flash memory chips; Low-Power DDR.
- **RAM issue symptoms:** random restart, BSOD, POST beeps, freezing.
- **Compare RAM, ROM, cache, secondary storage / register vs cache vs main vs secondary:** one table with speed, size, volatility, cost, usage.
- **SRAM vs DRAM, cache vs flash:** use the two comparison tables (6–8 rows each).
- **DRAM / EEPROM full forms:** Dynamic RAM; Electrically Erasable Programmable ROM.
- **Memory definition, classification, functions, factors:** definition section + classification table + list of functions.
- **Dual channel RAM, SIMM vs DIMM:** dual channel section + SIMM/DIMM table.
- **Primary vs secondary memory with examples:** primary vs secondary table.
- **Arrange by data transfer rate (Flash, SSD, Cache, DVD, RAM, HDD):** Cache > RAM > SSD > Flash drive > HDD > DVD.
- **Semiconductor / optical / magnetic:** RAM, ROM = semiconductor; CD, DVD = optical; floppy, hard disk = magnetic.
- **32-bit max memory:** 2^32 bytes = 4 GB (show the working).
- **Access time vs transfer time:** definitions + example 4.
- **MAR and MBR:** MAR holds address, MBR holds data.

*Source (GfG): Memory Hierarchy Design and Its Characteristics, RAM vs ROM, Virtual Memory in Operating System, SRAM vs DRAM, Different Types of RAM, Different Types of ROM, SIMM vs DIMM, RAM vs Cache — https://www.geeksforgeeks.org/computer-organization-architecture/memory-hierarchy-design-and-its-characteristics/, https://www.geeksforgeeks.org/computer-science-fundamentals/difference-between-ram-and-rom/, https://www.geeksforgeeks.org/operating-systems/virtual-memory-in-operating-system/, https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-sram-and-dram/, https://www.geeksforgeeks.org/computer-organization-architecture/different-types-ram-random-access-memory/, https://www.geeksforgeeks.org/computer-organization-architecture/different-types-of-rom/, https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-simm-and-dimm/, https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-ram-and-cache/*

**Previous MCQ questions:**
- **Considering computer memory speed, which one is correct order from highest to lowest?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*
- **An increase in a computer's RAM leads to a typical improvement in performance because:** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **Out of all the following, which one isn't a form of memory?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **Which among the following is the fastest memory in a computer that holds information?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*
- **Which mode of memory access is the fastest?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*
- **Which of the following causes the average memory access time to increase in a memory system with cache memory?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **Which of the following is not a nonvolatile storage device?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*
- **SSDs are more durable than HDDs in extreme and harsh environments because** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*
- **The term LPDDR means-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*
- **Which of the following uses the flip-flop circuit in a memory cell?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*
- **কোন বৈশিষ্ট্যের কারণে অজগ স্থায়ী স্মৃতি-স্টোরেজ হিসেবে ব্যবহার অনুপযোগী?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*
- **Which of the following memory devices is not reprogrammable?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 174 (ET: N/A)]*
- **There is a RAM issue on a PC/laptop. Which of the following symptom(s) might be an indication of RAM issue?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*
- **A solid-state drive (SSD) is a newer, faster type of device that stores data on instantly-accessible ________.** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*
- **Which factor is not affecting the processing speed of a computer system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*
- **Main Memory কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)]*
- **নিচের কোনটি সবচেয়ে দ্রুত Data transfer করতে পারে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*
- **Arithmetic and Logical operation এর ডাটা কাজের সময় কোথায় রাখা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*
- **Which one can be used for read only?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*
- **Which is the faster memory?** *[DESCO Assistant Engineer (CSE) 2016 compact it 257 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*
- **Which of the following terms is the most closely related to main memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)]*
- **Which unit holds data permanently?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **Magnetic tape can serve as—** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **Which of the following is internal memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)]*
- **Which of the following memories needs refreshing?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)]*
- **Which memory is called as primary memory?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*

**Previous Written questions:**
- **Compare RAM, ROM, cache memory, and secondary storage in terms of speed and usage.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **Difference between SRAM & DRAM also write Differences Cache Memory vs Flash Memory.** *[BUET Assistant Programmer 21.06.2025 compact it 1434 (ET: BUET)]*
- **DRAM stands for __________?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **What is stand for EEPROM?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*
- **কম্পিউটার স্মৃতি বলতে কী বোঝায়? কম্পিউটারের স্মৃতির শ্রেণিবিভাগ আলোচনা করুন।** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 405 (ET: N/A)]*
- **Write down the difference between RAM and ROM.** *[DESCO Sub-Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)], [DMLC Assistant Teacher (ICT) 2021 compact it 826 (ET: N/A)]*
- **Differentiate among CPU register, Cache memory, Main memory and Secondary memory.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 510 (ET: MIST)]*
- **What do you mean by memory organization? Write the different between SRAM and DRAM.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 558 (ET: BIBM)]*
- **What is dual channel RAM? Difference between single In-Line and Dual In-Line Memory Module.** *[BITAC Assistant Programmer 27.10.2023 compact it 559 (ET: BUTEX)]*
- **What is the difference between Dynamic RAM and Static RAM?** *[NPCBL Junior Assistant Manager (ICT) 2022 compact it 642 (ET: BUET)]*
- **Give classification of memory. Differentiate between RAM and ROM.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 664 (ET: N/A)]*
- **(গ) Primary Memory and Secondary Memory এর উদাহরণসহ তুলনামূলক আলোচনা করুন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 705 (ET: N/A)]*
- **Write down the difference between SRAM and DRAM.** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 718 (ET: N/A)]*
- **(ক) Data transfer rate এর ভিত্তিতে নিম্নোক্ত memory/storage device গুলোকে বেশী থেকে কম ক্রমানুসারে সাজান। (i) Flash drive (ii) SSD (iii) Cache memory (iv) DVD (v) RAM (vi) Magnetic HD** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 767 (ET: N/A)]*
- **Which of the following is non volatile memory? (a) SRAM (b) DRAM (c) ROM (d) HDD** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **(b) Here are given 4 types of different memory. Which memory is the faster? Write in sequence order in the following figure: Register, Hard disk, Cache, RAM.** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 821 (ET: BUET)]*
- **RAM and ROM difference লিখ?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*
- **(a) Write the difference between: (i) RAM and ROM (ii) Open source software and Proproetary software.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1023-1024 (ET: N/A)]*
- **(b) Outline the functions performed by memory. List some factors upon which memory can be classified.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1024 (ET: N/A)]*
- **(c) Given below the list of some memory devices. Identify which are semi-conductor, optical and magnetic memory. CD, RAM, Floppy Disk, Hard Disk, ROM, DVD.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1024 (ET: N/A)]*
- **How Maximum size of memory (RAM) is needed that can be addressed by 32-bit system.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1031 (ET: BUET)]*
- **What is access time and transfer time?** *[Bangladesh Television Assistant Programmer 2019 compact it 1066 (ET: N/A)]*
- **(ক) Memory address register and Memory buffer register কী? Primary memory and Secondary memory-এর মধ্যে পার্থক্য লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1069-1070 (ET: N/A)]*
- **(b) Difference between SRAM and DRAM.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1134-1136 (ET: N/A)]*
- **Write the Memory faster access time memory in top and lowest access time memory is below from the following memory: [Cache Memory, Register Memory, Main Memory, Magnetic Tapes and Magnetic Disks.]** *[NWPGCL Assistant Engineer (CSE) 2019 compact it 1153 (ET: RUET)]*
- **Difference between ROM and RAM.** *[ICT Ministry Assistant Programmer 2017 compact it 1240-1241 (ET: N/A)]*

---

## 8086/8088 Architecture

The **Intel 8086** is a 16-bit microprocessor from the late 1970s, the founder of the entire x86 processor family that desktop and laptop CPUs still descend from today.

- **Simple definition:** a 16-bit chip — its registers, ALU and data bus are 16 bits wide.
- **Technical facts (GfG):** **CISC** design, 40-pin DIP package, 20-bit address bus (1 MB), 16-bit data bus, segmented memory, two internal units (BIU + EU) working in parallel (early pipelining), clock 5-10 MHz, about 29,000 transistors.
- **Why it matters:** every modern Intel/AMD PC CPU still understands 8086 instructions (backward compatibility of x86).

```
Data bus    : 16 bits
Address bus : 20 bits -> can address 2^20 = 1 MB of memory
```
A 16-bit register alone can only count up to 64 KB, so Intel used **segmentation** to stretch a 16-bit register into a full 20-bit physical address:

```
Physical address = Segment register x 16 + Offset

Example: CS = 1000H, IP = 2000H
         Physical address = 1000H x 10H + 2000H = 12000H
```

### Two internal units

```
BIU (Bus Interface Unit)     EU (Execution Unit)

Fetches instructions          Decodes and executes instructions
Manages the 4 segment         Contains the ALU, general-purpose
  registers (CS, DS, SS, ES)    registers, and the flag register
Calculates physical addresses  Requests memory access FROM the BIU
Holds a 6-byte prefetch queue  (never touches memory directly itself)
```
The BIU keeps fetching upcoming instructions into its 6-byte queue *while* the EU is still executing the current one — an early, simple form of **pipelining** that speeds the 8086 up compared to earlier, purely sequential designs like the 8085.

#### Parts of the BIU (GfG)
| Part | Size | Job |
|---|---|---|
| **CS** — Code Segment | 16-bit | Base address of the program code |
| **DS** — Data Segment | 16-bit | Base address of data |
| **SS** — Stack Segment | 16-bit | Base address of the stack |
| **ES** — Extra Segment | 16-bit | Extra data segment (string destination) |
| **IP** — Instruction Pointer | 16-bit | Offset of the next instruction inside CS |
| Address adder (Σ) | — | Builds the 20-bit physical address |
| **6-byte prefetch queue** | 6 bytes, FIFO | Holds upcoming instruction bytes; **flushed on a jump/branch**; BIU refills when at least 2 bytes are free |

#### Parts of the EU (GfG)
| Part | Job |
|---|---|
| **AX (AH/AL)** — Accumulator | Multiply, divide, I/O, string operations |
| **BX (BH/BL)** — Base | Holds offset addresses (indirect addressing) |
| **CX (CH/CL)** — Count | Loop counter, shift/rotate count, string count |
| **DX (DH/DL)** — Data | With AX holds 32-bit result of MUL/DIV; I/O port address |
| **SP** — Stack Pointer | Top of the stack (offset in SS) |
| **BP** — Base Pointer | Offset inside the stack segment |
| **SI** — Source Index | Source offset (DS) in string operations |
| **DI** — Destination Index | Destination offset (ES) in string operations |
| **16-bit ALU** | 8-bit and 16-bit arithmetic/logic |
| Instruction decoder + control circuit | Takes opcodes from the queue, decodes them, sends control signals |
| **Flag register** | 16-bit, 9 flags used |

**Register count:** 4 general-purpose (each splittable into two 8-bit halves → 8 eight-bit registers), 4 pointer/index (SP, BP, SI, DI), 4 segment, IP, FLAGS = **14 registers, all 16-bit**.

#### Worked examples — physical address
1. CS = 4321H, IP = 1000H → 43210H + 1000H = **44210H** (GfG).
2. DS = 2000H, offset = 0050H → 20000H + 0050H = **20050H**.
3. SS = 3000H, SP = FFFEH → 30000H + FFFEH = **3FFFEH**.
4. Range of a segment: base 1000H → 10000H to 1FFFFH (64 KB).

Memory segmentation (GfG): 1 MB is seen as sixteen 64 KB blocks; the 8086 uses **4 active segments** at one time. Segments can overlap.

### How the 8086 executes an instruction (GfG)
1. BIU computes the physical address from CS and IP.
2. Instruction bytes are fetched into the prefetch queue.
3. EU takes the opcode from the queue and decodes it.
4. Control circuit sends signals; operands go from registers to the ALU.
5. ALU executes; the flag register is updated.
6. **At the same time**, the BIU keeps fetching the next instructions (pipelining).

### Flag register of the 8086 (9 flags)

GfG: a 16-bit register that *"contains information about the state of the processor after executing an instruction."* Only 9 of 16 bits are used.

```
Bit : 15 14 13 12 11 10  9  8  7  6  5  4  3  2  1  0
Flag:  -  -  -  - OF DF IF TF SF ZF  - AF  - PF  - CF
```
(bit positions: not from GfG)

| Type | Flag | Set (1) when |
|---|---|---|
| Status | **CF** Carry | Carry/borrow out of the MSB |
| Status | **PF** Parity | Result's low byte has an even number of 1s |
| Status | **AF** Auxiliary carry | Carry from bit 3 to bit 4 (used for BCD) |
| Status | **ZF** Zero | Result is zero |
| Status | **SF** Sign | MSB of result is 1 (negative) |
| Status | **OF** Overflow | Signed result too large for the bits available |
| Control | **TF** Trap | Single-step mode for debugging (interrupt after each instruction) |
| Control | **IF** Interrupt | Maskable interrupts (INTR) are recognised |
| Control | **DF** Direction | String operations go from high to low address (DF = 0 → low to high) |

**Overflow example (GfG):** `MOV AL, 50H` (0101 0000), `MOV BL, 32H` (0011 0010), `ADD AL, BL` → 1000 0010. Positive + positive gave a negative → **OF = 1**. Also SF = 1, ZF = 0, CF = 0.

### Two operating modes
| Minimum mode (MN/MX = 1) | Maximum mode (MN/MX = 0) |
|---|---|
| Single-processor system; 8086 generates control signals itself | Multiprocessor system (e.g. with 8087 coprocessor); bus controller **8288** generates control signals |

### 8085 vs 8086

| Point | 8085 (8-bit) | 8086 (16-bit) |
|---|---|---|
| Data bus | 8 bits | 16 bits |
| Address bus | 16 lines | 20 lines |
| Max memory | 64 KB | 1 MB |
| Internal design | Single unit | Split into BIU + EU |
| Instruction queue | None | 6 bytes (pipelining) |
| Segmentation | No | Yes (4 segment registers) |
| Instruction set | 74 instructions | 117 instructions |
| Clock (GfG) | 3.2 MHz | 5-10 MHz |
| Flags (GfG) | 5 | 9 |
| Addressing modes (GfG) | 5 | 11 |
| Transistors (GfG) | about 6,500 | about 29,000 |
| MUL / DIV instructions | No | Yes |
| Register design | Accumulator based | General-purpose register based |
| Modes | Single | Minimum and maximum |
| I/O port address | 8-bit (256 ports) | 16-bit (65,536 ports) |

### 8086 vs 8088

The **8088** is internally identical to the 8086 but has only an 8-bit *external* data bus, which let IBM build the original PC with cheaper 8-bit support chips while still running the same 8086 software.

| Aspect (GfG) | 8086 | 8088 |
|---|---|---|
| Year | 1978 | 1979 |
| External data bus | 16-bit | 8-bit |
| Internal registers / ALU | 16-bit | 16-bit (same) |
| Prefetch queue | **6 bytes** | **4 bytes** |
| Memory access | 16 bits per cycle | 8 bits per cycle (16-bit data takes 2 cycles) |
| Address bus | 20-bit (1 MB) | 20-bit (1 MB) |
| Pins | 40 | 40 |
| Speed | Faster | Slightly slower |
| Cost | Higher | Lower (works with cheap 8-bit peripherals) |
| Memory/IO pin | M/IO (high = memory) (not from GfG) | IO/M (high = I/O) (not from GfG) |
| Pin 34 | BHE (Bus High Enable) (not from GfG) | SS0 (not from GfG) |
| Famous use | — | Original IBM PC |

![Block diagram of the 8086 microprocessor: the Bus Interface Unit contains the segment registers CS, SS, DS, ES and the IP, an adder computing the physical address as segment times 10H plus offset, and a 6-byte prefetch queue; the Execution Unit contains the general purpose registers AH/AL through DH/DL forming AX to DX, plus SP, BP, SI, DI, the ALU, operands and flags, with the control unit between them](../images/8086-architecture-gfg.jpg)

*The 8086 split into its **two independent units**, which is the point of the design. The **BIU (Bus Interface Unit)** talks to memory: it holds the **segment registers CS, SS, DS, ES** and the **IP**, computes the **physical address as `segment × 10H + offset`** (shown in the adder — that is the 20-bit address giving **1 MB** of addressable memory from a 16-bit processor), and keeps the **6-byte instruction prefetch queue** full. The **EU (Execution Unit)** decodes and executes: it holds the **general-purpose registers AX, BX, CX, DX** — each splittable into **AH/AL** high and low bytes — plus the pointers **SP, BP** and the index registers **SI, DI**, the **ALU** and the **flag register**. The reason for the split is the queue in the middle: **while the EU executes one instruction, the BIU is already fetching the next ones**, so fetching and executing overlap. That is **pipelining in its earliest form**, and it is why the 8086 was so much faster than the 8085. Facts that get asked: **8086 is 16-bit with a 16-bit data bus and 20-bit address bus (1 MB)**, while the **8088 is identical inside but has an 8-bit external data bus** (and a 4-byte queue), which is what IBM used in the first PC. The flag register has **9 flags — 6 status (CF, PF, AF, ZF, SF, OF) and 3 control (TF, IF, DF)**. (Diagram: GeeksforGeeks, "Architecture of 8086".)*
The BIU works ahead of the EU, so fetching the next instruction overlaps with executing the current one instead of waiting for it to finish.

### Advantages and disadvantages (GfG)
| Advantages | Disadvantages |
|---|---|
| Rich instruction set (incl. MUL/DIV, strings) | Assembly programming is complex |
| Segmentation reaches 1 MB with 16-bit registers | Segmented memory is hard to manage |
| BIU + EU overlap (pipelining) | Limited to 1 MB |
| Many registers | No built-in floating point (needs 8087) or virtual memory |
| Backward compatible with 8-bit software | Slow compared to modern CPUs |

### Common exam traps & quick MCQ facts
- 8086 registers are **16-bit**; AX/BX/CX/DX split into 8-bit halves.
- 8086 address bus = 20 bits → 1 MB; data bus = 16 bits.
- Physical address = segment × 10H + offset (shift segment left by 4 bits).
- Two units: **BIU** and **EU**.
- Prefetch queue: 8086 = 6 bytes, 8088 = 4 bytes.
- 8086 has **9 flags**: 6 status (CF, PF, AF, ZF, SF, OF) + 3 control (TF, IF, DF).
- 8085 has 5 flags (S, Z, AC, P, CY).
- 8086 has 117 instructions (GfG count) and 11 addressing modes (GfG).
- Max segment size = 64 KB.
- Trap flag → single stepping; Direction flag → string direction.
- 8086 is CISC, 40 pins, 5-10 MHz.
- Coprocessor for floating point: **8087**.

### How to answer the previous questions
- **"Intel 8086 মাইক্রোপ্রসেসর কত বিট রেজিস্টার থাকে?"** → **16-bit** registers (14 registers, all 16-bit; general-purpose ones split into 8-bit halves).
- **"Name 2 parts from an 8086 diagram"** → **Bus Interface Unit (BIU)** and **Execution Unit (EU)**; you may also name the segment registers, 6-byte queue, ALU, flag register.
- **"Difference between 8086 and 8088"** → use the 8086 vs 8088 table: external data bus 16 vs 8, queue 6 vs 4 bytes, memory access per cycle, speed, cost, M/IO vs IO/M.
- **"Mention the flags of 8086"** → draw the flag-register bit layout and list the 6 status + 3 control flags with one line each.

*Source (GfG): Architecture of 8086, Differences between 8085 and 8086 microprocessor — https://www.geeksforgeeks.org/computer-organization-architecture/architecture-of-8086/, https://www.geeksforgeeks.org/computer-organization-architecture/differences-8085-8086-microprocessor/ ; Differences between 8086 and 8088 — https://www.geeksforgeeks.org/differences-8086-8088-microprocessors/ ; Flag register of 8086 — https://www.geeksforgeeks.org/computer-organization-architecture/flag-register-8086-microprocessor/*

**Previous MCQ questions:**
- **Intel 8086 মাইক্রোপ্রসেসর কত বিট রেজিস্টার থাকে?** *[BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*

**Previous Written questions:**
- **8086 microprocessor সম্বলিত একটি ডায়াগ্রাম বা ফিগার হতে ২টি পার্ট এর নাম উল্লেখ কর?** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*
- **What are the difference between 8086 and 8088 microprocessors? Mention the flags of 8086 micriprocessor.** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1273-1275 (ET: N/A)]*

---

## Assembly Language & Addressing Modes (8086)

**Assembly language** is a low-level, human-readable form of a processor's machine instructions — one assembly line usually becomes one machine instruction. An **addressing mode** is the rule an instruction uses to say *where* its operand actually is.

GfG definition: *"Addressing modes specify how an instruction identifies the data, or operands."* They tell the CPU whether the operand is an immediate value, a register, or something stored in memory.

### Machine code, mnemonics and the assembler

Think of it like this: the CPU only understands numbers (binary). Humans cannot easily remember `10001011 11000011`, so we write a short word like `MOV` instead.

| Point | Machine code | Mnemonic / assembly code |
|---|---|---|
| Form | Binary / hex numbers (e.g. `8B C3`) | Short English-like words (e.g. `MOV AX, BX`) |
| Who reads it | CPU directly | Humans; must be translated first |
| Translator needed | None | **Assembler** (MASM, NASM, TASM) |
| Readability | Very hard | Easy |
| Error-prone | Very | Less |
| Portability | Tied to one CPU | Also tied to one CPU family |

- A **mnemonic** is the short name of an operation: `MOV`, `ADD`, `JMP`. In `START: MOV AX, BX` → `START` is the **label**, `MOV` is the **mnemonic (opcode)**, `AX, BX` are the **operands**.
- The **assembler** converts mnemonics into machine code (opcode bytes). The reverse tool is a **disassembler**.
- Assembly is called a **second-generation language (2GL)**; machine code is **1GL** (not from GfG).

### Basic instruction format

```
[label:]   mnemonic   operand1, operand2   [; comment]

START:     MOV  AX, BX     ; copy BX into AX
```
The **mnemonic** (MOV, ADD, JMP...) is the operation, the **operands** are what it works on, and text after `;` is a comment ignored by the assembler.

### Common rules of 8086 assembly language

1. One instruction per line: `label: mnemonic destination, source ; comment`.
2. In two-operand instructions the **first operand is the destination**, the second is the **source** (`MOV AX, BX` means AX ← BX).
3. **Both operands cannot be memory** — `MOV [1000H], [2000H]` is illegal; go through a register.
4. **The destination can never be an immediate value** (GfG: "destination cannot be immediate").
5. Both operands must be the **same size** (`MOV AX, BL` is illegal: 16-bit vs 8-bit).
6. You cannot load an immediate value straight into a segment register (`MOV DS, 1000H` is illegal; use `MOV AX,1000H` then `MOV DS,AX`) and CS cannot be a destination of MOV (not from GfG).
7. Hex numbers end with `H`; a hex number starting with a letter needs a leading 0 (`0A5H`) (not from GfG).
8. Labels end with a colon; comments start with `;`.

### The 8086's addressing modes

```
1. Immediate    : the operand is a constant written right in the instruction
                       MOV AX, 1234H        ; AX <- 1234H
2. Register     : the operand is inside a CPU register
                       MOV AX, BX           ; AX <- BX
3. Direct       : the instruction carries the memory OFFSET directly
                       MOV AX, [1234H]      ; AX <- contents of memory 1234H
4. Register Indirect : the offset is held inside BX, SI or DI
                       MOV AX, [BX]
5. Based        : base register (BX/BP) plus a displacement
                       MOV AX, [BX+4]
6. Indexed      : index register (SI/DI) plus a displacement
                       MOV AX, [SI+4]
7. Based Indexed : base register plus index register together
                       MOV AX, [BX+SI]
8. Based Indexed with displacement : all three combined
                       MOV AX, [BX+SI+4]
9. Implied      : the operand is understood, not written at all — e.g. CLC
10. String      : uses SI/DI automatically for string instructions — MOVSB
11. I/O mode    : port address for IN / OUT — IN AL, 45H
12. Relative    : jump target = IP + 8/16-bit displacement — JNZ label
```
- **Square brackets always mean "the contents of"** in 8086 assembly — `MOV AX, 1234H` loads the number itself (immediate), but `MOV AX, [1234H]` loads whatever is *stored at* address 1234H (direct). Forgetting the brackets is one of the most common beginner mistakes.

#### Each mode in a little more detail (GfG)

| Mode | Where the operand is | Effective address (EA) | GfG examples |
|---|---|---|---|
| Register | In a register | none (no memory) | `MOV AX, BX`, `XOR AX, DX`, `ADD AL, BL` |
| Immediate | Inside the instruction (8 or 16-bit data) | none | `MOV AX, 2000`, `MOV CL, 0A`, `ADD AL, 45`, `AND AX, 0000` |
| Direct (displacement) | Memory | EA = displacement in instruction | `MOV AX, [0500]` |
| Register indirect | Memory | EA = BX, SI or DI | `MOV AX, [DI]`, `ADD AL, [BX]` |
| Based | Memory | EA = BX/BP + displacement | `MOV AL, [BP+0100]` |
| Indexed | Memory | EA = SI/DI + displacement | `MOV AX, [SI+2000]`, `MOV AL, [DI+3000]` |
| Based indexed | Memory | EA = base + index | `MOV AX, [BX+SI]` |
| Based indexed + displacement | Memory | EA = base + index + disp | `MOV AL, [SI+BP+2000]` |
| String | Memory via SI/DI | SI, DI auto-inc/dec using Direction Flag | `MOVSB`, `MOVSW` |
| I/O | I/O port | port number | `IN AL, 45`, `OUT 50, AL` |
| Relative | Code | new IP = IP + displacement | `JNZ label` |

- **Physical address = Segment × 10H + Effective address** (GfG writes "Segment address + Effective address"; the segment value is shifted left by 4 bits first).
- Base registers = **BX, BP**; index registers = **SI, DI** (GfG).
- `[BP]`-based addressing uses the **SS** segment by default; BX/SI/DI use **DS** (not from GfG).

#### Worked example — finding the physical address

Given DS = 2000H, BX = 0100H, SI = 0020H. Instruction: `MOV AX, [BX+SI+05H]` (based indexed with displacement).

1. EA = BX + SI + disp = 0100H + 0020H + 0005H = **0125H**.
2. Physical address = DS × 10H + EA = 20000H + 0125H = **20125H**.
3. AX gets the 16-bit word stored at 20125H (low byte) and 20126H (high byte).

#### Worked example — direct vs immediate vs register

Memory location DS:1234H contains 5678H. BX = 0009H.

| Instruction | Mode | AX after |
|---|---|---|
| `MOV AX, 1234H` | Immediate | 1234H (the number itself) |
| `MOV AX, [1234H]` | Direct | 5678H (what is stored there) |
| `MOV AX, BX` | Register | 0009H |

Speed order: **Register ≈ Immediate (fastest, no memory access) > Direct / Indirect > Based-indexed with displacement (most address computation)**.

### Some common 8086 instructions

| Instruction | Meaning |
|---|---|
| `MOV` | Copy a value |
| `ADD` / `SUB` | Add / subtract |
| `ADC` | Add with carry (for numbers wider than one register) |
| `CMP` | Compare (subtract, but only set flags, don't store the result) |
| `TEST` | Bitwise AND, only for setting flags |
| `JMP` / `JE` / `JNZ` | Unconditional / conditional jumps |
| `PUSH` / `POP` | Put on / take off the stack |
| `XCHG` | Swap two operands' values |
| `LOOP` | Decrement CX and jump back while CX ≠ 0 |

#### Instructions asked by name in exams

| Instruction | What it does (simple words) | Example |
|---|---|---|
| **ADC** D, S | D = D + S + CF (previous carry). Used to add numbers larger than 16 bits. | `ADC DX, BX` |
| **SBB** D, S | D = D − S − CF (subtract with borrow) | `SBB AX, CX` |
| **CMP** D, S | Computes D − S, **does not save the result**, only sets flags (ZF, CF, SF…) | `CMP AX, BX` |
| **JBE** label | Jump if Below or Equal (unsigned): jumps when **CF = 1 OR ZF = 1**. Same as JNA. | `JBE NEXT` |
| **TEST** D, S | Bitwise AND, result **not stored**, only flags change | `TEST AL, 01H` (is bit 0 set?) |
| **XCHG** D, S | Swaps contents of two registers or register and memory | `XCHG AX, BX` |
| **PUSH** S | SP ← SP − 2, then store S at top of stack | `PUSH DX` |
| **POP** D | Copy top of stack into D, then SP ← SP + 2 | `POP AX` |
| **PUSHF / POPF** | Push / pop the 16-bit **flag register** on the stack | `PUSHF` |
| **JNZ** label | Jump if Not Zero (ZF = 0) | `JNZ LOOP1` |
| **LDS** reg, mem | Load a 32-bit far pointer: reg ← word at mem, **DS** ← word at mem+2 | `LDS SI, [2000H]` |
| **LES** reg, mem | Same as LDS but loads **ES** | `LES DI, [3000H]` |
| **LEA** reg, mem | Load the **effective address (offset)**, not the data | `LEA SI, ARRAY` |
| **CLD / STD** | Clear / set Direction Flag. DF = 0 → string ops **auto-increment** SI/DI | `CLD` |
| **CLC / STC / CMC** | Clear / set / complement the carry flag | `STC` |
| **CLI / STI** | Disable / enable maskable interrupts (IF flag) | `CLI` |
| **LAHF / SAHF** | Load AH from low flag byte / store AH into flags | `LAHF` |
| **XLAT** | AL ← [BX + AL] — table lookup | `XLAT` |
| **LOOP** label | CX ← CX − 1; jump if CX ≠ 0 | `LOOP AGAIN` |
| **HLT / NOP** | Halt the CPU / do nothing for one instruction | `HLT` |

#### Conditional jumps (GfG table)

| Jump | Condition | Used after comparing |
|---|---|---|
| JC / JNC | CF = 1 / CF = 0 | — |
| JZ (JE) / JNZ (JNE) | ZF = 1 / ZF = 0 | equal / not equal |
| JA / JNBE | CF = 0 AND ZF = 0 | unsigned above |
| JAE / JNB | CF = 0 | unsigned above or equal |
| JB / JNAE | CF = 1 | unsigned below (not from GfG table) |
| JBE / JNA | CF = 1 OR ZF = 1 | unsigned below or equal |
| JG / JNLE | ZF = 0 AND SF = OF | signed greater |
| JGE / JNL | SF = OF | signed greater or equal |
| JL / JNGE | SF ≠ OF | signed less |
| JLE / JNG | ZF = 1 OR SF ≠ OF | signed less or equal |
| JCXZ | CX = 0 | — |
| LOOPE / LOOPZ | ZF = 1 AND CX ≠ 0 | — |

Memory trick: **Above/Below = unsigned**, **Greater/Less = signed**.

### Code example — adding two 32-bit numbers with ADC

```
MOV AX, 0FFFFH   ; low word of number 1
MOV DX, 0001H    ; high word of number 1      -> number 1 = 0001FFFFH
ADD AX, 0001H    ; low words: FFFF + 1 = 0000, CF = 1
ADC DX, 0000H    ; high words: 0001 + 0000 + CF(1) = 0002
; result DX:AX = 0002:0000H = 00020000H
```
Line by line: `ADD` produces a carry out of the low word; `ADC` adds that carry into the high word. Without ADC the answer would wrongly be 00010000H.

### Code example — tracing a program fragment

```
MOV AX, 0005H    ; AX = 5
MOV BX, 0003H    ; BX = 3
CMP AX, BX       ; 5 - 3 = 2 -> ZF = 0, CF = 0 ; AX is still 5
JBE SKIP         ; jump only if CF=1 or ZF=1 -> NOT taken
XCHG AX, BX      ; AX = 3, BX = 5
SKIP: PUSH AX    ; stack top = 3
POP CX           ; CX = 3
```
Final: AX = 3, BX = 5, CX = 3. The trick: always track each register and each flag after every line; CMP never changes AX.

### Advantages and disadvantages of many addressing modes (GfG)

- **Advantages:** instructions become more versatile (registers, memory or immediate data); register and indexed modes make loops and array processing efficient; register addressing is fastest because there is no memory access.
- **Disadvantages:** indirect and indexed modes make program logic harder to read and maintain; large displacements add memory overhead; modes are tied to a specific CPU, so code is not portable.

Choosing the right addressing mode matters for speed: immediate and register modes need no memory access and are fastest, while modes that touch memory are slower but essential for working with arrays, records and pointers.

| Mode | Where the operand is | 8086 example | Speed |
|---|---|---|---|
| **Register** | **in a CPU register** | `MOV AX, BX` | **fastest** — no memory access at all |
| **Immediate** | **inside the instruction itself** | `MOV AX, 5000H` | very fast, but the value is fixed at assembly time |
| **Direct** | at an **address given in the instruction** | `MOV AX, [2000H]` | one memory access |
| **Register indirect** | at the address **held in a register** | `MOV AX, [BX]` | one memory access; the address can change at run time |
| **Based** | **base register + displacement** | `MOV AX, [BX+4]` | for **records/structs** — base points at the record, displacement picks the field |
| **Indexed** | **index register + displacement** | `MOV AX, [SI+2]` | for **arrays** — displacement is the array start, index walks the elements |
| **Based-indexed** | **base + index (+ displacement)** | `MOV AX, [BX+SI+4]` | for **2-D arrays and arrays of records** |

**Why so many modes exist** is the real question: they let one instruction reach data whose
location is **not known until the program runs**. Immediate and direct are fixed at assembly
time; everything from register-indirect downwards computes the address **during execution**,
which is what makes loops over arrays possible at all — increment the index register and the
same instruction now reaches the next element.

**The ordering by speed** is also examined: **register > immediate > direct > indirect >
based/indexed**, because each step adds either a memory access or an address calculation.
In the 8086, **BX, BP are the base registers and SI, DI the index registers**; the address
the instruction computes is the **effective address (EA)**, which the BIU then turns into a
**physical address** with `segment × 10H + EA`.
Each mode is suited to a different kind of data: constants, registers, single variables, or structured data like arrays.

### Common exam traps & quick MCQ facts

- In `START: MOV AX, BX`, **MOV is the mnemonic (opcode)**; START is a label; AX, BX are operands.
- "EA = constant + contents of a register" → **indexed / based (displacement) addressing mode**.
- `MOV AX, 1234H` = **immediate**; `MOV AX, [1234H]` = **direct**; `MOV AX, BX` = **register**.
- Destination can never be immediate; memory-to-memory MOV is not allowed.
- **CMP** = SUB without storing; **TEST** = AND without storing.
- **JBE** jumps if CF = 1 or ZF = 1 (unsigned).
- **ADC** adds the carry flag too; **SBB** subtracts the borrow.
- **CLD** makes DF = 0 → SI/DI increment in string instructions; **STD** makes them decrement.
- **LDS** loads a register and **DS**; **LES** loads a register and **ES**; **LEA** loads only the offset.
- **PUSHF** pushes the flag register; PUSH decreases SP by 2.
- Base registers: BX, BP. Index registers: SI, DI.
- Physical address = segment × 16 + offset (20-bit address, 1 MB space).
- The assembler converts mnemonics to machine code.

### How to answer the previous questions

- **"In START: MOV AX, BX, MOV is…"** → the mnemonic / opcode (operation code).
- **"EA = constant + contents of register" mode** → indexed (displacement) addressing; give `MOV AX, [SI+2000]`.
- **"Which is immediate mode in 8086?"** → the option with a constant and no brackets, e.g. `MOV AX, 1234H`.
- **"Consider the following program fragment…"** → trace register and flag values line by line like the traced example above.
- **Mnemonic vs machine code** → use the comparison table; mention the assembler.
- **Direct vs immediate vs register addressing** → definitions + the AX-after table + speed order.
- **Difference between two instructions** (e.g. `MOV AX,1234H` vs `MOV AX,[1234H]`, or `LEA` vs `MOV`, `CMP` vs `SUB`) → state what each stores and where.
- **ADC, CMP, JBE / ADC, XCHG, POP, JNZ / LDS, PUSHF, TEST, CLD** → one row each from the "asked by name" table, plus a one-line example.
- **Four common rules of assembly language** → pick four from the rules list (destination first, no mem-to-mem, no immediate destination, same size). For "types of hazard" → structural, data and control hazards (see the Instruction Pipelining topic).
- **Describe addressing modes of 8086** → list all modes with EA formula and example from the big table, plus the physical address worked example.
- **Propagation vs transmission delay** (appears in this list) → propagation delay = distance / signal speed; transmission delay = packet size / bandwidth (not from GfG; see Computer Networks note).

*Source (GfG): Addressing modes in 8086 microprocessor, 8086 Instruction Set, Program execution transfer instructions in 8086, Data transfer instructions in 8086 — https://www.geeksforgeeks.org/computer-organization-architecture/addressing-modes-8086-microprocessor/, https://www.geeksforgeeks.org/electronics-engineering/8086-instruction-set/, https://www.geeksforgeeks.org/program-execution-transfer-instructions-8086-microprocessor/, https://www.geeksforgeeks.org/data-transfer-instructions-8086-microprocessor/*

**Previous MCQ questions:**
- **START:MOV AX, BX একটি assembly language instruction এখানে MOV হলো-** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*
- **In which addressing mode, the effective address of the operand is generated by adding a constant value to the contents of the register?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)]*
- **Consider the following program fragment in assembly language:** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*
- **Which is the immediate addressing mode in an 8086 microprocessor?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*
- **What is the difference between mnemonic codes & machine codes?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*

**Previous Written questions:**
- **(a) চয়ন করুন: (i) Propagation delay; (ii) Transmission delay;**
- **Explain the difference between direct, immediate, and register addressing modes in the 8086 microprocessor.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1424 (ET: E-Zone)]*
- **(খ) নিচের instruction দুটির মাঝে পার্থক্য লিখুন:** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **(b) Explain the operations of the following instructions: (i) ADC (ii) CMP (iii) JBE** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 691 (ET: N/A)]*
- **Assembly Language Instructions এর ক্ষেত্রে নিম্মোক্ত Instructions গুলোর কাজ লিখুন। ADC, XCHG, POP ও JNZ.** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1041 (ET: DPI)]*
- **Write down four common rules of Assembly language. Write different type of hazard.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1104 (ET: AUST)]*
- **Describe addressing mode of 8086 microprocessors.** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1225-1226 (ET: N/A)]*
- **Explain the instructions LDS, PUSHF, TEST and CLD.** *[Multiple Ministry Assistant Programmer 2017 compact it 1235 (ET: N/A)]*
Each mode is suited to a different kind of data: constants, registers, single variables, or structured data like arrays.

### Common exam traps & quick MCQ facts

- In `START: MOV AX, BX`, **MOV is the mnemonic (opcode)**; START is a label; AX, BX are operands.
- "EA = constant + contents of a register" → **indexed / based (displacement) addressing mode**.
- `MOV AX, 1234H` = **immediate**; `MOV AX, [1234H]` = **direct**; `MOV AX, BX` = **register**.
- Destination can never be immediate; memory-to-memory MOV is not allowed.
- **CMP** = SUB without storing; **TEST** = AND without storing.
- **JBE** jumps if CF = 1 or ZF = 1 (unsigned).
- **ADC** adds the carry flag too; **SBB** subtracts the borrow.
- **CLD** makes DF = 0 → SI/DI increment in string instructions; **STD** makes them decrement.
- **LDS** loads a register and **DS**; **LES** loads a register and **ES**; **LEA** loads only the offset.
- **PUSHF** pushes the flag register; PUSH decreases SP by 2.
- Base registers: BX, BP. Index registers: SI, DI.
- Physical address = segment × 16 + offset (20-bit address, 1 MB space).
- The assembler converts mnemonics to machine code.

### How to answer the previous questions

- **"In START: MOV AX, BX, MOV is…"** → the mnemonic / opcode (operation code).
- **"EA = constant + contents of register" mode** → indexed (displacement) addressing; give `MOV AX, [SI+2000]`.
- **"Which is immediate mode in 8086?"** → the option with a constant and no brackets, e.g. `MOV AX, 1234H`.
- **"Consider the following program fragment…"** → trace register and flag values line by line like the traced example above.
- **Mnemonic vs machine code** → use the comparison table; mention the assembler.
- **Direct vs immediate vs register addressing** → definitions + the AX-after table + speed order.
- **Difference between two instructions** (e.g. `MOV AX,1234H` vs `MOV AX,[1234H]`, or `LEA` vs `MOV`, `CMP` vs `SUB`) → state what each stores and where.
- **ADC, CMP, JBE / ADC, XCHG, POP, JNZ / LDS, PUSHF, TEST, CLD** → one row each from the "asked by name" table, plus a one-line example.
- **Four common rules of assembly language** → pick four from the rules list (destination first, no mem-to-mem, no immediate destination, same size). For "types of hazard" → structural, data and control hazards (see the Instruction Pipelining topic).
- **Describe addressing modes of 8086** → list all modes with EA formula and example from the big table, plus the physical address worked example.
- **Propagation vs transmission delay** (appears in this list) → propagation delay = distance / signal speed; transmission delay = packet size / bandwidth (not from GfG; see Computer Networks note).

*Source (GfG): Addressing modes in 8086 microprocessor, 8086 Instruction Set, Program execution transfer instructions in 8086, Data transfer instructions in 8086 — https://www.geeksforgeeks.org/computer-organization-architecture/addressing-modes-8086-microprocessor/, https://www.geeksforgeeks.org/electronics-engineering/8086-instruction-set/, https://www.geeksforgeeks.org/program-execution-transfer-instructions-8086-microprocessor/, https://www.geeksforgeeks.org/data-transfer-instructions-8086-microprocessor/*

**Previous MCQ questions:**
- **START:MOV AX, BX একটি assembly language instruction এখানে MOV হলো-** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*
- **In which addressing mode, the effective address of the operand is generated by adding a constant value to the contents of the register?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)]*
- **Consider the following program fragment in assembly language:** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*
- **Which is the immediate addressing mode in an 8086 microprocessor?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*
- **What is the difference between mnemonic codes & machine codes?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*

**Previous Written questions:**
- **(a) চয়ন করুন: (i) Propagation delay; (ii) Transmission delay;**
- **Explain the difference between direct, immediate, and register addressing modes in the 8086 microprocessor.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1424 (ET: E-Zone)]*
- **(খ) নিচের instruction দুটির মাঝে পার্থক্য লিখুন:** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **(b) Explain the operations of the following instructions: (i) ADC (ii) CMP (iii) JBE** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 691 (ET: N/A)]*
- **Assembly Language Instructions এর ক্ষেত্রে নিম্মোক্ত Instructions গুলোর কাজ লিখুন। ADC, XCHG, POP ও JNZ.** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1041 (ET: DPI)]*
- **Write down four common rules of Assembly language. Write different type of hazard.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1104 (ET: AUST)]*
- **Describe addressing mode of 8086 microprocessors.** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1225-1226 (ET: N/A)]*
- **Explain the instructions LDS, PUSHF, TEST and CLD.** *[Multiple Ministry Assistant Programmer 2017 compact it 1235 (ET: N/A)]*

---

## Instruction Pipelining & Hazards

**Pipelining** splits the execution of an instruction into several stages and overlaps consecutive instructions, so a different instruction occupies each stage at the same moment — like a factory assembly line. This lets a new instruction *finish* every clock cycle, even though each instruction still takes several cycles to pass all the way through.

GfG: *"Pipelining is a mechanism used to improve system performance in which tasks are executed in an overlapping manner."* The pipe is divided into **stages (segments)**; between stages, **buffers called pipeline (interface) registers** hold the intermediate results. All stages move forward together on a **common clock**.

Real-life analogy: washing clothes. Washer → dryer → folding. While load 1 is in the dryer, load 2 is already in the washer. Each load still needs all three steps, but a finished load comes out much more often.

### The classic 5-stage pipeline

```
IF (Fetch) -> ID (Decode) -> EX (Execute) -> MEM (Memory access) -> WB (Write back)

I1 | IF | ID | EX |MEM | WB |
I2      | IF | ID | EX |MEM | WB |
I3           | IF | ID | EX |MEM | WB |
I4                | IF | ID | EX |MEM | WB |
                       ^ from here, one instruction completes every cycle
```

| Stage | What happens (GfG) |
|---|---|
| **IF** – Instruction Fetch | Fetch the instruction from memory using the Program Counter |
| **ID** – Instruction Decode | Decode the opcode and read the register operands |
| **EX** – Execute | ALU does the arithmetic/logic or computes an address |
| **MEM** – Memory Access | Load/store reads or writes data memory |
| **WB** – Write Back | Write the result back to the register file |

- These are also the **5 stages of the DLX pipeline** (DLX is the teaching RISC processor of Hennessy & Patterson; same as MIPS) (not from GfG).
- A simpler **4-stage pipeline** is often taught as: **Fetch (FI) → Decode (DI/DA) → Execute (EX) → Write/Store result (WO)** — or FI, DA (decode + calculate address), FO (fetch operand), EX (not from GfG).

### Single-cycle vs multi-cycle vs pipelined (why modern CPUs pipeline)

| Design | How it works | Clock period | Problem |
|---|---|---|---|
| Single-cycle | Every instruction finishes in ONE long cycle | Set by the **slowest** instruction (e.g. load) | Fast instructions waste time; low clock rate |
| Multi-cycle | Each instruction takes several short cycles, one stage per cycle, no overlap | Set by the slowest **stage** | Only one instruction in flight; hardware idle |
| Pipelined | Multi-cycle stages **plus overlap** | Slowest stage + latch delay | Hazards must be handled |

Why pipelining wins (GfG benefits):
- **Increased throughput** — many instructions in progress at once.
- **Efficient resource utilisation** — every unit is busy almost every cycle.
- **Higher clock frequency** — each stage does less work, so the clock can be faster.
- Single-cycle must stretch its clock to fit the slowest instruction; pipelining makes the clock as short as one stage.

### Performance formulas (GfG)

Let **k** = number of stages, **n** = number of instructions, **Tp** = time of one clock cycle (one stage).

| Quantity | Formula |
|---|---|
| Time, non-pipelined | ET_non = n × k × Tp |
| Time, pipelined | ET_pipe = (k + n − 1) × Tp |
| Speed-up | S = (n × k) / (k + n − 1) → approaches **k** when n >> k |
| Efficiency | E = S / k |
| Throughput | n / [(k + n − 1) × Tp] |
| Latency of one instruction | k × Tp |
| Ideal CPI (large n) | 1 |

- **Speed-up** ≈ number of pipeline stages, for a long enough program: `Speed-up = (n × k) / (k + n − 1)`, which approaches `k` (the stage count) as the number of instructions `n` grows large.
- Pipelining raises **throughput** (instructions finished per second), not the time any *single* instruction takes to finish.
- GfG: a 4-stage pipeline running 2 instructions takes 8 cycles without overlap but only **5 cycles** with overlap (4 + 2 − 1).

#### Worked example 1 — cycles and speed-up

A 5-stage pipeline runs 100 instructions; each stage = 10 ns.
1. Pipelined time = (5 + 100 − 1) × 10 = 104 × 10 = **1040 ns**.
2. Non-pipelined time = 100 × 5 × 10 = **5000 ns**.
3. Speed-up = 5000 / 1040 ≈ **4.81** (close to k = 5).
4. Efficiency = 4.81 / 5 ≈ **96%**. Throughput = 100 / 1040 ns ≈ 96 million instructions/s.

#### Worked example 2 — unequal stages

Stages take 60, 50, 90 and 80 ns; latch delay 10 ns. Pipeline clock = max stage + latch = 90 + 10 = **100 ns**.
- 1000 instructions pipelined: (4 + 1000 − 1) × 100 = 100,300 ns.
- Non-pipelined: each instruction = 60+50+90+80 = 280 ns → 280,000 ns.
- Speed-up = 280,000 / 100,300 ≈ **2.79** (not 4, because the stages are unbalanced) (not from GfG).

#### Worked example 3 — "fetch and execute cycle" with a 2-stage pipeline

Fetch = 1 cycle, execute = 1 cycle, 6 instructions.
```
Cycle:   1    2    3    4    5    6    7
Fetch:  I1   I2   I3   I4   I5   I6
Exec:        I1   I2   I3   I4   I5   I6
```
Total = k + n − 1 = 2 + 6 − 1 = **7 cycles** (non-pipelined: 12 cycles). This is the classic **fetch–execute overlap (instruction prefetch)** used by the 8086's BIU/EU (not from GfG).

### Pipeline hazards

A **hazard** is anything that stops the next instruction from starting exactly on time, forcing a **stall** (a wasted "bubble" cycle). GfG: *"any condition that causes a pipeline to stall or operate inefficiently."*

```
1. Structural hazard  : two instructions need the SAME hardware unit at once
                         (e.g. one instruction fetching from memory while
                         another reads data from the same memory)
   Fix: duplicate the resource — e.g. separate instruction and data caches

2. Data hazard         : an instruction needs a value an earlier instruction
                         hasn't finished computing yet
       ADD R1, R2, R3      ; R1 ready only after WRITE BACK
       SUB R4, R1, R5      ; needs R1 too early!
   Types: RAW (Read-After-Write, the common case), WAR, WAW (mainly in
          out-of-order processors)
   Fix: FORWARDING (send the ALU result straight to the next instruction,
        skipping the register write), or STALLING one cycle when forwarding
        can't help (e.g. right after a LOAD)

3. Control hazard      : a branch's outcome isn't known until partway through
                         the pipeline, so the CPU isn't sure which instruction
                         to fetch next
   Fix: BRANCH PREDICTION (guess, and flush the pipeline if wrong), or
        DELAYED BRANCHING (fill the slot with useful work)
```

| Hazard | Cause | Typical fix |
|---|---|---|
| Structural | Shared hardware resource | Duplicate the resource |
| Data | Result not ready yet | Forwarding, or a stall |
| Control | Branch outcome unknown | Branch prediction, pipeline flush |

#### Structural hazard (resource conflict) — GfG example

In clock cycle 4, I1 is in MEM (loading data) while I4 is in IF (fetching its instruction) from the **same memory**. Only one can use it, so I4 stalls. Conflicting resources: ALU, memory, registers, buses. **Fix:** duplicate resources / split memory into **instruction memory and data memory** (Harvard style, separate I-cache and D-cache).

#### Data hazard — the three dependency types (GfG)

| Type | Also called | Meaning | Example |
|---|---|---|---|
| **RAW** (Read After Write) | True dependency | Later instruction reads what an earlier one writes | `ADD R1,R2,R3` then `SUB R4,R1,R5` |
| **WAR** (Write After Read) | Anti-dependency | Later instruction writes a register an earlier one still reads | `SUB R4,R1,R5` then `ADD R1,R2,R3` |
| **WAW** (Write After Write) | Output dependency | Both write the same register; order must be kept | `ADD R1,..` then `MUL R1,..` |

- **RAR (Read After Read) is NOT a hazard** — reading twice changes nothing.
- Fixes (GfG): **forwarding / bypassing**, **pipeline interlocks** (hardware detects and inserts stalls), **instruction scheduling** by the compiler. WAR/WAW are removed by **register renaming** (not from GfG).

#### Control (branch) hazard — GfG example

```
BEQ R1, R2, LABEL
ADD R3, R4, R5     ; already fetched
SUB R6, R7, R8     ; already fetched
```
If the branch is taken, ADD and SUB were fetched by mistake and must be **flushed**. Causes: conditional branches, jumps, calls/returns. Fixes: **branch prediction**, **delayed branching** (delay slot), **Branch Target Buffer (BTB)**, **speculative execution**.

Deeper pipelines can reach higher clock speeds, but a wrong branch guess then wastes more cycles — which is why very deep pipelines (like the Pentium 4's 31 stages) were eventually abandoned in favour of shorter, better-balanced ones.

#### Effect of stalls on speed-up (not from GfG)

Speed-up with stalls = pipeline depth / (1 + average stall cycles per instruction).
Example: 5 stages, 20% instructions are branches with 2-cycle penalty → stalls/instr = 0.2 × 2 = 0.4 → speed-up = 5 / 1.4 ≈ **3.57**.

### Superscalar, VLIW and related ideas

- **Superscalar** (GfG): the processor has **multiple execution units** and **issues more than one instruction per clock cycle** → throughput > 1 instruction per cycle (CPI < 1).
- **"Pentium has a superscalar architecture"** means: the 1993 Pentium had **two integer pipelines (U and V pipes)** and could issue **two simple integer instructions in the same clock cycle** (GfG: multi-issue limited to two simple integer instructions).
- Superscalar features (GfG): multiple instruction issue, decoupled dataflow scheduling, speculative execution, out-of-order execution, precise interrupts.
- **VLIW** — the compiler packs several operations into one very long instruction word (GfG has a VLIW article).
- **Superpipelining** — more, shorter stages to raise the clock (not from GfG).

### Opcode and operand (machine code)

- **Opcode** = the part of the instruction that says *what to do* (ADD, MOV, JMP).
- **Operand** = the data or the address the operation works on (register, memory address, immediate value).
- `ADD R1, R2, R3` → opcode = ADD, operands = R1, R2, R3.

### Multiprocessor vs multicomputer & cache coherence (asked together)

| Point | Multiprocessor | Multicomputer |
|---|---|---|
| Memory | **Shared** common memory | Each node has **private** memory |
| Communication | Through shared variables | **Message passing** over a network |
| Coupling | Tightly coupled | Loosely coupled |
| Example | Multi-core PC, SMP server | Cluster, grid (not from GfG) |

- **Shared memory**: all processors read/write one address space; each has its own cache, so copies can disagree → **cache coherence problem**.
- **Two schemes to keep coherence** (not from GfG here; see Cache topic): **write-invalidate** (a write invalidates other copies — MESI) and **write-update / write-broadcast** (a write sends the new value to all copies).
- **Snooping cache**: every cache controller **watches (snoops) the shared bus**; when it sees a write to a block it holds, it invalidates or updates its copy. Good for bus-based systems; large systems use **directory-based** coherence instead.

![Pipelined versus non-pipelined execution compared on a grid of clock cycles: pipelined overlaps the fetch, decode, execute and write stages of consecutive instructions so instruction 2 starts at clock 2 and both finish by clock 5, while non-pipelined runs them one after another and needs 8 clocks](../images/pipelining-gfg.webp)

*Count the clock cycles along the bottom — that is the entire argument for pipelining. **Non-pipelined (right):** instruction 2 cannot start until instruction 1 has finished all four stages, so two instructions take **8 clocks**. **Pipelined (left):** as soon as instruction 1 leaves Fetch, instruction 2 enters it, so the stages **overlap** and the same two instructions finish in **5 clocks**. With a k-stage pipeline running n instructions the time is **k + (n−1)** cycles instead of **n × k**, giving an ideal **speed-up of k**. The crucial point for the exam: **pipelining does not make one instruction faster — it increases throughput**, the number of instructions completed per unit time. Three **hazards** stop the ideal being reached. **Structural** — two stages want the same hardware at once (fixed by separate instruction and data caches, i.e. a Harvard split). **Data** — an instruction needs a result not yet written back (fixed by **forwarding/bypassing**, or by stalling with a bubble). **Control** — a **branch** means the wrong instructions were already fetched (fixed by **branch prediction**; a wrong guess means flushing the pipeline). (Diagram: GeeksforGeeks, "Computer Organization and Architecture - Pipelining".)*
Each stage hands its work to the next while starting on a new instruction itself, which is exactly what lets throughput rise even though each instruction's own journey stays the same length.

### Advantages and disadvantages

- **Advantages:** higher throughput, better hardware use, faster clock, CPI close to 1.
- **Disadvantages:** hazards and stalls, more complex control, pipeline registers add delay, latency of one instruction does not drop (may even rise), branch mispredictions cost more in deep pipelines.

### Common exam traps & quick MCQ facts

- The three hazards: **structural, data, control**. Anything else (e.g. "memory hazard", "cache hazard", "logical hazard") is **not** a pipeline hazard.
- RAR is not a hazard; RAW is the true dependency.
- Ideal speed-up of a k-stage pipeline = **k**.
- Pipelined time = (k + n − 1) cycles.
- Pipelining improves **throughput**, not single-instruction latency.
- Forwarding = bypassing; a load followed by its use still needs 1 stall (load-use hazard).
- Pipeline clock = slowest stage (+ latch delay).
- Separate I-cache and D-cache remove the memory structural hazard.
- Superscalar → CPI < 1 (more than one instruction per cycle).
- DLX/MIPS 5 stages: IF, ID, EX, MEM, WB.

### How to answer the previous questions

- **"Which is not a pipeline hazard?"** → pick the option that is not structural, data or control.
- **Why multi-stage pipelines beat single-cycle** → single-cycle clock = slowest instruction; pipeline clock = one stage; overlap gives ~k× throughput; use the comparison table and Example 1.
- **Stages of a multi-cycle datapath / DLX pipeline; what is a data hazard** → list IF, ID, EX, MEM, WB with the stage table; define RAW/WAR/WAW with the ADD/SUB example and give forwarding/stall.
- **What is pipelining; explain 4 stages** → definition + analogy + the 4-stage list (fetch, decode, execute, write-back) + timing diagram.
- **Multiprocessor vs multicomputer, shared memory, two cache-coherence schemes** → the comparison table + write-invalidate vs write-update.
- **How is computer architecture characterised** → by its instruction set (ISA), organisation (pipelining, cache, buses) and hardware/implementation; performance by CPI, clock rate, throughput (not from GfG).
- **"Pentium is superscalar" meaning** → two pipes (U, V), issues two instructions per clock.
- **Calculate fetch and execute cycles using a pipeline** → use k + n − 1 (Example 3) and compare with n × k.
- **Opcode vs operand; snooping cache** → the opcode/operand section + snooping bullet.
- **Fill in the gaps RISC or CISC** → pipelining is easier in RISC (fixed-length, single-cycle instructions); see the RISC vs CISC topic.

*Source (GfG): Basics of Pipelining, Pipeline Hazards, Execution and Throughput (Pipelining Set 1), Superscalar Architecture, What is Pentium? — https://www.geeksforgeeks.org/computer-organization-architecture/basics-of-pipelining/, https://www.geeksforgeeks.org/computer-organization-architecture/pipeline-hazards/, https://www.geeksforgeeks.org/computer-organization-architecture/computer-organization-and-architecture-pipelining-set-1-execution-stages-and-throughput/, https://www.geeksforgeeks.org/computer-organization-architecture/superscalar-architecture/, https://www.geeksforgeeks.org/computer-organization-architecture/what-is-pentium/*

**Previous MCQ questions:**
- **Which is not pipeline hazard?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*

**Previous Written questions:**
- **Why do modern processor designs favor a multi-stage pipelined approach over a single-cycle implementation?** [SO IT 25-07-2026]
- **Write down the names of different stages of instruction pipelining in a multi-cycle datapath architecture. What is a data-hazard in a pipelined datapath?** *[BPSC (Ministry) Network/Website Manager (CSE) 21.05.2025 compact it 1340 (ET: N/A)]*
- **(c) Fill in the gaps RISC or CISC:** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 416 (ET: BUET)]*
- **Difference between mutliprocessor system and multi computer system, Explain Shared memory; discuss the two schemes to maintain cache coherence. What is pipelining? Explain the 4 stages of the pipeline.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 299 (ET: BIBM)]*
- **6.1 Why do modern processor designs favor a multi-stage pipelined approach over a single-cycle implementation?** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **How computer Architecture is characterized. What are the 5 stages of the DLX pipeline?** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1049-1050 (ET: BUET)]*
- **“Pentium processor has a superscalar architecture.” Explain the meaning of statement.** *[Multiple Ministry Assistant Programmer 2017 compact it 1233 (ET: N/A)]*
- **Using pipeline calculate the value of fetch and execution cycle.** *[BTCL Assistant Manager (Technical) 2017 compact it 1255 (ET: N/A)]*
- **What is pipelining? What is opcode and operand in machine code? Explain snooping cache.** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1277 (ET: N/A)]*

---

## Cache Memory & Mapping Techniques (Cache Math)

**Cache memory** is a small block of very fast memory sitting between the CPU and main memory, holding copies of the data and instructions the CPU has used recently — so the next access to that same data is much quicker. It works because of **locality of reference**: programs tend to reuse the same, or nearby, data repeatedly.

**Analogy:** a shopkeeper keeps the 20 most-sold items on the front counter (cache) and the rest in the back store-room (RAM). Most customers are served from the counter in seconds; only rare items need a trip to the store-room.

### Key characteristics (GfG)

- Extremely fast buffer between CPU and RAM; built from **SRAM**.
- Holds frequently requested data and instructions for immediate CPU use.
- More expensive per byte than RAM, cheaper than registers.
- Volatile — contents vanish when power is off.
- Managed fully by **hardware** (invisible to the programmer).

### Uses of cache memory / why it is a performance factor

- The CPU is much faster than DRAM. Without cache the CPU would **wait (stall)** on almost every memory access.
- Cache keeps the hot data close, so most accesses finish in a few cycles instead of ~100.
- A higher **hit ratio** directly lowers the average memory access time, which lowers total CPU time. That is why cache size and levels are listed as a performance factor (BTRC question).
- It also reduces traffic on the system bus, leaving bandwidth for I/O and other cores.

### Locality of reference

- **Temporal locality** — a recently used item will likely be used again soon (loop counter, a function called many times). Managed with replacement such as **LRU**.
- **Spatial locality** — items near a recently used address will likely be used soon (next array element, next instruction). That is why a whole **block (line)** is loaded, not just one word.

### Cache levels

```
L1 : built into the CPU core itself — smallest, fastest, checked first
L2 : a bit larger and slightly slower, sometimes per-core, sometimes shared
L3 : larger still, shared by all cores, slower than L1/L2 but far faster than RAM
```

| Level | Typical size | Location | Speed |
|---|---|---|---|
| L1 (split into I-cache + D-cache) | 32–64 KB per core | Inside core | ~1–4 cycles |
| L2 | 256 KB – 2 MB per core | On chip | ~10 cycles |
| L3 | 8 – 64 MB shared | On chip, shared by cores | ~30–50 cycles |
| RAM | GB | Off chip | ~100+ cycles |

(Sizes and cycles are typical figures, not from GfG.)

Other cache kinds (GfG): instruction vs data cache, **unified vs split** cache, **disk cache** (RAM buffer for a hard disk).

### How a cache read works (step by step)

1. CPU issues an address.
2. Cache splits the address into **tag | index (line/set) | offset**.
3. The index selects a line (or set); the stored **tag** is compared with the address tag, and the **valid bit** is checked.
4. **Match + valid → cache hit** → the word at *offset* is sent to the CPU.
5. **No match → cache miss** → the whole block is fetched from RAM, placed in the cache (evicting an old block if needed), then the word is sent to the CPU.

### Hits, misses and performance

```
Cache Hit  : the CPU finds the data already in cache -> served instantly
Cache Miss : the data is not in cache -> fetched from slower main memory, and
             a copy is placed in the cache for next time

Hit Ratio  = hits / (hits + misses)
Miss Ratio = 1 - Hit Ratio

AMAT (Average Memory Access Time) = hit time + (miss rate x miss penalty)
```
A small rise in the hit ratio can noticeably speed up the whole system, because a miss can cost tens of times longer than a hit.

**Two ways to write the average access time (GfG):**

- **Hierarchical (look-through)** — check cache first, then memory on a miss:
  `t_avg = h × tc + (1 − h) × (tc + tm) = tc + (1 − h) × tm`
- **Simultaneous (look-aside)** — cache and memory are accessed in parallel:
  `t_avg = h × tc + (1 − h) × tm`
- When the question already gives "time on a miss" as one number, simply use `t_avg = h × T_hit + (1 − h) × T_miss`.

**CPU time** = (CPU execution cycles + memory stall cycles) × clock cycle time.
Memory stall cycles = memory accesses × miss rate × miss penalty.

### Worked example 1 — PGCB (miss time given directly)

Hit = 5 ns, miss = 50 ns, hit ratio = 80%.

```
t_avg = 0.8 x 5 + 0.2 x 50 = 4 + 10 = 14 ns
```

### Worked example 2 — Bangladesh Bank (tm = 100 ns, tc = 50 ns, h = 90%)

```
Simultaneous access : 0.9 x 50 + 0.1 x 100        = 45 + 10 = 55 ns
Hierarchical access : 0.9 x 50 + 0.1 x (50 + 100) = 45 + 15 = 60 ns
```

Write both and state the assumption; most textbooks expect **55 ns** when nothing is said about checking the cache first, and **60 ns** for the hierarchical model.

### Worked example 3 — AMAT form

Hit time 1 ns, miss rate 5%, miss penalty 80 ns → AMAT = 1 + 0.05 × 80 = **5 ns**.

### Types of cache misses (the 4 Cs)

| Miss | Why it happens | How to reduce |
|---|---|---|
| **Compulsory (cold / cold-start)** | First ever access to a block — it was never in cache | Larger blocks, prefetching |
| **Capacity** | Cache is too small to hold the program's whole working set, so blocks are evicted and needed again | Bigger cache |
| **Conflict (collision)** | In direct-mapped / set-associative caches, several blocks compete for the same line/set even though other lines are free | Higher associativity, victim cache |
| **Coherence** | Another processor wrote the block, so this copy was invalidated | Coherence protocol tuning |

**Compulsory vs capacity (asked twice in 2024–2026):**

| Point | Compulsory (cold) miss | Capacity miss |
|---|---|---|
| Cause | Block accessed for the first time | Cache cannot hold all needed blocks |
| Would a bigger cache help? | No (it still must be loaded once) | Yes |
| Would it happen in an infinite cache? | Yes | No |
| Fix | Larger block size, prefetching | Larger cache |
| Example | First iteration of a loop over a new array | Looping over a 1 MB array with a 256 KB cache |

### Cache mapping techniques

How a block of main memory is placed into a cache line is decided by the **mapping technique**.

```
1. Direct Mapping
   Each memory block maps to exactly ONE fixed cache line:
        cache line = (block number) MOD (number of cache lines)
   Simple and fast, but two blocks that map to the same line keep evicting
   each other even if other lines are free.

2. Fully Associative Mapping
   A memory block may go into ANY free cache line. Very flexible and gives
   the best hit ratio, but every line's tag must be checked on every access,
   which needs expensive comparison hardware.

3. Set-Associative Mapping
   A middle ground: cache lines are grouped into SETS (say, sets of 2 or 4
   lines); a block maps to one fixed SET, but can sit in any line within
   that set:
        set number = (block number) MOD (number of sets)
   This is what most real CPU caches use, balancing speed and flexibility.
```

**Address fields:**

```
Direct mapped      :  | TAG | LINE (index) | WORD/BYTE OFFSET |
Fully associative  :  |        TAG         | WORD/BYTE OFFSET |
k-way set assoc.   :  | TAG |  SET index   | WORD/BYTE OFFSET |
```

- Offset bits = log2(block size in bytes).
- Index bits = log2(number of lines) (direct) or log2(number of sets) (set-associative). Sets = lines ÷ k.
- Tag bits = address bits − index bits − offset bits.

**GfG example:** 8 memory blocks, 4 cache lines, direct mapped → block 4 goes to line 4 mod 4 = 0 and replaces block 0. In a 2-way set-associative cache with 4 lines there are 2 sets; block 0 → set 0, block 1 → set 1, block 4 → set 0 (can sit beside block 0).

| Feature | Direct | Fully associative | Set-associative |
|---|---|---|---|
| Where a block can go | One fixed line | Any line | Any line in one fixed set |
| Address fields | TAG, LINE, WORD | TAG, WORD | TAG, SET, WORD |
| Comparisons per access | 1 | All lines (parallel) | k (lines in set) |
| Search time | Lowest | Highest | Medium |
| Tag bits | Fewest | Most | Medium |
| Hardware cost | Lowest | Highest | Medium-high |
| Conflict misses | High | None | Low |
| Hit ratio | Lowest | Highest (GfG) | High |

**Advantages / disadvantages (BCIC question):**
- **Direct mapping** — Adv: simple, cheap, fast lookup (one comparison). Disadv: high conflict misses, poor space use, unpredictable performance when two hot blocks share a line.
- **Associative mapping** — Adv: most flexible, no conflict misses, best hit ratio. Disadv: needs a comparator for every line (expensive associative memory), slower search, more power.

### Worked example 4 — direct-mapped cache, 16 KB data, 4-word blocks, 32-bit address

Assume 1 word = 4 bytes (32-bit architecture), byte addressing.

```
Data size  = 16 KB = 2^14 bytes = 2^12 words
Block size = 4 words = 16 bytes      -> offset = log2(16) = 4 bits
                                         (2 bits word-in-block + 2 bits byte-in-word)
Number of blocks (lines) = 2^12 / 4 = 2^10 -> index = 10 bits
Tag = 32 - 10 - 4 = 18 bits
```

**Tag / index / offset = 18 / 10 / 4** (Bangladesh Bank 2023 answer).

**Total bits in the cache (Combined Bank 2024):**

```
Bits per line = data (4 words x 32) + tag + valid
              = 128 + 18 + 1 = 147 bits
Total         = 2^10 x 147 = 150,528 bits  (= 147 Kibit, about 18.4 KB)
```

So the cache needs about 1.15 × the bits of the data alone.

### Worked example 5 — set-associative

64 KB cache, 64-byte blocks, 4-way, 32-bit address: lines = 2^16/2^6 = 2^10; sets = 2^10/4 = 2^8 → set = 8 bits; offset = 6 bits; tag = 32 − 8 − 6 = **18 bits**.

### Replacement and write policies

- **Replacement** (when a set/cache is full): **LRU** (least recently used), FIFO, LFU, random. Direct mapping needs none (only one choice).
- **Write-through:** write to cache **and** RAM every time — simple, consistent, more bus traffic.
- **Write-back:** write only to cache; mark the line **dirty**; write to RAM when evicted — faster, less traffic.

### Cache coherence (in multi-core / multi-processor systems)

When several processors each cache their own copy of the same memory block, their copies can disagree after one of them writes — the **cache coherence problem**. The standard fix is the **MESI protocol**, where every cache line is in one of four states:

```
M (Modified)  : only this cache has the block, and it has been changed
E (Exclusive) : only this cache has the block, unchanged
S (Shared)    : several caches hold identical, unmodified copies
I (Invalid)   : this copy is stale and must not be used
```
When one processor writes to a Shared block, it broadcasts an invalidate signal, so every other cache marks its copy Invalid and must re-fetch the new value on its next read.

### Cache vs main memory

| Point | Cache | Main memory (RAM) |
|---|---|---|
| Technology | SRAM | DRAM |
| Speed | Much faster | Slower |
| Size | KB–MB | GB |
| Cost/bit | Higher | Lower |
| Location | Inside/near CPU | On motherboard |
| Managed by | Hardware | OS + hardware (MMU) |
| Holds | Copies of frequently used blocks | Running programs and data |

### Advantages and disadvantages of cache (GfG)

- **Advantages:** much faster than RAM, reduces program execution time, lower latency, keeps frequently used instructions/data near the CPU.
- **Disadvantages:** costly, small, temporary (volatile), increases system cost; coherence complexity in multi-core.

![How a main memory address is split for cache lookup: the main memory address divides into an index field of s bits and a block offset of n bits, and the cache address divides the index into a tag of s minus r bits and an index of r bits, keeping the same n-bit block offset](../images/cache-memory-gfg.webp)

*What actually happens on **"CPU checks L1 first"**. A memory address is not looked up whole — it is **split into three fields**. The **index** picks which cache **line** to look in, the **tag** is stored alongside the data and is compared to confirm this is the right block (many addresses map to the same line), and the **block offset** selects the byte inside the line. A **hit** means the tag matched; a **miss** means the whole **block** is fetched from the next level down and copied up — note it fetches a block, not one byte, which is **spatial locality** being exploited. The three **mapping** schemes differ only in how much freedom a block has: **direct mapped** (each block has exactly **one** permitted line — simplest and fastest, but two hot blocks fighting over one line cause repeated **conflict misses**), **fully associative** (a block may go **anywhere** — fewest misses, but every tag must be compared, which is expensive), and **set associative** (a compromise: **k lines per set**, so "4-way" means four choices — what real CPUs use). **Hit ratio = hits ÷ total accesses**, and **average access time = (h × cache time) + ((1−h) × memory time)**. Write policy is **write-through** (cache and RAM together — safe, slower) or **write-back** (RAM updated later — faster, but data is lost on a crash). (Diagram: GeeksforGeeks, "Cache Memory in Computer Organization".)*
A request climbs down the levels only as far as it must, and the fetched data is copied back up so the next request is faster.

### Common exam traps & quick MCQ facts

- References found in the cache are called **hits** (not found = misses).
- Cache is made of **SRAM**.
- Hit ratio = hits / total accesses; miss ratio = 1 − hit ratio.
- Direct mapping: line = block mod lines. Set-associative: set = block mod sets.
- Fully associative has **no index field** — only tag + offset.
- Direct mapping has the most conflict misses; fully associative has none.
- A 1-way set-associative cache = direct mapped; an N-way cache with N = all lines = fully associative.
- Compulsory misses happen even in an infinite cache.
- Larger block size reduces compulsory misses but can increase conflict misses / miss penalty.
- LRU uses temporal locality; loading whole blocks uses spatial locality.
- MESI = Modified, Exclusive, Shared, Invalid.
- Write-back uses a **dirty bit**; every line also has a **valid bit**.
- L1 is fastest and smallest; L3 is shared by all cores.

### How to answer the previous questions

- **References available in cache are called:** hits.
- **What is cache memory / concepts / use:** definition + locality + levels + hit/miss + "uses" list.
- **Cache hit and cache miss:** definitions + read steps 1–5 + hit ratio formula.
- **Compulsory vs capacity miss:** use the 4 Cs table and the comparison table.
- **Advantages/disadvantages of direct vs associative mapping:** bullet list under the mapping table.
- **Total bits / tag-index-offset for 16 KB direct-mapped, 4-word blocks, 32-bit:** worked example 4 (18/10/4; 147 × 1024 = 150,528 bits).
- **How cache changes / increases performance; why it is a performance factor:** "uses" section + AMAT formula with a number.
- **Average read time numericals:** examples 1–2 (14 ns; 55 or 60 ns).
- **Cache vs main memory:** comparison table.

*Source (GfG): Cache Memory in Computer Organization, Cache Coherence Protocols in Multiprocessor System, Cache Memory Performance, Difference between Direct, Associative and Set-Associative Mapping, Types of Cache Misses — https://www.geeksforgeeks.org/computer-organization-architecture/cache-memory-in-computer-organization/, https://www.geeksforgeeks.org/computer-organization-architecture/cache-coherence-protocols-in-multiprocessor-system/, https://www.geeksforgeeks.org/computer-organization-architecture/cache-memory-performance/, https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-direct-mapping-associative-mapping-set-associative-mapping/, https://www.geeksforgeeks.org/types-of-cache-misses/ (16 KB worked example follows the standard Patterson–Hennessy method: not from GfG)*

**Previous MCQ questions:**
- **Microprocessor reference that are available in the cache are called ________:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*

**Previous Written questions:**
- **(d) What is cache memory? Explain the concepts of cache memory.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 73-74]]*
- **Explain the difference between a "Compulsory Miss" (Cold Miss) and a "Capacity Miss" in cache memory.** [SO IT 25-07-2026]
- **(d) What is cache memory? Explain the concepts of (i) Cache hit and (ii) Cache miss.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*
- **Write advantage and disadvantage of direct mapping and associative mapping between cache memory and main memory.** *[BCIC Assistant Programmer 14.02.2025 compact it 1330 (ET: BUET)]*
- **How many total bits are required for a direct mapped cache with 16KB of data and 4-word blocks? Assuming a 32 bit address?** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 421 (ET: BIBM)]*
- **6.3 Explain the difference between a "Compulsory Miss" (Cold Miss) and a "Capacity Miss" in cache memory.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **Write Concept of cache memory in computer. How its change performance of computer?** *[BITAC Assistant Programmer 27.10.2023 compact it 559 (ET: BUTEX)]*
- **Suppose we have a 16 KB of data in a direct mapped cache with 4 word blocks. Determine the size of the tag, index and offset fields if we are using a 32-bit architecture.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 439 (ET: BIBM)]*
- **What is the use of cache memory?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*
- **Some of the factors determine the performance of a computer system. Cache memory is one of them. Why cache memory is one of the factors to determine the performance of a computer system?** *[BTRC Assistant Director (Technical) 2021 compact it 807 (ET: IBA)]*
- **Assume that for a certain processor, a read request takes 50 nanoseconds on a cache miss and 5 nanoseconds on a cache hit. Suppose while running a program, it was observed that 80% of the processor's read requests result in a cache hit. The average read access time in nanoseconds is ______.** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 864 (ET: BUET)]*
- **Cache memory কী কাজে ব্যবহৃত হয়? Compiler and Interpreater -এর মধ্যে পার্থক্য লিখুন।** *[41th BCS 2021 compact it 880-881 (ET: N/A)]*
- **(ii) Cache Memory কী? Computer এর main memory-এর সাথে এর পার্থক্য কী?** *[BPSC Assistant Network Engineer 2020 compact it 951-952 (ET: N/A)], [BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)]*
- **If main memory access time is 100ns, cache access time is 50 ns, cache hit rate is 90% then what is the average time to read from memory?** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1228 (ET: N/A)]*
- **Explain how cache memory is used to increase the processing speed of computer.** *[Multiple Ministry Assistant Programmer 2017 compact it 1230-1231 (ET: N/A)]*

---

## Secondary Storage (HDD, SSD & Optical Media) — HDD Math

**Secondary storage** keeps data permanently — even with the power off — unlike RAM. The two dominant types today are the mechanical **hard disk drive (HDD)** and the electronic **solid-state drive (SSD)**, plus older **optical discs**.

**Simple definition:** secondary (auxiliary / external) storage is the place where a large amount of data is stored **outside the CPU** and main memory, permanently. The CPU cannot run data directly from it; data is first copied into RAM.

**Analogy:** RAM is your study table (fast, but cleared every night). Secondary storage is your cupboard (big, slow to open, but your things stay there for years).

### Why we need secondary storage

- RAM is **volatile** and small; secondary storage is **non-volatile** and large (TB).
- Stores the OS, applications, user files, databases and backups.
- Much cheaper per GB than RAM.

### Classification of secondary storage

| Technology | Examples | How data is stored |
|---|---|---|
| Magnetic | HDD, floppy disk, magnetic tape | Magnetised spots on a coated surface |
| Optical | CD, DVD, Blu-ray | Pits and lands read by a laser |
| Semiconductor (flash) | SSD, USB pen drive, SD card | Charge trapped in floating-gate transistors |

- **Removable storage media:** CD/DVD, pen drive, memory card, external HDD, floppy, tape.
- **Fixed (non-removable):** internal HDD/SSD.

### Hard Disk Drive (HDD)

An HDD stores data magnetically on spinning circular **platters**, read and written by a moving **head**.

```
Platter -> divided into concentric TRACKS -> each track divided into SECTORS
A CYLINDER is the set of tracks at the same radius across all platter surfaces
```

**Parts of an HDD:**
- **Platters** — aluminium/glass discs coated with magnetic material; each has 2 surfaces.
- **Spindle motor** — spins the platters (5400, 7200, 10,000, 15,000 RPM).
- **Read/write heads** — one per surface, float a few nanometres above it.
- **Actuator arm** — moves all heads together across the tracks.
- **Controller (disk drive electronics)** — talks to the computer (SATA/SAS), buffers data.

```
        side view                       top view of one surface
   head ->  ======  platter 1          .-~~~~~~~~~-.     outer track
   head ->  ======  (2 surfaces)      /  .-~~~~~-.  \    inner track
   head ->  ======  platter 2        |  |   (o)   |  |   (o) = spindle
   head ->  ======                    \  '-~~~~~-'  /    pie slice of a track = sector
            ||  spindle               '-~~~~~~~~~-'
```

**How an HDD reads data (step by step):**
1. The OS asks for a block (logical block address).
2. The controller converts it to cylinder–head–sector.
3. The actuator moves the head to the correct track → **seek time**.
4. The drive waits for the sector to rotate under the head → **rotational latency**.
5. The head senses the magnetic changes and reads bits → **transfer time**.
6. Data goes to the drive buffer, then over the bus to RAM.

**What does the disk drive do?** It **reads and writes** data on the disk (rotates the disk and moves the head).

**Formatting:** before a disk can be used to store data it must be **formatted** — low-level formatting creates tracks and sectors; high-level formatting creates the file system (FAT32, NTFS, ext4). Formatting adds overhead bytes per sector (headers, ECC), so **formatted capacity < unformatted capacity**.

### HDD performance characteristics and formulas

- **Seek time** — time to move the head to the right track (the slowest part of an access). Ts = n × S (n tracks moved, S time per track).
- **Rotational latency** — time waiting for the right sector to spin under the head. **Average = ½ revolution time.**
- **Transfer rate** — how fast data streams once the head is positioned; `transfer rate = bytes per track × revolutions per second`.
- **Transfer time** Tt = block size ÷ transfer rate.
- **Total access time** T = Ts + Tr + Tt (+ controller time).
- **Disk capacity** = surfaces × tracks per surface × sectors per track × bytes per sector.
- Revolution time = 60 / RPM seconds.

**Performance characteristics are:** seek time, rotational latency, access time, transfer rate (and RPM). Things like colour, weight, brand or "capacity" are not timing/performance characteristics.

**Major part of disk access time = seek time** (mechanical arm movement).

### Worked example 1 — MCQ disk capacity

32 surfaces, 128 tracks/surface, 256 sectors/track, 1024 bytes/sector.

```
Capacity = 32 x 128 x 256 x 1024
         = 2^5 x 2^7 x 2^8 x 2^10 = 2^30 bytes = 1 GB
```

### Worked example 2 — disk pack (capacity, formatted space, transfer rate)

16 surfaces, 128 tracks/surface, 256 sectors/track, 512 bytes/sector, format overhead 32 bytes/sector, 3600 RPM.

```
(a) Capacity = 16 x 128 x 256 x 512 = 2^4 x 2^7 x 2^8 x 2^9 = 2^28 B = 256 MB

(b) Usable bytes per sector = 512 - 32 = 480
    Total sectors = 16 x 128 x 256 = 524,288
    Formatted space = 524,288 x 480 = 251,658,240 B = 240 MB

(c) 3600 RPM = 60 revolutions per second
    Bytes per track = 256 x 512 = 131,072 B
    Transfer rate = 131,072 x 60 = 7,864,320 B/s = 7.5 MB/s
```

### Worked example 3 — zoned disk (BPSC)

16 heads, 400 cylinders, four zones of 100 cylinders each with 160, 200, 240, 280 sectors per track, 512 bytes/sector, 7200 RPM.

```
(a) Each cylinder has 16 tracks (one per head).
    Sectors in all tracks of one "surface stack" =
      100 x (160 + 200 + 240 + 280) = 100 x 880 = 88,000 sectors per head
    Capacity = 16 x 88,000 x 512 = 720,896,000 B  ~ 721 MB (~687.5 MiB)

(b) Max transfer rate is on the outer zone (280 sectors/track).
    7200 RPM = 120 rev/s
    Bytes per track = 280 x 512 = 143,360 B
    Max rate = 143,360 x 120 = 17,203,200 B/s ~ 17.2 MB/s (one head reading)
```

The seek time (1 ms per adjacent cylinder) is not needed for (a) and (b); it would be used for access-time questions.

### Worked example 4 — access time

7200 RPM disk, average seek 8 ms, read one 4 KB block at 100 MB/s.

```
Rotation time = 60/7200 s = 8.33 ms  -> average latency = 4.17 ms
Transfer time = 4 KB / 100 MB/s ~ 0.04 ms
Access time   = 8 + 4.17 + 0.04 ~ 12.2 ms
```

### Solid State Drive (SSD)

An SSD has no moving parts. It stores bits electrically in **NAND flash** memory, built from **floating-gate transistors** that trap electrons to represent a 0 or 1 with no power needed to hold the charge.

**Definition (GfG):** an SSD is a non-volatile storage device that stores data without using any moving parts, unlike HDDs.

**Working principle (step by step):**
1. The host sends a read/write request over SATA, PCIe or NVMe.
2. The **controller chip** (the SSD's own processor) maps the logical address to a physical NAND page (Flash Translation Layer).
3. For a **write**, voltage pushes electrons through a thin oxide into the **floating gate**, where they stay trapped. Data is written in **pages**, but erased only in larger **blocks**.
4. For a **read**, the controller applies a voltage to the control gate; whether current flows depends on the trapped charge → bit value.
5. Background tasks: **wear leveling** (spread writes evenly), **garbage collection / block consolidation**, **TRIM** (OS tells the drive which blocks are free), **ECC** error correction, compression.

**How a floating-gate transistor stores 0 and 1:**

```
   Control gate
   ------------   <- oxide
   Floating gate  (electrons trapped here or not)
   ------------   <- thin tunnel oxide
 Source ===== channel ===== Drain
```

- Electrons trapped in the floating gate **raise the threshold voltage**; the cell does not conduct at the read voltage → read as **0** (programmed).
- No trapped electrons → the cell conducts → read as **1** (erased).
- The oxide insulates the floating gate, so the charge stays **without power** → non-volatile.
- MLC/TLC/QLC store several charge levels per cell to hold 2/3/4 bits.

```
SLC : 1 bit/cell   — fastest, most durable, most expensive
MLC : 2 bits/cell
TLC : 3 bits/cell  — common in consumer drives
QLC : 4 bits/cell  — cheapest, slowest, least durable
3D NAND (V-NAND): cells stacked vertically -> more density, speed, lifespan
```

**SSD types (GfG):** SATA SSD, PCIe SSD, **NVMe SSD** (> 3000 MB/s), flash DIMMs, hybrid DRAM-flash.

**Characteristics of SSD (any two):** no moving parts; very fast boot/load; silent; low power; shock and vibration resistant; no fragmentation slowdown; wider operating temperature range; limited write cycles.

**Uses of SSD:** OS/boot drive, laptops, gaming, database servers (core banking), cache tier in servers.

**Why SSDs are more durable in harsh environments:** no spinning platter or moving head that can crash; flash chips tolerate shock, vibration and heat better.

### HDD vs SSD

| Point | HDD | SSD |
|---|---|---|
| Technology | Spinning magnetic platters | NAND flash chips |
| Speed | Slower | Much faster |
| Moving parts | Yes | None |
| Durability/shock resistance | Lower | Higher |
| Noise & power | More noise, more power | Silent, low power |
| Cost per GB | Cheaper | More expensive |
| Fragmentation | Slows it down | No effect |
| Lifespan limit | Mechanical wear, head crash | Limited write/erase cycles |
| Long unpowered storage | Better (GfG) | Data may fade if unpowered > 1 year (GfG) |
| Best for | Bulk/cheap storage, archives | OS drive, speed-critical work |

**Bank scenario (2026 question):** Server A (core banking database) → **SSD/NVMe**: high IOPS, low latency, many random reads/writes. Server B (10 years of immutable archive) → **HDD** (or tape): cheap per TB, large capacity, better for long unpowered retention; speed matters less.

### Optical media

CDs, DVDs and Blu-ray discs store data as microscopic **pits and lands** on a spiral track, read by a laser: a transition between a pit and a land is read as a 1, no transition as a 0.

**How an optical disc reads data:**
1. The disc spins; a low-power laser focuses on the spiral track.
2. **Lands** reflect light strongly; **pits** scatter it, so less light returns.
3. A photodetector senses the change in reflected light at each pit/land edge.
4. Edge = 1, no edge = 0; the electronics rebuild the bit stream.

**How it writes:**
- **CD-R/DVD-R:** a stronger laser burns dark spots into an organic dye layer (write once).
- **CD-RW/DVD-RW:** a phase-change alloy is switched between crystalline (reflective) and amorphous (dull) states, so it can be erased and rewritten.

```
CD      : 780 nm infrared laser -> ~700 MB
DVD     : 650 nm red laser      -> 4.7 GB per layer
Blu-ray : 405 nm blue-violet laser -> 25 GB per layer
```
A shorter laser wavelength focuses to a smaller spot, so more pits fit in the same disc area — which is why Blu-ray holds far more than a DVD.

| Type | Meaning |
|---|---|
| CD-ROM / DVD-ROM | Data stored by manufacturer; read only |
| CD-R / DVD-R | User writes once |
| CD-RW / DVD-RW | Rewritable many times |

- CD: 12 cm, one spiral track (~20,000 windings), ~700 MB.
- DVD (Digital Versatile/Video Disc): 4.7 GB (single layer) to 17 GB (double-sided double-layer).
- Blu-ray: 25 GB/layer, up to ~128 GB (BDXL). **Blu-ray stores more data than DVD.**
- Compact disk technology = **optical (laser)** technology.

**Optical: pros/cons (GfG):** low cost per bit, portable, good for sequential data (music); but slower than magnetic disks and ROM types cannot be reused.

### Magnetic vs optical disk

| Point | Magnetic disk (HDD) | Optical disk |
|---|---|---|
| Read by | Magnetic head | Laser |
| Tracks | Concentric circles | One spiral |
| Access speed | Faster | Slower |
| Removable | Usually fixed | Removable |
| Capacity | TB | MB–GB |

| | **HDD** | **SSD** | **Optical (CD/DVD/Blu-ray)** |
|---|---|---|---|
| Stores data on | **spinning magnetic platters** read by a moving head | **NAND flash** cells, no moving parts | a **laser** burning/reading pits on a disc |
| Access time | **milliseconds** (seek + rotational latency) | **microseconds** | slowest |
| Moving parts | **yes** — fragile, noisy, uses more power | **none** — shock-proof and silent | the disc spins |
| Cost per GB | **cheapest** | costlier | cheap per disc, tiny capacity |
| Capacity | very large (TBs) | large | **CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB** per layer |
| Weakness | mechanical failure, slow seeks | **limited write cycles** (wear levelling spreads them) | removable, slow, easily scratched |

**The numbers worth memorising** are the optical capacities above — they are asked directly.
**HDD timing** is the other calculation: **access time = seek time + rotational latency +
transfer time**, and **average rotational latency is half a revolution**, so a **7200 rpm**
drive gives 60/7200 s per revolution ≈ 8.33 ms, hence **≈4.17 ms** average latency.

**Why SSDs are faster is structural, not incremental**: an HDD must physically move a head
to the right track and wait for the platter to bring the sector round, so **random access is
far slower than sequential**; an SSD addresses any cell electronically, so **random and
sequential speeds are close**. The HDD's geometry terms — **platter, track, sector, cylinder,
head** — and the fact that a **sector is traditionally 512 bytes** (4 KB on modern drives)
round out the topic. All three are **non-volatile**, which is what makes them secondary
storage rather than memory.
Each branch trades speed and durability against cost and capacity differently.

### Common exam traps & quick MCQ facts

- Tracks are subdivided into **sectors**; same-radius tracks across platters = **cylinder**.
- Largest part of disk access time = **seek time**.
- Average rotational latency = **half a revolution** (7200 RPM → 4.17 ms).
- Disk must be **formatted** before use.
- Hard disk capacity unit: **Gigabyte / Terabyte** (Hz is a frequency unit, not storage).
- CD uses **optical / laser** technology; Blu-ray uses a **405 nm blue-violet** laser.
- Blu-ray > DVD > CD in capacity.
- SSD stores data in **NAND flash** chips made of **floating-gate transistors**.
- SSD has **no moving parts** → shock resistant, silent, fast.
- Magnetic tape is sequential access — good for backup only.
- Storage outside CPU for large data = **secondary / auxiliary storage**.
- Removable media: CD, DVD, pen drive, memory card, floppy (not internal RAM).
- Formatted capacity is always **less** than raw capacity.
- 1 KB = 2^10 B, 1 MB = 2^20 B, 1 GB = 2^30 B — use powers of 2 to speed up capacity sums.

### How to answer the previous questions

- **Tracks are divided into ___:** sectors.
- **Disk capacity numericals (MCQ/BPSC/Rupali):** capacity = surfaces × tracks × sectors × bytes; formatted = subtract overhead per sector; transfer rate = bytes/track × rev/s (see examples 1–3).
- **More data than DVD:** Blu-ray.
- **Major part of disk access time:** seek time.
- **Large data outside CPU:** secondary storage.
- **Not performance characteristics of HDD:** anything other than seek time, latency, access time, transfer rate.
- **Disk must be ___ before use:** formatted.
- **Technology in CD:** optical / laser.
- **Storage device / removable media / what disk drive does:** use classification table; drive reads and writes data.
- **HDD vs SSD for core banking vs archive:** comparison table + bank scenario paragraph.
- **Define SSD, working principle, characteristics, uses:** definition + 5 working steps + characteristics list.
- **Floating gate 0/1:** trapped electrons = 0, no electrons = 1, held by oxide without power.
- **Unit of HDD:** Gigabyte.
- **Optical disk read/write:** pits/lands, laser reflection steps, burning dye / phase-change for writing.

*Source (GfG): Hard Disk Drive (HDD) vs Solid State Drive (SSD), Introduction to Solid-State Drive (SSD), Disk Access Time in OS, Optical Storage Systems — https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-hard-disk-drive-hdd-and-solid-state-drive-ssd/, https://www.geeksforgeeks.org/computer-organization-architecture/introduction-to-solid-state-drive-ssd/, https://www.geeksforgeeks.org/operating-systems/disk-access-time-in-os/, https://www.geeksforgeeks.org/computer-organization-architecture/optical-storage-systems/ (floating-gate threshold-voltage detail and CD-R/RW writing method: not from GfG)*

**Previous MCQ questions:**
- **A hard disk is divided into tracks which are further subdivided into ______** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*
- **Consider a magnetic disk packed with 32 surfaces. Each surface is divided into 128 tracks while 256 sectors per track. If the size of a sector is 1024 bytes, then what is the total capacity of the disk?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **DVD এর চেয়ে বেশী Data store করা যায় কোনটিতে?** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*
- **Which of the following is major part of time taken when accessing data on the disk?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*
- **Place where large amount of data is stored outside central processing unit is called** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*
- **Which are not performance characteristics of hard disk?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*
- **Before a disk can be used to store data, it must be-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **Which technology is used in Compact disks?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **Which of the following is a storage device?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **What does the disk drive of computer do?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*
- **Which of the items below are considered removable storage media?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*
- **A hard disk is divided into tracks which are further subdivided into ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*

**Previous Written questions:**
- **Storage technology selection directly impacts banking operations. Server A will host the Core Banking Database. Server B will host 10 years of immutable archive data. Compare Hard Disk Drives (HDD) and Solid State Drives (SSD).** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **a) Define the term "SSD". Briefly describe the working principle of "SSD".** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1342 (ET: N/A)]*
- **Write two SSD characteristics?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*
- **How can you define SSD?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*
- **(খ) Solid State Drives (SSD) এর কার্যপ্রণালী ও ব্যবহার লিখুন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*
- **In a solid state drive data is sarved to a pool of NAND flash. NAND itself is made up of what are called floating gate transmission. How does floating gate transmission store 0 and 1?** *[BTRC Assistant Director (Technical) 2021 compact it 808-809 (ET: IBA)]*
- **Which of the following is the unit of Hard Disk Drive? (a) Megaharz (b) Kiloharz (c) Gigabyte (d) None** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **Consider a magnetic disk consisting of 16 heads and 400 cylinders. This disk has four 100-cylinder zones with the cylinders in different zones containing 160, 200, 240. and 280 sectors, respectively. Assume that each sector contains 512 bytes, average seek time between adjacent cylinders is 1 msec, and the disk rotates at 7200 RPM. Calculate the (a) disk capacity (b) maximum data transfer rate.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 915 (ET: N/A)]*
- **Consider a disk pack with the following specifications- 16 surfaces, 128 tracks per surface, 256 sectors per track and 512 bytes per sector. Answer the following questions: (a) What is the capacity of disk pack? (b) If the format overhead is 32 bytes per sector, what is the formatted disk space? (c) If the disk is rotating at 3600 rpm, what is the data transfer rate?** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 924-925 (ET: CTI)]*
- **(i) Optical disk কীভাবে data Read/Write করে বর্ণনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 951 (ET: N/A)], [BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)]*
Each branch trades speed and durability against cost and capacity differently.

### Common exam traps & quick MCQ facts

- Tracks are subdivided into **sectors**; same-radius tracks across platters = **cylinder**.
- Largest part of disk access time = **seek time**.
- Average rotational latency = **half a revolution** (7200 RPM → 4.17 ms).
- Disk must be **formatted** before use.
- Hard disk capacity unit: **Gigabyte / Terabyte** (Hz is a frequency unit, not storage).
- CD uses **optical / laser** technology; Blu-ray uses a **405 nm blue-violet** laser.
- Blu-ray > DVD > CD in capacity.
- SSD stores data in **NAND flash** chips made of **floating-gate transistors**.
- SSD has **no moving parts** → shock resistant, silent, fast.
- Magnetic tape is sequential access — good for backup only.
- Storage outside CPU for large data = **secondary / auxiliary storage**.
- Removable media: CD, DVD, pen drive, memory card, floppy (not internal RAM).
- Formatted capacity is always **less** than raw capacity.
- 1 KB = 2^10 B, 1 MB = 2^20 B, 1 GB = 2^30 B — use powers of 2 to speed up capacity sums.

### How to answer the previous questions

- **Tracks are divided into ___:** sectors.
- **Disk capacity numericals (MCQ/BPSC/Rupali):** capacity = surfaces × tracks × sectors × bytes; formatted = subtract overhead per sector; transfer rate = bytes/track × rev/s (see examples 1–3).
- **More data than DVD:** Blu-ray.
- **Major part of disk access time:** seek time.
- **Large data outside CPU:** secondary storage.
- **Not performance characteristics of HDD:** anything other than seek time, latency, access time, transfer rate.
- **Disk must be ___ before use:** formatted.
- **Technology in CD:** optical / laser.
- **Storage device / removable media / what disk drive does:** use classification table; drive reads and writes data.
- **HDD vs SSD for core banking vs archive:** comparison table + bank scenario paragraph.
- **Define SSD, working principle, characteristics, uses:** definition + 5 working steps + characteristics list.
- **Floating gate 0/1:** trapped electrons = 0, no electrons = 1, held by oxide without power.
- **Unit of HDD:** Gigabyte.
- **Optical disk read/write:** pits/lands, laser reflection steps, burning dye / phase-change for writing.

*Source (GfG): Hard Disk Drive (HDD) vs Solid State Drive (SSD), Introduction to Solid-State Drive (SSD), Disk Access Time in OS, Optical Storage Systems — https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-hard-disk-drive-hdd-and-solid-state-drive-ssd/, https://www.geeksforgeeks.org/computer-organization-architecture/introduction-to-solid-state-drive-ssd/, https://www.geeksforgeeks.org/operating-systems/disk-access-time-in-os/, https://www.geeksforgeeks.org/computer-organization-architecture/optical-storage-systems/ (floating-gate threshold-voltage detail and CD-R/RW writing method: not from GfG)*

**Previous MCQ questions:**
- **A hard disk is divided into tracks which are further subdivided into ______** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*
- **Consider a magnetic disk packed with 32 surfaces. Each surface is divided into 128 tracks while 256 sectors per track. If the size of a sector is 1024 bytes, then what is the total capacity of the disk?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **DVD এর চেয়ে বেশী Data store করা যায় কোনটিতে?** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*
- **Which of the following is major part of time taken when accessing data on the disk?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*
- **Place where large amount of data is stored outside central processing unit is called** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*
- **Which are not performance characteristics of hard disk?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*
- **Before a disk can be used to store data, it must be-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **Which technology is used in Compact disks?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **Which of the following is a storage device?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **What does the disk drive of computer do?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*
- **Which of the items below are considered removable storage media?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*
- **A hard disk is divided into tracks which are further subdivided into ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*

**Previous Written questions:**
- **Storage technology selection directly impacts banking operations. Server A will host the Core Banking Database. Server B will host 10 years of immutable archive data. Compare Hard Disk Drives (HDD) and Solid State Drives (SSD).** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **a) Define the term "SSD". Briefly describe the working principle of "SSD".** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1342 (ET: N/A)]*
- **Write two SSD characteristics?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*
- **How can you define SSD?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*
- **(খ) Solid State Drives (SSD) এর কার্যপ্রণালী ও ব্যবহার লিখুন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*
- **In a solid state drive data is sarved to a pool of NAND flash. NAND itself is made up of what are called floating gate transmission. How does floating gate transmission store 0 and 1?** *[BTRC Assistant Director (Technical) 2021 compact it 808-809 (ET: IBA)]*
- **Which of the following is the unit of Hard Disk Drive? (a) Megaharz (b) Kiloharz (c) Gigabyte (d) None** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **Consider a magnetic disk consisting of 16 heads and 400 cylinders. This disk has four 100-cylinder zones with the cylinders in different zones containing 160, 200, 240. and 280 sectors, respectively. Assume that each sector contains 512 bytes, average seek time between adjacent cylinders is 1 msec, and the disk rotates at 7200 RPM. Calculate the (a) disk capacity (b) maximum data transfer rate.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 915 (ET: N/A)]*
- **Consider a disk pack with the following specifications- 16 surfaces, 128 tracks per surface, 256 sectors per track and 512 bytes per sector. Answer the following questions: (a) What is the capacity of disk pack? (b) If the format overhead is 32 bytes per sector, what is the formatted disk space? (c) If the disk is rotating at 3600 rpm, what is the data transfer rate?** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 924-925 (ET: CTI)]*
- **(i) Optical disk কীভাবে data Read/Write করে বর্ণনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 951 (ET: N/A)], [BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)]*
